"""Regenerate frozen spear, bow and sword poses from the local character sources."""
import sys
from pathlib import Path
from math import sin,cos,pi
import bpy
from mathutils import Vector
sys.path.insert(0,str(Path.cwd()))
import people as p

def shaft(a,b,r,c,n=10,r2=None):
 a,b=Vector(a),Vector(b)
 tangent=(b-a).normalized()
 u=tangent.cross(Vector((0,1,0) if abs(tangent.y)<.9 else (1,0,0))).normalized()
 v=tangent.cross(u)
 def gen(t,j):
  rj=r if not j or r2 is None else r2
  p.point(*(a.lerp(b,j)+rj*(u*cos(t)+v*sin(t))),c)
 p.surface(n,2,gen)

def arm(shoulder,elbow,hand,skin):
 elbow,hand=Vector(elbow),Vector(hand)
 shaft(shoulder,elbow,.063,skin,12,.049)
 p.oval(*elbow,.054,.052,.055,skin)
 shaft(elbow,hand,.049,skin,12,.031)
 shaft(elbow.lerp(hand,.17),elbow.lerp(hand,.79),.057,0x4b2524,12,.041)
 for f in [.18,.25,.73]:
  shaft(elbow.lerp(hand,f),elbow.lerp(hand,f+.052),.064-.023*f,p.gold,12)

def bowman(release,skin):
 # The torso is side-on. The string, fingers and arrow share the same nock.
 a=.29 if release else .47
 direction=Vector((0,sin(a),cos(a)))
 up=Vector((0,cos(a),-sin(a)))
 side=Vector((1,0,0))
 nock=Vector((.137,1.615,.056))
 grip=nock+.687*direction-.045*up
 rear=nock-.177*direction+.03*side if release else nock
 arm((.09,1.417,-.191),(.277,1.523,-.351 if release else -.248),rear,skin)
 arm((-.06,1.416,.201),(-.027,1.594,.49),grip,skin)
 p.oval(*(rear+.027*side),.04,.05,.042,skin)
 p.oval(*(grip-.023*side),.045,.054,.045,skin)
 for j in range(4):
  v=up*((j-1.5)*.022)
  p.oval(*(grip+v+.023*direction),.038,.012,.018,skin,9,5)
  finger=rear+v+(.058 if release else .012)*direction
  shaft(rear+v+.034*side,finger,.011,skin,7)
  p.oval(*finger,.014,.012,.017,skin,8,5)
 for center,s in [(grip,1),(rear,-1)]:
  p.oval(*(center+.026*up+s*.027*side),.014,.033,.016,skin,8,5,-s*.5)
 wood=0x712f1a
 for s in [-1,1]:
  old=grip
  for h,d,r,col in [(.097,0,.021,0x452022),(.136,.006,.029,p.gold),(.199,.025,.023,p.edge),(.32,.051,.02,wood),(.451,.037,.018,wood),(.567,-.026,.016,p.gold),(.68,-.155,.014,wood),(.723,-.19,.016,p.gold),(.759,-.159,.009,p.trim)]:
   tip=grip+s*h*up+d*direction
   shaft(old,tip,r,col,9,r*.91)
   if h==.723:
    shaft(tip,grip-.19*direction if release else nock,.0048,p.trim,6)
   old=tip
 # An arrow leaves the second bow a fraction of a second after release.
 tail=nock+(.64 if release else 0)*direction
 shaft(tail,tail+.877*direction,.009,wood,8)
 shaft(tail+.86*direction,tail+.895*direction,.013,p.gold,6,.036)
 shaft(tail+.895*direction,tail+.982*direction,.036,0xfff5cf,6,.001)
 for k in range(3):
  f=up*cos(k*2*pi/3)+side*sin(k*2*pi/3)
  shaft(tail+.046*direction+.017*f,tail+.185*direction,.015,p.silk if k else p.trim,5,.007)
 # A leather case crosses the back of the turned torso.
 base=Vector((-.117,.914,.21));rim=Vector((-.305,1.494,-.136))
 axis=(rim-base).normalized()
 shaft(base,rim,.057,0x4f2523,16,.083)
 for h in [.02,.87,.976]:
  shaft(base.lerp(rim,h),base.lerp(rim,h+.032),.063+.024*h,p.gold,16)
 for i in range(4):
  start=rim+Vector(((i-1.5)*.028,0,.019*(-1)**i))
  end=start+axis*(.295+.048*(i%3))+side*(i-1.5)*.02
  shaft(start,end,.008,wood,6)
  shaft(end-.134*axis,end-.024*axis,.01,p.trim if i%2 else p.silk,6,.022)
  shaft(end-.02*axis,end,.009,p.gold,6)

def sword(hand):
 # A flared guard and raised central spine catch the light from either army.
 axis=Vector((.44,.79,.35)).normalized()
 edge=Vector((axis.y,-axis.x,0)).normalized()
 normal=edge.cross(axis)
 shaft(hand-axis*.145,hand+axis*.114,.021,0x51201b)
 p.oval(*(hand-axis*.142),.042,.036,.039,p.gold)
 cross=hand+.104*axis
 shaft(cross-.096*edge,cross+.096*edge,.018,p.gold)
 for s in [-1,1]:p.oval(*(cross+s*.096*edge),.02,.022,.019,p.trim)
 shaft(cross,cross+.054*axis,.048,p.gold,8,.036)
 def blade(t,j):
  h,w,d=[(.036,.031,.015),(.19,.042,.014),(.57,.047,.01),(.694,.039,.009),(.814,.001,.001)][j]
  p.point(*(cross+h*axis+w*cos(t)*edge+d*sin(t)*normal),0xfff4da if abs(cos(t))>.5 else 0x87a1af)
 p.surface(4,5,blade)

def equip(k,skin,weapon=None):
 gold,trim,edge,base=p.gold,p.trim,p.edge,p.silk
 black=0x261a20
 bronze=0x9c582e
 hair=[0x221717,0x341f1b,0x24171a][k]
 # Brace one foot and lower the hips. The coat bridges the two planted legs.
 for i,(x,nz,y) in enumerate(p.verts):
  s=1 if x>0 else -1
  bend=[.071,.115,.051][k]
  weight=max(0,min(1,(.78-y)/.56))
  x+=s*weight*(.074+k*.012)
  z=-nz+weight*(-s*(.13+k*.013)-.041)
  z+=.068*max(0,1-abs(y-.471)*4.1)
  y-=bend*max(0,min(1,(y-.12)/.71))
  p.verts[i]=(x,-z,y)
 # The upper body and new fittings use the same lowered frame.
 top=len(p.verts)
 for side in [-1,1]:
  if k==0:
   for j in range(16):
    a=j*.078
    p.oval(side*.062*sin(a),1.569+.035*sin(a)**2,.134-.071*sin(a)**2,.013,.034-.006*sin(a),.016,hair,8,5)
  if k==1:
   for j in range(14):
    u=j/13
    p.oval(side*(.004+.052*u),1.619-.014*sin(u*pi*.76),.165-.033*u*u,.006,.006,.006,hair,7,4)
  p.cloth([(1.395,.109,.118,.017),(1.436,.11,.119,.017),(1.474,.098,.111,.017),(1.505,.068,.084,.017),(1.517,.034,.041,.017),(1.521,.001,.001,.017)],bronze,0,12,28,side*.199)
  p.band(1.404,.117,.127,.017,.031,gold,side*.199)
  p.band(1.347,.081,.082,.009,.038,edge,side*.208)
 if k==1:
  for i in range(6):p.band(1.735+i*.017,.114-i*.002,.129-i*.002,.04,.026,base if i%3 else gold,slant=.015*cos(i))
  p.oval(0,1.819,.04,.105,.043,.115,base)
 else:
  p.cloth([(1.719,.103,.12,.048),(1.756,.113,.129,.038),(1.823,.088,.104,.034),(1.854,.042,.044,.032),(1.878,.006,.006,.032)],bronze if k==0 else gold,.004,12)
  p.band(1.741,.121,.137,.044,.039,base)
  for h in [1.721,1.763]:p.band(h,.123,.139,.043,.009,gold)
  if k==0:
   for j in range(7):
    p.oval(0,1.859+j*.016,.04-j*j*.005,.025,.046,.041,edge,10,6)
  else:
   for s in [-1,1]:p.oval(s*.097,1.673,.007,.021,.085,.076,bronze)
 p.oval(0,1.745,.179,.022,.036,.012,gold)
 p.oval(0,1.745,.192,.012,.021,.006,edge)
 if weapon in ('draw','release'):
  for i,(x,nz,y) in enumerate(p.verts):
   h=y+(bend if i<top else 0)
   a=1.18*max(0,min(1,(1.573-h)/.071))
   p.verts[i]=(x*cos(a)-nz*sin(a),nz*cos(a)+x*sin(a),y)
  bowman(weapon=='release',skin)
  for i in range(top,len(p.verts)):
   x,nz,y=p.verts[i]
   p.verts[i]=(x,nz,y-bend)
  return
 # Both grips share their centres with the actual shaft or shield handle.
 sy=[1.211,1.096,1.296][k]
 for s in [-1,1]:
  elbow=Vector((s*.286,1.124,.036))
  hand=Vector((.316,[1.23,1.042,1.33][k],.298)) if s==1 else Vector((-.152,sy,.308))
  if weapon=='sword' and s>0:
   elbow=Vector((.355,1.18,.105))
   hand=Vector((.343,1.389,.345))
  wrist=elbow.lerp(hand,.81)
  shaft((s*.221,1.361,0),elbow,.062,skin,14,.054)
  p.oval(*elbow,.055,.058,.058,skin)
  shaft(elbow,hand,.053,skin,14,.032)
  shaft(elbow.lerp(hand,.21),wrist,.06,0x573327,12,.044)
  for f in [.215,.29,.731,.806]:
   shaft(elbow.lerp(hand,f),elbow.lerp(hand,f+.044),.068-.024*f,gold,12)
  x,y,z=hand
  p.oval(x+s*.022,y,z-.014,.043,.059,.044,skin)
  for j in range(4):
   p.oval(x,y-.035+.022*j,z+.018,.04,.012,.016,skin,10,6)
  p.oval(x-.031*s,y+.018,z,.017,.036,.017,skin,10,6,-s*.7)
  if s>0 and weapon=='sword':sword(hand)
  elif s>0:
   slope=[.036,-.064,.079][k]
   def spear(h):return (x+(h-y)*.022,h,z+(h-y)*slope)
   tip=[2.563,2.342,2.465][k]
   shaft(spear(.137),spear(tip),.017,0x73391e)
   for h in [.139,y-.108,y+.095,tip-.147,tip-.07]:shaft(spear(h),spear(h+.038),.022,gold)
   shaft(spear(tip-.018),spear(tip+.085),.018,0xffedbc,6,.052)
   shaft(spear(tip+.085),spear(tip+.323),.052,0xffedbc,6,.001)
  else:
   shaft((x,y-.143,z),(x,y+.143,z),.018,bronze)
   for direction in [-1,1]:shaft((x,y+.126*direction,z),(x,y+.126*direction,z+.089),.018,bronze)
 # Convex hide shield with a turned gilt lip and riveted floral bosses.
 x,y=-.141,sy
 def bowl(t,j):
  r,d,c=[(.001,.462,bronze),(.136,.452,black),(.25,.418,black),(.266,.421,base),(.306,.411,base),(.318,.413,gold),(.331,.391,gold),(.326,.36,bronze),(.286,.362,0x49261f),(.13,.399,0x48241b),(.001,.401,0x361b1b)][j]
  p.point(x+r*cos(t),y+r*sin(t),d,c)
 p.surface(36,11,bowl)
 for j in range(24):
  t=j*pi/12
  p.oval(x+.288*cos(t),y+.288*sin(t),.422,.009,.009,.01,trim,6,4)
  if j%(3,4,6)[k]==0:p.oval(x+.194*cos(t),y+.194*sin(t),.441,.016,.053,.009,bronze if k else gold,8,5,t-pi/2)
 for j in range(4+2*k):
  t=j*2*pi/(4+2*k)+k*pi/4
  p.oval(x+.113*cos(t),y+.113*sin(t),.455,.033,.033,.024,gold,10,6)
 p.oval(x,y,.46,.068,.068,.042,gold,18,9)
 p.oval(x,y,.495,.033,.033,.017,base)
 for j in range(top,len(p.verts)):
  x,nz,y=p.verts[j]
  p.verts[j]=(x,nz,y-bend)

if __name__=='__main__':
 import bmesh
 for k,weapon in enumerate([None,None,None,'draw','release','sword']):
  obj=p.build('guard',k%3,weapon=weapon)
  obj.name='File'+str(k)
  bm=bmesh.new();bm.from_mesh(obj.data)
  bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.00008)
  bm.to_mesh(obj.data);bm.free();obj.data.update()
  # Keep the pose, shield relief and painted features through the camera change.
  mid=obj.copy();mid.name='FileMid'+str(k);bpy.context.collection.objects.link(mid)
  mid.modifiers.new('Middle','DECIMATE').ratio=.045 if weapon else .09
  obj.modifiers.new('Close','DECIMATE').ratio=.145 if weapon else .43
 bpy.ops.export_scene.gltf(filepath=str(Path('public/ranks.glb').resolve()),export_format='GLB',export_apply=True,export_yup=True)
