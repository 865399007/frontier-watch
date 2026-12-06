import * as T from "three";
import { beam, box, cyl, rock, boulder, pine } from "./art";
import { activeLayout, dist, pt } from "./data";

const palettes: Record<string, string[]> = {
  indigo: ["#84968a","#b7ac93","#d7c7a3","#728f7e","#97a789"],
  fossil: ["#ab9072","#c5a782","#e3ce9e","#95836d","#b19b7c"],
  lotus: ["#859c83","#b4ad88","#e0cfaa","#779a81","#a1ad91"],
  dragonforge: ["#937a69","#af947f","#ceae92","#766f66","#9e897a"],
  harvest: ["#a59d70","#c6b07e","#e2ce9e","#95a26c","#b3ae80"],
  observatory: ["#868395","#aaa0a6","#cfbec1","#747f83","#9c99a3"],
  spore: ["#84956a","#b3a17a","#d5c39d","#788b68","#9ea881"],
  bell: ["#919e9c","#b0b9ac","#d4d6c3","#849391","#abb9ae"],
  aerie: ["#859689","#b5ac8d","#d9ccab","#7d9588","#9fa99a"],
  amber: ["#99885c","#cba673","#e1c18c","#797651","#a59b70"],
  marsh: ["#627e68","#a29775","#c4b48a","#547f73","#849e80"],
  salt: ["#aba488","#ccc4a7","#ede3c7","#829998","#b3b498"],
  kiln: ["#a17458","#c28c68","#e2b38a","#876f58","#bb8569"],
  orchid: ["#869469","#bcb091","#e1cdb0","#71895d","#aca580"],
  tide: ["#748d89","#a6b1a0","#d1cfb3","#678d86","#a0aaa0"],
  crown: ["#818473","#a5a18e","#c9c3a6","#687758","#999a7f"],
};
export const frontierPalette = (id: string) => palettes[id];

function hut(g:T.Group,x:number,z:number,wall:string,roof:string) {
  box(g,wall,x,.95,z,2.55,1.85,1.9);
  for(const side of [-1,1]){
    const slope=box(g,roof,x,2.22,z+side*.55,3.06,.21,1.43);
    slope.rotation.x=side*.52;
    for(const dx of [-1.22,0,1.22]) box(g,"#79634a",x+dx,.96,z+side*.96,.12,1.85,.1);
  }
  box(g,"#4b4a40",x-.55,.65,z+.97,.65,1.3,.08);
  box(g,"#e4bd76",x+.64,1.13,z+.98,.49,.51,.09);
  box(g,"#8a7765",x+.84,2.57,z-.44,.42,1.05,.4);
}
function deck(g:T.Group,x:number,z:number,length:number) {
  for(let i=0;i<length;i++) box(g,i%2?"#ae8a60":"#997959",x+i*.36,.29,z,.34,.19,1.18);
  for(const dx of [0,(length-1)*.36]) for(const dz of [-.47,.47])
    cyl(g,"#715b48",x+dx,.35,z+dz,.08,.10,.92,7);
}
function willow(g:T.Group,x:number,z:number,size:number,flower:boolean) {
  const t=new T.Group();g.add(t);t.position.set(x,0,z);t.scale.setScalar(size);
  cyl(t,"#766348",0,1,0,.19,.34,2.1,7);
  for(let i=0;i<6;i++){
    const a=i*2.4,x1=Math.cos(a),z1=Math.sin(a);
    beam(t,"#79664a",[0,1,0],[x1,2.3,z1],.17);
    rock(t,flower?"#8b809c":"#739569",x1*.78,2.39,z1*.78,.96,.55,.83);
    for(let j=0;j<3;j++) rock(t,flower?(j%2?"#bba1bb":"#a58dad"):(j%2?"#93a778":"#809a70"),
      x1*(1+.18*j),1.94+j*.09,z1+.22*j,.25,.54,.29);
  }
}

export function dressFrontier(g:T.Group,id:string,seed:number,{nodes,roadSpot,position,approaches,path}=activeLayout) {
  const colors=palettes[id];
  if(!colors) return;
  let state=seed;
  const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const village = path[path.length-1];
  // Small patches follow the usable terrain while leaving the road and tower foundations legible.
  for(let i=0;i<175;i++){
    const x=(random()-.5)*28,z=(random()-.5)*17,p=pt(x,z);
    if((x/13.7)**2+(z/8.6)**2>.94 || nodes.some(n=>dist(n,p)<1.35)) continue;
    const road=roadSpot(p);
    if(dist(p,position(road.d,road.lane))<1.24) continue;
    const size=.23+random()*.67;
    const patch=cyl(g,colors[i%2+3],x,.014,z,size,size,.018,9);
    patch.scale.z=.4+random()*.4;patch.rotation.y=random()*6;
    if(i%4===0) boulder(g,colors[4],x,.12,z,size*.42,size*.38,size*.43);
    else if(i%3===0) for(let j=0;j<3;j++)
      cyl(g,colors[3],x+j*.09,.13,z+.06*j,0,.065,.24+random()*.23,4).rotation.z=(j-1)*.22;
  }
  // Frame the entrances so players can read every approach before the first wave.
  const entries = approaches.length ? approaches.map(road => road.points) : [path];
  for (const entry of entries) {
    const start=entry[0], next=entry[1];
    const yaw=Math.atan2(next.x-start.x,next.z-start.z);
    const gate=new T.Group();
    gate.position.set(start.x,0,start.z);gate.rotation.y=yaw;g.add(gate);
    for(const side of [-1,1]){
      const x=side*1.06;
      if(id==="amber" || id==="crown" || id==="kiln"){
        for(let j=0;j<3;j++)
          boulder(gate,colors[j%2?0:4],x+side*.28*j,.37+j*.17,-.38*j,.69,.65+j*.26,.81);
      }else{
        cyl(gate,"#856d51",x,.65,0,.1,.15,1.3,7);
        if(id==="salt" || id==="tide") cyl(gate,"#e8d6ad",x,.91,0,.14,.14,.16,8);
        else rock(gate,id==="marsh"?"#e2be6f":"#b8a1be",x,1.36,0,.19,.25,.18);
      }
    }
  }
  // Group substantial masses into groves and outcrops, leaving open ground between them.
  for(let cluster=0;cluster<23;cluster++){
    const a=cluster*2.4;
    const x=12.3*Math.cos(a),z=7.7*Math.sin(a);
    const p=pt(x,z), near=roadSpot(p);
    if(dist(p,village)<3.45 || dist(p,position(near.d,near.lane))<2.35 || nodes.some(n=>dist(n,p)<2.3)) continue;
    if(g.children.some(o=>Math.hypot(o.position.x-x,o.position.z-z)<1.35 && o.position.y>.45)) continue;
    for(let j=0;j<3;j++){
      const dx=x+.55*Math.cos(j*2.1),dz=z+.5*Math.sin(j*2.1),h=.58+random()*.75;
      if(id==="amber" || id==="kiln" || id==="tide" || id==="salt"){
        const stone=id==="amber"?"#a68b68":id==="kiln"?"#a97155":id==="salt"?"#b5afa0":"#839993";
        boulder(g,stone,dx,h*.36,dz,.78,h*.85,.68);
        if(id==="amber" && j===0) cyl(g,"#e7b958",dx,h+.26,dz,.045,.22,.72,5);
      }else if(id==="crown") pine(g,dx,dz,h*.88,j*.21);
      else {
        cyl(g,"#817051",dx,h*.5,dz,.08,.12,h,7);
        rock(g,id==="marsh"?"#779269":"#85966e",dx,h+.32,dz,.49,h*.72,.48);
      }
    }
  }
  if (id === "indigo") {
    hut(g,-1.8,-6.7,"#d1bd98","#5a858a");
    for(const [x,z] of [[1,-6],[2.4,-6.2],[4,-6]]){
      cyl(g,"#896e54",x,.44,z,.57,.43,.88,12);
      cyl(g,"#4f728a",x,.9,z,.47,.47,.04,16);
    }
    for(const x of [-4,1.4]) box(g,"#80694f",x,1.34,6.4,.16,2.68,.16);
    beam(g,"#9f8561",[-4,2.57,6.4],[1.4,2.57,6.4],.1);
    deck(g,-3.8,5.9,13);
  } else if(id === "fossil"){
    for(let j=0;j<8;j++){
      const x=-4+j*.92,z=-6.45+.22*Math.sin(j);
      boulder(g,"#c3af8a",x,.42,z,.61,.43,.48);
      for(const sign of [-1,1]){
        const tall=1.26+.45*Math.sin(j*.48);
        beam(g,"#cdb998",[x,.38,z],[x+.11,.9,z+sign*.92],.20);
        beam(g,"#e1cfa8",[x+.11,.9,z+sign*.92],[x+.30,tall,z+sign*.64],.15);
      }
    }
    hut(g,-3,6.6,"#bfaa84","#978468");deck(g,-5,6,6);
  } else if(id === "lotus"){
    for(const [x,z,r] of [[0,-6.35,2.3],[-3,6.5,1.9],[6.8,-5.9,1.35]]){
      cyl(g,"#688f8b",x,.035,z,r,r,.06,32).scale.z=.63;
      for(let j=0;j<8;j++){
        const a=j*2.4,lx=x+Math.sin(a)*r*.73,lz=z+Math.cos(a)*r*.42;
        cyl(g,"#91ac7e",lx,.09,lz,.30,.30,.035,10);
        if(j%3===0) for(let k=0;k<5;k++)
          rock(g,"#d99f9c",lx+.12*Math.sin(k*1.26),.19,lz+.12*Math.cos(k*1.26),.12,.15,.1);
      }
    }
    deck(g,-2, -5.6,11);
    for(const x of [-1.1,1.1])for(const z of [-6.9,-5.5])cyl(g,"#946f54",x,1.05,z,.12,.14,2,8);
    cyl(g,"#547b72",0,2.29,-6.2,.55,2,.9,6);
    cyl(g,"#74978a",0,2.99,-6.2,.05,.99,.62,6);
    willow(g,-5.6,6.3,1.05,false);
  } else if(id === "dragonforge"){
    cyl(g,"#685e59",0,1.06,-6.5,1.28,1.72,2.12,10);
    cyl(g,"#a37b58",0,2.2,-6.5,1.37,1.35,.25,10);
    cyl(g,"#db8549",0,2.35,-6.5,1.08,1.08,.08,16);
    for(const sign of [-1,1]){
      beam(g,"#716559",[sign*1.35,.2,-6.5],[sign*1.7,2.65,-6.5],.44);
      beam(g,"#a48a69",[sign*1.7,2.65,-6.5],[sign*.94,3.28,-6.5],.30);
    }
    box(g,"#4b4541",0,.75,-5.14,1,.98,.15);
    box(g,"#df8b4e",0,.55,-5.02,.73,.46,.09);
    for(const x of [-4,-2,0]){ boulder(g,"#736b61",x,.47,6.6,.94,.74,.76); }
    hut(g,5.8,-6.1,"#9f8d7a","#646965");
  }
  if (id === "harvest") {
    cyl(g,"#c8b698",-1,1.5,-6.4,.91,1.37,3,12);
    cyl(g,"#8b6651",-1,3.45,-6.4,0,1.47,1.04,8);
    box(g,"#695b47",-1,.66,-5.19,.63,1.28,.12);
    hut(g,4.6,-6.6,"#c6b991","#927657");
    for(const [x,z] of [[-3,6.4],[1,6.7],[6,-6.1]]) {
      box(g,"#967f56",x,.09,z,2.75,.16,1.35);
      for(let j=0;j<18;j++){
        const xx=x+(j%6-2.5)*.43, zz=z+(Math.floor(j/6)-1)*.39;
        cyl(g,"#aa9656",xx,.38,zz,.035,.05,.58,5);
        rock(g,"#d7b865",xx,.68,zz,.10,.23,.10);
      }
    }
  } else if(id === "observatory"){
    cyl(g,"#817c87",.2,.29,-6.25,1.92,2.24,.58,12);
    cyl(g,"#b4a6a0",.2,.81,-6.25,1.48,1.7,.49,12);
    cyl(g,"#7a747b",.2,1.24,-6.25,.51,.83,.8,8);
    for(const [x,z] of [[-4,6.3],[4,6.4],[6,-6.1]]){
      cyl(g,"#888593",x,.24,z,.65,.89,.48,6);
      cyl(g,"#aba2ab",x,1.1,z,.18,.46,1.4,5);
      rock(g,"#b8cdd4",x,1.92,z,.24,.35,.24);
    }
    hut(g,-4.4,-6.8,"#b0a7a4","#66717e");
  } else if(id === "spore"){
    for(const [x,z,h] of [[0,-6.2,3.6],[1.7,-6,2.2],[-1.7,-6.7,1.3],[-4,6.8,2.7],[-2.4,7,1.6],[8,-4.9,2.1]]) {
      const r=h*.49;
      cyl(g,"#d5c8a3",x,h*.42,z,.15*h,.12*h,h*.84,9);
      rock(g,"#e2c99d",x,h*.83,z,r,.19*h,r);
      rock(g,"#ac5c50",x,h*.94,z,r*1.04,.29*h,r*1.04);
      for(let i=0;i<5;i++){
        const a=i*1.256;rock(g,"#e9cc92",x+r*.64*Math.cos(a),h*1.15,z+r*.64*Math.sin(a),r*.115,.055,r*.115);
      }
    }
    deck(g,-2.8,6.2,9); willow(g,6.1,-6.5,.83,false);
  } else if(id === "bell"){
    hut(g,2.75,-6.6,"#b9bbb4","#718089");
    for(const x of [-1.05,1.05])for(const z of [-7.36,-5.68]){
      box(g,"#9faaa7",x,1.74,z,.48,3.48,.48);
      box(g,"#d9dfd4",x,3.4,z,.64,.22,.64);
    }
    box(g,"#806c57",0,3.54,-6.52,2.77,.32,2.24);
    cyl(g,"#677783",0,4.17,-6.52,0,2.18,1.36,4).rotation.y=Math.PI/4;
    for(let i=0;i<6;i++){
      const x=-4+i*1.43,z=6.75+.3*Math.sin(i);
      pine(g,x,z,.88+.31*(i%2),i*.22);
      boulder(g,"#d8dfd7",x+.48,.15,z,.56,.29,.48);
    }
  } else if(id === "aerie"){
    deck(g,-2.4,-6.2,12);deck(g,-2.4,-7.23,12);
    hut(g,3.9,-6.17,"#c5b394","#568183");
    for(const [x,z] of [[-5.5,6.4],[-3.7,6.7],[4,6.8]]){
      box(g,"#ac865a",x,.46,z,1.05,.91,.85);
      for(const dx of [-.35,.35])box(g,"#71634e",x+dx,.49,z,.09,.96,.9);
    }
  }
  if(id==="amber"){
    // A braced winding tower straddles the end of the cart rails.
    for(const x of [-4.8,-3.2]) for(const z of [6.2,7.2]){
      beam(g,"#6e5342",[x,0,z],[x*.94,3.25,z],.22);
    }
    for(const z of [6.2,7.2]){
      beam(g,"#ac855c",[-4.8,.45,z],[-3.15,2.9,z],.17);
      beam(g,"#ac855c",[-3.2,.45,z],[-4.65,2.9,z],.17);
    }
    box(g,"#675c4d",-3.8,3.15,6.7,2.5,.32,1.65);
    cyl(g,"#8d7354",-3.8,3.61,6.68,.57,.57,.42,16).rotation.x=Math.PI/2;
    beam(g,"#514f45",[-3.5,3.9,6.7],[.8,1.05,6.7],.055);
    hut(g,2,-7,"#bba181","#897255");
    for(let i=0;i<8;i++) boulder(g,i%2?"#90755a":"#a78965",-6+i*.8,.38,-6.6,.82,.48+i%3*.2,.76);
  } else if(id==="marsh"){
    deck(g,-5.4,5.9,14);hut(g,-.4,6.5,"#b2a382","#687a66");
    willow(g,-7.9,-4.9,1.27,false);willow(g,5.5,-6.3,.88,false);
    for(const [x,z] of [[-7.8,-4],[-4,6.2],[2,6.5],[1,-6.9],[8,3.7]]){
      for(let j=0;j<4;j++) cyl(g,"#8ea777",x+Math.cos(j*2.1)*.8,.071,z+Math.sin(j*2.1)*.48,.23,.22,.03,9);
    }
  } else if(id==="salt" || id==="tide"){
    const x=id==="salt"?-2.9:2.4,z=id==="salt"?-6.6:6.5;
    const water=cyl(g,"#6e9e9a",x,.027,z,2.8,2.8,.045,32);water.scale.z=.59;
    for(let j=0;j<5;j++) box(g,"#a6c3b7",x-1.7+j*.8,.056,z+.7*Math.sin(j*2),.53,.012,.075);
    deck(g,x-2.4,z+1.13,12);
    const boat=new T.Group();boat.position.set(x,0,z);g.add(boat);
    const hull=cyl(boat,"#87694e",0,.29,0,.83,.55,.43,10);hull.scale.x=2;hull.scale.z=.63;
    cyl(boat,"#72583f",0,1.63,0,.055,.085,2.8,7);
    const sail=new T.Shape();sail.moveTo(.08,2.88);sail.lineTo(1.37,.85);sail.quadraticCurveTo(.69,.74,.08,.85);
    const sailGeo=new T.ExtrudeGeometry(sail,{depth:.05,bevelEnabled:false});
    boat.add(new T.Mesh(sailGeo,new T.MeshStandardMaterial({color:id==="salt"?"#e2c797":"#b77759"})));
    hut(g,id==="salt"?2:-4,-6.3,"#d0c3a7",id==="salt"?"#70908b":"#827969");
  } else if(id==="kiln"){
    hut(g,-3,-6.3,"#bf9679","#925d48");
    for(let k=0;k<3;k++)for(let j=0;j<6-k;j++)
      box(g,j%2?"#c88661":"#af7053",-4+j*.54+k*.22,.15+.25*k,-4.9,.5,.23,.35);
    for(let i=0;i<7;i++){
      const x=2.2+i*.56,z=6.5;
      cyl(g,"#c89166",x,.4,z,.25,.32,.59,12);
      cyl(g,"#9b654d",x,.76,z,.2,.14,.16,12);
    }
  } else if(id==="orchid"){
    willow(g,-5.4,-6.3,1.24,true);willow(g,4.4,6.4,1.08,true);
    const x=1,z=-6.4;
    cyl(g,"#aaa594",x,.18,z,1.62,1.8,.36,8);
    for(const dx of [-.9,.9]) for(const dz of [-.77,.77]) cyl(g,"#926e59",x+dx,1.18,z+dz,.11,.14,2,8);
    cyl(g,"#637b75",x,2.44,z,.52,1.9,.85,6);
    cyl(g,"#89a09a",x,3.09,z,.05,.92,.58,6);
    rock(g,"#cfb87e",x,3.47,z,.14,.22,.14);
  } else if(id==="crown"){
    for(let j=0;j<7;j++)pine(g,-6+j*1.15,-6.8+.33*Math.cos(j),.79+.17*(j%3),j*.17);
  }
}

export function harborBirds(radiusX:number,radiusZ:number,speed:number,count=3){
  const model=new T.Group();
  for(let i=0;i<count;i++){
    const bird=new T.Group();
    for(const side of [-1,1]){
      const wing=new T.Group();bird.add(wing);
      beam(wing,"#f2ead7",[0,0,0],[side*.36,.14,-.08],.085);
    }
    model.add(bird);
  }
  function update(time:number){
    model.children.forEach((bird,i)=>{
      const angle=time*speed+i*2.4;
      bird.position.set(radiusX*Math.cos(angle),.25*Math.sin(2*angle),radiusZ*Math.sin(angle));
      bird.rotation.y=Math.atan2(-radiusX*Math.sin(angle),radiusZ*Math.cos(angle));
      const flap=.42*Math.sin(time*6+i)*T.MathUtils.smoothstep(Math.sin(time*.87+i),-.4,.35);
      bird.children[0].rotation.z=-flap;bird.children[1].rotation.z=flap;
      bird.rotation.z=.12*Math.sin(angle*4);
    });
  }
  update(0);
  return {model,update};
}

// A small moving detail gives each landmark scale at the battle camera distance.
export function frontierMotion(id: string) {
  if (!palettes[id] || id === "crown") return;
  const group = new T.Group();
  if(id==="indigo"){
    group.position.set(-1.3,2.54,6.4);
    for(let j=0;j<5;j++){
      const strip=box(group,j%2?"#739599":"#496e87",-2+j,0,0,.76,1.29,.07);
      strip.geometry=strip.geometry.clone().translate(0,-.5,0);
    }
    return {model:group,update(t:number){group.children.forEach((s,j)=>s.rotation.x=.16*Math.sin(t*1.6+j*.8));}};
  }
  if(id==="fossil"){
    for(let j=0;j<3;j++){
      const bird=new T.Group();group.add(bird);
      for(const sign of [-1,1])beam(bird,"#736354",[0,0,0],[sign*.51,.14,-.13],.095);
    }
    return {model:group,update(t:number){group.children.forEach((p,i)=>{
      const a=t*.33+i*2.1;p.position.set(1+2.3*Math.cos(a),3.15+.26*Math.sin(2*a),-6+.92*Math.sin(a));p.rotation.y=-a;
    });}};
  }
  if(id==="lotus"){
    group.position.set(-2.7,.13,6.5);
    const hull=cyl(group,"#997653",0,.13,0,.67,.5,.3,10);hull.scale.set(1.75,1,.52);
    beam(group,"#866b4c",[-.5,.4,-.5],[.65,.48,.5],.08);
    return {model:group,update(t:number){group.rotation.y=.3+.1*Math.sin(t*.4);group.rotation.z=.035*Math.sin(t);}};
  }
  if(id==="dragonforge"){
    for(let j=0;j<15;j++)rock(group,j%2?"#e3ab68":"#e08a51",0,0,0,.08,.1,.08);
    return {model:group,update(t:number){group.children.forEach((p,i)=>{
      const u=(t*.33+i/15)%1,a=i*2.4+u;
      p.position.set(Math.cos(a)*(.64+u*.45),2.38+u*2.4,-6.5+Math.sin(a)*.63);
      p.scale.setScalar(.1*Math.sin(u*Math.PI));
    });}};
  }
  if (id==="harvest"){
    group.position.set(-1,2.7,-5.36);
    for(let i=0;i<4;i++){
      const sail=new T.Group();group.add(sail);sail.rotation.z=i*Math.PI/2;
      box(sail,"#795a40",0,.95,0,.10,1.98,.13);
      box(sail,"#e3d6aa",.23,1.31,.015,.42,1.26,.07);
      for(let j=0;j<3;j++)box(sail,"#af9168",.23,.86+j*.4,.07,.47,.045,.04);
    }
    return {model:group,update(t:number){group.rotation.z=t*.38;}};
  }
  if(id==="observatory"){
    group.position.set(.2,2.67,-6.25);
    for(let i=0;i<3;i++){
      const ring=new T.Mesh(new T.TorusGeometry(1.18+i*.11,.065,6,40),new T.MeshStandardMaterial({color:i===1?"#718d88":"#ba985e"}));
      ring.rotation.set(i*.72,.35+i*.8,.4);group.add(ring);
    }
    rock(group,"#95b9c7",0,0,0,.45,.45,.45);
    return {model:group,update(t:number){group.rotation.y=t*.23;}};
  }
  if(id==="bell"){
    group.position.set(0,3.35,-6.52);
    cyl(group,"#8d7955",0,-.61,0,.32,.57,.95,16);
    cyl(group,"#c2a36b",0,-1.11,0,.56,.76,.19,16);
    rock(group,"#695d48",0,-1.31,0,.15,.19,.15);
    return {model:group,update(t:number){group.rotation.z=.31*Math.sin(t*1.8);}};
  }
  if(id==="aerie"){
    const balloon=rock(group,"#c6875e",0,2.95,0,1.28,1.55,1.28);
    balloon.rotation.y=.4;
    cyl(group,"#e3c18b",0,2.8,0,1.27,1.23,.32,24);
    box(group,"#937654",0,.77,0,.91,.59,.76);
    for(const x of [-.4,.4])for(const z of [-.31,.31])
      beam(group,"#816e52",[x,1,z],[2*x,2.12,2*z],.045);
    return {model:group,update(t:number){group.position.set(-.56,1+.19*Math.sin(t),-6.6);group.rotation.z=.045*Math.sin(.8*t);}};
  }
  if(id==="spore"){
    for(let i=0;i<12;i++)rock(group,"#ead297",0,0,0,.06,.085,.06);
    return {model:group,update(t:number){group.children.forEach((p,i)=>{
      const u=(t*.17+i/12)%1;
      p.position.set(Math.sin(i*2.4+t*.5)*1.7,1+2.7*u,-6.1+Math.cos(i*2.4+t*.4));
      p.scale.setScalar(.06*Math.sin(u*Math.PI));
    });}};
  }
  if (id === "amber") {
    cyl(group,"#846345",0,0,0,.32,.23,.43,9);
    cyl(group,"#5f6258",0,.13,0,.34,.34,.08,9);
    beam(group,"#74634f",[-.23,.22,0],[0,.66,0],.045);
    beam(group,"#74634f",[.23,.22,0],[0,.66,0],.045);
    return {model:group,update(t:number){group.position.set(-3.77,1.12+.63*Math.sin(t*.6),6.72);}};
  }
  if(id==="salt"){
    const birds=harborBirds(2.5,1.1,.65);
    birds.model.position.set(-2.7,3,-6.4);
    return birds;
  }
  const count=10;
  for(let i=0;i<count;i++) {
    const particle=new T.Group();
    group.add(particle);
    if(id==="tide"){
      box(particle,"#cfdfc5",0,0,0,.48,.014,.05);
    } else {
      const color=id==="marsh"?"#f7d974":id==="kiln"?"#ad9986":"#dbc0d2";
      const size=id==="kiln"?.21:id==="marsh"?.062:.09;
      rock(particle,color,0,0,0,size,size*(id==="orchid"?.35:1),size);
    }
  }
  return {model:group,update(t:number){
    group.children.forEach((p,i)=>{
      const a=t*.65+i*2.4, phase=(t*.19+i*.113)%1;
      if(id==="marsh") {
        p.position.set(-6+.8*i+.38*Math.sin(a),.65+.29*Math.cos(a*1.3),6.2+.63*Math.cos(a));
        p.scale.setScalar(.7+.3*Math.sin(a*1.7));
      } else if(id==="kiln"){
        p.position.set(1+phase*.8,2.4+phase*2.1,-6+.15*Math.sin(a));
        p.scale.setScalar(Math.sin(phase*Math.PI)*(1+phase));
      } else if(id==="orchid"){
        p.position.set(-5.4+1.6*Math.sin(i*3)+phase,2.8*(1-phase),-6.3+.8*Math.cos(a));
        p.rotation.z=a;p.scale.setScalar(Math.sin(phase*Math.PI));
      } else {
        p.position.set(2.4+1.9*Math.sin(i*2.8),.067,5.5+phase*1.9);
        p.scale.x=Math.sin(phase*Math.PI);
      }
    });
  }};
}
