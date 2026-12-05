import * as T from "three";

// A small density volume is shared by the banks. Its second channel holds the
// sunlight reaching each voxel from the upper left, including the shaded underside.
function mistField() {
  const w=64,h=32,d=40,data=new Uint8Array(w*h*d*2);
  const lobes=[
    [-.65,-.12,-.07,.31,.33,.40],[-.36,.08,.12,.45,.53,.62],
    [-.06,.15,-.11,.42,.66,.66],[.22,-.05,.17,.44,.52,.50],
    [.54,.09,-.05,.37,.42,.49],[.72,-.12,.12,.25,.24,.32],
    [-.03,-.22,0,.89,.33,.55],
  ];
  for(let z=0;z<d;z++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const u=2*x/(w-1)-1,v=2*y/(h-1)-1,s=2*z/(d-1)-1;
    const bend=.12*Math.sin(5*u+2*s)+.07*Math.sin(11*u-3*s+v)+.035*Math.sin(18*u+7*s);
    let density=0;
    for(const [cx,cy,cz,rx,ry,rz] of lobes){
      const r2=((u-cx)/rx)**2+((v+bend-cy)/ry)**2+((s+.10*Math.sin(6*u)-cz)/rz)**2;
      density+=T.MathUtils.smoothstep(1-r2,-.15,.77);
    }
    const edge=1-T.MathUtils.smoothstep(Math.max(Math.abs(u),Math.abs(v),Math.abs(s)),.88,1);
    data[2*(x+w*(y+h*z))]=Math.round(255*edge*(1-Math.exp(-1.75*density)));
  }
  for(let z=0;z<d;z++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    let cover=0;
    for(let n=1;n<=12;n++){
      const px=x-n,py=y+n,pz=z+(n>>1);
      if(px<0 || py>=h || pz>=d)break;
      cover+=data[2*(px+w*(py+h*pz))]/255;
    }
    data[2*(x+w*(y+h*z))+1]=Math.round(255*Math.exp(-.21*cover));
  }
  const tex=new T.Data3DTexture(data,w,h,d);
  tex.format=T.RGFormat;tex.minFilter=tex.magFilter=T.LinearFilter;
  tex.needsUpdate=true;return tex;
}

export function mountainMist(clock:{value:number},night:{value:number}){
  // Centre, span across/above/into the slope, heading, and extinction per scene unit.
  const banks=[
    [-42.1,10.5,-37.2,31,12.8,16.0,-.23,.62],[-28.3,12.8,-41.0,24,10.5,13,.35,.64],
    [-17.2,7.9,-36.1,29,11.6,15.5,-.31,.62],[.6,9.7,-43.3,26,11,13,.41,.55],
    [16.6,8.4,-38.1,34,13,16,-.23,.65],[37.8,5.9,-35.6,31,10.4,14.2,.28,.63],
    [-35.7,1.1,-35.6,11,3.8,6.3,-.16,.46],[-48.5,3.5,-15.3,13,5.2,7.8,.65,.42],
    [47.9,3.3,-21.1,16,5.6,9,-.77,.43],
    [-48.4,2.4,23.0,12,3.8,6,.61,.29],[50.4,2.7,24.2,13,4.1,6.3,-.53,.28],
  ];
  const count=24, densityScale=.24;
  const layers=banks.flatMap(([x,y,z,width,height,depth,angle,extinction],i)=>
    Array.from({length:count},(_,j)=>{
      const v=(j+.5)/count;
      return {x,y:y+(v-.5)*height,z,width,depth,angle,v,step:densityScale*extinction*height/count,i};
    }));
  // The town camera is above all banks. Draw upwards through them so each slice
  // is occluded by nearer opaque rock, trees and roofs through the normal depth test.
  layers.sort((a,b)=>a.y-b.y);
  const positions:number[]=[],uvw:number[]=[],params:number[]=[],indices:number[]=[];
  for(const {x,y,z,width,depth,angle,v,step,i} of layers){
    const base=positions.length/3,cs=Math.cos(angle),sn=Math.sin(angle);
    for(const [u,s] of [[0,0],[0,1],[1,1],[1,0]]){
      const dx=(u-.5)*width,dz=(s-.5)*depth;
      positions.push(x+cs*dx-sn*dz,y,z+sn*dx+cs*dz);
      uvw.push(i%2?1-u:u,v,i%3?s:1-s);
      params.push(step,i*2.39996,Math.min(width/26,1.2));
    }
    indices.push(base,base+1,base+2,base,base+2,base+3);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute("position",new T.Float32BufferAttribute(positions,3));
  geo.setAttribute("mistUVW",new T.Float32BufferAttribute(uvw,3));
  geo.setAttribute("mistParams",new T.Float32BufferAttribute(params,3));
  geo.setIndex(indices);
  const material=new T.ShaderMaterial({
    uniforms:{field:{value:mistField()},clock,night,
      sunlit:{value:new T.Color("#fffbed")},shade:{value:new T.Color("#b4c8ce")},
      moonlit:{value:new T.Color("#a6bed2")},moonshade:{value:new T.Color("#536978")}},
    transparent:true,depthWrite:false,
    vertexShader:`
      uniform float clock;
      attribute vec3 mistUVW;
      attribute vec3 mistParams;
      varying vec3 fieldPoint;
      varying vec3 worldPoint;
      varying float opticalStep;
      varying float gustPhase;
      void main(){
        gustPhase=mistParams.y;
        float wind=clock*.185+gustPhase*.43;
        vec3 drift=vec3(3.4*sin(wind)+.65*sin(clock*.32+gustPhase),0.,1.65*cos(wind));
        vec3 p=position+mistParams.z*drift;
        fieldPoint=mistUVW;
        opticalStep=mistParams.x;
        worldPoint=(modelMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(worldPoint,1.);
      }`,
    fragmentShader:`
      uniform highp sampler3D field;
      uniform float clock;
      uniform float night;
      uniform vec3 sunlit,shade,moonlit,moonshade;
      varying vec3 fieldPoint;
      varying vec3 worldPoint;
      varying float opticalStep;
      varying float gustPhase;
      void main(){
        vec3 q=fieldPoint;
        float billow=8.*q.x+3.*q.z-.56*clock+gustPhase;
        q.y+=.045*sin(billow)+.018*sin(1.73*billow-5.*q.z);
        q.z+=.035*cos(5.*q.x-.39*clock+gustPhase);
        vec2 fog=texture(field,q).rg;
        if(fog.r<.004)discard;
        float viewY=max(.20,normalize(cameraPosition-worldPoint).y);
        float alpha=1.-exp(-opticalStep*fog.r*mix(1.,.64,night)/viewY);
        vec3 color=mix(mix(shade,sunlit,fog.g),mix(moonshade,moonlit,fog.g),night);
        gl_FragColor=vec4(color,alpha);
        #include <colorspace_fragment>
      }`,
  });
  const mist=new T.Mesh(geo,material);mist.name="mountain-mist";mist.renderOrder=3;
  return mist;
}
