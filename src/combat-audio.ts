import type { Strike } from "./game";

type Timbre = [OscillatorType, number, number, number, number, number];
const launches: Record<Exclude<Strike, "ice">, Timbre> = {
  arrow: ["triangle", 960, 270, 0.075, 3400, 0.028],
  mage: ["sine", 360, 1080, 0.15, 0, 0.036],
  cannon: ["triangle", 135, 36, 0.2, 950, 0.065],
  melee: ["triangle", 530, 160, 0.08, 2600, 0.03],
  claw: ["sawtooth", 260, 90, 0.065, 1850, 0.019],
  shield: ["triangle", 740, 185, 0.15, 2200, 0.04],
  blast: ["sawtooth", 310, 54, 0.18, 1150, 0.034],
};
const contacts: Record<Exclude<Strike, "ice">, Timbre> = {
  arrow: ["triangle", 310, 78, 0.085, 1700, 0.053],
  mage: ["sine", 790, 212, 0.135, 2700, 0.047],
  cannon: ["triangle", 104, 34, 0.205, 1250, 0.074],
  melee: ["square", 170, 56, 0.075, 2050, 0.031],
  claw: ["triangle", 210, 65, 0.09, 1700, 0.036],
  shield: ["triangle", 230, 61, 0.14, 1300, 0.061],
  blast: ["triangle", 95, 29, 0.25, 1050, 0.08],
};
export class CombatAudio {
  private noise?: AudioBuffer;
  play(a: AudioContext, id: string,output:AudioNode=a.destination) {
    const [stage, key] = id.split("-"),
      spec = (stage === "hurt" ? contacts : launches)[key === "ice" ? "mage" : key as Exclude<Strike, "ice">];
    if (!spec) return;
    const [shape, from, to, seconds, cutoff, level] = spec,
      now = a.currentTime;
    const env = a.createGain(),
      tone = a.createOscillator();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(level, now + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
    tone.type = shape;
    tone.frequency.setValueAtTime(from, now);
    tone.frequency.exponentialRampToValueAtTime(to, now + seconds);
    tone.connect(env).connect(output);
    tone.start(now);
    tone.stop(now + seconds + 0.004);
    tone.onended = () => {
      tone.disconnect();
      env.disconnect();
    };
    if (!cutoff) return;
    if (!this.noise) {
      this.noise = a.createBuffer(
        1,
        Math.ceil(a.sampleRate * 0.3),
        a.sampleRate,
      );
      const samples = this.noise.getChannelData(0);
      for (let i = 0; i < samples.length; i++)
        samples[i] = Math.random() * 2 - 1;
    }
    const noise = a.createBufferSource(),
      filter = a.createBiquadFilter(),
      gain = a.createGain();
    noise.buffer = this.noise;
    filter.type = stage === "hurt" ? "lowpass" : "bandpass";
    filter.frequency.setValueAtTime(cutoff, now);
    filter.frequency.exponentialRampToValueAtTime(cutoff * 0.28, now + seconds);
    gain.gain.setValueAtTime(level * 0.9, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + seconds * 0.82);
    noise.connect(filter).connect(gain).connect(output);
    noise.start(now);
    noise.stop(now + seconds);
    noise.onended = () => {
      noise.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
  }
}
