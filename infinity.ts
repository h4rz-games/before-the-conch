import * as T from 'three'

const {PI,sin,cos}=Math
const ease=T.MathUtils.smoothstep

// A second sky beyond the heart. All motion follows the playhead, including reverse flight.
export function innerSky(scene:T.Scene,camera:T.PerspectiveCamera,spiral:T.Texture,panorama:T.Texture,jewels:T.Texture,figure:T.Texture){
 const realm=new T.Group()
 scene.add(realm);realm.visible=false
 const universe=new T.Group()
 realm.add(universe)
 const sky=new T.Mesh(new T.SphereGeometry(390,48,32),new T.MeshBasicMaterial({map:panorama,side:T.BackSide}))
 realm.add(sky)
 const pose=new T.Object3D()
 const color=new T.Color()
 function field(geometry:T.BufferGeometry,count:number){
  const mesh=new T.InstancedMesh(geometry,new T.ShaderMaterial({
   vertexShader:`varying vec3 pigment;
    void main(){
     vec3 n=normalize(mat3(modelMatrix*instanceMatrix)*normal);
     pigment=instanceColor*(.24+.76*max(0.,dot(n,normalize(vec3(-.6,.8,.4))))+.24*max(0.,-n.z));
     gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,
   fragmentShader:`varying vec3 pigment;
    void main(){
     gl_FragColor=vec4(pigment,1.);
     #include <colorspace_fragment>
    }`
  }),count)
  mesh.frustumCulled=false;universe.add(mesh)
  return mesh
 }
 function place(mesh:T.InstancedMesh,i:number){
  pose.updateMatrix();mesh.setMatrixAt(i,pose.matrix);mesh.setColorAt(i,color)
 }
 // Concentric hosts of small gold figures. Share the geometry for each body part.
 const hosts=new T.Group()
 universe.add(hosts)
 const count=2160
 const choir=new T.InstancedMesh(new T.PlaneGeometry(3.3,3.3),new T.MeshBasicMaterial({
  map:figure,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending
 }),count)
 hosts.add(choir)
 for(let i=0;i<count;i++){
  const row=Math.floor(i/36)
  const a=i*PI/18+row*.23,r=16+row%3*7+3*sin(row*.6)
  pose.position.set(r*sin(a),r*cos(a),30-row*3)
  pose.rotation.set(0,0,-a)
  color.setHex(row%3?0xffcd75:0x86dfff)
  place(choir,i)
 }
 const islands:T.Sprite[]=[]
 for(let i=0;i<38;i++){
  const orb=new T.Sprite(new T.SpriteMaterial({map:spiral,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  const a=i*2.4,r=7+i%6*2
  orb.position.set(r*sin(a),r*cos(a),-i*4)
  universe.add(orb);islands.push(orb)
 }
 const town=new T.Group();universe.add(town)
 const houses=field(new T.BoxGeometry(),210)
 const domes=field(new T.SphereGeometry(1,12,8,0,PI*2,0,PI/2),210)
 const bands=field(new T.BoxGeometry(),210)
 const windows=field(new T.BoxGeometry(),210)
 town.add(windows)
 const land=new T.Mesh(new T.CylinderGeometry(23,16,2,64),new T.MeshBasicMaterial({color:0x491d46}))
 land.position.y=-1;town.add(land)
 for(let i=0;i<4;i++){
  const rim=new T.Mesh(new T.TorusGeometry(23-i*1.2,.065,6,96),new T.MeshBasicMaterial({color:0xffae48}))
  rim.rotation.x=PI/2;rim.position.y=-i*.36;town.add(rim)
 }
 const spires=field(new T.ConeGeometry(.13,1,8),210)
 for(const mesh of [houses,domes,bands,spires])town.add(mesh)
 for(let i=0;i<210;i++){
  const a=i*2.4,r=3.3+Math.sqrt(i)*1.24
  const height=i===0?10:1.3+4*(.5+.5*sin(i*17.3))
  pose.position.set(r*sin(a),height/2,r*cos(a))
  pose.rotation.set(0,a,0);pose.scale.set(1.28,height,1.28)
  color.setHex(i%2?0x964323:0x5d2851);place(houses,i)
  pose.position.y=height*.76;pose.scale.set(1.3,.13,1.3)
  color.setHex(0xffdf94);place(windows,i)
  pose.position.y=height;pose.scale.set(1.55,.19,1.55)
  color.setHex(0xffca65);place(bands,i)
  pose.scale.set(.74,1.04,.74);color.setHex(i%3?0xd87b37:0xffe095);place(domes,i)
  pose.position.y+=1.36;pose.scale.setScalar(1);place(spires,i)
 }
 town.position.set(0,-6,-114)
 const sun=new T.Sprite(new T.SpriteMaterial({map:jewels,blending:T.AdditiveBlending,depthWrite:false}))
 sun.position.z=-155;realm.add(sun)
 return (time:number)=>{
  realm.visible=time>=55
  if(!realm.visible)return
  const end=ease(time,143,159)
  const path=ease(time,55,111)
  const focus=ease(time,89,109)*(1-ease(time,126,145))
  camera.position.set(3*sin(path*9),2*cos(path*12)+9*focus,12-89*path-61*ease(time,130,150))
  camera.lookAt(0,-3*focus,-114-41*ease(time,125,144))
  camera.rotateZ(.34*sin(path*10)*(1-path))
  sky.position.copy(camera.position)
  sky.material.color.setScalar(1-end)
  hosts.rotation.z=time*.047
  hosts.scale.setScalar(1+.35*focus)
  choir.material.opacity=ease(time,62,84)*(1-.85*focus)*(1-ease(time,135,149))
  universe.position.z=-155*end
  universe.scale.setScalar(1-end)
  town.visible=time>96&&time<131
  town.scale.setScalar(ease(time,96,105)*(1-ease(time,123,131)))
  town.scale.y*=.001+ease(time,96,113)*(1-ease(time,117,131))
  town.rotation.y=time*.082
  islands.forEach((o,i)=>{
   const age=(time*.09+i*.37)%1
   o.scale.setScalar((4+10*sin(age*PI))*sin(age*PI))
   o.material.rotation=i+age*2
   o.material.opacity=sin(PI*age)*(.74-.65*focus)
   o.material.color.setHex([0xffbf81,0xb89aff,0x70dfff][i%3])
  })
  sun.scale.setScalar((12+17*ease(time,125,142))*(1-end)+1.2)
  sun.material.opacity=1-ease(time,162,165)
 }
}
