import * as T from "three";

type Uniform = {value:number};

// U runs from bank to bank, V runs downstream. Distort in these coordinates so
// the current follows bends, including the nearly horizontal south-gate outlet.
const vertex = `
  varying vec2 river;
  void main(){
    river=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;
const noise = `
  float hashCell(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
    q+=dot(q,q.yzx+19.19);
    return fract((q.x+q.y)*q.z);
  }
  float noise2(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hashCell(i),hashCell(i+vec2(1,0)),f.x),
               mix(hashCell(i+vec2(0,1)),hashCell(i+1.),f.x),f.y);
  }
  float crest(float v,float width){
    float aa=max(.002,fwidth(v));
    return 1.-smoothstep(width,width+aa,abs(v));
  }`;

export function riverSurface(clock:Uniform,night:Uniform){
  return new T.ShaderMaterial({side:T.DoubleSide, uniforms:{clock,night},vertexShader:vertex,
    fragmentShader:`varying vec2 river; uniform float clock,night;
    ${noise}
    void main(){
      float u=river.x,v=river.y;
      float edge=min(u,1.-u)*2.;
      float deep=smoothstep(0.,.67,edge);
      vec2 p=vec2(u*5.2,v*.49-clock*.65);
      float swell=noise2(p*.57);
      vec2 warp=p+vec2(.52*swell,.42*noise2(p+.8));
      float ripple=noise2(warp*vec2(1.23,2.15));
      float sun=crest(ripple-.50,.033)*smoothstep(.46,.71,swell);
      float streak=noise2(vec2(u*19.+1.8*swell,v*.72-clock*1.25));
      float fringe=.07+.15*noise2(vec2(u*4.,v*1.18-clock*.76));
      float foam=crest(edge-fringe,.022)*smoothstep(.29,.62,streak);
      float shoal=1.-smoothstep(.04,.49,edge);
      vec3 color=mix(vec3(.022,.29,.34),vec3(.17,.53,.46),shoal);
      color+=(swell-.5)*vec3(.048,.15,.16);
      color=mix(color,vec3(.38,.76,.74),sun*(.30+.32*deep));
      color=mix(color,vec3(.78,.88,.77),foam*.86+shoal*.09*streak);
      color=mix(color,color*vec3(.16,.23,.32)+vec3(.004,.014,.023),night);
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`});
}

export function cascadeSurface(clock:Uniform,night:Uniform){
  return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{clock,night},vertexShader:vertex,
    fragmentShader:`varying vec2 river; uniform float clock,night;
    ${noise}
    void main(){
      float u=river.x,v=river.y;
      // Shorter travel time per unit length towards the foot of the fall.
      float travel=sqrt(v+.08)*7.-clock*2.6;
      float fold=noise2(vec2(u*10.+.34*sin(travel),travel*.64));
      float strand=noise2(vec2(u*32.+fold*1.6,travel*1.8));
      float white=smoothstep(.35,.78,fold*.68+strand*.32);
      float lip=1.-smoothstep(.0,.09,v);
      float base=smoothstep(.73,1.,v);
      vec3 col=mix(vec3(.11,.47,.52),vec3(.83,.95,.91),white+.16*(1.-white)*(lip+base));
      gl_FragColor=vec4(mix(col,col*vec3(.18,.30,.41),night),1.);
      #include <colorspace_fragment>
    }`});
}

export function plungeFoam(clock:Uniform,night:Uniform){
  return new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{clock,night},vertexShader:vertex,
    fragmentShader:`varying vec2 river; uniform float clock,night;
    ${noise}
    void main(){
      vec2 p=vec2((river.x-.5)*2.,1.-river.y);
      float n=noise2(vec2(p.x*5.,p.y*8.-clock*1.5));
      float wake=length(vec2(p.x*(1.95-.62*p.y), (p.y-.27)*2.05));
      float mask=1.-smoothstep(.46,1.,wake+.19*(n-.5));
      float cells=noise2(vec2(p.x*8.+.46*sin(p.y*10.-clock),p.y*12.-clock*1.8));
      float bubbles=crest(cells-.5,.078);
      float churn=(1.-smoothstep(.12,.56,wake))*(.54+.44*n);
      float alpha=mask*max(churn,bubbles*.79);
      vec3 tint=mix(vec3(.77,.92,.87),vec3(.19,.35,.42),night);
      gl_FragColor=vec4(tint,alpha);
      #include <colorspace_fragment>
    }`});
}
