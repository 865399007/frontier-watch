import { mission, missions } from "./missions";
import type { PlatformAdapter } from "./platform";

export const difficulties = ["normal", "hard", "hell"] as const;
export type Difficulty = typeof difficulties[number];
export const difficultyName = {normal:"普通", hard:"困难", hell:"地狱"};
export const enemyHealthScale = {normal:1, hard:1.35, hell:1.75};

export function difficultyFrom(url: URL) {
  return difficulties.find(d => d === url.searchParams.get("difficulty")) ?? "normal";
}
export function recordKey(id:string, d:Difficulty) {
  return d === "normal" ? id : d + "-" + id;
}
export function bestStars(platform:PlatformAdapter, id:string, d:Difficulty) {
  return platform.bestFor?.(recordKey(id,d)) ?? (d === "normal" && id === mission.id ? platform.best : 0);
}
export function difficultyOpen(platform:PlatformAdapter, d:Difficulty) {
  return difficulties.slice(0,difficulties.indexOf(d)).every(previous =>
    missions.slice(0,10).every(m => bestStars(platform,m.id,previous) >= 3));
}
export function levelOpen(platform:PlatformAdapter, id:string, d:Difficulty) {
  const i = missions.findIndex(m => m.id === id);
  const previous = difficulties[difficulties.indexOf(d)-1];
  if (previous && bestStars(platform,id,previous) < 1) return false;
  return i >= 0 && difficultyOpen(platform,d) && (i === 0 || bestStars(platform,id,d) > 0 ||
    bestStars(platform,missions[i-1].id,d) > 0);
}
