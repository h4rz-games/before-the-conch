import * as T from 'three'
import {arrow} from './volley'

const {sin,cos,PI}=Math
const gold=0xe9a032,light=0xffdc86,wood=0x762f1d,hide=0x3d1b22,teal=0x06767a,bronze=0xa25519
// One static mesh per brother. The grip shares the fixed finger pivot in articulate().
export function armament(role,bhima:boolean,lowered=false){
 const xyz=[],colors=[],indices=[]
 let bowEnd=0
 const grip=new T.Vector3(.248,.925,.258)
 const p=new T.Vector3(),dye=new T.Color()
 function point(v,c,f=1){
  xyz.push(v.x,v.y,v.z)
  dye.setHex(c).multiplyScalar(f)
  colors.push(dye.r,dye.g,dye.b)
 }
 // Each row describes height, radius, dye, lateral offset and flute depth.
 function profile(rows:number[][],origin=grip,roll=0,n=12,angle=0){
  const axis=new T.Quaternion().setFromEuler(new T.Euler(0,angle,roll,'ZYX'))
  for(const [j,[y,r,c,x=0,ridge=0]] of rows.entries()){
   for(let i=0;i<n;i++){
    const a=i*2*PI/n,lobe=.5+.5*cos(12*a),R=r+ridge*lobe
    p.set(x+R*sin(a),y,R*cos(a)).applyQuaternion(axis).add(origin)
    point(p,c,ridge ? .57+.48*lobe : 1)
    const k=xyz.length/3-1,l=i===n-1?k-n+1:k+1
    if(j)indices.push(k-n,l-n,l,k-n,l,k)
   }
  }
 }
 function wrap(y,r,h,c,x=0,angle=0){
  profile([[y-h,r*.82,c,x],[y-h*.7,r,c,x],[y+h*.7,r,c,x],[y+h,r*.82,c,x]],grip,0,12,angle)
 }
 profile([[-.127,.018,hide],[.127,.018,hide]])
 for(let i=-6;i<=6;i++)wrap(i*.016,.019,.004,i%3?wood:gold)
 for(const s of [-1,1])wrap(.119*s,.026,.012,light)
 if(bhima){
  profile([[-.62,.043,bronze],[-.534,.038,gold],[-.481,.023,light],[-.14,.019,wood],[-.119,.021,gold]])
  profile([[.12,.023,gold],[.16,.029,bronze],[.287,.023,gold],[.319,.042,light],[.344,.044,gold],[.393,.019,bronze],[.412,0,light]])
  for(const y of [-.49,-.451,-.161,.177,.263,.304,.35])wrap(y,.034,.011,hide)
  for(const y of [-.471,-.43,-.14,.195,.281,.369])wrap(y,.032,.008,light)
  profile([[-.914,0,bronze],[-.9,.056,light],[-.865,.07,bronze,.0,.022],[-.807,.117,gold,0,.031],[-.742,.138,light,0,.03],[-.684,.135,gold,0,.03],[-.617,.108,gold,0,.029],[-.571,.054,bronze,0,.013],[-.557,0,light]],grip,0,72)
  for(const y of [-.888,-.575,-.548])wrap(y,.075,.012,gold)
  wrap(-.722,.17,.021,bronze)
  for(const y of [-.739,-.705])wrap(y,.175,.006,light)
 }else{
  const angle=lowered?-3.03:-.32
  for(const s of [-1,1]){
   const rows=[[.112,.018,gold,0],[.154,.028,light,-.005],[.174,.029,teal,-.01],[.194,.027,gold,-.016],[.263,.021,wood,-.033],[.341,.019,wood,-.038],[.411,.018,gold,-.032],[.473,.017,wood,-.016],[.54,.016,wood,.014],[.606,.015,wood,.059],[.66,.015,gold,.12],[.7,.016,light,.181],[.728,.018,teal,.218],[.746,.016,gold,.224],[.767,.014,light,.218],[.795,.008,gold,.19],[.804,0,light,.178]]
   profile(rows.map(([y,...rest])=>[s*y,...rest]),grip,0,12,angle)
   profile(rows.slice(2,13).map(([y,r,,x])=>[s*y,.003,light,x-r]),grip,0,6,angle)
   wrap(s*.746,.02,.006,hide,.224,angle)
  }
  if(!lowered)bowEnd=indices.length
  if(lowered)profile([[-.746,.0041,0x63351e,.224],[.746,.0041,0x63351e,.224]],grip,0,6,angle)
  // Let the limbs fall across the knees, pivoting at the closed hand.
  // Rotate before adding the quiver so it stays fixed to the shoulder.
  if(lowered)bowEnd=indices.length
  if(lowered)for(let i=0;i<xyz.length;i+=3){
   p.fromArray(xyz,i).sub(grip).applyAxisAngle(Z,1.05).applyAxisAngle(X,.41).applyAxisAngle(Y,-.14).add(grip).toArray(xyz,i)
  }
  // The mouth sits just above the opposite shoulder. The shafts fan out only
  // above the collar so the fletching clears both the rim and the head.
  const origin=new T.Vector3(-.202,1.532,-.181),tilt=.459
  profile([[-.691,0,bronze],[-.677,.058,gold],[-.649,.062,hide],[-.639,.063,light],[-.62,.06,wood],[-.127,.079,hide],[-.12,.081,gold],[-.111,.081,teal],[-.049,.083,teal],[-.041,.085,light],[-.014,.085,wood],[-.009,.09,gold],[.009,.09,light],[.01,.078,bronze],[0,.075,hide],[-.037,0,hide]],origin,tilt,24)
  const arrows=[arrow(teal),arrow(0x9c2237)]
  for(let i=0;i<5;i++){
   const g=arrows[i%2],pos=g.attributes.position,col=g.attributes.color
   const base=xyz.length/3
   for(let k=0;k<pos.count;k++){
    p.fromBufferAttribute(pos,k).multiplyScalar(.52)
    p.x+=.068+(i%3)*.033
    p.applyAxisAngle(Z,-PI/2+.061*(i-2))
    if(p.y<0)p.x*=.41
    p.x+=.022*(i-2);p.z+=i%2 ? .029 : -.019
    p.applyAxisAngle(Z,tilt).add(origin)
    xyz.push(p.x,p.y,p.z);colors.push(col.getX(k),col.getY(k),col.getZ(k))
   }
   for(const k of g.index.array)indices.push(k+base)
  }
  arrows.forEach(g=>g.dispose())
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices);g.computeVertexNormals()
 const gear=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.48,side:T.DoubleSide}))
 gear.castShadow=gear.receiveShadow=true
 role.add(gear)
 if(bowEnd){
  // Keep the quiver still and pivot only the bow about the curled fingers.
  const bowGeometry=g.clone()
  bowGeometry.setDrawRange(0,bowEnd)
  g.setDrawRange(bowEnd,indices.length-bowEnd)
  bowGeometry.translate(-grip.x,-grip.y,-grip.z)
  const bow=new T.Mesh(bowGeometry,gear.material)
  bow.position.copy(grip);bow.castShadow=bow.receiveShadow=true
  role.add(bow)
  return bow
 }
}
const X=new T.Vector3(1,0,0),Y=new T.Vector3(0,1,0),Z=new T.Vector3(0,0,1)
