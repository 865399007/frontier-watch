import { SceneMusic, type MusicScene } from "./scene-music";
import { CombatAudio } from "./combat-audio";
import { mission } from "./missions";
export interface PlatformAdapter {
  best: number;
  bestFor?(id: string): number;
  sound: boolean;
  volume?: number;
  setVolume?(value:number):void;
  save(stars: number, recordId?: string): void;
  music?(scene: MusicScene | null): void;
  toggle(): void;
  play(id: string): void;
}
// Desktop hosts can inject an adapter and load the same compiled entry point.
export class BrowserAdapter implements PlatformAdapter {
  best = 0;
  sound = true;
  volume = 0.15;
  private effectsVolume = 0.35;
  private musicOutput?: GainNode;
  private output?: GainNode;
  private master(ctx:AudioContext) {
    if (!this.output) {
      this.output=ctx.createGain();
      this.output.connect(ctx.destination);
    }
    this.output.gain.value=this.effectsVolume;
    return this.output;
  }
  setVolume(value:number) {
    this.volume=Math.max(0,Math.min(1,value));
    this.effectsVolume=this.volume;
    if(this.musicOutput)this.musicOutput.gain.value=this.volume;
    this.sound=this.volume>0;
    if(this.output)this.output.gain.value=this.effectsVolume;
  }
  private audio?: AudioContext;
  private last = new Map<string, number>();
  private score = new SceneMusic();
  private combatAudio = new CombatAudio();
  private records: Record<string, number> = {};
  constructor(private readonly missionKey = mission.id) {
    try {
      const s = JSON.parse(localStorage.getItem("frontier.watch") || "{}");
      this.records =
        s.schemaVersion === 2 && s.records && typeof s.records === "object"
          ? s.records
          : { outpost: s.best || 0 };
      if(typeof s.volume==="number")this.setVolume(s.volume);
      if(typeof s.effectsVolume==="number")this.effectsVolume=Math.max(0,Math.min(1,s.effectsVolume));
      this.sound = s.sound !== false;
      this.best = this.bestFor(this.missionKey);
    } catch {}
  }
  bestFor(id: string) {
    return Math.max(0, Math.min(3, Number(this.records[id]) || 0));
  }
  save(stars: number) {
    try {
      const latest = JSON.parse(localStorage.getItem("frontier.watch") || "{}");
      if (latest.schemaVersion === 2)
        Object.assign(this.records, latest.records);
    } catch {}
    this.best = Math.max(this.best, this.bestFor(this.missionKey), stars);
    this.records[this.missionKey] = this.best;
    try {
      localStorage.setItem(
        "frontier.watch",
        JSON.stringify({
          schemaVersion: 2,
          records: this.records,
          sound: this.sound,
          volume:this.volume,
          effectsVolume:this.effectsVolume,
        }),
      );
    } catch {}
  }
  toggle() {
    this.sound = !this.sound;
    if(this.sound && !this.volume)this.setVolume(0.15);
    this.save(this.best);
    this.play("build");
  }
  music(scene: MusicScene | null) {
    if(this.audio && !this.musicOutput){
      this.musicOutput=this.audio.createGain();
      this.musicOutput.gain.value=this.volume;
      this.musicOutput.connect(this.audio.destination);
    }
    this.score.set(this.audio, this.sound && this.audio ? scene : null,this.musicOutput);
  }
  unlockAudio() {
    if (!this.sound) return;
    try {
      const ctx = this.audio ??= new AudioContext();
      if (ctx.state !== "running") void ctx.resume().catch(() => {});
    } catch {}
  }
  play(id: string) {
    if (!this.sound || !navigator.userActivation?.hasBeenActive) return;
    try {
      const a = (this.audio ??= new AudioContext());
      if (a.state === "suspended") void a.resume();
      const channel = id.startsWith("attack-")
        ? "attack"
        : id.startsWith("hurt-")
          ? "hurt"
          : "event";
      const key =
        channel +
        (id.endsWith("-blast") || id.endsWith("-cannon") ? "-heavy" : "");
      if (a.currentTime - (this.last.get(key) ?? -1) < 0.055) return;
      this.last.set(key, a.currentTime);
      if (channel !== "event") {
        this.combatAudio.play(a, id,this.master(a));
        return;
      }
      const osc = a.createOscillator(),
        gain = a.createGain();
      osc.type = id === "burst" || id === "blast" ? "triangle" : "sine";
      osc.frequency.value =
        (
          {
            build: 470,
            kill: 620,
            wave: 305,
            burst: 95,
            blast: 75,
            heal: 740,
            leak: 145,
          } as Record<string, number>
        )[id] || 410;
      osc.frequency.exponentialRampToValueAtTime(
        osc.frequency.value * (id === "build" ? 1.6 : 0.6),
        a.currentTime + 0.13,
      );
      gain.gain.setValueAtTime(0.037, a.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0002, a.currentTime + 0.19);
      osc.connect(gain).connect(this.master(a));
      osc.start();
      osc.stop(a.currentTime + 0.2);
    } catch {}
  }
}
