import {stages,stats,skillsFor} from "./tower-stats";
import { canRally, Game, attackMultiplier, range, rangeBonus, type Tower } from "./game";
function displayPower(t:Tower){
  const {min,max}=stats(t);
  return Number(((min+max)/2*attackMultiplier(t)).toFixed(2));
}
import { TowerId, towers, rules, branches } from "./data";
import { svg } from "./icons";
type Action = TowerId | "upgrade" | "sell" | "priority" | "first" | "second" | "skill0" | "skill1" | "skill2";
const positions = ["nw", "ne", "sw", "se"];
const priorities = ["最前", "最近", "最高生命", "最低生命"];
export class TowerMenu {
  index = -1;
  revision = 0;
  pending: Action | null = null;
  private signature = "";
  constructor(
    private wheel: HTMLElement,
    private catalog: HTMLElement,
    private icons: Record<string, string>,
  ) {}
  select(i: number) {
    this.revision++;
    this.index = this.index === i ? -1 : i;
    this.pending = null;
  }
  close() {
    this.revision++;
    this.index = -1;
    this.pending = null;
  }
  previewRange(g: Game) {
    return this.pending && this.pending in towers
      ? towers[this.pending as TowerId].range + rangeBonus(this.pending as TowerId, g.research[this.pending as TowerId])
      : 0;
  }
  act(g: Game, id: Action) {
    this.revision++;
    if (this.index < 0 || g.ended || g.paused) return;
    const t = g.slots[this.index];
    if (id === "priority") {
      if (t && t.type !== "barracks") g.priority(this.index);
      this.pending = null;
      return;
    }
    if (id in towers && (t || g.gold < towers[id as TowerId].cost)) return;
    if (
      id === "upgrade" &&
      (!t ||
        !(t.level<3 ? stages[t.type][t.level].cost : 0) ||
        (t.level<3 ? stages[t.type][t.level].cost : 0) > g.gold)
    )
      return;
    if ((id === "first" || id === "second") &&
      (!t || t.level !== 3 || t.branch !== undefined || g.gold < stages[t.type][3].cost)) return;
    if(id.startsWith("skill")){
      if(!t) return;
      const slot=Number(id.slice(-1)), cost=skillsFor(t)[slot]?.cost[t.ranks?.[slot]??0];
      if(!cost || g.gold<cost)return;
    }
    if (id === "sell" && !t) return;
    if (this.pending !== id) {
      this.pending = id;
      return;
    }
    const slot = this.index;
    this.close();
    if (id === "upgrade") g.upgrade(slot);
    else if (id === "first" || id === "second") g.specialize(slot, id === "first" ? 0 : 1);
    else if (id === "sell") g.sell(slot);
    else if(id.startsWith("skill")) g.learn(slot,Number(id.slice(-1)));
    else g.build(slot, id as TowerId);
  }
  render(g: Game) {
    this.wheel.hidden = this.index < 0;
    if (this.index < 0) {
      this.signature = "";
      return "";
    }
    const t = g.slots[this.index],
      cost = t ? (t.level<3 ? stages[t.type][t.level].cost : 0) : 0,
      branchCost=t?stages[t.type][3].cost:0,
      ret = t ? Math.floor(t.spent * rules.refund) : 0;
    const button = (
      id: Action,
      pos: string,
      label: string,
      icon: string,
      price: string,
      disabled: boolean,
      title: string,
    ) => {
      const pending = this.pending === id,
        art = pending
          ? "✓"
          : id in towers
            ? '<img alt="" src="' + this.icons[id] + '">'
            : svg(icon);
      return (
        '<button class="choice ' +
        (pending ? "pending" : "") +
        '" data-pos="' +
        pos +
        '" data-act="' +
        id +
        '" aria-label="' +
        (pending ? "确认" : "") +
        label +
        " " +
        price +
        '" title="' +
        title +
        '" ' +
        (disabled ? "disabled" : "") +
        ">" +
        art +
        "<span>" +
        (pending ? "确认" : label) +
        "</span>" +
        (price ? "<small>" + price + "</small>" : "") +
        "</button>"
      );
    };
    const key = [
      this.index,
      this.pending,
      t?.level,
      t?.type,
      t?.branch,
      t?.priority,t?.ranks?.join(","),
      g.gold,
    ].join("/");
    if (key !== this.signature) {
      this.signature = key;
      this.catalog.innerHTML = t
        ? (t.level === 3 && t.branch === undefined
          ? branches[t.type].map((v, i) => button(i === 0 ? "first" : "second", i === 0 ? "nw" : "ne", v.name, v.icon,
              String(branchCost), g.gold < branchCost, v.desc)).join("")
          : t.branch!==undefined ? skillsFor(t).map((skill,i)=>{
            const rank=t.ranks?.[i]??0, price=skill.cost[rank];
            return button(("skill"+i) as Action,["nw","ne","sw"][i],skill.name,"upgrade",price?String(price):"满级",!price||g.gold<price,skill.tip+" · "+rank+"/3");
          }).join("") : button(
            "upgrade",
            "n",
            cost ? "升级" : "满级",
            "upgrade",
            cost ? String(cost) : "",
            !cost || g.gold < cost,
            cost && g.gold < cost
              ? "还差 " + (cost - g.gold) + " 金币"
              : "升级防御塔",
          )) +
          button(
            "sell",
            t.level === 3 && t.branch === undefined && t.type !== "barracks" ? "sw" : "s",
            "出售",
            "coin",
            "+" + ret,
            false,
            "出售返还 " + ret + " 金币",
          ) +
          (t.type !== "barracks"
            ? button(
                "priority",
                t.level === 3 && t.branch === undefined ? "se" : "e",
                "索敌",
                "target",
                "",
                false,
                "切换索敌 · " + priorities[t.priority],
              )
            : "")
        : (Object.keys(towers) as TowerId[])
            .map((id, i) => {
              const v = towers[id];
              return button(
                id,
                positions[i],
                v.name,
                "",
                String(v.cost),
                v.cost > g.gold,
                v.cost > g.gold
                  ? "还差 " + (v.cost - g.gold) + " 金币"
                  : v.desc,
              );
            })
            .join("");
    }
    if (t && (this.pending === "first" || this.pending === "second")) {
      const path = branches[t.type][this.pending === "first" ? 0 : 1];
      return path.name + " · " + path.desc + " · 再点确认";
    }
    if(t && this.pending?.startsWith("skill")){
      const i=Number(this.pending.slice(-1)), skill=skillsFor(t)[i];
      return skill.name+" · "+skill.tip+" · 升至 "+((t.ranks?.[i]??0)+1)+" 级 · 再点确认";
    }
    if (this.pending === "sell")
      return (
        "出售" + towers[t!.type].name + " · 返还 " + ret + " 金币 · 再点确认"
      );
    if (this.pending === "upgrade" && t?.type === "barracks")
      return "升至 " + (t.level + 1) + " 级 · 强化三名驻军 · 再点确认";
    if (this.pending === "upgrade")
      return (
        "升至 " +
        (t!.level + 1) +
        " 级 · 伤害 " +
        displayPower(t!) +
        " → " +
        displayPower({ ...t!, level: t!.level + 1 }) +
        " · 再点确认"
      );
    if (this.pending && this.pending in towers) {
      const v = towers[this.pending as TowerId];
      return v.name + " · " + v.desc + " · " + v.cost + " 金币 · 再点确认";
    }
    if (t?.branch !== undefined) {
      const path = branches[t.type][t.branch];
      return path.name + " · " + path.desc + (canRally(t) ? " · 点击地面集结，圈外取边界" : "");
    }
    if (t?.level === 3) return towers[t.type].name + " 三级 · 选择进阶方向（各 " + branchCost + " 金币）" + (canRally(t) ? " · 点击地面集结，圈外取边界" : "");
    if (t?.type === "barracks") return stats(t).name + " " + t.level + " 级 · 点击地面集结，圈外取边界";
    return t
      ? stats(t).name +
          " " +
          t.level +
          " 级 · 伤害 " +
          displayPower(t) +
          " · 射程 " +
          range(t).toFixed(1) +
          (" · 索敌 " + priorities[t.priority])
      : "";
  }
}
