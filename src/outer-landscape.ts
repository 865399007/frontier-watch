import * as T from "three";
import { beam, boulder, box, cyl, pine, rock } from "./art";
import { dist, activeLayout, pt, type Point } from "./data";
import { mission as activeMission } from "./missions";

type Motif = "fir" | "orchard" | "pool" | "terrace" | "ridge" | "ruin" | "crop" | "crystals" | "caps" | "bones" | "kiln" | "cloth";
type Landscape = [soil: string, stone: string, accent: string, ...habitats: Motif[]];
// The first three habitats form the far skyline; the next three frame the foreground.
const landscapes: Record<string, Landscape> = {
  outpost: ["#91a76b", "#949e88", "#d6bd78", "fir","ridge","fir","orchard","fir","ridge"],
  mill: ["#aaa56f", "#9b9981", "#dbbe70", "crop","orchard","fir","crop","terrace","orchard"],
  stones: ["#a6a395", "#948d89", "#bcba98", "ruin","ridge","ruin","terrace","ruin","orchard"],
  beacon: ["#999f97", "#737f86", "#ccd0c2", "ridge","fir","ruin","ridge","terrace","fir"],
  amber: ["#b79c70", "#907957", "#e9ad49", "ridge","crystals","ridge","crystals","terrace","crystals"],
  marsh: ["#769986", "#738c79", "#b9bb79", "pool","orchard","pool","terrace","pool","orchard"],
  salt: ["#c4bc9f", "#a5aa9e", "#eee5cb", "crystals","pool","ridge","terrace","crystals","pool"],
  kiln: ["#b78363", "#9c6954", "#dba579", "kiln","ridge","kiln","terrace","kiln","ridge"],
  orchid: ["#99a57b", "#918e81", "#bb96be", "orchard","ruin","orchard","pool","orchard","terrace"],
  tide: ["#819f97", "#798e8e", "#c5d8c4", "ridge","pool","ruin","pool","terrace","ridge"],
  crown: ["#929980", "#848779", "#b8aa87", "ruin","fir","ruin","ridge","terrace","fir"],
  harvest: ["#b5a674", "#a19774", "#e2be64", "crop","orchard","crop","terrace","crop","orchard"],
  observatory: ["#8b889b", "#837f91", "#adc9d4", "ruin","crystals","ridge","crystals","terrace","ruin"],
  spore: ["#8a9d7b", "#7c8873", "#b76b59", "caps","ridge","caps","orchard","caps","terrace"],
  bell: ["#b3c0bc", "#8d989d", "#e1e6df", "fir","ruin","ridge","terrace","fir","ruin"],
  aerie: ["#9ca88d", "#90958a", "#6b989b", "ridge","cloth","fir","terrace","cloth","ridge"],
  indigo: ["#90a490", "#879587", "#617f9c", "cloth","pool","orchard","terrace","cloth","pool"],
  fossil: ["#bda27e", "#a08a73", "#e5cda1", "ridge","bones","ridge","bones","terrace","bones"],
  lotus: ["#8da891", "#829889", "#dca7a0", "orchard","pool","ruin","pool","terrace","pool"],
  dragonforge: ["#998675", "#746962", "#dc8956", "ridge","kiln","crystals","kiln","terrace","ridge"],
};

function inside(p: Point, polygon: Point[]) {
  let result = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const a = polygon[i], b = polygon[j];
    if ((a.z > p.z) !== (b.z > p.z) && p.x < a.x + (p.z-a.z)*(b.x-a.x)/(b.z-a.z)) result = !result;
  }
  return result;
}

// A softly scalloped outline reads as soil, turf or a waterline.
function bed(g: T.Group, color: string, rx: number, rz: number, y: number, phase: number) {
  const shape = new T.Shape();
  for (let i = 0; i < 32; i++) {
    const a = i * Math.PI / 16;
    const r = 1 + .08*Math.sin(3*a+phase) + .045*Math.cos(5*a-phase);
    const x = rx*r*Math.cos(a), z = rz*r*Math.sin(a);
    if (i) shape.lineTo(x,-z); else shape.moveTo(x,-z);
  }
  shape.closePath();
  const geo = new T.ShapeGeometry(shape);
  geo.rotateX(-Math.PI/2);
  const m = new T.Mesh(geo, new T.MeshStandardMaterial({color}));
  m.position.y = y;
  g.add(m);
}

function habitat(g: T.Group, kind: Motif, [soil, stone, accent]: Landscape, phase: number, id:string) {
  bed(g, soil, 2.85, 1.95, .025, phase);
  if (kind === "pool") {
    bed(g, "#769994", 2.43, 1.57, .042, phase);
    bed(g, "#638985", 1.78, 1.09, .052, phase+1);
    for (let i=0; i<7; i++) {
      const a=i*.58+phase, x=1.9*Math.cos(a), z=1.18*Math.sin(a);
      cyl(g,"#9bb689",x,.081,z,.25,.25,.03,12);
      if (i%3===0) cyl(g,accent,x,.17,z,.07,.13,.18,6);
      for (let j=0; j<3; j++) cyl(g,"#819465",x*1.23+j*.11,.32,z*1.23,0,.044,.64+j*.13,4).rotation.z=(j-1)*.2;
    }
  } else if (kind === "ridge" || kind === "crystals" || kind === "terrace") {
    for (let i=0; i<7; i++) {
      const x=(i-3)*.65, z=.55*Math.sin(i*.86+phase);
      const h=(kind==="ridge"?1.85:kind==="terrace"?.48:.8)*(1-.17*Math.abs(i-3));
      boulder(g,stone,x,h*.45,z,.96,h,.84);
      if (kind==="crystals" && i%2===0) {
        const shard=cyl(g,accent,x,h+.36,z,.18,.29,.98,5);
        shard.rotation.z=.2*Math.sin(i+phase);
        cyl(g,accent,x-.1*Math.sin(i+phase),h+.98,z,0,.18,.28,5);
      } else if (kind==="terrace") {
        boulder(g,soil,x,h+.12,z-.1,.78,.17,.67);
      }
    }
  } else if (kind==="fir" || kind==="orchard" || kind==="caps") {
    for (const [x,z,s] of [[-1.35,-.28,.88],[.2,-.58,1.2],[1.38,.36,.70],[-.59,.89,.59]]) {
      if (kind==="fir") pine(g,x,z,s,Math.abs(Math.sin(phase+x)));
      else if (kind==="caps") {
        cyl(g,"#c5bb96",x,.61*s,z,.20*s,.28*s,1.22*s,9);
        boulder(g,"#dfc7a0",x,1.18*s,z,.93*s,.18*s,.87*s);
        const cap=cyl(g,accent,x,1.44*s,z,.25*s,1.02*s,.53*s,16);
        cap.rotation.z=.09*Math.sin(x);
        for(let j=0;j<3;j++) cyl(g,"#ead39e",x+.37*s*Math.cos(j*2),1.66*s,z+.37*s*Math.sin(j*2),.07,.12,.055,8);
      } else {
        cyl(g,"#826b50",x,.64*s,z,.14*s,.23*s,1.3*s,7);
        for(let j=0;j<3;j++) {
          const a=j*2.1+phase, dx=.55*s*Math.cos(a), dz=.55*s*Math.sin(a);
          beam(g,"#826b50",[x,s,z],[x+dx,1.65*s,z+dz],.13*s);
          const foliage=id==="orchid" ? ["#a28aa6",accent,"#92819c"] : ["#839962","#98a873","#71885e"];
          rock(g,foliage[j],x+dx,1.75*s,z+dz,.83*s,.64*s,.79*s);
        }
      }
    }
  } else if (kind==="crop") {
    for(let row=0;row<4;row++) {
      const z=(row-1.5)*.67;
      box(g,"#958154",0,.08,z,4.1,.12,.42);
      for(let i=0;i<9;i++) {
        const x=(i-4)*.44, h=.56+.12*Math.sin(i+row);
        cyl(g,"#b49a5e",x,h/2,z,.033,.05,h,5);
        boulder(g,accent,x,h,z,.14,.24,.13);
      }
    }
  } else if (kind==="ruin") {
    for(let i=0;i<6;i++) {
      const a=i*.49+.25, x=2.0*Math.cos(a), z=1.45*Math.sin(a)-.5;
      box(g,stone,x,.16,z,.75,.32,.7).rotation.y=-a;
      for(let j=0;j<(i%3)+1;j++) cyl(g,stone,x,.53+j*.43,z,.29,.33,.42,7);
      cyl(g,accent,x,.57+(i%3+0.5)*.43,z,.39,.39,.15,7);
    }
    for(let i=0;i<3;i++) box(g,stone,-1+i*.82,.12,-.84,.72,.22,.44).rotation.y=.16*i;
  } else if (kind==="bones") {
    for(let i=0;i<6;i++) {
      const x=(i-2.5)*.69, z=.32*Math.sin(i*.72);
      boulder(g,accent,x,.19,z,.43,.23,.31);
      for(const sign of [-1,1]) {
        const y=.72+.41*Math.sin(i*.63);
        beam(g,accent,[x,.13,z],[x+.12,y*.62,z+sign*1.03],.17);
        beam(g,accent,[x+.12,y*.62,z+sign*1.03],[x+.22,y,z+sign*.74],.12);
      }
    }
  } else if (kind==="kiln") {
    for(const [x,z,s] of [[-.98,-.24,1],[.91,.31,.72]]) {
      cyl(g,stone,x,.57*s,z,.92*s,1.14*s,1.14*s,12);
      cyl(g,stone,x,1.41*s,z,.39*s,.92*s,.55*s,12);
      cyl(g,accent,x,1.75*s,z,.45*s,.45*s,.14*s,12);
      cyl(g,"#524b44",x,1.83*s,z,.32*s,.32*s,.03*s,12);
      box(g,"#524b44",x,.42*s,z+.98*s,.63*s,.65*s,.16*s);
      box(g,accent,x,.28*s,z+1.07*s,.41*s,.24*s,.05*s);
    }
  } else if(kind==="cloth") {
    for(const x of [-1.85,1.85]) {
      box(g,"#7b674e",x,1.13,0,.14,2.26,.14);
      beam(g,"#978266",[x,1.08,0],[x,.08,.85],.11);
    }
    box(g,"#907959",0,2.13,0,3.9,.12,.14);
    for(let i=0;i<4;i++) {
      const x=(i-1.5)*.83, length=1.06+.3*Math.cos(i+phase);
      box(g,accent,x,2.06-length/2,0,.76,length,.06);
      box(g,"#d2c9ac",x,2.21-length,.037,.76,.07,.035);
    }
  }
  // Loose stones interrupt the soil outline and soften the transition to open ground.
  for(let i=0;i<5;i++) {
    const a=phase+i*2.4;
    boulder(g,stone,2.43*Math.cos(a),.09,1.56*Math.sin(a),.32,.18,.25);
  }
}

export function dressOuterLandscape(g: T.Group, land: Point[][], mission=activeMission, {path,nodes,position,roadSpot}=activeLayout) {
  const theme=landscapes[mission.id];
  if (!theme) return;
  const village=path[path.length-1];
  const woodland=mission.id==="outpost";
  const size=woodland?13.4:15;
  const phase=(mission.seed%360)*Math.PI/180;
  // Uneven spacing and staggered heights keep the two banks from reading as rows.
  const sites=[
    [-.68,-.73,1.02],[-.08,-.78,1.12],[.59,-.74,1.08],
    [-.58,.72,.91],[.09,.79,.94],[.67,.71,.98],
    [-.80,-.47,.66],[.81,.43,.66],[-.80,.46,.66],[.80,-.47,.66],
  ];
  const occupied: {center: Point; radius: number}[] = [];
  for(const [i,[u,v,scale]] of sites.entries()) {
    const z=v*size+.38*Math.cos(phase+i), yaw=.38*Math.sin(i*2.4+phase);
    // Test the whole footprint against clipped land, including both creek banks.
    for(const shift of [0,.95,-.95,1.9,-1.9,2.85,-2.85]) {
      const x=u*size+shift;
      const center=pt(x,z);
      if (dist(center,village)<2.15+3.23*scale) continue;
      if (occupied.some(p=>dist(p.center,center)<p.radius+1.85*scale)) continue;
      const footprint=[center];
      for(let k=0;k<16;k++) {
        const a=k*Math.PI/8, dx=3.23*scale*Math.cos(a), dz=2.32*scale*Math.sin(a);
        footprint.push(pt(x+dx*Math.cos(yaw)+dz*Math.sin(yaw),z-dx*Math.sin(yaw)+dz*Math.cos(yaw)));
      }
      if(!land.some(piece=>footprint.every(p=>inside(p,piece)))) continue;
      if(footprint.some(p=>{
        const near=roadSpot(p);
        return dist(p,position(near.d,near.lane))<1.55 || nodes.some(n=>dist(n,p)<1.75);
      })) continue;
      occupied.push({center,radius:2.35*scale});
      const plot=new T.Group();
      plot.position.set(x,0,z);
      plot.rotation.y=yaw;
      plot.scale.setScalar(scale);
      g.add(plot);
      habitat(plot,theme[3+i%6] as Motif,theme,phase+i*1.7,mission.id);
      break;
    }
  }

  // Follow the irregular shelf in broken drifts, leaving gaps between the taller groups.
  const arid = ["amber","salt","kiln","fossil","dragonforge","stones","beacon"].includes(mission.id);
  for(let i=0;i<92;i++) {
    const a=i*2.39996+phase, x=Math.cos(a), z=Math.sin(a);
    const inset=.71+.18*(.5+.5*Math.sin(i*1.97));
    const r=size*inset/(x**8+z**8)**.125;
    const p=pt(x*r,z*r);
    if(Math.abs(p.z)<7.8 && Math.abs(p.x)<12) continue;
    if(dist(p,village)<3 || occupied.some(o=>dist(o.center,p)<o.radius+0.45)) continue;
    if(!land.some(piece=>[p,pt(p.x+.8,p.z),pt(p.x-.8,p.z),pt(p.x,p.z+.8),pt(p.x,p.z-.8)].every(q=>inside(q,piece)))) continue;
    const near=roadSpot(p);
    if(dist(p,position(near.d,near.lane))<2.3 || nodes.some(n=>dist(n,p)<2.1)) continue;
    for(let j=0;j<3;j++) {
      const dx=p.x+.48*j*Math.sin(a), dz=p.z-.48*j*Math.cos(a);
      const s=.19+.14*(1+Math.cos(i+j));
      if(arid || (i+j)%4===0) {
        boulder(g,j===1?theme[1]:theme[0],dx,.16*s,dz,s,.55*s,.67*s);
      } else {
        rock(g, j===1?"#90a277":"#829570",dx,.28*s,dz,s,.72*s,.85*s);
        if(j===1) for(let k=0;k<3;k++)
          cyl(g,theme[2],dx+.12*Math.cos(k*2.1),.15+s*.5,dz+.14*Math.sin(k*2.1),.055,.075,.09,6);
      }
    }
  }
}
