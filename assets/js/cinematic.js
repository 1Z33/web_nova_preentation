(() => {
  const hero=document.querySelector(".hero");
  if(!hero)return;
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas=document.createElement("canvas");
  canvas.className="hero-scene";
  canvas.setAttribute("aria-hidden","true");
  hero.prepend(canvas);
  const ctx=canvas.getContext("2d");
  let w=0,h=0,dpr=1,frame=0,pointer={x:.5,y:.5};
  const particles=Array.from({length:72},(_,i)=>({a:i*2.399,r:.12+((i*37)%100)/125,x:0,y:0,s:.45+(i%4)*.25}));
  function resize(){const r=hero.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,1.7);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+"px";canvas.style.height=h+"px";ctx.setTransform(dpr,0,0,dpr,0,0)}
  function draw(){
    ctx.clearRect(0,0,w,h);
    const cx=w*.76+(pointer.x-.5)*24,cy=h*.48+(pointer.y-.5)*20;
    const radius=Math.min(w*.255,h*.34);
    const t=reduce?0:frame*.003;
    const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,radius*1.55);
    glow.addColorStop(0,"rgba(190,153,107,.12)");glow.addColorStop(1,"rgba(190,153,107,0)");
    ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx,cy,radius*1.55,0,Math.PI*2);ctx.fill();
    ctx.save();ctx.translate(cx,cy);ctx.rotate(t*.35);
    for(let k=0;k<4;k++){
      ctx.save();ctx.rotate(k*Math.PI/4);
      ctx.beginPath();ctx.ellipse(0,0,radius*(1+k*.13),radius*(.28+k*.035),0,0,Math.PI*2);
      ctx.strokeStyle=k===0?"rgba(199,168,121,.52)":"rgba(199,168,121,.19)";ctx.lineWidth=k===0?1.15:.7;ctx.stroke();ctx.restore();
    }
    ctx.beginPath();ctx.arc(0,0,radius*.66,0,Math.PI*2);ctx.strokeStyle="rgba(232,214,185,.22)";ctx.lineWidth=.8;ctx.stroke();
    const core=ctx.createRadialGradient(-radius*.2,-radius*.25,2,0,0,radius*.65);
    core.addColorStop(0,"rgba(209,181,143,.2)");core.addColorStop(1,"rgba(30,27,23,0)");
    ctx.fillStyle=core;ctx.beginPath();ctx.arc(0,0,radius*.66,0,Math.PI*2);ctx.fill();
    particles.forEach((p,i)=>{const a=p.a+t*(i%2?1:-.7),rr=radius*p.r;const x=Math.cos(a)*rr,y=Math.sin(a)*rr*.58;ctx.beginPath();ctx.arc(x,y,p.s,0,Math.PI*2);ctx.fillStyle=i%7===0?"rgba(235,211,175,.9)":"rgba(199,168,121,.48)";ctx.fill()});
    ctx.restore();
    if(!reduce)frame++;
    if(!reduce)requestAnimationFrame(draw);
  }
  resize();draw();
  window.addEventListener("resize",resize,{passive:true});
  if(!reduce)hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();pointer={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}},{passive:true});
  const progress=document.createElement("div");progress.className="scroll-progress";progress.setAttribute("aria-hidden","true");document.body.append(progress);
  let ticking=false;
  function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform="scaleX("+ (max>0?scrollY/max:0)+")";ticking=false}
  window.addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(updateProgress);ticking=true}},{passive:true});updateProgress();
})();