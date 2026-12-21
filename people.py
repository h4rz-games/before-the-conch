from math import *
from collections import defaultdict
from pathlib import Path
src=Path('model-source')
groups=defaultdict(list)
raw=[]
for line in open(src/'base.obj'):
 a=line.split()
 if not a: continue
 if a[0]=='g':g=a[1]
 if a[0]=='v':raw.append(tuple(map(float,a[1:4])))
 if a[0]=='f':groups[g].append([int(v.split('/')[0])-1 for v in a[1:]])
def shape(female):
 v=[list(p) for p in raw]
 for trait,w in [('asian',.35),('african',.2),('caucasian',.45)]:
  for l in open(src/(trait+('-female' if female else '-male')+'-young.target')):
   a=l.split()
   if not a or a[0].startswith('#'):continue
   for k in range(3):v[int(a[0])][k]+=float(a[1+k])*w
 ys=[v[i][1] for f in groups['body'] for i in f];bottom=min(ys);s=1.8/(max(ys)-bottom)
 return [(x*s,(y-bottom)*s,z*s) for x,y,z in v]
def points(g):return [v[i] for i in set(i for f in groups[g] for i in f)]
import bpy
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
gold=0xfabe4d; trim=0xffdd87; hair=0x23151b; dark=0x331c1c; silk=0x00ffff; edge=0xff0055; ivory=0xfbe3ae
def blend(a,b,t):return a+(b-a)*max(0,min(1,t))
def color(n,f=1):
 return tuple(((n>>k&255)/255)**2.2*f for k in [16,8,0])+(1.,)
def point(x,y,z,col,shade=1):
 verts.append((x,-z,y));cols.append(color(col,shade));return len(verts)-1
def surface(n,m,fn):
 start=len(verts)
 for j in range(m):
  for i in range(n):
   fn(i*2*pi/n,j)
   if j:
    k=start+j*n+i;l=start+j*n+(i+1)%n
    faces.append((k-n,l-n,l,k))
def oval(x,y,z,w,h,d,col,n=12,m=8,ang=0):
 def gen(a,j):
  t=(j/m-.5)*pi;u=cos(t)*sin(a)*w;v=sin(t)*h
  point(x+u*cos(ang)-v*sin(ang),y+v*cos(ang)+u*sin(ang),z+cos(t)*cos(a)*d,col,.86+.14*sin(t))
 surface(n,m+1,gen)
def cloth(rows,col,k=0,folds=14,n=48,x=0,slant=0):
 def gen(a,j):
  y,w,d,z=rows[j][:4];t=y*6+folds*a+.6*sin(a*3+y*4)
  f=k*(sin(t)+.38*sin(2*t+.5))
  point(x+(w+f)*sin(a),y+slant*sin(a),(d+f)*cos(a)+z,rows[j][4] if len(rows[j])>4 else col,1+min(.22,k*20)*sin(t))
 surface(n,len(rows),gen)
def band(y,w,d,z,h,col=gold,x=0,slant=0):
 cloth([(y-h/2,w*.98,d*.98,z),(y-h*.36,w,d,z),(y+h*.36,w,d,z),(y+h/2,w*.98,d*.98,z)],col,x=x,slant=slant,n=32)
def vaijayanti():
 global verts,faces,cols
 verts=[];faces=[];cols=[]
 marigold=0xffc523;sun=0xffdf56;amber=0xe77a12;pearl=0xfff1c7;wine=0x9e2333;indigo=0x30336a
 # The gathered legs have separate folds so the wider driving stance can open.
 for side in [-1,1]:
  def skirt(a,j):
   t=j/36
   curve=sin(pi*t)
   fold=sin(12*a+3.5*t+1.2*sin(3*a+2*t))+.38*sin(23*a-2*t)
   r=(.009+.005*curve)*fold
   w=.065+.054*sin(t*pi)**.58+.042*t-.037*max(0,(t-.62)/.38)
   d=.082+.067*curve+.054*t-.016*max(0,(t-.65)/.35)
   h=.143+.84*t+.056*curve*sin(a*side+2*t)+.013*sin(6*a)*curve
   c=indigo if j in (1,2,4) else trim if j in (0,3,5) else marigold
   point(side*.104+(w+r)*sin(a),h,.026+(d+r)*cos(a),c,.91+.22*fold+.05*curve)
  surface(68,37,skirt)
 pleats=len(verts)
 # Tucked pleats flare below the knotted hip wrap.
 for j in range(27):
  t=j/26
  for i in range(37):
   u=i/18-1
   f=sin(6*pi*u+.9*t)
   col=indigo if j in (23,25) or i in (1,35) else trim if j in (22,24,26) or i in (0,2,34,36) else sun
   point(u*(.067+.074*t),1.046-t*(.715-.114*u*u+.025*sin(5*u)),.242+.029*sin(t*pi)-.025*t+.016*f,col,.9+.27*f)
   k=len(verts)-1
   if i and j:faces.append((k-38,k-1,k,k-37))
 waist=len(verts)
 # Overlapping bands crossing from one hip to the other.
 for i in range(5):
  def wrap(a,j):
   v=j/5
   h=.859+i*.046+.069*v+.061*sin(a)-.047*cos(a)
   r=.016*sin(pi*v)-.013*i
   point((.246+r)*sin(a),h,.02+(.201+r)*cos(a),indigo if i==0 and j<3 else trim if j==0 else marigold,.78+.24*sin(pi*v))
  surface(60,6,wrap)
 stole=len(verts)
 # One long stole curves over the shoulder, with a pleated fall down the back.
 path=[(.119,.878,.231,.071),(.145,1.082,.164,.069),(.14,1.257,.155,.078),(.155,1.425,.145,.084),(.161,1.497,.091,.082),(.159,1.524,.022,.079),(.153,1.502,-.082,.077),(.136,1.381,-.157,.09),(.097,1.162,-.166,.089),(.055,.953,-.221,.103),(.062,.708,-.25,.112),(.1,.473,-.269,.126),(.155,.304,-.306,.135)]
 for j in range(97):
  t=j/8;n=min(11,int(t));v=t-n
  x,y,z,w=[blend(a,b,v) for a,b in zip(path[n],path[n+1])]
  for i in range(41):
   u=i/20-1
   f=sin(11*u+1.44*t)+.31*sin(22*u-1.62*t)
   col=indigo if i in (1,2,4,36,38,39) or j in (89,90,92,94,95) else trim if i in (0,3,5,35,37,40) or j in (88,91,93,96) else sun
   if i in (2,38) and j%3==0:col=pearl
   if j in (90,94) and i%4==2:col=pearl
   point(x+w*u,y+.024*u*max(0,t-9)+.017*f*exp(-(t-5)**2),z+.014*f-.026*u*u*cos(t*.39),col,.89+.23*f)
   k=len(verts)-1
   if i and j:faces.append((k-42,k-1,k,k-41))
 flowers=len(verts)
 # Flower heads with uneven lobed petals and pollen centres.
 def flower(x,y,z,r,col,phase):
  def bloom(a,j):
   w=[.24,.86,1,.63,.29][j]*r*(1+.145*sin(7*a+phase))
   point(x+w*sin(a),y+w*cos(a),z+r*[-.82,-.55,.12,.48,.36][j],col,.83+.18*cos(7*a+phase))
  surface(21,5,bloom)
  oval(x,y,z+r*.42,.37*r,.37*r,.29*r,amber,7,4)
 for i in range(43):
  t=(i-21)/21
  x=.136*sin(t*pi/2)
  y=1.067+.438*abs(t)**1.78
  z=.197+.06*exp(-48*t*t)-.09*t**6+.005*sin(3*i)
  col=[pearl,pearl,0xffca30,0xee7411,wine,0xe74450,pearl][abs(i-21)%7]
  flower(x,y,z,.026+.004*sin(i*4),col,i)
  if i%2:oval(x+.016*cos(i),y-.014,z-.013,.013,.028,.009,0x34703a,7,4,i)
 for side in [-1,1]:
  flower(.089*side,1.65,.078,.022,0x5474cb,side)
  for j in range(7):
   t=j*pi/6
   flower(.133*side,1.497+.034*sin(t),.101*cos(t),.021,pearl if j%3 else 0xff9922,j)
 # The rear of the garland lies across the nape.
 for i in range(13):
  flower(.12-i*.02,1.499-.029*sin(i*pi/12),-.109-.03*sin(i*pi/12),.02,pearl if i%4 else wine,i)
 # Curved quill, separated vanes, bronze ring and ink-blue eye.
 def plume(t,u,d,col):
  point(-.054-.119*t-.048*t*t+u,1.772+.302*t+.57*u,.072-.086*t+.024*sin(t*pi)+d,col)
 for i in range(84):
  t=i/84
  w=.006+.054*sin(pi*t**2)**.69
  for side in [-1,1]:
   for j in range(6):
    f=j/5
    for off in [0,.014 if t>.41 else .008]:
     plume(t+off+.121*f*(1-t)+.046*f,side*f*w,.011*sin(pi*f),[0x116856,0x1e876f,0x1b5353,0x518139][(i+side)%4])
    if j:
     k=len(verts)-1;faces.append((k-3,k-2,k,k-1))
 def quill(a,j):
  plume(j/36,.0026*cos(a),.003*sin(a),trim)
 surface(6,24,quill)
 for side in [-1,1]:
  for j,(r,col) in enumerate([(1,0x215e51),(.87,0xdba033),(.71,0x138db2),(.51,0x171c54)]):
   oval(-.164,1.992,.027+side*(.014+.003*j),.047*r,.067*r,.004,col,20,8,.54)
 parts=dict.fromkeys(range(pleats,waist),7)
 parts.update(dict.fromkeys(range(stole,flowers),8))
 finish_mesh('Vaijayanti',set(),parts)

def recumbent(arm):
 # Draw the hair away from the temples and let it fall over the three shafts.
 silver=0xe6dfd4
 def lock(path,thickness,tint):
  def strand(a,j):
   p=path[j]
   axis=(path[min(len(path)-1,j+1)]-path[max(0,j-1)]).normalized()
   across=axis.cross(Vector((0,0,1))).normalized()
   radial=axis.cross(across)
   r=thickness*(.18+.82*sin(pi*(.03+.96*j/(len(path)-1)))**.54)
   q=p+r*(cos(a)*across+.71*sin(a)*radial)
   point(*q,tint,.88+.12*cos(a*3))
  surface(7,len(path),strand)
 for i in range(39):
  f=i/19-1
  path=[]
  for k in range(20):
   t=k/19
   a=.16+.053*sin(3.48*i)+pi*(1.14+.055*sin(i*4.03))*t
   x=f*(.081+.031*t)+.007*sin(i+t*9)*t+.019*sin(pi*t*1.6)
   y=1.735+.101*sin(a)+.092*t*t-.035*f*f+.014*t*sin(i*5.4)
   z=.047+.118*cos(a)*sqrt(1-.68*f*f)-(.13+.052*sin(3.1*i+.8))*t**3+.004*cos(i*5.7+10*t)-.021*max(0,1-t*9)
   path.append(Vector((x,y,z)))
  lock(path,.014,[silver,0xbdbdc4,0xfff3dc,0xd5d4d4][i%4])
 for s in [-1,1]:
  for j in range(9):
   lock([Vector((s*(.072+.068*t+.006*sin(j+10*t)),1.718-.207*t+.018*sin(j),.07-.13*t-.008*j)) for t in [k/14 for k in range(15)]],.018,silver if j%2 else 0xbcbac1)
  for j in range(4):
   lock([Vector((s*(.002+.053*t),1.619-.026*t*t+.002*j,.154-.021*t*t+.0016*j)) for t in [k/10 for k in range(11)]],.005,0xf3ecdf)
 # Tapered lamellae above the sash and engraved silver vambraces.
 steel=0x66616a
 for y,w,d in [(1.109,.171,.154),(1.155,.177,.162),(1.201,.188,.169),(1.247,.199,.179),(1.293,.213,.182),(1.339,.222,.184)]:
  w+=.009
  cloth([(y-.033,w,d,.012),(y-.024,w+.004,d+.003,.012),(y+.029,w-.003,d-.004,.012)],steel)
  band(y-.025,w+.006,d+.005,.012,.008,0xd8b96f)
 for s in [-1,1]:
  for j in range(3):
   h=1.36+j*.042
   band(h,.093+.006*j,.101+.006*j,.008,.046,steel,s*.206)
   band(h-.018,.097+.006*j,.105+.006*j,.008,.007,trim,s*.206)
  start=len(verts)
  cloth([(.925,.037,.038,.068),(.956,.042,.042,.059),(1.056,.054,.057,.023),(1.084,.055,.056,.012)],steel,.002,11,24,s*.262)
  for h,r,z in [(.934,.041,.066),(.96,.046,.058),(1.064,.057,.021),(1.08,.058,.013)]:band(h,r,r,z,.009,trim,s*.262)
  arm.update(range(start,len(verts)))
 # Bake the joint pose into this figure only. The local +Z axis points up.
 for i,(x,nz,y) in enumerate(verts):
  z=-nz;s=copysign(1,x)
  if i in arm:
   lower=max(0,min(1,(1.16-y)/.26))
   x+=s*(.049*max(0,min(1,(1.42-y)/.3))-.016*lower)
   z-=.097*lower+.031*max(0,min(1,(1.41-y)/.22))
   if y<.906:
    t=max(0,min(1,(.906-y)/.19))
    u,v=x-s*.287,z+.042
    a=s*t*.99
    x=s*.287+u*cos(a)-v*sin(a)-s*.022*t*t
    z=-.042+u*sin(a)+v*cos(a)-.068*t*t-.026*t
  elif y<.65:
   t=max(0,min(1,(.65-y)/.51))
   x+=s*.031*t
   z+=.043*sin(t*pi)-.04*t
   if y<.19:
    a=.49*min(1,(.19-y)/.1)
    y,z=.12+(y-.12)*cos(a)-z*sin(a),(y-.12)*sin(a)+z*cos(a)
    x+=s*max(0,z)*.45
  # A gentle lift at the shoulder blades changes to flexion at the neck.
  z+=.088*max(0,min(1,(y-1.12)/.44))
  if y>1.505:
   t=max(0,min(1,(y-1.505)/.089))
   a=.37*t;b=.34*t
   y,z=1.525+(y-1.525)*cos(a)-(z-.109)*sin(a),.109+(y-1.525)*sin(a)+(z-.109)*cos(a)
   x,z=x*cos(b)+(z-.12)*sin(b),.12+(z-.12)*cos(b)-x*sin(b)
  verts[i]=(x,-z,y)
  r,g,b,_=cols[i]
  if r==0 and g>.02 and b>.02:cols[i]=color(0xfff1d5,g)
  if g==0 and b>.01:cols[i]=color(0xafa69a,r)
 # From the turned chin down to the breastplate in final pose space.
 for j in range(39):
  f=j/19-1
  path=[]
  for k in range(16):
   t=k/15
   x=.04*(1-t)+.067*f*(1-.59*t)+.006*sin(10*t+j)+.009*sin(6*t)
   y=1.553+.048*abs(f)**3-t*(.226-.047*f*f+.021*sin(j*2.47))
   z=.259+.035*sin(t*pi)-.053*f*f*(1-t)-.023*f*(1-t)+.009*sin(j*4)+.004*sin(8*t+j)
   path.append(Vector((x,y,z)))
  lock(path,.012,[silver,0xd8d2c8,0xfff7e1,0xb8b8b9][j%4])
 return finish_mesh('Bhishma',set())

# Tailor the queen's cloth in continuous panels. Keep the motion mask on UV0;
# UV1 addresses the locally woven brocade in royalSilk.ts.
def king_regalia():
 global verts,faces,cols
 verts=[];faces=[];cols=[]
 jade=0x429e92
 uv={}
 def panel(n,m,rect,shape):
  x,y,w,h=rect
  for j in range(m+1):
   for i in range(n+1):
    u,t=i/n,j/m
    k=point(*shape(u,t),0xffffff)
    uv[k]=((x+w*u)/512,1-(y+h*(1-t))/512)
    if i and j:faces.append((k-n-2,k-n-1,k,k-1))
 # Tailored, flared tunic. The girdle follows its taper.
 rows=[(.557,.247,.191),(.71,.232,.179),(.86,.204,.153),(1.014,.168,.133),(1.13,.161,.121),(1.24,.194,.14),(1.345,.217,.158),(1.427,.222,.132),(1.477,.194,.115),(1.504,.124,.094),(1.524,.07,.066)]
 def coat(u,t):
  a=u*2*pi-pi;y=.557+.967*t
  w,d=next((blend(w,W,(y-h)/(H-h)),blend(d,D,(y-h)/(H-h))) for (h,w,d),(H,W,D) in zip(rows,rows[1:]) if y<=H+.0001)
  f=.008*sin(22*a+t*2)*(1-t)**2
  return ((w+f)*sin(a),y,.019+(d+f)*cos(a))
 panel(76,21,(2,3,508,244),coat)
 def belt(u,t):
  a=u*2*pi
  return ((.193-.02*t)*sin(a),.941+.093*t,.019+(.152-.012*t)*cos(a))
 panel(60,3,(3,457,381,47),belt)
 for y,w,d in [(.941,.195,.154),(1.034,.175,.142)]:
  cloth([(y-.005,w,d,.019),(y+.004,w,d,.019),(y+.005,w-.019,d-.018,.019)],gold,n=48)
 oval(0,.986,.175,.038,.037,.009,gold,16)
 oval(0,.986,.182,.022,.024,.009,jade)
 # A wide pleated back and two narrow front panels tucked into the belt.
 def back(u,t):
  x=u*2-1
  return ((.292-.071*t)*x,.331+1.148*t+.062*x*x*(1-t),-.237+.047*t*t+.083*t**15+.055*x*x*t+.012*sin(37*u+2*t))
 panel(38,23,(5,261,172,184),back)
 for side in [-1,1]:
  def stole(u,t):
   x=u-.5
   if t<.69:
    v=t/.69
    X=.093+.064*v-.018*sin(pi*v)+x*(.098+.044*v)
    y=1.003+.478*v
    w,d=next((blend(w,W,(y-h)/(H-h)),blend(d,D,(y-h)/(H-h))) for (h,w,d),(H,W,D) in zip(rows,rows[1:]) if y<=H)
    z=.02+(d+.024*min(1,v*7))*sqrt(max(.21,1-(X/(w+.019))**2))+.006*sin(18*u+t*3)
    if v>.73:z=blend(z,.119-.073*x,(v-.73)/.27)
   else:
    a=(t-.69)/.31*pi
    X=.157+x*.142
    y=1.481+.04*sin(a)
    z=.022+(.097-.073*x)*cos(a)-.059*(a/pi)**3
   return (side*X,y,z)
  panel(12,24,(195,260,73,185),stole)
  oval(side*.131,1.37,.168,.027,.027,.018,gold)
  oval(side*.131,1.37,.182,.016,.016,.009,jade)
 # Tiered solar diadem with shell-shaped ribs and a central green stone.
 cloth([(1.737,.101,.122,.048),(1.776,.113,.134,.048),(1.806,.101,.12,.048),(1.85,.077,.095,.048),(1.871,.037,.049,.048),(1.887,.004,.005,.048)],0xb97327,.004,16,48)
 for y,w,d,h,col in [(1.741,.107,.13,.011,trim),(1.759,.111,.134,.021,0x307e75),(1.773,.115,.136,.009,gold),(1.82,.096,.116,.011,gold),(1.855,.074,.093,.013,trim),(1.876,.04,.053,.012,gold)]:
  band(y,w,d,.048,h,col)
 for i in range(16):
  a=i*pi/8
  oval(.098*sin(a),1.8,.048+.12*cos(a),.009,.034,.01,trim,8,5,-.31*sin(a))
  oval(.11*sin(a),1.758,.048+.135*cos(a),.005,.006,.005,trim,7,4)
 for i in range(12):
  a=i*pi/6
  oval(.025*sin(a),1.78+.038*cos(a),.183,.008,.018,.009,gold,7,5,-a)
 oval(0,1.78,.187,.023,.033,.009,trim)
 oval(0,1.78,.194,.016,.024,.008,jade)
 oval(0,1.897,.048,.018,.033,.018,gold)
 finish_mesh('Rajavastra',set(),woven=uv)

def royal_sari(arm):
 uv={}
 def panel(cols,rows,rect,shape):
  x,y,w,h=rect
  for j in range(rows+1):
   for i in range(cols+1):
    u=i/cols;t=j/rows
    p=shape(u,t)
    k=point(*p[:3],0xffffff,p[3] if len(p)>3 else 1)
    uv[k]=((x+w*u)/1024,1-(y+h*(1-t))/1024)
    if j and i:
     face=(k-cols-2,k-cols-1,k,k-1)
     faces.append(face)
 def skirt(u,t):
  a=(u-.5)*2*pi
  # A gathered fan at the front, falling into broader folds around the back.
  fan=exp(-((a+.14)/.54)**4)
  wave=sin(19*a+.53*sin(a*4+t*3)+t*.7)
  pleat=sin(34*a+t*1.1+.5*sin(6*a))
  f=((1-fan)*.009*wave+fan*.014*pleat)*(1.1-.79*t**3)
  w=.266-.049*t+.012*sin(t*3.4)-.04*t**6
  d=.217-.051*t-.016*t**6
  return ((w+f)*sin(a),.105+t*.956+(.008*wave+.009*cos(4*a))*(1-t),.013+(d+f+.018*fan)*cos(a),.98+(.17*wave*(1-fan)+.34*pleat*fan))
 panel(176,16,(3,3,1018,504),skirt)
 def bodice(u,t):
  a=(u-.5)*2*pi
  path=[(.99,.191,.146),(1.095,.167,.129),(1.15,.162,.124),(1.25,.186,.138),(1.347,.216,.155),(1.427,.223,.13),(1.478,.194,.111),(1.503,.123,.094),(1.523,.071,.066)]
  y=.99+t*.533
  w,d=next((blend(w,W,(y-h)/(H-h)),blend(d,D,(y-h)/(H-h))) for (h,w,d),(H,W,D) in zip(path,path[1:]) if y<=H+.0001)
  return (w*sin(a),y,.019+d*cos(a))
 panel(64,18,(330,524,676,234),bodice)
 start=len(verts)
 for side in [-1,1]:
  def sleeve(u,t):
   a=(u-.5)*2*pi
   s=sin(t*pi*.92)**.66
   w=(.066+.016*s)*(1-.87*t**9)
   d=(.073+.02*s)*(1-.84*t**11)
   return (side*(.228-.032*t)+w*sin(a),1.246+.252*t,.016*t+d*cos(a)-.005)
  panel(32,13,(330,780,400,137),sleeve)
 arm.update(range(start,len(verts)))
 def pallu(u,t):
  # From the opposite hip over the shoulder, then freely down the back.
  x=u-.5
  ripple=.009*sin(23*u+4*t)+.004*sin(45*u-6*t)
  if t<.32:
   q=t/.32
   y=1.014+.47*q
   a=-.66+1.42*q+x*(1.49-.65*q)+.08*sin(5*q)
   w=.188-.013*sin(5*q)+.008*cos(7*q)-.012*exp(-60*q*q)
   d=.157+.037*sin(2.51*q)**2-.029*q**6-.009*exp(-36*q*q)
   X=blend(w*sin(a),.136+.113*x,(q-.8)*5)
   Z=blend(.018+(d+ripple*min(1,q*4))*cos(a),.128-.094*x+ripple,(q-.8)*5)
   return (X,y,Z)
  if t<.46:
   a=(t-.32)/.14*pi
   return (.136+.113*x,1.484+.045*sin(a),.014+(.114-.094*x+ripple)*cos(a))
  q=(t-.46)/.54
  return (.136-.088*q+x*(.113+.218*q),1.484-.957*q+.034*q*sin(6*u),-.1+.094*x*(1-q)**5-.102*(1-exp(-5*q))+ripple-.022*q)
 panel(26,50,(6,522,296,493),pallu)
 def belt(u,t):
  a=(u-.5)*2*pi
  return ((.222-.021*t)*sin(a),.982+.089*t+.012*sin(a),.018+(.198-.017*t)*cos(a))
 panel(72,4,(330,937,682,77),belt)
 for y,w,d in [(1.071,.202,.182),(.981,.223,.199)]:
  cloth([(y-.002,w,d,.018),(y+.009,w-.005,d-.005,.018),(y,.158,.126,.018)],gold,n=72,slant=.012)
 for j in range(3):
  band(.986+.041*j,.226-.01*j,.201-.008*j,.018,.009,gold,slant=.012)
 oval(0,1.026,.219,.03,.03,.009,gold,16,8)
 oval(0,1.026,.226,.017,.018,.007,0x469684,16,8)
 return uv

def build(name,rank=None,resting=False,weapon=None):
 global v,verts,faces,cols
 female=name in ['queen','sari'];vendor=name in ['vendor','elder'];armor=name=='guard';elder=name=='elder'
 if resting:vendor=False
 v=shape(female);verts=[];faces=[];cols=[]
 skin={'guard':0xa3623d,'elder':0x965738,'vendor':0xb87651,'queen':0xc68056,'sari':0x995d43,'youth':0xb27954}.get(name,0xab603c)
 # Each profile adjusts the jaw, nose bridge, brow and cheek volume separately.
 jawWidth,bridge,brow,cheek={'guard':(1.18,.009,.006,.004),'elder':(.99,.012,.005,-.005),'vendor':(1.09,.004,.002,.008),'queen':(.86,.003,.001,.005),'sari':(.96,-.001,.002,.003),'youth':(.94,.008,.004,.001),'prince':(1.1,.009,.005,.003)}[name]
 if rank is not None:
  skin=[0x984f2b,0xae6239,0x793e24][rank]
  jawWidth=[1.08,1.21,.98][rank]
  bridge=[.007,.004,.012][rank]
 locks=0xd5d3ce if resting else 0x8d8074 if elder else 0x302120
 # Pose the A-stance into a relaxed rest stance with open fingers.
 joints=[Vector(tuple(sum(t)/len(t) for t in zip(*points('joint-l-'+k)))) for k in ['shoulder','elbow','hand']]
 a,b,c=joints;d=Vector((.257,1.151,-.018));e=Vector((.262,.898,.075))
 r1=(b-a).rotation_difference(d-a);r2=(c-b).rotation_difference(e-d)
 ids={}
 arm_vertices=set()
 for f in groups['body']:
  center=tuple(sum(t)/len(t) for t in zip(*(v[i] for i in f)))
  X,Y,Z=center
  if Y<1.46 and (abs(X)<.174 or Y<1.28 and abs(X)<.218):continue
  if Y<.82:continue
  for i in f:
   if i in ids:continue
   x,y,z=v[i];col=skin;shade=.94
   if abs(x)>.157 and y<1.52:
    p=Vector((abs(x),y,z))
    q=(a+r1@(p-a)).lerp(d+r2@(p-b),max(0,min(1,(abs(x)-b.x+.045)/.09)))
    q=p.lerp(q,max(0,min(1,(abs(x)-.16)/.085)))
    x,y,z=copysign(q.x,x),q.y,q.z
   elif y>1.55:
    if abs(x)<.028 and abs(y-(1.604 if not female else 1.606))<.0055*(1-(x/.032)**2) and z>.147:col=0x9e5643
    shade=1-.13*exp(-((y-1.68)/.013)**2)-.28*exp(-((y-1.555)/.028)**2)
    if y>1.726+min(0,z-.142)*.77:col=locks
   if y>1.55:
    jaw=max(0,1-abs(1.6-y)/.085)
    x*=1+(jawWidth-1)*jaw
    if z>.09:
     z+=bridge*exp(-((y-1.649)/.022)**2-(x/.015)**2)
     z+=brow*exp(-((y-1.701)/.011)**2-((abs(x)-.032)/.024)**2)
     z+=cheek*exp(-((y-1.651)/.024)**2-((abs(x)-.043)/.021)**2)
     if abs(x)<.045 and z>.12:
      # Close the resting lips gently and lift their corners without a sharp crease.
      u=abs(x)/.028
      falloff=exp(-((y-1.604)/.016)**2)*blend(1,0,(u-1)/.55)
      y+=falloff*(.0038*u*u-.19*(y-1.604))
    if z>.136 and female and y<1.625:z-=.004*jaw
   if y<.859 and abs(x)>.19:
    z=.096+(z-.096)*1.21
   # Tuck the base of the neck under the tailored collar. Keep the jaw unchanged.
   if 1.455<y<1.558 and abs(x)<.165:
    fit=min(1,max(0,(1.558-y)/.034))
    radial=hypot(x/.072,(z-.018)/.066)
    if radial>1:
     scale=blend(1,1/radial,fit)
     x*=scale;z=.018+(z-.018)*scale
   ids[i]=point(x,y,z,col,shade)
   # Pigment belongs to the deformed facial surface, including under the jaw.
   if 1.54<y<1.7 and z>.04 and abs(x)<.092 and not female:
    density=0
    if name in ('prince','elder') or armor and rank in (None,0):
     edgeY=1.588+.033*min(1,(abs(x)/.064)**2.45)+.53*max(0,.118-z)
     jaw=blend(0,1,(edgeY-y+.006)/.012)*blend(0,1,(z-.055)/.025)
     chin=blend(0,1,(z-.079+abs(x)*.37)/.024)
     sideburn=blend(0,1,(abs(x)-.058)/.009)*blend(0,1,(.098-z)/.018)*blend(0,1,(z-.056)/.014)
     density=max(jaw*chin,sideburn*.93)
    if name in ('prince','elder','vendor') or rank in (0,1):
     u=abs(x)/.036
     moustache=exp(-((y-1.616+.003*u*u)/.0046)**2)*blend(0,1,(1-u)*5)*blend(0,1,(z-.125)/.018)
     density=max(density,.78*moustache)
    if density:
     tint=color(0xbba996 if elder else 0x281a18,.82+.18*sin(847*x+530*y))
     cols[-1]=tuple(blend(a,b,density) for a,b in zip(cols[-1],tint))
   if abs(x)>.15 and y<1.48:arm_vertices.add(ids[i])
  # The arm is posed before testing sleeve coverage. Occluded skin must
  # never be drawn through the sleeve cap as its shoulder rotates.
  coords=[verts[ids[i]] for i in f]
  h=sum(p[2] for p in coords)/len(coords)
  if rank is not None and h<1.375:continue
  if h>(1.294 if vendor or female else 1.374) and min(p[2] for p in coords)<1.509:continue
  faces.append(tuple(ids[i] for i in f))
 for side in [-1,1]:
  x=(.032 if female else .0315)*side;y=1.681 if female else 1.684;z=.1306 if female else .1352
  # Almond-shaped aperture, warm sclera and an iris partly overlapped by the upper lid.
  oval(x,y,z,.0146,.0072,.0152,0xdccab4,20,14)
  oval(x,y+.0008,z+.0141,.0057,.0054,.0019,0x583826,18)
  oval(x,y+.0006,z+.0156,.0034,.0037,.001,0x1e1212)
  oval(x-.002,y+.0025,z+.0167,.0011,.00096,.0005,0xe8cbae,6,4)
  for i in range(14):
   t=i/13;u=2*t-1;arc=sin(pi*t)
   px=x+side*.015*u;pz=z+.0154-.009*u*u
   oval(px,y+.0051*arc+.0006*u,pz,.0021,.00115,.00135,0x4c2b21,7,4,side*(.62-1.1*t))
   oval(px,y-.0052*arc+.001*u,pz-.0009,.002,.00145,.0017,skin,7,4)
   oval(side*(.012+t*.043),y+.014+.0036*arc+.0006*t,z+(.029 if female else .024)+brow-.016*t*t,.0041,.0024-.0012*t,.0023,0x655046 if elder else 0x412925,8,5,side*(.3-t*.75))
  oval(side*.083,1.632,.054,.006,.021,.006,gold)
  oval(side*.083,1.611,.054,.011,.013,.009,trim)
  wrist=len(verts)
  for yy,rr,zz in [] if rank is not None else [(.953,.031,.057),(.928,.029,.066)]:
   band(yy,rr,rr,zz,.015,gold,side*(.23 if yy>1 else .26))
  arm_vertices.update(range(wrist,len(verts)))
  # Gathered dhoti and slippers.
  if not female:cloth([(.114,.044,.055,.022),(.16,.056,.071,.023),(.21,.08,.084,.012),(.32,.087,.096,0),(.45,.08,.092,.028),(.51,.085,.099,.041),(.59,.089,.099,.024),(.72,.074,.088,.017),(.9,.061,.073,.02),(.98,.07,.09,.02)],ivory if not armor else edge,.007,10,32,side*.105)
  if not female:band(.163,.068,.082,.022,.024,gold,side*.105)
  oval(side*.105,.072,.071,.063,.065,.142,0x542821)
  oval(side*.105,.031,.073,.065,.023,.148,0x301920)
  band(.114,.061,.077,.028,.018,gold,side*.105)
  oval(side*.105,.079,.18,.034,.018,.038,gold)
 coat=len(verts)
 # Brocade coat, piping, pleats, border and small gold motifs.
 if name!="queen":cloth([(.677,.227,.179,.012),(.692,.229,.18,.012),(.728,.224,.172,.012),(.8,.21,.156,.016),(.93,.189,.146,.02),(1.02,.167,.125,.022),(1.14,.156,.121,.024),(1.25,.186,.133,.023),(1.347,.216,.156,.02),(1.427,.223,.129,.018),(1.478,.194,.111,.013),(1.503,.123,.094,.012),(1.523,.071,.066,.019)],silk,.006,19,72)
 endcoat=len(verts)
 # A raised edge with gold piping closes the coat around the neck.
 cloth([(1.501,.134,.106,.013),(1.516,.1,.085,.016),(1.531,.084,.076,.018),(1.535,.069,.061,.018)],edge,n=52)
 band(1.529,.088,.079,.018,.007,trim)
 if not vendor and not female:
  for y,w,d in [(.695,.24,.189),(.73,.234,.184),(1.009,.178,.14),(1.069,.174,.142)]:
   band(y,w,d,.019,.012,gold)
  for i in range(32):
   t=i*pi/16
   oval(.236*sin(t),.713,.186*cos(t)+.016,.007,.012,.007,trim,6,4)
  band(1.039,.18,.141,.02,.052,dark)
  for i in range(21):oval(.181*sin(i*.3),1.039,.142*cos(i*.3)+.02,.009,.009,.009,gold,6,4)
 old_sash=len(verts)
 # Woven shoulder wrap with contrasting selvedges.
 if not vendor and name!="queen":
  for sign in [-1,1]:
   for j in range(26):
    for i in range(21):
     t=j/25;u=i/20
     x=-.141+.26*t+(u-.5)*.117
     depth=(.158+.021*sin(t*pi)-.043*t**9)*sqrt(max(.13,1-(x/.237)**2))
     point(x,1.068+t*.446,.02+sign*(depth+.006*sin(u*25+t*6)),gold if i in [0,1,4,16,19,20] else edge,.86+.14*cos(u*26))
     k=len(verts)-1
     if j and i:faces.append((k-22,k-21,k,k-1)[::sign])
 end_sash=len(verts)
 if not vendor:
  for j in range(3 if rank is None else 1):
   for k in range(31):
    t=k*pi/30
    oval((.121+j*.011)*cos(t),1.497-(.071+j*.015)*sin(t),.029+(.122+j*.013+(.041 if name=="queen" else 0))*sin(t),.008,.008,.008,gold,6,4)
  oval(0,1.397,.221 if name=="queen" else .18,.027,.039,.01,gold)
  oval(0,1.397,.231 if name=="queen" else .19,.016,.024,.007,0x469684 if name=="queen" else 0x047c82)
 if not vendor and not female:
  for side in [-1,1]:
   if rank is not None:
    cloth([(1.313,.061,.065,.002),(1.354,.077,.075,.005),(1.41,.081,.086,.012),(1.45,.058,.063,.014)],silk,.002,12,36,side*.204)
   else:cloth([(1.313,.061,.065,.002),(1.354,.077,.075,.005),(1.41,.089,.097,.01),(1.47,.076,.089,.012),(1.498,.042,.067,.014),(1.505,.002,.005,.014)],silk,.003,12,36,side*.204)
   band(1.329,.072,.073,.004,.014,gold,side*.204)
   band(1.349,.078,.077,.005,.008,trim,side*.204)
   for k in range(8 if rank is None else 0):
    oval(side*(.136+k*.015),1.468-.003*k,-.082+.0009*k*k,.007,.013,.01,gold,7,5)
  for row in range(3 if rank is None else 0):
   for k in range(31):
    t=k*pi/30
    oval((.161-row*.004)*cos(t),1.475-(.061+row*.014)*sin(t),-.015-(.112+.008*row)*sin(t),.008,.007,.007,trim if row==1 else gold,6,4)
  for i in range(17):
   t=i*pi/8
   oval(.036*sin(t),1.306+.046*cos(t),-.154,.006,.017,.006,gold,8,5,-t)
  oval(0,1.306,-.161,.018,.021,.009,edge)
 if name=='prince':
  start=len(verts)
  # Fluted bracers, paired piping and tied hair.
  for side in [-1,1]:
   cloth([(.925,.037,.038,.068),(.955,.042,.042,.059),(1.054,.052,.055,.023),(1.086,.055,.056,.012)],dark,.003,11,32,side*.262)
   for h,r,z in [(.936,.042,.065),(.964,.045,.056),(1.061,.057,.021),(1.08,.058,.013)]:band(h,r,r,z,.012,gold,side*.262)
  arm_vertices.update(range(start,len(verts)))
 if vendor or female and name!="queen":
  start=len(verts)
  for side in [-1,1]:
   cloth([(1.255,.064,.068,-.006),(1.3,.075,.076,.003),(1.415,.082,.094,.017),(1.476,.063,.082,.016),(1.493,.017,.023,.014)],edge if female else silk,.005,9,32,side*.208)
   band(1.269,.072,.074,-.005,.017,trim,side*.208)
  arm_vertices.update(range(start,len(verts)))
 skirt=len(verts)
 if vendor:
  cloth([(.518,.252,.19,.01),(.542,.254,.191,.012),(.693,.246,.186,.02),(.88,.224,.169,.02),(1.012,.19,.141,.022)],silk,.008,16)
  band(.54,.261,.201,.016,.012,edge)
  belt=len(verts)
  band(1.017,.205,.167,.016,.082,edge,slant=.019)
  for j in range(4):band(1.018+.016*j,.208,.171,.016,.008,ivory,slant=.019)
  scarf=len(verts)
  # Follow the tunic from its skirt to the shoulder, including the wrapped belt.
  path=[(.676,.229),(.79,.212),(.88,.2),(1.016,.199),(1.11,.165),(1.245,.172),(1.346,.196),(1.43,.171),(1.48,.141),(1.5,.111)]
  for j in range(33):
   for i in range(17):
    u=i/16;t=j/32
    y=.676+.824*t
    depth=next(blend(z,Z,(y-h)/(H-h)) for (h,z),(H,Z) in zip(path,path[1:]) if y<=H)
    x=.119+.102*(u-.5)+.011*sin(t*5)
    point(x,y,depth-.041*u*u+.004*sin(u*26+t*7),edge if i in [1,2,4,12,14,15] or j in [1,3,5] else gold if i in [0,16] else ivory)
    k=len(verts)-1
    if i and j:faces.append((k-18,k-17,k,k-1))
 woven=royal_sari(arm_vertices) if name=="queen" else None
 if name=="sari":
  cloth([(.124,.273,.211,.01),(.153,.271,.212,.01),(.3,.254,.192,.009),(.55,.24,.19,.02),(.74,.243,.183,.02),(.927,.208,.161,.02),(1.078,.172,.134,.018)],edge,.013,21,84)
  for y in [.142,.18,.192]:band(y,.284,.229,.01,.014,gold)
  for j in range(6):band(.961+j*.022,.209-.004*j,.172-.004*j,.02,.026,silk if j%5 else gold,slant=.056)
  scarf=len(verts)
  for j in range(35):
   for i in range(21):
    u=i/20;t=j/34
    point(.119+.154*(u-.5)+.055*sin(3*t),.48+1.02*t,-.191+.105*t**5+.009*sin(27*u+7*t),gold if i in [0,2,18,20] or j in [2,4] else silk)
    k=len(verts)-1
    if i and j:faces.append((k-1,k,k-21,k-22))
 endscarf=len(verts)
 hairline=len(verts)
 # Hair follows the temples and nape.
 oval(0,1.73,.047,.094,.088,.113,locks,28,16)
 for j in range(21):
  t=j*pi/20
  oval(.084*cos(t),1.689,-.078*sin(t)+.035,.017,.077+.012*cos(6*t),.033,locks,10,9,.11*cos(t))
 if name in ['prince','queen','youth']:
  for j in range(31):
   t=(j+1)*pi/32
   for k in range(4):
    x=.091*cos(t)+.009*sin(3*t+1.3*k)
    y=1.669-.047*k+.029*cos(t*8)+.047*(j%3==0)+.032*cos(t*3)
    z=.026-.1*sin(t)-.008*k
    oval(x,y,z,.016,.069-.005*k,.023,0x392321 if j%3==0 else locks,9,7,.22*sin(j+k))
 if resting:return recumbent(arm_vertices)
 cap=len(verts)
 if name in ['queen','youth']:
  for j in range(17):
   t=j*pi/8
   h=.026+.023*max(0,cos(t))**8
   oval(.095*sin(t),1.743+h,.051+.116*cos(t),.017,h,.013,gold,10,7)
  band(1.742,.109,.124,.051,.022,trim)
  band(1.764,.101,.121,.049,.009,gold)
  oval(0,1.771,.18,.013,.018,.009,edge)
  if name=='youth':
   old_feather=len(verts)
   for k,col in enumerate([0x097b68,0xd8b23d,0x065a78,0x1a274f]):
    oval(-.084,1.884,.046+k*.004,.044-.009*k,.103-.025*k,.005,col,16,8,.46)
  if female:oval(0,1.776,-.05,.084,.084,.089,locks)
 elif vendor:
  for j in range(6):band(1.726+.019*j,.112-.001*j,.125-j*.001,.042,.03,ivory if j%4 else edge,slant=.014*cos(j))
  oval(0,1.817,.044,.102,.037,.11,ivory)
 elif armor and rank is not None:
  from ranks import equip
  equip(rank,skin,weapon)
 elif armor:
  cloth([(1.72,.099,.117,.051),(1.759,.106,.118,.048),(1.814,.084,.093,.037),(1.86,.027,.037,.035),(1.887,.001,.001,.034)],gold,.003,16)
  band(1.728,.109,.123,.05,.022,edge)
 else:
  oval(0,1.815,-.061,.074,.084,.075,locks,20,14)
  band(1.798,.076,.076,-.061,.012,gold)
  for i in range(1 if female else 4):
   band(1.732+i*.014,.102,.119,.051,.018,trim if i in [0,3] else silk,slant=.012)
  if female:
   for j in range(11):oval(.014*sin(j*pi/2),1.66-j*.04,-.078-.044*sin(j*.25),.035,.048,.034,locks)
 endcap=len(verts)
 oval(0,1.711,.159,.005,.009,.003,edge)
 if rank is not None:name='File'+str(rank)
 parts={}
 if name=='prince':
  # The king shares the prince's anatomy, with separate dress and crown.
  parts.update(dict.fromkeys(range(coat,end_sash),2))
  parts.update(dict.fromkeys(range(cap,endcap),2))
 if name=='youth':
  # Preserve the original costume for the separately posed universal form.
  for i in range(coat,end_sash):
   if verts[i][2]<1.081 or i>=old_sash:parts[i]=6
  parts.update(dict.fromkeys(range(old_feather,endcap),6))
  parts.update(dict.fromkeys(range(hairline,cap),5))
 if vendor or name=='sari':
  # Mark interchangeable pieces in the second UV channel.
  parts.update(dict.fromkeys(range(cap,endcap),1))
  parts.update(dict.fromkeys(range(scarf,endscarf),2))
  if female:parts.update(dict.fromkeys(range(coat,endcoat),4))
  if vendor:parts.update(dict.fromkeys(range(skirt,belt),3))
 return finish_mesh(name,arm_vertices,parts,woven)

def finish_mesh(name,arm_vertices,parts=None,woven=None):
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update()
 # The unused first UV coordinate stores an explicit skinning mask.
 uv=mesh.uv_layers.new(name='Weights')
 for loop in mesh.loops:uv.data[loop.index].uv=(float(loop.vertex_index in arm_vertices),1.-(parts.get(loop.vertex_index,0) if parts else 0))
 if woven:
  fabric=mesh.uv_layers.new(name='Brocade')
  for loop in mesh.loops:fabric.data[loop.index].uv=woven.get(loop.vertex_index,(.86,.17))
 attr=mesh.color_attributes.new(name='Color',type='FLOAT_COLOR',domain='POINT')
 for item,vert,col in zip(attr.data,mesh.vertices,cols):
  x,z,y=vert.co
  # Local fill and occlusion preserve facial planes even in the shade.
  light=vert.normal.dot(Vector((-.65,-.46,.62)))
  factor=.74+.47*light
  if y>1.54:
   factor=.78+.48*light
   factor*=1-.13*exp(-((y-1.681)/.011)**2)
  if y>1.72 and col[2]>.5:factor=1.12
  item.color=tuple(min(1,max(.12,factor)*c) for c in col[:3])+(1.,)
 for f in mesh.polygons:f.use_smooth=True
 obj=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(obj)
 obj.data.materials.append(mat)
 return obj
def rein_grip():
 # Build in saddle coordinates along the last segment of each leather rein.
 # Transform into the prince's local space so the grip inherits his whole stride.
 global verts,faces,cols
 verts=[];faces=[];cols=[]
 skin=0xab603c
 for side in (-1,1):
  start=len(verts);first_face=len(faces)
  def tube(path,col):
   pts=[Vector(p[:3]) for p in path]
   def section(t,j):
    tangent=(pts[min(len(path)-1,j+1)]-pts[max(0,j-1)]).normalized()
    u=tangent.cross(Vector((0,1,0))).normalized()
    v=tangent.cross(u)
    q=pts[j]+path[j][3]*(u*cos(t)+v*sin(t))
    point(*q,col,.93+.07*sin(t))
   surface(12,len(path),section)
  # Wrist, outside of the palm and the pad at the base of the thumb.
  # Sections across the carpal arch narrow above the cuff, then spread into the knuckles.
  palm=[(-.136,.009,-.005,.002,.002),(-.122,.01,-.006,.025,.026),
        (-.103,.011,-.009,.032,.031),(-.079,.013,-.011,.033,.039),
        (-.051,.017,-.009,.035,.05),(-.025,.019,-.004,.037,.053),
        (-.008,.021,-.003,.033,.049),(.006,.028,-.002,.021,.042),
        (.017,.035,0,.002,.002)]
  def pad(t,j):
   z,x,y,w,h=palm[j]
   point(x+w*cos(t),y+h*sin(t),z,skin,.92+.08*sin(t))
  surface(20,len(palm),pad)
  oval(-.001,.006,-.033,.028,.039,.034,skin,18,12)
  for i in range(4):
   y=.028-.021*i
   r=[.011,.0115,.0108,.0094][i]
   tube([(.028,y-.022,-.029,.014),(.038,y-.009,-.006,r*1.23),(.038,y,.014,r*1.12),(.026,y,.03,r),(.005,y,.035,r),(-.013,y,.031,r),(-.023,y,.016,r),(-.023,y,-.002,r*.89),(-.022,y,-.008,.001)],skin)
  tube([(.006,.012,-.043,.015),(-.01,.03,-.03,.018),(-.023,.045,-.012,.015),(-.029,.044,.009,.013),(-.025,.034,.025,.012),(-.018,.029,.032,.008),(-.014,.028,.034,.001)],skin)
  axis=Vector((.013,.162,-.186)).normalized()
  across=Vector((1,0,0));normal=across.cross(axis).normalized()
  for j in range(start,len(verts)):
   x,nz,y=verts[j]
   q=Vector((.265,2.12,.534))+axis*(y-.05)+across*x-normal*nz
   verts[j]=(side*q.x/1.055,-q.z/1.055,(q.y-.726)/1.055)
  if side<0:
   for j in range(first_face,len(faces)):faces[j]=tuple(reversed(faces[j]))
 finish_mesh('ReinGrip',set())

mat=bpy.data.materials.new('Brocade');mat.use_nodes=True
nodes=mat.node_tree.nodes;rgb=nodes.new('ShaderNodeVertexColor');rgb.layer_name='Color'
mat.node_tree.links.new(rgb.outputs['Color'],nodes.get('Principled BSDF').inputs['Base Color'])
def street_clothes(i):
 global verts,faces,cols
 verts=[];faces=[];cols=[]
 # A different fall of cloth at each shoulder, from a short stole to a full wrap.
 side=[1,-1,1,1,-1,-1,-1,1,1][i]
 length=[.72,.47,.81,.57,.62,.9,.51,.76,.41][i]
 width=[.15,.1,.26,.18,.11,.195,.34,.135,.29][i]
 for j in range(26):
  t=j/25
  for k in range(23):
   u=k/22
   y=1.516-length*t+.016*sin(u*4+t*2)
   center=.131-(.23 if i in [2,4,7] else .055 if i in [6,8] else .018)*sin(min(1,t*1.48)*1.57)
   x=side*(center+(u-.5)*min(width,.13+t*.85))
   z=-.202+.196*exp(-t*18)+.045*exp(-((y-1.19)/.116)**2)+.008*sin(u*25+t*4)+.022*t*t*sin(4*t)
   z+=.043*(x/.21)**2
   border=k in (0,2,20,22) or j in (21,24)
   diamond=j>5 and (abs((k+2)%6-3)+abs((j+2)%7-3)==2)
   point(x,y,z,trim if border else silk if diamond and i%2==0 else edge,.83+.17*sin(25*u+4*t))
   n=len(verts)-1
   if k and j:faces.append((n-24,n-23,n,n-1)[::side])
 if i in (0,3,7):
  # Cotton wound over the poll, with overlapping folds.
  height={0:.12,3:.081,7:.162}[i]
  for j in range(6):
   r=.123+.011*sin(j*.76)-j*.002
   band(1.726+height*j/6,r,r+.018,.044,height*.26,edge if j!=1 else trim,slant=(.026 if i==7 else -.018)*cos(.8*j))
  oval(0,1.718+height,.043,.116,.045,.128,edge,22,10)
  for j in range(3):oval(.108*side,1.764-j*.024,-.006,.039,.041,.042,edge)
 elif i in (1,6):
  # Pleated veil over the hair, opening at the temples.
  rows=[(1.832,.015,.02,.026),(1.809,.092,.116,.041),(1.754,.115,.142,.04),(1.703,.121,.145,.039),(1.62,.132,.14,.034),(1.522,.161,.146,.013),(1.46,.205,.159,.005),(1.365,.212,.201,.006),(1.322,.21,.205,.004),(1.205,.19,.225,-.004),(1.195,.19,.226,-.004)]
  for j,(y,w,d,z) in enumerate(rows):
   for k in range(37):
    a=pi+(k/36-.5)*2*(pi if j<3 else 2.58 if j==3 else 2.04 if j<6 else 1.51)
    f=.007*sin(a*14+j*.45)
    point((w+f)*sin(a),y,(d+f)*cos(a)+z,trim if k in (0,2,34,36) or j in (8,10) else edge,.85+.14*cos(a*14+j*.45))
    n=len(verts)-1
    if j and k:faces.append((n-38,n-37,n,n-1))
 elif i in (2,8):
  # Close cropped curls and a low silver knot.
  for j in range(12):
   a=j*pi/6
   oval(.074*sin(a),1.751+.017*sin(3*a),.046+.093*cos(a),.034,.039,.033,hair if i==2 else 0x8d8074)
  if i==8:oval(0,1.653,-.083,.064,.064,.066,0x8d8074)
 else:
  oval(0,1.72,-.077,.081,.077,.074,hair,20,13)
  for j in range(16):
   a=j*pi/8
   oval(.076*sin(a),1.72+.067*cos(a),-.091,.018,.018,.02,ivory if i==4 else 0xf78922,8,6)
  if i==5:
   for j in range(12):
    oval(.017*sin(j*2),1.66-j*.041,-.118-.081*sin(min(1,j/8)*pi/2),.035,.05,.033,hair)
   oval(0,1.193,-.205,.034,.041,.033,gold)
 finish_mesh('Drape'+str(i),set())

if __name__=='__main__':
 for i in range(9):street_clothes(i)
 rein_grip()
 vaijayanti()
 king_regalia()
 for n in ['prince','queen','guard','elder','youth','vendor','sari']:
  obj=build(n)
  if n=='guard':
   for label,ratio in [('rank',.055)]:
    low=obj.copy();low.data=obj.data.copy();low.name=label;bpy.context.collection.objects.link(low)
    import bmesh
    bm=bmesh.new();bm.from_mesh(low.data)
    bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.011 if label=='rank' else .036)
    bm.to_mesh(low.data);bm.free()
    mod=low.modifiers.new('Simplify','DECIMATE');mod.ratio=ratio
 build('elder',resting=True)
 bpy.ops.export_scene.gltf(filepath=str(Path('public/people.glb').resolve()),export_format='GLB',export_apply=True,export_yup=True)
