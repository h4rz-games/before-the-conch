import * as T from 'three'
import {gild} from './evening'

const {sin,cos,PI}=Math
// White pigment maps allow each instance to retain its own dye or stain.
export function finish(kind:string){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=256
 const ctx=canvas.getContext('2d')!,im=ctx.createImageData(256,256)
 for(let i=0;i<65536;i++){
  const x=i%256,y=i>>8,t=x*PI/128
  const grain=x+4*sin(y*.037+x*.056)+1.7*sin(y*.102+x*.12)+7*Math.exp(-(((x-91)/24)**2+((y-103)/37)**2))
  const fleck=sin(x*773+y*63)*sin(y*177+x*239)
  let n=kind==='wood'?213+17*sin(grain*.35)+10*sin(grain*1.72)+9*fleck-32*Math.pow(.5+.5*sin(grain*.66),9)
   :kind==='pot'?225+6*sin(y*.43+sin(t)*.81)+5*sin(y*1.38)+11*fleck+8*cos(t*3)
   :218+17*cos(PI*y)+12*sin(PI*.5*x+PI*(y%2))+9*fleck
  im.data.set([n,n,n,255],4*i)
 }
 ctx.putImageData(im,0,0)
 if(kind==='loom'){
  for(let k=0;k<8;k++){
   const x=k*32+16
   ctx.strokeStyle='#ffedba';ctx.lineWidth=3;ctx.beginPath()
   ctx.moveTo(x,47);ctx.lineTo(x+14,128);ctx.lineTo(x,209);ctx.lineTo(x-14,128);ctx.closePath();ctx.stroke()
   ctx.fillStyle=k%2?'#733829':'#ffedba';ctx.beginPath();ctx.ellipse(x,128,5,28,0,0,PI*2);ctx.fill()
  }
  for(let y of [12,29,226,243]){ctx.fillStyle='#ffe7a5';ctx.fillRect(0,y,256,6)}
 }
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const m=new T.MeshStandardMaterial({map,roughness:kind==='pot'?.32:.78})
 m.onBeforeCompile=kind!=='loom'?gild:shader=>{
  gild(shader)
  // The warm thread is undyed even on the darkest cloth.
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float thread=smoothstep(.03,.29,sampledDiffuseColor.r-sampledDiffuseColor.b);
   diffuseColor.rgb=mix(diffuseColor.rgb,sampledDiffuseColor.rgb,thread);
  `)
 }
 return m
}

// One instanced pass for broad ambient occlusion and two tighter shoe contacts.
export function streetShadows(city,people){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=64
 const ctx=canvas.getContext('2d')!,shade=ctx.createRadialGradient(32,32,0,32,32,32)
 shade.addColorStop(0,'#31170dce');shade.addColorStop(.48,'#36170875');shade.addColorStop(1,'#32151000')
 ctx.fillStyle=shade;ctx.fillRect(0,0,64,64)
 const material=new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),color:0x4c3530,opacity:.68,transparent:true,depthWrite:false})
 const stamp=new T.InstancedMesh(new T.PlaneGeometry().rotateX(-PI/2),material,people.length*3)
 stamp.frustumCulled=false;city.add(stamp)
 const obj=new T.Object3D()
 return function update(camera){
  stamp.visible=Math.abs(camera.position.x)<38&&camera.position.y<26
  if(!stamp.visible)return
  let n=0
  for(const body of people){
   if(body.userData.noContact)continue
   const {x,z}=body.position,a=body.rotation.y,s=body.scale.x
   if((x-camera.position.x)**2+(z-camera.position.z)**2>27**2)continue
   const palace=z<0&&body.position.y>1.4
   const mirror=palace&&Math.abs(x)<4&&z> -33&&z< -9
   const floor=body.userData.duo?.022:palace?(mirror?1.534:1.509):body.position.y>.4?body.position.y+.005:Math.abs(x)>4.7?.004:.027
   obj.rotation.y=a
   for(let side=-1;side<=1;side++){
    const dx=.106*side*s,dz=side?.069*s+side*(body.userData.step||0):.024
    obj.position.set(x+dx*cos(a)+dz*sin(a),floor,z+dz*cos(a)-dx*sin(a))
    obj.scale.set(side?.34*s:1.24*s,1,side?.59*s:.9*s)
    obj.updateMatrix();stamp.setMatrixAt(n,obj.matrix)
    n++
   }
  }
  stamp.count=n;stamp.instanceMatrix.needsUpdate=true
 }
}
