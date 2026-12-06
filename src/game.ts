import type { GemBonuses, SupplyId, TowerGems } from "./armory";
import { stats, stages, form, roll, skillsFor } from "./tower-stats";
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
  TowerId, Branch,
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
function withinRadius(center: Point, target: Point, radius: number): Point {
  const distance = dist(center, target);
  if (distance <= radius) return { ...target };
  const ratio = radius / distance;
  return { x: center.x + (target.x-center.x)*ratio, z: center.z + (target.z-center.z)*ratio };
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
  resist?: number;
  poison?: {rate:number;left:number;tick:number};
  debuffs?: {source:Tower;armor:number;resist:number;until:number}[];
  weakenImmune?: boolean;
  rootUntil?: number;
  p: Point;
};
export type SoldierRole = "soldier" | "pike" | "hammer";
type Soldier = {
  squadSlot?: number;
  walkDistance: number;
  lastStep: number;
  lastStrike: number;
  role: SoldierRole;
  facing: number;
  stance: Point;
  road: ReturnType<typeof roadSpot>;
  post: ReturnType<typeof roadSpot>;
  march?: Point;
  rallyPost?: Point;
  targetId?: number;
  hp: number;
  timer: number;
  cd: number;
  p: Point;
  home: number;
  repairReady: number;
  repairLeft: number;
  specialReady: number;
  throwReady: number;
  level: number;
  expires: number;
};
export type Tower = {
  training?: Training;
  gemBonus?: GemBonuses;
  beam?: {target:number;held:number;next:number};
  ranks?: number[];
  ready?: number[];
  branch?: Branch;
  type: TowerId;
  level: number;
  spent: number;
  cd: number;
  priority: number;
};
export type Shot = {
  barrel?: number;
  blastBonus?: number;
  poison?: number;
  volleyHits?: Map<number,number>;
  missile?: number;
  heroBolt?: boolean;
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
  | "ice"
  | "arrow"
  | "mage"
  | "cannon"
  | "melee"
  | "claw"
  | "shield"
  | "blast";
export const boltFlightTime = .22;
export type FireMotion = "shot" | "execute" | "repel";
export type AttackCue = {
  fireMotion?: FireMotion;
  crossbow?: {slot:number; barrel:number; tower:Tower; targetId:number; flying:boolean};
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
export const attackMultiplier = (t:Tower) => 1 + .1 * (t.training?.power ?? 0) + (t.gemBonus?.power ?? 0);
export const range = (t:Tower) =>
  stats(t).range + rangeBonus(t.type,t.training) + (t.gemBonus?.sight ?? 0) + (t.gemBonus?.flame ?? 0);
export const attackInterval = (t:Tower) => stats(t).interval * (1 - Math.min(.35,
  (t.type === "arrow" ? .05 * (t.training?.specialty ?? 0) : 0) + (t.gemBonus?.tempo ?? 0)));
export const splashRadius = (t:Tower) => stats(t).splash + (t.type==="cannon" && t.branch!==1 ? .2 * (t.training?.specialty ?? 0) : 0) + (t.gemBonus?.splash ?? 0);
export const guardHP = (t:Tower) =>
  ([60,110,180,300,240][form(t)]+(t.branch===0 ? 30*(t.ranks?.[1]??0) : 0)) * (1 + (t.gemBonus?.armor ?? 0));
export const power = (t:Tower) => Math.round((stats(t).min+stats(t).max)/2*attackMultiplier(t));
const rolledPower = (t:Tower) => roll(stats(t).min,stats(t).max)*attackMultiplier(t);
const rank = (t:Tower|undefined, i:number) => t?.ranks?.[i] ?? 0;
const controlScale = (e:Enemy) => e.type==="king" ? 0 : e.type==="stone" ? .5 : 1;
const energyResistance:Record<EnemyId,number>={goblin:0,orc:0,bat:.1,wolf:.1,stone:.2,king:.2};
const canExecute = (e:Enemy) => e.type!=="king" && e.type!=="stone";
export const canRally = (t:Tower|null|undefined) => t?.type==="barracks";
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
  constructor(readonly heroId: HeroId = "hero", readonly research: Research = {}, readonly towerLoadout: TowerGems = {}, private readonly enemyHealthScale = 1) {
    this.hero.hp = this.profile.hp;
    validate();
  }
  get ended() {
    return this.phase === "win" || this.phase === "lose";
  }
  get stars() {
    return this.phase === "win"
      ? this.hp >= 4
        ? 3
        : this.hp >= 3
          ? 2
          : 1
      : 0;
  }
  build(i: number, type: TowerId) {
    const t = towers[type];
    if (this.ended || this.paused || !nodes[i] || this.slots[i] || this.gold < t.cost)
      return false;
    this.gold -= t.cost;
    this.slots[i] = { type, training: this.research[type], gemBonus: this.towerLoadout[type], level: 1, spent: t.cost, cd: 0, priority: 0 };
    if (type === "barracks")
      for (let j = 0; j < 3; j++)
        this.soldier(i, position(nearest(nodes[i]) + j * 0.7, roadSpot(nodes[i]).lane), 1, Infinity, j === 0 ? "soldier" : "pike", j);
    this.effect(nodes[i], "build");
    this.onChange();
    return true;
  }
  upgrade(i: number) {
    const t = this.slots[i];
    if (!t || this.ended || this.paused || t.level>=3) return;
    const cost=stages[t.type][t.level].cost;
    if(this.gold<cost) return;
    this.gold-=cost;
    t.spent+=cost;
    this.updateSquad(i,()=>{ t.level++; });
    this.effect(nodes[i], "build");
    this.onChange();
  }
  specialize(i: number, branch: Branch) {
    const t = this.slots[i];
    if (!t || t.level!==3 || t.branch!==undefined || this.ended || this.paused) return false;
    const cost=stages[t.type][3+branch].cost;
    if(this.gold<cost) return false;
    this.gold-=cost;
    t.spent+=cost;
    this.updateSquad(i,()=>{ t.branch=branch; });
    t.ranks=skillsFor(t).map(()=>0);
    t.ready=skillsFor(t).map(()=>0);
    this.effect(nodes[i], "build");
    this.onChange();
    return true;
  }
  soldierMax(s:Soldier) {
    const t=this.slots[s.home];
    if(!t) return R.soldierHP*s.level;
    return guardHP(t);
  }
  private updateSquad(i:number,change:()=>void){
    const squad=this.armies.filter(s=>s.home===i);
    const caps=squad.map(s=>this.soldierMax(s));
    change();
    const t=this.slots[i]!;
    squad.forEach((s,j)=>{
      s.level=t.level;
      if(t.type==="barracks" && t.branch!==undefined) s.role=t.branch===0?"soldier":"pike";
      if(s.hp>0) s.hp+=this.soldierMax(s)-caps[j];
    });
  }
  learn(i:number,slot:number) {
    const t=this.slots[i];
    if(!t?.ranks || this.paused || this.ended) return false;
    const cost=skillsFor(t)[slot]?.cost[rank(t,slot)];
    if(!cost || this.gold<cost) return false;
    this.gold-=cost;
    t.spent+=cost;
    this.updateSquad(i,()=>{t.ranks![slot]++;});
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
  get debugEnabled() {
    return this.gold === Infinity;
  }
  enableDebug() {
    if (!this.paused || this.ended || this.debugEnabled) return;
    this.gold = Infinity;
    this.hp = Infinity;
    this.onChange();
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
    if (this.paused || this.ended || !tower || !canRally(tower)) return false;
    const center = nodes[home], radius = range(tower);
    const target = withinRadius(center, spot, radius);
    const angle = Math.atan2(target.z - center.z, target.x - center.x);
    for (const soldier of this.armies) {
      if (soldier.home === home) {
        soldier.targetId = undefined;
        soldier.march = target;
        const offset = [0, -0.45, 0.45][soldier.squadSlot ?? 0];
        soldier.rallyPost = withinRadius(center, {
          x: target.x - Math.sin(angle) * offset,
          z: target.z + Math.cos(angle) * offset,
        }, radius);
      }
    }
    this.effect(target, "move");
    return true;
  }
  private soldier(home: number, p: Point, level: number, expires: number, role: SoldierRole, squadSlot?: number) {
    const post = roadSpot(p);
    this.armies.push({
      walkDistance: 0, lastStep: -Infinity, lastStrike: -Infinity,
      post, road: {...post},
      role, repairReady:0,repairLeft:0,specialReady:0,throwReady:0,
      home, squadSlot,
      p,
      stance: { x: p.x + (this.armies.length % 2 ? 0.27 : -0.25), z: p.z },
      facing: -0.6,
      level,
      expires,
      hp: home<0 ? R.soldierHP : guardHP(this.slots[home]!),
      timer: 0,
      cd: 0,
    });
  }
  private walkToPoint(s: Soldier, goal: Point, step: number) {
    const distance = dist(s.stance, goal);
    if (distance === 0) return true;
    const next = withinRadius(s.stance, goal, step);
    s.facing = heading(s.stance, next, s.facing);
    s.walkDistance += Math.min(distance, step);
    s.lastStep = this.time;
    s.p = s.stance = next;
    return distance <= step;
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
  private attack(kind: Strike, source: Point, target: Point, height: number, level = 1, branch?: Branch, crossbow?:AttackCue["crossbow"], fireMotion?:FireMotion) {
    this.onAttack({ kind, source, target, height, level, branch, crossbow, fireMotion });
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
    level = 1, branch?: Branch, penetration=0, trueDamage=false,
  ) {
    if (e.hp <= 0) return;
    const active=e.debuffs?.filter(effect=>effect.until>this.time)??[];
    const armor=types[e.type].armor*(1-Math.max(0,...active.map(v=>v.armor)));
    const resist=(e.resist??energyResistance[e.type])*(1-Math.max(0,...active.map(v=>v.resist)));
    const amount=trueDamage ? raw : raw*(magic ? 1-resist : 1-armor*(1-penetration));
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
    this.attack("ice", a, e.p, .95, 1, 0);
    this.shots.push(this.shotPool.acquire({a, b:{...e.p}, target:e.id, type:"mage",
      heroBolt:true, level:1, branch:0, damage:amount, launchHeight:.95, duration:.23, t:0}));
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
          e.stun = Math.max(e.stun,2.5*controlScale(e));
          this.hit(e, 8, true, "ice", h, 1, 0);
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
          e.stun = Math.max(e.stun,.8*controlScale(e));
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
          e.stun = Math.max(e.stun,1.8*controlScale(e));
          this.hit(e, R.shieldDamage, false, "shield", h);
        });
      this.effect(h, "shield");
    }
    else if (i === 1) {
      this.hero.hp = Math.min(this.profile.hp, this.hero.hp + R.heal);
      this.armies
        .filter((s) => s.hp > 0 && dist(s.p, h) < 4)
        .forEach(
          (s) => (s.hp = Math.min(this.soldierMax(s), s.hp + R.heal)),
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
  private area(p:Point,radius:number,value:number,air:boolean,energy:boolean){
    for(const enemy of this.enemies){
      const distance=dist(p,enemy.p);
      if(enemy.hp<=0 || distance>radius || (!air && enemy.type==="bat"))continue;
      const multiplier=distance<=radius*.5 ? 1 : .6;
      this.hit(enemy,value*multiplier,energy,energy?"mage":"cannon",p,3,undefined,energy?0:.5);
    }
  }
  private scatter(t:Tower,p:Point,targets:Enemy[],count:number,fixedDamage?:number){
    const center=targets[0], impacts:Point[]=[], volleyHits=new Map<number,number>();
    const candidates=targets.filter(e=>dist(center.p,e.p)<=2.8);
    for(let j=0;j<count;j++){
      let point=center.p;
      if(j){
        const separation=(p:Point)=>Math.min(...impacts.map(q=>dist(q,p)));
        const next=candidates.reduce((a,b)=>separation(a.p)>=separation(b.p)?a:b);
        const offset=(j%2?1:-1)*Math.ceil(j/2)*2.8/Math.ceil(count/2);
        point=separation(next.p)>.7 ? next.p : position(center.d+offset,center.lane);
      }
      impacts.push(point);
      this.shots.push(this.shotPool.acquire({type:"cannon",branch:1,level:3,barrel:j,a:{...p},b:{...point},
        target:center.id,damage:fixedDamage??rolledPower(t),t:0,duration:.45,volleyHits,blastBonus:t.gemBonus?.splash??0}));
    }
    this.attack("cannon",p,center.p,towerShotHeight,3,1);
  }
  private beam(t:Tower,p:Point,targets:Enemy[],dt:number){
    const e=targets.find(e=>e.id===t.beam?.target)??targets[0];
    if(!e){t.beam=undefined;return;}
    if(t.beam?.target!==e.id)t.beam={target:e.id,held:0,next:attackInterval(t)};
    const lock=t.beam!;
    lock.held+=dt;
    while(lock.held+1e-8>=lock.next && e.hp>0){
      const layers=Math.min(4,Math.floor((lock.next+1e-8)/.5));
      if(layers && !e.weakenImmune){
        const armor=layers*[.05,.08,.11,.15][rank(t,0)];
        const resist=layers===4?[0,.15,.25,.4][rank(t,1)]:0;
        e.debuffs=(e.debuffs??[]).filter(v=>v.until>this.time && !(v.source===t && v.armor<=armor && v.resist<=resist));
        e.debuffs.push({source:t,armor,resist,until:this.time+3});
      }
      this.hit(e,rolledPower(t),true,"mage",p,3,1);
      lock.next+=attackInterval(t);
    }
  }
  private activateSkills(t:Tower,slotIndex:number,targets:Enemy[]){
    const p=nodes[slotIndex];
    if(!t.ready || t.branch===undefined) return;
    for(const [slot,r] of (t.ranks??[]).entries()){
      if(!r || this.time<t.ready[slot])continue;
      const live=targets.filter(e=>e.hp>0);
      let target=live[0], cooldown=0;
      if(t.type==="cannon" && t.branch===0 && slot===1){
        target=this.enemies.filter(e=>e.hp>0 && dist(p,e.p)<=8+2*r).sort((a,b)=>b.d-a.d)[0];
        if(!target)continue;
        this.attack("cannon",p,target.p,towerShotHeight,3,0);
        this.shots.push(this.shotPool.acquire({a:{...p},b:{...target.p},target:target.id,type:"cannon",
          level:3,branch:0,damage:20+60*r,missile:1.2+.3*r,t:0,duration:.45}));
        cooldown=15;
      } else if(!target)continue;
      else if(t.type==="arrow" && t.branch===0 && slot===1){
        const ground=live.filter(e=>e.type!=="bat" && controlScale(e)>0).slice(0,2*r);
        if(!ground.length)continue;
        for(const e of ground)e.rootUntil=Math.max(e.rootUntil??0,this.time+(.5+.5*r)*controlScale(e));
        this.effect(ground[0].p,"shield");
        cooldown=12;
      } else if(t.type==="arrow" && t.branch===1){
        if(slot===0){
          target=live.reduce((a,b)=>a.hp>=b.hp?a:b);
          const lethal=canExecute(target) && Math.random()<r*.2;
          this.hit(target,lethal?target.hp:60+60*r,false,"arrow",p,3,1,.4,lethal);
          cooldown=18;
        }else{
          const length=dist(p,target.p)||1, dx=(target.p.x-p.x)/length, dz=(target.p.z-p.z)/length;
          const line=live.filter(e=>{
            const x=e.p.x-p.x,z=e.p.z-p.z;
            return x*dx+z*dz>=0 && Math.abs(x*dz-z*dx)<=.5;
          }).sort((a,b)=>dist(a.p,p)-dist(b.p,p)).slice(0,2+r);
          for(const e of line)this.hit(e,15+25*r,false,"arrow",p,3,1,.4);
          cooldown=10;
        }
        this.attack("arrow",p,target.p,towerShotHeight,3,1,{slot:slotIndex,barrel:0,tower:t,targetId:target.id,flying:target.type==="bat"});
      } else if(t.type==="mage" && t.branch===0){
        if(slot===0){
          const lethal=canExecute(target);
          this.hit(target,lethal?target.hp:75+75*r,true,"mage",p,3,0,0,lethal);
          cooldown=28-4*r;
        }else{
          const ground=live.filter(e=>e.type!=="bat" && controlScale(e)>0).slice(0,2*r);
          if(!ground.length)continue;
          for(const e of ground){
            e.d=Math.max(-(approaches[e.lane??0]?.total??0),e.d-(2+.5*r)*controlScale(e));
            e.p=position(e.d,e.lane);
          }
          cooldown=12;
        }
        this.attack("mage",p,target.p,towerShotHeight,3,0,undefined,slot===0 ? "execute" : "repel");
      } else if(t.type==="cannon" && t.branch===1 && slot===1){
        this.scatter(t,p,live,2+r,15+10*r);
        cooldown=12;
      } else if(t.type==="cannon" && t.branch===0 && slot===0){
        const count=1+2*r, hits=new Map<number,number>();
        for(let j=0;j<count;j++){
          const angle=j*2*Math.PI/count;
          const center=j===0?target.p:{x:target.p.x+.72*Math.cos(angle),z:target.p.z+.72*Math.sin(angle)};
          this.effect(center,"burst");
          for(const e of this.enemies){
            const n=hits.get(e.id)??0, distance=dist(e.p,center);
            if(e.hp<=0 || e.type==="bat" || distance>.8 || n>=3)continue;
            this.hit(e,(15+5*r)*(distance<=.4?1:.6),false,"cannon",center,3,0,.5);
            hits.set(e.id,n+1);
          }
        }
        cooldown=14;
      }
      if(cooldown)t.ready[slot]=this.time+cooldown;
    }
  }
  slowZone?:{p:Point;until:number};
  useSupply(id:SupplyId,spend:()=>boolean,spot?:Point){
    if(this.paused || this.phase!=="fight") return false;
    const fallen=id==="rally" ? this.armies.filter(s=>s.home>=0 && s.hp<=0) : [];
    if((id==="repair" && this.hp>=R.hp) ||
      (id==="rally" && !fallen.length) ||
      (id==="slow" && (!spot || !Number.isFinite(spot.x) || !Number.isFinite(spot.z)))) return false;
    if(!spend()) return false;
    if(id==="repair"){
      this.hp=Math.min(R.hp,this.hp+2);
      this.onSound("heal");
    } else if(id==="rally"){
      for(const s of fallen){
        s.hp=this.soldierMax(s); s.timer=0; this.effect(s.p,"heal");
      }
    } else if(spot){
      this.slowZone={p:{...spot},until:this.time+4};
      this.effect(spot,"shield");
    }
    this.onChange();
    return true;
  }
  step(dt: number) {
    if (this.paused || this.ended) return;
    this.time += dt;
    if(this.slowZone && this.slowZone.until<=this.time) this.slowZone=undefined;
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
          hp = Math.round(types[type].hp * this.enemyHealthScale), lane = this.seq % (approaches.length || 1),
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
            nextSwing: 0, poison:undefined, debuffs:undefined, rootUntil:0, resist:undefined,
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
        if ((s.timer -= dt) <= 0) s.hp = this.soldierMax(s);
        continue;
      }
      if (s.march) {
        if (!this.walkToPoint(s, s.rallyPost!, 3.2*dt)) continue;
        s.march = undefined;
      }
      const tower=this.slots[s.home] ?? undefined;
      const guard=tower?.type==="barracks";
      const heavy=guard && tower.branch===0;
      const scout=guard && tower.branch===1;
      if(heavy && rank(tower,0)){
        const cap=this.soldierMax(s);
        if(s.hp<.6*cap && s.repairReady<=this.time){s.repairLeft=2;s.repairReady=this.time+12;}
        const repair=Math.min(s.repairLeft,dt);
        s.hp=Math.min(cap,s.hp+repair*30*rank(tower,0));
        s.repairLeft-=repair;
      }
      if(scout && rank(tower,1) && this.time>=s.throwReady && !this.enemies.some(e=>e.hp>0 && e.type!=="bat" && dist(s.stance,e.p)<1.05)){
        const r=rank(tower,1), target=this.enemies.find(e=>e.hp>0 && dist(s.stance,e.p)<=3+.5*r);
        if(target){
          s.lastStrike=this.time;
          s.facing=heading(s.stance,target.p,s.facing);
          this.attack("arrow",s.stance,target.p,.65);
          this.hit(target,roll([15,25,40][r-1],[25,40,60][r-1]),false,"arrow",s.stance);
          s.throwReady=this.time+2;
        }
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
          if (s.rallyPost && dist(nodes[s.home], e.p) > range(tower!) + (s.role === "pike" ? 1.05 : 0.76)) continue;
          const acrossLanes = e.d < 0 && s.post.d < 0 && (e.lane ?? 0) !== s.post.lane;
          const fromPost = s.rallyPost ? dist(s.rallyPost, e.p) : acrossLanes ? -e.d - s.post.d : Math.abs(e.d - s.post.d);
          const supporting = squad.some(ally => ally.targetId === e.id && dist(ally.stance, e.p) <= 1.35);
          if (fromPost > (supporting ? 3.8 : 2.8)) continue;
          const engaged = blocked.has(e.id) || pursued.has(e.id);
          const score = dist(s.stance, e.p) + (engaged ? 10 : 0) - (e.id === s.targetId ? .5 : 0);
          if (score < bestScore) { foe = e; bestScore = score; }
        }
        s.targetId = foe?.id;
        if (!foe) {
          if (s.rallyPost) this.walkToPoint(s, s.rallyPost, 3.2*dt);
          else this.walkSoldier(s, s.post.d, s.post.lane, 3.2*dt);
          continue;
        }
        pursued.add(foe.id);
        const reach = s.role === "pike" ? 1.05 : 0.76;
        if (dist(s.stance, foe.p) > reach) {
          if (s.rallyPost) this.walkToPoint(s, withinRadius(nodes[s.home], foe.p, range(tower!)), 3.2*dt);
          else this.walkSoldier(s, foe.d, foe.lane ?? 0, 3.2*dt);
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
        const amount=tower ? rolledPower(tower)+(scout?5*rank(tower,0):0) : s.role==="hammer"?12:7;
        this.hit(foe,amount,false,"melee",s.stance,s.level,tower?.branch);
        if(!tower && s.role==="hammer") foe.stun=Math.max(foe.stun,.45*controlScale(foe));
        s.cd=tower?attackInterval(tower):s.role==="hammer"?1.6:1;
        const r=rank(tower,2);
        if(r && this.time>=s.specialReady && (heavy || (scout && Math.random()<.05+.05*r))){
          for(const e of this.enemies.filter(e=>e.hp>0 && e.type!=="bat" && dist(e.p,s.stance)<=1.2)){
            this.hit(e,(heavy?20:25)*r,false,"melee",s.stance);
            if(heavy) e.stun=Math.max(e.stun,.5*r*controlScale(e));
          }
          this.effect(s.stance,"shield");
          s.specialReady=this.time+(heavy?10:3);
        }
      }
      if (defending && foe.hp > 0 && foe.stun <= 0) {
        this.enemySwing(foe, s.stance);
        const armor=guard ? [0,.2,.4,.6,.2][form(tower!)]+(heavy?.05*rank(tower,1):0) : 0;
        s.hp -= dt * (foe.type === "king" ? 25 : 8)*(1-armor);
      }
      if(s.hp<=0){s.repairLeft=0;s.timer=guard?[10,10,10,12,8][form(tower!)]:R.soldierRevive;}
    }
    this.armies = this.armies.filter((s) => s.expires > 0);
    this.slots.forEach((t, i) => {
      if (!t || t.type==="barracks") return;
      if(t.type==="mage" && t.branch===1){
        this.beam(t,nodes[i],this.targets(t,nodes[i]),dt);
        return;
      }
      const readyToShoot=(t.cd-=dt)<=0;
      if(!readyToShoot && !t.ranks?.some(r=>r>0))return;
      const targets=this.targets(t,nodes[i]);
      this.activateSkills(t,i,targets);
      if(!readyToShoot) return;
      const live=targets.filter(e=>e.hp>0);
      if (!live.length) {
        t.cd = 0.15;
        return;
      }
      if(t.type==="cannon" && t.branch===1){
        this.scatter(t,nodes[i],live,5+rank(t,0));
        t.cd=attackInterval(t);
        return;
      }
      const dual=t.type==="arrow" && t.branch===0;
      const volley=dual?[live[0],live[1]??live[0]]:[live[0]];
      for(const [barrel,e] of volley.entries()){
        const source={...nodes[i]};
        if(dual) source.x+=barrel===0?-.32:.32;
        this.attack(t.type, source, e.p, towerShotHeight, t.level, t.branch,
          t.type==="arrow" ? {slot:i,barrel,tower:t,targetId:e.id,flying:e.type==="bat"} : undefined);
        this.shots.push(
          this.shotPool.acquire({
            blastBonus: t.type==="cannon" ? splashRadius(t)-stats(t).splash : 0,
            launchHeight: towerShotHeight,
            a: source,
            b: { ...e.p },
            target: e.id,
            type: t.type,
            level: t.level, branch: t.branch,
            damage: rolledPower(t), poison:t.type==="arrow" && t.branch===0 ? rank(t,0)*5 : 0,
            t: 0,
            duration: t.type === "cannon" ? 0.43 : boltFlightTime,
          }),
        );
      }
      t.cd=attackInterval(t);
    });
    for (const s of this.shots) {
      const e = this.enemies.find((e) => e.id === s.target && e.hp > 0);
      if (e && (s.type !== "cannon" || s.missile)) s.b = e.p;
      s.t += dt;
      if (s.t < s.duration) continue;
      if(s.volleyHits){
        for(const foe of this.enemies){
          const n=s.volleyHits.get(foe.id)??0, d=dist(foe.p,s.b);
          if(foe.hp<=0 || foe.type==="bat" || d>.8+(s.blastBonus??0) || n>=2)continue;
          this.hit(foe,s.damage*(d<=.4?1:.6),false,"cannon",s.b,3,1,.5);
          s.volleyHits.set(foe.id,n+1);
        }
        this.effect(s.b,"burst");
      } else if(s.type==="cannon"){
        const radius=s.missile || stats(s).splash+(s.blastBonus??0);
        this.area(s.b,radius,s.damage,!!s.missile,false);
        this.effect(s.b,"burst");
      } else if(e){
        this.hit(e,s.damage,s.type==="mage",s.heroBolt ? "ice" : s.type==="mage" ? "mage" : "arrow",s.a,s.level,s.branch,s.type==="arrow" && s.branch===1?.4:0);
        if(s.heroBolt) e.stun=Math.max(e.stun,.65*controlScale(e));
        if(s.poison) e.poison={rate:Math.max(s.poison,e.poison?.rate??0),left:3,tick:e.poison?.tick??1};
      }
    }
    this.shots = this.shots.filter((s) => {
      if (s.t < s.duration) return true;
      this.shotPool.release(s);
      return false;
    });
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      if(e.poison){
        const poison=e.poison;
        const elapsed=Math.min(dt,poison.left);
        poison.left-=elapsed;
        poison.tick-=elapsed;
        if(poison.tick<1e-8){
          this.hit(e,poison.rate,false,"arrow",e.p,1,undefined,0,true);
          poison.tick+=1;
        }
        if(poison.left<1e-8)e.poison=undefined;
        if(e.hp<=0)continue;
      }
      e.flash = Math.max(0, e.flash - dt);
      e.stun = Math.max(0, e.stun - dt);
      const slow=this.slowZone && this.slowZone.until>this.time && e.type!=="bat" && dist(e.p,this.slowZone.p)<=2.5;
      if (!blocked.has(e.id) && !e.stun && (e.rootUntil??0)<=this.time) e.d += types[e.type].speed * dt * (slow ? .65 : 1);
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
