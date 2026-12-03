import * as T from "three";

const shaftAxis = new T.Vector3(1, 0, 0);

export type BoltFlight = {
  bolt: T.Object3D;
  origin: T.Vector3;
  scale: T.Vector3;
  start: number;
  end: number;
};

// The pack animates rigid shaft/tip pairs. Keep each pair together in flight and
// use battle time for both the stagger and reload so pause and fast-forward agree.
export class CrossbowAnimation {
  private heads: T.Object3D[] = [];
  private magazines = new Map<T.Object3D, {release: number; reload: number}>();

  constructor(model: T.Group) {
    model.traverse(part => {
      if (part.name.startsWith("CrossbowHead_")) this.heads[Number(part.name.split("_")[1])] = part;
    });
  }

  fire(barrel: number, target: T.Vector3, time: number, interval: number, duration: number): BoltFlight[] {
    const head = this.heads[barrel];
    const direction = head.parent!.worldToLocal(target.clone()).sub(head.position);
    const horizontal = Math.hypot(direction.x, direction.z);
    head.rotation.set(0, -Math.atan2(direction.z, direction.x), Math.atan2(direction.y, horizontal), "YXZ");
    const bolts = head.children.filter(part => part.name.startsWith("Bolt_"));
    return bolts.map((bolt, i) => {
      // Compress the demo's 0.12 s spacing to fit the game's shorter flight.
      const start = time + i * .12 * duration / .44;
      this.magazines.set(bolt, {release:start, reload:start+Math.min(1.05,interval*.8)});
      return {bolt, origin:bolt.getWorldPosition(new T.Vector3()), scale:bolt.getWorldScale(new T.Vector3()),
        start, end:time+duration};
    });
  }

  update(time: number) {
    for (const [bolt, timing] of this.magazines) {
      bolt.visible = time < timing.release || time >= timing.reload;
      if (time >= timing.reload) this.magazines.delete(bolt);
    }
  }
}

export function poseFlyingBolt(model: T.Object3D, flight: BoltFlight, target: T.Vector3, time: number) {
  const progress = T.MathUtils.clamp((time-flight.start)/(flight.end-flight.start), 0, 1);
  model.position.lerpVectors(flight.origin, target, progress);
  model.scale.copy(flight.scale);
  model.quaternion.setFromUnitVectors(shaftAxis,target.clone().sub(flight.origin).normalize());
}
