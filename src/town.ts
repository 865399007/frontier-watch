import { outline } from "./biomes";
import * as T from "three";
import { batch, beam, box, cyl, pine, rock } from "./art";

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
  box(g,colors[0],0,y+rise+.04,0,ridge*2+.16,.13,.14);
  for(const sign of [-1,1])beam(g,colors[0],[sign*ridge,y+rise,0],[sign*(ridge+.13),y+rise+.21,0],.11);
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
    for(const end of [-1,1]) box(g,vermilion,side*(w/2-.06),h/2+.2,end*d/2,.16,h,.15);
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
  for(const x of [-w*.40,0,w*.40]){
    box(g,vermilion,x,h+.04,d*.5,.28,.16,.30);
    box(g,"#9a7150",x,h+.16,d*.5,.49,.11,.46);
  }
  roof(g,w+.90,d+1.12,h+.26,tavern?1.18:.87,roofColors);
  return g;
}
function plaque(text:string) {
  const canvas=document.createElement("canvas"); canvas.width=320; canvas.height=104;
  const ctx=canvas.getContext("2d")!;
  ctx.fillStyle="#63442d";ctx.fillRect(0,0,320,104);
  ctx.strokeStyle="#cea966";ctx.lineWidth=5;ctx.strokeRect(7,7,306,90);
  ctx.fillStyle="#ffe6ac";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.font="bold 76px serif";ctx.fillText(text,160,55);
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
  return new T.Mesh(new T.PlaneGeometry(1.49,.49),new T.MeshBasicMaterial({map:texture}));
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
export function addSouthGate(g:T.Group, withGuards = true) {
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
    const leaf=new T.Group();leaf.position.set(side*1.16,.14,.26);
    leaf.rotation.y=-side*.80;g.add(leaf);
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
  roof(g,4.83,2.35,4.05,1.03,roofColors);
}
const townScale = 1.5;
const wallSpan = 12.95 * townScale;
const riverZ = (x:number) => 6.65 + .53*Math.sin(x*.28) - .23*Math.sin(x*.52);
const riverWidth = 1.70;
const bridgeSpan = 2.80;
function bridgeRise(z:number) {
  const t=(z-riverZ(0))/bridgeSpan;
  return Math.max(0,1-t*t)*1.63;
}

function addRiver(env:T.Group) {
  const verts:number[]=[];
  for(let i=0;i<58*townScale;i++) {
    const x=-14.5*townScale+i*.5, next=x+.5;
    const z=riverZ(x), nz=riverZ(next);
    for(const side of [-1,1]) {
      beam(env,stone,[x,.19,z+side*riverWidth],[next,.19,nz+side*riverWidth],.15);
    }
    verts.push(x,.181,z-riverWidth,x,.181,z+riverWidth,next,.181,nz+riverWidth,
      x,.181,z-riverWidth,next,.181,nz+riverWidth,next,.181,nz-riverWidth);
    if(i%2===0)box(env,"#8eb9aa",x,.19,z+.91*Math.sin(i*5),.21+(i%4)*.09,.012,.032);
  }
  const water=new T.BufferGeometry();
  water.setAttribute("position",new T.Float32BufferAttribute(verts,3));water.computeVertexNormals();
  env.add(new T.Mesh(water,new T.MeshStandardMaterial({color:"#689f9a"})));
  // Paired timber arches keep the centre of the channel clear.
  for(let i=0;i<20;i++) {
    const z=riverZ(0)-bridgeSpan+i*bridgeSpan/10, next=z+bridgeSpan/10;
    const h=.16+bridgeRise(z), nh=.16+bridgeRise(next);
    const plank=box(env,i%3===0?"#b68959":"#bf9567",0,(h+nh)/2,(z+next)/2,2.05,.12,Math.hypot(next-z,nh-h)+.018);
    plank.rotation.x=-Math.atan2(nh-h,next-z);
    for(const x of [-.99,.99]){
      beam(env,wood,[x,h-.12,z],[x,nh-.12,next],.20);
      beam(env,"#925b40",[x,h+.51,z],[x,nh+.51,next],.083);
      if(i%2===0 || i===19) box(env,wood,x,h+.23,z,.10,.65,.10);
      if(i%4===0 && i<17) {
        const end=z+4*(next-z);
        beam(env,dark,[x,h-.32,z],[x,.16+bridgeRise(end)-.12,end],.13);
      }
    }
  }
  // A landing with mooring posts, freight and a gangplank by the fish market.
  for(let i=0;i<13;i++) box(env,"#ac845d",4.1+i*.23,.30,9.04,.22,.15,.93);
  for(const x of [4.1,5.5,6.86])cyl(env,dark,x,.32,8.62,.075,.085,.61);
  for(const x of [4.4,4.85])box(env,"#ae895a",x,.61,9.18,.38,.43,.41);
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
function addCityWalls(env:T.Group) {
  const span=wallSpan, clay="#ac9676", coping="#857e6e";
  function wall(parent:T.Group,start:number,end:number) {
    const length=end-start,mid=(start+end)/2;
    box(parent,"#928773",mid,.28,0,length,.50,.86);
    box(parent,clay,mid,.92,0,length,1.03,.72);
    box(parent,coping,mid,1.48,0,length,.14,.82);
    const bays=Math.ceil(length/.88);
    for(let i=0;i<bays;i++)
      box(parent,"#b5a384",start+(i+.5)*length/bays,1.67,.23,.49,.32,.33);
  }
  for(let side=0;side<4;side++){
    const line=new T.Group();
    line.rotation.y=side*Math.PI/2;
    line.position.set(span*Math.sin(line.rotation.y),0,span*Math.cos(line.rotation.y));env.add(line);
    const center=side===1?-1.4:side===3?1.4:0;
    const opening=side===0?2.65:1.08;
    if(side===1 || side===3){
      const channel=(side===1?-1:1)*riverZ(side===1?span:-span);
      const gaps=[[center-opening,center+opening],[channel-1.90,channel+1.90]].sort((a,b)=>a[0]-b[0]);
      wall(line,-span,gaps[0][0]);wall(line,gaps[0][1],gaps[1][0]);wall(line,gaps[1][1],span);
      box(line,clay,channel,1.55,0,3.84,.55,.75);
      box(line,coping,channel,1.88,0,4.0,.15,.86);
    } else {wall(line,-span,center-opening);wall(line,center+opening,span);}
    const gate=new T.Group();gate.position.x=center;line.add(gate);
    if(side===0){addSouthGate(gate);continue;}
    for(const sign of [-1,1]){
      box(gate,clay,sign*1.34,1.07,0,.60,2.10,1.44);
      lantern(gate,sign*1.05,2.05,.82);
    }
    box(gate,vermilion,0,2.32,0,3.57,.47,1.52);
    roof(gate,4.18,2.20,2.59,.77,roofColors);
  }
  for(const x of [-span,span])for(const z of [-span,span]){
    const tower=new T.Group();tower.position.set(x,0,z);env.add(tower);
    box(tower,clay,0,1.03,0,1.65,2.0,1.65);
    box(tower,coping,0,2.06,0,1.91,.20,1.91);
    for(const dx of [-.60,.60])for(const dz of [-.60,.60])cyl(tower,vermilion,dx,2.55,dz,.09,.105,.9);
    roof(tower,2.48,2.48,3,.83,roofColors);
  }
}
function civilian(color:string,hat:boolean,variant:number) {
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
  Object.assign(sun.shadow.camera,{left:-33,right:33,top:36,bottom:-36});
  sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.035;
  const edge=outline(15*townScale,.7);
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
  // These three landmarks remain separate meshes for picking after the town is batched.
  const tavern = house(-3.25,-2.88,4.3,3.15,true);
  for (const x of [-1.65,1.62]) {
    rock(tavern,"#96634a",x,.62,1.70,.35,.48,.35);
    cyl(tavern,"#b95543",x,1.04,1.70,.21,.19,.12);
  }
  box(tavern,wood,-2.12,2.52,1.9,.1,.12,1.32);
  box(tavern,"#ab4c37",-2.12,1.94,2.34,.07,1.03,.53);
  const jewels = house(5.65,-3.65,3.9,2.85,true);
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
  env.add(house(1.38,-3.17,3.36,2.12));
  const tea = plaque("茶 肆");tea.position.set(1.38,1.86,-2.05);scene.add(tea);

  const arsenal = house(0,-17.25,6.1,3.25,true);
  box(arsenal,"#a05540",0,4.31,0,3.38,.96,1.78);
  roof(arsenal,4.65,2.82,4.72,1.02,roofColors);
  for(const side of [-1,1]){
    box(arsenal,stone,side*3.85,.55,.72,.34,1.1,4.48);
    box(arsenal,"#566866",side*3.85,1.14,.72,.48,.15,4.55);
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
  const facilities = [
    {route:"hero", group:tavern, height:4.8},
    {route:"shop", group:jewels, height:5.1},
    {route:"tech", group:arsenal, height:6.05},
  ].map(({route,group,height})=>{
    const model=batch(group);
    model.children[0].name=route;
    scene.add(model);
    return {model, anchor: new T.Vector3(group.position.x,height,group.position.z),
      button:document.querySelector<HTMLButtonElement>('[data-town-route="'+route+'"]')!};
  });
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

  // A second crossing ties the western lane to the orchard across the canal.
  const crossingX = -10.5, crossingZ = riverZ(crossingX);
  for (let i = 0; i < 11; i++) {
    const z = (i-5)*.43, y = .19 + .56*(1-(z/2.4)**2);
    const slab = box(env,"#bba98a",crossingX,y,crossingZ+z,1.78,.19,.47);
    slab.rotation.x = 1.12*z/(2.4**2);
    for (const side of [-1,1]) {
      const x = crossingX + side*.83;
      if (i%2===0) box(env,stone,x,y+.32,crossingZ+z,.13,.57,.13);
      const rail=box(env,"#c4b291",x,y+.59,crossingZ+z,.10,.10,.47);
      rail.rotation.x = slab.rotation.x;
    }
  }
  // A red parasol marks the market square, with room on both sides for foot traffic.
  for (const [x,z,color] of [[-6.5,3.6,"#ba6549"],[8.1,.05,"#c39652"]] as const) {
    cyl(env,wood,x,1.2,z,.055,.065,2.14);
    cyl(env,color,x,2.22,z,.10,.96,.50,10);
    cyl(env,"#e0bd78",x,2.51,z,.05,.08,.15,8);
    cyl(env,"#ab8357",x,.79,z,.53,.56,.13,10);
  }
  // Flowering trees soften the corners of the northern court and eastern shops.
  for(const [x,z] of [[-4.6,-15.7],[4.7,-15.7],[11.9,-2.8],[-12.4,12.2]]) {
    cyl(env,wood,x,.82,z,.13,.20,1.48);
    for(const [dx,dz,h] of [[-.43,.1,1.90],[.43,.16,2.07],[.08,-.23,2.55]]){
      beam(env,wood,[x,1.12,z],[x+dx,h,z+dz],.13);
      rock(env,"#bf8879",x+dx,h,z+dz,.68,.64,.62);
      rock(env,"#ddab95",x+dx-.12,h+.22,z+dz,.57,.49,.54);
    }
  }
  // Outer wards share the original gate axes and both banks of the canal.
  lane(0,-16.2,1.65,6.9);
  lane(0,16.4,2.05,6.7);
  for(const side of [-1,1]) {
    lane(side*16,1.4,7.2,2.1);
    lane(side*13.6,-6.2,1.4,16.5);
    lane(side*13.6,13.5,1.4,7.3);
  }
  lane(0,-14.25,34.5,1.45);
  lane(0,14.1,34.5,1.65);
  lane(0,-7,32,1.35);
  lane(0,10.4,32,1.35);

  // A covered book market faces the north lane, with books laid out under the eaves.
  for(const x of [-13,-7,6,12.4]){
    const shop=house(x,-17,4.1,2.05);
    env.add(shop);
    box(shop,wood,0,.60,1.52,3.2,.16,.63);
    for(const end of [-1.38,1.38])box(shop,dark,end,.34,1.52,.12,.50,.43);
    for(let stack=0;stack<5;stack++)for(let layer=0;layer<2+stack%3;layer++){
      box(shop,["#526e72","#bc9a68","#a66d56"][(stack+layer)%3],
        -1.22+stack*.59,.71+layer*.075,1.50,.40,.07,.35);
    }
  }
  // Quayside storehouses open onto the southern cross street.
  for(const x of [-14.8,-8.4,7.3,14.8]){
    const shed=house(x,17,4.45,1.93);
    shed.rotation.y=Math.PI;
    env.add(shed);
    for(const side of [-1,1]){
      box(shed,wood,side*1.25,.35,1.54,.79,.57,.68);
      for(const offset of [-.24,.24])box(shed,dark,side*1.25+offset,.35,1.54,.055,.60,.70);
    }
  }
  for(const side of [-1,1]){
    const inn=house(side*16.45,-10.8,3.85,3.18,true);
    inn.rotation.y=-side*Math.PI/2;env.add(inn);
    const workshop=house(side*16.45,-3.05,3.65,2.18);
    workshop.rotation.y=inn.rotation.y;env.add(workshop);
  }
  // The open riverside pavilion has sight lines through to the water.
  const pavilion=new T.Group();pavilion.position.set(-15.8,0,11.97);env.add(pavilion);
  box(pavilion,stone,0,.27,0,3.9,.44,2.15);
  for(const x of [-1.64,0,1.64])for(const z of [-.85,.85]){
    cyl(pavilion,vermilion,x,1.42,z,.11,.14,1.95);
    box(pavilion,wood,x,2.39,z,.48,.16,.41);
  }
  roof(pavilion,4.65,2.9,2.48,.88,roofColors);
  for(const x of [-1.15,1.15])box(pavilion,wood,x,.76,-.72,1.60,.16,.46);
  const millX=15.8, wheelZ=riverZ(millX)-riverWidth+.12;
  env.add(house(millX,wheelZ-1.55,3.8,2.29));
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
  const millWheel=batch(wheel);
  millWheel.position.set(millX,1.19,wheelZ);scene.add(millWheel);
  // Raised timber granary and measuring yard.
  const store=house(-8.4,-10.6,3.25,1.95);store.position.y=.38;env.add(store);
  for(const x of [-9.7,-7.1])for(const z of [-11.5,-9.7])box(env,stone,x,.32,z,.48,.6,.48);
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
  // A suspended market drum marks the northern court.
  const drum=new T.Group();drum.position.set(.25,0,-10.8);env.add(drum);
  box(drum,stone,0,.36,0,3.28,.64,2.65);
  for(const x of [-1.16,1.16])for(const z of [-.92,.92]){
    cyl(drum,vermilion,x,1.85,z,.125,.15,2.42);
    box(drum,wood,x,2.97,z,.48,.22,.44);
  }
  cyl(drum,"#aa5b40",0,1.95,0,.67,.67,1.12).rotation.x=Math.PI/2;
  cyl(drum,"#dec195",0,1.95,.58,.62,.62,.08).rotation.x=Math.PI/2;
  box(drum,dark,0,1.15,0,1.52,.17,1.0);
  roof(drum,3.88,3.23,3.09,1.06,roofColors);
  env.add(house(4.0,-10.9,3.35,2.21),house(8.5,-11.2,3.6,1.95));
  // Kiln, stacked pots and racks of dyed cloth.
  rock(env,"#b07657",7.4,.94,-8.7,.91,.95,.78);
  cyl(env,"#996c52",7.6,1.93,-8.85,.27,.39,1.02);
  rock(env,"#654c40",7.38,.69,-8.03,.39,.45,.12);
  for(let i=0;i<5;i++) cyl(env,i%2?"#ac795c":"#688c8a",8.7+i*.25,.41,-8.52+(i%2)*.37,.12,.22,.49);
  for(const x of [3,5.5])box(env,wood,x,1.08,-8.7,.09,1.96,.09);
  box(env,wood,4.25,1.99,-8.7,2.7,.09,.09);
  for(let i=0;i<3;i++)box(env,["#ba7767","#668e91","#cba561"][i],3.42+i*.76,1.46,-8.7,.61,1.04,.07);

  // Orchard terraces beside the paved southern approach.
  for(const x of [-8.4,-5.7,-3.0])for(const z of [9.0,11.45]){
    cyl(env,wood,x,.69,z,.13,.18,1.18);
    rock(env,"#738d60",x,1.56,z,.77,.81,.72);
    rock(env,"#93aa6b",x-.23,1.86,z+.07,.55,.51,.52);
    for(const side of [-1,1])rock(env,"#bc6550",x+side*.44,1.63,z+.51,.105,.11,.10);
  }
  for(const x of [-8,-5.6,-3.2])box(env,wood,x,.52,9.67,2.22,.11,.12);
  for(const x of [-9.1,-6.8,-4.4,-2.12])box(env,wood,x,.49,9.67,.13,.74,.14);
  for(let row=0;row<19;row++)for(let col=0;col<3;col++){
    box(env,["#b5a995","#bfb39d","#c9bda6"][(row+col)%3],(col-1)*.69,.144,3.36+row*.61,.675,.035,.596);
  }

  addRiver(env);
  const cargoBoat=riverBoat(true);scene.add(cargoBoat);
  let voyage=-.83;
  const moored=riverBoat(false);moored.position.set(5.7,.33,riverZ(5.7)+1.14);
  moored.rotation.y=.09;scene.add(moored);
  env.add(stall(6.95,9.64,"#60878d",3));
  addCityWalls(env);
  const portal = new T.Group();
  portal.position.set(0, .16, wallSpan + 1.92);
  portal.rotation.x = -Math.PI / 2;
  scene.add(portal);
  const glow = new T.MeshBasicMaterial({color: "#55ead7", transparent: true, opacity: .56, depthWrite: false});
  portal.add(new T.Mesh(new T.CircleGeometry(.85, 48), glow));
  const rim = new T.MeshBasicMaterial({color: "#ffdd8a"});
  const arcMaterial = new T.MeshBasicMaterial({color: "#b7fff0"});
  portal.add(new T.Mesh(new T.RingGeometry(.89, .98, 48), rim));
  const arcs = new T.Group();
  arcs.position.z = .012;
  portal.add(arcs);
  for (let i = 0; i < 4; i++) {
    arcs.add(new T.Mesh(new T.RingGeometry(.65, .76, 16, 1, i*Math.PI/2, 1.08), arcMaterial));
  }
  const portalPoint = new T.Vector3();
  const portalButton = document.getElementById("town-portal")!;
  lane(0,13.13,2.05,2.84);
  lane(0,-12.95,1.5,1.75);lane(-1.13,-12.22,3.55,.9);
  lane(-2.52,-9.68,1.04,5.60);
  for(const [x,z] of [[-12,-10],[-11.88,-6],[-11.7,3.7],[-10,12.1],[-6.6,11.72],[3.2,11.66],[12,10.5],[12,-9.6],[4,-11.99],[-2,-11.94]]){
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
  for(const x of [-11.95,11.95])for(const z of [-7.6,-4.9,3.5,9.65]){
    for(const dz of [-.97,.97])box(env,wood,x,.55,z+dz,.15,.96,.15);
    for(const y of [.40,.76])box(env,"#ac8960",x,y,z,.10,.10,2.08);
    rock(env,"#88996a",x-.28,.32,z-.62,.41,.26,.35);
  }
  scene.add(batch(env));
  const shirts=["#587f76","#a7614e","#6e7793","#ad894f","#7f9161","#a37484"];
  const models=shirts.map((c,i)=>civilian(c,i%2===0,i));
  for(const [i,x,z] of [[0,-7.4,-1.87],[1,1.46,-1.5],[2,6.16,-1.52],[3,4.4,4.15],[4,-4.9,.28],[5,-3.05,.13],[2,6.7,10.22],[3,5.73,9.0]]){
    const vendor=models[i].clone();vendor.position.set(x,.12,z);vendor.rotation.y=i===3?Math.PI:-.24;scene.add(vendor);
  }
  const walkers=Array.from({length:36},(_,i)=>{
    const model=models[i%models.length].clone();scene.add(model);
    const side=i%2?-1:1;
    const stop=i%3===0?-7.3:i%3===1?1.55:6.12;
    const lane=.69+(i%5)*.43;
    let route=[[-8.8,lane],[stop-.45,lane],[stop,.17],[stop+.49,lane],[8.65,lane+.1],[8.85,2.91],[-8.75,2.95],[-8.8,lane]];
    if(i>=17) {
      route=i%2 ? [[-10.5,1.4],[-10.5,-7],[-8,-7],[2,-7],[10.5,-7],[10.5,1.4],[-10.5,1.4]]
        : [[0,2.45],[0,10.4],[4.6,10.4],[5.45,9.25],[4.4,10.17],[.32,10.4],[.32,2.45],[0,2.45]];
    }
    if(i>=27){
      const x=i%2?13.6:-13.6;
      route=i%3 ? [[x,1.4],[x,-14.25],[0,-14.25],[-x,-14.25],[-x,1.4],[x,1.4]]
        : [[0,10.4],[x,10.4],[x,14.1],[0,14.1],[0,10.4]];
    }
    if(side<0)route.reverse();
    return {model,route,index:i%(route.length-1),progress:(i*.37)%1,wait:0,speed:.77+(i%4)*.11,phase:i*1.7};
  });
  const radius = Math.hypot(4,23.1), initialYaw = Math.atan2(4,23.1);
  const render = (renderer:T.WebGLRenderer,dt:number,pageHeight:number,
    {angle,zoomCenter,camera}: {angle:number; zoomCenter:T.Vector2; camera:T.OrthographicCamera})=>{
    arcs.rotation.z += dt * .85;
    glow.opacity = .50 + .16 * Math.sin(arcs.rotation.z * 3);
    millWheel.rotation.z+=dt*.42;
    voyage+=dt*.071;
    const bx=16.5*Math.sin(voyage),vx=16.5*Math.cos(voyage);
    const bz=riverZ(bx)-.32+.48*Math.cos(voyage);
    cargoBoat.position.set(bx,.33+.016*Math.sin(voyage*28),bz);
    cargoBoat.rotation.y=-Math.atan2((.1484*Math.cos(bx*.28)-.1196*Math.cos(bx*.52))*vx-.48*Math.sin(voyage),vx);
    for(const w of walkers){
      const a=w.route[w.index],b=w.route[w.index+1];
      if(w.wait<=0){
        w.progress+=dt*w.speed/Math.max(.01,Math.hypot(b[0]-a[0],b[1]-a[1]));
        w.phase+=dt*w.speed*10;
      } else w.wait-=dt;
      const t=Math.min(1,w.progress),stride=w.wait>0?0:Math.sin(w.phase);
      const x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t;
      const bridgeLift=Math.abs(x)<.97 ? bridgeRise(z)+.055*(Math.abs(z-riverZ(0))<bridgeSpan?1:0) : 0;
      w.model.position.set(x,.16+bridgeLift+.025*Math.abs(stride),z);
      w.model.rotation.y=w.wait>0&&a[1]===.17?Math.PI:Math.atan2(b[0]-a[0],b[1]-a[1]);
      w.model.children[1].rotation.x=stride*.46;w.model.children[2].rotation.x=-stride*.46;
      if(w.progress>=1){w.progress=0;w.index=(w.index+1)%(w.route.length-1);if(b[1]===.17)w.wait=1.7;}
    }
    const {clientWidth:w,clientHeight:h}=renderer.domElement;
    const half=townScale*Math.max(19.2,w/pageHeight*11.9);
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
    for (const {button,anchor} of facilities) {
      portalPoint.copy(anchor).project(camera);
      button.style.left = ((1 + portalPoint.x) * w / 2) + "px";
      button.style.top = ((1 - portalPoint.y) * h / 2) + "px";
    }
    portalPoint.copy(portal.position).project(camera);
    portalButton.style.left = ((1 + portalPoint.x) * w / 2) + "px";
    portalButton.style.top = ((1 - portalPoint.y) * h / 2) + "px";
    portalButton.style.setProperty("--portal-hit-size", Math.max(44, w * camera.zoom / half) + "px");
  };
  const targets = facilities.map(f => f.model.children[0]);
  return {render, pick: (ray:T.Raycaster) => ray.intersectObjects(targets,false)[0]?.object.name};
}
