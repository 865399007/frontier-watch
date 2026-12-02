/// <reference types="vite/client" />
import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { TowerId, Branch } from "./data";
import { form } from "./tower-stats";
const urls = import.meta.glob<string>("./models/mozi-towers-glb/*.glb",{eager:true,query:"?url",import:"default"});
const families: TowerId[] = ["arrow","barracks","mage","cannon"];
const units = new Map<number,T.Group>();
const cache = new Map<number,T.Group>();

// Combine fixed parts by authored material. Keep each rotating assembly in its own pivot.
function combine(root:T.Object3D, relativeTo:T.Matrix4) {
  const groups = new Map<T.Material,T.BufferGeometry[]>();
  root.traverse(o=>{
    if (!(o instanceof T.Mesh)) return;
    const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    geo.applyMatrix4(new T.Matrix4().multiplyMatrices(relativeTo,o.matrixWorld));
    const parts = groups.get(o.material) ?? [];
    parts.push(geo);
    groups.set(o.material,parts);
  });
  const out = new T.Group();
  for(const [material,parts] of groups){
    const mesh = new T.Mesh(mergeGeometries(parts)!,material);
    mesh.castShadow = mesh.receiveShadow = true;
    out.add(mesh);
    parts.forEach(g=>g.dispose());
  }
  return out;
}
export async function preloadTowerModels() {
  const loader = new GLTFLoader();
  await Promise.all(Object.entries(urls).map(async ([path,url])=>{
    const id = Number(path.match(/\/(\d{2})_/)![1]);
    const {scene} = await loader.loadAsync(url);
    scene.updateMatrixWorld(true);
    const bounds = new T.Box3().setFromObject(scene);
    const size = bounds.getSize(new T.Vector3()), center=bounds.getCenter(new T.Vector3());
    const scale = (2.18 + .1*Math.min(id%10-1,3))/Math.max(size.x,size.z);
    const figure=scene.getObjectByProperty("name","GolemRoot") ?? scene.getObjectByProperty("name","SoldierRoot");
    let unit=figure;
    scene.traverse(o=>{if(!unit && o.name.startsWith("SoldierRoot"))unit=o;});
    if(unit){
      const bounds=new T.Box3().setFromObject(unit);
      const center=bounds.getCenter(new T.Vector3());
      const factor=1.55/(bounds.max.y-bounds.min.y);
      const basis=new T.Matrix4().makeScale(factor,factor,factor)
        .multiply(new T.Matrix4().makeTranslation(-center.x,-bounds.min.y,-center.z));
      units.set(id,combine(unit,basis));
    }
    const moving:T.Object3D[] = [];
    scene.traverse(o=>{if(o.name.startsWith("CrossbowRoot")) moving.push(o)});
    const model = new T.Group();
    const base = new T.Matrix4().makeScale(scale,scale,scale).multiply(new T.Matrix4().makeTranslation(-center.x,-bounds.min.y,-center.z));
    for(const part of moving){
      const pivot = new T.Vector3().setFromMatrixPosition(part.matrixWorld).applyMatrix4(base);
      const local = new T.Matrix4().makeTranslation(-pivot.x,-pivot.y,-pivot.z).multiply(base);
      const head=combine(part,local);
      head.name="crossbow-head";
      const forward=new T.Vector3(-1,0,0).transformDirection(part.matrixWorld);
      head.userData.restYaw=Math.atan2(forward.x,forward.z);
      head.position.copy(pivot);
      model.add(head);
      part.removeFromParent();
    }
    model.add(combine(scene,base));
    cache.set(id,model);
  }));
}
export function towerModel(type:TowerId,level=1,branch?:Branch) {
  return cache.get((families.indexOf(type)+1)*10+form({type,level,branch})+1)!.clone();
}

export function deployedUnit(type:TowerId,level:number,branch?:Branch){
  return units.get((families.indexOf(type)+1)*10+form({type,level,branch})+1)!;
}
