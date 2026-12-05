import { test } from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { makeEastGate } from "../src/town";
import { makeTownMountains, mountainBounds, mountainFields, mountainRiverHalf, mountainRiverX, mountainTower, mountainTreeSites, townTileHalf } from "../src/town-mountains";

test("one continuous terrain surrounds the original town footprint and carries the mountain river",()=>{
  const {group}=makeTownMountains({value:0},{value:0});
  const terrain=group.getObjectByName("continuous-town-terrain")!;
  const bounds=new T.Box3().setFromObject(terrain);
  assert.deepEqual([bounds.min.x,bounds.max.x,bounds.min.z,bounds.max.z],[-53,55,-53,35]);
  for(const p of [[0,0],[-townTileHalf+.1,0],[townTileHalf-.1,0],[0,-townTileHalf],[0,townTileHalf]]){
    const ray=new T.Raycaster(new T.Vector3(p[0],10,p[1]),new T.Vector3(0,-1,0));
    assert.ok(ray.intersectObject(terrain).length);
  }
  const mountainRiver=group.getObjectByName("mountain-river")!;
  const riverBounds=new T.Box3().setFromObject(mountainRiver);
  assert.equal(riverBounds.max.z,mountainBounds.maxZ);
  assert.ok(riverBounds.max.x<-townTileHalf);
  assert.ok(group.getObjectByName("mountain-waterfalls"));
  const ridge=group.getObjectByName("mountain-ridges")!;
  const atTower=new T.Raycaster(new T.Vector3(mountainTower.x,35,mountainTower.z),new T.Vector3(0,-1,0));
  assert.ok(Math.abs(atTower.intersectObject(ridge,true)[0].point.y-mountainTower.y)<.15);
});

test("outside crops and trees keep local scale and stay outside both city and water",()=>{
  assert.ok(mountainFields.length>=18);
  for(const [x,z] of mountainFields){
    assert.ok(Math.abs(x)>townTileHalf+2||Math.abs(z)>townTileHalf+1);
    assert.ok(Math.abs(x-mountainRiverX(z))>mountainRiverHalf(z)+2.0);
  }
  const trees=mountainTreeSites();
  assert.ok(trees.length>100);
  for(const t of trees)assert.ok(t.size>=.73&&t.size<=1.081);
});

test("East Gate keeps a clear archway through to the new continuous terrain",()=>{
  const gate=makeEastGate();gate.updateMatrixWorld(true);
  const downGate=new T.Vector3(0,0,-1);
  for(const x of [-.55,0,.55])for(const y of [.45,1.05]){
    assert.equal(new T.Raycaster(new T.Vector3(x,y,4),downGate,0,8).intersectObject(gate,true).length,0);
  }
  assert.ok(new T.Raycaster(new T.Vector3(1.7,.75,4),downGate,0,8).intersectObject(gate,true).length);
});

test("authored stone stairs meet the summit and riverbank decoration stays in the town scene",()=>{
  const {group}=makeTownMountains({value:0},{value:0});
  const stair=group.getObjectByName("summit-stair-and-viewing-terraces")!;
  const bounds=new T.Box3().setFromObject(stair);
  assert.ok(bounds.min.y<1 && Math.abs(bounds.max.y-mountainTower.y)<.8);
  assert.ok(bounds.max.z>=-31 && bounds.min.z<=-41);
  const greenery=group.getObjectByName("riverbank-and-terrace-plantings")!;
  assert.ok(greenery.children[0] instanceof T.Mesh);
  assert.ok(group.getObjectByName("waterfall-pool-ripples"));
});
