import * as T from 'three'

// The embroidered border follows the cloth's UVs as its folds open and close.
function brocade(){
 const c=document.createElement('canvas');c.width=512;c.height=1024
 const g=c.getContext('2d')!
 g.fillStyle='#00585c';g.fillRect(0,0,512,1024)
 g.strokeStyle='#147478';g.lineWidth=2
 for(let j=0;j<25;j++)for(let i=-1;i<13;i++){
  g.save();g.translate(i*46+23*(j%2),j*45);g.rotate(Math.PI/4);g.strokeRect(-14,-14,28,28);g.restore()
 }
 function lotus(x,y,r){
  g.save();g.translate(x,y);g.strokeStyle='#fcd07a';g.lineWidth=r*.042
  for(let i=0;i<12;i++){
   g.rotate(Math.PI/6);g.beginPath();g.moveTo(0,0)
   g.quadraticCurveTo(-r*.27,-r*.53,0,-r);g.quadraticCurveTo(r*.27,-r*.53,0,0);g.stroke()
  }
  g.fillStyle='#c45627';g.beginPath();g.arc(0,0,r*.22,0,Math.PI*2);g.fill();g.stroke();g.restore()
 }
 g.fillStyle='#982f23';g.fillRect(0,886,512,106)
 g.fillStyle='#fdc45d'
 for(let i of [5,14,29,479,494,503])g.fillRect(i,0,4,1024)
 for(let i of [876,888,978,990,1007])g.fillRect(0,i,512,5)
 for(let i=0;i<7;i++)lotus(46+i*70,935,32)
 for(let j=0;j<5;j++)lotus(256,779-j*133,54-j*7)
 for(let i=0;i<512;i+=2){g.fillStyle=i%4?'#ffefa115':'#06082111';g.fillRect(i,0,1,1024)}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}
export function drape(body){
 const fabric=new T.MeshStandardMaterial({map:brocade(),roughness:.78,side:T.DoubleSide})
 const state=new T.Vector4(),lean={value:0}
 const pieces=[]
 for(let panel=0;panel<2;panel++){
  const geo=new T.PlaneGeometry(1,1,72,40),p=geo.attributes.position
  for(let i=0;i<p.count;i++){
   const u=p.getX(i)*2,v=.5-p.getY(i),a=u*1.49
   const folds=Math.sin(18*u+2*v)+.42*Math.sin(u*33-4*v)
   if(panel===0){
    const w=.167+.16*v,deep=.163+.116*v
    p.setXYZ(i,w*Math.sin(a),1.05-v*(.794-.112*u*u+.034*Math.cos(6*u)),.017-(deep+.021*v*folds)*Math.cos(a)-.06*v)
   }else{
    p.setXYZ(i,(.107+.21*Math.sqrt(v))*Math.sin(a),1.536-.23*v+.075*v*u*u+.016*Math.cos(u*8)*v,.016-(.11+.113*v+.01*folds)*Math.cos(a))
   }
  }
  geo.computeVertexNormals()
  const model=new T.Mesh(geo,fabric);model.receiveShadow=true;body.add(model);pieces.push(model)
 }
 fabric.onBeforeCompile=s=>{
  s.uniforms.flight={value:body.userData.flight}
  s.uniforms.motion={value:state};s.uniforms.lean=lean
  s.vertexShader='uniform vec4 motion,flight;uniform float lean;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   transformed.z+=lean*smoothstep(.93,1.45,position.y);
   if(motion.w>.5)transformed.y-=lean*lean*smoothstep(.93,1.45,position.y);
   float low=clamp((1.05-position.y)*1.27,0.,1.);
   float swing=sin(motion.x-1.8*low);
   transformed.y-=.105*flight.y+.045*flight.z*sin(motion.x)*sin(motion.x);
   transformed.z+=(.11*flight.y+.078*flight.z+.055*flight.x)*smoothstep(.85,1.62,position.y);
   transformed.z-=low*(.29*flight.x+.082*flight.z);
   transformed.y+=low*low*flight.x*(.115+.12*flight.w+.046*swing);
   transformed.z-=low*(.032+.18*motion.y+.04*sin(motion.z*2.+position.x*13.+low*4.)+.095*motion.y*swing*position.x*3.);
   transformed.x+=low*low*(.028*sin(motion.z*1.7)+.057*swing*motion.y);
   transformed.y+=.019*low*motion.y*sin(motion.x*2.-low);
   transformed.y+=.006*sin(motion.z)*smoothstep(1.,1.46,position.y);
   transformed.z+=position.x*.064*sin(motion.x)*motion.y*smoothstep(1.,1.35,position.y);
  `)
 }
 return (gait,bend)=>{state.copy(gait);lean.value=bend;pieces[0].visible=gait.w===0}
}
