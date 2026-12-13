import { townSeasonControl, seasonMaterial, seasonBatch, type SeasonWeights } from "./town-seasons";
import { seasonWeather } from "./town-season-weather";
import { onSummitWalk, summitWalkHeight, summitArch, summitDoorX, summitPavilion } from "./town-summit";
import { eastMoatX, southBridge, eastBridge, gateBridge, moatWater } from "./town-moat";
import { southGateBridge, townBrickColors, townPavingRepeat } from "./town-masonry";
import { addTownFish } from "./town-fish";
import { confluenceDepth } from "./town-confluence-depth";
import { riverSurface, southConfluences, junctionDepth } from "./town-water";
import { eastGateZ, westGateZ, westRoadJunctionX, townTileHalf, makeTownMountains, valleyWalkHeight, mountainRiverX, mountainRiverHalf, mountainTower, mountainTreeSites } from "./town-mountains";
import { westLookout } from "./town-landscape-detail";
import { TownWalking, townWalkSpacing } from "./town-walking";
import { harborBirds } from "./frontier-scenery";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { outline } from "./biomes";
import * as T from "three";
import { batch, beam, boulder, box, cyl, daylight, rock } from "./art";

const wood = "#846044", dark = "#57473b", stone = "#ad9f80";
const roofColors = ["#415b61", "#536d72", "#5c787b"];
const vermilion = "#964c3b";
function roof(g: T.Group, width: number, depth: number, y: number, rise: number, colors: string[]) {
  // Four sloping faces meet a short ridge. The eaves lift most at the hip ends.
  const ridge=Math.max(.12,(width-depth)*.45);
  function point(side:number,u:number,t:number) {
    const w=width*.5*(1-t)+ridge*t, d=depth*.5*(1-t)+.045*t;
    const x=[-w,u*w,w,-u*w][side], z=[u*d,d,-u*d,-d][side];
    const lift=.21*Math.pow(Math.abs(u),4)*(1-t)**2;
    return [x,y+rise*(.48*t+.52*t*t)+lift,z];
  }
  for(let side=0;side<4;side++) {
    // Raised tile rolls follow each roof face, including the sweep at its corners.
    const seams:number[]=[];
    const count=Math.max(4,Math.round((side%2?width:depth)/.29));
    for(let i=1;i<count;i++){
      const u=2*i/count-1;
      for(let j=0;j<4;j++){
        const strip=(t:number)=>{
          const l=point(side,u-.016,t), crest=point(side,u,t), r=point(side,u+.016,t);
          crest[1]+=.045;
          return [l,crest,r];
        };
        const [a,b,c]=strip(j/4),[d,e,f]=strip((j+1)/4);
        seams.push(...a,...b,...e,...a,...e,...d,...b,...c,...f,...b,...f,...e);
      }
    }
    const rolls=new T.BufferGeometry();
    rolls.setAttribute("position",new T.Float32BufferAttribute(seams,3));rolls.computeVertexNormals();
    g.add(new T.Mesh(rolls,new T.MeshStandardMaterial({color:"#607a7e",side:T.DoubleSide})));
    for(let row=0;row<4;row++){
      const vertices:number[]=[];
      for(let i=0;i<8;i++){
        const u=i/4-1,v=u+.25,t=row/4,end=t+.25;
        const a=point(side,u,t),b=point(side,v,t),c=point(side,v,end),d=point(side,u,end);
        vertices.push(...a,...b,...c,...a,...c,...d);
        if(row===0) beam(g,colors[0],a,b,.105);
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute("position",new T.Float32BufferAttribute(vertices,3));geo.computeVertexNormals();
      g.add(new T.Mesh(geo,new T.MeshStandardMaterial({color:colors[row%colors.length],side:T.DoubleSide})));
      beam(g,colors[0],point(side,-1,row/4),point(side,-1,(row+1)/4),.085);
    }
  }
  box(g,"#b38b52",0,y+rise+.04,0,ridge*2+.16,.13,.14);
  for(const sign of [-1,1])beam(g,"#bf975d",[sign*ridge,y+rise,0],[sign*(ridge+.13),y+rise+.21,0],.11);
}
// A compact five-eave tower marks the overlook without competing with the walled city.
function makeMountainTower(){
  const tower=new T.Group();tower.name="mountain-overlook-tower";
  const {x,y,z}=mountainTower;tower.position.set(x,y,z);tower.scale.setScalar(1.24);
  box(tower,"#a59b80",0,.12,0,4.65,.40,3.95);
  box(tower,"#c0ae8d",0,.41,0,4.3,.18,3.62);
  for(let j=0;j<4;j++)box(tower,"#bbaa8c",0,.15+j*.10,1.86-j*.16,1.67,.16,.39);
  for(let i=0;i<5;i++){
    const w=2.82-i*.34,d=w*.83, h=1.06-i*.083,y=.48+i*1.33-.07*i*i;
    box(tower,"#a35d47",0,y+h*.44,0,w,h,d);
    for(const side of [-1,1]){
      for(const t of [-1,1]){
        box(tower,"#7d4234",side*w*.44,y+h*.44,t*d*.49,.115,h+.12,.125);
        box(tower,"#674839",t*w*.19,y+h*.51,side*d*.515,.28,h*.56,.055);
      }
    }
    box(tower,"#b38b5e",0,y+.055,0,w+.36,.10,d+.35);
    roof(tower,w+.92,d+.76,y+h*.89,.56-i*.055,roofColors);
  }
  beam(tower,"#8f7754",[0,5.5,0],[0,6.64,0],.084);
  for(const [y,r] of [[5.92,.32],[6.22,.21],[6.46,.13]])cyl(tower,"#b29564",0,y,0,r*.67,r,.14,7);
  return tower;
}
function riversidePavilion(x:number,y:number,z:number,angle:number,scale=1){
  const g=new T.Group();g.position.set(x,y,z);g.rotation.y=angle;g.scale.setScalar(scale);
  box(g,"#9d9680",0,.11,0,2.82,.29,2.58);
  box(g,"#b4a78d",0,.28,0,2.66,.14,2.42);
  for(const s of [-1,1])for(const t of [-1,1]){
    box(g,vermilion,s*1.01,1.21,t*.90,.16,1.82,.16);
    box(g,"#bda27b",s*1.01,.40,t*.90,.28,.14,.28);
  }
  for(const s of [-1,1]){
    box(g,"#87664b",s*.97,.68,0,.12,.17,1.78);
    for(let i=-2;i<=2;i++)
      box(g,"#947151",s*.98,.54,i*.32,.085,.32,.075);
    beam(g,"#93684d",[-1.12,2.03,s*.94],[1.12,2.03,s*.94],.174);
  }
  roof(g,3.16,2.99,2.12,.95,roofColors);
  for(const [x,y] of [[-.21,3.17],[.21,3.17]]){
    cyl(g,"#af9861",x,y,-.01,.04,.10,.22,7);
  }
  for(let i=0;i<3;i++)box(g,"#ac9c80",0,.075+i*.11,1.66-i*.17,1.37,.14,.27);
  return g;
}
function stoneLion(x:number,z:number,side:number){
  const g=new T.Group();g.position.set(x,.14,z);
  g.rotation.y=side*.06;
  box(g,"#9c9e8d",0,.16,0,.98,.31,1.13);
  box(g,"#c5c4ab",0,.34,0,1.03,.13,1.17);
  boulder(g,"#b2b39e",0,.70,-.11,.36,.46,.35,true);
  boulder(g,"#c7c5ad",0,.87,.07,.36,.47,.32,true);
  for(const sx of [-1,1]){
    boulder(g,"#c7c6b1",sx*.17,.66,.14,.12,.25,.12,true);
    boulder(g,"#d0ceb8",sx*.17,.49,.22,.14,.08,.22,true);
    boulder(g,"#b5b7a3",sx*.20,1.36,.12,.11,.13,.11);
  }
  boulder(g,"#cbcab5",0,1.18,.13,.34,.30,.27,true);
  boulder(g,"#d2ceba",0,1.12,.39,.21,.10,.12,true);
  for(const sx of [-1,1]){
    boulder(g,"#9a9d8b",sx*.12,1.22,.35,.048,.036,.022);
    boulder(g,"#b6b6a4",sx*.092,1.29,.36,.102,.04,.054);
  }
  return g;
}
function marketLanternLine(g:T.Group,a:[number,number],b:[number,number]){
  for(const [x,z] of [a,b]){
    box(g,"#836148",x,1.67,z,.13,3.33,.13);
    box(g,"#a68e6c",x,.22,z,.41,.42,.39);
  }
  function at(t:number){return [T.MathUtils.lerp(a[0],b[0],t),3.11-.51*Math.sin(Math.PI*t),T.MathUtils.lerp(a[1],b[1],t)]}
  for(let i=0;i<12;i++)beam(g,"#735740",at(i/12),at((i+1)/12),.025);
  for(const t of [.17,.36,.55,.74,.89]){
    const [x,y,z]=at(t);
    lantern(g,x,y-.08,z);
  }
}
function lantern(g:T.Group,x:number,y:number,z:number) {
  const parts=new T.Group();
  beam(parts,dark,[0,0,0],[0,-.26,0],.035);
  for(const sign of [-1,1])cyl(parts,"#c4a063",0,-.44+sign*.19,0,.12,.12,.055);
  box(parts,"#ce9550",0,-.74,0,.045,.16,.045);
  const lamp=batch(parts);lamp.name="hanging-lantern";
  rock(lamp,"#ba5040",0,-.44,0,.20,.24,.18).name="silk-shade";
  lamp.position.set(x,y+.44,z);g.add(lamp);
}

function flagCloth(width:number,height:number,pennant=false,emblem=false){
  const geometry=new T.PlaneGeometry(width,height,12,8);
  const material=new T.MeshStandardMaterial({color:pennant?"#b95843":"#a64f3d",side:T.DoubleSide});
  if(emblem){
    const canvas=document.createElement("canvas");canvas.width=64;canvas.height=128;
    const ctx=canvas.getContext("2d")!;
    ctx.fillStyle="#a64f3d";ctx.fillRect(0,0,64,128);
    ctx.fillStyle="#d2a05f";
    for(const y of [6,116])ctx.fillRect(4,y,56,5);
    ctx.beginPath();
    for(let i=0;i<6;i++)ctx.lineTo(32+16*Math.cos(i*Math.PI/3),64+16*Math.sin(i*Math.PI/3));
    ctx.fill();
    material.color.set(0xffffff);material.map=new T.CanvasTexture(canvas);material.map.colorSpace=T.SRGBColorSpace;
  }
  geometry.translate(pennant?width/2:0,-height/2,0);
  const pos=geometry.attributes.position,uv=geometry.attributes.uv;
  if(pennant)for(let i=0;i<pos.count;i++){
    const u=uv.getX(i), taper=1-.93*Math.max(0,(u-.5)*2);
    pos.setY(i,-height*(1-uv.getY(i))*taper-.08*Math.sin(Math.PI*u));
  }
  const cloth=new T.Mesh(geometry,material);
  cloth.name=pennant?"corner-pennant":"hanging-banner";
  cloth.castShadow=true;cloth.receiveShadow=true;
  return cloth;
}
function house(x:number,z:number,w:number,h:number,tavern=false) {
  const g=new T.Group(); g.position.set(x,0,z);
  const d=tavern?2.85:2.1;
  box(g,stone,0,.20,0,w+.15,.4,d+.12);
  box(g,tavern?"#e0ccb0":"#dac3a6",0,h/2+.20,0,w,h,d);
  for(const side of [-1,1]) {
    for(const end of [-1,1]) box(g,vermilion,side*(w/2-.06),h/2+.2,end*d/2,.16,h,.15);
    const windowX=side*w*.31;
    const windowY=h*.56, front=d*.5;
    // Leave the opening empty so the paper is the only surface across it.
    for(const sign of [-1,1]){
      box(g,dark,windowX+sign*.3075,windowY,front+.03,.035,.65,.09);
      box(g,dark,windowX,windowY+sign*.3075,front+.03,.58,.035,.09);
    }
    const pane=new T.Object3D();
    pane.name="paper-window";
    pane.position.set(windowX,windowY,front+.046);
    pane.scale.set(.59,.59,1);
    g.add(pane);
    for(const offset of [-.16,.16]) box(g,"#d2a871",windowX+offset,h*.56,d*.5+.09,.055,.58,.05);
    box(g,wood,windowX,h*.55,d*.5+.10,.67,.07,.06);
  }
  box(g,dark,0,.72,d/2+.04,.77,1.28,.12);
  box(g,"#bc9a70",0,.19,d/2+.23,1.13,.18,.55);
  if(tavern) {
    box(g,wood,0,1.7,0,w+.15,.18,d+.15);
    box(g,wood,0,1.8,d*.5+.30,w+.32,.16,.79);
    for(let i=0;i<=8;i++) box(g,wood,(i/8-.5)*w,2.09,d/2+.62,.08,.55,.08);
    box(g,"#ad7851",0,2.35,d/2+.62,w+.18,.10,.12);
    for(const x of [-1.35,0,1.35]) box(g,wood,x,2.7,d/2,.14,1.7,.15);
    for(const x of [-w*.43,w*.43]) lantern(g,x,2.77,d*.5+.49);
  }
  for(const x of [-w*.40,0,w*.40]){
    box(g,vermilion,x,h+.04,d*.5,.28,.16,.30);
    box(g,"#9a7150",x,h+.16,d*.5,.49,.11,.46);
  }
  roof(g,w+.90,d+1.12,h+.26,tavern?1.18:.87,roofColors);
  // Fascia boards and shallow tile seams make the roof readable from above.
  box(g,"#a06c48",0,h+.21,d*.5+.29,w+.50,.14,.18);
  for(const side of [-1,1]){
    const sx=side*(w/2+.025);
    box(g,wood,sx,h*.56,0,.08,.80,.92);
    box(g,"#b59873",sx+side*.045,h*.56,0,.04,.62,.73);
    for(const dz of [-.25,0,.25])box(g,dark,sx+side*.08,h*.56,dz,.045,.64,.045);
    box(g,dark,sx+side*.08,h*.56,0,.05,.06,.75);
    box(g,"#aa7954",side*w*.32,h+.10,d*.5+.20,.52,.13,.44);
  }
  return g;
}
function buildingSign(scene:T.Scene,text:string,name:string,x:number,y:number,z:number){
  const plaque=document.createElement("canvas");
  plaque.width=192;plaque.height=64;
  const plaqueInk=plaque.getContext("2d")!;
  plaqueInk.fillStyle="#583d2d";plaqueInk.fillRect(0,0,192,64);
  plaqueInk.strokeStyle="#c39d63";plaqueInk.strokeRect(4,4,184,56);
  plaqueInk.fillStyle="#eed9a6";plaqueInk.font="bold 46px SimSun, serif";
  plaqueInk.textAlign="center";plaqueInk.textBaseline="middle";plaqueInk.fillText(text,96,33);
  const plaqueMap=new T.CanvasTexture(plaque);plaqueMap.colorSpace=T.SRGBColorSpace;
  const sign=new T.Mesh(new T.PlaneGeometry(1.66,.56),new T.MeshStandardMaterial({map:plaqueMap}));
  sign.name=name;sign.position.set(x,y,z);scene.add(sign);
}

function roadsideInn(){
  const g=new T.Group();g.position.set(14.9,0,8.3);
  box(g,stone,0,.18,0,3.97,.36,2.68);
  box(g,"#d7bd98",0,1.02,0,3.8,1.56,2.26);
  box(g,wood,0,1.82,.17,4,.18,2.66);
  box(g,"#e6d2a8",0,2.43,-.12,3.6,1.14,1.98);
  box(g,dark,0,.97,1.145,.94,1.4,.08);
  for(const x of [-1.3,-.65,.65,1.3]){
    const window=new T.Object3D();window.name="paper-window";
    window.position.set(x,2.5,.89);window.scale.set(.48,.65,1);g.add(window);
    for(const side of [-1,1])box(g,wood,x+side*.255,2.5,.90,.045,.75,.07);
    for(const y of [2.15,2.5,2.85])box(g,wood,x,y,.925,.54,.045,.07);
  }
  for(const x of [-1.72,1.72]){
    box(g,vermilion,x,1.55,1.28,.15,2.8,.15);
    lantern(g,x,1.76,1.30);
  }
  box(g,wood,0,2.15,1.30,3.83,.085,.095);
  for(let i=-4;i<=4;i++)box(g,wood,i*.43,2.0,1.30,.055,.31,.08);
  roof(g,4.45,2.88,3.05,.94,roofColors);
  // A raised lantern pavilion breaks the roofline above the guest gallery.
  box(g,"#d1ab77",-.38,3.98,-.18,2.18,.87,1.48);
  for(const x of [-1.35,-.38,.59]){
    box(g,vermilion,x,4.04,.58,.12,.71,.13);
  }
  for(const x of [-.86,.10]){
    box(g,dark,x,4.11,.58,.72,.40,.08);
    for(const dx of [-.21,0,.21])box(g,"#be955c",x+dx,4.11,.64,.045,.38,.04);
  }
  const pavilion=new T.Group();pavilion.position.set(-.38,0,-.18);g.add(pavilion);
  roof(pavilion,2.92,2.15,4.43,.61,roofColors);
  // Sheltered reception porch with bracketed eaves, steps and a luggage bench.
  const porch=new T.Group();porch.position.z=1.56;g.add(porch);
  roof(porch,2.18,1.06,1.94,.34,roofColors);
  for(const x of [-.85,.85]){
    box(porch,stone,x,.23,.31,.29,.35,.29);
    box(porch,vermilion,x,1.08,.31,.15,1.55,.15);
    beam(porch,wood,[x,1.60,.31],[x*.67,1.91,.31],.10);
  }
  box(porch,stone,0,.13,.31,1.65,.19,.65);
  box(g,wood,-1.49,.48,1.52,.75,.16,.44);
  rock(g,"#ba8b58",-1.52,.72,1.50,.28,.18,.19);
  return g;
}

function clothDisplay(g:T.Group){
  // Bolts on the counter and long samples facing the street.
  box(g,wood,0,.69,2.77,2.05,.19,.56);
  for(const x of [-.84,.84])box(g,wood,x,.41,2.77,.14,.55,.37);
  const dyes=["#427b85","#c47b63","#d0a24d","#697799"];
  for(const [i,color] of dyes.entries()){
    const x=(i-1.5)*.46;
    const roll=cyl(g,color,x,.925,2.76,.14,.14,.67,12);
    roll.rotation.x=Math.PI/2;
    cyl(g,"#bd9b69",x,.925,3.11,.053,.053,.045,8).rotation.x=Math.PI/2;
    box(g,color,x,.60,3.06,.32,.53,.04);
    box(g,"#e7d5ae",x,.41,3.09,.32,.045,.02);
  }
  const rack=new T.Group();rack.position.set(-1.24,0,2.50);g.add(rack);
  for(const z of [-.46,.46])box(rack,wood,0,.97,z,.08,1.77,.08);
  box(rack,wood,0,1.79,0,.10,.09,1.04);
  for(const [i,color] of dyes.slice(0,3).entries())
    box(rack,color,0,1.27,(i-1)*.29,.08,1.02,.255);
}
function wineDisplay(g:T.Group){
  // Keep the entire brewing bench within the frontage, including the pot bellies.
  box(g,"#865c40",0,.48,1.58,2.62,.77,.81);
  const stillX=.62;
  cyl(g,"#986a47",stillX,1.22,1.60,.46,.38,.78,14);
  for(const y of [.99,1.47])cyl(g,"#554b41",stillX,y,1.60,.46,.45,.075,14);
  cyl(g,"#a96b41",stillX,1.77,1.60,.12,.47,.37,14);
  beam(g,"#c99152",[stillX,1.99,1.60],[.02,1.91,1.60],.09);
  beam(g,"#c99152",[.02,1.91,1.60],[-.13,1.43,1.60],.09);
  for(const [x,size] of [[-.16,.40],[-.85,.67]]){
    const jar=new T.Group();jar.position.set(x,.92,1.62);jar.scale.setScalar(size);g.add(jar);
    cyl(jar,"#784939",0,.29,0,.63,.43,.58,12);
    cyl(jar,"#965d44",0,.72,0,.33,.63,.28,12);
    cyl(jar,"#ae4032",0,.89,0,.34,.44,.14,10);
    cyl(jar,"#d4af77",0,.84,0,.40,.40,.05,10);
  }
  // A short oxblood drying cloth also marks the kiln from the south approach.
  box(g,"#973c32",-1.53,1.51,.18,.08,.92,.79);
  box(g,"#cf955b",-1.58,1.18,.18,.04,.075,.79);
  beam(g,wood,[-1.57,2.03,-.32],[-1.57,2.03,.68],.08);
  // Kiln chimney forms a recognizable roof silhouette.
  box(g,"#95674c",-1.03,2.22,-.38,.53,2.46,.53);
  for(const y of [3.12,3.46])box(g,"#c19b75",-1.03,y,-.38,.62,.12,.62);
  box(g,"#554338",-1.03,3.53,-.38,.38,.04,.38);
}

function courtyardSchool(){
  const yard=new T.Group();yard.position.set(15,0,14.1);
  const plaster="#e2d9c1",cedar="#805d45",tile="#566662";
  // Low lecture hall, flanked by stepped white gables with slate copings.
  box(yard,"#acaa98",0,.20,0,5.18,.34,2.48);
  box(yard,plaster,0,1.28,-.32,4.80,1.89,1.56);
  roof(yard,5.04,2.65,2.35,.76,[tile,"#647570","#6b7970"]);
  for(const side of [-1,1]){
    const x=side*2.48;
    for(const [z,h] of [[-1.02,2.70],[-.51,3.03],[0,3.34],[.51,3.03],[1.02,2.70]]){
      box(yard,plaster,x,h/2,z,.20,h,.51);
      box(yard,tile,x,h+.045,z,.33,.09,.54);
    }
    for(const post of [.80,2.13]){
      box(yard,cedar,side*post,1.36,1.04,.13,2.14,.14);
      box(yard,"#aaa594",side*post,.36,1.04,.22,.22,.23);
    }
    const wx=side*1.38;
    const pane=new T.Object3D();pane.name="paper-window";
    pane.position.set(wx,1.46,.483);pane.scale.set(1.08,.92,1);yard.add(pane);
    for(const dx of [-.54,-.27,0,.27,.54])box(yard,cedar,wx+dx,1.46,.51,.043,.96,.055);
    for(const y of [1.00,1.54,1.74,1.92])box(yard,cedar,wx,y,.54,1.12,.044,.055);
  }
  box(yard,dark,0,1.10,.49,.96,1.50,.08);
  box(yard,cedar,0,2.12,1.04,4.44,.16,.17);
  for(let i=0;i<2;i++)box(yard,"#b8b09a",0,.16+i*.095,1.54-i*.26,1.66,.15+i*.11,.35);
  // The west gallery frames the open court; the east wall carries a round lattice window.
  const gallery=new T.Group();gallery.position.set(-2.43,0,3.37);gallery.rotation.y=Math.PI/2;yard.add(gallery);
  box(gallery,stone,0,.16,0,3.64,.25,1.07);
  for(const x of [-1.52,0,1.52])for(const z of [-.38,.38])
    box(gallery,cedar,x,1.02,z,.105,1.56,.105);
  roof(gallery,3.85,1.34,1.83,.44,[tile,"#61736d","#718077"]);
  const screen=new T.Shape();screen.moveTo(-1.5,0);screen.lineTo(1.5,0);screen.lineTo(1.5,1.63);screen.lineTo(-1.5,1.63);screen.closePath();
  const opening=new T.Path();opening.absarc(0,.96,.45,0,Math.PI*2,true);screen.holes.push(opening);
  const wall=new T.Mesh(new T.ExtrudeGeometry(screen,{depth:.17,bevelEnabled:false,curveSegments:18}),new T.MeshStandardMaterial({color:plaster}));
  wall.rotation.y=Math.PI/2;wall.position.set(2.73,.12,3.49);yard.add(wall);
  box(yard,tile,2.81,1.80,3.49,.34,.10,3.16);
  for(const offset of [-.19,0,.19]){
    const span=2*Math.sqrt(.45**2-offset**2);
    box(yard,cedar,2.81,1.08,3.49+offset,.045,span,.035);
    box(yard,cedar,2.81,1.08+offset,3.49,.045,.035,span);
  }
  for(const [x,z,h] of [[2.34,2.04,1.52],[2.12,2.22,1.28],[2.52,2.38,1.77]]){
    cyl(yard,"#829467",x,h/2+.12,z,.036,.048,h,7);
    for(let i=0;i<3;i++){
      const side=i%2?1:-1;
      const leaf=rock(yard,"#718754",x+side*.13,h-.38+i*.19,z,.20,.052,.11);
      leaf.rotation.z=side*.55;
    }
  }
  return yard;
}

function grainDepot(){
  const yard=new T.Group();yard.position.set(15.9,0,-15.7);
  for(const [x,z,r] of [[.6,-.1,1.10],[-1.73,.52,.82]]){
    for(const dx of [-.57,.57])for(const dz of [-.50,.50])
      cyl(yard,stone,x+dx*r,.30,z+dz*r,.20,.23,.56,8);
    cyl(yard,wood,x,.66,z,r*1.04,r*.97,.23,12);
    cyl(yard,"#bc9259",x,1.48,z,r,r*.95,1.46,12);
    for(const h of [.90,1.59,2.13])cyl(yard,"#805e3d",x,h,z,r*1.016,r*1.016,.085,12);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      cyl(yard,"#ac814f",x+r*Math.cos(a),1.48,z+r*Math.sin(a),.045,.056,1.47,6);
    }
    cyl(yard,"#bd904f",x,2.52,z,.13,r*1.25,.70,12);
    cyl(yard,"#d1aa67",x,2.65,z,.09,r*.84,.49,12);
    box(yard,dark,x,1.34,z+r,.67,.94,.10);
    box(yard,"#a47a49",x,1.35,z+r+.069,.53,.80,.07);
  }
  for(let i=0;i<3;i++)box(yard,"#aa9270",.6,.15+i*.11,1.73-i*.20,.75,.18+i*.18,.26);
  for(const [x,y,z] of [[-.55,.27,1.44],[-1.08,.27,1.62],[-.80,.59,1.5]])
    rock(yard,"#c4a06c",x,y,z,.33,.24,.36);
  return yard;
}

function shopAwning(g:T.Group,width:number,color:string,hangLanterns=false){
  const front=1.68;
  const stripes=7;
  for(let i=0;i<stripes;i++){
    const x=((i+.5)/stripes-.5)*width;
    const cloth=i%2?"#ead7a8":color;
    const panel=box(g,cloth,x,1.62,front+.47,width/stripes,.07,1.12);
    panel.rotation.x=.24;
    box(g,cloth,x,1.40,front+1.0,width/stripes,.20,.065);
  }
  for(const side of [-1,1]){
    cyl(g,wood,side*(width/2-.08),.86,front+.94,.06,.078,1.51,8);
    beam(g,wood,[side*(width/2-.08),1.15,front+.94],[side*(width/2-.08),1.56,front+.57],.066);
    if(hangLanterns){
      const postX=side*(width/2-.08), hookX=side*(width/2+.44), z=front+.94;
      beam(g,wood,[postX,1.55,z],[hookX+side*.04,1.55,z],.07);
      beam(g,wood,[postX,1.28,z],[postX+side*.26,1.55,z],.052);
      lantern(g,hookX,1.075,z);
    }
  }
}
function gateGuard(side: number) {
  const guard = new T.Group(), iron = "#4b6266", brass = "#bc965c";
  guard.position.set(side * 1.64, .13, 1.48);
  guard.rotation.y = -side * .16;
  for (const leg of [-1, 1]) {
    rock(guard, dark, leg*.095, .19, .035, .094, .18, .12);
    rock(guard, iron, leg*.19, .79, 0, .10, .14, .13);
  }
  cyl(guard, vermilion, 0, .45, 0, .18, .24, .30, 10);
  for (let row=0; row<3; row++)
    cyl(guard, row===0 ? dark : iron, 0, .57+row*.094, 0, .21+row*.009, .23+row*.009, .12, 10);
  box(guard, brass, 0, .56, .21, .095, .07, .04);
  rock(guard, "#d3a17b", 0, .99, .026, .16, .18, .15);
  cyl(guard, iron, 0, 1.12, 0, .08, .195, .16, 12);
  cyl(guard, brass, 0, 1.047, 0, .193, .196, .035, 12);
  rock(guard, "#a54336", 0, 1.26, -.045, .067, .13, .094);
  const grip = side*.28;
  beam(guard, wood, [grip,.16,.12], [grip,1.66,.12], .05);
  cyl(guard, vermilion, grip, 1.61, .12, .042, .078, .16, 8);
  cyl(guard, "#bdccca", grip, 1.79, .12, 0, .073, .25, 4);
  beam(guard, iron, [side*.18,.78,0], [grip,.67,.12], .105);
  rock(guard, "#d3a17b", grip, .67, .12, .063,.063,.06);
  rock(guard, dark, -side*.20,.63,.03,.074,.12,.076);
  return guard;
}
export function addSouthGate(g:T.Group, withGuards = true, openLeaves: boolean | "animated" = false) {
  const face=new T.Shape();
  face.moveTo(-2.85,0); face.lineTo(-1.17,0); face.lineTo(-1.17,1.08);
  face.absarc(0,1.08,1.17,Math.PI,0,true);
  face.lineTo(1.17,0); face.lineTo(2.85,0); face.lineTo(2.66,2.85);
  face.lineTo(-2.66,2.85); face.closePath();
  const platform=new T.Mesh(new T.ExtrudeGeometry(face,{depth:2.05,bevelEnabled:false,curveSegments:16}),
    new T.MeshStandardMaterial({color:"#968c79"}));
  platform.position.z=-1.05;g.add(platform);
  for(let i=0;i<11;i++){
    const angle=(i+.5)*Math.PI/11;
    const block=box(g,i%2?"#c2b49b":"#b7a88f",1.31*Math.cos(angle),1.08+1.31*Math.sin(angle),1.035,.30,.38,.14);
    block.rotation.z=angle;
  }
  for(const side of [-1,1]){
    if (withGuards) g.add(gateGuard(side));
    for(let i=0;i<3;i++)box(g,"#bcaf98",side*1.30,.19+i*.36,1.035,.28,.34,.14);
    if(openLeaves==="animated")continue;
    const leaf=new T.Group();leaf.position.set(side*(openLeaves?1.075:1.16),.14,openLeaves?-.75:.26);
    leaf.rotation.y=-side*(openLeaves?Math.PI/2:.80);g.add(leaf);
    box(leaf,"#823e31",-side*.54,.84,0,1.08,1.70,.16);
    for(const y of [.40,1.22]){
      box(leaf,dark,-side*.54,y,.09,1.06,.085,.05);
      for(const x of [.23,.55,.86])rock(leaf,"#d1a35d",-side*x,y,.13,.044,.044,.025);
    }
  }
  box(g,"#c0b197",0,2.87,0,5.68,.22,2.37);
  // An enclosed guardroom rises from the stone passage.
  box(g,"#a76a50",0,3.44,0,3.55,1.03,1.36);
  for(const z of [-.71,.71]){
    for(const x of [-1.65,-.57,.57,1.65])box(g,vermilion,x,3.46,z,.15,1.04,.16);
    for(const x of [-1.12,0,1.12]){
      box(g,dark,x,3.48,z,.61,.49,.12);
      for(const offset of [-.17,0,.17])box(g,"#bc925f",x+offset,3.48,z*1.12,.047,.45,.04);
    }
  }
  box(g,wood,0,3.95,0,4.03,.18,1.65);
  // A projecting lower eave and a narrower upper storey give the tower its stepped silhouette.
  roof(g,5.48,2.80,3.77,.57,roofColors);
  box(g,"#a86246",0,4.38,0,3.65,.78,1.24);
  for(const face of [-1,1]){
    box(g,wood,0,4.41,face*.65,3.28,.46,.09);
    for(const x of [-1.48,-.98,-.49,0,.49,.98,1.48])
      box(g,vermilion,x,4.40,face*.72,.095,.64,.12);
    box(g,"#c39961",0,4.12,face*.72,3.54,.08,.14);
  }
  roof(g,4.83,2.35,4.77,1.03,roofColors);
}
const wallSpan = 23;
const canalX = (z:number) => -12.7 + 1.65*Math.sin((z-2)*.115);
const canalWidth = (z:number) => (2.00 + 1.34*Math.exp(-((z+15)**2)/18)) * .80;
const intakeArchRadius = 1.48;
const intakeX = canalX(-20)-.64;
const intake = new T.CatmullRomCurve3([
  new T.Vector3(mountainRiverX(-32)+mountainRiverHalf(-32)-1.1,.18,-32),
  new T.Vector3(-32.4,.18,-31.85),new T.Vector3(-28.6,.18,-29.85),
  new T.Vector3(-23.5,.18,-28.6),new T.Vector3(-17.5,.18,-28.4),
  new T.Vector3(intakeX,.18,-25.4),new T.Vector3(intakeX,.18,-wallSpan),
  new T.Vector3(canalX(-20)+.05,.18,-21.1),new T.Vector3(canalX(-20),.18,-20),
]);
const intakeBanks = intake.getSpacedPoints(56);
const canalDocks = [-10,6.5,11.4];
const crossings = [-4.7, 15.1];
function bridgeHeight(x:number,z:number) {
  const offset = (x-canalX(z))/(canalWidth(z)+.68);
  return Math.max(0,1-offset*offset)*1.46;
}
export function residentSurface(x:number,z:number):number|undefined{
  if(z<=-23.72)return summitWalkHeight(x,z);
  if(z < -11.4){
    // Pass between the mill and the palace wall, then line up with the postern.
    const approach=z < -21.8 ? Math.abs(x-summitDoorX)<.67 : x>summitDoorX-1.05 && x< -7.04;
    if(approach)return .15;
  }
  if(Math.abs(x)>20.9 || z < -11.4 || z > 21.3)return valleyWalkHeight(x,z);
  const across=crossings.find(center=>Math.abs(z-center)<.68);
  if(across!==undefined){
    const arch=bridgeHeight(x,across);
    return arch>0?.30+arch:.16;
  }
  return Math.abs(x-canalX(z))>canalWidth(z)+.92?.16:undefined;
}
function addRiver(env:T.Group, scene:T.Scene, night:{value:number},seasons:SeasonWeights) {
  const vertices:number[]=[],uv:number[]=[];
  const strip=(a:number,b:number)=>uv.push(0,a,0,b,1,a,1,a,0,b,1,b);
  // Build from the valley into the city. Match the existing quay at the last
  // cross-section and follow the height of the valley bank at the confluence.
  const length=intake.getLength(),sectionCount=intakeBanks.length-1;
  const northMouth:T.Vector3[]=[],southMouth:T.Vector3[]=[];
  const northJoin=[42,46],southJoin=[10,14]; // Bank stations left open for the moat.
  const mouths=new T.Vector4();
  let prior:T.Vector3[]=[];
  for(const [i,center] of intakeBanks.entries()){
    const t=i/sectionCount,direction=intake.getTangentAt(t);
    const normal=new T.Vector3(direction.z,0,-direction.x).normalize();
    if(i===sectionCount)normal.set(1,0,0);
    const channelWidth=1.57+.35*(1-T.MathUtils.smoothstep(t,.12,.64))
      +(canalWidth(-20)-1.57)*T.MathUtils.smoothstep(t,.90,1);
    // Ease the stream through the narrower throat, matching the original banks at both ends.
    const width=T.MathUtils.lerp(intakeArchRadius-.26,channelWidth,
      T.MathUtils.smoothstep(Math.abs(center.z+wallSpan),1.12,2.75));
    const row=Array.from({length:7},(_,j)=>{
      const p=center.clone().addScaledVector(normal,(j/3-1)*width);
      const bank=mountainRiverX(p.z)+mountainRiverHalf(p.z);
      p.y=T.MathUtils.lerp(-.264,.18,T.MathUtils.smoothstep(p.x-bank,-.64,.62));
      return p;
    });
    const atMoat=i>=northJoin[0] && i<=northJoin[1];
    if(atMoat)northMouth.push(row[6]);
    if(i===northJoin[0])mouths.x=-20+(t-1)*length;
    if(i===northJoin[1])mouths.y=-20+(t-1)*length;
    if(i>0){
      const v=-20+(t-1)*length,prev=v-length/sectionCount;
      for(let j=0;j<6;j++){
        const a=j/6,b=(j+1)/6;
        vertices.push(...prior[j].toArray(),...row[j].toArray(),...prior[j+1].toArray(),
          ...prior[j+1].toArray(),...row[j].toArray(),...row[j+1].toArray());
        uv.push(a,prev,a,v,b,prev,b,prev,a,v,b,v);
      }
      for(const j of [0,6]){
        const bank=row[j];
        if(center.z>-21.9)
          beam(env,"#c5b89c",prior[j].toArray(),bank.toArray(),.32).position.y+=.13;
        else if(t>.13 && center.z<-24.5 && !(j===6 && atMoat) && (i+j)%5===0)
          boulder(env,j?"#aaa68e":"#9a9987",bank.x,bank.y+.02,bank.z,.42,.20,.34);
      }
    }
    prior=row;
  }
  for(let z=-20;z<23;z+=.5){
    const next=z+.5, l=canalX(z)-canalWidth(z), r=canalX(z)+canalWidth(z);
    const nl=canalX(next)-canalWidth(next), nr=canalX(next)+canalWidth(next);
    strip(z,next);
    vertices.push(l,.18,z,nl,.18,next,r,.18,z,r,.18,z,nl,.18,next,nr,.18,next);
  }
  // Timber rails sit just inland of the water, with access at every landing.
  for(const side of [-1,1]){
    const gaps=crossings.map(z=>[z-1.06,z+1.06]);
    if(side===1){
      gaps.push([-15.8,-12.4],...canalDocks.map(z=>[z-.18,z+2.03]));
    }
    gaps.sort((a,b)=>a[0]-b[0]);
    let start=-20;
    for(const [end,resume] of [...gaps,[22,22]]){
      const bays=Math.ceil((end-start)/1.6);
      let lastX=0,lastZ=0;
      for(let i=0;i<=bays;i++){
        const z=start+(end-start)*i/bays;
        const x=canalX(z)+side*(canalWidth(z)+.15);
        box(env,"#785337",x,.52,z,.14,.74,.14);
        if(i>0){
          for(const y of [.43,.74])beam(env,"#a47a51",[lastX,y,lastZ],[x,y,z],.10);
        }
        lastX=x;lastZ=z;
      }
      start=resume;
    }
  }
  // The city canal passes through the south wall and rejoins the valley river.
  const mouth=canalX(wallSpan);
  const outlet=new T.CatmullRomCurve3([
    new T.Vector3(mouth,.18,wallSpan),new T.Vector3(mouth-.52,.17,25.2),
    new T.Vector3(-16.3,.16,27.55),new T.Vector3(-22,.15,28.7),
    new T.Vector3(-27,.14,30.8),new T.Vector3(mountainRiverX(32),.14,32),
  ]);
  let lastLeft=new T.Vector3(mouth-canalWidth(wallSpan),.18,wallSpan);
  let lastRight=new T.Vector3(mouth+canalWidth(wallSpan),.18,wallSpan);
  let downstream=wallSpan;
  let previous=outlet.getPoint(0);
  for(let i=1;i<=44;i++){
    const t=i/44,center=outlet.getPoint(t),dir=outlet.getTangent(t);
    const next=downstream+center.distanceTo(previous);
    strip(downstream,next);
    downstream=next;previous=center;
    // Retain dry shoulders beside the sluice and at the tree-lined bend.
    const setback=.31*Math.exp(-((t-.28)**2)/.012)+.63*T.MathUtils.smoothstep(t,.65,.90);
    const width=T.MathUtils.lerp(canalWidth(wallSpan),1.9+.25*Math.sin(t*7),T.MathUtils.smoothstep(t,0,.25));
    const offset=new T.Vector3(dir.z,0,-dir.x).normalize().multiplyScalar(width-setback);
    const left=center.clone().sub(offset),right=center.clone().add(offset);
    for(const p of [left,right]){
      const valleyBank=mountainRiverX(p.z)+mountainRiverHalf(p.z);
      p.y=T.MathUtils.lerp(center.y,-.264,T.MathUtils.smoothstep(valleyBank-p.x,0,1.1));
    }
    vertices.push(...lastLeft.toArray(),...left.toArray(),...lastRight.toArray(),
      ...lastRight.toArray(),...left.toArray(),...right.toArray());
    const atMoat=i>=southJoin[0] && i<=southJoin[1];
    if(atMoat)southMouth.unshift(right);
    if(i===southJoin[0])mouths.z=next;
    if(i===southJoin[1])mouths.w=next;
    // Carry the dry bank down to the main river, leaving the moat mouth open.
    for(const [side,bank,priorBank] of [[-1,left,lastLeft],[1,right,lastRight]] as const){
      if(side===1 && i>southJoin[0] && i<=southJoin[1])continue;
      if(bank.x<mountainRiverX(bank.z)+mountainRiverHalf(bank.z)+.28)continue;
      const dx=bank.x-priorBank.x,dz=bank.z-priorBank.z;
      const len=Math.hypot(dx,dz);
      const lip=box(env,"#b4a17b",(bank.x+priorBank.x)/2+side*dz/len*.10,
        (bank.y+priorBank.y)/2+.014,(bank.z+priorBank.z)/2-side*dx/len*.10,.23,.07,len+.025);
      lip.rotation.y=Math.atan2(dx,dz);
    }
    if(i<38 && i%2===0){
      for(const [j,bank] of [left,right].entries())if(!(j===1 && atMoat))
        boulder(env,j?"#aaa68e":"#9a9987",bank.x,bank.y+.05,bank.z,.42+.18*Math.sin(i),.22,.47);
    }
    lastLeft=left;lastRight=right;
  }
  const mouthCentre=southMouth[Math.floor(southMouth.length/2)];
  const valleyContact=outlet.getPoints(100).reduce((closest,p)=>{
    const distance=(v:T.Vector3)=>Math.abs(v.x-mountainRiverX(v.z)-mountainRiverHalf(v.z));
    return distance(p)<distance(closest)?p:closest;
  });
  southConfluences.set(mouthCentre.x,mouthCentre.z,valleyContact.x,valleyContact.z);
  const water=new T.BufferGeometry();
  water.setAttribute("position",new T.Float32BufferAttribute(vertices,3));water.computeVertexNormals();
  const clock={value:0};
  water.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
  const moatMaterial=riverSurface(clock,night,seasons);
  const moat=new T.Mesh(moatWater(northMouth,southMouth,env),moatMaterial);
  junctionDepth.value=confluenceDepth([water,moat.geometry],mountainRiverX,mountainRiverHalf);
  moat.name="town-moat";scene.add(moat);
  const canal=new T.Mesh(water,riverSurface(clock,night,seasons,false,mouths));
  canal.name="northwest-inlet-and-city-canal";scene.add(canal);
  for(const z of crossings){
    const mid=canalX(z), span=canalWidth(z)+.68, step=span/8;
    for(let i=0;i<16;i++){
      const x=mid-span+i*step, next=x+step;
      const y=.19+bridgeHeight(x,z), h=.19+bridgeHeight(next,z);
      const slab=box(env,i%3?"#cfbda0":"#bdac91",(x+next)/2,(y+h)/2,z,Math.hypot(step,h-y)+.014,.22,1.95);
      slab.rotation.z=Math.atan2(h-y,step);
      for(const side of [-.89,.89]){
        beam(env,"#b9aa8c",[x,y+.52,z+side],[next,h+.52,z+side],.115);
        if(i%2===0||i===15)box(env,stone,x,y+.26,z+side,.12,.57,.13);
        beam(env,"#a49880",[x,y-.16,z+side],[next,h-.16,z+side],.25);
      }
    }
  }
  for(const z of canalDocks){
    const x=canalX(z)+canalWidth(z)-.27;
    for(let i=0;i<9;i++)box(env,"#aa8057",x,.35,z+i*.23,.97,.14,.22);
    for(const dz of [0,1.84])cyl(env,dark,x-.46,.40,z+dz,.09,.09,.70);
  }
  return clock;
}

function riverBoat(covered:boolean) {
  const g=new T.Group();
  // Joined hull sections taper and sweep upwards at bow and stern.
  const profile=[[-1.40,.035,.29],[-1.12,.31,.15],[-.64,.43,.09],[.58,.43,.09],[1.07,.31,.16],[1.43,.026,.34]];
  const deck:number[]=[], hull:number[]=[];
  for(let j=1;j<profile.length;j++){
    const [x,w,h]=profile[j-1],[xx,ww,hh]=profile[j];
    deck.push(x,h,-w,x,h,w,xx,hh,ww,x,h,-w,xx,hh,ww,xx,hh,-ww);
    for(const sign of [-1,1]){
      const a=[x,h,sign*w], b=[xx,hh,sign*ww], c=[xx,hh-.25,sign*ww*.59], d=[x,h-.25,sign*w*.59];
      hull.push(...a,...b,...c,...a,...c,...d);
      beam(g,"#80583e",a,b,.075);
    }
  }
  for(const [v,color] of [[deck,"#ba946a"],[hull,"#704e39"]] as const) {
    const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(v,3));geo.computeVertexNormals();
    g.add(new T.Mesh(geo,new T.MeshStandardMaterial({color,side:T.DoubleSide})));
  }
  if(covered) {
    const canopy=new T.Mesh(new T.CylinderGeometry(.39,.39,1.15,14,1,true,0,Math.PI),new T.MeshStandardMaterial({color:"#c6a875",side:T.DoubleSide}));
    canopy.position.y=.42;
    // Rotate the cylinder axis along the hull with its curved side above the deck.
    canopy.rotation.set(0,0,Math.PI/2);
    g.add(canopy);
    for(const x of [-.55,.55])for(const z of [-.35,.35])box(g,wood,x,.28,z,.058,.42,.058);
  } else {
    for(const x of [-.46,.04,.52])rock(g,"#b99b6a",x,.24,.03,.28,.18,.25);
  }
  const pilot=civilian("#547978",true,0);pilot.scale.setScalar(.68);pilot.position.set(-.89,.16,0);pilot.rotation.y=Math.PI/2;g.add(pilot);
  beam(g,wood,[-.88,.53,.15],[-1.33,.08,.56],.043);
  return batch(g);
}
function makeSideGate(side:"east"|"west",animated=false){
  const gate=new T.Group();
  gate.name=side+"-gate";
  addSouthGate(gate,false,animated?"animated":true);
  gate.scale.set(1.10,1.07,1.08);
  if(side==="west"){
    for(const sign of [-1,1])lantern(gate,sign*1.66,3.64,1.22);
  }
  const banner=flagCloth(.58,.9,true);
  banner.position.set(.99,5.8,.05);gate.add(banner);
  beam(gate,wood,[.99,5.23,.05],[.99,5.97,.05],.056);
  return gate;
}

export function makeEastGate(){return makeSideGate("east");}

function addCityWalls(env:T.Group, daylightPeople:T.Group, scene:T.Scene) {
  const hinges:{leaf:T.Group; openAngle:number}[]=[];
  function fitNightDoors(gate:T.Group,name:string,radius:number,spring:number){
    gate.updateWorldMatrix(true,false);
    const frame=new T.Group();frame.name=name+"-night-doors";
    frame.applyMatrix4(gate.matrixWorld);scene.add(frame);
    for(const side of [-1,1]){
      const panel=new T.Group(),shape=new T.Shape();
      shape.moveTo(0,.04);shape.lineTo(-side*radius,.04);
      for(let i=0;i<=16;i++){
        const angle=i*Math.PI/32;
        shape.lineTo(-side*radius*(1-Math.sin(angle)),spring+radius*Math.cos(angle));
      }
      shape.closePath();
      const boards=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.12,bevelEnabled:false}),
        new T.MeshStandardMaterial({color:"#884534"}));
      panel.add(boards);
      for(const height of [.45,1.02]){
        box(panel,dark,-side*radius*.5,height,.13,radius*.92,.09,.04);
        for(const fraction of [.2,.5,.8])
          rock(panel,"#cb9955",-side*radius*fraction,height,.165,.039,.039,.021);
      }
      const leaf=batch(panel);leaf.position.set(side*radius,0,.55);
      frame.add(leaf);hinges.push({leaf,openAngle:-side*Math.PI/2});
    }
  }
  const span=wallSpan, clay="#bbab99", coping="#9a9286";
  function wall(parent:T.Group,start:number,end:number,firstCourse=0) {
    const length=end-start,mid=(start+end)/2;
    // The battered masonry narrows upwards. Each side of a course follows that slope.
    const top=2.77, courses=7, halfWidth=(y:number)=>1.15-.25*y/top;
    const sill=top*firstCourse/courses;
    box(parent,"#948978",mid,(top+sill)/2,0,length,top-sill,1.74);
    const shades=["#afa28e","#b4a894","#aa9e8b","#b9ac99","#b0a490"];
    for(let row=firstCourse;row<courses;row++){
      const base=row*top/courses, crown=(row+1)*top/courses;
      const profile=new T.Shape();
      profile.moveTo(-halfWidth(base),base);profile.lineTo(halfWidth(base),base);
      profile.lineTo(halfWidth(crown),crown-.014);profile.lineTo(-halfWidth(crown),crown-.014);profile.closePath();
      const course=new T.Mesh(new T.ExtrudeGeometry(profile,{depth:length,bevelEnabled:false}),
        new T.MeshStandardMaterial({color:shades[row%shades.length]}));
      course.rotation.y=Math.PI/2;course.position.x=start;parent.add(course);
      const pitch=1.45;
      for(let x=start+pitch*(row%2?.45:.92);x<end-.05;x+=pitch){
        for(const face of [-1,1]){
          const seam=box(parent,"#9b907e",x,(base+crown)/2,face*halfWidth((base+crown)/2),.025,crown-base-.045,.018);
          seam.rotation.x=-face*Math.atan(.25/top);
        }
      }
    }
    // A paved wall walk runs between the high outer battlement and the low inner curb.
    box(parent,coping,mid,top,0,length,.12,1.88);
    const bays=Math.ceil(length/1.12),pitch=length/bays;
    box(parent,"#b1a48e",mid,top+.27,.79,length,.52,.30);
    box(parent,"#b6aa96",mid,top+.16,-.82,length,.30,.22);
    for(let i=0;i<bays;i++){
      const x=start+(i+.5)*pitch;
      box(parent,i%3?"#c3b7a1":"#b9ad99",x,top+.074,-.05,pitch-.028,.055,1.34);
      box(parent,clay,x,top+.73,.79,pitch*.59,.45,.32);
      box(parent,"#c8bba5",x,top+.98,.79,pitch*.64,.085,.37);
    }
  }
  function archway(g:T.Group,half:number,radius:number,spring:number,height:number){
    const face=new T.Shape();
    face.moveTo(-half,0);face.lineTo(-radius,0);face.lineTo(-radius,spring);
    face.absarc(0,spring,radius,Math.PI,0,true);
    face.lineTo(radius,0);face.lineTo(half,0);face.lineTo(half,height);
    face.lineTo(-half,height);face.closePath();
    const arch=new T.Mesh(new T.ExtrudeGeometry(face,{depth:2.16,bevelEnabled:false,curveSegments:18}),
      new T.MeshStandardMaterial({color:"#988e79"}));
    arch.position.z=-1.08;g.add(arch);
    const count=radius>1.5?13:9;
    for(const sign of [-1,1]){
      for(let i=0;i<count;i++){
        const angle=(i+.5)*Math.PI/count,r=radius+.135;
        const stone=box(g,i%3?"#c2b59b":"#b3a88e",r*Math.cos(angle),
          spring+r*Math.sin(angle),sign*1.095,.27,(radius+.25)*Math.PI/count-.025,.15);
        stone.rotation.z=angle;
      }
      const joints=Math.ceil(spring/.42);
      for(const x of [-radius-.135,radius+.135])for(let j=0;j<joints;j++){
        box(g,"#b9ac94",x,(j+.5)*spring/joints,sign*1.095,.27,spring/joints-.025,.15);
      }
    }
  }
  const towerEdge=1.34;
  for(let side=0;side<4;side++){
    const line=new T.Group();
    line.rotation.y=side*Math.PI/2;
    line.position.set(span*Math.sin(line.rotation.y),0,span*Math.cos(line.rotation.y));env.add(line);
    if(side===2){
      const center=-intakeX,half=2.33,radius=intakeArchRadius,spring=.65;
      const door=-summitDoorX,edge=1.32;
      wall(line,-span+towerEdge,door-edge);
      wall(line,door-edge,door+edge,6);
      wall(line,door+edge,center-half);
      const passage=new T.Group();passage.position.x=door;line.add(passage);
      archway(passage,edge,.93,1.16,2.77*6/7);
      fitNightDoors(passage,"north",.93,1.16);
      wall(line,center+half,span-towerEdge);
      const sluice=new T.Group();sluice.name="northwest-water-gate";
      sluice.position.x=center;line.add(sluice);
      archway(sluice,half,radius,spring,2.82);
      for(const sign of [-1,1]){
        box(sluice,coping,0,2.90,sign*.95,2*half,.16,.33);
      }
      box(sluice,"#b8aa91",0,2.91,0,2*half,.14,1.82);
      for(const x of [-1.44,1.44])for(const z of [-.70,.70]){
        box(sluice,"#ad9f86",x,3.04,z,.30,.18,.30);
        box(sluice,vermilion,x,3.32,z,.16,.55,.16);
      }
      roof(sluice,3.92,2.46,3.58,.61,roofColors);
      continue;
    }
    if(side===1||side===3){
      const west=side===3,center=west?westGateZ:-eastGateZ,halfOpening=2.82;
      const gate=makeSideGate(west?"west":"east",true);
      if(west){
        // Leave the mid-wall watchtower in its existing bay north of the gate.
        wall(line,-span+towerEdge,-towerEdge);
        wall(line,towerEdge,center-halfOpening);
      }else{
        wall(line,-span+towerEdge,center-halfOpening);
      }
      wall(line,center+halfOpening,span-towerEdge);
      gate.position.x=center;line.add(gate);
      fitNightDoors(gate,west?"west":"east",1.17,1.08);
      continue;
    }
    const opening=3.13,mouth=canalX(span),width=2.85;
    wall(line,-span+towerEdge,mouth-width);wall(line,mouth+width,-opening);
    const sluice=new T.Group();sluice.position.x=mouth;line.add(sluice);
    addSouthGate(sluice,false,true);
    wall(line,opening,span-towerEdge);
    const center=0;
    const gate=new T.Group();gate.position.x=center;line.add(gate);
    addSouthGate(gate,false,"animated");
    gate.scale.set(1.19,1.1,1.08);
    fitNightDoors(gate,"south",1.17,1.08);
    const guards=new T.Group();
    guards.add(gateGuard(-1),gateGuard(1));
    const sentries=batch(guards);
    sentries.name="south-gate-sentries";
    gate.add(sentries);
    daylightPeople.attach(sentries);
  }
  for(const x of [-span,span])for(const z of [-span,0,span]){
    if(x===span && z===0)continue; // The east gate takes the place of the old central bastion.
    const tower=new T.Group();tower.position.set(x,0,z);env.add(tower);
    const bastion=cyl(tower,clay,0,1.16,0,1.76,2.04,2.32,4);
    bastion.rotation.y=Math.PI/4;
    tower.scale.set(1.14,1.24,1.14);
    box(tower,coping,0,2.28,0,2.53,.15,2.53);
    for(const side of [-1,1]){
      box(tower,dark,side*.80,2.55,0,.05,.68,.49);
      box(tower,wood,side*.84,2.87,0,.10,.085,.64);
    }
    for(const dx of [-.60,.60])for(const dz of [-.60,.60])cyl(tower,vermilion,dx,2.55,dz,.09,.105,.9);
    box(tower,"#93543d",0,2.38,0,1.58,.63,1.58);
    for(const side of [-1,1]){
      box(tower,dark,0,2.47,side*.804,1.31,.28,.05);
      for(const dx of [-.59,.59])box(tower,vermilion,dx,2.47,side*.85,.09,.43,.10);
      box(tower,dark,0,2.60,side*.87,.48,.56,.05);
      box(tower,wood,0,2.90,side*.88,.65,.085,.10);
    }
    roof(tower,2.48,2.48,3,.83,roofColors);
    if(Math.abs(z)===span){
      cyl(tower,wood,0,4.35,0,.034,.047,1.03,7);
      const flag=flagCloth(.86,.35,true);
      flag.position.y=4.79;tower.add(flag);
    }
  }
  return (night:number)=>{
    const open=1-T.MathUtils.smoothstep(night,.65,.96);
    for(const {leaf,openAngle} of hinges)leaf.rotation.y=openAngle*open;
  };
}
// A clearing in the forest across the main river, north of the wooden bridge.
const woodcutters=[
  {x:-46.2,z:-.5,yaw:-1.1,coat:"#a25543"},
  {x:-43.85,z:1.45,yaw:.74,coat:"#667b75"},
  {x:-47.65,z:3.6,yaw:-1.55,coat:"#916146"}
];
const logPile={x:-44.65,z:4.6};
function makeWoodlot(daylight:T.Group, scene:T.Scene, walking:TownWalking){
  const props=new T.Group();
  const swings=woodcutters.map(({x,z,yaw,coat},i)=>{
    const worker=civilian(coat,false,i,true);
    const arms=new T.Group();
    for(const side of [-1,1]){
      const grip=.40+side*.10;
      beam(arms,coat,[side*.16,0,0],[side*.17,-.11,.19],.13);
      beam(arms,"#ce9e76",[side*.17,-.11,.19],[.01,-.025,grip],.095);
      rock(arms,"#ce9e76",.01,-.025,grip,.065,.065,.075);
    }
    beam(arms,wood,[0,-.04,.17],[0,.035,.91],.078);
    box(arms,"#555959",0,.035,.84,.095,.19,.20);
    box(arms,"#a3aaa0",0,-.072,.87,.08,.09,.24);
    const swing=batch(arms);swing.name="woodsman-swing";
    swing.position.set(0,.72,.02);worker.add(swing);
    worker.position.set(x,.04,z);worker.rotation.y=yaw;
    worker.name="west-gate-woodsman";daylight.add(worker);
    const sx=x+.90*Math.sin(yaw),sz=z+.90*Math.cos(yaw);
    cyl(props,"#785139",sx,.24,sz,.285,.40,.44,9);
    cyl(props,"#d8ab70",sx,.47,sz,.278,.28,.026,9);
    cyl(props,"#b68553",sx,.489,sz,.16,.16,.014,9);
    for(let k=0;k<4;k++){
      const chip=box(props,"#c99c66",sx+.44*Math.cos(i+2*k),.053,sz+.55*Math.sin(i+2*k),.13,.045,.066);
      chip.rotation.y=k+i;
    }
    walking.block(Math.min(x,sx)-.32,Math.min(z,sz)-.32,Math.max(x,sx)+.32,Math.max(z,sz)+.32);
    return swing;
  });
  for(const [dx,y] of [[-.37,.23],[0,.23],[.37,.23],[-.19,.55],[.19,.55],[0,.87]]){
    const x=logPile.x+dx,z=logPile.z+dx*.4;
    cyl(props,"#80563b",x,y,z,.19,.21,1.95,9).rotation.x=Math.PI/2;
    for(const end of [-1,1])cyl(props,"#d6aa77",x,y,z+end*.98,.17,.17,.018,9).rotation.x=Math.PI/2;
  }
  walking.block(logPile.x-.62,logPile.z-1.25,logPile.x+.62,logPile.z+1.25);
  const timber=batch(props);timber.name="west-gate-timber";scene.add(timber);
  return (time:number)=>swings.forEach((arm,i)=>{
    const t=(time*(.54+.055*i)+i*.31)%1;
    // Lift steadily, strike quickly, then rest the blade on the block.
    arm.rotation.x=.25-1.93*(T.MathUtils.smoothstep(t,.12,.70)-T.MathUtils.smoothstep(t,.72,.89));
  });
}
function anglersCreel(){
  const creel=new T.Group();
  // Turn the lip inward so the basket has a dark, open mouth.
  const profile=[[.16,.018],[.22,.08],[.25,.24],[.225,.34],[.154,.43],[.144,.46],[.118,.46],[.116,.34],[0,.31]];
  const shell=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),16);
  creel.add(new T.Mesh(shell,new T.MeshStandardMaterial({color:"#ad8251",side:T.DoubleSide})));
  for(const [r,y] of [[.214,.075],[.238,.16],[.253,.24],[.232,.326],[.153,.439]]){
    const hoop=new T.Mesh(new T.TorusGeometry(r,.012,5,16),new T.MeshStandardMaterial({color:"#795738"}));
    hoop.rotation.x=Math.PI/2;hoop.position.y=y;creel.add(hoop);
  }
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6,b=a+.18;
    beam(creel,"#d0ac6b",[.215*Math.cos(a),.08,.215*Math.sin(a)],[.25*Math.cos(b),.24,.25*Math.sin(b)],.016);
    beam(creel,"#d0ac6b",[.25*Math.cos(b),.24,.25*Math.sin(b)],[.153*Math.cos(b+.16),.434,.153*Math.sin(b+.16)],.016);
  }
  for(let i=0;i<8;i++){
    const point=(a:number)=>[.156*Math.cos(a),.445+.14*Math.sin(a),0];
    beam(creel,"#785634",point(i*Math.PI/8),point((i+1)*Math.PI/8),.027);
  }
  return creel;
}

function addAnglers(daylight:T.Group,walking:TownWalking){
  const sites=[
    {x:mountainRiverX(5.5)-mountainRiverHalf(5.5)-.83,z:5.5,facing:1,waterY:-.259,coat:"#637e82"},
    {x:eastMoatX(10)+mountainRiverHalf(10)*.5+.72,z:10,facing:-1,waterY:.157,coat:"#a06547"}
  ];
  const animations=sites.map(({x,z,facing,waterY,coat},i)=>{
    const angler=civilian(coat,true,i,true,true);
    angler.name=i?"east-moat-angler":"west-river-angler";
    angler.position.set(x,.055,z);angler.rotation.y=facing*Math.PI/2;
    daylight.add(angler);
    const creel=batch(anglersCreel());
    creel.position.set(facing*.69,0,-.62);angler.add(creel);
    // Mirrored placement keeps both creels on the north side of their seats.
    walking.block(x-.40,z-.36,x+.40,z+.36);
    const basketX=x-facing*.62;
    walking.block(basketX-.26,z-.95,basketX+.26,z-.43);
    // Shoulder pivot carries both forearms, hands and the tapered bamboo rod.
    const rig=new T.Group();
    for(const side of [-1,1]){
      const reach=.28+side*.09;
      beam(rig,coat,[side*.16,0,0],[side*.18,-.15,.12],.115);
      beam(rig,"#c89c76",[side*.18,-.15,.12],[.035,-.08,reach],.082);
      rock(rig,"#d5ae85",.035,-.08,reach,.053,.057,.063);
    }
    beam(rig,"#94693f",[.035,-.14,.04],[.035,.23,.98],.063);
    beam(rig,"#c7a566",[.035,.23,.98],[.035,.37,1.70],.046);
    const tip=new T.Vector3(.035,.37,2.16);
    beam(rig,"#c7ac77",[.035,.37,1.70],[tip.x,tip.y,tip.z],.031);
    const rod=batch(rig);rod.position.set(0,.55,-.05);angler.add(rod);
    const cork=new T.Group();cyl(cork,"#e7dbc2",0,0,0,.046,.036,.13,7);
    cyl(cork,"#ba593d",0,.084,0,.032,.046,.06,7);
    const float=batch(cork);angler.add(float);
    const lineGeometry=new T.BufferGeometry();
    const ends=new T.Float32BufferAttribute(new Float32Array(6),3);
    lineGeometry.setAttribute("position",ends);
    const line=new T.Line(lineGeometry,new T.LineBasicMaterial({color:"#adad92",transparent:true,opacity:.8}));
    line.frustumCulled=false;angler.add(line);
    const end=new T.Vector3();
    return (time:number)=>{
      const phase=((time+i*6.8)%(15+i*2))/(15+i*2);
      const lift=T.MathUtils.smoothstep(phase,.68,.76)-T.MathUtils.smoothstep(phase,.81,.92);
      rod.rotation.x=-.54*lift+.012*Math.sin(time*1.6+i);
      end.copy(tip).applyQuaternion(rod.quaternion).add(rod.position);
      float.position.set(.035,waterY-angler.position.y+.051+.5*lift+.027*Math.sin(time*3+i),2.30-.34*lift);
      ends.setXYZ(0,end.x,end.y,end.z);ends.setXYZ(1,float.position.x,float.position.y+.11,float.position.z);
      ends.needsUpdate=true;
    };
  });
  return (time:number)=>animations.forEach(update=>update(time));
}

function civilian(color:string,hat:boolean,variant:number,workingArms=false,seated=false) {
  const g=new T.Group();
  cyl(g,color,0,.48,0,.16,.225,.45,9);
  rock(g,color,0,.67,0,.19,.16,.14);
  beam(g,"#d7bc91",[-.10,.76,.11],[.11,.55,.14],.037);
  cyl(g,"#675242",0,.47,0,.193,.198,.062,9);
  const skin=["#d5a37b","#bc8968","#dfb78c"][variant%3];
  rock(g,skin,0,.90,.02,.155,.18,.15);
  rock(g,"#58493e",0,1.01,-.018,.16,.115,.15);
  if(hat) {
    cyl(g,"#c3a06a",0,1.08,0,.045,.26,.14,12);
  } else rock(g,"#534438",0,1.13,-.065,.084,.091,.085);
  for(const side of [-1,1]) {
    if(workingArms)continue;
    rock(g,color,side*.18,.61,.02,.074,.125,.08);
    rock(g,skin,side*.19,.49,.045,.062,.068,.065);
  }
  const rig=new T.Group();
  if(seated){
    const torso=batch(g);torso.position.set(0,-.14,-.05);rig.add(torso);
    const legs=new T.Group();
    for(const side of [-1,1]){
      // Knees open outward, with each shin folded back toward the opposite ankle.
      const hip=side*.085,knee=side*.235,ankle=-side*.093;
      const ankleZ=side>0?.248:.183;
      beam(legs,"#655541",[hip,.16,-.028],[knee,.105,.126],.14);
      rock(legs,"#655541",knee,.103,.126,.09,.083,.09);
      beam(legs,"#594c3d",[knee,.101,.126],[ankle,.065,ankleZ],.112);
      const shoe=rock(legs,"#473f36",ankle-side*.04,.054,ankleZ,.097,.052,.063);
      shoe.rotation.y=side*.23;
    }
    rig.add(batch(legs));return rig;
  }
  rig.add(batch(g));
  for(const side of [-1,1]) {
    const foot=new T.Group();rock(foot,"#544c40",0,-.115,.02,.077,.145,.09);
    const leg=batch(foot);leg.position.set(side*.09,.27,0);rig.add(leg);
  }
  return rig;
}
function stall(x:number,z:number,tint:string,goods:number) {
  const g=new T.Group();g.position.set(x,0,z);
  box(g,wood,0,.55,0,1.95,.74,.78);
  box(g,"#b48a59",0,.94,0,2.14,.12,.91);
  for(const side of [-1,1]) box(g,dark,side*.95,.98,-.28,.09,1.95,.09);
  // Food counters have a shallow rear canopy so the wares read from above.
  const food=goods===4||goods===5;
  const lip=food?-.12:.72;
  const corners=[[-1.14,-.72],[1.14,-.72],[1.14,lip],[-1.14,lip]];
  for(let i=0;i<4;i++){
    const [x,z]=corners[i],[nx,nz]=corners[(i+1)%4];
    const vertices:number[]=[];
    for(let k=0;k<6;k++){
      const edge=(t:number)=>[x+(nx-x)*t,1.98-.16*Math.sin(Math.PI*t),z+(nz-z)*t];
      const a=edge(k/6), b=edge((k+1)/6);
      vertices.push(0,2.36,food?-.45:-.08,...a,...b,...a,a[0],a[1]-.16,a[2],...b,
        b[0],b[1]-.16,b[2],...b,a[0],a[1]-.16,a[2]);
    }
    const cloth=new T.BufferGeometry();
    cloth.setAttribute("position",new T.Float32BufferAttribute(vertices,3));cloth.computeVertexNormals();
    g.add(new T.Mesh(cloth,new T.MeshStandardMaterial({color:tint,side:T.DoubleSide})));
    cyl(g,wood,x,1.05,z,.043,.056,2.05,7);
    cyl(g,"#cfab69",x,2.10,z,.052,.073,.16,7);
  }
  if(goods===4){
    // Hanging haunches with bone ends, and a streaked belly cut on the block.
    box(g,dark,0,2.01,.16,2.07,.09,.10);
    for(const x of [-.88,.88])box(g,wood,x,1.51,.16,.08,1.0,.08);
    for(const x of [-.64,-.08,.53]){
      beam(g,"#716652",[x,2.0,.16],[x,1.84,.16],.04);
      cyl(g,"#eed5ad",x,1.82,.16,.075,.045,.14,8);
      rock(g,"#a64235",x,1.54,.18,.19,.27,.135);
      rock(g,"#efba97",x,1.52,.278,.115,.16,.055);
    }
    box(g,"#b47e50",.31,1.04,.21,.94,.12,.44);
    for(let i=0;i<4;i++)box(g,i%2?"#efc398":"#ad5042",.31,1.13+i*.04,.22,.61,.04,.33);
    return g;
  }
  if(goods===5){
    for(const [x,tiers] of [[-.46,3],[.44,1]]){
      for(let i=0;i<tiers;i++){
        const y=1.08+i*.136;
        cyl(g,"#dcaf67",x,y,.05,.376,.352,.144,16);
        cyl(g,"#9d7043",x,y-.052,.05,.362,.359,.028,16);
      }
      const top=1.152+(tiers-1)*.136;
      cyl(g,"#af824d",x,top,.05,.32,.32,.020,16);
      for(const [dx,dz] of [[-.152,-.104],[.136,-.112],[0,.16]]){
        rock(g,"#fff2cf",x+dx,top+.064,.05+dz,.117,.094,.110);
        cyl(g,"#f5deb2",x+dx,top+.147,.05+dz,.025,.058,.040,6);
      }
    }
    return g;
  }
  for(let i=0;i<3;i++) {
    const dx=(i-1)*.62;
    if(goods===3) {
      box(g,wood,dx,1.04,0,.54,.10,.57);
      for(const z of [-.14,.12]) {
        rock(g,"#a1bcb3",dx,1.15,z,.17,.075,.083);
        cyl(g,"#78958f",dx-.19,1.15,z,0,.079,.13,3).rotation.z=-Math.PI/2;
      }
    } else if(goods===2) {
      cyl(g,["#a36548","#997757","#668480"][i],dx,1.15,0,.16,.21,.32);
      cyl(g,"#544c42",dx,1.32,0,.105,.105,.03);
    } else {
      box(g,"#92704c",dx,1.04,0,.57,.11,.64);
      for(let j=0;j<5;j++){
        const item=rock(g,(goods?["#d8b271","#c69959","#e3bc78"]:["#ab5844","#9ba65b","#d09a44"])[i],
          dx+(j%2-.5)*.17,1.15+(j===4?.10:0),(j%3-1)*.14,.125,.11,goods?.195:.12);
        item.rotation.y=j*.5;
      }
    }
  }
  return g;
}
// Washes and small flecks are baked once in map space so they stay fixed during camera movement.
function meadowMaterial(){
  const size=512, span=64;
  const canvas=document.createElement("canvas");canvas.width=canvas.height=size;
  const ctx=canvas.getContext("2d")!;
  let seed=73;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const colors=[[156,174,111],[163,181,116],[174,186,119],[183,190,125],[188,186,127],[188,177,126]];
  const grids=[12,36,95].map(n=>{
    const values=Float32Array.from({length:(n+1)**2},rand);
    return (u:number,v:number)=>{
      const x=u*n,y=v*n,col=Math.floor(x),row=Math.floor(y),i=row*(n+1)+col;
      const dx=x-col,dy=y-row,tx=dx*dx*(3-2*dx),ty=dy*dy*(3-2*dy);
      const north=values[i]+tx*(values[i+1]-values[i]);
      const south=values[i+n+1]+tx*(values[i+n+2]-values[i+n+1]);
      return north+ty*(south-north);
    };
  });
  const pixels=ctx.createImageData(size,size);
  for(let y=0;y<size;y++){
    const v=y/size,z=(v-.5)*span,river=canalX(z),width=canalWidth(z);
    for(let x=0;x<size;x++){
      const u=x/size, bankDistance=Math.abs((u-.5)*span-river)-width;
      const damp=Math.max(0,1-Math.abs(bankDistance)/2.6);
      const value=.54*grids[0](u,v)+.32*grids[1](u,v)+.14*grids[2](u,v)-.10*damp;
      const band=Math.min(4.99,Math.max(0,(value-.18)*7.7));
      const i=Math.floor(band),blend=band-i,offset=(y*size+x)*4;
      for(let c=0;c<3;c++)pixels.data[offset+c]=colors[i][c]+blend*(colors[i+1][c]-colors[i][c]);
      pixels.data[offset+3]=255;
    }
  }
  ctx.putImageData(pixels,0,0);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  map.repeat.set(1/span,1/span);map.offset.set(.5,.5);

  // A separate, seamless detail tile keeps individual blades sharp at close zoom.
  const tile=document.createElement("canvas");tile.width=tile.height=512;
  const pen=tile.getContext("2d")!;
  pen.fillStyle="rgb(220,220,220)";pen.fillRect(0,0,512,512);
  for(let i=0;i<6400;i++){
    const x=rand()*512,y=rand()*512;
    const length=2+rand()**2*12, spread=.8+length*.14;
    const lean=length*(.55*Math.sin(x*Math.PI/128)+.6*(rand()-.5));
    const tone=Math.round(167+rand()*86);
    pen.fillStyle=`rgb(${tone},${tone},${tone})`;
    // Wrap the few blades that cross a tile boundary.
    for(const dx of x<16?[0,512]:x>496?[0,-512]:[0]){
      for(const dy of y<16?[0,512]:[0]){
        const bx=x+dx,by=y+dy;
        pen.beginPath();pen.moveTo(bx-spread/2,by);
        pen.quadraticCurveTo(bx+lean*.25,by-length*.66,bx+lean,by-length);
        pen.quadraticCurveTo(bx+spread*.65,by-length*.35,bx+spread/2,by);
        pen.fill();
      }
    }
  }
  const detail=new T.CanvasTexture(tile);
  detail.wrapS=detail.wrapT=T.RepeatWrapping;detail.anisotropy=4;
  const material=new T.MeshStandardMaterial({map});
  material.onBeforeCompile=shader=>{
    shader.uniforms.grassDetail={value:detail};
    shader.fragmentShader="uniform sampler2D grassDetail;\n"+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 lawnUv = vMapUv * 16.0;
      float blade = texture2D(grassDetail, lawnUv).r;
      diffuseColor.rgb *= 1.0 + (blade - 0.86) * 1.35;
    `);
  };
  return material;
}
// Merge overlapping streets into strips, keeping the same masonry grid through junctions.
function stonePaving(areas:number[][]){
  const canvas=document.createElement("canvas");canvas.width=canvas.height=512;
  const ctx=canvas.getContext("2d")!;
  ctx.fillStyle="#838782";ctx.fillRect(0,0,512,512);
  let seed=923;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  for(let row=0;row<8;row++)for(let col=0;col<4;col++){
    const x=col*128+(row%2)*64,y=row*64,chip=1+random()*4;
    const color=townBrickColors[Math.floor(random()*townBrickColors.length)];
    for(const left of x>384?[x,x-512]:[x]){
      ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(left+2+chip,y+2);
      ctx.lineTo(left+125,y+2);ctx.lineTo(left+126,y+60);
      ctx.lineTo(left+123,y+62);ctx.lineTo(left+2,y+62);ctx.lineTo(left+2,y+2+chip);
      ctx.closePath();ctx.fill();
      ctx.fillStyle="rgba(255,255,246,.22)";ctx.fillRect(left+4+chip,y+2,119-chip,1.6);
    }
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;
  const vertices:number[]=[],uv:number[]=[];
  const cuts=[...new Set(areas.flatMap(a=>[a[1],a[3]]))].sort((a,b)=>a-b);
  for(let i=1;i<cuts.length;i++){
    const z=cuts[i-1],endZ=cuts[i];
    const spans=areas.filter(a=>a[1]<endZ && a[3]>z).sort((a,b)=>a[0]-b[0]);
    for(let j=0;j<spans.length;j++){
      const x=spans[j][0];let endX=spans[j][2];
      while(j+1<spans.length && spans[j+1][0]<=endX)endX=Math.max(endX,spans[++j][2]);
      for(const [px,pz] of [[x,z],[x,endZ],[endX,z],[endX,z],[x,endZ],[endX,endZ]]){
        vertices.push(px,.143,pz);uv.push(px/townPavingRepeat,pz/townPavingRepeat);
      }
    }
  }
  const geometry=new T.BufferGeometry();geometry.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
  geometry.setAttribute("uv",new T.Float32BufferAttribute(uv,2));geometry.computeVertexNormals();
  const surface=new T.Mesh(geometry,new T.MeshStandardMaterial({map,roughness:.95}));
  surface.receiveShadow=true;return surface;
}

export function makeTown() {
  const scene=new T.Scene(),env=new T.Group();
  const seasons=townSeasonControl(),weights=seasons.weights;
  const { sky, sun } = daylight(scene);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera,{left:-80,right:80,top:82,bottom:-64,near:1,far:135});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.035;sun.shadow.bias=-.00025;
  const edge=outline(townTileHalf,.7);
  const outlineShape=new T.Shape(edge.map(p=>new T.Vector2(p.x,-p.z)));
  for(const [color,depth,y] of [["#c1c58f",.16,-.14]] as const){
    const geo=new T.ExtrudeGeometry(outlineShape,{depth,bevelEnabled:true,bevelSize:.12,bevelThickness:.09,bevelSegments:1});
    const meadow=y>-.2;
    const material=meadow ? seasonMaterial(meadowMaterial(),"meadow",weights) : new T.MeshStandardMaterial({color});
    const mesh=new T.Mesh(geo,material);
    mesh.rotation.x=-Math.PI/2;mesh.position.y=y;
    mesh.receiveShadow=true;
    if(meadow)scene.add(mesh);else env.add(mesh);
  }
  const streets:number[][]=[];
  const lane=(x:number,z:number,w:number,d:number)=>streets.push([x-w/2,z-d/2,x+w/2,z+d/2]);
  // The ceremonial spine links the two gates through an octagonal paved market.
  lane(0,2.6,4.35,43.2);
  for(const x of [10.8,19.4])lane(x,.3,2.35,39);
  for(const z of [-10.6,.2,10.6,19.5])lane(15,z,12.9,2.38);
  for(const z of crossings)lane(-11.6,z,18.6,1.9);
  for(let row=-10;row<=10;row++){
    const limit=Math.floor(11.9-Math.abs(row)*.69);
    const left=-Math.min(7,limit),right=Math.min(8,limit);
    lane((left+right)*.53+(row%2)*.23,2+row*.90,(right-left+1)*1.06,.901);
  }
  lane(0,18.075,2.85,12.94);
  lane(summitDoorX,-20.3,1.84,7.15);
  const dais=cyl(env,"#c9b89d",0,.19,2,1.65,1.71,.11,12);
  dais.rotation.y=Math.PI/12;
  const well=new T.Group();well.position.set(0,.245,2);env.add(well);
  const stones=["#acaa98","#b9b6a2","#a5a594","#c2beaa"].map(color=>new T.MeshStandardMaterial({color}));
  for(let row=0;row<3;row++){
    const cap=row===2,outer=cap?.98:.91,inner=cap?.64:.68;
    for(let block=0;block<12;block++){
      const start=(block+row*.5)*Math.PI/6+.009,end=start+Math.PI/6-.018;
      const face=new T.Shape();
      face.absarc(0,0,outer,start,end,false);
      face.absarc(0,0,inner,end,start,true);face.closePath();
      const mesh=new T.Mesh(new T.ExtrudeGeometry(face,{depth:cap?.15:.21,
        bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:1,curveSegments:4}),
        stones[(block*7+row)%stones.length]);
      mesh.rotation.x=-Math.PI/2;mesh.position.y=row*.23;well.add(mesh);
    }
  }
  cyl(well,"#365e5a",0,.045,0,.68,.68,.035,32);
  for(const side of [-1,1]){
    box(well,wood,side*1.15,.85,-.12,.15,1.70,.18);
    box(well,dark,side*1.15,1.57,-.12,.21,.12,.22);
  }
  beam(well,dark,[-1.30,1.58,-.12],[1.43,1.58,-.12],.09);
  cyl(well,"#916944",0,1.58,-.12,.15,.15,.88,12).rotation.z=Math.PI/2;
  for(let i=-2;i<=2;i++)cyl(well,"#c09d69",i*.055,1.58,-.12,.16,.16,.045,12).rotation.z=Math.PI/2;
  beam(well,wood,[1.43,1.58,-.12],[1.43,1.31,.02],.095);
  beam(well,dark,[1.43,1.31,.02],[1.65,1.31,.02],.085);
  beam(well,"#bc9a66",[0,1.55,.035],[0,.90,.035],.035);
  for(const side of [-1,1])beam(well,dark,[0,.90,.035],[side*.17,.76,.035],.025);
  cyl(well,"#956e49",0,.62,.035,.18,.14,.26,12);
  cyl(well,"#524735",0,.754,.035,.155,.155,.012,12);
  cyl(well,"#62635a",0,.57,.035,.16,.155,.045,12);
  // These three landmarks remain separate meshes for picking after the town is batched.
  const tavern = house(7.1,6.2,4.45,3.15,true);
  tavern.rotation.y=.40;
  shopAwning(tavern,3.65,"#b76546");
  for (const x of [-1.65,1.62]) {
    rock(tavern,"#96634a",x,.62,1.70,.35,.48,.35);
    cyl(tavern,"#b95543",x,1.04,1.70,.21,.19,.12);
  }
  box(tavern,wood,-2.12,2.52,1.9,.1,.12,1.32);
  const tavernFlag=flagCloth(.53,1.03);tavernFlag.rotation.y=Math.PI/2;
  tavernFlag.position.set(-2.12,2.47,2.34);tavern.add(tavernFlag);
  const jewels = house(-5.6,-7.8,3.95,2.85,true);
  shopAwning(jewels,3.42,"#779589");
  roof(jewels,2.75,2.16,3.88,.76,roofColors);
  for (const side of [-1,1]) {
    const x=side*1.22;
    box(jewels,"#834834",x,.54,1.62,1.05,.76,.62);
    box(jewels,"#d7b77a",x,.94,1.62,1.16,.10,.71);
    for(const dx of [-.25,0,.25]) {
      const jade = cyl(jewels,dx===0?"#62aa91":"#ba8056",x+dx,1.15,1.62,.07,.17,.29,8);
      jade.rotation.z=dx*.46;
    }
  }
  const arsenal=house(16,-4.8,5.0,2.86,true);
  box(arsenal,"#a05540",0,4.31,0,3.38,.96,1.78);
  roof(arsenal,4.65,2.82,4.72,1.02,roofColors);
  // Close the back of the yard behind the hall, clear of its stone plinth.
  box(arsenal,stone,0,.55,-2.65,8.04,1.1,.34);
  box(arsenal,"#566866",0,1.14,-2.65,8.18,.15,.48);
  for(const side of [-1,1]){
    box(arsenal,stone,side*3.85,.55,.24,.34,1.1,5.44);
    box(arsenal,"#566866",side*3.85,1.14,.29,.48,.15,5.40);
    box(arsenal,stone,side*2.66,.54,2.90,2.66,1.08,.34);
    box(arsenal,"#566866",side*2.66,1.11,2.90,2.8,.14,.48);
    box(arsenal,vermilion,side*1.23,1.12,2.90,.24,2.24,.26);
    // Two display racks flank the entrance to the military courtyard.
    for(const dx of [-.38,0,.38]){
      const x=side*2.45+dx;
      cyl(arsenal,wood,x,1.08,2.05,.046,.05,1.75,7);
      cyl(arsenal,"#91a5a0",x,2.07,2.05,0,.11,.35,4);
    }
    box(arsenal,dark,side*2.45,1.02,2.05,1.25,.14,.24);
  }
  roof(arsenal,3.05,1.40,2.22,.60,roofColors);
  arsenal.rotation.y=.02;
  const nightAmount={value:0};
  const nightLights=new T.Group();scene.add(nightLights);
  const windowFrames:T.Matrix4[]=[];
  const lanternBodies:T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>[]=[];
  const silkCanvas=document.createElement("canvas");silkCanvas.width=128;silkCanvas.height=64;
  const silkBrush=silkCanvas.getContext("2d")!;
  const silkGradient=silkBrush.createLinearGradient(0,0,0,64);
  for(const [stop,color] of [[0,"#a61b17"],[.24,"#ee3020"],[.56,"#ff5134"],[.80,"#f13424"],[1,"#b82018"]] as const)
    silkGradient.addColorStop(stop,color);
  silkBrush.fillStyle=silkGradient;silkBrush.fillRect(0,0,128,64);
  silkBrush.fillStyle="rgba(130,12,13,.18)";
  for(let x=0;x<128;x+=16)silkBrush.fillRect(x,0,1,64);
  const silkMap=new T.CanvasTexture(silkCanvas);silkMap.colorSpace=T.SRGBColorSpace;
  const litSilk=new T.MeshStandardMaterial({color:"#761b14",emissive:0xffffff,emissiveMap:silkMap,roughness:1});
  const halos:T.Sprite[]=[];
  const lightCanvas=document.createElement("canvas");lightCanvas.width=lightCanvas.height=64;
  const brush=lightCanvas.getContext("2d")!;
  const glowGradient=brush.createRadialGradient(32,32,0,32,32,32);
  for(const [stop,color] of [[0,"#fff1bd"],[.14,"rgba(255,192,88,.91)"],[.42,"rgba(255,132,38,.28)"],[1,"rgba(255,101,25,0)"]] as const)
    glowGradient.addColorStop(stop,color);
  brush.fillStyle=glowGradient;brush.fillRect(0,0,64,64);
  const haloTexture=new T.CanvasTexture(lightCanvas);haloTexture.colorSpace=T.SRGBColorSpace;
  const haloMaterial=new T.SpriteMaterial({map:haloTexture,color:"#ff705a",opacity:.60,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
  const poolMaterial=new T.MeshBasicMaterial({map:haloTexture,color:"#ffc380",transparent:true,opacity:.27,depthWrite:false,blending:T.AdditiveBlending});
  const poolGeometry=new T.PlaneGeometry(1,1);
  function lightPool(x:number,z:number,width:number){
    const pool=new T.Mesh(poolGeometry,poolMaterial);
    pool.rotation.x=-Math.PI/2;pool.scale.set(width,width*.82,1);
    pool.position.set(x,.26,z);nightLights.add(pool);
  }
  const windUpdates:((time:number)=>void)[]=[];
  function extractWindProps(root:T.Group){
    const props:T.Object3D[]=[];
    root.updateMatrixWorld(true);
    root.traverse(obj=>{
      if(obj.name==="paper-window")windowFrames.push(obj.matrixWorld.clone());
      if(["corner-pennant","hanging-banner","hanging-lantern"].includes(obj.name))props.push(obj);
    });
    for(const prop of props){
      // Keep the building transform on a fixed parent; animate in attachment space.
      const mount=new T.Group();mount.matrixAutoUpdate=false;
      mount.matrix.copy(prop.matrixWorld);scene.add(mount);
      const phase=mount.matrix.elements[12]*.42+mount.matrix.elements[14]*.31;
      mount.add(prop);prop.position.set(0,0,0);prop.rotation.set(0,0,0);prop.scale.setScalar(1);
      if(prop.name==="hanging-lantern"){
        lanternBodies.push(prop.getObjectByName("silk-shade") as T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>);
        const halo=new T.Sprite(haloMaterial);halo.position.set(0,-.44,.06);
        halo.scale.setScalar(1.35);prop.add(halo);halos.push(halo);
        lightPool(mount.matrix.elements[12],mount.matrix.elements[14],3.2);
        windUpdates.push(t=>{
          prop.rotation.z=.072*Math.sin(t*1.85+phase)+.017*Math.sin(t*2.9+phase);
          prop.rotation.x=.035*Math.sin(t*1.62+phase);
        });
        continue;
      }
      const geo=(prop as T.Mesh<T.BufferGeometry>).geometry,pos=geo.attributes.position,uv=geo.attributes.uv;
      const rest=new Float32Array(pos.array);
      const pennant=prop.name==="corner-pennant";
      windUpdates.push(t=>{
        for(let i=0;i<pos.count;i++){
          const free=pennant?uv.getX(i):1-uv.getY(i);
          const wave=t*3.4+phase-free*5+uv.getX(i)*.45;
          pos.setZ(i,free*(.19*Math.sin(wave)+.05*Math.sin(2*wave)));
          pos.setY(i,rest[3*i+1]+free*.04*Math.cos(wave));
        }
        pos.needsUpdate=true;geo.computeVertexNormals();
      });
    }
  }
  const facilities = [
    {route:"hero", group:tavern, height:4.8},
    {route:"shop", group:jewels, height:5.1},
    {route:"tech", group:arsenal, height:6.05},
  ].filter(({route})=>!document.querySelector<HTMLElement>('[data-town-route="'+route+'"]')!.hidden).map(({route,group,height})=>{
    extractWindProps(group);
    const model=seasonBatch(batch(group),"roof",weights);
    model.children[0].name=route;
    scene.add(model);
    return {model, anchor: new T.Vector3(group.position.x,height,group.position.z),
      button:document.querySelector<HTMLButtonElement>('[data-town-route="'+route+'"]')!};
  });
  // A separate northern compound, with galleries framing the raised main hall.
  lane(0,-16.9,13.4,10.8);
  const hall=house(0,-20.0,6.8,3.22,true);
  box(hall,"#8f5c37",0,2.98,2.85/2+.12,1.55,.52,.16);
  hall.scale.set(1.38,1.22,1.17);hall.position.y=1.48;env.add(hall);
  box(env,"#c0ad8e",0,.78,-20.0,10,1.50,4.65);
  for(let i=0;i<10;i++)box(env,i%2?"#d9c8a9":"#d3c2a2",0,.12+i*.073,-14.6-i*.35,4.45,.18+i*.146,.38);
  box(hall,"#a55940",0,4.36,0,4.29,1.12,1.88);
  for(const side of [-1,1]){
    for(const x of [-2.68,-1.63,1.63,2.68]){
      cyl(hall,vermilion,x,1.48,side*1.89,.105,.14,2.36,10);
      cyl(hall,"#b8aa91",x,.37,side*1.89,.21,.25,.22,8);
      box(hall,"#bd8657",x,2.76,side*1.89,.50,.18,.43);
    }
    box(hall,"#ad754a",0,2.94,side*1.89,6.12,.16,.27);
    box(hall,wood,0,4.45,side*.96,3.9,.59,.085);
    for(const x of [-1.68,-1.12,-.56,0,.56,1.12,1.68])
      box(hall,vermilion,x,4.45,side*1.02,.10,.75,.10);
  }
  roof(hall,5.50,2.88,4.92,1.27,roofColors);
  // An open stair keeps the palace threshold visible from the marketplace.
  for(const side of [-1,1]){
    box(env,stone,side*6.45,.91,-17,.48,1.80,10.9);
    box(env,stone,side*4.28,.91,-11.6,4.5,1.80,.56);
    box(env,"#7c8275",side*4.28,1.84,-11.6,4.56,.16,.67);
    const gallery=house(side*4.98,-17.55,4.5,1.6);
    gallery.scale.z=.68;
    gallery.rotation.y=-side*Math.PI/2;env.add(gallery);
    for(const z of [-21.85,-13.42]){
      const lookout=house(side*5.04,z,1.52,1.71);lookout.scale.setScalar(.85);env.add(lookout);
    }
  }

  env.add(roadsideInn(),grainDepot());
  buildingSign(scene,"粮 仓","granary-sign",16.5,1.98,-14.65);
  // Keep the west-bank cottages between the battered wall and the canal.
  for(const [x,z,w,h,yaw] of [
    [-19.85,-16,3.2,1.85,1.53],[-19.45,-8.8,3.8,2.17,1.40],
    [-19.95,3.15,3.3,2.05,Math.PI/2],[-19.78,13.3,2.67,1.80,1.50]
  ]){
    const home=house(x,z,w,h);home.rotation.y=yaw;env.add(home);
  }
  // Shopfronts cluster around the square, with working yards on the outer streets.
  for(const [x,z,w,h,yaw,stock] of [
    [-15.14,12.36,2.4,1.50,.22],[-8,0,2.92,1.80,Math.PI/2,"wine"],
    [-3.2,-.9,2.08,1.65,.18],[4.8,-8.1,3.13,2.1,-.08,"wares"],[8.85,-4.4,2.15,2.0,-.28],
    [-4.10,8.1,2.5,1.82,.18,"cloth"],[4.5,14.4,2.48,1.95,1.18],[-5.3,19.5,2.85,1.76,.06],
    [6.15,19.7,2.38,1.64,-.06],
    [20.0,4.6,2.22,1.56,.20],[20.2,15.3,2.3,1.61,-.09]
  ] as const){
    const home=house(x,z,w,h);home.rotation.y=yaw;env.add(home);
    if(w>=3){
      if(stock!=="wares"){
        const wing=house(w*.53,.28,1.46,h*.77);
        home.add(wing);
      }
      box(home,"#bd9e74",-.24,.24,1.56,1.95,.22,.85);
    }
    if(stock==="wine"){
      wineDisplay(home);
    }else if(stock){
      shopAwning(home,w*.88,stock==="cloth"?"#537b93":"#729889",true);
      box(home,dark,0,.84,1.03,w*.78,1.02,.08);
      box(home,"#ab7952",0,.54,1.56,w*.89,.65,.70);
      if(stock!=="wares"){
        clothDisplay(home);
      }else for(let i=0;i<6;i++){
        const px=(i-2.5)*w*.13;
        cyl(home,i%2?"#ba8753":"#7e9b8d",px,1.0,1.57,.08,.13,.25,7);
      }
    }
  }
  // The watch drum stands under the projecting gable of the eastern market row.
  const drum = new T.Group();drum.position.set(9.12,0,-2.51);env.add(drum);
  for(const x of [-.50,.50]){
    beam(drum,wood,[x-.19,.14,0],[x+.07,1.24,0],.12);
    beam(drum,wood,[x+.18,.14,.38],[x,1.21,.04],.11);
  }
  cyl(drum,"#9b513b",0,1.20,.05,.54,.54,.63,18).rotation.x=Math.PI/2;
  cyl(drum,"#d9be8b",0,1.20,.39,.49,.49,.05,18).rotation.x=Math.PI/2;
  const booths = [
    [-2.5,-4.6,"#cf7350",0],[1.2,-4.5,"#cba34d",1],[4.3,-4.2,"#638f96",2],
    [-4.35,2.9,"#739472",1],[-4.3,5.4,"#c78a4e",0],[4.6,.6,"#aa6447",2],
    [3.9,3.15,"#974e42",4],[1.85,8.2,"#568986",5],[-8.2,-3.0,"#7c9d86",3]
  ] as const;
  for(const [x,z,color,goods] of booths)env.add(stall(x,z,color,goods));
  marketLanternLine(env,[-3.6,-1.1],[4.8,-1.1]);
  marketLanternLine(env,[-3.8,5.7],[4.15,5.7]);

  const treeSites: {x:number; y:number; z:number; size:number; kind:"spire"|"broadleaf"|"blossom"}[]=[];
  function plantTree(x:number,z:number,size:number,kind:typeof treeSites[number]["kind"] =
    Math.sin(x*14+z*9)>.32 ? "spire" : "broadleaf",y=0){
    if(intakeBanks.some(p=>Math.hypot(p.x-x,p.z-z)<2.35))return;
    treeSites.push({x,y,z,size,kind});
  }
  for(const z of [-14,-2.3,2.4,9.2,18.1])plantTree(canalX(z)-canalWidth(z)-.84,z,.88+.16*Math.sin(z));
  for(const [x,z,scale] of [[-21,-18,1.1],[-17,-18.8,.8],[-8.6,-17.5,.8],
    [-21.4,-6,.75],[-18.4,1.1,1],[-16.5,5.8,.77],[-7.7,9.6,.74],
    [8.8,-18,1.0],[13,-13,.85],[18.8,-11,.80],[20.7,-3,.85],
    [11.9,2.2,.77],[18.6,9.8,.76],[9.35,17.9,.80],[-13.9,19.8,.78]]){
    plantTree(x,z,scale);
  }
  plantTree(-8.55,-16.45,1.05,"blossom");
  plantTree(7.75,-15.7,1.05,"blossom");
  for(const [x,z] of [[-21,-20],[-18.4,-12.1],[-19,-1],[-19.15,10.24],[-19.6,19.5],[-7,11.8],
    [8.7,11.6],[12,-18.8],[18.8,-13],[12.5,-9],[20.9,-8.4],[13.2,-.6],[20,1.7],[12.6,13],[10,20.3]]){
    plantTree(x,z,.80+.24*Math.abs(Math.sin(x*z)));
  }

  const shrubBeds=[[-20,-13.6],[-19,5.6],[-7.8,-9.8],[17.6,-12.9],[13.5,-7.8],
    [17.1,-1.1],[18,6.8],[12.8,10],[8,16.6],[-6.7,17.8],[-15.4,17.4]];
  // Narrow quays follow the bends. Mooring stairs descend to the water at the docks.
  for(let z=-19.5;z<20.5;z+=.75){
    for(const side of [-1,1]){
      const edge=canalX(z)+side*(canalWidth(z)+.51);
      const next=canalX(z+.75)+side*(canalWidth(z+.75)+.51);
      const stonework=box(env,"#c3b496",(edge+next)/2,.15,z+.375,1.0,.09,Math.hypot(next-edge,.75)+.02);
      stonework.rotation.y=Math.atan2(next-edge,.75);
    }
  }
  lane(-17.5,3,1.18,31.7);
  for (const [x,z] of [[-9.4,-10.5],[18.8,8.1]]) {
    box(env,"#ac855a",x,.50,z,.65,.65,.73);
    for(const d of [-.21,.21])box(env,"#795e43",x+d,.5,z,.055,.67,.75);
  }
  for(const [x,z] of [[-8.55,-6.25],[2.06,-8.65],[10.8,6.8],[-1.8,12.6]]){
    box(env,wood,x-.44,1.79,z,.105,3.4,.105);
    box(env,wood,x,3.42,z,1,.09,.1);
    const flag=flagCloth(.68,1.24,false,true);
    flag.position.set(x,3.39,z+.08);env.add(flag);
  }
  // Benches, a tea table and folded cloth fill the shopfronts facing the square.
  for(const [x,z] of [[6.2,8.7],[8.1,8.15],[-5.8,-5.8]]){
    cyl(env,wood,x,.44,z,.11,.17,.62);
    cyl(env,"#aa8052",x,.78,z,.47,.46,.10);
    cyl(env,"#a3805e",x,.90,z,.09,.12,.19);
    for(const side of [-1,1])box(env,wood,x+side*.62,.37,z,.28,.44,.55);
  }
  for(const [x,z] of [[-20.2,16.5],[15.7,-11.6],[14.8,3.55]]){
    for(const dx of [-1.04,0,1.04])box(env,wood,x+dx,.46,z,.14,.78,.14);
    for(const y of [.36,.66])box(env,"#ad895e",x,y,z,2.18,.10,.12);
  }

  // A village school faces the paved reading court and the southeast street.
  const school=courtyardSchool();
  env.add(school);
  lane(15,17.85,6.55,3.72);
  buildingSign(scene,"私 塾","school-sign",15,2.12,15.24);
  const schoolPeople=new T.Group();
  const tutor=civilian("#485c64",false,1,true);
  tutor.position.set(15,.15,16.02);
  cyl(tutor,"#364246",0,1.10,-.015,.12,.16,.14,8);
  beam(tutor,"#485c64",[-.17,.69,.015],[-.21,.64,.22],.11);
  rock(tutor,"#bc8968",-.21,.65,.22,.06,.06,.06);
  const reader=box(tutor,"#e5cf9e",-.19,.72,.24,.28,.032,.20);
  reader.rotation.x=-.48;
  const gesture=new T.Group();gesture.position.set(.16,.69,.015);
  beam(gesture,"#485c64",[0,0,0],[.085,-.08,.18],.11);
  rock(gesture,"#bc8968",.085,-.066,.21,.056,.059,.066);
  beam(gesture,"#ac895f",[.085,-.066,.21],[.14,.14,.46],.026);
  tutor.add(gesture);schoolPeople.add(tutor);
  const pupils:T.Group[]=[];
  const pupilCoats=["#84956d","#a8654d","#667f97","#ab8559"];
  for(const x of [14.22,16.03]){
    for(const z of [16.9,18.2]){
      const pupil=civilian(pupilCoats[pupils.length],false,pupils.length,false,true);
      pupil.scale.setScalar(.64+.02*pupils.length);
      pupil.position.set(x,.32,z+.51);
      pupil.rotation.y=Math.PI+Math.atan2(x-15,z+.51-16.02);
      schoolPeople.add(pupil);pupils.push(pupil);
      box(env,wood,x,.53,z,1.42,.12,.65);
      for(const dx of [-.51,.51])box(env,wood,x+dx,.27,z,.13,.47,.49);
      box(env,"#b99062",x,.24,z+.51,1.12,.16,.27);
      const book=box(env,"#e9d5ab",x-.13,.61,z,.45,.045,.31);
      book.rotation.y=.11;
      box(env,"#677b7a",x-.14,.638,z,.43,.012,.29).rotation.y=.11;
      box(env,"#454743",x+.39,.616,z-.06,.15,.05,.11);
    }
  }
  const cart=new T.Group();cart.position.set(18.6,0,10.9);cart.rotation.y=1.24;env.add(cart);
  box(cart,wood,0,.58,0,1.09,.14,1.80);
  for(const side of [-1,1]){
    const wheel=cyl(cart,dark,side*.59,.47,0,.44,.44,.11,12);wheel.rotation.z=Math.PI/2;
    const hub=cyl(cart,"#b28c58",side*.66,.47,0,.18,.18,.13,8);hub.rotation.z=Math.PI/2;
    box(cart,"#a68355",side*.5,.82,0,.09,.44,1.80);
    beam(cart,wood,[side*.44,.60,.64],[side*.34,.33,2.03],.095);
  }
  for(const dz of [-.52,.04,.57])rock(cart,"#b99a63",0,.86,dz,.44,.26,.36);
  const millZ=-14.1, millX=canalX(millZ)+canalWidth(millZ)+1.35;
  const mill=house(millX,millZ,2.55,1.64);env.add(mill);
  const wheel=new T.Group();
  cyl(wheel,dark,0,0,0,.16,.16,1.25).rotation.x=Math.PI/2;
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6,b=(i+1)*Math.PI/6;
    const x=Math.cos(a),y=Math.sin(a);
    for(const z of [-.31,.31]){
      beam(wheel,wood,[x,y,z],[Math.cos(b),Math.sin(b),z],.11);
      if(i%2===0)beam(wheel,dark,[0,0,z],[x,y,z],.083);
    }
    box(wheel,"#ad8157",x,y,0,.24,.10,.81).rotation.z=a;
  }
  wheel.scale.setScalar(1.24);
  const millWheel=batch(wheel);
  // Run the paddles alongside the bank, just outside the overhanging eaves.
  const wheelYaw=76*Math.PI/180, wheelX=millX-2.55, wheelZ=millZ+.69;
  millWheel.position.set(wheelX,1.38,wheelZ);
  millWheel.rotation.y=wheelYaw;
  scene.add(millWheel);
  const axleLength=(millX-1.26-wheelX)/Math.sin(wheelYaw);
  beam(env,dark,[wheelX,1.38,wheelZ],[millX-1.26,1.38,wheelZ+axleLength*Math.cos(wheelYaw)],.18);
  const walking=new TownWalking(residentSurface);
  const bounds=new T.Box3();
  function blockBuilding(root:T.Object3D){
    root.updateMatrixWorld(true);
    root.traverse(part=>{
      if(!(part instanceof T.Mesh))return;
      bounds.setFromObject(part);
      if(bounds.max.y>.32 && bounds.min.y<1.52)
        walking.block(bounds.min.x,bounds.min.z,bounds.max.x,bounds.max.z);
    });
  }
  for(const root of [env,tavern,jewels,arsenal])blockBuilding(root);
  const waterClock=addRiver(env,scene,nightAmount,weights);
  const swim=addTownFish(scene,mountainRiverX,canalX);
  const mountains=makeTownMountains(nightAmount,waterClock,weights);
  scene.add(mountains.group);
  for(const {x,y,z,size,kind} of mountainTreeSites()){
    if(onSummitWalk(x,z,.90) || woodcutters.some(w=>Math.hypot(x-w.x,z-w.z)<1.9)
      || Math.hypot(x-logPile.x,z-logPile.z)<1.8)continue;
    const onSpur=x>-16 && x<15.1 && z< -25 && z> -42.5;
    plantTree(x,z,size,kind,onSpur?Math.max(y,mountains.groundAt(x,z)):y);
  }
  scene.add(seasonBatch(batch(makeMountainTower()),"roof",weights));
  const cottages = new T.Group();
  for(const [x,z,w,h,angle] of [[-46.4,12.4,2.72,1.68,-.24],[-44.3,22.0,2.64,1.56,.20],
    [-28.75,-14.85,2.44,1.55,.18],[31.5,17.9,2.70,1.63,.23],[43.95,5.4,2.65,1.47,-.2],
    [50.5,-2.4,2.52,1.44,.25],[50,28.75,2.60,1.55,-.08]]){
    const cottage=house(x,z,w,h);
    cottage.rotation.y=angle; cottages.add(cottage);blockBuilding(cottage);
  }
  for(const [z,s,offset,angle] of [[-28.2,-1,1.83,.18],[-19.15,1,1.62,-.22],[-2.4,-1,1.58,.38],[27.4,-1,1.60,.10]]){
    const x=mountainRiverX(z)+s*(mountainRiverHalf(z)+offset);
    cottages.add(riversidePavilion(x,mountains.groundAt(x,z),z,angle,.79));
  }
  cottages.add(riversidePavilion(summitPavilion.x,summitPavilion.y,summitPavilion.z,-Math.PI/2,.79));
  const trailGate=new T.Group();trailGate.position.set(summitArch.x,summitArch.y,summitArch.z);
  trailGate.rotation.y=-.76;
  for(const side of [-1,1]){
    box(trailGate,"#b3ad99",side*1.01,.12,0,.37,.24,.38);
    box(trailGate,vermilion,side*1.01,1.04,0,.19,1.70,.19);
    box(trailGate,wood,side*1.01,1.79,0,.44,.15,.31);
  }
  box(trailGate,vermilion,0,1.96,0,2.57,.25,.29);
  roof(trailGate,2.99,1.33,2.06,.47,roofColors);
  cottages.add(trailGate);
  const lookout=riversidePavilion(westLookout.x,mountains.groundAt(westLookout.x,westLookout.z)+.12,westLookout.z,.14,.71);
  box(lookout,"#9d9680",0,-.24,0,2.80,.47,2.56);
  cottages.add(lookout);
  for(const [x,z,scale] of [[16.3,-35.73,.77],[-20.1,32.0,.82],[23.18,32.95,.72]]){
    cottages.add(riversidePavilion(x,mountains.groundAt(x,z),z,-.10,scale));
  }
  for(const [x,z,scale] of [[-45,-28.4,1.45],[-28.1,-21.2,1.23],[-43.7,24.3,1.32],[-25.4,26.6,1.35],
    [-7.8,25.22,1.13],[7.7,25.35,1.11],[21.5,25.35,1.23],[34.05,22.0,1.19],[36.1,-18.3,1.23],
    [-20.9,-37.4,1.13],[-12,-40.23,.94],[-6.76,-38.58,1.03],[4.65,-34.72,1.11],[39.9,1.85,1.17]]){
    if(!onSummitWalk(x,z,.97))plantTree(x,z,scale,"blossom",mountains.groundAt(x,z));
  }
  // Small groves on the dry inner bank, with an open approach to the east gate.
  for(const [z,offset,size,kind] of [
    [-16.9,-.08,.88,"broadleaf"],[-13.2,.14,.71,"spire"],[11.4,.14,.90,"broadleaf"],
  ] as const){
    const bankEdge=eastMoatX(z)-mountainRiverHalf(z)*.70;
    const x=(wallSpan+1.15+bankEdge)/2+offset;
    plantTree(x,z,size,kind,mountains.groundAt(x,z));
  }
  for(const {x,z} of treeSites)walking.block(x-.18,z-.18,x+.18,z+.18);
  mountains.group.add(seasonBatch(batch(cottages),"roof",weights));
  scene.add(seasonWeather(treeSites,weights,nightAmount,mountains.groundAt));
  const daylightPeople=new T.Group();
  daylightPeople.name="town-daylight-people";scene.add(daylightPeople);
  daylightPeople.add(schoolPeople);
  const fishFromBank=addAnglers(daylightPeople,walking);
  const chopWood=makeWoodlot(daylightPeople,scene,walking);
  const workers = ([
    [-45.45,14.1,"#a7614e",.6],[-43.6,16.25,"#72835c",-.95],[-46.2,22.4,"#ad894f",.1],
    [-30.2,9.48,"#647c72",2.0],[-27.9,19.9,"#a78655",.35],[-20.45,32.75,"#9e5945",1.2],
    [42.95,-8.1,"#99694d",2.3],[47.85,-7.4,"#6b827a",-1.4],[50.4,-4.0,"#a7614e",.3]
  ] as const).map(([x,z,color,angle],i)=>{
    const person=civilian(color,i!==2,i);
    walking.block(x-.20,z-.20,x+.20,z+.20);
    person.position.set(x,.12,z);
    person.rotation.y=angle;
    daylightPeople.add(person);
    return person;
  });
  const birds=harborBirds(13,7,.23);
  birds.model.position.set(-2,9,2);
  const ridgeBirds=harborBirds(8.6,3.2,.20,2);
  ridgeBirds.model.name="mountain-flight";ridgeBirds.model.position.set(-19,15.5,-34);
  const riverBirds=harborBirds(3.6,7.8,.26,2);
  riverBirds.model.name="west-bank-flight";riverBirds.model.position.set(-39,5.8,6);
  scene.add(birds.model,ridgeBirds.model,riverBirds.model);
  const cargoBoat=riverBoat(true);scene.add(cargoBoat);
  let voyage=-.83;
  for(const z of [7.6,12.0]){
    const boat=riverBoat(false);boat.position.set(canalX(z)+canalWidth(z)-.72,.33,z);
    boat.rotation.y=-1.32;scene.add(boat);
  }
  const outerBridgeEnd=southBridge.z+southBridge.halfSpan;
  const entranceEnd=34.3;
  for(const [from,to] of [[23.5,southBridge.z-southBridge.halfSpan],[outerBridgeEnd,entranceEnd]]){
    box(env,"#b5a58a",0,.065,(from+to)/2,4.95,.13,to-from);
    lane(0,(from+to)/2,4.53,to-from);
  }
  for(const s of [-1,1]){
    env.add(stoneLion(s*3.13,25.35,s));
    for(const z of [25.18,32.03]){
      const x=s*2.63;
      box(env,"#a99a7f",x,.24,z,.44,.43,.44);
      box(env,vermilion,x,1.4,z,.13,2.72,.13);
      beam(env,wood,[x,2.68,z],[x-s*.43,2.68,z],.073);
      lantern(env,x-s*.43,2.67,z);
    }
  }
  // The west gate opens onto the bridge approach. Join the paved lane to the
  // existing bank-side trail and support the exposed stones beyond the wall.
  const quayStreetX=-17.5,westLaneWidth=2.04;
  lane((westRoadJunctionX+quayStreetX)/2,westGateZ,quayStreetX-westRoadJunctionX,westLaneWidth);
  const apronLength=-wallSpan-westRoadJunctionX;
  box(env,"#a69c83",westRoadJunctionX+apronLength/2,.061,westGateZ,
    apronLength,.144,westLaneWidth-.02);
  // The east gate leads straight onto the valley floor.
  const eastPavingEnd=eastBridge.x-eastBridge.halfSpan;
  lane((19.4+eastPavingEnd)/2,eastGateZ,eastPavingEnd-19.4,2.18);
  const paving=stonePaving(streets);
  paving.name="town-street-paving";
  const southSpan=southGateBridge(paving.material),eastSpan=gateBridge(eastBridge);
  southSpan.name="south-gate-moat-bridge";eastSpan.name="east-gate-moat-bridge";
  scene.add(paving,southSpan,eastSpan);
  const updateGateDoors=addCityWalls(env,daylightPeople,scene);
  const portal = new T.Group();
  portal.name="south-gate-portal";
  portal.position.set(southBridge.x,.22,wallSpan+1.82);
  portal.scale.setScalar(1.25);
  portal.renderOrder = 20;
  portal.rotation.x = -Math.PI / 2;
  if(!document.getElementById("town-portal")!.hidden)scene.add(portal);
  const mist=document.createElement("canvas");mist.width=mist.height=96;
  const ink=mist.getContext("2d")!;
  const wash=ink.createRadialGradient(48,48,0,48,48,48);
  wash.addColorStop(0,"rgba(83,211,191,.8)");
  wash.addColorStop(.65,"rgba(69,187,173,.64)");
  wash.addColorStop(.86,"rgba(111,220,202,.76)");
  wash.addColorStop(1,"rgba(72,183,168,0)");
  ink.fillStyle=wash;ink.fillRect(0,0,96,96);
  const mistTexture=new T.CanvasTexture(mist);mistTexture.colorSpace=T.SRGBColorSpace;
  const glow=new T.MeshBasicMaterial({map:mistTexture,transparent:true,depthTest:false,depthWrite:false});
  portal.add(new T.Mesh(new T.PlaneGeometry(1.85,1.85),glow));
  const rim = new T.MeshBasicMaterial({color: "#ffdd8a", transparent:true, depthTest:false, depthWrite:false});
  const arcMaterial = new T.MeshBasicMaterial({color: "#b7fff0", transparent:true, depthTest:false, depthWrite:false});
  portal.add(new T.Mesh(new T.RingGeometry(.9, .95, 64), rim));
  const arcs = new T.Group();
  arcs.renderOrder=21;
  arcs.position.z = .012;
  portal.add(arcs);
  for (let i = 0; i < 4; i++) {
    const arc=new T.Mesh(new T.RingGeometry(.68, .745, 24, 1, i*Math.PI/2, 1.08), arcMaterial);
    arc.renderOrder=22;arcs.add(arc);
  }
  const portalPoint = new T.Vector3();
  const portalButton = document.getElementById("town-portal")!;
  const townPage=document.getElementById("town-page")!;
  let markerZoom=0;
  const loader=new GLTFLoader();
  const shrubsPerBed=6;
  const shrubsReady=loader.loadAsync(new URL("./shrubs/Rounded.glb",import.meta.url).href).then(({scene:model})=>{
    const source=model.children[0] as T.Mesh;
    const shrubs=new T.InstancedMesh(source.geometry,seasonMaterial(source.material as T.MeshStandardMaterial,"grove",weights),shrubBeds.length*shrubsPerBed);
    shrubs.name=source.name;
    shrubs.castShadow=shrubs.receiveShadow=true;
    const placement=new T.Object3D();
    let index=0;
    for(const [x,z] of shrubBeds){
      for(let i=0;i<shrubsPerBed;i++){
        const angle=i*2.39;
        placement.position.set(x+Math.cos(angle)*(.44+i*.17),0,z+Math.sin(angle)*(.34+i*.12));
        placement.rotation.y=x+angle;
        placement.scale.setScalar((.73+.14*Math.sin(z+angle)) * (2 / 3));
        placement.updateMatrix();
        shrubs.setMatrixAt(index++,placement.matrix);
      }
    }
    scene.add(shrubs);
  }).catch(error=>console.error("Town shrub model could not be loaded",error));
  const treesReady=Promise.all([
    loader.loadAsync(new URL("./trees/Broadleaf.glb",import.meta.url).href),
    loader.loadAsync(new URL("./trees/Spire.glb",import.meta.url).href),
    loader.loadAsync(new URL("./trees/Blossom.glb",import.meta.url).href)
  ]).then(([broadleaf,spire,blossom])=>{
    const models={broadleaf,spire,blossom};
    const canopyTints=[new T.Color(1,1,1),new T.Color(.33,.57,.81),new T.Color(1.19,1.35,1.38)];
    for(const kind of ["broadleaf","spire","blossom"] as const){
      const sitesOfKind=treeSites.filter(site=>site.kind===kind);
      const source=batch(models[kind].scene).children[0] as T.Mesh;
      const palettes=kind==="blossom" ? canopyTints.slice(0,1) : canopyTints;
      palettes.forEach((tint,tone)=>{
        const sites=sitesOfKind.filter((_,i)=>i%palettes.length===tone);
        const geometry=tone===0 ? source.geometry : source.geometry.clone();
        if(tone!==0){
          const colors=geometry.getAttribute("color");
          for(let i=0;i<colors.count;i++){
            const r=colors.getX(i),g=colors.getY(i);
            // Leaf pigments have a stronger green channel than the chestnut bark.
            if(g>r)colors.setXYZ(i,r*tint.r,g*tint.g,colors.getZ(i)*tint.b);
          }
        }
        const trees=new T.InstancedMesh(geometry,seasonMaterial(source.material as T.MeshStandardMaterial,kind,weights),sites.length);
        trees.castShadow=trees.receiveShadow=true;
        trees.instanceMatrix.setUsage(T.DynamicDrawUsage);
        const pose=new T.Object3D();
        const windAxis=new T.Vector3(.4,0,1).normalize();
        const tilt=new T.Quaternion();
        const update=(time:number)=>{
          sites.forEach(({x,y,z,size},index)=>{
            const phase=.27*x+.19*z;
            const angle=.024*Math.sin(1.35*time+phase)+.006*Math.sin(.78*time+phase*.6);
            pose.position.set(x,y,z);
            pose.rotation.set(0,x*14+z*9,0);
            pose.quaternion.premultiply(tilt.setFromAxisAngle(windAxis,angle));
            pose.scale.setScalar(size * (kind === "spire" ? .95 * (2 / 3) : .83));
            pose.updateMatrix();
            trees.setMatrixAt(index,pose.matrix);
          });
          trees.instanceMatrix.needsUpdate=true;
        };
        update(0);
        scene.add(trees);
        windUpdates.push(update);
      });
    }
  }).catch(error=>console.error("Town tree models could not be loaded",error));
  extractWindProps(env);
  scene.add(seasonBatch(batch(env),"roof",weights));
  const unlitPaper=new T.Color(dark);
  const paperMaterial=new T.MeshStandardMaterial({color:unlitPaper,emissive:"#e8bc81",roughness:.96});
  const paper=new T.InstancedMesh(new T.PlaneGeometry(1,1),paperMaterial,windowFrames.length);
  paper.receiveShadow=true;
  // Project a soft fan from each window sill onto the ground in front of its facade.
  const spillCanvas=document.createElement("canvas");spillCanvas.width=96;spillCanvas.height=128;
  const spillBrush=spillCanvas.getContext("2d")!;
  const pixels=spillBrush.createImageData(96,128);
  for(let y=0;y<128;y++)for(let x=0;x<96;x++){
    const depth=y/127,across=Math.abs((x-47.5)/48);
    const edge=Math.max(0,1-(across/(.31+.68*depth))**2);
    const alpha=edge*edge*(1-depth)**1.45*Math.min(1,depth*22);
    const i=(y*96+x)*4;
    pixels.data.set([255,199,134,Math.round(255*alpha)],i);
  }
  spillBrush.putImageData(pixels,0,0);
  const spillTexture=new T.CanvasTexture(spillCanvas);spillTexture.colorSpace=T.SRGBColorSpace;
  const spills=new T.InstancedMesh(poolGeometry,new T.MeshBasicMaterial({map:spillTexture,
    transparent:true,depthWrite:false,blending:T.AdditiveBlending}),windowFrames.length);
  const projection=new T.Object3D();
  windowFrames.forEach((frame,i)=>{
    const outward=new T.Vector3(0,0,1).transformDirection(frame);
    const position=new T.Vector3().setFromMatrixPosition(frame);
    const length=2.2+.36*position.y;
    projection.position.copy(position).addScaledVector(outward,length*.5);
    projection.position.y=.235;
    projection.rotation.order="YXZ";
    projection.rotation.set(-Math.PI/2,Math.atan2(outward.x,outward.z),0);
    projection.scale.set(2.15,length,1);projection.updateMatrix();
    spills.setMatrixAt(i,projection.matrix);
    paper.setMatrixAt(i,frame);
  });
  scene.add(paper);
  nightLights.add(spills);
  const shade=new T.SphereGeometry(1,10,8);
  for(const [x,z] of booths){
    const shadeMesh=new T.Mesh(shade,litSilk);
    shadeMesh.position.set(x-.79,1.57,z+.67);shadeMesh.scale.set(.12,.17,.12);
    nightLights.add(shadeMesh);
    beam(nightLights,wood,[x-.79,1.74,z+.67],[x-.79,1.99,z+.67],.025);
    const lamp=new T.Sprite(haloMaterial);lamp.position.set(x-.79,1.57,z+.67);
    lamp.scale.setScalar(.94);nightLights.add(lamp);lightPool(x,z+.96,4.7);
  }
  // Window light from the southwest homes falls on the lane below the trees.
  lightPool(-17.6,10.2,3.8);
  // Facade lamps sit below their eaves and illuminate only the adjacent lane.
  // The elevated lights serve the open square, palace stairs and main gate.
  for(const [x,y,z,power,range] of [
    [-3,3.8,-3,26,13],[4,3.8,4,30,13],[-4,3.8,7,20,13],[0,3.8,-15.8,23,13],
    [0,3.8,22,28,13],[17,3.8,-12.5,26,13],
    [-17.65,1.12,-8.55,5,4.2],[16,1.65,-2.05,9,5.4],[15.9,1.18,10.4,6,4.6]
  ]){
    const flame=new T.PointLight(0xffbb70,power,range,2);flame.position.set(x,y,z);nightLights.add(flame);
  }
  const shirts=["#587f76","#a7614e","#6e7793","#ad894f","#7f9161","#a37484"];
  const models=shirts.map((c,i)=>civilian(c,i%2===0,i));
  for(const [i,[x,z]] of booths.entries()){
    const vendor=models[i%models.length].clone();const cell=walking.nearest(x,z-1.15);
    vendor.position.set(walking.x(cell),.16,walking.z(cell));scene.add(vendor);
    walking.block(vendor.position.x-.26,vendor.position.z-.26,vendor.position.x+.26,vendor.position.z+.26);
  }
  const routes=[
    [[-1.4,-10.6],[-1.4,-6.1],[2.85,-6.1],[2.85,-2.3],[2.05,-1.8],[2.05,4.9],[-2.05,5],[-2.05,-2.2],[-1.4,-10.6]],
    [[0,20.8],[0,11.6],[-1.55,9.9],[-1.55,5.9],[1.45,5.8],[1.45,10.4],[.46,12],[.46,20.8],[0,20.8]],
    [[-17.5,-4.7],[-7.2,-4.7],[-6.55,-4.7],[-6.55,6.6],[-8,9.4],[-8,15.1],[-19,15.1],[-17.5,15.1],[-17.5,8.1],[-17.5,-4.7]],
    [[10.8,-10.6],[19.4,-10.6],[19.4,.2],[10.8,.2],[10.8,10.6],[18.5,10.6],[10.8,10.6],[10.8,-10.6]],
    [[-1.2,-2.45],[6.5,-2.45],[6.5,-.65],[5.95,1.9],[5.95,4.1],[2.2,5.1],[-1.2,5.1],[-1.2,-2.45]]
  ];
  const excursions=[
    [[-17.5,8.1],[-28.8,8.2],[-39,8.2],[-46.5,9.77],[-45.9,19.3],[-38,8.2],[-17.5,8.1]],
    [[-17.5,15.1],[-29.4,14.6],[-29,21.3],[-29.2,8.2],[-27.9,-7],[-17.5,8.1],[-17.5,15.1]],
    [[19.4,.2],[27.55,.2],[35.4,6.9],[34.1,20.8],[44,20.7],[34.5,1.2],[19.4,.2]],
    [[10.8,.2],[27.55,.2],[39.2,3.6],[45.8,-8.2],[39.2,3.6],[34.5,1.2],[10.8,.2]],
    [[-8.7,-10.2],[summitDoorX,-23.4],[-7.54,-29.37],[.02,-32.0],[3.96,-36.6],[-4.65,-40.1],[-7.54,-29.37],[-8.7,-10.2]]
  ];
  walking.keepConnected(0,12);
  const insideWalls=(cell:number)=>Math.abs(walking.x(cell))<wallSpan-1 && Math.abs(walking.z(cell))<wallSpan-1;
  const carrierPack=new T.Group();
  const wovenBasket=anglersCreel();
  wovenBasket.scale.set(.87,1.08,.72);
  wovenBasket.position.set(0,.36,-.25);
  carrierPack.add(wovenBasket);
  for(const side of [-1,1]){
    const x=side*.13;
    beam(carrierPack,"#88683f",[x,.77,-.21],[x,.78,.035],.033);
    beam(carrierPack,"#88683f",[x,.78,.035],[x,.63,.135],.033);
    beam(carrierPack,"#88683f",[x,.63,.135],[side*.20,.46,-.12],.033);
    beam(carrierPack,"#88683f",[side*.20,.46,-.12],[x,.46,-.22],.033);
  }
  const packModel=batch(carrierPack);
  const walkers=Array.from({length:50},(_,i)=>{
    const model=models[i%models.length].clone();
    if(i<40 && i%7===2)model.children[0].add(packModel.clone());
    const outdoors=i<40 && i%10>=6;
    (outdoors?daylightPeople:i<40?scene:nightLights).add(model);
    const region=(Math.floor(i/10)+i%10-6)%excursions.length;
    const route=(outdoors?excursions[region]:routes[i%routes.length]).slice();
    model.name=outdoors?"town-traveller":"town-resident";
    if(i%2)route.reverse();
    const index=i%(route.length-1), a=route[index], b=route[index+1], t=(i*.37)%1;
    const cell=outdoors?walking.spawn(a[0],a[1]):walking.spawn(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);
    const goals=route.slice(0,-1).map(([x,z])=>walking.nearest(x,z));
    model.position.set(walking.x(cell),walking.height(cell),walking.z(cell));
    const active=i<40;
    if(!active)walking.release(cell);
    return {model,goals,active,allowed:outdoors?undefined:insideWalls,index:(index+1)%goals.length,cell,next:cell,path:[] as number[],previous:-1,plans:i,yielding:false,wait:0,speed:.77+(i%4)*.11,phase:i*1.7};
  });
  const nightButton=document.querySelector<HTMLButtonElement>("#town-night")!;
  const mapElement=document.getElementById("map")!;
  const daySilk=lanternBodies[0].material, silkColor=litSilk.color.clone();
  for(const body of lanternBodies)body.material=litSilk;
  const fades=new Map<T.Material,T.Material>();
  const pointLights:{light:T.PointLight,power:number}[]=[];
  nightLights.traverse(object=>{
    if(object instanceof T.PointLight)pointLights.push({light:object,power:object.intensity});
    if(!(object instanceof T.Mesh) || object.material.transparent)return;
    // The daytime characters and fittings also use these source materials.
    const source:T.Material=object.material;
    let fade=fades.get(source);
    if(!fade){fade=source.clone();fade.transparent=true;fades.set(source,fade);}
    object.material=fade;
  });
  const daySky=sky.color.clone(),dayGround=sky.groundColor.clone(),daySun=sun.color.clone();
  const blueSky=new T.Color(0xabc7ed),blueGround=new T.Color(0x5a5665),moon=new T.Color(0xadc6ea);
  const amber=new T.Color(0xffab72);
  let target=0;
  try { target=Number(localStorage.getItem("frontier.town.night")==="1"); } catch {}
  let progress=target,from=target,started=0;
  function reflectChoice(){
    mapElement.classList.toggle("town-night",Boolean(target));
    nightButton.setAttribute("aria-pressed",String(Boolean(target)));
    nightButton.title=target?"切换至白天":"切换至夜晚";
  }
  function paintTime(t:number){
    const lamps=T.MathUtils.smoothstep(t,.20,.92);
    nightAmount.value=t;nightLights.visible=lamps>0;
    daylightPeople.visible=t<.65;
    updateGateDoors(t);
    paperMaterial.color.copy(unlitPaper).multiplyScalar(1-lamps);
    paperMaterial.emissiveIntensity=lamps;
    rim.opacity=1-.45*t;
    arcMaterial.opacity=.95-.27*t;
    sky.color.lerpColors(daySky,blueSky,t);sky.groundColor.lerpColors(dayGround,blueGround,t);
    sky.intensity=T.MathUtils.lerp(1.58,.78,t);
    sun.color.lerpColors(daySun,moon,t).lerp(amber,.55*Math.sin(Math.PI*t));
    sun.intensity=T.MathUtils.lerp(3.48,.74,t);
    for(const {light,power} of pointLights)light.intensity=power*lamps;
    for(const material of fades.values())material.opacity=lamps;
    litSilk.color.lerpColors(daySilk.color,silkColor,lamps);litSilk.emissiveIntensity=lamps;
    for(const halo of halos)halo.visible=lamps>0;
    haloMaterial.opacity=.60*lamps;poolMaterial.opacity=.27*lamps;spills.material.opacity=.23*lamps;
    mapElement.style.setProperty("--town-dusk",(t*100).toFixed(2)+"%");
  }
  function advanceTime(now:number){
    if(progress===target)return;
    const duration=700*Math.abs(target-from);
    const fraction=T.MathUtils.smoothstep(now-started,0,duration);
    progress=T.MathUtils.lerp(from,target,fraction);
    paintTime(progress);
  }
  reflectChoice();paintTime(progress);
  nightButton.onclick=()=>{
    const now=performance.now();advanceTime(now);
    from=progress;started=now;target=1-target;reflectChoice();
    try { localStorage.setItem("frontier.town.night",String(target)); } catch {}
  };
  const fields=scene.getObjectsByProperty("name","town-crop-beds");
  function moveResidents(dt:number){
    for(const w of walkers){
      const p=w.model.position;
      if(!w.model.parent!.visible){
        if(w.active){
          walking.release(w.cell);walking.release(w.next);w.active=false;
        }
        continue;
      }
      if(!w.active){
        w.cell=walking.spawn(p.x,p.z);w.next=w.cell;w.active=true;w.wait=0;w.path.length=0;w.previous=-1;w.yielding=false;
        p.set(walking.x(w.cell),walking.height(w.cell),walking.z(w.cell));
      }
      if(w.cell===w.next){
        if(w.cell===w.goals[w.index])w.index=(w.index+1)%w.goals.length;
        w.wait-=dt;
        if(w.wait<=0){
          if(!w.path.length){
            w.plans++;
            w.path=walking.plan(w.cell,w.goals[w.index],w.previous,Math.imul(w.plans,2654435761)>>>0,w.allowed);
          }
          const target=w.path[w.path.length-1];
          if(target!==undefined && walking.reserve(target)){
            w.next=target;w.path.pop();w.yielding=false;
          }else{
            if(w.yielding)w.path.length=0;
            w.yielding=!w.yielding;
            w.wait=.35+(w.plans%5)*.07;
          }
        }
      }
      const dx=walking.x(w.next)-p.x,dz=walking.z(w.next)-p.z;
      const distance=Math.hypot(dx,dz);
      const stepLength=Math.hypot(townWalkSpacing,walking.height(w.next)-walking.height(w.cell));
      const travel=Math.min(distance,dt*w.speed*townWalkSpacing/stepLength);
      if(travel>0){
        p.x+=dx*travel/distance;p.z+=dz*travel/distance;
        const turn=Math.atan2(dx,dz)-w.model.rotation.y;
        w.model.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-10*dt));
        w.phase+=travel*10;
      }
      if(w.next!==w.cell && travel>=distance){
        walking.release(w.cell);w.previous=w.cell;w.cell=w.next;w.wait=0;
      }
      const remaining=Math.max(0,distance-travel);
      const deck=T.MathUtils.lerp(walking.height(w.next),walking.height(w.cell),remaining/townWalkSpacing);
      const gaitLift=travel>0?.025*Math.abs(Math.sin(w.phase))*T.MathUtils.smoothstep(p.z,-23.72,-22.72):0;
      p.y=deck+gaitLift;
      const stride=travel>0?Math.sin(w.phase)*.46:0;
      w.model.children[1].rotation.x=stride;w.model.children[2].rotation.x=-stride;
    }
  }
  // A long viewing distance keeps the side walls nearly parallel in the overview.
  let lightingReady:Promise<void>|undefined;
  const phoneLandscape = matchMedia("(max-height: 540px) and (pointer: coarse), (max-width: 960px) and (max-height: 500px)");
  const render = (renderer:T.WebGLRenderer,dt:number,pageHeight:number,
    {angle,zoomCenter,camera}: {angle:number; zoomCenter:T.Vector2; camera:T.PerspectiveCamera})=>{
    advanceTime(performance.now());seasons.update();
    const {x:spring,y:summer,z:autumn,w:winter}=weights.value;
    const height=.52*spring+.88*summer+autumn+.25*winter;
    for(const field of fields){
      field.scale.y=height;field.position.y=.10*(1-height);
    }
    arcs.rotation.z += dt * .85;
    glow.opacity = .82 - .20*nightAmount.value + .065*Math.sin(arcs.rotation.z*2);
    millWheel.rotation.z+=dt*.42;
    waterClock.value+=dt;
    swim(waterClock.value);
    mountains.update();
    if(daylightPeople.visible){chopWood(waterClock.value);fishFromBank(waterClock.value);}
    if(daylightPeople.visible){
      gesture.rotation.x=-.20-.28*Math.sin(waterClock.value*1.2);
      pupils.forEach((p,i)=>p.rotation.x=.047*Math.sin(waterClock.value*1.5+i*1.8));
    }
    if(daylightPeople.visible)workers.forEach((person,i)=>person.rotation.x=.065*Math.sin(waterClock.value*2.6+i*2.4));
    birds.update(waterClock.value);
    ridgeBirds.update(waterClock.value+5);
    riverBirds.update(waterClock.value+12);
    for(const update of windUpdates)update(waterClock.value);
    voyage+=dt*.071;
    const bz=15.9*Math.sin(voyage), speed=15.9*Math.cos(voyage);
    // Travel in the west lane past the boats moored on the east bank.
    const bx=canalX(bz)-.48-.15*Math.cos(voyage);
    cargoBoat.position.set(bx,.33+.016*Math.sin(voyage*28),bz);
    cargoBoat.rotation.y=-Math.atan2(speed,.18975*Math.cos((bz-2)*.115)*speed+.15*Math.sin(voyage));
    moveResidents(dt);
    const {clientWidth:w,clientHeight:h}=renderer.domElement;
    // Frame the walled town on the palace–gate axis.
    const distance=135, pitch=.64, radius=distance*Math.cos(pitch);
    const targetX=0, targetY=.70, targetZ=0;
    // Match the approved 844 × 390 framing, fitting both axes on larger displays.
    const referenceHalfHeight = 34 * 390 / (390 - 48);
    const referenceHalfWidth = referenceHalfHeight * 844 / 390;
    const aspect = w / Math.max(1, pageHeight);
    const half = phoneLandscape.matches
      ? Math.max(57, w / Math.max(1, pageHeight - 48) * 34)
      : Math.max(referenceHalfWidth, aspect * referenceHalfHeight);
    const panHeight = phoneLandscape.matches ? h : h * aspect * referenceHalfHeight / half;
    const vertical=half*h/w, yaw=angle;
    camera.position.set(targetX+radius*Math.sin(yaw),targetY+distance*Math.sin(pitch),targetZ+radius*Math.cos(yaw));
    camera.lookAt(targetX,targetY,targetZ);
    camera.near=Math.max(1.0,distance-105);
    camera.far=distance+210;
    camera.fov=T.MathUtils.radToDeg(2*Math.atan(vertical/distance));
    const offsetX=zoomCenter.x*w*camera.zoom/2;
    const offsetY=-zoomCenter.y*panHeight*camera.zoom/2+(h-pageHeight)/2;
    camera.setViewOffset(w,h,offsetX,offsetY,w,h);
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
    lightingReady??=Promise.all([shrubsReady,treesReady]).then(async ()=>{
      // Include asynchronously planted trees as well as the lamps. Each light
      // count needs its own programs, but neither compile pass draws a frame.
      await renderer.compileAsync(scene,camera);
      const visible=nightLights.visible;
      nightLights.visible=!visible;
      let alternate;
      try{alternate=renderer.compileAsync(scene,camera);}
      finally{nightLights.visible=visible;}
      await alternate;
    }).catch(console.warn);
    if(markerZoom!==camera.zoom){
      markerZoom=camera.zoom;
      townPage.style.setProperty("--marker-scale",String(Math.min(markerZoom,1.65)));
    }
    for (const {button,anchor} of facilities) {
      portalPoint.copy(anchor).project(camera);
      button.style.left = ((1 + portalPoint.x) * w / 2) + "px";
      button.style.top = ((1 - portalPoint.y) * h / 2) + "px";
    }
    portalPoint.copy(portal.position).project(camera);
    portalButton.style.left = ((1 + portalPoint.x) * w / 2) + "px";
    portalButton.style.top = ((1 - portalPoint.y) * h / 2) + "px";
    const portalRadius=portal.scale.x*w*camera.zoom/(2*half);
    portalButton.style.setProperty("--portal-radius",portalRadius+"px");
  };
  const targets = facilities.map(f => f.model.children[0]);
  return {render, get lightingReady(){return lightingReady;}, pick: (ray:T.Raycaster) => ray.intersectObjects(targets,false)[0]?.object.name};
}
