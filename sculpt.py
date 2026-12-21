"""Original animal, harness and chariot meshes. Run from project root with Blender."""
import bpy,bmesh
from math import pi,cos,sin,sqrt
from mathutils import Vector as V
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
tau=2*pi
ivory=0xffefce; white=0xf5e9d9; charcoal=0x2b2022; skin=0x655a5a; mane=0xa78d72
gold=0xf4b949; ochre=0xc07621; red=0xa41c21; jade=0x007478; rim=0x622d21; wood=0x72341b
verts=[];faces=[];colors=[]
mat=bpy.data.materials.new('Painted bronze')
mat.use_nodes=True
rgb=mat.node_tree.nodes.new('ShaderNodeVertexColor');rgb.layer_name='Pigment'
mat.node_tree.links.new(rgb.outputs['Color'],mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
def vertex(p,col):
 x,y,z=p
 verts.append((x,-z,y))
 colors.append(tuple(((col>>k&255)/255)**2.2 for k in [16,8,0]))
def surface(n,m,fn,col,closed=False):
 start=len(verts)
 for j in range(m):
  for i in range(n):
   vertex(fn(i*tau/n,j),col)
   if j or closed:
    k=start+j*n+i;l=start+j*n+(i+1)%n
    back=n if j else -n*(m-1)
    faces.append((k-back,l-back,l,k))
def oval(x,y,z,w,h,d,col,tilt=0,n=16):
 def gen(a,j):
  t=pi*(j/(n//2)-.5);u=h*sin(t);v=d*cos(a)*cos(t)
  return (x+w*sin(a)*cos(t),y+u*cos(tilt)-v*sin(tilt),z+u*sin(tilt)+v*cos(tilt))
 surface(n,n//2+1,gen,col)
def loft(x,rows,col,n=20):
 # Height, fore-aft shift, half width, half depth
 def gen(a,j):
  y,z,w,d=rows[j]
  return (x+w*sin(a),y,z+d*cos(a))
 surface(n,len(rows),gen,col)
def line(points,r,col,n=8,loop=False):
 pts=[V(p) for p in points]
 axis=None;frames=[]
 for j,p in enumerate(pts):
  t=(pts[(j+1)%len(pts) if loop else min(len(pts)-1,j+1)]-pts[j-1 if loop else max(j-1,0)]).normalized()
  if axis is None:axis=V((1,0,0)) if abs(t.x)<.89 else V((0,1,0))
  v=t.cross(axis).normalized();axis=v.cross(t).normalized()
  frames.append((axis,v))
 def gen(a,j):
  w=r[j] if type(r)==list else r
  u,v=frames[j]
  return pts[j]+w*(u*cos(a)+v*sin(a))
 surface(n,len(pts),gen,col,loop)
def circle(x,y,z,w,h,thick,col,axis=0,n=36):
 pts=[]
 for i in range(n):
  a=i*tau/n;u=w*cos(a);v=h*sin(a)
  pts.append([(x,y+u,z+v),(x+u,y,z+v),(x+u,y+v,z)][axis])
 line(pts,thick,col,8,True)
def mesh(name):
 me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update()
 bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.00002)
 if name=='volume':
  bmesh.ops.holes_fill(bm,edges=[e for e in bm.edges if e.is_boundary],sides=0)
  assert all(e.is_manifold for e in bm.edges)
 bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
 bm.to_mesh(me);bm.free();me.validate();me.update()
 obj=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(obj)
 return obj
def fuse(size,col):
 # Join intersecting muscle volumes before detailing the tack.
 obj=mesh('volume');bpy.context.view_layer.objects.active=obj
 obj.data.remesh_voxel_size=size
 obj.data.use_remesh_preserve_volume=False
 bpy.ops.object.voxel_remesh()
 for kind,tag in [('SMOOTH','Muscle contours'),('DECIMATE','Retopology')]:
  m=obj.modifiers.new(tag,kind)
  if kind=='SMOOTH':m.factor=.77;m.iterations=5
  else:m.ratio=.23
  bpy.ops.object.modifier_apply(modifier=m.name)
 verts.clear();colors.clear();faces.clear()
 for p in obj.data.vertices:
  x,z,y=p.co
  vertex((x,y,-z),col)
 faces.extend(tuple(f.vertices) for f in obj.data.polygons)
 bpy.data.objects.remove(obj,do_unlink=True)
def export(name,low=False):
 obj=mesh(name);me=obj.data

 # Mesh welding preserves locations, with Blender storing float32 coordinates.
 palette={tuple(V(p)):c for p,c in zip(verts,colors)}
 attr=me.color_attributes.new(name='Pigment',type='FLOAT_COLOR',domain='POINT')
 for item,v in zip(attr.data,me.vertices):
  col=palette.get(tuple(v.co),(.36,.22,.12))
  light=.79+.21*v.normal.z
  if name=='Steed' and col[2]>.5:
   x,z,y=v.co
   light*=.78+.17*min(y/1.78,1)+.145*v.normal.dot(V((.54,-.39,.76)))
   if y<.33:light*=.55+1.35*y
  item.color=tuple(light*c for c in col)+(1.,)
 for f in me.polygons:f.use_smooth=True
 me.materials.append(mat)
 if low:
  small=obj.copy();small.data=obj.data.copy();small.name=name+'Low';bpy.context.collection.objects.link(small)
  mod=small.modifiers.new('Distant silhouette','DECIMATE');mod.ratio=2396/sum(len(f.vertices)-2 for f in me.polygons) if name=='Steed' else .093
  bpy.context.view_layer.objects.active=small
  bpy.ops.object.modifier_apply(modifier=mod.name)
  small.data.validate();small.data.update()
 verts.clear();colors.clear();faces.clear()

