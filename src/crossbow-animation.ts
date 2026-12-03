import * as T from "three";

const shaftAxis = new T.Vector3(1, 0, 0);

export type BoltFlight = {
  bolt: T.Object3D;
  origin: T.Vector3;
  scale: T.Vector3;
  start: number;
  end: number;
};

// The 24 fps source clip releases all bolts on a head together. The second
// head of the twin crossbow fires four frames later.
class AnimatedHead {
  private mixer: T.AnimationMixer;
  private action: T.AnimationAction;
  private arrows: {shaft:T.Object3D; tip:T.Object3D; projectile:T.Group; socket:T.Vector3}[];
  private releasePose: number;
  private hiddenPose: number;
  private cycle?: {start:number; release:number; end:number};

  constructor(private head:T.Object3D, clip:T.AnimationClip, barrel:number) {
    const offset = barrel * 4;
    this.releasePose = (18 + offset) / 24;
    this.hiddenPose = (29 + offset) / 24;
    this.mixer = new T.AnimationMixer(head);
    this.action = this.mixer.clipAction(clip).setLoop(T.LoopOnce, 1);
    this.action.clampWhenFinished = true;
    this.action.play();
    this.sample(this.releasePose);
    this.arrows = head.children.filter(node => node.name.startsWith("Bolt_")).map(shaft => {
      const tip = head.getObjectByName(shaft.name.replace("Bolt_", "Tip_"))!;
      const projectile = new T.Group();
      projectile.name = shaft.name;
      for (const part of [shaft,tip]) {
        const copy = part.clone();
        copy.position.sub(shaft.position);
        projectile.add(copy);
      }
      return {shaft,tip,projectile,socket:shaft.position.clone()};
    });
    this.sample(0);
  }

  private sample(time:number) {
    this.action.time = time;
    this.mixer.update(0);
  }

  fire(target:T.Vector3, time:number, interval:number, duration:number): BoltFlight[] {
    const head = this.head;
    const direction = head.parent!.worldToLocal(target.clone()).sub(head.position);
    head.rotation.set(0, -Math.atan2(direction.z, direction.x),
      Math.atan2(direction.y, Math.hypot(direction.x, direction.z)), "YXZ");
    // Keep the draw readable while leaving time for the arrow to reach its live target.
    const release = Math.min(duration * .65, this.releasePose * .14);
    this.cycle = {start:time, release, end:Math.min(interval, this.action.getClip().duration)};
    this.update(time);
    return this.arrows.map(({projectile,socket}) => ({
      bolt:projectile, origin:head.localToWorld(socket.clone()), scale:head.getWorldScale(new T.Vector3()),
      start:time+release, end:time+duration
    }));
  }

  update(time:number) {
    if (!this.cycle) return;
    const {start,release,end} = this.cycle;
    const elapsed = Math.max(0,time-start);
    const duration = this.action.getClip().duration;
    const pose = elapsed < release ? this.releasePose * elapsed / release
      : T.MathUtils.lerp(this.releasePose, duration, Math.min(1,(elapsed-release)/(end-release)));
    this.sample(pose);
    // At the muzzle the battle projectile takes over the baked arrow's flight.
    // Let the source scale tracks reveal and reload it once it has disappeared.
    for (const {shaft,tip} of this.arrows) {
      shaft.visible = tip.visible = pose < this.releasePose || pose >= this.hiddenPose;
    }
    if (elapsed >= end) this.cycle = undefined;
  }
}

export class CrossbowAnimation {
  private heads: AnimatedHead[] = [];

  constructor(model:T.Group) {
    model.traverse(part => {
      if (!part.name.startsWith("CrossbowHead_")) return;
      const barrel = Number(part.name.split("_")[1]);
      const clip = T.AnimationClip.findByName(model.animations, "Attack"+barrel);
      this.heads[barrel] = new AnimatedHead(part,clip,barrel);
    });
  }

  fire(barrel:number, target:T.Vector3, time:number, interval:number, duration:number) {
    return this.heads[barrel].fire(target,time,interval,duration);
  }

  update(time:number) {
    for (const head of this.heads) head.update(time);
  }
}

export function poseFlyingBolt(model: T.Object3D, flight: BoltFlight, target: T.Vector3, time: number) {
  const progress = T.MathUtils.clamp((time-flight.start)/(flight.end-flight.start), 0, 1);
  model.position.lerpVectors(flight.origin, target, progress);
  model.scale.copy(flight.scale);
  model.quaternion.setFromUnitVectors(shaftAxis,target.clone().sub(flight.origin).normalize());
}
