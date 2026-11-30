import * as T from "three";
import { batch, rock, cyl } from "./art";
import { Point, pt, dist } from "./data";

const clearings = [pt(-2.1, 6.65), pt(7.4, 3.85)];
export const inWildlifeClearing = (p: Point) =>
  clearings.some((c) => dist(p, c) < 1.45);

function butterflyWing(side: number, color: string) {
  const shapes = new T.Group();
  const upper = rock(shapes, color, 0.21 * side, 0, 0.11, 0.25, 0.045, 0.21);
  upper.rotation.y = -0.34 * side;
  rock(shapes, color, 0.14 * side, 0, -0.13, 0.17, 0.039, 0.14);
  rock(shapes, "#efd186", 0.28 * side, 0.028, 0.13, 0.09, 0.021, 0.069);
  return batch(shapes);
}
function butterfly(color: string) {
  const body = new T.Group();
  rock(body, "#605046", 0, 0, 0, 0.048, 0.055, 0.2);
  const model = batch(body),
    left = butterflyWing(-1, color),
    right = butterflyWing(1, color);
  model.add(left, right);
  model.scale.setScalar(0.42);
  return {
    model,
    flap(angle: number) {
      left.rotation.z = -angle;
      right.rotation.z = angle;
    },
  };
}

function mammal(fox: boolean) {
  const fur = fox ? "#bd693a" : "#e9d7af",
    light = fox ? "#f0d2a3" : "#fff0cf";
  const body = new T.Group(),
    headParts = new T.Group(),
    tailParts = new T.Group();
  rock(body, fur, 0, 0.3, 0, fox ? 0.25 : 0.3, 0.3, fox ? 0.55 : 0.38);
  for (const side of [-1, 1]) {
    rock(body, fur, side * 0.18, 0.2, -0.17, 0.16, 0.22, 0.2);
    rock(
      body,
      fox ? "#694538" : light,
      side * 0.17,
      0.087,
      0.24,
      0.098,
      0.09,
      0.16,
    );
    rock(headParts, "#403830", side * 0.137, 0.055, 0.147, 0.038, 0.046, 0.035);
    if (fox) cyl(headParts, fur, side * 0.13, 0.22, -0.04, 0, 0.113, 0.29, 3);
    else {
      const ear = rock(
        headParts,
        fur,
        side * 0.118,
        0.32,
        -0.03,
        0.084,
        0.28,
        0.074,
      );
      ear.rotation.z = -side * 0.19;
      const inner = rock(
        headParts,
        "#d89f91",
        side * 0.135,
        0.34,
        0.025,
        0.043,
        0.186,
        0.032,
      );
      inner.rotation.z = -side * 0.19;
    }
  }
  rock(headParts, fur, 0, 0, 0, 0.23, 0.215, 0.22);
  rock(headParts, light, 0, -0.07, 0.17, 0.15, 0.11, fox ? 0.22 : 0.11);
  rock(headParts, "#584236", 0, -0.045, fox ? 0.34 : 0.26, 0.052, 0.04, 0.048);
  if (fox) {
    const brush = rock(tailParts, fur, 0, 0.1, -0.26, 0.19, 0.17, 0.43);
    brush.rotation.x = 0.24;
    rock(tailParts, light, 0, 0.185, -0.58, 0.13, 0.12, 0.2);
  } else rock(tailParts, light, 0, 0.055, -0.05, 0.15, 0.15, 0.15);
  const model = batch(body),
    head = batch(headParts),
    tail = batch(tailParts);
  head.position.set(0, fox ? 0.53 : 0.57, fox ? 0.37 : 0.24);
  tail.position.set(0, 0.32, fox ? -0.42 : -0.32);
  model.add(head, tail);
  return { model, head, tail };
}

export function woodlandLife(flowers: Point[]) {
  const model = new T.Group();
  const rabbits = [mammal(false), mammal(false)],
    fox = mammal(true);
  rabbits[0].model.scale.setScalar(0.6);
  rabbits[1].model.scale.setScalar(0.46);
  fox.model.scale.setScalar(0.6);
  const perches: Point[] = [];
  for (const p of flowers) {
    if (p.z > -3 && perches.every((q) => dist(p, q) > 3.6)) perches.push(p);
    if (perches.length === 4) break;
  }
  const butterflies = perches.map((_, i) =>
    butterfly(["#c77b38", "#b785c1", "#e2b448", "#79a9c0"][i]),
  );
  for (const animal of [...rabbits, fox, ...butterflies])
    model.add(animal.model);
  function update(time: number) {
    rabbits.forEach((rabbit, i) => {
      const t = (time + i * 2.4) % 10,
        leg = t < 5 ? 0 : 1,
        local = t - leg * 5;
      const progress = Math.min(1, local / 1.5),
        jump = Math.abs(Math.sin(progress * 2 * Math.PI));
      const f = leg ? 1 - progress : progress;
      rabbit.model.position.set(
        clearings[0].x + (f - 0.5) * 1.18 + i * 0.46,
        0.015 + 0.18 * jump,
        clearings[0].z + i * 0.51 + f * 0.23,
      );
      rabbit.model.rotation.y =
        (leg ? -1.76 : 1.38) + 0.12 * Math.sin(time + i);
      rabbit.model.rotation.x = -0.15 * Math.sin(progress * 4 * Math.PI);
      rabbit.head.rotation.y =
        progress === 1 ? 0.47 * Math.sin(2 * time + i) : 0;
      rabbit.head.rotation.x = 0.12 * Math.sin(time * 2.1 + i);
    });
    const t = time % 14,
      walk = Math.min(1, (t % 7) / 2.8),
      out = t < 7 ? walk : 1 - walk;
    fox.model.position.set(
      clearings[1].x + 0.55 * out,
      0.015 + 0.042 * Math.abs(Math.sin(walk * 4 * Math.PI)),
      clearings[1].z + 0.94 * out,
    );
    fox.model.rotation.y = t < 7 ? 0.53 : 0.53 + Math.PI;
    fox.head.rotation.y = walk === 1 ? 0.55 * Math.sin(time * 1.5) : 0;
    fox.tail.rotation.y = 0.35 * Math.sin(time * 2.6);
    butterflies.forEach((b, i) => {
      const t = time * 1.8 + i * 1.67,
        p = perches[i];
      b.model.position.set(
        p.x + 0.48 * Math.sin(t),
        0.79 + 0.18 * Math.sin(t * 1.4),
        p.z + 0.32 * Math.sin(2 * t),
      );
      b.model.rotation.y = Math.atan2(
        0.48 * Math.cos(t),
        0.64 * Math.cos(2 * t),
      );
      b.flap(0.66 + 0.62 * Math.sin(time * 15.3 + i));
    });
  }
  update(0);
  return { model, update };
}
