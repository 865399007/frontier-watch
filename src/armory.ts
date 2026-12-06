import type { TowerId } from "./data";

export const gemIds = ["power","tempo","sight","armor","flame","splash"] as const;
export type GemId = typeof gemIds[number];
export type Grade = 1|2|3|4|5;
export type GemKey = `${GemId}:${Grade}`;
export const grades = [1,2,3,4,5] as const;
export const gradeName = ["","I","II","III","IV","V"];
export const gems: Record<GemId,{ name:string; stat:string; tower?:TowerId; values:readonly number[]; percent?:boolean }> = {
  power:{name:"赤锋石",stat:"攻击伤害",values:[4,7,10,13,16],percent:true},
  tempo:{name:"青纹石",stat:"攻击间隔缩减",values:[3,4,5,7,8],percent:true},
  sight:{name:"鹰目石",stat:"攻击射程",tower:"arrow",values:[.15,.20,.25,.40,.55]},
  armor:{name:"玄甲石",stat:"卫兵生命",tower:"barracks",values:[5,8,10,15,20],percent:true},
  flame:{name:"凝火石",stat:"攻击半径",tower:"mage",values:[.15,.20,.25,.40,.55]},
  splash:{name:"碎岳石",stat:"爆炸半径",tower:"cannon",values:[.06,.08,.10,.15,.20]},
};
export const supplyIds = ["repair","rally","slow"] as const;
export type SupplyId = typeof supplyIds[number];
export const supplies = {
  repair:{name:"修缮包",price:15,detail:"恢复城镇 2 点生命"},
  rally:{name:"急援令",price:20,detail:"立即召回倒下的机关卫所卫兵"},
  slow:{name:"迟滞符",price:25,detail:"选一处战场区域，地面敌军减速 35%，持续 4 秒"},
} satisfies Record<SupplyId,{name:string;price:number;detail:string}>;
const families = ["arrow","barracks","mage","cannon"] as const;
export const socketCount = (stars:number) => stars>=12 ? 2 : 1;
export const gemKey = (id:GemId, grade:Grade):GemKey => `${id}:${grade}`;
export const gemType = (key:GemKey) => key.split(":")[0] as GemId;
export const gemGrade = (key:GemKey) => Number(key.split(":")[1]) as Grade;
export const gemValue = (key:GemKey) => gems[gemType(key)].values[gemGrade(key)-1];
export const allGemKeys = gemIds.flatMap(id=>grades.map(grade=>gemKey(id,grade)));
export const allowsGem = (tower:TowerId,key:GemKey) => {
  const family=gems[gemType(key)].tower;
  return family===undefined || family===tower;
};
export type Armory = {
  jade:number; tickets:number; gifted:boolean; draws:number; rareMisses:number;
  gems:Partial<Record<GemKey,number>>;
  sockets:Partial<Record<TowerId,(GemKey|null)[]>>;
  supplies:Partial<Record<SupplyId,number>>;
  loadout:SupplyId[];
  marketDay:string; refreshes:number; diagrams:TowerId[];
  clears:Record<string,number>;
  claimedChests:Record<string,number>;
};
export const armoryKey="frontier.armory.v1";
export const emptyArmory = ():Armory => ({
  marketDay:"",refreshes:0,diagrams:[],jade:0,tickets:0,gifted:false,draws:0,rareMisses:0,gems:{},sockets:{},supplies:{},loadout:[],clears:{},claimedChests:{},
});
const count = (n:unknown) => typeof n==="number" && Number.isSafeInteger(n) && n>=0 ? Math.min(n,9999999) : 0;
export const freeGems = (a:Armory,k:GemKey) =>
  (a.gems[k]??0)-Object.values(a.sockets).flat().filter(x=>x===k).length;

export function readArmory(store?:Pick<Storage,"getItem">):Armory {
  const a=emptyArmory();
  try {
    const s=JSON.parse((store??localStorage).getItem(armoryKey) || "{}");
    a.marketDay=typeof s.marketDay==="string"?s.marketDay:"";
    a.refreshes=Math.min(5,count(s.refreshes));
    a.diagrams=families.filter(id=>Array.isArray(s.diagrams)&&s.diagrams.includes(id));
    a.jade=count(s.jade); a.tickets=count(s.tickets); a.gifted=s.gifted===true;
    a.draws=Math.min(19,count(s.draws)); a.rareMisses=Math.min(5,count(s.rareMisses));
    for(const k of allGemKeys) { const n=count(s.gems?.[k]); if(n) a.gems[k]=n; }
    for(const k of supplyIds) { const n=count(s.supplies?.[k]); if(n) a.supplies[k]=n; }
    if(Array.isArray(s.loadout)) a.loadout=supplyIds.filter(id=>s.loadout.includes(id)).slice(0,2);
    for(const [id,stars] of Object.entries(s.clears??{}))
      if(/^[a-z0-9-]+$/.test(id)) a.clears[id]=Math.min(3,count(stars));
    for(const [id,mask] of Object.entries(s.claimedChests??{}))
      if(/^[a-z0-9-]+$/.test(id)) a.claimedChests[id]=count(mask)&7;
    for(const id of families) {
      const slots=s.sockets?.[id];
      if(!Array.isArray(slots)) continue;
      a.sockets[id]=[null,null];
      for(let i=0;i<2;i++){
        const k=slots[i] as GemKey;
        if(allGemKeys.includes(k) && allowsGem(id,k) && freeGems(a,k)>0 &&
          !a.sockets[id]?.some(g=>g && gemType(g)===gemType(k))) a.sockets[id]![i]=k;
      }
    }
  } catch { /* Missing or malformed saves start with an empty armory. */ }
  return a;
}
export function changeArmory<T>(action:(a:Armory)=>T|false,store?:Pick<Storage,"getItem"|"setItem">):T|false {
  try {
    store??=localStorage;
    const a=readArmory(store), result=action(a);
    if(result===false) return false;
    store.setItem(armoryKey,JSON.stringify(a));
    return result;
  } catch {return false;}
}
const gainGem=(a:Armory,k:GemKey)=>(a.gems[k]=(a.gems[k]??0)+1,k);
const gainSupply=(a:Armory,id:SupplyId)=>(a.supplies[id]=(a.supplies[id]??0)+1,id);
export function claimGem(a:Armory,id:GemId){
  if(a.gifted) return false;
  a.gifted=true;
  return gainGem(a,gemKey(id,1));
}
export function buyGem(a:Armory,id:GemId){
  if(a.jade<40) return false;
  a.jade-=40;
  return gainGem(a,gemKey(id,1));
}
export function buySupply(a:Armory,id:SupplyId){
  if(a.jade<supplies[id].price) return false;
  a.jade-=supplies[id].price;
  return gainSupply(a,id);
}
export function drawGem(a:Armory,random=Math.random){
  if(a.tickets<3) return false;
  a.tickets-=3;
  const n=random();
  const grade:Grade=a.draws>=19 || n>=.95 ? 3 : a.rareMisses>=5 || n>=.70 ? 2 : 1;
  a.draws=grade===3 ? 0 : a.draws+1;
  a.rareMisses=grade>=2 ? 0 : a.rareMisses+1;
  return gainGem(a,gemKey(gemIds[Math.floor(random()*gemIds.length)],grade));
}
export function drawSupply(a:Armory,random=Math.random){
  if(a.tickets<3) return false;
  a.tickets-=3;
  return gainSupply(a,supplyIds[Math.floor(random()*supplyIds.length)]);
}
export function mergeGems(a:Armory,k:GemKey){
  const grade=gemGrade(k);
  if(grade===5 || freeGems(a,k)<2) return false;
  a.gems[k]=(a.gems[k]??0)-2;
  return gainGem(a,gemKey(gemType(k),(grade+1) as Grade));
}
export function setGem(a:Armory,tower:TowerId,slot:number,key:GemKey|null,stars:number){
  if(!Number.isInteger(slot) || slot<0 || slot>1 || (key!==null && slot>=socketCount(stars))) return false;
  const slots=a.sockets[tower]??[null,null];
  if(key && (!allowsGem(tower,key) || (slots[slot]!==key && freeGems(a,key)<1) ||
    slots.some((x,i)=>i!==slot && x && gemType(x)===gemType(key)))) return false;
  slots[slot]=key;
  a.sockets[tower]=slots;
  return true;
}
export function toggleSupply(a:Armory,id:SupplyId){
  if(a.loadout.includes(id)){a.loadout=a.loadout.filter(x=>x!==id);return true;}
  if(a.loadout.length>=2 || !(a.supplies[id]??0)) return false;
  a.loadout.push(id);
  return true;
}
export function spendSupply(a:Armory,id:SupplyId){
  if(!(a.supplies[id]??0)) return false;
  a.supplies[id]=a.supplies[id]!-1;
  return true;
}
export const starChests = [
  {jade:20,tickets:0}, {jade:40,tickets:1}, {jade:60,tickets:2},
] as const;
export function claimStarChest(a:Armory,id:string,tier:number,best:number){
  if(!Number.isInteger(tier) || tier<1 || tier>starChests.length || !(best>=tier)) return false;
  const bit=1<<(tier-1), mask=a.claimedChests[id]??0;
  if(mask&bit) return false;
  const reward=starChests[tier-1];
  a.jade+=reward.jade;
  a.tickets+=reward.tickets;
  a.claimedChests[id]=mask|bit;
  return reward;
}
export function rewardBattle(a:Armory,id:string,stars:number,previousBest=0){
  if(!Number.isInteger(stars) || stars<=0 || stars>3) return false;
  const first=!a.clears[id], prior=Math.max(previousBest,a.clears[id]??0);
  const newStars=Math.max(0,stars-prior);
  const jade=30+(first?30:0)+15*newStars, tickets=first?2:1;
  a.clears[id]=Math.max(a.clears[id]??0,stars);
  a.jade+=jade; a.tickets+=tickets;
  return {jade,tickets};
}
export type GemBonuses = Partial<Record<GemId,number>>;
export type TowerGems = Partial<Record<TowerId,GemBonuses>>;
export function towerGems(a:Armory,stars:number):TowerGems {
  const result: TowerGems={};
  for(const tower of families) {
    const bonus:GemBonuses={};
    for(const k of (a.sockets[tower]??[]).slice(0,socketCount(stars))) if(k) {
      const id=gemType(k);
      bonus[id]=gemValue(k)/(gems[id].percent?100:1);
    }
    result[tower]=bonus;
  }
  return result;
}

export function marketDay(now=new Date()){
  return new Date(now.getTime()+8*3600000).toISOString().slice(0,10);
}
export const refreshPrices=[0,10,20,30,40] as const;
export function refreshMarket(a:Armory,day:string,revision:number){
  const used=a.marketDay===day?a.refreshes:0;
  if(day!==marketDay() || used!==revision || used>=refreshPrices.length || a.jade<refreshPrices[used])return false;
  a.jade-=refreshPrices[used];
  a.marketDay=day;a.refreshes=used+1;
  return true;
}
export function drawTreasures(a:Armory,n:1|10,random=Math.random){
  if(a.tickets<3*n)return false;
  const rewards:(GemKey|SupplyId)[]=[];
  for(let i=0;i<n;i++){
    const result=random()<.5?drawGem(a,random):drawSupply(a,random);
    if(!result)return false;
    rewards.push(result);
  }
  return rewards;
}
