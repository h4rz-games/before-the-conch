from pathlib import Path
import sys
sys.path.insert(0,str(Path.cwd()))
from sculpt import *
from mathutils.bvhtree import BVHTree
from math import exp

# Withers, barrel, croup and the long arched line from brisket to poll.
oval(0,1.214,.025,.35,.404,.836,white,n=32)
oval(0,1.247,.553,.361,.438,.426,white,n=32)
oval(0,1.252,-.488,.313,.436,.364,white,-.29,28)
loft(0,[(1.16,-.49,.16,.15),(1.41,-.59,.227,.366),(1.63,-.689,.207,.304),(1.87,-.83,.166,.25),(2.04,-.966,.135,.206),(2.164,-1.066,.118,.139),(2.21,-1.114,.055,.082)],white)
loft(0,[(1.641,-1.513,.04,.066),(1.666,-1.526,.086,.112),(1.69,-1.544,.108,.128),(1.72,-1.532,.113,.144),(1.763,-1.504,.119,.148),(1.814,-1.44,.096,.144),(1.868,-1.382,.101,.144),(1.94,-1.311,.138,.163),(2.045,-1.233,.157,.198),(2.152,-1.17,.132,.166),(2.207,-1.155,.089,.097),(2.22,-1.14,.01,.01)],white)
for a in [-1,1]:
 oval(.048*a,1.985,-1.194,.098,.147,.146,white,.38)
 oval(.18*a,1.21,.625,.19,.408,.287,white,.44)
 oval(.172*a,1.22,-.522,.139,.354,.193,white,.38)
 for back in [False,True]:
  x=a*(.197 if back else .183)
  rows=([(0,.73,.04,.04),(.14,.755,.055,.062),(.22,.803,.058,.073),(.45,.833,.044,.053),(.574,.843,.069,.084),(.642,.822,.075,.103),(.772,.693,.095,.151),(.95,.572,.158,.233),(1.16,.63,.146,.213),(1.34,.643,.086,.123)] if back else
  [(0,-.533,.042,.047),(.144,-.522,.048,.061),(.23,-.481,.056,.068),(.467,-.5,.041,.052),(.577,-.548,.064,.073),(.671,-.542,.052,.066),(.8,-.527,.078,.104),(.951,-.472,.104,.139),(1.147,-.497,.137,.193),(1.347,-.5,.079,.091)])
  loft(x,rows,white)
fuse(.018,white)
# Sculpt the sockets into the fused coat. Use its final surface for lids and leather.
eye=(2.041,-1.306)
nose=(1.758,-1.592)
for k,(x,f,y) in enumerate(verts):
 if y<1.64 or f<1.09:continue
 def fall(center,h,w):
  return exp(-((y-center[0])/h)**2-((f+center[1])/w)**2)
 socket=fall(eye,.027,.043)
 brow=fall((2.076,-1.296),.024,.063)
 hollow=fall(nose,.028,.033)
 verts[k]=(x*(1-.081*socket+.051*brow-.15*hollow),f,y)
 shade=1-.55*fall(eye,.039,.063)-.54*fall((1.702,-1.611),.077,.101)-.2*fall((1.665,-1.545),.041,.1)
 colors[k]=tuple(c*shade for c in colors[k])
coat=BVHTree.FromPolygons(verts,faces)
def fit(y,z,dx=0):
 hit=coat.ray_cast((.6,-z,y),(-1,0,0))[0]
 assert hit,(y,z)
 return (a*(hit.x+dx),y,z)
def feature(center,w,h,tilt,layers):
 # Sloping almond rings follow the hollow, including both corners.
 start=len(verts)
 for j,(size,depth,col) in enumerate(layers):
  for i in range(20):
   u=i*tau/20
   z=w*cos(u)*size
   y=h*sin(u)*size*(1-.31*cos(u)**2)+tilt*z
   vertex(fit(center[0]+y,center[1]+z,depth),col)
   if j:
    k=start+j*20+i;l=start+j*20+(i+1)%20
    faces.append((k-20,l-20,l,k))
def strap(path):
 # Each band wraps from the cheek over the nasal bridge.
 pts=[]
 for j in range(13):
  u=j*pi/24
  y,z,dy,dz=path
  origin=V((0,-z,y))
  axis=V((a*cos(u),dz*sin(u),dy*sin(u))).normalized()
  hit=coat.ray_cast(origin+axis*.36,-axis)[0]
  assert hit
  x,f,h=hit+axis*.005
  pts.append((x,h,-f))
 return pts
for a in [-1,1]:
 for back in [False,True]:
  x=a*(.197 if back else .183);z=.736 if back else -.547
  loft(x,[(.004,z-.027,.081,.117),(.029,z-.026,.081,.117),(.106,z,.066,.083),(.129,z+.01,.057,.067)],charcoal)
  circle(x,.132,z+.017,.063,.072,.009,ochre,1,14)
 # Ears, forehead blaze, brow, dark eye, nostrils and lower lip.
 line([(.088*a,2.141,-1.114),(.104*a,2.248,-1.099),(.126*a,2.36,-1.136)],[.049,.044,.004],white,12)
 oval(.107*a,2.254,-1.137,.024,.072,.016,0x985951,-.05)
 feature(eye,.037,.019,.17,[(1.58,-.002,0xe4cdb2),(1.22,.005,0xaf8263),(1.05,.008,0x553833),(.91,.007,0x1c1316),(.76,.008,0x69412b),(.56,.01,0x291719),(0,.013,0x120f14)])
 oval(*fit(2.047,-1.316,.011),.0028,.0032,.004,ivory,n=8)
 feature(nose,.032,.019,.57,[(1.46,-.002,0xc49e84),(1.15,.007,0xa07968),(.94,.005,0x5c3931),(.68,.003,0x281b1c),(0,.002,0x150e10)])
 lip=strap((1.699,-1.544,.04,1))
 line([fit(1.721,-1.474),fit(1.708,-1.512,.002)]+lip,[.001,.003]+[.004]*13,0x583631)
 browband=strap((2.125,-1.197,-.13,1))
 band=strap((1.805,-1.435,.65,1))
 for pts,col in [(browband,red),(band,rim)]:
  line(pts,.014,col)
  for j in [2,5,8,11]:oval(*pts[j],.016,.016,.016,gold,n=8)
 buckle=fit(1.986,-1.235,.012)
 bit=(a*.123,1.742,-1.475)
 line([(.072*a,2.195,-1.092),fit(2.165,-1.147,.004),browband[0],fit(2.055,-1.212,.004),buckle],.014,rim)
 line([buckle,fit(1.95,-1.286,.007),fit(1.899,-1.345,.006),fit(1.853,-1.391,.006),band[0],bit],.012,rim)
 for point,r in [(buckle,.027),(bit,.032)]:
  circle(*point,r,r,.006,gold,0,16)
  oval(*point,.012,.014,.014,ochre,n=8)
 line([(0,1.724,-1.484),(a*.124,1.724,-1.484)],.007,gold)
 line([(.13*a,1.665,-.494),(.337*a,1.41,-.558),(.315*a,1.226,-.708),(.183*a,1.138,-.819),(0,1.139,-.856)],.041,red)
 for i in range(6):
  t=i/5
  oval(a*(.32-.136*t),1.222-.086*t,-.717-.112*t,.021,.023,.021,gold,n=8)
# Comb the mane into a curved sheet of hair with shallow ridges.
for j in range(14):
 u=j/13
 for i in range(81):
  t=i/80
  wave=sin(t*73+2*u)+.57*sin(39*t-4*u)
  y=2.17-.558*t+.089*sin(pi*u)-(.175+.027*sin(t*16)+.009*wave)*u*u
  z=-1.069+.617*t-.051+.194*sin(u*1.74)+.02*sin(6*u)+.004*wave+.059*u*u
  x=-.061+(.223+.058*t)*sin(u*1.63)+.011*wave
  if u>.53:
   hit=coat.ray_cast((.6,-z,y),(-1,0,0))[0]
   if hit:x=max(x,hit.x+.014+.005*wave)
  c=int(139+14*wave+21*sin(u*pi))
  vertex((x,y,z),(c<<16)+((c-32)<<8)+c-60)
  k=len(verts)-1
  if i and j:faces.append((k-82,k-81,k,k-1))
for i in range(6):
 x=.023*(i-2.5)
 line([(x,2.191,-1.09),(x,2.235,-1.172),(x+.008,2.218,-1.241),(x+.017,2.182,-1.299),(x+.03,2.145+.021*sin(i),-1.357)],[.018,.029,.024,.017,.001],mane if i%2 else 0x896348,7)
for i in range(15):
 a=i*2.4
 line([(.04*cos(a),1.497,.874),(.078*cos(a),1.432,1.003),(.069*cos(a),1.149,1.108),(.079*cos(a),.739,1.16+.072*sin(a)),(.091*cos(a),.38+.047*cos(5*a),1.291+.07*sin(a))],[.04,.054,.048,.036,.002],mane if i%3 else 0x826350,8)
oval(0,1.142,-.864,.089,.102,.03,gold)
oval(0,1.14,-.892,.047,.062,.015,jade)
oval(*browband[-1],.027,.036,.02,gold)
oval(0,browband[-1][1],browband[-1][2]-.019,.014,.021,.008,jade)
# Woven caparison hugs the ribcage.
for j in range(30):
 z=-.38+j*.029
 for i in range(33):
  a=(i/32-.5)*3.96
  vertex((.38*sin(a),1.253+.404*cos(a)+.058*(z/.48)**2,z),gold if i in (0,2,30,32) or j in (0,2,27,29) else red)
  k=len(verts)-1
  if i and j:faces.append((k-34,k-33,k,k-1))
for a in [-1,1]:
 for j in range(10):oval(.355*a,1.094,-.364+j*.088,.016,.041,.017,gold,n=8)
export('Steed',True)
oval(0,1.645,.035,.294,.069,.342,rim)
for z in [-.257,.302]:
 line([(-.268,1.491,z),(-.186,1.687,z),(0,1.73,z),(.186,1.687,z),(.268,1.491,z)],.047,wood)
for a in [-1,1]:
 line([(.29*a,1.57,-.157),(.409*a,1.25,-.381),(.414*a,1.13,-.526)],.026,rim)
 circle(a*.414,1.043,-.532,.107,.139,.014,gold,0,16)
 path=[]
 for i in range(10):
  u=i/9
  path.append((a*(.123+.129*sin(u*pi/2)),1.742-.237*u+.453*u*u,-1.475+.755*u))
 line(path+[(.265*a,2.12,-.534)],.011,rim)
export('Saddle')
# Tusker with flared ears, domed forehead, flexed knees, foot nails and trunk.
oval(0,2.048,.108,.891,.969,1.549,skin,n=32)
oval(0,2.351,-1.125,.707,.816,.716,skin,n=28)
for a in [-1,1]:
 oval(.28*a,2.751,-1.329,.356,.496,.461,skin,n=24)
 for end in [-1,1]:
  z=.995 if end>0 else -.804
  loft(.504*a,[(.003,z,.246,.26),(.173,z,.241,.254),(.428,z,.188,.197),(.759,z+.09*end,.217,.222),(.956,z+.113*end,.251,.264),(1.176,z+.03*end,.242,.253),(1.578,z,.324,.411),(2.058,z,.357,.473),(2.457,z,.132,.201)],skin)
line([(0,2.56,-1.46),(0,2.24,-1.803),(0,1.7,-1.963),(.062,1.096,-2.043),(.133,.562,-2.216),(.17,.396,-2.489),(.239,.482,-2.692),(.255,.738,-2.768)],[.346,.31,.251,.181,.149,.119,.099,.089],skin,20)
fuse(.034,skin)

# Sculpt shallow eye sockets into the fused head before fitting the lids.
for k,(x,f,y) in enumerate(verts):
 if f<1.18 or y<2.14:continue
 u=(abs(x)-.484)/.122
 v=(y-2.434)/.083
 hollow=exp(-u*u-v*v)
 verts[k]=(x,f-.044*hollow+.032*exp(-u*u-(v-1.11)**2),y)
 colors[k]=tuple(c*(1-.6*hollow) for c in colors[k])
hide=BVHTree.FromPolygons(verts,faces)
def front(x,y,rise=0):
 hit=hide.ray_cast((x,4,y),(0,-1,0))[0]
 assert hit,(x,y)
 return (x,y,-hit.y-rise)
for a in [-1,1]:
 for end in [-1,1]:
  z=.995 if end>0 else -.804
  for j in [-1,0,1]:oval(.504*a+j*.132,.091,z-.253+.038*abs(j),.057,.064,.029,0x967969)
  for h in [.294,.369]:circle(.504*a,h,z,.222,.224,.026,gold,1,18)
 # Layered lids, dark limbus, amber iris and a pinpoint reflection.
 start=len(verts)
 for j,(w,h,rise,col) in enumerate([
  (.137,.094,-.004,skin),(.108,.076,.024,0x8e7163),(.092,.054,.028,0x362527),
  (.087,.047,.023,0x160f12),(.066,.044,.026,0x45231a),(.042,.04,.031,0x9d5d2c),
  (.031,.036,.034,0x170e14),(.001,.001,.038,0x120c0c)]):
  for i in range(24):
   t=tau*i/24
   vertex(front(a*(.484+w*cos(t)),2.434+h*sin(t)*(1-.34*cos(t)**2)+.15*w*cos(t),rise),col)
   if j:
    k=start+j*24+i;l=start+j*24+(i+1)%24
    faces.append((k-24,l-24,l,k))
 oval(*front(.484*a-.012,2.449,.04),.011,.009,.009,ivory,n=8)
 # Broad cupped ears, with folds confined to the turned rim.
 for j in range(12):
  r=.009+j*.09
  for i in range(42):
   t=i*tau/42
   vertex((a*(.805+r*.562*cos(t)+.11*r*sin(t)),2.353+r*.69*sin(t)+.027*r**4*sin(8*t),-1.24+.355*r*cos(t)-.138*r*r+.037*r**3*sin(5*t)),0x795b57 if j<10 else skin)
   if j:
    k=len(verts)-1;l=k+1 if i<41 else k-41
    faces.append((k-42,l-42,l,k))
 line([(.315*a,2.117,-1.624),(.404*a,1.82,-1.953),(.569*a,1.65,-2.337),(.694*a,1.67,-2.761),(.792*a,1.89,-3.045)],[.148,.127,.084,.054,.005],ivory,18)
 oval(.415*a,1.839,-1.924,.154,.159,.145,gold)
 for j in range(15):
  z=-.817+j*.133
  oval(.96*a,1.819+.091*abs(z),z,.039,.092,.043,gold,n=8)
# Fine creases taper into the skin. Trace each brow of the bend separately.
for j in range(21):
 t=j/20
 y=2.054-t*1.208+.007*sin(j*4)
 x=max(0,(1.72-y)*.12)
 r=(.256-.121*t)*(.886+.091*sin(j*2))
 pts=[]
 for i in range(15):
  u=i/7-1
  pts.append(front(x+r*u,y+.036*u*u+.007*sin(4*u+j),.002))
 line(pts,[.001+.005*sin(pi*i/14) for i in range(15)],0x524347,5)
# Embroidered caparison. A tapering wine-red panel with stepped gilt piping.
def bib(t,u,rise=.024):
 w=.124+.435*t*t
 return front(u*w,2.128+.912*t+.143*abs(u)*(1-t),rise)
start=len(verts)
cols=[0x61111f,ochre,0xffdc79,ochre,0x791529,jade,gold,red,red]
edges=[-1,-.979,-.942,-.904,-.881,-.827,-.775,-.743,-.38]
us=edges+[0]+[-u for u in reversed(edges)]
for j in range(29):
 for i,u in enumerate(us):
  vertex(bib(j/28,u),cols[min(i,len(us)-1-i,8)])
  k=len(verts)-1
  if i and j:faces.append((k-20,k-19,k,k-1))
for t in [0,1]:
 line([bib(t,i/16,.035) for i in range(-16,17)],.019,gold)
for a in [-1,1]:
 for i in range(10):
  t=.052+i*.098
  oval(*bib(t,.856*a,.04),.014,.017,.013,ivory,n=8)
# Repoussé lotus and a cabochon, fitted over the bridge of the trunk.
for i in range(12):
 angle=tau*i/12
 def petal(u,j):
  s=j/8
  r=.078+.145*s
  w=.041*sin(pi*s)**.7*cos(u)
  return front(r*sin(angle)+w*cos(angle),2.754+r*cos(angle)-w*sin(angle),.055+.017*sin(u)*sin(pi*s))
 surface(8,9,petal,gold if i%2 else 0xffdb73)
line([front(.085*sin(i*tau/32),2.754+.085*cos(i*tau/32),.066) for i in range(32)],.015,ochre,8,True)
oval(*front(0,2.754,.076),.078,.078,.058,jade)
for y in [2.231,2.345,2.459]:
 line([front(x,y+h,.044) for x,h in [(0,-.051),(.042,0),(0,.051),(-.042,0)]],.011,gold,6,True)
for j in range(26):
 z=-.85+j*.08
 for i in range(33):
  t=(i/32-.5)*3.68
  vertex((.99*sin(t),2.074+1.005*cos(t)-.139*z*z,z),gold if i in [0,2,4,28,30,32] or j in [0,2,23,25] else red if i%4 else 0x72192a)
  k=len(verts)-1
  if i and j:faces.append((k-34,k-33,k,k-1))
line([(0,2.484,1.391),(0,1.744,1.704),(-.08,.74,1.796)],[.09,.053,.018],skin)
oval(-.08,.694,1.8,.073,.211,.061,charcoal)
export('Tusker',True)
# A curved half-shell of painted timber with inlaid wheel hubs and lotus rosettes.
def arc(y,w,d,r,col):
 line([(w*sin(a*pi/36),y,.119-d*cos(a*pi/36)) for a in range(-22,23)],r,col)
for h,col in [(.759,wood),(.838,gold),(.887,rim)]:
 oval(0,h,0,1.046,.068,1.151,col,n=32)
line([(-1.24,.812,0),(1.24,.812,0)],.085,wood)
for j in range(12):
 for i in range(45):
  t=(i-22)*pi/36
  vertex((1.006*sin(t),.87+(j/11)*(.738-.317*abs(t)/2),.119-1.185*cos(t)),red if i%4 else 0x832019)
  k=len(verts)-1
  if i and j:faces.append((k-46,k-45,k,k-1))
for h in [.871,.99,1.073]:arc(h,1.02,1.199,.035,gold)
for j in range(2):
 line([(1.021*sin(i*pi/36),1.623-.082*j-.158*abs(i*pi/36),.119-1.186*cos(i*pi/36)) for i in range(-22,23)],.031,gold)
for i in range(-10,11):
 t=i*pi/18
 x=1.029*sin(t);z=.119-1.209*cos(t)
 line([(x,1.074,z),(x,1.602-.158*abs(t),z)],.017,ochre)
 oval(x,1.261,z,.053,.079,.056,gold,n=8)
for a in [-1,1]:
 x=1.139*a
 for r,w,col in [(.763,.065,rim),(.714,.043,gold),(.811,.022,gold),(.613,.019,ochre),(.206,.024,gold)]:
  circle(x,.833,0,r,r,w,col,n=52)
 for i in range(16):
  u=i*pi/8
  line([(x,.833+r*cos(u),r*sin(u)) for r in [.097,.228,.538,.704]],[.051,.025,.034,.016],gold,8)
  oval(x+.042*a,.833+.751*cos(u),.751*sin(u),.032,.032,.032,gold,n=8)
 oval(x,.833,0,.194,.161,.161,wood)
 oval(x+.168*a,.833,0,.067,.131,.131,gold)
 oval(x+.214*a,.833,0,.044,.074,.074,jade)
 for i in range(10):
  t=i*pi/5
  oval(.828*a,1.201+.143*cos(t),.13+.143*sin(t),.027,.096,.029,gold,t)
# Sunburst on the prow.
for j in range(14):
 t=j*tau/14
 line([(.18*sin(t),1.472+.18*cos(t),-1.113),(.326*sin(t),1.472+.326*cos(t),-1.113)],[.049,.004],gold)
oval(0,1.472,-1.111,.21,.21,.059,gold)
oval(0,1.472,-1.165,.138,.138,.045,jade)
# The back rail carries the same solar insignia as the prow.
for a in [-1,1]:
 line([(.923*a,.91,.519),(.923*a,1.448,.519),(.733*a,1.354,.792),(.477*a,1.135,1.008)],.033,gold)
 line([(.75*a,.854,.659),(.733*a,1.354,.792)],.022,wood)
for i in range(12):
 t=i*pi/6
 oval(.183*sin(t),1.117+.183*cos(t),1.037,.031,.063,.04,gold,n=10)
oval(0,1.117,1.018,.186,.185,.039,rim)
oval(0,1.117,1.069,.109,.109,.042,gold)
oval(0,1.117,1.11,.061,.061,.019,jade)
export('Chariot')
# Shafts, crossbar, traces and split reins from each bit to the driver's hands.
for a in [-1,1]:
 line([(.56*a,.818,-.51),(.51*a,.804,-1.78),(.534*a,1.3,-3.594)],.053,wood)
line([(-2.223,1.447,-3.463),(2.223,1.447,-3.463)],.055,ochre)
for i in range(4):
 x=(i-1.5)*1.126
 for a in [-1,1]:
  line([(x+a*.103,1.779,-4.664),(x+a*.282,1.691,-4.034),(x+a*.419,1.659,-3.468),(.67*x+a*.288,1.707,-1.898),(-.337+a*.264,2.143,-.465)],.012,rim)
  line([(x+.34*a,1.335,-3.711),(x+.427*a,1.436,-3.461),(x+.394*a,1.184,-2.333),(.71*a,.888,-.958)],.023,wood)
  oval(x+a*.428,1.445,-3.457,.075,.076,.074,gold,n=8)
export('Traces')
bpy.ops.export_scene.gltf(filepath=str(Path('public/procession.glb').resolve()),export_format='GLB',export_apply=True)
