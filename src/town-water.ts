import * as T from "three";

import type { SeasonWeights } from "./town-seasons";

type Uniform = {value:number};

export const valleySourceZ=-37.4;
export function mountainRiverHalf(z:number){
  return 2.18+2.74*Math.exp(-((z-valleySourceZ)**2)/14)+.38*Math.sin(z*.27)**2;
}

// The river uses normalized width and downstream distance. The waterfall uses
// scene units on both axes so the same foam mark fits every part of the sheet.
// Centres of the two southern confluences, set from the channel geometry.
export const southConfluences = new T.Vector4();
const vertexShader = `
  varying vec2 river;
  varying vec2 surfaceXZ;
  void main(){
    surfaceXZ=(modelMatrix*vec4(position,1.)).xz;
    river=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;
const paint = `
  varying vec2 river;
  uniform float clock,night;
  float inside(float d){
    float w=max(.0001,fwidth(d)*.52);
    return 1.-smoothstep(-w,w,d);
  }
  float hashCell(vec2 id){
    vec3 p=fract(id.xyx*vec3(.1031,.11369,.13787));
    p+=dot(p,p.yzx+19.19);
    return fract((p.x+p.y)*p.z);
  }
  vec3 inMoonlight(vec3 c){
    return mix(c,c*vec3(.16,.24,.34)+vec3(.001,.007,.012),night);
  }`;

export function riverSurface(clock:Uniform,night:Uniform,seasons:SeasonWeights,valley=false,mouths?:T.Vector4){
  return new T.ShaderMaterial({side:T.DoubleSide, defines:mouths?{MOAT_BRANCHES:1}:{}, uniforms:{clock,night,seasons,joins:{value:southConfluences},valley:{value:valley},mouths:{value:mouths}},vertexShader,
    fragmentShader:`${paint}
    varying vec2 surfaceXZ;
    uniform vec4 joins;
    uniform bool valley;
    #ifdef MOAT_BRANCHES
    uniform vec4 mouths;
    #endif
    uniform vec4 seasons;
    float glint(vec2 p,float span,float thickness){
      float x=p.x/span;
      float taper=max(0.,1.-x*x);
      float d=max(abs(p.x)-span,abs(p.y-.060*x*x)-thickness*taper);
      float aa=clamp(fwidth(d)*.52,.0001,.02);
      return 1.-smoothstep(-aa,aa,d);
    }
    void main(){
      float u=river.x,v=river.y;
      float flow=v*.70-clock*.21;
      float left=u+.025*sin(flow+1.6)+.018*sin(flow*.47);
      float right=1.-u+.030*sin(flow*.79)+.013*cos(flow*1.3);
      // Suppress the painted shoreline where the northwest channel branches off.
      if(valley) right+=.48*(1.-smoothstep(1.45,2.15,abs(v+32.)));
      #ifdef MOAT_BRANCHES
      float opening=max(smoothstep(mouths.x,mouths.x+.36,v)*(1.-smoothstep(mouths.y-.36,mouths.y,v)),
                        smoothstep(mouths.z,mouths.z+.36,v)*(1.-smoothstep(mouths.w-.36,mouths.w,v)));
      right+=.48*opening;
      #endif
      float edge=min(left,right);
      vec3 color=mix(vec3(.025,.32,.36),vec3(.054,.42,.43),inside(edge-.24));
      color=mix(color,vec3(.135,.54,.48),inside(edge-.087));

      vec2 p=vec2(u*2.65,v*.49-clock*.21);
      vec2 id=floor(p);
      float pick=hashCell(id);
      vec2 local=fract(p)-vec2(.39+.20*hashCell(id+3.),.31+.33*hashCell(id+9.));
      float streak=glint(local,.16+.13*pick,.031+.014*pick);
      if(pick>.86) streak=max(streak,glint(local-vec2(.095,.135),.10,.022));
      color=mix(color,vec3(.51,.81,.72),streak*step(.48,pick));
      float scallop=inside(abs(edge-.038)-.012);
      color=mix(color,vec3(.53,.76,.63),scallop*smoothstep(.53,.85,sin(flow*.9+u*6.)));
      // Neighbouring ribbons have different UV directions. Use a common
      // world-space surface at their mouths, feathering back into each bank.
      float delta=min(distance(surfaceXZ,joins.xy),distance(surfaceXZ,joins.zw));
      float merge=1.-smoothstep(2.45,4.35,delta);
      vec2 eddy=surfaceXZ*vec2(.46,.57)+vec2(clock*.10,-clock*.065);
      float ripple=glint(fract(eddy)-.5,.17,.025)*step(.80,hashCell(floor(eddy)));
      color=mix(color,mix(vec3(.025,.32,.36),vec3(.37,.69,.64),ripple),merge);
      vec3 winterWater=color*vec3(.61,.58,.72)+vec3(.054,.052,.087);
      float rimWidth=.030+.020*sin(v*1.15)+.012*cos(v*3.2);
      float bankIce=1.-smoothstep(rimWidth,rimWidth+.014,edge);
      winterWater=mix(winterWater,vec3(.47,.65,.70),bankIce*.82*(1.-merge));
      gl_FragColor=vec4(inMoonlight(mix(color,winterWater,seasons.w)),1.);
      #include <colorspace_fragment>
    }`});
}

export function cascadeSurface(clock:Uniform,night:Uniform,seasons:SeasonWeights){
  return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{clock,night,seasons},
    vertexShader:`
      varying vec2 river;
      varying float drop;
      void main(){
        river=uv;
        drop=abs(normal.z);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`${paint}
    varying float drop;
    uniform vec4 seasons;
    float wash(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hashCell(i),hashCell(i+vec2(1.,0.)),f.x),
                 mix(hashCell(i+vec2(0.,1.)),hashCell(i+1.),f.x),f.y);
    }
    float flick(vec2 p,float width,float halfLength){
      float y=p.y/halfLength;
      float bend=.065*y*y+.04*y;
      vec2 q=vec2((p.x-bend)/(width*clamp(1.-.32*y,.56,1.35)),y);
      float d=dot(q,q)-1.;
      // A neighbouring brush cell can have a different centre. Its derivative
      // must not turn the empty space between brushmarks into a visible grid.
      float aa=clamp(fwidth(d)*.52,.0001,.52);
      return 1.-smoothstep(-aa,aa,d);
    }
    void main(){
      vec2 flow=river-vec2(0.,clock*3.15);
      vec2 washUV=flow*vec2(.91,.69);
      washUV.x+=.24*sin(flow.y*.98+flow.x);
      float tone=.72*wash(washUV)+.28*wash(washUV*1.92+3.2);
      vec3 c=mix(vec3(.125,.50,.58),vec3(.20,.60,.67),smoothstep(.26,.42,tone));
      c=mix(c,vec3(.28,.67,.71),inside(.59-tone));
      c=mix(c,vec3(.37,.74,.76),inside(.72-tone));

      // Stagger each row and cap each brushmark in scene units. Adjacent
      // highlights always have water between them, including on the ledge.
      vec2 cellSize=vec2(1.33,1.81);
      float row=floor(flow.y/cellSize.y);
      vec2 grid=vec2(flow.x/cellSize.x+hashCell(vec2(row,6.)),flow.y/cellSize.y);
      vec2 id=floor(grid);
      float pick=hashCell(id+5.);
      vec2 center=vec2(.39+.19*hashCell(id),.40+.18*hashCell(id+9.));
      vec2 local=(fract(grid)-center)*cellSize;
      local.x*=hashCell(id+17.)>.5?1.:-1.;
      local.x+=.18*(pick-.5)*local.y;
      float foam=flick(local,.08+.052*pick,.21+.19*pick);
      if(pick>.82)foam=max(foam,flick(local-vec2(.23,-.18),.057,.14));
      c=mix(c,vec3(.83,.94,.90),foam*smoothstep(.38,.61,pick));
      float shelf=(1.-smoothstep(.32,.83,drop))*inside(.50-tone);
      c=mix(c,vec3(.69,.90,.88),shelf*.51);
      vec3 frostWater=c*vec3(.69,.78,.85)+vec3(.22,.16,.14);
      gl_FragColor=vec4(inMoonlight(mix(c,frostWater,seasons.w)),1.);
      #include <colorspace_fragment>
    }`});
}

export function plungeFoam(clock:Uniform,night:Uniform){
  return new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{clock,night},vertexShader,
    fragmentShader:`${paint}
    float oval(vec2 p,vec2 center,vec2 radii){
      return length((p-center)/radii)-1.;
    }
    void main(){
      vec2 p=vec2(river.x-.5,1.-river.y);
      float beat=sin(clock*2.8);
      float lobes=oval(p,vec2(-.12,.40),vec2(.14,.087+.009*beat));
      lobes=min(lobes,oval(p,vec2(.015,.41),vec2(.155,.106-.008*beat)));
      lobes=min(lobes,oval(p,vec2(.15,.39),vec2(.105,.076+.008*beat)));
      float foam=inside(lobes);
      float age=fract(clock*.61);
      vec2 q=(p-vec2(.005,.36))/vec2(.32+.15*age,.22+.12*age);
      float rim=inside(abs(length(q)-1.)-.036)*(1.-age)*smoothstep(.2,.42,q.y);
      rim*=smoothstep(.04,.19,abs(q.x+.28));
      vec3 tint=mix(vec3(.42,.76,.76),vec3(.82,.95,.89),foam);
      gl_FragColor=vec4(inMoonlight(tint),max(foam,rim));
      #include <colorspace_fragment>
    }`});
}
