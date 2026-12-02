import * as T from "three";
import { batch, box, boulder } from "./art";
import { foundationHeight } from "./data";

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
  const count = 24;
  for (let i = 0; i < count; i++) {
    const angle = 2 * Math.PI * (i + (rand() - .5) * .16) / count;
    const x = Math.cos(angle), z = Math.sin(angle);
    // A rounded square follows the tower footprint. Vacant sites have an oval outline.
    const edge = built ? 1 / Math.pow(x ** 8 + z ** 8, 1/8) : 1.06;
    const ripple = built ? 0 : .055*Math.sin(3*angle+seed) + .04*Math.cos(5*angle-seed);
    const radius = edge * (built ? 1 + .045 * rand() : .90 + .15 * rand() + ripple);
    foot.push(new T.Vector3(x * radius, .012, z * radius * (built ? 1 : .87)));
    const point = foot[i];
    lip.push(new T.Vector3(point.x * .93, .045 + rand() * .025, point.z * .93));
    const shoulder = built ? .94 : .79;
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
      const p=foot[(start+j)%count], r=built ? .035+rand()*.035 : .082+rand()*.075;
      boulder(group,j ? "#a59369" : "#b6a77d",p.x,.044,p.z,r,r*.64,r*.85);
    }
  }
  if(!built) {
    for (let i=0;i<3;i++) {
      const p=top[(3+i*7+seed)%count];
      boulder(group,"#b5a274",p.x*.85,crown+.012,p.z*.85,.07,.037,.055);
    }
    const sign=new T.Group();
    box(sign,"#836444",0,.39,0,.09,.65,.08);
    box(sign,"#785c40",0,.74,0,.56,.39,.09);
    for(const side of [-1,1]) {
      box(sign,"#eadbb0",0,.74,side*.05,.48,.31,.025);
      const hammer=new T.Group();
      box(hammer,"#63523b",0,-.035,0,.043,.17,.018);
      box(hammer,"#63523b",0,.056,0,.18,.073,.022);
      hammer.position.set(0,.74,side*.072);
      hammer.rotation.z=-.37*side;
      sign.add(hammer);
    }
    sign.rotation.set(0,-.1,.045);
    group.add(sign);
  }
  const result=batch(group);
  geometry.dispose();
  soil.material.dispose();
  return result;
}
export function buildSite(seed:number) {
  const empty=earth(seed,false), occupied=earth(seed,true);
  occupied.visible=false;
  const root=new T.Group();
  root.add(empty,occupied);
  return {root,empty,occupied};
}
