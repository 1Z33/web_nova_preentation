(() => {
"use strict";
const $=s=>document.querySelector(s);
const nameInput=$("#merchant-name"),sectorInput=$("#merchant-sector"),colorInput=$("#merchant-color"),uploadInput=$("#merchant-photo");
const preview=$("#preview-store"),previewName=$("#preview-name"),previewSector=$("#preview-sector"),previewImage=$("#preview-image");
const sectorLabels={"Mode & accessoires":"COLLECTION MODE","Chaussures & maroquinerie":"CHAUSSURES & MAROQUINERIE","Beauté & parfums":"BEAUTÉ & PARFUMS","Concept store":"SÉLECTION MULTIMARQUE"};
function updatePreview(){
 const name=nameInput?.value.trim()||"MA BOUTIQUE";
 if(previewName)previewName.textContent=name.toLocaleUpperCase("fr");
 if(previewSector)previewSector.textContent=sectorLabels[sectorInput?.value]||"COLLECTION SIGNATURE";
 if(preview)preview.style.setProperty("--preview-accent",colorInput?.value||"#a9865c");
}
[nameInput,sectorInput,colorInput].filter(Boolean).forEach(el=>el.addEventListener("input",updatePreview));
let photoUrl="";
uploadInput?.addEventListener("change",()=>{
 const file=uploadInput.files?.[0];if(!file)return;
 if(!file.type.startsWith("image/")){uploadInput.value="";return}
 if(photoUrl)URL.revokeObjectURL(photoUrl);
 photoUrl=URL.createObjectURL(file);
 if(previewImage)previewImage.style.backgroundImage="linear-gradient(90deg,rgba(20,20,18,.55),rgba(20,20,18,.05)),url('"+photoUrl+"')";
});
const visitors=$("#sim-visitors"),conversion=$("#sim-conversion"),basket=$("#sim-basket");
const ordersOut=$("#sim-orders"),revenueOut=$("#sim-revenue"),dashOrders=$("#preview-orders"),dashRevenue=$("#preview-revenue"),dashVisitors=$("#preview-visitors");
const money=n=>new Intl.NumberFormat("fr-FR",{maximumFractionDigits:0}).format(n)+" $";
function updateSimulation(){
 const v=Number(visitors?.value||500),c=Number(conversion?.value||3),b=Number(basket?.value||50);
 const orders=Math.round(v*c/100),revenue=orders*b;
 $("#sim-visitors-value").textContent=new Intl.NumberFormat("fr-FR").format(v);
 $("#sim-conversion-value").textContent=c.toFixed(1).replace(".",",")+" %";
 $("#sim-basket-value").textContent=money(b);
 if(ordersOut)ordersOut.textContent=new Intl.NumberFormat("fr-FR").format(orders);
 if(revenueOut)revenueOut.textContent=money(revenue);
 if(dashOrders)dashOrders.textContent=new Intl.NumberFormat("fr-FR").format(orders);
 if(dashRevenue)dashRevenue.textContent=money(revenue);
 if(dashVisitors)dashVisitors.textContent=new Intl.NumberFormat("fr-FR").format(v);
}
[visitors,conversion,basket].filter(Boolean).forEach(el=>el.addEventListener("input",updateSimulation));
$("#use-my-demo")?.addEventListener("click",()=>{
 const business=$("#project-form [name='business']"),sector=$("#project-form [name='sector']"),need=$("#project-form [name='need']");
 if(business)business.value=nameInput?.value.trim()||"";
 if(sector){const chosen=sectorInput?.value||"";const mapping={"Mode & accessoires":"Mode et accessoires","Chaussures & maroquinerie":"Chaussures et maroquinerie","Beauté & parfums":"Beauté et parfums","Concept store":"Concept store / Multimarque"};sector.value=mapping[chosen]||"Autre activité"}
 if(need)need.value="Créer une boutique en ligne";
 document.querySelector("#contact")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
});
updatePreview();updateSimulation();
})();
