import * as T from "three";
import { batch, beam, box, cyl, pine, rock } from "./art";

const wood = "#846044", dark = "#57473b", stone = "#ad9f80";
const roofColors = ["#41696c", "#50787a", "#628782"];
function roof(g: T.Group, width: number, depth: number, y: number, rise: number, colors: string[]) {
  // Overlapping courses end in lifted eaves on either gable.
  for (const side of [-1,1]) for (let row=0; row<4; row++) {
    const t=(row+.5)/4;
    const z=side*depth*.5*(1-t);
    const h=y+rise*t;
    const tile=box(g,colors[row%colors.length],0,h,z,width,.15,Math.hypot(depth*.5,rise)/4+.12);
    tile.rotation.x=side*Math.atan2(rise,depth*.5);
    for(const end of [-1,1]) {
      const tip=tile.clone();
      tip.scale.x=.32; tip.rotation.z=end*.23;
      tip.position.x=end*(width/2+.10); tip.position.y+=.05; g.add(tip);
    }
  }
  box(g,colors[0],0,y+rise+.08,0,width+.4,.16,.19);
}
function lantern(g:T.Group,x:number,y:number,z:number) {
  beam(g,dark,[x,y+.44,z],[x,y+.18,z],.035);
  rock(g,"#ba5040",x,y,z,.20,.24,.18);
  for(const sign of [-1,1]) cyl(g,"#c4a063",x,y+sign*.19,z,.12,.12,.055);
  box(g,"#ce9550",x,y-.30,z,.045,.16,.045);
}
function house(x:number,z:number,w:number,h:number,tavern=false) {
  const g=new T.Group(); g.position.set(x,0,z);
  const d=tavern?2.85:2.1;
  box(g,stone,0,.20,0,w+.15,.4,d+.12);
  box(g,tavern?"#dbc8a5":"#d4bb96",0,h/2+.20,0,w,h,d);
  for(const side of [-1,1]) {
    for(const end of [-1,1]) box(g,wood,side*(w/2-.06),h/2+.2,end*d/2,.16,h,.15);
    const windowX=side*w*.31;
    box(g,dark,windowX,h*.56,d*.5+.03,.65,.65,.09);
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
    box(g,"#8f5c37",0,2.98,d/2+.12,1.55,.52,.16);
    for(const x of [-w*.43,w*.43]) lantern(g,x,2.77,d*.5+.49);
  }
  roof(g,w+.48,d+.77,h+.26,tavern?1.03:.77,tavern?roofColors:["#9a5d4a","#ab7156","#b68062"]);
  return g;
}
function wineSign() {
  const canvas=document.createElement("canvas"); canvas.width=320; canvas.height=104;
  const ctx=canvas.getContext("2d")!;
  ctx.fillStyle="#63442d";ctx.fillRect(0,0,320,104);
  ctx.strokeStyle="#cea966";ctx.lineWidth=5;ctx.strokeRect(7,7,306,90);
  ctx.fillStyle="#ffe6ac";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.font="bold 76px serif";ctx.fillText("酒 楼",160,55);
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
  return new T.Mesh(new T.PlaneGeometry(1.49,.49),new T.MeshBasicMaterial({map:texture}));
}
function civilian(color:string,hat:boolean,variant:number) {
  const g=new T.Group();
  cyl(g,color,0,.48,0,.16,.225,.45,9);
  rock(g,color,0,.67,0,.19,.16,.14);
  const skin=["#d5a37b","#bc8968","#dfb78c"][variant%3];
  rock(g,skin,0,.90,.02,.155,.18,.15);
  rock(g,"#58493e",0,1.01,-.018,.16,.115,.15);
  if(hat) {
    cyl(g,"#c3a06a",0,1.08,0,.045,.26,.14,12);
  } else rock(g,"#534438",0,1.13,-.065,.084,.091,.085);
  for(const side of [-1,1]) {
    rock(g,color,side*.18,.61,.02,.074,.125,.08);
    rock(g,skin,side*.19,.49,.045,.062,.068,.065);
  }
  const rig=new T.Group(); rig.add(batch(g));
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
  for(let i=0;i<5;i++) {
    const cloth=i%2?"#e7d6a9":tint;
    const flap=box(g,cloth,(i-2)*.46,1.89,.01,.46,.09,1.32);
    flap.rotation.x=.14;
    box(g,cloth,(i-2)*.46,1.72,.65,.46,.16,.075);
  }
  for(let i=0;i<3;i++) {
    const dx=(i-1)*.62;
    if(goods===2) {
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
export function makeTown(light:(s:T.Scene)=>T.DirectionalLight) {
  const scene=new T.Scene(),env=new T.Group();
  const sun=light(scene);sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-15,right:15,top:12,bottom:-12});
  sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.035;
  const edge=[[-10,-3.8],[-9.2,-5.1],[-5.4,-5.5],[-2,-5.2],[2.8,-5.65],[7.4,-5.15],[9.5,-4.5],[10.3,-2.6],[10,1.5],[10.35,3.25],[8.75,4.6],[4.2,4.95],[.7,4.65],[-2.9,5.2],[-6.9,4.8],[-9.5,4],[-10.25,2]];
  const outline=new T.Shape(edge.map(([x,z])=>new T.Vector2(x,-z)));
  for(const [color,depth,y] of [["#8c7957",.55,-.68],["#afb277",.16,-.14]] as const){
    const geo=new T.ExtrudeGeometry(outline,{depth,bevelEnabled:true,bevelSize:.12,bevelThickness:.09,bevelSegments:1});
    const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color}));mesh.rotation.x=-Math.PI/2;mesh.position.y=y;env.add(mesh);
  }
  // Staggered warm paving ties the market stalls into one broad pedestrian street.
  for(let r=0;r<8;r++) for(let c=0;c<21;c++){
    const x=(c-10)*.92+(r%2)*.35,z=-.52+r*.48;
    const tile=box(env,["#cdb791","#dac29a","#d3bc94","#d5bf9a"][(c*7+r*3)%4],x,.115,z,.90,.08,.46);
    tile.rotation.y=Math.sin(c*11+r)*.022;
  }
  env.add(house(-3.25,-2.88,4.3,3.15,true),house(1.38,-3.17,3.36,2.12),house(5.25,-3.45,3.16,2.48));
  const sign=wineSign();sign.position.set(-3.25,2.98,-2.88+1.425+.209);scene.add(sign);
  env.add(stall(-7.32,-1.3,"#a45e4c",0),stall(1.50,-.89,"#698e7a",1),stall(6.12,-.89,"#b1874e",2));
  const front=stall(4.5,3.54,"#738992",0);front.rotation.y=Math.PI;env.add(front);
  for(const [x,z] of [[-5.5,.05],[-3.66,.1]]) {
    cyl(env,wood,x,.45,z,.075,.12,.68);cyl(env,"#b58b5d",x,.81,z,.42,.42,.1);
    for(const side of [-1,1]) cyl(env,wood,x+side*.59,.33,z,.18,.15,.4);
    cyl(env,"#a37a50",x,.95,z,.075,.09,.19);
  }
  for(const [x,z] of [[-6.2,-2.15],[-5.9,-2.66],[3.65,-2.36],[7.8,-1.7]]) {
    cyl(env,"#997247",x,.51,z,.29,.32,.78);
    for(const y of [.30,.74]) cyl(env,"#5d6154",x,y,z,.318,.318,.06);
  }
  for(const [x,z,size] of [[-8.7,-3.3,.78],[8.7,-3.6,.88],[-8.8,3.3,.60],[8.9,3,.55],[-.3,-4.6,.69]]) pine(env,x,z,size,1);
  for (const [x,z] of [[-7,3.76],[-6.48,3.88],[-2.26,4.28],[-1.78,4.25],[7.32,3.94],[7.9,3.85],[8.43,-2.47]]) {
    rock(env,"#84955f",x,.22,z,.31,.20,.25);
    rock(env,"#98a467",x+.14,.25,z-.06,.22,.18,.20);
    for (const offset of [-.12,.09]) rock(env,"#d9b16f",x+offset,.39,z+.09,.042,.048,.044);
  }
  scene.add(batch(env));
  const shirts=["#587f76","#a7614e","#6e7793","#ad894f","#7f9161","#a37484"];
  const models=shirts.map((c,i)=>civilian(c,i%2===0,i));
  for(const [i,x,z] of [[0,-7.4,-1.87],[1,1.46,-1.5],[2,6.16,-1.52],[3,4.4,4.15],[4,-4.9,.28],[5,-3.05,.13]]){
    const vendor=models[i].clone();vendor.position.set(x,.12,z);vendor.rotation.y=i===3?Math.PI:-.24;scene.add(vendor);
  }
  const walkers=Array.from({length:17},(_,i)=>{
    const model=models[i%models.length].clone();scene.add(model);
    const side=i%2?-1:1;
    const stop=i%3===0?-7.3:i%3===1?1.55:6.12;
    const lane=.69+(i%5)*.43;
    const route=[[-8.8,lane],[stop-.45,lane],[stop,.17],[stop+.49,lane],[8.65,lane+.1],[8.85,2.91],[-8.75,2.95],[-8.8,lane]];
    if(side<0)route.reverse();
    return {model,route,index:i%(route.length-1),progress:(i*.37)%1,wait:0,speed:.77+(i%4)*.11,phase:i*1.7};
  });
  const radius = Math.hypot(4,23.1), initialYaw = Math.atan2(4,23.1);
  return (renderer:T.WebGLRenderer,dt:number,pageHeight:number,
    {angle,zoomCenter,camera}: {angle:number; zoomCenter:T.Vector2; camera:T.OrthographicCamera})=>{
    for(const w of walkers){
      const a=w.route[w.index],b=w.route[w.index+1];
      if(w.wait<=0){
        w.progress+=dt*w.speed/Math.max(.01,Math.hypot(b[0]-a[0],b[1]-a[1]));
        w.phase+=dt*w.speed*10;
      } else w.wait-=dt;
      const t=Math.min(1,w.progress),stride=w.wait>0?0:Math.sin(w.phase);
      w.model.position.set(a[0]+(b[0]-a[0])*t,.16+.025*Math.abs(stride),a[1]+(b[1]-a[1])*t);
      w.model.rotation.y=w.wait>0&&a[1]===.17?Math.PI:Math.atan2(b[0]-a[0],b[1]-a[1]);
      w.model.children[1].rotation.x=stride*.46;w.model.children[2].rotation.x=-stride*.46;
      if(w.progress>=1){w.progress=0;w.index=(w.index+1)%(w.route.length-1);if(b[1]===.17)w.wait=1.7;}
    }
    const {clientWidth:w,clientHeight:h}=renderer.domElement;
    const half=Math.max(11.25,w/pageHeight*4.15);
    const vertical = half*h/w;
    const yaw = initialYaw + angle;
    camera.position.set(radius*Math.sin(yaw),15,-.1+radius*Math.cos(yaw));
    camera.lookAt(0,.68,-.1);
    camera.left=(zoomCenter.x-1)*half;
    camera.right=(zoomCenter.x+1)*half;
    const centerY = zoomCenter.y - (h-pageHeight)/h/camera.zoom;
    camera.top=(centerY+1)*vertical;
    camera.bottom=(centerY-1)*vertical;
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
  };
}
