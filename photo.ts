import * as T from 'three'

// The colour and depth of the same frame feed the lens. No second pass
// through the city, and no render targets allocated during exploration.
export function photoLens(renderer:T.WebGLRenderer){
 const gl=renderer.getContext()
 const canvas=renderer.domElement
 let target:T.WebGLRenderTarget|null=null,screen:T.Mesh|null=null
 const ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const oldColor=new T.Color()
 const settings={
  supported:renderer.capabilities.isWebGL2 && renderer.capabilities.maxTextures>=2,
  focus:3.65,blur:0,
  dispose(){
   target?.dispose()
   screen?.geometry.dispose()
   if(screen)(screen.material as T.ShaderMaterial).dispose()
   screen=target=null
   settings.blur=0
  },
  render(scene:T.Scene,camera:T.PerspectiveCamera,bars:boolean){
   const {width,height}=canvas
   if(width>renderer.capabilities.maxTextureSize||height>renderer.capabilities.maxTextureSize){
    settings.dispose();settings.supported=false
   }
   if(settings.blur>0&&settings.supported){
    const created=!target
    if(!target){
     target=new T.WebGLRenderTarget(width,height,{depthTexture:new T.DepthTexture(width,height),colorSpace:T.SRGBColorSpace})
     screen=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
      depthTest:false,depthWrite:false,
      uniforms:{
       image:{value:target.texture},depth:{value:target.depthTexture},
       plane:{value:new T.Vector2(camera.near,camera.far)},
       aspect:{value:1},focus:{value:1},strength:{value:0}
      },
      vertexShader:`varying vec2 v;
       void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader:`varying vec2 v;
       uniform sampler2D image,depth;
       uniform vec2 plane;
       uniform float aspect,focus,strength;
       float distanceAt(vec2 uv){
        float z=texture2D(depth,uv).r;
        return plane.x*plane.y/(plane.y-z*(plane.y-plane.x));
       }
       void main(){
        float d=distanceAt(v);
        float radius=strength*smoothstep(.045,.94,abs(1.-focus/d));
        vec3 col=texture2D(image,v).rgb;
        float weight=1.;
        if(radius>.00025){
         vec2 stepDir=vec2(1.,0.);
         for(int i=0;i<32;i++){
          stepDir=mat2(-.737369,.67549,-.67549,-.737369)*stepDir;
          vec2 sampleUV=v+stepDir*vec2(1./aspect,1.)*radius*sqrt((float(i)+.5)/32.);
          float other=distanceAt(sampleUV);
          // Keep the sharp silhouette out of a defocused background.
          float w=smoothstep(.7,.99,other/d);
          col+=w*texture2D(image,sampleUV).rgb;
          weight+=w;
         }
        }
        gl_FragColor=vec4(col/weight,1.);
        #include <colorspace_fragment>
       }`
     }))
     screen.frustumCulled=false
    }
    const changed=target.width!==width||target.height!==height
    if(changed)target.setSize(width,height)
    const u=(screen!.material as T.ShaderMaterial).uniforms
    u.aspect.value=width/height;u.focus.value=settings.focus;u.strength.value=settings.blur*.019
    renderer.setRenderTarget(target)
    if((changed||created)&&gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){
     renderer.setRenderTarget(null);settings.dispose();settings.supported=false
     renderer.render(scene,camera)
    }else{
     renderer.render(scene,camera)
     renderer.setRenderTarget(null)
     renderer.render(screen!,ortho)
    }
   }else renderer.render(scene,camera)
   if(bars){
    // Scissors are specified in CSS units. Round in drawing-buffer pixels
    // first so the exported top and bottom mattes are exactly the same size.
    const scale=renderer.getPixelRatio(),h=Math.round(.08*height)
    const alpha=renderer.getClearAlpha()
    renderer.getClearColor(oldColor)
    renderer.setClearColor(0,1);renderer.setScissorTest(true)
    for(const y of [0,height-h]){
     renderer.setScissor(0,y/scale,width/scale,h/scale)
     renderer.clearColor()
    }
    renderer.setScissorTest(false);renderer.setClearColor(oldColor,alpha)
   }
  },
  capture(){
   const link=document.createElement('a')
   link.download='Mahabharata.png';link.href=canvas.toDataURL('image/png');link.click()
  }
 }
 return settings
}
