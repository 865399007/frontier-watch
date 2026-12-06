import { bestStars, difficulties, difficultyFrom, difficultyName, difficultyOpen, enemyHealthScale, levelOpen, recordKey } from "./difficulty";
import { mountLandscapeFrame, syncGameAddress } from "./landscape";
import { armoryImage } from "./armory-art";
import { readResearch, researchBudget } from "./research";
import { changeArmory, readArmory, rewardBattle, spendSupply, supplies, supplyIds, towerGems, type SupplyId } from "./armory";
import { selectedHero } from "./heroes";
import { mission, missions } from "./missions";
import "./style.css";
import "./home.css";
import { setupLobby } from "./lobby";
import "./town-halls.css";
import { TowerMenu } from "./tower-menu";
import { Game } from "./game";
import { enemyTypes, Point, rules, waves, towers, type TowerId } from "./data";
import { View } from "./view";
import { svg } from "./icons";
import { BrowserAdapter, PlatformAdapter } from "./platform";
import {loadTowerTier} from "./tower-models";
declare function showStartupError(): void;
if (!mountLandscapeFrame()) start().catch(error=>{
  console.error(error);
  showStartupError();
});
async function start(){
const $ = <T extends HTMLElement = HTMLElement>(id: string) =>
  document.getElementById(id) as T;
document
  .querySelectorAll<HTMLElement>("[data-icon]")
  .forEach((e) => (e.innerHTML = svg(e.dataset.icon!)));
function progress(percent:number,message:string){
  const bar=$("startup-progress");
  bar.style.setProperty("--progress",percent+"%");
  bar.setAttribute("aria-valuenow",String(percent));
  $("startup-percent").textContent=percent+"%";
  if($("startup-message").textContent!==message)$("startup-message").textContent=message;
}
progress(10,"正在准备场景…");
const battleDifficulty = difficultyFrom(new URL(location.href));
const scoreKey = recordKey(mission.id,battleDifficulty);
const platform =
  (window as Window & { frontierPlatform?: PlatformAdapter })
    .frontierPlatform ?? new BrowserAdapter(scoreKey);
const initialURL = new URL(location.href);
if (initialURL.searchParams.has("level") && !levelOpen(platform,mission.id,battleDifficulty)) {
  initialURL.searchParams.delete("level");
  initialURL.searchParams.set("preview",mission.id);
  initialURL.hash="battle";
  location.replace(initialURL.href);
  return;
}
let supplyAim = false, supplyNotice = "";
let equipped:SupplyId[] = [], usedSupplies = new Set<SupplyId>();
let reward: {jade:number;tickets:number}|false|undefined;
function prepareGame(){
  const budget=researchBudget(platform), a=readArmory();
  const chosen = new URL(location.href).searchParams.get("carry")?.split(",") ?? [];
  equipped=supplyIds.filter(id=>chosen.includes(id) && (a.supplies[id]??0)>0).slice(0,2);
  usedSupplies=new Set(); reward=undefined; supplyAim=false; supplyNotice="";
  return new Game(selectedHero(),readResearch(budget),towerGems(a,budget-3),enemyHealthScale[battleDifficulty]);
}
let game = prepareGame(),
  aim = -1,
  modal = "",
  saved = false;
const openingPicker = new URLSearchParams(location.search).get("level") !== mission.id;
if (!openingPicker){
  const families=Object.keys(towers) as TowerId[];
  let ready=0;
  await Promise.all(families.map(async type=>{
    await loadTowerTier(type,1);
    progress(10+Math.round(30*++ready/families.length),"正在准备驻防模型…");
  }));
}
const view = new View($("map"), openingPicker),
  dialog = $<HTMLDialogElement>("dialog");
const menu = new TowerMenu($("wheel"), $("catalog"), view.icons);
const skills = [...game.profile.skills, "王国援军", "皇家轰炸"],
  skillIcons = [...game.profile.icons, "army", "bomb"],
  desc = [
    ...game.profile.tips,
    "点选道路，召唤三名临时士兵",
    "点选区域，造成范围伤害",
  ];
$("map").setAttribute("aria-label", mission.name + "战场");
const battleName = battleDifficulty === "normal" ? mission.name : difficultyName[battleDifficulty]+" · "+mission.name;
document.title = battleName + " · 微境王国";
const nextMission = missions[missions.indexOf(mission) + 1];
let pickerReturn = "";
function enterMission(id: string) {
  const url = new URL(location.href);
  if (!levelOpen(platform,id,difficultyFrom(url))) return;
  url.searchParams.delete("preview");
  url.hash = "";
  url.searchParams.set("level", id);
  url.searchParams.delete("carry");
  const inventory=readArmory().supplies;
  const owned=supplyIds.filter(item=>(inventory[item]??0)>0);
  if (!owned.length) { location.assign(url.href); return; }
  if (document.getElementById("loadout-picker")) return;
  const picker=document.createElement("dialog");
  picker.id="loadout-picker";
  picker.setAttribute("aria-labelledby","loadout-title");
  picker.innerHTML='<h2 id="loadout-title">本局携带道具</h2><p>最多选择两种，也可直接出战。</p>';
  const choices=document.createElement("div");
  const selected=new Set<SupplyId>();
  const buttons=owned.map(item=>{
    const button=document.createElement("button");
    button.append(armoryImage(item),document.createTextNode(supplies[item].name+" × "+inventory[item]));
    button.title=supplies[item].detail;
    button.setAttribute("aria-pressed","false");
    button.onclick=()=>{
      if(selected.has(item))selected.delete(item);
      else if(selected.size<2)selected.add(item);
      buttons.forEach((b,index)=>{
        const on=selected.has(owned[index]);
        b.disabled=!on && selected.size===2;
        b.setAttribute("aria-pressed",String(on));
      });
    };
    return button;
  });
  choices.append(...buttons);
  const cancel=document.createElement("button"),start=document.createElement("button");
  cancel.textContent="取消";cancel.onclick=()=>picker.close();
  start.textContent="开始游戏";start.className="primary";
  start.onclick=()=>{
    if(selected.size)url.searchParams.set("carry",[...selected].join(","));
    picker.close();location.assign(url.href);
  };
  picker.onclose=()=>picker.remove();
  picker.append(choices,cancel,start);
  document.body.append(picker);picker.showModal();
}
function bind() {
  game.findHeroPath = (from, to) => view.findHeroPath(from, to);
  view.feedback.reset();
  game.onAttack = (cue) => view.attack(cue, game.time);
  game.onImpact = (cue) => view.feedback.impact(cue);
  game.onChange = refresh;
  game.onSound = (id) => platform.play(id);
}
function clear() {
  supplyAim = false;
  supplyNotice = "";
  view.heroSelected = false;
  menu.close();
  aim = -1;
}
function status() {
  return {
    ready: "战前布防",
    rest: "波间休整",
    fight: "交战中",
    win: "守望成功",
    lose: "防线失守",
  }[game.phase];
}
function resourceLabel(value: number) {
  return value === Infinity ? "∞" : String(value);
}
function updateSmall() {
  $("hp").innerHTML = game.debugEnabled ? "∞" : game.hp + "<em> / " + rules.hp + "</em>";
  $("gold").textContent = resourceLabel(game.gold);
  $("hero-hp").textContent =
    game.hero.hp > 0
      ? Math.ceil(game.hero.hp) + " / " + game.profile.hp
      : Math.ceil(game.hero.dead) + " 秒后复活";
  $("hero-bar").style.width =
    Math.max(0, (game.hero.hp / game.profile.hp) * 100) + "%";
  $("speed").textContent = game.speed + "×";
  $("stage").textContent = game.paused ? "已暂停" : status();
  const b = $<HTMLButtonElement>("start");
  b.disabled = game.phase === "fight" || game.ended || game.paused;
  b.innerHTML =
    svg(game.phase === "fight" ? "flag" : "play") +
    (game.phase === "ready"
      ? "开始第一波"
      : game.phase === "rest"
        ? "提前迎敌"
        : game.ended
          ? "战斗结束"
          : "第 " + game.wave + " 波进行中");
  document.querySelectorAll<HTMLButtonElement>("[data-skill]").forEach((b) => {
    const i = Number(b.dataset.skill);
    b.disabled =
      game.cd[i] > 0 ||
      game.paused ||
      game.ended ||
      (i < 2 && game.hero.hp <= 0);
    b.classList.toggle("pick", aim === i);
    b.querySelector("span:last-of-type")!.textContent =
      game.cd[i] > 0 ? Math.ceil(game.cd[i]) + " 秒" : skills[i];
  });
}
function refresh() {
  syncMusic();
  if (game.hero.hp <= 0 || game.ended) view.heroSelected = false;
  $("hero-select").setAttribute("aria-pressed", String(view.heroSelected));
  view.selected = menu.index;
  view.rallySelected = game.slots[menu.index]?.type === "barracks";
  view.previewRange = menu.previewRange(game);
  view.aim = aim >= 2 || supplyAim;
  view.aimRadius = supplyAim ? 2.5 : 3;
  for(const button of Array.from($("war-supplies").querySelectorAll<HTMLButtonElement>("button"))){
    const id=button.dataset.supply as SupplyId;
    button.disabled=game.paused || game.phase!=="fight" || usedSupplies.has(id);
    button.classList.toggle("pick",supplyAim && id==="slow");
    button.setAttribute("aria-pressed",String(supplyAim && id==="slow"));
  }
  for (const id of ["sound", "home-sound"]) {
    const control = $(id);
    control.innerHTML = svg(platform.sound ? "sound" : "mute");
    if(id==="sound")control.setAttribute("aria-pressed", String(platform.sound));
    control.title = id==="home-sound" ? "调节音量" : platform.sound ? "关闭音乐和音效" : "开启音乐和音效";
  }
  $("pause").innerHTML = svg(game.paused ? "play" : "pause");
  updateSmall();
  const preview = Math.min(
    9,
    Math.max(
      0,
      game.phase === "fight" || game.ended ? game.wave - 1 : game.wave,
    ),
  );
  $("wave-num").innerHTML =
    String(preview + 1).padStart(2, "0") + " <em>/ 10</em>";
  $("progress").innerHTML = waves
    .map(
      (_, i) =>
        '<i class="' +
        (i < preview ? "done" : i === preview ? "active" : "") +
        '"></i>',
    )
    .join("");
  const count = new Map<string, number>();
  waves[preview].forEach(([id, n]) => count.set(id, (count.get(id) || 0) + n));
  const first =
    waves[preview].find((v) => v[0] === "king")?.[0] || waves[preview][0][0];
  $("enemy-info").innerHTML =
    '<img alt="" src="' +
    view.icons[first] +
    '"><span><small>' +
    (game.phase === "fight" ? "来袭敌军" : "敌军预告") +
    "</small><br>" +
    Array.from(
      count,
      ([id, n]) => enemyTypes[id as keyof typeof enemyTypes].name + " ×" + n,
    ).join(" · ") +
    "</span>";
  const tip = menu.render(game);
  $("map-tip").textContent =
    supplyNotice || tip ||
    (supplyAim ? "选择迟滞符的目标区域" : aim >= 0
      ? "选择" + skills[aim] + "的目标位置"
      : view.heroSelected ? "点击道路或空地移动" + game.profile.name
      : "");
  $("map-tip").hidden = !$("map-tip").textContent;
  if (game.ended && !saved) {
    saved = true;
    if(game.stars) {
      const previous=bestStars(platform,mission.id,battleDifficulty);
      reward=changeArmory(a=>rewardBattle(a,scoreKey,game.stars,previous));
    }
    platform.save(game.stars,scoreKey);
    show("result");
  }
}
view.selectHero = () => {
  if (game.ended || game.paused || game.hero.hp <= 0 || openingPicker) return;
  clear();
  view.heroSelected = true;
  refresh();
};
$("hero-select").onclick = view.selectHero;
view.select = (i) => {
  if (game.ended || game.paused) return;
  supplyAim = false;
  supplyNotice = "";
  aim = -1;
  view.heroSelected = false;
  menu.select(i);
  view.selectAnchor(i);
  refresh();
};
view.anchor = (x, y) => {
  const style = $("wheel").style;
  style.setProperty("--x", x + "%");
  style.setProperty("--y", y + "%");
};
view.dismiss = () => {
  clear();
  refresh();
};
view.ground = (p: Point) => {
  if (supplyAim) { useBattleSupply("slow",p); return; }
  if (menu.index >= 0) {
    if (game.slots[menu.index]?.type === "barracks" && !game.rally(menu.index, p)) return;
    clear();
  } else if (aim >= 2) {
    game.skill(aim, p);
    clear();
  } else if (view.heroSelected) {
    const route = view.findHeroPath(game.hero.p, p);
    if (!route.length) {
      $("map-tip").hidden = false;
      $("map-tip").textContent = "此处无法到达，请选择道路或空地";
      return;
    }
    game.move(route);
    view.heroSelected = false;
  }
  refresh();
};
$("dismiss").onclick = () => {
  clear();
  refresh();
};
$("catalog").onclick = async (e) => {
  const button=(e.target as Element).closest<HTMLButtonElement>("button");
  if(!button || button.disabled)return;
  const action=button.dataset.act as Parameters<TowerMenu["act"]>[1];
  const slot=menu.index, tower=game.slots[slot];
  if(tower && (action==="upgrade" || action==="first" || action==="second")){
    const branch=action==="upgrade"?undefined:action==="first"?0:1;
    const loading=loadTowerTier(tower.type,branch===undefined?tower.level+1:4,branch);
    if(menu.pending===action){
      const revision=menu.revision;
      $("map-tip").hidden=false;
      $("map-tip").textContent="正在准备升级模型…";
      try{await loading;}
      catch{
        if(menu.revision!==revision)return;
        $("map-tip").hidden=false;
        $("map-tip").textContent="模型加载失败，请再次确认升级";
        return;
      }
      if(menu.revision!==revision || game.slots[slot]!==tower)return;
    }else{
      // Selecting previews the upgrade. Confirmation reuses the same request.
      void loading.catch(()=>{});
    }
  }
  menu.act(game,action);
  const built = game.slots[slot];
  if (built && (built !== tower || action === "upgrade") && built.branch === undefined) {
    if (built.level < 3) void loadTowerTier(built.type,built.level+1).catch(()=>{});
    else for (const branch of [0,1] as const) void loadTowerTier(built.type,4,branch).catch(()=>{});
  }
  refresh();
};
$("intel").onclick = () => {
  const el = $("enemy-info");
  el.hidden = !el.hidden;
  $("intel").setAttribute("aria-expanded", String(!el.hidden));
};
function skill(i: number) {
  if (game.paused || game.ended || game.cd[i] > 0) return;
  supplyAim = false;
  supplyNotice = "";
  view.heroSelected = false;
  menu.close();
  if (i < 2) {
    aim = -1;
    game.skill(i);
  } else aim = aim === i ? -1 : i;
  refresh();
}
skills.forEach((s, i) => {
  const b = document.createElement("button");
  b.dataset.skill = String(i);
  b.className = "skill";
  b.title = s + " · " + desc[i] + "（" + rules.skillCD[i] + " 秒冷却）";
  b.innerHTML =
    '<span class="skill-icon">' +
    svg(skillIcons[i]) +
    "</span><span>" +
    s +
    "</span><kbd>" +
    ["Q", "W", "1", "2"][i] +
    "</kbd>";
  b.onclick = () => skill(i);
  $(i < 2 ? "hero-skills" : "tactics").append(b);
});
function show(id: string) {
  if (id === "campaign") pickerReturn = modal;
  clear();
  refresh();
  modal = id;
  if (!game.ended && !game.paused) game.pause();
  const m = $("modal");
  let title = "",
    body = "";
  if (id === "campaign") {
    title = "选择地图";
    body =
      (game.ended || (game.phase === "ready" && game.slots.every((t) => !t))
        ? ""
        : "<p>进入其他关卡将结束当前驻防。</p>") +
      missions
        .map((m) => {
          const lines = [m.road, ...(m.approaches ?? []).map(leg => [...leg, m.road[0]])];
          const diagram = lines.map(line => {
            const points = line.map(([x,z]) => (x+15) + "," + (z+9)).join(" ");
            return '<polyline points="' + points + '" />';
          }).join("");
          const stars =
            bestStars(platform,m.id,battleDifficulty);
          return (
            '<button class="mission-card" data-level="' +
            m.id +
            '" ' +
            ((!levelOpen(platform,m.id,battleDifficulty) || (!openingPicker && m.id === mission.id)) ? "disabled" : "") +
            '><svg aria-hidden="true" viewBox="0 0 30 18" fill="none" stroke="#ba9a59" stroke-width="1.5" stroke-linejoin="round">' + diagram + '</svg><span><strong>' +
            m.name +
            "</strong><small>" +
            m.brief +
            "</small></span><b>" +
            (stars
              ? "★".repeat(stars)
              : !openingPicker && m.id === mission.id
                ? "当前"
                : "进入") +
            "</b></button>"
          );
        })
        .join("");
  } else if (id === "guide") {
    title = "守望手册";
    body =
      "<p>守住当前关卡的 10 波进攻。可从暂停菜单返回城镇切换关卡。点击空塔位，在圆盘上选择塔型，再点同一按钮确认建造。点击已建塔，上方升级，三级可从两个方向中选择一个进阶，下方出售，均需再次点击确认。点空白处或按 Esc 收起圆盘。</p><p>连弩楼和墨火机关塔可对空。机关卫所派出三名驻军，霹雳投石台覆盖地面敌群。进阶后可分别购买三级专精技能。</p><p>鼠标在空白处按住左键左右拖动可旋转地图，按住右键拖动可平移，也可以在空白处按住 Shift 加左键平移。触屏上单指拖动战场空白处可平移，双指转动可旋转，张开或捏合可缩放。先点击英雄或其头像，再点击道路或空地移动。Q、W 释放英雄技能，按 1 或 2 再点击战场释放援军或轰炸。出兵口的圆环显示下一波倒计时，点击圆环或按空格可提前迎敌。Esc 暂停。</p>";
  } else if (id === "result") {
    title = game.stars ? "防守胜利" : "防线失守";
    body =
      '<div class="stars">' +
      Array.from({length:game.stars},() => "<span>★</span>").join("") +
      "☆".repeat(3 - game.stars) +
      "</div><p>城镇生命 " +
      (game.debugEnabled ? "∞" : game.hp + " / " + rules.hp) +
      "　击败 " +
      game.kills +
      " 名敌人<br>战斗波次 " +
      game.wave +
      " / 10　历史最佳 " +
      platform.best +
      " 星</p>" +
      (reward ? `<p>珍宝阁奖励：墨玉 +${reward.jade} · 寻宝签 +${reward.tickets}</p>` :
        game.stars && reward===false ? "<p>珍宝阁奖励未能写入，请检查浏览器存储。</p>" : "");
  } else if (id === "restart") {
    title = "重新驻防？";
    body = "<p>本局将结束，重新从 500 金币和第一波开始。</p>";
  } else {
    title = "战斗已暂停";
    body =
      "<p>" +
      mission.name +
      " · 第 " +
      game.wave +
      " / 10 波<br>城镇生命 " +
      resourceLabel(game.hp) +
      "　城镇金币 " +
      resourceLabel(game.gold) +
      "</p>";
  }
  m.innerHTML =
    "<h2>" +
    title +
    "</h2>" +
    body +
    (id === "campaign"
      ? openingPicker ? "" : '<button class="secondary" data-action="back">返回</button>'
      : id === "result"
        ? '<button class="secondary" data-action="chests">返回</button>' +
          (game.stars ? '<button class="primary" ' +
            (nextMission && levelOpen(platform,nextMission.id,battleDifficulty) ? 'data-level="'+nextMission.id+'"' : 'disabled') +
            '>下一关</button>' : '<button class="primary" data-action="reset">再次驻防</button>')
        : id === "restart"
          ? '<button class="primary" data-action="reset">重新开始</button><button class="secondary" data-action="resume">返回战场</button>'
          : '<button class="primary" data-action="resume">返回战场</button>' +
            (id === "pause"
              ? (game.debugEnabled
                  ? '<button class="secondary" data-action="debug" disabled>调试已启用</button>'
                  : '<button class="secondary" data-action="debug" title="本局金币和城镇生命无限">调试</button>') +
                '<button class="secondary" data-action="home">返回城镇</button><button class="secondary" data-action="restart">重新驻防</button>'
              : ""));
  m.classList.toggle("victory",id==="result" && game.stars>0);
  if (!dialog.open) dialog.showModal();
}
function leavePicker() {
  if (openingPicker) { enterMission(mission.id); return; }
  if (game.ended) show("result");
  else if (pickerReturn === "pause") show("pause");
  else resume();
}
function resume() {
  if (game.ended) return;
  modal = "";
  dialog.close();
  if (game.paused) game.pause();
}
function reset() {
  dialog.close();
  modal = "";
  game = prepareGame();
  renderSupplies();
  saved = false;
  clear();
  bind();
  refresh();
}
$("modal").onclick = (e) => {
  const button = (e.target as Element).closest<HTMLButtonElement>("button");
  if (!button || button.disabled) return;
  if (button.dataset.level) {
    enterMission(button.dataset.level);
    return;
  }
  const a = button.dataset.action;
  if (a === "home") returnHome();
  if (a === "chests") returnHome("battle");
  if (a === "campaign") show("campaign");
  if (a === "back") leavePicker();
  if (a === "reset") reset();
  if (a === "resume") resume();
  if (a === "restart") show("restart");
  if (a === "debug" && modal === "pause") {
    game.enableDebug();
    show("pause");
    $("modal").querySelector<HTMLButtonElement>('[data-action="resume"]')?.focus();
  }
};
dialog.oncancel = (e) => {
  e.preventDefault();
  if (modal === "campaign") leavePicker();
  else resume();
};
function returnHome(route = "town") {
  const inProgress = !game.ended && (game.phase !== "ready" || game.slots.some(Boolean));
  if (inProgress && !window.confirm("返回城镇将结束本次驻防，确定离开吗？")) {
    last = performance.now();
    return;
  }
  const url = new URL(location.href);
  url.searchParams.delete("level");
  url.searchParams.set("preview", mission.id);
  url.hash = route;
  location.assign(url.href);
}
$("help").onclick = () => show("guide");
$("pause").onclick = () => show("pause");
$("speed").onclick = () => game.toggleSpeed();
view.callWave = () => game.start();
$("start").onclick = view.callWave;
const volumeSlider=$<HTMLInputElement>("town-volume");
const soundButton=$("home-sound");
function showVolume(open:boolean){
  volumeSlider.hidden=!open;
  soundButton.setAttribute("aria-expanded",String(open));
  if(open){
    volumeSlider.value=String(Math.round((platform.sound ? platform.volume ?? 0.15 : 0)*100));
    volumeSlider.style.setProperty("--volume-fill",volumeSlider.value+"%");
    volumeSlider.focus();
  }
}
soundButton.setAttribute("aria-controls","town-volume");
showVolume(false);
soundButton.onclick=()=>showVolume(volumeSlider.hidden);
volumeSlider.oninput=()=>{
  volumeSlider.style.setProperty("--volume-fill",volumeSlider.value+"%");
  const value=Number(volumeSlider.value)/100;
  if(platform.setVolume)platform.setVolume(value);
  else if(platform.sound !== (value>0))platform.toggle();
  activateMusic();
  refresh();
};
volumeSlider.onchange=()=>platform.save(platform.best,scoreKey);
document.addEventListener("pointerdown",e=>{
  if(!volumeSlider.hidden && e.target!==volumeSlider && !soundButton.contains(e.target as Node))showVolume(false);
},true);
volumeSlider.onkeydown=e=>{
  if(e.key==="Escape"){showVolume(false);soundButton.focus();}
};
window.addEventListener("hashchange",()=>showVolume(false));
$("sound").onclick = () => {
  platform.toggle();
  activateMusic();
  refresh();
};
document.onkeydown = (e) => {
  if ($("map").inert || openingPicker || e.repeat || modal) return;
  const k = e.key.toLowerCase();
  if (k === "escape") {
    if (view.heroSelected || aim >= 0 || supplyAim || menu.index >= 0) {
      clear();
      refresh();
    } else show("pause");
  }
  if (k === " ") {
    e.preventDefault();
    game.start();
  }
  const i = ["q", "w", "1", "2"].indexOf(k);
  if (i >= 0) skill(i);
};
function renderSupplies(){
  const bar=$("war-supplies");
  bar.hidden=!equipped.length;
  bar.replaceChildren(...equipped.map(id=>{
    const b=document.createElement("button");
    b.type="button";
    b.className="skill";
    b.dataset.supply=id;
    b.setAttribute("aria-label",supplies[id].name);
    b.append(armoryImage(id));
    b.title=supplies[id].detail;
    b.onclick=()=>{
      const repeat=id==="slow" && supplyAim;
      clear();
      if(repeat){refresh();return;}
      if(id==="slow"){supplyAim=true;refresh();}
      else useBattleSupply(id);
    };
    return b;
  }));
}
function useBattleSupply(id:SupplyId,p?:Point){
  if(!equipped.includes(id) || usedSupplies.has(id))return;
  supplyAim=false;
  let failedDebit=false;
  const used=game.useSupply(id,()=>{
    if(!game.debugEnabled && !changeArmory(a=>spendSupply(a,id))){failedDebit=true;return false;}
    usedSupplies.add(id);
    return true;
  },p);
  supplyNotice=used ? supplies[id].name+"已使用" : failedDebit
    ? "未消耗：库存不足或存档不可写"
    : id==="repair" ? "城镇生命已满，不消耗修缮包"
    : id==="rally" ? "没有倒下的驻军，不消耗急援令" : "请选择战场上的区域";
  refresh();
}
renderSupplies();
$("hero-img").setAttribute("src", view.icons[game.heroId]);
$("hero-img").setAttribute("alt", game.profile.name);
$("hero-label").textContent = game.profile.name;
$("hero-select").setAttribute("aria-label", "选择" + game.profile.name);
bind();
refresh();
if (openingPicker) {
  $("map").classList.add("mission-home");
  document.title = "选择关卡 · 边境守望";
  $("map").setAttribute("aria-label", mission.name + "立体地图预览");
  $("mission-home").hidden = false;
  const setPreviewLabel=setupLobby(platform,view.icons);
  let selected=mission, generation=0;
  const adjacent=(offset:number)=>missions[(missions.indexOf(selected)+offset+missions.length)%missions.length];
  const difficultyButtons = difficulties.map(d => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = difficultyName[d];
    const available = difficultyOpen(platform,d);
    button.disabled = !available;
    if (!available) {
      button.append(armoryImage("lock","difficulty-lock"));
      button.title = "通关" + difficultyName[difficulties[difficulties.indexOf(d)-1]] + "前十关全部三星后解锁";
      button.setAttribute("aria-label",difficultyName[d]+"，"+button.title);
    }
    button.onclick = () => {
      const url = new URL(location.href);
      if (difficultyFrom(url) === d) return;
      url.searchParams.set("difficulty",d);
      url.searchParams.set("preview",missions[0].id);
      url.hash="battle";
      history.pushState(null,"",url);
      syncPreview();
    };
    $("difficulty-pages").append(button);
    return button;
  });
  const missionButtons=missions.map(target=>{
    const button=document.createElement("button");
    button.type="button";button.textContent=target.name;
    button.onclick=()=>{
      if(target.id===selected.id)return;
      const url=new URL(location.href);
      url.searchParams.delete("level");url.searchParams.set("preview",target.id);url.hash="battle";
      history.pushState(null,"",url);
      syncPreview();
    };
    $("mission-list").append(button);
    return button;
  });
  function syncPreview(){
    const url=new URL(location.href);
    let difficulty = difficultyFrom(url);
    if (!difficultyOpen(platform,difficulty)) {
      difficulty = difficulties.filter(d => difficultyOpen(platform,d)).pop() ?? "normal";
      url.searchParams.set("difficulty",difficulty);
      history.replaceState(null,"",url);
    }
    syncGameAddress();
    difficultyButtons.forEach((button,i)=>button.setAttribute("aria-pressed",String(difficulties[i]===difficulty)));
    selected=missions.find(m=>m.id===url.searchParams.get("preview"))??missions[0];
    const neighbors=[adjacent(-1),adjacent(1)];
    setPreviewLabel(selected,difficulty);
    view.showPreview(selected,neighbors);
    missionButtons.forEach((button,i)=>{
      const target = missions[i];
      const locked = !levelOpen(platform,target.id,difficulty);
      if (button.classList.contains("mission-locked") !== locked) {
        button.classList.toggle("mission-locked",locked);
        button.textContent = target.name;
        if (locked) button.append(armoryImage("lock","mission-lock"));
      }
      button.setAttribute("aria-label",target.name+(locked ? "，未解锁，可预览" : ""));
      if(missions[i]===selected){
        button.setAttribute("aria-current","true");
        if(!$("battle-page").hidden)button.scrollIntoView({block:"nearest",inline:"nearest"});
      }else button.removeAttribute("aria-current");
    });
    $("map").setAttribute("aria-label",selected.name+"立体地图预览");
    const deploy = $<HTMLButtonElement>("deploy");
    deploy.disabled = !levelOpen(platform,selected.id,difficulty);
    deploy.textContent = deploy.disabled ? "未解锁" : "开始游戏";
    deploy.setAttribute("aria-label",deploy.disabled ? "本关尚未解锁" : "进入"+selected.name+"驻防");
    for(const [id,target] of [["previous-map",neighbors[0]],["next-map",neighbors[1]]] as const){
      const link=$(id) as HTMLAnchorElement;
      const dest=new URL(url);
      dest.searchParams.delete("level");dest.searchParams.set("preview",target.id);dest.hash="battle";
      link.href=dest.href;link.setAttribute("aria-label","预览"+target.name);
    }
    const token=++generation;
    const warm=(index:number)=>{
      if(index===neighbors.length)return;
      const prepare=()=>{
        if(token!==generation || document.hidden || $("battle-page").hidden)return;
        view.preparePreview(neighbors[index]);
        warm(index+1);
      };
      if(typeof window.requestIdleCallback==="function")window.requestIdleCallback(prepare,{timeout:1000});
      else window.setTimeout(prepare,80);
    };
    if(!$("battle-page").hidden)warm(0);
  }
  for(const id of ["previous-map","next-map"]){
    const link=$(id) as HTMLAnchorElement;
    link.onclick=event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
      event.preventDefault();
      history.pushState(null,"",link.href);
      syncPreview();
    };
  }
  window.addEventListener("popstate",syncPreview);
  window.addEventListener("hashchange",syncPreview);
  syncPreview();
  $("deploy").onclick=()=>enterMission(selected.id);
  view.ground = () => {};
  view.select = () => {};
}
let last = performance.now(),
  acc = 0,
  uiTime = 0;
document.addEventListener("visibilitychange", () => {
  last = performance.now();
  acc = 0;
  if (document.hidden && game.phase === "fight" && !game.paused) show("pause");
});
function syncMusic() {
  const quiet = document.hidden || (!openingPicker && (game.paused || game.ended));
  platform.music?.(quiet ? null : openingPicker && $("map").classList.contains("town-open") ? "market"
    : openingPicker ? "campaign" : game.phase === "fight" ? "battle" : "garrison");
}
function activateMusic() {
  if (platform instanceof BrowserAdapter) platform.unlockAudio();
  syncMusic();
}
window.addEventListener("pointerup", activateMusic);
window.addEventListener("keydown", activateMusic);
window.addEventListener("hashchange", syncMusic);
document.addEventListener("visibilitychange", syncMusic);
window.addEventListener("pagehide", () => platform.music?.(null));
window.addEventListener("pageshow", syncGameAddress);
syncGameAddress();
window.addEventListener("pageshow", openingPicker ? syncMusic : activateMusic);
function frame(now: number) {
  const delta = Math.max(0, Math.min(0.2, (now - last) / 1000));
  last = now;
  if (openingPicker && $("battle-page").hidden) {
    if (!document.hidden && $("map").classList.contains("town-open")) {
      view.drawTown(delta, $("mission-home").clientHeight);
    }
    requestAnimationFrame(frame);
    return;
  }
  const available =
    !document.hidden && !game.paused ? view.feedback.advance(delta) : 0;
  if (available > 0 && !game.ended) {
    acc += available * game.speed;
    while (acc >= rules.step) {
      game.step(rules.step);
      acc -= rules.step;
      if (view.feedback.holding) {
        acc = 0;
        break;
      }
    }
  }
  if (now - uiTime > 150) {
    updateSmall();
    uiTime = now;
  }
  view.draw(game, delta);
  requestAnimationFrame(frame);
}
// Keep the stage laid out behind the loading screen so cameras and labels
// use their real dimensions for the first visible frame.
progress(55,"正在准备图像与字体…");
const visualAssets=[
  ...Array.from(document.querySelectorAll<HTMLImageElement>("#map img[src]"), image => image.decode()),
  document.fonts.ready,
  ...(openingPicker ? [document.fonts.load('700 16px "Town Sign Song"', "酒馆珍宝阁军器监")] : []),
];
let decoded=0;
await Promise.all(visualAssets.map(async asset=>{
  await asset;
  progress(55+Math.round(20*++decoded/visualAssets.length),"正在准备图像与字体…");
}));
progress(82,"正在绘制场景…");
await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
if (!openingPicker) view.startBattleIntro();
if (openingPicker && $("map").classList.contains("town-open")) await view.drawTown(0, $("mission-home").clientHeight);
else if (!openingPicker || !$("battle-page").hidden) view.draw(game, 0);
progress(100,"加载完成");
await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
last = performance.now();
$("map").inert = false;
$("startup").remove();
if (!openingPicker) {
  void (async () => {
    for (const type of Object.keys(towers) as TowerId[]) {
      await new Promise<void>(resolve => setTimeout(resolve,80));
      await loadTowerTier(type,2).catch(()=>{});
    }
  })();
}
requestAnimationFrame(frame);

}
