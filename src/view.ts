import { PuppetAnimation } from "./puppet-animation";
import { FireAnimation, fireColors } from "./fire-animation";
import { CrossbowAnimation, poseFlyingBolt, type BoltFlight } from "./crossbow-animation";
import { CatapultAnimation, catapultHandoff } from "./catapult-animation";
import { buildSite } from "./build-site";
import {towerModel,guardModel,towerFootprint,disposeTowerRig} from "./tower-models";
import { makeTown } from "./town";
import { heroIds } from "./heroes";
import { towerScale, towerShotHeight, foundationHeight } from "./data";
import { mission, missions } from "./missions";
import { disposeMapMeshes } from "./art";
import { CombatFeedback, unitScale, attackColor } from "./combat-feedback";
import * as T from "three";
import { batch, creature, cyl, daylight, flag, knight, poseKnight } from "./art";
import { boltFlightTime, effectLifetime, Game, range, attackInterval, type FireMotion, type AttackCue, type ImpactCue } from "./game";
import {
  branches,
  approaches,
  dist,
  enemyTypes,
  nodes,
  roads,
  Point,
  pt,
  TowerId,
  towers,
  rules,
  waves,
} from "./data";
import { makeMap } from "./map";
const townHomeZoom = 1.235;
const townHomeCenter = new T.Vector2(0, 0.244);
const overviewPanLimit = 0.18;
const initialYaw = Math.atan2(30, 15);
const battleYaw = -.012;

// Keep the cap radius circular as the fill width and camera scale change.
function healthBarPart(geometry: T.PlaneGeometry, color: number, depthTest: boolean) {
  return new T.Mesh(geometry, new T.ShaderMaterial({
    uniforms: { tint: { value: new T.Color(color) } },
    transparent: true,
    depthTest,
    depthWrite: false,
    vertexShader: `
      varying vec2 offset;
      varying vec2 halfSize;
      void main() {
        halfSize = 0.5 * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
        offset = (uv * 2.0 - 1.0) * halfSize;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 tint;
      varying vec2 offset;
      varying vec2 halfSize;
      void main() {
        float radius = min(halfSize.x, halfSize.y);
        vec2 corner = abs(offset) - halfSize + radius;
        float edge = length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - radius;
        float alpha = 1.0 - smoothstep(-fwidth(edge), 0.0, edge);
        gl_FragColor = vec4(tint, alpha);
        #include <colorspace_fragment>
      }`,
  }));
}

function enemySkin(type:string, hit?:ImpactCue & {age:number}) {
  if (!hit || hit.age>=.075) return type;
  const flash = hit.kind==="mage" ? (hit.branch===1 ? "jade" : "ember") : "white";
  return flash+"-"+type;
}

export class View {
  renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: true,
  });
  scene = new T.Scene();
  camera = new T.OrthographicCamera();
  private waveMarkers: HTMLButtonElement[] = [];
  private readonly entrances = (approaches.length ? approaches : [roads[0]]).map(road => road.points[0]);
  callWave = () => {};
  private markers: HTMLButtonElement[] = [];
  private sites: ReturnType<typeof buildSite>[] = [];
  private structures: (T.Group | null)[] = nodes.map(() => null);
  private puppets = new Map<Game["armies"][number], PuppetAnimation>();
  private crossbows: (CrossbowAnimation | undefined)[] = [];
  private crossbowCues: {shot:NonNullable<AttackCue["crossbow"]>; target:T.Vector3; time:number}[] = [];
  private boltFlights: {flight:BoltFlight; skin:string; targetId:number; target:T.Vector3; flash?:AttackCue}[] = [];
  private furnaces: (FireAnimation | undefined)[] = [];
  private furnaceCues = new Map<number,{time:number;motion:FireMotion}>();
  private coreLights: (T.Object3D | undefined)[] = [];
  private catapults: (CatapultAnimation | undefined)[] = [];
  private catapultCues = new Map<number, { target: Point; time: number }>();
  private stoneOrigins = new WeakMap<Point, T.Vector3>();
  private keys = nodes.map(() => "");
  readonly icons: Record<string,string> = Object.fromEntries(
    Object.entries(import.meta.glob<string>("./unit-icons/*.png",{eager:true,query:"?url",import:"default"}))
      .map(([path,url])=>[path.slice(path.lastIndexOf("/")+1,-4),url])
  );
  private pools = new Map<string, T.Object3D[]>();
  private counts = new Map<string, number>();
  private resources = new Map<string, T.Object3D>();
  private ring: T.Mesh;
  private slowRing: T.Mesh;
  private environment: ReturnType<typeof makeMap>;
  private previewMaps=new Map<string,ReturnType<typeof makeMap>>();
  private shadowGround:T.Mesh;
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
  rallySelected = false;
  ground = (p: Point) => {};
  heroSelected = false;
  selectHero = () => {};
  private heroPosition: Point | null = null;
  private hitsHero(x: number, y: number, padding: number) {
    if (!this.heroPosition || this.aim || this.heroSelected || this.host.classList.contains("mission-home")) return false;
    const p = this.heroPosition, bounds = this.host.getBoundingClientRect();
    const foot = new T.Vector3(p.x, 0.07, p.z).project(this.camera);
    const head = new T.Vector3(p.x, 0.07 + 1.8 * unitScale, p.z).project(this.camera);
    const centerX = bounds.left + (1 + foot.x) * bounds.width / 2;
    const top = bounds.top + (1 - head.y) * bounds.height / 2;
    const bottom = bounds.top + (1 - foot.y) * bounds.height / 2;
    const radius = Math.max(padding, (bottom - top) * 0.45 + padding * 0.35);
    return Math.hypot(x - centerX, y - T.MathUtils.clamp(y, top, bottom)) <= radius;
  }
  findHeroPath(from: Point, to: Point) {
    return this.environment.findHeroPath(from, to);
  }
  select = (_i: number) => {};
  hover: Point | null = null;
  aim = false;
  aimRadius = 3;
  readonly feedback: CombatFeedback;
  constructor(private host: HTMLElement, openingPicker: boolean) {
    this.environment = makeMap(!openingPicker);
    this.feedback = new CombatFeedback(host, this.camera);
    const r = this.renderer;
    r.setPixelRatio(Math.min(devicePixelRatio, 1.65));
    r.setClearColor(0, 0);
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFSoftShadowMap;
    const c = r.domElement;
    c.id = "battlefield";
    this.host.prepend(c);
    const { sun } = daylight(this.scene);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, {
      left: -19,
      right: 19,
      top: 18,
      bottom: -18,
    });
    sun.shadow.bias = -0.00025;
    sun.shadow.normalBias = 0.035;
    this.scene.add(this.environment.model);
    const ground = this.shadowGround = new T.Mesh(
      new T.PlaneGeometry(150, 150),
      new T.ShadowMaterial({ opacity: 0.18 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -this.environment.cliffDepth - 0.04;
    ground.receiveShadow = true;
    this.scene.add(ground);
    if(openingPicker)this.previewMaps.set(mission.id,this.environment);
    else nodes.forEach((p, i) => {
      const site=buildSite(i);
      site.root.position.set(p.x,0,p.z);
      this.scene.add(site.root);
      this.sites.push(site);
      const b = document.createElement("button");
      b.className = "marker";
      b.setAttribute("aria-label", "建造点 " + (i + 1));
      b.type = "button";
      host.append(b);
      b.onclick = e => {
        if (this.rallySelected && e.detail) {
          this.ground(this.point(e.clientX, e.clientY));
          return;
        }
        // The transparent tower button can overlap the knight; keep its center available for building.
        const bounds = b.getBoundingClientRect();
        const towerDistance = Math.hypot(e.clientX - bounds.left - bounds.width/2, e.clientY - bounds.top - bounds.height/2);
        if (e.detail && towerDistance > 8 && this.hitsHero(e.clientX, e.clientY, 8)) this.selectHero();
        else this.select(i);
      };
      this.markers.push(b);
    });
    for (let i = 0; i < this.entrances.length; i++) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "wave-entry";
      button.hidden = true;
      button.onclick = () => this.callWave();
      host.append(button);
      this.waveMarkers.push(button);
    }
    const ringMat = new T.MeshBasicMaterial({
      color: 0xf9da72,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    this.ring = new T.Mesh(new T.RingGeometry(0.978, 1, 80), ringMat);
    this.ring.rotation.x = -Math.PI / 2;
    this.scene.add(this.ring);
    this.slowRing=new T.Mesh(new T.RingGeometry(2.43,2.5,64),
      new T.MeshBasicMaterial({color:0x83e0f4,transparent:true,opacity:.82,depthWrite:false}));
    this.slowRing.rotation.x=-Math.PI/2;
    this.slowRing.visible=false;
    this.scene.add(this.slowRing);
    for (const id of heroIds) this.resources.set(id, knight(true, "soldier", 1, undefined, id));
    const rallyFlag = new T.Group();
    flag(rallyFlag, 0, 0, 0, "#49869a");
    this.resources.set("rallyFlag", batch(rallyFlag));
    for (const role of ["soldier", "pike", "hammer"] as const)
      this.resources.set(role, knight(false, role));
    const allyBar = new T.Group();
    const barGeometry = new T.PlaneGeometry(1, 1);
    for (const color of [0x344839, 0x95da73]) {
      const part = healthBarPart(barGeometry, color, false);
      part.renderOrder = 10 + allyBar.children.length;
      allyBar.add(part);
    }
    this.resources.set("allyBar", allyBar);
    const flashes = {
      white: new T.MeshBasicMaterial({color:0xfffdf0}),
      ember: new T.MeshBasicMaterial({color:fireColors.ember}),
      jade: new T.MeshBasicMaterial({color:fireColors.jade}),
    };
    for (const id of Object.keys(enemyTypes)) {
      const normal = batch(creature(id));
      this.resources.set(id, normal);
      for (const [name,material] of Object.entries(flashes)) {
        const flash = normal.clone();
        flash.traverse(part => { if (part instanceof T.Mesh) part.material=material; });
        this.resources.set(name+"-"+id,flash);
      }
    }
    for (const [id, col] of Object.entries({
      mage: fireColors.ember,
      "ember-trail": fireColors.mantle,
      cannon: 0x414e4b,
    })) {
      this.resources.set(
        id,
        new T.Mesh(
          new T.IcosahedronGeometry(0.15),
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
        new T.MeshBasicMaterial({ color: col, side: T.DoubleSide, transparent: true, depthWrite: false }),
      );
      m.rotation.x = -Math.PI / 2;
      this.resources.set("fx" + id, m);
    }
    for (const [id, col] of [
      ["bar", 0x454940],
      ["health", 0xcf5947],
    ] as const) {
      const part = healthBarPart(barGeometry, col, true);
      part.renderOrder = id === "bar" ? 8 : 9;
      this.resources.set(id, part);
    }
    this.townControls.camera.zoom = townHomeZoom;
    this.inputs();
    this.camera.zoom = 1.15;
    new ResizeObserver(() => this.resize()).observe(host);
    this.resize();
  }
  // Camera-space offsets in fractions of the unzoomed view's half extents.
  private battleControls = { angle: 0, zoomCenter: new T.Vector2(), camera: this.camera };
  private battleTransition: {start:number; duration:number; yawOffset:number; zoom:number; center:T.Vector2} | null = null;
  private townControls = { angle: 0, zoomCenter: townHomeCenter.clone(), camera: new T.PerspectiveCamera(20,1,1,650) };
  private townReset?: { start: number; angle: number; zoom: number; center: T.Vector2 };
  private town?: ReturnType<typeof makeTown>;
  drawTown(delta: number, height: number) {
    const reset = this.townReset;
    if (reset) {
      const progress = T.MathUtils.smoothstep(performance.now() - reset.start, 0, 500);
      const remaining = 1 - progress;
      this.townControls.angle = reset.angle * remaining;
      this.townControls.camera.zoom = townHomeZoom + (reset.zoom - townHomeZoom) * remaining;
      this.townControls.zoomCenter.copy(townHomeCenter).lerp(reset.center, remaining);
      if (remaining === 0) this.townReset = undefined;
    }
    if(!this.town){
      this.town=makeTown();
      // The portal opens this existing scene in the same WebGL context.
      void this.renderer.compileAsync(this.scene,this.camera).catch(console.warn);
    }
    this.town.render(this.renderer, delta, height, this.townControls);
    return this.town.lightingReady;
  }
  preparePreview(target:typeof mission){
    let map=this.previewMaps.get(target.id);
    if(!map){
      map=makeMap(false,target);
      this.previewMaps.set(target.id,map);
    }
    return map;
  }
  showPreview(target:typeof mission,neighbors:typeof missions){
    const next=this.preparePreview(target);
    if(next!==this.environment){
      this.scene.remove(this.environment.model);
      this.environment=next;
      this.scene.add(next.model);
      this.shadowGround.position.y=-next.cliffDepth-.04;
    }
    this.frameMissionPreview();
    for(const [id,map] of this.previewMaps){
      if(id===target.id || neighbors.some(m=>m.id===id))continue;
      this.previewMaps.delete(id);
      disposeMapMeshes(map.model);
    }
  }
  private frameMissionPreview() {
    this.battleControls.angle = -initialYaw;
    this.camera.zoom = 0.68;
    this.battleControls.zoomCenter.y = -.25 / this.camera.zoom;
    this.resize();
  }
  startBattleIntro() {
    this.frameBattle(800);
  }
  private frameBattle(duration:number) {
    const offset=this.battleControls.angle + initialYaw - battleYaw;
    this.battleTransition={
      start:performance.now(),duration:matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : duration,
      yawOffset:Math.atan2(Math.sin(offset),Math.cos(offset)),zoom:this.camera.zoom,
      center:this.battleControls.zoomCenter.clone(),
    };
  }
  private resize() {
    const w = this.host.clientWidth,
      h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.feedback.resize(w, h, this.renderer.getPixelRatio());
    this.updateCamera(w / h);
    const previous = document.getElementById("previous-map");
    const next = document.getElementById("next-map");
    if (!this.host.classList.contains("mission-home") || !previous?.offsetWidth || !next?.offsetWidth) return;
    const left = previous.getBoundingClientRect();
    const right = next.getBoundingClientRect();
    const viewport = this.host.getBoundingClientRect();
    const midpoint = (left.right + right.left) / 2;
    const targetX = 2 * (midpoint - viewport.left) / viewport.width - 1;
    const point = new T.Vector3();
    const rimX = this.environment.rim.map(p => point.set(p.x, 0, p.z).project(this.camera).x);
    const centerX = (Math.min(...rimX) + Math.max(...rimX)) / 2;
    this.battleControls.zoomCenter.x += (centerX - targetX) / this.camera.zoom;
    const title = document.getElementById("home-name")!;
    const baseY = Math.min(...this.environment.rim.map(p =>
      point.set(p.x, -this.environment.cliffDepth, p.z).project(this.camera).y));
    const baseBottom = viewport.top + (1 - baseY) * viewport.height / 2;
    const lift = Math.max(0, baseBottom + 16 - title.getBoundingClientRect().top);
    this.battleControls.zoomCenter.y -= 2 * lift / (viewport.height * this.camera.zoom);
    this.updateCamera(w / h);
  }
  private updateCamera(aspect: number) {
    const yaw = initialYaw + this.battleControls.angle;
    const cos = Math.cos(yaw),
      sin = Math.sin(yaw);
    const halfWidth = Math.max(
      ...this.environment.rim.map((p) => Math.abs(p.x * cos - p.z * sin)),
    );
    // Reserve 4% on either side at neutral zoom, including room for the waterfall.
    const span = Math.max(25.42, (2 * halfWidth) / (0.92 * aspect));
    Object.assign(this.camera, {
      left: ((this.battleControls.zoomCenter.x - 1) * span * aspect) / 2,
      right: ((this.battleControls.zoomCenter.x + 1) * span * aspect) / 2,
      top: ((this.battleControls.zoomCenter.y + 1) * span) / 2,
      bottom: ((this.battleControls.zoomCenter.y - 1) * span) / 2,
      near: 0.1,
      far: 100,
    });
    const radius = Math.hypot(30, 15);
    this.camera.position.set(
      radius * Math.sin(yaw),
      0.11 + radius * Math.tan(T.MathUtils.degToRad(34.5)),
      radius * Math.cos(yaw),
    );
    this.camera.lookAt(0, 0.11, 0);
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
    const townRoute = (target: EventTarget | null) =>
      target instanceof Element ? target.closest<HTMLElement>("[data-town-route]")?.dataset.townRoute : undefined;
    // Keep the town visible until the browser dispatches the tap's click.
    // Opening a hall on pointerup can send that click to the item underneath.
    let tappedTownRoute: string | undefined;
    document.body.addEventListener("click", e => {
      const route = e.detail === 0 ? townRoute(e.target) : tappedTownRoute;
      tappedTownRoute = undefined;
      if (route && !document.getElementById("town-page")!.hidden &&
          (townRoute(e.target) || e.target === c)) {
        location.hash = route;
      }
    });
    window.addEventListener("hashchange", () => { tappedTownRoute = undefined; });
    document.getElementById("battle-reset")!.onclick = () => this.frameBattle(500);
    document.getElementById("town-reset")!.onclick = () => {
      const state = this.townControls;
      if (this.townReset) return;
      this.townReset = {
        start: performance.now(),
        angle: Math.atan2(Math.sin(state.angle), Math.cos(state.angle)),
        zoom: state.camera.zoom,
        center: state.zoomCenter.clone(),
      };
    };
    const isTown = () => this.host.classList.contains("town-open");
    const isPreview = () => this.host.classList.contains("mission-home") && !isTown();
    const minMapZoom = () => isTown() ? 0.82 : 0.75;
    const limitPan = (center: T.Vector2, zoom: number) => {
      const limit = overviewPanLimit + 0.7 * (1 - minMapZoom() / zoom);
      center.clampScalar(-limit, limit);
    };
    const controls = () => isTown() ? this.townControls : this.battleControls;
    const update = () => {
      if (!isTown()) this.updateCamera(this.host.clientWidth / this.host.clientHeight);
    };
    const mapSurface = (target: EventTarget | null) => target === c || !!townRoute(target) ||
      (target instanceof Element && !!target.closest(".marker, .wave-entry"));
    this.host.addEventListener("contextmenu", e => {
      if (mapSurface(e.target)) e.preventDefault();
    });
    this.host.addEventListener(
      "wheel",
      (e) => {
        if (
          e.target !== c && !townRoute(e.target) &&
          !(e.target instanceof Element && e.target.closest(".marker"))
        )
          return;
        e.preventDefault();
        if (isPreview()) return;
        this.battleTransition = null;
        const bounds = this.host.getBoundingClientRect();
        const unit =
          e.deltaMode === WheelEvent.DOM_DELTA_LINE
            ? 16
            : e.deltaMode === WheelEvent.DOM_DELTA_PAGE
              ? bounds.height
              : 1;
        const state = controls();
        if (isTown()) this.townReset = undefined;
        const previous = state.camera.zoom;
        const next = T.MathUtils.clamp(
          previous * Math.exp(-e.deltaY * unit * 0.0018),
          minMapZoom(),
          3,
        );
        if (previous === next) return;
        const shift = 1 / previous - 1 / next;
        state.zoomCenter.x +=
          (((e.clientX - bounds.left) / bounds.width) * 2 - 1) * shift;
        const centerY = isTown() ? document.getElementById("town-page")!.clientHeight / 2 : bounds.height / 2;
        state.zoomCenter.y += 2 * (centerY - (e.clientY - bounds.top)) / bounds.height * shift;
        limitPan(state.zoomCenter, next);
        state.camera.zoom = next;
        update();
        if (this.aim) this.hover = this.point(e.clientX, e.clientY);
      },
      { passive: false },
    );
    const onRoad = (p: Point) =>
      roads.some(({points: path}) => path.slice(1).some((b, i) => {
        const a = path[i],
          dx = b.x - a.x,
          dz = b.z - a.z;
        const t = Math.max(
          0,
          Math.min(
            1,
            ((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1),
          ),
        );
        return Math.hypot(p.x - a.x - t * dx, p.z - a.z - t * dz) < 0.96;
      }));
    let dragMode: "pan" | "rotate" | null = null;
    let lastX = 0, lastY = 0;
    const touches = new Map<number, Point>();
    let pinch: { span: number; bearing: number; zoom: number; yaw: number; center: T.Vector2 } | null = null;
    const resetPinch = () => {
      pinch = null;
      if (touches.size !== 2) return;
      const [a, b] = [...touches.values()];
      const state = controls();
      pinch = {
        span: Math.max(1, dist(a, b)), bearing: Math.atan2(b.z - a.z, b.x - a.x),
        zoom: state.camera.zoom, yaw: state.angle,
        center: state.zoomCenter.clone(),
      };
    };
    const background = (e: PointerEvent) =>
      e.target === c || !!townRoute(e.target) || e.target === document.body;
    document.body.addEventListener("pointerdown", (e) => {
      tappedTownRoute = undefined;
      if (isTown() && mapSurface(e.target)) this.townReset = undefined;
      if (e.pointerType === "mouse" && e.button === 2) {
        if (isPreview() || !mapSurface(e.target)) return;
        e.preventDefault();
        this.battleTransition = null;
        c.setPointerCapture(e.pointerId);
        this.pointer.set(e.pointerId, pt(e.clientX, e.clientY));
        this.moved = true;
        dragMode = "pan";
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }
      if (e.button !== 0) return;
      if (background(e) || (e.target instanceof Element && e.target.closest(".marker"))) {
        this.battleTransition = null;
      }
      if (!background(e)) return;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      this.pointer.set(e.pointerId, pt(e.clientX, e.clientY));
      this.moved = this.pointer.size > 1;
      if (e.pointerType === "touch") {
        touches.set(e.pointerId, pt(e.clientX, e.clientY));
        resetPinch();
      }
      const p = this.point(e.clientX, e.clientY);
      const blank = isTown() || isPreview() ||
        e.target !== c ||
        (!onRoad(p) && nodes.every((n) => dist(n, p) >= 1.15));
      dragMode = null;
      if (blank && !this.moved && !this.aim && this.selected < 0) {
        if (isPreview()) {
          dragMode = e.pointerType === "mouse" && e.shiftKey ? null : "rotate";
        } else if (e.pointerType === "mouse") {
          dragMode = e.shiftKey ? "pan" : "rotate";
        } else {
          dragMode = e.shiftKey ? "rotate" : "pan";
        }
        lastX = e.clientX;
        lastY = e.clientY;
      }
    });
    document.body.addEventListener("pointermove", (e) => {
      if (e.target === c) this.hover = this.point(e.clientX, e.clientY);
      const state = controls();
      const start = this.pointer.get(e.pointerId);
      if (!start) return;
      if (touches.has(e.pointerId)) touches.set(e.pointerId, pt(e.clientX, e.clientY));
      if (pinch) {
        const [a, b] = [...touches.values()];
        state.angle = pinch.yaw + Math.atan2(b.z - a.z, b.x - a.x) - pinch.bearing;
        if (!isPreview()) {
          state.camera.zoom = T.MathUtils.clamp(pinch.zoom * dist(a, b) / pinch.span, minMapZoom(), 3);
          // Preserve the island origin's screen position while twisting and zooming.
          state.zoomCenter.copy(pinch.center).multiplyScalar(pinch.zoom / state.camera.zoom);
          limitPan(state.zoomCenter, state.camera.zoom);
        }
        update();
        return;
      }
      if (dist(start, pt(e.clientX, e.clientY)) >= 6) this.moved = true;
      if (this.moved && dragMode) {
        const width = this.host.clientWidth, height = this.host.clientHeight;
        const dx = e.clientX - lastX, dy = e.clientY - lastY;
        if (dragMode === "rotate") {
          state.angle -= dx * Math.PI / width;
        } else {
          state.zoomCenter.x -= 2 * dx / (width * state.camera.zoom);
          state.zoomCenter.y += 2 * dy / (height * state.camera.zoom);
          limitPan(state.zoomCenter, state.camera.zoom);
        }
        lastX = e.clientX;
        lastY = e.clientY;
        update();
      }
    });
    const cancel = (e: PointerEvent) => {
      if (!this.pointer.delete(e.pointerId)) return;
      if (touches.delete(e.pointerId)) resetPinch();
      this.moved = true;
      dragMode = null;
    };
    document.body.addEventListener("pointercancel", cancel);
    document.body.addEventListener("lostpointercapture", cancel);
    document.body.addEventListener("pointerup", (e) => {
      if (!this.pointer.delete(e.pointerId)) return;
      if (touches.delete(e.pointerId)) resetPinch();
      dragMode = null;
      if (this.moved) return;
      if (isTown()) {
        let route = townRoute(e.target);
        if (!route && e.target === c && this.town) {
          const rect = c.getBoundingClientRect();
          this.ray.setFromCamera(new T.Vector2(2*(e.clientX-rect.left)/rect.width-1,
            1-2*(e.clientY-rect.top)/rect.height), this.townControls.camera);
          route = this.town.pick(this.ray);
        }
        tappedTownRoute = route;
        return;
      }
      const p = this.point(e.clientX, e.clientY);
      const inside = e.target === c && (p.x / 15) ** 2 + (p.z / 9.5) ** 2 <= 1;
      const i = inside ? nodes.findIndex((n) => dist(n, p) < 1.15) : -1;
      if (this.aim) {
        if (inside) this.ground(p);
        else this.dismiss();
        return;
      }
      if (this.rallySelected && e.target === c) {
        this.ground(p);
        return;
      }
      if (e.target === c && this.hitsHero(e.clientX, e.clientY, e.pointerType === "mouse" ? 20 : 26)) {
        this.selectHero();
        return;
      }
      if (i >= 0) {
        this.select(i);
        return;
      }
      if (this.selected >= 0) {
        if (onRoad(p) && inside) this.ground(p);
        else this.dismiss();
        return;
      }
      if (this.heroSelected && e.target === c) {
        this.ground(p);
        return;
      }
    });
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
      const object = list[i];
      if (id.startsWith("fx") && object instanceof T.Mesh) object.material = object.material.clone();
      this.scene.add(object);
    }
    list[i].visible = true;
    return list[i];
  }
  private drawAllyBar(p: Point, hp: number, maxHP: number, hero: boolean) {
    if (this.host.classList.contains("mission-home")) return;
    const pixel = (this.camera.top - this.camera.bottom) / (this.camera.zoom * this.host.clientHeight);
    const width = T.MathUtils.clamp((hero ? 1.4 : 1.0) / pixel, hero ? 28 : 20, hero ? 48 : 34);
    const height = hero ? 6 : 5;
    const bar = this.take("allyBar");
    bar.quaternion.copy(this.camera.quaternion);
    bar.position.set(p.x, 0.07, p.z);
    bar.translateY(-(height / 2 + 1) * pixel);
    const [track, fill] = bar.children;
    const innerWidth = (width - 2) * T.MathUtils.clamp(hp / maxHP, 0, 1);
    track.scale.set(width * pixel, height * pixel, 1);
    fill.scale.set(innerWidth * pixel, (height - 1.5) * pixel, 1);
    fill.position.x = (innerWidth - width + 2) * pixel / 2;
  }
  private updateWaveMarkers(g: Game) {
    const waiting = g.phase === "rest" || g.phase === "ready";
    const count = waiting ? waves[g.wave].reduce((sum, group) => sum + group[1], 0) : 0;
    const lanes = this.entrances.length;
    const seconds = g.phase === "rest" ? String(Math.max(0, Math.ceil(g.rest))) : "";
    this.waveMarkers.forEach((button, i) => {
      // Enemies use consecutive sequence numbers to cycle through the entrances.
      const order = (i - g.seq % lanes + lanes) % lanes;
      button.hidden = order >= count;
      if (button.hidden) return;
      const p = this.entrances[i];
      const screen = new T.Vector3(p.x, 0.5, p.z).project(this.camera);
      button.style.left = `clamp(24px, ${(screen.x + 1) * 50}%, calc(100% - 24px))`;
      button.style.top = `clamp(46px, ${(1 - screen.y) * 50}%, calc(100% - 7px))`;
      button.style.setProperty("--remaining", (g.phase === "rest" ? g.rest / rules.rest : 1) * 100 + "%");
      button.disabled = g.paused;
      if (button.textContent !== seconds) button.textContent = seconds;
      const label = "入口 " + (i + 1) + "，" + (seconds ? "剩余 " + seconds + " 秒，提前" : "") + "开始第 " + (g.wave + 1) + " 波";
      if (button.title !== label) {
        button.title = label;
        button.setAttribute("aria-label", label);
      }
    });
  }

  attack(cue: AttackCue, time: number) {
    if (cue.crossbow) {
      const target=new T.Vector3(cue.target.x, cue.crossbow.flying ? 1.5 : .68*unitScale, cue.target.z);
      this.crossbowCues.push({shot:cue.crossbow,target,time});
      return;
    }
    this.feedback.attack(cue);
    if (cue.kind !== "cannon" && !(cue.kind==="mage" && cue.height===towerShotHeight)) return;
    const index = nodes.findIndex(p => p.x === cue.source.x && p.z === cue.source.z);
    if (index < 0) return;
    if (cue.kind==="cannon") this.catapultCues.set(index, { target: cue.target, time });
    else if (cue.fireMotion || !this.furnaceCues.has(index))
      this.furnaceCues.set(index,{time,motion:cue.fireMotion ?? "shot"});
  }
  draw(g: Game, delta: number) {
    if(this.host.classList.contains("mission-home")){
      this.ring.visible=false;
      this.environment.update(g.time);
      this.renderer.render(this.scene,this.camera);
      return;
    }
    const transition=this.battleTransition;
    if (transition) {
      const t=transition.duration ? T.MathUtils.smoothstep(performance.now()-transition.start,0,transition.duration) : 1;
      const aspect=this.host.clientWidth/this.host.clientHeight;
      // Keep the same stretch of road visible on narrower screens.
      const halfWidth=Math.max(...this.environment.rim.map(p=>Math.abs(p.x*Math.cos(battleYaw)-p.z*Math.sin(battleYaw))));
      const span=Math.max(25.42,2*halfWidth/(.92*aspect));
      const zoom=Math.min(2.11,span*aspect/26);
      this.battleControls.angle=battleYaw-initialYaw+transition.yawOffset*(1-t);
      this.camera.zoom=T.MathUtils.lerp(transition.zoom,zoom,t);
      this.battleControls.zoomCenter.set(
        T.MathUtils.lerp(transition.center.x,-.50/(span*aspect),t),
        T.MathUtils.lerp(transition.center.y,0,t)
      );
      this.updateCamera(aspect);
      if(t===1)this.battleTransition=null;
    }
    this.feedback.shakeCamera();
    if (!this.host.classList.contains("mission-home")) this.updateWaveMarkers(g);
    if (g.time < this.lastEnvironmentTime) this.boltFlights.length=0;
    if (g.time !== this.lastEnvironmentTime) {
      this.environment.update(g.time);
      this.lastEnvironmentTime = g.time;
    }
    this.counts.clear();
    nodes.forEach((p, i) => {
      const t = g.slots[i],
        key = t ? t.type + t.level + (t.branch ?? "") : "";
      if (this.keys[i] !== key) {
        this.sites[i].setFootprint(t ? towerFootprint(t.type,t.level,t.branch) : undefined);
        const old = this.structures[i];
        if (old) {
          this.scene.remove(old);
          disposeTowerRig(old);
        }
        this.structures[i] = null;
        this.furnaces[i]?.dispose();
        this.furnaces[i] = undefined;
        this.coreLights[i] = undefined;
        this.catapults[i] = undefined;
        this.crossbows[i] = undefined;
        if (t) {
          const m=towerModel(t.type,t.level,t.branch);
          m.scale.setScalar(towerScale);
          m.position.set(p.x, foundationHeight, p.z);
          this.structures[i] = m;
          if (t.type === "arrow") this.crossbows[i] = new CrossbowAnimation(m);
          if (t.type === "mage") {
            this.coreLights[i] = m.getObjectByName("coreLight");
            this.furnaces[i] = new FireAnimation(m);
          }
          if (t.type === "cannon") this.catapults[i] = new CatapultAnimation(m);
          this.scene.add(m);
        }
        this.keys[i] = key;
      }
      const cue = this.catapultCues.get(i);
      if (cue) {
        this.catapults[i]?.fire(p, cue.target, cue.time);
        this.catapultCues.delete(i);
      }
      const fire = this.furnaceCues.get(i);
      if (fire) {
        if (t?.type==="mage") this.furnaces[i]?.fire(fire.time,fire.motion,attackInterval(t));
        this.furnaceCues.delete(i);
      }
      this.furnaces[i]?.update(g.time,!!t?.beam);
      this.catapults[i]?.update(g.time);
      const v = new T.Vector3(p.x, t ? foundationHeight + 1.2 * towerScale : 0.16, p.z).project(this.camera),
        b = this.markers[i];
      if (i === this.selected) this.anchor((v.x + 1) * 50, (1 - v.y) * 50);
      b.style.left = (v.x + 1) * 50 + "%";
      b.style.top = (1 - v.y) * 50 + "%";
      b.classList.toggle("built", !!t);
      b.classList.toggle("chosen", i === this.selected);
      b.classList.toggle("off", this.aim);
      b.title = (t ? (t.branch === undefined ? towers[t.type].name : branches[t.type][t.branch].name) : "建造点") + " " + (i + 1);
    });
    const active = this.selected >= 0 && !this.aim,
      loc = this.aim ? this.hover : nodes[this.selected];
    this.ring.visible = !!loc && (active || this.aim);
    if (this.ring.visible && loc) {
      this.ring.position.set(loc.x, 0.12, loc.z);
      const t = g.slots[this.selected];
      this.ring.scale.setScalar(
        this.aim ? this.aimRadius : t ? range(t) : this.previewRange || 1.2,
      );
    }

    this.slowRing.visible=!!g.slowZone;
    if(g.slowZone)this.slowRing.position.set(g.slowZone.p.x,.13,g.slowZone.p.z);
    for (const e of g.enemies) {
      const reaction = this.feedback.contact(e.id);
      const m = this.take(enemySkin(e.type,reaction));
      m.position.set(
        e.p.x,
        (e.type === "bat" ? 1.05 : 0.07) +
          Math.abs(Math.sin(g.time * 7 + e.id)) * 0.07,
        e.p.z,
      );
      m.rotation.y = e.facing;
      this.feedback.pose(m, reaction);
      if (e.hp < e.max || e.type === "king") {
        const top = e.type === "king" ? 3.4 : e.type === "stone" ? 2 : 1.6;
        for (const id of ["bar", "health"]) {
          const bar = this.take(id);
          bar.position.copy(m.position);
          bar.position.y += top * unitScale + (id === "health" ? 0.009 : 0);
          bar.quaternion.copy(this.camera.quaternion);
          bar.scale.set((id === "bar" ? 1 : T.MathUtils.clamp(e.hp / e.max, 0, 1)) * unitScale, 0.092, 1);
          if (id === "health") {
            bar.translateX((bar.scale.x - unitScale) / 2);
            bar.translateZ(0.015);
          }
        }
      }
    }
    for (const hit of this.feedback.deathPoses()) {
      if (!hit.lethal || hit.age >= 0.215) continue;
      const m = this.take(enemySkin(hit.type,hit));
      m.position.set(hit.p.x, hit.type === "bat" ? 1.05 : 0.07, hit.p.z);
      m.rotation.y = hit.facing;
      this.feedback.pose(m, hit);
    }
    const h = g.hero;
    this.heroPosition = h.hp > 0 ? h.p : null;
    if (h.hp > 0) {
      const p = h.p,
        m = this.take(g.heroId);
      m.position.set(p.x, 0.07, p.z);
      m.scale.setScalar(unitScale);
      m.rotation.y = h.facing;
      poseKnight(m, g.heroId === "forge" ? "hammer" : g.heroId === "frost" ? "pike" : "soldier", h, g.time);
      this.drawAllyBar(p, h.hp, g.profile.hp, true);
      if (this.heroSelected) {
        const halo = this.take("fxmove") as T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>;
        halo.material.opacity = 1;
        halo.position.set(p.x, 0.09, p.z);
        halo.scale.setScalar(0.88 * unitScale);
      }
    }
    const markedBarracks = new Set<number>();
    for (const [soldier, puppet] of this.puppets) {
      if (soldier.hp <= 0 || !g.armies.includes(soldier)) {
        this.scene.remove(puppet.model);
        this.puppets.delete(soldier);
      }
    }
    g.armies.forEach(s => {
      if (s.march && !markedBarracks.has(s.home)) {
        markedBarracks.add(s.home);
        const target = s.march;
        const marker = this.take("rallyFlag");
        marker.position.set(target.x, 0.07, target.z);
        marker.rotation.y = this.camera.rotation.y;
      }
      if (s.hp <= 0) return;
      let model: T.Object3D;
      if (s.squadSlot !== undefined) {
        const template = guardModel(s.level, g.slots[s.home]?.branch, s.squadSlot);
        let puppet = this.puppets.get(s);
        if (puppet?.template !== template) {
          if (puppet) this.scene.remove(puppet.model);
          puppet = new PuppetAnimation(template, g.time);
          this.puppets.set(s, puppet);
          this.scene.add(puppet.model);
        }
        puppet.update(g.time, s.lastStep, s.lastStrike);
        model = puppet.model;
      } else {
        model = this.take(s.role);
        poseKnight(model,s.role,s,g.time);
      }
      model.position.set(s.stance.x,.06,s.stance.z);
      model.scale.setScalar(.65*unitScale);
      model.rotation.y=s.facing;
      this.drawAllyBar(s.stance, s.hp, g.soldierMax(s), false);
    });
    g.slots.forEach((tower,i)=>{
      if(!tower?.beam)return;
      const e=g.enemies.find(enemy=>enemy.id===tower.beam?.target);
      if(!e)return;
      const key="armor-beam";
      if (!this.resources.has(key)) {
        const beam=new T.Group();
        beam.add(new T.Mesh(new T.CylinderGeometry(.024,.024,1,8),
          new T.MeshBasicMaterial({color:fireColors.jadeCore})));
        beam.add(new T.Mesh(new T.CylinderGeometry(.053,.053,1,8),
          new T.MeshBasicMaterial({color:fireColors.jade,transparent:true,opacity:.65,depthWrite:false})));
        this.resources.set(key,beam);
      }
      const mesh=this.take(key);
      const start=this.coreLights[i]!.getWorldPosition(new T.Vector3());
      const end=new T.Vector3(e.p.x,e.type==="bat"?1.5:.65,e.p.z);
      mesh.position.copy(start).lerp(end,.5);
      mesh.scale.y=start.distanceTo(end);
      mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize());
    });
    this.crossbows.forEach((rig,i)=>{
      const tower=g.slots[i];
      if(!rig || !tower)return;
      const targets=g.targets(tower,nodes[i]);
      if(!targets.length)return;
      for(let barrel=0;barrel<(tower.branch===0?2:1);barrel++){
        const enemy=targets[barrel]??targets[0];
        rig.aim(barrel,new T.Vector3(enemy.p.x,enemy.type==="bat"?1.5:.68*unitScale,enemy.p.z));
      }
    });
    for (const {shot,target,time} of this.crossbowCues) {
      const rig = this.crossbows[shot.slot];
      if (!rig || g.slots[shot.slot]!==shot.tower) continue;
      const interval = attackInterval(shot.tower);
      const volley = rig.fire(shot.barrel,target,time,interval,boltFlightTime);
      const muzzle = volley[0].origin;
      const flash:AttackCue = {kind:"arrow", source:muzzle, target, height:muzzle.y,
        level:shot.tower.level, branch:shot.tower.branch};
      for (const flight of volley) {
        const skin = this.keys[shot.slot]+flight.bolt.name;
        if (!this.resources.has(skin)) this.resources.set(skin,flight.bolt.clone());
        this.boltFlights.push({flight,skin,targetId:shot.targetId,target,flash:flight===volley[0] ? flash : undefined});
      }
    }
    this.crossbowCues.length=0;
    for (const rig of this.crossbows) rig?.update(g.time);
    this.boltFlights=this.boltFlights.filter(shot=>{
      const {flight,skin,targetId,target}=shot;
      if (g.time>=flight.end) return false;
      const enemy=g.enemies.find(e=>e.id===targetId);
      if (enemy) {target.x=enemy.p.x; target.z=enemy.p.z;}
      if (g.time>=flight.start) {
        if (shot.flash) {this.feedback.attack(shot.flash); shot.flash=undefined;}
        poseFlyingBolt(this.take(skin),flight,target,g.time);
      }
      return true;
    });
    for (const s of g.shots) {
      if(s.type === "barracks" || s.type==="arrow") continue;
      let t = s.t / s.duration;
      let origin: T.Vector3 | undefined;
      if (s.type === "cannon") {
        if (s.t < catapultHandoff) continue;
        origin = this.stoneOrigins.get(s.a);
        if (!origin) {
          const index = nodes.findIndex(p => p.x === s.a.x && p.z === s.a.z);
          origin = this.catapults[index]?.releasePoint(s.barrel ?? 0)
            ?? new T.Vector3(s.a.x, towerShotHeight, s.a.z);
          this.stoneOrigins.set(s.a, origin);
        }
        t = (s.t - catapultHandoff) / (s.duration - catapultHandoff);
      }
      const x = origin?.x ?? s.a.x, z = origin?.z ?? s.a.z;
      const height = origin?.y ?? s.launchHeight ?? towerShotHeight;
      const kind = s.heroBolt ? "ice" : s.type;
      const key = kind + s.level + (s.branch ?? "");
      if (!this.resources.has(key)) {
        const base=this.resources.get(s.type) as T.Mesh;
        this.resources.set(key,new T.Mesh(base.geometry,new T.MeshBasicMaterial({color:attackColor(kind,s.level,s.branch)})));
      }
      const trail = (s.type === "mage" ? 3 : 0) + (s.level-1)*2;
      for(let i=0;i<=trail;i++) {
        const u=Math.max(0,t-i*.045);
        const m=this.take(kind==="mage" && i>0 ? "ember-trail" : key);
        m.position.set(
          x+(s.b.x-x)*u,
          height*(1-u)+.68*unitScale*u+(s.type==="cannon"?2.6:.36)*Math.sin(Math.PI*u),
          z+(s.b.z-z)*u,
        );
        const size=(1-i/(trail+1))*(1+.16*(s.level-1));
        m.scale.setScalar(size);
        if(s.type==="mage" && s.level>=3 && i>0) {
          m.position.x+=.16*Math.cos(12*u+i);
          m.position.y+=.16*Math.sin(12*u+i);
        }
      }
    }
    for (const f of g.fx) {
      const m = this.take("fx" + f.type) as T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>;
      const progress = f.age / effectLifetime;
      m.material.opacity = 1 - T.MathUtils.smoothstep(progress, 0.22, 1);
      m.position.set(f.p.x, 0.12 + f.age * 0.15, f.p.z);
      m.scale.setScalar(
        0.22 +
          (f.type === "blast" ? 4.5 : f.type === "shield" ? 4 : 2.2) * 0.7 * (1 - (1 - progress) ** 3),
      );
    }
    this.pools.forEach((list, id) => {
      for (let i = this.counts.get(id) || 0; i < list.length; i++)
        list[i].visible = false;
    });
    this.renderer.render(this.scene, this.camera);
    this.feedback.draw(g.fx);
  }
}
