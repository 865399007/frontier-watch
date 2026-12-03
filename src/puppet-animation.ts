import * as T from "three";

type Motion = "Idle" | "Walk" | "Attack";

export class PuppetAnimation {
  readonly model: T.Group;
  private mixer: T.AnimationMixer;
  private actions: Record<Motion, T.AnimationAction>;
  private motion: Motion = "Idle";
  private lastStrike = -Infinity;
  private readonly swingDuration: number;

  constructor(readonly template: T.Group, private time: number) {
    this.model = template.clone();
    this.mixer = new T.AnimationMixer(this.model);
    const action = (name: Motion) =>
      this.mixer.clipAction(T.AnimationClip.findByName(template.animations, name));
    this.actions = {Idle: action("Idle"), Walk: action("Walk"), Attack: action("Attack")};
    this.swingDuration = Math.min(.7, this.actions.Attack.getClip().duration);
    this.actions.Attack.setLoop(T.LoopOnce, 1).clampWhenFinished = true;
    this.actions.Idle.play();
  }

  update(time: number, lastStep: number, lastStrike: number) {
    const motion: Motion = time - lastStrike < this.swingDuration ? "Attack"
      : time - lastStep < .1 ? "Walk" : "Idle";
    if (motion !== this.motion || (motion === "Attack" && lastStrike !== this.lastStrike)) {
      const next = this.actions[motion].reset();
      if (motion === "Attack") next.setDuration(this.swingDuration);
      if (motion !== this.motion) {
        this.actions[this.motion].fadeOut(.12);
        next.fadeIn(.12);
      }
      next.play();
      this.motion = motion;
    }
    this.lastStrike = lastStrike;
    this.mixer.update(Math.max(0, time - this.time));
    this.time = time;
  }
}
