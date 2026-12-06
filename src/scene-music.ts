// Each phrase is one bar of eighth notes. Zero leaves space for the accompaniment.
export type MusicScene = "market" | "campaign" | "garrison" | "battle";
const scores = {
  campaign: {
    bpm: 72, roots: [48,53,45,55,48,53,50,55],
    melody: [[67,0,0,69,72,0,0,0],[69,0,67,0,65,0,0,0],
      [64,0,67,0,69,0,72,0],[71,0,0,0,67,0,0,0],
      [72,0,0,74,76,0,0,0],[77,0,76,0,72,0,69,0],
      [74,0,69,0,65,0,0,0],[67,0,0,0,62,0,0,0]],
  },
  garrison: {
    bpm: 86, roots: [50, 53, 48, 55, 50, 46, 48, 45],
    melody: [[69,0,0,65,67,69,0,0],[72,0,69,0,65,0,0,0],
      [67,0,64,67,72,0,0,0],[70,0,69,0,67,0,0,0],
      [74,0,72,0,69,0,65,0],[65,0,67,0,70,0,0,0],
      [72,0,67,0,64,67,0,0],[69,0,64,0,61,0,0,0]],
  },

};

export class SceneMusic {
  private scene: MusicScene | null = null;
  private tracks: Partial<Record<"market" | "battle", HTMLAudioElement>> = {};
  private connected = new WeakSet<HTMLAudioElement>();
  private bus?: GainNode;
  private timer?: number;
  private step = 0;
  private next = 0;

  set(ctx: AudioContext | undefined, scene: MusicScene | null, output=ctx?.destination as AudioNode|undefined) {
    if (this.scene !== scene && (this.scene === "market" || this.scene === "battle")) {
      this.tracks[this.scene]?.pause();
    }
    if (ctx && (scene === "market" || scene === "battle")) {
      const track = this.tracks[scene] ??= new Audio(scene === "market"
        ? new URL("./town-theme.mp3", import.meta.url).href
        : new URL("./battle-theme.mp3", import.meta.url).href);
      track.loop = true;
      if (!this.connected.has(track)) {
        const gain=ctx.createGain();
        gain.gain.value=.45;
        ctx.createMediaElementSource(track).connect(gain).connect(output!);
        this.connected.add(track);
      }
      if (track.paused) void track.play().catch(() => {});
    }
    if (scene === this.scene) return;
    window.clearInterval(this.timer);
    if (this.bus) {
      const old = this.bus, now = old.context.currentTime;
      old.gain.cancelScheduledValues(now);
      old.gain.setTargetAtTime(0, now, .034);
      window.setTimeout(() => old.disconnect(), 220);
      this.bus = undefined;
    }
    this.scene = scene;
    if (!ctx || !scene || scene === "market" || scene === "battle") return;
    const bus = ctx.createGain();
    this.bus = bus;
    bus.connect(output!);
    bus.gain.setValueAtTime(0, ctx.currentTime);
    bus.gain.linearRampToValueAtTime(.25, ctx.currentTime + .35);
    this.step = 0;
    this.next = ctx.currentTime + .035;
    const tick = () => {
      if (ctx.state !== "running") return;
      this.next = Math.max(this.next, ctx.currentTime + .005);
      while (this.next < ctx.currentTime + .20) {
        this.beat(ctx, bus, scene, this.next, this.step++);
        this.next += 30 / scores[scene].bpm;
      }
    };
    tick();
    this.timer = window.setInterval(tick, 60);
  }

  private beat(ctx: AudioContext, bus: GainNode, scene: keyof typeof scores, at: number, step: number) {
    const score = scores[scene], bar = Math.floor(step / 8) % 8, slot = step % 8;
    const root = score.roots[bar], note = score.melody[bar][slot], unit = 30 / score.bpm;
    function voice(pitch: number, duration: number, gain: number, type: OscillatorType, attack: number, drop = 0) {
      const oscillator = ctx.createOscillator(), envelope = ctx.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(440 * 2 ** ((pitch - 69) / 12), at);
      if (drop) oscillator.frequency.exponentialRampToValueAtTime(drop, at + duration);
      envelope.gain.setValueAtTime(.0001, at);
      envelope.gain.exponentialRampToValueAtTime(gain, at + attack);
      envelope.gain.exponentialRampToValueAtTime(.0001, at + duration);
      oscillator.connect(envelope).connect(bus);
      oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
      oscillator.start(at);
      oscillator.stop(at + duration + .01);
    }
    if (scene === "campaign") {
      if (note) voice(note, unit * 3.2, .32, "sine", .09);
      if (slot === 0 || slot === 4) voice(root - 12, unit * 4.4, .20, "triangle", .11);
      if (slot % 2 === 0) voice(root + [12,19,24,19][slot/2], unit * 2.3, .17, "triangle", .018);
    } else if (scene === "garrison") {
      if (note) voice(note, unit * 1.9, .32, "triangle", .065);
      if (slot % 2 === 0) voice(root + [0, 7, 12, 7][slot / 2], unit * 1.8, .21, "sine", .018);
      if (slot === 0 || slot === 6) voice(44, .16, .20, "sine", .008, 48);
    }
  }
}
