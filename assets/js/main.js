(function(){
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

// loader failsafe
const loader=$("#loader");
const hideLoader=()=>loader.classList.add("done");
addEventListener("load",()=>setTimeout(hideLoader,250));
setTimeout(hideLoader,1800);

// hero ring tiles, inspection order and approximate ring geometry
const spots=[
 [3.8,17,13.2,1.41,-5],[6.6,68,12.8,1.37,5],[75.3,20.5,13.9,1.38,6],[74,69,12.2,1.4,-5],
 [24.3,10.5,7.6,1.1,-8],[60.8,12.8,5.9,.89,7],[0.7,46,6.25,.67,-6],[85.8,43,6.6,.7,6],
 [37.8,82,11.5,2.75,-2],[22.2,81,8,1.35,7],[64.2,81,8,1.44,-7],[42.4,10.5,6.6,1.46,-2]
];
const tilesEl=$("#hero-tiles");
(window.HERO_TILES||[]).slice(0,12).forEach((src,i)=>{
  const s=spots[i], d=document.createElement("div");
  d.className="tile"; d.dataset.depth=(i%3+1)*7;
  d.style.cssText=`left:${s[0]}%;top:${s[1]}%;width:${s[2]}%;aspect-ratio:${s[3]};transform:rotate(${s[4]}deg)`;
  d.innerHTML=`<img src="${src}" alt="" loading="${i<4?"eager":"lazy"}">`;
  tilesEl.appendChild(d);
});

// clients + proof rail
const CLIENTS=[
 ["Oroquieta City Water District","assets/images/clients/ocwd.webp","Government water district · Oroquieta City, Philippines","Live · ocwd.gov.ph ↗","https://ocwd.gov.ph/"],
 ["Ardie's Movers","assets/images/clients/ardies.webp","Moving company · Ottawa, Canada","Ottawa, Canada",""],
 ["Property Inspection Network","assets/images/clients/pin.webp","Home inspection · Ottawa, Canada","Ottawa, Canada",""],
 ["Ottawa Piano Mover","assets/images/clients/ottawa.webp","Specialist piano moving · Ottawa, Canada","Ottawa, Canada",""],
 ["kozi.sg","assets/images/clients/kozi.webp","Shopify store, front & back end · Singapore","Singapore",""],
 ["PropertyA-Z","assets/images/clients/propertyaz.webp","Property portal · Singapore","Live · 1,326 listings ↗","https://propertya-z.com.sg/"],
 ["The Red Dot",null,"News publishing · Singapore","Singapore",""],
 ["STEMCELLÉ","assets/images/clients/stemcelle.svg","Wellness brand · Singapore","Singapore",""]
];
$("#client-list").innerHTML=CLIENTS.map(c=>`<li>${c[1]?`<img src="${c[1]}" alt="">`:""}<span>${c[0]}<small>${c[2]}</small></span></li>`).join("");
const railItems=CLIENTS.map(c=>{
  const inner=`${c[1]?`<img src="${c[1]}" alt="">`:""}<span>${c[0]}<small>${c[3]}</small></span>`;
  return c[4]?`<a class="rail-item" href="${c[4]}" target="_blank" rel="noopener">${inner}</a>`:`<span class="rail-item">${inner}</span>`;
}).join("");
$("#rail-track").innerHTML=railItems+railItems;
$("#client-prev").onclick=()=>$("#client-list").scrollBy({left:-300,behavior:reduced?"auto":"smooth"});
$("#client-next").onclick=()=>$("#client-list").scrollBy({left:300,behavior:reduced?"auto":"smooth"});

// featured work
const WORK=[
 ["PropertyA-Z","Live · Singapore","assets/images/featured/propertyaz-hero.webp","assets/images/featured/propertyaz-detail.webp","Live Singapore property platform, 15 pages and 1,326 listings, my largest shipped site.","The thinking: a portal is a tool first and a brochure second, so search and buyer tools lead for 1,326 listings.","https://propertya-z.com.sg/","Visit live site"],
 ["OCWD HR System","Internal system · Philippines","assets/images/featured/hr-app-hero.webp","assets/images/featured/hr-app-detail.webp","Flutter web app in daily use for 84 employees. Records, leave, attendance, documents, and IDs in one place.","The thinking: everything in one predictable place. A screen that needs explaining twice fails its users.","","No public link, internal system"],
 ["OCWD Website","Live · Philippines","assets/images/featured/ocwd-site-hero.webp","assets/images/featured/ocwd-site-detail.webp","App promo posters first, logo revamp next, then the website redesign. Also the Facebook page, materials, presentations, and charts.","The thinking: residents arrive with one job, so one headline, one clear action, and a moving wave without clutter.","https://ocwd.gov.ph/","Visit live site"],
 ["STEMCELLÉ","Redesign preview · Singapore","assets/images/featured/stemcelle-hero.webp","assets/images/featured/stemcelle-detail.webp","20-page redesign preview, not yet live on the public domain.","The thinking: wellness sells calm before product, so the pearl-moon tone and lavender, violet, and gold repeat across 20 pages.","","Redesign preview, not yet live"],
 ["Ardie's Movers","Past client · Ottawa, Canada","assets/images/featured/ardies-hero.webp","assets/images/featured/ardies-detail.webp","Past client website, flyers, and blog pipeline. The engagement has wrapped up.","The thinking: moving sells trust, so the website, flyers, and blog must look and sound like one company.","","Past client"]
];
$("#work-list").innerHTML=WORK.map(w=>`
 <article class="work-card reveal">
  <div>
   <button class="work-media" type="button" data-lightbox="${w[2]}" aria-label="View larger image of ${w[0]}"><img src="${w[2]}" alt="${w[0]}" loading="lazy"></button>
   <button class="work-secondary" type="button" data-lightbox="${w[3]}" aria-label="View detail image of ${w[0]}"><img src="${w[3]}" alt="${w[0]} detail" loading="lazy"></button>
  </div>
  <div><p class="work-status">${w[1]}</p><h3>${w[0]}</h3><p>${w[4]}</p><p class="thinking">${w[5]}</p>${w[6]?`<a href="${w[6]}" target="_blank" rel="noopener">${w[7]}</a>`:`<span class="thinking">${w[7]}</span>`}</div>
 </article>`).join("");

// map
const PLACES={
 canada:["Canada",["Ardie's Movers, past client website and materials","Property Inspection Network, home inspection","Ottawa Piano Mover, specialist piano moving"],"3 clients here"],
 philippines:["Philippines",["Oroquieta City Water District, website, Facebook page, materials, and HR system"],"1 client here, and home base"],
 singapore:["Singapore",["PropertyA-Z, 15-page property portal","STEMCELLÉ, 20-page website redesign","The Red Dot, news site design","kozi.sg, Shopify store, front and back end"],"4 clients here"]
};
function renderPlace(key){
  const p=PLACES[key];
  $("#map-panel").innerHTML=`<h3>${p[0]}</h3><ul>${p[1].map(x=>`<li>${x}</li>`).join("")}</ul><p><strong>${p[2]}</strong></p>`;
  $$(".map-pins button").forEach(b=>b.classList.toggle("active",b.dataset.place===key));
}
$$(".map-pins button").forEach(b=>b.onclick=()=>renderPlace(b.dataset.place));
renderPlace("singapore");

// brand and print
const LOGOS=[
 ["assets/images/clients/logos/propertyaz-navy-pin.webp","PropertyA-Z navy variant"],
 ["assets/images/clients/logos/ardies-round-blue.webp","Ardie's round logo, blue"],
 ["assets/images/clients/logos/ardies-round-white.webp","Ardie's round logo, white"],
 ["assets/images/clients/logos/ardies-with-slogan.webp","Ardie's full lockup with slogan"],
 ["assets/images/clients/logos/ardies-pin.webp","Ardie's pin mark"]
];
$("#logo-grid").innerHTML=LOGOS.map(x=>`<figure><img src="${x[0]}" alt="${x[1]}" loading="lazy"><figcaption>${x[1]}</figcaption></figure>`).join("");
const PRINT=[
 ["assets/images/print/ardies-qr-flyer.webp","Ardie's Google review flyer"],
 ["assets/images/print/ottawa-qr-flyer.webp","Ottawa Piano Mover Google review flyer"]
];
$("#print-grid").innerHTML=PRINT.map(x=>`<figure><img src="${x[0]}" alt="${x[1]}" loading="lazy" data-lightbox="${x[0]}"><figcaption>${x[1]}</figcaption></figure>`).join("");
const EMAIL=[1,3,5,7].map(n=>[`assets/images/print/pin-email-week${n}.webp`,`Partner campaign, Week ${n}`]);
$("#email-grid").innerHTML=EMAIL.map(x=>`<figure><img src="${x[0]}" alt="${x[1]}" loading="lazy" data-lightbox="${x[0]}"><figcaption>${x[1]}</figcaption></figure>`).join("");

// tshirts
const SHIRTS=[
 ["techfest-2023-black","BSIT x SITE Tech Fest 2023, Black"],
 ["techfest-2023-white","BSIT x SITE Tech Fest 2023, White"],
 ["btled-wolf","BTLED, USTP"],
 ["red-hair-pirates","Red Hair Pirates"],
 ["alumni-2023-green","USTP 2023 Grand Alumni Homecoming, BSED"],
 ["toxic-black","Toxic Generation, Black Edition"],
 ["toxic-pink","Toxic Generation, Pink Edition"]
];
$("#shirt-grid").innerHTML=SHIRTS.map(s=>`<figure class="reveal"><img src="assets/images/tshirts/${s[0]}.webp" alt="T-shirt design, ${s[1]}" loading="lazy" data-lightbox="assets/images/tshirts/${s[0]}.webp"><figcaption>${s[1]}</figcaption></figure>`).join("");

// services
const SERVICES=[
 ["assets/images/featured/propertyaz-section.webp","A website that brings in work","Websites and landing pages with clear offers, proof, and one clear contact path.","Proof: PropertyA-Z and ocwd.gov.ph are live."],
 ["assets/images/featured/hr-app-section.webp","A system your team can use every day","Interfaces for internal tools, records, leave, attendance, and documents.","Proof: in daily use for 84 employees."],
 ["assets/images/featured/ardies-section.webp","Everyday materials that stay on brand","Logos, print, presentations, social posts, and photo-to-vector recreation.","Proof: OCWD materials every week."]
];
$("#service-cards").innerHTML=SERVICES.map(s=>`<article class="card service-card reveal"><img src="${s[0]}" alt="" loading="lazy"><h3>${s[1]}</h3><p>${s[2]}</p><p class="service-proof">${s[3]}</p></article>`).join("");

// projects + filters, featured first then archive order
const ORDER=["propertya-z","ocwd-hr-system","ocwd-website-redesign","ocwd-app-promo-posters","ocwd-logo-revamp","oroquieta-plaza-kiosk-silhouette","congratulations-banners","feast-immaculate-conception-ifi-binuangan","homeconnect","mabisa","autosched","chickn-crust-logo-recreation","usg-logo","site-logo-revival","startup-awareness-campaign","compra-sa-hgt","btled-ict-shirt","tech-fest-2023","teleperformance-wave-228-2-lanyard","week-of-welcome-2023","capstone-guidelines-cover","bnf-burgers-fries","research-innovation-summit-2023"];
const allProjects=window.PROJECTS||[];
const projects=[...allProjects].sort((a,b)=>{
  const ia=ORDER.indexOf(a.slug), ib=ORDER.indexOf(b.slug);
  return (ia<0?999:ia)-(ib<0?999:ib);
});
const cats=["All",...(window.CATEGORIES||[])];
let activeCat="All";
function catCount(c){return c==="All"?projects.length:projects.filter(p=>p.categories.includes(c)).length;}
function renderFilters(){
  $("#filters").innerHTML=cats.map(c=>`<button type="button" class="${c===activeCat?"active":""}" data-cat="${c}">${c} ${catCount(c)}</button>`).join("");
  $$("#filters button").forEach(b=>b.onclick=()=>{activeCat=b.dataset.cat;renderFilters();renderProjects();});
}
function renderProjects(){
  const list=projects.filter(p=>activeCat==="All"||p.categories.includes(activeCat));
  $("#project-grid").innerHTML=list.map(p=>`
   <button class="project-card" type="button" data-slug="${p.slug}" aria-label="Open project page, ${p.title}">
    <img src="${p.images[0]}" alt="${p.title}" loading="lazy">
    <span class="pc-body"><h3>${p.title}</h3><p>${p.categories.join(", ")}</p><p class="pc-view">View project →</p></span>
   </button>`).join("");
  $$(".project-card").forEach(c=>c.onclick=()=>openProject(c.dataset.slug));
}
renderFilters(); renderProjects();

// project modal
const modal=$("#project-modal");
let currentSlug=null;
function openProject(slug){
  const p=projects.find(x=>x.slug===slug); if(!p)return;
  currentSlug=slug;
  $("#modal-title").textContent=p.title;
  $("#modal-cats").textContent=p.categories.join(", ");
  $("#modal-desc").textContent=p.description||"";
  $("#modal-images").innerHTML=p.images.map(src=>`<img src="${src}" alt="${p.title}" loading="lazy" data-lightbox="${src}">`).join("");
  modal.hidden=false; document.body.style.overflow="hidden";
  modal.querySelector(".modal-panel").scrollTop=0;
  bindLightbox();
}
function stepProject(dir){
  const i=projects.findIndex(x=>x.slug===currentSlug);
  const next=projects[(i+dir+projects.length)%projects.length];
  if(next)openProject(next.slug);
}
$("#modal-prev").onclick=()=>stepProject(-1);
$("#modal-next").onclick=()=>stepProject(1);
function closeModal(){modal.hidden=true;document.body.style.overflow="";}
$$("[data-close]").forEach(el=>el.onclick=closeModal);

// lightbox
let lbList=[],lbIdx=0;
const lb=$("#lightbox"), lbImg=$("#lightbox-img");
function showLb(){lbImg.src=lbList[lbIdx];lb.hidden=false;}
function bindLightbox(){
  $$("[data-lightbox]").forEach(el=>el.onclick=e=>{
    e.stopPropagation();
    const scope=el.closest(".modal-images")||document;
    lbList=[...scope.querySelectorAll("[data-lightbox]")].map(x=>x.dataset.lightbox);
    lbIdx=Math.max(0,lbList.indexOf(el.dataset.lightbox)); showLb();
  });
}
bindLightbox();
$("#lightbox-close").onclick=()=>lb.hidden=true;
$("#lightbox-prev").onclick=()=>{lbIdx=(lbIdx-1+lbList.length)%lbList.length;showLb();};
$("#lightbox-next").onclick=()=>{lbIdx=(lbIdx+1)%lbList.length;showLb();};
addEventListener("keydown",e=>{
  if(e.key==="Escape"){lb.hidden=true;closeModal();}
  if(!lb.hidden&&e.key==="ArrowRight")$("#lightbox-next").click();
  if(!lb.hidden&&e.key==="ArrowLeft")$("#lightbox-prev").click();
});

// reveal replay both directions
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("in",e.isIntersecting)),{threshold:.12});
$$(".reveal").forEach(el=>io.observe(el));

// mode toggle
const support=$("#support");
function setMode(supportMode){
  $("#mode-design").classList.toggle("active",!supportMode);
  $("#mode-support").classList.toggle("active",supportMode);
  support.hidden=!supportMode;
  $("#hero-eyebrow").innerHTML=supportMode?'<span class="dot"></span> CUSTOMER SERVICE &amp; BPO EXPERIENCE':'<span class="dot"></span> UI/UX &amp; WEB DESIGNER';
  $("#hero-headline").innerHTML=supportMode?"Support that keeps<br>customers moving<span class=\"dot\"></span>":"I design websites, interfaces,<br>and materials people use<span class=\"dot\"></span>";
  $("#hero-sub").textContent=supportMode?"9 months BPO, August 2024 to May 2025. Teleperformance T-Mobile billing, technical support, and sales, then SupportZebra on Swyft Filings, tracking and filing business documents, CRM updates, payments, refunds, and follow-ups.":"I'm Waquin Garcia, a UI/UX and web designer based in the Philippines. I design and build the work myself, and it is live for clients in Canada, Singapore, and the Philippines.";
  $("#hero-cta-1").textContent=supportMode?"See my experience":"See the proof below";
  $("#hero-cta-1").href=supportMode?"#support":"#work";
  $("#hero-cta-2").textContent=supportMode?"About me":"Start with one email";
  $("#hero-cta-2").href=supportMode?"#about":"#contact";
  if(supportMode)support.scrollIntoView({behavior:reduced?"auto":"smooth"});
}
$("#mode-design").onclick=()=>setMode(false);
$("#mode-support").onclick=()=>setMode(true);

// dark and calm
$("#dark-toggle").onclick=e=>{
  const on=document.body.classList.toggle("dark");
  e.currentTarget.textContent=on?"☾":"☀";
  e.currentTarget.setAttribute("aria-label",on?"Switch to light mode":"Switch to dark mode");
};
function toggleCalm(){
  const on=document.body.classList.toggle("calm");
  $("#calm-toggle").setAttribute("aria-pressed",on);
}
$("#calm-toggle").onclick=toggleCalm;
$("#calm-footer").onclick=toggleCalm;

// scroll: progress, active nav, hero parallax, about photo
const sections=["work","projects","clients","about","contact"];
function onScroll(){
  const h=document.documentElement;
  const max=h.scrollHeight-innerHeight;
  $("#nav-progress-bar").style.width=(max>0?scrollY/max*100:0)+"%";
  let current="";
  sections.forEach(id=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.45)current=id;});
  $$(".nav-links a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+current));
  if(!reduced&&!document.body.classList.contains("calm")){
    const y=scrollY;
    $$(".tile").forEach(t=>{t.style.translate=`0 ${-y*t.dataset.depth/220}px`;});
  }
  const track=$(".about-track"), photo=$(".about-photo-wrap");
  if(track&&photo){
    const r=track.getBoundingClientRect();
    const total=track.offsetHeight-innerHeight;
    const p=Math.min(1,Math.max(0,-r.top/Math.max(total,1)));
    const ease=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
    const slot=$(".about-photo-slot"), stage=$(".about-stage");
    let sx=220,sy=190;
    if(slot&&stage){const sr=slot.getBoundingClientRect(),gr=stage.getBoundingClientRect();sx=sr.left-gr.left;sy=sr.top-gr.top;}
    const x=sx+(0-sx)*ease, y=sy+(0-sy)*ease;
    const scale=.42+.58*ease;
    photo.style.transform=`translate(${x}px,${y}px) scale(${scale})`;
    photo.style.opacity="1";
  }
}
addEventListener("scroll",onScroll,{passive:true});
onScroll();
})();
