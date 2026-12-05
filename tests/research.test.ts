import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readResearch,researchKey,researchNodeState,saveResearchRank,selectResearchRank,spentPoints} from '../src/research';
import {Game,attackMultiplier,attackInterval,range,splashRadius} from '../src/game';

test('两条分支独立，科技节点只能按前置等级依次研究',()=>{
  const saved={arrow:{power:1,specialty:0}};
  assert.equal(researchNodeState(saved,4,'arrow','power',1),'learned');
  assert.equal(researchNodeState(saved,4,'arrow','power',2),'ready');
  assert.equal(researchNodeState(saved,4,'arrow','power',3),'locked');
  assert.equal(researchNodeState(saved,1,'arrow','specialty',1),'funds');
  assert.equal(selectResearchRank(saved,4,'arrow','power',3,'learn'),false);
  const next=selectResearchRank(saved,4,'arrow','specialty',1,'learn');
  assert.deepEqual(next,{arrow:{power:1,specialty:1}});
  assert.equal(saved.arrow.specialty,0);
});
test('只能退掉本分支最高节点，退点可用于另一塔系',()=>{
  const legacy={arrow:{power:2,specialty:1}};
  assert.equal(selectResearchRank(legacy,3,'arrow','power',1,'refund'),false);
  const next=selectResearchRank(legacy,3,'arrow','power',2,'refund');
  assert.ok(next); assert.equal(spentPoints(next),2);
  const other=selectResearchRank(next,3,'barracks','power',1,'learn');
  assert.ok(other); assert.equal(other.barracks?.power,1); assert.equal(spentPoints(other),3);
});
test('旧版阶级存档自动点亮对应节点，加退点保存在原键',()=>{
  let value=JSON.stringify({mage:{power:4,specialty:1},cannon:{power:1,specialty:1}});
  const store={getItem:(key:string)=>key===researchKey?value:null,
    setItem:(key:string,v:string)=>{assert.equal(key,researchKey);value=v;}};
  const old=readResearch(8,store);
  assert.equal(spentPoints(old),7);
  assert.equal(researchNodeState(old,8,'mage','power',4),'learned');
  assert.equal(saveResearchRank(8,'mage','power',5,'learn',store),true);
  assert.equal(JSON.parse(value).mage.power,5);
  assert.equal(saveResearchRank(8,'cannon','specialty',2,'learn',store),false);
  assert.equal(saveResearchRank(8,'mage','power',5,'refund',store),true);
  assert.equal(readResearch(8,store).mage?.power,4);
});
test('各分支仍走原有战斗数值，跟宝石照常叠加',()=>{
  const research={arrow:{power:2,specialty:2},mage:{power:0,specialty:1},cannon:{power:0,specialty:1}};
  const game=new Game('hero',research,{arrow:{power:.04}});
  game.gold=9999;
  for(const [i,id] of ['arrow','mage','cannon'].entries())assert.ok(game.build(i,id as 'arrow'|'mage'|'cannon'));
  assert.ok(Math.abs(attackMultiplier(game.slots[0]!)-1.24)<1e-8);
  assert.ok(Math.abs(attackInterval(game.slots[0]!)-.54)<1e-8);
  assert.equal(range(game.slots[1]!),4.8);
  assert.equal(splashRadius(game.slots[2]!),1.4);
});
