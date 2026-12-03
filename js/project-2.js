
{
const MR='https://metropolitan.realestate/wp-content/uploads/';
const R=p=>!p?'':(/^(img\/|data:|https?:)/.test(p)?p:MR+p);
const YT=p=>{const m=(p||'').match(/img\.youtube\.com\/vi\/([\w-]{6,})\//);return m?m[1]:''};
const SC={};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COV={},CL={};
const cov=async c=>{if(c==null||CL[c])return CL[c];CL[c]=fetch('data/c/'+c+'.json').then(r=>r.ok?r.json():{}).then(j=>{Object.assign(COV,j);return j}).catch(()=>({}));return CL[c]};
window.__imgErr=img=>{const s=img.dataset.s;if(s&&!COV[s]&&SC[s]!=null&&!CL[SC[s]]&&!img.dataset.w){img.dataset.w=1;cov(SC[s]).then(()=>__imgErr(img));return}const f=s&&COV[s];
 const sl=img.closest('.rail2>.ph');if(sl){const r=sl.parentElement;if(r.children.length>1||!f){sl.remove();const pg=r.parentElement.querySelector('.pgr');if(pg&&pg.lastElementChild&&pg.children.length>r.children.length)pg.lastElementChild.remove();if(!r.children.length)r.closest('section').remove();return}}
 const pl=img.closest('.plan');if(pl){pl.innerHTML='<div>Floor plan on request</div>';return}
 const gi=img.closest('.gal');if(gi&&gi.children.length>1&&img!==gi.firstElementChild){const w=gi.closest('.gw');const k=[...gi.children].indexOf(img);img.remove();const d=w.querySelectorAll('.dts span');d[k]&&d[k].remove();if(gi.children.length<2)w.querySelectorAll('.ga,.dts').forEach(x=>x.remove());return}
 if(f&&img.src!==f&&!img.dataset.f){img.dataset.f=1;img.src=f;return}img.style.visibility='hidden';img.closest('.ph')&&img.closest('.ph').classList.add('miss')};
const IMG=(p,s,alt,lazy)=>`<img ${lazy==='d'?'data-src':'src'}="${E(R(p))}" data-s="${E(s)}" alt="${E(alt)}" referrerpolicy="no-referrer" decoding="async"${lazy?' loading="lazy"':''}>`;
document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&!t.closest('.lbx')){if(t.dataset.s!=null)__imgErr(t);else if(t.closest('.am'))t.style.visibility='hidden';}},true);
const U=x=>x.href||(x.u?x.u+'/':'project.html#'+x.s);
const PR=p=>{p=(p||'').trim();if(!p)return 'On request';if(/request/i.test(p))return 'On request';return p.replace(/^From\s*/i,'From AED ').replace(/AED\s*AED/,'AED')};
const card=x=>{const im=(x.i&&x.i.length?x.i:['']).slice(0,5);const d=im.map((_,k)=>`<span${k?'':' class="on"'}></span>`).join('');
 return `<a class="pc" href="${E(U(x))}"><div class="ph gw">${x.b&&x.b.length?`<span class="badge">${E(x.b[0])}</span>`:''}<div class="gal">${im.map((p,k)=>IMG(p,x.s,x.n,k>0?'d':false)).join('')}</div><div class="dts">${d}</div><span class="ga p" aria-label="Previous photo"></span><span class="ga n" aria-label="Next photo"></span></div><div class="in"><h3>${E(x.n)}</h3><span class="loc">${E(x.l)}</span><div class="tags">${(x.t||[]).map(t=>`<span class="pill">${E(t)}</span>`).join('')}</div><span class="fr">${E(PR(x.p))}</span></div><div class="ft">${x.d?`<span>${E(x.d)}</span>`:''}${x.h?`<span>${E(x.h)}</span>`:''}</div></a>`};
const wire=root=>{root.querySelectorAll('.gw').forEach(w=>{const g=w.querySelector('.gal'),d=[...w.querySelectorAll('.dts span')],n=d.length;let k=0;
 const go=i=>{k=(i+n)%n;g.style.transform=`translateX(${-100*k}%)`;d.forEach((s,j)=>s.classList.toggle('on',j===k));const im=g.children[k];if(im&&im.dataset.src){im.src=im.dataset.src;im.removeAttribute('data-src')}};
 w.addEventListener('click',e=>{const t=e.target;let hit=true;if(t.matches('.dts span'))go(d.indexOf(t));else if(t.matches('.ga.n'))go(k+1);else if(t.matches('.ga.p'))go(k-1);else hit=false;if(hit){e.preventDefault();e.stopPropagation();}});
 const pre=()=>{const im=g.children[1];if(im&&im.dataset.src){im.src=im.dataset.src;im.removeAttribute('data-src')}};w.addEventListener('pointerenter',pre,{once:true});w.addEventListener('touchstart',pre,{once:true,passive:true});
 if(n<2)w.querySelectorAll('.ga,.dts').forEach(x=>x.remove());});};
const OURS=[
 {s:'bugatti-residences',href:'bugatti-residences.html',n:'Bugatti Residences by Binghatti',l:'Business Bay, Dubai',t:['Apartments','Penthouses'],p:'On request',d:'Binghatti',h:'',b:[],i:['img/bugatti.jpg','img/bug-2.jpg','img/bug-4.jpg','img/bug-3.jpg']},
 {s:'x-vision-iconic',href:'index.html#latest-projects',n:'Vision Iconic Tower',l:'Meydan, Dubai',t:['Apartments','Duplexes'],p:'On request',d:'Binghatti',h:'Q3 2028',b:[],i:['img/mbp-towers-night.jpg','img/mb-2.jpg','img/mb-4.jpg']},
 {s:'x-aquarise',href:'index.html#latest-projects',n:'Binghatti Aquarise',l:'Business Bay, Dubai',t:['Apartments'],p:'On request',d:'Binghatti',h:'',b:[],i:['img/aquarise-pool.jpg','img/aq-3.jpg','img/aq-4.jpg']},
 {s:'x-skyrise',href:'index.html#latest-projects',n:'Binghatti Skyrise',l:'Business Bay, Dubai',t:['Apartments'],p:'On request',d:'Binghatti',h:'',b:[],i:['img/skyrise.jpg','img/skyrise-street.jpg']},
 {s:'x-binghatti-city',href:'index.html#latest-projects',n:'Binghatti City, Meydan',l:'Meydan, Dubai',t:['Apartments'],p:'On request',d:'Binghatti',h:'',b:[],i:['img/mbp-iconic.jpg','img/mbp-park.jpg','img/mbp-aerial.jpg']}];
let LP=null;const loadList=()=>LP||(LP=fetch('data/list.json').then(r=>r.json()).then(a=>{a.forEach(x=>{if(x.c!=null)SC[x.s]=x.c});return OURS.concat(a.filter(x=>!/bugatti residences/i.test(x.n)))}));

{const $=id=>document.getElementById(id);const main=$('pj');
const AMI={};
const dl='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>';
const ppic=['<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>','<path d="M4 21V9l8-6 8 6v12M9 21v-6h6v6"/>','<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>'];
const dots=n=>Array.from({length:n},(_,k)=>`<i${k?'':' class="on"'}></i>`).join('');
const render=(x,D,LS)=>{const s=x.s;const hv=Object.fromEntries(D.hv||[]);const kv=D.kv||[];const loc=x.l||D.loc||'';const dev=x.d||'';const short=(D.crumbs||[]).slice(-1)[0]||x.n;
 document.title=`${D.h1||x.n} | X Plus Properties`;const md=document.querySelector('meta[name=description]');md&&md.setAttribute('content',(D.desc||'').slice(0,155));
 const gal=(D.gal&&D.gal.length?D.gal:x.i)||[];const PH=gal.filter(g=>!YT(g)).concat(x.i||[]);const fp=D.fp||[];const pp=D.pp;const kp=D.kp||[];const am=(D.am||[]).filter(a=>a[1]);const faq=D.faq||[];
 const same=LS.filter(y=>y.s!==s&&y.l===x.l).slice(0,3);const byDev=LS.filter(y=>y.s!==s&&y.d&&y.d===dev).slice(0,3);
 const crumbs=['<a href="index.html">Home</a>'].concat((D.crumbs||[]).slice(1,-1).map(c=>`<a href="projects.html">${E(c)}</a>`)).concat([`<span>${E(short)}</span>`]).join('<i>›</i>');
 const kvh=kv.map(([k,v])=>`<div><span>${E(k)}</span><b>${k==='Location'?`<a href="#location">${E(v)}</a>`:k==='Developer'?`<a href="projects.html">${E(v)}</a>`:E(v||'On request')}</b></div>`).join('');
 const tabs=(D.fpf&&D.fpf.length?D.fpf:['All']);
 main.innerHTML=`
<section class="pjh" id="top">${IMG(D.bg||PH[0],s,D.h1||x.n).replace('<img ','<img fetchpriority="high" ')}
 <div class="glass"><div><span class="loc">${E(D.loc||loc)}</span><h1>${E(D.h1||x.n)}</h1><p>${E(D.desc||'')}</p></div>
 <div class="kv2"><div class="row">${(D.hv&&D.hv.length?D.hv:[['Launch Price',PR(x.p)],['Handover',x.h||'On request']]).map(([k,v])=>`<div><small>${E(k)}</small><b>${E(k==='Launch Price'&&v&&!/AED|request/i.test(v)?'AED '+v:(v||'On request'))}</b></div>`).join('')}</div><a class="btn" href="#lead">Check Availability</a></div></div>
</section>
<section class="ov pj-sec" id="overview"><div class="ctn"><nav class="crumbs" aria-label="Breadcrumb">${crumbs}</nav>
 <div class="g"><div><h2>Project Overview</h2><div class="tx">${(D.ovx||[]).map(p=>`<p>${E(p)}</p>`).join('')||`<p>${E(D.desc||'')}</p>`}</div><a class="btn" href="#lead">${dl}Download brochure</a></div><div class="kvl">${kvh}</div></div></div></section>
${gal.length?`<section class="sec pg pj-sec" id="gallery"><div class="ctn"><div class="sh"><h2>Gallery</h2><div class="r"><button class="arr" data-t="pgr2" data-d="-1" aria-label="Previous">‹</button><button class="arr" data-t="pgr2" data-d="1" aria-label="Next">›</button></div></div>
 <div class="rail2" id="pgr2">${gal.map((g,k)=>{const v=YT(g);return v?`<div class="ph" data-v="${E(v)}">${IMG(g,s,(D.h1||x.n)+', video',k>1)}<button type="button" class="play"><svg width="20" height="20" viewBox="0 0 20 20"><path d="M5 16.2V3.7L15.8 10z" fill="currentColor"/></svg>Play video</button></div>`:`<div class="ph">${IMG(g,s,(D.h1||x.n)+', photo '+(k+1),k>1)}</div>`}).join('')}</div><div class="pgr">${dots(Math.min(gal.length,12))}</div></div></section>`:''}
${fp.length?`<section class="sec fp pj-sec" id="floor-plans"><div class="ctn"><div class="sh"><h2>Floor Plans</h2><div class="r"><div class="tabs2" id="fpt">${tabs.map((t,k)=>`<button${k?'':' class="on"'}>${E(t)}</button>`).join('')}</div><button class="arr" data-t="fpr" data-d="-1" aria-label="Previous">‹</button><button class="arr" data-t="fpr" data-d="1" aria-label="Next">›</button></div></div>
 <div class="fpr" id="fpr">${fp.map(f=>`<div class="fpc" data-k="${E(f.k)}"><h3>${E(f.t)}</h3>${f.k?`<span class="pill">${E(f.k)}</span>`:''}<div class="plan">${f.i?IMG(f.i,s,f.t+' floor plan',true):'<div>Floor plan on request</div>'}</div><div class="st3">${(f.s||[]).map(([a,b])=>`<div><small>${E(a)}</small><b>${E(b||'On request')}</b></div>`).join('')}</div><a class="btn" href="#lead">Check Availability</a></div>`).join('')}</div><div class="pgr">${dots(Math.min(fp.length,10))}</div></div></section>
<section class="bn"><div class="ctn"><div><h2>View All Floor Plans in One Click</h2><p>Get the floor plans, sizes and the current price list for every unit type, sent to your WhatsApp.</p><a class="btn" href="#lead">${dl}Get All Floor Plans</a></div><div class="ph">${IMG(PH[1]||PH[0],s,'',true)}</div></div></section>`:''}
${pp&&pp.rows&&pp.rows.length?`<section class="sec pp pj-sec" id="payment-plan"><div class="ctn"><div class="g"><div class="l"><h2>Payment Plan</h2><p>${E(pp.x||'')}</p></div>
 <div><div class="tb">${(pp.tabs.length?pp.tabs:['Payment plan']).map(t=>`<span>${E(t)}</span>`).join('')}</div>${pp.rows.map((r,k)=>`<div class="pr"><div class="a"><span class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${ppic[Math.min(k,2)]}</svg></span><b>${E(r[0])}</b></div><div class="v"><b>${E(r[1])}</b><small>Payment</small></div></div>`).join('')}<a class="btn" href="#lead">Request Payment Breakdown</a></div></div></div></section>`:''}
${kp.length?`<section class="sec kp pj-sec" id="key-points"><div class="ctn"><div class="sh"><h2>Key points</h2></div><div class="g">${kp.map(k=>`<div><div class="ph">${IMG(k.i,s,k.t,true)}</div><h3>${E(k.t)}</h3><p>${E(k.x)}</p></div>`).join('')}</div></div></section>`:''}
${am.length?`<section class="sec am pj-sec" id="amenities"><div class="ctn"><div class="g"><div class="l"><h2>Amenities</h2><p>${E(D.amx||'')}</p></div><div><ul class="more-hidden" id="aml">${am.map(a=>`<li>${a[0]?`<img src="${E(R(a[0]))}" alt="" referrerpolicy="no-referrer" loading="lazy">`:''}${E(a[1])}</li>`).join('')}</ul>${am.length>8?`<button class="more" id="amm">Show all amenities</button>`:''}</div></div></div></section>`:''}
<section class="lf"><div class="ctn"><div><h2>Get professional property guidance</h2><p>Leave your details, and an advisor will help you choose the right unit and walk you through the purchase.</p><form class="lead"><input type="text" placeholder="Your name" autocomplete="name" required><input type="tel" placeholder="+971 50 123 4567" autocomplete="tel" required aria-label="Phone"><button class="btn" type="submit">Get Consultation</button><div role="status"></div></form></div><div class="ph"><img src="img/living-night.jpg" alt=""></div></div></section>
${D.lo?`<section class="sec lo pj-sec" id="location"><div class="ctn"><div class="sh"><h2>Location</h2><a class="lk" href="https://www.google.com/maps/search/?api=1&query=${D.lo.lat?D.lo.lat+','+D.lo.lng:encodeURIComponent(x.n+' '+loc)}" target="_blank" rel="noopener">Explore the Area ›</a></div>
 <div class="g"><div><h3>${E(D.lo.h||loc)}</h3><p>${E(D.lo.x||'')}</p></div><div class="map" id="pmap"></div></div></div></section>`:''}
<section class="bn bn2"><div class="ctn"><div><h2><em>Explore</em> all future developments around this property</h2><p>See what is planned nearby so you can judge the area before you buy.</p><a class="btn" href="#lead">Request a Private Briefing</a></div><div class="ph">${IMG(PH[2]||PH[0],s,'',true)}</div></div></section>
${same.length?`<section class="sec top-al"><div class="ctn"><div class="sh"><h2>Other Projects in ${E((loc.split(',')[0]||'').trim())}</h2></div><div class="g3">${same.map(card).join('')}</div></div></section>`:''}
${byDev.length?`<section class="sec top-al"><div class="ctn"><div class="sh"><h2>Other Projects by ${E(dev)}</h2><a class="btn t s" href="projects.html">See all projects</a></div><div class="g3">${byDev.map(card).join('')}</div></div></section>`:''}
${faq.length?`<section class="sec fq"><div class="ctn"><div class="sh"><h2>FAQ</h2><a class="btn s" href="#lead">Ask Your Question</a></div>${faq.map((f,k)=>`<details${k?'':' open'}><summary>${E(f[0])}</summary><p>${E(f[1])}</p></details>`).join('')}</div></section>`:''}
`;
 $('ftn').textContent=D.h1?short:x.n;$('ftx').textContent=(D.ftx||[]).join(' ')||D.desc||'';const ci=$('cfi');ci.innerHTML=IMG(PH[0],s,'',true);
 wire(main);
 main.querySelectorAll('.arr').forEach(b=>b.addEventListener('click',()=>{const t=$(b.dataset.t);const c=t.firstElementChild;t.scrollBy({left:(c?c.getBoundingClientRect().width+16:t.clientWidth)*+b.dataset.d,behavior:'smooth'});}));
 const ft=$('fpt');ft&&ft.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ft.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));const f=b.textContent;main.querySelectorAll('#fpr .fpc').forEach(c=>c.hidden=!(f==='All'||c.dataset.k===f));});
 const amm=$('amm');amm&&amm.addEventListener('click',()=>{const u=$('aml');const o=u.classList.toggle('more-hidden');amm.textContent=o?'Show all amenities':'Show fewer amenities';});
 const sn=$('sn');sn.innerHTML=[['overview','Overview'],['gallery','Gallery'],['floor-plans','Floor Plans'],['payment-plan','Payment Plan'],['key-points','Key points'],['amenities','Amenities'],['location','Location']].filter(([i])=>$(i)).map(([i,t])=>`<a href="#${i}">${t}</a>`).join('');
 main.querySelectorAll('form.lead').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const ok=f.querySelector('[role=status]');ok.textContent='Thank you. Design preview only: once the site is live, this request goes straight to our team.';ok.style.display='block';}));
 if(D.lo&&D.lo.lat&&window.L){const m=L.map('pmap',{scrollWheelZoom:false}).setView([+D.lo.lat,+D.lo.lng],13);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap',maxZoom:19}).addTo(m);L.marker([+D.lo.lat,+D.lo.lng],{icon:L.divIcon({className:'',html:'<div class="mk"></div>',iconSize:[12,12]})}).addTo(m);
  const la=+D.lo.lat,ln=+D.lo.lng,km=(a,b)=>{const r=Math.PI/180,d1=(b[0]-a[0])*r,d2=(b[1]-a[1])*r,h=Math.sin(d1/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(d2/2)**2;return 12742*Math.asin(Math.sqrt(h))};
  const near=(typeof LS!=='undefined'?LS:[]).filter(y=>y.ll&&y.s!==x.s).map(y=>[km([la,ln],y.ll),y]).filter(([d])=>d<=4).sort((a,b)=>a[0]-b[0]).slice(0,40);
  near.forEach(([d,y])=>L.marker(y.ll,{icon:L.divIcon({className:'',html:'<div class="mk2"></div>',iconSize:[10,10]})}).bindPopup(`<a href="${E(U(y))}"><b>${E(y.n)}</b></a><br>${E(y.d||'')}${y.h?' · '+E(y.h):''}<br>${d.toFixed(1)} km away`).addTo(m));
  const mp=$('pmap');mp.insertAdjacentHTML('beforeend',`<div class="mhint"><i></i>${near.length?'Click a pin to see the projects around this one':'Project location'}</div><button type="button" class="mfs" aria-label="Full screen map"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`);
  mp.querySelector('.mfs').addEventListener('click',e=>{e.stopPropagation();mp.classList.toggle('fs');document.body.classList.toggle('lm-open',mp.classList.contains('fs'));setTimeout(()=>m.invalidateSize(),60)});
  if(near.length)m.fitBounds([[la,ln],...near.slice(0,15).map(n=>n[1].ll)],{maxZoom:14,padding:[30,30]});}
 {const h=location.hash.slice(1),t=h&&document.getElementById(h);if(t&&t!==main)requestAnimationFrame(()=>t.scrollIntoView());else scrollTo(0,0);}};
const go=async()=>{const s=document.documentElement.dataset.s||location.hash.slice(1);if(!s||/^(overview|gallery|floor-plans|payment-plan|key-points|amenities|location|lead|top)$/.test(s))return;main.innerHTML='<div class="ld">Loading project…</div>';
 try{const LS=await loadList();const x=LS.find(y=>y.s===s);if(!x){main.innerHTML='<div class="ld">Project not found. <a href="projects.html">&nbsp;See all projects</a></div>';return}
 if(!document.documentElement.dataset.s&&x.u&&location.protocol.startsWith('http')&&!/^(localhost|127\.)/.test(location.hostname)){location.replace(x.u+'/');return}const D=x.c!=null?((await fetch('data/d/'+x.c+'.json').then(r=>r.ok?r.json():{}).catch(()=>({})))[s]||{}):{};const nb=LS.filter(y=>y.s!==x.s&&y.l===x.l).slice(0,3).concat(LS.filter(y=>y.s!==x.s&&y.d&&y.d===x.d).slice(0,3));render(x,D,LS);}catch(e){main.innerHTML='<div class="ld">Project could not load.</div>';console.error(e)}};
addEventListener('hashchange',()=>{if(!document.documentElement.dataset.s)go()});go();
{const sn=$('sn');const on=()=>{const y=scrollY;const lead=$('lead');sn.classList.toggle('on',y>innerHeight*.8&&y<lead.offsetTop-innerHeight*.5);let k=-1;[...sn.children].forEach((a,i)=>{const t=$(a.getAttribute('href').slice(1));if(t&&t.getBoundingClientRect().top<innerHeight*.4)k=i;});[...sn.children].forEach((a,i)=>a.classList.toggle('on',i===k));};addEventListener('scroll',on,{passive:true});}}
}
