import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { enemyTypes } from "../src/data";
import { enemyBarHeight, enemyModelIds, enemyStride, makeEnemyModel, poseEnemyModel } from "../src/enemy-models";

test("six enemy rigs have valid faceted meshes, tall bars and grounded movement", () => {
  assert.deepEqual([...enemyModelIds].sort(),Object.keys(enemyTypes).sort());
  for (const id of enemyModelIds) {
    const model=makeEnemyModel(id);
    let parts=0, tris=0;
    model.traverse(o=>{
      if(!(o instanceof T.Mesh))return;
      parts++;
      const geo=o.geometry as T.BufferGeometry;
      assert.equal(geo.getAttribute("normal").count,geo.getAttribute("position").count);
      assert.equal(geo.getAttribute("color").count,geo.getAttribute("position").count);
      tris+=geo.getAttribute("position").count/3;
    });
    assert.ok(parts>=3 && parts<=15,id);
    assert.ok(tris>=400 && tris<=2200,id);
    for(let i=0;i<25;i++){
      poseEnemyModel(model,id,enemyStride[id]*i/24,i*2*Math.PI/(24*16.5));
      const b=new T.Box3().setFromObject(model,true);
      assert.ok(Number.isFinite(b.max.y),id);
      assert.ok(b.min.y>=-.082,id+" foot clipping "+b.min.y);
      assert.ok(b.max.y+.015<enemyBarHeight[id],id+" head at "+b.max.y);
    }
  }
});

test("pooled clones share render geometry without sharing pose or changing combat location", () => {
  const source=makeEnemyModel("wolf"), a=source.clone(), b=source.clone();
  const paw=(model:T.Object3D)=>model.getObjectByName("leg0")!;
  const snapshot=()=>paw(b).position.toArray();
  const before=snapshot();
  assert.equal((paw(a).children[0] as T.Mesh).geometry,(paw(b).children[0] as T.Mesh).geometry);
  poseEnemyModel(a,"wolf",.31,1,3);
  assert.notDeepEqual(paw(a).position.toArray(),before);
  assert.deepEqual(snapshot(),before);
  assert.deepEqual(a.position.toArray(),[0,0,0]);
  const state=paw(a).position.toArray();
  poseEnemyModel(a,"wolf",.31,4,3);
  assert.deepEqual(paw(a).position.toArray(),state);
});

test("folklore roster retains enemy IDs; featured props stay separate for editing", () => {
  assert.deepEqual(enemyModelIds.map(id=>enemyTypes[id].name),[
    "山魈","荒狼骑","藤盾山傀","暮翼蝠","碑石精","老槐妖王"
  ]);
  const wolf=makeEnemyModel("wolf");
  assert.ok(wolf.getObjectByName("saddle"));
  assert.ok(wolf.getObjectByName("rider"));
  assert.ok(wolf.getObjectByName("pennant"));
  assert.ok(makeEnemyModel("orc").getObjectByName("shield"));
  assert.ok(makeEnemyModel("stone").getObjectByName("waystone"));
});
