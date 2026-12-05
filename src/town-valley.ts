import * as T from "three";
import { outline } from "./biomes";
import { mountainRiverHalf, valleySourceZ } from "./town-water";

type Point=[number,number,number];
export const valleyGrassY=.018;
const waterY=-.27;
const {lerp,smoothstep}=T.MathUtils;

// These are the same 72 perimeter vertices used by the capital before its expansion.
const originalHalf=25.8;
const oldRim=outline(originalHalf,.7).map(p=>new T.Vector2(p.x/originalHalf,p.z/originalHalf));
const left=-56.8,right=58.4,back=-58.4,front=35.9;
const midX=(left+right)/2,midZ=(back+front)/2,halfX=(right-left)/2,halfZ=(front-back)/2;

export function mountainRiverX(z:number){
  return -36 + 3.45*Math.sin((z+31)*.111)+1.1*Math.sin(z*.248);
}
function point(x:number,y:number,z:number):Point{
  const u=(x-midX)/halfX,v=(z-midZ)/halfZ,extent=Math.max(Math.abs(u),Math.abs(v));
  if(extent<.78)return [x,y,z];
  // Intersect this direction with the original polygon. Only the outer grass
  // strips need to bend, leaving the river, buildings and walking surfaces in place.
  const angle=Math.atan2(v,u)/(2*Math.PI);
  const i=Math.floor((angle+1)*oldRim.length)%oldRim.length;
  const a=oldRim[i],b=oldRim[(i+1)%oldRim.length];
  const scale=extent*a.cross(b)/(u*(b.y-a.y)-v*(b.x-a.x));
  const riverMargin=Math.abs(x-mountainRiverX(z))-mountainRiverHalf(z)-.52;
  const bankWeight=z>valleySourceZ-3?smoothstep(riverMargin,0,3):1;
  const factor=(scale-1)*smoothstep(extent,.78,1)*bankWeight;
  return [x+(x-midX)*factor,y,z+(z-midZ)*factor];
}
const westBands=12,eastBands=44;
const marks=[back];
for(let z=back+.57;z<front;z+=.57)marks.push(z);
marks.push(front);

function valleyRow(z:number){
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
  ...valleyRow(back),
  ...sideMarks.map(z=>point(right,valleyGrassY,z)),
  ...valleyRow(front).reverse(),
  ...sideMarks.slice().reverse().map(z=>point(left,valleyGrassY,z))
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
    const bend=Math.sin(x*.37+z*.18)*.027+Math.cos(z*.47-x*.13)*.012;
    shoulder.push([lerp(x,midX,.002),y-.21+bend,lerp(z,midZ,.002)]);
    bottom.push([lerp(x,midX,.01),-1.41,lerp(z,midZ,.01)]);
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
