// Each pedestrian reserves both ends of a short street segment until they reach it.
// Four-way links keep independently reserved segments from crossing between cells.
const spacing = .62;
const half = 35;
const width = half * 2 + 1;
const cells = width * width;
const steps = [-width, 1, width, -1];

export class TownWalking {
  private open = new Uint8Array(cells);
  private barriers = new Uint8Array(cells);
  private occupied = new Uint8Array(cells);
  private links: number[][] = [];
  private parent = new Int16Array(cells);
  private queue = new Int16Array(cells);

  constructor(allowed: (x: number, z: number) => boolean) {
    for (let i = 0; i < cells; i++) {
      this.open[i] = Number(allowed(this.x(i), this.z(i)));
    }
  }
  x(i: number) { return (i % width - half) * spacing; }
  z(i: number) { return (Math.floor(i / width) - half) * spacing; }

  block(x0: number, z0: number, x1: number, z1: number) {
    // Expand by a pedestrian radius. Rasterize both nodes and links so a thin
    // fence between two otherwise clear nodes cannot be stepped through.
    const radius = .29;
    const loX=x0-radius, hiX=x1+radius, loZ=z0-radius, hiZ=z1+radius;
    const col = (v: number) => v / spacing + half;
    for (let z=Math.max(0,Math.floor(col(loZ))); z<=Math.min(width-1,Math.ceil(col(hiZ))); z++) {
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
  private search(start: number, goal: number, avoidPeople: boolean, previous = -1) {
    this.parent.fill(-1);
    this.parent[start] = start;
    this.queue[0] = start;
    let read = 0, write = 1;
    while (read < write) {
      const cell = this.queue[read++];
      if (cell === goal) break;
      for (const n of this.links[cell]) {
        if (this.parent[n] !== -1 || (avoidPeople && this.occupied[n])) continue;
        if (cell === start && n === previous) continue;
        this.parent[n] = cell;
        this.queue[write++] = n;
      }
    }
    return write;
  }
  keepConnected(x: number, z: number) {
    this.links = Array.from({length:cells}, (_,cell)=>
      steps.map(step=>cell+step).filter((n,dir)=>this.open[n] &&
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
  plan(start: number, goal: number, previous: number, seed: number) {
    let count = this.search(start,goal,true,previous);
    if (count === 1 && previous >= 0) count = this.search(start,goal,true);
    let end = goal;
    if (this.parent[end] < 0) {
      // The destination is occupied or cut off. Walk to a reachable side
      // street first, rather than pacing at the last free cell of the queue.
      const first = Math.floor(count*.55);
      end = this.queue[first + seed % (count-first)];
    }
    const path: number[] = [];
    while (end !== start) { path.push(end); end=this.parent[end]; }
    return path;
  }
}
