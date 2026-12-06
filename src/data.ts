import { stages } from "./tower-stats";
import { mission } from "./missions";
export type Point = { x: number; z: number };
export const pt = (x: number, z: number): Point => ({ x, z });
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z);
// Round each bend with a short quadratic curve, shared by motion and road geometry.
const mix = (a: Point, b: Point, t: number) =>
  pt(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t);
function makeRoad(route: Point[]) {
  const points = [route[0]];
  for (let i = 1; i < route.length - 1; i++) {
    const a = mix(route[i], route[i-1], .23), b = mix(route[i], route[i+1], .23);
    for (let j = 0; j <= 8; j++) {
      const t = j / 8;
      points.push(mix(mix(a,route[i],t),mix(route[i],b,t),t));
    }
  }
  points.push(route[route.length-1]);
  const lengths = points.map((p,i) => i ? dist(p,points[i-1]) : 0);
  return { points, lengths, total: lengths.reduce((a,b) => a+b,0) };
}
export function mapLayout(mission:typeof import("./missions").mission) {
  const route=mission.road.map(([x,z])=>pt(x,z));
  const trunk = makeRoad(route);
  const approaches = (mission.approaches ?? []).map(leg =>
    makeRoad([...leg.map(([x,z]) => pt(x,z)), route[0]]));
  const roads = [trunk, ...approaches];
  const path = trunk.points, total = trunk.total;
  function position(d: number, lane = 0) {
    const road = d < 0 && approaches[lane] ? approaches[lane] : trunk;
    if (road !== trunk) d += road.total;
    for (let i=1;i<road.points.length;i++) {
      if (d <= road.lengths[i]) return mix(road.points[i-1],road.points[i],Math.max(0,d)/road.lengths[i]);
      d -= road.lengths[i];
    }
    return road.points[road.points.length-1];
  }
  // Branch distances run from a negative entrance offset to zero at the junction.
  function roadSpot(p: Point) {
    let best = { d: 0, lane: 0 }, min = Infinity;
    for (const [index,road] of roads.entries()) {
      let along = index ? -road.total : 0;
      for (let i=1;i<road.points.length;i++) {
        const a=road.points[i-1], b=road.points[i], length=road.lengths[i];
        const t=Math.max(0,Math.min(1,((p.x-a.x)*(b.x-a.x)+(p.z-a.z)*(b.z-a.z))/(length*length)));
        const gap=dist(p,mix(a,b,t));
        if (gap<min) { min=gap; best={d:along+t*length,lane:Math.max(0,index-1)}; }
        along+=length;
      }
    }
    return best;
  }
  const nearest = (p: Point) => roadSpot(p).d;
  const nodes = mission.sites.map(([x, z]) => pt(x, z));
  return {route,approaches,roads,path,total,position,roadSpot,nearest,nodes};
}
export const activeLayout=mapLayout(mission);
export const {route,approaches,roads,path,total,position,roadSpot,nearest,nodes}=activeLayout;
export const towerScale = 0.765;
export const moundSegments = 24;
export const foundationHeight = 0.055;
export const towerShotHeight = foundationHeight + 1.77 * towerScale;
function family(id: keyof typeof stages,name:string,en:string,desc:string,color:string) {
  const {cost,min,max,range,interval}=stages[id][0];
  return {name,en,desc,cost,damage:(min+max)/2,range,interval,color};
}
export const towers = {
  arrow:family("arrow","连弩楼","CROSSBOW","高速物理单体 · 可对空","#488356"),
  barracks:family("barracks","机关卫所","GARRISON","三名机关兵 · 道路拦截","#40849a"),
  mage:family("mage","墨火机关塔","MOFIRE","单体能量 · 无视护甲","#9065aa"),
  cannon:family("cannon","霹雳投石台","CATAPULT","范围爆炸 · 半数穿甲","#ad7242")
};
export type TowerId = keyof typeof towers;
export type Branch = 0 | 1;
function paths(type:TowerId,a:string,b:string){
  return [{name:stages[type][3].name,desc:a,icon:"army"},{name:stages[type][4].name,desc:b,icon:"target"}];
}
export const branches = {
  arrow:paths("arrow","双弩独立索敌，可集中射击","远程重弩，穿透四成护甲"),
  barracks:paths("barracks","重甲持盾，稳守防线","轻装双刃，可研习对空投掷"),
  mage:paths("mage","高能墨火单体爆发","持续射线锁敌，逐层削弱双抗"),
  cannon:paths("cannon","重型雷石，大范围爆炸","碎石散射，覆盖多个地面落点")
};
export const enemyTypes = {
  goblin: { name: "哥布林", hp: 55, speed: 1.35, armor: 0, reward: 8, leak: 1 },
  wolf: {
    name: "狼骑兵",
    hp: 77,
    speed: 2.15,
    armor: 0.06,
    reward: 9,
    leak: 1,
  },
  orc: {
    name: "盾牌兽人",
    hp: 155,
    speed: 1.08,
    armor: 0.65,
    reward: 14,
    leak: 2,
  },
  bat: { name: "飞行蝙蝠", hp: 65, speed: 1.9, armor: 0, reward: 9, leak: 1 },
  stone: {
    name: "石巨人",
    hp: 430,
    speed: 0.84,
    armor: 0.36,
    reward: 32,
    leak: 3,
  },
  king: {
    name: "腐化树王",
    hp: 2300,
    speed: 0.73,
    armor: 0.38,
    reward: 140,
    leak: 5,
  },
};
export type EnemyId = keyof typeof enemyTypes;
type Group = [EnemyId, number, number, number];
export const waves: Group[][] = mission.assaults.length
  ? mission.assaults
  : [
      [
        ["goblin", 8, 0.9, 0],
        ["goblin", 6, 1.1, 8],
      ],
      [
        ["goblin", 10, 0.7, 0],
        ["wolf", 8, 0.95, 4],
      ],
      [
        ["orc", 8, 1.4, 0],
        ["goblin", 12, 0.66, 2],
      ],
      [
        ["bat", 14, 0.85, 0],
        ["goblin", 12, 0.72, 3],
      ],
      [
        ["stone", 3, 5, 1],
        ["goblin", 18, 0.6, 0],
      ],
      [
        ["orc", 12, 1, 0],
        ["wolf", 18, 0.65, 3],
      ],
      [
        ["stone", 5, 3, 0],
        ["bat", 18, 0.7, 2],
      ],
      [
        ["goblin", 22, 0.45, 0],
        ["orc", 16, 0.8, 3],
        ["wolf", 12, 0.65, 9],
      ],
      [
        ["stone", 8, 2, 0],
        ["bat", 22, 0.6, 3],
        ["orc", 14, 0.9, 4],
      ],
      [
        ["orc", 16, 0.85, 0],
        ["king", 1, 1, 5],
        ["stone", 5, 2, 8],
        ["bat", 20, 0.65, 7],
      ],
    ];
export const rules = {
  gold: 500,
  hp: 20,
  refund: 0.6,
  rest: 12,
  waveReward: 35,
  heroHP: 160,
  revive: 12,
  heal: 48,
  shieldDamage: 32,
  skillCD: [13, 18, 24, 32],
  blast: 110,
  blastRadius: 3,
  reinforceTime: 14,
  soldierHP: 48,
  soldierRevive: 7,
  step: 1 / 30,
};
export function validate() {
  if (
    nodes.length !== 8 ||
    waves.length !== 10 ||
    waves.some((w) =>
      w.some(([id, n, i, d]) => !enemyTypes[id] || n < 1 || i <= 0 || d < 0),
    ) ||
    Object.values(towers).some(
      (t) => Math.min(t.cost, t.damage, t.interval, t.range) <= 0,
    )
  )
    throw Error("关卡配置无效");
}
