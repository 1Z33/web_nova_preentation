(() => {
"use strict";
const money=n=>new Intl.NumberFormat("fr-FR").format(Number(n)||0)+" $";
function readOrders(){try{const value=JSON.parse(localStorage.getItem("webnova_orders")||"[]");return Array.isArray(value)?value.filter(o=>o&&Array.isArray(o.items)):[]}catch(error){return []}}
function render(){
 const orders=readOrders(),total=orders.reduce((n,o)=>n+(Number(o.total)||0),0),items=orders.reduce((n,o)=>n+o.items.reduce((m,i)=>m+(Number(i.qty)||0),0),0);
 document.querySelector("#orders-count").textContent=orders.length;document.querySelector("#sales-total").textContent=money(total);document.querySelector("#items-count").textContent=items;
 const body=document.querySelector("#orders-body");body.replaceChildren();
 if(!orders.length){const tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=6;td.textContent="Aucune commande dans ce navigateur. Passez une commande dans le showroom.";tr.append(td);body.append(tr);return}
 orders.forEach(o=>{const tr=document.createElement("tr"),customer=o.customer&&o.customer.name?o.customer.name:"Client démo",date=o.createdAt?new Date(o.createdAt).toLocaleString("fr-FR"):"Date indisponible",values=[o.id||"—",customer,date,o.items.reduce((n,i)=>n+(Number(i.qty)||0),0)+" article(s)",money(o.total),o.status||"Nouvelle"];values.forEach(v=>{const td=document.createElement("td");td.textContent=String(v);tr.append(td)});body.append(tr)})
}
document.querySelector("#refresh-orders").addEventListener("click",render);window.addEventListener("storage",e=>{if(e.key==="webnova_orders")render()});window.addEventListener("focus",render);render();
})();