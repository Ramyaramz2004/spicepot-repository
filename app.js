function login(){
 let u=document.getElementById("user").value;
 let p=document.getElementById("pass").value;

 if(u==="admin" && p==="1234"){
  window.location.href="dashboard.html";
 } else alert("Invalid Login");
}

window.onload=function(){
 if(typeof data!=="undefined"){
  updateDashboard(data);
 }
};

function updateDashboard(d){
 loadKPIs(d);
 loadMenu(d);
 loadDelivery(d);
 loadCharts(d);
}

/* KPI */
function loadKPIs(d){
 let total=d.reduce((a,b)=>a+b.revenue,0);
 let rating=d.reduce((a,b)=>a+b.rating,0)/d.length;
 let time=d.reduce((a,b)=>a+(b.prep_time+b.delivery_time),0)/d.length;

 document.getElementById("revenue").innerText="Revenue: "+total;
 document.getElementById("rating").innerText="Rating: "+rating.toFixed(2);
 document.getElementById("delivery").innerText="Avg Delivery: "+time.toFixed(1);
}

/* MENU */
function loadMenu(d){
 let total=d.reduce((a,b)=>a+b.revenue,0);
 let table=document.getElementById("menuTable");
 table.innerHTML="";

 d.forEach(x=>{
 let p=(x.revenue/total)*100;
 let color=p<1?"red":"black";

 table.innerHTML+=`
 <tr style="color:${color}">
 <td>${x.menu_item}</td>
 <td>${x.category}</td>
 <td>${x.revenue}</td>
 <td>${p.toFixed(2)}%</td>
 </tr>`;
 });
}

/* DELIVERY */
function loadDelivery(d){
 let table=document.getElementById("deliveryTable");
 table.innerHTML="";

 d.forEach(x=>{
 let t=x.prep_time+x.delivery_time;
 let color=t>60?"red":(t>=45?"orange":"green");

 table.innerHTML+=`
 <tr style="color:${color}">
 <td>${x.order_type}</td>
 <td>${x.city}</td>
 <td>${x.prep_time}</td>
 <td>${x.delivery_time}</td>
 <td>${t}</td>
 <td>${x.rating}</td>
 </tr>`;
 });
}

/* CHARTS */
function loadCharts(d){

 let cat={},order={},trend={};

 d.forEach(x=>{
  cat[x.category]=(cat[x.category]||0)+x.revenue;
  order[x.order_type]=(order[x.order_type]||0)+1;
  trend[x.menu_item]=(trend[x.menu_item]||0)+x.revenue;
 });

 new Chart(document.getElementById("barChart"),{
  type:"bar",
  data:{labels:Object.keys(cat),
  datasets:[{label:"Revenue",data:Object.values(cat)}]}
 });

 new Chart(document.getElementById("pieChart"),{
  type:"pie",
  data:{labels:Object.keys(order),
  datasets:[{data:Object.values(order)}]}
 });

 new Chart(document.getElementById("lineChart"),{
  type:"line",
  data:{labels:Object.keys(trend),
  datasets:[{label:"Trend",data:Object.values(trend)}]}
 });
}

/* MULTI FILTER */
function applyFilters(){

 let city=document.getElementById("cityFilter").value;
 let category=document.getElementById("categoryFilter").value;
 let order=document.getElementById("orderFilter").value;

 let filtered=data.filter(x=>{
  return (city==="All"||x.city===city) &&
         (category==="All"||x.category===category) &&
         (order==="All"||x.order_type===order);
 });

 updateDashboard(filtered);
}