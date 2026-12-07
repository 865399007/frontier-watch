import { test } from "node:test";
import assert from "node:assert/strict";
import { TownCalendar, seasonDuration } from "../src/town-seasons";
import { TownWalking } from "../src/town-walking";
import { Game, damage, range } from "../src/game";
import { stages,stats,skillsFor } from "../src/tower-stats";
import { nodes, position, nearest, total, rules } from "../src/data";
const advance = (g: Game, n: number) => {
  for (let i = 0; i < n; i++) g.step(rules.step);
};
test("交易、护甲和路线", () => {
  const g = new Game();
  assert.equal(g.build(0, "arrow"), true);
  assert.equal(g.gold, 430);
  assert.equal(g.build(0, "mage"), false);
  g.upgrade(0);
  assert.equal(g.slots[0]?.level, 2);
  g.sell(0);
  assert.equal(g.gold, 428);
  assert.equal(damage(20, 0.5), 10);
  assert.equal(damage(20, 0.5, true), 20);
  assert.deepEqual(position(total + 1), { x: 11, z: -3 });
});
test("输入与暂停、休整、士兵复活", () => {
  const g = new Game();
  g.build(0, "barracks");
  assert.equal(g.armies.length, 3);
  g.armies[0].hp = 0;
  g.armies[0].timer = 1;
  g.start();
  g.pause();
  advance(g, 100);
  assert.equal(g.time, 0);
  g.pause();
  advance(g, 60);
  assert.ok(g.armies[0].hp > 0);
  assert.ok(g.enemies.length > 0);
  g.move([nodes[0]]);
  assert.deepEqual(g.hero.route, [nodes[0]]);
  for (let i = 0; i < 4; i++) assert.ok(g.skill(i, nodes[0]));
  assert.ok(!g.skill(0));
  g.toggleSpeed();
  assert.equal(g.speed, 2);
});
test("飞行过滤与目标策略", () => {
  const g = new Game(),
    p = nodes[0];
  g.enemies = ["bat", "goblin"].map((id, i) => ({
    id: i,
    type: id as "bat" | "goblin",
    p,
    d: 4 - i,
    hp: 20 + i,
    max: 55,
    stun: 0,
    flash: 0,
  }));
  for (const type of ["arrow", "mage", "cannon", "barracks"] as const) {
    const t = { type, level: 1, spent: 0, cd: 0, priority: 0 };
    assert.equal(
      g.targets(t, p)[0].type,
      ["arrow", "mage"].includes(type) ? "bat" : "goblin",
    );
  }
});
test("固定波次回归，可从准备阶段守完十波", (context) => {
  let seed=42;
  context.mock.method(Math,"random",()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  });
  const g = new Game("frost");
  const plan=[[6,"arrow"],[1,"arrow"],[4,"barracks"],[3,"barracks"],[7,"barracks"]] as const;
  for(let w=1;w<=10;w++){
    for(const [i,id] of plan) if(!g.slots[i])g.build(i,id);
    for(const [i] of plan){g.upgrade(i);g.upgrade(i);g.specialize(i,1);g.learn(i,1);}
    g.start();
    for(let j=0;j<7000 && g.phase==="fight";j++){
      if(j%20===0 && g.enemies.length){
        const front=g.enemies.reduce((a,b)=>a.d>b.d?a:b);
        g.skill(3,front.p);g.skill(2,front.p);g.skill(0);g.skill(1);
      }
      g.step(rules.step);
    }
    assert.notEqual(g.phase, "lose");
  }
  assert.equal(g.phase, "win");
  assert.ok(g.stars > 0);
  assert.ok(g.kills > 0);
});
test("暂停启用调试后本局金币与城镇生命无限", () => {
  const g = new Game();
  g.gold = 0;
  g.hp = 1;
  g.pause();
  g.enableDebug();
  assert.equal(g.paused, true);
  g.pause();
  assert.equal(g.build(0, "arrow"), true);
  g.upgrade(0);
  assert.equal(g.slots[0]?.level, 2);
  g.sell(0);
  assert.equal(g.gold, Infinity);
  g.start();
  advance(g, 60);
  assert.ok(g.enemies.length > 0);
  g.enemies[0].d = total;
  advance(g, 1);
  assert.equal(g.hp, Infinity);
  assert.equal(g.ended, false);
  const next = new Game();
  assert.equal(next.debugEnabled, false);
  assert.equal(next.hp, rules.hp);
  assert.equal(next.gold, rules.gold);
});
test("空防漏怪并进入失败结算", () => {
  const g = new Game();
  g.start();
  for (let i = 0; i < 24000 && !g.ended; i++) g.step(rules.step);
  assert.equal(g.phase, "lose");
  assert.equal(g.hp, 0);
});

test("英雄沿弯道转身，反向折返并在停稳后保持朝向", () => {
  const g = new Game();
  g.hero.p = {x: 0, z: 0};
  const bends = [{x: 2, z: 0}, {x: 2, z: 2}, {x: 4, z: 2}];
  g.move(bends);
  advance(g, 10);
  assert.equal(g.hero.facing, Math.PI/2);
  advance(g, 11);
  assert.equal(g.hero.facing, 0);
  advance(g, 120);
  assert.deepEqual(g.hero.p, bends[2]);
  const arrived = g.hero.facing;
  advance(g, 20);
  assert.equal(g.hero.facing, arrived);
  g.move([bends[1]]);
  g.step(rules.step);
  assert.ok(Math.cos(arrived - g.hero.facing) < -0.9);
});

test("命中反馈使用减伤后的数值，同一死亡只触发一次", () => {
  const g = new Game();
  g.start();
  advance(g, 1);
  const e = g.enemies[0];
  e.type = "orc";
  e.hp = 40;
  const impacts: number[] = [],
    sounds: string[] = [];
  g.onImpact = (h) => impacts.push(h.amount);
  g.onSound = (id) => sounds.push(id);
  g.hit(e, 20, false, "arrow", nodes[0]);
  assert.equal(impacts[0], damage(20, 0.65));
  assert.equal(e.hp, 40 - impacts[0]);
  g.hit(e, 50, true, "mage", nodes[1]);
  g.hit(e, 50, true, "mage", nodes[1]);
  assert.deepEqual(sounds, ["hurt-arrow", "hurt-mage"]);
  assert.equal(g.kills, 1);
  assert.equal(impacts.length, 2);
});

test("卫兵可在圈内自由集结，圈外指令沿射线截到边界", () => {
  const g = new Game();
  g.build(0, "barracks");
  g.build(1, "barracks");
  const otherPost = { ...g.armies[3].stance };
  const center = nodes[0], radius = range(g.slots[0]!);
  const heroGoal = g.hero.route;
  for (const distance of [radius * 0.4, radius * 3, 0]) {
    const target = {x:center.x + distance*0.6, z:center.z + distance*0.8};
    assert.ok(g.rally(0, target));
    advance(g, 240);
    const expected = Math.min(distance, radius);
    assert.ok(Math.abs(g.armies[0].stance.x - center.x - expected*0.6) < 1e-8);
    assert.ok(Math.abs(g.armies[0].stance.z - center.z - expected*0.8) < 1e-8);
    for (const s of g.armies.filter(s => s.home === 0)) {
      assert.ok(Math.hypot(s.stance.x-center.x, s.stance.z-center.z) <= radius + 1e-8);
      assert.equal(s.march, undefined);
    }
  }
  assert.deepEqual(g.armies[3].stance, otherPost);
  assert.equal(g.hero.route, heroGoal);
});

test("林间哨站的英雄可穿过桥面，不能走入溪水和据点", async () => {
  const { makeMap } = await import("../src/map");
  const { findHeroPath } = makeMap();
  const g = new Game();
  assert.deepEqual(findHeroPath(g.hero.p, {x: -9.93, z: 2.43}), []);
  assert.deepEqual(findHeroPath(g.hero.p, nodes[0]), []);
  assert.deepEqual(findHeroPath(g.hero.p, {x: 30, z: 0}), []);
  const destination = {x: -10.5, z: -1.2};
  g.move(findHeroPath(g.hero.p, destination));
  let crossed = false;
  for (let i = 0; i < 600; i++) {
    g.step(rules.step);
    if (Math.abs(g.hero.p.x + 8.5) < .12) {
      assert.ok(Math.abs(g.hero.p.z + 1.2) < .65);
      crossed = true;
    }
  }
  assert.ok(crossed);
  assert.deepEqual(g.hero.p, destination);
});

test("兵营士兵在集结点附近沿路接敌，近战后归队", () => {
  const g = new Game();
  g.build(0, "barracks");
  const soldier = g.armies[0], post = {...soldier.road};
  const d = post.d + 2.6;
  const enemy = {id: 777, type: "orc" as const, facing: 0, d, hp: 100, max: 100,
    p: position(d, post.lane), lane: post.lane, stun: 15, flash: 0};
  g.enemies.push(enemy);
  g.step(rules.step);
  assert.ok(soldier.road.d > post.d);
  assert.equal(enemy.hp, 100);
  advance(g, 30);
  assert.ok(enemy.hp < 100);
  assert.ok(Math.abs(soldier.road.d-post.d) <= 2.8);
  enemy.d += 5;
  enemy.p = position(enemy.d, post.lane);
  advance(g, 60);
  assert.deepEqual(soldier.road, post);
  assert.equal(soldier.targetId, undefined);
});

test("三级塔的两种进阶互斥，费用计入出售返还", () => {
  for (const type of ["arrow","mage","barracks","cannon"] as const) {
    for (const branch of [0,1] as const) {
      const g=new Game();
      g.gold=3000;
      g.build(0,type);
      assert.equal(g.specialize(0,branch),false);
      g.upgrade(0);
      if(type==="barracks") assert.equal(g.armies.length,3);
      g.upgrade(0);
      if(type==="barracks") assert.equal(g.armies.length,3);
      const before=g.gold;
      const price=stages[type][3+branch].cost;
      g.gold=price-1;
      assert.equal(g.specialize(0,branch),false);
      g.gold=before;
      assert.ok(g.specialize(0,branch));
      assert.equal(g.gold,before-price);
      assert.equal(g.specialize(0,branch===0?1:0),false);
      if(type==="barracks") {
        assert.equal(g.armies.length,3);
        assert.ok(g.armies.every(s=>s.role===(branch===0?"soldier":"pike") && s.level===3));
      }
      const refund=Math.floor(g.slots[0]!.spent*rules.refund);
      g.sell(0);
      assert.equal(g.gold,before-price+refund);
      assert.equal(g.armies.length,0);
    }
  }
});

test("投射物保留发射时的等级与专精，双弩和碎石按分支分射", () => {
  for(const type of ["arrow","mage","cannon"] as const) for(const branch of [0,1] as const){
    const g=new Game();
    g.gold=2000;
    g.build(0,type);g.upgrade(0);g.upgrade(0);g.specialize(0,branch);
    const d=nearest(nodes[0]);
    for(let j=0;j<2;j++)g.enemies.push({type:"orc",facing:0,id:j+1,d:d+j*.2,p:position(d+j*.2),hp:1000,max:1000,stun:0,flash:0});
    g.step(rules.step);
    if(type==="mage" && branch===1){advance(g,15);assert.ok(g.enemies.some(e=>e.debuffs?.length));continue;}
    assert.equal(g.shots.length,type==="cannon" && branch===1?5:type==="arrow" && branch===0?2:1);
    assert.ok(g.shots.every(s=>s.level===3 && s.branch===branch));
    g.sell(0);
    advance(g,15);
    assert.ok(g.enemies.some(e=>e.hp<1000));
    assert.ok(g.enemies.every(e=>e.stun===0));

  }
});

test("主角守位待敌、近距离迎击，脱战后归位", () => {
  const g = new Game();
  g.findHeroPath = (_from, to) => [to];
  const post = {...g.hero.p};
  g.start();
  advance(g, 60);
  assert.deepEqual(g.hero.p, post);
  const d = nearest(post) + 2.5;
  const enemy = {id: 700, type: "orc" as const, facing: 0, d, hp: 100, max: 100,
    p: position(d), stun: 20, flash: 0};
  g.enemies.push(enemy);
  advance(g, 90);
  assert.ok(enemy.hp < 100);
  assert.notDeepEqual(g.hero.p, post);
  enemy.hp = 0;
  advance(g, 60);
  assert.deepEqual(g.hero.p, post);
  const destination = {x: post.x - 4, z: post.z};
  g.move([destination]);
  advance(g, 60);
  assert.deepEqual(g.hero.p, destination);
});

test("同营小兵跨出常规索敌范围支援，敌人只对一人造成近战伤害", () => {
  const g = new Game();
  g.build(0, "barracks");
  const [helper, defender] = g.armies;
  const d = defender.post.d + 2.5;
  const enemy = {id: 701, type: "orc" as const, facing: 0, d, hp: 900, max: 900,
    p: position(d), stun: 10, flash: 0};
  assert.ok(d-helper.post.d > 2.8);
  g.enemies.push(enemy);
  advance(g, 80);
  assert.equal(helper.targetId, enemy.id);
  assert.ok(helper.cd > 0 && defender.cd > 0);
  enemy.stun = 0;
  const before = g.armies.map(s => s.hp);
  g.step(rules.step);
  assert.equal(g.armies.filter((s,i) => s.hp < before[i]).length, 1);
});

test("霜羽先知冻结飞行敌人，冰矢最多选三个目标", () => {
  const g = new Game("frost");
  assert.equal(g.hero.hp, 110);
  assert.equal(g.skill(1), false);
  for (let i = 0; i < 4; i++) {
    const d = nearest(g.hero.p) + 2 + i * .2;
    g.enemies.push({id:i, type:"bat", facing:0, d, p:position(d), hp:100, max:100, stun:0, flash:0});
  }
  assert.ok(g.skill(0));
  assert.ok(g.enemies.every(e => e.stun === 2.5));
  assert.ok(g.skill(1));
  assert.deepEqual(g.shots.map(s => s.target), [0,1,2]);
  advance(g, 12);
  assert.ok(g.enemies[0].hp < g.enemies[3].hp);
});

test("熔炉铁卫的震击只影响地面敌人，壁垒减轻近战伤害", () => {
  const g = new Game("forge");
  const d = nearest(g.hero.p);
  for (const type of ["orc","bat"] as const)
    g.enemies.push({id:g.enemies.length, type, facing:0,d,p:position(d),hp:500,max:500,stun:0,flash:0});
  assert.ok(g.skill(0));
  assert.ok(g.enemies[0].hp < 500);
  assert.equal(g.enemies[1].hp,500);
  g.hero.hp = 150;
  g.enemies[0].stun = 0;
  assert.ok(g.skill(1));
  assert.equal(g.hero.hp,174);
  g.step(rules.step);
  assert.ok(Math.abs(174-g.hero.hp-5*.35*rules.step)<1e-8);
});

test("科技点强化连弩塔射击、炮弹范围和法师塔与兵营的半径", async () => {
  const {range,power} = await import("../src/game");
  const bonus = {power:2, specialty:3};
  for (const type of ["arrow","cannon","barracks","mage"] as const) {
    const game = new Game("hero", {[type]:bonus});
    game.build(0,type);
    const t = game.slots[0]!;
    const base = {...t,training:undefined};
    assert.equal(power(t),Math.round(power(base)*1.2));
    assert.ok(Math.abs(range(t)-range(base)-(type==="mage" || type==="barracks" ? .9 : 0))<1e-8);
    if (type === "arrow" || type === "cannon") {
      const d=nearest(nodes[0]);
      game.enemies.push({id:1,type:"orc",facing:0,d,p:position(d),hp:500,max:500,stun:5,flash:0});
      game.step(rules.step);
      assert.ok(game.shots[0].damage>=stats(t).min*1.2 && game.shots[0].damage<=stats(t).max*1.2);
      if(type==="arrow") assert.ok(Math.abs(t.cd - .85 * (await import("../src/data")).towers.arrow.interval)<1e-8);
      else assert.ok(Math.abs(game.shots[0].blastBonus!-.6)<1e-8);
    }
  }
});

test("船夫随船体再次合批时保留服色、肤色和斗笠色", async () => {
  const T = await import("three");
  const {batch, box} = await import("../src/art");
  const pilot = new T.Group();
  for (const color of ["#547978", "#d5a37b", "#c3a06a"]) box(pilot,color,0,0,0,1,1,1);
  const dressed = batch(pilot);
  const colors = (group: typeof dressed) =>
    (group.children[0] as import("three").Mesh).geometry.getAttribute("color").array;
  assert.deepEqual(colors(batch(dressed)), colors(dressed));
});

test("市民选择完整绕行路线，保留占位并在死巷中让行", () => {
  const streets = new TownWalking((x,z) => x >= 0 && x <= 2 && z >= 0 && z < 1);
  streets.keepConnected(0,0);
  const start = streets.spawn(0,0);
  const blocker = streets.spawn(.62,0);
  const goal = streets.nearest(1.86,0);
  const route = streets.plan(start,goal,-1,0).reverse();
  assert.equal(route.at(-1),goal);
  assert.equal(route.includes(blocker),false);
  assert.equal(new Set(route).size,route.length);
  assert.equal(streets.reserve(blocker),false);
  const exit = route[0];
  assert.equal(streets.plan(start,goal,exit,0).at(-1),exit);
  // A resident confined to the first street must wait if the only detour leaves it.
  const inside=(cell:number)=>streets.z(cell)===0;
  assert.deepEqual(streets.plan(start,goal,exit,0,inside),[]);
  streets.release(blocker);
  assert.equal(streets.plan(start,goal,blocker,0,inside)[0],goal);
});

test("八个进阶的十八项技能分别购买三级，全部计入出售",()=>{
  let count=0;
  for(const type of ["arrow","barracks","mage","cannon"] as const)for(const branch of [0,1] as const){
    const g=new Game();
    g.gold=5000;
    g.build(0,type);g.upgrade(0);g.upgrade(0);g.specialize(0,branch);
    const tower=g.slots[0]!;
    for(const [i,skill] of skillsFor(tower).entries()){
      count++;
      for(const cost of skill.cost){
        const before=g.gold;
        assert.ok(g.learn(0,i));
        assert.equal(g.gold,before-cost);
      }
      assert.equal(g.learn(0,i),false);
    }
    if(type==="mage" && branch===1){
      assert.equal(g.armies.length,0);
      assert.equal(g.rally(0,position(nearest(nodes[0]))),false);
    }
    const spent=tower.spent;
    assert.equal(g.gold,5000-spent);
    g.sell(0);
    assert.equal(g.gold,5000-spent+Math.floor(spent*.6));
  }
  assert.equal(count,18);
});

test("双机连弩可集中射击，淬毒刷新后每秒仅结算一次",()=>{
  const g=new Game();g.gold=3000;
  g.build(0,"arrow");g.upgrade(0);g.upgrade(0);g.specialize(0,0);g.learn(0,0);
  const d=nearest(nodes[0]);
  const target={id:71,type:"orc" as const,d,p:position(d),facing:0,hp:500,max:500,flash:0,stun:10};
  g.enemies=[target];
  g.step(rules.step);
  assert.deepEqual(g.shots.map(s=>s.target),[71,71]);
  g.sell(0);advance(g,10);
  const before=target.hp;
  advance(g,30);
  assert.equal(before-target.hp,5);
});

test("碎石齐射仅攻击地面，每轮对单个敌人最多命中两枚",()=>{
  const g=new Game();g.gold=3000;
  g.build(0,"cannon");g.upgrade(0);g.upgrade(0);g.specialize(0,1);
  const start=nearest(nodes[0]);
  g.enemies=["bat","orc","goblin","wolf"].map((type,i)=>({
    id:10+i,type:type as "bat"|"orc"|"goblin"|"wolf",resist:0,d:start+i*.35,p:position(start+i*.35),
    facing:0,hp:1000,max:1000,flash:0,stun:5
  }));
  g.step(rules.step);
  assert.equal(g.shots.length,5);
  g.sell(0);
  const hits:{id:number;amount:number}[]=[];
  g.onImpact=c=>hits.push(c);
  advance(g,16);
  assert.ok(hits.length>0);
  assert.ok(hits.every(h=>h.id!==10 && hits.filter(other=>other.id===h.id).length<=2));
});

test("爆炎射线对首领结算能量抗性，逆火不能击退首领",()=>{
  const g=new Game();g.gold=3000;
  g.build(0,"mage");g.upgrade(0);g.upgrade(0);g.specialize(0,0);g.learn(0,0);g.learn(0,1);
  const d=nearest(nodes[0]);
  g.enemies=[{type:"king",id:20,p:position(d),d,hp:1000,max:1000,facing:0,stun:0,flash:0,resist:.2}];
  g.step(rules.step);
  assert.equal(g.enemies[0].hp,880);
  assert.ok(g.enemies[0].d>=d);
});

test("瀑布水纹在立面和岩台上保持相同尺度", async () => {
  const { makeTownMountains } = await import("../src/town-mountains");
  const { Mesh, Vector3 } = await import("three");
  const { group } = makeTownMountains({value:0}, {value:0});
  const sheet = group.getObjectByName("cascade-curtain");
  assert.ok(sheet instanceof Mesh);
  const position = sheet.geometry.getAttribute("position");
  const uv = sheet.geometry.getAttribute("uv");
  const a = new Vector3(), b = new Vector3();
  // Comparing all three edges also catches shear at the change of slope.
  for (let tri = 0; tri < position.count; tri += 3) {
    for (let k = 0; k < 3; k++) {
      const i = tri + k, j = tri + (k + 1) % 3;
      const world = a.fromBufferAttribute(position,i).distanceTo(b.fromBufferAttribute(position,j));
      const mapped = Math.hypot(uv.getX(i)-uv.getX(j), uv.getY(i)-uv.getY(j));
      assert.ok(Math.abs(mapped-world) < .001*Math.max(1,world));
    }
  }
});

test("主城沿用扩建前的地块轮廓，底面闭合并承托桥头、农田和山脚",async()=>{
  const {outline}=await import("../src/biomes");
  const {makeValleyTerrain,mountainRiverX,onValleyGround}=await import("../src/town-valley");
  const {mountainFields,mountainRiverHalf}=await import("../src/town-mountains");
  const {ridgeGeometry,ridges}=await import("../src/town-ridges");
  const {ground,water}=makeValleyTerrain();
  const p=ground.getAttribute("position"),edges=new Map<string,number>();
  for(let i=0;i<p.count;i+=3){
    const keys=[i,i+1,i+2].map(j=>[p.getX(j),p.getY(j),p.getZ(j)].join(","));
    if(new Set(keys).size<3)continue;
    for(let k=0;k<3;k++){
      const edge=[keys[k],keys[(k+1)%3]].sort().join("/");
      edges.set(edge,(edges.get(edge)??0)+1);
    }
  }
  assert.ok([...edges.values()].every(n=>n===2));
  assert.ok(onValleyGround(0,33.1,1.25));
  for(const p of outline(25.8,.7)){
    const dx=p.x*57.6/25.8,dz=p.z*47.15/25.8;
    assert.ok(onValleyGround(.8+dx*.98,-11.25+dz*.98,0));
    assert.equal(onValleyGround(.8+dx*1.02,-11.25+dz*1.02,0),false);
  }
  for(const [x,z] of mountainFields)assert.ok(onValleyGround(x,z,2.7));
  for(const ridge of ridges){
    const g=ridgeGeometry(ridge),points=g.getAttribute("position");
    for(let i=0;i<points.count;i++)if(points.getY(i)<.20)
      assert.ok(onValleyGround(points.getX(i),points.getZ(i),.12));
    g.dispose();
  }
  const w=water.getAttribute("position"),uv=water.getAttribute("uv");
  for(let i=0;i<w.count;i++){
    const z=w.getZ(i);
    assert.equal(uv.getY(i),z);
    if(z>23){
      const bank=mountainRiverX(z)+(2*uv.getX(i)-1)*mountainRiverHalf(z);
      assert.ok(Math.abs(w.getX(i)-bank)<.00001);
    }
  }
  ground.dispose();water.dispose();
});

test("主城四季依次轮换，手选季节在刷新后保持",()=>{
  const start=1_800_000_000_000;
  const calendar=new TownCalendar({},start);
  for(let i=0;i<=4;i++){
    const t=start+i*seasonDuration;
    calendar.update(t);calendar.update(t+800);
    assert.equal(calendar.current,i%4);assert.equal(calendar.weights.value.getComponent(i%4),1);
  }
  const now=start+5*seasonDuration;
  calendar.select("winter",now);calendar.update(now+seasonDuration);
  assert.equal(calendar.current,3);
  const restored=new TownCalendar({mode:calendar.mode,epoch:calendar.epoch},now+seasonDuration);
  assert.equal(restored.current,3);
  restored.select("auto",now+seasonDuration);assert.equal(restored.current,3);
  restored.update(now+2*seasonDuration);assert.equal(restored.current,0);
});

test("换季中途改选时从当前画面过渡，损坏的设置回到春季",()=>{
  const now=1_800_000_000_000,calendar=new TownCalendar({mode:"other",epoch:-1},now);
  assert.equal(calendar.mode,"auto");assert.equal(calendar.current,0);
  calendar.select("winter",now);calendar.update(now+400);
  const halfway=calendar.weights.value.clone();
  assert.ok(halfway.x>0 && halfway.w>0);
  calendar.select("autumn",now+400);
  assert.ok(halfway.equals(calendar.weights.value));
  calendar.update(now+1200);
  assert.deepEqual(calendar.weights.value.toArray(),[0,0,1,0]);
});

test("正门和东门的石桥跨过两岸，拱洞留出水面净空", async () => {
  const { gateBridge, nearMoat, southBridge, eastBridge } = await import("../src/town-moat");
  const { southGateBridge, townPavingRepeat } = await import("../src/town-masonry");
  const { Mesh, MeshStandardMaterial, Raycaster, Vector3 } = await import("three");
  const paving=new MeshStandardMaterial();
  for(const site of [southBridge,eastBridge]){
    const bridge=site===southBridge?southGateBridge(paving):gateBridge(site);
    bridge.updateMatrixWorld(true);
    for(const offset of [-site.halfSpan+.02,0,site.halfSpan-.02]){
      const x=site.x+Math.sin(site.yaw)*offset,z=site.z+Math.cos(site.yaw)*offset;
      const down=new Raycaster(new Vector3(x,4,z),new Vector3(0,-1,0));
      const hit=down.intersectObject(bridge)[0],surface=hit?.point.y;
      assert.equal(nearMoat(x,z,0),offset===0);
      assert.ok(surface!==undefined && (offset===0?surface>1:Math.abs(surface-.15)<.09));
      if(site===southBridge){
        assert.ok(hit.object instanceof Mesh);
        assert.equal(hit.object.material,paving);
        assert.ok(hit.uv && Math.abs(hit.uv.x-x/townPavingRepeat)<1e-5 && Math.abs(hit.uv.y-z/townPavingRepeat)<1e-5);
      }
    }
    const flow=new Vector3(Math.cos(site.yaw),0,-Math.sin(site.yaw));
    const origin=new Vector3(site.x,.48,site.z).addScaledVector(flow,-site.width);
    assert.equal(new Raycaster(origin,flow,0,site.width*2).intersectObject(bridge).length,0);
  }
});

test("山梯行走面连接上下平台，同一梯段内高度连续", async()=>{
  const {summitWalkHeight}=await import("../src/town-summit");
  for(const [start,end] of [
    [[-9.75,-25.04,.20],[-7.96,-28.91,2.62]],
    [[3.87,-38.78,10.02],[-3.11,-37.85,14.90]]
  ]){
    for(let i=0;i<=100;i++){
      const t=i/100,[x,z,y]=start.map((v,k)=>v+(end[k]-v)*t);
      const floor=summitWalkHeight(x,z);
      assert.ok(floor!==undefined && Math.abs(floor-y)<1e-6);
    }
  }
});

test("城内居民能从真实城门过桥和上下山，寻路不穿水面或陡坎", async()=>{
  const {residentSurface}=await import("../src/town");
  const {eastBridge}=await import("../src/town-moat");
  const {westGateZ,mountainRiverX}=await import("../src/town-mountains");
  const grid=new TownWalking(residentSurface);
  grid.keepConnected(0,12);
  const start=grid.nearest(0,12);
  for(const [x,z] of [[-45.9,19.3],[44,20.7],[-4.65,-40.1]]){
    const goal=grid.nearest(x,z);
    assert.ok(Math.hypot(grid.x(goal)-x,grid.z(goal)-z)<.65);
    for(const [from,to] of [[start,goal],[goal,start]]){
      const path=grid.plan(from,to,-1,0).reverse();
      assert.equal(path.at(-1),to);
      const via=path.some(i=>x< -30 ? Math.abs(grid.x(i)-mountainRiverX(westGateZ))<.5 && Math.abs(grid.z(i)-westGateZ)<.55 :
        x>30 ? Math.abs(grid.x(i)-eastBridge.x)<.5 && Math.abs(grid.z(i)-eastBridge.z)<.85 :
        Math.abs(grid.x(i)+9.12)<.68 && Math.abs(grid.z(i)+23)<.5);
      assert.ok(via);
    }
  }
  assert.ok(grid.height(grid.nearest(-4.65,-40.1))>16);
  assert.equal(residentSurface(eastBridge.x,4),undefined);
  assert.equal(residentSurface(mountainRiverX(westGateZ),westGateZ+2),undefined);
});

test("主城资源只按自然换季结算，读档补发且手动换季不能重复领取",()=>{
  const epoch=1_800_000_000_000;
  const now=epoch+12*seasonDuration;
  const calendar=new TownCalendar({mode:"auto",epoch},now);
  assert.equal(calendar.harvests(now),0);
  assert.equal(calendar.harvests(now+seasonDuration-1),0);
  assert.equal(calendar.harvests(now+seasonDuration),1);
  const resumed=new TownCalendar(calendar.snapshot(),now+5*seasonDuration);
  assert.equal(resumed.harvests(now+5*seasonDuration),5);
  resumed.select("winter",now+5*seasonDuration);
  resumed.select("summer",now+6*seasonDuration);
  assert.equal(resumed.harvests(now+8*seasonDuration),5);
  resumed.select("auto",now+8*seasonDuration);
  assert.equal(resumed.harvests(now+8*seasonDuration),5);
  assert.equal(resumed.harvests(now+9*seasonDuration),6);
});
