import type { GemId, SupplyId } from "./armory";

import power from "./items/power.webp";
import tempo from "./items/tempo.webp";
import sight from "./items/sight.webp";
import armor from "./items/armor.webp";
import flame from "./items/flame.webp";
import splash from "./items/splash.webp";
import repair from "./items/repair.webp";
import rally from "./items/rally.webp";
import slow from "./items/slow.webp";
import jade from "./items/jade.webp";
import ticket from "./items/ticket.webp";
import chest from "./items/chest.webp";

const paintedItems = { power, tempo, sight, armor, flame, splash, repair, rally, slow, jade, ticket, chest } as const;

export const utilityArt = {
  gift:'<path d="m18 39 30-15 31 15v31L48 85 18 70z" fill="#a05c48"/><path d="m18 39 30 13 31-13-31-15z" fill="#bf7b64"/><path d="M48 52v31m-13-52 30 14v32m-31-3V45l29-14m-35 4c-15-16 9-18 20-4 11-14 34-13 20 4" fill="none" stroke="#f0ca78" stroke-width="5"/>',
  forge:'<path d="M19 64h56l-7 12H26zM15 45h67l-13 13H46l-8 9H24l7-17z" fill="#91a99a"/><path d="m43 19 23 8-4 13-23-8zM58 35l-9 22" fill="#8ba49d" stroke="#e1b875" stroke-width="6"/>',
  socket:'<path d="m48 12 26 12 13 25-13 25-26 12-26-12L9 49l13-25z" fill="#9c8365"/><path d="m48 23 20 8 8 18-8 18-20 8-20-8-8-18 8-18z" fill="#5a635a" stroke="#b19a64" stroke-width="3"/><path d="M48 39v20M38 49h20" stroke="#d1bd86" stroke-width="4" fill="none"/>',
  lock:'<path d="M33 46V34a15 15 0 0 1 30 0v12" fill="none" stroke="#bda373" stroke-width="7"/><rect x="25" y="45" width="46" height="32" rx="6" fill="#a98c58"/><path d="M48 55v13" stroke="#48392b" stroke-width="5"/>',
  bag:'<path d="M30 26l35-4-5 19 15 18-7 20H28L21 59l15-18z" fill="#b38450"/><path d="M34 40h27M37 43l4 28m15-27-2 26" stroke="#f0ca83" fill="none" stroke-width="4"/>',
  merge:'<path d="m21 43 12-12 13 13-13 13zM50 47l12-11 13 12-13 13z" fill="#76b697"/><path d="m40 31 9-13 10 13m-10-10v22" stroke="#ffe3a5" stroke-width="5" fill="none"/>',
  powerStat:'<path d="m24 75 31-34 1-15 23-7-7 24-15 1-32 33z" fill="#e4c481"/><path d="m24 59 14 14m-23-6 13 13" stroke="#b4784e" fill="none" stroke-width="5"/>',
  speedStat:'<circle cx="51" cy="48" r="25" fill="#617d73" stroke="#ead198" stroke-width="4"/><path d="M51 31v19l10 8M17 37h14M12 48h15M19 59h11" stroke="#ead198" stroke-width="4" fill="none"/>',
  rangeStat:'<circle cx="50" cy="48" r="27" fill="#5f7769" stroke="#e3c485" stroke-width="4"/><circle cx="50" cy="48" r="14" fill="none" stroke="#e3c485" stroke-width="4"/><path d="M50 16v16m0 33v16M16 48h16m36 0h16" stroke="#e3c485" stroke-width="4"/>',
  healthStat:'<path d="M49 75 23 49c-16-18 8-38 26-19 18-19 42 1 26 19z" fill="#d97d64"/><path d="M29 49h12l6-11 7 20 5-9h11" fill="none" stroke="#fff0c1" stroke-width="4"/>',
  check:'<path d="m25 50 16 17 31-35" fill="none" stroke="#b9edac" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>',
  close:'<path d="m32 32 32 32m0-32L32 64" stroke="#f0dbad" stroke-linecap="round" stroke-width="8"/>',
  help:'<path d="M35 37c0-15 29-16 29-1 0 9-15 9-15 18m0 11v2" stroke="#f0dbad" fill="none" stroke-width="7" stroke-linecap="round"/>',
  arrowBack:'<path d="m55 30-20 18 20 18m-19-18h31" stroke="#f0dbad" stroke-linecap="round" stroke-linejoin="round" stroke-width="7" fill="none"/>',
} as const;
export type ArmoryArt = GemId | SupplyId | keyof typeof paintedItems | keyof typeof utilityArt;

const imageCache=new Map<ArmoryArt,string>();
export function armoryArt(id:ArmoryArt){
  if(id in paintedItems)return paintedItems[id as keyof typeof paintedItems];
  let url=imageCache.get(id);
  if(url)return url;
  const drawing='<g stroke="#443729" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+utilityArt[id as keyof typeof utilityArt]+'</g>';
  url="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">${drawing}</svg>`);
  imageCache.set(id,url);
  return url;
}
export function armoryImage(id:ArmoryArt,className="armory-icon"){
  const img=new Image();
  img.src=armoryArt(id); img.alt=""; img.className=className; img.draggable=false;
  return img;
}
