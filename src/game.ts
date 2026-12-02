import type { Research, Training } from "./research";
import { heroes, type HeroId } from "./heroes";
import { towerShotHeight } from "./data";
import { Pool } from "./pool";
import {
  dist,
  enemyTypes as types,
  nearest, approaches, roadSpot,
  nodes,
  Point,
  position,
  rules as R,
  total,
  TowerId, Branch, branchCost,
  towers,
  waves,
  EnemyId,
  validate,
} from "./data";
function heading(from: Point, to: Point, previous: number) {
  const dx = to.x - from.x,
    dz = to.z - from.z;
  return dx * dx + dz * dz > 1e-10 ? Math.atan2(dx, dz) : previous;
}
export type Enemy = {
  lane?: number;
  facing: number;
  id: number;
  type: EnemyId;
  d: number;
  hp: number;
  max: number;
  stun: number;
  flash: number;
  nextSwing?: number;
  p: Point;
};
export type SoldierRole = "soldier" | "pike" | "hammer";
type Soldier = {
  walkDistance: number;
  lastStep: number;
  lastStrike: number;
  role: SoldierRole;
  facing: number;
  stance: Point;
  road: ReturnType<typeof roadSpot>;
  post: ReturnType<typeof roadSpot>;
  march?: { goal: number; goalLane: number };
  targetId?: number;
  hp: number;
  timer: number;
  cd: number;
  p: Point;
  home: number;
  level: number;
  expires: number;
};
export type Tower = {
  training?: Training;
  rightBarrel?: boolean;
  branch?: Branch;
  type: TowerId;
  level: number;
  spent: number;
  cd: number;
  priority: number;
};
export type Shot = {
  blastBonus?: number;
  launchHeight?: number;
  level: number;
  branch?: Branch;
  a: Point;
  b: Point;
  target: number;
  type: TowerId;
  damage: number;
  t: number;
  duration: number;
};
export type Strike =
  | "arrow"
  | "mage"
  | "cannon"
  | "melee"
  | "claw"
  | "shield"
  | "blast";
export type AttackCue = {
  level?: number;
  branch?: Branch;
  kind: Strike;
  source: Point;
  target: Point;
  height: number;
};
export type ImpactCue = {
  level?: number;
  branch?: Branch;
  kind: Strike;
  source: Point;
  p: Point;
  id: number;
  type: EnemyId;
  facing: number;
  amount: number;
  lethal: boolean;
};
export const effectLifetime = 0.65;
export type Effect = { p: Point; type: string; age: number };
export const rangeBonus = (type: TowerId, training?: Training) =>
  type === "mage" || type === "barracks" ? .3 * (training?.specialty ?? 0) : 0;
const attackMultiplier = (training?: Training) => 1 + .1 * (training?.power ?? 0);
export const range = (t: Tower) => rangeBonus(t.type, t.training) + towers[t.type].range + (t.level - 1) * 0.35 +
  (t.type === "arrow" && t.branch === 1 ? 1.75 : t.type === "barracks" && t.branch === 0 ? 1.2 : 0);
export const power = (t: Tower) =>
  Math.round(attackMultiplier(t.training) * towers[t.type].damage * (1 + 0.78 * (t.level - 1)) *
    (t.type === "arrow" && t.branch === 1 ? 1.65 : t.type === "cannon" && t.branch === 0 ? 1.35 : 1));
export function damage(raw: number, armor: number, magic = false) {
  return Math.max(1, raw * (magic ? 1 : 1 - armor));
}
export class Game {
  gold = R.gold;
  hp = R.hp;
  wave = 0;
  phase: "ready" | "fight" | "rest" | "win" | "lose" = "ready";
  paused = false;
  speed = 1;
  time = 0;
  rest = 0;
  kills = 0;
  seq = 0;
  hero = {
    walkDistance: 0, lastStep: -Infinity, lastStrike: -Infinity,
    facing: 0.3,
    p: position(nearest(nodes[6]), roadSpot(nodes[6]).lane),
    route: [] as Point[],
    hp: R.heroHP,
    dead: 0,
    cd: 0,
  };
  private guardPost = this.hero.p;
  private heroOrdered = false;
  private heroThink = 0;
  findHeroPath: (from: Point, to: Point) => Point[] = () => [];
  cd = [0, 0, 0, 0];
  armies: Soldier[] = [];
  enemies: Enemy[] = [];
  shots: Shot[] = [];
  fx: Effect[] = [];
  slots: (Tower | null)[] = nodes.map(() => null);
  private queue: { at: number; type: EnemyId }[] = [];
  private elapsed = 0;
  private enemyPool = new Pool<Enemy>(160);
  private shotPool = new Pool<Shot>(200);
  private effectPool = new Pool<Effect>(200);
  onChange = () => {};
  onAttack = (_cue: AttackCue) => {};
  onImpact = (_cue: ImpactCue) => {};
  onSound = (_id: string) => {};
  private barrierUntil = 0;
  get profile() { return heroes[this.heroId]; }
  constructor(readonly heroId: HeroId = "hero", readonly research: Research = {}) {
    this.hero.hp = this.profile.hp;
    validate();
  }
  get ended() {
    return this.phase === "win" || this.phase === "lose";
  }
  get stars() {
    return this.phase === "win"
      ? this.hp >= 16
        ? 3
        : this.hp >= 10
          ? 2
          : 1
      : 0;
  }
  build(i: number, type: TowerId) {
    const t = towers[type];
    if (this.ended || !nodes[i] || this.slots[i] || this.gold < t.cost)
      return false;
    this.gold -= t.cost;
    this.slots[i] = { type, training: this.research[type], level: 1, spent: t.cost, cd: 0, priority: 0 };
    if (type === "barracks")
      for (let j = 0; j < 2; j++)
        this.soldier(i, position(nearest(nodes[i]) + j * 0.7, roadSpot(nodes[i]).lane), 1, Infinity, j === 0 ? "soldier" : "pike");
    this.effect(nodes[i], "build");
    this.onChange();
    return true;
  }
  upgrade(i: number) {
    const t = this.slots[i];
    if (!t || this.ended) return;
    const cost = R.upgrades[t.level - 1];
    if (!cost || this.gold < cost) return;
    this.gold -= cost;
    t.spent += cost;
    t.level++;
    this.armies
      .filter((s) => s.home === i)
      .forEach((s) => {
        s.level = t.level;
        if (s.hp > 0) s.hp += R.soldierHP;
      });
    if (t.type === "barracks") this.recruit(i, t.level, t.level === 2 ? "soldier" : "pike");
    this.effect(nodes[i], "build");
    this.onChange();
  }
  specialize(i: number, branch: Branch) {
    const t = this.slots[i];
    if (!t || t.level !== 3 || t.branch !== undefined || this.ended || this.paused || this.gold < branchCost) return false;
    this.gold -= branchCost;
    t.spent += branchCost;
    t.branch = branch;
    if (t.type === "barracks") {
      const squad = this.armies.filter(s => s.home === i);
      for (const s of squad) s.role = branch === 0 ? "pike" : "hammer";
      if (branch === 0) {
        this.recruit(i, t.level, "pike");
      }
    }
    this.effect(nodes[i], "build");
    this.onChange();
    return true;
  }
  sell(i: number) {
    const t = this.slots[i];
    if (!t || this.ended) return;
    this.gold += Math.floor(t.spent * R.refund);
    this.slots[i] = null;
    this.armies = this.armies.filter((s) => s.home !== i);
    this.onChange();
  }
  priority(i: number) {
    const t = this.slots[i];
    if (t) {
      t.priority = (t.priority + 1) % 4;
      this.onChange();
    }
  }
  pause() {
    if (!this.ended) {
      this.paused = !this.paused;
      this.onChange();
    }
  }
  toggleSpeed() {
    this.speed = 3 - this.speed;
    this.onChange();
  }
  start() {
    if (this.paused || (this.phase !== "rest" && this.phase !== "ready"))
      return;
    if (this.phase === "rest") this.gold += Math.ceil(this.rest / 2);
    this.phase = "fight";
    this.elapsed = 0;
    this.queue = waves[this.wave++]
      .flatMap(([type, count, gap, at]) =>
        Array.from({ length: count }, (_, i) => ({ at: at + i * gap, type })),
      )
      .sort((a, b) => a.at - b.at);
    this.onSound("wave");
    this.onChange();
  }
  move(route: Point[]) {
    if (!route.length || this.paused || this.ended || this.hero.hp <= 0) return;
    this.guardPost = route[route.length - 1];
    this.heroOrdered = true;
    this.hero.route = route.slice();
    this.effect(route[route.length - 1], "move");
  }
  private planHeroMovement(dt: number) {
    const h = this.hero;
    if (this.heroOrdered) return;
    this.heroThink -= dt;
    if (this.heroThink > 0) return;
    const nearby = this.enemies.filter(e => e.hp > 0 && (this.heroId === "frost" || e.type !== "bat") &&
      dist(this.guardPost, e.p) <= this.profile.leash).sort((a,b) => dist(a.p,h.p) - dist(b.p,h.p));
    this.heroThink = .32;
    for (const enemy of nearby) {
      if (dist(h.p, enemy.p) < this.profile.reach) {
        h.route = [];
        return;
      }
      const route = this.findHeroPath(h.p, enemy.p);
      if (route.length && route.every(p => dist(p, this.guardPost) <= this.profile.leash)) {
        h.route = route;
        return;
      }
    }
    if (dist(h.p, this.guardPost) > 0) h.route = this.findHeroPath(h.p, this.guardPost);
    else h.route.length = 0;
  }
  rally(home: number, spot: Point) {
    const tower = this.slots[home];
    if (this.paused || this.ended || tower?.type !== "barracks") return false;
    const {d: goal, lane: goalLane} = roadSpot(spot);
    const target = position(goal, goalLane);
    const radius = range(tower);
    if (dist(nodes[home], spot) > radius || dist(nodes[home], target) > radius) return false;
    for (const soldier of this.armies) {
      if (soldier.home === home) {
        soldier.targetId = undefined;
        soldier.march = {goal, goalLane};
      }
    }
    this.effect(target, "move");
    return true;
  }
  private recruit(home: number, level: number, role: SoldierRole) {
    const squad = this.armies.filter(s => s.home === home);
    const leader = squad[0];
    this.soldier(home, position(leader.post.d, leader.post.lane), level, Infinity, role);
    const recruit = this.armies[this.armies.length - 1];
    recruit.stance.z += squad.length === 3 ? -0.44 : 0.44;
    if (squad.length === 4) recruit.stance.x += 0.42;
    if (leader.march) recruit.march = {...leader.march};
  }
  private soldier(home: number, p: Point, level: number, expires: number, role: SoldierRole) {
    const post = roadSpot(p);
    this.armies.push({
      walkDistance: 0, lastStep: -Infinity, lastStrike: -Infinity,
      post, road: {...post},
      role,
      home,
      p,
      stance: { x: p.x + (this.armies.length % 2 ? 0.27 : -0.25), z: p.z },
      facing: -0.6,
      level,
      expires,
      hp: R.soldierHP * level,
      timer: 0,
      cd: 0,
    });
  }
  private walkSoldier(s: Soldier, goal: number, lane: number, step: number) {
    const crossing = s.road.d < 0 && goal < 0 && s.road.lane !== lane;
    const gap = (crossing ? 0 : goal) - s.road.d;
    if (s.road.d >= 0) s.road.lane = lane;
    if (gap !== 0) {
      s.road.d = Math.abs(gap) <= step ? (crossing ? 0 : goal) : s.road.d + Math.sign(gap)*step;
      const next = position(s.road.d, s.road.lane);
      s.walkDistance += dist(s.p, next);
      s.lastStep = this.time;
      s.facing = heading(s.p, next, s.facing);
      s.stance.x += next.x - s.p.x;
      s.stance.z += next.z - s.p.z;
      s.p = next;
    }
    return !crossing && s.road.d === goal;
  }
  effect(p: Point, type: string) {
    this.fx.push(this.effectPool.acquire({ p: { ...p }, type, age: 0 }));
    if (!["shield", "blast", "burst", "kill"].includes(type))
      this.onSound(type);
  }
  private attack(kind: Strike, source: Point, target: Point, height: number, level = 1, branch?: Branch) {
    this.onAttack({ kind, source, target, height, level, branch });
    this.onSound("attack-" + kind);
  }
  private enemySwing(e: Enemy, target: Point) {
    if (this.time < (e.nextSwing ?? 0)) return;
    e.nextSwing = this.time + 0.92;
    this.attack("claw", e.p, target, 0.68);
  }
  hit(
    e: Enemy,
    raw: number,
    magic = false,
    kind: Strike = magic ? "mage" : "melee",
    source: Point = e.p,
    level = 1, branch?: Branch,
  ) {
    if (e.hp <= 0) return;
    const amount = damage(raw, types[e.type].armor, magic);
    e.hp -= amount;
    this.onImpact({
      kind, level, branch,
      source: { ...source },
      p: { ...e.p },
      id: e.id,
      type: e.type,
      facing: e.facing,
      amount,
      lethal: e.hp <= 0,
    });
    this.onSound("hurt-" + kind);
    e.flash = 0.13;
    if (e.hp <= 0) {
      this.gold += types[e.type].reward;
      this.kills++;
      this.effect(e.p, "kill");
      this.onChange();
    }
  }
  private iceBolt(e: Enemy, amount: number) {
    const a = {...this.hero.p};
    this.attack("mage", a, e.p, .95, 1, 0);
    this.shots.push(this.shotPool.acquire({a, b:{...e.p}, target:e.id, type:"mage",
      level:1, branch:0, damage:amount, launchHeight:.95, duration:.23, t:0}));
  }
  skill(i: number, p?: Point) {
    if (
      this.paused ||
      this.ended ||
      this.cd[i] > 0 ||
      !Number.isInteger(i) ||
      i < 0 ||
      i > 3 ||
      (i < 2 && this.hero.hp <= 0) ||
      (i >= 2 && !p)
    )
      return false;
    const h = this.hero.p,
      spot = p || h;
    if (i < 2 && this.heroId === "frost") {
      const targets = this.enemies.filter(e => e.hp > 0 && dist(h,e.p) <= (i === 0 ? 3.6 : 5));
      if (i === 0) {
        this.effect(h, "shield");
        for (const e of targets) {
          e.stun = Math.max(e.stun,2.5);
          this.hit(e, 8, true, "mage", h, 1, 0);
        }
      } else {
        targets.sort((a,b) => dist(h,a.p)-dist(h,b.p));
        if (!targets.length) return false;
        for (const e of targets.slice(0,3)) this.iceBolt(e, 30);
      }
      this.hero.lastStrike = this.time;
    } else if (i < 2 && this.heroId === "forge") {
      if (i === 0) {
        this.hero.lastStrike = this.time;
        this.effect(h,"blast");
        for (const e of this.enemies.filter(e => e.hp > 0 && e.type !== "bat" && dist(h,e.p) <= 3.2)) {
          e.stun = Math.max(e.stun,.8);
          this.hit(e, 36, true, "blast", h);
        }
      } else {
        this.hero.hp = Math.min(this.profile.hp,this.hero.hp + 24);
        this.barrierUntil = this.time + 5;
        this.effect(h,"shield");
      }
    } else if (i === 0) {
      this.attack("shield", h, h, 0.8);
      this.enemies
        .filter((e) => e.type !== "bat" && dist(h, e.p) < 2.8)
        .forEach((e) => {
          e.stun = 1.8;
          this.hit(e, R.shieldDamage, false, "shield", h);
        });
      this.effect(h, "shield");
    }
    else if (i === 1) {
      this.hero.hp = Math.min(this.profile.hp, this.hero.hp + R.heal);
      this.armies
        .filter((s) => s.hp > 0 && dist(s.p, h) < 4)
        .forEach(
          (s) => (s.hp = Math.min(R.soldierHP * s.level, s.hp + R.heal)),
        );
      this.effect(h, "heal");
    }
    if (i === 2) {
      const {d,lane} = roadSpot(spot);
      for (let j = 0; j < 3; j++)
        this.soldier(-1, position(d + j * 0.5,lane), 1, R.reinforceTime, j === 2 ? "hammer" : "soldier");
      this.effect(position(d,lane), "build");
    }
    if (i === 3) {
      this.attack("blast", spot, spot, 2.8);
      this.enemies
        .filter((e) => dist(e.p, spot) <= R.blastRadius)
        .forEach((e) => this.hit(e, R.blast, true, "blast", spot));
      this.effect(spot, "blast");
    }
    this.cd[i] = R.skillCD[i];
    this.onChange();
    return true;
  }
  targets(t: Tower, p: Point) {
    return this.enemies
      .filter(
        (e) =>
          e.hp > 0 &&
          (e.type !== "bat" || t.type === "arrow" || t.type === "mage") &&
          dist(p, e.p) <= range(t),
      )
      .sort(
        (a, b) =>
          [b.d - a.d, dist(a.p, p) - dist(b.p, p), b.hp - a.hp, a.hp - b.hp][
            t.priority
          ],
      );
  }
  step(dt: number) {
    if (this.paused || this.ended) return;
    this.time += dt;
    this.cd = this.cd.map((c) => Math.max(0, c - dt));
    this.fx.forEach((f) => (f.age += dt));
    this.fx = this.fx.filter((f) => {
      if (f.age < effectLifetime) return true;
      this.effectPool.release(f);
      return false;
    });
    if (this.phase === "rest" && (this.rest -= dt) <= 0) this.start();
    if (this.phase === "fight") {
      this.elapsed += dt;
      while (this.queue.length && this.queue[0].at <= this.elapsed) {
        const { type } = this.queue.shift()!,
          hp = types[type].hp, lane = this.seq % (approaches.length || 1),
          start = -(approaches[lane]?.total ?? 0);
        this.enemies.push(
          this.enemyPool.acquire({
            type,
            hp,
            max: hp,
            id: ++this.seq,
            d: start, lane,
            p: position(start,lane),
            facing: heading(position(start,lane), position(start+0.1,lane), 0),
            flash: 0,
            nextSwing: 0,
            stun: 0,
          }),
        );
      }
    }
    const blocked = new Set<number>(),
      h = this.hero;
    if (h.hp <= 0) {
      if ((h.dead -= dt) <= 0) {
        h.hp = this.profile.hp;
        h.route = [];
        this.heroOrdered = false;
      }
    } else {
      this.planHeroMovement(dt);
      let remaining = dt * 4.4;
      while (remaining > 0 && h.route.length) {
        const next = h.route[0], gap = dist(h.p, next);
        h.walkDistance += Math.min(remaining, gap);
        if (gap > 0) h.lastStep = this.time;
        h.facing = heading(h.p, next, h.facing);
        if (gap <= remaining) {
          h.p = h.route.shift()!;
          remaining -= gap;
        } else {
          h.p = {x: h.p.x + (next.x-h.p.x)*remaining/gap, z: h.p.z + (next.z-h.p.z)*remaining/gap};
          remaining = 0;
        }
      }
      if (this.heroOrdered && !h.route.length) {
        this.heroOrdered = false;
        this.heroThink = .4;
      }
      const current = h.p;
      h.cd -= dt;
      const foe = this.enemies.find(
        (e) => e.hp > 0 && (this.heroId === "frost" || e.type !== "bat") && dist(e.p, this.guardPost) <= this.profile.leash && dist(e.p, current) < this.profile.reach,
      );
      if (foe && !this.heroOrdered) {
        h.route = [];
        h.facing = heading(current, foe.p, h.facing);
        const engaged = foe.type !== "bat" && dist(foe.p,current) < 1.45;
        if (engaged) {
          foe.facing = heading(foe.p, current, foe.facing);
          blocked.add(foe.id);
        }
        if (h.cd <= 0) {
          h.lastStrike = this.time;
          if (this.heroId === "frost") this.iceBolt(foe, this.profile.damage);
          else {
            this.attack("melee", current, foe.p, 0.83);
            this.hit(foe, this.profile.damage, false, "melee", current);
          }
          h.cd = this.profile.interval;
        }
        if (engaged && foe.hp > 0 && foe.stun <= 0) {
          this.enemySwing(foe, current);
          h.hp -= dt * (foe.type === "king" ? 18 : 5) * (this.time < this.barrierUntil ? .35 : 1);
        }
        if (h.hp <= 0) h.dead = R.revive;
      } else h.hp = Math.min(this.profile.hp, h.hp + dt * 1.6);
    }
    const pursued = new Set<number>();
    for (const s of this.armies) {
      s.expires -= dt;
      if (s.hp <= 0) {
        if ((s.timer -= dt) <= 0) s.hp = R.soldierHP * s.level;
        continue;
      }
      if (s.march) {
        if (!this.walkSoldier(s, s.march.goal, s.march.goalLane, 3.2*dt)) continue;
        s.post = {...s.road};
        s.march = undefined;
      }
      s.cd -= dt;
      let foe: Enemy | undefined;
      if (s.home >= 0) {
        // Measure the leash along the road, including the junction between two incoming lanes.
        let bestScore = Infinity;
        const squad = this.armies.filter(ally => ally !== s && ally.home === s.home &&
          ally.hp > 0 && !ally.march && ally.targetId !== undefined);
        for (const e of this.enemies) {
          if (e.hp <= 0 || e.type === "bat") continue;
          const acrossLanes = e.d < 0 && s.post.d < 0 && (e.lane ?? 0) !== s.post.lane;
          const fromPost = acrossLanes ? -e.d - s.post.d : Math.abs(e.d - s.post.d);
          const supporting = squad.some(ally => ally.targetId === e.id && dist(ally.stance, e.p) <= 1.35);
          if (fromPost > (supporting ? 3.8 : 2.8)) continue;
          const engaged = blocked.has(e.id) || pursued.has(e.id);
          const score = dist(s.stance, e.p) + (engaged ? 10 : 0) - (e.id === s.targetId ? .5 : 0);
          if (score < bestScore) { foe = e; bestScore = score; }
        }
        s.targetId = foe?.id;
        if (!foe) {
          this.walkSoldier(s, s.post.d, s.post.lane, 3.2*dt);
          continue;
        }
        pursued.add(foe.id);
        const reach = s.role === "pike" ? 1.05 : 0.76;
        if (dist(s.stance, foe.p) > reach) {
          this.walkSoldier(s, foe.d, foe.lane ?? 0, 3.2*dt);
          if (dist(s.stance, foe.p) > reach) continue;
        }
      } else {
        foe = this.enemies.find(e => e.hp > 0 && e.type !== "bat" && !blocked.has(e.id) && dist(e.p, s.p) < 1.3);
        if (!foe) continue;
      }
      s.facing = heading(s.stance, foe.p, s.facing);
      const defending = !blocked.has(foe.id);
      if (defending) foe.facing = heading(foe.p, s.stance, foe.facing);
      blocked.add(foe.id);
      if (s.cd <= 0) {
        s.lastStrike = this.time;
        this.attack("melee", s.stance, foe.p, 0.56, s.level, this.slots[s.home]?.branch);
        this.hit(foe, (s.role === "hammer" ? 12 : 7) * s.level * attackMultiplier(this.slots[s.home]?.training), false, "melee", s.stance, s.level, this.slots[s.home]?.branch);
        if (s.role === "hammer") foe.stun = Math.max(foe.stun, 0.45);
        s.cd = s.role === "hammer" ? 1.6 : 1;
      }
      if (defending && foe.hp > 0 && foe.stun <= 0) {
        this.enemySwing(foe, s.stance);
        s.hp -= dt * (foe.type === "king" ? 25 : 8);
      }
      if (s.hp <= 0) s.timer = R.soldierRevive;
    }
    this.armies = this.armies.filter((s) => s.expires > 0);
    this.slots.forEach((t, i) => {
      if (!t || t.type === "barracks" || (t.cd -= dt) > 0) return;
      const targets = this.targets(t, nodes[i]);
      if (!targets.length) {
        t.cd = 0.15;
        return;
      }
      const dual = (t.type === "arrow" && t.branch === 0) || (t.type === "mage" && t.branch === 1);
      for (const [barrel,e] of targets.slice(0, dual ? 2 : 1).entries()) {
        const source = {...nodes[i]};
        if (dual) source.x += barrel === 0 ? -0.32 : 0.32;
        if (t.type === "cannon" && t.branch === 1) {
          source.x += t.rightBarrel ? 0.36 : -0.36;
          t.rightBarrel = !t.rightBarrel;
        }
        this.attack(t.type, source, e.p, towerShotHeight, t.level, t.branch);
        this.shots.push(
          this.shotPool.acquire({
            blastBonus: .2 * (t.training?.specialty ?? 0),
            launchHeight: towerShotHeight,
            a: source,
            b: { ...e.p },
            target: e.id,
            type: t.type,
            level: t.level, branch: t.branch,
            damage: power(t),
            t: 0,
            duration: t.type === "cannon" ? 0.43 : 0.22,
          }),
        );
      }
      t.cd = towers[t.type].interval * (t.type === "arrow" ? 1 - .05 * (t.training?.specialty ?? 0) : 1) * (t.type === "cannon" && t.branch === 1 ? 0.6 : 1);
    });
    for (const s of this.shots) {
      const e = this.enemies.find((e) => e.id === s.target && e.hp > 0);
      if (e && s.type !== "cannon") s.b = e.p;
      s.t += dt;
      if (s.t < s.duration) continue;
      if (s.type === "cannon") {
        this.enemies
          .filter((f) => f.type !== "bat" && dist(f.p, s.b) < (s.branch === 0 ? 2.4 : 1.65) + (s.blastBonus ?? 0))
          .forEach((f) =>
            this.hit(
              f,
              s.damage,
              false,
              "cannon",
              dist(f.p, s.b) > 0.12 ? s.b : s.a, s.level, s.branch,
            ),
          );
        this.effect(s.b, "burst");
      } else if (e) {
        if (s.type === "mage" && s.branch === 0) e.stun = Math.max(e.stun, 0.65);
        this.hit(
          e,
          s.damage,
          s.type === "mage",
          s.type === "mage" ? "mage" : "arrow",
          s.a, s.level, s.branch,
        );
      }
    }
    this.shots = this.shots.filter((s) => {
      if (s.t < s.duration) return true;
      this.shotPool.release(s);
      return false;
    });
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      e.flash = Math.max(0, e.flash - dt);
      e.stun = Math.max(0, e.stun - dt);
      if (!blocked.has(e.id) && !e.stun) e.d += types[e.type].speed * dt;
      const next = position(e.d,e.lane);
      e.facing = heading(e.p, next, e.facing);
      e.p = next;
      if (e.d >= total) {
        this.hp = Math.max(0, this.hp - types[e.type].leak);
        e.hp = 0;
        this.effect(e.p, "leak");
        this.onChange();
      }
    }
    this.enemies = this.enemies.filter((e) => {
      if (e.hp > 0) return true;
      this.enemyPool.release(e);
      return false;
    });
    if (!this.hp) {
      this.phase = "lose";
      this.onChange();
    } else if (
      this.phase === "fight" &&
      !this.enemies.length &&
      !this.queue.length
    ) {
      this.gold += R.waveReward;
      this.phase = this.wave === waves.length ? "win" : "rest";
      this.rest = R.rest;
      this.onChange();
    }
  }
}
