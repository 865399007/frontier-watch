/// <reference types="vite/client" />
import * as T from "three";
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
async function loadModel(path:string) {
  const {scene,animations,parser} = await loader.loadAsync(urls["./mozi/models/"+path+".glb"]);
  scene.traverse(part => {
    if (!(part instanceof T.Mesh)) return;
    part.castShadow = part.receiveShadow = true;
  });
  scene.userData.glowSamples = parser.json.extras?.glowSamples;
  scene.animations = animations;
  return scene;
}
const pending=new Map<string,Promise<void>>();
export function loadTowerTier(type:TowerId, level:number, branch?:Branch){
  const id=key(type,level,branch);
  if(models.has(id))return Promise.resolve();
  const active=pending.get(id);
  if(active)return active;
  const tier=id.split("/")[1];
  const load=Promise.all([
    loadModel(id),
    type==="barracks" ? Promise.all([1,2,3].map(n=>loadModel("puppets/"+tier+"-"+n))) : [],
  ]).then(([scene,puppets])=>{
    const structure=type==="mage" ? scene.getObjectByName("tower")! : type==="arrow" ? scene.getObjectByName("TowerBody")! : scene;
    const model=normalized(scene,2.15+.12*Math.min(level-1,3),structure);
    model.animations=scene.animations;
    footprints.set(id,baseFootprint(model,structure));
    if(type==="mage"){
      scene.traverse(part=>{if(part.userData.battleProjectilePreview)part.visible=false;});
      model.userData.glowSamples=scene.userData.glowSamples;
    }
    if(puppets.length)guards.set(id,puppets);
    models.set(id,model);
  }).finally(()=>pending.delete(id));
  pending.set(id,load);
  return load;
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
