import {test} from "node:test";
import assert from "node:assert/strict";
import {
  armoryKey,buyGem,buySupply,changeArmory,claimStarChest,claimGem,drawGem,drawSupply,emptyArmory,freeGems,
  gemKey,mergeGems,readArmory,rewardBattle,setGem,socketCount,spendSupply,toggleSupply,towerGems,
} from "../src/armory";
import {Game,attackInterval,attackMultiplier,guardHP,range,splashRadius} from "../src/game";
import {nodes,position,rules} from "../src/data";
import {stats} from "../src/tower-stats";

test("战斗双货币：首通、创星、复刷与失败，购买与抽取不混用",()=>{
  const a=emptyArmory();
  assert.equal(rewardBattle(a,"outpost",0),false);
  assert.deepEqual(rewardBattle(a,"outpost",2),{jade:90,tickets:2});
  assert.deepEqual(rewardBattle(a,"outpost",3,2),{jade:45,tickets:1});
  assert.deepEqual(rewardBattle(a,"outpost",2,3),{jade:30,tickets:1});
  assert.equal(buyGem(a,"power"),"power:1");
  assert.equal(buySupply(a,"repair"),"repair");
  assert.equal(a.jade,110); assert.equal(a.tickets,4);
  assert.equal(drawSupply(a,()=>0),"repair");
  assert.equal(a.tickets,1); assert.equal(a.jade,110);
  assert.equal(drawGem(a,()=>0),false);
});
test("寻宝保底、首领礼、两颗相同合成及五级上限",()=>{
  const a=emptyArmory();
  a.tickets=60;
  assert.equal(claimGem(a,"power"),"power:1");
  assert.equal(claimGem(a,"tempo"),false);
  for(let i=0;i<5;i++) assert.equal(drawGem(a,()=>0),"power:1");
  assert.equal(drawGem(a,()=>0),"power:2");
  for(let i=6;i<19;i++) assert.ok(drawGem(a,()=>0));
  assert.equal(drawGem(a,()=>0),"power:3");
  assert.equal(a.tickets,0);
  assert.equal(mergeGems(a,"power:1"),"power:2");
  a.gems["power:4"]=2;
  assert.equal(mergeGems(a,"power:4"),"power:5");
  a.gems["power:5"]=2;
  assert.equal(mergeGems(a,"power:5"),false);
});
test("孔位权限、同属性互斥、跨塔借用与装备不参加合成",()=>{
  const a=emptyArmory(), atk=gemKey("power",1);
  a.gems[atk]=2;a.gems["power:2"]=1;a.gems["sight:1"]=1;a.gems["tempo:1"]=1;
  assert.equal(socketCount(11),1); assert.equal(socketCount(12),2);
  assert.equal(setGem(a,"arrow",1,atk,11),false);
  assert.equal(setGem(a,"mage",0,"sight:1",12),false);
  assert.equal(setGem(a,"arrow",0,atk,12),true);
  assert.equal(setGem(a,"arrow",1,"power:2",12),false);
  assert.equal(setGem(a,"arrow",1,"tempo:1",12),true);
  assert.equal(freeGems(a,atk),1);
  assert.equal(mergeGems(a,atk),false);
  assert.equal(setGem(a,"mage",0,atk,12),true);
  assert.equal(setGem(a,"cannon",0,atk,12),false);
  assert.deepEqual(towerGems(a,10).arrow,{power:.04});
  assert.deepEqual(towerGems(a,12).arrow,{power:.04,tempo:.03});
});
test("持久化校验；未保存的消费和失败条件不生效",()=>{
  let data:string|null=null;
  const store={
    getItem:(k:string)=>k===armoryKey?data:null,
    setItem:(_k:string,v:string)=>{data=v;},
  };
  assert.equal(changeArmory(a=>claimGem(a,"tempo"),store),"tempo:1");
  assert.equal(readArmory(store).gems["tempo:1"],1);
  assert.equal(changeArmory(a=>{a.jade=50;return false;},store),false);
  assert.equal(readArmory(store).jade,0);
  assert.equal(changeArmory(a=>claimGem(a,"power"),{...store,setItem(){throw Error();}}),false);
  assert.equal(readArmory(store).gems["power:1"],undefined);
  data=JSON.stringify({jade:-50,gems:{"power:1":1},sockets:{arrow:["power:1"],cannon:["power:1"]}});
  const a=readArmory(store);
  assert.equal(a.jade,0); assert.equal(a.sockets.arrow?.[0],"power:1");
  assert.equal(a.sockets.cannon?.[0],null);
});
test("两座塔继承同一镶嵌，进阶后保留，重开无镶嵌时还原",()=>{
  const g=new Game("hero",{arrow:{power:2,specialty:5}},{arrow:{power:.16,tempo:.12,sight:.25}});
  g.gold=10000;
  assert.ok(g.build(0,"arrow"));assert.ok(g.build(1,"arrow"));
  for(const t of [g.slots[0]!,g.slots[1]!]){
    assert.ok(Math.abs(attackMultiplier(t)-1.36)<1e-8);
    assert.ok(Math.abs(attackInterval(t)-stats(t).interval*.65)<1e-8);
    assert.equal(range(t),stats(t).range+.25);
  }
  g.upgrade(0);g.upgrade(0);g.specialize(0,1);
  assert.equal(g.slots[0]?.branch,1);assert.equal(g.slots[0]?.gemBonus?.power,.16);
  const clean=new Game();assert.ok(clean.build(0,"arrow"));
  assert.equal(attackMultiplier(clean.slots[0]!),1);
});
test("卫兵生命、投石范围和战备效果都进入实战规则",()=>{
  const g=new Game("hero",{cannon:{power:0,specialty:1}},{barracks:{armor:.2},cannon:{splash:.2}});
  g.gold=9999;g.build(0,"barracks");g.build(1,"cannon");
  assert.equal(g.armies[0].hp,72);assert.equal(guardHP(g.slots[0]!),72);
  assert.ok(Math.abs(splashRadius(g.slots[1]!)-1.6)<1e-8);
  const a=emptyArmory();
  a.supplies={repair:1,rally:1,slow:1};
  assert.equal(toggleSupply(a,"repair"),true);assert.equal(toggleSupply(a,"rally"),true);
  assert.equal(toggleSupply(a,"slow"),false);
  assert.equal(g.useSupply("repair",()=>spendSupply(a,"repair")),false);
  g.start();
  assert.equal(g.useSupply("repair",()=>spendSupply(a,"repair")),false);
  assert.equal(a.supplies.repair,1);
  g.hp=rules.hp-1;
  assert.equal(g.useSupply("repair",()=>spendSupply(a,"repair")),true);assert.equal(g.hp,rules.hp);
  assert.equal(a.supplies.repair,0);
  g.armies[0].hp=0;
  assert.equal(g.useSupply("rally",()=>spendSupply(a,"rally")),true);assert.equal(g.armies[0].hp,72);
  assert.equal(g.useSupply("slow",()=>spendSupply(a,"slow"),nodes[0]),true);
  assert.deepEqual(g.slowZone,{p:nodes[0],until:g.time+4});
  assert.equal(a.supplies.slow,0);
});
test("迟滞区域减速只影响地面敌军，四秒后消失",()=>{
  const g=new Game();g.start();g.hero.hp=0;g.hero.dead=99;
  const p=position(1);g.enemies=[
    {id:500,type:"goblin",d:1,p,hp:55,max:55,stun:0,flash:0,facing:0},
    {id:501,type:"bat",d:1,p,hp:55,max:55,stun:0,flash:0,facing:0},
  ];
  assert.ok(g.useSupply("slow",()=>true,p));
  g.step(rules.step);
  assert.ok(Math.abs(g.enemies[0].d-(1+1.35*rules.step*.65))<1e-8);
  assert.ok(Math.abs(g.enemies[1].d-(1+1.9*rules.step))<1e-8);
  g.time=4;g.step(rules.step);
  assert.equal(g.slowZone,undefined);
});
test("已镶宝石实际改变射出的弩箭伤害，不只是预览",context=>{
  context.mock.method(Math,"random",()=>.5);
  for(const gem of [0,.16]){
    const g=new Game("hero",{},{arrow:{power:gem,sight:.55}});
    g.hero.hp=0;g.hero.dead=99;
    assert.ok(g.build(0,"arrow"));
    assert.ok(g.build(1,"arrow"));
    const p={x:(nodes[0].x+nodes[1].x)/2,z:(nodes[0].z+nodes[1].z)/2};
    g.enemies=[{id:500,type:"goblin",d:1,p,hp:55,max:55,stun:0,flash:0,facing:0}];
    g.step(0);
    assert.equal(g.shots.length,2);
    for(const shot of g.shots)assert.ok(Math.abs(shot.damage-5*(1+gem))<1e-8);
  }
});

test("千钧碎石台的 0.90 边缘仅受碎岳石影响，仍不打空中且限两次",()=>{
  for(const gem of [0,.2]){
    const g=new Game("hero",{cannon:{power:0,specialty:1}},{cannon:{splash:gem}});
    g.hero.hp=0;g.hero.dead=99;g.gold=4000;
    assert.ok(g.build(0,"cannon"));g.upgrade(0);g.upgrade(0);g.specialize(0,1);
    const t=g.slots[0]!, center=position(1);
    const target={id:500,type:"goblin" as const,d:1,p:center,hp:1000,max:1000,stun:5,flash:0,facing:0};
    const edge={...target,id:501,p:{x:center.x+.90,z:center.z}};
    const bat={...target,id:502,type:"bat" as const};
    g.enemies=[target,edge,bat];
    const scatter=g as unknown as {scatter(tower:typeof t,p:typeof center,targets:(typeof target)[],count:number,damage:number):void};
    scatter.scatter(t,nodes[0],[target],3,50);
    const impact=g.shots[0].b;
    for(const shot of g.shots){shot.b={...impact};shot.t=shot.duration;}
    g.sell(0);
    const hits:number[]=[];g.onImpact=c=>hits.push(c.id);
    g.step(0);
    assert.equal(hits.filter(id=>id===500).length,2);
    assert.equal(hits.filter(id=>id===501).length,gem?2:0);
    assert.ok(!hits.includes(502));
  }
});

test("星级宝箱按档领取，重读存档后也不能重复领取",()=>{
  const a=emptyArmory();
  assert.equal(claimStarChest(a,"outpost",3,2),false);
  assert.deepEqual(claimStarChest(a,"outpost",2,2),{jade:40,tickets:1});
  const saved=readArmory({getItem:()=>JSON.stringify(a)});
  assert.equal(claimStarChest(saved,"outpost",2,3),false);
  assert.deepEqual(claimStarChest(saved,"outpost",1,3),{jade:20,tickets:0});
  assert.deepEqual(claimStarChest(saved,"outpost",3,3),{jade:60,tickets:2});
  assert.equal(saved.jade,120);
  assert.equal(saved.tickets,3);
});
