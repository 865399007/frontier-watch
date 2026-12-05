import { armoryImage, type ArmoryArt } from "./armory-art";
import { towers, type TowerId } from "./data";
import { disciplines, maxRank, readResearch, researchKey, researchNodeState, saveResearchRank, spentPoints,
  type ResearchAction, type ResearchTrack } from "./research";
import "./research-tree.css";

const paths:ResearchTrack[]=["power","specialty"];
const ids=Object.keys(towers) as TowerId[];
const numbers=["I","II","III","IV","V"];
const specialArt:Record<TowerId,ArmoryArt>={arrow:"speedStat",barracks:"rally",mage:"flame",cannon:"splash"};
function e<K extends keyof HTMLElementTagNameMap>(tag:K,cls?:string,text?:string){
  const node=document.createElement(tag);
  if(cls)node.className=cls;
  if(text!==undefined)node.textContent=text;
  return node;
}
function towerArt(icons:Record<string,string>,id:TowerId){
  const img=e("img","tech-tree-tower-art");
  img.src=icons[id];img.alt="";img.draggable=false;
  return img;
}
function skill(id:TowerId,track:ResearchTrack){
  return track==="power"
    ?{name:disciplines[id][0],effect:"伤害 +10%",art:"powerStat" as const}
    :{name:disciplines[id][1],effect:disciplines[id][2],art:specialArt[id]};
}
function button(cls:string,label:string,click:()=>void){
  const b=e("button",cls);b.type="button";b.setAttribute("aria-label",label);b.title=label;b.onclick=click;return b;
}
const badge=(txt:string)=>e("span","tech-rank",txt);
const actionLabel={learn:"研究",refund:"退点"} as const;

export function setupResearchTree(host:HTMLElement,icons:Record<string,string>,budget:number){
  let tower:TowerId="arrow", selected:{track:ResearchTrack;level:number}|null=null;
  let notice="";
  const status=e("p","tech-tree-feedback");
  status.setAttribute("role","status");
  function render(focusNode=false){
    const current=readResearch(budget), spent=spentPoints(current), remaining=Math.max(0,budget-spent);
    const wallet=e("div","tech-tree-wallet");
    wallet.append(armoryImage("forge"),e("strong",undefined,`${remaining} / ${budget}`));
    wallet.title="可用科技点 / 总点数";
    wallet.setAttribute("aria-label",`可用科技点 ${remaining}，总点数 ${budget}`);
    const bar=e("nav","tech-tree-selector");bar.setAttribute("aria-label","选择科技塔系");
    for(const id of ids){
      const b=button("tech-tower-choice",towers[id].name,()=>{tower=id;selected=null;notice="";render();host.querySelector<HTMLButtonElement>(`[data-tech-family="${id}"]`)?.focus({preventScroll:true});});
      b.dataset.techFamily=id;
      b.setAttribute("aria-pressed",String(tower===id));
      b.append(towerArt(icons,id));bar.append(b);
    }
    const heading=e("div","tech-tree-header");heading.append(bar,wallet);
    const board=e("section","tech-tree-board");board.setAttribute("aria-label",towers[tower].name+"科技树");
    const root=e("div","tech-tree-root");root.append(towerArt(icons,tower),e("span",undefined,towers[tower].name));
    const branches=e("div","tech-tree-branches");
    for(const track of paths){
      const data=skill(tower,track);
      const lane=e("section","tech-tree-lane");lane.setAttribute("aria-label",data.name);
      const banner=e("h3","tech-tree-lane-name");banner.textContent=data.name;
      const line=e("div","tech-tree-line");
      for(let rank=1;rank<=maxRank;rank++){
        const state=researchNodeState(current,budget,tower,track,rank);
        const n=button("tech-tree-node",`${data.name} ${numbers[rank-1]} · ${{
          ready:"可研究",learned:"已研究",locked:"前置未解锁",funds:"科技点不足",
        }[state]}`,()=>{
          selected={track,level:rank};notice="";render(true);
        });
        const chosen=selected?.track===track && selected?.level===rank;
        n.dataset.techTrack=track;n.dataset.techRank=String(rank);
        n.setAttribute("aria-pressed",String(chosen));
        n.classList.add("is-"+state);
        n.append(armoryImage(state==="locked"?"lock":data.art),badge(numbers[rank-1]));
        const edge=e("div","tech-tree-step "+(state==="learned"?"through":""));
        edge.append(n);
        line.append(edge);
      }
      lane.append(banner,line);branches.append(lane);
    }
    board.append(root,branches);
    const info=e("section","tech-tree-detail");
    info.setAttribute("aria-label","科技详情");
    if(selected){
      const {track,level}=selected,{name,effect,art}=skill(tower,track);
      const state=researchNodeState(current,budget,tower,track,level);
      const top=level===(current[tower]?.[track]??0);
      const message=state==="locked" ? "先研究同一路线的 "+numbers[level-2]+" 级"
        :state==="funds" ? "需要 1 点科技点"
        :state==="ready" ? "消耗 1 点" : top ? "可免费退还 1 点" : "请先退还更高一级";
      const text=e("div","tech-tree-copy");
      text.append(e("strong",undefined,name+" "+numbers[level-1]),e("span",undefined,"每级 "+effect),e("small",undefined,message));
      info.append(armoryImage(art),text);
      if(state==="ready" || (state==="learned" && top)){
        const action:ResearchAction=state==="ready"?"learn":"refund";
        const b=button("tech-tree-action",actionLabel[action],()=>{
          const saved=saveResearchRank(budget,tower,track,level,action);
          notice=saved?name+" "+numbers[level-1]+(action==="learn"?" 已研究":" 已退点"):"未能保存，点数或前置可能已变化。";
          render(true);
        });
        b.append(armoryImage(action==="learn"?"check":"arrowBack"),e("span",undefined,actionLabel[action]));
        info.append(b);
      }
    } else {
      info.classList.add("tech-tree-tip");
      info.append(armoryImage("help"),e("p",undefined,"点科技图标查看。每级 1 点，可从路线末端免费退点。"));
    }
    host.replaceChildren(heading,board,info,status);
    status.textContent=notice;
    if(focusNode&&selected){
      if(window.innerHeight<360)info.scrollIntoView({block:"nearest"});
      host.querySelector<HTMLButtonElement>(`[data-tech-track="${selected.track}"][data-tech-rank="${selected.level}"]`)?.focus({preventScroll:true});
    }
  }
  render();
  window.addEventListener("storage",event=>{if(event.key===researchKey)render();});
}
