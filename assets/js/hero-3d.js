(() => {
"use strict";
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const saveData=!!(navigator.connection&&navigator.connection.saveData);
const isSmall=window.matchMedia("(max-width: 760px)").matches;
const pixelRatio=Math.min(window.devicePixelRatio||1,isSmall?0.85:1.1);
const lowEnd=saveData||!!(navigator.connection&&/^(slow-2g|2g)$/.test(navigator.connection.effectiveType||""));
const hero=document.querySelector(".hero");
const journey=document.querySelector(".cinematic-journey");
async function boot(){
 if(reduceMotion||lowEnd){
  if(journey){const chapters=[...journey.querySelectorAll(".journey-chapter")],bar=journey.querySelector(".journey-progress span"),counter=journey.querySelector(".journey-counter");let frame=0;const update=()=>{frame=0;const rect=journey.getBoundingClientRect(),travel=Math.max(1,rect.height-window.innerHeight),p=Math.max(0,Math.min(1,-rect.top/travel)),step=Math.min(chapters.length-1,Math.floor(p*chapters.length));chapters.forEach((node,i)=>{const active=i===step;node.classList.toggle("is-active",active);node.setAttribute("aria-hidden",active?"false":"true")});if(bar)bar.style.transform="scaleX("+p+")";if(counter)counter.innerHTML=String(step+1).padStart(2,"0")+" <i>/</i> "+String(chapters.length).padStart(2,"0")};const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule,{passive:true});update()}
  return;
 }
 let THREE;
 try{THREE=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js")}
 catch(error){console.info("Web Nova 3D indisponible : le contenu éditorial reste accessible.",error);return}
 // Signature 3D du hero, légère et indépendante du récit commercial.
 if(hero&&!reduceMotion){
  const canvas=document.createElement("canvas");canvas.className="hero-webgl";canvas.setAttribute("aria-hidden","true");hero.prepend(canvas);
  try{
   const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:!isSmall,powerPreference:"low-power",stencil:false,preserveDrawingBuffer:false});
   renderer.setPixelRatio(pixelRatio);renderer.setSize(hero.clientWidth,hero.clientHeight,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
   const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,hero.clientWidth/hero.clientHeight,.1,100);camera.position.set(0,0,8);
   const group=new THREE.Group();scene.add(group);
   const metal=new THREE.MeshPhysicalMaterial({color:0xc7a879,metalness:.78,roughness:.2,clearcoat:1,transparent:true,opacity:.72});
   const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.5,.018,96,6,2,5),metal);group.add(knot);
   const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.8,2),new THREE.MeshPhysicalMaterial({color:0x9b7950,metalness:.3,roughness:.18,transmission:.5,thickness:.8,transparent:true,opacity:.4}));group.add(core);
   scene.add(new THREE.AmbientLight(0xe8d7bd,1.2));const key=new THREE.PointLight(0xd9b985,32,18);key.position.set(3,3,5);scene.add(key);
   let raf=0,visible=false,lastFrame=0;const resize=()=>{const w=hero.clientWidth,h=hero.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)};
   const animate=()=>{if(!visible)return;raf=requestAnimationFrame(animate);group.rotation.y+=.0018;group.rotation.x=Math.sin(performance.now()*.0002)*.06;renderer.render(scene,camera)};
   const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible&&!raf)animate();else{cancelAnimationFrame(raf);raf=0}},{threshold:0});observer.observe(hero);
   document.addEventListener("visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(visible&&!raf)animate()});
   window.addEventListener("resize",resize,{passive:true});resize();
  }catch(error){canvas.remove();console.info("Repli visuel du hero activé.",error)}
 }
 // Parcours 3D : architecture de boutique, cadres de vitrine et surfaces digitales.
 if(!journey)return;
 const canvas=journey.querySelector(".journey-canvas"),stage=journey.querySelector(".journey-stage");
 const chapters=[...journey.querySelectorAll(".journey-chapter")],progressBar=journey.querySelector(".journey-progress span"),counter=journey.querySelector(".journey-counter");
 if(!canvas||!stage||!chapters.length)return;
 try{
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:!isSmall,powerPreference:"low-power",stencil:false,preserveDrawingBuffer:false});
  renderer.setPixelRatio(pixelRatio);renderer.setSize(stage.clientWidth,stage.clientHeight,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x111311,12,27);
  const camera=new THREE.PerspectiveCamera(37,stage.clientWidth/stage.clientHeight,.1,80);
  const architecture=new THREE.Group();scene.add(architecture);
  const mat=(color,metalness=0,roughness=.55,extra={})=>new THREE.MeshStandardMaterial({color,metalness,roughness,...extra});
  const stone=mat(0x827967,.18,.72),dark=mat(0x24251f,.3,.4),bronze=mat(0xb99568,.78,.25),floorMat=mat(0x3b382f,.18,.62);
  const glass=new THREE.MeshPhysicalMaterial({color:0xc9bda8,metalness:.08,roughness:.12,transmission:.55,transparent:true,opacity:.34,thickness:.4});
  const addBox=(parent,w,h,d,x,y,z,material)=>{const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);parent.add(mesh);return mesh};
  // Sol et murs architecturaux.
  addBox(architecture,9,.18,8,4.2,-.12,0,floorMat);
  addBox(architecture,8,4.7,.22,4.2,2.25,-3.65,stone);
  addBox(architecture,.28,4.8,7.2,.15,2.3,0,dark);
  addBox(architecture,.28,4.8,7.2,8.25,2.3,0,dark);
  // Cadres métalliques de la vitrine et montants.
  const frameX=4.35,frameY=2.15,frameZ=1.9,frameW=3.55,frameH=3.5;
  addBox(architecture,.075,frameH,.08,frameX-frameW/2,frameY,frameZ,bronze);
  addBox(architecture,.075,frameH,.08,frameX+frameW/2,frameY,frameZ,bronze);
  addBox(architecture,frameW,.075,.08,frameX,frameY+frameH/2,frameZ,bronze);
  addBox(architecture,frameW,.075,.08,frameX,frameY-frameH/2,frameZ,bronze);
  const glassPanel=addBox(architecture,frameW-.18,frameH-.18,.025,frameX,frameY,frameZ-.08,glass);
  // Présentoirs, étagères et lumière linéaire.
  for(let i=0;i<3;i++){
   const x=2.2+i*2.05;
   addBox(architecture,1.15,.16,.95,x,.2,1.15,stone);
   addBox(architecture,.035,1.8,.035,x-.5,1.1,.72,bronze);
   addBox(architecture,.035,1.8,.035,x+.5,1.1,.72,bronze);
   addBox(architecture,1.05,.045,.045,x,1.95,.72,bronze);
   const pedestal=addBox(architecture,.72,.72,.72,x,.62,1.15,dark);
   pedestal.rotation.y=.08*i;
  }
  for(let i=0;i<5;i++)addBox(architecture,1.05,.045,.38,1.35+i*1.15,3.75,-3.48,bronze);
  // Panneaux digitaux qui se révèlent dans la seconde moitié du parcours.
  const digital=new THREE.Group();architecture.add(digital);
  const panelMat=new THREE.MeshPhysicalMaterial({color:0xe8e1d4,metalness:.12,roughness:.28,transparent:true,opacity:.9});
  addBox(digital,2.25,2.9,.07,6.25,2.0,2.2,dark);
  addBox(digital,2.08,2.72,.025,6.25,2.0,2.16,panelMat);
  for(let i=0;i<4;i++)addBox(digital,1.5,.045,.035,6.25,2.75-i*.43,2.12,bronze);
  digital.scale.setScalar(.72);digital.position.y=-.25;
  // Éclairage doux de type galerie commerciale.
  scene.add(new THREE.AmbientLight(0xe8deca,1.35));
  const key=new THREE.DirectionalLight(0xffe2b7,2.1);key.position.set(2,7,5);scene.add(key);
  const rim=new THREE.PointLight(0xb99568,28,18);rim.position.set(7,4,1);scene.add(rim);
  const fill=new THREE.PointLight(0x9a927e,14,15);fill.position.set(1,2,-3);scene.add(fill);
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));let currentStep=-1,visible=false,scrollFrame=0,scrollProgress=0;
  function renderAtProgress(){
   const rect=journey.getBoundingClientRect(),travel=Math.max(1,rect.height-window.innerHeight);
   scrollProgress=clamp(-rect.top/travel,0,1);
   const step=Math.min(chapters.length-1,Math.floor(scrollProgress*chapters.length));
   if(step!==currentStep){
    chapters.forEach((chapter,i)=>{const active=i===step;chapter.classList.toggle("is-active",active);chapter.setAttribute("aria-hidden",active?"false":"true")});
    if(counter)counter.innerHTML=String(step+1).padStart(2,"0")+" <i>/</i> "+String(chapters.length).padStart(2,"0");
    currentStep=step;
   }
   if(progressBar)progressBar.style.transform="scaleX("+scrollProgress+")";
   const eased=scrollProgress*scrollProgress*(3-2*scrollProgress);
   // La caméra traverse doucement la boutique, puis s'approche de la vitrine numérique.
   camera.position.set(2.9+Math.sin(eased*Math.PI)*.75+eased*.55,2.45+Math.sin(eased*Math.PI*2)*.12,9.6-eased*1.35);
   camera.lookAt(4.15+eased*.45,1.55+eased*.12,.15);
   architecture.rotation.y=Math.sin(eased*Math.PI*2)*.035;
   digital.scale.setScalar(.72+Math.max(0,(eased-.32)/.68)*.28);
   digital.position.y=-.25+Math.max(0,(eased-.32)/.68)*.25;
   glassPanel.material.opacity=.18+eased*.22;
   renderer.render(scene,camera);
  }
  function onScroll(){if(!visible||scrollFrame)return;scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;renderAtProgress()})}
  function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setPixelRatio(pixelRatio);renderer.setSize(w,h,false);if(visible)renderAtProgress()}
  window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",resize,{passive:true});
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)renderAtProgress();else{cancelAnimationFrame(scrollFrame);scrollFrame=0}},{threshold:0});
  observer.observe(journey);resize();renderAtProgress();journey.classList.add("is-rendered");
 }catch(error){console.info("Scène architecturale 3D indisponible ; version photographique conservée.",error)}
}
boot();
})();
