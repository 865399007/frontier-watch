import { test } from "node:test";
import assert from "node:assert/strict";
import { TownWalking } from "../src/town-walking";
import { Game, damage } from "../src/game";
import { nodes, position, nearest, total, rules } from "../src/data";
const advance = (g: Game, n: number) => {
  for (let i = 0; i < n; i++) g.step(rules.step);
};
test("交易、护甲和路线", () => {
  const g = new Game();
  assert.equal(g.build(0, "arrow"), true);
  assert.equal(g.gold, 400);
  assert.equal(g.build(0, "mage"), false);
  g.upgrade(0);
  assert.equal(g.slots[0]?.level, 2);
  g.sell(0);
  assert.equal(g.gold, 420);
  assert.equal(damage(20, 0.5), 10);
  assert.equal(damage(20, 0.5, true), 20);
  assert.deepEqual(position(total + 1), { x: 11, z: -3 });
});
test("输入与暂停、休整、士兵复活", () => {
  const g = new Game();
  g.build(0, "barracks");
  assert.equal(g.armies.length, 2);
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
test("固定波次回归，可从准备阶段守完十波", () => {
  const g = new Game();
  for (const [i, id] of [
    [1, "arrow"],
    [5, "mage"],
    [0, "cannon"],
  ] as const)
    g.build(i, id);
  for (let w = 1; w <= 10; w++) {
    for (const [i, id] of [
      [3, "mage"],
      [6, "arrow"],
      [4, "barracks"],
      [2, "arrow"],
      [7, "mage"],
    ] as const)
      if (!g.slots[i]) g.build(i, id);
    for (const i of [1, 5, 0, 3, 6, 7, 2, 4]) g.upgrade(i);
    g.start();
    for (let j = 0; j < 5000 && g.phase === "fight"; j++) g.step(rules.step);
    assert.notEqual(g.phase, "lose");
  }
  assert.equal(g.phase, "win");
  assert.ok(g.stars > 0);
  assert.ok(g.kills > 0);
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

test("兵营士兵沿道路前往集结点，仅调动所选兵营", () => {
  const g = new Game();
  g.build(0, "barracks");
  g.build(1, "barracks");
  const otherPost = { ...g.armies[2].stance };
  const target = position(nearest(nodes[0]) + 1);
  const heroGoal = g.hero.route;
  assert.equal(g.rally(0, target), true);
  const order = g.armies[0].march;
  assert.equal(g.rally(0, position(total)), false);
  assert.equal(g.armies[0].march, order);
  advance(g, 1);
  assert.ok(g.armies[0].march);
  advance(g, 1500);
  for (const soldier of g.armies.filter(s => s.home === 0)) {
    assert.deepEqual(soldier.p, position(nearest(target)));
    assert.equal(soldier.march, undefined);
  }
  assert.deepEqual(g.armies[2].stance, otherPost);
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
      g.gold=1000;
      g.build(0,type);
      assert.equal(g.specialize(0,branch),false);
      g.upgrade(0);
      if(type==="barracks") assert.equal(g.armies.length,3);
      g.upgrade(0);
      if(type==="barracks") assert.equal(g.armies.length,4);
      const before=g.gold;
      g.gold=239;
      assert.equal(g.specialize(0,branch),false);
      g.gold=before;
      assert.ok(g.specialize(0,branch));
      assert.equal(g.gold,before-240);
      assert.equal(g.specialize(0,branch===0?1:0),false);
      if(type==="barracks") {
        assert.equal(g.armies.length,branch===0?5:4);
        assert.ok(g.armies.every(s=>s.role===(branch===0?"pike":"hammer") && s.level===3));
      }
      const refund=Math.floor(g.slots[0]!.spent*rules.refund);
      g.sell(0);
      assert.equal(g.gold,before-240+refund);
      assert.equal(g.armies.length,0);
    }
  }
});

test("投射物保留发射时的等级与专精，双目标和冰冻按实际分支生效", () => {
  for(const type of ["arrow","mage","cannon"] as const) for(const branch of [0,1] as const){
    const g=new Game();
    g.gold=2000;
    g.build(0,type);g.upgrade(0);g.upgrade(0);g.specialize(0,branch);
    const d=nearest(nodes[0]);
    for(let j=0;j<2;j++)g.enemies.push({type:"orc",facing:0,id:j+1,d:d+j*.2,p:position(d+j*.2),hp:1000,max:1000,stun:0,flash:0});
    g.step(rules.step);
    assert.equal(g.shots.length,(type==="arrow" && branch===0)||(type==="mage" && branch===1)?2:1);
    assert.ok(g.shots.every(s=>s.level===3 && s.branch===branch));
    g.sell(0);
    advance(g,15);
    assert.ok(g.enemies.some(e=>e.hp<1000));
    assert.equal(g.enemies.some(e=>e.stun>0),type==="mage" && branch===0);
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
      assert.equal(game.shots[0].damage,power(t));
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
});
