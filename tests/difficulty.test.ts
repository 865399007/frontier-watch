import { test } from "node:test";
import assert from "node:assert/strict";
import { difficultyOpen, levelOpen, recordKey } from "../src/difficulty";
import { missions } from "../src/missions";

test("各难度需要逐关通关，旧成绩仅计入普通难度", () => {
  const records:Record<string,number> = {};
  const platform = {best:0, sound:false, bestFor:(key:string)=>records[key]??0,
    save(){}, toggle(){}, play(){}};
  for (const m of missions.slice(0,10)) records[m.id]=3;
  records[missions[0].id]=2;
  assert.equal(difficultyOpen(platform,"hard"),false);
  records[missions[0].id]=3;
  assert.equal(levelOpen(platform,missions[0].id,"hard"),true);
  assert.equal(levelOpen(platform,missions[1].id,"hard"),false);
  assert.equal(difficultyOpen(platform,"hell"),false);
  for (const m of missions.slice(0,10)) records[recordKey(m.id,"hard")]=3;
  assert.equal(levelOpen(platform,missions[10].id,"hard"),false);
  records[missions[10].id]=1;
  assert.equal(levelOpen(platform,missions[10].id,"hard"),true);
  assert.equal(levelOpen(platform,missions[0].id,"hell"),true);
  assert.equal(levelOpen(platform,missions[1].id,"hell"),false);
});
