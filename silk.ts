import * as T from 'three'
import {gild} from './evening'

const {sin,cos,PI}=Math
const gold='#f7cd76',cream='#fff2bf',bronze='#ae662e'
// Nine lengths of brocade share one locally drawn atlas. The centre repeat
// wraps around the rounded fold. The wide cross-border sits above the fringe.
function loom(){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=1536
 const c=canvas.getContext('2d')!
 function petal(x,y,w,h,a,color){
  c.beginPath();c.ellipse(x,y,w,h,a,0,2*PI);c.fillStyle=color;c.fill()
 }
 function diamond(x,y,r,color){
  c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r,y);c.lineTo(x,y+r);c.lineTo(x-r,y);c.closePath()
  c.fillStyle=color;c.fill()
 }
 function flower(x,y,r,color,inner){
  for(let j=0;j<8;j++){
   const a=j*PI/4
   petal(x+cos(a)*r*.56,y+sin(a)*r*.56,r*.46,r*.174,a,color)
  }
  petal(x,y,r*.25,r*.25,0,inner)
 }
 const dyes=['#006966','#982038','#e57613','#42357c','#b33668','#036485','#f5c985','#671a48','#274e38']
 const panels=['#311b47','#5b1126','#971e35','#092f53','#681133','#122548','#89213b','#143452','#45192b']
 dyes.forEach((dye,i)=>{
  const contrast=panels[i],ink=i===6?contrast:gold
  c.save();c.translate(i%3*512,Math.floor(i/3)*512)
  c.beginPath();c.rect(0,0,512,512);c.clip()
  c.fillStyle=dye;c.fillRect(0,0,512,512)
  for(let row=0;row<13;row++)for(let col=0;col<6;col++){
   const x=106+col*60+(row%2)*30,y=20+row*32
   const main=(col+row+i)%3===0
   if(i%3===1){
    diamond(x,y,main?15:10,ink);diamond(x,y,main?11:7,dye)
    flower(x,y,main?9:5,ink,contrast)
   }else if(i%3===2){
    petal(x,y+5,2,9,0,ink)
    for(let s of [-1,1])petal(x+s*5,y+8,6,2,-s*.65,ink)
    flower(x,y-5,main?11:8,ink,contrast)
   }else{
    flower(x,y,main?14:8,ink,contrast)
    for(let s of [-1,1])diamond(x+s*19,y,2.4,ink)
   }
  }
  for(let side=0;side<2;side++){
   c.save();if(side){c.translate(512,0);c.scale(-1,1)}
   c.fillStyle=contrast;c.fillRect(0,0,73,512)
   for(const [x,w,col] of [[2,5,gold],[12,2,cream],[20,32,bronze],[22,28,gold],[25,22,contrast],[58,3,cream],[66,6,gold],[77,2,ink]]){
    c.fillStyle=col;c.fillRect(x,0,w,512)
   }
   for(let k=0;k<16;k++){
    const y=k*32
    diamond(36,y+16,12,gold);diamond(36,y+16,8,contrast)
    diamond(36,y+16,4,cream);flower(36,y,6,cream,gold)
    for(const x of [16,55])petal(x,y+8,1.7,5,.4,gold)
    diamond(86,y+8,4,ink)
   }
   c.restore()
  }
  c.fillStyle=contrast;c.fillRect(0,399,512,113)
  for(const y of [395,405,414,478,489,502]){
   c.fillStyle=y%2?gold:cream;c.fillRect(0,y,512,y%2?6:2)
  }
  for(let k=0;k<12;k++){
   const x=k*43+20
   flower(x,447,19,gold,dye);flower(x,447,9,cream,contrast)
   diamond(x+21,431,5,cream);diamond(x+21,463,5,cream)
   diamond(x,495,4,gold)
  }
  // Fine alternating warp and weft break up the flat dye at arm's length.
  c.fillStyle='#25061530'
  for(let k=0;k<512;k+=2)c.fillRect(0,k,512,1)
  c.fillStyle='#ffde940e'
  for(let k=0;k<512;k+=3)c.fillRect(k,0,1,512)
  c.restore()
 })
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const material=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.66,side:T.DoubleSide})
 material.onBeforeCompile=gild
 return material
}

let brocade
export function textiles(city,front,z,side,i){
 brocade??=loom()
 const positions=[],colors=[],uv=[],indices=[]
 const id=(side>0?1:0)+(i===5?2:0)
 const piles=[
  [[3,2,0,7,6],[5,8,4],[1,3,2,0]],
  [[6,7,2],[3,1,5,6,8],[2,5,1,7,4,0]],
  [[7,6,1,5],[2,0,4],[8,3,6,1,0,2]],
  [[2,0,3,4,1],[6,5,7,0],[1,8,2,6,5]]
 ][id]
 function sheet(nx,ny,dye,point){
  const first=positions.length/3
  for(let j=0;j<=ny;j++)for(let k=0;k<=nx;k++){
   const [x,y,d,u,v,shade]=point(k/nx,j/ny,j)
   positions.push(-side*d,y,x)
   colors.push(shade,shade,shade)
   uv.push((dye%3+(4+504*u)/512)/3,1-(Math.floor(dye/3)+(4+504*v)/512)/3)
   const n=first+j*(nx+1)+k
   if(j&&k)indices.push(n-nx-2,n-nx-1,n,n-nx-2,n,n-1)
  }
 }
 for(let j=0;j<3;j++){
  let h=1.009
  const center=(j-1)*1.078
  piles[j].forEach((dye,k)=>{
   const seed=13*id+j*4.21+k*2.33
   const thick=.077+.016*cos(seed)+.006*(k%2)
   const width=.9+.058*sin(seed*3)-.014*k,offset=.045*sin(seed)
   const depth=.349+.023*cos(seed*4),skew=.043*sin(seed*2)
   // Doubled cloth. A recessed seam separates the two lips at the front.
   const profile=[
    [-depth,.05,.08,.48],[-depth,.81,.07,.79],[-depth+.05,1,.06,.96],
    [-.056,1,.24,1.13],[depth-.053,1,.47,1.16],[depth-.012,.94,.51,1.14],
    [depth,.78,.53,1.08],[depth-.006,.59,.55,.91],[depth-.038,.49,.56,.33],
    [depth-.014,.43,.57,.68],[depth-.01,.24,.59,.92],[depth-.027,.065,.61,.72],
    [depth-.065,0,.64,.38],[-depth,.05,.75,.45]
   ]
   sheet(18,profile.length-1,dye,(u,v,l)=>{
    const [d,lift,t,shade]=profile[l]
    const edge=Math.pow(Math.abs(u*2-1),12)
    const wrinkle=.004*sin(17*u+seed+v)+.0025*cos(32*u+seed*.62+3*v)
    const y=h+thick*(lift+( .49-lift)*edge*.34)+wrinkle
    return [center+offset+(u-.5)*width+.012*sin(4*v+seed),y,d+skew*(u-.5)+.019*sin(seed+u*7)-edge*.016,u,t,shade*(1-.29*edge)]
   })
   // Pinched selvages close the ends and expose the layered hem.
   for(const end of [0,1])sheet(1,profile.length-1,dye,(u,v,l)=>{
    const [d,lift,t]=profile[l]
    const wrinkle=.004*sin(17*end+seed+v)+.0025*cos(32*end+seed*.62+3*v)
    return [center+offset+(end-.5)*width+.012*sin(4*v+seed),h+thick*(.49+(lift-.49)*.66*u)+wrinkle,
     d*u+skew*(end-.5)+.019*sin(seed+end*7)-.016,end,t,.52+.23*u]
   })
   h+=thick-.006
  })
  if(j!==1-side)continue
  const width=[.81,.94,.89,.79][id],drop=[.59,.75,.83,.66][id]
  const dye=[1,0,4,3][id]
  function hang(u,v){
   const phase=u*PI*(10+id)+.63*sin(u*12+id)+v*.87
   const pleat=sin(phase)+.25*sin(phase*2+.73)
   const hEdge=1.13,fall=h-hEdge
   const x=center+(u-.5)*width+.041*sin(v*4+id)
   const hem=.038*sin(8*u+id)+.013*cos(22*u+id)
   let height=h+.023+.009*pleat,depth
   if(v<.36)depth=-.273+v*1.72
   else if(v<.46){
    const a=(v-.36)*PI*5
    depth=.346+.105*sin(a)
    height-=fall*(1-cos(a))*.72
   }else{
    const f=(v-.46)/.54
    height=hEdge+.023+fall*.28*(1-f)**3-drop*f+hem*f+.012*pleat
    depth=.451+.169*(1-Math.exp(-f*13))+.041*f
   }
   depth+=pleat*.032*Math.max(0,v-.3)*1.6
   return [x,height,depth,u,v,1.03+.24*cos(phase)+.16*sin(phase*2)]
  }
  sheet(48,36,dye,hang)
  for(let k=0;k<29;k++){
   const u=(k+.5)/29,[x,y,d]=hang(u,1)
   const length=.085+.021*sin(5*k)
   sheet(5,4,k%3===0?dye:6,(q,v,l)=>{
    const r=[.005,.011,.005,.014,.012][l],a=q*2*PI
    return [x+cos(a)*r+.014*v*sin(k),y+.004-v*length,d+sin(a)*r+.01*v,.49,.18,l===2?.45:1.07]
   })
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices);g.computeVertexNormals()
 const cloth=new T.Mesh(g,brocade)
 cloth.position.set(front,0,z);cloth.receiveShadow=true
 city.add(cloth)
}
