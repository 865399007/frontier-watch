/// <reference types="vite/client" />
import * as T from "three";
import { fireColors } from "./fire-animation";
import { clone as cloneRig } from "three/examples/jsm/utils/SkeletonUtils.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { moundSegments, towerScale, type TowerId, type Branch } from "./data";

const family = {arrow:"crossbow", barracks:"garrison", mage:"fire", cannon:"catapult"};
const urls = import.meta.glob<string>("./mozi/models/*/*.glb", {eager:true,query:"?url",import:"default"});
const models = new Map<string,T.Group>();
const guards = new Map<string,T.Group[]>();
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const key = (type:TowerId,level:number,branch?:Branch) =>
  family[type]+"/"+(branch===undefined?"lv"+level:branch===0?"lv4a":"lv4b");

function normalized(object:T.Object3D, width:number, structure:T.Object3D) {
  const group=new T.Group();
  group.attach(object);
  group.updateMatrixWorld(true);
  const bounds=new T.Box3().setFromObject(structure,true);
  const size=bounds.getSize(new T.Vector3());
  const center=bounds.getCenter(new T.Vector3());
  const scale=width/Math.max(size.x,size.z);
  group.scale.setScalar(scale);
  group.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);
  const root=new T.Group();
  root.add(group);
  return root;
}
// The lowest course of masonry is the contact patch. Roofs and throwing arms overhang it.
function baseFootprint(model:T.Group, structure:T.Object3D) {
  const normals = Array.from({length:moundSegments}, (_,i) => {
    const angle = i*2*Math.PI/moundSegments;
    return new T.Vector2(Math.cos(angle), Math.sin(angle));
  });
  const support = normals.map(() => -Infinity);
  const vertex = new T.Vector3();
  model.updateMatrixWorld(true);
  structure.traverse(part => {
    if (!(part instanceof T.Mesh)) return;
    const positions = part.geometry.getAttribute("position");
    for (let i=0; i<positions.count; i++) {
      part.getVertexPosition(i,vertex).applyMatrix4(part.matrixWorld);
      if (vertex.y > .08) continue;
      normals.forEach((n,k) => {
        support[k] = Math.max(support[k], (vertex.x*n.x + vertex.z*n.y)*towerScale);
      });
    }
  });
  // Intersect adjacent supporting lines, leaving a small clearance around the masonry.
  return normals.map((n,i) => {
    const j=(i+1)%normals.length, next=normals[j];
    const d=support[i]+.015, e=support[j]+.015, det=n.cross(next);
    return new T.Vector2((d*next.y-e*n.y)/det, (e*n.x-d*next.x)/det);
  });
}
const footprints=new Map<string,ReturnType<typeof baseFootprint>>();
export function towerFootprint(type:TowerId,level:number,branch?:Branch){
  return footprints.get(key(type,level,branch))!;
}
// Keep the broad mottling of the original stone map. Use its coarser mip levels
// even in close-ups, and let normal minification take over farther from the camera.
function softenStoneGrain(shader: T.WebGLProgramParametersWithUniforms) {
  shader.fragmentShader = shader.fragmentShader.replace("#include <map_fragment>", `
    #ifdef USE_MAP
      vec2 texels = vMapUv * vec2(textureSize(map, 0));
      float footprint = max(length(dFdx(texels)), length(dFdy(texels)));
      float lod = log2(max(footprint, 12.0));
      vec4 broadStone = textureLod(map, vMapUv, lod);
      vec3 averageStone = textureLod(map, vec2(0.5), 16.0).rgb;
      diffuseColor *= vec4(mix(averageStone, broadStone.rgb, 0.52), broadStone.a);
    #endif
  `);
}

// The exported limestone atlas has very dark midtones, and some walls also carry
// baked vertex shading. Match the reference after those two colors are multiplied,
// before the scene lights and shadows are applied. Both the map and its UVs stay shared.
function shadeLimestone(shader: T.WebGLProgramParametersWithUniforms) {
  softenStoneGrain(shader);
  shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", `
    vec3 stoneAlbedo = diffuseColor.rgb;
    #include <color_fragment>
    vec3 shadedStone = mix(stoneAlbedo, diffuseColor.rgb, 0.50);
    diffuseColor.rgb = sqrt(max(shadedStone, vec3(0.0))) * vec3(1.10, 1.19, 1.38);
  `);
}

async function loadModel(path:string) {
  const {scene,animations,parser} = await loader.loadAsync(urls["./mozi/models/"+path+".glb"]);
  scene.traverse(part => {
    if (!(part instanceof T.Mesh)) return;
    part.castShadow = part.receiveShadow = true;
    for (const material of Array.isArray(part.material) ? part.material : [part.material]) {
      if (!(material instanceof T.MeshStandardMaterial) || !material.map) continue;
      if (material.name.startsWith("Hewn limestone |")) material.onBeforeCompile = shadeLimestone;
      if (material.name.startsWith("Fieldstone |")) material.onBeforeCompile = softenStoneGrain;
    }
  });
  scene.userData.glowSamples = parser.json.extras?.glowSamples;
  scene.animations = animations;
  return scene;
}
function coreHaloMaterial(color: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 96;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(48,48,0,48,48,48);
  for (const [r,alpha] of [[0,1],[.34,.8],[.50,.42],[.72,.13],[1,0]]) {
    gradient.addColorStop(r, `rgba(255,255,255,${alpha})`);
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0,0,96,96);
  return new T.SpriteMaterial({color,map:new T.CanvasTexture(canvas),transparent:true,
    opacity:.22,depthWrite:false,blending:T.AdditiveBlending});
}
export async function preloadTowerModels(){
  const emberHalo = coreHaloMaterial(fireColors.ember), jadeHalo = coreHaloMaterial(fireColors.jade);
  for(const type of Object.keys(family) as TowerId[]){
    await Promise.all(["lv1","lv2","lv3","lv4a","lv4b"].map(async (tier,index)=>{
      const id=family[type]+"/"+tier;
      const scene = await loadModel(id);
      if(type==="barracks"){
        guards.set(id,await Promise.all([1,2,3].map(n=>loadModel("puppets/"+tier+"-"+n))));
      }
      const structure = type==="mage" ? scene.getObjectByName("tower")! : scene;
      const model=normalized(scene,2.15+.12*Math.min(index,3),structure);
      model.animations=scene.animations;
      footprints.set(id,baseFootprint(model,structure));
      if (type==="mage") {
        scene.traverse(part => { if (part.userData.battleProjectilePreview) part.visible=false; });
        model.userData.glowSamples=scene.userData.glowSamples;
        const halo = new T.Sprite(tier==="lv4b" ? jadeHalo : emberHalo);
        halo.name = "core-halo";
        halo.scale.setScalar(2.55);
        scene.getObjectByName("coreLight")!.add(halo);
      }
      models.set(id,model);
    }));
  }
}
export function towerModel(type:TowerId,level=1,branch?:Branch){
  return cloneRig(models.get(key(type,level,branch))!) as T.Group;
}
export function disposeTowerRig(model:T.Object3D) {
  model.traverse(part => {
    if (part instanceof T.SkinnedMesh) part.skeleton.dispose();
  });
}
export function guardModel(level:number,branch:Branch|undefined,index:number){
  return guards.get(key("barracks",level,branch))![index%3];
}
