import { mission, missions } from "./missions";
import { branches, towers, type TowerId } from "./data";
import { PlatformAdapter } from "./platform";

export function setupLobby(platform: PlatformAdapter) {
  const home = document.querySelector<HTMLElement>("#mission-home")!;
  const panel = home.querySelector<HTMLDialogElement>("dialog")!;
  const stars = (id: string) => platform.bestFor?.(id) ?? (id === mission.id ? platform.best : 0);
  home.querySelector("#home-name")!.textContent = mission.name;
  const medals = home.querySelector("#home-medals")!;
  const results = missions.map(m => m.name + "　" + stars(m.id) + " / 3 星");
  function openPanel(title: string, rows: string[]) {
    panel.querySelector("h2")!.textContent = title;
    panel.querySelector(".panel-content")!.replaceChildren(...rows.map(text => {
      const p = document.createElement("p"); p.textContent = text; return p;
    }));
    panel.showModal();
  }
  for (let i = 1; i <= 3; i++) {
    const b = document.createElement("button");
    b.className = i <= stars(mission.id) ? "earned" : "";
    b.innerHTML = '<i class="chest" aria-hidden="true"></i><span>' + i + ' 星</span>';
    b.setAttribute("aria-label", mission.name + " " + i + " 星记录");
    b.onclick = () => openPanel("战役记录", results);
    medals.append(b);
  }
  home.querySelectorAll<HTMLButtonElement>(".home-dock button").forEach(button => {
    button.onclick = () => {
      switch (button.dataset.section) {
        case "shop":
          openPanel("商店", Object.values(towers).map(t => t.name + " · 建造 " + t.cost + " 金币"));
          break;
        case "tech":
          openPanel("科技", (Object.keys(towers) as TowerId[]).map(id =>
            towers[id].name + " · " + branches[id].map(b => b.name).join(" / ")));
          break;
        case "hero":
          openPanel("英雄", ["圣骑士", "盾击 · 圣光治疗", "选择圣骑士后，点击道路或空地指定守卫位置。"]);
          break;
        case "town":
          openPanel("城镇 · 战役记录", results);
          break;
        case "battle":
          home.querySelector<HTMLButtonElement>("#deploy")!.focus();
          break;
      }
    };
  });
  home.querySelector<HTMLButtonElement>("#home-close")!.onclick = () => panel.close();
}
