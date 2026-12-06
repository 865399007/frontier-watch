import type { HeroId } from "./heroes";
import * as T from "three";
import { ConvexGeometry } from "three/examples/jsm/geometries/ConvexGeometry.js";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Branch } from "./data";
// Shared daytime lighting for the town, battlefields and tower portraits.
export function daylight(scene: T.Scene) {
  const sky = new T.HemisphereLight(0xe1ecf6, 0xd9c4a5, 1.58);
  const sun = new T.DirectionalLight(0xffe9cf, 3.48);
  sun.position.set(-20, 32, 11);
  scene.add(sky, sun);
  return { sky, sun };
}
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
  z: number, width: number, height: number, depth: number, soften = false) {
  const stone = shape(soften ? "soft-verge-block" : "fractured-stone", () => {
    const corners = [
      [-0.85,-0.68,-0.52], [0.45,-0.82,-0.76], [0.9,-0.51,0.32],
      [0.32,-0.75,0.9], [-0.72,-0.71,0.7], [-1,0.13,0.35],
      [-0.74,0.72,-0.6], [0.46,0.93,-0.53], [0.96,0.18,-0.39],
      [0.76,0.57,0.61], [-0.18,0.65,0.89],
    ];
    const points=corners.map(([a,b,c])=>new T.Vector3(a,b,c));
    if(!soften)return new ConvexGeometry(points);
    // Round only a narrow band around the original planes.
    const offsets:T.Vector3[]=[];
    for(const x of [-1,0,1])for(const y of [-1,0,1])for(const z of [-1,0,1]){
      if(x || y || z)offsets.push(new T.Vector3(x,y,z).normalize().multiplyScalar(.12));
    }
    const hull=new ConvexGeometry(points.flatMap(p=>offsets.map(d=>p.clone().multiplyScalar(.88).add(d))));
    const normals=hull.getAttribute("normal"),positions=hull.getAttribute("position");
    const n=new T.Vector3(),radial=new T.Vector3();
    for(let i=0;i<normals.count;i++){
      radial.fromBufferAttribute(positions,i).normalize();
      n.fromBufferAttribute(normals,i).lerp(radial,.25).normalize();
      normals.setXYZ(i,n.x,n.y,n.z);
    }
    return hull;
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
// Elliptical sections let the armour taper independently in width and depth.
function heroArmour(body: T.Group, swordArm: T.Group, offHand: T.Group) {
  type Section = [height: number, width: number, depth: number, centerZ?: number];
  const steel = "#859ba2", edge = "#bdc9c4", blue = "#31556b", gold = "#c99d5c";
  function shell(parent: T.Group, name: string, color: string, x: number, sections: Section[]) {
    return shape("hero-" + name, () => {
      const points = sections.flatMap(([y, w, d, z = 0]) =>
        Array.from({length: 12}, (_, i) => {
          const angle = i * Math.PI / 6;
          return new T.Vector3(w * Math.sin(angle), y, z + d * Math.cos(angle));
        }));
      const hull = new ConvexGeometry(points);
      hull.deleteAttribute("normal");
      const shell = mergeVertices(hull);
      shell.computeVertexNormals();
      hull.dispose();
      return shell;
    }, color, x, 0, 0, 1, 1, 1, parent);
  }
  // A short swept mantle flares behind the waist, leaving both legs visible.
  shell(body,"mantle",blue,0,[[.32,.32,.048,-.28],[.40,.38,.07,-.25],[.91,.26,.09,-.12],[.96,.16,.05,-.11]]);
  shell(body,"skirt","#425a65",0,[[.36,.26,.17],[.40,.29,.19],[.64,.19,.14]]);
  shell(body,"cuirass",steel,0,[[.53,.19,.14],[.67,.23,.17],[.82,.30,.21,.015],[.90,.28,.17],[.97,.15,.13]]);
  shell(body,"belt","#655042",0,[[.51,.22,.165],[.57,.22,.17]]);
  rock(body,gold,0,.55,.17,.064,.043,.017);
  shell(body,"gorget",edge,0,[[.89,.22,.17],[.97,.16,.13]]);
  shell(body,"helm","#94a7aa",0,[[.98,.15,.14],[1.06,.215,.19],[1.23,.235,.205],[1.36,.17,.15],[1.42,.055,.065]]);
  shell(body,"visor-shadow","#303e43",0,[[1.11,.205,.08,.12],[1.23,.22,.095,.13]]);
  shell(body,"brow",edge,0,[[1.205,.222,.078,.14],[1.235,.223,.085,.14],[1.27,.194,.065,.13]]);
  shell(body,"bevor",steel,0,[[.98,.075,.05,.13],[1.065,.177,.085,.14],[1.15,.214,.075,.14]]);
  beam(body,edge,[0,1.235,.224],[0,1.115,.236],.035);
  shell(body,"plume-socket",gold,0,[[1.37,.083,.08],[1.45,.064,.067]]);
  shell(body,"plume","#a23e38",0,[[1.29,.022,.035,-.34],[1.42,.06,.13,-.24],[1.50,.09,.21,-.13],[1.565,.07,.14,-.10],[1.59,.026,.06,-.14]]);
  for (const [arm, side] of [[offHand,-1],[swordArm,1]] as const) {
    const x = side * .30;
    rock(arm,"#455664",x,.76,.01,.12,.165,.12);
    shell(arm,"pauldron",steel,x,[[.79,.147,.144],[.84,.153,.15],[.91,.12,.12],[.945,.05,.06]]);
    shell(arm,"bracer",edge,side*.345,[[.585,.075,.072,.105],[.71,.098,.09,.055]]);
    rock(arm,"#635348",side*.36,.595,.157,.083,.089,.083);
  }
  // A pointed heater shield with a raised rim and a central heraldic charge.
  const shield = new T.Group();
  shield.position.set(-.38,.63,.23);
  shield.rotation.y = -.22;
  offHand.add(shield);
  const shieldSections: Section[] = [[-.31,.013,.013],[ -.22,.105,.035],[.02,.224,.06],[.205,.208,.039],[.25,.085,.033]];
  shell(shield,"shield-rim",gold,0,shieldSections);
  const field = shell(shield,"shield-field",blue,0,shieldSections);
  field.scale.set(.87,.88,.92); field.position.z = .017;
  shell(shield,"shield-star",edge,0,[[-.115,.003,.006,.084],[.025,.045,.014,.086],[.135,.004,.006,.078]]);
  const sword = new T.Group();
  sword.position.set(.37,.59,.17);
  sword.rotation.z = -.24;
  swordArm.add(sword);
  cyl(sword,"#71523f",0,.02,0,.033,.037,.19,8);
  rock(sword,gold,0,-.095,0,.052,.053,.048);
  beam(sword,gold,[-.13,.082,0],[0,.128,0],.047);
  beam(sword,gold,[0,.128,0],[.13,.082,0],.047);
  shape("hero-sword",()=>new ConvexGeometry([
    [-.051,.12,0],[.051,.12,0],[-.052,.27,0],[.052,.27,0],
    [0,.15,.028],[0,.15,-.028],[0,.835,0],
  ].map(([x,y,z])=>new T.Vector3(x,y,z))),edge,0,0,0,1,1,1,sword);
}
function frostSeer(body: T.Group, staff: T.Group, hand: T.Group) {
  cyl(body,"#42628a",0,.54,0,.205,.38,.60,12);
  cyl(body,"#93cbce",0,.30,0,.34,.38,.11,12);
  rock(body,"#526fa0",0,.80,0,.27,.32,.22);
  rock(body,"#d7beaa",0,1.15,.08,.20,.23,.17);
  rock(body,"#52769c",0,1.22,-.045,.248,.30,.20);
  for(const sign of [-1,1]) {
    const arm = sign < 0 ? hand : staff;
    rock(arm,"#d0ded9",sign*.27,.84,-.015,.19,.13,.17);
    rock(arm,"#547b9c",sign*.32,.70,.06,.12,.16,.12);
    rock(arm,"#ccae9c",sign*.35,.61,.14,.08,.085,.085);
    const lock = rock(body,"#e1e8dc",sign*.173,1.09,.12,.068,.22,.066);
    lock.rotation.z = sign*.17;
    const feather=rock(body,"#a4ddd9",sign*.19,1.42,-.075,.057,.18,.075);
    feather.rotation.z = -sign*.55;
  }
  beam(staff,"#61566a",[.37,.17,.16],[.42,1.52,.16],.065);
  for(const sign of [-1,1]) beam(staff,"#b6cbd0",[.42,1.28,.16],[.42+sign*.14,1.53,.16],.052);
  cyl(staff,"#65c8de",.42,1.51,.16,.125,0,.24,5);
  cyl(staff,"#cbf6f2",.42,1.71,.16,0,.125,.16,5);
}
function forgeWarden(body: T.Group, hammer: T.Group, hand: T.Group) {
  rock(body,"#554943",0,.71,0,.34,.33,.25);
  cyl(body,"#855a41",0,.47,0,.30,.32,.15,10);
  rock(body,"#a86e4d",0,.73,.07,.30,.26,.20);
  rock(body,"#d09c76",0,1.10,.06,.25,.23,.20);
  cyl(body,"#585b58",0,1.26,0,.18,.28,.21,10);
  cyl(body,"#ba925f",0,1.17,0,.28,.28,.07,10);
  for (const sign of [-1,1]) {
    const arm = sign < 0 ? hand : hammer;
    rock(arm,"#615954",sign*.34,.75,0,.17,.19,.18);
    rock(arm,"#a37b57",sign*.35,.87,0,.21,.13,.20);
    rock(arm,"#705341",sign*.37,.60,.12,.13,.12,.11);
    const braid=rock(body,"#ad5c37",sign*.094,.96,.195,.107,.19,.09);
    braid.rotation.z=-sign*.19;
    cyl(body,"#cf9963",sign*.084,.84,.20,.068,.058,.045,8);
  }
  beam(hammer,"#694a37",[.38,.45,.15],[.48,1.26,.2],.10);
  box(hammer,"#4b5254",.48,1.26,.20,.56,.30,.30);
  for (const sign of [-1,1]) box(hammer,"#a17552",.48+sign*.24,1.26,.20,.10,.32,.32);
  box(hammer,"#f5a451",.48,1.26,.36,.095,.18,.025).rotation.z=.48;
}
export function knight(hero = true, role: import("./game").SoldierRole = "soldier", level = 1, branch?: Branch, heroId: HeroId = "hero") {
  const g = new T.Group(), weapon = new T.Group(), shieldArm = new T.Group();

  if (hero && heroId === "frost") frostSeer(g, weapon, shieldArm);
  else if (hero && heroId === "forge") forgeWarden(g, weapon, shieldArm);
  else if (hero) heroArmour(g, weapon, shieldArm);
  else {
    box(g, "#39706c", 0, 0.63, 0, 0.6, 0.55, 0.4);
    box(g, "#d5a850", 0, 0.48, 0.02, 0.63, 0.12, 0.43);
    rock(g, "#e8bb8b", 0, 1.06, 0.03, 0.36, 0.36, 0.3);
    cyl(g, "#aabec1", 0, 1.25, 0, 0.24, 0.37, 0.29, 8);
    box(g, "#485c64", 0, 1.12, 0.29, 0.44, 0.083, 0.03);
    box(g, "#d7d8c8", 0, 1.11, 0.31, 0.09, 0.18, 0.04);
    rock(g, "#438183", 0, 1.49, -0.04, 0.13, 0.3, 0.28);
    for (const x of [-0.34, 0.34])
      rock(x < 0 ? shieldArm : weapon, "#c0c9bd", x, 0.82, 0, 0.22, 0.18, 0.24);
    const shield = cyl(shieldArm, "#dab46b", -0.38, 0.64, 0.27, 0.3, 0.24, 0.17, 5);
    shield.rotation.x = Math.PI / 2;
    box(shieldArm, "#416f8b", -0.38, 0.66, 0.38, 0.29, 0.28, 0.04);
    box(shieldArm, "#eee3a8", -0.38, 0.66, 0.41, 0.07, 0.22, 0.02);
    if (role === "pike") {
      beam(weapon, "#886338", [0.38,.15,.17],[.55,1.97,.36],.085);
      cyl(weapon,"#c6d5c8",.55,2.14,.36,0,.13,.38,4);
    } else if (role === "hammer") {
      beam(weapon,"#91623e",[.38,.45,.15],[.58,1.45,.20],.14);
      box(weapon,"#766d67",.58,1.48,.20,.64,.34,.36);
      box(weapon,"#bb945d",.58,1.48,.20,.16,.36,.38);
    } else {
      beam(weapon, "#dce0cc", [0.43, 0.57, 0.18], [0.58, 1.35, 0.2], 0.1);
    box(weapon, "#d4a344", 0.45, 0.71, 0.18, 0.3, 0.09, 0.11);
    }
    if(level>=2) {
      box(g,"#879a9c",0,.76,.18,.57,.42,.18);
      for(const x of [-.33,.33]) rock(x < 0 ? shieldArm : weapon,"#a9b8ae",x,.9,0,.25,.18,.26);
      box(g,"#517586",0,.58,-.24,.59,.68,.09);
    }
    if(level>=3) {
      const metal=branch===1?"#a78060":"#c4bc93";
      box(g,metal,0,1.17,.28,.58,.18,.11);
      rock(g,branch===0?"#469394":branch===1?"#a65643":"#b38c53",0,1.6,-.08,.16,.28,.36);
      for(const x of [-.26,.26]) box(g,metal,x,1.02,.09,.13,.35,.31);
      if(branch===1) box(g,"#71544c",0,.66,.25,.64,.52,.16);
    }
  }
  const root = new T.Group();
  function joint(parts: T.Object3D, x: number, y: number) {
    const pivot = batch(parts);
    pivot.children[0].position.set(-x, -y, 0);
    pivot.position.set(x, y, 0);
    return pivot;
  }
  for (const x of [-.16, .16]) {
    const leg = new T.Group();
    if (hero) {
      rock(leg,"#45505a",x*.8,.36,0,.106,.18,.117);
      rock(leg,"#83999c",x*.8,.23,.024,.091,.16,.103);
      rock(leg,"#abb9b6",x*.8,.33,.077,.093,.08,.083);
      rock(leg,"#51473d",x*.8,.095,.058,.10,.085,.16);
    } else {
      box(leg, "#464d4d", x, .22, 0, .22, .4, .24);
      box(leg, "#474442", x, .10, .055, .24, .16, .32);
    }
    root.add(joint(leg, x, .43));
  }
  const torso = joint(g, 0, .43);
  root.add(torso);
  for (const [pieces, x] of [[shieldArm, -.34], [weapon, .34]] as const) {
    if (!hero) rock(pieces, "#a18d72", x, .62, .15, .12, .14, .13);
    const arm = joint(pieces, x, .82);
    arm.position.y -= .43;
    torso.add(arm);
  }
  return root;
}

export function poseKnight(model: T.Object3D, role: import("./game").SoldierRole,
  motion: { walkDistance: number; lastStep: number; lastStrike: number }, time: number) {
  const [left, right, torso] = model.children;
  const [, shield, weapon] = torso.children;
  const moving = Math.max(0, 1 - (time - motion.lastStep) / .12);
  const stride = Math.sin(motion.walkDistance * 5.4) * moving;
  const duration = role === "hammer" ? .6 : .38;
  const progress = Math.min(1, (time - motion.lastStrike) / duration);
  const strike = progress < 1 ? Math.sin(Math.PI * Math.pow(progress, .56)) : 0;
  left.rotation.x = .64 * stride + .15 * strike;
  right.rotation.x = -.64 * stride - .2 * strike;
  torso.position.y = .43 + .044 * Math.abs(stride);
  torso.position.z = strike * (role === "pike" ? .22 : .09);
  torso.rotation.x = .07 * moving + .18 * strike;
  torso.rotation.y = (role === "soldier" ? .67 : .2) * strike;
  shield.rotation.x = .38 * stride - .32 * strike;
  weapon.rotation.x = -.48 * stride + strike * (role === "hammer" ? 1.98 : role === "pike" ? 1.49 : 1.25);
  weapon.rotation.z = role === "soldier" ? .76 * strike : 0;
  weapon.position.z = role === "pike" ? .37 * strike : 0;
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
// A discarded preview owns its baked meshes; primitive buffers and palette
// materials are also used by the town and the other cached maps.
export function disposeMapMeshes(root:T.Object3D){
  const keptGeometry=new Set(geos.values());
  const keptMaterials=new Set<T.Material>([surface,...mats.values()]);
  root.traverse(object=>{
    if(!(object instanceof T.Mesh))return;
    if(!keptGeometry.has(object.geometry)){
      object.geometry.dispose();keptGeometry.add(object.geometry);
    }
    for(const material of Array.isArray(object.material)?object.material:[object.material]){
      if(keptMaterials.has(material))continue;
      material.map?.dispose();material.dispose();keptMaterials.add(material);
    }
  });
}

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
    const material = object.material as T.MeshStandardMaterial;
    const colors = geo.getAttribute("color");
    if (material.vertexColors && colors) {
      // Nested batches already carry the clothing and skin tones on their vertices.
      for (let i = 0; i < colors.count; i++) {
        colors.setXYZ(i, colors.getX(i) * material.color.r,
          colors.getY(i) * material.color.g, colors.getZ(i) * material.color.b);
      }
    } else {
      const values = new Float32Array(geo.getAttribute("position").count * 3);
      for (let i = 0; i < values.length; i += 3) material.color.toArray(values, i);
      geo.setAttribute("color", new T.BufferAttribute(values, 3));
    }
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
