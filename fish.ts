import * as T from 'three'

// The fish is several metres above the water. Its reflection meets the
// surface along the sightline to the virtual fish, not beneath the target.
export function fishWake(pool){
 const material=pool.material
 const centre=new T.Vector2(),wave=new T.Vector2(-1,0)
 material.uniforms.wakeCentre={value:centre}
 material.uniforms.wake={value:wave}
 material.vertexShader='varying vec2 surface;\n'+material.vertexShader.replace('void main() {','void main() { surface=position.xy;')
 material.fragmentShader=`varying vec2 surface;
 uniform vec2 wakeCentre,wake;\n`+material.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
   vec4 base=texture2DProj(tDiffuse,vUv);
   if(wake.x>=0.){
    float age=wake.x,success=wake.y;
    vec2 delta=surface-wakeCentre;
    float r=length(delta);
    float front=r-age*(1.93+.63*success);
    float strength=(1.-smoothstep(.36,1.61,age))*smoothstep(0.,.065,age);
    float band=exp(-3.7*(front+.21)*(front+.21))*strength;
    float phase=front*22.+r*2.;
    vec4 shift=vUv;
    shift.xy+=.008*vUv.w*band*sin(phase)*delta/max(r,.01);
    base=texture2DProj(tDiffuse,shift);
    float crest=pow(max(cos(phase),0.),5.);
    vec3 light=mix(vec3(.4,.81,1.),vec3(1.45,.85,.21),success);
    base.rgb=mix(base.rgb,vec3(.022,.076,.102),band*(.49-.27*cos(phase)));
    base.rgb+=light*band*crest;
    if(success>.5){
     float fade=1.-smoothstep(.86,2.15,age);
     vec2 p=delta*vec2(1.,.78)/(.48+.57*smoothstep(0.,.29,age));
     float a=atan(p.y,p.x+.00001)+.12*age;
     float rays=.098+.31*pow(abs(cos(2.*a)),14.)+.125*pow(abs(sin(2.*a)),10.);
     float edge=length(p)-rays;
     float aura=exp(-5.*length(p));
     base.rgb=mix(base.rgb,vec3(.19,.066,.015),fade*.79*exp(-abs(edge)*15.));
     base.rgb+=fade*(vec3(1.,.58,.085)*(.85*aura+1.25*(1.-smoothstep(-.016,.002,edge)))+
        vec3(1.6,1.5,.91)*(1.-smoothstep(-.044,-.024,edge)));
    }
   }
 `)
 return (age,hit,from,to)=>{
  wave.set(age>=0&&age<2.15?age:-1,hit?1:0)
  if(wave.x<0)return
  const t=(from.y-pool.position.y)/(from.y+to.y-2*pool.position.y)
  centre.set(from.x+t*(to.x-from.x)-pool.position.x,pool.position.z-from.z-t*(to.z-from.z))
 }
}
