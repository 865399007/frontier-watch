import { outline } from "./biomes";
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
export function makeTown(light:(s:T.Scene)=>T.DirectionalLight) {
  const scene=new T.Scene(),env=new T.Group();
  const sun=light(scene);sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-22,right:22,top:24,bottom:-24});
  sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.035;
  const edge=outline(15,.7);
  const outlineShape=new T.Shape(edge.map(p=>new T.Vector2(p.x,-p.z)));
  for(const [color,depth,y] of [["#8c7957",1.28,-1.41],["#afb277",.16,-.14]] as const){
    const geo=new T.ExtrudeGeometry(outlineShape,{depth,bevelEnabled:true,bevelSize:.12,bevelThickness:.09,bevelSegments:1});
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
  // The lanes link the market to the granary, orchard, workshops and quay.
  const lane = (x:number,z:number,w:number,d:number) => box(env,"#cbb68d",x,.105,z,w,.065,d);
  for (const x of [-10.5,10.5]) lane(x,.5,1.65,22.8);
  for (const z of [-7,10.4]) lane(0,z,22.5,1.65);
  lane(0,7.3,2,12);
  lane(0,-5.4,1.3,3.2);
  lane(-11.5,1.4,4,2.1);lane(11.5,1.4,4,2.1);

  // Northern granary and working windmill.
  const mx=-8.1,mz=-10.6;
  cyl(env,"#c8b38e",mx,1.68,mz,1,1.35,3.2);
  cyl(env,"#715a4e",mx,3.74,mz,.13,1.31,1.13);
  box(env,dark,mx,.69,mz+1.2,.62,1.12,.13);
  const sails=new T.Group(); sails.position.set(mx,2.90,mz+1.40);
  for(let i=0;i<4;i++) {
    const arm=new T.Group();arm.rotation.z=i*Math.PI/2;
    box(arm,wood,0,1.04,0,.1,2.14,.10);
    box(arm,"#decda6",.20,1.46,0,.39,1.12,.06);
    for(const y of [1.04,1.48,1.9])box(arm,wood,.20,y,.05,.44,.055,.045);
    sails.add(arm);
  }
  const axle = sails.position.clone();
  sails.position.set(0,0,0);
  const rotor=batch(sails);rotor.position.copy(axle);scene.add(rotor);
  for (const x of [-5.6,-3.9]) {
    cyl(env,"#ba956a",x,1.13,-11.3,.63,.70,2);
    cyl(env,"#ac7950",x,2.41,-11.3,.05,.87,.72);
  }
  for(let row=0;row<4;row++) {
    box(env,"#98784f",-4.7,.16,-9.7+row*.35,3.35,.15,.26);
    for(let i=0;i<12;i++) {
      const x=-6.2+i*.27,z=-9.7+row*.35;
      cyl(env,"#be9b51",x,.43,z,.025,.036,.48,5);
      rock(env,"#dbb967",x,.69,z,.075,.16,.08);
    }
  }
  // A clock tower overlooks the northern lane.
  const clockX=.25,clockZ=-10.8;
  box(env,stone,clockX,2.12,clockZ,1.64,4.05,1.62);
  for(const y of [.4,2.95,4.05])box(env,wood,clockX,y,clockZ,1.85,.16,1.83);
  cyl(env,"#496c6e",clockX,4.77,clockZ,.06,1.40,1.4,4).rotation.y=Math.PI/4;
  cyl(env,"#e2c890",clockX,3.53,clockZ+.85,.39,.39,.095).rotation.x=Math.PI/2;
  box(env,dark,clockX,3.64,clockZ+.915,.046,.24,.046);
  box(env,dark,clockX+.10,3.54,clockZ+.917,.23,.046,.046);
  env.add(house(4.0,-10.9,3.35,2.21),house(8.5,-11.2,3.6,1.95));
  // Kiln, stacked pots and racks of dyed cloth.
  rock(env,"#b07657",7.4,.94,-8.7,.91,.95,.78);
  cyl(env,"#996c52",7.6,1.93,-8.85,.27,.39,1.02);
  rock(env,"#654c40",7.38,.69,-8.03,.39,.45,.12);
  for(let i=0;i<5;i++) cyl(env,i%2?"#ac795c":"#688c8a",8.7+i*.25,.41,-8.52+(i%2)*.37,.12,.22,.49);
  for(const x of [3,5.5])box(env,wood,x,1.08,-8.7,.09,1.96,.09);
  box(env,wood,4.25,1.99,-8.7,2.7,.09,.09);
  for(let i=0;i<3;i++)box(env,["#ba7767","#668e91","#cba561"][i],3.42+i*.76,1.46,-8.7,.61,1.04,.07);

  // Orchard terraces and a public fountain in the southern square.
  for(const x of [-8.4,-5.7,-3.0])for(const z of [6.15,8.55]){
    cyl(env,wood,x,.69,z,.13,.18,1.18);
    rock(env,"#738d60",x,1.56,z,.77,.81,.72);
    rock(env,"#93aa6b",x-.23,1.86,z+.07,.55,.51,.52);
    for(const side of [-1,1])rock(env,"#bc6550",x+side*.44,1.63,z+.51,.105,.11,.10);
  }
  for(const x of [-8,-5.6,-3.2])box(env,wood,x,.52,9.67,2.22,.11,.12);
  for(const x of [-9.1,-6.8,-4.4,-2.12])box(env,wood,x,.49,9.67,.13,.74,.14);
  cyl(env,"#bdad8f",0,.19,5.82,1.65,1.73,.18,12);
  cyl(env,stone,0,.38,5.82,1.15,1.24,.31,12);
  cyl(env,"#79b8b3",0,.54,5.82,.99,.99,.04,12);
  cyl(env,"#c1b295",0,.84,5.82,.17,.31,.66);
  cyl(env,"#d1c3a6",0,1.18,5.82,.55,.23,.23);
  rock(env,"#a2d4c6",0,1.40,5.82,.12,.23,.12);

  // Stone-lined basin, footbridge, moored skiffs and a fish seller.
  box(env,stone,7.8,.13,7.02,10.9,.14,2.6);
  box(env,"#6ba5a4",7.8,.214,7.02,10.5,.035,2.22);
  for(let i=0;i<12;i++)box(env,"#8dbeb3",3.1+i*.82,.236,6.58+.78*(i%3)/2,.36,.012,.041);
  for(let j=0;j<9;j++){
    const z=5.59+j*.35;
    box(env,"#ab8058",10.5,.26+.18*Math.sin(j*Math.PI/8),z,1.72,.12,.32);
  }
  for(const x of [9.64,11.36]){
    for(const z of [5.66,7,8.33])box(env,wood,x,.69,z,.095,.80,.095);
    box(env,wood,x,1.03,7,.09,.10,2.85);
  }
  for(const x of [4.3,6.8]){
    const hull=rock(env,"#80583e",x,.35,7.13,.87,.22,.37);
    hull.rotation.y=.15;rock(env,"#b58b63",x,.49,7.13,.65,.11,.26);
    beam(env,wood,[x-.35,.50,6.79],[x+.43,.58,7.51],.075);
  }
  env.add(stall(5.12,9.11,"#60878d",3));
  for(const x of [-1.44,1.44])box(env,stone,x,1.35,12.55,.64,2.55,.80);
  box(env,wood,0,2.47,12.55,3.35,.34,.68);
  const gateRoof=new T.Group();roof(gateRoof,3.45,1.52,2.7,.51,roofColors);
  gateRoof.position.z=12.55;env.add(gateRoof);
  for(const x of [-1,1])lantern(env,x,2.02,12.95);
  for(const [x,z] of [[-12,-10],[-12.5,-6],[-11.8,6],[-10,12.1],[-6.6,12.8],[3.2,12.6],[12,10.5],[12,-9.6],[4,-13.1],[-2,-13.1]]){
    pine(env,x,z,.72,2);rock(env,"#8e9772",x+.62,.31,z+.36,.40,.33,.39);
  }
  // Goods arrive through the side entrances by cart.
  for(const [x,z] of [[-12.1,.45],[12.0,-1.35]]) {
    box(env,wood,x,.60,z,1.06,.15,1.51);
    for(const side of [-1,1]) {
      cyl(env,dark,x+side*.60,.50,z,.40,.40,.11,12).rotation.z=Math.PI/2;
      cyl(env,"#bf9864",x+side*.67,.50,z,.12,.12,.12,8).rotation.z=Math.PI/2;
      box(env,"#ac835b",x+side*.49,.83,z,.09,.42,1.53);
      beam(env,wood,[x+side*.4,.59,z+.48],[x+side*.4,.31,z+1.63],.087);
    }
    for(const dz of [-.43,.05,.42])rock(env,"#c2a77b",x,.83,z+dz,.39,.21,.24);
  }
  for(const x of [-13.05,13.05])for(const z of [-7.6,-4.9,4.9,7.6]){
    for(const dz of [-.97,.97])box(env,wood,x,.55,z+dz,.15,.96,.15);
    for(const y of [.40,.76])box(env,"#ac8960",x,y,z,.10,.10,2.08);
    rock(env,"#88996a",x-.28,.32,z-.62,.41,.26,.35);
  }
  scene.add(batch(env));
  const shirts=["#587f76","#a7614e","#6e7793","#ad894f","#7f9161","#a37484"];
  const models=shirts.map((c,i)=>civilian(c,i%2===0,i));
  for(const [i,x,z] of [[0,-7.4,-1.87],[1,1.46,-1.5],[2,6.16,-1.52],[3,4.4,4.15],[4,-4.9,.28],[5,-3.05,.13]]){
    const vendor=models[i].clone();vendor.position.set(x,.12,z);vendor.rotation.y=i===3?Math.PI:-.24;scene.add(vendor);
  }
  const walkers=Array.from({length:27},(_,i)=>{
    const model=models[i%models.length].clone();scene.add(model);
    const side=i%2?-1:1;
    const stop=i%3===0?-7.3:i%3===1?1.55:6.12;
    const lane=.69+(i%5)*.43;
    let route=[[-8.8,lane],[stop-.45,lane],[stop,.17],[stop+.49,lane],[8.65,lane+.1],[8.85,2.91],[-8.75,2.95],[-8.8,lane]];
    if(i>=17) {
      route=i%2 ? [[-10.5,1.4],[-10.5,-7],[-8,-7],[2,-7],[10.5,-7],[10.5,1.4],[-10.5,1.4]]
        : [[-10.5,2.6],[-10.5,10.4],[0,10.4],[10.5,10.4],[10.5,7],[10.5,2.6],[-10.5,2.6]];
    }
    if(side<0)route.reverse();
    return {model,route,index:i%(route.length-1),progress:(i*.37)%1,wait:0,speed:.77+(i%4)*.11,phase:i*1.7};
  });
  const radius = Math.hypot(4,23.1), initialYaw = Math.atan2(4,23.1);
  return (renderer:T.WebGLRenderer,dt:number,pageHeight:number,
    {angle,zoomCenter,camera}: {angle:number; zoomCenter:T.Vector2; camera:T.OrthographicCamera})=>{
    rotor.rotation.z += dt*.42;
    for(const w of walkers){
      const a=w.route[w.index],b=w.route[w.index+1];
      if(w.wait<=0){
        w.progress+=dt*w.speed/Math.max(.01,Math.hypot(b[0]-a[0],b[1]-a[1]));
        w.phase+=dt*w.speed*10;
      } else w.wait-=dt;
      const t=Math.min(1,w.progress),stride=w.wait>0?0:Math.sin(w.phase);
      const x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t;
      const bridgeLift=Math.abs(x-10.5)<.85 && z>5.43 && z<8.55 ? .16+.18*Math.sin(Math.PI*(z-5.43)/3.12) : 0;
      w.model.position.set(x,.16+bridgeLift+.025*Math.abs(stride),z);
      w.model.rotation.y=w.wait>0&&a[1]===.17?Math.PI:Math.atan2(b[0]-a[0],b[1]-a[1]);
      w.model.children[1].rotation.x=stride*.46;w.model.children[2].rotation.x=-stride*.46;
      if(w.progress>=1){w.progress=0;w.index=(w.index+1)%(w.route.length-1);if(b[1]===.17)w.wait=1.7;}
    }
    const {clientWidth:w,clientHeight:h}=renderer.domElement;
    const half=Math.max(19.2,w/pageHeight*11.9);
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
