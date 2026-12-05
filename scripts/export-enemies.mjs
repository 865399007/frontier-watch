// Run: node --import tsx scripts/export-enemies.mjs <output-directory>
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import * as T from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { enemyTypes } from "../src/data.ts";
import { enemyModelIds, enemyStride, makeEnemyModel, poseEnemyModel } from "../src/enemy-models.ts";

class NodeFileReader {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then(result=>{this.result=result;this.onloadend?.();},error=>this.onerror?.(error));
  }
}
globalThis.FileReader=NodeFileReader;
const output=process.argv[2];
if(!output) throw new Error("Specify the GLB output directory.");
await mkdir(output,{recursive:true});
const exporter=new GLTFExporter();
const loader=new GLTFLoader();
const filenames={goblin:"shanxiao",wolf:"wolf-rider",orc:"rattan-puppet",
  bat:"dusk-bat",stone:"waystone-spirit",king:"locust-tree-king"};
for(const id of enemyModelIds){
  const model=makeEnemyModel(id);
  const isBat=id==="bat";
  const duration=isBat ? 2*Math.PI/16.5 : enemyStride[id]/enemyTypes[id].speed;
  const times=Array.from({length:25},(_,i)=>duration*i/24);
  const animated=[];
  model.traverse(o=>{if(o.userData.rest) animated.push({object:o,positions:[],rotations:[]});});
  for(const t of times){
    poseEnemyModel(model,id,t*enemyTypes[id].speed,t);
    for(const {object,positions,rotations} of animated){
      positions.push(...object.position.toArray());rotations.push(...object.quaternion.toArray());
    }
  }
  poseEnemyModel(model,id,0,0);
  const tracks=animated.flatMap(({object,positions,rotations})=>{
    const changes=(v,n)=>v.some((x,i)=>Math.abs(x-v[i%n])>1e-6);
    return [
      ...(changes(positions,3)?[new T.VectorKeyframeTrack(object.name+".position",times,positions)]:[]),
      ...(changes(rotations,4)?[new T.QuaternionKeyframeTrack(object.name+".quaternion",times,rotations)]:[]),
    ];
  });
  const clip=new T.AnimationClip(isBat?"Fly":"Locomotion",duration,tracks);
  const glb=await exporter.parseAsync(model,{binary:true,trs:true,animations:[clip]});
  const {scene,animations}=await loader.parseAsync(glb,"");
  const same=(a,b)=>a.distanceTo(b)<1e-4;
  const a=new T.Box3().setFromObject(model,true), b=new T.Box3().setFromObject(scene,true);
  assert.ok(same(a.min,b.min) && same(a.max,b.max),id+" changed bounds after round-trip");
  assert.equal(animations[0].name,clip.name);
  assert.equal(animations[0].tracks.length,tracks.length);
  const mixer=new T.AnimationMixer(scene);
  mixer.clipAction(animations[0]).play();
  mixer.update(duration*.23);
  const path=join(output,filenames[id]+".glb");
  await writeFile(path,new Uint8Array(glb));
  let draws=0,triangles=0;
  model.traverse(o=>{if(o.isMesh){draws++;triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;}});
  console.log(id,JSON.stringify({draws,triangles,bytes:glb.byteLength,min:a.min.toArray(),max:a.max.toArray()}));
}
