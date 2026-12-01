import * as T from "three";
import { ConvexGeometry } from "three/examples/jsm/geometries/ConvexGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { TowerId } from "./data";
const mats = new Map<string, T.MeshStandardMaterial>(),
  geos = new Map<string, T.BufferGeometry>();
function mat(c: string) {
  if (!mats.has(c))
    mats.set(
      c,
      new T.MeshStandardMaterial({
        color: c,
        flatShading: false,
        roughness: 0.96,
      }),
    );
  return mats.get(c)!;
}
function shape(
  key: string,
  make: () => T.BufferGeometry,
  c: string,
  x: number,
  y: number,
  z: number,
  sx: number,
  sy: number,
  sz: number,
  g: T.Object3D,
) {
  if (!geos.has(key)) geos.set(key, make());
  const m = new T.Mesh(geos.get(key), mat(c));
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  g.add(m);
  return m;
}
export const box = (
  g: T.Object3D,
  c: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
) => shape("box", () => new T.BoxGeometry(), c, x, y, z, w, h, d, g);
export const rock = (
  g: T.Object3D,
  c: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
) =>
  shape("rock", () => new T.IcosahedronGeometry(1, 2), c, x, y, z, w, h, d, g);
// Broad fracture planes and clipped corners for exposed stone.
export function boulder(g: T.Object3D, color: string, x: number, y: number,
  z: number, width: number, height: number, depth: number) {
  const stone = shape("fractured-stone", () => {
    const corners = [
      [-0.85,-0.68,-0.52], [0.45,-0.82,-0.76], [0.9,-0.51,0.32],
      [0.32,-0.75,0.9], [-0.72,-0.71,0.7], [-1,0.13,0.35],
      [-0.74,0.72,-0.6], [0.46,0.93,-0.53], [0.96,0.18,-0.39],
      [0.76,0.57,0.61], [-0.18,0.65,0.89],
    ];
    return new ConvexGeometry(corners.map(([a,b,c]) => new T.Vector3(a,b,c)));
  }, color, x, y, z, width, height, depth, g);
  stone.rotation.y = Math.sin(x * 13 + z * 7) * Math.PI;
  return stone;
}
export const cyl = (
  g: T.Object3D,
  c: string,
  x: number,
  y: number,
  z: number,
  rt: number,
  rb: number,
  h: number,
  n = 8,
) =>
  shape(
    "c" + [rt, rb, h, n],
    () => new T.CylinderGeometry(rt, rb, h, n >= 8 ? Math.max(n, 24) : n),
    c,
    x,
    y,
    z,
    1,
    1,
    1,
    g,
  );
export function beam(
  g: T.Object3D,
  c: string,
  a: number[],
  b: number[],
  w: number,
) {
  const v = new T.Vector3(...b).sub(new T.Vector3(...a)),
    m = box(
      g,
      c,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      w,
      v.length(),
      w,
    );
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize());
  return m;
}
export function flag(
  g: T.Object3D,
  x: number,
  y: number,
  z: number,
  col = "#c3653a",
) {
  cyl(g, "#815737", x, y + 0.68, z, 0.045, 0.06, 1.36);
  rock(g, "#f5c970", x, y + 1.39, z, 0.09, 0.12, 0.09);
  const f = box(g, col, x + 0.32, y + 1.12, z, 0.62, 0.34, 0.046);
  f.rotation.z = -0.12;
  box(g, "#ffe8a5", x + 0.16, y + 1.13, z + 0.028, 0.07, 0.22, 0.015);
}
export function pine(
  g: T.Object3D,
  x: number,
  z: number,
  s: number,
  t: number,
) {
  const o = new T.Group();
  o.position.set(x, 0, z);
  o.scale.setScalar(s);
  o.rotation.y = t * 8;
  g.add(o);
  cyl(o, "#74533c", 0, 0.4, 0, 0.14, 0.19, 0.8, 5);
  const colors =
    t > 0.6
      ? ["#356a54", "#50875e", "#78a064"]
      : t > 0.27
        ? ["#245b4b", "#39775a", "#569065"]
        : ["#225645", "#346d51", "#4a855e"];
  for (let i = 0; i < 3; i++) {
    const radius = 1.03 - i * 0.23;
    const a = shape("fir-branches", () => {
      const profile = [[0.02,-0.48],[0.70,-0.46],[0.95,-0.38],[1,-0.29],
        [0.86,-0.14],[0.62,0.12],[0.35,0.40],[0.16,0.60],[0.015,0.74]];
      const crown = new T.LatheGeometry(profile.map(([r,y]) => new T.Vector2(r,y)), 32);
      const points = crown.attributes.position;
      for (let j = 0; j < points.count; j++) {
        const x = points.getX(j), y = points.getY(j), z = points.getZ(j);
        const angle = Math.atan2(z,x);
        const branch = Math.cos(7 * angle + y) * Math.hypot(x,z);
        points.setXYZ(j, x * (1 + 0.08 * branch), y - 0.12 * branch, z * (1 + 0.08 * branch));
      }
      crown.computeVertexNormals();
      return crown;
    }, colors[i], 0, 1.04 + i * 0.53, 0, radius, 1.15 - i * 0.07, radius, o);
    a.rotation.y = i * 0.42;
  }
}
export function towerModel(type: TowerId, level = 1) {
  const g = new T.Group(),
    stone = "#d6c5a1",
    rim = "#a38c69",
    wood = "#885c3d",
    timber = "#b27b48";
  cyl(g, rim, 0, 0.15, 0, 0.95, 1, 0.3, 8);
  cyl(g, stone, 0, 0.33, 0, 0.86, 0.95, 0.17, 8);
  if (type === "arrow") {
    for (const x of [-0.46, 0.46])
      for (const z of [-0.46, 0.46]) box(g, wood, x, 1, z, 0.2, 1.5, 0.2);
    beam(g, timber, [-0.5, 0.52, 0.5], [0.5, 1.52, 0.5], 0.12);
    beam(g, timber, [0.5, 0.52, 0.5], [-0.5, 1.52, 0.5], 0.12);
    box(g, timber, 0, 1.59, 0, 1.45, 0.23, 1.45);
    for (const x of [-0.53, 0.53])
      for (const z of [-0.53, 0.53]) box(g, wood, x, 1.99, z, 0.12, 0.75, 0.12);
    for (const side of [-1, 1]) {
      box(g, timber, side * 0.57, 1.87, 0, 0.09, 0.09, 1.16);
      beam(g, wood, [side * 0.46, 1.25, 0], [side * 0.69, 1.51, 0], 0.11);
    }
    box(g, timber, 0, 1.88, 0.56, 1.18, 0.08, 0.08);
    const roof = cyl(g, "#447b58", 0, 2.54, 0, 0, 1.16, 0.83, 4);
    roof.rotation.y = Math.PI / 4;
    box(g, wood, 0, 1.9, 0, 0.35, 0.48, 0.32);
    rock(g, "#edc695", 0, 2.17, 0.06, 0.23, 0.25, 0.22);
  }
  if (type === "barracks") {
    box(g, stone, 0, 0.85, 0, 1.47, 1, 1.22);
    box(g, "#483c32", 0, 0.7, 0.63, 0.49, 0.65, 0.04);
    for (const x of [-0.62, 0.62]) box(g, wood, x, 0.85, 0.63, 0.14, 0.9, 0.12);
    const roof = cyl(g, "#447f90", 0, 1.7, 0, 0, 1.38, 0.82, 4);
    roof.scale.z = 0.91;
    roof.rotation.y = Math.PI / 4;
    for (const side of [-1, 1]) {
      box(g, wood, side * 0.74, 0.94, 0, 0.04, 0.39, 0.4);
      box(g, timber, side * 0.77, 0.94, 0, 0.05, 0.43, 0.055);
    }
    box(g, rim, 0, 0.47, 0.73, 0.65, 0.12, 0.32);
    flag(g, 0.73, 0.57, 0.42, "#4d94ac");
    box(g, "#c8a65b", 0, 1.14, 0.69, 0.6, 0.13, 0.08);
  }
  if (type === "mage") {
    cyl(g, "#9a8da7", 0, 1, 0, 0.51, 0.76, 1.25, 7);
    cyl(g, "#cfbc9d", 0, 1.7, 0, 0.78, 0.55, 0.22, 7);
    for (let i = 0; i < 4; i++) {
      const x = Math.sin(i * 1.57) * 0.57,
        z = Math.cos(i * 1.57) * 0.57;
      beam(g, "#d5b96c", [x, 1.75, z], [x * 1.22, 2.25, z * 1.22], 0.13);
    }
    cyl(g, "#b36de0", 0, 2.19, 0, 0.55, 0.24, 0.76, 6);
    cyl(g, "#d29cf0", 0, 2.83, 0, 0.015, 0.55, 0.52, 6);
    cyl(g, "#bfa16d", 0, 1.25, 0, 0.63, 0.65, 0.09, 7);
    rock(g, "#e1b0ff", -0.1, 2.47, 0.26, 0.18, 0.36, 0.16);
    box(g, "#675081", 0, 1, 0.6, 0.25, 0.54, 0.05);
  }
  if (type === "cannon") {
    cyl(g, "#ad9680", 0, 0.85, 0, 0.69, 0.85, 0.95, 8);
    cyl(g, "#cbad71", 0, 1.4, 0, 0.71, 0.78, 0.17, 8);
    const barrel = new T.Group();
    barrel.position.set(0, 1.52, 0);
    barrel.rotation.x = 0.93;
    g.add(barrel);
    cyl(barrel, "#425458", 0, 0.27, 0, 0.38, 0.46, 1.45, 10);
    cyl(barrel, "#97794e", 0, 0.12, 0, 0.46, 0.48, 0.12, 10);
    for (const side of [-1, 1]) {
      const hinge = cyl(g, "#bd9c63", side * 0.48, 1.54, 0, 0.18, 0.18, 0.14, 8);
      hinge.rotation.z = Math.PI / 2;
    }
    cyl(barrel, "#bb9159", 0, 0.88, 0, 0.44, 0.44, 0.18, 10);
    cyl(barrel, "#243a3e", 0, 0.981, 0, 0.3, 0.3, 0.022, 10);
  }
  if (level > 1) flag(g, -0.73, 1, 0, "#dca743");
  if (level > 2) flag(g, 0.72, 1, 0, "#c04d38");
  return g;
}
export function knight(hero = true) {
  const g = new T.Group();
  for (const x of [-0.16, 0.16]) box(g, "#464d4d", x, 0.22, 0, 0.22, 0.4, 0.24);
  box(g, hero ? "#375676" : "#39706c", 0, 0.63, 0, 0.6, 0.55, 0.4);
  box(g, "#d5a850", 0, 0.48, 0.02, 0.63, 0.12, 0.43);
  rock(g, "#e8bb8b", 0, 1.06, 0.03, 0.36, 0.36, 0.3);
  cyl(g, "#aabec1", 0, 1.25, 0, 0.24, 0.37, 0.29, 8);
  box(g, "#485c64", 0, 1.12, 0.29, 0.44, 0.083, 0.03);
  box(g, "#d7d8c8", 0, 1.11, 0.31, 0.09, 0.18, 0.04);
  rock(g, hero ? "#c4553c" : "#438183", 0, 1.49, -0.04, 0.13, 0.3, 0.28);
  for (const x of [-0.34, 0.34])
    rock(g, "#c0c9bd", x, 0.82, 0, 0.22, 0.18, 0.24);
  const shield = cyl(g, "#dab46b", -0.38, 0.64, 0.27, 0.3, 0.24, 0.17, 5);
  shield.rotation.x = Math.PI / 2;
  box(g, "#416f8b", -0.38, 0.66, 0.38, 0.29, 0.28, 0.04);
  box(g, "#eee3a8", -0.38, 0.66, 0.41, 0.07, 0.22, 0.02);
  beam(g, "#dce0cc", [0.43, 0.57, 0.18], [0.58, 1.35, 0.2], 0.1);
  box(g, "#d4a344", 0.45, 0.71, 0.18, 0.3, 0.09, 0.11);
  return g;
}
export function creature(id: string) {
  const g = new T.Group();
  if (id === "bat") {
    rock(g, "#5e4a69", 0, 0.46, 0, 0.27, 0.32, 0.24);
    for (const s of [-1, 1]) {
      const wing = rock(g, "#96729c", s * 0.43, 0.57, 0, 0.52, 0.14, 0.31);
      wing.rotation.z = s * 0.32;
      cyl(g, "#6e517d", s * 0.13, 0.82, 0, 0, 0.13, 0.36, 3);
    }
    return g;
  }
  const big = id === "stone" || id === "king",
    skin =
      id === "king"
        ? "#78533c"
        : big
          ? "#92a297"
          : id === "wolf"
            ? "#9e8570"
            : "#84a752";
  for (const s of [-1, 1]) {
    rock(g, "#555b46", s * 0.16, 0.17, 0, 0.18, 0.26, 0.2);
    rock(g, skin, s * 0.35, 0.57, 0, 0.18, 0.28, 0.18);
  }
  rock(g, big ? skin : "#866443", 0, 0.5, 0, 0.38, 0.45, 0.3);
  rock(g, skin, 0, 0.99, 0, 0.36, 0.36, 0.32);
  for (const s of [-1, 1]) {
    box(g, "#443b30", s * 0.13, 1.02, 0.267, 0.083, 0.082, 0.042);
    const ear = cyl(g, skin, s * 0.35, 1.05, 0, 0, 0.13, 0.32, 3);
    ear.rotation.z = -s * 0.9;
  }
  if (id === "orc") {
    rock(g, "#9aa49a", 0, 1.19, 0, 0.39, 0.18, 0.35);
    box(g, "#899796", -0.33, 0.55, 0.26, 0.43, 0.64, 0.13);
  }
  if (id === "wolf") {
    rock(g, "#656a68", 0, 0.25, 0.35, 0.38, 0.25, 0.47);
    rock(g, "#757b78", 0, 0.4, 0.65, 0.24, 0.22, 0.27);
  }
  if (id === "king") {
    for (const s of [-1, 1]) {
      beam(g, "#674531", [s * 0.22, 1.2, 0], [s * 0.49, 1.73, 0], 0.14);
      rock(g, "#a9a45a", s * 0.47, 1.66, 0, 0.3, 0.24, 0.25);
    }
    rock(g, "#be76b3", 0, 0.63, 0.25, 0.14, 0.24, 0.08);
  }
  g.scale.setScalar(
    id === "king" ? 1.8 : big ? 1.37 : id === "orc" ? 1.12 : 0.83,
  );
  return g;
}
// Bake flat colors into vertices. Every model needs only one draw call.
const surface = new T.MeshStandardMaterial({
  vertexColors: true,
  flatShading: false,
  roughness: 0.96,
  side: T.DoubleSide,
});
export function batch(root: T.Object3D) {
  root.updateMatrixWorld(true);
  const parts: T.BufferGeometry[] = [];
  root.traverse((object) => {
    if (!(object instanceof T.Mesh)) return;
    const geo = object.geometry.index
      ? object.geometry.toNonIndexed()
      : object.geometry.clone();
    geo.applyMatrix4(object.matrixWorld);
    geo.deleteAttribute("uv");
    const color = (object.material as T.MeshStandardMaterial).color,
      values = new Float32Array(geo.getAttribute("position").count * 3);
    for (let i = 0; i < values.length; i += 3) color.toArray(values, i);
    geo.setAttribute("color", new T.BufferAttribute(values, 3));
    parts.push(geo);
  });
  const group = new T.Group(),
    merged = mergeGeometries(parts);
  if (merged) {
    const mesh = new T.Mesh(merged, surface);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  parts.forEach((part) => part.dispose());
  return group;
}
