'use strict';
const $=s=>document.querySelector(s), KEY='greennest-erp-v1';
const inr=n=>'₹'+Math.round(+n||0).toLocaleString('en-IN');
const num=n=>(+n||0).toLocaleString('en-IN');
const today=()=>new Date().toISOString().slice(0,10);
const dAgo=d=>{const x=new Date();x.setDate(x.getDate()-d);return x.toISOString().slice(0,10)};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let uid=100; const id=p=>p+(++uid)+Date.now().toString(36).slice(-3);

function seed(){
 const daily=[];
 for(let i=13;i>=0;i--){
   daily.push({id:id('D'),date:dAgo(i),batch:'BR-2026-001',opening:4920+ (13-i)*3,mortality:2+(i%4),culling:i%5?0:1,transfersIn:0,transfersOut:0,sold:0,feed:520+(13-i)*22,water:1450+(13-i)*40,weight:+(0.95+(13-i)*0.085).toFixed(2),temp:29+(i%3),health:'Normal',remarks:'',by:'Supervisor'});
   daily.push({id:id('D'),date:dAgo(i),batch:'BR-2026-002',opening:4900+(13-i)*3,mortality:3+(i%3),culling:i%6?0:1,transfersIn:0,transfersOut:0,sold:0,feed:470+(13-i)*24,water:1320+(13-i)*42,weight:+(0.78+(13-i)*0.09).toFixed(2),temp:30+(i%2),health:'Normal',remarks:'',by:'Supervisor'});
 }
 return {
 farms:[{id:'F1',name:'GreenNest Poultry Farm',owner:'Demo Owner',phone:'98000 00001',address:'Namakkal, Tamil Nadu',district:'Namakkal',state:'Tamil Nadu',manager:'Farm Manager',status:'Active'}],
 sheds:[
  {id:'S1',name:'Shed 1',farm:'GreenNest Poultry Farm',capacity:6000,manager:'Supervisor A',status:'Active'},
  {id:'S2',name:'Shed 2',farm:'GreenNest Poultry Farm',capacity:6000,manager:'Supervisor B',status:'Active'},
  {id:'S3',name:'Shed 3',farm:'GreenNest Poultry Farm',capacity:5000,manager:'Supervisor C',status:'Active'}],
 batches:[
  {id:'BR-2026-001',farm:'GreenNest Poultry Farm',shed:'Shed 1',breed:'Cobb 430',supplier:'ABC Chicks Farm',placement:dAgo(31),initial:5000,free:100,paid:4900,costPerChick:42,live:4920,mortality:60,culling:20,feedConsumed:11800,avgWeight:2.05,manager:'Supervisor A',dispatch:dAgo(-11),status:'Active',remarks:'Demo batch'},
  {id:'BR-2026-002',farm:'GreenNest Poultry Farm',shed:'Shed 2',breed:'Ross 308',supplier:'ABC Chicks Farm',placement:dAgo(27),initial:5000,free:100,paid:4900,costPerChick:42,live:4900,mortality:70,culling:30,feedConsumed:10200,avgWeight:1.95,manager:'Supervisor B',dispatch:dAgo(-15),status:'Active',remarks:'Demo batch'}],
 daily,
 inventory:[
  {id:'INV1',name:'Pre-starter Feed',category:'Pre-starter feed',manufacturer:'Demo Feeds',supplier:'Sri Murugan Poultry Feeds',unit:'kg',price:42,qty:800,min:500,lot:'LOT-PS1',mfg:dAgo(20),expiry:dAgo(-70)},
  {id:'INV2',name:'Starter Feed',category:'Starter feed',manufacturer:'Demo Feeds',supplier:'Sri Murugan Poultry Feeds',unit:'kg',price:39,qty:1500,min:600,lot:'LOT-ST1',mfg:dAgo(15),expiry:dAgo(-75)},
  {id:'INV3',name:'Grower Feed',category:'Grower feed',manufacturer:'Demo Feeds',supplier:'Sri Murugan Poultry Feeds',unit:'kg',price:35,qty:2000,min:800,lot:'LOT-GR1',mfg:dAgo(10),expiry:dAgo(-80)},
  {id:'INV4',name:'Finisher Feed',category:'Finisher feed',manufacturer:'Demo Feeds',supplier:'Sri Murugan Poultry Feeds',unit:'kg',price:34,qty:1000,min:600,lot:'LOT-FN1',mfg:dAgo(8),expiry:dAgo(-82)},
  {id:'INV5',name:'Medicine Stock',category:'Medicines',manufacturer:'GreenVet',supplier:'GreenVet Pharma',unit:'units',price:180,qty:120,min:40,lot:'MED-11',mfg:dAgo(60),expiry:dAgo(-25)},
  {id:'INV6',name:'Vaccines',category:'Vaccines',manufacturer:'GreenVet',supplier:'GreenVet Pharma',unit:'units',price:240,qty:80,min:30,lot:'VAC-07',mfg:dAgo(45),expiry:dAgo(-18)},
  {id:'INV7',name:'Vitamin Supplement',category:'Supplements',manufacturer:'GreenVet',supplier:'GreenVet Pharma',unit:'units',price:320,qty:25,min:30,lot:'SUP-03',mfg:dAgo(90),expiry:dAgo(-12)},
  {id:'INV8',name:'Disinfectant',category:'Disinfectants',manufacturer:'FarmTech',supplier:'FarmTech Supplies',unit:'litres',price:450,qty:40,min:15,lot:'DIS-02',mfg:dAgo(70),expiry:dAgo(-120)}],
 suppliers:[
  {id:'SUP1',name:'Sri Murugan Poultry Feeds',category:'Poultry Feed Suppliers',contact:'Demo Contact',phone:'98000 00011',email:'feeds@example.in',address:'Namakkal, Tamil Nadu',district:'Namakkal',state:'Tamil Nadu',gstin:'',terms:'15 days',opening:0,status:'Active',notes:'Demo supplier'},
  {id:'SUP2',name:'ABC Chicks Farm',category:'Chick Suppliers',contact:'Demo Contact',phone:'98000 00012',email:'chicks@example.in',address:'Salem, Tamil Nadu',district:'Salem',state:'Tamil Nadu',gstin:'',terms:'Advance',opening:0,status:'Active',notes:'Demo supplier'},
  {id:'SUP3',name:'GreenVet Pharma',category:'Medicine Suppliers',contact:'Demo Contact',phone:'98000 00013',email:'vet@example.in',address:'Erode, Tamil Nadu',district:'Erode',state:'Tamil Nadu',gstin:'',terms:'30 days',opening:0,status:'Active',notes:'Demo supplier'},
  {id:'SUP4',name:'FarmTech Supplies',category:'Equipment Suppliers',contact:'Demo Contact',phone:'98000 00014',email:'tech@example.in',address:'Coimbatore, Tamil Nadu',district:'Coimbatore',state:'Tamil Nadu',gstin:'',terms:'15 days',opening:0,status:'Active',notes:'Demo supplier'},
  {id:'SUP5',name:'Tamil Nadu Poultry Traders',category:'General Suppliers',contact:'Demo Contact',phone:'98000 00015',email:'traders@example.in',address:'Namakkal, Tamil Nadu',district:'Namakkal',state:'Tamil Nadu',gstin:'',terms:'7 days',opening:0,status:'Active',notes:'Demo supplier'}],
 purchases:[
  {id:'PUR1',supplier:'Sri Murugan Poultry Feeds',category:'Poultry feed',product:'Grower Feed',po:'PO-001',invoice:'INV-GF-001',date:dAgo(5),delivery:dAgo(4),qty:1000,unit:'kg',unitPrice:35,discount:0,tax:0,total:35000,paid:20000,received:'Received',destination:'GreenNest Poultry Farm'},
  {id:'PUR2',supplier:'ABC Chicks Farm',category:'Day-old chicks',product:'Day-old Chicks',po:'PO-002',invoice:'INV-CH-002',date:dAgo(31),delivery:dAgo(31),qty:10000,unit:'birds',unitPrice:42,discount:0,tax:0,total:420000,paid:420000,received:'Received',destination:'GreenNest Poultry Farm'},
  {id:'PUR3',supplier:'GreenVet Pharma',category:'Medicines',product:'Medicine Stock',po:'PO-003',invoice:'INV-MED-003',date:dAgo(9),delivery:dAgo(8),qty:120,unit:'units',unitPrice:180,discount:0,tax:0,total:21600,paid:10000,received:'Received',destination:'GreenNest Poultry Farm'}],
 payments:[
  {id:'PAY1',supplier:'Sri Murugan Poultry Feeds',invoice:'INV-GF-001',date:dAgo(3),amount:20000,method:'Bank Transfer',ref:'DEMO-TXN-1',remarks:'Partial payment',by:'Manager'},
  {id:'PAY2',supplier:'ABC Chicks Farm',invoice:'INV-CH-002',date:dAgo(31),amount:420000,method:'Bank Transfer',ref:'DEMO-TXN-2',remarks:'Full payment',by:'Manager'},
  {id:'PAY3',supplier:'GreenVet Pharma',invoice:'INV-MED-003',date:dAgo(6),amount:10000,method:'UPI',ref:'DEMO-TXN-3',remarks:'Partial payment',by:'Manager'}],
 customers:[
  {id:'CUS1',name:'Kumar Poultry Traders',contact:'Demo Contact',phone:'98000 00021',email:'kumar@example.in',address:'Namakkal, Tamil Nadu',type:'Trader',terms:'7 days'},
  {id:'CUS2',name:'City Chicken Centre',contact:'Demo Contact',phone:'98000 00022',email:'city@example.in',address:'Salem, Tamil Nadu',type:'Retailer',terms:'Cash'},
  {id:'CUS3',name:'FreshMart Foods',contact:'Demo Contact',phone:'98000 00023',email:'fresh@example.in',address:'Erode, Tamil Nadu',type:'Wholesaler',terms:'15 days'}],
 sales:[
  {id:'SAL1',invoice:'SALE-001',date:dAgo(2),farm:'GreenNest Poultry Farm',shed:'Shed 1',batch:'BR-2026-001',customer:'Kumar Poultry Traders',birds:500,weight:1000,rate:120,discount:0,charges:0,total:120000,received:100000}],
 expenses:[
  {id:'EXP1',date:dAgo(12),farm:'GreenNest Poultry Farm',shed:'Shed 1',batch:'BR-2026-001',category:'Labour',description:'Farm labour wages',amount:28000,method:'Bank Transfer',vendor:'Demo Staff',approval:'Approved'},
  {id:'EXP2',date:dAgo(10),farm:'GreenNest Poultry Farm',shed:'',batch:'',category:'Electricity',description:'Electricity bill',amount:14500,method:'UPI',vendor:'TNEB (demo)',approval:'Approved'},
  {id:'EXP3',date:dAgo(7),farm:'GreenNest Poultry Farm',shed:'Shed 2',batch:'BR-2026-002',category:'Transportation',description:'Feed transport',amount:6500,method:'Cash',vendor:'Demo Transport',approval:'Approved'},
  {id:'EXP4',date:dAgo(4),farm:'GreenNest Poultry Farm',shed:'',batch:'',category:'Cleaning',description:'Shed cleaning supplies',amount:4200,method:'UPI',vendor:'FarmTech Supplies',approval:'Approved'}]
 };
}
let DB;
try{DB=JSON.parse(localStorage.getItem(KEY))||seed()}catch(e){DB=seed()}
const save=()=>localStorage.setItem(KEY,JSON.stringify(DB));
let view='dashboard', filterCat='', detail=null;
const NAV=[['dashboard','📊 Dashboard'],['farms','🏠 Farm & Shed Management'],['batches','🐔 Batch Management'],['daily','📝 Daily Farm Records'],['inventory','🌾 Feed & Inventory'],['suppliers','🤝 Supplier Management'],['purchases','🛒 Purchase Management'],['payments','💳 Supplier Payments'],['sales','💰 Sales & Customers'],['expenses','🧾 Expense Management'],['reports','📈 Reports & Analytics']];

function enterApp(){$('#login').classList.add('hidden');$('#app').classList.remove('hidden');render()}
function toggleSidebar(){$('#sidebar').classList.toggle('open')}
function toast(msg,err){const t=$('#toast');t.textContent=msg;t.className='toast'+(err?' err':'');setTimeout(()=>t.classList.add('hidden'),3200)}
const batch=id=>DB.batches.find(b=>b.id===id);
const supplierOutstanding=name=>DB.purchases.filter(p=>p.supplier===name).reduce((s,p)=>s+(p.total-p.paid),0);
const customerOutstanding=name=>DB.sales.filter(s=>s.customer===name).reduce((s,x)=>s+(x.total-x.received),0);
const payStatus=p=>p.paid>=p.total?'Paid':p.paid>0?'Partially Paid':'Unpaid';
const monthOf=d=>String(d).slice(0,7), thisMonth=today().slice(0,7);
function alerts(){
 const a=[];
 DB.inventory.filter(i=>i.qty<=i.min).forEach(i=>a.push({t:`Low stock: ${i.name} — ${num(i.qty)} ${i.unit} left (min ${num(i.min)})`,bad:false}));
 DB.inventory.filter(i=>i.expiry&&i.expiry<dAgo(-30)&&i.expiry>=today()).forEach(i=>a.push({t:`Expiring soon: ${i.name} (${i.expiry})`,bad:false}));
 DB.purchases.filter(p=>p.total>p.paid).forEach(p=>a.push({t:`Supplier payment pending: ${p.supplier} — ${inr(p.total-p.paid)} (${p.invoice})`,bad:p.date<dAgo(15)}));
 DB.sales.filter(s=>s.total>s.received).forEach(s=>a.push({t:`Customer payment pending: ${s.customer} — ${inr(s.total-s.received)} (${s.invoice})`,bad:false}));
 DB.batches.filter(b=>b.status==='Active'&&!DB.daily.some(d=>d.batch===b.id&&d.date===today())).forEach(b=>a.push({t:`Missing daily record today for batch ${b.id}`,bad:false}));
 DB.daily.filter(d=>d.date===today()&&d.mortality>15).forEach(d=>a.push({t:`Abnormal mortality: ${d.mortality} birds in ${d.batch} today`,bad:true}));
 return a;
}
function showAlerts(){openModal('🔔 Notifications & Alerts',`<div>${alerts().map(x=>`<div class="alert ${x.bad?'bad':''}">${x.bad?'🚨':'⚠️'} ${esc(x.t)}</div>`).join('')||'<p>No alerts 🎉</p>'}</div><div class="form-actions"><button type="button" class="btn" onclick="closeModal()">Close</button></div>`)}
function showSettings(){openModal('⚙️ Settings',`<p class="muted">Demo data is stored in your browser (localStorage). Reset restores the original sample data.</p><div class="form-actions"><button type="button" class="btn danger" onclick="resetDemo()">Reset Demo Data</button><button type="button" class="btn" onclick="closeModal()">Close</button></div>`)}
function resetDemo(){if(confirm('Reset all demo data?')){DB=seed();save();closeModal();view='dashboard';render();toast('Demo data reset ✅')}}

function render(){
 $('#nav').innerHTML=NAV.map(([k,l])=>`<button class="${view===k?'active':''}" onclick="go('${k}')">${l}</button>`).join('');
 const fs=$('#farmSelect');const cur=fs.value;
 fs.innerHTML='<option value="">All Farms</option>'+DB.farms.map(f=>`<option ${f.name===cur?'selected':''}>${esc(f.name)}</option>`).join('');
 $('#alertCount').textContent=alerts().length||'';
 const V={dashboard,farms,batches,daily,inventory,suppliers,purchases,payments,sales,expenses,reports};
 $('#content').innerHTML=V[view]();
 if(view==='dashboard')drawCharts();
 if(view==='reports')drawReportCharts();
}
function go(v){view=v;detail=null;filterCat='';$('#sidebar').classList.remove('open');render();window.scrollTo(0,0)}
const q=()=>($('#globalSearch').value||'').toLowerCase();
const match=o=>!q()||JSON.stringify(o).toLowerCase().includes(q());
const head=(t,s,btn='')=>`<div class="toolbar"><div><h2 class="page">${t}</h2><p class="sub">${s}</p></div><div class="sp"></div>${btn}</div>`;
const pill=(t,c='')=>`<span class="pill ${c}">${esc(t)}</span>`;
function table(cols,rows){return `<div class="card"><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.join('')||`<tr><td colspan="${cols.length}">No records found.</td></tr>`}</tbody></table></div>`}
const acts=(kind,id,extra='')=>`<button class="btn small" onclick="editRec('${kind}','${id}')">Edit</button> <button class="btn small danger" onclick="delRec('${kind}','${id}')">Delete</button> ${extra}`;

function dashboard(){
 const active=DB.batches.filter(b=>b.status==='Active');
 const live=active.reduce((s,b)=>s+b.live,0), initial=active.reduce((s,b)=>s+b.initial,0);
 const mort=active.reduce((s,b)=>s+b.mortality,0);
 const todayRec=DB.daily.filter(d=>d.date===today());
 const feedStock=DB.inventory.filter(i=>/feed/i.test(i.category)).reduce((s,i)=>s+i.qty,0);
 const rev=DB.sales.filter(s=>monthOf(s.date)===thisMonth).reduce((s,x)=>s+x.total,0);
 const exp=DB.expenses.filter(e=>monthOf(e.date)===thisMonth).reduce((s,x)=>s+x.amount,0);
 const custOut=DB.sales.reduce((s,x)=>s+(x.total-x.received),0);
 const supOut=DB.purchases.reduce((s,p)=>s+(p.total-p.paid),0);
 const avgW=active.length?(active.reduce((s,b)=>s+b.avgWeight*b.live,0)/live):0;
 const kpis=[
  ['Total Farms',DB.farms.length,'Namakkal, TN'],['Total Sheds',DB.sheds.length,'3 sheds demo'],
  ['Active Batches',active.length,'broiler batches'],['Total Birds Placed',num(initial),'initial quantity'],
  ['Current Live Birds',num(live),'across active batches'],["Today's Mortality",num(todayRec.reduce((s,d)=>s+d.mortality,0)),today()],
  ['Mortality %',(initial?(mort/initial*100).toFixed(2):0)+'%','cumulative'],
  ["Today's Feed",num(todayRec.reduce((s,d)=>s+d.feed,0))+' kg','consumption'],
  ['Feed Stock Available',num(feedStock)+' kg','all feed types'],
  ['Avg Bird Weight',avgW.toFixed(2)+' kg','live-weighted'],
  ['Monthly Revenue',inr(rev),'this month sales'],['Monthly Expenses',inr(exp),'this month'],
  ['Estimated Profit',inr(rev-exp),'revenue − expenses'],
  ['Customer Outstanding',inr(custOut),'to collect'],['Supplier Outstanding',inr(supOut),'to pay']];
 return head('📊 Dashboard','GreenNest Poultry Farm, Namakkal · Demo data · '+today())
 +`<div class="kpis">${kpis.map(k=>`<div class="kpi"><small>${k[0]}</small><b>${k[1]}</b><span>${k[2]}</span></div>`).join('')}</div>`
 +`<div class="card" style="margin-bottom:16px"><h3>⚡ Quick Actions</h3><div class="toolbar" style="margin:0">
   <button class="btn primary" onclick="addRec('batches')">+ Create New Batch</button>
   <button class="btn" onclick="addRec('daily')">+ Daily Farm Entry</button>
   <button class="btn" onclick="addRec('suppliers')">+ Add Supplier</button>
   <button class="btn" onclick="addRec('purchases')">+ Record Purchase</button>
   <button class="btn" onclick="addRec('payments')">+ Supplier Payment</button>
   <button class="btn" onclick="addRec('sales')">+ Record Bird Sale</button>
   <button class="btn" onclick="addRec('expenses')">+ Add Expense</button></div></div>`
 +`<div class="grid">
   <div class="card"><h3>🐔 Bird Population Trend</h3><canvas class="chart" id="chPop"></canvas></div>
   <div class="card"><h3>📉 Daily Mortality Trend</h3><canvas class="chart" id="chMort"></canvas></div>
   <div class="card"><h3>🌾 Feed Consumption (kg/day)</h3><canvas class="chart" id="chFeed"></canvas></div>
   <div class="card"><h3>⚖️ Avg Weight Growth (kg)</h3><canvas class="chart" id="chWeight"></canvas></div>
   <div class="card"><h3>💰 Revenue vs Expenses (monthly)</h3><canvas class="chart" id="chMoney"></canvas></div>
   <div class="card"><h3>📦 Inventory Distribution</h3>${DB.inventory.map(i=>{const mx=Math.max(...DB.inventory.map(x=>x.qty));return `<div class="bar-row"><span>${esc(i.name)}</span><div class="bar"><i style="width:${Math.round(i.qty/mx*100)}%"></i></div><span>${num(i.qty)} ${esc(i.unit)}</span></div>`}).join('')}</div>
  </div>`
 +`<div class="grid"><div class="card"><h3>🔔 Alerts & Notifications</h3>${alerts().slice(0,8).map(x=>`<div class="alert ${x.bad?'bad':''}">${x.bad?'🚨':'⚠️'} ${esc(x.t)}</div>`).join('')||'<p>No alerts 🎉</p>'}</div>
   <div class="card"><h3>🐔 Batch Performance</h3><table><thead><tr><th>Batch</th><th>Live</th><th>Mortality %</th><th>Avg Wt</th><th>Feed Used</th><th>Status</th></tr></thead><tbody>
   ${DB.batches.map(b=>`<tr><td><a href="#" onclick="viewBatch('${b.id}');return false">${b.id}</a></td><td>${num(b.live)}</td><td>${(b.mortality/b.initial*100).toFixed(2)}%</td><td>${b.avgWeight} kg</td><td>${num(b.feedConsumed)} kg</td><td>${pill(b.status)}</td></tr>`).join('')}</tbody></table></div></div>`;
}
function byDate(key,fn){const m={};DB.daily.forEach(d=>{m[d.date]=fn(m[d.date],d)});return Object.keys(m).sort().map(d=>[d.slice(5),m[d]])}
function lineChart(id,data,color='#1d6a3c'){
 const c=document.getElementById(id);if(!c||!data.length)return;
 const dpr=devicePixelRatio||1,W=c.clientWidth,H=190;c.width=W*dpr;c.height=H*dpr;
 const x=c.getContext('2d');x.scale(dpr,dpr);
 const vals=data.map(d=>d[1]),mx=Math.max(...vals)*1.15||1,mn=Math.min(0,Math.min(...vals)*0.9);
 const px=i=>34+i*(W-46)/(data.length-1||1),py=v=>H-26-(v-mn)/(mx-mn)*(H-46);
 x.strokeStyle='#e2e8e2';x.fillStyle='#8a9a8e';x.font='11px sans-serif';
 for(let i=0;i<4;i++){const v=mn+(mx-mn)*i/3,y=py(v);x.beginPath();x.moveTo(34,y);x.lineTo(W-8,y);x.stroke();x.fillText(Math.round(v*10)/10,2,y+3)}
 x.strokeStyle=color;x.lineWidth=2.5;x.beginPath();data.forEach((d,i)=>i?x.lineTo(px(i),py(d[1])):x.moveTo(px(i),py(d[1])));x.stroke();
 x.fillStyle=color;data.forEach((d,i)=>{x.beginPath();x.arc(px(i),py(d[1]),3,0,7);x.fill();
  if(i%3===0||i===data.length-1){x.fillStyle='#8a9a8e';x.fillText(d[0],px(i)-14,H-8);x.fillStyle=color}});
}
function barChart(id,labels,series){
 const c=document.getElementById(id);if(!c)return;const dpr=devicePixelRatio||1,W=c.clientWidth,H=190;c.width=W*dpr;c.height=H*dpr;
 const x=c.getContext('2d');x.scale(dpr,dpr);const mx=Math.max(...series.flatMap(s=>s.data),1)*1.15;
 const gw=(W-50)/labels.length,bw=Math.min(26,gw/(series.length+1));
 x.font='11px sans-serif';
 labels.forEach((l,i)=>{series.forEach((s,j)=>{const h=s.data[i]/mx*(H-50);x.fillStyle=s.color;x.fillRect(40+i*gw+j*bw,H-26-h,bw-3,h)});
  x.fillStyle='#8a9a8e';x.fillText(l,40+i*gw,H-8)});
 series.forEach((s,j)=>{x.fillStyle=s.color;x.fillRect(40+j*110,4,12,12);x.fillStyle='#3c4c40';x.fillText(s.name,56+j*110,14)});
}
function drawCharts(){
 lineChart('chPop',byDate('opening',(a,d)=>(a||0)+d.opening));
 lineChart('chMort',byDate('mortality',(a,d)=>(a||0)+d.mortality),'#dc2626');
 lineChart('chFeed',byDate('feed',(a,d)=>(a||0)+d.feed),'#d97706');
 lineChart('chWeight',byDate('weight',(a,d)=>Math.max(a||0,d.weight)),'#2563eb');
 const months=[...new Set([...DB.sales.map(s=>monthOf(s.date)),...DB.expenses.map(e=>monthOf(e.date))])].sort();
 barChart('chMoney',months,[{name:'Revenue',color:'#1d6a3c',data:months.map(m=>DB.sales.filter(s=>monthOf(s.date)===m).reduce((a,s)=>a+s.total,0))},
  {name:'Expenses',color:'#dc2626',data:months.map(m=>DB.expenses.filter(e=>monthOf(e.date)===m).reduce((a,s)=>a+s.amount,0))}]);
}

function farms(){
 return head('🏠 Farm & Shed Management','Farms, sheds, capacity and live population',
  `<button class="btn primary" onclick="addRec('farms')">+ Add Farm</button><button class="btn" onclick="addRec('sheds')">+ Add Shed</button>`)
 +table(['Farm','Owner','Manager','District','Sheds','Live Birds','Status','Actions'],
   DB.farms.filter(match).map(f=>`<tr><td><b>${esc(f.name)}</b><br><small>${esc(f.address)}</small></td><td>${esc(f.owner)}</td><td>${esc(f.manager)}</td><td>${esc(f.district)}, ${esc(f.state)}</td><td>${DB.sheds.filter(s=>s.farm===f.name).length}</td><td>${num(DB.batches.filter(b=>b.farm===f.name&&b.status==='Active').reduce((s,b)=>s+b.live,0))}</td><td>${pill(f.status)}</td><td>${acts('farms',f.id)}</td></tr>`))
 +'<br>'+table(['Shed','Farm','Capacity','Current Birds','Active Batch','Mortality','Feed Used','Manager','Status','Actions'],
   DB.sheds.filter(match).map(s=>{const b=DB.batches.find(x=>x.shed===s.name&&x.status==='Active');
    return `<tr><td><b>${esc(s.name)}</b></td><td>${esc(s.farm)}</td><td>${num(s.capacity)}</td><td>${b?num(b.live):0}</td><td>${b?b.id:'—'}</td><td>${b?num(b.mortality):0}</td><td>${b?num(b.feedConsumed)+' kg':'—'}</td><td>${esc(s.manager)}</td><td>${pill(s.status)}</td><td>${acts('sheds',s.id)}</td></tr>`}));
}
function batches(){
 if(detail)return batchDetail(detail);
 return head('🐔 Batch Management','Broiler batches — click a batch for full history','<button class="btn primary" onclick="addRec(\'batches\')">+ Create New Batch</button>')
 +table(['Batch ID','Shed','Breed','Placed','Initial','Live Birds','Mortality','Culling','Avg Wt','Feed Used','Revenue','Est. Profit','Status','Actions'],
  DB.batches.filter(match).map(b=>{const rev=DB.sales.filter(s=>s.batch===b.id).reduce((s,x)=>s+x.total,0);
   const cost=b.paid*b.costPerChick+DB.expenses.filter(e=>e.batch===b.id).reduce((s,x)=>s+x.amount,0);
   return `<tr><td><a href="#" onclick="viewBatch('${b.id}');return false"><b>${b.id}</b></a></td><td>${esc(b.shed)}</td><td>${esc(b.breed)}</td><td>${b.placement}</td><td>${num(b.initial)}</td><td><b>${num(b.live)}</b></td><td>${num(b.mortality)} (${(b.mortality/b.initial*100).toFixed(1)}%)</td><td>${num(b.culling)}</td><td>${b.avgWeight} kg</td><td>${num(b.feedConsumed)} kg</td><td>${inr(rev)}</td><td>${inr(rev-cost)}</td><td>${pill(b.status,b.status==='Active'?'':'grey')}</td><td>${acts('batches',b.id)}</td></tr>`}));
}
function viewBatch(id){detail=id;view='batches';render()}
function batchDetail(id){
 const b=batch(id);if(!b){detail=null;return batches()}
 const rev=DB.sales.filter(s=>s.batch===id).reduce((s,x)=>s+x.total,0);
 const sold=DB.sales.filter(s=>s.batch===id).reduce((s,x)=>s+x.birds,0);
 const exp=DB.expenses.filter(e=>e.batch===id).reduce((s,x)=>s+x.amount,0);
 const chickCost=b.paid*b.costPerChick;
 const cells=[['Initial Birds',num(b.initial)],['Current Live Birds',num(b.live)],['Cumulative Mortality',num(b.mortality)+' ('+(b.mortality/b.initial*100).toFixed(2)+'%)'],
  ['Culling',num(b.culling)],['Birds Sold (sales records)',num(sold)],['Avg Body Weight',b.avgWeight+' kg'],
  ['Total Feed Consumed',num(b.feedConsumed)+' kg'],['Chick Cost',inr(chickCost)],['Batch Expenses',inr(exp)],
  ['Sales Revenue',inr(rev)],['Estimated Profit',inr(rev-chickCost-exp)],['Expected Dispatch',b.dispatch],['Breed',b.breed],['Chick Supplier',b.supplier],['Status',b.status]];
 return head('🐔 '+id,`${esc(b.shed)} · ${esc(b.farm)} · placed ${b.placement}`,
  `<button class="btn" onclick="detail=null;render()">← All Batches</button><button class="btn primary" onclick="addRec('daily')">+ Daily Entry</button>`)
 +`<div class="detail-grid">${cells.map(c=>`<div><small>${c[0]}</small><b>${c[1]}</b></div>`).join('')}</div>`
 +'<div class="card"><h3>Daily History</h3><table><thead><tr><th>Date</th><th>Opening</th><th>Mortality</th><th>Culling</th><th>Sold</th><th>Closing</th><th>Feed kg</th><th>Weight kg</th><th>Health</th></tr></thead><tbody>'
 +DB.daily.filter(d=>d.batch===id).sort((a,b)=>b.date.localeCompare(a.date)).map(d=>`<tr><td>${d.date}</td><td>${num(d.opening)}</td><td>${d.mortality}</td><td>${d.culling}</td><td>${d.sold}</td><td><b>${num(d.opening+d.transfersIn-d.mortality-d.culling-d.transfersOut-d.sold)}</b></td><td>${num(d.feed)}</td><td>${d.weight}</td><td>${esc(d.health)}</td></tr>`).join('')
 +'</tbody></table></div>';
}
function daily(){
 const rows=DB.daily.filter(d=>match(d)&&(!filterCat||d.batch===filterCat)).sort((a,b)=>b.date.localeCompare(a.date));
 return head('📝 Daily Farm Records','Mortality, feed, weight — closing count auto-calculated',
  `<select onchange="filterCat=this.value;render()"><option value="">All Batches</option>${DB.batches.map(b=>`<option ${filterCat===b.id?'selected':''}>${b.id}</option>`).join('')}</select>
   <button class="btn primary" onclick="addRec('daily')">+ Add Daily Entry</button>`)
 +table(['Date','Batch','Opening','Mortality','Culling','Transfers','Sold','Closing','Cum. Mort %','Feed kg','Water L','Weight kg','Temp °C','Health','By','Actions'],
  rows.map(d=>{const b=batch(d.batch);return `<tr><td>${d.date}</td><td>${d.batch}</td><td>${num(d.opening)}</td><td>${d.mortality}</td><td>${d.culling}</td><td>+${d.transfersIn}/−${d.transfersOut}</td><td>${d.sold}</td><td><b>${num(d.opening+d.transfersIn-d.mortality-d.culling-d.transfersOut-d.sold)}</b></td><td>${b?(b.mortality/b.initial*100).toFixed(2)+'%':'—'}</td><td>${num(d.feed)}</td><td>${num(d.water)}</td><td>${d.weight}</td><td>${d.temp}</td><td>${esc(d.health)}</td><td>${esc(d.by)}</td><td>${acts('daily',d.id)}</td></tr>`}));
}
function inventory(){
 const cats=[...new Set(DB.inventory.map(i=>i.category))];
 const val=DB.inventory.reduce((s,i)=>s+i.qty*i.price,0);
 return head('🌾 Feed & Inventory',`Stock valuation ${inr(val)} · low-stock highlighted`,
  `<select onchange="filterCat=this.value;render()"><option value="">All Categories</option>${cats.map(c=>`<option ${filterCat===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
   <button class="btn primary" onclick="addRec('inventory')">+ Add Inventory</button>`)
 +table(['Item','Category','Supplier','Stock','Min Level','Unit Price','Value','Lot','Expiry','Status','Actions'],
  DB.inventory.filter(i=>match(i)&&(!filterCat||i.category===filterCat)).map(i=>`<tr><td><b>${esc(i.name)}</b><br><small>${esc(i.manufacturer)}</small></td><td>${esc(i.category)}</td><td>${esc(i.supplier)}</td><td><b>${num(i.qty)} ${esc(i.unit)}</b></td><td>${num(i.min)}</td><td>${inr(i.price)}</td><td>${inr(i.qty*i.price)}</td><td>${esc(i.lot)}</td><td>${i.expiry}</td><td>${i.qty<=i.min?pill('Low Stock','bad'):pill('In Stock')}</td><td>${acts('inventory',i.id,`<button class="btn small" onclick="issueStock('${i.id}')">Issue</button>`)}</td></tr>`));
}
function issueStock(id){
 const i=DB.inventory.find(x=>x.id===id);const qty=parseFloat(prompt(`Issue ${i.name} to batch (qty in ${i.unit}):`,'100'));
 if(!qty||qty<=0)return; if(qty>i.qty)return toast('Not enough stock — negative inventory blocked',1);
 const bId=prompt('Batch ID:','BR-2026-001');const b=batch(bId);if(!b)return toast('Batch not found',1);
 i.qty-=qty; if(/feed/i.test(i.category))b.feedConsumed+=qty;
 save();render();toast(`Issued ${qty} ${i.unit} ${i.name} to ${bId} ✅`);
}
function suppliers(){
 if(detail)return supplierDetail(detail);
 const cats=[...new Set(DB.suppliers.map(s=>s.category))];
 const totP=DB.purchases.reduce((s,p)=>s+p.total,0),totPaid=DB.purchases.reduce((s,p)=>s+p.paid,0);
 return head('🤝 Supplier Management',`${DB.suppliers.filter(s=>s.status==='Active').length} active · purchases ${inr(totP)} · paid ${inr(totPaid)} · outstanding ${inr(totP-totPaid)}`,
  `<select onchange="filterCat=this.value;render()"><option value="">All Categories</option>${cats.map(c=>`<option ${filterCat===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
   <button class="btn primary" onclick="addRec('suppliers')">+ Add Supplier</button>`)
 +table(['Supplier','Category','Contact','Phone','Terms','Purchases','Paid','Outstanding','Status','Actions'],
  DB.suppliers.filter(s=>match(s)&&(!filterCat||s.category===filterCat)).map(s=>{
   const pur=DB.purchases.filter(p=>p.supplier===s.name),tp=pur.reduce((a,p)=>a+p.total,0),td=pur.reduce((a,p)=>a+p.paid,0);
   return `<tr><td><a href="#" onclick="detail='${s.id}';render();return false"><b>${esc(s.name)}</b></a><br><small>${esc(s.district)}, ${esc(s.state)}</small></td><td>${esc(s.category)}</td><td>${esc(s.contact)}</td><td>${esc(s.phone)}</td><td>${esc(s.terms)}</td><td>${inr(tp)}</td><td>${inr(td)}</td><td><b>${inr(tp-td)}</b></td><td>${pill(s.status)}</td><td>${acts('suppliers',s.id)}</td></tr>`}));
}
function supplierDetail(id){
 const s=DB.suppliers.find(x=>x.id===id);if(!s){detail=null;return suppliers()}
 const pur=DB.purchases.filter(p=>p.supplier===s.name),pay=DB.payments.filter(p=>p.supplier===s.name);
 const tp=pur.reduce((a,p)=>a+p.total,0),td=pur.reduce((a,p)=>a+p.paid,0);
 return head('🤝 '+esc(s.name),`${esc(s.category)} · ${esc(s.address)} · ${esc(s.phone)} · ${esc(s.email)}`,
  `<button class="btn" onclick="detail=null;render()">← All Suppliers</button><button class="btn primary" onclick="addRec('payments')">+ Record Payment</button>`)
 +`<div class="detail-grid">${[['Total Purchases',inr(tp)],['Total Paid',inr(td)],['Outstanding Balance',inr(tp-td)],['Payment Terms',s.terms],['Status',s.status],['GSTIN',s.gstin||'—']].map(c=>`<div><small>${c[0]}</small><b>${c[1]}</b></div>`).join('')}</div>`
 +'<div class="grid"><div class="card"><h3>Purchase / Invoice History</h3><table><thead><tr><th>Invoice</th><th>Date</th><th>Product</th><th>Total</th><th>Paid</th><th>Balance</th><th>Status</th></tr></thead><tbody>'
 +pur.map(p=>`<tr><td>${esc(p.invoice)}</td><td>${p.date}</td><td>${esc(p.product)}</td><td>${inr(p.total)}</td><td>${inr(p.paid)}</td><td>${inr(p.total-p.paid)}</td><td>${pill(payStatus(p),payStatus(p)==='Paid'?'':'warn')}</td></tr>`).join('')
 +'</tbody></table></div><div class="card"><h3>Payment History</h3><table><thead><tr><th>Date</th><th>Invoice</th><th>Amount</th><th>Method</th><th>Ref</th></tr></thead><tbody>'
 +pay.map(p=>`<tr><td>${p.date}</td><td>${esc(p.invoice)}</td><td>${inr(p.amount)}</td><td>${esc(p.method)}</td><td>${esc(p.ref)}</td></tr>`).join('')
 +'</tbody></table></div></div>';
}
function purchases(){
 return head('🛒 Purchase Management','Goods receipt updates inventory + supplier payable automatically','<button class="btn primary" onclick="addRec(\'purchases\')">+ Record Purchase</button>')
 +table(['Invoice','Date','Supplier','Product','Qty','Rate','Total','Paid','Balance','Goods','Payment','Actions'],
  DB.purchases.filter(match).sort((a,b)=>b.date.localeCompare(a.date)).map(p=>`<tr><td><b>${esc(p.invoice)}</b><br><small>${esc(p.po)}</small></td><td>${p.date}</td><td>${esc(p.supplier)}</td><td>${esc(p.product)}</td><td>${num(p.qty)} ${esc(p.unit)}</td><td>${inr(p.unitPrice)}</td><td><b>${inr(p.total)}</b></td><td>${inr(p.paid)}</td><td>${inr(p.total-p.paid)}</td><td>${pill(p.received,p.received==='Received'?'':'warn')}</td><td>${pill(payStatus(p),payStatus(p)==='Paid'?'':payStatus(p)==='Partially Paid'?'warn':'bad')}</td><td>${acts('purchases',p.id,p.received!=='Received'?`<button class="btn small" onclick="receiveGoods('${p.id}')">Receive</button>`:'')}</td></tr>`));
}
function receiveGoods(id){
 const p=DB.purchases.find(x=>x.id===id);if(!p||p.received==='Received')return;
 p.received='Received';applyStock(p);save();render();toast(`Goods received — inventory updated ✅`);
}
function applyStock(p){
 let item=DB.inventory.find(i=>i.name.toLowerCase()===p.product.toLowerCase());
 if(item)item.qty+=+p.qty;
 else DB.inventory.push({id:id('INV'),name:p.product,category:p.category,manufacturer:'',supplier:p.supplier,unit:p.unit,price:p.unitPrice,qty:+p.qty,min:0,lot:p.invoice,mfg:p.date,expiry:''});
}
function payments(){
 const tot=DB.purchases.reduce((s,p)=>s+p.total,0),paid=DB.purchases.reduce((s,p)=>s+p.paid,0);
 return head('💳 Supplier Payments',`Total payable ${inr(tot)} · paid ${inr(paid)} · outstanding ${inr(tot-paid)}`,
  '<button class="btn primary" onclick="addRec(\'payments\')">+ Record Payment</button>')
 +table(['Date','Supplier','Invoice','Amount','Method','Reference','Remarks','By','Actions'],
  DB.payments.filter(match).sort((a,b)=>b.date.localeCompare(a.date)).map(p=>`<tr><td>${p.date}</td><td>${esc(p.supplier)}</td><td>${esc(p.invoice)}</td><td><b>${inr(p.amount)}</b></td><td>${esc(p.method)}</td><td>${esc(p.ref)}</td><td>${esc(p.remarks)}</td><td>${esc(p.by)}</td><td>${acts('payments',p.id,`<button class="btn small" onclick="printReceipt('${p.id}')">Receipt</button>`)}</td></tr>`))
 +'<br><div class="card"><h3>Outstanding by Supplier</h3>'+DB.suppliers.map(s=>{const o=supplierOutstanding(s.name);return o>0?`<div class="bar-row"><span>${esc(s.name)}</span><div class="bar"><i style="width:${Math.min(100,o/2000)}%"></i></div><span>${inr(o)}</span></div>`:''}).join('')+'</div>';
}
function printReceipt(id){const p=DB.payments.find(x=>x.id===id);
 const w=window.open('','_blank');w.document.write(`<h2>GreenNest Poultry ERP — Payment Receipt</h2><p>Supplier: ${esc(p.supplier)}<br>Invoice: ${esc(p.invoice)}<br>Date: ${p.date}<br>Amount: <b>${inr(p.amount)}</b><br>Method: ${esc(p.method)} · Ref: ${esc(p.ref)}</p><p>Z3CONNECT · Demo</p>`);w.document.close();w.print()}
function sales(){
 return head('💰 Sales & Customers','Bird sales reduce batch population; outstanding tracked per customer',
  `<button class="btn" onclick="addRec('customers')">+ Add Customer</button><button class="btn primary" onclick="addRec('sales')">+ Record Bird Sale</button>`)
 +table(['Invoice','Date','Customer','Batch','Birds','Weight kg','Rate/kg','Total','Received','Balance','Actions'],
  DB.sales.filter(match).sort((a,b)=>b.date.localeCompare(a.date)).map(s=>`<tr><td><b>${esc(s.invoice)}</b></td><td>${s.date}</td><td>${esc(s.customer)}</td><td>${s.batch}</td><td>${num(s.birds)}</td><td>${num(s.weight)}</td><td>${inr(s.rate)}</td><td><b>${inr(s.total)}</b></td><td>${inr(s.received)}</td><td>${inr(s.total-s.received)}</td><td>${acts('sales',s.id)}</td></tr>`))
 +'<br>'+table(['Customer','Type','Contact','Phone','Terms','Total Sales','Outstanding','Actions'],
  DB.customers.filter(match).map(c=>`<tr><td><b>${esc(c.name)}</b><br><small>${esc(c.address)}</small></td><td>${esc(c.type)}</td><td>${esc(c.contact)}</td><td>${esc(c.phone)}</td><td>${esc(c.terms)}</td><td>${inr(DB.sales.filter(s=>s.customer===c.name).reduce((a,s)=>a+s.total,0))}</td><td><b>${inr(customerOutstanding(c.name))}</b></td><td>${acts('customers',c.id)}</td></tr>`));
}
function expenses(){
 const cats=[...new Set(DB.expenses.map(e=>e.category))];
 return head('🧾 Expense Management','Batch-wise and general farm expenses (no double-counting purchases)',
  `<select onchange="filterCat=this.value;render()"><option value="">All Categories</option>${cats.map(c=>`<option ${filterCat===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
   <button class="btn primary" onclick="addRec('expenses')">+ Add Expense</button>`)
 +table(['Date','Category','Description','Batch','Amount','Method','Vendor','Approval','Actions'],
  DB.expenses.filter(e=>match(e)&&(!filterCat||e.category===filterCat)).sort((a,b)=>b.date.localeCompare(a.date))
   .map(e=>`<tr><td>${e.date}</td><td>${esc(e.category)}</td><td>${esc(e.description)}</td><td>${e.batch||'General'}</td><td><b>${inr(e.amount)}</b></td><td>${esc(e.method)}</td><td>${esc(e.vendor)}</td><td>${pill(e.approval)}</td><td>${acts('expenses',e.id)}</td></tr>`));
}
function reports(){
 const rev=DB.sales.reduce((s,x)=>s+x.total,0),exp=DB.expenses.reduce((s,x)=>s+x.amount,0);
 const live=DB.batches.reduce((s,b)=>s+b.live,0),soldKg=DB.sales.reduce((s,x)=>s+x.weight,0);
 const chick=DB.batches.reduce((s,b)=>s+b.paid*b.costPerChick,0);
 return head('📈 Reports & Analytics','All figures calculated from live records',
  `<button class="btn" onclick="exportCSV()">⬇ Export CSV</button><button class="btn primary" onclick="window.print()">🖨 Print / PDF</button>`)
 +`<div class="kpis">${[['Total Revenue',inr(rev)],['Total Expenses',inr(exp)],['Profit / Loss',inr(rev-exp-chick)],['Chick Cost',inr(chick)],
   ['Cost per Bird',inr(live?(chick+exp)/live:0)],['Cost per kg Sold',inr(soldKg?(chick+exp)/soldKg:0)],
   ['Customer Outstanding',inr(DB.sales.reduce((s,x)=>s+x.total-x.received,0))],
   ['Supplier Outstanding',inr(DB.purchases.reduce((s,p)=>s+p.total-p.paid,0))]]
   .map(k=>`<div class="kpi"><small>${k[0]}</small><b>${k[1]}</b></div>`).join('')}</div>`
 +`<div class="grid"><div class="card"><h3>Purchase vs Sales Trend</h3><canvas class="chart" id="chPS"></canvas></div>
   <div class="card"><h3>Batch Profitability</h3><table><thead><tr><th>Batch</th><th>Revenue</th><th>Chick+Exp</th><th>Profit</th><th>Mort %</th><th>FCR*</th></tr></thead><tbody>
   ${DB.batches.map(b=>{const r=DB.sales.filter(s=>s.batch===b.id).reduce((a,s)=>a+s.total,0);
     const c=b.paid*b.costPerChick+DB.expenses.filter(e=>e.batch===b.id).reduce((a,s)=>a+s.amount,0);
     const gain=b.live*b.avgWeight;return `<tr><td>${b.id}</td><td>${inr(r)}</td><td>${inr(c)}</td><td><b>${inr(r-c)}</b></td><td>${(b.mortality/b.initial*100).toFixed(2)}%</td><td>${gain?(b.feedConsumed/gain).toFixed(2):'—'}</td></tr>`}).join('')}
   </tbody></table><small class="muted">*FCR ≈ feed consumed ÷ live weight</small></div></div>`
 +`<div class="grid"><div class="card"><h3>Supplier Outstanding</h3><table><thead><tr><th>Supplier</th><th>Purchases</th><th>Paid</th><th>Outstanding</th></tr></thead><tbody>
   ${DB.suppliers.map(s=>{const p=DB.purchases.filter(x=>x.supplier===s.name);return `<tr><td>${esc(s.name)}</td><td>${inr(p.reduce((a,x)=>a+x.total,0))}</td><td>${inr(p.reduce((a,x)=>a+x.paid,0))}</td><td><b>${inr(supplierOutstanding(s.name))}</b></td></tr>`}).join('')}</tbody></table></div>
   <div class="card"><h3>Customer Outstanding</h3><table><thead><tr><th>Customer</th><th>Sales</th><th>Received</th><th>Outstanding</th></tr></thead><tbody>
   ${DB.customers.map(c=>{const s=DB.sales.filter(x=>x.customer===c.name);return `<tr><td>${esc(c.name)}</td><td>${inr(s.reduce((a,x)=>a+x.total,0))}</td><td>${inr(s.reduce((a,x)=>a+x.received,0))}</td><td><b>${inr(customerOutstanding(c.name))}</b></td></tr>`}).join('')}</tbody></table></div></div>`;
}
function drawReportCharts(){
 const months=[...new Set([...DB.purchases.map(p=>monthOf(p.date)),...DB.sales.map(s=>monthOf(s.date))])].sort();
 barChart('chPS',months,[{name:'Purchases',color:'#d97706',data:months.map(m=>DB.purchases.filter(p=>monthOf(p.date)===m).reduce((a,p)=>a+p.total,0))},
  {name:'Sales',color:'#1d6a3c',data:months.map(m=>DB.sales.filter(s=>monthOf(s.date)===m).reduce((a,s)=>a+s.total,0))}]);
}
function exportCSV(){
 const rows=[['GreenNest Poultry ERP Report',today()],[],['Batch','Live','Mortality','Revenue'],
  ...DB.batches.map(b=>[b.id,b.live,b.mortality,DB.sales.filter(s=>s.batch===b.id).reduce((a,s)=>a+s.total,0)]),[],
  ['Supplier','Purchases','Paid','Outstanding'],
  ...DB.suppliers.map(s=>[s.name,DB.purchases.filter(p=>p.supplier===s.name).reduce((a,p)=>a+p.total,0),DB.purchases.filter(p=>p.supplier===s.name).reduce((a,p)=>a+p.paid,0),supplierOutstanding(s.name)]),[],
  ['Customer','Sales','Outstanding'],...DB.customers.map(c=>[c.name,DB.sales.filter(s=>s.customer===c.name).reduce((a,s)=>a+s.total,0),customerOutstanding(c.name)])];
 const csv=rows.map(r=>r.map(x=>`"${String(x??'').replace(/"/g,'""')}"`).join(',')).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='greennest-report.csv';a.click();
 toast('CSV exported ✅');
}

/* ---------- Forms / CRUD ---------- */
const opts=list=>list.map(x=>typeof x==='string'?x:x.name);
const FORMS={
 farms:{title:'Farm',fields:[['name','Farm Name','text',1],['owner','Owner Name'],['phone','Contact Number'],['manager','Farm Manager'],['address','Address'],['district','District'],['state','State'],['status','Status','select:Active,Inactive']]},
 sheds:{title:'Shed',fields:[['name','Shed Name','text',1],['farm','Farm','dyn:farms'],['capacity','Max Capacity (birds)','number',1],['manager','Shed Manager'],['status','Status','select:Active,Inactive,Maintenance']]},
 batches:{title:'Batch',fields:[['id','Batch ID','text',1],['farm','Farm','dyn:farms'],['shed','Shed','dyn:sheds'],['breed','Breed / Strain'],['supplier','Chick Supplier','dyn:suppliers'],['placement','Placement Date','date'],['initial','Initial Birds','number',1],['free','Free Chicks','number'],['costPerChick','Cost per Chick ₹','number'],['manager','Batch Manager'],['dispatch','Expected Dispatch','date'],['status','Status','select:Planned,Active,Partially Dispatched,Completed,Closed'],['remarks','Remarks']]},
 daily:{title:'Daily Farm Entry',fields:[['date','Date','date',1],['batch','Batch','dyn:batches:id'],['opening','Opening Birds','number',1],['mortality','Mortality','number'],['culling','Culling','number'],['transfersIn','Transfers In','number'],['transfersOut','Transfers Out','number'],['sold','Birds Sold','number'],['feed','Feed Consumed (kg)','number'],['water','Water (litres)','number'],['weight','Avg Weight (kg)','number'],['temp','Temperature °C','number'],['health','Health Observations'],['remarks','Remarks'],['by','Recorded By']]},
 inventory:{title:'Inventory Item',fields:[['name','Item Name','text',1],['category','Category','select:Pre-starter feed,Starter feed,Grower feed,Finisher feed,Medicines,Vaccines,Supplements,Disinfectants,Cleaning supplies,Equipment,Spare parts,Miscellaneous'],['manufacturer','Manufacturer'],['supplier','Supplier','dyn:suppliers'],['unit','Unit','select:kg,units,litres,bags,pcs'],['price','Purchase Price ₹','number'],['qty','Current Quantity','number',1],['min','Minimum Stock','number'],['lot','Batch / Lot No'],['mfg','Manufacturing Date','date'],['expiry','Expiry Date','date']]},
 suppliers:{title:'Supplier',fields:[['name','Supplier / Company Name','text',1],['category','Category','select:Chick Suppliers,Poultry Feed Suppliers,Medicine Suppliers,Vaccine Suppliers,Equipment Suppliers,General Suppliers'],['contact','Contact Person'],['phone','Mobile Number'],['email','Email'],['address','Address'],['district','District'],['state','State'],['gstin','GSTIN (optional)'],['terms','Payment Terms'],['status','Status','select:Active,Archived'],['notes','Notes']]},
 purchases:{title:'Purchase',fields:[['supplier','Supplier','dyn:suppliers'],['category','Category','select:Day-old chicks,Poultry feed,Medicines,Vaccines,Supplements,Equipment,Cleaning materials,Other'],['product','Product','text',1],['po','Purchase Order No'],['invoice','Invoice Number','text',1],['date','Purchase Date','date'],['delivery','Expected Delivery','date'],['qty','Quantity','number',1],['unit','Unit','select:kg,units,litres,bags,birds,pcs'],['unitPrice','Unit Price ₹','number',1],['discount','Discount ₹','number'],['tax','Tax ₹','number'],['paid','Amount Paid ₹','number'],['received','Goods Received','select:Pending,Partially Received,Received'],['destination','Destination Farm','dyn:farms']]},
 payments:{title:'Supplier Payment',fields:[['supplier','Supplier','dyn:suppliers'],['invoice','Purchase Invoice Ref','text',1],['date','Payment Date','date'],['amount','Payment Amount ₹','number',1],['method','Method','select:Cash,UPI,Bank Transfer,Cheque'],['ref','Transaction Reference'],['remarks','Remarks'],['by','Recorded By']]},
 customers:{title:'Customer',fields:[['name','Customer Name','text',1],['contact','Contact Person'],['phone','Mobile Number'],['email','Email'],['address','Address'],['type','Customer Type','select:Trader,Retailer,Wholesaler,Hotel,Other'],['terms','Payment Terms']]},
 sales:{title:'Bird Sale',fields:[['invoice','Sales Invoice No','text',1],['date','Date','date'],['farm','Farm','dyn:farms'],['shed','Shed','dyn:sheds'],['batch','Batch','dyn:batches:id'],['customer','Customer','dyn:customers'],['birds','Number of Birds','number',1],['weight','Total Live Weight (kg)','number',1],['rate','Rate per kg ₹','number',1],['discount','Discount ₹','number'],['charges','Other Charges ₹','number'],['received','Amount Received ₹','number']]},
 expenses:{title:'Expense',fields:[['date','Date','date'],['farm','Farm','dyn:farms'],['shed','Shed','dyn:sheds'],['batch','Batch (optional)','dyn:batches:id'],['category','Category','select:Chick purchases,Feed,Medicine,Vaccination,Labour,Electricity,Water,Transportation,Fuel,Equipment maintenance,Cleaning,Other'],['description','Description','text',1],['amount','Amount ₹','number',1],['method','Method','select:Cash,UPI,Bank Transfer,Cheque'],['vendor','Vendor'],['approval','Approval','select:Approved,Pending,Rejected']]}
};
let editing=null;
function openModal(title,html){$('#modalTitle').textContent=title;$('#modalForm').innerHTML=html;$('#modal').classList.remove('hidden')}
function closeModal(){$('#modal').classList.add('hidden');editing=null}
function fieldHTML(kind,f,rec){
 const [name,label,type,req]=f;const v=rec?rec[name]??'':'';
 let input;
 if(type&&type.startsWith('select:'))input=`<select name="${name}">${type.slice(7).split(',').map(o=>`<option ${o==v?'selected':''}>${o}</option>`).join('')}</select>`;
 else if(type&&type.startsWith('dyn:')){const[,coll,key]=type.split(':');const list=DB[coll].map(x=>key?x[key]:x.name);
  input=`<select name="${name}"><option value="">— select —</option>${list.map(o=>`<option ${o==v?'selected':''}>${esc(o)}</option>`).join('')}</select>`}
 else input=`<input name="${name}" type="${type||'text'}" ${type==='number'?'step="any" min="0"':''} value="${esc(v)}" ${req?'required':''}>`;
 return `<label>${label}${req?' *':''}${input}</label>`;
}
function addRec(kind){editing=null;showForm(kind,null)}
function editRec(kind,id){editing={kind,id};showForm(kind,DB[kind].find(x=>x.id===id))}
function showForm(kind,rec){
 const F=FORMS[kind];
 const defaults={date:today(),placement:today(),delivery:today(),dispatch:dAgo(-40),invoice:'INV-'+Math.floor(1000+Math.random()*9000),po:'PO-'+Math.floor(100+Math.random()*900),id:kind==='batches'?'BR-2026-00'+(DB.batches.length+1):''};
 const r=rec||defaults;
 openModal((rec?'Edit ':'Add ')+F.title,
  `<div class="fgrid">${F.fields.map(f=>fieldHTML(kind,f,r)).join('')}</div>
   <div class="form-actions"><button type="button" class="btn" onclick="closeModal()">Cancel</button>
   <button type="submit" class="btn primary">${rec?'Save Changes':'Add '+F.title}</button></div>`);
 $('#modalForm').onsubmit=e=>{e.preventDefault();submitRec(kind,new FormData(e.target))};
}
function delRec(kind,id){
 if(!confirm('Delete this record?'))return;
 DB[kind]=DB[kind].filter(x=>x.id!==id);save();render();toast('Deleted 🗑');
}
function submitRec(kind,fd){
 const F=FORMS[kind],rec={};
 F.fields.forEach(([name,,type])=>{let v=fd.get(name);if(type==='number')v=parseFloat(v)||0;rec[name]=v});
 try{
  if(editing){
    const old=DB[kind].find(x=>x.id===editing.id);
    Object.assign(old,rec);recalc(kind,old,false);
    toast(F.title+' updated ✅');
  }else{
    rec.id=rec.id||id(kind.slice(0,3).toUpperCase());
    if(kind==='batches'){
      const shed=DB.sheds.find(s=>s.name===rec.shed);
      const used=DB.batches.filter(b=>b.shed===rec.shed&&b.status==='Active').reduce((s,b)=>s+b.live,0);
      if(shed&&used+rec.initial>shed.capacity)throw new Error(`Shed capacity exceeded (${num(shed.capacity)} max, ${num(used)} already placed)`);
      rec.paid=Math.max(0,rec.initial-(rec.free||0));rec.live=rec.initial;rec.mortality=0;rec.culling=0;rec.feedConsumed=0;rec.avgWeight=0.04;
    }
    if(kind==='daily'){
      if(DB.daily.some(d=>d.batch===rec.batch&&d.date===rec.date))throw new Error('Duplicate daily entry for this batch & date');
      const b=batch(rec.batch);if(!b)throw new Error('Select a batch');
      const closing=rec.opening+rec.transfersIn-rec.mortality-rec.culling-rec.transfersOut-rec.sold;
      if(closing<0)throw new Error('Closing bird count cannot be negative');
      b.live=closing;b.mortality+=rec.mortality;b.culling+=rec.culling;b.feedConsumed+=rec.feed;
      if(rec.weight)b.avgWeight=rec.weight;
      if(rec.sold>0&&b.live<=0)b.status='Completed';else if(rec.sold>0)b.status='Partially Dispatched';
    }
    if(kind==='purchases'){
      rec.total=rec.qty*rec.unitPrice-(rec.discount||0)+(rec.tax||0);
      if(rec.paid>rec.total)throw new Error('Paid amount exceeds purchase total');
      if(rec.received==='Received')applyStock(rec);
    }
    if(kind==='payments'){
      const pur=DB.purchases.find(p=>p.invoice===rec.invoice);
      if(!pur)throw new Error('Invoice not found — check invoice number');
      if(rec.amount>pur.total-pur.paid)throw new Error(`Amount exceeds outstanding ${inr(pur.total-pur.paid)} for ${rec.invoice}`);
      pur.paid+=rec.amount;rec.supplier=pur.supplier;
    }
    if(kind==='sales'){
      rec.total=rec.weight*rec.rate-(rec.discount||0)+(rec.charges||0);
      if(rec.received>rec.total)throw new Error('Received amount exceeds sale total');
      const b=batch(rec.batch);
      if(b){if(rec.birds>b.live)throw new Error(`Only ${num(b.live)} live birds in ${b.id}`);
        b.live-=rec.birds;b.status=b.live<=0?'Completed':'Partially Dispatched'}
    }
    DB[kind].push(rec);toast(F.title+' added ✅');
  }
 }catch(err){toast(err.message,1);return}
 save();closeModal();render();
}
function recalc(kind,rec){
 if(kind==='purchases')rec.total=rec.qty*rec.unitPrice-(rec.discount||0)+(rec.tax||0);
 if(kind==='sales')rec.total=rec.weight*rec.rate-(rec.discount||0)+(rec.charges||0);
 if(kind==='batches')rec.paid=Math.max(0,rec.initial-(rec.free||0));
}
save();
/* v2: guided tour, bottom nav, shortcuts */
const TOUR=[['dashboard','Welcome to GreenNest 🌿','Live bird population, mortality, feed, revenue and profit — all calculated from real records.'],['batches','Batch Management 🐔','Every batch tracked from chick placement to dispatch: live birds, weight, feed and profit.'],['daily','Daily Records 📝','Enter mortality + feed in seconds. Closing bird count updates automatically.'],['suppliers','Suppliers 🤝','Feed, chick and medicine suppliers with purchase, payment and outstanding history.'],['purchases','Purchases 🛒','Create a ₹35,000 feed purchase, receive goods, inventory updates instantly.'],['payments','Supplier Payments 💳','Pay ₹20,000 partially — remaining ₹15,000 balance tracked automatically.'],['sales','Sales & Customers 💰','Record bird sales, customer outstanding and batch revenue in one flow.'],['reports','Reports & Analytics 📈','Batch profitability, cost per bird, cost per kg, FCR — export CSV or print.']];
let tourStep=-1;
function startTour(){tourStep=0;showTour()}
function showTour(){document.querySelector('.tour')?.remove();if(tourStep<0||tourStep>=TOUR.length){tourStep=-1;return}
 const [v,t,d]=TOUR[tourStep];go(v);
 const el=document.createElement('div');el.className='tour';
 el.innerHTML=`<div class="tour-card"><small style="color:#65a30d;font-weight:800">GUIDED DEMO · ${tourStep+1}/${TOUR.length}</small><h3>${t}</h3><p class="muted">${d}</p><div class="tour-dots">${TOUR.map((_,i)=>`<i class="${i<=tourStep?'on':''}"></i>`).join('')}</div><div style="display:flex;gap:10px;justify-content:space-between"><button class="btn" onclick="tourStep=-1;showTour()">Skip</button><div style="display:flex;gap:10px">${tourStep>0?'<button class="btn" onclick="tourStep--;showTour()">← Back</button>':''}<button class="btn primary" onclick="tourStep++;showTour()">${tourStep===TOUR.length-1?'Finish ✓':'Next →'}</button></div></div></div>`;
 document.body.appendChild(el)}
function buildBottomNav(){if(document.querySelector('.bottomnav'))return;const n=document.createElement('nav');n.className='bottomnav';
 n.innerHTML=[['dashboard','📊<br>Home'],['batches','🐔<br>Batches'],['daily','📝<br>Daily'],['sales','💰<br>Sales'],['reports','📈<br>Reports']].map(([v,l])=>`<button data-v="${v}" onclick="go('${v}')">${l}</button>`).join('');
 document.body.appendChild(n)}
const _render=render;render=function(){_render();buildBottomNav();document.querySelectorAll('.bottomnav button').forEach(b=>b.classList.toggle('active',b.dataset.v===view))};
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.querySelector('#globalSearch')?.focus()}
 if(e.key==='Escape'){closeModal();tourStep=-1;showTour()}});
