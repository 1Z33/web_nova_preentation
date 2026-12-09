(() => {
"use strict";
const $=selector=>document.querySelector(selector);
const money=n=>new Intl.NumberFormat("fr-FR").format(Number(n)||0)+" $";
const STOCK_KEY="webnova_demo_stock";
const STATUS=["Nouvelle","En préparation","Prête","Terminée"];
const stockDefaults=[8,14,6,5,11,9,18,4];
function safeRead(key,fallback){try{const value=JSON.parse(localStorage.getItem(key)||"null");return value??fallback}catch(error){return fallback}}

const DEMO_ORDERS_KEY="webnova_orders";
function seedDemoOrders(){
 try{
  if(localStorage.getItem(DEMO_ORDERS_KEY)!==null)return;
  const now=Date.now(),day=86400000;
  const samples=[
   {id:"WN-02641",days:0,name:"Maya Ilunga",phone:"+243 000 000 041",address:"Lubumbashi · Golf",status:"Nouvelle",items:[{id:"sienna",name:"Sac Sienna",qty:1,price:145}]},
   {id:"WN-02638",days:1,name:"Jonathan Mwamba",phone:"+243 000 000 038",address:"Lubumbashi · Centre-ville",status:"En préparation",items:[{id:"derby",name:"Derby Atelier",qty:1,price:120},{id:"porte-cartes",name:"Porte-cartes N°7",qty:1,price:48}]},
   {id:"WN-02631",days:2,name:"Sarah Kabeya",phone:"+243 000 000 031",address:"Lubumbashi · Kenya",status:"Prête",items:[{id:"essence",name:"Essence No. 04",qty:2,price:82}]},
   {id:"WN-02624",days:3,name:"David Mutombo",phone:"+243 000 000 024",address:"Lubumbashi · Golf",status:"Terminée",items:[{id:"weekend",name:"Sac Weekend",qty:1,price:190}]},
   {id:"WN-02617",days:4,name:"Esther Kalala",phone:"+243 000 000 017",address:"Lubumbashi · Bel-Air",status:"Terminée",items:[{id:"amber",name:"Ambre Privé",qty:1,price:96},{id:"montre",name:"Montre Héritage",qty:1,price:210}]},
   {id:"WN-02609",days:6,name:"Patrick Lunda",phone:"+243 000 000 009",address:"Lubumbashi · Golf",status:"Terminée",items:[{id:"loafer",name:"Loafer Signature",qty:1,price:135}]}
  ];
  const orders=samples.map(o=>({id:o.id,createdAt:new Date(now-o.days*day-(o.days?3:1)*3600000).toISOString(),customer:{name:o.name,phone:o.phone,address:o.address},items:o.items,total:o.items.reduce((sum,item)=>sum+item.qty*item.price,0),status:o.status,demo:true}));
  localStorage.setItem(DEMO_ORDERS_KEY,JSON.stringify(orders));
 }catch(error){/* La démonstration reste consultable même si le stockage est bloqué. */}
}

function readOrders(){const value=safeRead("webnova_orders",[]);return Array.isArray(value)?value.filter(o=>o&&Array.isArray(o.items)):[]}
function saveOrders(orders){try{localStorage.setItem("webnova_orders",JSON.stringify(orders));return true}catch(error){alert("Le stockage local est indisponible. Le changement n'a pas été enregistré.");return false}}
function readStock(){const value=safeRead(STOCK_KEY,{});return value&&typeof value==="object"&&!Array.isArray(value)?value:{}}
function render(){
 const orders=readOrders(),total=orders.reduce((n,o)=>n+(Number(o.total)||0),0),items=orders.reduce((n,o)=>n+o.items.reduce((m,i)=>m+(Number(i.qty)||0),0),0);
 $("#orders-count").textContent=orders.length;$("#sales-total").textContent=money(total);$("#items-count").textContent=items;
 const filter=$("#order-filter")?.value||"Toutes",visible=orders.filter(o=>filter==="Toutes"||(o.status||"Nouvelle")===filter);
 const body=$("#orders-body");body.replaceChildren();
 if(!visible.length){const tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=6;td.textContent=orders.length?"Aucune commande pour ce statut.":"Aucune commande dans ce navigateur. Passez une commande dans le showroom.";tr.append(td);body.append(tr)}
 visible.forEach(o=>{
  const tr=document.createElement("tr"),customer=o.customer&&o.customer.name?o.customer.name:"Client démo",date=o.createdAt?new Date(o.createdAt).toLocaleString("fr-FR"):"Date indisponible",values=[o.id||"—",customer,date,o.items.reduce((n,i)=>n+(Number(i.qty)||0),0)+" article(s)",money(o.total)];
  values.forEach(v=>{const td=document.createElement("td");td.textContent=String(v);tr.append(td)});
  const statusCell=document.createElement("td"),select=document.createElement("select");select.className="order-status";select.dataset.orderId=o.id||"";select.setAttribute("aria-label","Statut de la commande "+(o.id||""));STATUS.forEach(s=>{const option=document.createElement("option");option.value=s;option.textContent=s;select.append(option)});select.value=STATUS.includes(o.status)?o.status:"Nouvelle";statusCell.append(select);tr.append(statusCell);body.append(tr);
 });
 renderActivity(orders);
 renderStock();
}
function renderActivity(orders){
 const host=$("#demo-activity");if(!host)return;host.replaceChildren();
 const entries=orders.slice().sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0)).slice(0,4);
 const descriptions=["Commande enregistrée par un client","Préparation de la sélection en boutique","Commande prête pour remise au client","Commande clôturée dans le scénario"];
 entries.forEach((order,index)=>{
  const row=document.createElement("article");row.className="activity-item";
  const marker=document.createElement("span");marker.className="activity-marker";
  const copy=document.createElement("div");copy.className="activity-copy";
  const title=document.createElement("strong");title.textContent=(order.customer?.name||"Client démo")+" · "+(order.id||"Commande");
  const detail=document.createElement("span");detail.textContent=(descriptions[STATUS.indexOf(order.status)]||"Mise à jour de commande")+" · "+money(order.total);
  const time=document.createElement("time");time.dateTime=order.createdAt||"";time.textContent=order.createdAt?new Date(order.createdAt).toLocaleDateString("fr-FR",{day:"2-digit",month:"short"}):"Récemment";
  copy.append(title,detail);row.append(marker,copy,time);host.append(row);
 });
 if(!entries.length){const empty=document.createElement("p");empty.className="activity-empty";empty.textContent="Les nouvelles activités apparaîtront ici.";host.append(empty)}
}
function renderStock(){
 const stock=readStock();
 document.querySelectorAll(".merchant-products article").forEach((card,index)=>{
  const id="product-"+(index+1),value=Number.isFinite(Number(stock[id]))?Math.max(0,Number(stock[id])):stockDefaults[index]??0;
  let controls=card.querySelector(".stock-controls");if(!controls){controls=document.createElement("div");controls.className="stock-controls";const label=document.createElement("span");label.className="stock-value";const actions=document.createElement("div");actions.className="stock-actions";const minus=document.createElement("button");minus.type="button";minus.textContent="−";minus.dataset.stockChange="-1";minus.setAttribute("aria-label","Diminuer le stock");const plus=document.createElement("button");plus.type="button";plus.textContent="+";plus.dataset.stockChange="1";plus.setAttribute("aria-label","Augmenter le stock");actions.append(minus,plus);controls.append(label,actions);card.append(controls)}
  controls.querySelector(".stock-value").textContent="Stock démo : "+value+" unité(s)";
  controls.querySelectorAll("button").forEach(b=>b.dataset.stockId=id);
 });
}
$("#orders-body").addEventListener("change",e=>{
 const select=e.target.closest(".order-status");if(!select)return;
 const orders=readOrders(),order=orders.find(o=>o.id===select.dataset.orderId);if(!order)return;
 const previous=order.status;order.status=select.value;if(!saveOrders(orders)){order.status=previous;return}render();
});
$(".merchant-products").addEventListener("click",e=>{
 const button=e.target.closest("button[data-stock-change]");if(!button)return;
 const stock=readStock(),id=button.dataset.stockId,current=Number(stock[id]??stockDefaults[Number(id.split("-")[1])-1]??0);
 stock[id]=Math.max(0,current+Number(button.dataset.stockChange));
 try{localStorage.setItem(STOCK_KEY,JSON.stringify(stock));renderStock()}catch(error){alert("Impossible d'enregistrer le stock dans ce navigateur.")}
});
$("#order-filter").addEventListener("change",render);
$("#refresh-orders").addEventListener("click",render);
$("#export-orders").addEventListener("click",()=>{
 const orders=readOrders();if(!orders.length){alert("Aucune commande à exporter.");return}
 const rows=[["Référence","Client","Téléphone","Date","Articles","Total USD","Statut"],...orders.map(o=>[o.id||"",o.customer?.name||"",o.customer?.phone||"",o.createdAt||"",o.items.map(i=>(i.name||i.id)+" x"+i.qty+(i.variant?" ("+i.variant+")":"")).join(" | "),Number(o.total)||0,o.status||"Nouvelle"])];
 const csv="\uFEFF"+rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(";")).join("\r\n");
 const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download="web-nova-commandes-demo.csv";a.click();URL.revokeObjectURL(url);
});
window.addEventListener("storage",e=>{if(e.key==="webnova_orders"||e.key===STOCK_KEY)render()});
window.addEventListener("focus",render);seedDemoOrders();render();
})();