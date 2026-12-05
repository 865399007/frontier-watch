import * as T from "three";
import { beam, boulder, box } from "./art";

const ground=.14;
const bark="#755438", wood="#977046";

export function addValleyMine(g:T.Group) {
  const x=17.6,z=-15.1;
  const cliff = [[0,1.30,-.5,3.55,2.55,2.93],[2.5,1.70,-2.5,2.65,2.72,2.30],
    [-2.8,1.12,-1.87,2.05,1.76,2.25],[3.36,.75,-.86,1.77,1.57,2.10],
    [-3.56,.79,-.17,1.40,1.28,1.63],[.80,2.53,-2.72,2.20,1.82,1.78],
    [4.1,.60,-3.79,1.95,.96,2.05]];
  cliff.forEach(([dx,y,dz,w,h,d],i)=>{
    const b=boulder(g,["#8a775f","#8f7d64","#a0876d","#a48a6a","#8c785f","#998568","#a18a6e"][i],
      x+dx,y,z+dz,w,h,d);b.rotation.y=.25+1.8*i;
  });
  const entrance=new T.Shape();
  entrance.moveTo(-1.08,0);entrance.lineTo(-1.07,1.12);
  entrance.quadraticCurveTo(-.95,1.92,0,2.06);
  entrance.quadraticCurveTo(.95,1.92,1.07,1.12);
  entrance.lineTo(1.08,0);entrance.closePath();
  const faceZ=z+2.61;
  const shadow=new T.Mesh(new T.ShapeGeometry(entrance,7),new T.MeshStandardMaterial({color:"#342e29",side:T.DoubleSide}));
  shadow.position.set(x,ground,faceZ);g.add(shadow);
  for(const s of [-1,1]){
    beam(g,bark,[x+s*1.08,.18,faceZ+.10],[x+s*.95,2.04,faceZ+.10],.28);
    boulder(g,"#8e7e68",x+s*1.32,.29,faceZ+.13,.35,.30,.35);
  }
  box(g,wood,x,2.03,faceZ+.11,2.45,.32,.45);
  box(g,"#ae8960",x,2.235,faceZ+.1,1.98,.14,.43);
  box(g,"#754f31",x,2.36,faceZ+.26,1.12,.28,.10);
  for(const side of [-1,1]){
    box(g,"#76563b",x+1.39*side,1.58,faceZ+.32,.28,.078,.12);
    box(g,"#d89d50",x+1.42*side,1.31,faceZ+.34,.16,.29,.15);
    box(g,"#f4d384",x+1.42*side,1.34,faceZ+.421,.083,.16,.02);
    box(g,"#87613d",x+1.42*side,1.15,faceZ+.34,.23,.065,.23);
  }
  for(let i=0;i<20;i++)box(g,i%2?wood:bark,x,.205,faceZ+i*.34,1.37,.115,.14);
  for(const s of [-1,1])box(g,"#737e76",x+s*.41,.29,faceZ+3.12,.09,.09,6.75);
  function ore(px:number,pz:number,size:number) {
    const rock=boulder(g,"#8a8274",px,ground+size*.29,pz,size,size*.49,size*.70);
    rock.rotation.y=.53;
    for(const [dx,dy,dz,c] of [[-.26,.56,.20,"#b7bcaa"],[.19,.54,.0,"#9aa8a0"],[.27,.38,.46,"#c3ac7f"],[-.27,.25,.52,"#b4a389"]] as const)
      boulder(g,c,px+size*dx,ground+size*dy,pz+size*dz,size*.23,size*.19,size*.25);
  }
  for(const [dx,dz,sz] of [[-2.62,3.12,1.12],[-3.06,4.10,.64],[2.80,4,1.32],[3.64,4.32,.76],
    [2.36,4.95,.53],[-4.84,4.5,.78],[-4.5,5.17,.51],[5.4,3.7,1.04]])ore(x+dx,z+dz,sz);
  const cartZ=faceZ+1.85;
  box(g,"#5b5141",x,.57,cartZ,.97,.24,1.14);
  for(const s of [-1,1]){
    const wheel=new T.Mesh(new T.CylinderGeometry(.20,.20,.12,9),new T.MeshStandardMaterial({color:"#524e43"}));
    wheel.rotation.z=Math.PI/2;wheel.position.set(x+s*.49,.42,cartZ+s*.29);g.add(wheel);
    box(g,"#76553a",x+s*.48,.75,cartZ,.11,.42,1.17);
    box(g,"#896445",x,.75,cartZ+s*.53,.92,.42,.12);
  }
  for(const [dx,dz,h] of [[0,0,.21],[-.21,.22,.13],[.19,-.17,.14],[.15,.21,.13]]){
    boulder(g,"#caae70",x+dx,.79+h*.4,cartZ+dz,.15+h,.14+h*.29,.18+h*.2);
  }
  for(const [dx,dz,h] of [[-3.44,4.32,.43],[3.67,4.94,.51],[3.12,4.9,.38]]){
    box(g,"#96704e",x+dx,h/2,z+dz,.64,h,.51);
    box(g,"#a98358",x+dx,h,z+dz,.70,.082,.56);
  }
}
