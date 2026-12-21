import {districts,lowVariant} from './cityBatches'
import {gild} from './evening'
import * as T from 'three'
const {sin,cos,PI}=Math
const time={value:0}
let seed=47012
function rand(){return (seed=seed*16807%2147483647)/2147483647}
const shoots=[],bark=[]
const q=new T.Object3D(),v=new T.Vector3(),up=new T.Vector3(0,1,0)
function limb(p,end,r){
 v.subVectors(end,p);q.position.lerpVectors(p,end,.5)
 q.scale.set(r,v.length()+r*.4,r);q.quaternion.setFromUnitVectors(up,v.normalize())
 q.updateMatrix();bark.push([q.matrix.clone(),new T.Color(0x74462d).multiplyScalar(.65+.45*rand())])
}
function spray(point,size,col,tilt=0){
 q.position.copy(point);q.rotation.set(tilt,rand()*6.28,rand()-.5)
 q.scale.setScalar(size);q.updateMatrix()
 shoots.push([q.matrix.clone(),new T.Color(col).multiplyScalar(.67+.56*rand())])
}
export function plant(x,z,pink,scale=1,height=1){
 const start=shoots.length,trunk=bark.length
 const v=(x,y,z)=>new T.Vector3(x,y,z)
 const foot=v(x,0,z),knot=v(x+rand()*.65-.325,1.65+rand(),z+rand()*.6-.3)
 limb(foot,knot,.32)
 for(let i=0;i<7;i++){
  const a=2.4*i+rand()*.5
  limb(foot.clone().add(v(sin(a)*.85,0,cos(a)*.85)),foot.clone().add(v(0,.41,0)),.13)
  const b=knot.clone().add(v(1.03*sin(a),.84+rand()*1.26,1.03*cos(a)))
  limb(knot,b,.164)
  for(let j=-1;j<=1;j++){
   const t=a+j*.66,tip=b.clone().add(v(1.15*sin(t),.53+rand()*1.06,1.15*cos(t)))
   limb(b,tip,.084)
   for(let k=0;k<(scale===1?5:3);k++){
    const theta=t+k*2.4,r=.46+rand()*.72
    const end=tip.clone().add(v(r*sin(theta),rand()*1.04-.18,r*cos(theta)))
    limb(tip,end,.029)
    const color=pink?[0x982c53,0xff8288,0xffc5a3,0xd94765,0xf5637d][k]:[0x1f503b,0x39692f,0x74903a,0x366442,0x98ac43][k]
    spray(end,.72+rand()*.51,color)
    spray(end.clone().add(v(0,-.22,0)),.56+rand()*.54,k%3?color:0x245535,.78)
    if(pink)spray(end.clone().add(v(.14,.17,.06)),.38,0xffc5ad,-.63)
   }
  }
 }
 for(let i=0;i<26;i++){
  const a=i*2.4,r=.35+rand()*.97
  spray(v(x+r*cos(a),.19,z+r*sin(a)),.31+rand()*.37,i%7?0x43682c:pink?0xfb7a65:0xffb338,-1.1)
 }
 if(scale!==1||height!==1){
  const transform=new T.Matrix4().makeScale(scale,scale*height,scale).setPosition(x*(1-scale),0,z*(1-scale))
  for(const [matrix] of [...bark.slice(trunk),...shoots.slice(start)])matrix.premultiply(transform)
 }
}
// Many leaves per shoot, each with a central ridge, tapered tip and droop.
function leaves(count){
 const xyz=[],indices=[]
 for(let j=0;j<count;j++){
  const t=j*2.4,r=rand()*.72,h=.2-r*.46+rand()*.34
  const s=sin(t),c=cos(t),w=.05+.083*rand(),length=.17+.195*rand()
  const start=xyz.length/3
  function vertex(distance,width,y){
   xyz.push(s*distance+c*width,y,c*distance-s*width)
  }
  vertex(r-.11,0,h);vertex(r+.064,-w,h-.038);vertex(r+.064,0,h+.034)
  vertex(r+.064,w,h-.038);vertex(r+length,0,h-.15)
  for(let i of [0,1,2,0,2,3,1,4,2,2,4,3])indices.push(start+i)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(indices);geo.computeVertexNormals()
 return geo
}
export function grow(parent,leafCount=22){
 const mat=new T.MeshStandardMaterial({side:T.DoubleSide})
 mat.onBeforeCompile=s=>{
  s.uniforms.wind=time
  s.vertexShader='uniform float wind;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    vec3 transformed=position;
    transformed.x+=.072*sin(wind*1.8+instanceMatrix[3].x+2.*position.z)*length(position);
    transformed.y+=.03*sin(wind*2.+instanceMatrix[3].z+3.*position.x);
  `)
 }
 for(let [data,g,m] of [[shoots,leaves(leafCount),mat],[bark,new T.CylinderGeometry(.54,1,1,7),new T.MeshStandardMaterial()]]){
  // Keep every leaf's outline and the original shading normals. Low spans
  // the two sides directly from stem to tip, omitting the raised centre.
  let flat
  if(data===shoots){
   const indices=[]
   for(let j=0;j<leafCount*5;j+=5)indices.push(j,j+1,j+4,j,j+4,j+3)
   flat=new T.BufferGeometry()
   flat.setAttribute('position',g.attributes.position)
   flat.setAttribute('normal',g.attributes.normal)
   flat.setIndex(indices)
  }
  for(const cell of districts(data,g)){
   const mesh=new T.InstancedMesh(g,m,cell.length)
   if(flat)lowVariant(mesh,flat)
   cell.forEach(([matrix,col],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,col)})
   mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh)
  }
  data.length=0
 }
}
export function animateWater(reflector){
 const m=reflector.material
 m.uniforms.flow=time
 m.vertexShader='varying vec2 ripple;\n'+m.vertexShader.replace('void main() {','void main() { ripple=position.xy;')
 m.fragmentShader=`uniform float flow; varying vec2 ripple;
 float waterHash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float waterNoise(vec2 p){
   vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
   return mix(mix(waterHash(i),waterHash(i+vec2(1.,0.)),u.x),mix(waterHash(i+vec2(0.,1.)),waterHash(i+1.),u.x),u.y);
 }\n`+m.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
   vec4 proj=vUv;
   vec2 p=ripple;
   float r=length(p-vec2(-2.,0.));
   float swell=waterNoise(p*vec2(.66,.82)+flow*.16);
   float wave=sin(9.*p.y+sin(p.x*2.+flow)+flow*1.8+6.*swell)+.54*cos(16.*p.y+flow*2.7+p.x*3.+swell*8.);
   wave+=1.1*sin(17.*r-flow*4.)*exp(-.29*r);
   proj.xy+=vec2(.002*sin(p.x*5.+flow),.004*wave)*proj.w;
   vec4 base=texture2DProj(tDiffuse,proj);
   base.rgb=mix(base.rgb,vec3(.018,.26,.24),.18)+vec3(.2,.18,.11)*smoothstep(1.57,2.09,wave);
 `)
}
export function gardenTime(t){time.value=t}

// Tileable strata, grit and chipped arrises. Use an independent noise table
// so changes in surface detail never move a tree or change the marble seed.
function weatherStone(img:ImageData){
 const field=new Float32Array(256*256)
 let local=947
 for(let i=0;i<field.length;i++)field[i]=(local=local*16807%2147483647)/1073741824-1
 function noise(u:number,v:number,mask=255){
  const x=Math.floor(u),y=Math.floor(v),a=u-x,b=v-y
  const i=x&mask,j=(x+1)&mask,k=(y&mask)*256,l=((y+1)&mask)*256
  return (field[k+i]*(1-a)+field[k+j]*a)*(1-b)+(field[l+i]*(1-a)+field[l+j]*a)*b
 }
 const p=img.data
 for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){
  const k=4*(y*1024+x),row=Math.floor(y/102.4)
  const u=(x+64*(row%2))%128,v=y-row*102.4
  const slab=field[row*256+(Math.floor((x+64*(row%2))/128)%8)]
  const grit=noise(x*.25,y*.25),cloud=noise(x/32,y/32,31)
  const vein=noise(x*.125+row*3,y*.5+grit,127)
  const chip=Math.max(0,noise(x/16,y/16,63)-.28)
  const dx=Math.min(u,128-u),dy=Math.min(v,102.4-v)
  const distance=Math.min(dx,dy)-.66*grit-2.7*chip-.38*vein
  const joint=Math.max(0,Math.min(1,1.55-distance))
  const bevel=Math.max(0,1-Math.abs(distance-2.15)/2.3)
  const face=(dx<dy?u<64:v<51)?1:-1
  const sand=grit*5+vein*6+cloud*3+slab*5
  const pore=field[(y&255)*256+(x&255)]
  const pits=pore<-.963?22:0
  const grain=sand+face*bevel*16-pits
  const tint=slab*3
  for(let c=0;c<3;c++){
   const base=dx<3||dy<3?225-c*49:p[k+c]
   p[k+c]=(base+grain+c*tint)*(1-.32*joint)
  }
  // Opaque material. Carry slab roughness in otherwise unused alpha.
  p[k+3]=206+slab*24+grit*14+joint*31
 }
}

// One static, world-aligned contact texture for all quality levels.
// Map the market rectangle [-24,40] x [-2,46] at 16 texels per metre.
export function groundMarket(mesh,stalls,posts){
 const pixels=new Uint8Array(1024*768).fill(255)
 function footprint(x,z,halfW,halfD,spread,strength){
  const cx=(x+24)*16,cy=(46-z)*16
  const w=halfW*16,h=halfD*16,r=spread*16
  for(let j=Math.max(0,Math.floor(cy-h-r));j<Math.min(768,cy+h+r);j++){
   const dy=Math.max(0,Math.abs(j+.5-cy)-h)
   for(let i=Math.max(0,Math.floor(cx-w-r));i<Math.min(1024,cx+w+r);i++){
    const dx=Math.max(0,Math.abs(i+.5-cx)-w)
    const t=Math.max(0,1-(dx*dx+dy*dy)/(r*r))
    pixels[j*1024+i]*=1-strength*t*t*t
   }
  }
 }
 for(const [x,z] of stalls){
  footprint(x,z,1.73,1.45,1.93,.36)
  footprint(x,z,1.98,1.83,.42,.52)
 }
 for(const [x,z,r] of posts){
  footprint(x,z,0,0,.72,.34)
  footprint(x,z,0,0,r*.71,.66)
 }
 const shade=new T.DataTexture(pixels,1024,768,T.RedFormat)
 shade.magFilter=T.LinearFilter;shade.minFilter=T.LinearMipmapLinearFilter
 shade.generateMipmaps=true;shade.needsUpdate=true
 mesh.material.onBeforeCompile=shader=>{
  gild(shader)
  shader.uniforms.marketShade={value:shade}
  shader.fragmentShader='uniform sampler2D marketShade;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   vec2 path=lampSpace.xz;
   float contact=texture2D(marketShade,vec2((path.x+24.)/64.,(46.-path.y)/48.)).r;
   float wear=1.-smoothstep(1.2,4.4,abs(path.x)+.24*sin(.83*path.y));
   wear*=smoothstep(-6.,3.,path.y);
   diffuseColor.rgb*=mix(vec3(.91,.80,.74),vec3(1.),contact)*contact*(1.+wear*.073);
   roughnessFactor=clamp(sampledDiffuseColor.a-.14*wear,.52,1.);
  `)
 }
}

export function paving(parent,x,y,z,width,depth,marble=false){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1024
 const g=canvas.getContext('2d')!
 g.fillStyle=marble?'#ac906c':'#99664e';g.fillRect(0,0,1024,1024)
 for(let j=0;j<10;j++)for(let i=-1;i<8;i++){
  const x=i*128+(j%2)*64,y=j*102.4
  const tint=Math.round(rand()*14)
  g.fillStyle=marble?'#fff5de':'#ffdeb1';g.fillRect(x+1,y+1,126,100.4)
  g.fillStyle=marble?'rgb('+[250-tint,234-tint,203-tint]+')':'rgb('+[231-tint,182-tint,133-tint]+')'
  g.fillRect(x+2,y+2,125,99)
  for(let k=0;k<18;k++){
   g.strokeStyle=k%2?'#7633120b':'#fffffd14'
   const a=x+rand()*108,b=y+rand()*92
   g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a+7,b-2,a+19,b+3);g.stroke()
  }
 }
 const img=g.getImageData(0,0,1024,1024)
 for(let i=0;i<img.data.length;i+=4){
  const x=i/4096,y=(i/4)%1024
  const n=(rand()-.5)*15+3*sin(y*.041+sin(x*.08)*2)+3*sin(x*.038+cos(y*.17))
  for(let k=0;k<3;k++)img.data[i+k]+=n
 }
 if(!marble)weatherStone(img)
 g.putImageData(img,0,0)
 const map=new T.CanvasTexture(canvas)
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(width/10,depth/10)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const mesh=new T.Mesh(new T.PlaneGeometry(width,depth),new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:marble?.013:.038,roughness:marble?.39:.81}))
 mesh.material.onBeforeCompile=gild;mesh.rotation.x=-PI/2;mesh.position.set(x,y,z);mesh.receiveShadow=true;parent.add(mesh)
 return mesh
}
