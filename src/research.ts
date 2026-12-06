import { type TowerId, towers } from "./data";
import { mission, missions } from "./missions";
import type { PlatformAdapter } from "./platform";

export type Training = { power: number; specialty: number };
export type ResearchTrack = keyof Training;
export type ResearchAction = "learn" | "refund";
export type Research = Partial<Record<TowerId, Training>>;
export const maxRank = 5;
export const researchKey = "frontier.tower-research";
export const disciplines = {
  arrow: ["精钢弩矢", "连弩机巧", "射击间隔 −5%"],
  barracks: ["武器训练", "前线部署", "集结半径 +0.3"],
  mage: ["墨火增幅", "远距聚火", "攻击半径 +0.3"],
  cannon: ["重型雷石", "扩散装药", "爆炸半径 +0.2（千钧碎石台除外）"],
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
export function readResearch(budget: number, store?: Pick<Storage,"getItem">): Research {
  const result: Research = {};
  try {
    const saved = JSON.parse((store??localStorage).getItem(researchKey) || "{}");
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

export type ResearchNodeState = "locked"|"ready"|"learned"|"funds";
export function researchNodeState(ranks:Research,budget:number,tower:TowerId,track:ResearchTrack,level:number):ResearchNodeState {
  if(!Number.isInteger(level) || level<1 || level>maxRank)return "locked";
  const rank=ranks[tower]?.[track]??0;
  if(level<=rank)return "learned";
  if(level!==rank+1)return "locked";
  return spentPoints(ranks)<budget?"ready":"funds";
}

export function selectResearchRank(ranks:Research,budget:number,tower:TowerId,track:ResearchTrack,level:number,action:ResearchAction):Research|false {
  const current=ranks[tower]??{power:0,specialty:0};
  const state=researchNodeState(ranks,budget,tower,track,level);
  if(action==="learn" ? state!=="ready" : state!=="learned" || level!==current[track])return false;
  return {...ranks,[tower]:{...current,[track]:current[track]+(action==="learn"?1:-1)}};
}

export function saveResearchRank(budget:number,tower:TowerId,track:ResearchTrack,level:number,action:ResearchAction,store?:Pick<Storage,"getItem"|"setItem">){
  try {
    store??=localStorage;
    const next=selectResearchRank(readResearch(budget,store),budget,tower,track,level,action);
    if(!next)return false;
    store.setItem(researchKey,JSON.stringify(next));
    return true;
  } catch {return false;}
}
