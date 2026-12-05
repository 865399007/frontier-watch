import * as T from "three";
import { batch, box } from "./art";
import { gateDeckHeight, southBridge } from "./town-moat";

export const townPavingRepeat=4.4;
export const townBrickColors=["#aeb3af","#b5b8b4","#a8afac","#b2b5af","#aab1b0"];

export function southGateBridge(paving:T.Material){
  const {halfSpan:h,width}=southBridge;
  const outer=width/2,inner=outer-.28,railHeight=.48;
  const deck=(z:number)=>gateDeckHeight(h,z)-.007;
  const soffit=(z:number)=>-.24+1.20*Math.max(0,1-(z/(h*.78))**2);
  const positions:number[]=[],uv:number[]=[];
  type Point=[number,number,number];
  function face(a:Point,b:Point,c:Point,d:Point,side=false){
    for(const p of [a,b,c,a,c,d]){
      positions.push(...p);
      const [x,y,z]=p;
      if(side)uv.push((southBridge.z+z)/townPavingRepeat,y/townPavingRepeat);
      else uv.push((southBridge.x+x)/townPavingRepeat,(southBridge.z+z)/townPavingRepeat);
    }
  }
  // The approach and deck use the same world-space brick grid at both thresholds.
  const slices=32;
  for(let i=0;i<slices;i++){
    const a=-h+2*h*i/slices,b=-h+2*h*(i+1)/slices;
    const ya=deck(a),yb=deck(b),la=soffit(a),lb=soffit(b);
    face([-inner,ya,a],[-inner,yb,b],[inner,yb,b],[inner,ya,a]);
    face([-outer,la,a],[outer,la,a],[outer,lb,b],[-outer,lb,b]);
    for(const side of [-1,1]){
      const x=side*outer,k=side*inner,ta=ya+railHeight,tb=yb+railHeight;
      const wall=(x:number,ba:number,bb:number,ta:number,tb:number,left:boolean)=>{
        const p:Point=[x,ba,a],q:Point=[x,bb,b],r:Point=[x,tb,b],s:Point=[x,ta,a];
        if(left)face(p,q,r,s,true);else face(s,r,q,p,true);
      };
      wall(x,la,lb,ta,tb,side<0);
      wall(k,ya,yb,ta,tb,side>0);
      const l=Math.min(x,k),r=Math.max(x,k);
      face([l,ta,a],[l,tb,b],[r,tb,b],[r,ta,a]);
    }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute("position",new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute("uv",new T.Float32BufferAttribute(uv,2));geometry.computeVertexNormals();
  const masonry=new T.Mesh(geometry,paving);
  masonry.name="south-bridge-masonry";masonry.castShadow=masonry.receiveShadow=true;

  const details=new T.Group();
  function courseStone(color:string,x:number,a:number,b:number,ya:number,yb:number,w:number,thickness:number){
    const angle=Math.atan2(yb-ya,b-a);
    const block=box(details,color,x,(ya+yb)/2,(a+b)/2,w,thickness,Math.hypot(b-a,yb-ya)-.018);
    block.rotation.x=-angle;
  }
  for(const side of [-1,1]){
    const mid=side*(outer+inner)/2;
    for(let i=0;i<12;i++){
      const a=h*(i/6-1),b=h*((i+1)/6-1),lift=railHeight+.05;
      courseStone(townBrickColors[i%5],mid,a,b,deck(a)+lift,deck(b)+lift,.37,.13);
    }
    // Dressed arch stones frame the opening. The keystone projects from the crown.
    const spring=h*.78;
    for(let i=0;i<13;i++){
      const a=spring*(2*i/13-1),b=spring*(2*(i+1)/13-1),key=i===6;
      courseStone(townBrickColors[(i+1)%5],side*(outer+.035),a,b,soffit(a)+.095,soffit(b)+.095,key?.19:.13,key?.26:.20);
    }
    for(let i=0;i<=4;i++){
      const z=h*(i/2-1),y=deck(z);
      box(details,"#a8afac",mid,y+.34,z,.41,.72,.42);
      box(details,"#c4c7bd",mid,y+.74,z,.48,.12,.50);
    }
  }
  const bridge=batch(details);
  bridge.add(masonry);bridge.position.set(southBridge.x,0,southBridge.z);
  return bridge;
}
