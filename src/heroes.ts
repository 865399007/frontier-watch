export const heroIds = ["hero", "frost", "forge"] as const;
export type HeroId = typeof heroIds[number];
export const heroes = {
  hero: {name:"圣骑士", role:"近战守卫", hp:160, reach:1.35, leash:2.8, damage:13, interval:.85,
    skills:["盾击","圣光治疗"], icons:["shield","heal"], tips:["震晕身边地面敌人","治疗自己与附近士兵"]},
  frost: {name:"霜羽先知", role:"远程控场 · 可对空", hp:110, reach:3.8, leash:4.8, damage:12, interval:1.25,
    skills:["冰封环","三棱冰矢"], icons:["target","army"], tips:["冻结周围敌人 2.5 秒","向最近的至多三个敌人各射出一枚强力冰矢"]},
  forge: {name:"熔炉铁卫", role:"近战重装 · 震地重锤", hp:220, reach:1.45, leash:2.8, damage:24, interval:1.45,
    skills:["熔岩震击","铸铁壁垒"], icons:["bomb","shield"], tips:["灼伤周围地面敌人并使其短暂眩晕","恢复 24 点生命，接下来 5 秒所受伤害降低 65%"]},
} as const;
export const isHeroId = (id: unknown): id is HeroId => heroIds.some(key => key === id);
export function selectedHero(): HeroId {
  const param = new URLSearchParams(location.search).get("hero");
  if (isHeroId(param)) return param;
  try { const saved = localStorage.getItem("frontier.hero"); if (isHeroId(saved)) return saved; } catch {}
  return "hero";
}
