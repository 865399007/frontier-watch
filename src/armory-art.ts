import type { GemId, SupplyId } from "./armory";

const gemPalette:Record<GemId,readonly [string,string,string,string]> = {
  power:["#f0c191","#c77b5e","#94513d","#704334"],
  tempo:["#dce8b4","#91ad86","#537e6a","#476355"],
  sight:["#f3dda0","#d8b16a","#a88448","#80633e"],
  armor:["#d3e2da","#8eaba9","#507981","#405b65"],
  flame:["#ecd9d5","#b798a2","#896d89","#654d65"],
  splash:["#edd7ac","#c2a17a","#9a6e58","#775345"],
};
const jewelShape:Record<GemId,readonly [string,string,string]> = {
  power:["36,12 64,16 82,40 56,85 25,61 16,35","27,36 58,28 71,42 55,68 34,54","M36 12 27 36 16 35M64 16 58 28 71 42 82 40M56 85 55 68 34 54 25 61"],
  tempo:["56,10 76,21 77,41 49,82 28,84 19,66 25,46","52,25 63,28 64,41 45,65 32,69 34,51","M56 10 52 25 34 51 25 46M76 21 63 28M77 41 64 41 45 65 49 82M19 66 32 69 28 84"],
  sight:["49,12 78,23 87,47 71,66 48,80 22,65 13,48 24,24","49,26 67,32 74,47 60,58 47,66 32,56 26,48 34,34","M49 12V26M24 24 34 34M13 48H26M22 65 32 56M48 80 47 66M71 66 60 58M87 47H74M78 23 67 32"],
  armor:["23,20 66,16 80,32 71,65 49,84 26,70 15,40","30,31 60,27 66,38 59,60 48,71 35,60 25,42","M23 20 30 31M66 16 60 27M80 32 66 38M71 65 59 60M49 84 48 71M26 70 35 60M15 40 25 42"],
  flame:["55,10 67,21 65,34 79,31 82,51 68,73 50,84 30,75 15,56 22,41 33,47 36,28","53,31 56,47 69,46 62,64 49,72 34,65 28,55 42,60 40,46","M55 10 53 31M67 21 56 47M79 31 69 46M82 51 62 64M68 73 49 72 50 84M30 75 34 65 15 56"],
  splash:["47,11 68,18 66,31 82,39 85,57 71,76 50,84 29,74 17,60 22,40 16,26","44,27 58,29 54,41 69,47 70,55 59,66 49,70 36,61 33,50 36,42 29,31","M47 11 44 27M68 18 58 29M66 31 54 41M82 39 69 47M85 57 70 55M71 76 59 66M50 84 49 70M29 74 36 61M17 60 33 50"],
};
const sigils:Record<GemId,string> = {
  power:"M53 37 45 47h9l-11 13 4-10h-8z",
  tempo:"M43 48h15l-4-4m4 4-4 4m-9 5h10",
  sight:"M36 47q12-12 25 0-13 12-25 0zm12 0a1 1 0 0 1 2 0 1 1 0 1 1-2 0z",
  armor:"M40 41l10-3 10 3v8q0 7-10 12-10-5-10-12z",
  flame:"M48 60c-8-5-7-10-3-15l4 4c3-4 1-8 4-12 7 7 8 19-5 23z",
  splash:"M49 37v7m13-2-6 6m11 4h-9m4 10-6-5m-7 9v-9m-11 5 6-6m-7-5h8m-7-9 6 6",
};

export const utilityArt = {
  repair:'<path d="M22 38h52v37H22z" fill="#7a523b"/><path d="m22 38 17-15h37l14 15-16 11H22z" fill="#d2ab7a"/><path d="M74 49l16-11v34L74 82H22V49" fill="#a77251"/><path d="M42 54h16v7h8v10h-8v7H42v-7h-8V61h8z" fill="#fff0c7" stroke="#754532"/><path d="M32 32h38m-36 5h45" stroke="#edbe7d"/>',
  rally:'<path d="M33 15l4 63" stroke="#ffe0a0" stroke-width="7"/><path d="M35 19q22-10 45-2l-9 16 9 14q-20-8-43 3z" fill="#547975"/><path d="M36 31q22-8 40-4M37 45q22-8 40-3" fill="none" stroke="#a6bd9b"/><path d="m51 31 7-7 7 5-7 9z" fill="#ffe8ac"/><path d="m27 79 12-7 20 7-19 7z" fill="#ad8153"/>',
  slow:'<path d="m49 13 28 16 7 31-20 23-31-1-21-24 7-27z" fill="#6c8184"/><path d="m49 20 22 14 6 25-17 17-24-1-17-19 6-22z" fill="#c6d5cc"/><path d="M49 32v32m-14-24 28 16m-28 0 28-16m-20-2 6 5 6-5m-12 20 6-5 6 5" stroke="#405d65" fill="none" stroke-width="3"/><path d="M36 26 51 23l19 11" stroke="#e8fbf0" fill="none"/>',
  jade:'<path d="m48 17 25 14 8 26-22 21-27-1-18-22 7-26z" fill="#779a76"/><path d="m48 17 25 14-23 7-29-9z" fill="#c7e9a2"/><path d="m50 38 23-7 8 26-22 21z" fill="#527863"/><path d="m48 44 9 9-9 9-9-9z" fill="#eaf4bb"/>',
  ticket:'<path d="m23 31 51-13 11 40-51 14q-3-7-11-5l-8-29q9-1 8-7z" fill="#b3764a"/><path d="m27 29 48-13 9 34-48 13q-4-7-12-5l-6-22q8 0 9-7z" fill="#ecd2a0"/><path d="m36 33 31-8 6 21-31 8z" fill="#a55342"/><path d="m48 40 8-9 5 8-7 9z" fill="#ffe4a9"/>',
  chest:'<path d="m13 41 42-20 29 11v37L56 84 13 66z" fill="#8c6546"/><path d="m13 41 42 14 29-23-29-11z" fill="#c29a68"/><path d="m56 55 28-23v37L56 84z" fill="#6b4d3a"/><path d="M13 49l43 15 28-21M26 36l42 14v24M42 28l40 13M34 49v14l11 4V53z" stroke="#d6b47b" stroke-width="4" fill="none"/><path d="M34 49l11 4v9l-11-4z" fill="#f2cf85"/>',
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
export type ArmoryArt = GemId | SupplyId | keyof typeof utilityArt;

const imageCache=new Map<ArmoryArt,string>();
export function armoryArt(id:ArmoryArt){
  let url=imageCache.get(id);
  if(url)return url;
  const gem=id as GemId;
  const shape=jewelShape[gem], palette=gemPalette[gem];
  const shadow='<ellipse cx="49" cy="80" rx="34" ry="8" fill="#564734" opacity=".23"/>';
  const drawing=shape
    ?`<defs><linearGradient id="g" x1="0" y1="0" x2="80%" y2="100%"><stop stop-color="${palette[1]}"/><stop offset="1" stop-color="${palette[3]}"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="50%" y2="100%"><stop stop-color="${palette[0]}"/><stop offset=".44" stop-color="${palette[1]}"/><stop offset="1" stop-color="${palette[2]}"/></linearGradient></defs>
    <path d="M18 73 55 65l25 11-35 10z" fill="#9e8c75"/><path d="M18 73v5l27 11v-3z" fill="#796852"/><path d="m45 86 35-10v5l-35 8z" fill="#84735e"/><polygon points="${shape[0]}" fill="url(#g)" stroke="${palette[3]}" stroke-width="3" stroke-linejoin="round"/><polygon points="${shape[1]}" fill="url(#f)"/><path d="${shape[2]}" stroke="${palette[0]}" stroke-opacity=".42" fill="none" stroke-width="1.5"/><path d="${sigils[gem]}" fill="none" stroke="${palette[0]}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
    :`<g stroke="#443729" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${utilityArt[id as keyof typeof utilityArt]}</g>`;
  url="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">${shadow}${drawing}</svg>`);
  imageCache.set(id,url);
  return url;
}
export function armoryImage(id:ArmoryArt,className="armory-icon"){
  const img=new Image();
  img.src=armoryArt(id); img.alt=""; img.className=className; img.draggable=false;
  return img;
}
