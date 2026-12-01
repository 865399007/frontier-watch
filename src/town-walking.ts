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
  private distances = new Map<number, Int16Array>();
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
  private flood(start: number, avoidPeople = false) {
    const distance = new Int16Array(cells).fill(-1);
    let read = 0, write = 1;
    this.queue[0] = start;
    distance[start] = 0;
    while (read < write) {
      const cell = this.queue[read++];
      for (let direction=0; direction<4; direction++) {
        if (this.barriers[cell] & (1<<direction)) continue;
        const step=steps[direction];
        const n = cell + step;
        if (!this.open[n] || distance[n] !== -1 || (avoidPeople && this.occupied[n])) continue;
        if (Math.abs(step) === 1 && Math.floor(n/width) !== Math.floor(cell/width)) continue;
        distance[n] = distance[cell]+1;
        this.queue[write++] = n;
      }
    }
    return distance;
  }
  keepConnected(x: number, z: number) {
    const connected = this.flood(this.nearest(x,z));
    for (let i = 0; i < cells; i++) if (connected[i] < 0) this.open[i] = 0;
  }
  spawn(x: number, z: number) {
    const cell = this.nearest(x,z,true);
    this.occupied[cell] = 1;
    return cell;
  }
  release(cell: number) { this.occupied[cell] = 0; }
  next(cell: number, goal: number) {
    let route = this.distances.get(goal);
    if (!route) { route = this.flood(goal); this.distances.set(goal,route); }
    const choose = (dist: Int16Array) => {
      let best = cell, score = Infinity;
      for (let direction=0; direction<4; direction++) {
        if (this.barriers[cell] & (1<<direction)) continue;
        const step=steps[direction];
        const n = cell + step;
        if (Math.abs(this.x(n)-this.x(cell)) > spacing+.001 || !this.open[n] || this.occupied[n]) continue;
        if (dist[n] >= 0 && dist[n] < score) { best = n; score = dist[n]; }
      }
      return best;
    };
    let n = choose(route);
    if (n === cell || route[n] >= route[cell]) n = choose(this.flood(goal,true));
    if (n !== cell) this.occupied[n] = 1;
    return n;
  }
}
