(() => {
"use strict";
const journey=document.querySelector(".cinematic-journey");
if(!journey)return;
const chapters=[...journey.querySelectorAll(".journey-chapter")];
const canvas=journey.querySelector(".journey-canvas");
const stage=journey.querySelector(".journey-stage");
const progressBar=journey.querySelector(".journey-progress span");
const counter=journey.querySelector(".journey-counter");
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const connection=navigator.connection||{};
const lowEnd=!!connection.saveData||/^(slow-2g|2g)$/.test(connection.effectiveType||"");
let frame=0,visible=false,targetProgress=0,currentProgress=0,renderer=null,scene=null,camera=null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function updateCopy(p){
 const step=Math.min(chapters.length-1,Math.floor(p*chapters.length));
 chapters.forEach((node,i)=>{const active=i===step;node.classList.toggle("is-active",active);node.setAttribute("aria-hidden",active?"false":"true")});
 if(counter)counter.innerHTML=String(step+1).padStart(2,"0")+" <i>/</i> "+String(chapters.length).padStart(2,"0");
 if(progressBar)progressBar.style.transform="scaleX("+p+")";
}
function measure(){
 const rect=journey.getBoundingClientRect();
 targetProgress=clamp(-rect.top/Math.max(1,rect.height-window.innerHeight),0,1);
 updateCopy(targetProgress);
}
function fallback(){
 let scheduled=false;
 const update=()=>{scheduled=false;measure()};
 const request=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}};
 window.addEventListener("scroll",request,{passive:true});
 window.addEventListener("resize",request,{passive:true});
 measure();
}
if(reduceMotion||lowEnd||!canvas||!stage){fallback();return}
const loadThree=async()=>{
 let THREE;
 try{THREE=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js")}
 catch(error){console.info("Web Nova : scène 3D indisponible, contenu conservé.",error);fallback();return}
 try{
  const mobile=matchMedia("(max-width:760px)").matches;
  const dpr=Math.min(devicePixelRatio||1,mobile?1:1.35);
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:!mobile,powerPreference:"high-performance",stencil:false,depth:true,preserveDrawingBuffer:false});
  renderer.setPixelRatio(dpr);
  renderer.setSize(stage.clientWidth,stage.clientHeight,false);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.25;
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(34,stage.clientWidth/stage.clientHeight,.1,100);
  camera.position.set(2.5,1.2,13);
  const root=new THREE.Group();root.position.x=2.25;scene.add(root);
  scene.add(new THREE.HemisphereLight(0xf8ead4,0x242018,2.15));
  const key=new THREE.DirectionalLight(0xffe1b5,3.4);key.position.set(2,7,7);scene.add(key);
  const rim=new THREE.PointLight(0xc99c63,65,24);rim.position.set(5,3,-2);scene.add(rim);
  const fill=new THREE.PointLight(0x9bb5c5,22,18);fill.position.set(-4,1,5);scene.add(fill);
  const mat=(color,metalness=0,roughness=.42,extra={})=>new THREE.MeshStandardMaterial({color,metalness,roughness,...extra});
  const gold=mat(0xc7a16f,.82,.22),dark=mat(0x20231f,.4,.28),cream=mat(0xe8dfd0,.12,.34),glass=new THREE.MeshPhysicalMaterial({color:0xb8d5d9,metalness:.12,roughness:.08,transmission:.35,transparent:true,opacity:.52,thickness:.3}),leather=mat(0x754c35,.18,.32),screen=mat(0x101a1c,.2,.18),glow=mat(0xd6b17d,.3,.22,{emissive:0x8b5e2e,emissiveIntensity:.7});
  const box=(g,w,h,d,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o};
  const sphere=(g,r,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,32,20),m);o.position.set(x,y,z);g.add(o);return o};
  const cylinder=(g,rt,rb,h,x,y,z,m,n=32)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),m);o.position.set(x,y,z);g.add(o);return o};
  const torus=(g,r,t,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.TorusGeometry(r,t,12,80),m);o.position.set(x,y,z);g.add(o);return o};
  const makeLabel=(g,text,x,y,z,w=2.6,h=.42)=>{
   const c=document.createElement("canvas");c.width=1024;c.height=180;const ctx=c.getContext("2d");
   ctx.fillStyle="#171914";ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle="#d4b181";ctx.font="600 66px Arial";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(text,512,92,940);
   const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
   const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:texture,transparent:true,side:THREE.DoubleSide}));
   mesh.position.set(x,y,z);g.add(mesh);return mesh;
  };
  const scenes=[];
  function sceneGroup(){const g=new THREE.Group();root.add(g);scenes.push(g);return g}
  // 01 — La boutique physique : façade, vitrine, porte qui s'ouvre.
  {
   const g=sceneGroup();
   box(g,5.8,4.1,.22,0,0,-.35,dark);box(g,5.35,3.65,.12,0,.05,-.19,cream);
   box(g,5.9,.22,.5,0,2.05,0,gold);box(g,.2,4.1,.3,-2.75,0,0,gold);box(g,.2,4.1,.3,2.75,0,0,gold);
   box(g,2.25,2.9,.08,-1.1,-.25,.16,glass);
   const door=new THREE.Group();door.position.set(0,-.25,.25);g.add(door);
   box(door,1.95,2.9,.12,.98,0,0,gold);box(door,1.72,2.67,.045,.98,0,.08,glass);sphere(door,.055,1.68,0,.16,gold);
   box(g,1.15,.12,.9,-1.25,-1.78,.25,dark);
   box(g,.7,.85,.7,-1.25,-1.28,.3,leather);torus(g,.25,.035,-1.25,-.8,.32,gold);
   makeLabel(g,"VOTRE BOUTIQUE",0,2.43,.05,3.6,.38);
   g.userData.animate=(t)=>{door.rotation.y=-.78*Math.sin(t*Math.PI*.5);};
  }
  // 02 — Le catalogue : trois vrais objets produits reconnaissables.
  {
   const g=sceneGroup();
   for(let i=0;i<3;i++){const x=(i-1)*2.05;box(g,1.42,.13,1.25,x,-1.65,0,cream);cylinder(g,.055,.055,1.05,x,-1.05,-.35,gold)}
   // Sac structuré avec anses.
   box(g,1.05,1.05,.42,-2.05,-.35,.05,leather);box(g,.83,.08,.46,-2.05,.2,.05,gold);const handle=torus(g,.32,.055,-2.05,.36,.05,leather);handle.scale.set(1.2,.8,1);
   // Flacon de parfum et bouchon.
   cylinder(g,.36,.32,1.1,0,-.35,.05,mat(0xc5a878,.25,.16,{transparent:true,opacity:.9}));cylinder(g,.13,.13,.25,0,.34,.05,gold);box(g,.22,.2,.22,0,.55,.05,dark);
   // Chaussure stylisée : semelle, empeigne et languette.
   const shoe= new THREE.Group();shoe.position.set(2.05,-.9,.08);g.add(shoe);
   const sole=box(shoe,1.45,.17,.58,0,-.25,0,cream);sole.rotation.z=-.08;
   const upper=sphere(shoe,.55,0,.02,0,screen);upper.scale.set(1.15,.48,.55);const toe=sphere(shoe,.42,.48,-.01,.02,screen);toe.scale.set(1,.38,.55);
   makeLabel(g,"PRODUITS · PHOTOS · PRIX",0,1.6,.2,4.6,.38);
   g.userData.animate=(t)=>{g.rotation.y=Math.sin(t*2)*.16;g.children.forEach((o,i)=>{if(i<3)o.position.y=-1.65+Math.sin(t*2+i)*.05})};
  }
  // 03 — Le site sur téléphone : l'écran pivote vers le client.
  {
   const g=sceneGroup();
   const phone=new THREE.Group();g.add(phone);
   const body=box(phone,2.7,4.7,.2,0,0,0,dark);body.material=dark;
   box(phone,2.48,4.45,.035,0,0,.13,screen);
   box(phone,2.18,1.35,.04,0,1.18,.17,leather);
   box(phone,2.18,.06,.04,0,.15,.17,gold);
   for(let i=0;i<3;i++){const x=-.72+i*.72;box(phone,.58,.85,.05,x,-.72,.18,i===0?leather:i===1?glow:cream);box(phone,.58,.08,.05,x,-1.2,.18,gold)}
   makeLabel(phone,"MAISON ELEGANCE",0,1.85,.2,1.9,.28);
   torus(phone,1.75,.025,0,0,-.3,gold);
   g.userData.animate=(t)=>{phone.rotation.y=Math.sin(t*1.2)*.6;phone.rotation.x=.12+Math.sin(t*.8)*.08;phone.position.y=Math.sin(t*1.6)*.14};
  }
  // 04 — Identité de marque : façade, palette et signature personnalisée.
  {
   const g=sceneGroup();
   box(g,3.7,2.8,.18,0,.1,-.25,dark);box(g,3.4,2.5,.08,0,.1,-.12,cream);
   makeLabel(g,"VOTRE NOM",0,.65,.02,2.7,.48);
   const colors=[0x9a6548,0xc5a16f,0x4b6260,0x292d34,0xe4d8c3];
   colors.forEach((color,i)=>{const m=mat(color,.15,.28);const s=sphere(g,.34,-2+i*.95,-1.35,.2,m);s.userData.baseY=-1.35;s.userData.index=i});
   const ring=torus(g,2.6,.035,0,0,-.55,gold);ring.rotation.x=.18;
   g.userData.animate=(t)=>{g.rotation.y=t*.22;g.children.filter(o=>o.userData.index!==undefined).forEach(o=>{o.position.y=o.userData.baseY+Math.sin(t*2+o.userData.index)*.18})};
  }
  // 05 — Parcours d'achat : panier qui tourne, produits puis colis.
  {
   const g=sceneGroup();
   const basket=new THREE.Group();basket.position.set(0,-.15,.1);g.add(basket);
   const rim=torus(basket,1.35,.09,0,0,0,gold);rim.scale.set(1.2,.62,1);
   const base=torus(basket,1.02,.07,0,-.75,0,gold);base.scale.set(1.2,.62,1);
   for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const rod=box(basket,.055,.95,.055,Math.cos(a)*1.22,-.38,Math.sin(a)*.62,gold);rod.rotation.z=-Math.cos(a)*.35}
   const parcel=box(g,.95,.85,.85,0,.55,.1,cream);box(g,1,.09,.88,0,.55,.1,gold);box(g,.12,.9,.9,0,.55,.1,gold);
   g.userData.animate=(t)=>{basket.rotation.y=t*.7;parcel.position.y=.55+Math.sin(t*2)*.12;parcel.rotation.y=Math.sin(t)*.12};
   makeLabel(g,"PANIER → COMMANDE",0,2.2,.1,3.7,.4);
  }
  // 06 — Pilotage : écran marchand avec commandes, stocks et ventes.
  {
   const g=sceneGroup();
   box(g,5.4,3.65,.24,0,.1,-.2,dark);box(g,5.12,3.38,.06,0,.1,-.04,cream);
   makeLabel(g,"ESPACE MARCHAND",0,1.38,.02,3.4,.36);
   for(let i=0;i<5;i++){const x=-1.85+i*.92;box(g,.62,.48,.08,x,.55,.04,mat([0xc9b38e,0xa2a18f,0xb99568,0x778d8a,0xc7a879][i],.1,.45))}
   for(let i=0;i<7;i++){const h=.35+(i%3)*.25;box(g,.32,h,.12,-1.72+i*.55,-.95+h/2,.06,gold)}
   for(let i=0;i<3;i++){box(g,.92,.42,.06,-1.55+i*1.55,-1.55,.05,cream)}
   const cursor=sphere(g,.12,2.3,-.9,.35,glow);
   g.userData.animate=(t)=>{cursor.position.x=1.8+Math.sin(t*1.7)*.5;cursor.position.y=-.9+Math.cos(t*2)*.35};
  }
  // 07 — Écosystème : boutique, téléphone et colis reliés.
  {
   const g=sceneGroup();
   const orbit=torus(g,2.55,.045,0,0,0,gold);orbit.rotation.x=.45;
   const store=box(g,.95,1.1,.65,-1.65,-.2,0,cream);box(g,1.05,.12,.75,-1.65,.42,0,gold);
   const mobile=box(g,.55,1.15,.12,1.55,.15,0,dark);box(g,.45,.92,.035,1.55,.15,.08,glow);
   const packageBox=box(g,.85,.75,.75,0,-1.3,.1,cream);box(g,.88,.08,.78,0,-1.3,.1,gold);
   sphere(g,.13,0,1.45,0,glow);
   g.userData.animate=(t)=>{g.rotation.y=t*.34;store.rotation.y=Math.sin(t)*.18;mobile.rotation.y=-Math.sin(t)*.3;packageBox.rotation.y=Math.sin(t+.8)*.16};
  }
  const floor= new THREE.Mesh(new THREE.CircleGeometry(4.5,80),new THREE.MeshBasicMaterial({color:0x8b7557,transparent:true,opacity:.1,side:THREE.DoubleSide}));floor.rotation.x=-Math.PI/2;floor.position.set(2.25,-2.55,0);scene.add(floor);
  const keyframes=[
   {x:2.4,y:1.0,z:13,lookX:2.2,lookY:0,roll:0},
   {x:-.4,y:2.2,z:12,lookX:2.2,lookY:-.1,roll:-.07},
   {x:3.8,y:.3,z:10.8,lookX:2.2,lookY:0,roll:.08},
   {x:1.1,y:2.4,z:11.5,lookX:2.2,lookY:.1,roll:-.1},
   {x:3.6,y:-.5,z:10.2,lookX:2.2,lookY:0,roll:.08},
   {x:1.7,y:1.6,z:10.2,lookX:2.2,lookY:0,roll:-.05},
   {x:2.2,y:.8,z:9.4,lookX:2.2,lookY:0,roll:0}
  ];
  const clock=new THREE.Clock();
  const smooth=(a,b,t)=>a+(b-a)*t;
  function pose(p,time){
   const scaled=p*(keyframes.length-1),idx=Math.min(keyframes.length-2,Math.floor(scaled)),f=scaled-idx;
   const a=keyframes[idx],b=keyframes[idx+1],e=f*f*(3-2*f);
   camera.position.set(smooth(a.x,b.x,e),smooth(a.y,b.y,e),smooth(a.z,b.z,e));
   camera.lookAt(smooth(a.lookX,b.lookX,e),smooth(a.lookY,b.lookY,e)+(mobile?1.05:0),0);
   camera.rotation.z=smooth(a.roll,b.roll,e);
   const segment=p*(scenes.length-1),active=Math.min(scenes.length-1,Math.floor(segment)),mix=segment-active;
   scenes.forEach((g,i)=>{
    const isCurrent=i===active,isNext=i===active+1;
    g.visible=isCurrent||isNext;
    if(!g.visible)return;
    const amount=isCurrent?1-mix:mix;
    const direction=isCurrent?-1:1;
    const enter=clamp(amount,0,1);
    g.scale.setScalar(.82+.18*enter);
    g.rotation.y=(g.userData.baseRotation||0)+direction*(1-enter)*1.05+Math.sin(time*.8+i)*.025;
    g.rotation.x=direction*(1-enter)*.24;
    g.position.z=(1-enter)*-1.2;
    if(g.userData.animate)g.userData.animate(time);
   });
  }
  function resize(){
   const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
   camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio||1,mobile?1:1.35));renderer.setSize(w,h,false);
   if(visible)renderOnce();
  }
  function renderOnce(){pose(currentProgress,clock.getElapsedTime());renderer.render(scene,camera)}
  function animate(){
   if(!visible||document.hidden){frame=0;return}
   frame=requestAnimationFrame(animate);
   currentProgress+=(targetProgress-currentProgress)*.12;
   if(Math.abs(targetProgress-currentProgress)<.0005)currentProgress=targetProgress;
   const time=clock.getElapsedTime();
   pose(currentProgress,time);
   renderer.render(scene,camera);
  }
  function onScroll(){
   const rect=journey.getBoundingClientRect();
   targetProgress=clamp(-rect.top/Math.max(1,rect.height-window.innerHeight),0,1);
   updateCopy(targetProgress);
   if(visible&&!frame)animate();
  }
  const observer=new IntersectionObserver(entries=>{
   visible=entries[0].isIntersecting;
   if(visible&&!frame){measure();if(!frame)animate()}
   else if(!visible&&frame){cancelAnimationFrame(frame);frame=0}
  },{threshold:0});
  observer.observe(journey);
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&frame){cancelAnimationFrame(frame);frame=0}else if(visible&&!frame)animate()});
  resize();measure();updateCopy(0);journey.classList.add("is-rendered");
 }catch(error){
  console.info("Web Nova : repli éditorial activé pour la scène 3D.",error);
  if(renderer)renderer.dispose();
  fallback();
 }
};
loadThree();
})();