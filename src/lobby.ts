import { disciplines, maxRank, readResearch, researchBudget, researchKey, spentPoints } from "./research";
import { heroes, heroIds, selectedHero } from "./heroes";
import { mission, missions } from "./missions";
import { branches, towers, type TowerId } from "./data";
import { PlatformAdapter } from "./platform";
import { svg } from "./icons";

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
  home.querySelector("#shop-page .page-content")!.append(...towerIds.map(id => {
    const tower=towers[id];
    const entry=card(tower.name,tower.desc,icons[id]);
    const cost=document.createElement("div");
    cost.className="build-cost";
    cost.innerHTML=svg("coin")+"建造 <strong>"+tower.cost+"</strong> 金币";
    entry.lastElementChild!.append(cost);
    return entry;
  }));
  const tech = home.querySelector<HTMLElement>("#tech-page .page-content")!;
  const budget = researchBudget(platform);
  function showResearch() {
    const ranks = readResearch(budget);
    const available = budget - spentPoints(ranks);
    const summary = document.createElement("header");
    summary.innerHTML = '<strong aria-live="polite">可用科技点 <b>' + available +
      '</b></strong><span>初始 3 点，每新增一颗关卡最佳星再得 1 点。每级消耗 1 点，可免费退点。</span>';
    tech.replaceChildren(summary);
    for (const id of towerIds) {
      const training = ranks[id] ?? {power:0, specialty:0};
      const entry = card(towers[id].name, branches[id].map(b => b.name).join(" / "), icons[id]);
      for (const stat of ["power","specialty"] as const) {
        const rank = training[stat];
        const line = document.createElement("div");
        line.className = "research-line";
        const name = disciplines[id][stat === "power" ? 0 : 1];
        const effect = stat === "power" ? "伤害 +10%" : disciplines[id][2];
        const label = document.createElement("div");
        label.innerHTML = '<b>' + name + '</b><small>每级' + effect + '</small>';
        line.append(label);
        for (const delta of [-1,1]) {
          const button = document.createElement("button");
          button.textContent = delta < 0 ? "−" : "+";
          button.setAttribute("aria-label", towers[id].name + name + (delta < 0 ? "退点" : "加点"));
          button.disabled = delta < 0 ? rank === 0 : rank === maxRank || available === 0;
          button.onclick = () => {
            const latest = readResearch(budget);
            const current = latest[id] ?? {power:0, specialty:0};
            const next = current[stat] + delta;
            if (next >= 0 && next <= maxRank && (delta < 0 || spentPoints(latest) < budget)) {
              latest[id] = {...current, [stat]: next};
              try { localStorage.setItem(researchKey, JSON.stringify(latest)); }
              catch { summary.textContent = "未能保存，请检查浏览器存储后重试。"; return; }
            }
            showResearch();
          };
          line.append(button);
          if (delta < 0) {
            const value = document.createElement("span");
            value.textContent = rank + "/" + maxRank;
            line.append(value);
          }
        }
        entry.append(line);
      }
      tech.append(entry);
    }
  }
  showResearch();
  window.addEventListener("storage", e => { if (e.key === researchKey) showResearch(); });
  const roster = home.querySelector("#hero-page .page-content")!;
  function showRoster() {
    const current = selectedHero();
    roster.replaceChildren(...heroIds.map(id => {
      const hero = heroes[id];
      const entry = card(hero.name, hero.role + " · 生命 " + hero.hp + "\n" +
        hero.skills.map((name,i) => name + " · " + hero.tips[i]).join("\n"), icons[id]);
      const choose = document.createElement("button");
      choose.textContent = current === id ? "已出战" : "选择出战";
      choose.disabled = current === id;
      choose.setAttribute("aria-label", hero.name + " · " + choose.textContent);
      choose.onclick = () => {
        try { localStorage.setItem("frontier.hero", id); } catch {}
        const url = new URL(location.href);
        url.searchParams.set("hero", id);
        history.replaceState(null, "", url);
        for (const link of Array.from(home.querySelectorAll<HTMLAnchorElement>("a[href]"))) {
          const target = new URL(link.href);
          target.searchParams.set("hero", id);
          link.href = target.href;
        }
        showRoster();
      };
      entry.lastElementChild!.append(choose);
      return entry;
    }));
  }
  showRoster();
  const pages = Array.from(home.querySelectorAll<HTMLElement>("#battle-page, .lobby-page"));
  const back = home.querySelector<HTMLButtonElement>("#return-town")!;
  back.onclick = () => { location.hash = "town"; };
  function displayRoute() {
    const route = location.hash.slice(1) || (new URLSearchParams(location.search).has("preview") ? "battle" : "town");
    const selected = pages.find(page => page.id === route + "-page")?.id ?? "town-page";
    for (const page of pages) page.hidden = page.id !== selected;
    back.hidden = selected === "town-page";
    home.parentElement!.classList.toggle("town-open", selected === "town-page");
    home.parentElement!.classList.toggle("lobby-subpage", selected !== "battle-page");
    const title = selected === "battle-page" ? "选择关卡" : home.querySelector("#" + selected + " h1")!.textContent;
    document.title = title + " · 边境守望";
  }
  window.addEventListener("hashchange", displayRoute);
  displayRoute();
  home.querySelector<HTMLButtonElement>("#home-close")!.onclick = () => panel.close();
}
