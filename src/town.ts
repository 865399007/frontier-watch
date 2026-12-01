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
  box(g,tavern?"#e0ccb0":"#dac3a6",0,h/2+.20,0,w,h,d);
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
function shopAwning(g:T.Group,width:number,color:string){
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
const wallSpan = 26, wallWidth = 39;
const channelRows = [-8, 7.8];
const bridgeXs = [-24, -9, 0, 10, 26];
function channelZ(x:number,row:number){
  return row+.50*Math.sin(x*.22+row)+.34*Math.sin(x*.39);
}
function bridgeRise(offset:number){
  return Math.max(0,1-(offset/2.25)**2)*.92;
}

function addWaterways(env:T.Group,scene:T.Scene){
  const water:number[]=[];
  function ribbon(left:T.Vector3[],right:T.Vector3[]){
    for(let i=1;i<left.length;i++){
      for(const pt of [left[i-1],left[i],right[i-1],right[i-1],left[i],right[i]])
        water.push(pt.x,.185,pt.z);
      for(const bank of [left,right]){
        const a=bank[i-1],b=bank[i];
        beam(env,"#b9ae94",[a.x,.21,a.z],[b.x,.21,b.z],.20);
      }
    }
  }
  for(const row of channelRows){
    const north:T.Vector3[]=[],south:T.Vector3[]=[];
    for(let x=-38;x<=38;x++){
      const mid=channelZ(x,row), width=1.25+.13*Math.sin(x*.37);
      north.push(new T.Vector3(x,0,mid-width));south.push(new T.Vector3(x,0,mid+width));
    }
    ribbon(north,south);
    for(const x of bridgeXs){
      const mid=channelZ(x,row),width=x===0?4.35:2.05;
      for(let i=0;i<14;i++){
        const z=-2.25+i*4.5/14,end=z+4.5/14;
        const h=.20+bridgeRise(z),nh=.20+bridgeRise(end);
        const slab=box(env,i%3?"#d7c6a6":"#c5b499",x,(h+nh)/2,mid+(z+end)/2,width,.20,Math.hypot(end-z,nh-h)+.018);
        slab.rotation.x=-Math.atan2(nh-h,end-z);
        for(const side of [-1,1]){
          const xx=x+side*(width/2-.08);
          beam(env,stone,[xx,h+.48,mid+z],[xx,nh+.48,mid+end],.10);
          if(i%3===0)box(env,stone,xx,h+.24,mid+z,.13,.60,.13);
        }
      }
    }
  }
  const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(water,3));geo.computeVertexNormals();
  const clock={value:0};
  scene.add(new T.Mesh(geo,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{clock},
    vertexShader:`varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float clock;void main(){
      float w=sin(p.y*8.+sin(p.x*3.+clock*.3)*1.7-clock*.7);
      float glint=smoothstep(.87,.99,w)*smoothstep(.35,.88,sin(p.x*6.+p.y*2.));
      gl_FragColor=vec4(mix(vec3(.12,.36,.36),vec3(.22,.47,.44),.5+.5*sin(p.x*.32+p.y*.21))+glint*.09,1.);
      #include <colorspace_fragment>
    }` })));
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
function addCityWalls(env:T.Group) {
  const span=wallSpan, clay="#bbab99", coping="#9a9286";
  function wall(parent:T.Group,start:number,end:number) {
    const length=end-start,mid=(start+end)/2;
    box(parent,"#a39787",mid,.28,0,length,.50,.86);
    box(parent,clay,mid,1.12,0,length,1.85,.96);
    box(parent,"#ad9e89",mid,.33,.12,length,.51,1.14);
    box(parent,coping,mid,2.09,0,length,.15,1.06);
    const bays=Math.ceil(length/.88);
    for(let i=0;i<bays;i++)
      box(parent,"#c4b5a0",start+(i+.5)*length/bays,2.32,.31,.53,.39,.36);
  }
  for(let side=0;side<4;side++){
    const line=new T.Group();
    line.rotation.y=side*Math.PI/2;
    line.position.set(wallWidth*Math.sin(line.rotation.y),0,span*Math.cos(line.rotation.y));env.add(line);
    const extent=side%2?span:wallWidth;
    if(side===2){
      const points=[[-extent,0],[-16,.9],[-10,3.6],[10,3.6],[16,.9],[extent,0]];
      for(let i=1;i<points.length;i++){
        const [x,z]=points[i-1],[xx,zz]=points[i];
        const section=new T.Group();section.position.set(x,0,z);
        section.rotation.y=-Math.atan2(zz-z,xx-x);line.add(section);
        wall(section,0,Math.hypot(xx-x,zz-z));
      }
      continue;
    }
    if(side%2){
      wall(line,-extent,-1.55);wall(line,1.55,extent);
      const gate=new T.Group();gate.scale.setScalar(.70);addSouthGate(gate,false);line.add(gate);
      continue;
    }
    const center=0;
    wall(line,-extent,-2.65);wall(line,2.65,extent);
    const gate=new T.Group();gate.position.x=center;line.add(gate);
    addSouthGate(gate);
    gate.scale.set(1.19,1.1,1.08);
  }
  for(const [x,z] of [
    ...[-wallWidth,wallWidth].flatMap(x=>[-span,-8,9,span].map(z=>[x,z])),
    ...[-16,16].map(x=>[x,-span-.9]),...[-10,10].map(x=>[x,-span-3.6]),[-6,span],[6,span]
  ]){
    const tower=new T.Group();tower.position.set(x,0,z);env.add(tower);
    const bastion=cyl(tower,clay,0,1.16,0,1.36,1.66,2.32,4);
    bastion.rotation.y=Math.PI/4;
    tower.scale.set(1.14,1.24,1.14);
    box(tower,coping,0,2.06,0,1.91,.20,1.91);
    for(const dx of [-.60,.60])for(const dz of [-.60,.60])cyl(tower,vermilion,dx,2.55,dz,.09,.105,.9);
    box(tower,"#93543d",0,2.38,0,1.58,.63,1.58);
    for(const side of [-1,1]){
      box(tower,dark,0,2.47,side*.804,1.31,.28,.05);
      for(const dx of [-.59,0,.59])box(tower,vermilion,dx,2.47,side*.85,.09,.43,.10);
    }
    roof(tower,2.48,2.48,3,.83,roofColors);
    if(Math.abs(z)===span){
      cyl(tower,wood,0,4.35,0,.034,.047,1.03,7);
      const fabric=new T.BufferGeometry();
      fabric.setAttribute("position",new T.Float32BufferAttribute([
        0,4.79,0,.48,4.70,.09,0,4.45,0, 0,4.45,0,.48,4.70,.09,.49,4.41,.09,
        .48,4.70,.09,.85,4.74,-.04,.49,4.41,.09],3));
      fabric.computeVertexNormals();
      tower.add(new T.Mesh(fabric,new T.MeshStandardMaterial({color:"#b95843",side:T.DoubleSide})));
    }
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
  const corners=[[-1.14,-.72],[1.14,-.72],[1.14,.72],[-1.14,.72]];
  for(let i=0;i<4;i++){
    const [x,z]=corners[i],[nx,nz]=corners[(i+1)%4];
    const vertices:number[]=[];
    for(let k=0;k<6;k++){
      const edge=(t:number)=>[x+(nx-x)*t,1.98-.16*Math.sin(Math.PI*t),z+(nz-z)*t];
      const a=edge(k/6), b=edge((k+1)/6);
      vertices.push(0,2.36,-.08,...a,...b,...a,a[0],a[1]-.16,a[2],...b,
        b[0],b[1]-.16,b[2],...b,a[0],a[1]-.16,a[2]);
    }
    const cloth=new T.BufferGeometry();
    cloth.setAttribute("position",new T.Float32BufferAttribute(vertices,3));cloth.computeVertexNormals();
    g.add(new T.Mesh(cloth,new T.MeshStandardMaterial({color:tint,side:T.DoubleSide})));
    cyl(g,wood,x,1.05,z,.043,.056,2.05,7);
    cyl(g,"#cfab69",x,2.10,z,.052,.073,.16,7);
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
function meadowTexture(){
  const canvas=document.createElement("canvas");canvas.width=canvas.height=512;
  const ctx=canvas.getContext("2d")!;
  let seed=73;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  ctx.fillStyle="#bdc58e";ctx.fillRect(0,0,512,512);
  for(let i=0;i<2800;i++){
    const x=rand()*512,y=rand()*512,r=i<300?6+rand()*28:.6+rand()*2.0;
    ctx.fillStyle=i%3?"rgba(144,155,91,.12)":"rgba(231,220,165,.23)";
    ctx.beginPath();ctx.ellipse(x,y,r,r*(.32+.44*rand()),rand()*2,0,Math.PI*2);ctx.fill();
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(1/52,1/52);
  return map;
}
function districtSign(scene:T.Scene,text:string,x:number,y:number,z:number){
  const canvas=document.createElement("canvas");
  canvas.width=96;canvas.height=66*text.length+48;
  const ctx=canvas.getContext("2d")!, h=canvas.height;
  ctx.beginPath();ctx.moveTo(48,3);ctx.lineTo(67,13);ctx.lineTo(87,16);
  ctx.lineTo(87,h-16);ctx.lineTo(48,h-4);ctx.lineTo(9,h-16);ctx.lineTo(9,16);
  ctx.lineTo(29,13);ctx.closePath();ctx.fillStyle="#f4e9cd";ctx.fill();
  ctx.lineWidth=5;ctx.strokeStyle="#83684e";ctx.stroke();
  ctx.fillStyle="#493727";ctx.font="bold 53px serif";ctx.textAlign="center";
  [...text].forEach((char,i)=>ctx.fillText(char,48,71+i*62));
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  const sign=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false}));
  sign.scale.set(1.96,1.96*h/96,1);sign.position.set(x,y,z);scene.add(sign);
}

export function makeTown() {
  const scene=new T.Scene(),env=new T.Group();
  // Cool skylight keeps shaded tiles legible while the sun warms exposed stone.
  const sky = new T.HemisphereLight(0xe1ecf6, 0xd9c4a5, 1.58);
  const sun = new T.DirectionalLight(0xffe9cf, 3.48);
  sun.position.set(-20, 32, 11);
  sun.castShadow = true;
  scene.add(sky, sun);
  Object.assign(sun.shadow.camera,{left:-53,right:53,top:50,bottom:-50});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.035;sun.shadow.bias=-.00025;
  // Follow the curtain wall, with a shallow threshold for the south gate guards.
  const w=wallWidth+.65, d=wallSpan+.65;
  const footprint=[[-w,d],[-3.5,d],[-3.5,d+2.1],[3.5,d+2.1],[3.5,d],[w,d],
    [w,-d],[16,-d-.9],[10,-d-3.6],[-10,-d-3.6],[-16,-d-.9],[-w,-d]];
  const outlineShape=new T.Shape(footprint.map(([x,z])=>new T.Vector2(x,-z)));
  for(const [color,depth,y] of [["#8c7957",1.28,-1.41],["#c1c58f",.16,-.14]] as const){
    const geo=new T.ExtrudeGeometry(outlineShape,{depth,bevelEnabled:true,bevelSize:.12,bevelThickness:.09,bevelSegments:1});
    const meadow=y>-.2;
    const material=meadow ? new T.MeshStandardMaterial({map:meadowTexture()}) : new T.MeshStandardMaterial({color});
    const mesh=new T.Mesh(geo,material);
    mesh.rotation.x=-Math.PI/2;mesh.position.y=y;
    mesh.receiveShadow=true;
    if(meadow)scene.add(mesh);else env.add(mesh);
  }
  const lane=(x:number,z:number,w:number,d:number) => box(env,"#d9c8a9",x,.105,z,w,.065,d);
  lane(0,.5,5.25,52);
  for(const x of [-24,-9,10,26])lane(x,0,2.3,48);
  for(const z of [-11.3,-5,.0,5,10.9,21.8])lane(0,z,73,1.8);
  lane(-16,0,15.4,12.2);lane(15,0,12.2,12.2);
  for(let row=-23;row<26;row++)for(let col=-2;col<=2;col++){
    box(env,(row+col)%3?"#dfd0b2":"#d7c5a5",col*.96,.15,row,.95,.055,.98);
  }
  for(const side of [-1,1]){
    for(let i=0;i<4;i++){
      const z=-10.5+i*8.7,x=side*3.52;
      box(env,wood,x,1.75,z,.085,3.36,.085);
      box(env,"#ae5341",x+.28,2.55,z,.62,1.32,.065);
      box(env,"#dbba71",x+.28,2.55,z+.04,.13,.66,.04);
    }
  }
  const bellTower=new T.Group();
  bellTower.position.set(0,0,2.1);bellTower.scale.set(1.32,1.33,1.20);addSouthGate(bellTower,false);
  box(bellTower,"#a55e45",0,6.03,0,2.45,.9,1.28);
  roof(bellTower,3.65,2.26,6.49,.76,roofColors);env.add(bellTower);
  // These three landmarks remain separate meshes for picking after the town is batched.
  const tavern = house(24,17.3,4.45,3.15,true);
  tavern.rotation.y=.06;
  shopAwning(tavern,3.65,"#b76546");
  for (const x of [-1.65,1.62]) {
    rock(tavern,"#96634a",x,.62,1.70,.35,.48,.35);
    cyl(tavern,"#b95543",x,1.04,1.70,.21,.19,.12);
  }
  box(tavern,wood,-2.12,2.52,1.9,.1,.12,1.32);
  box(tavern,"#ab4c37",-2.12,1.94,2.34,.07,1.03,.53);
  const jewels = house(-17,-4.3,3.95,2.85,true);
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
  const arsenal=house(-28.0,16.4,5.0,2.86,true);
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
  arsenal.rotation.y=.02;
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
  // A separate northern compound, with galleries framing the raised main hall.
  const palace=new T.Group();palace.position.set(0,0,1.6);palace.scale.set(1.48,1.19,1.18);env.add(palace);
  box(palace,"#d9c8a9",0,.13,-16.9,13.4,.10,10.8);
  for(let r=0;r<6;r++)for(let c=0;c<5;c++)
    box(palace,(r+c)%3?"#d3c4a6":"#dccab0",(c-2)*1.15,.16,-16.45+r*.77,1.13,.055,.75);
  const hall=house(0,-20.0,6.8,3.22,true);
  hall.scale.set(1.10,1.08,1.08);hall.position.y=.65;palace.add(hall);
  box(palace,"#c0ad8e",0,.45,-20.0,8,.84,4.0);
  for(let i=0;i<4;i++)box(palace,"#d2c2a3",0,.17+i*.11,-16.95-i*.32,3.8,.19+i*.22,.40);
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
  const courtGate=new T.Group();courtGate.position.set(0,0,-11.6);courtGate.scale.setScalar(.76);
  addSouthGate(courtGate,false);palace.add(courtGate);
  for(const side of [-1,1]){
    box(palace,stone,side*6.45,.91,-17,.48,1.80,10.9);
    box(palace,stone,side*4.28,.91,-11.6,4.5,1.80,.56);
    box(palace,"#7c8275",side*4.28,1.84,-11.6,4.56,.16,.67);
    // Carved stone rails and capped newels frame the stairs to the audience hall.
    for(let i=0;i<5;i++){
      const x=side*(2.1+i*.46);
      box(palace,"#ddcfb7",x,1.12,-18.12,.14,.65,.14);
      cyl(palace,"#e4d7bf",x,1.50,-18.12,.05,.14,.16,8);
    }
    for(const y of [1.06,1.33])box(palace,"#d3c5ac",side*3.02,y,-18.12,1.84,.10,.11);
    for(const z of [-15.1,-13.2]){
      box(palace,"#978f7b",side*3.40,.25,z,1.38,.22,1.0);
      pine(palace,side*3.40,z,.58,.35);
    }
    const gallery=house(side*5.20,-17.25,6.55,1.6);
    gallery.rotation.y=-side*Math.PI/2;palace.add(gallery);
    for(const z of [-21.85,-12.55]){
      const lookout=house(side*5.92,z,1.52,1.71);lookout.scale.setScalar(.85);palace.add(lookout);
    }
  }

  // Northern civic compounds and southern service yards face the main streets.
  function court(x:number,z:number,w:number,d:number){
    box(env,"#dbcba8",x,.13,z,w,.11,d);
    for(const side of [-1,1]){
      box(env,stone,x+side*w/2,.60,z,.31,1.14,d);
      box(env,"#7b8479",x+side*w/2,1.19,z,.41,.12,d);
      box(env,stone,x+side*(w/4+.56),.55,z+d/2,w/2-1.12,1.03,.34);
    }
    box(env,stone,x,.58,z-d/2,w,1.12,.35);
    for(let i=0;i<3;i++)box(env,"#cfbea1",x,.17+i*.08,z+d/2+.63-i*.32,2.32,.15+i*.14,.33);
  }
  court(-25,-17.7,16.4,10.4);court(25,-17.7,16.5,10.4);
  court(25,17.6,17.4,10.5);court(-28,17.2,14.6,10.0);
  function residence(x:number,z:number,w:number,h:number,angle=0,upper=false){
    const g=house(x,z,w,h,upper);g.rotation.y=angle;env.add(g);return g;
  }
  for(const x of [-25,25]){
    const seat=residence(x,-20.1,5.35,2.66,0,true);
    roof(seat,3.76,2.31,3.71,.75,roofColors);
    for(const side of [-1,1])residence(x+side*5.55,-16.7,3.55,1.87,-side*.12);
  }
  const tea=residence(19.0,-1.45,4.45,3.18,0,true);shopAwning(tea,3.55,"#789387");
  for(const [x,z,w,h,a] of [
    [-33,-2.5,3.5,1.85,.16],[-29,.2,3.1,1.60,-.08],[-25,3.4,3.0,2.23,.23],
    [-12.7,-4.0,3.23,2.2,.07],[-6.3,-4.5,2.65,1.95,0],[-33,4.3,2.65,1.8,0],
    [12,-2.5,3.95,2.32,-.10],[30,-4.2,3.15,1.96,.13],[34,3.4,2.44,1.58,-.48],
    [-16.4,13.6,4.3,2.1,0],[-14.2,19.4,3.65,1.83,-.02],[-34,19.3,2.85,1.86,.15],
    [-30,12.6,3.20,1.73,0],[-22,20.3,2.42,1.53,-.12],[-6.6,15.9,3.5,1.98,.10],
    [7.1,19.5,3.14,1.7,0],[13.7,15.1,4.4,2.17,0],[17.3,11.7,2.53,1.78,0],
    [30.3,19.0,3.05,1.86,-.08],[21,12.7,3.15,1.69,.1],[33.7,12.3,2.82,1.80,-.22],
    [-14.6,-15,2.9,1.67,0],[13,-14.8,3.16,1.79,0]
  ])residence(x,z,w,h,a);
  // Small wings and open-front counters give the market and inn their varied rooflines.
  for(const [x,z,w,h] of [[-28.2,2.0,2.2,1.58],[-18.9,-4.6,1.75,1.65],[14.65,-3.3,1.95,1.77],
    [20.2,17.8,2.20,1.88],[-11.8,13.6,2.40,1.70],[10.8,14.1,2.03,1.91]]){
    const shop=residence(x,z,w,h);
    shopAwning(shop,w*.96,z<3?"#9c7550":"#7e9080");
  }
  // Tiled thresholds, planting beds and descending steps line the northern terrace.
  for(const x of [-25,25]){
    for(const side of [-1,1]){
      box(env,"#aeaa87",x+side*4.4,.23,-13.4,4.1,.28,.77);
      for(let i=0;i<5;i++)
        rock(env,i%2?"#94a468":"#80925e",x+side*4.4+(i-2)*.73,.53,-13.4,.48,.33,.39);
    }
    for(let i=0;i<4;i++)box(env,"#c6b99e",x,.17+i*.10,-11.4-i*.33,2.87,.13+i*.16,.34);
  }
  // A furnace with a dark firebox, a timber working bench and drying racks fills the workshop yard.
  const kiln=new T.Group();kiln.position.set(-32.3,0,15.0);env.add(kiln);
  rock(kiln,"#ad7757",0,.71,0,.88,.75,.67);
  cyl(kiln,"#9c7257",-.2,1.51,-.10,.23,.35,1.22,10);
  rock(kiln,"#654c3c",.06,.51,.59,.40,.33,.095);
  for(let i=0;i<5;i++)cyl(kiln,i%2?"#9d7556":"#748e7d",1.08+i%2*.32,.42,(i-2)*.28,.13,.18,.38,7);
  // A stone-edged koi pond fills the garden east of the teahouse.
  const pond=cyl(env,stone,30.9,.18,.4,2.66,2.78,.28,16);pond.scale.x=1.44;
  const pool=cyl(env,"#72ada1",30.9,.34,.4,2.50,2.50,.045,16);pool.scale.x=1.44;
  for(let i=0;i<17;i++){
    const a=i*2.40,r=1.80+.32*Math.sin(i*5);
    cyl(env,i%3?"#829d68":"#9da46d",30.9+r*1.35*Math.cos(a),.375,.4+r*Math.sin(a),.13,.13,.018,7);
  }
  for(let i=0;i<19;i++){
    const a=i*Math.PI*2/19;
    if(Math.cos(a)>.60)continue;
    const x=30.9+3.63*Math.cos(a),z=.4+2.53*Math.sin(a);
    rock(env,i%2?"#a7a18a":"#928f78",x,.38,z,.36,.33,.32);
    if(i%3===0)rock(env,"#8d9e64",x,.58,z+.18,.46,.32,.36);
  }
  // A timber tea terrace overlooks the pond from its western bank.
  const deckX=27.25,deckZ=.55;
  for(let i=0;i<11;i++)box(env,i%3?"#b89367":"#a9815b",deckX,.41,deckZ+(i-5)*.31,2.34,.17,.298);
  for(const dz of [-1.5,-.75,0,.75,1.5])box(env,wood,deckX+1.08,.79,deckZ+dz,.10,.84,.10);
  box(env,"#956e4d",deckX+1.08,1.11,deckZ,.13,.12,3.18);
  for(const dz of [-.87,.87]){
    cyl(env,wood,deckX,.63,deckZ+dz,.12,.20,.31,8);
    cyl(env,"#a47950",deckX,.84,deckZ+dz,.42,.42,.11,12);
    for(const dx of [-.20,.20])cyl(env,"#dfcfad",deckX+dx,.95,deckZ+dz,.07,.05,.11,8);
    for(const dx of [-.66,.66])cyl(env,wood,deckX+dx,.61,deckZ+dz,.23,.18,.27,8);
  }
  // Cargo landings line the inner canal at the workshop and commercial quarter.
  for(const [x,row] of [[-19,7.8],[14,-8]]){
    const z=channelZ(x,row)+1.24;
    for(let i=0;i<10;i++)box(env,i%3?"#ad895d":"#ba9a6e",x+(i-4.5)*.33,.40,z,.32,.15,1.28);
    for(const dx of [-1.48,1.48])cyl(env,dark,x+dx,.42,z-.55,.085,.11,.68,8);
    for(const dx of [-.82,-.25,.32]){
      box(env,"#a88056",x+dx,.68,z+.2,.51,.43,.46);
      box(env,"#745c41",x+dx,.68,z+.2,.09,.45,.48);
    }
  }
  // Flank the central tower with planted terraces and tile the public forecourt.
  for(const side of [-1,1]){
    box(env,"#b8aa92",side*3.45,.26,2.2,1.14,.36,3.15);
    for(const dz of [-.93,0,.93])rock(env,"#889866",side*3.45,.53,2.2+dz,.48,.31,.52);
  }
  for(let row=0;row<6;row++)for(let col=0;col<7;col++)
    box(env,["#e2d1b3","#d9c7a6","#decdaf"][(col+row)%3],-20.1+col*1.46,.155,-2.9+row*1.40,1.44,.048,1.38);
  // Shelving, book desks and a reading pavilion distinguish the academy from the magistrate's hall.
  for(const side of [-1,1]){
    for(const z of [-18.1,-16.4]){
      const x=25+side*2.5;
      box(env,wood,x,.65,z,1.34,.12,.61);
      for(const dx of [-.5,.5])box(env,dark,x+dx,.39,z,.11,.51,.37);
      for(let i=0;i<4;i++)box(env,i%2?"#b8a076":"#668581",x-.45+i*.27,.76,z,.23,.085,.39);
    }
  }
  const pavilion=new T.Group();pavilion.position.set(34.7,0,1.75);env.add(pavilion);
  for(const dx of [-.79,.79])for(const dz of [-.69,.69])cyl(pavilion,vermilion,dx,1.02,dz,.09,.11,1.82,7);
  roof(pavilion,2.56,2.32,1.99,.94,roofColors);
  for(const [name,x,y,z] of [["皇城",-6.1,7.8,-20.2],["府衙",-26.7,4.8,-16.1],
    ["学府",23.5,5.2,-18.2],["商业街",-15.4,4.5,.8],["茶楼",19.3,5.6,-1.0],
    ["工坊",-30.8,4.8,19.4],["客栈",29.7,5.1,16.2]] as const)districtSign(scene,name,x,y,z);
  const booths=[
    [-21,-3.7,"#bf7150",0],[-10.2,-2.8,"#cdaa56",1],[-16.6,-.6,"#638e92",2],
    [-19.7,2.4,"#a76545",0],[-13,2.5,"#c6a069",1],[-8.4,3.9,"#77938a",3],
    [-21.5,5.1,"#769293",2],[-11.7,5.2,"#bc7058",0],[8.5,-1.4,"#c79851",0],
    [15,2.8,"#81966d",1],[21.8,3.4,"#b07954",2],[-32.2,14.7,"#aa8861",2]
  ] as const;
  for(const [x,z,color,goods] of booths)env.add(stall(x,z,color,goods));
  function grove(x:number,z:number,count:number){
    for(let i=0;i<count;i++){
      const a=i*2.40+x,r=.91*Math.sqrt(i);
      pine(env,x+r*Math.cos(a),z+r*Math.sin(a),.64+.44*Math.abs(Math.sin(x+i*7)),.5+.5*Math.cos(z+i*3));
    }
  }
  for(const [x,z,n] of [[-34,-21,3],[-32,-13.7,3],[-17,-21.7,4],[-13,-21,3],
    [14,-21,4],[32,-21,4],[35,-14.2,4],[30,-11.5,2],[-35,-5.8,3],[-35,1.6,3],
    [-27,5.7,2],[-5.7,5.2,2],[6.5,-4,3],[23.7,.1,3],[35,1,4],[28,5.2,2],
    [-33,10.8,3],[-35,21.7,3],[-21,13.1,3],[-18.5,21.3,3],[-8.4,19.9,3],
    [6.1,13,4],[10.2,22.4,3],[20.0,21.5,2],[34,21.2,4],[33.3,10,3]]){
    grove(x,z,n);
  }
  // Low, continuous grass beds with tapered blades and thinner, shorter margins.
  const grassVertices:number[]=[], grassColors:number[]=[];
  const rootColor=new T.Color("#718455");
  const tipColors=["#99ac6c","#aaba77","#91a568"].map(color=>new T.Color(color));
  for(const [x,z] of [[-20,-13.6],[-19,5.6],[-7.8,-10.6],[17.6,-12.9],[13.5,-5.7],
    [18.1,.95],[18,4.9],[12.8,10.7],[8,16.6],[-6.7,17.8],[-15.4,17.4]]){
    let seed=Math.round((x+30)*397+(z+30)*71);
    const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<260;i++){
      const a=random()*Math.PI*2, r=random()**.60;
      const outline=1+.14*Math.sin(3*a+x)+.11*Math.cos(5*a+z);
      const px=x+1.5*r*outline*Math.cos(a), pz=z+.68*r*outline*Math.sin(a);
      const height=(.25+.30*(1-r))*(.8+.5*random());
      const direction=a+.9*(random()-.5), lean=height*(.32+.56*random());
      const base=.14, width=.047+.025*random();
      const dx=Math.cos(direction), dz=Math.sin(direction);
      const left=[px-dz*width,base,pz+dx*width], right=[px+dz*width,base,pz-dx*width];
      const mid=[px+dx*lean*.24,base+height*.57,pz+dz*lean*.24];
      const tip=[px+dx*lean,base+height,pz+dz*lean];
      grassVertices.push(...left,...right,...mid,...left,...mid,...tip,...mid,...right,...tip);
      const color=tipColors[i%tipColors.length];
      for(const c of [rootColor,rootColor,color,rootColor,color,color,color,rootColor,color])
        grassColors.push(c.r,c.g,c.b);
    }
  }
  const grass=new T.BufferGeometry();
  grass.setAttribute("position",new T.Float32BufferAttribute(grassVertices,3));
  grass.setAttribute("color",new T.Float32BufferAttribute(grassColors,3));
  grass.computeVertexNormals();
  env.add(new T.Mesh(grass,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide})));
  for(const [x,z] of [[-32,17.8],[-30,20.2],[-23,14.4],[-14,1.1],[23.9,11.7]]){
    for(let i=0;i<3;i++){
      box(env,"#aa8359",x+i*.44,.44,z+i%2*.40,.42,.58,.46);
      box(env,"#786148",x+i*.44,.44,z+i%2*.40,.075,.60,.48);
    }
  }
  const cart=new T.Group();cart.position.set(-18.6,0,13.1);cart.rotation.y=1.24;env.add(cart);
  box(cart,wood,0,.58,0,1.09,.14,1.80);
  for(const side of [-1,1]){
    const wheel=cyl(cart,dark,side*.59,.47,0,.44,.44,.11,12);wheel.rotation.z=Math.PI/2;
    const hub=cyl(cart,"#b28c58",side*.66,.47,0,.18,.18,.13,8);hub.rotation.z=Math.PI/2;
    box(cart,"#a68355",side*.5,.82,0,.09,.44,1.80);
    beam(cart,wood,[side*.44,.60,.64],[side*.34,.33,2.03],.095);
  }
  for(const dz of [-.52,.04,.57])rock(cart,"#b99a63",0,.86,dz,.44,.26,.36);
  for(const [x,z,angle] of [[5.7,5.1,.4],[-5.4,-10.45,1.30],[7.4,-10.65,1.82],[29.6,14.4,-.2]]){
    const wagon=cart.clone();wagon.position.set(x,0,z);wagon.rotation.y=angle;env.add(wagon);
  }
  const horse=new T.Group();horse.position.set(-16.9,0,13.4);horse.rotation.y=1.16;env.add(horse);
  rock(horse,"#996c4b",0,.85,0,.27,.33,.58);
  const neck=rock(horse,"#8e6446",0,1.19,.43,.17,.37,.20);neck.rotation.x=.34;
  rock(horse,"#926747",0,1.43,.64,.15,.17,.25);
  for(const side of [-1,1]){
    cyl(horse,dark,side*.09,1.65,.57,.018,.058,.19,6);
    for(const dz of [-.36,.35])beam(horse,"#77563e",[side*.15,.73,dz],[side*.18,.13,dz+.055],.098);
  }
  rock(horse,dark,0,.66,-.54,.09,.32,.11);
  const waterClock=addWaterways(env,scene);
  const cargoBoat=riverBoat(true);scene.add(cargoBoat);
  let voyage=-.83;
  const freight=riverBoat(false);freight.position.set(-19,.33,channelZ(-19,7.8)-.5);scene.add(freight);
  const landingZ=wallSpan+1.72;
  addCityWalls(env);
  const portal = new T.Group();
  portal.position.set(0, .41, landingZ);
  portal.scale.setScalar(.96);
  portal.renderOrder = 20;
  portal.rotation.x = -Math.PI / 2;
  scene.add(portal);
  const glow = new T.MeshBasicMaterial({color: "#55ead7", transparent: true, opacity: .56, depthTest: false, depthWrite: false});
  portal.add(new T.Mesh(new T.CircleGeometry(.85, 48), glow));
  const rim = new T.MeshBasicMaterial({color: "#ffdd8a", transparent:true, depthTest:false, depthWrite:false});
  const arcMaterial = new T.MeshBasicMaterial({color: "#b7fff0", transparent:true, depthTest:false, depthWrite:false});
  portal.add(new T.Mesh(new T.RingGeometry(.89, .98, 48), rim));
  const arcs = new T.Group();
  arcs.renderOrder=21;
  arcs.position.z = .012;
  portal.add(arcs);
  for (let i = 0; i < 4; i++) {
    const arc=new T.Mesh(new T.RingGeometry(.65, .76, 16, 1, i*Math.PI/2, 1.08), arcMaterial);
    arc.renderOrder=22;arcs.add(arc);
  }
  const portalPoint = new T.Vector3();
  const portalButton = document.getElementById("town-portal")!;
  scene.add(batch(env));
  const shirts=["#587f76","#a7614e","#6e7793","#ad894f","#7f9161","#a37484"];
  const models=shirts.map((c,i)=>civilian(c,i%2===0,i));
  for(const [i,x,z] of [[0,-1.5,-18.6],[1,1.5,-18.6],[2,-25,-16],[3,25,-15],
    [4,31,14],[5,-30.5,19.8],[3,-6.8,14.1],[2,8.3,3.2],[1,28.6,2.6],[4,-14.4,-16.6]]){
    const resident=models[i].clone();resident.position.set(x,.18,z);resident.rotation.y=x*.6;scene.add(resident);
  }
  for(const [i,[x,z]] of booths.entries()){
    const vendor=models[i%models.length].clone();vendor.position.set(x,.16,z-.82);scene.add(vendor);
  }
  const routes=[
    [[-.75,23],[-.75,5.2],[-3.5,4.8],[-3.5,-1],[-.65,-3],[-.65,-11.0],[.7,-11.0],[.7,-3],[3.4,-1],[3.4,5],[.65,6],[.65,23],[-.75,23]],
    [[-24,-10.9],[-24,-5.2],[-22,-1.2],[-11,-1.2],[-9,1],[-9,10.8],[-24,10.8],[-24,-10.9]],
    [[10,-11],[10,-5],[17,-5],[24,-5],[26,-5],[26,-11],[10,-11]],
    [[10,5.1],[26,5.1],[26,10.8],[10,10.8],[10,5.1]],
    [[-34,10.9],[-9,10.9],[-9,22.2],[-34,22.2],[-34,10.9]]
  ];
  const walkers=Array.from({length:54},(_,i)=>{
    const model=models[i%models.length].clone();scene.add(model);
    const route=routes[i%routes.length].slice();
    if(i%2)route.reverse();
    return {model,route,index:i%(route.length-1),progress:(i*.37)%1,wait:0,speed:.77+(i%4)*.11,phase:i*1.7};
  });
  // At this distance the front wall appears about a fifth wider than the rear wall.
  const distance = 220;
  const pitch = Math.PI * .220;
  const radius = distance * Math.cos(pitch);
  const render = (renderer:T.WebGLRenderer,dt:number,pageHeight:number,
    {angle,zoomCenter,camera}: {angle:number; zoomCenter:T.Vector2; camera:T.PerspectiveCamera})=>{
    arcs.rotation.z += dt * .85;
    glow.opacity = .50 + .16 * Math.sin(arcs.rotation.z * 3);

    waterClock.value+=dt;
    voyage+=dt*.071;
    // The covered ferry works the open reach between the western bridges.
    const bx=-16.6+5.45*Math.sin(voyage),vx=5.45*Math.cos(voyage);
    const bz=channelZ(bx,7.8)+.32*Math.cos(voyage);
    const slope=.11*Math.cos(bx*.22+7.8)+.1326*Math.cos(bx*.39);
    cargoBoat.position.set(bx,.33+.012*Math.sin(voyage*28),bz);
    cargoBoat.rotation.y=-Math.atan2(slope*vx-.32*Math.sin(voyage),vx);
    for(const w of walkers){
      const a=w.route[w.index],b=w.route[w.index+1];
      if(w.wait<=0){
        w.progress+=dt*w.speed/Math.max(.01,Math.hypot(b[0]-a[0],b[1]-a[1]));
        w.phase+=dt*w.speed*10;
      } else w.wait-=dt;
      const t=Math.min(1,w.progress),stride=w.wait>0?0:Math.sin(w.phase);
      const x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t;
      const bridgeLift=bridgeXs.some(xx=>Math.abs(xx-x)<1) ? Math.max(...channelRows.map(row=>bridgeRise(z-channelZ(x,row)))) : 0;
      w.model.position.set(x,.16+bridgeLift+.025*Math.abs(stride),z);
      w.model.rotation.y=w.wait>0&&a[1]===.17?Math.PI:Math.atan2(b[0]-a[0],b[1]-a[1]);
      w.model.children[1].rotation.x=stride*.46;w.model.children[2].rotation.x=-stride*.46;
      if(w.progress>=1){w.progress=0;w.index=(w.index+1)%(w.route.length-1);if(b[1]===.17)w.wait=1.7;}
    }
    const {clientWidth:w,clientHeight:h}=renderer.domElement;
    const half=Math.max(45.8,w/pageHeight*23.0);
    const vertical=half*h/w;
    camera.position.set(radius*Math.sin(angle),2.0+distance*Math.sin(pitch),1.6+radius*Math.cos(angle));
    camera.lookAt(0,2.0,1.6);
    camera.fov=T.MathUtils.radToDeg(2*Math.atan(vertical/distance));
    const offsetX=zoomCenter.x*w*camera.zoom/2;
    const offsetY=-zoomCenter.y*h*camera.zoom/2+(h-pageHeight)/2;
    camera.setViewOffset(w,h,offsetX,offsetY,w,h);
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
    portalButton.style.setProperty("--portal-hit-size", Math.max(44, portal.scale.x * w * camera.zoom / half) + "px");
  };
  const targets = facilities.map(f => f.model.children[0]);
  return {render, pick: (ray:T.Raycaster) => ray.intersectObjects(targets,false)[0]?.object.name};
}
