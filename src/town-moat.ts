import * as T from "three";
import { batch, beam, boulder, box } from "./art";
import { mountainRiverHalf } from "./town-water";

export const southBridge={x:0,z:28.65,halfSpan:3.25,width:4.64,yaw:0};
export const eastBridge={x:27.55,z:.2,halfSpan:3.05,width:2.86,yaw:Math.PI/2};

// Travel downstream from the northwest intake, round the east wall and join
// the south sluice. Straight reaches through both gates keep the spans square.
const course=new T.SplineCurve([
  [-13.6,-26.7],[-8.8,-26.15],[-1,-26.30],[10.8,-26.8],[20.7,-26.65],
  [24.7,-25.5],[26.65,-22.5],[27.35,-13.5],[eastBridge.x,-4],
  [eastBridge.x,eastBridge.z],[eastBridge.x,5],[27.9,16.5],[27.50,23.3],
  [26.55,26.4],[23.65,28.35],[14.4,28.65],[5,28.65],[0,southBridge.z],
  [-5,28.65],[-8.35,28.24],[-12.2,27.72]
].map(([x,z])=>new T.Vector2(x,z)));
const length=course.getLength();
const steps=Math.ceil(length/.58);
const rows=course.getSpacedPoints(steps);
const halfWidths=rows.map(p=>mountainRiverHalf(p.y)*.5);

// Interpolate the sampled east-bank channel used by the water mesh.
export function eastMoatX(z:number){
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],b=rows[i];
    if(a.x>24 && b.y>a.y && z>=a.y && z<=b.y)
      return T.MathUtils.lerp(a.x,b.x,(z-a.y)/(b.y-a.y));
  }
  throw new RangeError("Outside the east moat reach");
}

export function nearMoat(x:number,z:number,margin:number){
  return rows.some((p,i)=>p.distanceToSquared({x,y:z})<(halfWidths[i]+margin)**2);
}

export function moatWater(north:T.Vector3[],south:T.Vector3[],scenery:T.Group){
  const vertices:number[]=[],uv:number[]=[];
  const banks:number[]=[],tints:number[]=[];
  const earth=new T.Color("#ac9d7b"),sill=new T.Color("#c2b28f");
  function bankFace(a:T.Vector3,b:T.Vector3,c:T.Vector3,d:T.Vector3){
    if((b.z-a.z)*(c.x-a.x)-(b.x-a.x)*(c.z-a.z)<0){[a,b]=[b,a];[c,d]=[d,c];}
    for(const [v,color] of [[a,sill],[b,sill],[c,earth],[a,sill],[c,earth],[d,earth]] as const){
      banks.push(v.x,v.y,v.z);tints.push(color.r,color.g,color.b);
    }
  }
  // The end rows reuse every edge vertex of the existing canals. This opens
  // both junctions without overlapping a second sheet or leaving a land seam.
  let previous=north,lastD=0;
  let lastLips=[north[0],north[north.length-1]],lastFeet=lastLips;
  for(let i=1;i<=steps;i++){
    const end=i===steps,d=i*length/steps;
    if(!end && (d<3.25||length-d<3.45))continue;
    const p=rows[i],t=course.getTangentAt(i/steps),w=halfWidths[i];
    const at=(offset:number,y:number)=>new T.Vector3(p.x+t.y*offset,y,p.y-t.x*offset);
    const row=end?south:Array.from({length:north.length},(_,j)=>at((1-2*j/(north.length-1))*w,.157));
    for(let j=0;j<row.length-1;j++){
      const l=j/(row.length-1),r=(j+1)/(row.length-1);
      for(const v of [previous[j],row[j],previous[j+1],previous[j+1],row[j],row[j+1]])vertices.push(v.x,v.y,v.z);
      uv.push(l,lastD,l,d,r,lastD,r,lastD,l,d,r,d);
    }
    const lips:T.Vector3[]=[],feet:T.Vector3[]=[];
    for(const [k,sign] of [1,-1].entries()){
      const j=k===0?0:row.length-1,edge=row[j],ripple=.5+.5*Math.sin(d*.87+k*3.13);
      const lip=edge.clone(),foot=edge.clone();
      if(!end){
        const crest=w*.11,base=w*(.29+.10*ripple);
        lip.x+=sign*t.y*crest;lip.z-=sign*t.x*crest;lip.y=.245+.035*ripple;
        foot.x+=sign*t.y*base;foot.z-=sign*t.x*base;foot.y=.013;
      }
      bankFace(previous[j],edge,lip,lastLips[k]);
      bankFace(lastLips[k],lip,foot,lastFeet[k]);
      lips.push(lip);feet.push(foot);
      if(!end && i%7===k*3 && Math.sin(d*1.37+k)>-.3 &&
        (Math.abs(p.x)>3.7||p.y<20) && (p.x<23||Math.abs(p.y-eastBridge.z)>2.3)){
        boulder(scenery,k?"#a8a693":"#a69c83",lip.x,.20,lip.z,.20+.15*ripple,.10+.06*ripple,.22);
      }
    }
    previous=row;lastD=d;lastLips=lips;lastFeet=feet;
  }
  const bank=new T.BufferGeometry();
  bank.setAttribute("position",new T.Float32BufferAttribute(banks,3));
  bank.setAttribute("color",new T.Float32BufferAttribute(tints,3));bank.computeVertexNormals();
  scenery.add(new T.Mesh(bank,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide})));
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
  return g;
}

export function gateDeckHeight(halfSpan:number,along:number){
  return .15+1.17*Math.cos(Math.PI*along/(2*halfSpan))**2;
}

export function gateBridge(site:typeof southBridge){
  const g=new T.Group(),{halfSpan:h,width}=site;
  const deck=(z:number)=>gateDeckHeight(h,z);
  const arch=(z:number)=>-.24+1.20*Math.max(0,1-(z/(h*.78))**2);
  const stone=["#b9ad94","#c5b89f","#afa38f","#beaf97"];
  const stonework:number[]=[],colors:number[]=[];
  const rings=24;
  for(let i=0;i<rings;i++){
    const a=h*(2*i/rings-1),b=h*(2*(i+1)/rings-1);
    const color=new T.Color(stone[i%4]),r=width/2;
    const corners=[[-r,arch(a),a],[r,arch(a),a],[-r,deck(a),a],[r,deck(a),a],
      [-r,arch(b),b],[r,arch(b),b],[-r,deck(b),b],[r,deck(b),b]];
    for(const idx of [0,4,6,0,6,2,1,3,7,1,7,5,0,1,5,0,5,4,2,6,7,2,7,3]){
      stonework.push(...corners[idx]);colors.push(color.r,color.g,color.b);
    }
    for(let j=0;j<3;j++){
      const slab=box(g,stone[(i+(j===1?1:0))%4],(j-1)*(width/3),(deck(a)+deck(b))/2+.025,(a+b)/2,
        width/3-.018,.064,Math.hypot(b-a,deck(b)-deck(a))-.006);
      slab.rotation.x=-Math.atan2(deck(b)-deck(a),b-a);
    }
  }
  const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(stonework,3));
  geo.setAttribute("color",new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
  g.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true})));
  for(const side of [-1,1])for(let j=0;j<=8;j++){
    const x=side*(width/2-.10),z=h*(j/4-1),y=deck(z);
    box(g,"#ac9f89",x,y+.34,z,.16,.63,.17);
    if(j%2===0)box(g,"#d2c5a9",x,y+.69,z,.23,.13,.23);
    if(j<8){
      const next=z+h/4;
      beam(g,"#cbbda1",[x,y+.55,z],[x,deck(next)+.55,next],.13);
      beam(g,"#b3a48d",[x,y+.17,z],[x,deck(next)+.17,next],.17);
    }
  }
  const result=batch(g);result.rotation.y=site.yaw;result.position.set(site.x,0,site.z);
  return result;
}
