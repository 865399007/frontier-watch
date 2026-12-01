import * as T from "three";
import { box, beam, cyl, flag, rock } from "./art";
import { total, position, pt } from "./data";
import { mission } from "./missions";

import { dressFrontier, frontierPalette } from "./frontier-scenery";

const id = mission.id;
const palette = frontierPalette(id);
export const groundColors = palette ? palette.slice(0,3) :
  id === "mill"
    ? ["#a49c5c", "#cda65f", "#e4c383"]
    : id === "stones"
      ? ["#8e8686", "#c7b6a1", "#d8cbbb"]
      : id === "beacon"
        ? ["#8c9290", "#b7aea2", "#c9bfb2"]
        : ["#9da06a", "#d4b983", "#e4c996"];
export const cliffColors = palette ? [palette[0],palette[4],palette[0],palette[3]] :
  id === "beacon"
    ? ["#626e7f", "#788392", "#556472", "#89949d"]
    : id === "stones"
      ? ["#948982", "#a99b90", "#998d88", "#b9ab9d"]
      : ["#a08b67", "#877961", "#b19b72", "#998964"];
export const cliffDepth = id === "beacon" ? 2.9 : id === "mill" ? 0.96 : 1.48;
export function outline() {
  if (id === "outpost") {
    // A rounded square with shallow, repeatable cuts and shelves along its rim.
    return Array.from({ length: 72 }, (_, i) => {
      const a = i * Math.PI / 36;
      const x = Math.cos(a), z = Math.sin(a);
      const squareRadius = 13.4 / (x ** 8 + z ** 8) ** (1 / 8);
      const drift = 0.32 * Math.sin(9 * a + 0.4) + 0.18 * Math.cos(17 * a);
      return pt(x * (squareRadius + drift), z * (squareRadius + drift));
    });
  }
  if (palette) {
    const phase = mission.seed % 19;
    return Array.from({length: 56}, (_, i) => {
      const a = i * Math.PI / 28;
      const radius = 1 + .035*Math.sin(3*a+phase) + .025*Math.cos(7*a-phase);
      return pt(15.15*Math.cos(a)*radius, 9.6*Math.sin(a)*radius);
    });
  }
  if (id === "stones")
    return [
      [-14, -4.3],
      [-11, -4.3],
      [-11, -7.3],
      [-7, -7.3],
      [-7, -8.3],
      [5, -8.3],
      [5, -7.4],
      [10, -7.4],
      [10, -5.5],
      [13, -5.5],
      [13, 2.2],
      [11.8, 2.2],
      [11.8, 5.3],
      [7.8, 5.3],
      [7.8, 7.5],
      [2, 7.5],
      [2, 8.2],
      [-5, 8.2],
      [-5, 7.2],
      [-10, 7.2],
      [-10, 4.6],
      [-14, 4.6],
    ].map(([x, z]) => pt(x, z));
  if (id === "beacon")
    return [
      [-14, -2],
      [-13, -5.8],
      [-10.2, -6.6],
      [-8.6, -8],
      [-6, -7.4],
      [-3.4, -9],
      [-0.8, -7.8],
      [2, -8.6],
      [4.3, -7.7],
      [6, -7.8],
      [9.1, -6.4],
      [12, -5],
      [13.2, -3.2],
      [13.4, -1],
      [11.3, 0.5],
      [12, 2.5],
      [8.4, 5.4],
      [5.4, 5.5],
      [3.1, 7.55],
      [0.8, 7.25],
      [-2.1, 8.45],
      [-5.5, 7.25],
      [-7, 5.3],
      [-10, 5.7],
      [-11.5, 3.4],
      [-13.5, 2],
    ].map(([x, z]) => pt(x, z));
  if (id === "mill")
    return [
      [-14, -2],
      [-13, -5.4],
      [-10.7, -7],
      [-7.2, -6.8],
      [-4.8, -7.7],
      [0.8, -7.9],
      [4.7, -7.2],
      [8.2, -6.1],
      [12, -5.2],
      [13.4, -2.7],
      [12.7, 0.5],
      [12.9, 3.5],
      [10, 5.4],
      [6.9, 5.7],
      [4.5, 7.95],
      [0.5, 8.4],
      [-2.5, 7.8],
      [-5.2, 8.1],
      [-7.2, 7.1],
      [-10.1, 7],
      [-12.4, 4.8],
      [-12.2, 2.3],
      [-13.7, 1],
    ].map(([x, z]) => pt(x, z));
}
function arch(g: T.Group, x: number, z: number, scale: number, rotation = 0) {
  const a = new T.Group();
  g.add(a);
  a.position.set(x, 0, z);
  a.rotation.y = rotation;
  a.scale.setScalar(scale);
  for (const s of [-1, 1]) {
    box(a, "#a89b94", s * 1.04, 0.13, 0, 0.76, 0.26, 0.91);
    for (let j = 0; j < 3; j++)
      box(
        a,
        j % 2 ? "#d4cbb5" : "#c4bead",
        s * 1.04,
        0.48 + j * 0.5,
        0,
        0.51,
        0.49,
        0.68,
      );
    box(a, "#d8cdb2", s * 1.04, 1.7, 0, 0.72, 0.18, 0.83);
  }
  for (let i = 0; i < 9; i++) {
    const t = (Math.PI * (i + 0.5)) / 9;
    const stone = box(
      a,
      i === 4 ? "#dfcba1" : "#cbc2b3",
      1.07 * Math.cos(t),
      1.75 + 1.07 * Math.sin(t),
      0,
      0.48,
      0.46,
      0.71,
    );
    stone.rotation.z = t - Math.PI / 2;
  }
}
function peak(g: T.Group, x: number, z: number, r: number, h: number) {
  const mountain = new T.Group();
  g.add(mountain);
  mountain.position.set(x, 0, z);
  mountain.rotation.y = x * 0.6;
  const count = 7,
    verts: number[] = [],
    colors: number[] = [];
  const layer = (j: number, i: number) => {
    const a = (2 * Math.PI * i) / count;
    const profile = [1, 0.67, 0.39, 0][j],
      w = r * profile * (1 + 0.14 * Math.cos(3 * a + x));
    return [
      Math.cos(a) * w + j * r * 0.065,
      j === 0
        ? -0.08
        : j === 1
          ? h * 0.34
          : j === 2
            ? h * (0.56 + 0.12 * Math.sin(3 * a))
            : h,
      Math.sin(a) * w * 0.73,
    ];
  };
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < count; i++) {
      const a = layer(j, i),
        b = layer(j, i + 1),
        c = layer(j + 1, i + 1),
        d = layer(j + 1, i);
      const color = new T.Color(
        j === 2
          ? ["#edf2ea", "#e1e9e8", "#d6e2e1"][i % 3]
          : ["#76818a", "#889198", "#74828d", "#99a4aa"][i % 4],
      );
      for (const v of [a, d, c, a, c, b]) {
        verts.push(...v);
        colors.push(color.r, color.g, color.b);
      }
    }
  // batch() bakes material colours, so keep each coloured face set in its own material.
  for (let i = 0; i < verts.length; i += 18) {
    const geo = new T.BufferGeometry();
    geo.setAttribute(
      "position",
      new T.Float32BufferAttribute(verts.slice(i, i + 18), 3),
    );
    geo.computeVertexNormals();
    mountain.add(
      new T.Mesh(
        geo,
        new T.MeshStandardMaterial({
          color: new T.Color(colors[i], colors[i + 1], colors[i + 2]),
        }),
      ),
    );
  }
}
function orchard(g: T.Group, x: number, z: number, s: number) {
  cyl(g, "#866542", x, 0.48 * s, z, 0.09 * s, 0.16 * s, 1.04 * s, 6);
  for (const [dx, dy, dz, k] of [
    [0, 1.25, 0, 0.85],
    [-0.35, 1.13, 0.13, 0.55],
    [0.23, 1.53, -0.1, 0.6],
  ]) {
    rock(
      g,
      k > 0.7 ? "#9eb354" : "#b4bd59",
      x + dx * s,
      dy * s,
      z + dz * s,
      k * s,
      k * s * 0.83,
      k * s * 0.9,
    );
  }
  for (let j = 0; j < 4; j++) {
    const a = j * 1.58;
    rock(
      g,
      "#c77443",
      x + Math.sin(a) * 0.56 * s,
      1.12 * s,
      z + Math.cos(a) * 0.55 * s,
      0.12 * s,
      0.13 * s,
      0.12 * s,
    );
  }
}
function field(g: T.Group, x: number, z: number, w: number, d: number) {
  box(g, "#92774a", x, 0.025, z, w, 0.05, d);
  const rows = Math.max(2, Math.floor(w / 0.36));
  for (let i = 0; i < rows; i++) {
    const xx = x - w / 2 + ((i + 0.5) * w) / rows;
    box(g, "#c39847", xx, 0.096, z, 0.19, 0.14, d * 0.96);
    for (let j = 0; j < Math.floor(d / 0.34); j++) {
      const zz = z - d * 0.46 + j * 0.34;
      const ear = rock(
        g,
        (i + j) % 3 ? "#dfb757" : "#edcc78",
        xx,
        0.24,
        zz,
        0.13,
        0.24,
        0.18,
      );
      ear.rotation.z = 0.17;
    }
  }
}
function barn(g: T.Group, x: number, z: number, s: number) {
  const b = new T.Group();
  b.position.set(x, 0, z);
  b.scale.setScalar(s);
  g.add(b);
  box(b, "#e3c998", 0, 0.76, 0, 1.9, 1.52, 1.48);
  for (const side of [-1, 1]) {
    const roof = box(b, "#b16440", 0, 1.78, side * 0.45, 2.36, 0.17, 1.18);
    roof.rotation.x = side * 0.55;
    box(b, "#89623f", side * 0.83, 0.74, 0.77, 0.15, 1.5, 0.14);
  }
  box(b, "#755838", 0, 0.52, 0.76, 0.64, 1.05, 0.08);
  beam(b, "#b79c69", [-0.27, 0.12, 0.82], [0.27, 0.92, 0.82], 0.09);
  box(b, "#887a68", 0.58, 2.15, -0.25, 0.25, 0.74, 0.29);
}
export function newScenery(g: T.Group) {
  dressFrontier(g,id,mission.seed);
  if (id === "salt") {
    for (const [x,z] of [[-5,6.4],[4,-5.6],[5,6.3]]) {
      box(g,"#998a68",x,.12,z,2.8,.23,1.5);
      for (const dx of [-.85,0,.82]) cyl(g,"#eee6ce",x+dx,.62,z,0,.65,.94,5);
    }
    for (let i=0;i<7;i++) box(g,"#957957",-3+i*.45,.2,-7,.41,.32,1.45);
  } else if (id === "kiln") {
    for (const [x,z] of [[-4,6.5],[1,-6],[6,-5.8]]) {
      cyl(g,"#9f674e",x,.75,z,.86,1.15,1.5,12);
      cyl(g,"#b37c57",x,1.72,z,.42,.86,.48,12);
      cyl(g,"#865843",x,2.15,z,.42,.44,.46,10);
      box(g,"#493f36",x,.45,z+.97,.68,.8,.1);
      box(g,"#e0954a",x,.29,z+1.04,.46,.34,.05);
    }
  } else if (id === "orchid") {
    for(const [x,z] of [[-7,6],[-2,-6.6],[7,3]]) {
      for(const dx of [-1,1]) box(g,"#957956",x+dx,1,z,.18,2,.22);
      box(g,"#ac916a",x,2,z,2.5,.18,.52);
      for(let j=0;j<7;j++) {
        rock(g,"#6e8d65",x-1+j*.34,2.12,z,.32,.19,.42);
        rock(g,j%2?"#a58daa":"#b8a0c0",x-1+j*.34,1.86,z+.2,.18,.27+j%3*.12,.18);
      }
    }
  } else if (id === "tide") {
    for(const [x,z] of [[0,-6.1]]) {
      cyl(g,"#e1d2ad",x,1.4,z,.64,1.04,2.8,10);
      cyl(g,"#a55e4e",x,1.45,z,.84,.91,.45,10);
      cyl(g,"#575b53",x,2.84,z,.83,.82,.22,10);
      cyl(g,"#ebc474",x,3.25,z,.49,.49,.68,8);
      cyl(g,"#885e51",x,3.79,z,0,.76,.48,8);
    }
  } else if (id === "crown") {
    for(const [x,z] of [[-4,6.8],[1,-6.6],[5,6.2]]) {
      box(g,"#a9a28a",x,1,z,3.2,2,.68);
      for(const dx of [-1.65,1.65]) {
        cyl(g,"#969480",x+dx,1.18,z,.58,.72,2.36,8);
        cyl(g,"#626f76",x+dx,2.8,z,0,.83,1.03,8);
      }
      for(let j=-1;j<=1;j++) box(g,"#bbb296",x+j,2.18,z,.46,.4,.7);
      flag(g,x,1.95,z,"#ab5948");
    }
  } else if (id === "amber") {
    for (const [x,z] of [[-8,-5.6],[-3,-7],[1,-6.5],[5,-5.6],[-8,5.6]]) {
      for (let i=0;i<4;i++) {
        const height = 0.7 + (i % 3)*0.47;
        const shard = cyl(g, i%2 ? "#d69745" : "#f0b954", x+i*.38,height*.5,z+Math.sin(i),.14,.35,height,5);
        shard.rotation.z = (i-1)*.13;
      }
    }
    for (const z of [6.45,7.05]) box(g,"#675d50",0,.17,z,8,.12,.09);
    for(let x=-4;x<=4;x+=.6) box(g,"#947957",x,.08,6.75,.19,.12,1);
    box(g,"#77614b",1,.62,6.75,1.45,.7,.87);
    for(const x of [.5,1.5]) for(const z of [6.39,7.11])
      cyl(g,"#463f39",x,.27,z,.21,.21,.14,8).rotation.x=Math.PI/2;
  } else if (id === "marsh") {
    for (const [x,z] of [[-8,-4],[-4,6.2],[2,6.5],[1,-6.9],[8,3.7]]) {
      const pond=cyl(g,"#588f89",x,.025,z,1.5,1.55,.05,24);
      pond.scale.z=.63;
      for(let i=0;i<8;i++) {
        const a=i*2.4, rx=x+1.35*Math.cos(a), rz=z+.8*Math.sin(a);
        cyl(g,"#677f4b",rx,.38,rz,.035,.055,.76,5);
        rock(g,"#92674c",rx,.79,rz,.075,.18,.075);
      }
      box(g,"#75654c",x+1.4,.76,z,.11,1.52,.11);
      box(g,"#e7c878",x+1.4,1.5,z,.28,.38,.28);
      cyl(g,"#455e56",x+1.4,1.77,z,0,.32,.21,4);
    }
  } else if (id === "mill") {
    for (const [x, z, w, d] of [
      [-4.5, -4.7, 4.3, 1.9],
      [-1, -5.7, 2, 1.5],
      [3.8, 6.1, 3.4, 1.7],
      [0.4, 6.8, 1.9, 1.2],
      [5.3, 2.5, 1.55, 2],
    ])
      field(g, x, z, w, d);
    for (const [x, z, s] of [
      [-6, -5.8, 0.9],
      [-3, -6.7, 0.89],
      [-0.4, -7, 0.86],
      [6.9, 4.6, 1],
      [8.6, 4.5, 0.9],
      [-10.9, 3.6, 1],
      [-11.5, 1.5, 0.86],
      [1.5, 7.3, 0.85],
    ])
      orchard(g, x, z, s);
    barn(g, 10.9, -4.4, 1.18);
    barn(g, -2.8, -5.95, 0.88);
    cyl(g, "#c3ac75", 11.8, 1.05, -2.1, 0.66, 0.72, 2.1, 10);
    cyl(g, "#a16d49", 11.8, 2.38, -2.1, 0, 0.85, 0.65, 10);
    for (const x of [9.8, 10.45, 11.1])
      box(g, "#ad8858", x, 0.29, -1.6, 0.55, 0.58, 0.58);
    flag(g, 10.8, 0.05, -3.35, "#548d85");
  } else if (id === "stones") {
    // Broken aqueduct and ceremonial entrance form two distinct skylines.
    for (const x of [-5.7, -3.38, -1.06]) arch(g, x, -7.05, 1.08);
    arch(g, 10.95, -3.15, 1.25, -0.93);
    arch(g, -11.9, -1, 0.94, -1.22);
    for (const [x, z, h] of [
      [-9, 3.3, 1.9],
      [-9, 5.2, 2.5],
      [-6.7, 5.2, 1.3],
      [-4.4, 5.2, 0.75],
      [4.7, 6.2, 1.8],
      [6.5, 6.2, 1.2],
      [7.35, 6.2, 0.54],
      [8.8, -5.7, 2.3],
    ]) {
      box(g, "#a99c94", x, 0.16, z, 0.88, 0.32, 0.88);
      cyl(g, "#c4beb5", x, h / 2 + 0.27, z, 0.29, 0.4, h, 8);
      box(g, "#ded1b5", x, h + 0.34, z, 0.83, 0.19, 0.83);
      // Follow the outer face of the shaft from the foot to the broken capital.
      const leaves = Math.ceil(h * 6);
      for (let j = 0; j < leaves; j++) {
        const t = j / leaves,
          angle = x + t * 3;
        const radius = 0.39 - t * 0.1;
        const leaf = rock(
          g,
          j % 3 ? "#627849" : "#87955b",
          x + Math.cos(angle) * radius,
          0.32 + t * h,
          z + Math.sin(angle) * radius,
          0.2,
          0.14,
          0.16,
        );
        leaf.rotation.z = Math.sin(j) * 0.6;
      }
      rock(g, "#87935f", x + 0.24, 0.08, z + 0.41, 0.52, 0.1, 0.27);
    }
    for (let j = 0; j < 3; j++)
      box(
        g,
        j % 2 ? "#b6aba4" : "#cac2b0",
        -6.4,
        0.08 + j * 0.13,
        5.95 + j * 0.28,
        5.5 - j * 0.38,
        0.16,
        0.71,
      );
    for (const [x, z] of [
      [-9.8, -4.7],
      [8.4, 4.2],
      [4, 6.7],
      [-7.5, 6.3],
    ]) {
      cyl(g, "#747057", x, 0.38, z, 0.14, 0.18, 0.75, 5);
      rock(g, "#627963", x, 1.3, z, 0.46, 1.25, 0.47);
    }
  } else if (id === "beacon") {
    for (const [x, z, r, h] of [
      [-9.9, -4.2, 2.25, 3.8],
      [-8.1, -5.7, 2.65, 5],
      [-5.9, -6.9, 2.15, 3.7],
      [-2.9, -6.9, 1.7, 4.1],
      [0.1, -7.1, 1.6, 2.9],
      [2.9, -6.9, 1.8, 3.1],
      [-10, 3.1, 2.0, 2.8],
      [-8.4, 4.9, 1.6, 2.1],
      [6, 5.1, 1.75, 1.6],
      [8, 4.5, 1.45, 1.35],
    ])
      peak(g, x, z, r, h);
    for (const [x, z] of [
      [-12, -2.2],
      [-12, 0.3],
      [10.5, -4.45],
      [11.6, -1.9],
    ]) {
      cyl(g, "#626c76", x, 0.6, z, 0.6, 0.79, 1.2, 6);
      cyl(g, "#82858a", x, 1.29, z, 0.8, 0.65, 0.26, 6);
      rock(g, "#e18a44", x, 1.75, z, 0.35, 0.6, 0.35);
      rock(g, "#ffca68", x + 0.07, 1.66, z + 0.13, 0.2, 0.34, 0.18);
    }
    for (const [x, z] of [
      [10, -4.8],
      [11, -4.8],
      [12, -4.8],
      [12.35, -3.7],
      [12.55, -2.6],
    ]) {
      box(g, "#686d75", x, 0.56, z, 1.05, 1.12, 0.62);
      box(g, "#b9c6cb", x, 1.18, z, 1.13, 0.15, 0.7);
    }
    for (const [x, z, size] of [
      [-8.1, 2.8, 0.82],
      [-7.8, 3.4, 0.62],
      [1.5, -6.5, 0.8],
      [2.3, -6.2, 0.6],
      [5.8, 4, 0.95],
      [6.5, 3.9, 0.7],
    ]) {
      // Low juniper cushions collect snow along the sheltered foot of the ridge.
      for (let j = 0; j < 4; j++) {
        const a = j * 2.4,
          dx = x + Math.cos(a) * 0.27 * size,
          dz = z + Math.sin(a) * 0.27 * size;
        const h = (0.24 + 0.045 * j) * size;
        rock(
          g,
          j % 2 ? "#566e65" : "#647d73",
          dx,
          h * 0.54,
          dz,
          0.37 * size,
          h,
          0.32 * size,
        );
        rock(
          g,
          "#d8e3df",
          dx - 0.04 * size,
          h * 1.21,
          dz,
          0.26 * size,
          h * 0.4,
          0.23 * size,
        );
      }
    }
    flag(g, 11.8, 1.1, -4.8, "#b65e36");
  }
}
export function stonePaving(g: T.Group) {
  for (let d = 0.46; d < total; d += 0.88) {
    const p = position(d),
      q = position(d + 0.15),
      yaw = Math.atan2(q.x - p.x, q.z - p.z);
    for (const side of [-1, 1]) {
      const slab = box(
        g,
        Math.floor(d) % 3 ? "#c7bcb1" : "#d5cabb",
        p.x + side * 0.31 * Math.cos(yaw),
        0.069,
        p.z - side * 0.31 * Math.sin(yaw),
        0.58,
        0.035,
        0.76,
      );
      slab.rotation.y = yaw;
    }
  }
}
