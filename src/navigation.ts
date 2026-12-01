import * as T from "three";
import { dist, nodes, pt, type Point } from "./data";

function inside(p: Point, ring: Point[]) {
  let land = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i], b = ring[j];
    if ((a.z > p.z) !== (b.z > p.z) && p.x < a.x + (p.z-a.z)*(b.x-a.x)/(b.z-a.z)) land = !land;
  }
  return land;
}

// Rasterize the two banks separately; only the bridge reconnects them.
export function heroNavigation(land: Point[][], bridge: T.Box2 | null, scenery: T.Object3D[]) {
  const step = .25, margin = .24;
  const bounds = new T.Box2().setFromPoints(land.flat().map(p => new T.Vector2(p.x,p.z)));
  const width = Math.ceil(bounds.getSize(new T.Vector2()).x / step) + 2;
  const height = Math.ceil((bounds.max.y - bounds.min.y) / step) + 2;
  const open = new Uint8Array(width * height);
  const point = (i: number) => pt(bounds.min.x + i % width * step, bounds.min.y + Math.floor(i/width)*step);
  const cell = (p: Point) => {
    const x = Math.round((p.x-bounds.min.x)/step), z = Math.round((p.z-bounds.min.y)/step);
    return x>=0 && x<width && z>=0 && z<height ? z*width+x : -1;
  };
  for (let i=0;i<open.length;i++) {
    const p=point(i);
    const ground=land.some(poly=>inside(p,poly));
    const onBridge=bridge && bridge.containsPoint(new T.Vector2(p.x,p.z));
    if ((ground || onBridge) && nodes.every(n=>dist(p,n)>1.25)) open[i]=1;
  }
  const surface = open.slice();
  for (let i=0; i<open.length; i++) {
    if (!surface[i-1] || !surface[i+1] || !surface[i-width] || !surface[i+width]) open[i]=0;
  }
  for (const root of scenery) {
    root.updateMatrixWorld(true);
    root.traverse(mesh=>{
      if (!(mesh instanceof T.Mesh)) return;
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      const box=mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
      if (box.max.y < .38 || box.min.y > 1.05) return;
      const x0=Math.max(0,Math.ceil((box.min.x-margin-bounds.min.x)/step));
      const x1=Math.min(width-1,Math.floor((box.max.x+margin-bounds.min.x)/step));
      const z0=Math.max(0,Math.ceil((box.min.z-margin-bounds.min.y)/step));
      const z1=Math.min(height-1,Math.floor((box.max.z+margin-bounds.min.y)/step));
      for(let z=z0;z<=z1;z++) open.fill(0,z*width+x0,z*width+x1+1);
    });
  }
  // Crossing both axes requires clearance on both sides of the diagonal.
  function clear(a: Point,b: Point) {
    const n=Math.max(1,Math.ceil(dist(a,b)/(step*.4)));
    let prev=cell(a);
    if (!open[prev]) return false;
    for(let j=1;j<=n;j++){
      const next=cell(pt(a.x+(b.x-a.x)*j/n,a.z+(b.z-a.z)*j/n));
      if(!open[next] || !open[Math.floor(prev/width)*width+next%width] ||
         !open[Math.floor(next/width)*width+prev%width]) return false;
      prev=next;
    }
    return true;
  }
  return (from: Point,to: Point): Point[] => {
    const start=cell(from), goal=cell(to);
    if (!open[start] || !open[goal]) return [];
    if (clear(from,to)) return [to];
    const parent=new Int32Array(open.length).fill(-1), queue=[start];
    parent[start]=start;
    for(let k=0;k<queue.length && parent[goal]<0;k++){
      const here=queue[k];
      for(const dz of [-1,0,1]) for(const dx of [-1,0,1]){
        const x=here%width+dx, next=here+dz*width+dx;
        if(x<0 || x>=width || !open[next] || parent[next]>=0 ||
          !open[here+dx] || !open[here+dz*width]) continue;
        parent[next]=here;
        queue.push(next);
      }
    }
    if(parent[goal]<0) return [];
    const chain=[to];
    for(let i=goal;i!==start;i=parent[i]) chain.push(point(i));
    chain.push(point(start));
    chain.reverse();
    const route: Point[]=[];
    let anchor=from;
    for(let i=1;i<chain.length;i++) {
      if(!clear(anchor,chain[i])) { anchor=chain[i-1]; route.push(anchor); }
    }
    route.push(to);
    return route;
  };
}
