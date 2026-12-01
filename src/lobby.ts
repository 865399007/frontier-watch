import { enemyTypes, rules, towers } from "./data";
import { Game } from "./game";
import { mission, missions } from "./missions";
import { PlatformAdapter } from "./platform";
import { svg } from "./icons";

export function setupLobby(game: Game, platform: PlatformAdapter) {
  const home = document.querySelector<HTMLElement>("#mission-home")!;
  const panel = home.querySelector<HTMLDialogElement>("dialog")!;
  const stars = (id: string) => platform.bestFor?.(id) ?? (id === mission.id ? platform.best : 0);
  const total = missions.reduce((sum, m) => sum + stars(m.id), 0);
  home.querySelector("#home-name")!.textContent = mission.name;
  home.querySelector("#home-gold")!.textContent = String(game.gold);
  home.querySelector("#home-life")!.textContent = String(game.hp);
  home.querySelector("#home-total")!.textContent = String(total);
  const medals = home.querySelector("#home-medals")!;
  const results = missions.map(m => m.name + "　" + stars(m.id) + " / 3 星");
  const panels: Record<string, [string,string[]]> = {
    hero: ["圣骑士", ["生命　" + rules.heroHP, "点击道路可指挥圣骑士移动。"]],
    towers: ["防御塔图鉴", Object.values(towers).map(t => t.name + "　" + t.cost + " 金币")],
    enemies: ["敌军图鉴", Object.values(enemyTypes).map(e => e.name + "　生命 " + e.hp)],
    skills: ["英雄战术", ["盾击　震晕附近地面敌人", "圣光治疗　恢复自己与士兵的生命", "王国援军　在道路上召集士兵", "皇家轰炸　打击指定区域"]],
    records: ["战役记录", results],
    castle: ["城镇防务", ["城门生命　" + game.hp, "驻防金币　" + game.gold, "当前驻地　" + mission.name]],
    guide: ["守望手册", ["点击空塔位布防，准备好后开始第一波。", "指挥圣骑士与防御塔，守住十波进攻。"]]
  };
  function open(key: string) {
    const [title, rows] = panels[key];
    panel.querySelector("h2")!.textContent = title;
    panel.querySelector(".panel-content")!.replaceChildren(...rows.map(text => {
      const p = document.createElement("p"); p.textContent = text; return p;
    }));
    panel.showModal();
  }
  for (let i = 1; i <= 3; i++) {
    const b = document.createElement("button");
    b.className = i <= stars(mission.id) ? "earned" : "";
    b.innerHTML = '<i class="item item-1"></i><span>' + i + ' 星</span>';
    b.setAttribute("aria-label", mission.name + " " + i + " 星记录");
    b.onclick = () => open("records");
    medals.append(b);
  }
  home.querySelectorAll<HTMLButtonElement>("[data-panel]").forEach(b => {
    b.onclick = () => b.dataset.panel === "battle" ? document.getElementById("deploy")!.focus() : open(b.dataset.panel!);
  });
  const sound = home.querySelector<HTMLButtonElement>("#home-sound")!;
  function updateSound() {
    sound.innerHTML = svg(platform.sound ? "sound" : "mute");
    sound.setAttribute("aria-pressed", String(platform.sound));
  }
  sound.onclick = () => { platform.toggle(); updateSound(); };
  updateSound();
  home.querySelector<HTMLButtonElement>("#home-close")!.onclick = () => panel.close();
}
