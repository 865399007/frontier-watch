import * as T from "three";
import { batch, beam, boulder, box } from "./art";
import { addTownCropBed, type CropStage } from "./town-crops";
import { addValleyMine } from "./town-mine";
import { dressMountainLandscape, makeSummitSteps, waterfallPool } from "./town-landscape-detail";

export const eastGateZ = .2, townTileHalf = 25.8;
export const mountainBounds={minX:-53,maxX:55,minZ:-53,maxZ:35};
const meadowY=.018, waterY=-.27;
const sourceZ=-37.4;
type P=[number,number,number];
type XZ=[number,number];
type Clock={value:number};

export function mountainRiverX(z:number){
  return -36 + 3.45*Math.sin((z+31)*.111)+1.1*Math.sin(z*.248);
}
export function mountainRiverHalf(z:number){
  return 2.18+2.74*Math.exp(-((z-sourceZ)**2)/14)+.38*Math.sin(z*.27)**2;
}
function sides(z:number) {
  const back=Math.max(0,mountainBounds.minZ+2.9-z);
  const front=Math.max(0,z-mountainBounds.maxZ+2.65);
  return [mountainBounds.minX+.94*(back+front),mountainBounds.maxX-.81*(back+front)];
}
function meshData(vertices:number[],colors?:number[],uv?:number[]) {
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
  if(colors)g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
  if(uv)g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
  g.computeVertexNormals();return g;
}
function terrain() {
  const ground:number[]=[],cols:number[]=[],water:number[]=[],uv:number[]=[];
  const greens=["#a8b66c","#a1ae66","#b0bd77","#99ad61","#b7be82"].map(x=>new T.Color(x));
  const bank=new T.Color("#af9d70"),edge=new T.Color("#a9a076"),dirt=new T.Color("#8e7653");
  const quad=(buf:number[],a:P,b:P,c:P,d:P)=>buf.push(...a,...b,...c,...a,...c,...d);
  function face(a:P,b:P,c:P,d:P,top:T.Color,low=top){
    quad(ground,a,b,c,d);
    for(const v of [top,top,low,top,low,low])cols.push(v.r,v.g,v.b);
  }
  function nodes(z:number) {
    const [l,r]=sides(z);
    const taper=T.MathUtils.smoothstep(z,sourceZ-3,sourceZ+1);
    const mid=mountainRiverX(z), w=mountainRiverHalf(z)*taper;
    return {l,r,min:mid-w,max:mid+w,taper};
  }
  const marks=[mountainBounds.minZ];
  for(let z=mountainBounds.minZ+.57;z< mountainBounds.maxZ;z+=.57)marks.push(z);
  marks.push(mountainBounds.maxZ);
  for(let i=1;i<marks.length;i++){
    const z=marks[i-1],n=marks[i],p=nodes(z),q=nodes(n);
    for(const dir of [-1,1]){
      const outer=dir<0?p.l:p.r, on=dir<0?q.l:q.r;
      const a=dir<0?p.min:p.max,b=dir<0?q.min:q.max;
      const lip=a+dir*.52*p.taper, bn=b+dir*.52*q.taper;
      for(let j=0;j<15;j++){
        const u=j/15,v=(j+1)/15;
        const color=greens[Math.floor(T.MathUtils.clamp(2.1+1.25*Math.sin(i*.095+j*.77)+.87*Math.cos(i*.061-j*.79),0,4.999))];
        face([T.MathUtils.lerp(lip,outer,u),meadowY,z],[T.MathUtils.lerp(bn,on,u),meadowY,n],
          [T.MathUtils.lerp(bn,on,v),meadowY,n],[T.MathUtils.lerp(lip,outer,v),meadowY,z],color);
      }
      if(p.taper>0||q.taper>0){
        const y=T.MathUtils.lerp(meadowY,waterY,p.taper),ny=T.MathUtils.lerp(meadowY,waterY,q.taper);
        face([lip,meadowY,z],[bn,meadowY,n],[b,ny,n],[a,y,z],bank,edge);
      }
      face([outer,meadowY,z],[on,meadowY,n],[on-dir*.30,-.20,n],[outer-dir*.30,-.20,z],edge);
      face([outer-dir*.30,-.20,z],[on-dir*.30,-.20,n],[on-dir*.66,-1.77,n],[outer-dir*.66,-1.77,z],dirt);
    }
    if(p.taper>0||q.taper>0){
      const y=T.MathUtils.lerp(meadowY,waterY+.011,p.taper),ny=T.MathUtils.lerp(meadowY,waterY+.011,q.taper);
      quad(water,[p.min,y,z],[q.min,ny,n],[q.max,ny,n],[p.max,y,z]);
      uv.push(0,z,0,n,1,n,0,z,1,n,1,z);
    }
  }
  for(const z of [mountainBounds.minZ,mountainBounds.maxZ]){
    const {l,r,min,max,taper}=nodes(z);
    const a=min-.52*taper,b=max+.52*taper,y=T.MathUtils.lerp(meadowY,waterY,taper);
    for(const [x1,y1,x2,y2] of [[l,meadowY,a,meadowY],[a,meadowY,min,y],[min,y,max,y],[max,y,b,meadowY],[b,meadowY,r,meadowY]]){
      face([x1,y1,z],[x2,y2,z],[x2,-1.77,z],[x1,-1.77,z],edge,dirt);
    }
  }
  face([mountainBounds.minX+2,-1.77,mountainBounds.minZ],[mountainBounds.minX+2,-1.77,mountainBounds.maxZ],
    [mountainBounds.maxX-2,-1.77,mountainBounds.maxZ],[mountainBounds.maxX-2,-1.77,mountainBounds.minZ],dirt);
  return {ground:meshData(ground,cols),water:meshData(water,undefined,uv)};
}

type Ridge={x:number;z:number;w:number;d:number;h:number;lean:number;s:number;palette:number;plateau?:boolean;outside?:boolean};
const ridges:Ridge[]=[
  {x:-47,z:-45,w:6.7,d:7.6,h:19.2,lean:-1.8,s:2,palette:0},
  {x:-40.45,z:-45.8,w:9.85,d:6.7,h:27.1,lean:-2.15,s:1,palette:0},
  {x:-31,z:-47.35,w:8.6,d:4.8,h:23.25,lean:1.3,s:4,palette:0},
  {x:-24.9,z:-42.6,w:10.2,d:8.8,h:13.25,lean:-2.1,s:7,palette:0},
  {x:-5.1,z:-43.1,w:9.45,d:7.45,h:15.95,lean:.2,s:2.9,palette:1,plateau:true},
  {x:-15.1,z:-48,w:11.1,d:7.05,h:15.15,lean:3,s:3,palette:1},
  {x:8.3,z:-43.4,w:10.5,d:7.1,h:9.85,lean:1.6,s:7,palette:1},
  {x:17.4,z:-46.35,w:9.1,d:6.9,h:16.7,lean:1.5,s:2,palette:1},
  {x:27.1,z:-43.0,w:10.25,d:8.6,h:7.9,lean:1.5,s:6,palette:2},
  {x:40.5,z:-42.9,w:10.5,d:11.4,h:10.35,lean:2,s:6,palette:2},
  {x:45.3,z:-17.9,w:7.8,d:6.0,h:12.4,lean:-1.3,s:3.3,palette:0},
  {x:48.8,z:-28,w:6.5,d:9.5,h:7.1,lean:1.5,s:1,palette:2},
  {x:51.4,z:25.2,w:4,d:6.3,h:4.1,lean:1.1,s:5,palette:2},
  {x:-47.7,z:21.9,w:4.4,d:9.05,h:4.9,lean:-.4,s:3,palette:1},
  {x:-47.0,z:-16,w:6.1,d:11.35,h:7.85,lean:-.85,s:6,palette:1},
];
const rockTones=[
  ["#a29c8f","#a69c89","#afa691","#b5ab95","#bcb29b","#858f55","#798654","#9b9f61"],
  ["#939585","#9b9b88","#aba38f","#b2aa98","#bab09c","#88995d","#788954","#a2aa62"],
  ["#818c73","#8a957a","#9c9b81","#aaa48b","#aea98a","#91a36a","#7c905c","#a4ae68"]
].map(list=>list.map(c=>new T.Color(c)));

function ridgeStart(p:Ridge) {
  const layers=p.plateau?[[0,1],[.19,.87],[.46,.66],[.74,.56],[.93,.49],[1,.39]]:[ [0,1],[.16,.91],[.38,.69],[.62,.58],[.83,.40],[.97,.18],[1,.07] ];
  const n=19, rings:P[][]=[];
  for(const [t,r] of layers){
    rings.push(Array.from({length:n},(_,i)=>{
      const a=2*Math.PI*i/n, dx=Math.cos(a),dz=Math.sin(a);
      const f=1+.12*Math.sin(i*1.73+p.s)+.065*Math.sin(t*5+i*1.7+p.s);
      const rawX=p.x+p.lean*t+dx*p.w*r*f;
      const x=p.outside?rawX:T.MathUtils.clamp(rawX,mountainBounds.minX+.65,mountainBounds.maxX-.65);
      const rawZ=p.z-.95*t+dz*p.d*r*f;
      const z=p.outside?rawZ:T.MathUtils.clamp(rawZ,mountainBounds.minZ+.55,mountainBounds.maxZ-.9);
      return [x,.034+p.h*(t+(p.plateau&&t===1?0:.095*(1-Math.abs(2*t-1))*Math.sin(i*2.3+p.s))),z];
    }));
  }
  const verts:number[]=[],colors:number[]=[];
  const tones=rockTones[p.palette];
  function tri(a:P,b:P,c:P,t:T.Color){verts.push(...a,...b,...c);for(let j=0;j<3;j++)colors.push(t.r,t.g,t.b)}
  for(let k=1;k<rings.length;k++)for(let i=0;i<n;i++){
    const j=(i+1)%n;
    const rock=(Math.floor(p.s+i*2.92)+(i%3))%5;
    const greenery=!p.outside && (k===1 || (k>=rings.length-2 && ((i+Math.floor(p.s))%4!==0)) ||
      (k===3 && (i*3+Math.floor(p.s))%7<2));
    const shade=greenery?5+(i+k)%3:rock;
    tri(rings[k-1][i],rings[k][i],rings[k-1][j],tones[shade]);
    tri(rings[k-1][j],rings[k][i],rings[k][j],tones[greenery?5+(i+1)%3:Math.min(4,rock+(i%3?0:1))]);
  }
  const top=rings[rings.length-1];
  for(let i=0;i<n;i++)tri(top[(i+1)%n],top[i],[p.x+p.lean,p.h+.034,p.z-.95],tones[p.plateau?7:6]);
  return meshData(verts,colors);
}

const cityWall=25.15;
const roads:{w:number;points:XZ[]}[]=[
  {w:1.8,points:[[24,.2],[30,.25],[34.5,1.2],[39.2,3.6],[43.2,2.2],[45.3,-2.75],[45.8,-8.2]]},
  {w:1.26,points:[[34.5,1.2],[35.4,6.9],[34.05,14.0],[34.1,20.8],[35.2,27.1],[39,31.05]]},
  {w:1.03,points:[[34.1,20.8],[40,20.6],[46,20.72],[51,19.6]]},
  {w:1.13,points:[[39.2,3.6],[43.8,7],[47.5,9.85],[51.1,10.4]]},
  {w:1.2,points:[[-27.4,-14.1],[-27.9,-7.0],[-28.8,1.5],[-29.2,8.2],[-29.4,14.6],[-29,21.3],[-28.8,25.3],[-26.75,28.2],[-23.1,29.3]]},
  {w:.99,points:[[-29.2,8.2],[-32,8.2],[mountainRiverX(8.2)+mountainRiverHalf(8.2)+.7,8.2]]},
  {w:1.15,points:[[mountainRiverX(8.2)-mountainRiverHalf(8.2)-.66,8.2],[-41,8.55],[-46.5,10.48],[-47.6,14.2],[-45.7,20.1]]},
  {w:1.0,points:[[.2,27.6],[.1,31],[-5,32.1],[-10.3,31.25],[-17.9,30.65],[-23.1,29.3]]},
  {w:1.25,points:[[.1,31],[6.4,31.2],[14.9,29.4],[24.6,30.1],[29.3,27.55],[35.2,27.1]]},
];
export const mountainFields = [
  [37.3,10.0,.06,"ripe"],[41.1,10.1,.06,"green"],[37.35,13.75,.03,"ripe"],[41.15,13.75,.03,"ripe"],
  [45.25,14.1,-.10,"harvested"],[49.1,14.30,-.10,"ripe"],[37.4,17.58,.02,"green"],[41.20,17.6,.02,"ripe"],
  [45.30,17.95,-.10,"ripe"],[49.17,18.15,-.10,"ripe"],[38.45,23.72,-.10,"ripe"],[42.25,24.0,-.10,"green"],
  [46.05,24.25,-.10,"ripe"],[46.35,28.1,-.065,"harvested"],[42.55,27.85,-.065,"ripe"],[38.75,27.7,-.065,"ripe"],
  [34.25,24.0,.03,"green"],[34.15,27.6,.03,"ripe"],[30.2,25.2,.03,"green"],
] as const satisfies readonly (readonly [number,number,number,CropStage])[];
const reserved=[[-43,13,3],[-47,11,3],[-45,19,3],[-47,24,3],[43.7,5.65,3],[32.1,18.3,3],
  [51,-1.5,3.2],[43.5,-12.5,8.5],[-37,-36,7],[-46,-31,7]] as const;

function roadEdges(x:number,z:number) {
  let nearest=Infinity;
  for(const {points,w} of roads)for(let i=1;i<points.length;i++){
    const [a,b]=points[i-1],[c,d]=points[i], dx=c-a,dz=d-b;
    const t=T.MathUtils.clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1);
    nearest=Math.min(nearest,Math.hypot(x-a-dx*t,z-b-dz*t)-w*.55);
  }
  return nearest;
}
export function mountainTreeSites() {
  const trees:{x:number;y:number;z:number;size:number;kind:"spire"|"broadleaf"}[]=[];
  for(const [cx,cz,rx,rz,count] of [[-45,-4,4.8,9.4,40],[-46,18.5,4.8,12.1,37],
    [-42,30,5.5,3.9,19],[-29.7,-18,2.35,8.5,21],[-29,11,2.3,10,22],
    [-16.0,-29.5,8,2.9,23],[-2.7,-31.2,6.2,4.8,23],[16.4,-31,10.0,5.1,37],
    [35.2,-30,8,5.1,31],[45,-23,7,4.6,26],[30.8,-8.9,3.5,10,29],
    [52,6,2.3,6.3,18],[28.7,16.6,3.05,10.6,24],[30.4,29.8,6.1,3.65,22],[8.3,29.3,5.7,3,15]]){
    for(let i=0;i<count;i++){
      const a=i*2.399963+cx,d=Math.sqrt((i+.55)/count);
      const x=cx+Math.cos(a)*d*rx,z=cz+Math.sin(a)*d*rz,[l,r]=sides(z);
      if(x<l+1.2||x>r-1.2||z<mountainBounds.minZ+1.3||z>mountainBounds.maxZ-1.30 ||
        (Math.abs(x)<cityWall+1.4 && z>-cityWall-1.4 && z<cityWall+1.9) ||
        Math.abs(x-mountainRiverX(z))<mountainRiverHalf(z)+1.2||roadEdges(x,z)<1.05||
        reserved.some(([a,b,r])=>Math.hypot(a-x,b-z)<r)||
        ridges.some(p=>((x-p.x)/(p.w+.25))**2+((z-p.z)/(p.d+.25))**2<1)||
        mountainFields.some(([a,b])=>Math.abs(a-x)<2.65&&Math.abs(b-z)<2.65)||
        trees.some(t=>Math.hypot(t.x-x,t.z-z)<1.77))continue;
      const v=.5+.5*Math.sin(x*3.19+z*5.12);
      trees.push({x,z,y:.026,size:.74+v*.34,kind:v>.29?"spire":"broadleaf"});
    }
  }
  // Alpine trees sit on authored shelves instead of floating on the cliff faces.
  for(const [x,y,z,s] of [[-14.9,15.96,-44.9,.90],[-11.4,15.96,-46.1,.83],[-17.05,15.96,-43.81,.98]]){
    trees.push({x:x+9,y,z,size:s,kind:"spire"});
  }
  return trees;
}
export const mountainTower={x:-4.65,y:15.984,z:-42.8};

function dressing() {
  const g=new T.Group(), terrainDetails=new T.Group();
  const verts:number[]=[],uv:number[]=[];
  roads.forEach(({points,w},route)=>{
    const curve=new T.SplineCurve(points.map(([x,z])=>new T.Vector2(x,z)));
    let last:P[]|undefined;
    const n=Math.ceil(curve.getLength()*2);
    for(let i=0;i<=n;i++){
      const p=curve.getPointAt(i/n),v=curve.getTangentAt(i/n);
      const width=w*(.44+.055*Math.sin(i*.81+route));
      const a:P[]=[-1,1].map(sign=>[p.x+v.y*width*sign,.062+route*.001,p.y-v.x*width*sign]);
      if(last){verts.push(...last[0],...last[1],...a[1],...last[0],...a[1],...a[0]);uv.push(0,0,1,0,1,1,0,0,1,1,0,1);}
      last=a;
    }
  });
  const trails=new T.Mesh(meshData(verts,undefined,uv),new T.MeshStandardMaterial({color:"#b4a679",side:T.DoubleSide}));
  trails.receiveShadow=true;terrainDetails.add(trails);
  for(const [x,z,a,t] of mountainFields)addTownCropBed(g,x,z,t,a);
  const mining=new T.Group();mining.position.set(27.0,0,3.85);addValleyMine(mining);g.add(mining);
  const cross=8.2, mid=mountainRiverX(cross), span=mountainRiverHalf(cross)+.75;
  const rise=(x:number)=>.16+.74*(1-(x/span)**2);
  for(let i=0;i<24;i++){
    const x=-span+(i+.5)*span/12,y=rise(x);
    const p=box(g,i%3?"#947054":"#ac865c",mid+x,y,cross,span/12+.017,.14,1.65);
    p.rotation.z=Math.atan(-1.48*x/(span*span));
  }
  for(const s of [-1,1])for(let i=0;i<7;i++){
    const x=-span+(2*i+1)*span/7,y=rise(x),z=cross+s*.74;
    box(g,"#826045",mid+x,y+.23,z,.10,.54,.10);
    if(i<6){
      const n=x+2*span/7;
      beam(g,"#9b7952",[mid+x,y+.44,z],[mid+n,rise(n)+.44,z],.095);
    }
  }
  for(const [x,z] of [[-46,12],[-47.2,13.5],[-43.9,15.25],[-44.15,17.65],[-46.2,20.2],[-48.4,17.7],[-41.1,-14.7],
    [29.4,-20.43],[35.9,-26.0],[36.2,-27.3],[46.2,5.0],[47.1,5.9],[53.0,15.7],[29.1,25.2]]){
    const t=.5+.5*Math.sin(7.654*x+z*3.1);
    boulder(g,t>.48?"#b0a081":"#a09a82",x,.13+t*.1,z,.35+t*.38,.27+t*.2,.43+t*.31);
  }
  for(const [x,z] of [[-44.2,12.6],[-44.6,17.3],[-46.1,13.85],[-42.3,16.1]]){
    const stump=new T.Mesh(new T.CylinderGeometry(.25,.32,.31,7),new T.MeshStandardMaterial({color:"#856249"}));
    stump.position.set(x,.155,z);g.add(stump);
    const top=new T.Mesh(new T.CylinderGeometry(.235,.245,.026,8),new T.MeshStandardMaterial({color:"#bf9f69"}));
    top.position.set(x,.32,z);g.add(top);
  }
  for(const [x,z,a] of [[-43.8,13.8,.27],[-44.6,16.0,-.47],[-47.7,22.4,-.48]]){
    const logs=new T.Group();logs.position.set(x,0,z);logs.rotation.y=a;g.add(logs);
    for(let i=0;i<7;i++){
      const dx=(i>3?i-5:i-1.5)*.31,y=i>3?.40:.15,len=1.62+i%3*.13;
      const body=new T.Mesh(new T.CylinderGeometry(.143,.151,len,8),new T.MeshStandardMaterial({color:"#815e42"}));
      const cut=new T.Mesh(new T.CylinderGeometry(.141,.141,.035,8),new T.MeshStandardMaterial({color:"#c5a475"}));
      body.rotation.x=cut.rotation.x=Math.PI/2;body.position.set(dx,y,0);cut.position.set(dx,y,len/2);logs.add(body,cut);
    }
  }
  for(let i=0;i<66;i++){
    const z=-34.4+i*1.035;
    if(Math.abs(z-cross)<1.15)continue;
    const sign=Math.sin(i*1.26)<0?-1:1, x=mountainRiverX(z)+sign*(mountainRiverHalf(z)+.62+.26*Math.sin(i*7));
    if(i%4===0){
      for(let j=0;j<4;j++){
        const dx=(j-1.5)*.145,h=.33+.3*(.5+.5*Math.cos(i+j*9));
        beam(g,j===2?"#95a173":"#889563",[x+dx,.03,z],[x+1.8*dx,h,z+dx],.032);
      }
    }else if(i%3!==0)boulder(g,i%2?"#b2a489":"#a39c83",x,.08,z,.32+.11*Math.sin(i*9),.13,.27+.07*Math.cos(i));
  }
  terrainDetails.add(batch(g));
  return terrainDetails;
}

function waterMaterial(clock:Clock,night:Clock,fall:boolean) {
  return new T.ShaderMaterial({uniforms:{clock,night},side:T.DoubleSide,
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:fall?`varying vec2 v;uniform float clock;uniform float night;
      void main(){
        float stream=sin(v.x*26.7+sin(v.y*7.0-clock*.8)*1.14)*.5+.5;
        float veil=smoothstep(.14,.91,stream);
        float foam=sin(v.y*38.-clock*9.+sin(v.x*13.1)*1.4)*.5+.5;
        vec3 col=mix(vec3(.31,.58,.61),vec3(.78,.89,.86),veil*.37+foam*.37);
        col=mix(col,col*vec3(.25,.42,.57),night*.81);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`:`varying vec2 v;uniform float clock;uniform float night;
      void main(){
        float bank=smoothstep(.50,1.,abs(v.x-.5)*2.);
        float wake=sin(v.y*5.2-clock*1.55+sin(v.x*17.)*2.2);
        float gleam=smoothstep(.83,.98,wake)*smoothstep(.46,.92,sin(v.x*29.+v.y*.88));
        vec3 day=mix(vec3(.033,.35,.42),vec3(.25,.61,.52),bank*.82);
        vec3 dusk=vec3(.023,.071,.103)+bank*.019;
        gl_FragColor=vec4(mix(day,dusk,night)+gleam*mix(.084,.033,night),1.);
        #include <colorspace_fragment>
      }`});
}
function waterfalls(clock:Clock,night:Clock,cliffs:T.Group) {
  const g=new T.Group(),props=new T.Group();g.name="mountain-waterfalls";
  const lower=mountainRiverX(sourceZ+1.0);
  const lines=[
    {width:3.75,points:[[-35.94,17.0,-43.65],[-35.92,16.73,-42.93],[-35.66,15.5,-42.49],
      [-35.53,12.6,-42.11],[-35.62,9.8,-41.83],[-35.24,6.45,-41.36],[-35.1,6.0,-39.02],[-35.06,5.93,-38.62],
      [-34.9,4.90,-38.48],[-34.70,2.20,-38.64],[lower,-.226,-37.4]] as P[]},
    {width:.92,points:[[-37.45,16.85,-43.45],[-37.28,16.0,-42.75],[-37.48,12.89,-42.21],
      [-37.12,9.4,-41.85],[-36.80,6.10,-41.04],[-36.56,5.62,-40.36],[-36.45,5.56,-39.93]] as P[]}
  ];
  const colors=["#908774","#8e8b78","#817f6d","#7e826f","#777c6c"];
  for(const [x,y,z,w,h,d,t] of [[-35.55,3.0,-41.9,3.1,3.5,2.65,0],[-39,6.7,-43.75,3.4,5.6,2.3,2],
    [-32.9,6.9,-43.48,2.7,4.9,2.1,1],[-35.1,5.35,-40.55,2.0,.31,1.40,3],
    [-35.91,16.72,-44.17,1.95,.30,1.12,4],[-38.35,2.0,-38.94,2.2,2.24,2.5,2],
    [-32.15,1.15,-38.50,2.05,1.25,2.35,0]]){
    const r=boulder(props,colors[t],x,y,z,w,h,d);r.rotation.y=x*.59;
  }
  const material=waterMaterial(clock,night,true);
  const ray=new T.Raycaster(undefined,new T.Vector3(0,0,-1),0,26);
  const channel=new T.Group();channel.add(cliffs.clone(),props.clone());channel.updateMatrixWorld(true);
  for(const {width,points} of lines){
    const v:number[]=[],uv:number[]=[];
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const rows:P[][]=[];
    for(let row=0;row<=52;row++){
      const t=row/52,center=path.getPoint(t);
      const bank:P[]=[];
      for(let col=0;col<=6;col++){
        const x=center.x+(col/6-.5)*width*(.94+.065*Math.cos(t*8));
        ray.ray.origin.set(x,center.y,-30);
        const front=ray.intersectObject(channel,true)[0]?.point.z ?? center.z;
        bank.push([x,center.y,Math.max(front+.12,center.z)]);
      }
      rows.push(bank);
      if(!row)continue;
      for(let col=0;col<6;col++){
        const prev=rows[row-1],u=col/6,next=(col+1)/6,old=(row-1)/52;
        v.push(...prev[col],...prev[col+1],...bank[col],...prev[col+1],...bank[col+1],...bank[col]);
        uv.push(u,old,next,old,u,t,next,old,next,t,u,t);
      }
    }
    g.add(new T.Mesh(meshData(v,undefined,uv),material));
  }
  g.add(batch(props));
  return g;
}

function mistTexture() {
  const canvas=document.createElement("canvas");canvas.width=192;canvas.height=64;
  const c=canvas.getContext("2d")!, image=c.createImageData(192,64);
  for(let z=0;z<64;z++)for(let x=0;x<192;x++){
    const u=x/191,v=z/63-.5;
    const middle=.105*Math.sin(u*7.4)+.076*Math.sin(u*16+1.42);
    const shape=T.MathUtils.smoothstep(u,0,.29)*(1-T.MathUtils.smoothstep(u,.70,1))*
      Math.exp(-((v-middle)**2)*27)*(.78+.22*Math.cos(u*19+v*14));
    const i=(z*192+x)*4;
    image.data.set([255,255,250,Math.round(255*shape)],i);
  }
  c.putImageData(image,0,0);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;return map;
}
function addMist(root:T.Group) {
  const tex=mistTexture();
  const entries=[
    [-40,9.9,-39.7,25,6.25,.48],[-31,13.3,-44.4,29,4.6,.40],[-14.5,9.8,-39.0,30,5.8,.49],
    [-3.8,12.0,-43.8,31.9,6.0,.40],[20.9,7.7,-39.2,23.5,4.85,.43],[38,6.7,-38.9,32.1,5.4,.38],
    [-34.8,1.24,-36.6,13.2,2.65,.61],[-36.25,5.67,-40.0,10.2,1.95,.29],
    [48.45,3.5,24.38,15,3.0,.36],[-46.25,4.22,22.8,13.5,2.8,.43],
    [-20.7,13.4,-39.0,18,3.6,.42],[-14.0,15.2,-49.0,23,5.9,.49],
    [-48,7,-60,54,6,.65],[-15,9,-62,45,5,.66],[19,6,-60,48,7,.70],[47,9,-65,38,6,.73]
  ];
  return entries.map(([x,y,z,w,h,amount],i)=>{
    const m=new T.SpriteMaterial({map:tex,color:"#ebf0dc",transparent:true,opacity:amount,depthWrite:false});
    const o=new T.Sprite(m);o.name="mountain-mist";o.position.set(x,y,z);o.scale.set(w,h,1);o.renderOrder=3;root.add(o);
    return {o,m,x,y,z,amount,i};
  });
}
export function makeTownMountains(night:Clock,clock:Clock){
  const group=new T.Group();group.name="mountain-town";
  const surfaces=terrain();
  const floor=new T.Mesh(surfaces.ground,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1}));
  floor.name="continuous-town-terrain";floor.receiveShadow=true;group.add(floor);
  const river=new T.Mesh(surfaces.water,waterMaterial(clock,night,false));
  river.name="mountain-river";group.add(river);
  const hills=new T.Group(),mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1});
  for(const p of ridges)hills.add(new T.Mesh(ridgeStart(p),mat));
  const mountains=batch(hills);
  mountains.name="mountain-ridges";
  // Keep the broad face colours. Fine tilted seams follow the cliff in world space.
  mat.onBeforeCompile=shader=>{
    shader.vertexShader="varying vec3 cliffPoint;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>", "#include <begin_vertex>\ncliffPoint=position;");
    shader.fragmentShader="varying vec3 cliffPoint;\n"+shader.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float fold=cliffPoint.y*1.7+.55*cliffPoint.x+.16*cliffPoint.z+
                 .45*sin(.72*cliffPoint.x)+.26*sin(cliffPoint.y*.83+cliffPoint.z);
      float seam=smoothstep(.85,.99,sin(fold))*smoothstep(.05,.75,sin(cliffPoint.x*.6+cliffPoint.z*.9));
      float exposed=1.-smoothstep(.0,.06,diffuseColor.g-diffuseColor.r);
      diffuseColor.rgb*=1.-.15*seam*exposed;
    `);
  };
  mountains.traverse(o=>{if(o instanceof T.Mesh)o.material=mat;});
  group.add(mountains);
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),0,48);
  mountains.updateMatrixWorld(true);
  const groundAt=(x:number,z:number)=>{
    ray.ray.origin.set(x,43,z);
    return ray.intersectObject(mountains,true)[0]?.point.y ?? meadowY;
  };
  const stream=waterfalls(clock,night,mountains);
  group.add(stream,dressing(),
    dressMountainLandscape(groundAt,mountainRiverX,mountainRiverHalf),
    makeSummitSteps(groundAt,mountainTower.x,mountainTower.y,mountainTower.z),
    waterfallPool(clock,night,mountainRiverX(-36.34)));
  // Vertex colours fade the bases of the distant silhouettes into the valley mist.
  const horizon=new T.Group();
  for(let layer=0;layer<2;layer++) {
    for(let i=0;i<15;i++) {
      const x=(i-7)*16 + layer*7;
      const z=-57-layer*12+3*Math.sin(i*3.1);
      const height=11+5*Math.cos(i*2.8+layer)+layer*2;
      const geo=ridgeStart({x,z,w:14+3*Math.sin(i),d:9,h:height,lean:2,s:i+2,palette:2,outside:true});
      const pos=geo.getAttribute("position"), normal=geo.getAttribute("normal"), tint=geo.getAttribute("color");
      const mist=new T.Color(layer?"#cbdde0":"#c5d8d6");
      const shaded=new T.Color(layer?"#a5c0d2":"#869faa"),sunny=new T.Color(layer?"#bccecf":"#adbaa6");
      const color=new T.Color();
      for(let n=0;n<pos.count;n++){
        const light=T.MathUtils.clamp(.45+.43*normal.getY(n)-.30*normal.getX(n),0,1);
        color.copy(shaded).lerp(sunny,light).lerp(mist,1-T.MathUtils.smoothstep(pos.getY(n),0,height*.78));
        tint.setXYZ(n,color.r,color.g,color.b);
      }
      horizon.add(new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
    }
  }
  const distant=batch(horizon);
  const backdropMaterial=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  distant.traverse(o=>{if(o instanceof T.Mesh){o.material=backdropMaterial;o.castShadow=o.receiveShadow=false;}});
  group.add(distant);
  const clouds=typeof document==="undefined"?[]:addMist(group);
  const nightTint=new T.Color("#38475b");
  return {group,groundAt,update(){
    backdropMaterial.color.setRGB(1,1,1).lerp(nightTint,night.value);
    for(const {o,m,x,y,z,amount,i} of clouds){
      o.position.set(x+1.7*Math.sin(clock.value*.103+i*1.3),y+.22*Math.sin(clock.value*.12+i),z);
      m.opacity=amount*(1-night.value*.46)*(.88+.12*Math.sin(clock.value*.30+i));
    }
  }};
}
