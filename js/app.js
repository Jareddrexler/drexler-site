
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const SAMPLE=[
{from:"Teterboro, NJ",to:"Palm Beach, FL",date:"2027-01-08",jet:"Citation X",seats:7,was:24000,price:9800},
{from:"Los Angeles, CA",to:"Las Vegas, NV",date:"2027-01-10",jet:"Challenger 350",seats:9,was:15500,price:5900},
{from:"Chicago, IL",to:"Aspen, CO",date:"2027-01-12",jet:"Gulfstream G450",seats:13,was:42000,price:17500}];
let legs=[],real=false,admin=false,assets=null,db=null;
const toast=m=>{const t=$("#ts");t.textContent=m;t.style.display="block";setTimeout(()=>t.style.display="none",3200)};
const fmt=d=>d?new Date(d+"T12:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"Flexible";
function render(){
 const fa=find($("#f").value),ta=find($("#t").value),f=fa?fa.c.toLowerCase():$("#f").value.trim().toLowerCase(),t=ta?ta.c.toLowerCase():$("#t").value.trim().toLowerCase(),d=$("#d").value,p=+$("#p").value||0;
 const src=real&&legs.length?legs:(real?[]:SAMPLE);
 const out=src.filter(l=>(!f||l.from.toLowerCase().includes(f))&&(!t||l.to.toLowerCase().includes(t))&&(!d||l.date===d)&&(!p||l.seats>=p)).sort((a,b)=>a.date.localeCompare(b.date));
 $("#legs").innerHTML=out.length?out.map(l=>{const pct=l.was>l.price?Math.round((1-l.price/l.was)*100):0;
 return `<article class="leg"><div class="ph">${l.imgId?`<img loading="lazy" alt="${esc(l.jet)}" src="/_blob/${esc(l.imgId)}">`:"&#9992;"}${pct?`<span class="save">Save ${pct}%</span>`:""}</div>
 <div class="lb"><div class="route">${esc(l.from)} &rarr; ${esc(l.to)}</div><div class="meta">${esc(fmt(l.date))} &middot; ${esc(l.jet)} &middot; ${esc(l.seats)} seats</div>
 <div class="price"><b>$${(+l.price).toLocaleString()}</b>${l.was?`<s>$${(+l.was).toLocaleString()}</s>`:""}</div>
 <a class="btn" href="#quote" data-r="${esc(l.from)} to ${esc(l.to)} on ${esc(fmt(l.date))}">Book this flight</a>
 ${admin&&l.id?`<button class="del" data-id="${esc(l.id)}">Remove</button>`:""}</div></article>`}).join(""):`<div class="empty">No matching empty legs right now. Request a quote and we will source one for you.</div>`;
 $("#demo").textContent=(!real||!legs.length)?"Sample flights shown for illustration.":"";
}
["f","t","d","p"].forEach(i=>$("#"+i).addEventListener("input",render));$("#go").onclick=render;
$("#legs").addEventListener("click",e=>{const a=e.target.closest("[data-r]");if(a)$("#qm").value="Interested in empty leg: "+a.dataset.r;
 const b=e.target.closest(".del");if(b&&db)db.doc("legs/"+b.dataset.id).delete().catch(()=>toast("Could not remove"))});
$("#hq").onsubmit=e=>{e.preventDefault();[["hf","qa"],["ht","qb"],["hd","qd"],["hr","qr"],["hp","qp"]].forEach(([a,b])=>$("#"+b).value=$("#"+a).value);$("#quote").scrollIntoView({behavior:"smooth"});$("#qn").focus({preventScroll:true})};
const today=new Date().toLocaleDateString("en-CA");
[["hd","hr"],["qd","qr"]].forEach(([d,r])=>{d=$("#"+d);r=$("#"+r);d.min=r.min=today;d.addEventListener("change",()=>{r.min=d.value||today;if(r.value&&r.value<r.min)r.value=""});[d,r].forEach(i=>i.addEventListener("click",()=>{try{i.showPicker()}catch(e){}}))});
$("#qf").onsubmit=e=>{e.preventDefault();const g=i=>$("#"+i).value;recTrip({from:g("qa"),to:g("qb"),date:g("qd"),pax:g("qp")});
 location.href="mailto:info@yourdomain.com?subject="+encodeURIComponent("Quote request: "+g("qa")+" to "+g("qb"))+"&body="+encodeURIComponent(`Name: ${g("qn")}\nEmail: ${g("qe")}\nFrom: ${g("qa")}\nTo: ${g("qb")}\nDate: ${(g("qd")+(g("qr")?" | Return: "+g("qr"):""))}\nPassengers: ${g("qp")}\nNotes: ${g("qm")}`)};
$("#bg").onclick=()=>{const o=$("#nav").classList.toggle("open");$("#bg").setAttribute("aria-expanded",o)};
$("#nav").addEventListener("click",e=>{const a=e.target.closest("a"),d=e.target.closest(".dd");if(d&&matchMedia("(min-width:1001px)").matches){const g=d.parentNode,w=g.classList.contains("open");document.querySelectorAll(".dg.open").forEach(x=>x.classList.remove("open"));if(!w)g.classList.add("open")}
 if(a){$("#nav").classList.remove("open");document.querySelectorAll(".dg.open").forEach(x=>x.classList.remove("open"));if(a.dataset.c)setTimeout(()=>showCat(a.dataset.c,true),60)}});
addEventListener("click",e=>{if(!e.target.closest(".dg"))document.querySelectorAll(".dg.open").forEach(x=>x.classList.remove("open"))});
const links=[...document.querySelectorAll('nav a[href^="#"]:not(.btn):not([data-c])')],secs=links.map(a=>$(a.getAttribute("href")));
new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+x.target.id))}),{rootMargin:"-40% 0px -55% 0px"}).observe&&secs.forEach(s=>{});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+x.target.id))}),{rootMargin:"-40% 0px -55% 0px"});secs.forEach(s=>io.observe(s));

const FLEET={
turbo:{t:"Turboprops",tag:"Short trips, small airports, best value",best:"Trips under about 3 hours with 1-7 passengers, especially to smaller airports with short runways.",pick:"Choose this for regional hops where cost and access matter more than top speed.",pax:"4-9",rng:"1,000-1,800 nm",spd:"250-330 knots (290-380 mph)",alt:"25,000-31,000 ft",bag:"About 40-90 cu ft, roughly 300-600 lb",
a:[["pc12","Pilatus PC-12","Typically 6-8 seats","A roomy single engine turboprop that can use shorter, smaller airports."],["ka35","Beechcraft King Air 350i","Typically 7-9 seats","A twin engine turboprop that is comfortable and cost effective on regional flights."],["tbm9","Daher TBM 960","Typically 4-5 seats","One of the fastest turboprops, ideal for small groups on shorter trips."]]},
light:{t:"Light Jets",tag:"Fast, efficient, great for small groups",best:"Trips of 1 to 3 hours for 2-6 people, such as business travel or weekend getaways.",pick:"Choose this for jet speed and altitude at the lowest jet price. The cabin is snug and usually has no stand-up headroom.",pax:"4-7",rng:"1,200-2,000 nm",spd:"380-450 knots (440-520 mph)",alt:"Up to 45,000 ft",bag:"About 50-70 cu ft, roughly 400-700 lb",
a:[["cj3","Cessna Citation CJ3","Typically 6-7 seats","Quick and efficient, a favorite for short and regional trips."],["ph3","Embraer Phenom 300","Typically 6-7 seats","Fast, with a bright cabin and strong short runway performance."]]},
mid:{t:"Midsize & Super Midsize",tag:"The sweet spot for coast to coast",best:"Trips of 2 to 5 hours for 4-8 people, including most cross-country flights in the US.",pick:"Choose this for a more comfortable cabin with more headroom and space for bags. Super midsize adds range and cabin width.",pax:"7-10",rng:"1,800-3,400 nm",spd:"430-470 knots (495-540 mph)",alt:"Up to 45,000 ft",bag:"About 80-120 cu ft, roughly 800-1,200 lb",
a:[["xls","Cessna Citation XLS+","Typically 7-8 seats","A proven midsize jet for trips across the country."],["ch35","Bombardier Challenger 350","Typically 8-9 seats","A wide, quiet super midsize cabin for coast to coast flights."]]},
heavy:{t:"Heavy & Ultra Long Range",tag:"Full cabins and international reach",best:"Flights of 5 hours or more, international trips, or groups of 8-14 who want room to move.",pick:"Choose this for long distances without a fuel stop and the most space, often with a bed or separate living areas.",pax:"12-16",rng:"3,500-7,700 nm",spd:"480-520 knots (550-600 mph)",alt:"45,000-51,000 ft",bag:"About 150-200+ cu ft, roughly 1,500-3,000 lb",
a:[["g450","Gulfstream G450","Typically 12-14 seats","A long range heavy jet built for international travel."],["gl6","Bombardier Global 6000","Typically 13-15 seats","Ultra long range with a spacious, multi-zone cabin."]]},
group:{t:"Group & Corporate",tag:"Airliners and VIP configurations",best:"Teams, tours, sports groups and events of 15 to 50 or more passengers.",pick:"Choose this when one aircraft needs to carry a whole group. Layouts range from executive VIP to standard airline seating.",pax:"19-50+",rng:"3,500-6,500 nm",spd:"450-480 knots (520-550 mph)",alt:"Up to 41,000 ft",bag:"Large holds, typically hundreds of cu ft",
a:[["lin","Embraer Lineage 1000","Up to 19 seats","Airliner scale space in VIP layouts for teams and events."],["bbj","Boeing Business Jet","Varies by configuration","Large VIP and group aircraft for long range travel."]]}};
let cur=null,fph={};
function plane(t){const L={turbo:120,light:125,mid:140,heavy:160,group:175}[t],x=20,e=x+L,w=x+L*.42;
 let s=`<svg viewBox="0 0 230 70" aria-hidden="true"><g fill="#e6e6e6"><rect x="${x}" y="26" width="${L}" height="14" rx="7"/><polygon points="${e-24},28 ${e-6},6 ${e+3},6 ${e-3},28"/><polygon points="${w},38 ${w+36},38 ${w+8},62 ${w-6},62"/></g><rect x="${x+16}" y="33" width="${L-44}" height="2" fill="#bdbdbd"/><rect x="${x+6}" y="29" width="10" height="4" rx="2" fill="#222"/>`;
 if(t==="turbo")s+=`<line x1="${x-3}" y1="17" x2="${x-3}" y2="49" stroke="#bdbdbd" stroke-width="3" stroke-linecap="round"/><ellipse cx="${w+14}" cy="46" rx="14" ry="4" fill="#9a9a9a"/>`;
 else s+=`<ellipse cx="${e-24}" cy="24" rx="13" ry="4.5" fill="#9a9a9a"/>`;
 if(t==="group"){s+='<g fill="#222">';for(let i=0;i<16;i++)s+=`<circle cx="${x+30+i*8.5}" cy="30.5" r="1.7"/>`;s+="</g>"}
 return s+"</svg>"}
function drawCats(){$("#cats").innerHTML=Object.entries(FLEET).map(([c,d])=>`<button class="card cat${c===cur?" on":""}" data-cat="${c}"><span class="cp">${catPic(c)}</span><h3>${esc(d.t)}</h3><span class="mu" style="display:block;font-size:.9rem">${esc(d.tag)}</span><span class="mini">${esc(d.pax)} passengers &middot; ${esc(d.rng)}</span><span class="more">View details &rarr;</span></button>`).join("")}
const rf=()=>{drawCats();cur&&showCat(cur)};
function showCat(c,scroll){cur=c;const d=FLEET[c];$("#fp").hidden=false;$("#fh").textContent=d.t;
 document.querySelectorAll("#cats .card").forEach(x=>x.classList.toggle("on",x.dataset.cat===c));
 $("#fo").innerHTML=`<p><b>Best for:</b> ${esc(d.best)}</p><p class="mu">${esc(d.pick)}</p>`;
 $("#fs").innerHTML=[["Passengers",d.pax],["Range",d.rng],["Cruise speed",d.spd],["Cruise altitude",d.alt],["Baggage",d.bag]].map(([k,v])=>`<div><span>${k}</span><b>${esc(v)}</b></div>`).join("");
 $("#fu").innerHTML=admin?`<label class="up">Upload a photo for this category<input type="file" accept="image/*" data-k="cat-${c}"></label>`:"";
 $("#fg").innerHTML=d.a.map(([k,n,s,t])=>`<article class="leg"><div class="ph">${fph[k]?`<img loading="lazy" alt="${esc(n)}" src="/_blob/${esc(fph[k])}">`:"&#9992;"}</div><div class="lb"><div class="route">${esc(n)}</div><div class="meta">${esc(s)}</div><div class="mu" style="font-size:.9rem">${esc(t)}</div><a class="btn" href="#quote" data-r="${esc(n)}" data-f="1">Request this aircraft</a>${admin?`<label class="up">Upload photo<input type="file" accept="image/*" data-k="${k}"></label>`:""}</div></article>`).join("");
 if(scroll)$("#fp").scrollIntoView({behavior:"smooth",block:"start"})}
$("#cats").addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(b)showCat(b.dataset.cat,true)});
$("#fg").addEventListener("click",e=>{const a=e.target.closest("[data-f]");if(a)$("#qm").value="Interested in aircraft: "+a.dataset.r});
$("#fp").addEventListener("change",async e=>{const i=e.target;if(!i.dataset.k||!i.files[0]||!assets||!db)return;
 try{const r=await assets.upload(i.files[0]);await db.doc("fleetphotos/"+i.dataset.k).set({imgId:r.id});toast("Photo saved")}catch(x){toast("Could not save: "+(x.message||"error"))}});

const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let me=LS.get("drx_me");
function recTrip(t){if(!me)return;const k="drx_t_"+me.email,a=LS.get(k)||[];a.unshift({...t,at:new Date().toLocaleDateString("en-US")});LS.set(k,a.slice(0,50))}
function setAcct(){$("#acct").textContent=me?me.name.split(" ")[0]:"Sign In";if(me){$("#qn").value=me.name;$("#qe").value=me.email}}
function drawAcct(mode){const b=$("#dbox");
 if(me){const t=LS.get("drx_t_"+me.email)||[];
  b.innerHTML=`<h3>Welcome, ${esc(me.name)}</h3><p class="mu" style="margin:0">${esc(me.email)}</p><h3 style="margin-top:22px">Your trips</h3>`+(t.length?t.map(x=>`<div class="trip"><b>${esc(x.from)} &rarr; ${esc(x.to)}</b><span class="mu">${esc(x.date||"Flexible dates")} &middot; ${esc(x.pax||"-")} passengers &middot; Quote requested ${esc(x.at)}</span></div>`).join(""):`<p class="mu">No trips yet. Your quote requests and past flights will appear here.</p>`)+`<p class="fine">Prototype: account data is stored only in this browser.</p><button class="btn" id="so">Sign out</button>`;
  $("#so").onclick=()=>{me=null;try{localStorage.removeItem("drx_me")}catch(e){}$("#acct").textContent="Sign In";drawAcct("in")};return}
 const c=mode==="up";
 b.innerHTML=`<h3>${c?"Create your account":"Welcome back"}</h3><div class="dt"><button data-m="in" class="${c?"":"on"}">Sign in</button><button data-m="up" class="${c?"on":""}">Create account</button></div><form id="af2">${c?'<div><label for="an">Full name</label><input id="an" required autocomplete="name"></div>':""}<div><label for="ae">Email</label><input id="ae" type="email" required autocomplete="email"></div><p class="err" id="er"></p><button class="btn" type="submit">${c?"Create account":"Sign in"}</button></form><p class="fine">Prototype sign-in: no password is collected yet. The live version will use secure login.</p>`;
 b.querySelectorAll("[data-m]").forEach(x=>x.onclick=()=>drawAcct(x.dataset.m));
 $("#af2").onsubmit=e=>{e.preventDefault();const em=$("#ae").value.trim().toLowerCase(),u=LS.get("drx_users")||{};
  if(c){u[em]=$("#an").value.trim();LS.set("drx_users",u)}else if(!u[em]){$("#er").textContent="No account found for that email. Try Create account.";return}
  me={name:u[em],email:em};LS.set("drx_me",me);setAcct();drawAcct()}}
$("#acct").onclick=()=>{drawAcct("in");$("#dlg").showModal();$("#nav").classList.remove("open")};
$("#dx").onclick=()=>$("#dlg").close();$("#dlg").addEventListener("click",e=>{if(e.target.id==="dlg")e.target.close()});
setAcct();

const AP=`ATW,Appleton,WI,44.26,-88.52
OSH,Oshkosh,WI,43.98,-88.56
MKE,Milwaukee,WI,42.95,-87.90
MSN,Madison,WI,43.14,-89.34
ORD,Chicago O'Hare,IL,41.98,-87.90
MDW,Chicago Midway,IL,41.79,-87.75
PWK,Chicago Executive,IL,42.11,-87.90
MSP,Minneapolis,MN,44.88,-93.22
DTW,Detroit,MI,42.21,-83.35
CLE,Cleveland,OH,41.41,-81.85
CVG,Cincinnati,OH,39.05,-84.67
STL,St. Louis,MO,38.75,-90.37
MCI,Kansas City,MO,39.30,-94.71
OMA,Omaha,NE,41.30,-95.89
DEN,Denver,CO,39.86,-104.67
APA,Denver Centennial,CO,39.57,-104.85
ASE,Aspen,CO,39.22,-106.87
EGE,Vail/Eagle,CO,39.64,-106.92
SLC,Salt Lake City,UT,40.79,-111.98
PHX,Phoenix,AZ,33.43,-112.01
SDL,Scottsdale,AZ,33.62,-111.91
LAS,Las Vegas,NV,36.08,-115.15
VGT,North Las Vegas,NV,36.21,-115.19
LAX,Los Angeles,CA,33.94,-118.41
VNY,Van Nuys,CA,34.21,-118.49
SBA,Santa Barbara,CA,34.43,-119.84
SAN,San Diego,CA,32.73,-117.19
SNA,Orange County,CA,33.68,-117.87
SFO,San Francisco,CA,37.62,-122.38
OAK,Oakland,CA,37.72,-122.22
SJC,San Jose,CA,37.36,-121.93
SMF,Sacramento,CA,38.70,-121.59
PDX,Portland,OR,45.59,-122.60
SEA,Seattle,WA,47.45,-122.31
BFI,Seattle Boeing Field,WA,47.53,-122.30
BOI,Boise,ID,43.56,-116.22
JAC,Jackson Hole,WY,43.61,-110.74
BZN,Bozeman,MT,45.78,-111.15
DFW,Dallas/Fort Worth,TX,32.90,-97.04
DAL,Dallas Love Field,TX,32.85,-96.85
HOU,Houston Hobby,TX,29.65,-95.28
IAH,Houston Intercontinental,TX,29.98,-95.34
AUS,Austin,TX,30.19,-97.67
SAT,San Antonio,TX,29.53,-98.47
MSY,New Orleans,LA,29.99,-90.26
BNA,Nashville,TN,36.12,-86.68
MEM,Memphis,TN,35.04,-89.98
ATL,Atlanta,GA,33.64,-84.43
PDK,Atlanta Peachtree,GA,33.88,-84.30
CLT,Charlotte,NC,35.21,-80.94
RDU,Raleigh-Durham,NC,35.88,-78.79
CHS,Charleston,SC,32.90,-80.04
SAV,Savannah,GA,32.13,-81.20
JAX,Jacksonville,FL,30.49,-81.69
MCO,Orlando,FL,28.43,-81.31
TPA,Tampa,FL,27.98,-82.53
RSW,Fort Myers,FL,26.54,-81.76
PBI,Palm Beach,FL,26.68,-80.10
FLL,Fort Lauderdale,FL,26.07,-80.15
FXE,Fort Lauderdale Executive,FL,26.20,-80.17
OPF,Miami Opa-locka,FL,25.91,-80.28
MIA,Miami,FL,25.79,-80.29
TMB,Miami Executive,FL,25.65,-80.43
EYW,Key West,FL,24.56,-81.76
APF,Naples,FL,26.15,-81.78
JFK,New York JFK,NY,40.64,-73.78
LGA,New York LaGuardia,NY,40.78,-73.87
TEB,Teterboro,NJ,40.85,-74.06
EWR,Newark,NJ,40.69,-74.17
HPN,White Plains,NY,41.07,-73.71
BOS,Boston,MA,42.36,-71.01
BED,Boston Hanscom,MA,42.47,-71.29
PVD,Providence,RI,41.72,-71.43
ACK,Nantucket,MA,41.25,-70.06
MVY,Martha's Vineyard,MA,41.39,-70.61
PHL,Philadelphia,PA,39.87,-75.24
BWI,Baltimore,MD,39.18,-76.67
IAD,Washington Dulles,VA,38.95,-77.46
DCA,Washington Reagan,VA,38.85,-77.04
PIT,Pittsburgh,PA,40.49,-80.23
BUF,Buffalo,NY,42.94,-78.73
BTV,Burlington,VT,44.47,-73.15
HNL,Honolulu,HI,21.32,-157.92
OGG,Maui,HI,20.90,-156.43
ANC,Anchorage,AK,61.17,-150.00
YYZ,Toronto,ON,43.68,-79.63
YUL,Montreal,QC,45.47,-73.74
YVR,Vancouver,BC,49.19,-123.18
CUN,Cancun,Mexico,21.04,-86.87,MMUN
SJD,Los Cabos,Mexico,23.15,-109.72,MMSD
MEX,Mexico City,Mexico,19.44,-99.07,MMMX
NAS,Nassau,Bahamas,25.04,-77.47,MYNN
STT,St. Thomas,USVI,18.34,-64.97,TIST
SXM,St. Maarten,Sint Maarten,18.04,-63.11,TNCM
PUJ,Punta Cana,Dominican Republic,18.57,-68.36,MDPC
MBJ,Montego Bay,Jamaica,18.50,-77.91,MKJS
LTN,London Luton,UK,51.87,-0.37,EGGW
FAB,London Farnborough,UK,51.28,-0.78,EGLF
LHR,London Heathrow,UK,51.47,-0.45,EGLL
LBG,Paris Le Bourget,France,48.97,2.44,LFPB
NCE,Nice,France,43.66,7.22,LFMN
GVA,Geneva,Switzerland,46.24,6.11,LSGG
ZRH,Zurich,Switzerland,47.46,8.55,LSZH
FCO,Rome,Italy,41.80,12.25,LIRF
MAD,Madrid,Spain,40.47,-3.56,LEMD
DXB,Dubai,UAE,25.25,55.36,OMDB`.split("\n").map(l=>{const[i,c,s,la,lo,ic]=l.split(",");const p=ic?"":(s==="HI"||s==="AK"?"P":["ON","QC","BC"].includes(s)?"C":"K"),k=ic||p+i;return{i,c,s,la:+la,lo:+lo,k,l:`${c}, ${s} (${i}/${k})`}});
// SAMPLE RATES: v = cruise knots, max = max range nm, cap = passengers, r = $ per flight hour. Replace r with your real rates.
const CALC={turbo:{v:290,max:1100,cap:9,r:3000},light:{v:415,max:1600,cap:7,r:4200},mid:{v:450,max:2800,cap:10,r:5800},heavy:{v:500,max:6000,cap:16,r:9500},group:{v:465,max:5000,cap:50,r:12000}};
const nm=(a,b)=>{const r=Math.PI/180,x=Math.sin((b.la-a.la)*r/2)**2+Math.cos(a.la*r)*Math.cos(b.la*r)*Math.sin((b.lo-a.lo)*r/2)**2;return 6880.13*Math.asin(Math.sqrt(x))};
const find=(q,loose)=>{q=(q||"").trim();if(!q)return null;const l=q.toLowerCase(),u=q.toUpperCase();return AP.find(a=>a.l.toLowerCase()===l)||AP.find(a=>a.i===u||a.k===u)||AP.find(a=>a.c.toLowerCase()===l)||(loose?AP.find(a=>a.l.toLowerCase().includes(l)):null)};
$("#apl").innerHTML=AP.map(a=>`<option value="${esc(a.l)}">`).join("");
["f","t","qa","qb","sf","st","hf","ht"].forEach(i=>$("#"+i).setAttribute("list","apl"));
const CATIMG={"turbo": "images/photo-2.jpg", "light": "images/photo-3.jpg", "mid": "images/photo-4.jpg", "heavy": "images/photo-5.jpg"};
const catPic=c=>fph["cat-"+c]?`<img loading="lazy" alt="${esc(FLEET[c].t)}" src="/_blob/${esc(fph["cat-"+c])}">`:CATIMG[c]?`<img alt="${esc(FLEET[c].t)}" src="${CATIMG[c]}">`:plane(c);
let last=null;
function doSearch(){const a=find($("#sf").value,1),b=find($("#st").value,1),o=$("#res");
 if(!a||!b){o.innerHTML='<div class="empty">Please choose both airports from the suggestions.</div>';return}
 if(a===b){o.innerHTML='<div class="empty">Choose two different airports.</div>';return}
 const d=nm(a,b),pax=+$("#sp").value||0;last={a,b,d};
 const rows=Object.entries(CALC).filter(([c,k])=>d<=k.max&&pax<=k.cap).map(([c,k])=>{const t=d/k.v+.35,h=Math.floor(t),m=Math.round((t-h)*60),p=Math.round(Math.max(1,t)*k.r/100)*100;
 return `<div class="row"><div class="cp">${catPic(c)}</div><div><h3 style="margin:0 0 6px">${esc(FLEET[c].t)}</h3><div class="meta">Up to ${k.cap} passengers</div><div class="meta">Est. flight time: ${h}h ${String(m).padStart(2,"0")}m</div></div><div class="rp"><div class="pr">$${p.toLocaleString()}*</div><a class="btn" href="#quote" data-i="${c}" data-p="${p}">Inquire</a><button class="btn ghost" data-v="${c}">View details</button></div></div>`}).join("");
 o.innerHTML=`<h3 id="rh">${esc(a.k)} &rarr; ${esc(b.k)} &middot; ${Math.round(d).toLocaleString()} nm</h3><p class="mu" style="margin:0">${esc(a.c)} to ${esc(b.c)}</p>`+(rows||'<div class="empty">This distance or group size may need a fuel stop or a larger aircraft. Request a quote and we will source options.</div>')+'<p class="demo">*Estimate for illustration only, based on sample hourly rates, before taxes, fees and positioning. It is not a quote. Final price and availability are confirmed by the operator.</p>'}
$("#sg").onclick=doSearch;
$("#res").addEventListener("click",e=>{const i=e.target.closest("[data-i]"),v=e.target.closest("[data-v]");
 if(i&&last){$("#qa").value=last.a.l;$("#qb").value=last.b.l;$("#qd").value=$("#sd").value;$("#qp").value=$("#sp").value!=="0"?$("#sp").value:"";$("#qm").value="Interested in: "+FLEET[i.dataset.i].t+" (estimate $"+(+i.dataset.p).toLocaleString()+")"}
 if(v)showCat(v.dataset.v,true)});

// ---- Owner quote builder ----
const money=n=>"$"+(Math.round(n*100)/100).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const lng=d=>d?new Date(d+"T12:00").toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}):"";
const DEFTERMS="This quote is prepared by Drexler Aviation as a charter broker. It is valid until the date shown and is subject to aircraft availability and operator confirmation. A signed charter agreement with the operating air carrier and payment are required to confirm the flight. Cancellation terms are set by the operator and will be provided in the charter agreement. Prices exclude any fees not itemized above, such as international, customs, de-icing and extended wait charges. Payment terms: [add your deposit and payment terms].";
let dlg=null,qh=[],own=false;
const QT=`<section id="qtool" style="background:var(--bg2);border-block:1px solid var(--line)"><div class="wrap">
<div class="eyebrow">Owner only</div><h2>Quote builder</h2>
<p class="mu">Enter what the operator charges, add your markup and any extras, then generate a branded PDF to send. Your cost and markup never appear in the PDF.</p>
<form class="qb" id="qbf">
<div><label for="zn">Customer name</label><input id="zn" required></div>
<div><label for="ze">Customer email</label><input id="ze" type="email"></div>
<div><label for="zc">Company (optional)</label><input id="zc"></div>
<div><label for="zf">From</label><input id="zf" placeholder="Airport or city" required></div>
<div><label for="zt">To</label><input id="zt" placeholder="Airport or city" required></div>
<div><label for="zd">Departure date</label><input id="zd" type="date"></div>
<div><label for="zr">Return date (optional)</label><input id="zr" type="date"></div>
<div><label for="zp">Passengers</label><input id="zp" type="number" min="1" max="50"></div>
<div><label for="za">Aircraft</label><input id="za" placeholder="Challenger 350 or similar"></div>
<div><label for="zcost">Operator cost ($)</label><input id="zcost" type="number" min="0" step="0.01"></div>
<div><label for="zmt">Markup type</label><select id="zmt"><option value="pct">Percent</option><option value="amt">Flat $</option></select></div>
<div><label for="zmk">Markup</label><input id="zmk" type="number" min="0" step="0.01" value="15"></div>
<div><label for="ztx">Tax rate on flight (%)</label><input id="ztx" type="number" min="0" step="0.01" value="7.5"></div>
<div><label for="zvl">Quote valid (hours)</label><input id="zvl" type="number" min="1" value="48"></div>
<div class="full"><label>Extra line items (catering, ground transport, fees)</label><div id="lis"></div><button type="button" class="btn ghost" id="zadd" style="margin-top:8px;padding:8px 16px;min-height:0">+ Add line item</button></div>
<div class="full"><label for="ztm">Terms shown on the PDF (edit before sending)</label><textarea id="ztm" rows="6"></textarea></div>
<div class="full sumbox" id="zsum"></div>
<div class="full"><button type="button" class="btn" id="zgo">Generate PDF quote</button></div>
</form>
<h3 style="margin-top:36px">Recent quotes</h3><div id="zhist" class="mu">Quotes you generate are saved here.</div>
</div></section>`;
function route(){const hs=location.hash,m=own&&hs==="#quote-builder"?"q":hs==="#about"?"a":"";if(m)document.body.dataset.m=m;else delete document.body.dataset.m;if(m){document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")===hs));scrollTo(0,0)}}
addEventListener("hashchange",()=>{const was=!!document.body.dataset.m;route();if(was&&!document.body.dataset.m){let t=null;try{t=$(location.hash)}catch(e){}t&&t.scrollIntoView()}});
function liRow(){const r=document.createElement("div");r.className="li";r.innerHTML='<input placeholder="Description"><input type="number" min="0" step="0.01" placeholder="Amount $"><button type="button" aria-label="Remove">&times;</button>';r.lastChild.onclick=()=>{r.remove();zsum()};$("#lis").appendChild(r)}
function qdata(){const v=i=>$("#"+i).value.trim(),cost=+v("zcost")||0,mk=+v("zmk")||0,type=v("zmt"),base=type==="pct"?cost*(1+mk/100):cost+mk;
 const items=[...document.querySelectorAll(".li")].map(r=>({d:r.children[0].value.trim(),a:+r.children[1].value||0})).filter(x=>x.d&&x.a),taxr=+v("ztx")||0,tax=base*taxr/100,extras=items.reduce((s,x)=>s+x.a,0);
 return{name:v("zn"),email:v("ze"),co:v("zc"),from:v("zf"),to:v("zt"),date:v("zd"),ret:v("zr"),pax:v("zp"),ac:v("za"),cost,mk,type,base,items,taxr,tax,total:base+tax+extras,valid:+v("zvl")||48,terms:$("#ztm").value.trim()}}
function zsum(){const q=qdata(),m=q.base-q.cost;$("#zsum").innerHTML=`<div><span>Customer total</span><b>${money(q.total)}</b></div><div><span>Your markup</span><b>${money(m)}</b></div><div><span>Margin on flight</span><b>${q.base?(m/q.base*100).toFixed(1):"0.0"}%</b></div><div><span>Flight charge shown</span><b>${money(q.base)}</b></div>`}

function buildPdf(q){const{jsPDF}=window.jspdf,d=new jsPDF({unit:"pt",format:"letter"}),W=612,M=54;let y;
 const lab=(t,x,yy)=>{d.setFont("helvetica","bold");d.setFontSize(7.5);d.setTextColor(80,80,80);d.text(t,x,yy)},val=(t,x,yy)=>{d.setFont("helvetica","normal");d.setFontSize(10.5);d.setTextColor(10,10,10);d.text(String(t||"-"),x,yy)};
 d.addImage(LOGO,"PNG",M,8,113,52);d.setFont("helvetica","bold");d.setFontSize(7.5);d.setTextColor(75,85,99);d.text("PRIVATE AVIATION",M+113/2,74,{align:"center"});d.setFont("times","normal");d.setFontSize(20);d.setTextColor(10,10,10);d.text("CHARTER QUOTE",W-M,56,{align:"right"});d.setDrawColor(10,10,10);d.setLineWidth(2.5);d.line(0,92,W,92);
 const cd=new Date(q.createdAt),exp=new Date(q.createdAt+q.valid*3600000),f=x=>x.toLocaleString("en-US",{month:"long",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});
 lab("PREPARED FOR",M,124);val(q.name,M,140);val(q.co,M,155);val(q.email,M,170);
 lab("QUOTE NO.",340,124);val(q.num,340,140);lab("DATE",340,158);val(f(cd),340,172);lab("VALID UNTIL",340,190);val(f(exp),340,204);
 d.setDrawColor(220,220,220);d.setLineWidth(.8);d.line(M,222,W-M,222);
 lab("ITINERARY",M,244);y=262;
 [["Route",q.from+" to "+q.to],["Departure",lng(q.date)||"To be confirmed"],q.ret?["Return",lng(q.ret)]:null,["Passengers",q.pax],["Aircraft",q.ac||"To be confirmed"]].filter(Boolean).forEach(([k,v])=>{d.setFont("helvetica","normal");d.setFontSize(10.5);d.setTextColor(95,95,95);d.text(k,M,y);d.setTextColor(10,10,10);d.text(String(v||"-"),170,y);y+=18});
 y+=12;d.setFillColor(240,240,240);d.rect(M,y,W-2*M,24,"F");lab("PRICING",M+10,y+15);d.text("AMOUNT (USD)",W-M-10,y+15,{align:"right"});y+=42;
 const row=(t,a)=>{d.setFont("helvetica","normal");d.setFontSize(10.5);d.setTextColor(10,10,10);d.text(t,M+10,y);d.text(money(a),W-M-10,y,{align:"right"});y+=22};
 row("Charter flight"+(q.ac?" ("+q.ac+")":""),q.base);q.items.forEach(x=>row(x.d,x.a));if(q.taxr>0)row("Federal excise tax ("+q.taxr+"%)",q.tax);
 d.setDrawColor(80,80,80);d.setLineWidth(1.2);d.line(M,y-8,W-M,y-8);y+=10;d.setFont("times","bold");d.setFontSize(15);d.setTextColor(10,10,10);d.text("TOTAL",M+10,y);d.text(money(q.total),W-M-10,y,{align:"right"});y+=34;
 lab("TERMS",M,y);y+=16;d.setFont("helvetica","normal");d.setFontSize(9);d.setTextColor(70,70,70);
 d.splitTextToSize(q.terms||DEFTERMS,W-2*M).forEach(l=>{if(y>690){d.addPage();y=60}d.text(l,M,y);y+=12.5});
 if(y>650){d.addPage();y=60}y+=26;d.setDrawColor(10,10,10);d.setLineWidth(.6);d.line(M,y,M+230,y);d.line(340,y,340+170,y);d.setFontSize(8.5);d.text("Accepted by (signature)",M,y+13);d.text("Date",340,y+13);
 const n=d.getNumberOfPages(),disc=d.splitTextToSize("Drexler Aviation is an air charter broker, not a direct air carrier or direct foreign air carrier, and does not own, maintain, or operate any aircraft. All air transportation services arranged by Drexler Aviation are provided by properly licensed third-party direct air carriers (such as FAA Part 135 certificated operators or equivalent foreign civil aviation authorities) that exercise full operational control over all flights, crew, and aircraft at all times.",W-2*M);
 for(let i=1;i<=n;i++){d.setPage(i);d.setDrawColor(220,220,220);d.line(M,712,W-M,712);d.setFont("helvetica","normal");d.setFontSize(7);d.setTextColor(130,130,130);disc.forEach((l,j)=>d.text(l,M,724+j*9));d.text("Page "+i+" of "+n,W-M,784,{align:"right"})}
 return d.output("blob")}
function loadPdf(){return new Promise((ok,no)=>{if(window.jspdf)return ok();const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function drawHist(){$("#zhist").innerHTML=qh.length?qh.map((q,i)=>`<div class="hq"><span><b>${esc(q.num)}</b> &middot; ${esc(q.name)} &middot; ${esc(q.from)} to ${esc(q.to)} &middot; ${money(q.total)}</span><button class="btn ghost" data-q="${i}">Download again</button></div>`).join(""):"Quotes you generate are saved here."}
async function initQ(){$("main").insertAdjacentHTML("beforeend",QT);$("#acct").insertAdjacentHTML("beforebegin",'<a href="#quote-builder" id="qnav">Quote Builder</a>');route();$("#ztm").value=DEFTERMS;liRow();zsum();
 ["zf","zt"].forEach(i=>$("#"+i).setAttribute("list","apl"));
 $("#qbf").addEventListener("input",zsum);$("#zadd").onclick=liRow;
 loadPdf().catch(()=>{});try{dlg=await claude.use("downloads")}catch(e){}
 if(db)db.collection("quotes").onSnapshot(s=>{qh=s.docs.map(d=>d.data()).sort((a,b)=>b.createdAt-a.createdAt).slice(0,25);drawHist()},()=>{});
 const out=q=>{if(!window.jspdf)return toast("PDF tool still loading, try again");if(!dlg)return toast("PDF download is not available in this view");
  dlg.save({filename:"Quote-"+q.num+".pdf",data:buildPdf(q)}).then(()=>toast("Quote ready")).catch(e=>{if(e&&e.code!=="declined")toast("Could not save the PDF")})};
 $("#zgo").onclick=()=>{const q=qdata();if(!q.name||!q.from||!q.to||!q.cost)return toast("Add customer, route and operator cost");
  const n=new Date(),p=x=>String(x).padStart(2,"0");q.num="DPA-"+String(n.getFullYear()).slice(2)+p(n.getMonth()+1)+p(n.getDate())+"-"+p(n.getHours())+p(n.getMinutes())+p(n.getSeconds());q.createdAt=n.getTime();
  out(q);if(db)db.doc("quotes/"+q.num).set(q).catch(()=>toast("Quote not saved to history"))};
 $("#zhist").addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(b)out(qh[+b.dataset.q])})}
$("#hlogo").src=LOGO;route();drawCats();render();
(async()=>{try{
 const u=await claude.use("user");admin=!!(await u?.canEdit());own=!!(await u?.isOwner());
 db=await claude.use("db");assets=await claude.use("assets");
 if(db){let to=setTimeout(()=>{},10000);db.collection("legs").onSnapshot(s=>{clearTimeout(to);legs=s.docs.map(d=>({id:d.id,...d.data()}));real=true;render()},()=>{})}
 if(db)db.collection("fleetphotos").onSnapshot(s=>{fph={};s.docs.forEach(d=>fph[d.id]=d.data().imgId);rf()},()=>{});
 if(own)initQ();
 if(admin&&db){$("#admin").hidden=false;render();rf()}
}catch(e){}})();
$("#af").onsubmit=async e=>{e.preventDefault();if(!db)return;const fd=new FormData(e.target),o=Object.fromEntries([...fd].filter(([k])=>k!=="img"));
 o.seats=+o.seats;o.price=+o.price;o.was=+o.was||0;const f=fd.get("img");
 try{if(f&&f.size&&assets){const r=await assets.upload(f);o.imgId=r.id}
 await db.doc("legs/l"+Date.now()).set(o);e.target.reset();toast("Flight published")}catch(x){toast("Could not save: "+(x.message||"error"))}};
;(()=>{const d=document.querySelectorAll("#hd,#hr,#qd,#qr,#sd"),s=()=>d.forEach(i=>i.classList.toggle("blank",!i.value));["input","change","click","submit"].forEach(e=>document.addEventListener(e,()=>setTimeout(s)));s()})();
;(()=>{const box=document.createElement("div");box.className="acl";box.hidden=true;box.setAttribute("role","listbox");document.body.appendChild(box);
let inp=null,hits=[],at=-1;
const prep=i=>{if(i.getAttribute("list")==="apl"){i.removeAttribute("list");i.dataset.ac="1";i.autocomplete="off"}return i.dataset&&i.dataset.ac};
const close=()=>{box.hidden=true;at=-1};
const place=()=>{const r=inp.getBoundingClientRect(),vh=(window.visualViewport||{}).height||innerHeight,below=vh-r.bottom-12,above=r.top-document.querySelector("header").offsetHeight-12,up=below<340&&above>below,max=Math.max(120,Math.min(420,up?above:below)),w=Math.min(Math.max(r.width,380),innerWidth-16);
box.style.maxHeight=max+"px";box.style.width=w+"px";box.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+scrollX+"px";box.style.top=(up?r.top-box.offsetHeight-4:r.bottom+4)+scrollY+"px"};
/* scroll just enough when the list would not have enough room below it */
const makeRoom=()=>{const r=inp.getBoundingClientRect(),vh=(window.visualViewport||{}).height||innerHeight;const need=420-(vh-r.bottom-12),room=r.top-document.querySelector("header").offsetHeight-40;if(need>0&&room>0)window.scrollBy({top:Math.ceil(Math.min(need,room)),behavior:"instant"})};
const show=()=>{const q=inp.value.trim().toLowerCase(),all=[...document.querySelectorAll("#apl option")].map(o=>o.value);
hits=all.includes(inp.value)?all:all.filter(v=>v.toLowerCase().includes(q));at=-1;if(!hits.length)return close();
box.innerHTML=hits.map(v=>`<div role="option">${esc(v)}</div>`).join("");box.hidden=false;box.scrollTop=0;place()};
const pick=v=>{const i=inp;i.value=v;close();i.dispatchEvent(new Event("input",{bubbles:true}));i.dispatchEvent(new Event("change",{bubbles:true}));close()};
document.querySelectorAll("input[list=apl]").forEach(prep);
document.addEventListener("focusin",e=>{if(prep(e.target)){inp=e.target;makeRoom();show()}});
document.addEventListener("click",e=>{if(e.target===inp&&box.hidden&&prep(e.target)){makeRoom();show()}});
document.addEventListener("input",e=>{if(e.isTrusted&&prep(e.target)){inp=e.target;show()}});
document.addEventListener("focusout",e=>{if(e.target===inp)close()});
box.addEventListener("mousedown",e=>e.preventDefault());
box.addEventListener("click",e=>{const d=e.target.closest("[role=option]");if(d)pick(d.textContent)});
document.addEventListener("keydown",e=>{if(box.hidden||e.target!==inp)return;const n=box.children.length;
if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();at=(at+(e.key==="ArrowDown"?1:n-1)+(at<0&&e.key==="ArrowUp"?1:0))%n;[...box.children].forEach((c,k)=>c.classList.toggle("on",k===at));box.children[at].scrollIntoView({block:"nearest"})}
else if(e.key==="Enter"&&at>=0){e.preventDefault();pick(hits[at])}else if(e.key==="Escape")close()});
const refit=()=>{if(!box.hidden)place()};addEventListener("resize",refit);if(window.visualViewport)visualViewport.addEventListener("resize",refit)})();
;$("#hq").onsubmit=e=>{e.preventDefault();const g=i=>$("#"+i).value.trim(),to="info@yourdomain.com";
const sub="Quote request: "+g("hf")+" to "+g("ht");
const body=`From: ${g("hf")}\nTo: ${g("ht")}\nDeparture date: ${g("hd")}\nReturn date: ${g("hr")}\nPassengers: ${g("hp")}\n\nMy name:\nMy phone:\n`;
const url="mailto:"+to+"?subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body);
try{recTrip({from:g("hf"),to:g("ht"),date:g("hd"),pax:g("hp")})}catch(x){}
$("#dbox").innerHTML=`<h3>Send your quote request</h3><p>To: ${esc(to)}<br>Subject: ${esc(sub)}</p><pre style="white-space:pre-wrap;font:inherit;border:1px solid rgba(0,0,0,.16);padding:12px">${esc(body)}</pre><a class="btn" id="qsend" href="${esc(url)}" target="_blank" rel="noopener">Open email</a> <button type="button" class="btn ghost" id="qcopy">Copy message</button>`;
$("#qcopy").onclick=()=>navigator.clipboard.writeText("To: "+to+"\nSubject: "+sub+"\n\n"+body).then(()=>$("#qcopy").textContent="Copied",()=>$("#qcopy").textContent="Select the text above to copy");
$("#dlg").showModal();$("#qsend").click()};
