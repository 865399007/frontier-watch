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
const bone="#e1cba3", moss="#858649";
const sand="#c7ad84";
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
const fur="#635042", furDark="#4d4137", reed="#c29c5b", reedLight="#d1ad6d";
const clay="#b86749", clayDark="#9b4f38", linen="#cfb78a", ink="#424c58";

function woodMask(g:T.Group){
  const a:V=[-.203,.226,.134], b:V=[0,.284,.182], c:V=[.204,.217,.135],
    d:V=[-.174,-.017,.159], e:V=[0,-.221,.218], f:V=[.176,-.024,.162], n:V=[0,.061,.268];
  hull(g,"#c09962",[a,b,c,d,e,f,n,[-.161,.12,.036],[.158,.12,.035],[0,-.158,.064]]);
  panel(g,"#d4ab71",[a,b,n,a,n,d,d,n,e]);
  panel(g,"#b78b55",[b,c,n,c,f,n,n,f,e]);
  panel(g,"#9d4733",[[a[0],.194,a[2]+.018],[0,.132,.226],[0,.086,.258],[a[0],.194,a[2]+.018],[0,.086,.258],[-.202,.135,.171],
    [0,.132,.226],[c[0],.187,c[2]+.017],[.196,.132,.171],[0,.132,.226],[.196,.132,.171],[0,.086,.258]]);
  for(const s of [-1,1])box(g,"#352b23",[s*.082,.064,.231],[.092,.035,.019],[0,s*.49,s*.20]);
  panel(g,"#e2d0a5",[[.039,-.086,.229],[.166,-.017,.175],[.144,-.075,.171],[.039,-.086,.229],[.144,-.075,.171],[.045,-.118,.222]]);
}
function shanxiao(root:T.Group){
  const torso=part(root,"body",[0,.532,-.014],g=>{
    slab(g,fur,[0,.008,-.057],[.49,.46,.42],[-.41,0,0]);
    slab(g,furDark,[0,-.168,.004],[.431,.235,.32],[-.06,0,0]);
    for(const s of [-1,1]){
      for(let j=0;j<4;j++){
        const z=-.19+.117*j, x=s*(.234+.026*Math.sin(j));
        hull(g,j%2?reed:reedLight,[[s*.115,.153,z-.071],[x,.126,z-.077],[s*.387,.039,z-.043],[s*.314,.003,z+.052],
          [s*.192,.157,z+.065],[s*.242,.184,z+.019]]);
      }
      for(let j=0;j<3;j++){
        slab(g,j%2?"#493b31":"#584337",[s*(.046+j*.063),-.212,.127],[.099,.185,.074],[.12,-s*.12,s*(.05+j*.13)]);
      }
    }
    slab(g,scarf,[0,-.091,.015],[.47,.049,.433],[0,0,-.09]);
    for(const s of [-1,1])rod(g,scarf,[0,-.085,.21],[s*.137,-.172,.23],.019,.013,4);
  });
  part(torso,"head",[0,.237,.116],g=>{
    slab(g,furDark,[0,.046,-.058],[.439,.43,.323],[-.14,0,0]);
    for(let j=0;j<5;j++){
      const x=(j-2)*.075;
      hull(g,j%2?fur:furDark,[[x-.064,.118,-.073],[x+.060,.153,-.062],[x+.064,.211,-.167],[x+.039,.280-.02*Math.abs(j-2),-.139],[x-.05,.209,-.017]]);
    }
    woodMask(g);
  });
  for(const [i,s] of [-1,1].entries()){
    part(root,"leg"+i,[s*.149,.377,-.03],g=>{
      rod(g,fur,[0,.049,0],[s*.038,-.152,-.028],.105,.093,5);
      rod(g,furDark,[s*.038,-.152,-.028],[s*.012,-.302,.047],.095,.074,5);
      slab(g,"#8c6d51",[s*.021,-.320,.106],[.184,.114,.245]);
    });
    part(torso,"arm"+i,[s*.231,.109,.013],g=>{
      const elbow:V=[s*.109,-.219,.041], hand:V=[s*.162,-.445,.144];
      rod(g,fur,[0,.032,0],elbow,.106,.089,5);
      rod(g,furDark,elbow,hand,.098,.07,5);
      slab(g,"#856348",hand,[.145,.120,.183],[-.28,0,s*.14]);
      for(const j of [-1,0,1])rod(g,"#967554",[hand[0]+j*.039,-.461,.179],[hand[0]+j*.043,-.508,.219],.023,.012,4);
    });
  }
}

function scoutHead(g:T.Group){
  slab(g,"#b89369",[0,0,.011],[.306,.281,.287]);
  slab(g,ink,[0,-.061,.049],[.318,.180,.306],[-.10,0,0]);
  slab(g,"#343d48",[0,.033,-.081],[.314,.265,.21]);
  for(const s of [-1,1])box(g,"#362f28",[s*.073,.049,.15],[.057,.022,.014],[0,0,-s*.16]);
  rod(g,"#a9824f",[0,.133,.008],[0,.293,-.018],.221,.081,8);
  rod(g,reed,[0,.171,0],[0,.212,-.006],.202,.175,8);
  slab(g,ink,[0,.281,-.025],[.107,.065,.097]);
  for(const s of [-1,1])slab(g,ink,[s*.049,.235,-.153],[.049,.038,.131],[.37,s*.37,-s*.18]);
}
function wolf(root:T.Group){
  const body=part(root,"body",[0,.574,-.014],g=>{
    slab(g,"#50595a",[0,0,-.15],[.43,.44,.97],[-.14,0,0]);
    slab(g,"#636b69",[0,.101,.255],[.49,.53,.53],[.36,0,0]);
    for(const s of [-1,1])chip(g,"#4c5556",[s*.164,.28,.19],[.115,.15,.26],[-.32,s*.3,0]);
    slab(g,"#556060",[0,-.078,-.167],[.33,.23,.83],[-.08,0,0]);
    for(const side of [-1,1])for(let i=0;i<3;i++){
      const x=side*(.098+i*.043), y=.288-i*.018;
      hull(g,i%2?"#596162":"#626866",[[x-.06,y,.21],[x+.057,y,.22],[x+.03,y+.043,-.08],[x,y+.11,-.018],[x-.027,y+.013,-.134]]);
    }
  });
  part(body,"saddle",[0,.222,-.151],g=>{
    slab(g,"#876341",[0,-.035,0],[.446,.12,.53]);
    slab(g,"#a46447",[0,.043,-.009],[.296,.11,.46]);
    slab(g,"#ac6e4c",[0,.09,.197],[.302,.10,.116],[.25,0,0]);
    slab(g,"#aa6a48",[0,.088,-.211],[.301,.102,.111],[-.29,0,0]);
    for(const q of [-1,1]){
      slab(g,"#675348",[q*.215,-.111,-.061],[.108,.203,.215]);
      box(g,ochre,[q*.274,-.113,-.013],[.016,.057,.082]);
      rod(g,leather,[q*.206,-.037,.092],[q*.222,-.234,.112],.023,.022,4);
      rod(g,"#866747",[q*.222,-.212,.082],[q*.222,-.265,.070],.023,.023,4);
      rod(g,"#866747",[q*.222,-.212,.145],[q*.222,-.265,.162],.023,.023,4);
      rod(g,"#866747",[q*.222,-.265,.070],[q*.222,-.265,.162],.023,.023,4);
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
  const rider=part(body,"rider",[0,.294,-.129],g=>{
    slab(g,"#a17c4f",[0,.152,.021],[.306,.299,.262],[.37,0,0]);
    slab(g,ink,[0,.31,.076],[.224,.086,.218],[.29,0,.04]);
    for(const q of [-1,1]){
      for(let j=0;j<3;j++)box(g,j===1?"#b08751":"#9d7748",[q*.068,.094+j*.061,.169+j*.018],[.113,.049,.041],[-.31,0,0]);
      slab(g,"#ab8351",[q*.138,.224,.059],[.119,.082,.188],[-.45,q*.17,0]);
      rod(g,ink,[q*.085,.093,-.014],[q*.211,-.073,.068],.071,.061);
      slab(g,"#916c45",[q*.213,-.116,.096],[.102,.144,.169],[-.23,0,0]);
      rod(g,linen,[q*.138,.212,.089],[q*.146,.110,.269],.054,.052);
      slab(g,"#bc996f",[q*.147,.112,.291],[.079,.07,.08]);
    }
  });
  part(rider,"rider-head",[0,.393,.137],scoutHead);
  part(rider,"pennant",[-.177,.068,-.20],g=>{
    rod(g,bark,[0,0,0],[0,.83,-.13],.032,.023,4);
    panel(g,ink,[[.008,.81,-.128],[-.337,.693,-.17],[-.225,.639,-.16],[.008,.81,-.128],[-.225,.639,-.16],[-.308,.551,-.193],[.008,.81,-.128],[-.308,.551,-.193],[.008,.595,-.108]]);
  });
}
function rattanShield(g:T.Group){
  slab(g,"#755737",[0,0,0],[.659,.986,.158]);
  slab(g,"#aa7c43",[0,0,.083],[.577,.902,.074]);
  // Basket weave: staggered short crossing strips entirely inside the timber frame.
  for(let row=-3;row<=3;row++)for(let col=-2;col<=2;col++){
    const dir=(row+col)%2===0?1:-1;
    const angle=dir*.72,c=Math.cos(angle),q=Math.sin(angle);
    const point=(u:number,v:number):V=>[col*.099+c*u-q*v,row*.106+q*u+c*v,.124];
    const a=point(-.027,-.064),b=point(.027,-.064),h=point(.027,.064),d=point(-.027,.064);
    panel(g,dir===1?"#ca9e5e":"#ba8c50",[a,b,h,a,h,d]);
  }
  for(const s of [-1,1]){
    slab(g,bark,[s*.295,0,.076],[.080,.813,.106],[0,0,.012*s]);
    slab(g,"#937042",[0,s*.422,.084],[.469,.083,.091]);
    for(const y of [-.246,.229]){
      slab(g,scarf,[s*.286,y,.133],[.123,.074,.076]);
      slab(g,ochre,[s*.274,y,.176],[.048,.049,.027]);
    }
  }
}
function mountainPuppet(root:T.Group){
  const body=part(root,"body",[0,.81,0],g=>{
    slab(g,clayDark,[0,.016,-.010],[.681,.589,.47]);
    slab(g,"#a88660",[0,.026,.041],[.61,.485,.454]);
    slab(g,"#b4926a",[0,-.244,.023],[.658,.189,.48]);
    for(const s of [-1,1]){
      slab(g,linen,[s*.074,.077,.28],[.091,.338,.04],[0,0,s*.60]);
      slab(g,linen,[s*.078,.074,-.246],[.087,.334,.038],[0,0,-s*.62]);
    }
    slab(g,linen,[0,-.154,.044],[.637,.081,.481]);
    box(g,"#ddc49b",[.029,-.184,.299],[.085,.085,.074],[0,0,.48]);
    slab(g,linen,[-.024,-.224,.31],[.057,.133,.031],[0,0,-.31]);
  });
  part(body,"head",[0,.416,.062],g=>{
    slab(g,clay,[0,.004,-.012],[.48,.35,.436]);
    slab(g,"#bd7555",[0,-.116,.124],[.452,.159,.253]);
    slab(g,"#604b3a",[0,.193,-.026],[.518,.201,.479]);
    slab(g,"#524234",[0,.30,-.088],[.207,.125,.227],[0,0,-.26]);
    slab(g,"#6f5744",[-.131,.251,-.247],[.137,.067,.236],[-.18,-.30,.16]);
    for(const s of [-1,1])box(g,"#432b22",[s*.113,.047,.204],[.115,.044,.028],[0,s*.02,-s*.19]);
  });
  for(const [i,s] of [-1,1].entries()){
    part(root,"leg"+i,[s*.185,.48,-.012],g=>{
      slab(g,clay,[s*.026,-.134,.0],[.257,.270,.273],[0,0,s*.14]);
      slab(g,clayDark,[s*.038,-.261,.035],[.19,.14,.205]);
      slab(g,clay,[s*.048,-.393,.060],[.252,.173,.338]);
    });
    const arm=part(body,"arm"+i,[s*.352,.176,.024],g=>{
      slab(g,clay,[s*.027,-.046,-.008],[.249,.226,.224],[.05,0,-s*.13]);
      rod(g,"#d2a569",[s*.009,-.07,.081],[s*.009,-.068,.128],.063,.059,6);
      slab(g,clay,[s*.043,-.231,.047],[.225,.201,.211],[.27,0,-s*.11]);
      rod(g,"#d2a569",[s*.053,-.212,.133],[s*.053,-.208,.172],.054,.051,6);
      slab(g,clayDark,[s*.059,-.35,.107],[.202,.152,.192]);
    });
    if(i===0)part(arm,"shield",[-.009,-.305,.298],rattanShield);
  }
}
function bat(root:T.Group){
  const body=part(root,"body",[0,.435,0],g=>{
    slab(g,"#565062",[0,0,0],[.345,.448,.304],[-.20,0,0]);
    chip(g,"#c4a581",[0,-.02,.138],[.168,.184,.1]);
    slab(g,"#605768",[0,.196,.131],[.320,.222,.277]);
    slab(g,"#846f7d",[0,.122,.242],[.195,.133,.127]);
    for(const s of [-1,1]){
      hull(g,"#5e5361",[[s*.056,.238,.112],[s*.157,.262,.109],[s*.198,.429,.080],[s*.151,.288,.178]]);
      panel(g,"#95716b",[[s*.091,.258,.153],[s*.137,.286,.177],[s*.178,.385,.113]]);
      box(g,"#e4cda4",[s*.100,.197,.264],[.050,.029,.020],[0,0,-s*.24]);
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
  part(body,"waystone",[0,.424,-.304],g=>{
    // Thick broken waystone and its lintel read from side and back, not as a helmet.
    slab(g,"#ad987d",[0,-.083,0],[.504,.354,.247],[0,0,.026]);
    slab(g,"#c3ad8e",[.016,.301,.018],[.487,.821,.199],[.018,.04,.028]);
    slab(g,"#d2bb98",[.011,.322,.129],[.336,.680,.034],[.018,.035,.028]);
    slab(g,"#a59277",[.048,.697,.023],[.566,.127,.254],[.03,.02,.025]);
    slab(g,"#beb199",[.022,.774,.026],[.634,.105,.297],[.043,0,.021]);
    for(const q of [-1,1]){
      slab(g,"#a99579",[q*.286,.788,.016],[.135,.09,.287],[0,0,q*.28]);
      slab(g,"#87905c",[q*.188,.821,.006],[.176,.036,.134],[.08,q*.26,0]);
    }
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
    rod(g,linen,[.463,.645,-.235],[.495,.694,-.249],.088,.087,6);
    rod(g,"#b6976b",[.482,.679,-.244],[.498,.705,-.247],.088,.079,6);
    panel(g,"#9e4c36",[[.472,.695,-.167],[.56,.693,-.151],[.725,.361,-.025],
      [.472,.695,-.167],[.725,.361,-.025],[.648,.400,.013]]);
    panel(g,"#b36043",[[.487,.677,-.182],[.529,.665,-.17],[.597,.320,-.119],
      [.487,.677,-.182],[.597,.320,-.119],[.538,.343,-.075]]);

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

const factories:Record<EnemyId,Builder>={goblin:shanxiao,wolf,orc:mountainPuppet,bat,stone,king};
const modelScale:Record<EnemyId,number>={goblin:.89,wolf:.94,orc:.99,bat:1,stone:1.12,king:1.06};
export const enemyBarHeight:Record<EnemyId,number>={goblin:1.33,wolf:1.87,orc:1.85,bat:1.16,stone:2.60,king:3.42};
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
    pitch("arm"+i,swing*(id==="orc"?(i===0?.05:.22):heavy?.14:.45));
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
