import * as T from "three";
import { mountainBounds } from "./town-ridges";
import { mountainRiverHalf, valleySourceZ } from "./town-water";

type Point=[number,number,number];
type Profile=readonly (readonly [number,number])[];
export const valleyGrassY=.018;
const waterY=-.27;
const {lerp,smoothstep}=T.MathUtils;

// Distances along each side are scene coordinates. The wider shoulders carry the
// rear ridges and eastern fields; the two recesses in front flank the gate landing.
const west:Profile=[[-53,-53.3],[-50,-54.1],[-44,-55.6],[-38,-53.6],[-31,-50.9],
  [-25,-53.8],[-18,-55.2],[-10,-54.1],[-5,-50.6],[1,-53.1],[7,-55],[13,-52.7],
  [20,-54.4],[25,-53.5],[31,-52.3],[35,-49.7]];
const east:Profile=[[-53,49.7],[-49,53.4],[-42,53.6],[-35,56.3],[-28,55.6],
  [-21,55.2],[-16,54.4],[-10,51.7],[-4,55.1],[2,57.2],[9,53.8],[15,55.4],
  [20,55.1],[25,56.7],[29,56.4],[33,55.9],[35,52.5]];
const north:Profile=[[-53,-53.4],[-47,-54],[-39,-55],[-32,-53.6],[-25,-54.8],[-18,-55.9],
  [-11,-53.3],[-3,-53.5],[5,-52.8],[13,-55.3],[20,-54.6],[29,-51.8],[36,-53.3],[43,-55.1],[52,-52.0]];
const south:Profile=[[-51,33.2],[-46,34.5],[-42,37.0],[-38,36.2],[-35.5,35],[-29,35],
  [-25.4,36.8],[-21.5,34.5],[-17.3,33.6],[-12.1,37.1],[-8.5,35.7],[-5.6,34.2],
  [.4,36.9],[4.6,36.2],[10.4,33.4],[15.1,33.0],[20.5,36.7],[24.1,35.7],[29.4,31.7],
  [33.9,32.5],[39.5,34.8],[44.6,37.0],[49.0,34.4],[54,33.3]];

function sample(profile:Profile,at:number){
  if(at<=profile[0][0])return profile[0][1];
  for(let i=1;i<profile.length;i++){
    const [b,v]=profile[i];
    if(at>b)continue;
    const [a,u]=profile[i-1],t=(at-a)/(b-a);
    return lerp(u,v,lerp(t,t*t*(3-2*t),.55));
  }
  return profile[profile.length-1][1];
}
export function mountainRiverX(z:number){
  return -36 + 3.45*Math.sin((z+31)*.111)+1.1*Math.sin(z*.248);
}
function point(x:number,y:number,z:number):Point{
  const {minZ,maxZ}=mountainBounds;
  if(z>maxZ-12){
    // Keep the river and its two lips on their surveyed stations up to the outlet.
    const bankDistance=Math.abs(x-mountainRiverX(z))-mountainRiverHalf(z)-.52;
    z+=(sample(south,x)-maxZ)*smoothstep(z,maxZ-12,maxZ)*smoothstep(bankDistance,0,2.6);
  }
  if(z<minZ+12)z+=(sample(north,x)-minZ)*(1-smoothstep(z,minZ,minZ+12));
  return [x,y,z];
}
const westBands=12,eastBands=44;
const marks=[mountainBounds.minZ];
for(let z=mountainBounds.minZ+.57;z<mountainBounds.maxZ;z+=.57)marks.push(z);
marks.push(mountainBounds.maxZ);

function valleyRow(z:number){
  const left=sample(west,z),right=sample(east,z);
  const taper=smoothstep(z,valleySourceZ-3,valleySourceZ+1);
  const x=mountainRiverX(z),half=mountainRiverHalf(z)*taper;
  const bankL=x-half,bankR=x+half,lipL=bankL-.52*taper,lipR=bankR+.52*taper;
  const channelY=lerp(valleyGrassY,waterY,taper);
  const row:Point[]=[];
  for(let j=0;j<=westBands;j++)row.push(point(lerp(left,lipL,j/westBands),valleyGrassY,z));
  row.push(point(bankL,channelY,z),point(bankR,channelY,z));
  for(let j=0;j<=eastBands;j++)row.push(point(lerp(lipR,right,j/eastBands),valleyGrassY,z));
  return row;
}

// Follow the grass, both banks and the bed across the end of the island. All
// three cliff courses use these very same vertices, including the river mouth.
const sideMarks=marks.slice(1,-1);
const perimeter=[
  ...valleyRow(mountainBounds.minZ),
  ...sideMarks.map(z=>point(sample(east,z),valleyGrassY,z)),
  ...valleyRow(mountainBounds.maxZ).reverse(),
  ...sideMarks.slice().reverse().map(z=>point(sample(west,z),valleyGrassY,z))
].filter((p,i,ring)=>!i || p[0]!==ring[i-1][0] || p[2]!==ring[i-1][2]);

export function onValleyGround(x:number,z:number,margin:number){
  let inside=false;
  for(let i=0,j=perimeter.length-1;i<perimeter.length;j=i++){
    const [ax,,az]=perimeter[j],[bx,,bz]=perimeter[i];
    if((az>z)!==(bz>z) && x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside;
    if(x+margin<Math.min(ax,bx)||x-margin>Math.max(ax,bx)||z+margin<Math.min(az,bz)||z-margin>Math.max(az,bz))continue;
    const dx=bx-ax,dz=bz-az;
    const t=T.MathUtils.clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1);
    if((x-ax-t*dx)**2+(z-az-t*dz)**2<margin*margin)return false;
  }
  return inside;
}

export function makeValleyTerrain(){
  const ground:number[]=[],colors:number[]=[],water:number[]=[],uv:number[]=[];
  const greens=["#a8b66c","#a1ae66","#b0bd77","#99ad61","#b7be82"].map(c=>new T.Color(c));
  const bank=new T.Color("#af9d70"),bankFoot=new T.Color("#a9a076");
  const turf=new T.Color("#97a169"),soil=new T.Color("#8d7b60"),sunlit=new T.Color("#b19b72");
  function face(a:Point,b:Point,c:Point,d:Point,top:T.Color,base=top){
    ground.push(...a,...b,...c,...a,...c,...d);
    for(const tint of [top,top,base,top,base,base])colors.push(tint.r,tint.g,tint.b);
  }
  let prior=valleyRow(marks[0]);
  for(let i=1;i<marks.length;i++){
    const z=marks[i],row=valleyRow(z);
    for(let j=0;j<row.length-1;j++){
      const a=prior[j],b=row[j],c=row[j+1],d=prior[j+1];
      if(j>=westBands && j<=westBands+2){
        if(b[0]===c[0] && a[0]===d[0])continue;
        if(j===westBands+1){
          const rise=(p:Point)=>lerp(0,.011,smoothstep(p[2],valleySourceZ-3,valleySourceZ+1));
          for(const [p,u] of [[a,0],[b,0],[c,1],[a,0],[c,1],[d,1]] as const){
            water.push(p[0],p[1]+rise(p),p[2]);uv.push(u,p[2]);
          }
          face(a,b,c,d,bankFoot);
        }else if(j===westBands)face(a,b,c,d,bank,bankFoot);
        else face(c,d,a,b,bank,bankFoot);
      }else{
        const band=j<westBands?15*(westBands-j-1)/westBands:15*(j-westBands-3)/eastBands;
        const tone=T.MathUtils.clamp(2.1+1.25*Math.sin(i*.095+band*.77)+.87*Math.cos(i*.061-band*.79),0,4.999);
        face(a,b,c,d,greens[Math.floor(tone)]);
      }
    }
    prior=row;
  }
  const bottom:Point[]=[],shoulder:Point[]=[];
  for(const [x,y,z] of perimeter){
    const bend=Math.sin(x*.37+z*.18)*.12+Math.cos(z*.47-x*.13)*.06;
    shoulder.push([x*.995,y-.38+bend,(z+9)*.995-9]);
    bottom.push([x*.976,-1.94,(z+9)*.976-9]);
  }
  for(let i=0;i<perimeter.length;i++){
    const j=(i+1)%perimeter.length,[x,,z]=perimeter[i];
    const patch=.48+.26*Math.sin(x*.35+z*.17)+.21*Math.cos(z*.48-x*.22);
    const stone=soil.clone().lerp(sunlit,patch);
    face(perimeter[i],perimeter[j],shoulder[j],shoulder[i],perimeter[i][1]<0?bank:turf,stone);
    face(shoulder[i],shoulder[j],bottom[j],bottom[i],stone,stone.clone().multiplyScalar(.86));
  }
  const cap=T.ShapeUtils.triangulateShape(bottom.map(([x,,z])=>new T.Vector2(x,z)),[]);
  for(const tri of cap)for(const i of tri){
    ground.push(...bottom[i]);colors.push(soil.r,soil.g,soil.b);
  }
  const mesh=(v:number[])=>{
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(v,3));
    g.computeVertexNormals();return g;
  };
  const land=mesh(ground),river=mesh(water);
  land.setAttribute("color",new T.Float32BufferAttribute(colors,3));
  river.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
  return {ground:land,water:river};
}
