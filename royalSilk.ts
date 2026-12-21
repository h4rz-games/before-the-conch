import * as T from 'three'

// The queen's second UV set follows the loom direction on each panel.
// The blank patch at lower right leaves skin, hair and ornaments untouched.
export function royalSilk(){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=1024
 const c=canvas.getContext('2d')!
 const gold='#ffd179',wine='#8a1534',ruby='#ba2533',cream='#ffecab'
 const rect=(x,y,w,h,dye)=>{c.fillStyle=dye;c.fillRect(x,y,w,h)}
 function lotus(x,y,r,dye){
  c.save();c.translate(x,y)
  for(let j=0;j<8;j++){
   c.rotate(Math.PI/4)
   c.beginPath();c.moveTo(0,0)
   c.quadraticCurveTo(-r*.4,-r*.45,0,-r)
   c.quadraticCurveTo(r*.4,-r*.45,0,0)
   c.fillStyle=dye;c.fill()
  }
  c.beginPath();c.arc(0,0,r*.22,0,Math.PI*2);c.fillStyle=wine;c.fill()
  c.restore()
 }
 function field(x,y,w,h,dye,petal,spacing){
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
  rect(x,y,w,h,dye)
  for(let j=0;j<h/spacing+1;j++)for(let i=0;i<w/spacing+1;i++){
   const X=x+(i+.5*(j%2))*spacing,Y=y+(j+.36)*spacing
   lotus(X,Y,spacing*.22,petal)
   rect(X+spacing*.5-1,Y-1,2,2,petal)
  }
  for(let j=y;j<y+h;j+=2)rect(x,j,w,1,'#55243e24')
  c.restore()
 }
 function border(x,y,w,h,n){
  rect(x,y,w,h,wine)
  for(const u of [.05,.15,.84,.94])rect(x,y+u*h,w,Math.max(1,h*.032),gold)
  const step=w/n
  for(let i=0;i<n;i++){
   const X=x+step*(i+.5),Y=y+h*.5
   lotus(X,Y,Math.min(step*.38,h*.31),gold)
   c.fillStyle=cream
   for(const s of [-1,1]){
    c.beginPath();c.ellipse(X+s*.41*step,Y,.097*step,.047*h,s*.8,0,Math.PI*2);c.fill()
   }
  }
 }
 rect(0,0,1024,1024,'white')
 field(0,0,1024,512,'#d96721','#ffb855',39)
 border(0,430,1024,62,28)
 for(const y of [416,422,499,503])rect(0,y,1024,3,gold)
 c.save();c.translate(0,516);c.scale(1,.35)
 field(0,0,309,1450,'#8d1232','#ef6032',51)
 for(let i=0;i<16;i++)lotus(152,61+i*87,36,gold)
 border(0,21,309,94,5)
 c.save();c.rotate(Math.PI/2)
 for(const x of [-56,-300])border(12,x,1423,48,21)
 c.restore();c.restore()
 field(322,518,698,246,'#ab1a2e','#e24937',25)
 field(322,773,416,150,ruby,'#f2a250',23)
 border(325,881,410,34,17)
 border(322,931,699,89,24)
 const map=new T.CanvasTexture(canvas)
 map.flipY=false;map.channel=1;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}

// Ivory tunic, pleated back, paired stoles and girdle share a small atlas.
export function mantleSilk(){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=512
 const c=canvas.getContext('2d')!
 const gold='#ffd17b',jade='#096260'
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function diamond(x,y,w,h,color){
  c.beginPath();c.moveTo(x-w,y);c.lineTo(x,y-h);c.lineTo(x+w,y);c.lineTo(x,y+h);c.closePath()
  c.fillStyle=color;c.fill()
 }
 rect(0,0,512,512,'white')
 rect(0,0,512,252,'#fff2cf')
 for(let j=0;j<13;j++)for(let i=0;i<24;i++)diamond(22*i+11*(j%2),j*18,3,4,'#efcc91')
 function braid(x,y,width,height,count){
  rect(x,y,width,height,jade)
  for(const t of [.05,.16,.8,.91])rect(x,y+height*t,width,height*.04,gold)
  const step=width/count
  for(let i=0;i<count;i++){
   const X=x+(i+.5)*step,Y=y+height*.5
   diamond(X,Y,step*.48,height*.32,gold)
   diamond(X,Y,step*.29,height*.21,'#164642')
   diamond(X,Y,step*.12,height*.1,gold)
  }
 }
 braid(0,215,512,27,28)
 braid(0,454,388,53,19)
 for(const [x,w] of [[5,172],[195,73]]){
  rect(x-3,256,w+6,194,jade)
  for(let i=0;i<8;i++)for(let j=0;j<10;j++){
   const X=x+18+18*i
   if(X<x+w-10)diamond(X,268+j*19,4,2,'#92b67c')
  }
  c.save();c.translate(x,447);c.rotate(-Math.PI/2)
  for(const y of [1,w-14])braid(0,y,189,13,24)
  c.restore()
 }
 braid(5,426,172,17,14)
 const map=new T.CanvasTexture(canvas)
 map.flipY=false;map.channel=1;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}
