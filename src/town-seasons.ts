import * as T from "three";

export const seasonNames=["春","夏","秋","冬"] as const;
export const seasonIds=["spring","summer","autumn","winter"] as const;
type SeasonMode="auto"|typeof seasonIds[number];
export type SeasonWeights={value:T.Vector4};
export const seasonDuration=4*60_000;
const seasonalIncome = {food: 10, wood: 8, stone: 6} as const;
function savedCount(value:unknown, fallback:number){
  return typeof value==="number" && Number.isSafeInteger(value) && value>=0 ? value : fallback;
}
const transition=800;
const isMode=(mode:unknown):mode is SeasonMode=>mode==="auto" || seasonIds.some(id=>id===mode);
const vector=(index:number)=>new T.Vector4(0,0,0,0).setComponent(index,1);

export class TownCalendar{
  mode:SeasonMode;
  epoch:number;
  current:number;
  private banked:number;
  private firstPeriod:number;
  readonly weights:SeasonWeights;
  private from:T.Vector4;
  private to:T.Vector4;
  private changed:number;

  constructor(saved:unknown,now:number){
    const data=saved as {mode?:unknown;epoch?:unknown;banked?:number;firstPeriod?:number}|null;
    this.mode=isMode(data?.mode)?data.mode:"auto";
    this.epoch=typeof data?.epoch==="number" && Number.isFinite(data.epoch) && data.epoch>0 && data.epoch<=now?data.epoch:now;
    this.banked=savedCount(data?.banked,0);
    this.firstPeriod=savedCount(data?.firstPeriod,this.period(now));
    this.current=this.index(now);
    this.to=vector(this.current);this.from=this.to.clone();this.weights={value:this.to.clone()};
    this.changed=now-transition;
  }
  private period(now:number){
    return Math.floor(Math.max(0,now-this.epoch)/seasonDuration);
  }
  harvests(now:number){
    return this.banked + (this.mode==="auto" ? Math.max(0,this.period(now)-this.firstPeriod) : 0);
  }
  snapshot(){
    return {mode:this.mode,epoch:this.epoch,banked:this.banked,firstPeriod:this.firstPeriod};
  }
  private index(now:number){
    return this.mode==="auto"?this.period(now)%4:seasonIds.indexOf(this.mode);
  }
  select(mode:SeasonMode,now:number){
    this.banked=this.harvests(now);
    this.update(now);
    if(mode==="auto" && this.mode!=="auto")this.epoch=now-this.current*seasonDuration;
    this.firstPeriod=this.period(now);
    this.mode=mode;this.update(now);
  }
  update(now:number){
    const next=this.index(now);
    if(next!==this.current){
      this.from.copy(this.weights.value);this.to=vector(next);this.current=next;this.changed=now;
    }
    if(this.weights.value.equals(this.to))return false;
    this.weights.value.lerpVectors(this.from,this.to,T.MathUtils.smoothstep(now-this.changed,0,transition));
    return true;
  }
}

export function townSeasonControl(){
  const key="frontier.town.seasons";
  const picker=document.getElementById("season-picker")!;
  const trigger=document.getElementById("town-season")!;
  const menu=document.getElementById("season-options")!;
  const map=document.getElementById("map")!;
  let saved:unknown;
  try{saved=JSON.parse(localStorage.getItem(key)??"null");}catch{}
  let calendar=new TownCalendar(saved,Date.now());
  const weights=calendar.weights;
  const counters=Object.entries(seasonalIncome).map(([id,yieldPerSeason])=>({
    element:document.getElementById("town-"+id)!, yieldPerSeason
  }));
  let displayed=-1;
  function showResources(now:number){
    const harvests=calendar.harvests(now);
    if(displayed===harvests)return;
    for(const {element,yieldPerSeason} of counters)element.textContent=String(harvests*yieldPerSeason);
    displayed=harvests;
  }
  function save(){try{localStorage.setItem(key,JSON.stringify(calendar.snapshot()));}catch{}}
  function setOpen(open:boolean){
    menu.hidden=!open;
    trigger.setAttribute("aria-expanded",String(open));
  }
  const modes:SeasonMode[]=["auto",...seasonIds];
  const options=modes.map(mode=>{
    const button=document.createElement("button");
    button.type="button";
    button.onclick=()=>{
      calendar.select(mode,Date.now());
      save();reflect();setOpen(false);trigger.focus();
    };
    menu.append(button);
    return button;
  });
  function reflect(){
    const current=seasonNames[calendar.current];
    modes.forEach((mode,i)=>{
      options[i].textContent=mode==="auto" ? "自动 · "+current : seasonNames[i-1]+"季";
      options[i].setAttribute("aria-pressed",String(mode===calendar.mode));
    });
    trigger.textContent=options[modes.indexOf(calendar.mode)].textContent;
    trigger.setAttribute("aria-label","主城季节："+trigger.textContent);
    map.dataset.season=seasonIds[calendar.current];
  }
  trigger.onclick=()=>setOpen(menu.hidden);
  picker.addEventListener("keydown",event=>{
    if(event.key==="Escape" && !menu.hidden){
      event.stopPropagation();setOpen(false);trigger.focus();
    }
  });
  document.addEventListener("pointerdown",event=>{
    if(!menu.hidden && !picker.contains(event.target as Node))setOpen(false);
  },true);
  picker.addEventListener("focusout",event=>{
    if(!picker.contains(event.relatedTarget as Node|null))setOpen(false);
  });
  window.addEventListener("hashchange",()=>setOpen(false));
  if(!(saved && typeof saved==="object" && "firstPeriod" in saved))save();
  window.addEventListener("storage",event=>{
    if(event.key!==key || !event.newValue)return;
    try{calendar=new TownCalendar(JSON.parse(event.newValue),Date.now());}catch{return;}
    weights.value=calendar.weights.value;
    showResources(Date.now());reflect();
  });
  reflect();showResources(Date.now());
  return {weights,update(){
    const last=calendar.current;
    const now=Date.now();
    calendar.update(now);showResources(now);
    if(last!==calendar.current)reflect();
  }};
}

type Surface="meadow"|"terrain"|"ridge"|"grove"|"broadleaf"|"spire"|"blossom"|"crop"|"roof";

// Pigments are changed before Three.js lighting, so the same snow and foliage
// respond to sunlight, lanterns and moonlight like the rest of the town.
const pigments:Record<Surface,string>={
  meadow:`plant=1.; spring=vec3(.48,.68,.225); summer=vec3(.245,.485,.145); autumn=vec3(.58,.44,.165); snow=.92;`,
  terrain:`plant=green; spring=vec3(.45,.63,.205); summer=vec3(.24,.46,.15); autumn=vec3(.54,.435,.185); snow=green*.93;`,
  ridge:`plant=green; spring=vec3(.34,.53,.18); summer=vec3(.19,.36,.135); autumn=vec3(.47,.36,.16);
    snow=smoothstep(.29,.89,up+variation*.13)*(.70+.24*variation);`,
  grove:`plant=green; spring=vec3(.27,.48,.135); summer=vec3(.12,.32,.115);
    autumn=mix(vec3(.26,.32,.10),vec3(.67,.30,.07),variation*.82);
    snow=green*smoothstep(-.27,.68,up)*.91;`,
  broadleaf:`plant=green; spring=mix(vec3(.32,.57,.105),vec3(.47,.68,.18),variation);
    summer=mix(vec3(.08,.32,.12),vec3(.20,.45,.10),variation);
    autumn=mix(vec3(.55,.115,.042),vec3(.90,.52,.065),variation);
    winter=vec3(.16,.24,.195)*tone; snow=plant*smoothstep(-.43,.53,up)*.94;`,
  spire:`plant=green; spring=vec3(.24,.42,.115);summer=vec3(.105,.31,.13);
    autumn=vec3(.24,.32,.12); winter=vec3(.09,.215,.165)*tone; snow=plant*smoothstep(-.19,.69,up)*.95;`,
  blossom:`plant=smoothstep(.19,.30,c.b); spring=mix(vec3(.92,.42,.48),vec3(1.,.64,.62),variation);
    summer=vec3(.205,.42,.14);autumn=mix(vec3(.65,.17,.055),vec3(.81,.36,.07),variation);
    winter=vec3(.22,.25,.22)*tone;snow=plant*smoothstep(-.41,.58,up)*.96;`,
  crop:`plant=step(.201,vSeasonSite.y); spring=vec3(.26,.51,.11);summer=vec3(.37,.54,.095);
    autumn=vec3(.90,.59,.11);winter=vec3(.48,.43,.30)*tone;snow=mix(.80,.68,plant);`,
  roof:`float tile=smoothstep(.009,.027,c.b-c.r)*smoothstep(.012,.031,c.g-c.r);
    snow=tile*step(1.4,vSeasonSite.y)*smoothstep(.35,.90,abs(vSeasonUp))*(.73+.20*variation);`
};

export function seasonMaterial(src:T.MeshStandardMaterial,role:Surface,weights:SeasonWeights){
  const mat=src.clone(),previous=src.onBeforeCompile,baseKey=src.customProgramCacheKey();
  mat.customProgramCacheKey=()=>baseKey+"-season-"+role;
  mat.onBeforeCompile=(shader,renderer)=>{
    previous.call(src,shader,renderer);
    shader.uniforms.townSeasons=weights;
    shader.vertexShader="varying vec3 vSeasonSite; varying float vSeasonUp;\n"+shader.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      mat4 seasonTransform=modelMatrix;
      #ifdef USE_INSTANCING
        seasonTransform=modelMatrix*instanceMatrix;
      #endif
      vSeasonSite=(seasonTransform*vec4(transformed,1.)).xyz;
      ${role==="crop"?"vSeasonSite.y=transformed.y;":""}
      vSeasonUp=normalize(mat3(seasonTransform)*normal).y;
    `);
    shader.fragmentShader="uniform vec4 townSeasons; varying vec3 vSeasonSite; varying float vSeasonUp;\n"+shader.fragmentShader
      .replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec3 c=diffuseColor.rgb;
        float green=smoothstep(-.001,.033,c.g-c.r*.975)*smoothstep(.012,.054,c.g-c.b);
        float variation=clamp(.50+.29*sin(vSeasonSite.x*.72+vSeasonSite.z*.29)+.20*cos(vSeasonSite.z*.51),0.,1.);
        float tone=clamp(.52+dot(c,vec3(.22,.66,.12))*1.16,.55,1.28);
        float up=vSeasonUp, plant=0.,snow=0.;
        vec3 spring=c,summer=c,autumn=c,winter=c;
        ${pigments[role]}
        vec3 plants=(spring*townSeasons.x+summer*townSeasons.y+autumn*townSeasons.z)*tone+winter*townSeasons.w;
        diffuseColor.rgb=mix(c,plants,plant);
        vec3 frost=mix(vec3(.42,.54,.63),vec3(.69,.78,.83),clamp(.33+.4*variation+.25*up,0.,1.));
        diffuseColor.rgb=mix(diffuseColor.rgb,frost,snow*townSeasons.w);
      }`);
  };
  return mat;
}

export function seasonBatch(group:T.Group,role:Surface,weights:SeasonWeights){
  if(role==="crop")group.name="town-crop-beds";
  for(const mesh of group.children)if(mesh instanceof T.Mesh && mesh.material instanceof T.MeshStandardMaterial){
    mesh.material=seasonMaterial(mesh.material,role,weights);
  }
  return group;
}
