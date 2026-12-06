import * as T from "three";
import type { SeasonWeights } from "./town-seasons";

type TreeSite={x:number;y:number;z:number;size:number;kind:"blossom"|"broadleaf"|"spire"};

export function seasonWeather(trees:TreeSite[],weights:SeasonWeights,night:{value:number},groundAt:(x:number,z:number)=>number){
  let seed=1438;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const flowers=trees.filter(t=>t.kind==="blossom"),leaves=trees.filter(t=>t.kind==="broadleaf");
  const positions:number[]=[],seeds:number[]=[];
  function particle(x:number,y:number,z:number,s:number,h:number){
    positions.push(x,y,z);seeds.push(s,h,rand(),rand());
  }
  for(const [i,n] of [108,72,200,645].entries())for(let k=0;k<n;k++){
    const sites=i===0?flowers:leaves;
    if(i<3 && sites.length){
      const t=sites[Math.floor(rand()*sites.length)],r=i===1?2.6:1.5;
      particle(t.x+(rand()-.5)*r,t.y+.20,t.z+(rand()-.5)*r,i,i===1?1.8:2.7*t.size);
    }else{
      const x=rand()*100-50,z=rand()*82-50;
      particle(x,groundAt(x,z),z,i,6+rand()*8);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute("position",new T.Float32BufferAttribute(positions,3));
  geo.setAttribute("seasonSeed",new T.Float32BufferAttribute(seeds,4));
  const time={value:0},pixelScale={value:1};
  const mat=new T.ShaderMaterial({uniforms:{townSeasons:weights,night,time,pixelScale},transparent:true,depthWrite:false,
    vertexShader:`
    uniform float time,pixelScale,night;
    uniform vec4 townSeasons;
    attribute vec4 seasonSeed;
    varying vec4 particleColor;
    varying vec2 shapeAngle;
    void main(){
      float kind=seasonSeed.x,seed=seasonSeed.z,angle=seed*6.28318;
      float opacity=kind<.5?townSeasons.x:kind<1.5?townSeasons.y*night:kind<2.5?townSeasons.z:townSeasons.w;
      if(opacity<.004){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
      float cycle=fract(time*mix(.065,.13,seasonSeed.w)+seed);
      vec3 p=position;
      float radius=.14+.045*seed;
      vec3 color;
      if(kind>.5 && kind<1.5){
        p+=vec3(.63*cos(time*.65+angle),.62+.45*sin(time*.91+angle),.7*sin(time*.49+angle));
        opacity*=.52+.45*sin(time*1.8+angle);
        color=vec3(1.,.83,.18);radius=.17;
      }else{
        p.y+=seasonSeed.y*(1.-cycle);
        p.x+=cycle*(kind>2.5?3.9:1.8)+.42*sin(time*1.2+angle);
        p.z+=.42*cos(time*.82+angle+cycle*3.);
        opacity*=smoothstep(0.,.10,cycle)*(1.-smoothstep(.83,1.,cycle));
        color=kind<.5?mix(vec3(.99,.49,.58),vec3(1.,.80,.78),seed):kind<2.5?
          mix(vec3(.62,.15,.028),vec3(.98,.53,.085),seed):vec3(.87,.95,1.);
        color*=mix(vec3(1.),vec3(.44,.57,.72),night);
      }
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp(radius*pixelScale*projectionMatrix[1][1]/max(1.,-mv.z),1.3,11.);
      particleColor=vec4(color,opacity);shapeAngle=vec2(kind,angle+time*(.7+seed));
    }`,
    fragmentShader:`
    varying vec4 particleColor;
    varying vec2 shapeAngle;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;float a=shapeAngle.y;
      q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;
      if(shapeAngle.x<.5 || (shapeAngle.x>1.5 && shapeAngle.x<2.5))q.x*=1.8;
      float alpha=(1.-smoothstep(.30,1.,dot(q,q)))*particleColor.a;
      if(alpha<.014)discard;
      gl_FragColor=vec4(particleColor.rgb,alpha);
      #include <colorspace_fragment>
    }`});
  const points=new T.Points(geo,mat);points.name="town-season-weather";points.renderOrder=4;
  points.frustumCulled=false;
  const origin=performance.now();
  points.onBeforeRender=renderer=>{
    time.value=(performance.now()-origin)*.001;
    pixelScale.value=renderer.domElement.height*.5;
  };
  return points;
}
