(function(){
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

// loader failsafe
const loader=$("#loader");
const hideLoader=()=>loader.classList.add("done");
addEventListener("load",()=>setTimeout(hideLoader,250));
setTimeout(hideLoader,1800);

// hero ring tiles
const spots=[
 [3,6,17,26,-5],[79,5,18,27,4],[2,38,15,24,3],[83,36,15,25,-4],
 [6,70,17,24,4],[77,69,18,25,-3],[24,3,13,19,-3],[63,3,13,19,3],
 [22,76,14,20,3],[64,76,14,20,-3],[14,22,11,17,5],[75,20,11,17,-5]
];
const tilesEl=$("#hero-tiles");
(window.HERO_TILES||[]).slice(0,12).forEach((src,i)=>{
  const s=spots[i], d=document.createElement("div");
  d.className="tile"; d.dataset.depth=(i%3+1)*7;
  d.style.cssText=`left:${s[0]}%;top:${s[1]}%;width:${s[2]}%;height:${s[3]}%;transform:rotate(${s[4]}deg)`;
  d.innerHTML=`<img src="${src}" alt="" loading="${i<4?"eager":"lazy"}">`;
  tilesEl.appendChild(d);
});

// clients + proof rail
const CLIENTS=[
 ["Oroquieta City Water District","assets/images/clients/ocwd.webp",""],
 ["Ardie's Movers","assets/images/clients/ardies.webp","Past client"],
 ["Property Inspection Network","assets/images/clients/pin.webp","Past client"],
 ["Ottawa Piano Mover","assets/images/clients/ottawa.webp",""],
 ["kozi.sg","assets/images/clients/kozi.webp",""],
 ["PropertyA-Z","assets/images/clients/propertyaz.webp",""],
 ["The Red Dot",null,""],
 ["STEMCELLE","assets/images/clients/stemcelle.svg",""]
];
$("#client-list").innerHTML=CLIENTS.map(c=>`<li>${c[1]?`<img src="${c[1]}" alt="">`:""}<span>${c[0]}${c[2]?`<small>${c[2]}</small>`:""}</span></li>`).join("");
const railItems=CLIENTS.map(c=>`<span class="rail-item">${c[1]?`<img src="${c[1]}" alt="">`:""}${c[0]}</span>`).join("");
$("#rail-track").innerHTML=railItems+railItems;

// featured work
const WORK=[
 ["PropertyA-Z","assets/images/work/propertyaz.webp","Live Singapore property platform, 1,326 listings.","Thinking: listings first, clear cards, and trust signals where buyers decide.","https://propertya-z.com.sg/"],
 ["OCWD HR System","assets/images/work/hr-system.webp","In daily use for 84 employees.","Thinking: one calm place for records, leave, attendance, documents, and IDs.",""],
 ["ocwd.gov.ph","assets/images/work/ocwd-site.webp","Redesigned water district website, live now.","Thinking: replace a broken site with clear services and one direct application action.","https://ocwd.gov.ph/"],
 ["STEMCELLE","assets/images/work/stemcelle.webp","Redesign preview, not yet live on the public domain.","Thinking: premium calm, pearl and lavender, with product clarity kept simple.",""],
 ["Ardie's Movers","assets/images/work/ardies.webp","Past client website and materials.","Thinking: friendly moving brand with fast quote paths and clear service areas.",""]
];
$("#work-list").innerHTML=WORK.map(w=>`
 <article class="work-card reveal">
  <button class="work-media" type="button" data-lightbox="${w[1]}" aria-label="View ${w[0]} image"><img src="${w[1]}" alt="${w[0]}" loading="lazy"></button>
  <div><h3>${w[0]}</h3><p>${w[2]}</p><p class="thinking">${w[3]}</p>${w[4]?`<a href="${w[4]}" target="_blank" rel="noopener">Visit live site</a>`:""}</div>
 </article>`).join("");

// projects + filters
const projects=window.PROJECTS||[], cats=["All",...(window.CATEGORIES||[])];
let activeCat="All";
function renderFilters(){
  $("#filters").innerHTML=cats.map(c=>`<button type="button" class="${c===activeCat?"active":""}" data-cat="${c}">${c}</button>`).join("");
  $$("#filters button").forEach(b=>b.onclick=()=>{activeCat=b.dataset.cat;renderFilters();renderProjects();});
}
function renderProjects(){
  const list=projects.filter(p=>activeCat==="All"||p.categories.includes(activeCat));
  $("#project-grid").innerHTML=list.map(p=>`
   <button class="project-card" type="button" data-slug="${p.slug}">
    <img src="${p.images[0]}" alt="${p.title}" loading="lazy">
    <span class="pc-body"><h3>${p.title}</h3><p>${p.categories.join(", ")}</p></span>
   </button>`).join("");
  $$(".project-card").forEach(c=>c.onclick=()=>openProject(c.dataset.slug));
}
renderFilters(); renderProjects();

// project modal
const modal=$("#project-modal");
function openProject(slug){
  const p=projects.find(x=>x.slug===slug); if(!p)return;
  $("#modal-title").textContent=p.title;
  $("#modal-cats").textContent=p.categories.join(", ");
  $("#modal-desc").textContent=p.description||"";
  $("#modal-images").innerHTML=p.images.map(src=>`<img src="${src}" alt="${p.title}" loading="lazy" data-lightbox="${src}">`).join("");
  modal.hidden=false; document.body.style.overflow="hidden";
  bindLightbox();
}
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
  $("#hero-headline").textContent=supportMode?"Customer support with design sense.":"I design websites, interfaces, and materials people use.";
  $("#hero-sub").textContent=supportMode?"9 months BPO, August 2024 to May 2025. Teleperformance T-Mobile billing, tech support, and sales, then SupportZebra on Swyft Filings.":"UI/UX and graphic designer with shipped work across government, Singapore, and Canada. Google UX Design Certificate, completed November 25, 2026.";
  if(supportMode)support.scrollIntoView({behavior:reduced?"auto":"smooth"});
}
$("#mode-design").onclick=()=>setMode(false);
$("#mode-support").onclick=()=>setMode(true);

// calm mode
$("#calm-toggle").onclick=e=>{
  const on=document.body.classList.toggle("calm");
  e.currentTarget.setAttribute("aria-pressed",on);
};

// scroll: progress, active nav, hero parallax, about photo
const sections=["work","about","process","projects","contact"];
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
  // about photo: grows and settles above headline, reverse on scroll up
  const track=$(".about-track"), photo=$(".about-photo-wrap");
  if(track&&photo){
    const r=track.getBoundingClientRect();
    const total=track.offsetHeight-innerHeight;
    const p=Math.min(1,Math.max(0,-r.top/Math.max(total,1)));
    const scale=.55+.45*p;
    const x=innerWidth<700?0:(1-p)*180;
    const y=(1-p)*120;
    photo.style.transform=`translate(${x}px,${y}px) scale(${scale})`;
    photo.style.opacity=String(.35+.65*p);
  }
}
addEventListener("scroll",onScroll,{passive:true});
onScroll();
})();
