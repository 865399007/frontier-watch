import * as T from "three";
import type { Point } from "./data";

// The baked stones disappear by frame 22. Fit the wind-up and release into
// the first part of the battle shot, then play the reload at its authored speed.
const endOfThrow = 22 / 30;
export const catapultHandoff = .22;

export class CatapultAnimation {
  private head: T.Object3D;
  private forwardYaw: number;
  private mixer: T.AnimationMixer;
  private action: T.AnimationAction;
  private releasePoints: T.Vector3[];
  private aim = 0;
  private started?: number;
  private previousTime = 0;

  constructor(model: T.Group) {
    this.head = model.getObjectByName("turntable")!;
    const arm = model.getObjectByName("pitch0")!;
    const forward = new T.Vector3(1, 0, 0).applyQuaternion(arm.quaternion);
    this.forwardYaw = Math.atan2(-forward.z, forward.x);

    const clip = T.AnimationClip.findByName(model.animations, "AttackSequence");
    this.mixer = new T.AnimationMixer(model);
    this.action = this.mixer.clipAction(clip).setLoop(T.LoopOnce, 1);
    this.action.clampWhenFinished = true;
    // Cache each stone's exit point in turntable space, including staggered volleys.
    this.action.play();
    this.releasePoints = clip.tracks.filter(track => track.name.endsWith("_Boulder.scale")).map(track => {
      const stone = model.getObjectByName(track.name.slice(0, -".scale".length))!;
      const vanish = track.times.findIndex((_, i) => track.values[3 * i] < .025);
      this.mixer.setTime(vanish < 0 ? endOfThrow : track.times[vanish]);
      return this.head.worldToLocal(stone.getWorldPosition(new T.Vector3()));
    });
    this.action.stop();
  }

  fire(source: Point, target: Point, time: number) {
    const parent = this.head.parent!;
    const direction = parent.worldToLocal(new T.Vector3(target.x,0,target.z))
      .sub(parent.worldToLocal(new T.Vector3(source.x,0,source.z)));
    this.aim = Math.atan2(-direction.z,direction.x) - this.forwardYaw;
    this.started = this.previousTime = time;
    this.action.reset().play();
  }

  update(time: number) {
    if (this.started === undefined) return;
    const elapsed = Math.max(0, time - this.started);
    const step = 9 * Math.max(0, time - this.previousTime);
    this.previousTime = time;
    const gap = this.aim - this.head.rotation.y;
    this.head.rotation.y += T.MathUtils.clamp(Math.atan2(Math.sin(gap), Math.cos(gap)), -step, step);
    const clipTime = Math.min(1, elapsed / catapultHandoff) * endOfThrow
      + Math.max(0, elapsed - catapultHandoff);
    this.action.time = Math.min(clipTime, this.action.getClip().duration);
    this.mixer.update(0);
    if (clipTime >= this.action.getClip().duration) {
      this.action.stop();
      this.started = undefined;
    }
  }

  releasePoint(barrel: number) {
    return this.head.localToWorld(this.releasePoints[barrel % this.releasePoints.length].clone());
  }
}
