import * as T from "three";
import { box } from "./art";

export const fieldWidth=3.45, fieldDepth=3.26;
export type CropStage="ripe"|"green"|"harvested";

// Town and outlying farms share the same beds, crop heights and spacing.
export function addTownCropBed(parent:T.Group,x:number,z:number,stage:CropStage="ripe",angle=0) {
  const plot=new T.Group();
  plot.position.set(x,0,z);plot.rotation.y=angle;parent.add(plot);
  box(plot,stage==="harvested"?"#b79861":"#c9ab68",0,.14,0,fieldWidth,.10,fieldDepth);
  for(let strip=0;strip<5;strip++)box(plot,"#b39a5d",-1.42+strip*.70,.20,0,.075,.015,3.10);
  const straw:number[]=[];
  for(let row=0;row<15;row++)for(let col=0;col<24;col++){
    if(stage==="harvested" && (row+(col%6))%4!==0)continue;
    const phase=col*13.7+row*23.1;
    const gx=-1.57+col*.136+.045*Math.sin(phase),gz=-1.48+row*.206+.06*Math.cos(phase);
    const height=stage==="ripe"?1:stage==="green"?.78:.29;
    const h=.20+(.37+.13*Math.sin(phase*3))*height,tip=gx+.08*Math.cos(row);
    straw.push(gx-.025,.20,gz,gx+.025,.20,gz,tip,h,gz+.04);
    if(stage!=="harvested")straw.push(tip-.042,h-.09*height,gz+.04,tip+.042,h-.04*height,gz+.04,tip+.055,h+.13*height,gz+.07);
  }
  const crop=new T.BufferGeometry();
  crop.setAttribute("position",new T.Float32BufferAttribute(straw,3));crop.computeVertexNormals();
  plot.add(new T.Mesh(crop,new T.MeshStandardMaterial({
    color:stage==="green"?"#83a64a":stage==="harvested"?"#c8aa68":"#ecc149",side:T.DoubleSide
  })));
  return plot;
}
