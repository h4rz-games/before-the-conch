import * as T from 'three'

// Keep both shared meshes for the lifetime of the city. The full-detail
// bounds enclose both variants, so switching needs no new spatial index.
const variants=[]
export function lowVariant(mesh,low){
 variants.push([mesh,mesh.geometry,low])
}
export function cityDetail(low){
 for(const [mesh,full,reduced] of variants)mesh.geometry=low?reduced:full
}

// Split only dense, static batches. Small ornaments stay in a single draw.
// World-space bounds also work for each reflector's own camera.
export function districts(entries,geometry){
 if(!geometry.index||entries.length*geometry.index.count/3<240000)return [entries]
 const cells=new Map()
 for(const entry of entries){
  const p=entry[0].elements
  const id=Math.round(p[12]/38)*100+Math.floor((p[14]+20)/30)
  if(!cells.has(id))cells.set(id,[])
  cells.get(id).push(entry)
 }
 return cells.values()
}

export function cityShadows(city,walkers){
 const blocks=[],people=[]
 for(const m of city.children){
  if(!m.castShadow)continue
  if(m.userData.regard)people.push([m,m.position])
  if(!m.isInstancedMesh||!m.geometry.index||m.geometry.index.count*m.count/3<10000)continue
  m.computeBoundingBox()
  // Leave room for the wind deformation at leaf tips.
  m.boundingBox.expandByScalar(.25)
  m.intersectsFrustum=f=>f.intersectsBox(m.boundingBox)
  blocks.push(m)
 }
 for(const group of walkers)for(const m of group.children)if(m.userData.regard)people.push([m,group.position])
 const view=new T.Frustum(),clip=new T.Matrix4(),box=new T.Box3()
 function visible(sun){
  // Enclose the caster AND its shadow down past the river. Horizontal
  // reflections preserve X/Z, so include the reflected vertical extent too.
  const length=(box.max.y+3)/sun.y
  box.min.x-=Math.max(0,sun.x*length)
  box.max.x-=Math.min(0,sun.x*length)
  box.min.z-=Math.max(0,sun.z*length)
  box.max.z-=Math.min(0,sun.z*length)
  box.min.y=Math.min(box.min.y,-box.max.y-5)
  box.max.y=Math.max(box.max.y,6.1)
  return view.intersectsBox(box)
 }
 return (camera,sun,enabled)=>{
  camera.updateMatrixWorld()
  view.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  for(const m of blocks){
   box.copy(m.boundingBox)
   m.castShadow=!enabled||visible(sun)
  }
  for(const [m,p] of people){
   box.min.set(p.x-1.45,p.y-.5,p.z-1.45)
   box.max.set(p.x+1.45,p.y+3.2,p.z+1.45)
   m.castShadow=!enabled||visible(sun)
  }
 }
}
