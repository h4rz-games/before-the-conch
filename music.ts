// Mono instrument samples are synthesized once, then played with per-note pitch,
// dynamics and stereo placement. No network requests or recorded performances.
const {sin,cos,exp,PI,min,max,abs}=Math
const hz=22050,tau=2*PI
const duration={flute:1.72,vina:2.88,drum:.74,clap:.31,bronze:2.71,chime:4.1,horn:3.2,shell:6.3,thunder:4.6,wind:3.3,brook:2.7,koel:1.37,peacock:1.65,grit:.26,hoof:.29,murmur:2.43,axle:.49,splash:.87,silk:.69,draw:.78,string:.66,flame:2.11,wave:2.21,gust:2.9,star:3.4}
type Voice=keyof typeof duration
// Overlapping, breathy bursts behind two broad vocal resonances. No words.
// A fresh contour and spacing on each burst keeps the voices out of unison.
function crowd(pcm){
 const rate=hz/2
 let seed=781
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 for(let speaker=0;speaker<7;speaker++){
  const base=101+speaker*15
  let at=random()*.62,phase=0
  while(at<2.36){
   const span=.12+.24*random(),level=.42+.58*random(),start=base*(.86+.36*random())
   const glide=base*(random()-.61)*.29
   const f1=1.88*cos(tau*(320+random()*380)/rate),f2=1.77*cos(tau*(920+random()*780)/rate)
   let a=0,b=0,c=0,d=0
   for(let i=0;i<span*rate;i++){
    const j=2*(Math.floor(at*rate)+i)
    if(j>=pcm.length)break
    const t=i/(span*rate)
    phase+=(start+glide*t+6*sin(5*t))/rate
    const hiss=random()-.5
    const pulse=phase>=1?1:0
    phase-=pulse
    const input=pulse-start/rate+.29*hiss
    const low=f1*a-.8836*b+input,high=f2*c-.783225*d+input
    b=a;a=low;d=c;c=high
    pcm[j]+=level*16*t*t*(1-t)*(1-t)*(a+1.12*c)
   }
   at+=span+.012+random()**4*.36
  }
 }
}
export function sample(kind:Voice){
 const pcm=new Float32Array(Math.floor(hz*duration[kind]))
 if(kind==='murmur'){
  crowd(pcm)
  for(let i=1;i<pcm.length-1;i+=2)pcm[i]=(pcm[i-1]+pcm[i+1])*.5
  let peak=.01
  for(let i=0;i<pcm.length;i++){
   pcm[i]*=min(1,i/(hz*.16),(pcm.length-i)/(hz*.26))
   peak=max(peak,abs(pcm[i]))
  }
  for(let i=0;i<pcm.length;i++)pcm[i]/=peak
  return pcm
 }
 let rumble=0,a=0,n=0,low=0,mid=0,seed=487,peak=.01
 for(let i=0;i<pcm.length;i++){
  const t=i/hz,u=i/pcm.length
  const r=(seed=seed*16807%2147483647)/1073741824-1
  low+=.043*(r-low);mid+=.3*(r-mid)
  const air=mid-low,noise=r-mid
  const tone=f=>{a+=tau*f/hz;return sin(a)}
  switch(kind){
   case 'flute':{
    const base=tone(440*(1-.046*exp(-t*24)+.0038*sin(33*t)+.014*exp(-((t-.38)**2)*460)))
    n=(base+.28*sin(2*a+.12*sin(t*8))+.072*sin(3*a)+air*.17+noise*.038)*(.88+.12*sin(17*t))*min(1,t/.092)*min(1,(1-u)*2.65)
    break
   }
   case 'vina':{
    const fundamental=tone(220*(1+.014*exp(-14*t)+.0024*sin(23*t)))
    n=fundamental*.66+sin(a*2.002)*.34+sin(a*3.001)*.38+sin(a*4.014)*.18
    n=(n+exp(-5*t)*(.22*sin(a*7.01)+.16*sin(a*9.01))+.23*sin(a*1.007)+air*exp(-60*t))*exp(-1.82*t)
    break
   }
   case 'drum':case 'clap':{
    const deep=kind==='drum'
    n=tone((deep?87:224)+114*exp(-t*43))+.38*sin(2.03*a)+.23*sin(3.22*a)
    n=n*exp(-t*(deep?7:17))+1.33*air*exp(-t*52)
    break
   }
   case 'bronze':case 'chime':{
    const small=kind==='bronze'
    n=tone(small?1454:660)+.4*sin(a*1.012)+.56*sin(a*2.72)+.36*sin(a*3.84)+noise*.28
    n*=exp(-t*(small?4.9:1.21))
    break
   }
   case 'horn':case 'shell':{
    const shell=kind==='shell'
    const call=tone((shell?146.83:109.9)*(1-.16*exp(-5*t)+.004*sin(t*21)+.006*sin(t*5))*(1-.042*u**7))
    const bloom=min(1,t*1.5)*(1-u**4)
    n=(call+.75*sin(a*2.001)+.4*sin(a*3)+.13*sin(a*5+.4)+air*.19+sin(a*4)*bloom*.36)*bloom*(.97+.03*sin(13*t))
    break
   }
   case 'koel':{
    const q=t%.68
    n=tone(490+313*min(1,q*2.25)+21*sin(18*q)+41*Math.floor(t/.68))*sin(PI*q/.68)**2
    break
   }
   case 'peacock':{
    n=(tone(692+201*sin(6*t)+46*sin(47*t))+.73*sin(2*a)+.48*sin(3*a)+.24*air)*sin(PI*u)*(.63+.37*cos(t*11))
    break
   }
   case 'wind':n=(low+.14*mid)*sin(PI*u)*(.68+.18*cos(t*5)+.07*sin(t*11));break
   case 'thunder':{
    rumble+=.024*(low-rumble)
    const roll=.69+.21*sin(13*t+sin(t*6))+.1*sin(27*t)
    n=(rumble*4.2+low*.34+.045*tone(57-24*u))*roll*min(1,t*5)*exp(-2.6*u)*(1-u)
    break
   }
   case 'brook':n=(air+.19*noise+low*2+.095*tone(430+197*sin(29*t)+114*sin(71*t)))*sin(PI*u);break
   case 'silk':n=(air+.43*noise)*sin(PI*u)**2*(.71+.28*sin(21*t));break
   case 'grit':n=(.24*air+low*2+.094*noise+.25*tone(91-54*u))*exp(-17*t);break
   case 'axle':{
    // Uneven wood-on-wood friction followed by the knock of a loose rim.
    const strain=sin(PI*u)**2*(.56+.27*sin(64*t)+.14*sin(147*t))
    const creak=tone(308-117*u+18*sin(21*t)+low*98)
    const knock=max(0,t-.294)
    n=(.21*creak+.09*sin(2.12*a)+air+low*3.4)*strain
    if(knock)n+=(sin(1030*knock)+.51*sin(2412*knock)+2*mid)*exp(-44*knock)
    break
   }
   case 'hoof':n=(tone(131-28*u)+.57*sin(3*a)+1.63*air)*exp(-29*t)+.39*sin(1770*t)*exp(-16*t);break
   case 'splash':n=(mid+.2*noise+low*2.1+.21*tone(289+130*sin(45*t)+233*u))*exp(-3.9*t)*min(1,t*15);break
   case 'draw':n=(air*.67+tone(94+178*u)*.25+.18*sin(2.4*a))*(.64+.29*sin(255*t))*sin(PI*u);break
   case 'string':n=(tone(229-95*u)+.57*sin(2.8*a)+.32*sin(a*4.9)+2*mid)*exp(-11*t);break
   case 'flame':n=(low*3+mid*.65+noise*(abs(r)>.996?.96:.034)+tone(62-41*u)*.34)*exp(-1.64*t);break
   case 'wave':n=(mid*.88+low*2.82+noise*.27)*sin(PI*u)**.62;break
   case 'gust':n=(low*2+air*.31+.16*tone(176+67*sin(3*t)))*(.73+.27*sin(15*t))*sin(PI*u);break
   case 'star':n=(tone(73.42+6*exp(-2*t))+sin(a*1.504)+sin(3*a)+.51*sin(6.007*a)+.26*sin(9.01*a)+low)*sin(PI*u);break
  }
  pcm[i]=n*min(1,t*520,(1-u)*28);peak=max(peak,abs(pcm[i]))
 }
 for(let i=0;i<pcm.length;i++)pcm[i]/=peak
 return pcm
}

const phrase=[0,2,4,7,9,7,4,2,0,-3,0,2,4,2,0,-5]
const pitch=n=>2**(n/12)
const scores={
 garden:[0,3,5,9,16,20,23,26,32,37,39,43,48,51,54,60],
 city:[0,3,5,8,12,15,17,22,27,32,35,37,40,45,48,54],
 court:[0,5,8,12,19,22,25,30,32,35,40,46,49,52,56,60],
 war:[0,6,11,17,24,30,33,37,40,44,48,50,52,56,59,62],
 stars:[0,4,7,12,16,20,22,27,32,35,38,40,45,49,56,59]
}
export function soundtrack(stalls=[],teams=[]){
 let panTime=0,chatter=0,sideOfStreet=-1,passing=null,hoof=0,axle=0
 const voices=[]
 // Prepare the overlapping voices during loading, outside the first market frame.
 let murmur=sample('murmur')
 let ctx:AudioContext,music:GainNode,fx:GainNode,master:GainNode
 const bank=new Map<Voice,AudioBuffer>(),live=new Set<GainNode>()
 let thunder=0,next=0,index=0,last='',paused=false,air=0,bird=0,cloth=0
 let musicLevel=.44,soundLevel=.55
 // One city pulse drives the score, instrument strokes and the optional reply.
 let blend=0,pipePan=0,drumPan=0,inhale=-10,exhale=-10,bass=-10,treble=-10
 let verse='',count=0
 function join(){
  if(!verse){verse='call';count=0}
  else if(verse==='reply'){verse='answer';count=0}
 }
 function leave(){verse='';count=0}
 function cue(){
  const p=['○ ○ ○','● ○ ○','● ● ○','● ● ●'][min(3,Math.ceil(count/2))]
  return verse==='call'?'Flute  '+p:verse==='reply'?'Answer the flute':verse==='answer'?'Drum  '+p:'Join the musicians'
 }
 function movement(){
  const time=ctx?.currentTime||0
  const strike=t=>min(1,abs(time-t)/(time<t?.089:.19))
  return {time,breath:max(0,min(1,(time-inhale+.09)*5,(exhale-time)*4)),left:strike(bass),right:strike(treble)}
 }
 function silence(){
  leave()
  inhale=exhale=bass=treble=-10
  if(!ctx)return
  for(const g of live){
   if(ctx.state==='running')g.gain.setTargetAtTime(0,ctx.currentTime,.091)
   else g.disconnect()
  }
  next=air=bird=cloth=chatter=ctx.currentTime+.11;index=0
  voices.length=0;panTime=0;passing=null
 }
 function levels(m,s){
  musicLevel=m;soundLevel=s
  if(testing&&preview&&!(preview==='music'?m:s))clearPreview()
  if(!ctx)return
  music.gain.setTargetAtTime(m,ctx.currentTime,.025)
  fx.gain.setTargetAtTime(s,ctx.currentTime,.025)
 }
 let unavailable=false,heard=false,waiting=0,tourPaused=false
 function resume(){
  if(!ctx||document.hidden||paused||ctx.state==='running'||ctx.state==='closed')return
  ctx.resume().catch(()=>{}) // A later user gesture can retry.
 }
 function suspend(){
  if(ctx&&ctx.state!=='closed')ctx.suspend().catch(()=>{})
 }
 function haltScore(halt, tour){
  if(!ctx||halt===paused)return
  paused=halt
  tourPaused=halt&&tour
  master.gain.setTargetAtTime(halt?0:.82,ctx.currentTime,.035)
  if(tourPaused)suspend()
  if(!halt){next=ctx.currentTime+.08;resume()}
 }
 function resetTour(leavingTour){
  waiting=0
  heard=ctx?.state==='running'
  if(tourPaused)haltScore(false,true)
  else if(leavingTour)resume()
 }
 function holdTour(delta){
  if(ctx?.state==='running'){heard=true;waiting=0;return false}
  if(!heard||ctx.state==='closed')return false
  // Count visible playback time only. If recovery fails, drop queued cues
  // before allowing the film to continue without an audio clock.
  waiting+=delta
  if(waiting<8)return waiting<.25?'pending':'prompt'
  silence();heard=false
  return false
 }
 let testing=false,preview:'music'|'effects'|null=null,pendingUntil=0
 function clearPreview(){
  preview=null;pendingUntil=0
  for(const g of live)g.disconnect()
 }
 function openCheck(){
  testing=true
  silence()
  clearPreview()
 }
 function stopTest(){
  if(!testing)return
  clearPreview()
  testing=false
 }
 function requestPlayback(){
  if(!musicLevel&&!soundLevel)return
  try{
   const session=(navigator as Navigator & {audioSession?:{type:string}}).audioSession
   if(session)session.type='playback'
  }catch{} // Browsers may deny a change of audio route.
 }
 function test(channel:'music'|'effects'){
  if(!testing||document.hidden)return
  clearPreview()
  if(!(channel==='music'?musicLevel:soundLevel))return
  requestPlayback()
  unavailable=false
  preview=channel
  pendingUntil=performance.now()+1000
  if(ctx?.state==='closed'){ctx=null;bank.clear();live.clear()}
  if(paused)haltScore(false,false)
  start()
  checkPhrase()
 }
 function checkPhrase(){
  if(!pendingUntil||ctx?.state!=='running'||document.hidden)return
  const timely=performance.now()<pendingUntil
  pendingUntil=0
  if(!timely)return
  if(preview==='music')play('vina',.64,1.5,0,true)
  else if(preview==='effects')play('drum',.72,1)
 }
 function status(){
  if(!musicLevel&&!soundLevel)return 'Muted'
  if(unavailable||ctx?.state==='closed')return 'Unavailable'
  if(!ctx)return 'Off'
  if(ctx.state!=='running')return ctx.state==='suspended'?'Suspended':'Interrupted'
  if(!musicLevel)return 'Music muted'
  if(!soundLevel)return 'Effects muted'
  return 'Ready'
 }
 function start(){
  if(unavailable||document.hidden)return
  if(!ctx){
   // The first gesture selects the route once. Sound check already requested it.
   if(!testing)requestPlayback()
   try{ctx=new (window.AudioContext||(window as any).webkitAudioContext)()}catch{unavailable=true;return}
   ctx.onstatechange=()=>{
    if(ctx.state==='running'&&(document.hidden||tourPaused))suspend()
   }
   master=ctx.createGain();master.gain.value=.82;master.connect(ctx.destination)
   music=ctx.createGain();fx=ctx.createGain();music.connect(master);fx.connect(master)
   music.gain.value=musicLevel;fx.gain.value=soundLevel
   if(!testing)play('vina',.38,1.334,0,true)
  }
  resume()
 }
 function play(kind:Voice,volume=.25,rate=1,pan=0,score=false,delay=0){
  if(!ctx||document.hidden||ctx.state!=='running')return
  if(!bank.has(kind)){
   const data=kind==='murmur'?murmur:sample(kind),buffer=ctx.createBuffer(1,data.length,hz)
   buffer.copyToChannel(data,0);bank.set(kind,buffer)
   if(kind==='murmur')murmur=null
  }
  const src=ctx.createBufferSource(),g=ctx.createGain(),side=ctx.createStereoPanner()
  src.buffer=bank.get(kind)!;src.playbackRate.value=rate;g.gain.value=volume
  side.pan.value=max(-1,min(1,pan));src.connect(g).connect(side).connect(score?music:fx)
  live.add(g);src.onended=()=>live.delete(g);src.start(ctx.currentTime+delay)
  if(kind==='murmur')return {g,side}
 }
 function call(){
  silence()
  play('shell',.56);play('shell',.105,.995,-.7,false,.43)
  play('horn',.26,1,.77,false,2.63);play('horn',.18,1.334,-.66,false,3.62)
  for(const d of [3.43,3.92,4.12,4.93])play('drum',.51,.62,.17,false,d)
  play('gust',.32,.82,0,false,2.39)
 }
 function effect(k,impact){
  if(!impact){play('string',.48,1.2);play('gust',.13,2.6,.22);return}
  const elements:Voice[]=['flame','wave','gust','star']
  play(elements[k],.72);play('drum',.36,[.69,.97,1.14,.49][k])
  if(k===3)for(const i of [1,1.5,2])play('chime',.2,i,.38,false,.39*i)
 }
 function pulse(zone,delay){
  const at=index%64,battle=zone==='war',cosmic=zone==='stars',garden=zone==='garden'
  const i=scores[zone].indexOf(at)
  const when=ctx.currentTime+delay
  const musicNote=(voice:Voice,v,r,pan=0)=>{
   if(zone==='city'){
    if(voice==='flute'){
     if(when>exhale-.24)inhale=when
     exhale=when+duration.flute/r
     v*=1+blend*.73;pan+=(pipePan-pan)*blend
    }else if(voice==='drum'||voice==='clap'){
     if(voice==='drum')bass=when
     else treble=when
     v*=1+blend*.97;pan+=(drumPan-pan)*blend
    }else v*=1-.57*blend
   }
   play(voice,v,r,pan,true,delay)
  }
  if(verse&&zone==='city'){
   if(verse==='call'&&count%2===0&&count<6)musicNote('flute',.22,pitch(phrase[count/2]))
   if(verse==='answer'){
    if(count===0||count===4)musicNote('drum',.37,count===0?1:.83)
    if(count===2)musicNote('clap',.26,1.12)
    if(count===5)musicNote('vina',.61,1)
   }
   count++;index++
   if(verse==='call'&&count===7){verse='reply';count=0}
   if(count>=(verse==='reply'?26:10))leave()
   return
  }

  if(i!==-1){
   const n=phrase[i]+(index%128>=64&&i>7?5:0)
   if(cosmic)musicNote('chime',.19,pitch(n-5),.44*sin(at))
   else if(battle)musicNote('vina',.18,pitch(n-12),-.31)
   else{
    const flute=(i%4!==3||garden)&&zone!=='court'||zone==='court'&&i%4===0
    musicNote(flute?'flute':'vina',flute?.23:.29,pitch(n),flute?.23:-.23)
    if(i%4===0)musicNote('vina',.29,pitch(n-5),-.46)
   }
  }
  if(battle&&index%128===32)musicNote('horn',.15,.89,-.65)
  if(!battle&&at%8===0)musicNote('vina',.19,at%16?.75:.5,-.2)
  if(!cosmic){
   const d=at%16
   if([0,6,10].includes(d)||battle&&d===13)musicNote('drum',garden?.095:.33,battle?.58:d===0?1:1.15,-.13)
   if(!garden&&[3,7,12,15].includes(d))musicNote('clap',.19,battle?.76:1.05,.28)
   if(!battle&&at%32===0)musicNote('bronze',.076,1,.46)
  }
  index++
 }
 function nearby(now,x,z,yaw,height,market,formation){
  const pan=(dx,dz)=>.84*(dx*cos(yaw)-dz*sin(yaw))/max(1,Math.hypot(dx,dz))
  if(market&&now>=chatter){
   let stall,best=14
   for(const p of stalls){
    const d=Math.hypot(p.x-x,p.z-z)
    if(p.x*sideOfStreet>0&&d<best){best=d;stall=p}
   }
   sideOfStreet*=-1
   chatter=now+(stall?1.32+.27*sin(now*1.73):.32)
   if(stall){
    const dx=stall.x-x,dz=stall.z-z
    const sound=play('murmur',0,.97+.12*cos(now*2.7),pan(dx,dz))
    voices.push({...sound,stall})
   }
  }
  if(voices.length&&now>=panTime){
   panTime=now+.08
   for(let i=voices.length-1;i>=0;i--){
    const {g,side,stall}=voices[i]
    if(!live.has(g)){voices.splice(i,1);continue}
    const dx=stall.x-x,dz=stall.z-z
    const level=market ? .106*max(0,1-Math.hypot(dx,dz)/14)*min(1,(16-x)/4):0
    g.gain.setTargetAtTime(max(0,level),now,.12)
    side.pan.setTargetAtTime(pan(dx,dz),now,.1)
   }
  }
  let nearest,best=18,angle=0
  if(formation&&height<21)for(const team of teams){
   const a=team.angle+team.ring.rotation.y
   const d=Math.hypot(team.radius*sin(a)-x,team.radius*cos(a)-z)
   if(d<best){best=d;nearest=team;angle=a}
  }
  if(!nearest){passing=null;return}
  const {radius,dir,ring}=nearest
  const travel=dir*ring.rotation.y*radius
  // Match the horse's 2.21 m stride and the wheel's .833 m radius.
  const beat=Math.floor(travel*4/2.21),rim=Math.floor(travel*4/(tau*.833))
  const gain=min(1,(21-height)/15)*(1-best/18)**1.55
  function place(offset){
   return pan(radius*sin(angle)+offset*dir*cos(angle)-x,radius*cos(angle)-offset*dir*sin(angle)-z)
  }
  if(passing===nearest){
   if(beat!==hoof)play('hoof',gain*(beat%2?.17:.235),.84+.09*sin(beat*2.3),place(1.38))
   if(rim!==axle)play('axle',gain*.146,.88+.16*sin(rim*1.7),place(-1.55))
  }
  passing=nearest;hoof=beat;axle=rim
 }
 function frame({day,x,z,yaw,mode,t,halt,height=2,frozen=false}){
  if(!ctx)return
  const distance=Math.hypot(x+7.78,z-24)
  blend=day?0:max(0,min(1,(12-distance)/9))
  const panAt=Z=>((-7.78-x)*cos(yaw)-(Z-z)*sin(yaw))/max(1,Math.hypot(x+7.78,z-Z))
  pipePan=panAt(24.78);drumPan=panAt(23.22)
  if(distance>=4.15||x<=-9.25||day||mode!=='play'||halt)leave()
  haltScore(halt,mode==='tour')
  if(paused||document.hidden||ctx.state!=='running')return
  if(testing){checkPhrase();return}
  const now=ctx.currentTime
  if(mode==='vision'&&day===1){
   if(last!=='vision'){silence();last='vision'}
   // The ranks wait for the player. Use audio time while the shot is held.
   if(t===8&&now>=air){
    play('wind',.16,.73+.07*sin(now),.48*sin(now*.6))
    air=now+2.7
   }
   return
  }
  const bridge=mode==='conch'||mode==='tour'&&t>=78&&t<86
  const zone=bridge?'crossing':day===-1?'stars':day===10||day===18?'still':day===17?'storm':day?'war':z< -6?'court':x>15?'garden':'city'
  if(zone!==last){
   if(!bridge)silence()
   if(zone==='storm')thunder=now
   last=zone
  }
  const moving=!frozen&&(mode==='play'||mode==='tour')
  nearby(now,x,z,yaw,height,moving&&zone==='city'&&height<10,moving&&day===13)
  if(zone==='storm'&&now>=thunder){
   play('thunder',.36,.97+.05*sin(now),.38*cos(now))
   thunder=now+10+2*sin(now)
  }
  if(day===18&&now>air){air=now+2.35;play('wind',.093,.87,.35*sin(now))}
  if(bridge||zone==='still'||day===-1&&t>155)return
  if(now>=next-.088){
   if(next<now)next=now
   pulse(zone==='storm'?'war':zone,next-now)
   next+=zone==='war'||zone==='storm'?.294:zone==='garden'?.28:zone==='court'?.243:zone==='stars'?.31:.201
  }
  if(day===-1)return
  function local(name:Voice,X,Z,amp,rate){
   const dx=X-x,dz=Z-z,d=Math.hypot(dx,dz)
   play(name,amp/(1+(d/13)**2),rate,(dx*cos(yaw)-dz*sin(yaw))/max(d,1))
  }
  if(now>air){
   air=now+1.74
   play('wind',day?.17:.063,.9,.36*sin(now))
   if(!day){
    local('brook',25,8,.22,1.11)
    local('brook',56,4,.26,.89);local('wave',96,-19,.31,.86)
   }
  }
  if(now>bird&&!day){
   bird=now+6.7+2.2*sin(now)
   local('koel',12,22,.13,1.04);local('peacock',19,4,.096,.95)
  }
  if(now>cloth){
   cloth=now+2.73
   local('silk',day?5:4,day?0:20,.106,1.1)
  }

 }
 document.addEventListener('visibilitychange',()=>{
  if(!ctx)return
  if(document.hidden){if(testing)clearPreview();suspend()}
  else resume()
 })
 return {start,openCheck,test,status,stopTest,play,levels,frame,holdTour,resetTour,haltScore,call,effect,silence,join,leave,cue,movement,answering:()=>verse==='reply',playing:()=>verse==='call'||verse==='answer'}
}
