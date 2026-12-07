import { setupTownResources } from "./town-resources";
import shopFrame from "./art/treasury/pavilion-storefront.webp";
import workshopFrame from "./art/armory/workshop.webp";
import tavernFrame from "./art/tavern/hall.webp";
import { bestStars, recordKey, type Difficulty } from "./difficulty";
import { syncGameAddress } from "./landscape";
import { changeArmory, claimStarChest, readArmory, starChests } from "./armory";
import { armoryImage } from "./armory-art";
import { setupArmory } from "./armory-ui";
import { researchBudget } from "./research";
import { setupResearchTree } from "./research-tree";
import { heroes, heroIds, selectedHero } from "./heroes";
import { mission } from "./missions";
import { PlatformAdapter } from "./platform";

export function setupLobby(platform: PlatformAdapter, icons: Record<string, string>) {
  setupTownResources();
  const home = document.querySelector<HTMLElement>("#mission-home")!;
  const panel = home.querySelector<HTMLDialogElement>("dialog")!;

  // Hidden halls share the startup image decode pass with the rest of the map.
  for (const [id, src] of Object.entries({shop:shopFrame, tech:workshopFrame, hero:tavernFrame})) {
    const frame = new Image();
    frame.className = "hall-frame";
    frame.alt = "";
    frame.draggable = false;
    frame.src = src;
    home.querySelector("#" + id + "-page")!.prepend(frame);
  }


  const medals = home.querySelector("#home-medals")!;
  panel.addEventListener("click", event => {
    if (event.target !== panel) return;
    const rect = panel.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX >= rect.right ||
        event.clientY < rect.top || event.clientY >= rect.bottom) panel.close();
  });
  function setPreview(target:typeof mission, difficulty:Difficulty){
    home.querySelector("#home-name")!.textContent=target.name;
    medals.replaceChildren();
    const key = recordKey(target.id,difficulty);
    const armory = readArmory();
    const best = Math.max(bestStars(platform,target.id,difficulty), armory.clears[key] ?? 0);
    const mask = armory.claimedChests[key] ?? 0;
    for (let i = 1; i <= starChests.length; i++) {
      const b = document.createElement("button");
      const claimed = Boolean(mask & (1 << (i-1)));
      const ready = best >= i && !claimed;
      const label = i + " 星" + (claimed ? " · 已领" : ready ? " · 领取" : "");
      b.classList.toggle("claimed", claimed);
      b.classList.toggle("earned", ready);
      b.innerHTML = '<i class="chest" aria-hidden="true"></i><span>' + label + '</span>';
      const {jade,tickets} = starChests[i-1];
      const contents = jade + " 墨玉" + (tickets ? "、" + tickets + " 寻宝签" : "");
      b.title = contents;
      b.setAttribute("aria-label", target.name + " " + label + "宝箱，" + contents);
      b.onclick = async () => {
        let message = claimed ? "已领取：" + contents : "达到 " + i + " 星可领取：" + contents;
        if (ready) {
          b.disabled = true;
          const claim = () => changeArmory(a => claimStarChest(a,key,i,Math.max(bestStars(platform,target.id,difficulty),a.clears[key] ?? 0)));
          let paid;
          try {
            paid = navigator.locks ? await navigator.locks.request("frontier-star-chests",claim) : claim();
          } catch {
            paid = claim();
          }
          message = paid ? "已领取：" + contents : "领取未成功，请检查存档后重试。";
          setPreview(target,difficulty);
          refreshArmory();
        }
        panel.querySelector("#reward-message")!.textContent = message;
        panel.showModal();
      };
      medals.append(b);
    }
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
      const entry = document.createElement("article");
      const heading = document.createElement("h2");
      heading.textContent = hero.name;
      entry.append(heading);
      const notes = document.createElement("ul");
      const descriptions = [hero.role, "生命 " + hero.hp,
        ...hero.skills.map((skill, i) => skill + " · " + hero.tips[i])];
      const marks = id === "hero" ? ["⚔", "♥", "⛨", "✚"]
        : id === "frost" ? ["➶", "♥", "❄", "❖"] : ["⚒", "♥", "✹", "▦"];
      descriptions.forEach((text, i) => {
        const item = document.createElement("li");
        const mark = document.createElement("span");
        mark.setAttribute("aria-hidden", "true");
        mark.textContent = marks[i];
        item.append(mark, text);
        notes.append(item);
      });
      entry.append(notes);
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
      entry.append(choose);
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
  return setPreview;
}
