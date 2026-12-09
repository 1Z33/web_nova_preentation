(() => {
"use strict";
const products=[
{id:"sienna",name:"Sac Sienna",category:"Maroquinerie",detail:"Cuir structuré · Brun cognac",price:145,art:"bag",tone:"#cbbca8",description:"Une silhouette structurée et intemporelle, pensée pour accompagner les journées actives avec une élégance discrète.",specs:["Finition : cuir grainé","Teinte : brun cognac","Collection : Atelier 026"]},
{id:"essence",name:"Essence No. 04",category:"Parfums",detail:"Eau de parfum · 50 ml",price:82,art:"scent",tone:"#d9cfbb",description:"Une composition olfactive de démonstration, présentée dans un flacon aux lignes sobres et à la finition ambrée.",specs:["Contenance : 50 ml","Famille : boisée et ambrée","Présentation : verre et métal"]},
{id:"derby",name:"Derby Atelier",category:"Chaussures",detail:"Cuir poli · Noir",price:120,art:"shoe",tone:"#b9b2a6",description:"Une chaussure habillée aux proportions classiques, conçue pour une présentation produit élégante et détaillée.",specs:["Matière : cuir poli","Coloris : noir","Style : derby à lacets"]},
{id:"weekend",name:"Sac Weekend",category:"Maroquinerie",detail:"Toile et cuir · Sable",price:190,art:"bag",tone:"#c9bda9",description:"Un grand format de voyage associant toile texturée et détails en cuir, avec une présence visuelle affirmée.",specs:["Matière : toile et cuir","Coloris : sable","Format : week-end"]},
{id:"amber",name:"Ambre Privé",category:"Parfums",detail:"Extrait · 30 ml",price:96,art:"amber",tone:"#c9b49a",description:"Un flacon compact aux nuances profondes, imaginé pour une collection de parfumerie de caractère.",specs:["Contenance : 30 ml","Famille : ambrée","Présentation : flacon de verre"]},
{id:"loafer",name:"Loafer Signature",category:"Chaussures",detail:"Cuir souple · Noir",price:135,art:"shoe",tone:"#c4beb4",description:"Un essentiel contemporain à enfiler, avec une ligne épurée et une finition sombre.",specs:["Matière : cuir souple","Coloris : noir","Style : mocassin"]},
{id:"porte-cartes",name:"Porte-cartes N°7",category:"Accessoires",detail:"Cuir lisse · Fauve",price:48,art:"wallet",tone:"#d2c1aa",description:"Un petit accessoire de maroquinerie minimaliste, pensé pour garder l'essentiel à portée de main.",specs:["Matière : cuir lisse","Coloris : fauve","Format : compact"]},
{id:"montre",name:"Montre Héritage",category:"Accessoires",detail:"Acier · Cadran champagne",price:210,art:"watch",tone:"#c8c0b1",description:"Une montre de démonstration au cadran champagne et à l'allure classique, mise en scène dans un univers éditorial.",specs:["Boîtier : acier","Cadran : champagne","Style : classique"]}
];
let category="Tous",cart=[],activeProduct=null,previousFocus=null,toastTimer;
const $=s=>document.querySelector(s),money=n=>new Intl.NumberFormat("fr-FR").format(n)+" $";
const art=(kind)=>{const el=document.createElement("div");el.className="catalog-art art-"+kind;const obj=document.createElement("i");obj.className="art-object";el.append(obj);return el};
function render(){
 const q=$("#search").value.trim().toLocaleLowerCase("fr");
 const matches=products.filter(p=>(category==="Tous"||p.category===category)&&(p.name+" "+p.detail+" "+p.category).toLocaleLowerCase("fr").includes(q));
 const catalog=$("#catalog");catalog.replaceChildren();$("#empty-results").hidden=matches.length!==0;
 matches.forEach(p=>{
  const card=document.createElement("article");card.className="catalog-card";
  const visual=art(p.art);visual.style.background=p.tone;
  const label=document.createElement("span");label.textContent=p.category.toUpperCase();visual.prepend(label);
  const content=document.createElement("div");content.className="catalog-card-content";
  const meta=document.createElement("div");meta.className="catalog-card-meta";const code=document.createElement("span");code.textContent="ATELIER / 026";const categoryLabel=document.createElement("span");categoryLabel.textContent=p.category;meta.append(code,categoryLabel);
  const title=document.createElement("h3");title.textContent=p.name;const detail=document.createElement("p");detail.textContent=p.detail;
  const foot=document.createElement("div");foot.className="catalog-card-foot";const price=document.createElement("strong");price.textContent=money(p.price);const button=document.createElement("button");button.type="button";button.textContent="Découvrir ↗";button.addEventListener("click",()=>openProduct(p.id));foot.append(price,button);content.append(meta,title,detail,foot);card.append(visual,content);catalog.append(card);
 });
}
function renderCart(){
 const count=cart.reduce((n,p)=>n+p.qty,0),total=cart.reduce((n,p)=>n+p.price*p.qty,0);
 $("#cart-count").textContent=count;$("#cart-total").textContent=money(total);
 const lines=$("#cart-lines");lines.replaceChildren();
 if(!cart.length){const empty=document.createElement("p");empty.className="cart-empty";empty.textContent="Votre panier est vide.";lines.append(empty)}
 cart.forEach(p=>{const row=document.createElement("div");row.className="cart-box-line";const name=document.createElement("span");name.textContent=p.name+" · "+money(p.price);const actions=document.createElement("div");actions.className="cart-line-actions";const minus=document.createElement("button");minus.type="button";minus.textContent="−";minus.setAttribute("aria-label","Retirer une unité de "+p.name);minus.addEventListener("click",()=>changeQty(p.id,-1));const qty=document.createElement("span");qty.textContent=p.qty;const plus=document.createElement("button");plus.type="button";plus.textContent="+";plus.setAttribute("aria-label","Ajouter une unité de "+p.name);plus.addEventListener("click",()=>changeQty(p.id,1));actions.append(minus,qty,plus);row.append(name,actions);lines.append(row)});
 $("#place-order").disabled=!cart.length;
}
function changeQty(id,delta){const item=cart.find(p=>p.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(p=>p.id!==id);renderCart()}
function showToast(message){const el=$("#showroom-toast");el.textContent=message;el.classList.add("is-visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("is-visible"),2600)}
function addToCart(id){const p=products.find(x=>x.id===id);if(!p)return;const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({...p,qty:1});renderCart();showToast(p.name+" ajouté à votre sélection.");}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;activeProduct=p;previousFocus=document.activeElement;const visual=art(p.art);visual.style.background=p.tone;visual.classList.add("modal-art");$("#modal-art").replaceChildren(visual);$("#modal-category").textContent=p.category+" / ATELIER 026";$("#modal-title").textContent=p.name;$("#modal-detail").textContent=p.detail;$("#modal-description").textContent=p.description;$("#modal-price").textContent=money(p.price);const specs=$("#modal-specs");specs.replaceChildren();p.specs.forEach(s=>{const line=document.createElement("span");line.textContent=s;specs.append(line)});$("#product-modal").classList.add("is-open");$("#product-modal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("#modal-add").focus()}
function closeProduct(){const modal=$("#product-modal");if(!modal.classList.contains("is-open"))return;modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";if(previousFocus?.focus)previousFocus.focus();activeProduct=null}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;category=b.dataset.filter;$("#filters").querySelectorAll("button").forEach(x=>{const active=x===b;x.classList.toggle("active",active);x.setAttribute("aria-pressed",String(active))});render()});
$("#search").addEventListener("input",render);
$("#catalog").addEventListener("click",e=>{const card=e.target.closest(".catalog-card");if(card&&e.target.closest(".catalog-art")){const index=[...$("#catalog").children].indexOf(card);const visible=products.filter(p=>(category==="Tous"||p.category===category)&&(p.name+" "+p.detail+" "+p.category).toLocaleLowerCase("fr").includes($("#search").value.trim().toLocaleLowerCase("fr")));if(visible[index])openProduct(visible[index].id)}});
$("#cart-open").addEventListener("click",()=>{const box=$("#cart-box"),open=box.hidden;box.hidden=!open;$("#cart-open").setAttribute("aria-expanded",String(open))});
$("#cart-close").addEventListener("click",()=>{$("#cart-box").hidden=true;$("#cart-open").setAttribute("aria-expanded","false")});
$("#modal-add").addEventListener("click",()=>{if(activeProduct){addToCart(activeProduct.id);closeProduct()}});
document.querySelectorAll("[data-close-modal]").forEach(el=>el.addEventListener("click",closeProduct));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeProduct();$("#cart-box").hidden=true;$("#cart-open").setAttribute("aria-expanded","false")}});
$("#place-order").addEventListener("click",()=>{
 if(!cart.length)return;
 const orders=JSON.parse(localStorage.getItem("webnova_orders")||"[]");
 const order={id:"WN-"+Date.now().toString().slice(-6),createdAt:new Date().toISOString(),items:cart.map(x=>({id:x.id,name:x.name,qty:x.qty,price:x.price})),total:cart.reduce((n,x)=>n+x.price*x.qty,0),status:"Nouvelle"};
 orders.unshift(order);localStorage.setItem("webnova_orders",JSON.stringify(orders));cart=[];renderCart();$("#cart-box").hidden=true;$("#cart-open").setAttribute("aria-expanded","false");showToast("Commande démo enregistrée. Retrouvez-la dans l'espace marchand.");
});
render();renderCart();
})();