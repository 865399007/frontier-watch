// Each pedestrian reserves both ends of a short street segment until they reach it.
// Four-way links keep independently reserved segments from crossing between cells.
export const townWalkSpacing = .62;
const spacing = townWalkSpacing;
const west = 84, north = 69;
const width = west * 2 + 1, depth = north + 54;
const cells = width * depth;
const steps = [-width, 1, width, -1];

export class TownWalking {
  private open = new Uint8Array(cells);
  private heights = new Float32Array(cells);
  private barriers = new Uint8Array(cells);
  private occupied = new Uint8Array(cells);
  private links: number[][] = [];
  private parent = new Int16Array(cells);
  private queue = new Int16Array(cells);

  constructor(surface: (x: number, z: number) => boolean | number | undefined) {
    for (let i = 0; i < cells; i++) {
      const value=surface(this.x(i),this.z(i));
      this.open[i]=Number(value!==undefined && value!==false);
      this.heights[i]=typeof value==="number"?value:0;
    }
  }
  x(i: number) { return (i % width - west) * spacing; }
  z(i: number) { return (Math.floor(i / width) - north) * spacing; }

  height(i:number){return this.heights[i];}

  block(x0: number, z0: number, x1: number, z1: number) {
    // Expand by a pedestrian radius. Rasterize both nodes and links so a thin
    // fence between two otherwise clear nodes cannot be stepped through.
    const radius = .29;
    const loX=x0-radius, hiX=x1+radius, loZ=z0-radius, hiZ=z1+radius;
    const col = (x: number) => x / spacing + west;
    const row = (z: number) => z / spacing + north;
    for (let z=Math.max(0,Math.floor(row(loZ))); z<=Math.min(depth-1,Math.ceil(row(hiZ))); z++) {
      for (let x=Math.max(0,Math.floor(col(loX))); x<=Math.min(width-1,Math.ceil(col(hiX))); x++) {
        const cell=z*width+x, px=this.x(cell), pz=this.z(cell);
        const insideX=px>=loX && px<=hiX, insideZ=pz>=loZ && pz<=hiZ;
        if (insideX && insideZ) this.open[cell]=0;
        if (insideZ && px<=hiX && px+spacing>=loX) {
          this.barriers[cell]|=2; this.barriers[cell+1]|=8;
        }
        if (insideX && pz<=hiZ && pz+spacing>=loZ) {
          this.barriers[cell]|=4; this.barriers[cell+width]|=1;
        }
      }
    }
  }
  nearest(x: number, z: number, free = false) {
    let best = -1, distance = Infinity;
    for (let i = 0; i < cells; i++) {
      if (!this.open[i] || (free && this.occupied[i])) continue;
      const d = (this.x(i)-x)**2 + (this.z(i)-z)**2;
      if (d < distance) { distance = d; best = i; }
    }
    if (best < 0) throw new Error("No walkable town street");
    return best;
  }
  private search(start: number, goal: number, avoidPeople: boolean, previous = -1, allowed?: (cell:number)=>boolean) {
    this.parent.fill(-1);
    this.parent[start] = start;
    this.queue[0] = start;
    let read = 0, write = 1;
    while (read < write) {
      const cell = this.queue[read++];
      if (cell === goal) break;
      for (const n of this.links[cell]) {
        if (this.parent[n] !== -1 || (avoidPeople && this.occupied[n]) || (allowed && !allowed(n))) continue;
        if (cell === start && n === previous) continue;
        this.parent[n] = cell;
        this.queue[write++] = n;
      }
    }
    return write;
  }
  keepConnected(x: number, z: number) {
    this.links = Array.from({length:cells}, (_,cell)=> !this.open[cell] ? [] :
      steps.map(step=>cell+step).filter((n,dir)=>this.open[n] &&
        Math.abs(this.heights[n]-this.heights[cell])<.80 &&
        Math.abs(this.x(n)-this.x(cell))<spacing+.001 && !(this.barriers[cell] & (1<<dir))));
    this.search(this.nearest(x,z),-1,false);
    for (let i=0;i<cells;i++) if (this.parent[i]<0) this.open[i]=0;
  }
  spawn(x: number, z: number) {
    const cell = this.nearest(x,z,true);
    this.occupied[cell] = 1;
    return cell;
  }
  release(cell: number) { this.occupied[cell] = 0; }
  reserve(cell: number) {
    if (this.occupied[cell]) return false;
    this.occupied[cell] = 1;
    return true;
  }
  // Store a whole detour. A pedestrian leaving a queue must finish passing
  // it before reconsidering the original, shorter way through the queue.
  plan(start: number, goal: number, previous: number, seed: number, allowed?: (cell:number)=>boolean) {
    let count = this.search(start,goal,true,previous,allowed);
    if (count === 1 && previous >= 0) count = this.search(start,goal,true,-1,allowed);
    let end = goal;
    if (this.parent[end] < 0) {
      // The destination is occupied or cut off. Walk to a reachable side
      // street first, rather than pacing at the last free cell of the queue.
      const nearby=Math.min(count,48),first=Math.floor(nearby*.55);
      end = this.queue[first + seed % (nearby-first)];
    }
    const path: number[] = [];
    while (end !== start) { path.push(end); end=this.parent[end]; }
    return path;
  }
}
