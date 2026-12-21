// Small objects built in local coordinates and batched with the city geometry.
const {PI,sin,cos}=Math,tau=PI*2
const gold=0xeda842,teal=0x036467,ink=0x111737,ivory=0xffedbc,wood=0x702916,light=0xffffaa,red=0xc32f2a
export function discoveries(city,group,use,put,lore){
 const pieces=[],spokes=[]
 const item=(name,height)=>{
  const [,,x,z]=lore.find(([n])=>n===name)
  const g=group(city,x,height,z);pieces.push(g);use(g);return g
 }
 const b=(...p)=>put('b',...p),o=(...p)=>put('o',...p),c=(...p)=>put('c',...p)
 const line=(x,y,X,Y,z,w,tint)=>b((x+X)/2,(y+Y)/2,z,w,Math.hypot(X-x,Y-y)+w*.41,w,tint,0,Math.atan2(x-X,Y-y))
 function star(x,y,z,r,col){
  for(let j=0;j<4;j++)o(x,y,z,r*.12,r*(j%2?.68:1),r*.11,col,0,j*PI/4)
 }
 const leaf=item('Peacock feather',.16)
 for(let i=0;i<6;i++){
  const t=i*2.4
  o(.29*sin(t),.015,.29*cos(t),.3,.03,.25,i%2?0x39793a:0x639838)
 }
 for(let i=0;i<9;i++)o(.32+.096*sin(i*.7),.14,.12+.096*cos(i*.7),.061,.157,.054,0xfa759f,i*.7,0,.67)
 const plume=group(leaf,0,.04,0);use(plume)
 line(0,0,0,1.38,0,.015,ivory)
 for(let i=0;i<33;i++)for(const side of [-1,1]){
  const u=i/32,w=.036+.196*sin(u*2.47),h=.14+i*.031
  line(0,h,side*w,h+.165+.087*u,0,.016,[0x018668,0x105671,0x38b791,0x08627e][i%4])
  line(side*w,h+.165+.087*u,side*(w+.015*sin(i)),h+.218+.112*u,-.001,.008,i%2?gold:0x288367)
 }
 for(const [i,tint] of [0x01585d,0x2aa573,0xf1ae37,0x0584ae,0x10124e].entries())
  o(0,1.148-i*.006,.018*i,.237-i*.035,.321-i*.055,.041,tint)
 o(-.027,1.14,.113,.016,.022,.008,light)

 const discBase=item('Chakra',1.5)
 for(let i=0;i<3;i++)c(0,.052+i*.1,0,.79-i*.11,.1,.79-i*.11,[ink,gold,teal][i])
 for(let i=0;i<16;i++){
  const a=i*PI/8
  o(.38*sin(a),.357,.38*cos(a),.092,.132,.22,i%2?gold:ivory,a,0,.43)
 }
 const disc=group(discBase,0,1.37,0);use(disc)
 for(let r of [.227,.291,.592,.697])put('r',0,0,0,r,r,.82,gold)
 for(let i=0;i<18;i++){
  const a=i*tau/18
  o(.43*sin(a),.43*cos(a),0,.042,.164,.047,gold,0,-a)
  o(.447*sin(a),.447*cos(a),.046,.019,.094,.018,teal,0,-a)
  o(.65*sin(a),.65*cos(a),0,.096,.081,.041,i%2?gold:0xffcb56,0,-a)
  put('k',.759*sin(a),.759*cos(a),0,.077,.196,.024,gold,0,-a-.47)
  o(.65*sin(a),.65*cos(a),.045,.022,.023,.015,i%3?red:light)
 }
 c(0,0,0,.225,.11,.225,teal,0,0,PI/2)
 star(0,0,.068,.202,gold);o(0,0,.093,.086,.086,.061,red)

 item('Gandiva',0).scale.x=.73
 b(0,.099,0,2.39,.198,.53,wood);b(0,.167,0,2.45,.041,.56,gold)
 for(let side of [-1,1]){
  const x=side*.746
  put('p',x,.187,0,.126,1.08,.126,teal)
  for(let z of [-.088,.088])o(x,1.26,z,.078,.14,.042,gold)
  for(let i=0;i<34;i++){
   const point=u=>[side*(.114+1.218*u),1.055+.241*sin(PI*u*1.49)+.091*sin(PI*u*3.51)]
   const [x,y]=point(i/34),[X,Y]=point((i+1)/34)
   line(x,y,X,Y,0,.069-i*.0011,i%5?wood:gold)
   line(x,y+.033,X,Y+.033,.034,.016,gold)
   if(i%5===2)o(x,y,.038,.031,.031,.021,teal)
   if(i===33){
    o(X,Y,0,.055,.079,.047,gold)
    line(X,Y,side*1.16,.64,0,.017,ivory)
   }
  }
 }
 line(-1.16,.64,1.16,.64,0,.017,ivory)
 for(let i=-7;i<=7;i++)c(.021*i,1.074,0,.069,.023,.069,i%2?ink:gold,0,PI/2)
 star(0,.11,.27,.108,gold)

 const table=item('Chakravyuha',0)
 table.scale.set(.8,.9,.8)
 put('p',0,0,0,.42,.95,.42,wood)
 c(0,.72,0,.44,.151,.44,teal)
 const map=group(table,0,.98,0);map.rotation.x=.38;use(map)
 c(0,0,0,1.21,.105,1.21,ink)
 for(const r of [1.196,1.129,.139])put('r',0,.06,0,r,r,.59,gold,0,0,PI/2)
 put('k',0,.168,0,.09,.227,.09,light)
 for(let i=0;i<7;i++){
  const rank=group(map);spokes.push(rank);use(rank)
  const r=.024*(9+6*i)
  for(let j=0;j<6;j++)for(let k=0;k<i+2;k++){
   const a=j*PI/3+.17+.78*k/(i+2),x=r*sin(a),z=r*cos(a)
   put('l',x,.11,z,.044,k?.057:.089,.044,i%2?red:0x11889f)
   put('l',x,k?.18:.218,z,.03,.03,.03,gold)
   if(!k)b(x,.218,z,.009,.24,.009,ivory)
  }
 }
 // A brass traveller crosses the same seven rings displayed in the pavilion.
 const token=group(map);use(token)
 c(0,0,0,.048,.035,.048,ivory)
 o(0,.058,0,.044,.063,.044,light)
 put('r',0,.025,0,.069,.069,.49,light,0,0,PI/2)
 const gate=group(map);use(gate)
 for(const side of [-1,1])o(side*.056,0,0,.014,.023,.03,ivory)
 const lectern=item('Manuscripts',1.5)
 b(0,.09,0,1.46,.18,.71,wood)
 for(let side of [-1,1])put('p',side*.46,.16,0,.193,.817,.181,gold)
 const book=group(lectern,0,1.04,0);book.rotation.x=.58;use(book)
 b(0,0,0,1.57,.12,.77,wood)
 for(let i=0;i<7;i++)b(0,.08+i*.026,0,1.39,.021,.532,i%2?0xd9a04a:ivory,.012*sin(i))
 for(const x of [-.51,.51]){
  b(x,.175,0,.058,.18,.551,red)
  o(x,.271,0,.061,.024,.053,gold)
 }
 for(let i=-3;i<=3;i++)for(let j=0;j<7;j++)b(.111*i,.251,.093+j*.017,.075+.028*sin(i*47+j),.004,.007,wood)
 for(let i=0;i<7;i++){
  const x=(i-3)*.116,z=-.092+.071*sin(i*1.43)
  for(let j=0;j<3;j++)b(x,.259,z,.012,.007,.083,ink,j*PI/3)
 }

 const observatory=group(city,13.5,1.5,-28.65);pieces.push(observatory);use(observatory)
 c(0,.063,0,1.36,.126,1.36,teal)
 put('p',0,.09,0,.34,.73,.34,gold)
 for(let side of [-1,1]){
  put('p',side*1.46,0,0,.2,3.72,.2,teal)
  o(side*1.46,3.79,0,.109,.23,.109,gold)
 }
 c(0,1.99,0,1.31,.13,1.31,ink,0,0,PI/2)
 for(let r of [.57,.83,1.158,1.314])put('r',0,1.99,.083,r,r,.44,gold)
 for(let i=0;i<48;i++){
  const a=i*tau/48
  o(1.23*sin(a),1.99+1.23*cos(a),.121,.017,i%4?.04:.069,.024,i%4?gold:light,0,-a)
 }
 for(let j=0;j<53;j++){
  const a=j*2.4,r=.94*Math.sqrt(j/53)
  o(r*sin(a),1.99+r*cos(a),.123,.011,.011,.011,light)
 }
 const chain=[[-.84,-.09],[-.58,.27],[-.21,.23],[.01,.47],[.16,.14],[.48,.34],[.61,-.12]]
 chain.forEach(([x,y],i)=>{
  if(i){
   const [X,Y]=chain[i-1];line(x,y+1.99,X,Y+1.99,.143,.012,gold)
  }
  star(x,y+1.99,.154,i===5?.131:.052,i===5?light:gold)
 })
 const seal=group(observatory,.48,2.33,.166);use(seal)
 put('r',0,0,0,.177,.177,.31,light)
 use(city)
 return {map,spokes,token,gate,update(camera,time,charted,playing){
  token.visible=playing
  if(!playing)gate.visible=false
  for(const g of pieces)g.visible=g.position.distanceToSquared(camera.position)<33**2
  plume.rotation.set(-.09,-.59+.21*sin(time*1.45),-.19+.06*sin(time))
  disc.rotation.z=time*.23;disc.position.y=1.37+.056*sin(time*1.88)
  if(!playing)spokes.forEach((g,i)=>g.rotation.y=time*(i%2?1:-1)*(.09-i*.007))
  seal.visible=charted
 }}
}

