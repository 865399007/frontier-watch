import { mission, missions } from "./missions";
import { branches, rules, towers, type TowerId } from "./data";
import { PlatformAdapter } from "./platform";

export function setupLobby(platform: PlatformAdapter, icons: Record<string, string>) {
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
  const towerIds = Object.keys(towers) as TowerId[];
  function card(title: string, description: string, image?: string) {
    const row = document.createElement("article");
    if (image) {
      const img = new Image();
      img.alt = "";
      img.src = image;
      row.append(img);
    }
    const details = document.createElement("div");
    const heading = document.createElement("h2");
    heading.textContent = title;
    const note = document.createElement("p");
    note.textContent = description;
    details.append(heading, note);
    row.append(details);
    return row;
  }
  home.querySelector("#shop-page .page-content")!.append(...towerIds.map(id =>
    card(towers[id].name, towers[id].desc + " · 建造 " + towers[id].cost + " 金币", icons[id])));
  home.querySelector("#tech-page .page-content")!.append(...towerIds.map(id =>
    card(towers[id].name + "进阶", branches[id].map(b => b.name + " · " + b.desc).join("\n"), icons[id])));
  home.querySelector("#hero-page .page-content")!.append(
    card("圣骑士", "生命 " + rules.heroHP + " · 近战守卫\n盾击 · 圣光治疗", icons.hero));
  home.querySelector("#town-page .page-content")!.append(...missions.map(m =>
    card(m.name, "战役记录　" + stars(m.id) + " / 3 星")));

  const buttons = Array.from(home.querySelectorAll<HTMLButtonElement>(".home-dock button"));
  function displayRoute() {
    const route = location.hash.slice(1);
    const selected = buttons.find(b => b.dataset.section === route)?.dataset.section ?? "battle";
    for (const button of buttons) {
      const current = button.dataset.section === selected;
      home.querySelector<HTMLElement>("#" + button.dataset.section + "-page")!.hidden = !current;
      if (current) {
        button.setAttribute("aria-current", "page");
        document.title = (selected === "battle" ? "选择关卡" : button.textContent?.trim()) + " · 边境守望";
      } else button.removeAttribute("aria-current");
    }
    home.parentElement!.classList.toggle("lobby-subpage", selected !== "battle");
  }
  for (const button of buttons) button.onclick = () => { location.hash = button.dataset.section!; };
  window.addEventListener("hashchange", displayRoute);
  displayRoute();
  home.querySelector<HTMLButtonElement>("#home-close")!.onclick = () => panel.close();
}
