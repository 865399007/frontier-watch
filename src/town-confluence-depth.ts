import * as T from "three";

// Rasterize the union first: edges shared by two channels are never shorelines.
export function confluenceDepth(channels:T.BufferGeometry[],riverX:(z:number)=>number,halfWidth:(z:number)=>number){
  const canvas=document.createElement("canvas");
  const scale=12,w=canvas.width=36*scale,h=canvas.height=19*scale;
  const ctx=canvas.getContext("2d")!;
  ctx.setTransform(scale,0,0,scale,40*scale,-20*scale);
  ctx.fillStyle="white";
  ctx.beginPath();
  for(let i=0;i<=76;i++){const z=20+i*.25;ctx.lineTo(riverX(z)-halfWidth(z),z);}
  for(let i=76;i>=0;i--){const z=20+i*.25;ctx.lineTo(riverX(z)+halfWidth(z),z);}
  ctx.closePath();ctx.fill();
  for(const channel of channels){
    const p=channel.getAttribute("position");
    ctx.beginPath();
    for(let i=0;i<p.count;i+=3){
      ctx.moveTo(p.getX(i),p.getZ(i));
      ctx.lineTo(p.getX(i+1),p.getZ(i+1));ctx.lineTo(p.getX(i+2),p.getZ(i+2));ctx.closePath();
    }
    ctx.fill();
  }
  const pixels=ctx.getImageData(0,0,w,h).data;
  const d=Float32Array.from({length:w*h},(_,i)=>pixels[4*i+3]>127?1000:0);
  for(const step of [1,-1]){
    for(let j=0;j<h;j++)for(let k=0;k<w;k++){
      const x=step===1?k:w-1-k,y=step===1?j:h-1-j,i=y*w+x;
      if(k)d[i]=Math.min(d[i],d[i-step]+1);
      if(j){
        const prev=i-step*w;
        d[i]=Math.min(d[i],d[prev]+1);
        if(x>0)d[i]=Math.min(d[i],d[prev-1]+Math.SQRT2);
        if(x<w-1)d[i]=Math.min(d[i],d[prev+1]+Math.SQRT2);
      }
    }
  }
  const tex=new T.DataTexture(Uint8Array.from(d,v=>Math.min(255,255*v/(scale*3))),w,h,T.RedFormat);
  tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
  return tex;
}
