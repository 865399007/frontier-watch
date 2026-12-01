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
  cyl(g, rim, 0, 0.12, 0, 0.95, 1, 0.24, 8);
  if (type === "arrow") {
    // The exposed upper deck keeps the ranger visible from above.
    for (const x of [-0.46, 0.46]) {
      for (const z of [-0.46, 0.46]) {
        const post = cyl(g, wood, x, 0.89, z, 0.115, 0.16, 1.43, 7);
        post.rotation.z = x * 0.15;
      }
      beam(g, timber, [x, 0.47, -0.48], [x, 1.38, 0.48], 0.13);
    }
    beam(g, timber, [-0.5, 0.49, 0.48], [0.5, 1.4, 0.48], 0.14);
    for (let i = -2; i <= 2; i++)
      box(g, i % 2 ? "#ba8853" : timber, i * 0.29, 1.53, 0, 0.28, 0.19, 1.43);
    for (const x of [-0.64, 0.64]) {
      box(g, wood, x, 1.8, 0, 0.13, 0.32, 1.44);
      box(g, "#53755a", x, 2.0, 0, 0.19, 0.1, 1.48);
    }
    for (const x of (level > 1 ? [-0.31, 0.31] : [0])) {
      cyl(g, "#476b49", x, 1.94, 0, 0.17, 0.26, 0.55, 7);
      rock(g, "#375941", x, 2.31, -0.02, 0.24, 0.28, 0.24);
      rock(g, "#e2b484", x, 2.28, 0.15, 0.16, 0.15, 0.13);
      const bow = [[x+0.25,1.85,0.17],[x+0.26,2.14,0.38],[x+0.25,2.47,0.17]];
      beam(g, "#d4a863", bow[0], bow[1], 0.075);
      beam(g, "#d4a863", bow[1], bow[2], 0.075);
      beam(g, "#f0dbab", bow[0], bow[2], 0.027);
    }
    flag(g, -0.58, 1.58, -0.54, "#56805c");
  }
  if (type === "barracks") {
    box(g, stone, -0.08, 0.78, 0, 1.48, 1.12, 1.3);
    for (const sign of [-1,1]) {
      for (let row = 0; row < 3; row++) {
        const roof = box(g, ["#385f73","#47768a","#5c8998"][row],
          -0.08, 1.44 + row * 0.19, sign * (0.64 - row * 0.26), 1.75, 0.15, 0.42);
        roof.rotation.x = sign * 0.62;
      }
    }
    box(g, "#364d5a", -0.08, 1.98, 0, 1.84, 0.15, 0.19);
    box(g, wood, -0.17, 0.66, 0.66, 0.54, 0.83, 0.08);
    box(g, rim, -0.17, 0.26, 0.77, 0.74, 0.14, 0.31);
    box(g, "#47798a", -0.56, 0.98, 0.69, 0.22, 0.54, 0.055);
    cyl(g, "#bba786", 0.62, 1.0, -0.35, 0.39, 0.45, 1.57, 8);
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      box(g, stone, 0.62 + 0.31*Math.cos(a), 1.92, -0.35 + 0.31*Math.sin(a), 0.21, 0.32, 0.21);
    }
    flag(g, 0.62, 1.75, -0.35, "#49869a");
  }
  if (type === "mage") {
    cyl(g, "#80768b", 0, 0.9, 0, 0.47, 0.82, 1.34, 7);
    for (let i = 0; i < 3; i++) {
      const angle = i * Math.PI * 2 / 3;
      const x = Math.cos(angle), z = Math.sin(angle);
      beam(g, "#ada0ae", [x*0.78,0.31,z*0.78],[x*0.52,1.42,z*0.52],0.23);
    }
    cyl(g, "#51465f", 0, 1.58, 0, 0.81, 0.55, 0.25, 7);
    cyl(g, "#c2a261", 0, 1.73, 0, 0.80, 0.79, 0.09, 7);
    const halo = shape("astrolabe", () => new T.TorusGeometry(0.70,0.068,8,32),
      "#d6b46d",0,2.28,0,1,1,1,g);
    halo.rotation.set(0.62,0.48,-0.34);
    cyl(g, "#a878be", 0, 2.14, 0, 0.39, 0.035, 0.59, 5);
    cyl(g, "#ddbbef", 0, 2.72, 0, 0.015, 0.39, 0.57, 5);
    rock(g, "#efca84", 0, 1.09, 0.6, 0.11, 0.19, 0.085);
  }
  if (type === "cannon") {
    box(g, "#8b7560", 0, 0.62, 0, 1.6, 0.79, 1.35);
    box(g, "#5e5250", 0, 0.97, 0, 1.77, 0.19, 1.45);
    box(g, "#493e35", -0.21, 0.58, 0.69, 0.53, 0.43, 0.07);
    box(g, "#e39b51", -0.21, 0.55, 0.74, 0.37, 0.19, 0.04);
    for (const x of [-0.32,-0.10]) box(g, "#4d4340", x, 0.59, 0.77, 0.055, 0.35, 0.04);
    cyl(g, "#89694e", -0.63, 1.57, -0.48, 0.19, 0.26, 1.25, 8);
    cyl(g, "#464c48", -0.63, 2.20, -0.48, 0.25, 0.24, 0.17, 8);
    const mortar = new T.Group();
    mortar.position.set(0.16,1.38,0.08);
    mortar.rotation.set(0.56,0,-0.22);
    g.add(mortar);
    cyl(mortar, "#44565a", 0, 0.27, 0, 0.49, 0.34, 1.14, 10);
    cyl(mortar, "#b48b52", 0, 0.22, 0, 0.45, 0.43, 0.13, 10);
    cyl(mortar, "#cba56b", 0, 0.84, 0, 0.56, 0.54, 0.21, 10);
    cyl(mortar, "#273738", 0, 0.95, 0, 0.39, 0.39, 0.024, 10);
  }
  if (level > 1) flag(g, -0.73, 1, 0, "#dca743");
  if (level > 2) flag(g, 0.72, 1, 0, "#c04d38");
  return g;
}
export function knight(hero = true, role: import("./game").SoldierRole = "soldier") {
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
  if (role === "pike") {
    beam(g, "#886338", [0.38,.15,.17],[.55,1.97,.36],.085);
    cyl(g,"#c6d5c8",.55,2.14,.36,0,.13,.38,4);
  } else if (role === "hammer") {
    beam(g,"#91623e",[.38,.45,.15],[.58,1.45,.20],.14);
    box(g,"#766d67",.58,1.48,.20,.64,.34,.36);
    box(g,"#bb945d",.58,1.48,.20,.16,.36,.38);
  } else {
    beam(g, "#dce0cc", [0.43, 0.57, 0.18], [0.58, 1.35, 0.2], 0.1);
  box(g, "#d4a344", 0.45, 0.71, 0.18, 0.3, 0.09, 0.11);
  }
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
