import type { HeroId } from "./heroes";
import * as T from "three";
import { ConvexGeometry } from "three/examples/jsm/geometries/ConvexGeometry.js";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Branch, TowerId } from "./data";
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
function eagleWatchtower(g: T.Group) {
  const slate="#404f59", iron="#273947", gold="#d4ab5b", copper="#a8773d";
  cyl(g,slate,0,.78,0,.60,.82,1.05,8);
  cyl(g,copper,0,.50,0,.78,.82,.10,8);
  cyl(g,iron,0,1.40,0,.78,.58,.24,8);
  cyl(g,gold,0,1.53,0,.81,.81,.08,8);
  cyl(g,slate,0,1.65,0,.77,.82,.18,8);
  for(const turn of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
    const badge=new T.Group();badge.rotation.y=turn;g.add(badge);
    box(badge,"#813f37",0,.97,.61,.34,.72,.10);
    box(badge,gold,0,.99,.68,.17,.17,.045).rotation.z=Math.PI/4;
  }
  cyl(g,copper,0,1.84,0,.36,.47,.24,10);
  const head=new T.Group();head.name="crossbow-head";head.position.y=1.96;g.add(head);
  box(head,iron,0,.10,-.07,.40,.28,1.85);
  box(head,copper,0,.26,.21,.15,.08,1.70);
  rock(head,slate,0,.44,-.22,.38,.41,.51);
  rock(head,"#efe1bd",0,.71,-.02,.29,.29,.35);
  const beak=cyl(head,gold,0,.67,.33,0,.20,.48,4);
  beak.rotation.x=Math.PI*.56;
  for(const side of [-1,1]){
    rock(head,"#318982",side*.255,.73,.07,.055,.077,.085);
    beam(head,gold,[side*.21,.86,-.10],[side*.29,.79,.16],.075);
    // Ridged overlapping feathers give each raised wing a scalloped trailing edge.
    for(let i=0;i<3;i++){
      const root=[side*(.16+i*.06),.17,-.40+i*.21];
      const leading=[side*(.69+i*.10),.39,.02+i*.20];
      const tip=[side*(1.07+i*.18),.48+i*.14,-.92+i*.25];
      const rear=[side*(.65+i*.10),.24,-.68+i*.18];
      const ridge=[side*(.74+i*.11),.47+i*.05,-.41+i*.18];
      const outline=[root,leading,tip,rear];
      if(side<0)outline.reverse();
      const underside=[ridge[0],ridge[1]-.22,ridge[2]];
      const verts=outline.flatMap((v,j)=>{
        const next=outline[(j+1)%4];
        return [...v,...next,...ridge,...next,...v,...underside];
      });
      const geo=new T.BufferGeometry();
      geo.setAttribute("position",new T.Float32BufferAttribute(verts,3));
      geo.computeVertexNormals();
      head.add(new T.Mesh(geo,new T.MeshStandardMaterial({color:i===2?slate:iron,flatShading:true})));
      beam(head,i===2?gold:copper,leading,tip,i===2?.074:.045);
    }
  }
  cyl(head,"#c5d4d4",0,.28,1.11,0,.12,.32,4).rotation.x=Math.PI/2;
}
export function towerModel(type: TowerId, level = 1, branch?: Branch) {
  const g = new T.Group(),
    stone = "#d6c5a1",
    rim = "#a38c69",
    wood = "#885c3d",
    timber = "#b27b48";
  cyl(g, rim, 0, 0.12, 0, 0.95, 1, 0.24, 8);
  if (level >= 2) {
    for (let i=0; i<8; i++) {
      const a=i*Math.PI/4;
      box(g, i%2 ? rim : stone, .8*Math.sin(a), .32, .8*Math.cos(a), .62,.32,.27).rotation.y=a;
    }
  }
  if (type === "arrow" && branch === 1) {
    eagleWatchtower(g);
  } else if (type === "arrow") {
    const bronze = "#c69c59", lacquer = "#365e59";
    for (const side of [-1,1]) {
      for (const end of [-1,1]) {
        box(g,wood,side*.48,.88,end*.48,.21,1.3,.21);
        box(g,bronze,side*.48,.40,end*.48,.24,.10,.24);
      }
      beam(g,timber,[side*.48,.47,-.48],[side*.48,1.36,.48],.13);
      beam(g,timber,[-.48,.47,side*.48],[.48,1.36,side*.48],.13);
    }
    box(g,wood,0,1.50,0,1.57,.22,1.45);
    box(g,lacquer,0,1.65,0,1.68,.10,1.55);
    for (let i=-2;i<=2;i++) box(g,timber,i*.30,1.72,0,.29,.08,1.4);
    if(level>=2){
      for(const side of [-1,1])box(g,lacquer,side*.59,1.10,.51,.23,.56,.08);
    }
    if(level>=3)flag(g,-.68,.91,-.65,lacquer);
    const twin=branch===0;
    for(const side of twin?[-1,1]:[0]){
      const head=new T.Group();
      head.name="crossbow-head";
      head.position.set(side*.40,1.94,.04);
      g.add(head);
      cyl(g,bronze,side*.40,1.84,.04,twin?.22:.34,twin?.25:.37,.16,10);
      const span=twin?.42:.86;
      box(head,wood,0,.06,.04,twin?.21:.29,.20,1.39);
      for(const hand of [-1,1]){
        const shoulder=[hand*span*.53,.14,.40], tip=[hand*span,.21,.05];
        beam(head,bronze,[0,.12,.31],shoulder,.13);
        beam(head,timber,shoulder,tip,.11);
        beam(head,"#efe4bc",tip,[0,.20,-.41],.035);
      }
      box(head,lacquer,0,.27,-.27,twin?.22:.34,.29,.48);
      for(let i=0;i<level;i++)box(head,bronze,0,.25,-.44+i*.15,twin?.24:.36,.32,.045);
      beam(head,"#dbc59c",[0,.21,.07],[0,.21,.81],.055);
      cyl(head,"#71868a",0,.21,.83,0,.088,.24,4).rotation.x=Math.PI/2;
    }
  }
  if (type === "barracks") {
    const iron = "#495962", masonry = branch === 1 ? "#877968" : "#ad9e82";
    const cap = branch === 1 ? "#ac9781" : "#cbbda0";
    const gateHeight = .99 + level * .16;
    // Open parade yard with a clear approach through the gate.
    box(g, "#ac916a", 0,.245,0,1.64,.12,1.59);
    for (let i=0; i<4; i++)
      box(g, i%2 ? timber : wood, 0,.32,.37+i*.18,.72,.09,.165);
    for (const side of [-1,1]) {
      const x = side*.77;
      if (level === 1) {
        for (let j=0; j<5; j++) {
          const z = -.64+j*.27, top = 1.03 + (j%2)*.09;
          cyl(g, j%2 ? wood : timber,x,top/2+.12,z,.14,.155,top-.19,7);
          cyl(g, "#c09460",x,top+.10,z,0,.14,.18,7);
        }
        box(g, wood,x-side*.11,.72,-.11,.12,.12,1.47);
      } else {
        box(g,masonry,x,.71,-.12,.29,.95,1.56);
        box(g,cap,x,1.18,-.12,.36,.13,1.60);
        for (const z of [-.75,-.29,.16]) box(g,cap,x,1.35,z,.31,.29,.25);
      }
      const towerTop = gateHeight + (level === 3 ? .47 : .10);
      box(g,level===1 ? wood : masonry,side*.59,(towerTop+.24)/2,.55,.41,towerTop-.24,.56);
      box(g,level===1 ? timber : cap,side*.59,towerTop,.55,.52,.17,.66);
      if (level >= 2) {
        box(g,iron,side*.59,towerTop-.30,.841,.065,.25,.028);
        for (const dz of [-.19,.19])
          box(g,cap,side*.59,towerTop+.15,.55+dz,.46,.22,.20);
      }
    }
    box(g,level===1 ? timber : iron,0,gateHeight,.55,1.26,.24,.36);
    if (level >= 2) {
      for (const x of [-.30,-.15,0,.15,.30]) {
        box(g,iron,x,gateHeight-.17,.56,.042,.32,.05);
        cyl(g,iron,x,gateHeight-.36,.56,.037,0,.09,4);
      }
    }
    const badge = cyl(g,"#c6a265",0,gateHeight+.04,.77,.22,.22,.065,5);
    badge.rotation.x = Math.PI/2;
    const field = cyl(g,branch===1?"#7e493a":"#426a77",0,gateHeight+.04,.81,.166,.166,.04,5);
    field.rotation.x = Math.PI/2;
    box(g,masonry,0,.64,-.71,1.47,.79,.30);
    if (branch === 1) {
      box(g,"#645c54",0,.96,-.43,.98,1.33,.69);
      box(g,"#413d38",0,.87,-.075,.58,.52,.05);
      box(g,"#e39449",0,.74,-.035,.40,.21,.04);
      cyl(g,"#795f51",.22,1.94,-.54,.21,.33,.9,6);
      cyl(g,iron,.22,2.43,-.54,.29,.26,.15,6);
      cyl(g,"#383939",.22,2.51,-.54,.16,.16,.024,6);
      for (const x of [-.61,.61]) {
        beam(g,wood,[x*.69,1.39,.56],[x,2.14,.53],.10);
        box(g,iron,x,2.19,.53,.41,.25,.26).rotation.z=-x*.31;
      }
    } else {
      // Weapons on the rear rack break the skyline above the entry.
      const count = branch===0 ? 5 : level===1 ? 2 : 3;
      box(g,wood,0,1.08,-.61,1.39,.15,.17);
      for (let i=0;i<count;i++) {
        const spread = i-(count-1)/2, x = spread*.245;
        const y = branch===0 ? 2.64-.13*Math.abs(spread) : 1.59+.13*level;
        const tipX=x+spread*.085;
        beam(g,timber,[x,.36,-.52],[tipX,y,-.55],.071);
        cyl(g,branch===0?"#c6d5cb":"#abb7b2",tipX,y+.12,-.55,0,.091,.29,4);
      }
      if (branch===0) {
        for(const x of [-.37,.37]) {
          const shield=cyl(g,"#578b87",x,1.32,-.35,.25,.25,.11,5);
          shield.rotation.x=Math.PI/2;
        }
      }
    }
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
    if(level >= 2) {
      for(const x of [-.63,.63]) {
        cyl(g,"#686473",x,.83,.27,.21,.34,1.2,6);
        cyl(g,"#b99ccb",x,1.65,.27,0,.24,.54,5);
      }
    }
    if(level >= 3) {
      const second=halo.clone();
      second.rotation.set(-.62,-.48,.42);
      g.add(second);
      if(branch!==undefined) {
        const ice=branch===0;
        for(const x of [-.75,.75]) {
          cyl(g,ice?"#6facc2":"#8570a7",x,1.92,-.18,.29,.13,1.22,5);
          if(ice) cyl(g,"#c2edf0",x,2.93,-.18,0,.29,.85,5);
          else {
            rock(g,"#eec786",x,2.78,-.18,.38,.39,.38);
            const orbit=halo.clone();orbit.position.set(x,2.78,-.18);orbit.scale.setScalar(.66);g.add(orbit);
          }
        }
      }
    }
  }
  if (type === "cannon") {
    const heavy = branch === 0, twin = branch === 1;
    const deck = [.31, .50, .69][level - 1];
    cyl(g, "#82745e", 0, deck / 2, 0, 1.02, 1.12, deck, 8);
    for (let i = -2; i <= 2; i++) {
      box(g, i % 2 ? wood : timber, i * .34, deck, 0, .33, .14, 1.76 - Math.abs(i) * .19);
    }

    const carriage = new T.Group();
    carriage.position.y = deck + .07;
    carriage.rotation.y = -.72;
    g.add(carriage);
    const axle = heavy ? .53 : .40;
    const width = twin || heavy ? .68 : .49;
    for (const side of [-1, 1]) {
      const x = side * width;
      beam(carriage, wood, [x, axle + .23, .18], [x * .53, .12, -.92], .25);
      const cheek = box(carriage, level === 3 ? "#83513c" : timber, x, axle + .11, 0, .22, .48, .92);
      cheek.rotation.x = -.12;
      // Open spokes leave a readable gap between the iron tyre and the axle.
      const wheel = new T.Group();
      wheel.position.set(x + side * .13, axle, .04);
      wheel.rotation.y = Math.PI / 2;
      carriage.add(wheel);
      shape("gun-wheel", () => new T.TorusGeometry(1, .18, 6, 16),
        "#464945", 0, 0, 0, axle * .86, axle * .86, axle * .86, wheel);
      for (let i = 0; i < 3; i++) {
        box(wheel, timber, 0, 0, 0, .09, axle * 1.6, .11).rotation.z = i * Math.PI / 3;
      }
      cyl(wheel, "#76614a", 0, 0, 0, .13, .13, .28, 8).rotation.x = Math.PI / 2;
    }
    const barrels = twin ? [-.33, .33] : [0];
    for (const x of barrels) {
      const barrel = new T.Group();
      barrel.position.set(x, axle + (heavy ? .59 : .42), -.06);
      barrel.rotation.x = heavy ? .88 : 1.35;
      const radius = heavy ? .61 : twin ? .29 : .34 + .035 * (level - 1);
      barrel.scale.set(radius, heavy ? .72 : .83 + level * .07, radius);
      carriage.add(barrel);
      // The casting has a rounded breech, a reinforced muzzle and a recessed bore.
      shape("gun-casting", () => new T.LatheGeometry([
        [0,-.82],[.54,-.79],[.91,-.67],[1,-.46],[.99,-.22],[.90,.10],
        [.77,.67],[.92,.71],[.95,.89],[.89,.94],[.65,.94],[.63,.50],
      ].map(([r,y]) => new T.Vector2(r,y)), 20),
        heavy ? "#524b46" : "#414d50", 0, 0, 0, 1, 1, 1, barrel);
      cyl(barrel, "#171d20", 0, .50, 0, .64, .64, .02, 20);
      cyl(barrel, level === 1 ? "#586265" : "#ad804b", 0, -.29, 0, 1.04, 1.05, .10, 20);
    }
    if (level >= 2) {
      // Ready rounds sit in a timber rack at the rear of the emplacement.
      box(g, wood, .36, deck + .15, -.66, .82, .15, .55);
      for (const [x,y,z] of [[.13,0,-.68],[.54,0,-.68],[.35,0,-.40],[.34,.29,-.58]]) {
        rock(g, "#353d40", x, deck + .35 + y, z, .21, .21, .21);
      }
    }
    if (level === 3) {
      for (const side of [-1, 1]) {
        const x = side * .84;
        box(g, "#9e8970", x, deck + .17, -.30, .29, .38, .98);
        for (const z of [-.67, .06]) {
          box(g, "#c9b795", x, deck + .45, z, .35, .26, .28);
        }
      }
    }
  }
  return g;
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
