export class Pool<T extends object> {
  private free: T[] = [];
  constructor(private limit: number) {}
  acquire(value: T): T {
    const recycled = this.free.pop();
    return recycled ? Object.assign(recycled, value) : value;
  }
  release(value: T) {
    if (this.free.length < this.limit) this.free.push(value);
  }
}
