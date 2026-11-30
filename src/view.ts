import * as T from "three";
import { batch, creature, cyl, knight, towerModel } from "./art";
import { Game, range } from "./game";
import {
  dist,
  enemyTypes,
  nodes,
  Point,
  position,
  pt,
  TowerId,
  towers,
} from "./data";
import { makeMap } from "./map";
const light = (s: T.Scene) => {
  s.add(new T.HemisphereLight(0xfff5d9, 0x9da88c, 1.85));
  const sun = new T.DirectionalLight(0xffe3b7, 2.35);
  sun.position.set(-9, 20, 12);
  s.add(sun);
  return sun;
};
export class View {
  renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  scene = new T.Scene();
  camera = new T.OrthographicCamera();
  private markers: HTMLButtonElement[] = [];
  private structures: (T.Group | null)[] = nodes.map(() => null);
  private keys = nodes.map(() => "");
  icons: Record<string, string> = {};
  private pools = new Map<string, T.Object3D[]>();
  private counts = new Map<string, number>();
  private resources = new Map<string, T.Object3D>();
  private ring: T.Mesh;
  private environment = makeMap();
  private lastEnvironmentTime = -1;
  private ray = new T.Raycaster();
  private plane = new T.Plane(new T.Vector3(0, 1, 0), 0);
  private pointer = new Map<number, Point>();
  private moved = false;
  selectAnchor(i: number) {
    const b = this.markers[i];
    if (b)
      this.anchor(
        parseFloat(b.style.left) || 50,
        parseFloat(b.style.top) || 50,
      );
  }
  previewRange = 0;
  anchor = (_x: number, _y: number) => {};
  dismiss = () => {};
  selected = -1;
  ground = (p: Point) => {};
  select = (_i: number) => {};
  hover: Point | null = null;
  aim = false;
  constructor(private host: HTMLElement) {
    const r = this.renderer;
    r.setPixelRatio(Math.min(devicePixelRatio, 1.65));
    r.setClearColor(0, 0);
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFSoftShadowMap;
    const c = r.domElement;
    c.id = "battlefield";
    this.host.prepend(c);
    const iconScene = new T.Scene();
    light(iconScene);
    const cam = new T.OrthographicCamera(-1.7, 1.7, 1.7, -1.7, 0.1, 40);
    r.setSize(156, 156, false);
    for (const key of [
      ...Object.keys(towers),
      "hero",
      "goblin",
      "wolf",
      "orc",
      "bat",
      "stone",
      "king",
    ]) {
      let obj =
        key === "hero"
          ? knight()
          : key in towers
            ? towerModel(key as TowerId)
            : creature(key);
      iconScene.add(obj);
      const bounds = new T.Box3().setFromObject(obj),
        middle = bounds.getCenter(new T.Vector3());
      const half = bounds.getSize(new T.Vector3()).length() * 0.425;
      cam.left = cam.bottom = -half;
      cam.top = cam.right = half;
      cam.position.copy(middle).add(new T.Vector3(3, 2.3, 5));
      cam.lookAt(middle);
      cam.updateProjectionMatrix();
      r.render(iconScene, cam);
      this.icons[key] = c.toDataURL();
      iconScene.remove(obj);
    }
    const sun = light(this.scene);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, {
      left: -19,
      right: 19,
      top: 18,
      bottom: -18,
    });
    sun.shadow.bias = -0.0007;
    sun.shadow.normalBias = 0.035;
    this.scene.add(this.environment.model);
    const ground = new T.Mesh(
      new T.PlaneGeometry(150, 150),
      new T.ShadowMaterial({ opacity: 0.18 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.4;
    ground.receiveShadow = true;
    this.scene.add(ground);
    nodes.forEach((p, i) => {
      const pad = new T.Group();
      cyl(pad, "#8b876c", 0, 0.092, 0, 0.99, 1.04, 0.18, 8);
      cyl(pad, "#ded0a6", 0, 0.2, 0, 0.9, 0.97, 0.14, 8);
      cyl(pad, "#afa784", 0, 0.282, 0, 0.72, 0.75, 0.04, 8);
      const base = batch(pad);
      base.position.set(p.x, 0, p.z);
      this.scene.add(base);
      const b = document.createElement("button");
      b.className = "marker";
      b.setAttribute("aria-label", "建造点 " + (i + 1));
      b.textContent = "+";
      host.append(b);
      b.onclick = () => this.select(i);
      this.markers.push(b);
    });
    const ringMat = new T.MeshBasicMaterial({
      color: 0xf9da72,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    this.ring = new T.Mesh(new T.RingGeometry(0.978, 1, 80), ringMat);
    this.ring.rotation.x = -Math.PI / 2;
    this.scene.add(this.ring);
    this.resources.set("hero", batch(knight()));
    this.resources.set("soldier", batch(knight(false)));
    for (const id of Object.keys(enemyTypes))
      this.resources.set(id, batch(creature(id)));
    for (const [id, col] of Object.entries({
      arrow: 0xc29a46,
      mage: 0xc388ff,
      cannon: 0x414e4b,
    })) {
      this.resources.set(
        id,
        new T.Mesh(
          new T.IcosahedronGeometry(id === "arrow" ? 0.082 : 0.15),
          new T.MeshBasicMaterial({ color: col }),
        ),
      );
    }
    for (const [id, col] of Object.entries({
      blast: 0xff8a34,
      burst: 0xffad46,
      heal: 0x6fe0a3,
      kill: 0xffdc71,
      build: 0xfbd581,
      shield: 0x8bd9ee,
      move: 0xc5eea1,
      leak: 0xff6553,
    })) {
      const m = new T.Mesh(
        new T.RingGeometry(0.8, 1, 28),
        new T.MeshBasicMaterial({ color: col, side: T.DoubleSide }),
      );
      m.rotation.x = -Math.PI / 2;
      this.resources.set("fx" + id, m);
    }
    for (const [id, col] of [
      ["bar", 0x454940],
      ["health", 0xcf5947],
    ] as const)
      this.resources.set(
        id,
        new T.Mesh(
          new T.PlaneGeometry(1, 0.092),
          new T.MeshBasicMaterial({ color: col }),
        ),
      );
    this.inputs();
    new ResizeObserver(() => this.resize()).observe(host);
    this.resize();
  }
  private resize() {
    const w = this.host.clientWidth,
      h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    const aspect = w / h,
      span = Math.max(26, 23.6 / aspect);
    Object.assign(this.camera, {
      left: (-span * aspect) / 2,
      right: (span * aspect) / 2,
      top: span / 2,
      bottom: -span / 2,
      near: 0.1,
      far: 100,
    });
    // Fixed three-quarter view: the forest entrance is upper left and the gate lower right.
    this.camera.position.set(30, 23.5, 15);
    this.camera.lookAt(0, 0.35, 0);
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
  }
  private point(x: number, y: number) {
    const b = this.host.getBoundingClientRect();
    this.ray.setFromCamera(
      new T.Vector2(
        ((x - b.left) / b.width) * 2 - 1,
        1 - ((y - b.top) / b.height) * 2,
      ),
      this.camera,
    );
    const v = new T.Vector3();
    this.ray.ray.intersectPlane(this.plane, v);
    return pt(v.x, v.z);
  }
  private inputs() {
    const c = this.renderer.domElement;
    c.oncontextmenu = (e) => e.preventDefault();
    c.onwheel = (e) => e.preventDefault();
    c.onpointerdown = (e) => {
      if (e.button !== 0) return;
      c.setPointerCapture(e.pointerId);
      this.pointer.set(e.pointerId, pt(e.clientX, e.clientY));
      this.moved = this.pointer.size > 1;
    };
    c.onpointermove = (e) => {
      this.hover = this.point(e.clientX, e.clientY);
      const start = this.pointer.get(e.pointerId);
      if (start && dist(start, pt(e.clientX, e.clientY)) >= 4) this.moved = true;
    };
    c.onpointercancel = (e) => {
      this.pointer.delete(e.pointerId);
      this.moved = true;
    };
    c.onpointerup = (e) => {
      if (!this.pointer.has(e.pointerId)) return;
      this.pointer.delete(e.pointerId);
      if (this.moved) return;
      const p = this.point(e.clientX, e.clientY);
      if ((p.x / 15) ** 2 + (p.z / 9.5) ** 2 > 1) {
        this.dismiss();
        return;
      }
      const i = nodes.findIndex((n) => dist(n, p) < 1.15);
      if (i >= 0 && !this.aim) this.select(i);
      else this.ground(p);
    };
  }
  private take(id: string) {
    let list = this.pools.get(id);
    if (!list) {
      list = [];
      this.pools.set(id, list);
    }
    const i = this.counts.get(id) || 0;
    this.counts.set(id, i + 1);
    if (!list[i]) {
      list[i] = this.resources.get(id)!.clone();
      this.scene.add(list[i]);
    }
    list[i].visible = true;
    return list[i];
  }
  draw(g: Game) {
    if (g.time !== this.lastEnvironmentTime) {
      this.environment.update(g.time);
      this.lastEnvironmentTime = g.time;
    }
    this.counts.clear();
    nodes.forEach((p, i) => {
      const t = g.slots[i],
        key = t ? t.type + t.level : "";
      if (this.keys[i] !== key) {
        const old = this.structures[i];
        if (old) {
          this.scene.remove(old);
          old.traverse((m) => {
            if (m instanceof T.Mesh) m.geometry.dispose();
          });
        }
        this.structures[i] = null;
        if (t) {
          const m = batch(towerModel(t.type, t.level));
          m.position.set(p.x, 0.28, p.z);
          this.structures[i] = m;
          this.scene.add(m);
        }
        this.keys[i] = key;
      }
      const v = new T.Vector3(p.x, t ? 1.15 : 0.39, p.z).project(this.camera),
        b = this.markers[i];
      if (i === this.selected) this.anchor((v.x + 1) * 50, (1 - v.y) * 50);
      b.style.left = (v.x + 1) * 50 + "%";
      b.style.top = (1 - v.y) * 50 + "%";
      b.classList.toggle("built", !!t);
      b.classList.toggle("chosen", i === this.selected);
      b.classList.toggle("off", this.aim);
      b.title = (t ? towers[t.type].name : "建造点") + " " + (i + 1);
    });
    const active = this.selected >= 0 && !this.aim,
      loc = this.aim ? this.hover : nodes[this.selected];
    this.ring.visible = !!loc && (active || this.aim);
    if (this.ring.visible && loc) {
      this.ring.position.set(loc.x, 0.12, loc.z);
      const t = g.slots[this.selected];
      this.ring.scale.setScalar(
        this.aim ? 3 : t ? range(t) : this.previewRange || 1.2,
      );
    }
    for (const e of g.enemies) {
      const m = this.take(e.type);
      m.position.set(
        e.p.x,
        (e.type === "bat" ? 1.05 : 0.07) +
          Math.abs(Math.sin(g.time * 7 + e.id)) * 0.07,
        e.p.z,
      );
      m.rotation.y = e.facing;
      m.scale.setScalar(e.flash > 0 ? 1.11 : 1);
      if (e.hp < e.max || e.type === "king") {
        const top = e.type === "king" ? 3.4 : e.type === "stone" ? 2 : 1.6;
        for (const id of ["bar", "health"]) {
          const bar = this.take(id);
          bar.position.copy(m.position);
          bar.position.y += top + (id === "health" ? 0.009 : 0);
          bar.quaternion.copy(this.camera.quaternion);
          bar.scale.x = id === "bar" ? 1 : e.hp / e.max;
          if (id === "health") bar.translateZ(0.015);
        }
      }
    }
    const h = g.hero;
    if (h.hp > 0) {
      const p = position(h.d),
        m = this.take("hero");
      m.position.set(p.x, 0.07, p.z);
      m.rotation.y = h.facing;
      const halo = this.take("fxmove");
      halo.position.set(p.x, 0.09, p.z);
      halo.scale.setScalar(0.61);
    }
    g.armies.forEach((s) => {
      if (s.hp <= 0) return;
      const m = this.take("soldier");
      m.position.set(s.stance.x, 0.06, s.stance.z);
      m.scale.setScalar(0.65);
      m.rotation.y = s.facing;
    });
    for (const s of g.shots) {
      const t = s.t / s.duration,
        m = this.take(s.type);
      m.position.set(
        s.a.x + (s.b.x - s.a.x) * t,
        2.05 * (1 - t) +
          0.68 * t +
          (s.type === "cannon" ? 2.6 : 0.36) * Math.sin(t * Math.PI),
        s.a.z + (s.b.z - s.a.z) * t,
      );
    }
    for (const f of g.fx) {
      const m = this.take("fx" + f.type);
      m.position.set(f.p.x, 0.12 + f.age * 0.15, f.p.z);
      m.scale.setScalar(
        0.22 +
          (f.type === "blast" ? 4.5 : f.type === "shield" ? 4 : 2.2) * f.age,
      );
    }
    this.pools.forEach((list, id) => {
      for (let i = this.counts.get(id) || 0; i < list.length; i++)
        list[i].visible = false;
    });
    this.renderer.render(this.scene, this.camera);
  }
}
