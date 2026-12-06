import * as T from "three";

export const mountainBounds={minX:-53,maxX:55,minZ:-53,maxZ:35};
type Ridge={x:number;z:number;w:number;d:number;h:number;lean:number;s:number;palette:number;plateau?:boolean};
export const ridges:Ridge[]=[
  {x:-47,z:-45,w:7.4,d:7.6,h:16.8,lean:-1.8,s:2,palette:0},
  {x:-40.45,z:-45.8,w:11.6,d:7.4,h:22.8,lean:-2.15,s:1,palette:0},
  {x:-31,z:-47.35,w:8.6,d:5.6,h:18.8,lean:1.3,s:4,palette:0},
  {x:-24.9,z:-42.6,w:10.2,d:8.8,h:13.25,lean:-2.1,s:7,palette:0},
  {x:-5.1,z:-43.1,w:9.45,d:7.45,h:15.95,lean:.2,s:2.9,palette:1,plateau:true},
  {x:-15.1,z:-48,w:11.1,d:7.05,h:15.15,lean:3,s:3,palette:1},
  {x:8.3,z:-43.4,w:10.5,d:7.1,h:9.85,lean:1.6,s:7,palette:1},
  {x:17.4,z:-46.35,w:9.1,d:6.9,h:16.7,lean:1.5,s:2,palette:1},
  {x:27.1,z:-43.0,w:10.25,d:8.6,h:7.9,lean:1.5,s:6,palette:2},
  {x:40.5,z:-42.9,w:10.5,d:11.4,h:10.35,lean:2,s:6,palette:2},
  {x:45.3,z:-17.9,w:7.8,d:6.0,h:12.4,lean:-1.3,s:3.3,palette:0},
  {x:48.8,z:-28,w:6.5,d:9.5,h:7.1,lean:1.5,s:1,palette:2},
  {x:53.16,z:20.65,w:2.05,d:2.75,h:3.55,lean:1.0,s:5,palette:2},
  {x:-47.7,z:21.9,w:4.4,d:9.05,h:4.9,lean:-.4,s:3,palette:1},
  {x:-47.0,z:-16,w:6.1,d:11.35,h:7.85,lean:-.85,s:6,palette:1},
];

type Point=[number,number,number];
const {clamp,smoothstep,lerp}=T.MathUtils;
const tau=2*Math.PI;
const stone=[
  ["#697a87","#aaa99c","#cdbfa7","#687c43","#a6ae5a"],
  ["#707e8b","#a5a59b","#c9bdab","#677f49","#acb363"],
  ["#6e8085","#a0a193","#c7ba9c","#68834c","#a0af60"]
].map(row=>row.map(c=>new T.Color(c)));

function rockFaces(seed:number,palette:number,streamBed=false) {
  const positions:number[]=[],colors:number[]=[];
  const [shade,face,sun,underleaf,meadow]=stone[palette];
  const ab=new T.Vector3(),ac=new T.Vector3(),normal=new T.Vector3(),rock=new T.Color(),tint=new T.Color();
  function facet(a:Point,b:Point,c:Point) {
    ab.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);ac.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]);
    normal.crossVectors(ab,ac);
    if(normal.lengthSq()<.000001)return;
    normal.normalize();
    const x=(a[0]+b[0]+c[0])/3,z=(a[2]+b[2]+c[2])/3;
    const patch=.5+.30*Math.sin(x*.34+z*.22+seed)+.20*Math.cos(z*.64-x*.17);
    const soil=smoothstep(normal.y,.58+.14*patch,.89);
    const warmth=clamp(.41+.48*normal.y-.32*normal.x+.12*patch,0,1);
    rock.copy(shade).lerp(face,smoothstep(warmth,.10,.65)).lerp(sun,smoothstep(warmth,.56,.96));
    for(const p of [a,b,c]){
      const turf=.5+.28*Math.sin(p[0]*.41+seed)+.20*Math.cos(p[2]*.69+p[0]*.15);
      tint.copy(underleaf).lerp(meadow,clamp(.14+.71*turf+.13*normal.y,0,1)).lerp(rock,1-soil);
      positions.push(...p);colors.push(tint.r,tint.g,tint.b);
    }
  }
  function carve(p:Point):Point{
    const [x,y,z]=p;
    const banks=1-smoothstep(Math.abs(x-(-38.1+.56*(z+45))),1.49,3.10);
    const cut=banks*smoothstep(z,-47.4,-45.7)*(1-smoothstep(z,-41,-40));
    return [x,lerp(y,Math.min(y,16.89),cut),z];
  }
  function midpoint(a:Point,b:Point):Point{return [(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5];}
  function triangle(a:Point,b:Point,c:Point,depth=0){
    if(!streamBed || Math.max(a[1],b[1],c[1])<16.89 ||
      Math.max(a[0],b[0],c[0])< -43 || Math.min(a[0],b[0],c[0])> -32 ||
      Math.max(a[2],b[2],c[2])< -47.4 || Math.min(a[2],b[2],c[2])> -40){
      facet(a,b,c);return;
    }
    // Subdivide only the rock crossed by the upper stream so its banks follow the water.
    if(depth===3){facet(carve(a),carve(b),carve(c));return;}
    const u=midpoint(a,b),v=midpoint(b,c),w=midpoint(c,a);
    triangle(a,u,w,depth+1);triangle(u,b,v,depth+1);triangle(w,v,c,depth+1);triangle(u,v,w,depth+1);
  }
  function stitch(rings:Point[][],center:Point){
    const n=rings[0].length;
    for(let k=1;k<rings.length;k++)for(let i=0;i<n;i++){
      const j=(i+1)%n,lo=rings[k-1],hi=rings[k];
      triangle(lo[i],hi[i],lo[j]);triangle(lo[j],hi[i],hi[j]);
    }
    const top=rings[rings.length-1];
    for(let i=0;i<n;i++)triangle(top[(i+1)%n],top[i],center);
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    geo.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    geo.computeVertexNormals();return geo;
  }
  return stitch;
}

export function ridgeGeometry(p:Ridge) {
  // The pagoda stands on a level crown. Keep its surveyed contours at the stair landing.
  const heights=p.plateau?[0,.19,.46,.74,.93,1]:[0,.13,.38,.42,.71,.76,.93,1];
  const radii=p.plateau?[1,.87,.66,.56,.49,.39]:[1,.88,.78,.62,.53,.39,.34,.26];
  const n=p.plateau?19:15;
  const rings=heights.map((t,k)=>Array.from({length:n},(_,i):Point=>{
    const a=tau*i/n,dx=Math.cos(a),dz=Math.sin(a);
    let x:number,z:number,y:number;
    if(p.plateau){
      const f=1+.12*Math.sin(i*1.73+p.s)+.065*Math.sin(t*5+i*1.7+p.s);
      x=p.x+p.lean*t+dx*p.w*radii[k]*f;
      z=p.z-.95*t+dz*p.d*radii[k]*f;
      y=t+.095*(1-Math.abs(2*t-1))*Math.sin(i*2.3+p.s);
    }else{
      const flank=.5+.5*Math.cos(a-p.s);
      const fractured=1+.115*Math.sin(3*a+p.s)+.078*Math.cos(5*a-p.s*.7);
      // The two benches taper out around different sides of each mountain.
      const bench=(k===2||k===4)? .08*Math.sin(2*a+.84*k+p.s):0;
      const radius=(radii[k]+bench)*fractured*(1+.19*flank*t);
      const side=(v:number)=>Math.sign(v)*Math.pow(Math.abs(v),.82);
      x=p.x+(p.lean+1.05*Math.sin(p.s))*t+side(dx)*p.w*radius;
      z=p.z-1.2*t+side(dz)*p.d*radius;
      y=t+Math.sin(Math.PI*t)*(.16*Math.sin(a+p.s)+.062*Math.cos(3*a-p.s))
        +t*t*(-.083*flank+.023*Math.sin(2*a+p.s));
    }
    return [clamp(x,mountainBounds.minX+.65,mountainBounds.maxX-.65),.034+p.h*y,
      clamp(z,mountainBounds.minZ+.55,mountainBounds.maxZ-.9)];
  }));
  const crown:Point=p.plateau?[p.x+p.lean,p.h+.034,p.z-.95]:
    [p.x+p.lean+1.05*Math.sin(p.s),p.h*.97+.034,p.z-1.2];
  return rockFaces(p.s,p.palette,p.x< -26 && p.z< -40)(rings,crown);
}

// Short adjoining rock ribs split each large cliff into a headwall, a shoulder and scree.
export function rockSpurs(groundAt:(x:number,z:number)=>number) {
  const geometry:T.BufferGeometry[]=[];
  for(const [cx,cz,width,height,angle] of [
    [-45.9,-41.9,3.0,10.4,-.41],[-39.8,-40.5,2.5,12.1,.26],[-31.8,-42.3,2.7,10.0,-.48],
    [-25.5,-38.1,2.8,8.6,.42],[-17.3,-43.2,2.9,8.4,-.21],[-9.8,-41.9,2.0,6.9,-.44],
    [12.5,-39.5,2.4,6.4,.39],[18.2,-42,2.8,10.5,-.36],[25.7,-38.6,2.4,5.3,.31],
    [39.8,-37.7,3.2,7.7,-.38],[45.5,-15.0,2.4,8.3,.41],[-47.2,-11.6,2.2,5.0,-.43],
    [-46.8,25.8,1.7,3.3,.24]
  ]){
    for(let j=0;j<3;j++){
      const dx=(j-1)*width*.93,x=cx+dx,z=cz+dx*Math.sin(angle)+.76*(j%2);
      const w=width*(j===1?1:.65),h=height*(j===1?1:.59+.15*Math.cos(cx+j));
      const floor=groundAt(x,z)-h*.63-.35,seed=cx+j*2.27;
      const rings=[[-.24,1.20],[.17,1.05],[.84,.74],[1,.54]].map(([t,r])=>
        Array.from({length:8},(_,i):Point=>{
          const a=tau*i/8+.16,bulge=1+.14*Math.sin(a*3+seed);
          const u=Math.cos(a)*w*r*bulge,v=Math.sin(a)*w*.72*r*bulge;
          return [x+u*Math.cos(angle)-v*Math.sin(angle)+t*.27*w,
            floor+h*(t+.085*Math.sin(a+seed)*Math.max(t,0)),
            z+u*Math.sin(angle)+v*Math.cos(angle)-t*.40*w];
        }));
      geometry.push(rockFaces(seed,0)(rings,[x+w*.27,floor+h*1.015,z-w*.40]));
    }
  }
  return geometry;
}

// A continuous caprock carries the stream out of the ravine, with a sheer face at its lip.
export function waterfallLedge(){
  const rim=[[-40.7,-45.8],[-39.6,-47.1],[-36.4,-47.0],[-33.2,-45.4],[-33.1,-42.8],
    [-33.8,-41.4],[-35.3,-41.27],[-37.8,-41.32],[-39.4,-41.92],[-40.4,-43.4]];
  const cx=-36.7,cz=-44.2;
  const rings=[[-.45,1.19],[5.8,1.12],[14.5,1.035],[16.94,1]].map(([h,r])=>
    rim.map(([x,z],i):Point=>[cx+(x-cx)*r,h+(h<16?.51*Math.sin(i*1.73):0),cz+(z-cz)*r]));
  return rockFaces(2.3,0)(rings,[cx,16.94,cz]);
}
