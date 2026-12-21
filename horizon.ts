import * as T from 'three'

// A separate seed keeps the terrain from moving the army or changing the tour.
export function battlefieldHorizon(parent:T.Group){
 let seed=317
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 const {sin,cos,PI}=Math
 const xyz:number[]=[],colors:number[]=[],faces:number[]=[]
 // Folded foothills, broken escarpments and a distant sunlit crest.
 for(let layer=0;layer<3;layer++){
  const count=608,offset=xyz.length/3
  const ochre=new T.Color([0x874038,0xb0644c,0xd78a63][layer])
  const haze=new T.Color([0xe38b54,0xf6ad74,0xffbf88][layer])
  for(let i=0;i<count;i++){
   const a=i*2*PI/count,b=a+layer*1.69
   const peak=Math.abs(.58*sin(6*b)+.29*cos(15*b+.6)+.18*sin(37*b)+.071*cos(79*b))
   const height=(5+layer*6)*(1.02+.89*peak+.17*random()+.28*sin(4*b))
   const r=141+layer*37+7*sin(5*b)+3*cos(17*b)+random()*2
   for(let j=0;j<=4;j++){
    const t=j/4
    const radius=r-(1-t)*(24+8*sin(22*b)+5*random())
    const theta=a+.028*sin(13*b)*(1-t)
    xyz.push(radius*sin(theta),height*t-1.7+sin(t*PI)*random()*2,radius*cos(theta))
    const shade=ochre.clone().lerp(haze,.84*(1-t)**2+.17*layer)
    shade.multiplyScalar(.96+.11*sin(34*b)+.08*random()+.065*cos(77*b)).toArray(colors,colors.length)
    if(j){
     const k=offset+5*i+j,l=offset+5*((i+1)%count)+j
     faces.push(k-1,l-1,l,k-1,l,k)
    }
   }
  }
 }
 const ground=new T.BufferGeometry()
 ground.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 ground.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 ground.setIndex(faces)
 parent.add(new T.Mesh(ground,new T.MeshBasicMaterial({vertexColors:true,fog:false,side:T.DoubleSide})))

 // Bake seamless turbulence once. Only the narrow smoke and dust strips sample it.
 const size=128,noise=new Uint8Array(size*size)
 for(let cells=4;cells<=size;cells*=2){
  const grid=Float32Array.from({length:cells*cells},random)
  const at=(x:number,y:number)=>grid[(y%cells)*cells+x%cells]
  for(let k=0;k<noise.length;k++){
   const u=(k%size)*cells/size,v=Math.floor(k/size)*cells/size
   const x=Math.floor(u),y=Math.floor(v),s=T.MathUtils.smoothstep(u-x,0,1),t=T.MathUtils.smoothstep(v-y,0,1)
   const a=(1-s)*at(x,y)+s*at(x+1,y),b=(1-s)*at(x,y+1)+s*at(x+1,y+1)
   noise[k]+=Math.round(105*Math.pow(4/cells,.72)*((1-t)*a+t*b))
  }
 }
 const texture=new T.DataTexture(noise,size,size,T.RedFormat)
 texture.wrapS=texture.wrapT=T.RepeatWrapping
 texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearMipmapLinearFilter
 texture.generateMipmaps=true;texture.needsUpdate=true
 const strips:number[][]=[]
 for(const [x,z,h] of [[-67,-101,24],[-4,-103,25],[36,-102,20],[57,-111,14],[102,-36,25],[99,29,19],[-106,-24,19],[-101,48,24],[37,105,17],[-47,102,23]]){
  strips.push([x,z,h*.7,h,1])
 }
 for(let i=0;i<54;i++){
  const x=(i%2?1:-1)*(13+random()*65),z=random()*180-90
  strips.push([x,z,13+random()*22,2+random()*5,0])
 }
 const time={value:0}
 const material=new T.ShaderMaterial({
  uniforms:{time,turbulence:{value:texture}},transparent:true,depthWrite:false,
  vertexShader:`
   uniform float time;
   varying vec2 st;
   varying float plume,seed,fade;
   void main(){
    st=uv;
    vec3 source=instanceMatrix[3].xyz;
    plume=source.y;source.y=0.;
    seed=fract(source.x*.137+source.z*.53);
    float height=instanceMatrix[1].y;
    float dist=length(cameraPosition-source);
    fade=mix(smoothstep(8.,23.,dist),smoothstep(19.,48.,dist),plume);
    vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
    vec3 wind=vec3(.88,0.,.37);
    source+=wind*mix(3.*sin(seed*38.+time*.021),height*.83*uv.y*uv.y,plume);
    source.y+=uv.y*height-.12;
    source+=right*position.x*instanceMatrix[0].x;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(source,1.);
   }`,
  fragmentShader:`
   uniform sampler2D turbulence;
   uniform float time;
   varying vec2 st;
   varying float plume,seed,fade;
   void main(){
    float x=st.x-.5,y=st.y;
    vec2 q=st+seed*7.;
    vec3 tint;
    float alpha;
    if(plume>.5){
     float n=texture2D(turbulence,q*vec2(.86,1.36)-time*vec2(.001,.006)).r;
     float f=texture2D(turbulence,q*vec2(2.1,3.)-time*vec2(.004,.011)).r;
     float d=abs(x+.19*(n-.5)+.075*(f-.5));
     float smoke=1.-smoothstep(.018,.12+y*.46,d);
     alpha=smoke*smoothstep(.11,.56,n*.65+f*.35)*(1.-smoothstep(.28,1.,y))*.9;
     tint=mix(vec3(.065,.024,.026),vec3(.37,.18,.12),y*.67+n*.28);
     float glow=max(0.,1.-length(vec2(x*3.5,y*3.8)));
     float tongues=texture2D(turbulence,q*vec2(5.,1.5)+vec2(.22*f,-time*.019)).r;
     float flicker=texture2D(turbulence,q*vec2(7.,3.)-vec2(.02,.027)*time).r;
     float heat=smoothstep(.022,.148,.17+.25*(tongues-.47)+.13*(flicker-.5)-d*.61-y*.65);
     float sparks=smoothstep(.71,.79,flicker)*(1.-smoothstep(.07,.29,d+y*.45));
     tint=mix(tint,vec3(1.,.17,.012),glow*glow);
     tint=mix(tint,vec3(1.,.052+.58*heat*heat,.02),heat);
     tint=mix(tint,vec3(1.,.51,.12),sparks);
     alpha=max(alpha,max(heat+sparks,.75*glow*glow));
     alpha*=1.-smoothstep(.42,.5,abs(x));
    }else{
     float n=texture2D(turbulence,q*vec2(1.5,.56)-vec2(time*.004,0.)).r;
     float m=texture2D(turbulence,q*vec2(3.,1.1)-vec2(time*.007,0.)).r;
     alpha=(1.-smoothstep(.03,.48,abs(x)))*(1.-smoothstep(.08,.96,y+.3*(.48-n)));
     alpha*=smoothstep(.16,.68,n*.71+m*.29)*.49;
     tint=vec3(1.,.57,.29);
    }
    gl_FragColor=vec4(tint,alpha*fade);
    #include <colorspace_fragment>
   }`
 })
 const veils=new T.InstancedMesh(new T.PlaneGeometry(1,1,1,10),material,strips.length)
 const matrix=new T.Matrix4()
 strips.forEach(([x,z,w,h,plume],i)=>veils.setMatrixAt(i,matrix.makeScale(w,h,1).setPosition(x,plume,z)))
 veils.frustumCulled=false
 parent.add(veils)
 return {time,texture}
}
