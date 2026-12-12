/* eslint-disable */
// Behaviour of the international landing page (/global): live clocks and time-zone tabs,
// enquiry form (opens WhatsApp), scroll progress, reveal-on-scroll, card spotlight, full-length site scrolls.
export function initGlobalLanding() {

(function(){
  var f=document.getElementById('enqForm'); if(!f) return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=null;
    f.querySelectorAll('[required]').forEach(function(el){var ok=el.type==='email'?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()):!!el.value.trim();el.setAttribute('aria-invalid',ok?'false':'true');if(!ok&&!bad)bad=el;});
    var note=document.getElementById('fnote');
    if(bad){note.textContent='Please fill in the highlighted fields.';note.className='fnote err';bad.focus();return}
    var d=new FormData(f);
    var msg='Hi Dibiz, I would like a project estimate.%0A%0AName: '+encodeURIComponent(d.get('name'))+'%0AEmail: '+encodeURIComponent(d.get('email'))+'%0AWebsite: '+encodeURIComponent(d.get('website')||'-')+'%0AProject: '+encodeURIComponent(d.get('type'))+'%0ABudget: '+encodeURIComponent(d.get('budget'))+'%0ATarget date: '+encodeURIComponent(d.get('date')||'-');
    note.className='fnote';note.textContent='Opening WhatsApp with your details filled in…';
    try{if(window.gtag)window.gtag('event','generate_lead',{method:'whatsapp',cta_text:'Enquiry form',cta_location:'global-form',page_path:location.pathname})}catch(_){}
    window.open('https://wa.me/918928186991?text='+msg,'_blank','noopener');
  });
})();

(function(){
  var you=document.querySelector('.side.you'); if(!you) return;
  function parts(tz){try{var p=new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());var h=+p.find(function(x){return x.type==='hour'}).value,m=+p.find(function(x){return x.type==='minute'}).value;return{h:h%24,m:m}}catch(e){return{h:0,m:0}}}
  function pad(n){return(n<10?'0':'')+n}
  function phase(h){return h>=7&&h<9?'dawn':h>=9&&h<18?'day':h>=18&&h<21?'dusk':'night'}
  function stateText(h){return h>=9&&h<18?'Your workday. A good time to talk to us':h>=7&&h<9?'Morning. New work is in your inbox':h>=18&&h<23?'Evening. Brief us before you log off':"You're asleep. We're building"}
  var city='America/New_York';
  function render(){
    var y=parts(city),b=parts('Asia/Kolkata');
    document.getElementById('yTime').textContent=pad(y.h)+':'+pad(y.m);
    you.dataset.phase=phase(y.h);
    document.getElementById('yState').textContent=stateText(y.h);
    var d=Math.abs(((b.h*60+b.m)-(y.h*60+y.m)+1440)%1440);if(d>720)d=1440-d;
    document.getElementById('gap').textContent=Math.floor(d/60)+(d%60?':'+pad(d%60):'')+(d%60?'':' hrs');
    document.getElementById('sState').textContent=(b.h>=10&&b.h<21)?'Team online':'Starts work at 10:00';
  }
  you.querySelectorAll('.tg button').forEach(function(btn){btn.addEventListener('click',function(){
    city=btn.dataset.city;document.getElementById('yCode').textContent=btn.dataset.code;
    you.querySelectorAll('.tg button').forEach(function(x){x.setAttribute('aria-selected',x===btn?'true':'false')});render();})});
  try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';var t=null;
    if(/^Europe\/(London|Dublin)/.test(tz))t='Europe/London';
    else if(/^Asia\/(Dubai|Muscat|Qatar|Bahrain|Kuwait|Riyadh)/.test(tz))t='Asia/Dubai';
    else if(/^America\/(Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns)/.test(tz))t='America/Toronto';
    if(t)you.querySelector('[data-city="'+t+'"]').click()}catch(e){}
  render();setInterval(render,20000);
})();

(function(){
  function f(tz,o){try{return new Intl.DateTimeFormat('en-GB',Object.assign({timeZone:tz},o)).format(new Date())}catch(e){return ''}}
  function hr(tz){var h=+f(tz,{hour:'numeric',hour12:false});return isNaN(h)?-1:h}
  function on(tz){var h=hr(tz);return h>=9&&h<18}
  function tick(){
    document.querySelectorAll('[data-tz]').forEach(function(el){el.textContent=f(el.dataset.tz,{hour:'2-digit',minute:'2-digit',hour12:false})||'--:--'});
    document.querySelectorAll('[data-st]').forEach(function(el){el.textContent=on(el.dataset.st)?'In working hours':'After hours'});document.querySelectorAll('[data-dot]').forEach(function(el){el.className=on(el.dataset.dot)?'':'off'});
    document.querySelectorAll('[data-live]').forEach(function(el){var o=on(el.dataset.live);el.textContent=(f(el.dataset.live,{hour:'2-digit',minute:'2-digit',hour12:false})||'')+(o?' · working':' · after hours');el.className='live'+(o?'':' off')});
  }
  tick();setInterval(tick,30000);
  var els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e,i){e.style.transitionDelay=(i%4)*80+'ms';io.observe(e)});
})();


(function(){
  var bar=document.getElementById('sprog');
  function sp(){var h=document.documentElement;var m=h.scrollHeight-h.clientHeight;bar.style.width=(m>0?h.scrollTop/m*100:0)+'%'}
  addEventListener('scroll',sp,{passive:true});sp();
  document.querySelectorAll('.case,.fact,.cad').forEach(function(e){e.classList.add('spot')});
  document.querySelectorAll('.spot').forEach(function(e){e.addEventListener('pointermove',function(ev){var r=e.getBoundingClientRect();e.style.setProperty('--mx',(ev.clientX-r.left)+'px');e.style.setProperty('--my',(ev.clientY-r.top)+'px')})});
})();


(function(){
  function setup(img){var f=img.parentElement;function go(){var d=img.offsetHeight-f.clientHeight;if(d<=4){img.classList.remove('pan');return}
    img.style.setProperty('--dist',d+'px');img.style.setProperty('--dur',Math.max(10,Math.min(32,d/55))+'s');img.classList.add('pan')}
    if(img.complete&&img.naturalHeight)go();else img.addEventListener('load',go);addEventListener('resize',go)}
  document.querySelectorAll('.scroll img').forEach(setup);
})();

}
