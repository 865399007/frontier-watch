import * as T from "three";
import { batch, boulder } from "./art";
import { foundationHeight, moundSegments } from "./data";

// Successive contours form a flat crown and a shallow, broken bank down to the grass.
function earth(seed: number, built: boolean) {
  let state = (seed + 1) * 1279;
  const rand = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const group = new T.Group();
  const crown = built ? foundationHeight : .16;
  const positions: number[] = [], colors: number[] = [];
  const top: T.Vector3[] = [], lip: T.Vector3[] = [], foot: T.Vector3[] = [];
  const count = moundSegments;
  const crownRadii: number[] = [];
  for (let i = 0; i < count; i++) {
    const angle = 2 * Math.PI * (i + (built ? 0 : (rand() - .5) * .16)) / count;
    const x = Math.cos(angle), z = Math.sin(angle);
    const ripple = .055*Math.sin(3*angle+seed) + .04*Math.cos(5*angle-seed);
    const radius = 1.06 * (.90 + .15*rand() + ripple);
    foot.push(new T.Vector3(x * radius, .012, z * radius * (built ? 1 : .87)));
    const point = foot[i];
    const lipRatio = built ? .93 + .025*rand() : .93;
    lip.push(new T.Vector3(point.x * lipRatio, .045 + rand() * .025, point.z * lipRatio));
    const shoulder = built ? .85 + .055*rand() : .79;
    crownRadii.push(radius * shoulder);
    top.push(new T.Vector3(point.x * shoulder, crown, point.z * shoulder));
  }
  function face(a:T.Vector3, b:T.Vector3, c:T.Vector3, color:string) {
    const tint = new T.Color(color);
    for (const p of [a,b,c]) {
      positions.push(p.x,p.y,p.z);
      colors.push(tint.r,tint.g,tint.b);
    }
  }
  const center = new T.Vector3(0,crown,0);
  for (let i=0; i<count; i++) {
    const j=(i+1)%count;
    face(center,top[j],top[i],built ? "#ba9d72" : "#c9af7c");
    const shade = rand() < .28 ? "#baa071" : "#bea477";
    face(top[i],top[j],lip[j],shade);
    face(top[i],lip[j],lip[i],shade);
    face(lip[i],lip[j],foot[j],"#a78e62");
    face(lip[i],foot[j],foot[i],"#a78e62");
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position",new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute("color",new T.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  const soil = new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:.96}));
  group.add(soil);

  // Small clusters leave stretches of exposed soil between the clods.
  for (let i=0;i<3;i++) {
    const start=Math.floor(rand()*count);
    for(let j=0;j<2;j++) {
      const p=foot[(start+j)%count], r=built ? .048+rand()*.067 : .082+rand()*.075;
      boulder(group,j ? "#a59369" : "#b6a77d",p.x,.044,p.z,r,r*.64,r*.85);
    }
  }
  if(!built) {
    for (let i=0;i<3;i++) {
      const p=top[(3+i*7+seed)%count];
      boulder(group,"#b5a274",p.x*.85,crown+.012,p.z*.85,.07,.037,.055);
    }
  }
  const result=batch(group);
  geometry.dispose();
  soil.material.dispose();
  return { model: result, crownRadii };
}
export function buildSite(seed:number) {
  const empty=earth(seed,false).model;
  const { model: occupied, crownRadii }=earth(seed,true);
  occupied.visible=false;
  const root=new T.Group();
  root.add(empty,occupied);
  // A tower corner only needs clearance in its own sector of the uneven rim.
  const clearance = crownRadii.map((radius,i) =>
    Math.min(radius, crownRadii[(i+1)%moundSegments]) * Math.cos(Math.PI/moundSegments));
  function fittedScale(contactRadii: number[], towerScale: number) {
    return Math.max(...contactRadii.map((radius,i) => (radius*towerScale + .018)/clearance[i]));
  }
  return {root,empty,occupied,fittedScale};
}
