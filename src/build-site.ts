import * as T from "three";
import { batch, boulder } from "./art";
import { foundationHeight, moundSegments } from "./data";

// Successive contours form a flat crown and a shallow, broken bank down to the grass.
function earth(seed: number, outline?: readonly T.Vector2[]) {
  let state = (seed + 1) * 1279;
  const rand = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const group = new T.Group();
  const built = !!outline;
  const crown = built ? foundationHeight : .16;
  const positions: number[] = [], colors: number[] = [];
  const top: T.Vector3[] = [], lip: T.Vector3[] = [], foot: T.Vector3[] = [];
  const center = new T.Vector3(0,crown,0);
  if (outline) {
    for (const point of outline) {
      center.x += point.x / outline.length;
      center.z += point.y / outline.length;
    }
    outline.forEach((a,i) => {
      const b = outline[(i+1)%outline.length];
      const steps = Math.max(1,Math.ceil(a.distanceTo(b)/.22));
      for (let j=0; j<steps; j++) {
        const edge = a.clone().lerp(b,j/steps);
        const dir = new T.Vector2(edge.x-center.x, edge.y-center.z).normalize();
        const shoulder = .004 + .014*rand();
        const angle = Math.atan2(dir.y,dir.x);
        const bank = .5 + .5*Math.sin(3*angle+seed)*Math.cos(angle-seed);
        const skirt = shoulder + .008 + .052*bank*bank + .014*rand();
        top.push(new T.Vector3(edge.x+dir.x*shoulder,crown,edge.y+dir.y*shoulder));
        const mid = (skirt+shoulder)/2;
        lip.push(new T.Vector3(edge.x+dir.x*mid,crown*(.38+.15*rand()),edge.y+dir.y*mid));
        foot.push(new T.Vector3(edge.x+dir.x*skirt,.005,edge.y+dir.y*skirt));
      }
    });
  } else {
    for (let i=0; i<moundSegments; i++) {
      const angle = 2*Math.PI*(i+(rand()-.5)*.16)/moundSegments;
      const ripple = .055*Math.sin(3*angle+seed) + .04*Math.cos(5*angle-seed);
      const radius = 1.06*(.90+.15*rand()+ripple);
      const x = Math.cos(angle)*radius, z = Math.sin(angle)*radius*.87;
      foot.push(new T.Vector3(x,.012,z));
      lip.push(new T.Vector3(x*.93,.045+rand()*.025,z*.93));
      top.push(new T.Vector3(x*.79,crown,z*.79));
    }
  }
  const count=foot.length;
  function face(a:T.Vector3, b:T.Vector3, c:T.Vector3, color:string) {
    const tint = new T.Color(color);
    for (const p of [a,b,c]) {
      positions.push(p.x,p.y,p.z);
      colors.push(tint.r,tint.g,tint.b);
    }
  }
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

  if (built) {
    // Sample along the perimeter so masonry corners with many vertices do not collect all the rubble.
    const edge = new T.Path(foot.map(p => new T.Vector2(p.x,p.z)));
    edge.closePath();
    const length = edge.getLength();
    const patches = 2 + Math.floor(rand()*2), phase = rand();
    const stoneColors = ["#8b8976","#a7a18a","#bcb39b","#9b927e"];
    for (let i=0; i<patches; i++) {
      const anchor = phase + (i + rand()*.42)/patches;
      const stones = i===0 ? 4 + Math.floor(rand()*3) : 1 + Math.floor(rand()*4);
      for (let j=0; j<stones; j++) {
        const along = j===0 ? anchor : anchor + (rand()-.5)*.46/length;
        const point = edge.getPoint(T.MathUtils.euclideanModulo(along,1));
        const dir = new T.Vector2(point.x-center.x,point.y-center.z).normalize();
        const size = j===0 ? .092 + .042*rand() : .032 + .051*rand();
        point.addScaledVector(dir, size*(.25+.6*rand()));
        const color = stoneColors[Math.floor(rand()*stoneColors.length)];
        boulder(group,color,point.x,.012+size*.12,point.y,size,size*(.38+.19*rand()),size*(.54+.33*rand()));
      }
    }
  } else {
    for (let i=0;i<3;i++) {
      const start=Math.floor(rand()*count);
      for(let j=0;j<2;j++) {
        const p=foot[(start+j)%count], r=.082+rand()*.075;
        boulder(group,j ? "#a59369" : "#b6a77d",p.x,.044,p.z,r,r*.64,r*.85);
      }
    }
    for (let i=0;i<3;i++) {
      const p=top[(3+i*7+seed)%count];
      boulder(group,"#b5a274",p.x*.85,crown+.012,p.z*.85,.07,.037,.055);
    }
  }
  const result=batch(group);
  geometry.dispose();
  soil.material.dispose();
  return result;
}

export function buildSite(seed:number) {
  const root = new T.Group(), empty = earth(seed);
  root.add(empty);
  let occupied: T.Group | undefined;
  function setFootprint(outline?: readonly T.Vector2[]) {
    if (occupied) {
      root.remove(occupied);
      occupied.traverse(part => { if (part instanceof T.Mesh) part.geometry.dispose(); });
    }
    occupied = outline ? earth(seed,outline) : undefined;
    if (occupied) root.add(occupied);
    empty.visible = !occupied;
  }
  return {root,setFootprint};
}
