import {
  allGemKeys, allowsGem, armoryKey, buyGem, buySupply, changeArmory, claimGem, drawGem, drawSupply,
  freeGems, gemGrade, gemIds, gems, gemType, gemValue, gradeName, mergeGems, readArmory, setGem,
  socketCount, supplies, supplyIds, toggleSupply, towerGems,
  type Armory, type GemKey,
} from "./armory";
import { towers, type Branch, type TowerId } from "./data";
import { attackInterval, attackMultiplier, guardHP, range, splashRadius, type Tower } from "./game";
import { readResearch } from "./research";
import { stages, stats } from "./tower-stats";
import "./armory.css";

function element<K extends keyof HTMLElementTagNameMap>(tag:K,text?:string,className?:string){
  const e=document.createElement(tag);
  if(text!==undefined)e.textContent=text;
  if(className)e.className=className;
  return e;
}
function button(label:string,action:()=>void,disabled=false){
  const b=element("button",label);
  b.type="button"; b.disabled=disabled;
  b.onclick=action;
  return b;
}
function tabs(values:readonly string[],selected:number,choose:(i:number)=>void){
  const el=element("nav",undefined,"armory-tabs");
  el.setAttribute("aria-label","选择栏目");
  values.forEach((s,i)=>{
    const b=button(s,()=>choose(i));
    b.setAttribute("aria-pressed",String(i===selected));
    el.append(b);
  });
  return el;
}
const fmt=(n:number)=>Number(n.toFixed(3)).toString();
function label(k:GemKey){return gems[gemType(k)].name+" "+gradeName[gemGrade(k)];}
function card(name:string,info:string){
  const row=element("article",undefined,"armory-card"), detail=element("div");
  detail.append(element("h2",name),element("p",info));
  row.append(detail);
  return {row,detail};
}
const slots=Object.keys(towers) as TowerId[];
export function setupArmory(shop:HTMLElement,tech:HTMLElement,research:HTMLElement,icons:Record<string,string>,budget:number){
  let market=0, station=0, tower:TowerId="arrow", tier=0, message="";
  const campaignStars=Math.max(0,budget-3);
  const equip=element("div",undefined,"armory-equipment"), nav=element("div"), status=element("p",undefined,"armory-status");
  status.setAttribute("role","status");
  tech.replaceChildren(nav,status,research,equip);
  const shopStatus=element("p",undefined,"armory-status");
  shopStatus.setAttribute("role","status");
  const marketBody=element("div",undefined,"armory-market"),marketNav=element("div");
  shop.replaceChildren(marketNav,shopStatus,marketBody);

  function act<T>(change:(a:Armory)=>T|false,description:(result:T)=>string){
    const result=changeArmory(change);
    message=result===false?"操作未完成：资源不足、已被占用或存档不可写。":description(result);
    render();
  }
  function render(){
    const a=readArmory();
    marketNav.replaceChildren(tabs(["宝石","战备道具"],market,i=>{market=i;message="";render();}));
    shopStatus.textContent=message;
    const funds=element("p",`墨玉 ${a.jade}　·　寻宝签 ${a.tickets}`,"armory-funds");
    const instructions=element("p",market===0
      ?"墨玉购买指定 I 级宝石，或用寻宝签抽 I–III 级。连续未抽到时，第 6 抽保底 II 级以上，第 20 抽保底 III 级，抽到对应等级或更高即重计。"
      :"用墨玉指定购买，或用寻宝签抽一件随机战备。最多携带两种，每种每局可用一次。","armory-note");
    const draw=market===0
      ?button("抽宝石 · 3 寻宝签",()=>act(drawGem,k=>"抽到了 "+label(k)),a.tickets<3)
      :button("抽战备 · 3 寻宝签",()=>act(drawSupply,k=>"抽到了 "+supplies[k].name),a.tickets<3);
    marketBody.replaceChildren(funds,instructions,draw);
    if(market===0) {
      if(!a.gifted)marketBody.append(element("p","开阁礼：从下方任选一颗 I 级宝石。","armory-note"));
      for(const id of gemIds){
        const g=gems[id],{row,detail}=card(g.name,`${g.tower?towers[g.tower].name:"全塔系"} · ${g.stat} +${g.values[0]}${g.percent?"%":""}`);
        detail.append(button("购买 · 40 墨玉",()=>act(x=>buyGem(x,id),k=>"已购买 "+label(k)),a.jade<40));
        if(!a.gifted)detail.append(button("领取 "+g.name,()=>act(x=>claimGem(x,id),k=>"已领取 "+label(k))));
        marketBody.append(row);
      }
    } else {
      for(const id of supplyIds){
        const s=supplies[id], wearing=a.loadout.includes(id);
        const {row,detail}=card(s.name,`${s.detail} · 库存 ${a.supplies[id]??0}`);
        detail.append(button(`购买 · ${s.price} 墨玉`,()=>act(x=>buySupply(x,id),v=>"已购买 "+supplies[v].name),a.jade<s.price),
          button(wearing?"卸下 "+s.name:"携带 "+s.name,
            ()=>act(x=>toggleSupply(x,id),()=>wearing?"已卸下":"已加入战备"),
            !wearing && (a.loadout.length>=2 || !(a.supplies[id]??0))));
        marketBody.append(row);
      }
    }

    nav.replaceChildren(tabs(["科技研习","宝石镶嵌"],station,i=>{station=i;message="";render();}));
    research.hidden=station!==0;
    equip.hidden=station!==1;
    status.textContent=message;
    if(station!==1)return;
    const towerRow=tabs(slots.map(k=>towers[k].name),slots.indexOf(tower),i=>{tower=slots[i];tier=0;render();});
    const slotRow=element("section",undefined,"armory-slots");
    slotRow.setAttribute("aria-label","镶嵌孔");
    for(let i=0;i<2;i++){
      const current=a.sockets[tower]?.[i]??null;
      const row=element("label",`第 ${i+1} 孔：`);
      if(i>=socketCount(campaignStars)){
        row.append(document.createTextNode(`累计 12 星开启（${campaignStars}/12）`)); slotRow.append(row); continue;
      }
      const select=element("select");
      const none=element("option","空孔 / 卸下"); none.value="";select.append(none);
      for(const k of allGemKeys){
        if(k!==current && (freeGems(a,k)<1 || !allowsGem(tower,k) ||
          (a.sockets[tower]??[]).some((x,j)=>j!==i && x && gemType(x)===gemType(k)))) continue;
        const option=element("option",label(k)); option.value=k; select.append(option);
      }
      select.value=current??"";
      select.onchange=()=>act(x=>setGem(x,tower,i,(select.value||null) as GemKey|null,campaignStars),()=>select.value?"镶嵌已保存":"宝石已卸下");
      row.append(select);slotRow.append(row);
    }
    const rank=element("select");rank.setAttribute("aria-label","预览塔等级");
    stages[tower].forEach((v,i)=>{const o=element("option",`${Math.min(i+1,4)} 级 · ${v.name}`);o.value=String(i);rank.append(o);});
    rank.value=String(tier);rank.onchange=()=>{tier=Number(rank.value);render();};
    const base:Tower={type:tower,level:Math.min(tier+1,3),branch:tier<3?undefined:tier-3 as Branch,spent:0,cd:0,priority:0};
    const trained={...base,training:readResearch(budget)[tower]}, geared={...trained,gemBonus:towerGems(a,campaignStars)[tower]};
    const desc=(name:string,fn:(t:Tower)=>number,unit="")=>element("li",
      name+" "+[base,trained,geared].map(t=>fmt(fn(t))+unit).join(" → "));
    const preview=element("ul",undefined,"armory-preview");
    preview.append(desc(tower==="barracks"?"卫兵平均伤害":"普通平均伤害",t=>(stats(t).min+stats(t).max)/2*attackMultiplier(t)),
      desc("攻击间隔",attackInterval," 秒"),desc(tower==="barracks"?"集结半径":"攻击半径",range));
    if(tower==="barracks")preview.append(desc("卫兵生命",guardHP));
    if(tower==="cannon")preview.append(desc("爆炸半径",splashRadius));
    const heading=element("div",undefined,"armory-phase");
    const icon=element("img"); icon.src=icons[tower]; icon.alt="";
    heading.append(icon,rank);
    equip.replaceChildren(towerRow,slotRow,heading,element("p","基础值 → 科技后 → 镶嵌后","armory-note"),preview,
      element("h2","宝石背包"));
    const owned=allGemKeys.filter(k=>(a.gems[k]??0)>0);
    if(!owned.length)equip.append(element("p","暂无宝石，可到珍宝阁领取开阁礼。"));
    for(const k of owned){
      const g=gems[gemType(k)],free=freeGems(a,k),grade=gemGrade(k);
      const {row,detail}=card(label(k),`${g.stat} +${gemValue(k)}${g.percent?"%":""} · 可用 ${free} / 总计 ${a.gems[k]}`);
      if(grade<5)detail.append(button("合成 "+label(k),()=>act(x=>mergeGems(x,k),v=>"合成了 "+label(v)),free<2));
      equip.append(row);
    }
  }
  render();
  window.addEventListener("storage",e=>{if(e.key===armoryKey)render();});
}
