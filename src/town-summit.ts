import * as T from "three";
import { batch, beam, box } from "./art";

type Site = {x:number; z:number; y:number};
type HeightAt = (x:number,z:number)=>number;
const site=(x:number,z:number,y:number):Site=>({x,z,y});
function flight(a:Site,b:Site,half:number){
  const length=Math.hypot(b.x-a.x,b.z-a.z),dx=(b.x-a.x)/length,dz=(b.z-a.z)/length;
  return {a,b,half,length,dx,dz,yaw:Math.atan2(dx,dz)};
}
// The ascent starts beside the palace, crosses the lower saddle, doubles back at
// the east pavilion, and turns square to the pagoda for the last flight.
const flights=[
  flight(site(-9.75,-25.04,.20),site(-7.96,-28.91,2.62),1.10),
  flight(site(-7.03,-29.86,2.62),site(-.82,-31.24,5.17),.91),
  flight(site(-.30,-32.94,5.17),site(-2.06,-33.98,6.61),.86),
  flight(site(-1.98,-35.42,6.61),site(3.42,-35.56,10.02),.94),
  flight(site(3.87,-38.78,10.02),site(-3.11,-37.85,14.90),.98),
  flight(site(-4.65,-38.34,14.90),site(-4.65,-40.32,16.16),1.08)
];
type Flight = typeof flights[number];
function station(f:Flight,t:number,offset=0):Site{
  return site(T.MathUtils.lerp(f.a.x,f.b.x,t)+f.dz*offset,
    T.MathUtils.lerp(f.a.z,f.b.z,t)-f.dx*offset,T.MathUtils.lerp(f.a.y,f.b.y,t));
}
export const summitPavilion=site(6.32,-37.10,10.02);
export const summitArch=site(-7.54,-29.37,2.62);
export const summitDoorX=-9.12;

// Each landing shares its two threshold edges with the adjoining flights.
// Take the convex perimeter so acute corners also get a usable turning area.
function convexLoop(points:Site[]){
  const sorted=points.slice().sort((a,b)=>a.x-b.x||a.z-b.z);
  function half(input:Site[]){
    const hull:Site[]=[];
    for(const p of input){
      while(hull.length>=2){
        const a=hull[hull.length-2],b=hull[hull.length-1];
        if((b.x-a.x)*(p.z-a.z)-(b.z-a.z)*(p.x-a.x)>.00001)break;
        hull.pop();
      }
      hull.push(p);
    }
    hull.pop();return hull;
  }
  return [...half(sorted),...half(sorted.reverse())];
}
const edges=(f:Flight,t:number)=>[station(f,t,-f.half),station(f,t,f.half)];
const courts=Array.from({length:flights.length},(_,i)=>{
  const f=flights[i],next=flights[i+1];
  const pts=edges(f,1);
  if(next)pts.push(...edges(next,0));
  if(i===1)pts.push(site(.43,-31.46,f.b.y),site(.70,-32.51,f.b.y));
  if(i===2)pts.push(site(-3.20,-34.18,f.b.y),site(-3.18,-35.65,f.b.y));
  if(i===4)pts.push(site(-4.86,-36.96,f.b.y),site(-5.65,-37.23,f.b.y));
  if(i===3)for(const [x,z] of [[7.88,-35.64],[8.10,-36.14],[8.10,-38.80],[7.64,-39.48],[3.96,-39.78]])
    pts.push(site(x,z,f.b.y));
  if(!next)pts.push(site(f.b.x-1.08,-40.54,f.b.y),site(f.b.x+1.08,-40.54,f.b.y));
  return convexLoop(pts);
});
const foot=convexLoop([...edges(flights[0],0),site(summitDoorX-1.00,-23.72,.20),site(summitDoorX+1.00,-23.72,.20)]);
function edgeDistance(x:number,z:number,poly:Site[]){
  let outside=false,d=Infinity;
  poly.forEach((a,i)=>{
    const b=poly[(i+1)%poly.length],dx=b.x-a.x,dz=b.z-a.z;
    if(dx*(z-a.z)-dz*(x-a.x)<0)outside=true;
    const t=T.MathUtils.clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz),0,1);
    d=Math.min(d,Math.hypot(x-a.x-dx*t,z-a.z-dz*t));
  });
  return outside?d:0;
}
function distanceToFlight(f:Flight,x:number,z:number){
  const along=(x-f.a.x)*f.dx+(z-f.a.z)*f.dz;
  const across=Math.abs((x-f.a.x)*f.dz-(z-f.a.z)*f.dx);
  return Math.hypot(Math.max(0,-along,along-f.length),Math.max(0,across-f.half));
}
const treadCount=(f:Flight)=>Math.max(Math.ceil(f.length/.49),Math.ceil((f.b.y-f.a.y)/.24));

// Return the top of the actual tread or landing. Keep feet inside the rails
// and leave the pavilion footprint clear on the broad viewing terrace.
export function summitWalkHeight(x:number,z:number):number|undefined{
  if(z < -40.55 || z > -23.72 || x < -12 || x > 4.4)return;
  for(const f of flights){
    const along=(x-f.a.x)*f.dx+(z-f.a.z)*f.dz;
    const across=(x-f.a.x)*f.dz-(z-f.a.z)*f.dx;
    if(along<0 || along>f.length || Math.abs(across)>f.half-.28)continue;
    const n=treadCount(f),t=Math.min(n,Math.floor(along/f.length*n)+1)/n;
    return T.MathUtils.lerp(f.a.y,f.b.y,t);
  }
  if(edgeDistance(x,z,foot)===0)return foot[0].y;
  for(const court of courts)if(edgeDistance(x,z,court)===0)return court[0].y;
}
export function onSummitWalk(x:number,z:number,margin=0){
  if(z < -41-margin || z > -23+margin || x < -12-margin || x > 9+margin)return false;
  return [...courts,foot].some(c=>edgeDistance(x,z,c)<=margin) ||
    flights.some(f=>distanceToFlight(f,x,z)<=margin);
}

// Fit rock benches around the full width of every flight. The original summit
// remains exposed outside the stair and its shoulders.
export function summitSpur(groundAt:HeightAt){
  const v:number[]=[],colors:number[]=[],normal=new T.Vector3(),ab=new T.Vector3(),ac=new T.Vector3();
  const grass=["#84935c","#929e63","#a1a86c","#acaf77"].map(c=>new T.Color(c));
  const rock=["#938d80","#9e9888","#ada38e","#b6ac97"].map(c=>new T.Color(c));
  function height(x:number,z:number){
    const ground=groundAt(x,z);
    let fill=-Infinity,cut=Infinity,gap=Infinity,grade=0,weight=0,ceiling=Infinity;
    function bench(y:number,d:number){
      gap=Math.min(gap,d);
      // Leave room for interpolation across the rocky edge of the bench.
      ceiling=Math.min(ceiling,y-.43+Math.max(0,d-.35)*8);
      const w=1/(.10+d)**4;
      grade+=w*y;weight+=w;
      fill=Math.max(fill,y-.60-Math.max(0,d-.28)*1.46);
      cut=Math.min(cut,y-.50+.70*d+1.22*d*d);
    }
    for(const f of flights){
      const t=T.MathUtils.clamp(((x-f.a.x)*f.dx+(z-f.a.z)*f.dz)/f.length,0,1);
      bench(T.MathUtils.lerp(f.a.y,f.b.y,t),distanceToFlight(f,x,z));
    }
    for(const c of courts)bench(c[0].y,edgeDistance(x,z,c));
    const noise=(.43*Math.sin(x*1.14-z*.81)+.32*Math.cos(z*1.42+x*.65))*T.MathUtils.smoothstep(gap,.28,1.78);
    const natural=Math.min(cut,fill+noise);
    const shoulder=T.MathUtils.lerp(grade/weight-.51,natural,T.MathUtils.smoothstep(gap,.22,1.14));
    return Math.max(ground-.16,Math.min(ceiling,shoulder));
  }
  function tri(a:T.Vector3,b:T.Vector3,c:T.Vector3){
    normal.crossVectors(ab.subVectors(b,a),ac.subVectors(c,a)).normalize();
    const x=(a.x+b.x+c.x)/3,z=(a.z+b.z+c.z)/3;
    const moss=normal.y>.77+.12*Math.sin(x*1.08-z*.69);
    const tone=T.MathUtils.clamp(Math.floor(1.92+.93*Math.sin(x*.87+z*.34)+.85*Math.cos(z*.84-x*.32)),0,3);
    const color=(moss?grass:rock)[tone];
    v.push(...a.toArray(),...b.toArray(),...c.toArray());
    for(let i=0;i<3;i++)colors.push(color.r,color.g,color.b);
  }
  let last:T.Vector3[]=[];
  const xs:number[]=[],zs:number[]=[];
  for(let x=-19;x<=15;x+=x>=-11&&x<=9?.35:.68)xs.push(x);
  for(let z=-22;z>=-45.5;z-=z<=-26&&z>=-41?.32:.68)zs.push(z);
  for(const [r,depth] of zs.entries()){
    const row:T.Vector3[]=[];
    for(const [k,left] of xs.entries()){
      const x=left+.073*Math.sin(r*2.88+k*7.3),z=depth+.064*Math.cos(k*2.43+r*7.9);
      row.push(new T.Vector3(x,height(x,z),z));
      if(r&&k){
        if((k+r)%2){tri(last[k-1],last[k],row[k]);tri(last[k-1],row[k],row[k-1]);}
        else{tri(last[k-1],last[k],row[k-1]);tri(last[k],row[k],row[k-1]);}
      }
    }
    last=row;
  }
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.Float32BufferAttribute(v,3));g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();return g;
}

export function makeSummitSteps(groundAt:HeightAt){
  const g=new T.Group(),stone=["#bcb9a7","#c9c2ad","#bdbbaa","#c6c0ac","#b6b3a2"];
  const base="#a6a18f",timber="#a38157";
  function post(a:Site){
    box(g,base,a.x,a.y+.045,a.z,.26,.09,.26);
    box(g,"#baae96",a.x,a.y+.30,a.z,.157,.49,.157);
    box(g,"#d1bea1",a.x,a.y+.58,a.z,.23,.105,.23);
  }
  function rail(a:Site,b:Site){
    beam(g,timber,[a.x,a.y+.49,a.z],[b.x,b.y+.49,b.z],.10);
  }
  for(const [j,f] of flights.entries()){
    const n=treadCount(f),rise=(f.b.y-f.a.y)/n;
    const run=f.length/n;
    for(let i=0;i<n;i++){
      const t=(i+.5)/n,p=station(f,t),y=f.a.y+(i+1)*rise;
      const floor=Math.min(...[-f.half,0,f.half].map(w=>{const at=station(f,t,w);return groundAt(at.x,at.z);}));
      const bottom=Math.min(y-.29,floor-.24);
      box(g,base,p.x,(bottom+y-.13)/2,p.z,2*f.half,y-.13-bottom,run).rotation.y=f.yaw;
      const seam=(i%2?.24:-.24)*f.half;
      for(const [side,[l,r]] of [[-f.half-.022,seam-.008],[seam+.008,f.half+.022]].entries()){
        const q=station(f,t,(l+r)/2);
        box(g,stone[(i+j+side*2)%stone.length],q.x,y-.072,q.z,r-l,.144,run+.002).rotation.y=f.yaw;
      }
    }
    const bays=Math.ceil(f.length/2.30);
    for(const side of [-1,1]){
      let prev:Site|undefined;
      for(let b=0;b<=bays;b++){
        const i=Math.round(b*n/bays),t=(i===n?n-.24:i+.24)/n;
        const q=station(f,t,side*(f.half-.10));
        q.y=f.a.y+Math.min(i+1,n)*rise;
        post(q);if(prev)rail(prev,q);prev=q;
      }
    }
  }
  for(const c of [foot,...courts]){
    const shape=new T.Shape(c.map(p=>new T.Vector2(p.x,-p.z)));
    const y=c[0].y,center=c.reduce((p,q)=>({x:p.x+q.x/c.length,z:p.z+q.z/c.length}),{x:0,z:0});
    const bottom=Math.min(y-.29,groundAt(center.x,center.z)-.2,...c.map(p=>groundAt(p.x,p.z)-.20));
    function course(low:number,high:number,color:string){
      const geo=new T.ExtrudeGeometry(shape,{depth:high-low,bevelEnabled:false});
      geo.rotateX(-Math.PI/2);geo.translate(0,low,0);
      g.add(new T.Mesh(geo,new T.MeshStandardMaterial({color})));
    }
    course(bottom,y-.16,base);course(y-.16,y-.002,stone[1]);
  }
  // Keep the inner edge open to the pavilion and both stair thresholds.
  const outer=courts[3].filter(p=>p.x>7.5).sort((a,b)=>b.z-a.z);
  const railEnds=[site(4.07,-35.43,10.02),...outer,site(4.27,-39.60,10.02)];
  railEnds.forEach((p,i)=>{post(p);if(i)rail(railEnds[i-1],p);});
  const stair=batch(g);stair.name="summit-stair-and-viewing-terraces";return stair;
}
