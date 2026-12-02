export class Pool<T extends object> {
  private free: T[] = [];
  constructor(private limit: number) {}
  acquire(value: T): T {
    const recycled = this.free.pop();
    if (!recycled) return value;
    for(const key of Object.keys(recycled) as (keyof T)[]){
      if(!(key in value)) delete recycled[key];
    }
    return Object.assign(recycled,value);
  }
  release(value: T) {
    if (this.free.length < this.limit) this.free.push(value);
  }
}
