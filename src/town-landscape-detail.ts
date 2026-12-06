import { onValleyGround } from "./town-valley";
import { nearMoat } from "./town-moat";
import { onSummitWalk } from "./town-summit";
import { plungeFoam } from "./town-water";
import * as T from "three";
import { batch, beam, boulder, box, cyl } from "./art";

export const westLookout={x:-24.3,z:-43.64};

const foliageGeometry = new T.IcosahedronGeometry(1,1);
const foliageMats = ["#789153","#89a351","#a6b65f","#587442","#6f8848","#b6b96d"].map(color=>
  new T.MeshStandardMaterial({color,roughness:.98}));
const pineFoliage=["#305d49","#4b7648","#788e46"].map(color=>new T.MeshStandardMaterial({color}));
function leaf(g:T.Group,x:number,y:number,z:number,rx:number,ry:number,rz:number,i:number) {
  const o=new T.Mesh(foliageGeometry,foliageMats[i%foliageMats.length]);
  o.position.set(x,y,z);o.scale.set(rx,ry,rz);o.rotation.y=i*1.73+x*.23;
  g.add(o);
}
function bush(g:T.Group,x:number,y:number,z:number,scale:number,variant:number) {
  for(let k=0;k<3;k++){
    const a=k*2.399+variant, s=(.47+(k%2)*.16)*scale;
    leaf(g,x+Math.cos(a)*s*.72,y+s*.66,z+Math.sin(a)*s*.71,s,s*.75,s*.83,variant+k);
  }
}
function willow(g:T.Group,x:number,z:number,size:number,angle:number) {
  const tree=new T.Group();tree.position.set(x,.05,z);tree.scale.setScalar(size);tree.rotation.y=angle;g.add(tree);
  cyl(tree,"#6a5b42",0,.77,0,.14,.235,1.54,7);
  beam(tree,"#736043",[0,1.1,0],[.13,2.27,.11],.235);
  beam(tree,"#8a7651",[.13,2.27,.11],[-.11,2.83,.20],.13);
  leaf(tree,.06,2.86,.04,1.43,.83,1.25,1);
  for(let i=0;i<7;i++){
    const angle=i*2*Math.PI/7,spread=1.0+.24*Math.sin(i*2.7),x=Math.cos(angle)*spread,z=Math.sin(angle)*spread;
    const len=.87+.27*Math.sin(i*7);
    beam(tree,"#81734b",[.02,2.16,.07],[x*.90,2.61,z*.84],.092);
    leaf(tree,x,2.33,z,.55,.92,.53,i%3===0?2:1);
    leaf(tree,x*1.12,1.95-.28*Math.sin(i*6.4),z*1.13,.29,len*.71,.27,i%4?0:2);
    leaf(tree,x*.82,2.65,z*.82,.60,.48,.60,i%2?0:2);
  }
}
function ledgePine(g:T.Group,x:number,y:number,z:number,scale:number,a:number){
  const tree=new T.Group();tree.position.set(x,y-.16,z);tree.rotation.y=a;
  tree.scale.setScalar(scale);
  const lean=.43+.13*Math.sin(a);
  beam(tree,"#65543e",[0,-.08,0],[lean,.85,.12],.21);
  beam(tree,"#695941",[lean,.85,.12],[.19,1.64,.09],.16);
  beam(tree,"#756446",[.19,1.64,.09],[.67,2.29,.16],.11);
  for(const [i,[dx,dy,dz,spread]] of [
    [-.92,1.34,.24,.94],[1.30,1.70,.04,1.14],[.10,1.96,-.77,.90],[.63,2.39,.10,.85]
  ].entries()){
    const base=i<2?lean:.22;
    beam(tree,"#746047",[base,dy-.54,.08],[dx*.78,dy-.23,dz*.84],.10);
    beam(tree,"#80704d",[dx*.78,dy-.23,dz*.84],[dx,dy,dz],.072);
    for(const [k,[u,v,w]] of [[-.37,-.10,.81],[.33,.12,.76],[.02,.05,.91]].entries()){
      const crown=new T.Mesh(foliageGeometry,pineFoliage[k]);
      crown.scale.set(spread*w,(k===2?.29:.25)*w,spread*(k===2?.61:.69));
      crown.rotation.y=i*1.16+k*.67;
      crown.position.set(dx+u*spread,dy+(k===2?.16:0),dz+v*spread);tree.add(crown);
    }
  }
  g.add(tree);
}
// Tight fir groves gather in the gullies below the more widely spaced summit pines.
const firCrown=new T.LatheGeometry([
  [.04,-.28],[.81,-.30],[1,-.18],[.74,.10],[.43,.52],[.045,.99]
].map(([r,y])=>new T.Vector2(r,y)),10);
const branch=firCrown.getAttribute("position");
for(let i=0;i<branch.count;i++){
  const x=branch.getX(i),z=branch.getZ(i);
  branch.setY(i,branch.getY(i)+.10*Math.cos(5*Math.atan2(z,x))*Math.hypot(x,z));
}
firCrown.computeVertexNormals();
const needles=["#315e4d","#457651","#709356","#42694a","#709254","#8eaa60"].map(color=>
  new T.MeshStandardMaterial({color,roughness:1}));
function mountainFir(g:T.Group,x:number,y:number,z:number,size:number,angle:number){
  const sun=Math.cos(angle)>.21?3:0;
  for(let k=0;k<3;k++){
    const crown=new T.Mesh(firCrown,needles[sun+k]);
    const w=(.80-k*.17)*size;
    crown.scale.set(w,(1.33-k*.13)*size,w*.89);
    crown.position.set(x+k*.04*size,y+(.39+k*.68)*size,z);
    crown.rotation.y=angle+k*.82;g.add(crown);
  }
}

export function dressMountainLandscape(
  groundAt:(x:number,z:number)=>number,
  riverX:(z:number)=>number,
  streamHalf:(z:number)=>number
){
  const g=new T.Group();g.name="riverbank-and-terrace-plantings";
  const ledgeGrade=(x:number,y:number,z:number,r:number)=>Math.max(
    Math.abs(groundAt(x+r,z)-y),Math.abs(groundAt(x-r,z)-y),
    Math.abs(groundAt(x,z+r)-y),Math.abs(groundAt(x,z-r)-y));
  for(const [z,side,s] of [[-31,-1,.99],[-26,1,1.01],[-16,-1,.80],[-5,1,.97],[2,-1,.91],
    [13,1,.99],[15,-1,1.01],[23,1,.86],[29,-1,.97],[28.3,1,.88]]){
    const x=riverX(z)+side*(streamHalf(z)+1.36);
    willow(g,x,z,s,z*.73);
  }
  // Water-edge vegetation breaks up the straight edges of the bank without obscuring the paths.
  for(let i=0;i<123;i++){
    const z=-33.3+i*.536;
    if(z>33.9||Math.abs(z-8.2)<1.6||Math.abs(z+28)<1.4)continue;
    const side=Math.sin(i*3.16+i%3)<0?-1:1, drift=.9+.42*Math.sin(i*3.77);
    if(side===1 && (Math.abs(z+32)<2.3 || Math.abs(z-31.5)<2.1))continue;
    const x=riverX(z)+side*(streamHalf(z)+drift);
    if(i%5===0)boulder(g,i%2?"#9a997b":"#afab86",x,.13,z,.47,.24+.10*Math.sin(i),.38);
    else if(i%2===0)bush(g,x,.022,z,.50+.25*(.5+.5*Math.sin(i*9.1)),i%5);
    else for(let j=0;j<3;j++){
      const dx=(j-1)*.13;
      beam(g,j===2?"#a2a764":"#788f56",[x+dx,.03,z],[x+dx*1.9,.28+.13*Math.cos(i+j*4),z+dx],.024);
    }
  }
  for(const [x,z] of [[-12.5,-40.5],[-10.1,-40.6],[-9.4,-38.1],[-18.9,-40.32],[-20.8,-37.18],
    [-25.9,-40.2],[-31.7,-41.5],[-43,-40.2],[-44.3,-38.95],[-48.04,-42.06],[-40.1,-42.18],
    [8.2,-41.75],[18.8,-41.83],[25.4,-40],[42.7,-38.7],[47.6,-39],[52.6,-35]]){
    for(let i=0;i<5;i++){
      const a=i*2.399,z2=z+Math.sin(a)*(i*.51),x2=x+Math.cos(a)*(i*.51);
      const y=groundAt(x2,z2);
      if(y>.4 && ledgeGrade(x2,y,z2,.38)<.29 && !onSummitWalk(x2,z2,.65))bush(g,x2,y-.045,z2,.43+(i%3)*.27,(i+2)%5);
    }
  }
  for(const [x,z,r,s] of [[-47.6,-25.1,3.6,7],[-45.2,-13.1,4.1,8],[-45.1,28.3,4.4,10],[-20,30.2,3,8],
    [-8.0,28.75,4.0,8],[11.5,28.2,3.8,8],[25.1,28.6,3.4,6],
    [30.4,-16.4,3.6,9],[34.0,-22.3,4.4,10],[47,-15.4,5.9,9],[51.8,-4.7,3.2,7],
    [52.85,21.3,1.12,4],[43.4,32.5,3.4,8],[-6,-29.5,5.0,11],[14.2,-29.4,5.2,12]]){
    for(let i=0;i<s;i++){
      const a=i*2.3999+x,d=r*(.25+.73*Math.sqrt((i+.4)/s)),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d*.73;
      if(nearMoat(px,pz,.68)||onSummitWalk(px,pz,1.0)||Math.abs(px-riverX(pz))<streamHalf(pz)+.57||!onValleyGround(px,pz,.65)||
        (Math.abs(px)<25.63&&Math.abs(pz)<25.8))continue;
      const y=groundAt(px,pz);
      bush(g,px,Math.max(.022,y-.035),pz,.63+.28*Math.sin(a*19.3)**2,i%5);
    }
  }
  // Wind-shaped pines grow in ledge clusters with space between their flat crowns.
  const planted:T.Vector2[]=[];
  for(const [cx,cz] of [[-43,-47],[-30,-46],[-22,-44],[-13,-47],[5,-44],[17,-47],
    [29,-42],[40,-44],[48,-30],[45,-19],[-47,-18],[-46,22],[52.8,20.2]]){
    for(let i=0;i<7;i++){
      const a=i*2.4+cx,r=Math.sqrt(i)*2.0;
      // Search across the rib for a ledge wide enough to support the trunk.
      // On a sheer cliff the ledge is skipped and the rock face stays exposed.
      let bestGrade=.53,site:T.Vector3|undefined;
      for(const [dx,dz] of [[0,0],[.79,.35],[-.68,.55],[.27,-.88],[-.78,-.56]]){
        const x=cx+r*Math.cos(a)+dx,z=cz+r*Math.sin(a)+dz,y=groundAt(x,z);
        if(y<1.5 || Math.hypot(x-westLookout.x,z-westLookout.z)<3.1 || Math.hypot(x+4.65,z+42.8)<3.7 || onSummitWalk(x,z,.9) ||
          (Math.abs(x+36)<2.55 && z>-46 && z<-37) ||
          planted.some(p=>Math.hypot(x-p.x,z-p.y)<2.25))continue;
        const grade=ledgeGrade(x,y,z,.48);
        if(grade<bestGrade){bestGrade=grade;site=new T.Vector3(x,y,z);}
      }
      if(site){
        planted.push(new T.Vector2(site.x,site.z));
        const crest=site.y>17 && i<4?1.24:1;
        ledgePine(g,site.x,site.y,site.z,crest*(.72+.37*(.5+.5*Math.cos(a*1.37))),a);
      }
    }
  }
  for(const [cx,cz,rx,rz,count] of [
    [-48.7,-37.9,3.75,2.5,11],[-41.0,-40.1,2.0,1.8,7],[-31.1,-40.7,2.2,1.75,6],
    [-26.7,-36.7,3.7,2.1,12],[-17.6,-40.8,3.5,2.5,12],[-12.6,-36.4,2.3,1.6,6],
    [8.3,-38.8,2.9,1.8,8],[15.9,-40,3.7,2.2,12],[21.7,-39.5,3.3,2.6,9],
    [32.3,-38.8,4.2,2.2,14],[42.8,-34.8,3.4,2.7,10],[48.9,-21.7,3.0,2.5,10],
    [-47.8,-18.3,2.8,2.2,9],[-24.8,-34.1,3.8,1.9,12],[-16.3,-37.2,2.8,2.0,9],
    [12.2,-36.1,3.5,2.2,12],[34.8,-34.2,3.6,1.9,10]
  ]){
    for(let i=0;i<count;i++){
      const a=i*2.39996+cx,r=Math.sqrt((i+.3)/count),x=cx+rx*r*Math.cos(a),z=cz+rz*r*Math.sin(a);
      const y=groundAt(x,z),variance=ledgeGrade(x,y,z,.45);
      if(variance>.46 || onSummitWalk(x,z,.9) || Math.abs(x-riverX(z))<streamHalf(z)+.65 ||
        planted.some(p=>Math.hypot(x-p.x,z-p.y)<1.15))continue;
      mountainFir(g,x,y-.10,z,.62+.48*(.5+.5*Math.sin(3.1*i+cx)),a);
    }
  }
  // Talus collects below the exposed ribs. Bury each block at its own contact point.
  for(const [cx,cz,w,count] of [[-46.9,-37.4,3.3,13],[-32.2,-38.6,2.0,9],
    [-25.4,-34.1,3.05,12],[-16.9,-40.2,2.5,9],[16.6,-39.2,2.65,10],
    [29.7,-35.8,3.15,11],[41.2,-32.1,2.94,11],[-44.1,-8.2,2.1,8]]){
    for(let i=0;i<count;i++){
      const a=i*2.40+cx,r=w*Math.sqrt(i/count),x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r*.64;
      const y=groundAt(x,z),size=(1.03-.71*i/count)*(.82+.35*Math.cos(i+cz)**2);
      if(ledgeGrade(x,y,z,size*.60)>size*.52 || Math.abs(x-riverX(z))<streamHalf(z)+.43)continue;
      const block=boulder(g,i%3?"#9c9d90":"#b6b09b",x,y+.11*size,z,size,size*.72,size*.80);
      block.rotation.y=a;
      if(i%4===1)bush(g,x,y-.04,z+.3*size,size*.73,i%4);
    }
  }
  // Pine silhouettes flank the bends, with smaller stone and shrub groups
  // gathered below their trunks. Leave the exposed lookout edge open.
  for(const [x,z,size] of [[-12.05,-27.45,.74],[-10.17,-30.48,.94],[-5.92,-27.9,.73],
    [-5.16,-32.26,.86],[1.25,-29.90,.68],[-4.26,-34.86,.83],[2.1,-33.06,.70],
    [9.47,-37.83,.82],[.45,-40.08,.77],[-7.35,-36.80,.78],[-8.43,-40.24,.88]]){
    if(onSummitWalk(x,z,.88))continue;
    const y=groundAt(x,z);
    boulder(g,"#9e9b83",x,y-.19,z,.95*size,.52*size,.78*size);
    ledgePine(g,x,y+.15*size,z,size,x*1.93);
    for(let i=0;i<3;i++){
      const a=i*2.4+x,px=x+Math.cos(a)*(.93+i*.24),pz=z+Math.sin(a)*(.80+i*.19);
      if(onSummitWalk(px,pz,.57))continue;
      const fy=groundAt(px,pz);
      if(i===0)boulder(g,"#aaa48d",px,fy-.10,pz,.52,.37,.51);
      else bush(g,px,fy-.15,pz,.54+i*.07,i+1);
    }
  }
  for(const [cx,cz] of [[-10.9,-31.3],[-6.1,-32.8],[1.8,-31.1],[-4.75,-35.2],
    [1.05,-36.94],[6.6,-34.27],[5.5,-40.7],[-7.8,-39.2]]){
    for(let i=0;i<7;i++){
      const a=i*2.4+cx,r=.70*Math.sqrt(i),x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;
      if(onSummitWalk(x,z,.65))continue;
      const y=groundAt(x,z),grade=Math.abs(groundAt(x+.30,z)-y)+Math.abs(groundAt(x,z+.30)-y);
      if(grade>.88)continue;
      if(i%3===0)boulder(g,i%2?"#aca383":"#a6a08c",x,y-.12,z,.58,.34,.50);
      else bush(g,x,y-.12,z,.46+.13*(i%3),i%4);
    }
  }
  const dressed=batch(g);dressed.name=g.name;return dressed;
}

export function waterfallPool(clock:{value:number},night:{value:number},landing:T.Vector3) {
  const group=new T.Group();group.name="waterfall-splash";
  group.position.set(landing.x,-.249,landing.z);
  const wake=new T.Mesh(new T.PlaneGeometry(9.2,9.7),plungeFoam(clock,night));
  wake.position.z=1.05;wake.rotation.x=-Math.PI/2;wake.renderOrder=2;group.add(wake);

  // Opaque rounded crests give the impact a silhouette from every camera angle.
  const material=new T.MeshBasicMaterial({vertexColors:true});
  const geometry=new T.IcosahedronGeometry(1,1),normal=geometry.getAttribute("normal");
  const white=new T.Color("#e6f7eb"),blue=new T.Color("#a3deda"),colors:number[]=[];
  for(let i=0;i<normal.count;i++){
    const c=normal.getY(i)-.25*normal.getX(i)>.12?white:blue;
    colors.push(c.r,c.g,c.b);
  }
  geometry.setAttribute("color",new T.Float32BufferAttribute(colors,3));
  const crests=[[-1.40,.05,.47],[-.76,.28,.69],[-.12,.38,.58],[.53,.19,.73],[1.27,.06,.54]];
  const drops=8,foam=new T.InstancedMesh(geometry,material,crests.length+drops);
  foam.instanceMatrix.setUsage(T.DynamicDrawUsage);
  foam.boundingSphere=new T.Sphere(new T.Vector3(0,.6,.5),4);
  group.add(foam);
  const transform=new T.Object3D(),moon=new T.Color("#7babc0");
  function update(){
    const t=clock.value;
    material.color.setRGB(1,1,1).lerp(moon,night.value);
    for(const [i,[x,z,r]] of crests.entries()){
      const lift=.5+.5*Math.sin(t*3.3+i*1.85);
      transform.position.set(x,.06+.15*lift,z);
      transform.scale.set(r,r*(.65+.30*lift),r*.65);
      transform.rotation.z=0;
      transform.updateMatrix();foam.setMatrixAt(i,transform.matrix);
    }
    for(let i=0;i<drops;i++){
      const phase=(t*(.72+.09*(i%3))+i*.381966)%1,side=i%2?1:-1;
      const size=(.08+.024*(i%3))*Math.sin(Math.PI*phase);
      transform.position.set(side*(.48+(i%4)*.32+phase*.75),
        .13+4*phase*(1-phase)*(.64+(i%3)*.27),.11+phase*(.54+.29*(i%3)));
      transform.scale.set(size,size*1.65,size);
      transform.rotation.z=side*(phase-.45)*1.6;
      transform.updateMatrix();foam.setMatrixAt(crests.length+i,transform.matrix);
    }
    foam.instanceMatrix.needsUpdate=true;
  }
  update();
  return {group,update};
}
