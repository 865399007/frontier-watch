import * as T from "three";
import { batch, box, beam, cyl, rock } from "./art";
import { mission as activeMission } from "./missions";
import { pt } from "./data";

export const landmarkPosition = (mission=activeMission)=>
  mission.id === "mill"
    ? pt(-11, -4.3)
    : mission.id === "stones"
      ? pt(-0.1, -2.2)
      : pt(5.7, -4.6);
export function battlefieldLandmark(mission=activeMission) {
  const g = new T.Group(),
    moving = new T.Group(),
    site = landmarkPosition(mission);
  if (mission.id === "mill") {
    box(g, "#cbbb95", 0, 0.55, 0, 1.65, 1.1, 1.32);
    for (const x of [-0.7, 0.7])
      box(g, "#886241", x, 0.68, 0.68, 0.12, 1.35, 0.12);
    for (const side of [-1, 1]) {
      const roof = box(g, "#a26642", 0, 1.42, side * 0.39, 1.98, 0.15, 0.99);
      roof.rotation.x = side * 0.52;
    }
    box(g, "#654c37", 0.24, 0.39, 0.681, 0.41, 0.76, 0.04);
    for (const x of [-0.38, 0.49])
      box(g, "#617e79", x, 0.86, 0.69, 0.22, 0.27, 0.04);
    for (let j = 0; j < 10; j++) {
      const a = (j * Math.PI) / 5,
        b = a + Math.PI / 5;
      for (const x of [-0.15, 0.15]) {
        beam(
          moving,
          "#6e5139",
          [x, 0.72 * Math.sin(a), 0.72 * Math.cos(a)],
          [x, 0.72 * Math.sin(b), 0.72 * Math.cos(b)],
          0.085,
        );
        if (j % 2 === 0)
          beam(
            moving,
            "#98724b",
            [x, 0, 0],
            [x, 0.72 * Math.sin(a), 0.72 * Math.cos(a)],
            0.07,
          );
      }
      const paddle = box(
        moving,
        "#bd9059",
        0,
        0.72 * Math.sin(a),
        0.72 * Math.cos(a),
        0.48,
        0.11,
        0.2,
      );
      paddle.rotation.x = -a;
    }
  } else if (mission.id === "stones") {
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3,
        x = Math.cos(a) * 0.79,
        z = Math.sin(a) * 0.79,
        h = i === 2 ? 0.45 : 1.05 + (i % 2) * 0.16;
      box(g, "#a09d80", x, 0.11, z, 0.53, 0.22, 0.48);
      const pillar = box(g, "#c5c5a5", x, 0.2 + h / 2, z, 0.34, h, 0.33);
      pillar.rotation.y = a;
      if (i !== 2) cyl(g, "#8f9b78", x, h + 0.25, z, 0.27, 0.28, 0.13, 5);
    }
    beam(g, "#bac0a0", [0.79, 1.39, 0], [0.395, 1.46, 0.685], 0.29);
    rock(g, "#849b74", -0.44, 0.14, -0.58, 0.43, 0.23, 0.24);
  } else if (mission.id === "beacon") {
    for (const x of [-0.46, 0.46])
      for (const z of [-0.46, 0.46]) {
        beam(g, "#78573d", [x * 1.35, 0, z * 1.35], [x, 1.55, z], 0.17);
      }
    for (const z of [-0.5, 0.5]) {
      beam(g, "#a17c52", [-0.55, 0.32, z], [0.48, 1.29, z], 0.11);
      beam(g, "#a17c52", [0.55, 0.32, z], [-0.48, 1.29, z], 0.11);
    }
    box(g, "#ac8254", 0, 1.47, 0, 1.48, 0.18, 1.48);
    cyl(g, "#605c51", 0, 1.69, 0, 0.67, 0.45, 0.35);
    rock(moving, "#de763d", 0, 0.36, 0, 0.43, 0.6, 0.4);
    rock(moving, "#ffd278", 0.12, 0.25, 0.15, 0.25, 0.46, 0.22);
    for (const x of [-0.8, -0.5, -0.25])
      box(g, "#968b73", x, 0.12, 1, 0.23, 0.24, 0.6);
  }
  const model = batch(g),
    animated = moving.children.length ? batch(moving) : moving;
  model.add(animated);
  model.position.set(site.x, 0, site.z);
  if (mission.id === "mill") animated.position.set(1.04, 0.59, 0);
  if (mission.id === "beacon") animated.position.y = 1.88;
  return {
    model,
    update(t: number) {
      if (mission.id === "mill") animated.rotation.x = t * 0.48;
      else if (mission.id === "beacon")
        animated.scale.y =
          1 + 0.14 * Math.sin(t * 6) + 0.07 * Math.sin(t * 9.2);
    },
  };
}
