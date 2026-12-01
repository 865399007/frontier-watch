import * as T from "three";
import { Point, pt, dist } from "./data";
import { batch, boulder, rock, cyl } from "./art";

type Section = { left: Point; right: Point; d: number };
const mix = (a: Point, b: Point, t: number) =>
  pt(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t);

// Intersect each bank with the island rim so both openings have an actual cliff cut.
function boundary(origin: Point, dir: Point, rim: Point[]) {
  for (let i = 0; i < rim.length; i++) {
    const a = rim[i],
      b = rim[(i + 1) % rim.length],
      sx = b.x - a.x,
      sz = b.z - a.z;
    const det = dir.x * sz - dir.z * sx;
    if (Math.abs(det) < 1e-7) continue;
    const t = ((a.x - origin.x) * sz - (a.z - origin.z) * sx) / det;
    const u = ((a.x - origin.x) * dir.z - (a.z - origin.z) * dir.x) / det;
    if (t >= 0 && u >= 0 && u <= 1)
      return { p: pt(origin.x + t * dir.x, origin.z + t * dir.z), edge: i };
  }
  throw Error("溪岸未与地形边缘相交");
}
export function forestCreek(rim: Point[], props: T.Group, broad = false) {
  const bends = [
    [-9.95, -5.5],
    [-9.68, -4.2],
    [-8.83, -3.1],
    [-8.5, -1.2],
    [-9.5, 0.64],
    [-9.93, 2.43],
    [-9.58, 3.7],
    [-9, 4.85],
    [-8.82, 5.8],
  ];
  const curve = new T.CatmullRomCurve3(
    bends.map(([x, z]) => new T.Vector3(x, 0, z)),
  );
  const sections: Section[] = [];
  let d = 0;
  for (let i = 0; i <= 28; i++) {
    const t = i / 28,
      c = curve.getPointAt(t),
      v = curve.getTangentAt(t);
    const width =
      (broad ? 0.76 * (1 - Math.exp(-((c.z + 1.2) ** 2) / 2.6)) : 0) +
      0.68 +
      0.17 * Math.sin(3 * t * Math.PI + 0.8) +
      0.07 * Math.sin(8 * t * Math.PI);
    const rightWidth = width * (1 + 0.11 * Math.sin(t * 13));
    const left = pt(c.x - v.z * width, c.z + v.x * width),
      right = pt(c.x + v.z * rightWidth, c.z - v.x * rightWidth);
    sections.push({ left, right, d: 0 });
  }
  function opening(atEnd: boolean) {
    const s = atEnd ? sections[sections.length - 1] : sections[0],
      v = curve.getTangentAt(atEnd ? 1 : 0);
    const dir = pt(v.x * (atEnd ? 1 : -1), v.z * (atEnd ? 1 : -1));
    return {
      left: boundary(s.left, dir, rim),
      right: boundary(s.right, dir, rim),
    };
  }
  const head = opening(false),
    mouth = opening(true);
  sections.unshift({ left: head.left.p, right: head.right.p, d: 0 });
  sections.push({ left: mouth.left.p, right: mouth.right.p, d: 0 });
  sections.forEach((s, i) => {
    if (i)
      d += dist(
        mix(s.left, s.right, 0.5),
        mix(sections[i - 1].left, sections[i - 1].right, 0.5),
      );
    s.d = d;
  });
  type Cut = ReturnType<typeof boundary>;
  function arc(a: Cut, b: Cut) {
    const out = [a.p];
    let edge = a.edge;
    while (edge !== b.edge) {
      edge = (edge + 1) % rim.length;
      out.push(rim[edge]);
    }
    out.push(b.p);
    return out;
  }
  const west = arc(mouth.left, head.left),
    east = arc(head.right, mouth.right);
  const land = [
    west.concat(sections.slice(1, -1).map((s) => s.left)),
    east.concat(
      sections
        .slice(1, -1)
        .reverse()
        .map((s) => s.right),
    ),
  ];

  // Shape the shelf into the stream. Drowned stone, mud and grassy lips share the map light.
  const bankVerts: number[] = [],
    bankColors: number[] = [];
  function bankQuad(
    a: Point,
    b: Point,
    c: Point,
    e: Point,
    top: number,
    bottom: number,
    col: string,
  ) {
    const color = new T.Color(col);
    for (const [p, h] of [
      [a, top],
      [b, top],
      [c, bottom],
      [a, top],
      [c, bottom],
      [e, bottom],
    ] as const) {
      bankVerts.push(p.x, h, p.z);
      bankColors.push(color.r, color.g, color.b);
    }
  }
  for (let i = 1; i < sections.length; i++) {
    const a = sections[i - 1],
      b = sections[i];
    for (const edge of ["left", "right"] as const) {
      const other = edge === "left" ? "right" : "left";
      const x = mix(a[edge], a[other], 0.09),
        y = mix(b[edge], b[other], 0.09);
      bankQuad(a[edge], b[edge], y, x, 0, -0.09, "#9caa6c");
      bankQuad(
        x,
        y,
        mix(b[edge], b[other], 0.23),
        mix(a[edge], a[other], 0.23),
        -0.09,
        -0.32,
        "#a29879",
      );
    }
  }
  // The rock sill closes the terrain under the water where the cut meets the cliff.
  for (const opening of [head, mouth]) {
    const a = opening.left.p,
      b = opening.right.p;
    const inset = (p: Point) => pt(p.x * 0.96, p.z * 0.96);
    bankQuad(a, b, inset(b), inset(a), -0.15, -1.48, "#92826b");
  }
  const banks = new T.BufferGeometry();
  banks.setAttribute("position", new T.Float32BufferAttribute(bankVerts, 3));
  banks.setAttribute("color", new T.Float32BufferAttribute(bankColors, 3));
  banks.computeVertexNormals();
  const model = new T.Group(),
    bank = new T.Mesh(
      banks,
      new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }),
    );
  bank.receiveShadow = true;
  model.add(bank);

  const positions: number[] = [],
    colors: number[] = [],
    indices: number[] = [],
    lanes: number[] = [],
    distances: number[] = [];
  const cross = [-0.96, -0.59, -0.13, 0.34, 0.68, 0.96];
  const shallow = new T.Color("#91c6bb"),
    channel = new T.Color("#4c9fad"),
    dropColor = new T.Color("#76bbc0");
  function waterRow(s: Section, h: number, fall = false) {
    const first = lanes.length;
    cross.forEach((lane, k) => {
      const p = mix(s.left, s.right, (lane + 1) / 2);
      positions.push(p.x, h, p.z);
      lanes.push(lane);
      distances.push(s.d);
      const shelf = T.MathUtils.smoothstep(
        Math.abs(lane + 0.09 * Math.sin(s.d * 0.85)),
        0.38,
        0.97,
      );
      const color = channel.clone().lerp(shallow, shelf * 0.88);
      if (fall) color.lerp(dropColor, 0.75);
      colors.push(color.r, color.g, color.b);
      if (first && k) {
        const i = first + k,
          n = cross.length;
        indices.push(i - n - 1, i - 1, i - n, i - 1, i, i - n);
      }
    });
  }
  sections.forEach((s) => waterRow(s, -0.111));
  const last = sections[sections.length - 1],
    base = lanes.length;
  for (const [out, down] of [
    [0.12, 0.05],
    [0.24, 0.32],
    [0.32, 0.83],
    [0.34, 1.36],
  ]) {
    const extend = (p: Point) =>
      pt(p.x + (out * p.x) / 12, p.z + (out * p.z) / 9);
    waterRow(
      { left: extend(last.left), right: extend(last.right), d: d + down },
      -0.111 - down,
      true,
    );
  }
  const geo = new T.BufferGeometry(),
    pos = new T.Float32BufferAttribute(positions, 3);
  pos.setUsage(T.DynamicDrawUsage);
  geo.setAttribute("position", pos);
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const water = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({
      vertexColors: true,
      flatShading: true,
      roughness: 0.85,
      side: T.DoubleSide,
    }),
  );
  water.receiveShadow = true;
  model.add(water);
  for (const [i, side, size] of [
    [4, -0.74, 0.31],
    [5, -0.8, 0.16],
    [9, 0.85, 0.25],
    [17, 0.56, 0.29],
    [18, 0.72, 0.17],
    [23, -0.86, 0.39],
    [24, -0.65, 0.18],
    [28, 0.85, 0.25],
  ]) {
    const s = sections[i],
      p = mix(s.left, s.right, (side + 1) * 0.5);
    boulder(props, "#909987", p.x, -0.07, p.z, size, 0.52 * size, size * 0.76);
    if (i % 2 === 0) {
      const edge = side < 0 ? s.left : s.right;
      for (let j = 0; j < 3; j++) {
        const stem = cyl(
          props,
          "#899958",
          edge.x + 0.06 * j,
          0.13,
          edge.z + 0.04 * j,
          0,
          0.045,
          0.26 + 0.08 * j,
          3,
        );
        stem.rotation.z = 0.16 * (j - 1);
      }
    }
  }
  const frogs: { model: T.Group; start: Point; end: Point }[] = [];
  if (broad) {
    for (const [index, side] of [
      [4, 1],
      [20, 0],
      [24, 1],
      [26, 0],
    ]) {
      const section = sections[index];
      const bank = side ? section.right : section.left;
      for (let j = 0; j < 5; j++) {
        const angle = j * 2.4,
          x = bank.x + 0.23 * Math.cos(angle),
          z = bank.z + 0.24 * Math.sin(angle);
        const h = 0.5 + 0.09 * (j % 3);
        cyl(props, "#70814c", x, h / 2 - 0.07, z, 0.018, 0.025, h, 5);
        cyl(props, "#88673e", x, h - 0.07, z, 0.048, 0.048, 0.18, 6);
        const blade = cyl(
          props,
          "#899b58",
          x + 0.06,
          0.15,
          z,
          0,
          0.044,
          0.49,
          3,
        );
        blade.rotation.z = 0.26 * Math.cos(angle);
      }
      if (index !== 20 && index !== 24) continue;
      const parts = new T.Group();
      rock(parts, "#788749", 0, 0.09, 0, 0.13, 0.1, 0.19);
      rock(parts, "#92a55b", 0, 0.14, 0.13, 0.15, 0.09, 0.12);
      for (const sign of [-1, 1]) {
        rock(parts, "#536a42", sign * 0.13, 0.055, -0.08, 0.095, 0.065, 0.14);
        rock(parts, "#40503b", sign * 0.082, 0.211, 0.16, 0.03, 0.029, 0.028);
      }
      const frog = batch(parts);
      model.add(frog);
      const start = mix(section.left, section.right, side ? 1.12 : -0.12);
      const next = sections[index + 1];
      frogs.push({
        model: frog,
        start,
        end: mix(next.left, next.right, side ? 1.13 : -0.13),
      });
    }
  }
  return {
    land,
    rimArcs: [west, east],
    model,
    update(time: number) {
      frogs.forEach(({ model, start, end }, i) => {
        const t = (time + i * 2.6) % 12,
          back = t >= 6;
        const hop = Math.min(1, (t % 6) / 0.38),
          progress = back ? 1 - hop : hop;
        model.position.set(
          start.x + (end.x - start.x) * progress,
          0.012 + 0.24 * Math.sin(Math.PI * hop),
          start.z + (end.z - start.z) * progress,
        );
        model.rotation.y =
          Math.atan2(end.x - start.x, end.z - start.z) + (back ? Math.PI : 0);
      });
      for (let i = 0; i < lanes.length; i++) {
        const lane = lanes[i],
          along = distances[i],
          w = 1 - 0.64 * lane * lane;
        const wave =
          0.026 * Math.sin(along * 3.9 - time * 3.6 + lane * 1.7) +
          0.012 * Math.sin(along * 6 - time * 4.5 - lane * 2.1);
        if (i < base) pos.setY(i, positions[i * 3 + 1] + wave * w);
        else pos.setZ(i, positions[i * 3 + 2] + wave * w * 0.8);
      }
      pos.needsUpdate = true;
    },
  };
}
