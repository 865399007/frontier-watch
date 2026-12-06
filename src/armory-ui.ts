import {
  allGemKeys, allowsGem, armoryKey, buyGem, buySupply, changeArmory, claimGem, drawGem, drawSupply,
  freeGems, gemGrade, gemIds, gemKey, gems, gemType, gemValue, gradeName, mergeGems, readArmory, setGem,
  socketCount, supplies, supplyIds, toggleSupply, towerGems, type Armory, type GemKey,
} from "./armory";
import { armoryImage, type ArmoryArt } from "./armory-art";
import { towers, type Branch, type TowerId } from "./data";
import { attackInterval, attackMultiplier, guardHP, range, splashRadius, type Tower } from "./game";
import { readResearch, researchKey } from "./research";
import { stages, stats } from "./tower-stats";
import "./armory.css";

function element<K extends keyof HTMLElementTagNameMap>(tag:K,text?:string,className?:string){
  const e=document.createElement(tag);
  if(text!==undefined)e.textContent=text;
  if(className)e.className=className;
  return e;
}
function iconButton(label:string,art:ArmoryArt,action:()=>void,o:{disabled?:boolean;text?:string;className?:string}={}){
  const b=element("button",undefined,"armory-button "+(o.className??""));
  b.type="button"; b.disabled=!!o.disabled; b.onclick=action; b.title=label;
  b.setAttribute("aria-label",label);
  b.append(armoryImage(art));
  if(o.text)b.append(element("span",o.text));
  return b;
}
function imageTabs(values:readonly {name:string;art:ArmoryArt}[],selected:number,choose:(i:number)=>void){
  const el=element("nav",undefined,"armory-tabs");
  el.setAttribute("aria-label","选择栏目");
  values.forEach((v,i)=>{
    const b=iconButton(v.name,v.art,()=>choose(i),{text:v.name});
    b.setAttribute("aria-pressed",String(i===selected));
    el.append(b);
  });
  return el;
}
function tinyAmount(art:ArmoryArt,value:string,label?:string){
  const span=element("span",undefined,"armory-amount");
  span.append(armoryImage(art),element("strong",value));
  if(label)span.setAttribute("aria-label",label+" "+value);
  if(label)span.title=label+" "+value;
  return span;
}
const fmt=(n:number)=>Number(n.toFixed(3)).toString();
const label=(k:GemKey)=>gems[gemType(k)].name+" "+gradeName[gemGrade(k)];
const families=Object.keys(towers) as TowerId[];
const marketTabs=[{name:"宝石",art:"power"},{name:"战备道具",art:"bag"},{name:"防御塔图鉴",art:"forge"}] as const;
const stationTabs=[{name:"宝石镶嵌",art:"socket"},{name:"科技树",art:"forge"}] as const;
function towerImage(icons:Record<string,string>,tower:TowerId){
  const image=new Image();
  image.src=icons[tower];image.alt="";image.className="armory-tower-image";image.draggable=false;
  return image;
}

export function setupArmory(shop:HTMLElement,tech:HTMLElement,research:HTMLElement,icons:Record<string,string>,budget:number){
  let market=0, station=0, tower:TowerId="arrow", tier=0;
  const campaignStars=Math.max(0,budget-3);
  const equip=element("div",undefined,"armory-equipment"), nav=element("div",undefined,"armory-head");
  const status=element("p",undefined,"armory-toast");
  status.setAttribute("role","status");
  status.hidden=true;
  tech.replaceChildren(nav,research,equip);
  const marketBody=element("div",undefined,"armory-market"),marketNav=element("div",undefined,"armory-head");
  shop.replaceChildren(marketNav,marketBody);
  const overlay=element("dialog",undefined,"armory-overlay"), panel=element("div",undefined,"armory-overlay-content");
  panel.id="armory-detail-content";
  overlay.setAttribute("aria-labelledby","armory-detail-title");
  const home=document.getElementById("mission-home")!;
  home.append(overlay,status);
  let toastTimer=0;
  function notify(message:string){
    window.clearTimeout(toastTimer);
    status.textContent=message; status.hidden=false;
    toastTimer=window.setTimeout(()=>{status.hidden=true;},3000);
  }
  function detail(title:string,body:Node[]){
    const heading=element("h2",title,"armory-detail-title");
    heading.id="armory-detail-title";
    panel.replaceChildren(heading,...body);
    overlay.replaceChildren(iconButton("关闭详情","close",()=>overlay.close(),{className:"armory-close"}),panel);
    if(!overlay.open)overlay.showModal();
  }
  window.addEventListener("hashchange",()=>{if(overlay.open)overlay.close();status.hidden=true;});
  function act<T>(change:(a:Armory)=>T|false,description:(result:T)=>string,after?:(result:T)=>void){
    const result=changeArmory(change);
    if(result===false){notify("操作未完成，请检查库存、货币或存档权限。");return;}
    render();
    notify(description(result));
    after?.(result);
  }
  function gemDetails(key:GemKey){
    const g=gems[gemType(key)], a=readArmory(), free=freeGems(a,key), grade=gemGrade(key);
    const nodes:Node[]=[armoryImage(gemType(key),"armory-detail-art"),
      element("p",`${g.tower?towers[g.tower].name:"全塔系"} · ${g.stat} +${gemValue(key)}${g.percent?"%":""}`),
      element("p",`可用 ${free} / 总计 ${a.gems[key]??0}`)];
    if(grade<5 && (a.gems[key]??0)>0) nodes.push(iconButton("合成 "+label(key),"merge",
      ()=>act(x=>mergeGems(x,key),k=>"合成了 "+label(k),k=>gemDetails(k)),
      {disabled:free<2,text:"2 → 1"}));
    detail(label(key),nodes);
  }
  function supplyDetails(id:typeof supplyIds[number]){
    const s=supplies[id],a=readArmory();
    detail(s.name,[armoryImage(id,"armory-detail-art"),element("p",s.detail),
      element("p",`库存 ${a.supplies[id]??0} · 每局最多使用一次`)]);
  }
  function guide(kind:"market"|"forge"){
    const lines=kind==="market" ? [
      "墨玉购买指定 I 级宝石或战备，3 张寻宝签抽一次。",
      "宝石寻宝掉落 I–III 级。连续未抽到时，第 6 抽保底 II 级以上，第 20 抽保底 III 级。",
      "库存里的战备可加入携带栏，每局最多携带两种。",
    ] : station===1 ? [
      "每个塔系有两条独立路线。每级消耗 1 点，先点亮同路线前一级。",
      "开局有 3 点，每新增一颗关卡最佳星再得 1 点。四个塔系共用。",
      "点已研究的末级可免费退点。进关时使用当前研究配置。",
    ] : [
      "选择塔系，再点镶嵌孔。第二孔累计 12 颗关卡最佳星开启。",
      "镶嵌对该塔系的全部防御塔和进阶生效，出战后锁定。",
      "选择背包里的宝石可看详情。同名同级两颗未镶嵌宝石可以合成。",
    ];
    detail(kind==="market"?"珍宝阁 · 图例":station===1?"科技树 · 图例":"军器监 · 图例",lines.map(x=>element("p",x)));
  }
  function tileArt(name:string,art:ArmoryArt,onClick:()=>void,grade?:number,count?:number){
    const b=iconButton(name,art,onClick,{className:"armory-tile-art"});
    if(grade)b.append(element("span",gradeName[grade],"armory-grade"));
    if(count!==undefined)b.append(element("b",String(count),"armory-count"));
    return b;
  }
  function drawPanel(a:Armory){
    const bar=element("section",undefined,"armory-draw");
    const art=iconButton(market===0?"抽宝石 · 3 寻宝签":"抽战备 · 3 寻宝签","chest",()=>market===0
      ?act(drawGem,k=>"抽到了 "+label(k),k=>gemDetails(k))
      :act(drawSupply,id=>"抽到了 "+supplies[id].name,id=>supplyDetails(id)),
      {disabled:a.tickets<3,className:"armory-draw-button"});
    art.append(tinyAmount("ticket","3"));
    const title=element("div",undefined,"armory-draw-sign");
    title.append(element("strong",market===0?"宝石寻宝":"战备寻宝"),element("small",market===0?"I — III":"随机 · 1 件"));
    bar.append(art,title);
    if(!a.gifted && market===0) {
      const gift=element("div",undefined,"armory-welcome");
      gift.append(armoryImage("gift"),element("span","开阁礼"));
      gift.title="点任意宝石下方的礼盒领取一颗";
      bar.append(gift);
    }
    return bar;
  }
  function marketShelf(a:Armory){
    const grid=element("div",undefined,"armory-shelf");
    if(market===0){
      for(const id of gemIds){
        const key=gemKey(id,1),g=gems[id],row=element("article",undefined,"armory-tile "+id);
        row.dataset.gem=id;
        const visual=tileArt("查看 "+label(key),id,()=>gemDetails(key),1);
        const actions=element("div",undefined,"armory-tile-actions");
        actions.append(iconButton(`购买 ${g.name} · 40 墨玉`,"jade",()=>act(x=>buyGem(x,id),k=>"已购买 "+label(k)),
          {disabled:a.jade<40,text:"40"}));
        if(!a.gifted)actions.append(iconButton("领取 "+g.name,"gift",()=>act(x=>claimGem(x,id),k=>"已领取 "+label(k))));
        row.append(visual,element("h2",g.name),element("small",g.stat+" +"+gemValue(key)+(g.percent?"%":""),"item-effect"),actions);grid.append(row);
      }
    } else {
      for(const id of supplyIds){
        const s=supplies[id], wearing=a.loadout.includes(id),row=element("article",undefined,"armory-tile "+id);
        row.dataset.supply=id;
        const actions=element("div",undefined,"armory-tile-actions");
        actions.append(iconButton(`购买 ${s.name} · ${s.price} 墨玉`,"jade",
          ()=>act(x=>buySupply(x,id),v=>"已购买 "+supplies[v].name),{disabled:a.jade<s.price,text:String(s.price)}),
          iconButton(wearing?"卸下 "+s.name:"携带 "+s.name,wearing?"check":"bag",
            ()=>act(x=>toggleSupply(x,id),()=>wearing?"已卸下":"已加入战备"),{
              disabled:!wearing && (a.loadout.length>=2 || !(a.supplies[id]??0)),className:wearing?"is-equipped":"",
            }));
        row.append(tileArt("查看 "+s.name,id,()=>supplyDetails(id),undefined,a.supplies[id]??0),element("h2",s.name),element("small",s.detail,"item-effect"),actions);
        grid.append(row);
      }
    }
    return grid;
  }
  function towerCatalog(){
    const grid=element("div",undefined,"armory-shelf");
    for(const id of families){
      const t=towers[id], row=element("article",undefined,"armory-tile");
      const b=element("button",undefined,"armory-button armory-catalog-tower");
      b.type="button";b.setAttribute("aria-label",t.name+" · 建造 "+t.cost+" 金币");
      b.append(towerImage(icons,id),element("span",t.name),element("small",t.cost+" 金币"));
      b.onclick=()=>detail(t.name,[towerImage(icons,id),element("p",t.desc),element("p","建造 "+t.cost+" 金币")]);
      row.append(b);grid.append(row);
    }
    return grid;
  }
  function slotPicker(index:number){
    const a=readArmory(),current=a.sockets[tower]?.[index]??null;
    const choices=element("div",undefined,"armory-picker");
    for(const k of allGemKeys){
      if(k===current || freeGems(a,k)<1 || !allowsGem(tower,k) ||
        (a.sockets[tower]??[]).some((x,i)=>i!==index && x && gemType(x)===gemType(k)))continue;
      choices.append(tileArt("镶嵌 "+label(k),gemType(k),()=>act(x=>setGem(x,tower,index,k,campaignStars),
        ()=>"已镶嵌 "+label(k),()=>overlay.close()),gemGrade(k),freeGems(a,k)));
    }
    const body:Node[]=[];
    if(current)body.push(iconButton("卸下 "+label(current),"arrowBack",()=>act(x=>setGem(x,tower,index,null,campaignStars),
      ()=>"已卸下 "+label(current),()=>overlay.close()),{text:"卸下"}));
    if(choices.childElementCount)body.push(choices);
    else body.push(element("p","没有可镶嵌的宝石。可到珍宝阁领取或购买。"));
    detail(towers[tower].name+" · 第 "+(index+1)+" 孔",body);
  }
  function towerTray(){
    const bar=element("nav",undefined,"armory-towers");bar.setAttribute("aria-label","选择塔系");
    for(const id of families){
      const b=element("button",undefined,"armory-tower-choice");
      b.type="button";b.setAttribute("aria-label",towers[id].name);
      b.title=towers[id].name;b.setAttribute("aria-pressed",String(id===tower));
      b.onclick=()=>{tower=id;tier=0;render();};
      b.append(towerImage(icons,id));bar.append(b);
    }
    return bar;
  }
  function fixedStats(a:Armory){
    const base:Tower={type:tower,level:Math.min(tier+1,3),branch:tier<3?undefined:tier-3 as Branch,spent:0,cd:0,priority:0};
    const trained={...base,training:readResearch(budget)[tower]}, geared={...trained,gemBonus:towerGems(a,campaignStars)[tower]};
    const entries:{icon:ArmoryArt;name:string;fn:(t:Tower)=>number;unit?:string}[]=[
      {icon:"powerStat",name:tower==="barracks"?"卫兵平均伤害":"普通平均伤害",fn:t=>(stats(t).min+stats(t).max)*.5*attackMultiplier(t)},
      {icon:"speedStat",name:"攻击间隔",fn:attackInterval,unit:" 秒"},
      {icon:"rangeStat",name:tower==="barracks"?"集结半径":"攻击半径",fn:range},
    ];
    if(tower==="barracks")entries.push({icon:"healthStat",name:"卫兵生命",fn:guardHP});
    if(tower==="cannon")entries.push({icon:"splash",name:"爆炸半径",fn:splashRadius});
    const group=element("div",undefined,"armory-stats");
    for(const {icon,name,fn,unit=""} of entries){
      const old=fmt(fn(trained)),value=fmt(fn(geared)),plain=fmt(fn(base));
      const line=element("button",undefined,"armory-stat");
      line.type="button";line.setAttribute("aria-label",`${name} ${old} → ${value}${unit}`);
      line.title=name+" · 基础 / 科技 / 镶嵌";
      line.append(armoryImage(icon),element("span",old===value?value:old+" → "+value));
      line.classList.toggle("is-boosted",old!==value);
      line.onclick=()=>detail(name,[armoryImage(icon,"armory-detail-art"),
        element("p",`基础 ${plain}${unit} → 科技 ${old}${unit} → 镶嵌 ${value}${unit}`)]);
      group.append(line);
    }
    return group;
  }
  function altar(a:Armory){
    const frame=element("section",undefined,"armory-altar");
    const assembly=element("div",undefined,"armory-assembly");
    const center=element("div",undefined,"armory-altar-tower");
    center.append(towerImage(icons,tower));
    const slots=Array.from({length:2},(_,i)=>{
      const k=a.sockets[tower]?.[i]??null,locked=i>=socketCount(campaignStars);
      const b=iconButton(locked?`第 ${i+1} 孔未解锁`:`第 ${i+1} 孔${k?" · "+label(k):" · 空孔"}`,
        locked?"lock":k?gemType(k):"socket",
        () => locked
          ?detail("镶嵌孔未解锁",[armoryImage("lock","armory-detail-art"),element("p",`累计 12 颗关卡最佳星开启（${campaignStars}/12）`)])
          :slotPicker(i),{className:"armory-socket "+(locked?"is-locked":"")});
      b.dataset.slot=String(i);
      if(k&&!locked)b.append(element("small",gradeName[gemGrade(k)]));
      if(locked)b.append(element("small",campaignStars+"/12 ★"));
      return b;
    });
    assembly.append(slots[0],center,slots[1]);
    const levels=element("nav",undefined,"armory-levels");levels.setAttribute("aria-label","预览塔等级");
    stages[tower].forEach((v,i)=>{
      const b=element("button",["I","II","III","IV·A","IV·B"][i]);
      b.type="button";b.title=v.name;b.setAttribute("aria-label",`预览 ${v.name}`);
      b.setAttribute("aria-pressed",String(i===tier));b.onclick=()=>{tier=i;render();};levels.append(b);
    });
    frame.append(assembly,levels,fixedStats(a));
    return frame;
  }
  function backpack(a:Armory){
    const wrap=element("section",undefined,"armory-inventory");
    const title=element("h2",undefined,"armory-inventory-title"); title.append(armoryImage("bag"),element("span","宝石背包"));
    const grid=element("div",undefined,"armory-picker");
    for(const k of allGemKeys){
      if(!(a.gems[k]??0))continue;
      const free=freeGems(a,k);
      const b=tileArt("查看 "+label(k),gemType(k),()=>gemDetails(k),gemGrade(k),free);
      b.classList.toggle("is-equip-only",free===0);grid.append(b);
    }
    wrap.append(title);
    if(grid.childElementCount)wrap.append(grid);
    else wrap.append(element("p","暂无宝石，可在珍宝阁领开阁礼。","armory-empty"));
    return wrap;
  }
  function render(){
    const a=readArmory();
    const wallet=element("div",undefined,"armory-wallet");
    wallet.append(tinyAmount("jade",String(a.jade),"墨玉"),tinyAmount("ticket",String(a.tickets),"寻宝签"));
    marketNav.replaceChildren(imageTabs(marketTabs,market,i=>{market=i;status.hidden=true;render();}),wallet,
      iconButton("珍宝阁图例","help",()=>guide("market"),{className:"armory-help"}));
    marketBody.replaceChildren(...(market===2?[towerCatalog()]:[drawPanel(a),marketShelf(a)]));
    nav.replaceChildren(imageTabs(stationTabs,station,i=>{station=i;status.hidden=true;render();}),
      iconButton("军器监图例","help",()=>guide("forge"),{className:"armory-help"}));
    research.hidden=station!==1;
    equip.hidden=station!==0;
    if(station===0)equip.replaceChildren(towerTray(),altar(a),backpack(a));
  }
  render();
  window.addEventListener("storage",e=>{if(e.key===armoryKey || e.key===researchKey)render();});
}
