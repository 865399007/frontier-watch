import {
  outline,
  cliffColors,
  cliffDepth,
  groundColors,
  newScenery,
  stonePaving,
} from "./biomes";
import { frontierMotion } from "./frontier-scenery";
import { mission } from "./missions";
import { battlefieldLandmark, landmarkSite } from "./landmark";
import * as T from "three";
import { forestCreek } from "./creek";
import { woodlandLife, inWildlifeClearing } from "./wildlife";
import { forestWind } from "./environment";
import { batch, boulder, beam, box, cyl, flag, pine, rock } from "./art";
import { dist, nodes, path, roads, Point, pt } from "./data";
let seed = 17;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}
function ribbon(g: T.Group, points: Point[], w: number, c: string, y: number) {
  const vertices: number[] = [];
  const edge = points.map((p, i) => {
    const a = points[Math.max(0, i - 1)],
      b = points[Math.min(points.length - 1, i + 1)],
      d = dist(a, b) || 1;
    return [
      pt(p.x - ((b.z - a.z) * w) / d, p.z + ((b.x - a.x) * w) / d),
      pt(p.x + ((b.z - a.z) * w) / d, p.z - ((b.x - a.x) * w) / d),
    ];
  });
  for (let i = 1; i < edge.length; i++)
    for (const p of [
      edge[i - 1][0],
      edge[i][0],
      edge[i][1],
      edge[i - 1][0],
      edge[i][1],
      edge[i - 1][1],
    ])
      vertices.push(p.x, y, p.z);
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  g.add(
    new T.Mesh(
      geo,
      new T.MeshStandardMaterial({ color: c, side: T.DoubleSide }),
    ),
  );
}
export function makeMap() {
  seed = 17;
  const g = new T.Group(),
    trees = new T.Group(),
    num = 48;
  const corners =
    outline() ??
    Array.from({ length: num }, (_, i) => {
      const a = (i * Math.PI * 2) / num,
        k = 0.96 + rand() * 0.055;
      return pt(15 * Math.cos(a) * k, 9.6 * Math.sin(a) * k);
    });
  // Round each bend locally so authored cliff landmarks stay in place.
  const ring = corners.flatMap((p, i) => {
    const before = corners[(i + corners.length - 1) % corners.length];
    const after = corners[(i + 1) % corners.length];
    return [0, 0.25, 0.5, 0.75, 1].map(t => {
      const a = 0.18 * (1 - t) ** 2, b = 0.18 * t ** 2;
      return pt(p.x + a * (before.x - p.x) + b * (after.x - p.x),
        p.z + a * (before.z - p.z) + b * (after.z - p.z));
    });
  });
  const vertices: number[] = [],
    colors: number[] = [];
  function tri(a: number[], b: number[], c: number[], col: string) {
    vertices.push(...a, ...b, ...c);
    const tone = new T.Color(col);
    for (let i = 0; i < 3; i++) colors.push(tone.r, tone.g, tone.b);
  }
  const side = cliffColors;
  const current = ["outpost", "mill"].includes(mission.id)
    ? forestCreek(ring, g, mission.id === "mill")
    : {
        land: [ring],
        rimArcs: [[...ring, ring[0]]],
        model: new T.Group(),
        update: (_t: number) => {},
      };
  for (const piece of current.land) {
    const faces = T.ShapeUtils.triangulateShape(
      piece.map((p) => new T.Vector2(p.x, p.z)),
      [],
    );
    for (const [i, j, k] of faces) {
      const a = piece[i],
        b = piece[j],
        c = piece[k];
      tri([a.x, 0, a.z], [c.x, 0, c.z], [b.x, 0, b.z], mission.grass);
    }
  }
  for (const arc of current.rimArcs)
    for (let i = 0; i < arc.length - 1; i++) {
      const a = arc[i],
        b = arc[i + 1];
      const A = [a.x, 0, a.z],
        B = [b.x, 0, b.z],
        C = [b.x * 0.995, -0.38, b.z * 0.995],
        D = [a.x * 0.995, -0.38, a.z * 0.995];
      tri(
        A,
        B,
        C,
        mission.id === "stones"
          ? "#a29489"
          : mission.id === "beacon"
            ? "#98a6b1"
            : "#85965f",
      );
      tri(
        A,
        C,
        D,
        mission.id === "stones"
          ? "#a29489"
          : mission.id === "beacon"
            ? "#98a6b1"
            : "#83945d",
      );
      const E = [a.x * 0.96, -cliffDepth, a.z * 0.96],
        F = [b.x * 0.96, -cliffDepth, b.z * 0.96];
      const stone = side[Math.floor(i / 18) % side.length];
      tri(D, C, F, stone);
      tri(D, F, E, stone);
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const terrain = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({
      vertexColors: true,
      flatShading: true,
      side: T.DoubleSide,
    }),
  );
  terrain.receiveShadow = true;
  terrain.castShadow = true;
  // Keep the forest layout independent of water rendering.
  seed = mission.seed;
  for (const road of roads) {
    ribbon(g, road.points, 0.87, groundColors[0], 0.04);
    ribbon(g, road.points, 0.77, groundColors[1], 0.052);
    ribbon(g, road.points, 0.6, groundColors[2], 0.058);
  }
  if (roads.length > 1) {
    cyl(g, groundColors[2], path[0].x, .054, path[0].z, .78, .78, .012, 24);
  }
  if (mission.id === "stones") stonePaving(g);
  else
    for (let i = 0; i < 105; i++) {
      const a = path[Math.floor(rand() * path.length)];
      rock(
        g,
        mission.id === "beacon" ? "#a5a9ac" : i % 2 ? "#c4a974" : "#f0d8a8",
        a.x + (rand() - 0.5) * 1.1,
        0.069,
        a.z + (rand() - 0.5) * 1.1,
        0.08 + rand() * 0.09,
        0.018,
        0.07,
      );
    }
  if (mission.id === "mill" || mission.id === "outpost") {
    for (let j = 0; j < 8; j++)
      box(
        g,
        j % 2 ? "#bc925c" : "#cba16a",
        -9.23 + j * 0.21,
        0.14,
        -1.2,
        0.19,
        0.15,
        1.64,
      );
    for (const z of [-2.01, -0.39]) {
      box(g, "#906f45", -8.5, 0.47, z, 1.85, 0.11, 0.12);
      for (const x of [-9.32, -7.74])
        box(g, "#866240", x, 0.34, z, 0.16, 0.7, 0.16);
    }
  }
  const flowers: Point[] = [];
  if (mission.id === "outpost") {
    const clear = (p: Point) =>
      (mission.id === "outpost" || dist(p, landmarkSite) > 2) &&
      nodes.every((n) => dist(p, n) > 1.42) &&
      path.every((n) => dist(p, n) > 1.35);
    for (let i = 0; i < 210; i++) {
      const x = (rand() - 0.5) * 28,
        z = (rand() - 0.5) * 17;
      if (
        (x / 14.2) ** 2 + (z / 9) ** 2 > 0.89 ||
        !clear(pt(x, z)) ||
        Math.hypot(x - 10.8, z + 3) < 2.5 ||
        Math.hypot(x + 11.9, z + 1) < 2
      )
        continue;
      const clearing = inWildlifeClearing(pt(x, z));
      if ((z < -4 || x < -10 || x > 9 || z > 5.7) && rand() > 0.28) {
        const size = (0.57 + rand() * 0.68) * (z > 4 ? 0.78 : 1),
          variant = rand();
        if (
          !clearing &&
          (mission.id === "outpost" ||
            nodes.every((n) => dist(n, pt(x, z)) > 2.35))
        )
          pine(trees, x, z, size, variant);
      } else if (rand() > 0.65) {
        const before = g.children.length;
        for (let k = 0; k < 3; k++)
          boulder(
            g,
            k % 2 ? "#9da697" : "#aeb5a3",
            x + rand() * 0.42,
            0.15,
            z + rand() * 0.4,
            0.26 + rand() * 0.32,
            0.24 + rand() * 0.36,
            0.3,
          );
        if (clearing) g.remove(...g.children.slice(before));
      } else {
        const before = g.children.length;
        rock(g, "#71975a", x, 0.22, z, 0.43, 0.31, 0.38);
        for (let j = 0; j < 3; j++)
          rock(
            g,
            "#eed28a",
            x + rand() * 0.42,
            0.35,
            z + rand() * 0.4,
            0.074,
            0.085,
            0.07,
          );
        if (clearing) g.remove(...g.children.slice(before));
        else flowers.push(pt(x, z));
      }
    }
    for (let i = 0; i < 140; i++) {
      const x = (rand() - 0.5) * 27,
        z = (rand() - 0.5) * 16;
      if ((x / 14) ** 2 + (z / 8.7) ** 2 > 0.94 || !clear(pt(x, z))) continue;
      for (let j = 0; j < 3; j++) {
        const blade = cyl(
          g,
          i % 4 ? "#8fa75f" : "#d4bc6a",
          x + j * 0.065,
          0.09,
          z,
          0,
          0.045,
          0.22 + j * 0.042,
          3,
        );
        blade.rotation.z = (j - 1) * 0.28;
      }
    }
    // Extend the woodland into the newly exposed northern and southern shelves.
    for (const [cx, cz] of [[-10,-10], [-2,-11], [7,-10], [10,9], [4,11], [-2,10]]) {
      for (let i = 0; i < 4; i++) {
        const x = cx + 1.28 * Math.cos(i * 2.4);
        const z = cz + 1.12 * Math.sin(i * 2.4);
        pine(trees, x, z, .72 + .18 * (i % 3), i * .21);
      }
      boulder(g, "#99a18e", cx + 1.5, .18, cz, .62, .43, .51);
    }
    // Sentinel gate, paired turrets, portcullis and pennants.
    const gate = new T.Group();
    gate.position.set(10.75, 0, -3);
    gate.rotation.y = -0.72;
    g.add(gate);
    for (const x of [-1.08, 1.08]) {
      cyl(gate, "#a48d70", x, 0.22, 0, 0.77, 0.89, 0.4);
      cyl(gate, "#e0ccab", x, 1.22, 0, 0.63, 0.74, 1.85);
      cyl(gate, "#bdab8f", x, 2.15, 0, 0.79, 0.67, 0.22);
      cyl(gate, "#597f89", x, 2.8, 0, 0, 0.98, 1.22, 8);
      flag(gate, x, 3.32, 0, "#bd6341");
      box(gate, "#52605a", x, 1.55, 0.61, 0.13, 0.38, 0.04);
    }
    box(gate, "#dbc4a1", 0, 1.73, 0, 2.1, 0.49, 0.85);
    for (let i = -2; i <= 2; i++)
      box(gate, "#c6b394", i * 0.36, 2.07, 0, 0.24, 0.28, 0.82);
    for (const x of [-0.59, 0.59])
      box(gate, "#a58a67", x, 0.76, 0, 0.26, 1.5, 0.79);
    box(gate, "#aa5337", 0, 1.58, 0.45, 0.44, 0.63, 0.04);
    box(gate, "#edc979", 0, 1.61, 0.48, 0.12, 0.24, 0.04);
    for (let i = 0; i < 9; i++) {
      const a = (i * Math.PI) / 8;
      boulder(
        g,
        i % 2 ? "#7a8873" : "#909780",
        -12.1,
        0.25 + Math.sin(a) * 1.56,
        -1 + Math.cos(a) * 1.17,
        0.78,
        0.62,
        0.58,
      );
    }
    boulder(g, "#344b42", -12.45, 0.68, -1, 0.48, 1.06, 1.18);
    for (const [x, z, len] of [
      [-5.8, -5.05, 2.3],
      [0.2, 6.35, 2.7],
      [5.7, -4.65, 1.4],
    ]) {
      if (
        mission.id !== "outpost" &&
        ![0, 0.5, 1].every((t) => clear(pt(x + t * len, z)))
      )
        continue;
      for (let j = 0; j <= 3; j++)
        box(g, "#9a7952", x + (j * len) / 3, 0.37, z, 0.13, 0.72, 0.13);
      for (const y of [0.26, 0.56])
        box(g, "#b99462", x + len / 2, y, z, len, 0.096, 0.1);
    }
    flag(g, -10.4, 0.05, 0.15, "#b96536");
    flag(g, 8.9, 0.05, -1.85, "#b54f39");
  } else newScenery(g);
  const model = batch(g);
  const motion = frontierMotion(mission.id);
  if (motion) model.add(motion.model);
  const landmark = ["mill", "stones", "beacon"].includes(mission.id) ? battlefieldLandmark() : undefined;
  if (landmark) model.add(landmark.model);
  const wind = trees.children.length ? forestWind(trees) : undefined;
  if (wind) model.add(wind.model);
  const wildlife = mission.id === "outpost" ? woodlandLife(flowers) : undefined;
  if (wildlife) model.add(wildlife.model);
  model.add(terrain, current.model);
  return {
    rim: ring,
    model,
    update(time: number) {
      motion?.update(time);
      landmark?.update(time);
      wind?.update(time);
      current.update(time);
      wildlife?.update(time);
    },
  };
}
