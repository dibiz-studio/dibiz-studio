/* eslint-disable */
// Behaviour of the Content Production landing page (from the approved HTML preview):
// WhatsApp links, showreel player, brief wizard, reveal-on-scroll.
export function initContentLanding() {

{
const R=[{"id": "Dcy9cfFITzG", "brand": "Fuaark", "title": "Ads people actually want to watch", "kind": "Meta ad"}, {"id": "DcnvQCCSykT", "brand": "XYXX", "title": "How do you make someone stop scrolling?", "kind": "Meta ad"}, {"id": "DbQwijaq3pu", "brand": "Aayush Wellness", "title": "Herbal Paan Masala ad film", "kind": "Ad film"}, {"id": "DOiLOO4j9u5", "brand": "Signature", "title": "Meet the Tesla of Pants", "kind": "Product launch"}, {"id": "DASbjpBSCiK", "brand": "Munchilicious", "title": "My morning routine, with a creator", "kind": "Creator content"}, {"id": "Dcsa4nUI_0H", "brand": "Fuaark", "title": "Performance ads that don't feel like ads", "kind": "Meta ad"}, {"id": "DZpcx_nyxNf", "brand": "XYXX", "title": "Give her the gift of comfort", "kind": "Campaign film"}, {"id": "DWtyuXnikaI", "brand": "bloomastra", "title": "We asked people on the street", "kind": "Street interview"}, {"id": "DX65TP3xp0_", "brand": "XYXX", "title": "When the office turns into a set", "kind": "Meta ad"}, {"id": "DXWsx5uCtho", "brand": "bloomastra", "title": "Not all heroes wear capes", "kind": "Product launch"}, {"id": "Dc_hT0lIFKQ", "brand": "Aayush Wellness", "title": "A scroll-stopper for Shilajit", "kind": "Meta ad"}, {"id": "DVOMqYJCYcZ", "brand": "bloomastra", "title": "Still shy about intimate care?", "kind": "Creator conversation"}];
const wa=m=>"https://wa.me/918928186991?text="+encodeURIComponent(m);
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const nav=document.getElementById("nav");const onS=()=>nav.classList.toggle("on",scrollY>30);addEventListener("scroll",onS,{passive:true});onS();

/* lazy-play any muted preview while on screen */
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&!reduce){if(!v.src&&v.dataset.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()}),{threshold:.2});
document.querySelectorAll(".wall video,.fm video").forEach(v=>io.observe(v));

/* showreel player */
const pv=document.getElementById("pv"),list=document.getElementById("list");let cur=0,started=false;
const items=[...list.querySelectorAll(".it")];
function load(i,play){cur=i;const r=R[i];pv.src="/lp/growth/reels/"+r.id+".mp4";pv.poster="/lp/growth/reels/"+r.id+".jpg";
  document.getElementById("pk").textContent=r.kind;document.getElementById("pb").textContent=r.brand;document.getElementById("pt").textContent=r.title;
  document.getElementById("pw").href=wa("Hi Dibiz, I watched your "+r.brand+" ad ("+r.title+"). I'd like ads like this for my brand.");
  items.forEach(b=>b.setAttribute("aria-current",+b.dataset.i===i));if(play)pv.play().catch(()=>{})}
const vis=()=>items.filter(b=>!b.hidden).map(b=>+b.dataset.i);
const step=d=>{let l=vis();if(!l.includes(cur))l=R.map((_,k)=>k);load(l[(l.indexOf(cur)+d+l.length)%l.length],true)};
list.addEventListener("click",e=>{const b=e.target.closest(".it");if(b){load(+b.dataset.i,true);if(innerWidth<1100)pv.scrollIntoView({behavior:"smooth",block:"center"})}});
document.getElementById("pp").onclick=()=>step(-1);document.getElementById("pn").onclick=()=>step(1);
pv.addEventListener("ended",()=>step(1));
document.querySelectorAll(".cat").forEach(c=>c.addEventListener("click",()=>{document.querySelectorAll(".cat").forEach(x=>x.setAttribute("aria-pressed",x===c));items.forEach(b=>b.hidden=!(c.dataset.f==="all"||b.dataset.c===c.dataset.f));const f=vis()[0];if(f!==undefined)load(f,false)}));
load(0,false);
new IntersectionObserver(es=>{if(!es[0].isIntersecting)pv.pause()},{threshold:0}).observe(pv);

/* brief */
const st=[...document.querySelectorAll(".stp")],bars=[...document.querySelectorAll(".prog i")],nx=document.getElementById("nx"),bk=document.getElementById("bk"),err=document.getElementById("err");let s=0;
const nm=["c","v","w"],val=n=>(document.querySelector(`input[name=${n}]:checked`)||{}).value;
function show(i){s=i;st.forEach((x,k)=>x.classList.toggle("on",k===i));bars.forEach((b,k)=>b.classList.toggle("on",k<=i));bk.hidden=i===0;nx.textContent=i===3?"Send on WhatsApp →":"Next →";err.textContent=""}
document.querySelectorAll(".stp input[type=radio]").forEach(r=>r.addEventListener("change",()=>{if(s<3)setTimeout(()=>show(s+1),220)}));
bk.onclick=()=>show(s-1);
nx.onclick=()=>{
  if(s<3){if(!val(nm[s])){err.textContent="Please pick one option.";return}show(s+1);return}
  const n=document.getElementById("n").value.trim(),p=document.getElementById("ph").value.replace(/\D/g,""),b=document.getElementById("br").value.trim();
  if(!n){err.textContent="Please enter your name.";return}
  if(!/^[6-9]\d{9}$/.test(p)){err.textContent="Please enter a valid 10-digit WhatsApp number.";return}
  const msg=["Hi Dibiz, I'd like to plan a shoot.","Name: "+n,"WhatsApp: +91 "+p,b&&"Brand: "+b,"Content: "+val("c"),"Volume: "+val("v"),"Runs on: "+val("w")].filter(Boolean).join("\n");
  /* On the live site, save the lead (sheet / email / CRM) here before WhatsApp. */
  document.getElementById("wiz").style.display="none";const d=document.getElementById("done");d.classList.add("on");
  d.innerHTML=`<span class="ok">✓</span><h3>Thanks, ${n.replace(/[<>&]/g,"")}!</h3><p>Tap below to send your brief on WhatsApp. Our team will reply with ideas and a quote.</p><a class="c-btn b-wa" href="${wa(msg)}" target="_blank" rel="noopener"><svg width="20" height="20"><use href="#wa"/></svg>Send on WhatsApp</a>`;
};
document.getElementById("wiz").addEventListener("submit",e=>e.preventDefault());

/* reveal */
if(!reduce&&"IntersectionObserver" in window){document.querySelector(".lpc").classList.add("js");const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("shown");ro.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px"});document.querySelectorAll(".rv").forEach((el,i)=>{el.style.transitionDelay=(i%4)*80+"ms";ro.observe(el)})}
}

}
