import * as T from "three";

import type { FireMotion } from "./game";
type GlowSamples = { fps:number; materials:Record<string,number[]> };

// Display colors of the GLB's Inkfire core/mantle and Focused jade light.
export const fireColors = {
  ember: "#ff742b",
  mantle: "#ed3c1b",
  jade: "#68f5de",
  jadeCore: "#bdfff1",
};

export class FireAnimation {
  private mixer: T.AnimationMixer;
  private action: T.AnimationAction;
  private glow: {material:T.MeshStandardMaterial; samples:number[]; gain:number}[] = [];
  private fps: number;
  private start = 0;
  private from = 0;
  private duration = 0;
  private beamStarted?: number;
  private specialUntil = -Infinity;

  constructor(model:T.Group) {
    this.mixer = new T.AnimationMixer(model);
    this.action = this.mixer.clipAction(model.animations[0]).play();
    const samples:GlowSamples = model.userData.glowSamples;
    this.fps = samples.fps;
    const copies = new Map<T.Material,T.MeshStandardMaterial>();
    const localMaterial = (material:T.Material) => {
      const values = samples.materials[material.name];
      if (!values || !(material instanceof T.MeshStandardMaterial)) return material;
      let copy = copies.get(material);
      if (!copy) {
        copy = material.clone();
        copies.set(material,copy);
        this.glow.push({material:copy,samples:values,gain:copy.emissiveIntensity/(values[0] || 1)});
      }
      return copy;
    };
    model.traverse(part => {
      if (part instanceof T.Mesh) part.material = Array.isArray(part.material)
        ? part.material.map(localMaterial) : localMaterial(part.material);
    });
  }

  fire(time:number, motion:FireMotion, interval:number) {
    if (motion==="shot" && time<this.specialUntil) return;
    this.start=time;
    this.from=motion==="execute" ? 4.5 : motion==="repel" ? 7 : 0;
    this.duration=motion==="shot" ? interval : 1.35;
    if (motion!=="shot") this.specialUntil=time+this.duration;
  }

  update(time:number, beam:boolean) {
    if (beam) this.beamStarted ??= time;
    else this.beamStarted=undefined;
    const age=time-this.start;
    const pose=this.beamStarted!==undefined ? (time-this.beamStarted)%this.action.getClip().duration
      : age>=0 && age<this.duration ? this.from+age : 0;
    this.action.time=pose;
    this.mixer.update(0);
    for (const {material,samples,gain} of this.glow) {
      const frame=Math.min(samples.length-1,pose*this.fps), i=Math.floor(frame);
      material.emissiveIntensity=gain*T.MathUtils.lerp(samples[i],samples[Math.min(i+1,samples.length-1)],frame-i);
    }
  }

  dispose() {
    this.mixer.stopAllAction();
    for (const {material} of this.glow) material.dispose();
  }
}
