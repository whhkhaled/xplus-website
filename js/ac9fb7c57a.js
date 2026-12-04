
{
const $=id=>document.getElementById(id);
document.querySelectorAll('.arr:not([data-t="pom"])').forEach(b=>b.addEventListener('click',()=>{const t=$(b.dataset.t);const c=t.firstElementChild;const step=c?c.getBoundingClientRect().width+16:t.clientWidth;t.scrollBy({left:step*+b.dataset.d,behavior:'smooth'});}));

// hidden carousel photos load only when the visitor reaches for that carousel
const ld1=i=>{if(i.dataset.srcset){i.srcset=i.dataset.srcset;i.removeAttribute('data-srcset');}if(i.dataset.src){i.src=i.dataset.src;i.removeAttribute('data-src');}};
const ldIn=el=>el&&el.querySelectorAll('img[data-src]').forEach(ld1);
document.querySelectorAll('img[data-src]').forEach(i=>{if(!i.closest('.gal,.mf')){i.loading='lazy';i.src=i.dataset.src;i.removeAttribute('data-src');}});
document.querySelectorAll('.gw,.mf').forEach(w=>{const f=()=>ldIn(w);w.addEventListener('pointerenter',f,{once:true});w.addEventListener('touchstart',f,{once:true,passive:true});w.addEventListener('focusin',f,{once:true});});
document.querySelectorAll('.ni.sub').forEach(n=>n.addEventListener('pointerenter',()=>ldIn(n),{once:true}));
document.querySelectorAll('.arr').forEach(b=>b.addEventListener('click',()=>{ldIn($(b.dataset.t));},{capture:true}));
// photo galleries (cards and projects of the month)
const swipe=(el,fn)=>{let x0=null,y0=0;el.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;},{passive:true});el.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){fn(dx<0?1:-1);el.dataset.sw=1;setTimeout(()=>delete el.dataset.sw,50);}});};
document.querySelectorAll('.gw').forEach(w=>{const g=w.querySelector('.gal'),d=[...w.querySelectorAll('.dts span')],n=d.length;let k=0;
 const go=i=>{k=(i+n)%n;g.style.transform=`translateX(${-100*k}%)`;d.forEach((s,j)=>s.classList.toggle('on',j===k));const im=g.children[k];if(im)ld1(im);};
 const a=w.closest('a');if(a&&n>1){a.setAttribute('aria-describedby','gwhint');a.addEventListener('keydown',e=>{if(e.target!==a)return;if(e.key==='ArrowRight'){e.preventDefault();ldIn(w);go(k+1);}else if(e.key==='ArrowLeft'){e.preventDefault();ldIn(w);go(k-1);}});}
 w.addEventListener('click',e=>{const t=e.target;let hit=true;if(t.matches('.dts span'))go(d.indexOf(t));else if(t.matches('.ga.n'))go(k+1);else if(t.matches('.ga.p'))go(k-1);else hit=false;if(hit||w.dataset.sw){e.preventDefault();e.stopPropagation();}});
 if(n>1)swipe(w,s=>go(k+s));else w.querySelectorAll('.ga,.dts').forEach(x=>x.remove());});
// projects of the month: looping slide, 0.3s like the reference
if($('pom')){const pom=$('pom'),t=pom.querySelector('.pom-t'),sl=[...t.children],n=sl.length;t.prepend(sl[n-1].cloneNode(true));t.append(sl[0].cloneNode(true));const all=[...t.children];all.forEach((c,i)=>{if(i===0||i===all.length-1){c.setAttribute('aria-hidden','true');c.inert=true;c.querySelectorAll('a,button,[tabindex]').forEach(e=>e.tabIndex=-1);}});let k=1,busy=false;
 // only the slide in view takes focus; the track never scrolls by focus (it moves by transform)
 const set=(a)=>{t.style.transition=a?'':'none';t.style.transform=`translateX(${-100*k}%)`;all.forEach((c,i)=>{c.inert=i!==k;});pom.scrollLeft=0;};set(false);
 pom.addEventListener('scroll',()=>{if(pom.scrollLeft)pom.scrollLeft=0;});
 const go=s=>{if(busy)return;busy=true;k+=s;set(true);setTimeout(()=>{if(k===0){k=n;set(false);}if(k===n+1){k=1;set(false);}busy=false;},330);};
 document.querySelectorAll('.arr[data-t="pom"]').forEach(b=>b.addEventListener('click',e=>{e.stopImmediatePropagation();go(+b.dataset.d);},true));
 let x0=null;pom.addEventListener('pointerdown',e=>{if(e.target.closest('.gw'))return;x0=e.clientX;});pom.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>50)go(dx<0?1:-1);});}
// rail dots follow the scroll position
document.querySelectorAll('.pgr').forEach(p=>{const r=p.previousElementSibling&&p.previousElementSibling.matches('.rail,.g3')?p.previousElementSibling:null;if(!r)return;const d=[...p.children];r.addEventListener('scroll',()=>{const c=r.firstElementChild;if(!c)return;const w=c.getBoundingClientRect().width+16;const i=Math.min(d.length-1,Math.round(r.scrollLeft/w));d.forEach((x,j)=>x.classList.toggle('on',j===i));},{passive:true});});
const hd=$('hd');const onS=()=>hd.classList.toggle('fix',scrollY>40);addEventListener('scroll',onS,{passive:true});onS();
const mb=$('mb'),msh=$('msh');const shut=()=>{if(!msh.classList.contains('on'))return;msh.classList.remove('on');document.body.classList.remove('msh-open');mb.setAttribute('aria-expanded','false');mb.focus();};
msh.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=[...msh.querySelectorAll('a[href],button')].filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}});
mb.addEventListener('click',()=>{msh.classList.add('on');document.body.classList.add('msh-open');mb.setAttribute('aria-expanded','true');[50,300].forEach(t=>setTimeout(()=>{if(msh.classList.contains('on')&&!msh.contains(document.activeElement))$('mshx').focus()},t));});
document.querySelectorAll('.ni.sub').forEach(n=>{const a=n.querySelector(':scope>a'),set=v=>a.setAttribute('aria-expanded',v);
 n.addEventListener('pointerenter',()=>{n.classList.remove('x');set('true')});n.addEventListener('pointerleave',()=>{if(!n.contains(document.activeElement)){n.classList.remove('x');set('false')}});
 n.addEventListener('focusin',()=>{if(!n.classList.contains('x'))set('true')});n.addEventListener('focusout',e=>{if(!n.contains(e.relatedTarget)){n.classList.remove('x');set('false')}});
 n.addEventListener('keydown',e=>{if(e.key==='Escape'&&!n.classList.contains('x')){e.stopPropagation();n.classList.add('x');set('false');a.focus();}});});
$('mshx').addEventListener('click',shut);addEventListener('keydown',e=>{if(e.key==='Escape')shut();});
msh.addEventListener('click',e=>{const h=e.target.closest('.mah');if(h){h.setAttribute('aria-expanded',String(h.parentElement.classList.toggle('on')));return;}if(e.target.closest('a'))shut();});
const svcGo=h=>{if(!/^#svc-[\w-]+$/.test(h||''))return false;const c=document.querySelector(h),r=$('sv');if(!c||!r)return false;$('services').scrollIntoView({behavior:'smooth'});r.scrollTo({left:c.getBoundingClientRect().left-r.getBoundingClientRect().left+r.scrollLeft,behavior:'smooth'});return true;};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#svc-"]');if(a&&svcGo(a.getAttribute('href'))){e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));}});
addEventListener('hashchange',()=>svcGo(location.hash));if(/^#svc-/.test(location.hash))addEventListener('load',()=>setTimeout(()=>svcGo(location.hash),60));
$('hsf')&&$('hsf').addEventListener('submit',e=>{e.preventDefault();const T={Apartment:'Apartments',Villa:'Villas',Townhouse:'Townhouses',Penthouse:'Penthouses'};const q=$('q').value.trim(),t=$('ptype').value,b=$('beds').value;const h=new URLSearchParams();if(q)h.set('q',q);if(T[t]||/s$/.test(t)&&t!=='Property type')h.set('type',T[t]||t);if(b&&b!=='Bedrooms')h.set('beds',b);const v=h.toString().replace(/\+/g,'%20');location.href='projects.html'+(v?'#'+v:'');});
document.querySelectorAll('.mfind').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const v=f.querySelector('input').value.trim();location.href='projects.html'+(v?'#'+f.dataset.k+'='+encodeURIComponent(v):'');}));

// feat pass: lead popup with context, WhatsApp handoff, lightbox, cookie banner, marquee, hero video
{const WA='971562000720',g=id=>document.getElementById(id);
const proj=()=>{const h=document.querySelector('.pjh h1,#pj h1,main h1');return (document.documentElement.dataset.s||/project\.html|residences/.test(location.pathname))&&h?h.textContent.trim():''};
const wal=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const hello=()=>{const p=proj();return p?`Hello, I am interested in ${p}. Please send me the details.`:'Hello, I would like advice on Dubai off-plan property.'};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="https://wa.me/"]');if(a&&!a.id&&!a.hasAttribute('data-keep')&&!/[?&]text=/.test(a.getAttribute('href')))a.href=wal(hello());},true);
// keep Tab inside an open dialog
const trap=c=>c.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=[...c.querySelectorAll('a[href],button,input,select,textarea,iframe,[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null&&!x.disabled);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&(document.activeElement===a||!c.contains(document.activeElement))){e.preventDefault();z.focus();}else if(!e.shiftKey&&(document.activeElement===z||!c.contains(document.activeElement))){e.preventDefault();a.focus();}});
const CTX={
 'check availability':['Consultation','Check Availability with Our Team','Leave your contact details, and we will confirm the current availability','Check Availability'],
 'download brochure':['Brochure','Get the Project Brochure','Leave your details and we will send the brochure to your WhatsApp','Get the Brochure'],
 'get all floor plans':['Floor Plans','Get All Floor Plans in One Click','Leave your details and we will send every floor plan, size and the current price list to your WhatsApp','Get Floor Plans'],
 'request payment breakdown':['Payment Plan','Request a Tailored Payment Breakdown for Any Unit','Submit your request to receive a detailed payment schedule for the unit you choose','Request Breakdown'],
 'request a private briefing':['Consultation','Get a Professional Property Consultation','Leave your details and our advisor will walk you through every detail','Request Consultation'],
 'ask your question':['Question','Speak to an Expert','Submit your question and our advisor will give you a detailed and confidential answer','Ask Your Question'],
 'sell':['Consultation','Speak to a Specialist','Leave your contact details and an advisor will get back to you','Discuss with Expert']};
const DEF=['Consultation','Get professional property guidance','Leave your details, and an advisor will help you choose the right property and walk you through the purchase','Send Request'];
const o=g('lmo'),m=o.querySelector('.xlm'),f=g('lmf');let cur=DEF,curT='',lmFrom=null;trap(o);
const open=(c,img,title)=>{if(!o.classList.contains('on'))lmFrom=document.activeElement;cur=c;curT=title||c[1];g('lmk').textContent=c[0];g('lmt').textContent=curT;g('lmd').textContent=c[2];g('lmbtn').textContent=c[3];
 const box=g('lmimg');box.innerHTML='';m.classList.toggle('wide',!!img);if(img){const i=new Image();i.src=img;i.alt=curT;box.appendChild(i);}
 f.hidden=false;g('lmok').hidden=true;g('lmerr').textContent='';o.classList.add('on');document.body.classList.add('lm-open');[60,300].forEach(t=>setTimeout(()=>{if(o.classList.contains('on')&&!o.contains(document.activeElement))f.querySelector('input[name=name]').focus({preventScroll:true})},t));};
const shut=()=>{if(!o.classList.contains('on'))return;o.classList.remove('on');if(!document.querySelector('#pmap.fs'))document.body.classList.remove('lm-open');if(lmFrom&&lmFrom.focus&&lmFrom!==document.body)lmFrom.focus({preventScroll:true});lmFrom=null;};
window.xpLead=open;
o.addEventListener('click',e=>{if(e.target===o||e.target.closest('.lm-x'))shut();});
addEventListener('keydown',e=>{if(e.key==='Escape'){shut();lbShut();}});
document.addEventListener('click',e=>{
 const fc=e.target.closest('.fpc');if(fc&&!e.target.closest('a[href^="https://wa.me/"]')){e.preventDefault();const im=fc.querySelector('.plan img');const h3=fc.querySelector('h3').textContent.trim(),ty=(fc.dataset.k||'').trim(),ft=ty&&!h3.toLowerCase().includes(ty.toLowerCase().replace(/(es|s)$/,''))?h3+' '+ty:h3;open(['Floor Plan',ft,'Leave your details and we will send the price and availability for this layout','Check Availability'],im&&im.src,ft);return;}
 const t=e.target.closest('a,button');if(!t||t.closest('.sn,#lmo,form'))return;
 const h=t.getAttribute('href')||'';const lead=t.hasAttribute('data-lead')||/(^|index\.html)#(consult|lead|lead-list)$/.test(h)||/sell/i.test(t.dataset.lead||'');
 if(!lead)return;if(t.closest('.flb'))return;e.preventDefault();const k=(t.dataset.lead||t.textContent).trim().toLowerCase();const c=CTX[k];open(c||DEF,null,!c&&t.dataset.lead?t.dataset.lead:null);});
const ph=v=>v.replace(/[^\d]/g,'');
const nph=(cc,v)=>{v=(v||'').trim();if(v.startsWith('+'))return '+'+ph(v);let d=ph(v);if(/^00/.test(d))return '+'+d.slice(2);const c=ph(cc);if(d.startsWith(c)&&d.length>c.length+7)d=d.slice(c.length);return cc+' '+d.replace(/^0+/,'');};
const okPh=(cc,v)=>{const l=ph(v||'').length,t=ph(nph(cc,v)).length;return l>=6&&t>=8&&t<=15;};
const send=(d,form,okBox)=>{const p=proj();const msg=['Hello Khaled, new request from the X Plus website.','Request: '+d.req,p?'Project: '+p:'','Name: '+d.name,'Phone: '+d.phone,d.email?'Email: '+d.email:'',d.ok?'Agrees to receive offers: yes':''].filter(Boolean).join('\n');const u=wal(msg);try{window.open(u,'_blank','noopener');}catch(_){}return u;};
f.addEventListener('submit',e=>{e.preventDefault();const n=f.name.value.trim(),pok=okPh(f.cc.value,f.phone.value),em=f.email.value.trim();f.name.classList.toggle('bad',!n);f.phone.classList.toggle('bad',!pok);f.email.classList.toggle('bad',!!em&&!/^\S+@\S+\.\S+$/.test(em));
 if(!n||!pok||(em&&!/^\S+@\S+\.\S+$/.test(em))){g('lmerr').textContent=!n?'Please enter your name.':!pok?'Please enter a valid phone number.':'Please check your email address.';return;}
 g('lmerr').textContent='';const u=send({req:curT,name:n,phone:nph(f.cc.value,f.phone.value),email:em,ok:f.ok.checked});g('lmwa').href=u;g('lmn').textContent=', '+n;f.hidden=true;g('lmok').hidden=false;});
// in-page forms use the same WhatsApp handoff
document.addEventListener('submit',e=>{const fm=e.target.closest&&e.target.closest('form.lead,#form');if(!fm)return;e.preventDefault();e.stopImmediatePropagation();e.stopPropagation();const q=s=>fm.querySelector(s);const n=(q('[autocomplete=name]')||{}).value||'';const tel=(q('input[type=tel]')||{}).value||'';const em=(q('input[type=email]')||{}).value||'';const ok=q('[role=status]');
 const pok=okPh('+971',tel),ti=q('input[type=tel]');ti&&ti.classList.toggle('bad',!pok);if(!n.trim()||!pok){ok.textContent=!n.trim()?'Please enter your name.':'Please enter a valid phone number.';ok.style.display='block';return;}
 const u=send({req:(fm.closest('section')&&fm.closest('section').querySelector('h2')||{}).textContent||'Consultation',name:n.trim(),phone:nph('+971',tel),email:em.trim(),ok:(q('input[type=checkbox]')||{}).checked});
 ok.textContent='Thank you, '+n.trim()+'. Your request is ready: ';{const a=document.createElement('a');a.setAttribute('data-keep','');a.href=u;a.target='_blank';a.rel='noopener';a.style.textDecoration='underline';a.textContent='send it on WhatsApp';ok.append(a,' and Khaled will reply directly.');}ok.style.display='block';},true);
// gallery popup: photos + videos, thumbnails, fade (as on the reference)
const lb=g('lbx'),st=g('lbxs'),th=g('lbxth'),tb=g('lbxtb');let ALLM=[],set=[],ix=0,mode='p';
const full=u=>/metropolitan\.realestate\/wp-content\/uploads\//.test(u)?u.replace(/-\d+x\d+(\.\w+)(\?.*)?$/,'$1'):u;
let lbTok=0;const lbShow=()=>{const it=set[ix];if(!it)return;const tok=++lbTok;g('lbxc').textContent=(ix+1)+' / '+set.length;
 if(it.v){st.innerHTML=`<iframe class="yt" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(it.v)}?autoplay=1&rel=0&playsinline=1" title="Project video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;}
 else{let im=st.querySelector('img');if(!im){st.innerHTML='<img loading="lazy" alt="" referrerpolicy="no-referrer">';im=st.querySelector('img');}
  im.classList.add('fd');const n=new Image();n.referrerPolicy='no-referrer';const sw=src=>{if(tok!==lbTok)return;im.src=src;im.alt=it.a||'';requestAnimationFrame(()=>im.classList.remove('fd'))};n.onload=()=>sw(n.src);n.onerror=()=>{if(n.src!==it.t){n.src=it.t}else sw(it.t)};n.src=it.f;}
 th.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k===ix));const tbn=th.children[ix];tbn&&tbn.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});};
const lbMode=m=>{mode=m;set=ALLM.filter(x=>m==='v'?x.v:!x.v);tb.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));
 th.innerHTML=set.map(x=>`<button type="button" aria-label="Show item"><img src="${x.t.replace(/"/g,'&quot;')}" alt="" loading="lazy" referrerpolicy="no-referrer">${x.v?'<i>&#9654;</i>':''}</button>`).join('');};
trap(lb);let lbFrom=null;const lbShut=()=>{if(!lb.classList.contains('on'))return;lb.classList.remove('on');if(!document.querySelector('#pmap.fs'))document.body.classList.remove('lm-open');st.innerHTML='';if(lbFrom&&lbFrom.focus)lbFrom.focus();lbFrom=null;};
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.rail2 .ph[tabindex]')){e.preventDefault();e.target.click();}});
document.addEventListener('click',e=>{const ph=e.target.closest('.rail2 .ph');if(!ph)return;e.preventDefault();lbFrom=ph;const r=ph.closest('.rail2');
 ALLM=[...r.querySelectorAll('.ph')].map(p=>{const im=p.querySelector('img');if(!im||im.style.visibility==='hidden')return null;const t=im.currentSrc||im.src||im.dataset.src||'';return t?{t,f:p.dataset.v?t:full(t),v:p.dataset.v||'',a:im.alt}:null}).filter(Boolean);
 const me=ALLM.find(x=>x.t===((ph.querySelector('img')||{}).currentSrc||(ph.querySelector('img')||{}).src||(ph.querySelector('img')||{}).dataset.src));
 const h=document.querySelector('h1');g('lbxt').textContent=h?h.textContent.trim():'';
 tb.hidden=!(ALLM.some(x=>x.v)&&ALLM.some(x=>!x.v));lbMode(me&&me.v?'v':'p');ix=Math.max(0,set.indexOf(me));lbShow();lb.classList.add('on');document.body.classList.add('lm-open');setTimeout(()=>{if(lb.classList.contains('on'))lb.querySelector('.lbx-x').focus({preventScroll:true})},50);});
tb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.m===mode)return;lbMode(b.dataset.m);ix=0;lbShow();});
th.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ix=[...th.children].indexOf(b);lbShow();});
lb.querySelector('.lbx-p').onclick=()=>{ix=(ix-1+set.length)%set.length;lbShow()};lb.querySelector('.lbx-n').onclick=()=>{ix=(ix+1)%set.length;lbShow()};lb.querySelector('.lbx-x').onclick=lbShut;
lb.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('lbx-m')||e.target===st)lbShut();});
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lbShut();if(e.key==='ArrowLeft')lb.querySelector('.lbx-p').click();if(e.key==='ArrowRight')lb.querySelector('.lbx-n').click();});
let sx=null;st.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});st.addEventListener('touchend',e=>{if(sx==null)return;const d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>40)(d<0?lb.querySelector('.lbx-n'):lb.querySelector('.lbx-p')).click();});
// cookie banner
const ckb=g('ckb');let seen=null;try{seen=+localStorage.getItem('xp_ck')}catch(_){}
if(!seen||Date.now()-seen>15552e6)setTimeout(()=>ckb.classList.add('on'),1500);
ckb.addEventListener('click',e=>{const b=e.target.closest('[data-ck]');if(!b)return;try{localStorage.setItem('xp_ck',String(Date.now()))}catch(_){}ckb.classList.remove('on');});
// developer marquee
const dv=document.querySelector('.dv');if(dv&&!matchMedia('(prefers-reduced-motion: reduce)').matches){dv.querySelectorAll('.dr').forEach(r=>{r.innerHTML+=r.innerHTML;r.querySelectorAll('a').forEach((a,i,all)=>{if(i>=all.length/2)a.setAttribute('aria-hidden','true'),a.tabIndex=-1;});});dv.classList.add('mq');
 const mb2=document.querySelector('.mqp');let off=false;try{off=localStorage.getItem('xp_motion')==='off'}catch(_){}
 if(mb2){const setP=p=>{mb2.setAttribute('aria-pressed',String(p));mb2.setAttribute('aria-label',p?'Play animation':'Pause animation');dv.classList.toggle('paused',p);const v=document.querySelector('.hero .ph video');if(v)p?v.pause():v.play().catch(()=>{});};mb2.hidden=false;setP(off);
  mb2.addEventListener('click',()=>{const p=mb2.getAttribute('aria-pressed')!=='true';setP(p);try{localStorage.setItem('xp_motion',p?'off':'on')}catch(_){}});}
 requestAnimationFrame(()=>dv.querySelectorAll('.dr').forEach(r=>r.style.setProperty('--d',Math.round(r.scrollWidth/2/(innerWidth<=991?35:50))+'s')));}
// hero video
const hv=document.querySelector('.hero .ph');const cn=navigator.connection||{};let moff=false;try{moff=localStorage.getItem('xp_motion')==='off'}catch(_){}if(hv&&!moff&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!cn.saveData&&!/(^|-)2g$/.test(cn.effectiveType||'')){const startVideo=()=>{const v=document.createElement('video');v.muted=true;v.loop=true;v.preload='auto';v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.poster='img/hero.webp';v.src=innerWidth<768?'img/hero-m.mp4':'img/hero.mp4';v.addEventListener('playing',()=>v.style.opacity=1);v.style.opacity=0;v.style.transition='opacity .6s';const sh=hv.querySelector('.shade');hv.insertBefore(v,sh);v.play().catch(()=>{});};const later=()=>setTimeout(()=>(window.requestIdleCallback||(f=>f()))(startVideo,{timeout:2000}),1000);document.readyState==='complete'?later():addEventListener('load',later,{once:true});}
}
}
