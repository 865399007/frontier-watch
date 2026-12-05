import * as T from "three";
import { eastMoatX } from "./town-moat";
import { batch, rock } from "./art";

function carp(gold:boolean){
  // Local +Z points towards the nose; the tail pivots at the narrow wrist.
  const body=new T.Group(),silver=gold?"#d9af71":"#8badad",back=gold?"#c77d45":"#527b7e";
  rock(body,silver,0,0,0,.15,.15,.44);
  rock(body,back,0,.085,-.02,.115,.09,.26);
  for(const side of [-1,1]){
    rock(body,"#354946",side*.099,.055,.26,.029,.031,.031);
    const fin=rock(body,back,side*.139,-.008,.025,.063,.03,.13);
    fin.rotation.y=-side*.67;
  }
  const lobes=new T.Group();
  for(const sign of [-1,1]){
    const lobe=rock(lobes,back,0,sign*.061,-.107,.055,.067,.165);
    lobe.rotation.x=sign*.54;
  }
  const fish=new T.Group(),tail=batch(lobes);
  tail.position.z=-.32;fish.add(batch(body),tail);
  fish.name="swimming-carp";
  return {fish,tail};
}

export function addTownFish(scene:T.Scene,outerX:(z:number)=>number,canalX:(z:number)=>number){
  const rippleGeometry=new T.RingGeometry(.88,1,24);
  type Course=[(z:number)=>number,number,number,number,number,number];
  // Centerline, water level, center Z, longitudinal radius, transverse radius and lane offset.
  const courses:Course[]=[
    [outerX,-.259,-24,6.5,.80,-.28],[outerX,-.259,-10,5.7,.97,.30],
    [outerX,-.259,1,4.1,.83,-.18],[outerX,-.259,17.8,5.7,.93,.23],[outerX,-.259,28.4,3.7,.91,-.18],
    [canalX,.18,-17.85,1.2,.55,-.08],[canalX,.18,.3,3.0,.30,.73],
    [eastMoatX,.157,-10.5,4.8,.36,-.07],[eastMoatX,.157,13.5,5.1,.36,.09]
  ];
  const swimmers=courses.map(([center,level,mid,length,width,lane],i)=>{
    const {fish,tail}=carp(i%3!==1);
    fish.scale.setScalar(.70);
    scene.add(fish);
    const curve=new T.CatmullRomCurve3(Array.from({length:28},(_,j)=>{
      const a=j*2*Math.PI/28,z=mid+length*Math.sin(a);
      return new T.Vector3(center(z)+lane+width*Math.cos(a),level,z);
    }),true);
    const circuit=curve.getLength()/(1.04+i%3*.14),start=(i*.367)%1;
    const rippleMaterial=new T.MeshBasicMaterial({color:"#c2ece2",transparent:true,depthWrite:false,side:T.DoubleSide});
    const ripple=new T.Mesh(rippleGeometry,rippleMaterial);
    ripple.rotation.x=-Math.PI/2;scene.add(ripple);
    const direction=new T.Vector3();
    const period=56+(i*7)%29,first=9+i*6.37,duration=.91;
    const fraction=(time:number)=>(start+time/circuit)%1;
    return (time:number)=>{
      const age=time<first?-1:(time-first)%period;
      const phase=age/duration,jumping=phase>=0 && phase<1;
      curve.getPointAt(fraction(time),fish.position);
      curve.getTangentAt(fraction(time),direction);
      fish.position.y+=-.026+(jumping?2.45*phase*(1-phase):0);
      fish.rotation.order="YXZ";
      fish.rotation.y=Math.atan2(direction.x,direction.z);
      fish.rotation.x=jumping?-.90*(1-2*phase)*Math.sin(Math.PI*phase)**.45:0;
      tail.rotation.y=.55*Math.sin(time*9+i*2.4);
      const sinceLanding=age-duration;
      ripple.visible=sinceLanding>=0 && sinceLanding<.66;
      if(ripple.visible){
        curve.getPointAt(fraction(time-sinceLanding),ripple.position);
        ripple.position.y+=.028;
        ripple.scale.setScalar(.09+sinceLanding*.68);
        rippleMaterial.opacity=.54*(1-sinceLanding/.66);
      }
    };
  });
  const update=(time:number)=>swimmers.forEach(swim=>swim(time));
  update(0);
  return update;
}
