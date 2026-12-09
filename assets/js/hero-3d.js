(() => {
"use strict";
const journey=document.querySelector(".cinematic-journey");
if(!journey)return;
const chapters=[...journey.querySelectorAll(".journey-chapter")];
const shots=[...journey.querySelectorAll(".journey-shot")];
const progressBar=journey.querySelector(".journey-progress span");
const counter=journey.querySelector(".journey-counter");
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let scheduled=false;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function render(){
 scheduled=false;
 const rect=journey.getBoundingClientRect();
 const p=clamp(-rect.top/Math.max(1,rect.height-window.innerHeight),0,1);
 const step=Math.min(chapters.length-1,Math.floor(p*chapters.length));
 chapters.forEach((node,i)=>{
  const active=i===step;
  node.classList.toggle("is-active",active);
  node.setAttribute("aria-hidden",active?"false":"true");
 });
 shots.forEach((node,i)=>{
  const active=i===step;
  node.classList.toggle("is-active",active);
  node.style.setProperty("--shot-progress",active?String((p*chapters.length)-step):"0");
 });
 if(counter)counter.innerHTML=String(step+1).padStart(2,"0")+" <i>/</i> "+String(chapters.length).padStart(2,"0");
 if(progressBar)progressBar.style.transform="scaleX("+p+")";
 journey.style.setProperty("--journey-progress",p.toFixed(4));
}
function requestRender(){if(!scheduled){scheduled=true;requestAnimationFrame(render)}}
if(reduceMotion){render();window.addEventListener("scroll",requestRender,{passive:true});window.addEventListener("resize",requestRender,{passive:true});return}
const observer=new IntersectionObserver(entries=>{
 if(entries[0].isIntersecting)requestRender();
},{threshold:0});
observer.observe(journey);
window.addEventListener("scroll",requestRender,{passive:true});
window.addEventListener("resize",requestRender,{passive:true});
render();
})();
