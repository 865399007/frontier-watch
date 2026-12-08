import * as T from "three";

const shaftAxis = new T.Vector3(1, 0, 0);

export type BoltFlight = {
  bolt: T.Object3D;
  origin: T.Vector3;
  scale: T.Vector3;
  start: number;
  end: number;
};

// The imported tower has a single baked attack clip, including both IV-A arms.
export class CrossbowAnimation {
  private mixer:T.AnimationMixer;
  private action:T.AnimationAction;
  private sockets:T.Object3D[];
  private projectile:T.Group;
  private loadedArrows:T.Object3D[]=[];
  private start=-Infinity;
  private duration=1;

  constructor(model:T.Group) {
    this.mixer=new T.AnimationMixer(model);
    const clip=T.AnimationClip.findByName(model.animations,"Attack");
    this.action=this.mixer.clipAction(clip).setLoop(T.LoopOnce,1);
    this.action.clampWhenFinished=true;
    const left=model.getObjectByName("String_01")!;
    const right=model.getObjectByName("String_03");
    this.sockets=right ? [left,right] : [left];
    this.projectile=new T.Group();
    this.projectile.name="flying-arrow";
    model.traverse(part=>{ if(part.name.startsWith("Arrow_"))this.loadedArrows.push(part); });
    const arrow=new T.Group();
    for(const name of ["Arrow_01","Arrow_02"]){
      const part=model.getObjectByName(name);
      if(part)arrow.add(part.clone());
    }
    // Align the imported arrow with the local flight axis and center its geometry.
    const stringPair=model.getObjectByName("String_02")!;
    const across=stringPair.position.clone().sub(left.position);
    const forward=new T.Vector3(-across.z,0,across.x).normalize();
    arrow.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(forward,shaftAxis));
    const center=new T.Box3().setFromObject(arrow,true).getCenter(new T.Vector3());
    arrow.position.sub(center);
    this.projectile.add(arrow);
  }

  fire(barrel:number, _target:T.Vector3, time:number, interval:number, duration:number):BoltFlight[] {
    if(time!==this.start){
      this.start=time;
      this.duration=Math.min(interval,this.action.getClip().duration);
      this.action.reset().play();
    }
    const socket=this.sockets[barrel] ?? this.sockets[0];
    const pair=socket.parent!.getObjectByName(barrel===1 && this.sockets.length>1 ? "String_04" : "String_02")!;
    const origin=socket.getWorldPosition(new T.Vector3()).lerp(pair.getWorldPosition(new T.Vector3()),.5);
    return [{bolt:this.projectile,origin,scale:socket.parent!.getWorldScale(new T.Vector3()),
      start:time,end:time+duration}];
  }

  update(time:number) {
    if(!Number.isFinite(this.start))return;
    const phase=Math.min(1,(time-this.start)/this.duration);
    this.action.time=phase*this.action.getClip().duration;
    this.mixer.update(0);
    for(const arrow of this.loadedArrows)arrow.visible=phase>=.9;
    if(phase===1)this.start=-Infinity;
  }
}

export function poseFlyingBolt(model: T.Object3D, flight: BoltFlight, target: T.Vector3, time: number) {
  const progress = T.MathUtils.clamp((time-flight.start)/(flight.end-flight.start), 0, 1);
  model.position.lerpVectors(flight.origin, target, progress);
  model.scale.copy(flight.scale);
  model.quaternion.setFromUnitVectors(shaftAxis,target.clone().sub(flight.origin).normalize());
}
