# Regenerate with Blender --background --python shell.py
import bpy, math, os
from math import sin,cos,pi,exp
bpy.ops.wm.read_factory_settings(use_empty=True)
verts=[]; faces=[]
for i in range(241):
 t=i/240
 a=t*4.6*pi
 r=.035+.25*t**2
 for j in range(80):
  p=j*pi/40
  lip=max(0,(t-.91)/.09)
  w=(.015+.34*t**2)*(1+.043*cos(22*p+2*a)+.022*cos(a*21)+lip**3*.31)
  verts.append(((r+w*cos(p))*cos(a), (r+w*cos(p))*sin(a), .92-1.17*t+w*sin(p)*1.12-.6*lip**3*max(0,-sin(p))**2))
  if i:
   u=i*80+j; v=i*80+(j+1)%80
   faces.append((u-80,v-80,v,u))
mesh=bpy.data.meshes.new('Panchajanya')
mesh.from_pydata(verts,[],faces);mesh.update()
obj=bpy.data.objects.new('Panchajanya',mesh);bpy.context.collection.objects.link(obj)
for p in mesh.polygons:p.use_smooth=True
mat=bpy.data.materials.new('Pearl');mat.diffuse_color=(1,.91,.75,1);mat.use_backface_culling=False;mesh.materials.append(mat)
bpy.ops.export_scene.gltf(filepath=os.path.abspath('public/conch.glb'),export_format='GLB')
