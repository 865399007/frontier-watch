import { type TowerId, towers } from "./data";
import { mission, missions } from "./missions";
import type { PlatformAdapter } from "./platform";

export type Training = { power: number; specialty: number };
export type Research = Partial<Record<TowerId, Training>>;
export const maxRank = 5;
export const researchKey = "frontier.tower-research";
export const disciplines = {
  arrow: ["精钢弩矢", "连弩机巧", "射击间隔 −5%"],
  barracks: ["武器训练", "前线部署", "集结半径 +0.3"],
  mage: ["奥术增幅", "远距施法", "攻击半径 +0.3"],
  cannon: ["重型炮弹", "扩散装药", "爆炸半径 +0.2"],
} as const;

export function researchBudget(platform: PlatformAdapter) {
  return 3 + missions.reduce((sum, m) => {
    const stars = platform.bestFor?.(m.id) ?? (m.id === mission.id ? platform.best : 0);
    return sum + (Number.isFinite(stars) ? Math.max(0, Math.min(3, Math.floor(stars))) : 0);
  }, 0);
}
export function spentPoints(ranks: Research) {
  return Object.values(ranks).reduce((sum, t) => sum + t.power + t.specialty, 0);
}
export function readResearch(budget: number): Research {
  const result: Research = {};
  try {
    const saved = JSON.parse(localStorage.getItem(researchKey) || "{}");
    for (const id of Object.keys(towers) as TowerId[]) {
      const training = {power: 0, specialty: 0};
      for (const stat of ["power", "specialty"] as const) {
        const n = saved?.[id]?.[stat];
        training[stat] = Number.isInteger(n) ? Math.max(0, Math.min(n, maxRank, budget)) : 0;
        budget -= training[stat];
      }
      result[id] = training;
    }
  } catch {}
  return result;
}
