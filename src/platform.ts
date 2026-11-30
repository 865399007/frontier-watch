export interface PlatformAdapter {
  best: number;
  sound: boolean;
  save(stars: number): void;
  toggle(): void;
  play(id: string): void;
}
// Desktop hosts can inject an adapter and load the same compiled entry point.
export class BrowserAdapter implements PlatformAdapter {
  best = 0;
  sound = true;
  private audio?: AudioContext;
  private last = 0;
  constructor() {
    try {
      const s = JSON.parse(localStorage.getItem("frontier.watch") || "{}");
      if (s.schemaVersion === 1) {
        this.best = Math.min(3, Math.max(0, Number(s.best) || 0));
        this.sound = s.sound !== false;
      }
    } catch {}
  }
  save(stars: number) {
    this.best = Math.max(stars, this.best);
    try {
      localStorage.setItem(
        "frontier.watch",
        JSON.stringify({
          schemaVersion: 1,
          best: this.best,
          sound: this.sound,
        }),
      );
    } catch {}
  }
  toggle() {
    this.sound = !this.sound;
    this.save(this.best);
    this.play("build");
  }
  play(id: string) {
    if (!this.sound || !navigator.userActivation?.hasBeenActive) return;
    try {
      const a = (this.audio ??= new AudioContext());
      if (a.state === "suspended") void a.resume();
      if (a.currentTime - this.last < 0.065) return;
      this.last = a.currentTime;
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
      osc.connect(gain).connect(a.destination);
      osc.start();
      osc.stop(a.currentTime + 0.2);
    } catch {}
  }
}
