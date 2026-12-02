import * as T from "three";
import { effectLifetime } from "./game";
import type { AttackCue, ImpactCue, Strike } from "./game";
import type { Branch, Point } from "./data";

const style: Record<Strike, { color: string; force: number }> = {
  arrow: { color: "#ffe8a1", force: 0.5 },
  mage: { color: "#ddb0ff", force: 0.72 },
  cannon: { color: "#ffbd69", force: 1.18 },
  melee: { color: "#fff0bb", force: 0.61 },
  claw: { color: "#e8a787", force: 0.55 },
  shield: { color: "#a4efff", force: 0.94 },
  blast: { color: "#ffae69", force: 1.35 },
};
const attackPalette = {
  arrow: ["#d5ac65","#a8d98c","#ffdc72","#9ae7a0","#ffe5a0"],
  mage: ["#bc89dc","#a9a4ff","#eca8fa","#ff924a","#ffe5a1"],
  cannon: ["#6e6356","#df9d58","#ff9952","#ffb14e","#f8d586"],
  melee: ["#fff0bb","#c0dcde","#e9c881","#a4ebe5","#f3aa75"],
};
export function attackColor(kind: Strike, level: number, branch?: Branch) {
  if(kind !== "arrow" && kind !== "mage" && kind !== "cannon" && kind !== "melee") return style[kind].color;
  return attackPalette[kind][branch === undefined ? level-1 : 3+branch];
}
type Contact = ImpactCue & {
  age: number;
  force: number;
  dx: number;
  dz: number;
  lane: number;
  seed: number;
};
const swingDuration = 0.19;
const sparkDuration = 0.21;
type Swing = AttackCue & { age: number };
export const unitScale = 0.85;
const height = (type: string) =>
  type === "bat"
    ? 1.05 + 0.6 * unitScale
    : type === "king"
      ? 2.0 * unitScale
      : type === "stone"
        ? 1.25 * unitScale
        : 0.75 * unitScale;

export class CombatFeedback {
  private canvas = document.createElement("canvas");
  private ctx = this.canvas.getContext("2d")!;
  private hits: Contact[] = [];
  private swings: Swing[] = [];
  private recent = new Map<number, Contact>();
  private clock = 0;
  private serial = 0;
  private stop = 0;
  private lastStop = -1;
  private shake = 0;
  private shakeAge = 1;
  private width = 1;
  private screenHeight = 1;
  private ratio = 1;
  private labelScale = 1;
  private projected = new T.Vector3();
  private camera: T.OrthographicCamera;
  constructor(host: HTMLElement, camera: T.OrthographicCamera) {
    this.camera = camera;
    this.canvas.className = "combat-layer";
    this.canvas.setAttribute("aria-hidden", "true");
    host.append(this.canvas);
  }
  resize(w: number, h: number, dpr: number) {
    this.width = w;
    this.screenHeight = h;
    this.ratio = dpr;
    this.labelScale = T.MathUtils.clamp(Math.min(w, h) / 480, 0.8, 1.15);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
  }
  reset() {
    this.hits.length = this.swings.length = 0;
    this.recent.clear();
    this.stop = this.shake = 0;
    this.lastStop = -1;
    this.clock = 0;
    this.shakeAge = 1;
  }
  attack(cue: AttackCue) {
    if (this.swings.length >= 96) this.swings.shift();
    this.swings.push({ ...cue, age: 0 });
  }
  impact(cue: ImpactCue) {
    const force = style[cue.kind].force,
      dx = cue.p.x - cue.source.x,
      dz = cue.p.z - cue.source.z,
      len = Math.hypot(dx, dz);
    const seed = this.serial++,
      h: Contact = {
        ...cue,
        force,
        age: 0,
        dx: len > 0.01 ? dx / len : -Math.sin(cue.facing),
        dz: len > 0.01 ? dz / len : -Math.cos(cue.facing),
        lane: ((seed % 5) - 2) * 5,
        seed,
      };
    if (this.hits.length >= 160) this.hits.shift();
    this.hits.push(h);
    this.recent.set(cue.id, h);
    // A volley gets one pause. A heavy impact can strengthen that same contact.
    const hold = 0.015 + force * 0.033;
    if (this.clock - this.lastStop > 0.21 || this.clock === this.lastStop) {
      this.stop = Math.max(this.stop, hold);
      this.lastStop = this.clock;
    }
    const power = force * force * 1.5;
    if (this.shakeAge > 0.12 || power >= this.shake) {
      this.shake = power;
      this.shakeAge = 0;
    }
  }
  get holding() {
    return this.stop > 0;
  }
  advance(real: number) {
    const held = Math.min(real, this.stop);
    this.stop -= held;
    this.clock += real;
    this.shakeAge += real;
    // Let text use real presentation time, even at 2× battle speed.
    for (const h of this.hits) h.age += real;
    for (const s of this.swings) s.age += real;
    this.hits = this.hits.filter((h) => h.age < 0.91);
    this.swings = this.swings.filter((s) => s.age < swingDuration);
    for (const [id, h] of this.recent) if (h.age > 0.31) this.recent.delete(id);
    return real - held;
  }
  contact(id: number) {
    return this.recent.get(id);
  }
  deathPoses() {
    return this.recent.values();
  }
  pose(m: T.Object3D, h: Contact | undefined) {
    m.scale.setScalar(unitScale);
    m.rotation.z = 0;
    if (!h) return;
    const t = h.age,
      force = h.force,
      mass = h.type === "king" ? 0.54 : h.type === "stone" ? 0.74 : 1;
    const recoil =
      t < 0.068
        ? 0.27 + 0.73 * Math.sin(((t / 0.068) * Math.PI) / 2)
        : Math.cos((t - 0.068) * 21) * Math.exp(-(t - 0.068) * 17);
    const displacement = recoil * 0.28 * force * mass;
    m.position.x += h.dx * displacement;
    m.position.z += h.dz * displacement;
    const compression =
      t < 0.045 ? 1 : Math.cos((t - 0.045) * 29) * Math.exp(-(t - 0.045) * 17);
    const y = 1 - 0.31 * force * mass * compression,
      wide = 1 / Math.sqrt(y);
    m.scale.set(wide, y, wide).multiplyScalar(unitScale);
    m.rotation.z =
      -0.14 *
      force *
      recoil *
      (h.dx * Math.cos(h.facing) - h.dz * Math.sin(h.facing));
    if (h.lethal)
      m.scale.multiplyScalar(
        Math.max(0.001, 1 - Math.max(0, t - 0.075) / 0.14),
      );
  }
  shakeCamera() {
    const duration = 0.12;
    if (this.shakeAge >= duration) {
      if (this.camera.view?.enabled) this.camera.clearViewOffset();
      return;
    }
    const a = this.shake * (1 - this.shakeAge / duration) ** 2,
      t = this.shakeAge;
    this.camera.setViewOffset(
      this.width,
      this.screenHeight,
      Math.cos(t * 130) * a,
      Math.sin(t * 154 + 0.7) * a * 0.68,
      this.width,
      this.screenHeight,
    );
  }
  private pixel(p: Point, y: number) {
    const v = this.projected.set(p.x, y, p.z).project(this.camera);
    return {
      x: (v.x + 1) * this.width * 0.5,
      y: (1 - v.y) * this.screenHeight * 0.5,
    };
  }
  draw(effects: readonly import("./game").Effect[]) {
    const ctx = this.ctx;
    ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    ctx.clearRect(0, 0, this.width, this.screenHeight);
    for (const fx of effects) {
      if (!["heal", "shield", "burst", "blast"].includes(fx.type)) continue;
      const t = fx.age / effectLifetime;
      const p = this.pixel(fx.p, 0.18);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(this.labelScale, this.labelScale);
      ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, t)) * 0.85;
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3 + fx.p.x;
        const radius = 5 + 14 * t;
        const x = Math.cos(a) * radius, y = Math.sin(a) * radius * 0.5;
        if (fx.type === "heal") {
          ctx.fillStyle = i % 2 ? "#a6ecab" : "#e3ffd7";
          const lift = y - (9 + i % 3 * 4) * t;
          ctx.fillRect(x - 3, lift - 1, 6, 2);
          ctx.fillRect(x - 1, lift - 3, 2, 6);
        } else if (fx.type === "shield") {
          ctx.strokeStyle = "#c1f4ff";
          ctx.beginPath();
          ctx.moveTo(x - 3, y - 6);
          ctx.lineTo(x - 2, y - 1);
          ctx.lineTo(x, y + 1);
          ctx.lineTo(x + 2, y - 1);
          ctx.lineTo(x + 3, y - 6);
          ctx.closePath();
          ctx.stroke();
        } else {
          ctx.fillStyle = "rgba(99,83,65,.45)";
          ctx.beginPath();
          ctx.arc(x, y - 9*t, 2 + 4*t, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = i % 2 ? "#ffbb60" : "#fff0af";
          ctx.fillRect(1.4*x, y - 14*Math.sin(Math.PI*t), 2.5, 2.5);
        }
      }
      ctx.restore();
    }
    for (const s of this.swings) {
      const t = s.age / swingDuration,
        unitAttack = s.kind === "melee" || s.kind === "claw" || s.kind === "shield",
        p = this.pixel(s.source, s.height * (unitAttack ? unitScale : 1)),
        q = this.pixel(s.target, 0.7 * unitScale);
      const angle = Math.atan2(q.y - p.y, q.x - p.x);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(angle);
      ctx.globalAlpha = 1 - t;
      const tier = s.level ?? 1;
      const color = tier > 1 ? attackColor(s.kind,tier,s.branch) : style[s.kind].color;
      ctx.strokeStyle = ctx.fillStyle = color;
      if(s.lightning){
        const length=Math.hypot(p.x-q.x,p.y-q.y);
        ctx.strokeStyle="#b9f7ff";
        ctx.lineWidth=1.3+2*(1-t);
        ctx.beginPath();
        ctx.moveTo(0,0);
        for(let j=1;j<6;j++)ctx.lineTo(length*j/6,(j%2?1:-1)*Math.min(4,length*.06));
        ctx.lineTo(length,0);
        ctx.stroke();
      } else if (unitAttack) {
        ctx.lineWidth = 3 * (1 - t) + 1;
        ctx.beginPath();
        if (s.kind === "melee" && s.branch === 0) {
          ctx.moveTo(-3, 0);ctx.lineTo(15 + 7*t, 0);
        } else {
          ctx.arc(0, 0, 6 + t * 11, -1.25 + t, 1.0 + t);
          if(tier >= 2) {
            ctx.moveTo(0,-5);
            ctx.arc(0,0,5+t*6,-Math.PI/2,0.9+t);
          }
        }
        ctx.stroke();
      } else if (s.kind === "mage") {
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 3 + 9 * t, 0, 2 * Math.PI);
        ctx.stroke();
      } else {
        const size = (s.kind === "arrow" ? 9 : 18) * (1 - t);
        ctx.beginPath();
        ctx.moveTo(-2, -3);
        ctx.lineTo(size, 0);
        ctx.lineTo(-2, 3);
        ctx.fill();
      }
      ctx.restore();
    }
    for (const h of this.hits) {
      const p = this.pixel(h.p, height(h.type)),
        t = h.age,
        color = (h.level ?? 1) > 1 ? attackColor(h.kind, h.level ?? 1, h.branch) : style[h.kind].color;
      if (t < sparkDuration) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = 1 - t / sparkDuration;
        ctx.fillStyle = color;
        const tier = h.level ?? 1;
        if (tier >= 2) {
          const radius = (4 + 13 * t/sparkDuration) * this.labelScale;
          ctx.strokeStyle = color;
          ctx.lineWidth = tier >= 3 ? 2 : 1;
          ctx.beginPath();
          if (h.kind === "mage") {
            const sides = h.branch === 0 ? 6 : 4;
            for(let i=0;i<=sides;i++) {
              const a=i*2*Math.PI/sides+t*4;
              if (i===0) ctx.moveTo(radius*Math.cos(a),radius*Math.sin(a));
              else ctx.lineTo(radius*Math.cos(a),radius*Math.sin(a));
            }
          } else if(h.kind === "arrow" || h.kind === "melee") {
            ctx.moveTo(-radius,-radius*.7);ctx.lineTo(radius,radius*.7);
            if(tier>=3){ctx.moveTo(radius,-radius*.7);ctx.lineTo(-radius,radius*.7);}
          } else {
            ctx.ellipse(0,0,radius*1.25,radius*.55,0,0,Math.PI*2);
            if(tier>=3){ctx.moveTo(radius*.7,0);ctx.ellipse(0,0,radius*.7,radius*.3,0,0,Math.PI*2);}
          }
          ctx.stroke();
        }
        const arms = (h.force >= 1 ? 9 : 6) + tier - 1;
        for (let i = 0; i < arms; i++) {
          const a = (i * Math.PI * 2) / arms + h.seed * 0.87;
          const inner = 2 + (t / sparkDuration) * 12 * h.force,
            outer = inner + (1 - t / sparkDuration) * (6 + (i % 3) * 3) * h.force;
          ctx.save();
          ctx.rotate(a);
          ctx.beginPath();
          ctx.moveTo(inner, -1.8);
          ctx.lineTo(outer, 0);
          ctx.lineTo(inner, 1.8);
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }
      const rise = Math.max(0, (t - 0.1) / 0.81),
        travel = 1 - (1 - rise) ** 3;
      const scale =
        t < 0.045
          ? 0.75 + (0.40 * t) / 0.045
          : t < 0.1
            ? 1.15 - (0.15 * (t - 0.045)) / 0.055
            : 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(this.labelScale, this.labelScale);
      ctx.translate(h.lane * (0.45 + travel), -4 - 18 * travel);
      ctx.scale(scale, scale);
      ctx.globalAlpha = Math.min(1, Math.max(0, (0.91 - t) / 0.24));
      ctx.font = "bold " + (h.force >= 1 ? 14 : 12) + "px Georgia,serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#392c29";
      ctx.fillStyle = color;
      const label = String(Math.round(h.amount));
      ctx.strokeText(label, 0, 0);
      ctx.fillText(label, 0, 0);
      ctx.restore();
    }
  }
}
