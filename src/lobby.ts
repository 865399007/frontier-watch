import { syncGameAddress } from "./landscape";
import { changeArmory, claimStarChest, readArmory, starChests } from "./armory";
import { armoryImage } from "./armory-art";
import { setupArmory } from "./armory-ui";
import { researchBudget } from "./research";
import { setupResearchTree } from "./research-tree";
import { heroes, heroIds, selectedHero } from "./heroes";
import { mission, missions } from "./missions";
import { PlatformAdapter } from "./platform";

export function setupLobby(platform: PlatformAdapter, icons: Record<string, string>) {
  const home = document.querySelector<HTMLElement>("#mission-home")!;
  const panel = home.querySelector<HTMLDialogElement>("dialog")!;
  const stars = (id: string) => platform.bestFor?.(id) ?? (id === mission.id ? platform.best : 0);

  const medals = home.querySelector("#home-medals")!;
  const results = missions.map(m => m.name + "　" + stars(m.id) + " / 3 星");
  function openPanel(title: string, rows: string[]) {
    panel.querySelector("h2")!.textContent = title;
    panel.querySelector(".panel-content")!.replaceChildren(...rows.map(text => {
      const p = document.createElement("p"); p.textContent = text; return p;
    }));
    panel.showModal();
  }
  function setPreview(target:typeof mission){
    home.querySelector("#home-name")!.textContent=target.name;
    medals.replaceChildren();
    const best = stars(target.id);
    const mask = readArmory().claimedChests[target.id] ?? 0;
    for (let i = 1; i <= starChests.length; i++) {
      const b = document.createElement("button");
      const claimed = Boolean(mask & (1 << (i-1)));
      const ready = best >= i && !claimed;
      const label = i + " 星" + (claimed ? " · 已领" : ready ? " · 领取" : "");
      b.className = ready ? "earned" : "";
      b.innerHTML = '<i class="chest" aria-hidden="true"></i><span>' + label + '</span>';
      const {jade,tickets} = starChests[i-1];
      const contents = jade + " 墨玉" + (tickets ? "、" + tickets + " 寻宝签" : "");
      b.title = contents;
      b.setAttribute("aria-label", target.name + " " + label + "宝箱，" + contents);
      b.onclick = async () => {
        let message = claimed ? "已领取：" + contents : "达到 " + i + " 星可领取：" + contents;
        if (ready) {
          b.disabled = true;
          const claim = () => changeArmory(a => claimStarChest(a,target.id,i,stars(target.id)));
          const paid = navigator.locks ? await navigator.locks.request("frontier-star-chests",claim) : claim();
          message = paid ? "已领取：" + contents : "未发放，请查看领取记录或检查存档。";
          setPreview(target);
          refreshArmory();
        }
        openPanel(i + " 星宝箱", [message]);
        const history = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = "战役记录";
        history.append(summary, ...results.map(row => Object.assign(document.createElement("p"), {textContent:row})));
        panel.querySelector(".panel-content")!.append(history);
      };
      medals.append(b);
    }
  }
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
  const tech = home.querySelector<HTMLElement>("#tech-page .page-content")!;
  const shop = home.querySelector<HTMLElement>("#shop-page .page-content")!;
  const research=document.createElement("div");
  research.className="armory-research research-tree";
  const budget = researchBudget(platform);
  const refreshArmory = setupArmory(shop,tech,research,icons,budget);
  setupResearchTree(research,icons,budget);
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
        syncGameAddress();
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
  const backLabel=document.createElement("span");
  backLabel.textContent="返回城镇";backLabel.className="armory-back-label";
  back.setAttribute("aria-label","返回城镇");
  back.replaceChildren(armoryImage("arrowBack","armory-back-image"),backLabel);
  back.onclick = () => { location.hash = "town"; };
  const halls=pages.filter(page=>["shop-page","tech-page","hero-page"].includes(page.id));
  const sound=home.querySelector<HTMLButtonElement>("#home-sound")!;
  const closeHall=()=>{location.hash="town";};
  for(const hall of halls){
    const close=document.createElement("button");
    close.type="button";close.className="hall-close";close.textContent="×";
    close.setAttribute("aria-label","关闭"+hall.querySelector("h1")!.textContent);
    close.onclick=closeHall;
    hall.prepend(close);
  }
  home.addEventListener("click",event=>{
    if(event.target===home && halls.some(hall=>!hall.hidden))closeHall();
  });
  function displayRoute() {
    const route = location.hash.slice(1) || (new URLSearchParams(location.search).has("preview") ? "battle" : "town");
    const selected = pages.find(page => page.id === route + "-page")?.id ?? "town-page";
    for (const page of pages) page.hidden = page.id !== selected;
    const hallOpen=halls.some(hall=>!hall.hidden);
    back.hidden = selected === "town-page" || hallOpen;
    sound.hidden=selected!=="town-page";
    home.classList.toggle("armory-route",selected==="shop-page" || selected==="tech-page");
    home.parentElement!.classList.toggle("town-open", ["town-page","hero-page","shop-page","tech-page"].includes(selected));
    home.parentElement!.classList.toggle("lobby-subpage", selected !== "battle-page");
    const title = selected === "battle-page" ? "选择关卡" : home.querySelector("#" + selected + " h1")!.textContent;
    document.title = title + " · 边境守望";
  }
  window.addEventListener("hashchange", displayRoute);
  displayRoute();
  home.querySelector<HTMLButtonElement>("#home-close")!.onclick = () => panel.close();
  return setPreview;
}
