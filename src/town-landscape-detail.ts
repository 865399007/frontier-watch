import { plungeFoam } from "./town-water";
import * as T from "three";
import { batch, beam, boulder, box, cyl } from "./art";

const foliageGeometry = new T.IcosahedronGeometry(1,1);
const foliageMats = ["#789153","#89a351","#a6b65f","#587442","#6f8848","#b6b96d"].map(color=>
  new T.MeshStandardMaterial({color,roughness:.98}));
const pineFoliage=["#315c40","#466d43","#618044"].map(color=>new T.MeshStandardMaterial({color}));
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
export function dressMountainLandscape(
  groundAt:(x:number,z:number)=>number,
  riverX:(z:number)=>number,
  streamHalf:(z:number)=>number
){
  const g=new T.Group();g.name="riverbank-and-terrace-plantings";
  for(const [z,side,s] of [[-31,-1,.99],[-26,1,1.01],[-16,-1,.80],[-5,1,.97],[2,-1,.91],
    [13,1,.99],[15,-1,1.01],[23,1,.86],[29,-1,.97],[31,1,.88]]){
    const x=riverX(z)+side*(streamHalf(z)+1.36);
    willow(g,x,z,s,z*.73);
  }
  // Water-edge vegetation breaks up the straight edges of the bank without obscuring the paths.
  for(let i=0;i<123;i++){
    const z=-33.3+i*.536;
    if(z>33.9||Math.abs(z-8.2)<1.6||Math.abs(z+28)<1.4)continue;
    const side=Math.sin(i*3.16+i%3)<0?-1:1, drift=.9+.42*Math.sin(i*3.77);
    if(side===1 && Math.abs(z+32)<2.3)continue;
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
      if(y>.4)bush(g,x2,y-.045,z2,.43+(i%3)*.27,(i+2)%5);
    }
  }
  for(const [x,z,r,s] of [[-47.6,-25.1,3.6,7],[-45.2,-13.1,4.1,8],[-45.1,28.3,4.4,10],[-20,30.2,3,8],
    [-8.0,28.75,4.0,8],[11.5,28.2,3.8,8],[25.1,28.6,3.4,6],
    [30.4,-16.4,3.6,9],[34.0,-22.3,4.4,10],[47,-15.4,5.9,9],[51.8,-4.7,3.2,7],
    [52,23.3,2.05,5],[43.4,32.5,3.4,8],[-6,-29.5,5.0,11],[14.2,-29.4,5.2,12]]){
    for(let i=0;i<s;i++){
      const a=i*2.3999+x,d=r*(.25+.73*Math.sqrt((i+.4)/s)),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d*.73;
      if(Math.abs(px-riverX(pz))<streamHalf(pz)+.57||px<-51.8||px>54||pz>34.35||
        (Math.abs(px)<25.63&&Math.abs(pz)<25.8))continue;
      const y=groundAt(px,pz);
      bush(g,px,Math.max(.022,y-.035),pz,.63+.28*Math.sin(a*19.3)**2,i%5);
    }
  }
  // Wind-shaped pines grow in ledge clusters with space between their flat crowns.
  for(const [cx,cz] of [[-41,-46],[-29,-46],[-21,-45],[-8,-46],[5,-44],[17,-47],
    [29,-42],[40,-44],[48,-30],[45,-19],[-47,-18],[-46,22],[50,25]]){
    for(let i=0;i<7;i++){
      const a=i*2.4+cx,r=Math.sqrt(i)*1.65;
      const x=cx+r*Math.cos(a),z=cz+r*Math.sin(a),y=groundAt(x,z);
      if(y<1.5 || Math.hypot(x+4.65,z+42.8)<3.2)continue;
      const tree=new T.Group();tree.position.set(x,y-.12,z);tree.rotation.y=a;
      tree.scale.setScalar(.65+.38*(.5+.5*Math.cos(a*1.37)));
      beam(tree,"#6b5942",[0,0,0],[.16,1.1,0],.18);
      beam(tree,"#5f503d",[.16,1.1,0],[-.12,2.32,.13],.14);
      for(let k=0;k<4;k++){
        const dx=k===3?-.14:Math.cos(k*2.2)*.85,dz=k===3?.12:Math.sin(k*2.2)*.79;
        const top=1.39+k*.34;
        beam(tree,"#625440",[.06,top-.50,0],[dx,top,dz],.09);
        const crown=new T.Mesh(foliageGeometry,pineFoliage[k%3]);
        crown.scale.set(1.05-k*.07,.36, .83-k*.04);crown.position.set(dx,top+.11,dz);
        tree.add(crown);
      }
      g.add(tree);
    }
  }
  const dressed=batch(g);dressed.name=g.name;return dressed;
}

export function makeSummitSteps(groundAt:(x:number,z:number)=>number, x:number,y:number,z:number) {
  const steps=new T.Group();steps.name="summit-stair-and-viewing-terraces";
  const path=[
    [x,y,z+1.16],[-13.65,15.96,-40.64],[-11.3,14.75,-39.34],[-9.23,12.8,-39.21],
    [-8.65,11.2,-37.96],[-10.27,9.3,-37.11],[-13.15,7.94,-36.58],
    [-12.80,5.15,-34.97],[-10.42,3.0,-34.19],[-7.63,.13,-33.28],[-6.67,.09,-29.8],
  ];
  for(const point of path.slice(1))point[0]+=9;
  for(let j=1;j<path.length;j++){
    const [ax,ay,az]=path[j-1],[bx,by,bz]=path[j],dx=bx-ax,dz=bz-az;
    const length=Math.hypot(dx,dz),n=Math.ceil(length/.335),phi=Math.atan2(dx,dz);
    for(let i=0;i<n;i++){
      const t=(i+.5)/n, x=ax+dx*t,z=az+dz*t, targetY=ay+(by-ay)*t;
      const floor=groundAt(x,z);
      const top=Math.max(targetY,floor+.09);
      const thick=Math.min(1.7,Math.max(.2,top-floor+.13));
      const s=box(steps,i%3===0?"#babc98":"#c4b497",x,top-thick/2,z,1.31,thick,length/n+.026);
      s.rotation.y=phi;
      // Side cheeks read as retaining rails on the exposed face; no change to gameplay nav.
      if(j<=8 && i%4===0){
        const x2=x+dz/length*.64,z2=z-dx/length*.64;
        box(steps,"#ae9a7f",x2,top+.17,z2,.15,.44,.15);
      }
    }
  }
  for(const [x,z,w,d] of [[.35,-37.96,2.3,1.9],[-3.8,-34.97,2.38,1.42]]){
    const floor=groundAt(x,z),top=Math.max(floor+.12,z<-36?11.2:5.15);
    const depth=Math.min(1.7,Math.max(.2,top-floor+.12));
    box(steps,"#b6ad8a",x,top-depth/2,z,w,depth,d);
  }
  const stair=batch(steps);stair.name=steps.name;return stair;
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
