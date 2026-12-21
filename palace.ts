import * as T from 'three'
import {gild} from './evening'

// Seamless mineral beds, fine pores and two height derivatives packed into one
// repeating tile. Independent seed keeps the crowd and garden layout unchanged.
function quarry(){
 const size=512,pixels=size*size,data=new Uint8ClampedArray(pixels*4)
 let seed=511
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 const field=Float32Array.from({length:pixels},random)
 const smooth=x=>x*x*(3-2*x)
 function noise(x,y,n){
  const u=x*n,v=y*n,i=Math.floor(u),j=Math.floor(v)
  const f=smooth(u-i),g=smooth(v-j),mask=n-1
  const a=i&mask,b=(i+1)&mask,c=(j&mask)*size,d=((j+1)&mask)*size
  return (field[c+a]*(1-f)+field[c+b]*f)*(1-g)+(field[d+a]*(1-f)+field[d+b]*f)*g
 }
 const height=new Float32Array(pixels)
 for(let i=0;i<pixels;i++){
  const x=(i%size)/size,y=Math.floor(i/size)/size
  const cloud=noise(x,y,8),grain=noise(x,y,128),fleck=random()
  const warp=.08*noise(x,y,4)+.024*cloud+.01*noise(x,y,32)+.002*grain
  const layer=noise(x*.25,y+warp,32)
  const vein=Math.max(0,1-Math.abs(layer-.41)*19)
  const pore=Math.max(0,.054-fleck)*10
  data[4*i]=176+51*(cloud-.5)+47*(layer-.5)+24*(grain-.5)+32*(fleck-.5)-29*vein-106*pore
  data[4*i+3]=255*layer
  height[i]=.32*grain+.18*fleck-.88*pore-.13*vein+.35*layer
 }
 for(let i=0;i<pixels;i++){
  data[4*i+1]=128+133*(height[(i&~511)|((i+1)&511)]-height[(i&~511)|((i-1)&511)])
  data[4*i+2]=128+133*(height[(i+size)%pixels]-height[(i+pixels-size)%pixels])
 }
 const texture=new T.DataTexture(new Uint8Array(data.buffer),size,size)
 texture.wrapS=texture.wrapT=T.RepeatWrapping
 texture.generateMipmaps=true;texture.minFilter=T.LinearMipmapLinearFilter
 texture.magFilter=T.LinearFilter;texture.needsUpdate=true
 return texture
}

export function palaceFinishes(){
 const tile=quarry()
 function material(gold:boolean){
  const m=new T.MeshStandardMaterial({roughness:gold?.32:.71,metalness:gold?.49:0})
  m.customProgramCacheKey=()=>gold?'court-gold':'court-stone'
  m.onBeforeCompile=s=>{
   gild(s)
   s.uniforms.strata={value:tile}
   s.fragmentShader='uniform sampler2D strata;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec3 face=transformNormalByInverseViewMatrix(normal,viewMatrix);
    vec3 weights=pow(abs(face),vec3(4.));
    weights/=dot(weights,vec3(1.));
    vec3 p=lampSpace*.332;
    vec4 sx=texture2D(strata,p.zy),sy=texture2D(strata,p.xz),sz=texture2D(strata,p.xy);
    vec4 rock=sx*weights.x+sy*weights.y+sz*weights.z;
    vec3 relief=vec3(0.,sx.b-.5,sx.g-.5)*weights.x+
                vec3(sy.g-.5,0.,sy.b-.5)*weights.y+
                vec3(sz.g-.5,sz.b-.5,0.)*weights.z;
    vec3 stoneN=normalize(face-relief*${gold?'.19':'.52'});
    normal=normalize(mat3(viewMatrix)*stoneN);
    float value=rock.r-.683;
    diffuseColor.rgb*=max(vec3(.42),vec3(1.)+value*${gold?'vec3(.48,.62,.76)':'vec3(1.15,1.34,1.54)'});
    roughnessFactor=clamp(roughnessFactor+.12*(rock.a-.5)-.24*value,.19,.9);
   `).replace('#include <opaque_fragment>',`
    // Openings in the colonnade cast soft lateral light into the shaded hall.
    vec3 key=normalize(vec3(-.68,.62,.41));
    float lit=dot(stoneN,key);
    float skyLight=.84+.29*lit;
    float h=lampSpace.y-1.5;
    float ax=abs(lampSpace.x);
    vec2 local=vec2(ax-(ax<8.?5.:ax<13.5?11.:16.),lampSpace.z-5.*clamp(round(lampSpace.z/5.),-7.,-2.));
    float radius=length(local);
    float occlusion=1.-.58*exp(-7.*abs(h));
    if(radius<1.18&&h>0.&&h<3.6){
     float inset=1.-smoothstep(.77,.865,radius);
     float belt=min(abs(h-.88),min(abs(h-1.87),abs(h-2.53)));
     occlusion*=1.-.38*exp(-19.*belt)*inset;
     if(ax<13.){
      // The four rosettes and the raised leaves have different stand-offs.
      float blossom=length(vec2(min(abs(local.x),abs(local.y)),h-1.53));
      float recess=(1.-smoothstep(.29,.53,blossom))*inset;
      occlusion*=1.-.64*recess;
      occlusion*=1.-.26*exp(-6.*abs(h-1.46))*inset;
      occlusion*=.78+.22*smoothstep(.103,.16,blossom);
     }
     occlusion*=1.-.22*exp(-18.*abs(h-.79));
    }
    if(ax>15.3&&ax<15.46&&h>0.){
     float dz=abs(mod(lampSpace.z+5.,10.)-5.);
     if(dz<3.7)occlusion*=1.-.42*exp(-14.*abs(h-.28));
    }
    outgoingLight*=skyLight;
    ${gold?`
     // Broad reflected court and sky bands keep the metal legible under the roof.
     vec3 r=reflect(normalize(lampSpace-cameraPosition),stoneN);
     float glint=pow(max(0.,dot(r,key)),8.)+.68*exp(-19.*abs(r.y-.21));
     outgoingLight+=(1.-.6*twilight)*(diffuseColor.rgb*(.23+.34*max(0.,r.y))+
        vec3(1.,.71,.25)*(.054+.84*glint+.17*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)));
    `:`
     outgoingLight+=diffuseColor.rgb*vec3(1.,.87,.67)*(.036+.17*max(0.,lit))*(1.-.65*twilight);
    `}
    outgoingLight*=mix(vec3(1.),vec3(.64,.76,.97),twilight)*occlusion;
    vec3 excess=max(vec3(0.),outgoingLight-.78);
    outgoingLight-=excess*excess/(excess+.38);
    #include <opaque_fragment>
   `)
  }
  return m
 }
 return {stone:material(false),gold:material(true)}
}

// A short fade along the perimeter of each plinth, independent of shadow maps.
export function footings(parent,centres){
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`varying vec2 p;void main(){p=uv-.5;
   gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 p;void main(){
   float d=length(p)*3.58;
   gl_FragColor=vec4(.12,.048,.021,.58*exp(-max(0.,d-1.)*5.8));
   #include <colorspace_fragment>
  }`
 })
 const mesh=new T.InstancedMesh(new T.PlaneGeometry(3.58,3.58).rotateX(-Math.PI/2),material,centres.length)
 centres.forEach(([x,z],i)=>mesh.setMatrixAt(i,new T.Matrix4().makeTranslation(x,1.508,z)))
 parent.add(mesh)
}
