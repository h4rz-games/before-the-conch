import * as T from 'three'
const {sin,cos,atan2,min,max,PI}=Math
const length=21
// Use the radial line of the last opening. The horse has a parallel path,
// always beyond the sweep of the outer file, even as the formation turns.
export function escortPath(pos,ride:boolean,saved?){
 const side=ride?1:-1
 const angle=Number.isFinite(saved?.angle)?saved.angle:atan2(pos.x,pos.z)
 const base=T.MathUtils.clamp(Number.isFinite(saved?.base)?saved.base:Math.hypot(pos.x,pos.z),46.53,67)
 const forward=new T.Vector3(sin(angle),0,cos(angle))
 const right=new T.Vector3(cos(angle),0,-sin(angle))
 const point=(u,v)=>forward.clone().multiplyScalar(base+u).addScaledVector(right,v*side)
 const end=point(length,0),pole=point(length+.9,-2.35)
 const state={base,angle,fromBreach:saved?.fromBreach===true,started:saved?.started===true,arrived:saved?.arrived===true,
  lane:T.MathUtils.clamp(Number.isFinite(saved?.lane)?saved.lane:2.88,-.1,7),
  progress:T.MathUtils.clamp(Number.isFinite(saved?.progress)?saved.progress:2,2,length)}
 if(state.arrived){state.started=true;state.progress=length}
 const horse=point(state.progress,state.lane)
 let blocked=false,still=0,hesitation=saved?.started?0:1.1,waiting=false
 return {
  state,horse,end,pole,side,
  get waiting(){return waiting},
  get blocked(){return blocked},
  get facing(){return angle+PI},
  get heading(){return state.arrived||!state.started||hesitation>0?angle+side*1.14:angle+PI},
  advance(player,dt,moved){
   if(!state.started||state.arrived||!dt)return false
   const along=player.dot(forward)-base,across=player.dot(right)
   still=moved>.012?0:still+dt
   hesitation=max(0,hesitation-dt)
   const lead=along-state.progress
   blocked=false
   waiting=(lead>5.3||hesitation>0)&&state.progress<length&&Math.abs(across)<=8
   if(hesitation>0||Math.abs(across)>8||along<0||waiting&&still<.46)return false
   const goal=player.distanceTo(end)<4.4||along>=length-3?length:min(length,along+(ride?.68:-.5))
   const step=min(max(0,goal-state.progress),dt*(still>.42?6.25:ride?4.85:4.37))
   const next=horse.clone().addScaledVector(forward,step)
   blocked=step>0&&Math.hypot(player.x-next.x,player.z-next.z)<(ride?2.75:2.16)
   // At the standard the player may be waiting in our lane. Step round
   // them on the nearer clear side instead of waiting for them to move.
   if(blocked&&still>.32){
    const away=state.lane>=across*side?1:-1
    state.lane=T.MathUtils.clamp(state.lane+away*dt*2.75,-.1,7)
    horse.copy(point(state.progress,state.lane))
   }else if(!blocked){
    state.progress+=step;horse.copy(next)
   }
   if(state.progress>=length-.001&&player.distanceTo(end)<4.4){
    state.arrived=true;waiting=false
    return true
   }
   return false
  }
 }
}

export function friendlyStandard(parent,group,put,use){
 const flag=group(parent)
 use(flag)
 const blue=0x036b85,gold=0xfbc05a,cream=0xffffaa
 for(const [r,y,h,col] of [[.65,.1,.2,blue],[.48,.24,.1,gold],[.32,.46,.36,blue],[.096,3.94,7,gold],[.154,6.64,.38,gold]]){
  put('c',0,y,0,r,h,r,col)
 }
 for(const x of [-.96,0,.96]){
  put('f',x,5.31,0,.97,2.66,1,x?blue:0x034464)
  put('k',x,3.8,0,.15,.45,.15,gold)
 }
 put('b',0,6.69,0,3.32,.114,.118,gold)
 for(let i=0;i<12;i++){
  const a=i*PI/6
  put('b',.39*sin(a),7.6+.39*cos(a),0,.069,.44,.075,cream,0,-a)
 }
 put('r',0,7.6,0,.67,.67,.71,gold)
 put('o',0,7.6,0,.22,.22,.17,gold)
 for(const r of [1.07,1.23])put('r',0,.023,0,r,r,.17,gold,0,0,PI/2)
 use(parent)
 return flag
}
