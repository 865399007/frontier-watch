import { mission, missions } from "./missions";
import { PlatformAdapter } from "./platform";

export function setupLobby(platform: PlatformAdapter) {
  const home = document.querySelector<HTMLElement>("#mission-home")!;
  const panel = home.querySelector<HTMLDialogElement>("dialog")!;
  const stars = (id: string) => platform.bestFor?.(id) ?? (id === mission.id ? platform.best : 0);
  home.querySelector("#home-name")!.textContent = mission.name;
  const medals = home.querySelector("#home-medals")!;
  const results = missions.map(m => m.name + "　" + stars(m.id) + " / 3 星");
  function openRecords() {
    panel.querySelector("h2")!.textContent = "战役记录";
    panel.querySelector(".panel-content")!.replaceChildren(...results.map(text => {
      const p = document.createElement("p"); p.textContent = text; return p;
    }));
    panel.showModal();
  }
  for (let i = 1; i <= 3; i++) {
    const b = document.createElement("button");
    b.className = i <= stars(mission.id) ? "earned" : "";
    b.innerHTML = '<i class="chest" aria-hidden="true"></i><span>' + i + ' 星</span>';
    b.setAttribute("aria-label", mission.name + " " + i + " 星记录");
    b.onclick = () => openRecords();
    medals.append(b);
  }
  home.querySelector<HTMLButtonElement>("#home-close")!.onclick = () => panel.close();
}
