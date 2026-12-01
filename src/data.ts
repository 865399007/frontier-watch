import { mission } from "./missions";
export type Point = { x: number; z: number };
export const pt = (x: number, z: number): Point => ({ x, z });
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z);
export const route = mission.road.map(([x, z]) => pt(x, z));
// Round each bend with a short quadratic curve, shared by motion and road geometry.
export const path: Point[] = [route[0]];
const mix = (a: Point, b: Point, t: number) =>
  pt(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t);
for (let i = 1; i < route.length - 1; i++) {
  const a = mix(route[i], route[i - 1], 0.23),
    b = mix(route[i], route[i + 1], 0.23);
  for (let j = 0; j <= 8; j++) {
    const t = j / 8;
    path.push(mix(mix(a, route[i], t), mix(route[i], b, t), t));
  }
}
path.push(route[route.length - 1]);
export const lengths = path.map((p, i) => (i ? dist(p, path[i - 1]) : 0));
export const total = lengths.reduce((a, b) => a + b, 0);
export function position(d: number) {
  for (let i = 1; i < path.length; i++) {
    if (d <= lengths[i])
      return mix(path[i - 1], path[i], Math.max(0, d) / lengths[i]);
    d -= lengths[i];
  }
  return path[path.length - 1];
}
export function nearest(p: Point) {
  let best = 0,
    min = Infinity;
  for (let d = 0; d <= total; d += 0.16) {
    const gap = dist(p, position(d));
    if (gap < min) {
      min = gap;
      best = d;
    }
  }
  return best;
}
export const nodes = mission.sites.map(([x, z]) => pt(x, z));
export const towerScale = 0.85;
export const towerShotHeight = 0.28 + (2.05 - 0.28) * towerScale;
export const towers = {
  arrow: {
    name: "箭塔",
    en: "ARCHER",
    desc: "快速单攻 · 可对空",
    cost: 100,
    damage: 12,
    range: 5.5,
    interval: 0.78,
    color: "#488356",
  },
  barracks: {
    name: "兵营",
    en: "BARRACKS",
    desc: "士兵拦截 · 仅地面",
    cost: 120,
    damage: 7,
    range: 3.6,
    interval: 1,
    color: "#40849a",
  },
  mage: {
    name: "法师塔",
    en: "ARCANE",
    desc: "魔法破甲 · 可对空",
    cost: 150,
    damage: 29,
    range: 5.2,
    interval: 1.3,
    color: "#9065aa",
  },
  cannon: {
    name: "炮塔",
    en: "CANNON",
    desc: "范围爆炸 · 仅地面",
    cost: 160,
    damage: 32,
    range: 5.3,
    interval: 1.75,
    color: "#ad7242",
  },
};
export type TowerId = keyof typeof towers;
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
  upgrades: [100, 180],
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
