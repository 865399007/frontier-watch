export const productionInterval = 4 * 60_000;
const income = {food: 10, wood: 8, stone: 6};
const key = "frontier.town.production";

export function productionCount(start:number, now:number) {
  return Math.floor(Math.max(0,now-start)/productionInterval);
}

export function setupTownResources() {
  function readStart():number|null {
    try {
      const value=JSON.parse(localStorage.getItem(key) ?? "null");
      return Number.isSafeInteger(value) && value>0 ? value : null;
    } catch { return null; }
  }
  const saved=readStart();
  let start=saved ?? Date.now();
  if (saved===null) {
    try { localStorage.setItem(key,String(start)); } catch {}
  }
  const counters=Object.entries(income).map(([id,amount])=>({
    element:document.getElementById("town-"+id)!, amount
  }));
  let timer:number;
  function refresh() {
    const now=Date.now();
    const count=productionCount(start,now);
    for (const {element,amount} of counters) element.textContent=String(count*amount);
    clearTimeout(timer);
    timer=window.setTimeout(refresh,productionInterval-Math.max(0,now-start)%productionInterval);
  }
  window.addEventListener("storage",event=>{
    if (event.key===key) { start=readStart() ?? start; refresh(); }
  });
  document.addEventListener("visibilitychange",()=>{ if (!document.hidden) refresh(); });
  refresh();
}
