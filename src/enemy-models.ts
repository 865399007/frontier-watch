import * as T from "three";
import { ConvexGeometry } from "three/addons/geometries/ConvexGeometry.js";
import { batch } from "./art";
import type { EnemyId } from "./data";

type V = [number,number,number];
type Builder = (g:T.Group)=>void;
export const enemyModelIds = ["goblin","wolf","orc","bat","stone","king"] as const satisfies readonly EnemyId[];
const palette = new Map<string,T.MeshStandardMaterial>();
const facet = new T.IcosahedronGeometry(1,0);
const cube = new T.BoxGeometry();
const block = new ConvexGeometry(
  ([-1,1] as const).flatMap(x=>([-1,1] as const).flatMap(y=>([-1,1] as const).flatMap(z=>[
    new T.Vector3(x*.50,y*.38,z*.38),
    new T.Vector3(x*.38,y*.50,z*.38),
    new T.Vector3(x*.38,y*.38,z*.50)
  ]))));
const rods = new Map<string,T.CylinderGeometry>();
const bark="#785d42", leather="#7c5638", ochre="#bc8b46", scarf="#a25436";
const iron="#465b61", dark="#393830", bone="#e1cba3", moss="#858649";
const hide="#8b9653", sage="#a1a368", olive="#727e45", sand="#c7ad84";
const xyz = (o:T.Object3D,v:V) => o.position.set(...v);

function mesh(g:T.Group, geo:T.BufferGeometry, color:string, p:V, scale:V, r:V=[0,0,0]){
  let mat=palette.get(color);
  if(!mat){mat=new T.MeshStandardMaterial({color,roughness:.95,side:T.DoubleSide});palette.set(color,mat);}
  const m=new T.Mesh(geo,mat);xyz(m,p);m.scale.set(...scale);m.rotation.set(...r);g.add(m);return m;
}
const slab=(g:T.Group,c:string,p:V,s:V,r?:V)=>mesh(g,block,c,p,s,r);
const box=(g:T.Group,c:string,p:V,s:V,r?:V)=>mesh(g,cube,c,p,s,r);
const chip=(g:T.Group,c:string,p:V,s:V,r?:V)=>mesh(g,facet,c,p,s,r);
function hull(g:T.Group,c:string,ps:V[]){
  const geo=new ConvexGeometry(ps.map(p=>new T.Vector3(...p)));
  const m=mesh(g,geo,c,[0,0,0],[1,1,1]);m.userData.temporary=true;
}
function rod(g:T.Group,c:string,a:V,b:V,r0:number,r1:number,sides=5){
  const key=[r0,r1,sides].join("/");
  let geo=rods.get(key);
  if(!geo){geo=new T.CylinderGeometry(r1,r0,1,sides,1);rods.set(key,geo);}
  const d=new T.Vector3(...b).sub(new T.Vector3(...a));
  const center:V=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];
  const m=mesh(g,geo,c,center,[1,d.length(),1]);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
}
function panel(g:T.Group,c:string,ps:V[]){
  const geo=new T.BufferGeometry();
  geo.setAttribute("position",new T.Float32BufferAttribute(ps.flat(),3));
  geo.computeVertexNormals();
  const m=mesh(g,geo,c,[0,0,0],[1,1,1]);m.userData.temporary=true;
}
// Store one merged mesh per moving part, with its own local pivot. Clones share buffers.
function part(root:T.Group,name:string,p:V,build:Builder){
  const raw=new T.Group();build(raw);
  const node=batch(raw);node.name=name;node.userData.rest=p;xyz(node,p);
  raw.traverse(o=>{if(o instanceof T.Mesh && o.userData.temporary)o.geometry.dispose();});
  root.add(node);return node;
}
function face(g:T.Group,heavy=false){
  slab(g,heavy?olive:hide,[0,.015,-.025],[.49,.38,.43],[-.08,0,0]);
  slab(g,sage,[0,-.11,.12],[.38,.21,.29]);
  chip(g,sage,[0,.001,.196],[.14,.114,.17],[0,.78,0]);
  for(const s of [-1,1]){
    box(g,dark,[s*.12,.041,.182],[.088,.041,.025],[0,0,-s*.16]);
    slab(g,olive,[s*.122,.089,.180],[.17,.065,.086],[0,0,-s*.2]);
    if(!heavy)hull(g,hide,[[s*.18,.035,-.09],[s*.17,-.12,-.065],[s*.46,.15,-.13],[s*.226,.066,.051],[s*.29,-.027,-.008]]);
    rod(g,bone,[s*.126,-.174,.222],[s*.158,-.073,.222],heavy?.036:.022,.006,4);
  }
  if(heavy){
    slab(g,iron,[0,.202,-.036],[.58,.25,.48]);
    slab(g,"#657379",[0,.298,-.035],[.22,.083,.30]);
    box(g,iron,[0,.135,.170],[.58,.06,.12]);
  }else{
    slab(g,dark,[0,.183,-.055],[.44,.18,.37]);
    rod(g,bark,[0,.235,-.12],[0,.323,-.168],.061,.055);
    chip(g,dark,[0,.359,-.200],[.116,.085,.137],[.4,.2,.1]);
  }
}
function goblin(root:T.Group){
  const torso=part(root,"body",[0,.63,0],g=>{
    slab(g,leather,[0,-.075,-.019],[.43,.42,.30],[-.24,0,0]);
    slab(g,"#634c36",[0,-.185,.04],[.48,.115,.322]);
    slab(g,scarf,[0,.064,.05],[.39,.118,.37],[.04,0,-.16]);
    slab(g,scarf,[.13,-.005,-.19],[.19,.087,.29],[-.1,-.4,-.2]);
    slab(g,bark,[-.24,-.04,.02],[.22,.16,.34],[0,-.3,.32]);
    slab(g,"#a5865e",[-.30,-.02,.08],[.103,.075,.25],[0,-.35,.3]);
    box(g,ochre,[0,-.181,.211],[.10,.072,.025]);
  });
  part(torso,"head",[0,.249,.127],g=>face(g));
  for(const [i,s] of [-1,1].entries()){
    part(root,"leg"+i,[s*.132,.396,0],g=>{
      rod(g,olive,[0,.04,0],[s*.021,-.23,.03],.086,.066);
      slab(g,hide,[s*.021,-.313,.069],[.179,.164,.248]);
    });
    part(torso,"arm"+i,[s*.256,.008,.026],g=>{
      rod(g,hide,[0,.014,0],[s*.051,-.251,.08],.078,.058);
      slab(g,hide,[s*.049,-.278,.102],[.128,.125,.122]);
      if(i===1){
        rod(g,bark,[.05,-.32,-.05],[.05,-.231,.365],.034,.062);
        rod(g,"#95724d",[.05,-.236,.3],[.106,-.169,.364],.041,.021);
      }
    });
  }
}
function wolf(root:T.Group){
  const body=part(root,"body",[0,.574,-.014],g=>{
    slab(g,"#50595a",[0,0,-.15],[.43,.44,.97],[-.14,0,0]);
    slab(g,"#636b69",[0,.101,.255],[.49,.53,.53],[.36,0,0]);
    for(const s of [-1,1])chip(g,"#4c5556",[s*.164,.28,.19],[.115,.15,.26],[-.32,s*.3,0]);
    slab(g,"#8f653d",[0,.224,-.153],[.49,.12,.54],[-.02,0,.02]);
    for(const s of [-1,1]){
      slab(g,leather,[s*.235,.109,-.222],[.119,.21,.24]);
      box(g,ochre,[s*.296,.098,-.174],[.017,.071,.091]);
    }
  });
  part(body,"head",[0,.11,.479],g=>{
    slab(g,"#596060",[0,.033,.032],[.339,.322,.341],[.34,0,0]);
    hull(g,"#c4b38d",[[-.144,-.096,.047],[.144,-.096,.047],[-.06,-.137,.361],[.06,-.137,.361],[0,-.037,.4],[0,.081,.137]]);
    slab(g,"#3c4545",[0,-.073,.315],[.157,.106,.101]);
    for(const s of [-1,1]){
      hull(g,"#4c5556",[[s*.048,.13,-.039],[s*.16,.075,.032],[s*.136,.295,-.061],[s*.126,.15,.080]]);
      box(g,ochre,[s*.153,.014,.145],[.032,.031,.038],[0,s*.37,0]);
      rod(g,leather,[s*.103,-.111,.265],[s*.21,.052,-.42],.017,.022,4);
    }
  });
  part(body,"tail",[0,.069,-.641],g=>{
    rod(g,"#525b5b",[0,0,0],[0,.086,-.25],.145,.105);
    rod(g,"#484e50",[0,.086,-.25],[.03,.072,-.498],.107,.022);
  });
  for(const [i,p] of ([[ -.157,.551,.227],[.157,.551,.227],[-.174,.493,-.436],[.174,.493,-.436]] as V[]).entries()){
    const hind=i>=2;
    const leg=part(root,"leg"+i,p,g=>{
      rod(g,"#555e5d",[0,.07,0],[0,-(hind?.25:.26),hind?-.09:.033],hind?.12:.105,.068);
    });
    const y=hind?.25:.26;
    part(leg,"hock"+i,[0,-y,hind?-.09:.033],g=>{
      const d=p[1]-y-.054;
      rod(g,"#495254",[0,.01,0],[0,-d,hind?.124:.03],.062,.046);
      slab(g,"#3d4648",[0,-d,hind?.161:.067],[.114,.107,.173]);
    });
  }
  const rider=part(body,"rider",[0,.275,-.133],g=>{
    slab(g,leather,[0,.172,.011],[.31,.34,.274],[.30,0,0]);
    slab(g,scarf,[0,.305,.068],[.325,.087,.29],[0,.15,.17]);
    for(const s of [-1,1]){
      rod(g,hide,[s*.12,.118,.016],[s*.228,-.054,.059],.068,.059);
      slab(g,leather,[s*.229,-.067,.085],[.10,.138,.174]);
      rod(g,hide,[s*.14,.25,.068],[s*.12,.11,.31],.054,.046);
    }
  });
  part(rider,"rider-head",[0,.464,.139],g=>{const f=new T.Group(); face(f);f.scale.setScalar(.74);g.add(f);});
  part(rider,"pennant",[-.177,.068,-.20],g=>{
    rod(g,bark,[0,0,0],[0,.83,-.13],.032,.023,4);
    panel(g,ochre,[[.008,.81,-.128],[-.337,.693,-.17],[-.225,.639,-.16],[.008,.81,-.128],[-.225,.639,-.16],[-.308,.551,-.193],[.008,.81,-.128],[-.308,.551,-.193],[.008,.595,-.108]]);
  });
}
function orc(root:T.Group){
  const body=part(root,"body",[0,.81,0],g=>{
    slab(g,olive,[0,.025,0],[.73,.609,.47]);
    slab(g,leather,[0,-.198,.008],[.59,.28,.448]);
    box(g,leather,[0,-.088,.211],[.57,.082,.058]);
    slab(g,scarf,[0,.285,-.015],[.636,.16,.526],[0,0,-.08]);
    box(g,leather,[-.109,.096,.258],[.141,.471,.059],[0,0,-.59]);
    slab(g,ochre,[.012,-.083,.273],[.152,.098,.048]);
  });
  part(body,"head",[0,.433,.061],g=>face(g,true));
  for(const [i,s] of [-1,1].entries()){
    part(root,"leg"+i,[s*.18,.486,0],g=>{
      slab(g,olive,[s*.04,-.17,0],[.257,.375,.248],[0,0,s*.10]);
      slab(g,leather,[s*.04,-.396,.061],[.248,.18,.337]);
    });
    const arm=part(body,"arm"+i,[s*.39,.196,0],g=>{
      rod(g,hide,[0,0,0],[s*.03,-.305,.08],.144,.115,6);
      slab(g,leather,[s*.03,-.269,.065],[.243,.127,.238]);
      slab(g,olive,[s*.015,-.39,.095],[.226,.205,.247]);
    });
    if(i===0)part(arm,"shield",[-.009,-.319,.307],g=>{
      slab(g,"#8e6f51",[0,0,0],[.635,.975,.153]);
      [-1,0,1].forEach(j=>slab(g,j===0?"#d0b890":"#b9a27d",[j*.185,0,.076],[.18,.914,.076]));
      for(const y of [-.275,.239]){
        box(g,"#997443",[0,y,.137],[.606,.096,.05]);
        for(const x of [-.218,.218])slab(g,"#c7a36a",[x,y,.168],[.065,.063,.047],[0,0,.78]);
      }
    });
  }
}
function bat(root:T.Group){
  const body=part(root,"body",[0,.435,0],g=>{
    slab(g,"#5e5361",[0,0,0],[.37,.474,.304],[-.25,0,0]);
    chip(g,"#bb9b74",[0,-.01,.138],[.175,.184,.1]);
    slab(g,"#625668",[0,.196,.127],[.335,.222,.29]);
    slab(g,"#846f7d",[0,.122,.242],[.195,.133,.127]);
    for(const s of [-1,1]){
      hull(g,"#5e5361",[[s*.056,.238,.112],[s*.157,.262,.109],[s*.198,.429,.080],[s*.151,.288,.178]]);
      panel(g,"#95716b",[[s*.091,.258,.153],[s*.137,.286,.177],[s*.178,.385,.113]]);
      box(g,"#e4c27b",[s*.10,.195,.268],[.049,.031,.022],[0,0,-s*.24]);
      rod(g,bone,[s*.075,.111,.298],[s*.084,.067,.305],.014,.005,4);
      rod(g,"#4f424d",[s*.088,-.147,.063],[s*.086,-.269,.121],.033,.024,4);
    }
  });
  for(const [i,s] of [-1,1].entries())part(body,"wing"+i,[s*.145,.052,-.019],g=>{
    const a:V=[0,0,0], b:V=[s*.30,.194,.08], c:V=[s*.51,.259,.137], d:V=[s*.757,.107,.057],
      e:V=[s*.885,-.068,-.09], f:V=[s*.594,-.073,-.136], h:V=[s*.516,-.214,-.247],
      j:V=[s*.297,-.117,-.204], k:V=[s*.197,-.223,-.237], n:V=[0,-.135,-.117];
    panel(g,"#77677c",[a,b,c,a,c,j,a,j,n,j,k,n]);
    panel(g,"#8b748b",[c,d,f,c,f,h,c,h,j]);panel(g,"#766479",[d,e,f]);
    for(const [u,v] of [[a,b],[b,c],[c,d],[d,e],[c,h],[c,j]])rod(g,"#5a4c61",u,v,.019,.012,4);
  });
}
function stone(root:T.Group){
  const body=part(root,"body",[0,.946,0],g=>{
    slab(g,"#a38d6c",[0,-.314,-.021],[.66,.442,.514],[0,.13,0]);
    slab(g,sand,[0,.025,0],[.937,.72,.58],[0,-.16,-.06]);
    slab(g,"#ddc49a",[-.154,.229,.204],[.484,.195,.297],[.1,.08,.17]);
    slab(g,"#b49a73",[.264,-.13,.173],[.307,.226,.285],[.04,-.12,-.28]);
    slab(g,moss,[-.273,.332,-.09],[.328,.117,.342],[.08,.31,.14]);
  });
  part(body,"head",[0,.511,.078],g=>{
    slab(g,"#b09670",[0,0,0],[.63,.452,.529],[.02,.06,0]);
    slab(g,"#5b5143",[0,-.036,.235],[.409,.152,.111]);
    slab(g,"#d1b78c",[0,.137,.216],[.64,.192,.321],[0,.022,-.049]);
    slab(g,"#c0a680",[0,-.131,.236],[.525,.141,.25]);
    for(const s of [-1,1])box(g,"#343631",[s*.112,-.034,.296],[.068,.062,.014]);
    slab(g,moss,[.156,.224,-.031],[.287,.1,.305],[0,.24,0]);
  });
  for(const [i,s] of [-1,1].entries()){
    part(root,"leg"+i,[s*.255,.637,-.024],g=>{
      slab(g,"#a28c69",[s*.035,-.192,.004],[.36,.499,.345],[0,s*.21,s*.14]);
      slab(g,sand,[s*.055,-.493,.098],[.43,.288,.486],[0,s*.19,0]);
    });
    part(body,"arm"+i,[s*.52,.208,-.006],g=>{
      slab(g,sand,[s*.097,.018,0],[.433,.386,.509],[.21,s*.13,-s*.32]);
      slab(g,"#ae936d",[s*.161,-.248,.084],[.344,.418,.389],[-.25,s*.28,s*.054]);
      slab(g,"#ccb28a",[s*.174,-.524,.179],[.461,.452,.487],[-.18,s*.30,s*.23]);
      for(const x of [-.12,.08])box(g,"#b29873",[s*.174+x,-.526,.419],[.014,.178,.012],[-.20,0,s*.23]);
      slab(g,moss,[s*.198,.149,-.076],[.291,.136,.312],[.24,s*.32,-s*.18]);
    });
  }
}
function canopy(g:T.Group,p:V,k:number){
  chip(g,"#767a47",p,[.255*k,.098*k,.262*k],[.12,.42,0]);
  slab(g,"#8c9054",[p[0]-.104*k,p[1]+.047*k,p[2]+.066*k],[.254*k,.132*k,.283*k],[.2,.55,.1]);
}
function king(root:T.Group){
  const body=part(root,"body",[0,1.19,-.014],g=>{
    rod(g,bark,[.016,-.266,-.075],[-.063,.823,.013],.469,.357,7);
    rod(g,"#957552",[-.21,-.138,.222],[-.269,.705,.265],.104,.106);
    rod(g,"#675139",[.267,-.137,.236],[.301,.757,.186],.098,.127);
    rod(g,"#897052",[.00,-.157,-.414],[.07,.780,-.311],.126,.111);
    rod(g,"#967958",[-.301,-.186,.333],[-.364,.147,.291],.072,.10,5);
    rod(g,"#947652",[-.364,.147,.291],[-.324,.501,.321],.10,.059,5);
    rod(g,"#72563b",[.225,-.21,.348],[.294,.108,.353],.083,.067,5);
    rod(g,"#9c805a",[.311,.461,.281],[.391,.777,.228],.065,.079,5);
    slab(g,"#523d2b",[.035,.315,.367],[.38,.50,.139],[.02,-.05,-.32]);
    chip(g,"#ac7440",[.041,.335,.437],[.154,.232,.100],[.14,0,-.36]);
    chip(g,"#d19b54",[.026,.388,.485],[.075,.136,.054],[.14,0,-.31]);
    for(const s of [-1,1]){
      rod(g,"#765b3c",[s*.144,.098,.341],[s*.203,.495,.351],.089,.092);
      canopy(g,[s*.415,.722,s*.071+.027],1.25);
      canopy(g,[s*.346,.693,-.251],.86);
    }
  });
  part(body,"crown",[0,.724,-.015],g=>{
    slab(g,"#806448",[0,.107,.003],[.67,.412,.637],[.10,-.04,.072]);
    for(const s of [-1,1]){
      box(g,"#433528",[s*.131,.069,.315],[.118,.053,.028],[0,0,-s*.26]);
      slab(g,"#a7865d",[s*.147,.123,.321],[.206,.091,.075],[0,0,-s*.27]);
    }
    const branch=(a:V,b:V,c:V,r:number)=>{
      rod(g,bark,a,b,r,r*.73,6);
      rod(g,"#947554",b,c,r*.73,r*.41,5);
      rod(g,"#c1a17a",c,[c[0]+.021,c[1]+.033,c[2]-.013],r*.41,r*.36,5);
    };
    branch([-.176,.18,-.029],[-.50,.434,-.069],[-.725,.749,-.085],.17);
    branch([-.028,.239,.088],[-.044,.588,.014],[.009,1.035,-.08],.187);
    branch([.154,.178,-.124],[.451,.517,-.243],[.545,.870,-.25],.164);
    branch([-.063,.535,-.005],[-.197,.736,-.108],[-.232,.844,-.125],.08);
    branch([.444,.527,-.252],[.61,.657,-.20],[.726,.748,-.16],.085);
  });
  for(const [i,s] of [-1,1].entries()){
    part(root,"leg"+i,[s*.277,.981,-s*.09],g=>{
      const knee:V=[s*.169,-.44,.086],ankle:V=[s*.204,-.817,.008];
      rod(g,bark,[0,.104,-.034],knee,.257,.209,6);
      rod(g,"#896f50",knee,ankle,.208,.182,5);
      for(const [j,x] of [-.18,.03,.245].entries()){
        const mid:V=[s*.218+s*x*.62,-.896,.169+j*.018];
        rod(g,"#795f44",ankle,mid,.132,.086,5);
        rod(g,"#92734e",mid,[s*.25+s*x*1.37,-.961,.411-j*.071],.086,.025,4);
      }
      rod(g,bark,ankle,[s*.48,-.947,-.286],.126,.027,5);
      rod(g,"#896c4b",knee,[s*.341,-.690,.126],.118,.075,5);
      rod(g,"#987b57",[s*.341,-.690,.126],[s*.538,-.954,.197],.076,.026,5);
      canopy(g,[s*.127,-.294,.222],.62);
    });
    part(body,"arm"+i,[s*.43,.532,-.026],g=>{
      const elbow:V=[s*.271,-.337,-.069], wrist:V=[s*.349,-.731,.092];
      rod(g,bark,[0,.07,0],elbow,.209,.147,6);
      rod(g,"#8a6e4e",elbow,wrist,.155,.127,5);
      for(const [j,x] of [-.087,.037,.141].entries()){
        const b:V=[s*(.32+x),-.881,.168+j*.031];
        rod(g,"#82684a",wrist,b,.075,.065,5);
        rod(g,"#947551",b,[s*(.35+x),-.98+j*.05,.113+j*.091],.065,.028,4);
      }
      canopy(g,[s*.204,-.121,-.028],.71);
    });
  }
}

const factories:Record<EnemyId,Builder>={goblin,wolf,orc,bat,stone,king};
const modelScale:Record<EnemyId,number>={goblin:.89,wolf:.94,orc:.99,bat:1,stone:1.12,king:1.06};
export const enemyBarHeight:Record<EnemyId,number>={goblin:1.33,wolf:1.87,orc:1.79,bat:1.16,stone:2.06,king:3.42};
export function makeEnemyModel(id:EnemyId){
  const root=new T.Group();root.name=id;
  factories[id](root);
  // Inner scale survives pooled unit combat reactions on the outer root.
  const sized=new T.Group();sized.name="model";sized.scale.setScalar(modelScale[id]);
  sized.add(...root.children.slice());root.add(sized);return root;
}

export const enemyStride:Record<EnemyId,number>={goblin:.54,wolf:1.04,orc:.68,bat:1,stone:.96,king:1.31};
// Distance drives ground gait, so stun/block naturally holds the pose and slowdown slows the feet.
export function poseEnemyModel(root:T.Object3D,id:EnemyId,distance:number,time:number,seed=0){
  // Cache references on the concrete instance, not in userData shared by cloned templates.
  let p=rigs.get(root);
  if(!p){
    p=new Map<string,T.Object3D>();
    root.traverse(o=>{if(o.userData.rest)p!.set(o.name,o);});rigs.set(root,p);
  }
  const body=p.get("body")!;
  const phase=distance/enemyStride[id]*Math.PI*2+(seed%2)*Math.PI;
  const sway=Math.sin(phase),double=Math.cos(phase*2);
  const lift=(name:string,y:number,z=0)=>{
    const n=p.get(name);
    if(n){n.position.y=n.userData.rest[1]+y;n.position.z=n.userData.rest[2]+z;}
  };
  const pitch=(name:string,x:number)=>{
    const n=p.get(name);
    if(n)n.rotation.x=x;
  };
  if(id==="bat"){
    const wing=time*16.5+seed*1.72;
    lift("body",Math.cos(wing)*.061);
    body.rotation.x=.05*Math.cos(wing);
    p.get("wing0")!.rotation.z=-.60*Math.sin(wing);
    p.get("wing1")!.rotation.z=.60*Math.sin(wing);
    return;
  }
  const wolf=id==="wolf",heavy=id==="stone"||id==="king";
  lift("body",(1-double)*(wolf?.043:heavy?.015:.023));
  body.rotation.z=sway*(heavy?.065:wolf?.023:.049);
  for(let i=0;i<(wolf?4:2);i++){
    const ph=phase+(wolf?[0,.9,2.9,3.85][i]:i*Math.PI);
    const swing=Math.sin(ph), rise=Math.max(0,Math.cos(ph));
    // Forward recovery arcs vs. slow flat-rooted planting.
    lift("leg"+i,rise*(wolf?.091:heavy?.076:.055),swing*(wolf?.146:heavy?.116:.095));
    pitch("leg"+i,-swing*(wolf?.29:heavy?.105:.21));
    pitch("hock"+i,rise*.42);
    pitch("arm"+i,swing*(id==="orc"?(i===0?.05:.22):heavy?.14:.36));
  }
  pitch("head",double*(wolf?.074:.038));
  if(wolf){
    pitch("rider",sway*.105);
    pitch("pennant",.07*sway);
    p.get("tail")!.rotation.y=sway*.18;
  }
  if(id==="king"){
    pitch("crown",-sway*.046);
    p.get("crown")!.rotation.z=-sway*.031;
  }
}
const rigs=new WeakMap<T.Object3D,Map<string,T.Object3D>>();
