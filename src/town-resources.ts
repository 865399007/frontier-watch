export const productionInterval = 4 * 60_000;
const income = {food: 10, wood: 8, stone: 6};
const key = "frontier.town.production";

interface Production { anchor:number; banked:number }
interface LegacyCalendar { mode?:string; epoch?:number; firstPeriod?:number; banked?:number }

function validCount(value:unknown):value is number {
  return typeof value==="number" && Number.isSafeInteger(value) && value>=0;
}

export function migrateProduction(legacy:LegacyCalendar|null, now:number):Production {
  const banked = validCount(legacy?.banked) ? legacy.banked : 0;
  if (legacy?.mode!=="auto" || !validCount(legacy.epoch) || !validCount(legacy.firstPeriod)) {
    return {anchor:now, banked};
  }
  // The old calendar paid once per four-minute season. Keep partial progress too.
  const oldInterval = 240_000;
  const elapsed = Math.max(0,now-legacy.epoch);
  const earned = Math.max(0,Math.floor(elapsed/oldInterval)-legacy.firstPeriod);
  return {anchor:now-elapsed%oldInterval, banked:banked+earned};
}

export function productionCount(state:Production, now:number) {
  return state.banked + Math.floor(Math.max(0,now-state.anchor)/productionInterval);
}

export function setupTownResources() {
  function read(name:string) {
    try { return JSON.parse(localStorage.getItem(name) ?? "null"); } catch { return null; }
  }
  function readProduction():Production|null {
    const data=read(key);
    return validCount(data?.anchor) && validCount(data?.banked) ? data : null;
  }
  let state=readProduction();
  if (!state) {
    state=migrateProduction(read("frontier.town.seasons"),Date.now());
    try { localStorage.setItem(key,JSON.stringify(state)); } catch {}
  }
  const counters=Object.entries(income).map(([id,amount])=>({
    element:document.getElementById("town-"+id)!, amount
  }));
  let timer:number;
  function refresh() {
    const now=Date.now();
    const count=productionCount(state!,now);
    for (const {element,amount} of counters) element.textContent=String(count*amount);
    clearTimeout(timer);
    timer=window.setTimeout(refresh,productionInterval-Math.max(0,now-state!.anchor)%productionInterval);
  }
  window.addEventListener("storage",event=>{
    if (event.key===key) { state=readProduction() ?? state; refresh(); }
  });
  document.addEventListener("visibilitychange",()=>{ if (!document.hidden) refresh(); });
  refresh();
}
