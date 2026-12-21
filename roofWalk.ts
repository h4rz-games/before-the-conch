// The market galleries have a street underneath. Their deck height must
// never participate in street routing or ground-level horse collision.
export const deck=8.35,net=5.93,nearLip=23.8,farLip=21.6,axis=17.55
export const gap=(z:number)=>z<nearLip&&z>farLip
export const aboard=(x:number,z:number)=>x>=15.98&&x<=19.12&&z>=13.53&&z<=30.03
export function galleriesAboveMarket(put,walls,city,group,use){
 const gold=0xe4a246,teal=0x075963,cream=0xffdfaa,red=0xb12b21,wood=0x854322
 const box=(x,y,z,w,h,d,color)=>put('b',x,y,z,w,h,d,color)
 const rod=(x,y,z,r,h,color)=>put('c',x,y,z,r,h,r,color)
 for(const [left,start,end] of [[15.53,nearLip,30.49],[12.24,13.08,farLip]]){
  const right=19.57,mid=(start+end)/2,x=(left+right)/2,w=right-left,len=end-start
  box(x,deck-.31,mid,w,.5,len,wood)
  for(let i=0;i<22;i++)box(x,deck-.06,start+(i+.5)*len/22,w,.12,len/22-.008,i%3?cream:0xebb789)
  for(const y of [deck-.56,deck-.22]){
   box(x,y,mid,w+.22,.068,len+.14,gold)
   box(x,y-.08,mid,w+.12,.086,len+.06,teal)
  }
  for(const X of [left+.17,right-.17]){
   for(const Z of [start+.34,end-.34]){
    const counter=X<15,base=counter?3:0
    if(!counter&&Z<30)walls.push([X,Z,.47,.47])
    put('shaft',X,base,Z,.278,deck-base-.49,.278,wood)
    for(const h of [.33,deck-1.52,deck-.82])if(h>base)rod(X,h,Z,.308,.092,gold)
    for(const s of [-1,1])put('wood',X,deck-1.16,Z+.51*s,.175,1.56,.16,wood,0,0,s*.92)
   }
  }
  for(const s of [-1,1]){
   const X=axis+s*1.89
   for(const h of [.13,.69,.8])box(X,deck+h,mid,.116,h===.8?.052:.12,len,h===.8?gold:teal)
   const n=Math.round(len/.45)
   for(let i=0;i<=n;i++){
    const z=start+len*i/n
    rod(X,deck+.39,z,.042,.78,wood)
    put('b',X,deck+.426,z,.098,.144,.144,gold,0,0,.785)
    if(i===0||i===n)put('urn',X,deck+.78,z,.129,.31,.129,gold)
   }
   box(axis+s*1.42,deck+.006,mid,.086,.012,len,red)
  }
  for(const Z of [start,end]){
   for(let i=0;i<Math.floor(w/.17);i++){
    const u=(i+.5)/Math.floor(w/.17)
    put('o',left+w*u,deck-.64-.17*Math.abs(Math.sin(4*Math.PI*u)),Z,.085,.107,.081,i%3?0xe87813:gold)
   }
  }
  // A cloth drying gallery spans the stalls. The raised silk and open
  // arches keep the view of the next landing clear from the run-up.
  if(left<15)for(let i=0;i<9;i++){
   const z=start+.47+i*.94
   box(13.9,deck+.018,z,3.26,.038,.89,[teal,red,0xd56a27][i%3])
   for(const X of [12.48,15.31])box(X,deck+.04,z,.075,.014,.87,gold)
   for(let j=-3;j<=3;j++){
    put('b',13.9+j*.337,deck+.044,z,.207,.02,.207,gold,.7854)
    put('b',13.9+j*.337,deck+.056,z,.114,.014,.114,wood,.7854)
   }
   put('f',12.26,deck-1.26,z,.91,1.56,1,i%2?teal:red,Math.PI/2)
  }
 }
 // The bright woven band marks a jump point one stride back from the lip.
 for(const z of [24.56,20.84]){
  box(axis,deck+.013,z,2.73,.019,.67,teal)
  for(const s of [-1,1])box(axis,deck+.027,z+s*.276,2.73,.01,.041,gold)
  for(let i=-4;i<=4;i++)put('b',axis+i*.302,deck+.028,z,.156,.012,.156,cream,.785)
 }
 for(let i=0;i<=26;i++)box(axis-1.94+i*3.88/26,net-.024,22.7,.032,.038,2.26,i%4?wood:gold)
 for(let i=0;i<=16;i++)box(axis,net-.038,farLip+i*2.2/16,3.93,.038,.031,i%3?cream:red)
 for(const s of [-1,1]){
  box(axis+s*1.89,net-.16,22.7,.14,.24,2.45,wood)
  for(const z of [21.65,23.75])box(axis+s*1.89,net+1.05,z,.092,2.4,.092,wood)
 }
 // The short climb, recovery rungs and street ladder share a brass binding.
 for(const [z,y] of [[30.51,7],[23.74,net],[12.97,0]]){
  for(const s of [-1,1]){
   const x=axis+s*.437
   rod(x,(deck+y)/2,z,.06,deck-y+.4,wood)
   rod(x,deck+.16,z,.079,.13,gold)
  }
  for(let h=y+.22;h<deck;h+=.31)box(axis,h,z,.96,.067,.115,gold)
 }
 walls.push([axis,12.97,.78,.34])
 for(const z of [13.16,30.37])for(const s of [-1,1]){
  box(axis+s*1.25,deck+.29,z,1.33,.58,.18,teal)
  for(const y of [.05,.52])box(axis+s*1.25,deck+y,z,1.345,.045,.207,gold)
  for(let i=-1;i<=1;i++)put('b',axis+s*1.25+i*.39,deck+.28,z,.18,.18,.204,gold,0,.7854)
 }
 // Bronze sun dial, with an inclined gnomon and inlaid hour stones.
 const X=16.25,Z=15.38
 put('shaft',X,deck,Z,.26,.89,.26,teal)
 rod(X,deck+.9,Z,.49,.087,gold)
 rod(X,deck+.95,Z,.44,.024,red)
 for(let i=0;i<16;i++)put('b',X+.348*Math.sin(i*.3927),deck+.98,Z+.348*Math.cos(i*.3927),.037,.04,.13,cream,i*.3927)
 const sight=group(city,X,deck+1.03,Z)
 use(sight)
 box(0,0,0,.061,.043,.79,teal)
 for(const side of [-1,1])rod(.078*side,.105,0,.016,.21,gold)
 const tube=group(sight,0,.21,0)
 use(tube)
 for(const side of [-1,1]){
  box(.076*side,0,-.11,.013,.016,.5,gold)
  put('r',0,0,side===1?.14:-.36,.077,.077,.14,gold)
 }
 put('r',0,0,-.36,.069,.069,.076,cream)
 const stars=group(city,X,deck+1.058,Z)
 use(stars)
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4
  put('b',0,0,0,.023,.018,j%2?.245:.474,0xffffaa,a)
  put('o',.31*Math.sin(a),.003,.31*Math.cos(a),.031,.028,.031,0xffffaa)
 }
 use(city)
 return {sight,tube,stars}
}
