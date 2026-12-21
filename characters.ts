import {twin} from './twins'
import {royalSilk,mantleSilk} from './royalSilk'
import {turns} from './formation'
import {gild} from './evening'
import * as T from 'three'
import {people as models,ranks as files} from './models'

const poses=[], troops=new Map(), costumes=new Map()
const gold=0xfabc4d
// Distant silhouettes use the same proportions as the detailed guard.
function silhouette(weapon='spear'){
 const coords=[],colors=[],indices=[]
 function profile(x,rows,sides=4){
  const first=coords.length/3
  rows.forEach(([height,width,depth,col,z=0,dx=0],j)=>{
   for(let i=0;i<sides;i++){
    const a=i*Math.PI*2/sides
    coords.push(x+dx+width*Math.sin(a),height,z+depth*Math.cos(a))
    colors.push(...new T.Color(col).toArray())
    const k=first+j*sides+i,l=first+j*sides+(i+1)%sides
    if(j)indices.push(k-sides,l-sides,l,l,k,k-sides)
   }
  })
 }
 const skin=0x9d5835,cloth=0x00ffff,pants=0xff0055
 for(let s of [-1,1]){
  const dz=-s*.139
  profile(s*.176,[[0,.064,.134,0x351d22,dz+.04],[.102,.061,.107,pants,dz],[.42,.084,.085,pants,.052+dz,-s*.031],[.76,.102,.105,pants,.031,-s*.07]],4)
  if(weapon==='bow')continue
  const hand=s>0?.312:-.162
  profile(s*.23,[[1.032,.055,.06,skin,.027],[1.28,.077,.072,cloth,.036],[1.362,.091,.09,gold,.023],[1.417,.039,.044,gold,.016]])
  profile(s*.23,[[1.036,.05,.047,skin,.04],[1.11,.057,.071,0x63301d,.171,(hand-s*.23)*.5],[1.17,.046,.073,skin,.293,hand-s*.23]])
 }
 profile(0,[[.61,.233,.164,cloth],[.94,.174,.133,cloth],[1,.17,.13,gold],[1.337,.224,.152,cloth],[1.418,.165,.107,gold],[1.45,.072,.07,skin]],6)
 profile(0,[[1.434,.052,.067,skin,.033],[1.54,.084,.109,skin,.042],[1.63,.092,.115,skin,.037],[1.66,.11,.126,gold,.043],[1.694,.118,.127,cloth,.043],[1.806,.014,.014,gold,.039]],5)
 if(weapon==='bow'){
  profile(.13,[[1.32,.083,.089,cloth,-.16],[1.46,.065,.065,skin,-.25,.13],[1.54,.046,.057,skin,.058]],3)
  profile(0,[[1.32,.088,.1,cloth,.15],[1.49,.066,.072,skin,.43],[1.76,.043,.064,skin,.69,.13]],3)
  profile(.13,[[1.02,.014,.014,gold,.81],[1.24,.027,.027,0x713119,.88],[1.76,.028,.028,gold,.69],[2.21,.026,.026,0x713119,.51],[2.39,.014,.014,gold,.24]],3)
  profile(.13,[[1.02,.006,.006,gold,.81],[1.54,.006,.006,gold,.057],[2.39,.006,.006,gold,.24]],3)
  profile(.13,[[1.54,.013,.013,0x582819,.05],[1.94,.014,.014,gold,.97]],3)
  profile(-.18,[[.87,.067,.067,0x53261c,.11],[1.46,.09,.09,gold,-.13,-.08],[1.77,.047,.047,cloth,-.29,-.15]],4)
 }else{
  if(weapon==='sword')profile(.314,[[1.08,.022,.022,0x582319,.28],[1.25,.06,.06,gold,.345,.05],[1.81,.056,.041,0xc1cbdb,.58,.37],[1.95,.003,.003,0xffefbd,.625,.44]],4)
  else profile(.314,[[.08,.019,.019,0x73391e,.298],[2.39,.019,.019,0xb88643,.298],[2.47,.052,.052,0xffebbc,.298],[2.74,.002,.002,0xffebbc,.298]],3)
  const sides=8
  const rows=[[.001,.506,gold],[.075,.465,gold],[.127,.449,0x281a1b],[.289,.407,0x281a1b],[.33,.386,gold]]
  const hub=coords.length/3
  rows.forEach(([radius,z,col],j)=>{
   for(let i=0;i<sides;i++){
    const a=i*2*Math.PI/sides
    coords.push(-.141+radius*Math.cos(a),1.146+radius*Math.sin(a),z)
    colors.push(...new T.Color(col).toArray())
    const k=hub+j*sides+i,l=hub+j*sides+(i+1)%sides
    if(j)indices.push(k-sides,k,l,l,l-sides,k-sides)
   }
  })
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals()
 return g
}
const silhouettes=new Map([['distant',silhouette()],['bow',silhouette('bow')],['sword',silhouette('sword')]])
function costume(name,tint,accent,unique=false){
 const id=[name,tint,accent].join('-')
 if(!unique&&costumes.has(id))return costumes.get(id)
 const geometry=(silhouettes.get(name)??(name.startsWith('File')?files:models).getObjectByName(name).geometry).clone()
 const color=geometry.getAttribute('color'),base=new T.Color(tint),border=new T.Color(accent)
 for(let i=0;i<color.count;i++){
  let r=color.getX(i),g=color.getY(i),b=color.getZ(i)
  if(name==='rank'){
   const y=geometry.attributes.position.getY(i),x=Math.abs(geometry.attributes.position.getX(i))
   const dye=y>1.72?new T.Color(gold):
    y>1.5||x>.228&&y<1.32?new T.Color(0x945436):y<.66?border:base
   color.setXYZ(i,dye.r,dye.g,dye.b)
   continue
  }
  let c=r<.03&&b>.06&&g>.06?base:g<.01&&r>.07&&b>.006?border:null
  if(c)color.setXYZ(i,c.r*Math.max(r,g),c.g*Math.max(r,g),c.b*Math.max(r,g))
 }
 if(!unique)costumes.set(id,geometry)
 return geometry
}
const sleeve=`
vec3 sleeveTo(vec3 p,vec3 base,vec3 shoulder,vec3 elbow,vec3 wrist,bool rowing){
 float y=p.y;
 vec3 restElbow=vec3(sign(p.x)*.257,1.151,-.018);
 float a=clamp((shoulder.y-y)/.274,0.,1.);
 vec3 sleeve=p-mix(shoulder,restElbow,a);
 vec3 bone=normalize(elbow-shoulder);
 vec3 tangent=normalize(cross(vec3(0.,0.,1.),bone));
 vec3 upper=mix(shoulder,elbow,a)+tangent*sleeve.x+cross(bone,tangent)*sleeve.z;
 upper=mix(upper,base,smoothstep(1.345,1.467,y));
 float u=clamp((1.151-y)/.253,0.,1.);
 vec3 centre=mix(restElbow,vec3(sign(p.x)*.262,.898,.075),u);
 vec3 axis=normalize(wrist-elbow);
 vec3 lateral=normalize(rowing?vec3(1.,0.,0.)-axis*axis.x:cross(vec3(0.,0.,1.),axis));
 vec3 radial=p-centre;
 vec3 lower=mix(elbow,wrist,u)+(lateral*radial.x+cross(axis,lateral)*radial.z)*smoothstep(.884,.915,y);
 return mix(lower,upper,smoothstep(1.102,1.195,y));
}`
const shader=`
varying float headLight;
uniform vec4 gait,flight;
uniform vec2 climbing,stirrup;
uniform float gesture,bend,reach,ceramic,grip,presentFlowers;
uniform float driver,reins;
uniform vec4 row;
uniform vec4 bowGrip;
uniform vec3 drawGrip;
uniform vec3 regard,carriage;
mat2 swing(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void articulate(inout vec3 p){
 float phase=gait.x,amount=gait.y,side=sign(p.x),x=abs(p.x),y=p.y;
 float step=sin(phase)*(2.*smoothstep(-.075,.075,p.x)-1.),flex=max(0.,cos(phase)*side);
 float arm=uv.x*(1.-smoothstep(1.29,1.47,y));
 float leg=(1.-smoothstep(.73,1.01,y))*(1.-arm);
 // Only the weapon hand holds a fixed pose. The free hand can greet the player.
 float hold=grip*max(side,0.)*arm;
 vec3 rest=p;
 float breath=sin(gait.z)*(1.-hold);
 headLight=smoothstep(1.51,1.59,y)*(1.-smoothstep(1.72,1.78,y));
 // The traveller uses a distance-driven stride. Blend the same joints into
 // a split-leg jump, then absorb the landing through both knees.
 float air=max(0.,flight.x),land=flight.y,run=flight.z,fall=flight.w;
 float lead=smoothstep(-.08,.08,p.x);
 amount*=1.-air;
 float knee=.89*flex*amount+1.18*gait.w+land*.98+air*(.91+.47*lead-.42*fall)+.36*run*flex;
 float hip=-.51*step*amount-.48*flex*amount-1.21*gait.w-.49*land
           -air*(.18+lead*.95-.33*fall)-run*(.17*step+.19*flex);
 vec2 q=p.yz;
 q=swing(knee*(1.-smoothstep(.43,.6,y)))*(q-vec2(.52,.03))+vec2(.52,.03);
 q=swing(hip)*(q-vec2(.94,.01))+vec2(.94,.01);
 // Counter the vertical arc on the planted foot.
 float contact=(1.-smoothstep(0.,.42,flex))*amount;
 q.x-=contact*(.127*step*step+.022*step)*amount;
 if(flight.x>=0.&&gait.w<.01){
  // Offset the ankle arc during stance so the sole stays flat on the ground.
  float plant=(1.-smoothstep(.0,.34,flex))*(1.-smoothstep(.065,.38,y))*(1.-air);
  float travel=asin(clamp(step,-1.,1.))*(.375*amount+.069*run);
  q=mix(q,vec2(y,p.z+travel),plant);
 }
 p.yz=mix(p.yz,q,leg);
 p.x+=side*(row.x>.01?.046:.29)*gait.w*leg;
 // The leg at the stirrup bears the weight. The other trails behind
 // the hips, sweeps over the cantle, then folds against the far flank.
 if(stirrup.x!=0.&&leg>0.){
  float t=stirrup.y;
  if(side==stirrup.x){
   float arc=smoothstep(.36,.65,t);
   float fold=smoothstep(.73,.945,t);
   vec3 foot=rest-vec3(side*.107,.94,.01);
   foot.yz=swing(1.75*arc)*foot.yz;
   foot.xz=swing(side*.86*(smoothstep(.57,.76,t)-fold))*foot.xz;
   foot.x-=side*.24*sin(3.14159*smoothstep(.22,.64,t))*smoothstep(.0,.7,.94-y);
   foot+=vec3(side*.107,.94,.01);
   p=mix(p,foot,leg*(1.-fold));
  }else{
   float plant=smoothstep(.19,.36,t)*(1.-smoothstep(.44,.8,t));
   p.x+=stirrup.x*.39*plant*leg;
   p.y+=.22*plant*leg*(1.-smoothstep(.34,.76,y));
  }
 }
 // Fold the elbow first to clear the counter, extend above the rim and reverse.
 float inspect=ceramic*max(side,0.);
 float quiet=breath*(1.-inspect*reach);
 float lift=.86*inspect*sin(3.141593*reach);
 bool strolling=carriage.z>0.;
 float elbow=.5*air+.24*run+.25*land;
 elbow+=strolling?carriage.x+carriage.y*side+.065*amount*cos(phase):.29+.095*side+.34*amount;
 q=swing(-(lift+regard.z*max(-side,0.)+elbow+gesture*(.95+.2*quiet)*max(side,0.)+.83*min(driver,1.)+.71*gait.w+.08*quiet)*(1.-smoothstep(1.08,1.24,y)))*(p.yz-vec2(1.15,0.))+vec2(1.15,0.);
 q=swing(air*(.66*side-.27+.26*fall)+land*.31+run*.22*step+(strolling?carriage.z:.54)*step*amount+.082*quiet-1.048*inspect*reach+(strolling?.12:.078*side)-.47*gait.w-.22*min(driver,1.))*(q-vec2(1.43,.02))+vec2(1.43,.02);
 p.yz=mix(p.yz,q,arm);

 p.x+=arm*side*(.185*air+.08*land)*(1.-smoothstep(.88,1.41,y));
 p.x+=arm*side*((strolling?.041:.025)+.016*sin(gait.z+side)*(1.-hold))*(1.-smoothstep(.87,1.4,y));
 p.x+=smoothstep(.06,.91,y)*(.032*amount*cos(phase)+.014*(1.-amount)*sin(gait.z*.55)*(1.-hold));
 p.y+=p.x*(.093*amount*cos(phase)+.034*breath)*smoothstep(.86,1.42,y);
 float neck=smoothstep(1.51,1.593,y);
 p.xz=swing(.058*step*side*amount*smoothstep(.98,1.38,y)+(.047*breath-regard.x)*neck)*p.xz;
 p.yz=swing(regard.y*neck)*(p.yz-vec2(1.53,.018))+vec2(1.53,.018);
 p.y+=.006*breath*smoothstep(1.,1.46,y);
 p.y-=(.105*land+.045*run*step*step)*smoothstep(.09,.86,y);
 p.z+=(.11*land+.078*run+.055*air)*smoothstep(.85,1.62,y);
 if(row.x>.01||reins>.5||stirrup.x!=0.){
  // The two grips mirror one another. Bend the elbow out and down on the
  // perpendicular bisector of the shoulder-to-wrist segment.
  p.z+=row.w*smoothstep(.93,1.45,y);
  // Shorten the vertical projection as the rider folds over the saddle.
  float dip=(reins>.5||stirrup.x!=0.)?row.w*row.w:0.;
  p.y-=dip*smoothstep(.93,1.45,y);
  p.z+=dip*1.3*smoothstep(1.43,1.77,y);
  if((row.x>.01||reins>.5)&&uv.x>.5&&y<1.48){
   vec3 shoulder=vec3(side*.21,1.425-dip,.02+row.w);
   vec3 wrist=reins>.5?vec3(side*.257,1.218,.484):vec3(side*row.x,row.yz);
   vec3 armLine=wrist-shoulder;
   vec3 pole=vec3(side*.39,-1.,-.38);
   vec3 outward=normalize(pole-armLine*dot(pole,armLine)/dot(armLine,armLine));
   vec3 elbow=(wrist+shoulder)*.5+outward*sqrt(max(.001,.0784-.25*dot(armLine,armLine)));
   p=sleeveTo(rest,p,shoulder,elbow,wrist,true);
  }
 }
 if(driver>1.5){
  // The free panels hang across both legs in the charioteer's stance.
  float stance=uv.y>6.5?(uv.y>7.5?-1.:1.):side;
  p.z+=.116*smoothstep(.77,1.47,y)+stance*.127*leg*(1.-smoothstep(.16,.86,y));
  if(arm>.5){
   vec3 gripPoint=vec3(side*.238,1.216+side*.05,.388);
   float a=clamp((.843-y)*24.,-.91,3.55);
   vec3 fist=gripPoint+vec3(side*.038*cos(a),.039*sin(a),.78*(rest.z-.096));
   p=mix(p,fist,1.-smoothstep(.822,.939,y));
  }
 }
 if(uv.y>6.5){
  float hem=1.-smoothstep(.28,1.02,y);
  float wind=sin(gait.z*1.64+3.8*y+6.*p.x);
  p.x+=hem*.018*wind;
  p.z+=hem*(uv.y>7.5?-.032:.009)*(1.+.68*wind);
 }
 if(hold>0.&&y<.925){
  // Wrap the finger arc around a vertical grip while the thumb stays opposed.
  float a=clamp((.836-y)*20.,-.74,3.19);
  float radius=clamp(rest.x-.221,.027,.051);
  vec3 grasp=vec3(.248+radius*cos(a),.925+.81*(rest.z-.099),.258+radius*sin(a));
  p=mix(p,grasp,hold*(1.-smoothstep(.81,.922,y)));
 }
 if(bowGrip.w>0.&&uv.x>.5&&y<1.48){
  float lean=stirrup.x!=0.?row.w:0.;
  vec3 shoulder=vec3(side*.21,1.425-lean*lean,.02+lean);
  vec3 wrist=side>0.?bowGrip.xyz:drawGrip;
  vec3 line=wrist-shoulder;
  vec3 pole=side>0.?vec3(.6,-1.,0.):vec3(-1.,.15,-.45);
  vec3 normal=normalize(pole-line*dot(pole,line)/max(.001,dot(line,line)));
  vec3 elbow=.5*(wrist+shoulder)+normal*sqrt(max(.002,.082-.25*dot(line,line)));
  // The sleeve is authored around the upright shoulder. Let its upper
  // edge follow the lean without translating the wrist off the pommel.
  vec3 posed=sleeveTo(rest,p,vec3(side*.21,1.425,.02),elbow,wrist,true);
  posed.yz+=vec2(-lean*lean,lean)*smoothstep(1.151,1.345,y)*(1.-smoothstep(1.345,1.467,y));
  if(y<.9){
   float a=clamp((.836-y)*20.,-.74,3.19);
   vec3 fingers=wrist+vec3(side*.038*cos(a),.81*(rest.z-.099),.038*sin(a));
   posed=mix(posed,fingers,1.-smoothstep(.81,.9,y));
  }
  p=mix(p,posed,bowGrip.w);
 }
 if(bend>0.){
  // Keep the sole vertices stationary as the shopper follows the hand with their gaze.
  float hand=reach*arm*max(side,0.)*(1.-ceramic);
  p.yz=mix(p.yz,swing(-.69)*(p.yz-vec2(1.42,.02))+vec2(1.42,.02),hand);
  p.xz=swing(.16*reach*smoothstep(.92,1.44,y))*p.xz;
  p.yz=mix(p.yz,swing(.21*reach)*(p.yz-vec2(1.53,0.))+vec2(1.53,0.),smoothstep(1.49,1.6,y));
  float strain=smoothstep(.43,.9,bend);
  vec2 hip=vec2(.9,.01);
  p.yz=mix(p.yz,swing(bend)*(p.yz-hip)+hip,max(arm,smoothstep(.68,1.,y)));
  vec2 shoulder=swing(bend)*vec2(.51,.02)+hip;
  p.yz=mix(p.yz,swing(-1.38*strain)*(p.yz-shoulder)+shoulder,arm);
  p.y-=.244*strain*smoothstep(.02,.86,y);
  p.z+=.13*strain*sin(3.14*smoothstep(.0,.92,y))*(1.-arm);
  p.x+=side*.107*strain*leg*(1.-smoothstep(.32,.84,y));
  // Wheel grip
 }
 if(climbing.x>0.){
  float stroke=sin(climbing.y)*side;
  vec2 hand=swing(-.83+.42*stroke)*(rest.yz-vec2(1.15,0.))+vec2(1.15,0.);
  hand=mix(hand,rest.yz,smoothstep(1.09,1.22,y));
  hand=swing(-1.39+.27*stroke)*(hand-vec2(1.43,.02))+vec2(1.43,.02);
  p.yz=mix(p.yz,hand,arm*climbing.x);
  float lift=.6+.51*stroke;
  vec2 legPose=swing(1.37*lift*(1.-smoothstep(.43,.6,y)))*(rest.yz-vec2(.52,.03))+vec2(.52,.03);
  legPose=swing(-lift)*(legPose-vec2(.94,.01))+vec2(.94,.01);
  p.yz=mix(p.yz,legPose,leg*climbing.x);
 }
 if(presentFlowers>0.&&side>0.&&arm>.0){
  vec2 q=swing(-1.29)*(rest.yz-vec2(1.15,0.))+vec2(1.15,0.);
  q=mix(q,rest.yz,smoothstep(1.09,1.22,y));
  q=swing(-.69)*(q-vec2(1.425,.02))+vec2(1.425,.02);
  p=mix(p,vec3(rest.x,q),arm*presentFlowers);
 }
}`
// Deform the original relaxed sleeves around two joints. The modeled hands
// sit at the supplied wrist anchors, including during a lifted drum stroke.
const perform=`
uniform vec3 leftWrist,rightWrist;
uniform float windPlayer;
varying float headLight;
void articulate(inout vec3 p){
 float s=sign(p.x),y=p.y;
 headLight=smoothstep(1.51,1.59,y)*(1.-smoothstep(1.72,1.78,y));
 if(uv.x<.5||y>1.48)return;
 vec3 shoulder=vec3(s*.21,1.425,.02);
 vec3 wrist=s>0.?rightWrist:leftWrist;
 vec3 elbow=mix(vec3(s*.333,1.194,.047),s>0.?vec3(.411,1.277,.154):vec3(-.107,1.273,.224),windPlayer);
 p=sleeveTo(p,p,shoulder,elbow,wrist,false);
}`
function brother(name,tint){
 const strong=name==='bhima'
 const g=costume('prince',tint,strong?0x47231c:0xf4c465,true)
 const {position:p,color}=g.attributes
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),u=Math.abs(x),y=p.getY(i),z=p.getZ(i)
  if(y<1.53){
   // Bronze cuirass under Bhima's dark leather baldric.
   if(strong&&y>1.074&&y<1.509&&u<.231&&color.getX(i)>.16&&color.getY(i)<.044)
    color.setXYZ(i,.19,.067,.021)
   continue
  }
  if(strong){
   if(y>1.776){
    p.setY(i,1.776+(y-1.776)*.39)
    if(z<0)p.setZ(i,z*.72)
   }
   if(z<.012&&y<1.69)p.setY(i,1.69-(1.69-y)*.53)
   if(z>.052&&y<1.654){
    const chin=1-T.MathUtils.smoothstep(y,1.6,1.654)
    p.setX(i,x*(1+.122*chin))
    p.setY(i,y-.019*chin)
    const beard=y<1.597+.043*Math.min(1,(u/.069)**2)&&z>.076
    const moustache=u<.046&&Math.abs(y-1.617+.012*(u/.043)**2)<.007&&z>.127
    if(beard||moustache)
     color.setXYZ(i,.024,.011,.008)
   }
  }else{
   if(y>1.754&&u>.074&&z<.02)p.setY(i,1.754+(y-1.754)*.14)
   else if(y>1.773&&z<.021){
    p.setX(i,x*.82)
    p.setY(i,y+(y-1.773)*.26)
   }
   if(y<1.655&&z>.069){
    p.setX(i,x*(.936+.064*T.MathUtils.smoothstep(y,1.59,1.655)))
    if(y<1.599+.038*Math.min(1,(u/.064)**2)&&u<.074&&color.getX(i)<.26){
     const f=.64+.36*T.MathUtils.smoothstep(y,1.553,1.62)
     color.setXYZ(i,.408*f,.113*f,.043*f)
    }
   }
  }
 }
 return g
}
function royalFigure(tint){
 const g=costume('prince',tint,0x155e61,true)
 const {uv,position:p,color}=g.attributes
 const keep=[]
 for(const i of g.index.array)if(uv.getY(i)!==2)keep.push(i)
 g.setIndex(keep)
 // Broader chin, slightly longer nose and a cropped beard with silver temples.
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),u=Math.abs(x)
  if(z<.02&&y>1.716)p.setY(i,1.716+(y-1.716)*.18)
  if(y<1.54||y>1.72||z<.02)continue
  const jaw=1-T.MathUtils.smoothstep(y,1.59,1.676)
  p.setX(i,x*(1+.092*jaw))
  if(z>.148&&u<.017&&y<1.68&&y>1.632)p.setZ(i,z+(z-.148)*.28)
  if(z<.097&&u>.066&&color.getX(i)<.055&&y>1.63)
   color.setXYZ(i,.095,.064,.052)
  if(z>.078&&y<1.6+.032*Math.min(1,(u/.062)**2)&&color.getX(i)<.65)
   color.setXYZ(i,.032,.016,.012)
 }
 return g
}
export function actor(parent,x,y,z,name,tint,accent,scale=1,angle=0,unique=false){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.68,side:T.DoubleSide})
 if(name==='queen')mat.map=royalSilk()
 const gait=new T.Vector4(),row=new T.Vector4(0,0,0,0)
 mat.onBeforeCompile=s=>{
  gild(s)
  s.uniforms.gait={value:gait}
  s.uniforms.stirrup={value:body.userData.stirrup||new T.Vector2()}
  s.uniforms.climbing={value:body.userData.climbing||new T.Vector2()}
  s.uniforms.flight={value:body.userData.flight||new T.Vector4(-1,0,0,0)}
  s.uniforms.carriage={value:body.userData.carriage||new T.Vector3()}
  s.uniforms.regard={value:body.userData.regard}
  s.uniforms.row={value:row}
  s.fragmentShader='varying float headLight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 portrait=normalize(vec3(-.52,.57,.74));
    float fill=.105+.44*max(0.,dot(normal,portrait));
    outgoingLight+=headLight*diffuseColor.rgb*fill;
    float edge=1.-abs(dot(normal,normalize(vViewPosition)));
    outgoingLight+=twilight*(diffuseColor.rgb*.18+vec3(.36,.43,.64)*edge*edge*edge*.68);
    #include <opaque_fragment>
  `)
  s.uniforms.presentFlowers={get value(){return body.userData.gift||0}}
  s.uniforms.grip={value:body.userData.grip?1:0}
  s.uniforms.ceramic={value:body.userData.ceramic?1:0}
  s.uniforms.reach={get value(){return body.userData.reach||0}}
  s.uniforms.bend={get value(){return body.userData.bend||0}}
  s.uniforms.bowGrip={value:body.userData.bowGrip||new T.Vector4(0,0,0,0)}
  s.uniforms.drawGrip={value:body.userData.drawGrip||new T.Vector3()}
  s.uniforms.gesture={get value(){return body.userData.gesture}}
  s.uniforms.reins={get value(){return body.userData.reinGrip?.visible?1:0}}
  s.uniforms.driver={value:Number(body.userData.driver||0)}
  const duo=body.userData.duo
  if(duo){
   s.uniforms.leftWrist={value:duo.hands[0].position}
   s.uniforms.rightWrist={value:duo.hands[1].position}
   s.uniforms.windPlayer={value:duo.flute?1:0}
  }
  s.vertexShader=sleeve+(duo?perform:shader)+'\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\narticulate(transformed);')
 }
 const twins=name==='nakula'||name==='sahadeva'
 const figure=twins?costume('vendor',name==='nakula'?0x15644b:0x454288,0xdca153,true):
  name==='king'?royalFigure(tint):
  name==='bhima'||name==='arjuna'?brother(name,tint):costume(name,tint,accent,unique)
 const body=new T.Mesh(figure,mat)
 if(name==='king'||twins){
  const {cloth,map}=twins?twin(body,name==='nakula'):{cloth:models.getObjectByName('Rajavastra').geometry,map:mantleSilk()}
  const silk=mat.clone()
  silk.map=map
  silk.onBeforeCompile=mat.onBeforeCompile
  silk.customProgramCacheKey=()=>'actor'
  const mantle=new T.Mesh(cloth,silk)
  mantle.castShadow=mantle.receiveShadow=true
  body.add(mantle)
 }
 mat.customProgramCacheKey=()=>body.userData.duo?"perform":"actor"
 body.userData.regard=new T.Vector3()
 body.userData.gesture=Math.abs(x)>4&&['vendor','elder','sari'].includes(name)?.46+(poses.length%3)*.45:0
 body.position.set(x,y,z);body.scale.setScalar(scale);body.rotation.y=angle
 body.castShadow=body.receiveShadow=true;parent.add(body)
 poses.push({body,gait,row,seed:poses.length*2.39})
 return body
}
// Cloth, border, height, build, elbow bend, asymmetry and arm swing.
const shoppers:[string,number,number,number,number,number,number,number][]=[
 ['vendor',0x793233,0xe79430,1.03,1.07,.17,.12,.46],
 ['sari',0x084958,0xb52953,.93,.97,.29,-.13,.32],
 ['vendor',0xe4bd81,0x0a6565,1.06,.90,.11,.05,.57],
 ['elder',0x345767,0xf0c987,.96,1.12,.36,.18,.29],
 ['sari',0xa92c24,0xe78020,1.01,1.04,.23,.08,.4],
 ['sari',0xb75476,0x343365,.94,.92,.16,-.08,.47],
 ['sari',0xd18836,0x067962,.98,1.09,.32,.16,.33],
 ['vendor',0x3d2a5e,0xc43825,.99,.95,.22,-.11,.51],
 ['elder',0x9c4824,0xe6cd90,1.02,1.03,.28,-.14,.36]
]
export function shopper(parent,i){
 const [role,tint,accent,height,width,bend,offset,swing]=shoppers[i]
 const body=actor(parent,0,0,0,role,tint,accent,height,0,true)
 body.scale.x*=width
 body.scale.z*=width
 body.userData.carriage=new T.Vector3(bend,offset,swing)
 // The skin and accessories share a gait. Only this walker gets the altered
 // hem and relaxed hands, even if a stall keeper wears the same dyes.
 const g=body.geometry,uv=g.attributes.uv,p=g.attributes.position
 const indices=[]
 const hem=[.09,0,0,-.25,0,0,0,0,-.4][i]
 for(let k=0;k<g.index.count;k+=3){
  const part=Math.round(uv.getY(g.index.getX(k)))
  if(part===1||part===2&&(role==='sari'||i===2||i===8)||part===3&&(i===2||i===7))continue
  indices.push(g.index.getX(k),g.index.getX(k+1),g.index.getX(k+2))
 }
 g.setIndex(indices)
 for(let n=0;n<p.count;n++){
  const x=p.getX(n),y=p.getY(n),z=p.getZ(n),side=Math.sign(x)
  if(uv.getY(n)===4){
   const fit=.85+.15*T.MathUtils.smoothstep(y,.8,.995)
   p.setXYZ(n,x*fit,y,z*fit)
  }
  if(uv.getY(n)===3){
   p.setY(n,y+(1-y)*hem)
  }
  const joint=role==='sari'?.936:.895
  if(uv.getX(n)<.5||y>joint)continue
  // Bend the finger tips inward progressively from the knuckles, then
  // relax the wrist so the hand trails the forearm.
  const length=Math.max(0,joint-.099-y),curve=role==='sari'?17:14,u=length*curve
  const wrist=.45*T.MathUtils.smoothstep(joint-y,0,.064)
  const dx=Math.abs(x)-.254
  const dy=y-joint+length-Math.sin(u)/curve
  const dz=(z-.075)*(1-.27*T.MathUtils.smoothstep(joint-y,0,.134))
  p.setXYZ(n,side*(.26+dx*.82-(1-Math.cos(u))/curve),joint+dy*Math.cos(wrist)-dz*Math.sin(wrist),.075+dy*Math.sin(wrist)+dz*Math.cos(wrist))
 }
 g.computeVertexNormals()
 const wrap=new T.Mesh(costume('Drape'+i,tint,accent),body.material)
 wrap.castShadow=wrap.receiveShadow=true
 body.add(wrap)
}
// The vision has already taken its posed copy. Both physical appearances
// share the new costume and use their own actor material for gestures and reins.
export function dressKrishna(...actors){
 const g=costume('youth',0x33326b,0x982430)
 const idx=g.index.array,uv=g.attributes.uv,keep=[]
 for(let i=0;i<idx.length;i+=3){
  if(uv.getY(idx[i])===6&&uv.getY(idx[i+1])===6&&uv.getY(idx[i+2])===6)continue
  keep.push(idx[i],idx[i+1],idx[i+2])
 }
 g.setIndex(keep)
 const p=g.attributes.position
 for(let i=0;i<p.count;i++){
  if(uv.getY(i)===5&&p.getY(i)>1.748)
   p.setY(i,1.748+.23*(p.getY(i)-1.748))
 }
 for(const body of actors){
  body.geometry=g
  const garment=new T.Mesh(models.getObjectByName('Vaijayanti').geometry,body.material)
  garment.castShadow=garment.receiveShadow=true
  body.add(garment)
 }
}
export function fitReins(body){
 const hands=new T.Mesh(models.getObjectByName('ReinGrip').geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:.68,side:T.DoubleSide}))
 hands.visible=false;hands.castShadow=hands.receiveShadow=true
 body.userData.reinGrip=hands
 body.add(hands)
}
export function infantry(parent,x,z,angle,tint,weapon=-1){
 if(!troops.has(parent))troops.set(parent,new Map())
 const groups=troops.get(parent)
 if(!groups.has(tint))groups.set(tint,{points:[],layers:null})
 const seed=Math.sin(32*x+81*z)*357.91
 let matrix=new T.Matrix4().makeRotationY(angle+.14*Math.sin(seed))
 matrix.scale(new T.Vector3(1+.094*Math.cos(seed),1+.054*Math.sin(5*seed),1))
 matrix.setPosition(x,0,z)
 groups.get(tint).points.push({x,z,matrix,pose:weapon<0?Math.floor(Math.abs(seed)*13)%3:3+weapon})
}
const eye=new T.Vector3(),steel=new T.MeshStandardMaterial({vertexColors:true,roughness:.63,side:T.DoubleSide})
// Resolve contacts in each rotating formation's local coordinates.
export function separateRanks(position,formation){
 for(const [parent,groups] of troops){
  if(formation!==(parent.parent.name==='formation'))continue
  const c=Math.cos(parent.rotation.y),s=Math.sin(parent.rotation.y)
  let px=position.x*c-position.z*s,pz=position.z*c+position.x*s
  for(const {points} of groups.values())for(const {x,z} of points){
   const dx=px-x,dz=pz-z,d2=dx*dx+dz*dz
   if(d2>=.38)continue
   const len=Math.sqrt(d2)
   if(len<.001){pz+=.62;continue}
   px+=dx*(.62/len-1);pz+=dz*(.62/len-1)
  }
  position.x=px*c+pz*s;position.z=pz*c-px*s
 }
}
// Ground the two planted feet even when shadow maps are disabled. Both marks
// live on one instanced plane and follow the parent rank as it turns.
const feet=new T.PlaneGeometry(1.17,1.22).rotateX(-Math.PI/2)
const stamp=document.createElement('canvas')
stamp.width=stamp.height=64
const brush=stamp.getContext('2d')!
for(const [x,y,r,a] of [[32,32,32,.36],[21,23,13,.83],[43,40,13,.83]]){
 const wash=brush.createRadialGradient(x,y,0,x,y,r)
 wash.addColorStop(0,'rgba(15,8,11,'+a+')');wash.addColorStop(1,'rgba(15,8,11,0)')
 brush.fillStyle=wash;brush.fillRect(0,0,64,64)
}
const soot=new T.MeshBasicMaterial({map:new T.CanvasTexture(stamp),transparent:true,depthWrite:false})
const guardPose=`
  vec3 transformed=position;
  vec2 loc=instanceMatrix[3].xz;
  float variant=sin(dot(loc,vec2(32.,81.))*3.6);
  float h=smoothstep(1.472,1.59,position.y);
  float a=.21*variant*h;
  if(abs(position.x)<.2&&position.z<.24)transformed.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*transformed.xz;
  if(abs(position.x)<.2&&position.z<.24)transformed.x*=1.+.055*h*variant;
  vColor.rgb*=1.+variant*.14;
`
const guardMaterial=steel.clone()
guardMaterial.onBeforeCompile=s=>{
 s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',guardPose)
}
// Local +X follows increasing bearing. During stance, cancel the distance
// travelled by the arc. The other foot recovers along a smooth raised curve.
const stepShader=`
uniform float turns[7];
vec2 tread(float phase,float stride){
 float t=fract(phase);
 float u=max(0.,(t-.42)/.58);
 float lift=4.*u*(1.-u);
 return vec2(stride*(.21-t+u*u*(3.-2.*u)),lift*lift);
}
void march(out vec2 left,out vec2 right,out vec2 tangent){
 vec2 loc=instanceMatrix[3].xz;
 float r=length(loc);
 int file=int(floor((r-6.)/6.));
 float stride=.60+.26*smoothstep(8.,44.,r);
 float phase=turns[file]*r/stride+fract(dot(loc,vec2(2.31,3.97)));
 left=tread(phase,stride);
 right=tread(phase+.5,stride);
 vec2 axis=vec2(loc.y,-loc.x)/r;
 vec2 x=instanceMatrix[0].xz;
 tangent=vec2(dot(axis,x)/dot(x,x),dot(axis,instanceMatrix[2].xz));
}
`
const guardStep=`
 vec2 l,r,axis;
 march(l,r,axis);
 float weight=r.y-l.y;
 float side=sign(position.x);
 float y=position.y;
 vec2 foot=side>0.?r:l;
 // Keep the shaft, hands and shield rigid. Flex below the coat hem.
 float leg=position.z>.15&&position.x>.24?0.:1.-smoothstep(.105,.61,y);
 float knee=smoothstep(.12,.33,y)*(1.-smoothstep(.33,.61,y));
 float hip=1.-smoothstep(.61,1.07,y);
 transformed.xz+=axis*leg*foot.x;
 transformed.x+=leg*side*.033-weight*mix(.014,.05,hip)*(1.-leg);
 transformed.y+=(.085*foot.y-.015)*leg+(.012+.015*hip)*abs(weight)*(1.-leg);
 if(leg>0.)transformed.z+=.078*foot.y*knee;
`
const marching=steel.clone()
marching.onBeforeCompile=s=>{
 s.uniforms.turns={value:turns}
 s.vertexShader=stepShader+s.vertexShader.replace('#include <begin_vertex>',guardPose+guardStep)
}
const marchingDepth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
marchingDepth.onBeforeCompile=s=>{
 s.uniforms.turns={value:turns}
 s.vertexShader=stepShader+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+guardStep)
}
// Two moving sole shadows and a broad ambient shadow share one quad.
const movingFeet=new T.PlaneGeometry(1.66,1.28).rotateX(-Math.PI/2)
const movingSoot=new T.MeshBasicMaterial({color:0x1b0a0b,transparent:true,depthWrite:false})
movingSoot.onBeforeCompile=s=>{
 s.uniforms.turns={value:turns}
 const vary='varying vec2 footL,footR,soleLift,groundPos;\n'
 s.vertexShader=vary+stepShader+s.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  vec2 l,r,axis;
  march(l,r,axis);
  groundPos=position.xz;
  footL=groundPos-vec2(-.225,.175)-axis*l.x;
  footR=groundPos-vec2(.225,-.11)-axis*r.x;
  soleLift=vec2(l.y,r.y);
 `)
 s.fragmentShader=vary+s.fragmentShader.replace('#include <color_fragment>',`
  vec2 a=footL*vec2(5.7,3.8),b=footR*vec2(5.7,3.8);
  vec2 contact=max(vec2(0.),1.-vec2(dot(a,a),dot(b,b)));
  diffuseColor.a=min(.86,.36*max(0.,1.-dot(groundPos,groundPos)*2.7)+dot(contact*contact,.78-.57*soleLift));
 `)
}
// Rank positions are local to each revolving arc. Test a whole soldier, including
// the spear, against the camera in that space before filling the instance buffers.
const clip=new T.Matrix4(),visible=new T.Frustum(),soldier=new T.Sphere(new T.Vector3(),1.72)
export function animatePeople(camera,hero,walkers,time,pace,mounted,battle,formation,phase,stroke){
 for(const {body,gait,seed,row} of poses){
  let player=body.parent===hero,walking=walkers.includes(body.parent)
  if(body.userData.rider){
   const near=body.position.distanceToSquared(camera.position)<400
   body.geometry=costume(near?'guard':'rank',0xb32e22,0x652330)
   body.castShadow=near
  }
  if(player){row.copy(stroke);body.userData.reinGrip.visible=mounted>.85&&stroke.x===0}
  const amount=player?mounted?0:pace:body.userData.pace??body.parent.userData.pace??0
  gait.set(player?phase:time*6.4+seed,amount,battle?0:time*1.62+seed,player?mounted:body.userData.rider||body.userData.reinGrip?.visible?1:0)
  if(walking)body.parent.userData.step=.465*amount*Math.sin(gait.x)
  body.userData.drape?.(gait,row.w)
 }
 if(!battle)return
 camera.updateMatrixWorld()
 for(const [parent,groups] of troops){
  if(formation!==(parent.parent.name==='formation'))continue
  parent.worldToLocal(eye.copy(camera.position))
  clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(parent.matrixWorld)
  visible.setFromProjectionMatrix(clip)
  for(const [tint,unit] of groups){
   if(!unit.layers){
    // The rings use only the original marching spearmen. The two archer
    // poses share one distant silhouette, as do the three shield guards.
    const layers=[]
    function batch(name,count,material,shadow=false){
     const geometry=name?costume(name,tint,tint===0x086374||tint===0x042b4d?0x172039:0x55212a):formation?movingFeet:feet
     const layer=new T.InstancedMesh(geometry,material,count)
     layer.frustumCulled=false;layer.castShadow=shadow;layer.receiveShadow=!!name
     if(formation&&shadow)layer.customDepthMaterial=marchingDepth
     parent.add(layer);layers.push(layer)
     return layer
    }
    const far=new Map()
    const counts=Array(formation?3:6).fill(0)
    for(const point of unit.points)counts[point.pose]++
    unit.lods=counts.map((count,pose)=>{
     const silhouette=pose<3?'distant':pose===5?'sword':'bow'
     if(!far.has(silhouette))far.set(silhouette,batch(silhouette,unit.points.length,steel))
     const material=pose<3?(formation?marching:guardMaterial):steel
     return {near:batch('File'+pose,count,material,true),mid:batch('FileMid'+pose,count,material),far:far.get(silhouette)}
    })
    unit.stamp=batch(null,unit.points.length,formation?movingSoot:soot)
    unit.stamp.position.y=.001
    unit.layers=layers
   }
   const layers=unit.layers
   layers.forEach(l=>l.count=0)
   for(let {x,z,matrix,pose} of unit.points){
    const d=(eye.x-x)**2+(eye.z-z)**2+eye.y**2
    if(d<.28)continue
    // Keep nearby shadow casters even when just behind the lens.
    soldier.center.set(x,1.43,z)
    if(d>=16&&!visible.intersectsSphere(soldier))continue
    if(d<270)unit.stamp.setMatrixAt(unit.stamp.count++,matrix)
    const lod=unit.lods[pose]
    const layer=d<(pose<3?16:30)?lod.near:d<(pose<3?256:441)?lod.mid:lod.far
    layer.setMatrixAt(layer.count++,matrix)
   }
   for(const layer of layers)if(layer.count)layer.instanceMatrix.needsUpdate=true
  }
 }
}
