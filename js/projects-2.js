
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

{const PER=30;let ALL=[],F=[],page=1,mode='list',map=null;
const $=id=>document.getElementById(id);const plg=$('plg');
const num=p=>{const m=(p||'').match(/([\d.]+)\s*(k|m)/i);if(!m)return null;return +m[1]*(m[2].toLowerCase()==='m'?1e6:1e3)};
const sel=k=>[...document.querySelectorAll(`.fdd[data-k="${k}"] input:checked`)].map(i=>i.value);
const bedOk=(x,bs)=>{if(!bs.length)return true;const b=(x.bd||'');return bs.some(v=>v==='Studio'?/studio/i.test(b):(v==='6+'?/([6-9]|\d\d)/.test(b):new RegExp('(^|\\D)'+v+'(\\D|$)').test(b)||(()=>{const r=b.match(/(\d+)\s*-\s*(\d+)/);return r&&+v>=+r[1]&&+v<=+r[2]})()))};
const prOk=(x,ps)=>{if(!ps.length)return true;const v=num(x.p);if(v==null)return false;return ps.some(r=>r==='Up to AED 1m'?v<=1e6:r==='AED 1m to 3m'?v>1e6&&v<=3e6:r==='AED 3m to 10m'?v>3e6&&v<=1e7:v>1e7)};
const run=(keep)=>{const q=$('q').value.trim().toLowerCase();const ty=sel('Property type'),bd=sel('Bedrooms'),pr=sel('Price'),ho=sel('Handover'),so=$('tg').classList.contains('on');
 const pf=pn($('pf').value),pt=pn($('pt').value),dvv=$('dvs').value;
 F=ALL.filter(x=>(!dvv||x.d===dvv)&&((!pf&&!pt)||(()=>{const v=num(x.p);return v!=null&&(!pf||v>=pf)&&(!pt||v<=pt)})())&&(!q||(x.n+' '+x.l+' '+(x.d||'')).toLowerCase().includes(q))&&(!ty.length||ty.some(t=>(x.t||[]).includes(t)))&&bedOk(x,bd)&&prOk(x,pr)&&(!ho.length||ho.some(h=>h==='Completed'?/ready|completed/i.test(x.h||''):(x.h||'').includes(h)))&&(!so||(x.b&&x.b.length)));
 const s=$('so').value;const hv=x=>{const m=(x.h||'').match(/Q(\d)\s*(\d{4})/);return m?+m[2]*10+ +m[1]:(/ready/i.test(x.h||'')?0:99999)};
 if(s==='Price: low to high')F.sort((a,b)=>(num(a.p)??1e12)-(num(b.p)??1e12));else if(s==='Price: high to low')F.sort((a,b)=>(num(b.p)??-1)-(num(a.p)??-1));else if(s==='Delivery date: Earliest')F.sort((a,b)=>hv(a)-hv(b));else if(s==='Delivery date: Latest')F.sort((a,b)=>hv(b)%99999-hv(a)%99999);
 $('cnt').textContent=F.length;$('dsc').textContent=F.length;syncChips();if(!keep)page=1;draw();if(mode==='map')drawMap();};
const pnav=()=>{const n=Math.max(1,Math.ceil(F.length/PER));const b=new Set([1,n,page-1,page,page+1,page+2].filter(i=>i>=1&&i<=n));if(page<=3)[2,3,4,5].forEach(i=>i<=n&&b.add(i));const a=[...b].sort((x,y)=>x-y);let h=`<a class="tx" data-p="${Math.max(1,page-1)}">Previous</a>`;let prev=0;a.forEach(i=>{if(i-prev>1)h+='<span class="hide-m">…</span>';h+=i===page?`<span class="on">${i}</span>`:`<a data-p="${i}">${i}</a>`;prev=i});h+=`<a class="tx" data-p="${Math.min(n,page+1)}">Next</a>`;$('pnav').innerHTML=h};
const draw=async()=>{const sl=F.slice((page-1)*PER,page*PER);plg.innerHTML=sl.length?sl.map(card).join(''):'<p class="empty">No projects match these filters.</p>';wire(plg);pnav();
};
const drawMap=()=>{if(!window.L){$('mapv').innerHTML='<p class="empty">Map is loading.</p>';return}
 if(!map){map=L.map('mapv',{zoomControl:true}).setView([25.15,55.25],10);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap',maxZoom:19}).addTo(map);map._lay=L.layerGroup().addTo(map);}
 map._lay.clearLayers();const pts=[];F.forEach(x=>{if(!x.ll)return;const m=L.marker(x.ll,{icon:L.divIcon({className:'',html:'<div class="mk"></div>',iconSize:[12,12]})}).bindPopup(`<a href="${E(U(x))}"><b>${E(x.n)}</b></a><br>${E(x.l)}<br>${E(PR(x.p))}`);map._lay.addLayer(m);pts.push(x.ll)});if(pts.length)map.fitBounds(pts,{maxZoom:13,padding:[30,30]});setTimeout(()=>map.invalidateSize(),50)};
$('pnav').addEventListener('click',e=>{const a=e.target.closest('[data-p]');if(!a)return;page=+a.dataset.p;draw();location.hash=page>1?'page-'+page:'';scrollTo({top:$('flb').offsetTop-80});});
const flb=$('flb');
flb.querySelectorAll('.f').forEach(f=>f.addEventListener('click',e=>{if(e.target.closest('.fdd'))return;const o=!f.classList.contains('open');flb.querySelectorAll('.f').forEach(x=>x.classList.remove('open'));f.classList.toggle('open',o);}));
document.addEventListener('click',e=>{if(!e.target.closest('.f'))flb.querySelectorAll('.f').forEach(x=>x.classList.remove('open'));});
flb.addEventListener('input',()=>run());flb.addEventListener('change',()=>run());$('so').addEventListener('change',()=>run());
$('tg').addEventListener('click',e=>{e.currentTarget.classList.toggle('on');run();});
document.querySelectorAll('.lm button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.lm button').forEach(x=>x.classList.toggle('on',x===b));mode=b.textContent==='Map'?'map':'list';$('mapv').classList.toggle('on',mode==='map');plg.style.display=$('pnav').style.display=mode==='map'?'none':'';if(mode==='map')drawMap();}));
const pn=v=>{v=(v||'').toLowerCase().replace(/[, ]/g,'');const m=v.match(/^([\d.]+)(m|k)?$/);if(!m)return 0;return +m[1]*(m[2]==='m'?1e6:m[2]==='k'?1e3:1)};
const grp=(k)=>{const vs=[...flb.querySelectorAll(`.fdd[data-k="${k}"] input`)].map(i=>i.value);return `<div class="fdr-g"><div class="fdr-t"><b>${k==='Price'?'Price range':k}</b><button type="button" class="fdr-c" data-c="${k}">Clear</button></div><div class="chips">${vs.map(v=>`<button type="button" class="chip" data-k="${k}" data-v="${v}">${v}</button>`).join('')}</div></div>`};
const fdo=document.createElement('div');fdo.className='fdr-o';fdo.id='fdr';
fdo.innerHTML=`<aside class="fdr" role="dialog" aria-modal="true" aria-label="Filters"><div class="fdr-h"><b>Filters</b><button type="button" class="fdr-x" aria-label="Close"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="fdr-b"><label class="fdr-q"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="q2" placeholder="City, District or Project" aria-label="Search"></label>${grp('Property type')}${grp('Bedrooms')}<div class="fdr-g"><div class="fdr-t"><b>Price (AED)</b></div><div class="fdr-pr"><input id="pf" inputmode="decimal" placeholder="From" aria-label="Price from"><i></i><input id="pt" inputmode="decimal" placeholder="To" aria-label="Price to"></div></div>${grp('Price')}${grp('Handover')}<div class="fdr-g"><div class="fdr-t"><b>Developer</b></div><select id="dvs" aria-label="Developer"><option value="">All developers</option></select></div><label class="fdr-so"><span>Special offers only</span><input type="checkbox" id="so2"></label></div><div class="fdr-f"><button type="button" class="fdr-r"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>Reset filters</button><button type="button" class="btn fdr-s">Show <span id="dsc">0</span> projects</button></div></aside>`;
document.body.appendChild(fdo);
const syncChips=()=>{fdo.querySelectorAll('.chip').forEach(c=>{const i=flb.querySelector(`.fdd[data-k="${c.dataset.k}"] input[value="${c.dataset.v}"]`);c.classList.toggle('on',!!(i&&i.checked))});$('q2').value=$('q').value;$('so2').checked=$('tg').classList.contains('on')};
const fdOpen=()=>{syncChips();fdo.classList.add('on');document.body.classList.add('lm-open')},fdShut=()=>{fdo.classList.remove('on');document.body.classList.remove('lm-open')};
$('mfb').addEventListener('click',e=>{e.preventDefault();fdOpen()});
fdo.addEventListener('click',e=>{if(e.target===fdo||e.target.closest('.fdr-x,.fdr-s'))return fdShut();
 const c=e.target.closest('.chip');if(c){const i=flb.querySelector(`.fdd[data-k="${c.dataset.k}"] input[value="${c.dataset.v}"]`);if(i){i.checked=!i.checked;run();}return;}
 const cl=e.target.closest('.fdr-c');if(cl){flb.querySelectorAll(`.fdd[data-k="${cl.dataset.c}"] input`).forEach(i=>i.checked=false);run();return;}
 if(e.target.closest('.fdr-r')){flb.querySelectorAll('.fdd input').forEach(i=>i.checked=false);$('q').value='';$('pf').value='';$('pt').value='';$('dvs').value='';$('tg').classList.remove('on');run();}});
$('q2').addEventListener('input',()=>{$('q').value=$('q2').value;run()});
['pf','pt'].forEach(k=>$(k).addEventListener('input',()=>run()));$('dvs').addEventListener('change',()=>run());
$('so2').addEventListener('change',()=>{$('tg').classList.toggle('on',$('so2').checked);run()});
addEventListener('keydown',e=>{if(e.key==='Escape')fdShut()});
const applyHash=()=>{const h=decodeURIComponent(location.hash.slice(1));const m=h.match(/^(type|area|dev|ho)=(.+)$/);if(!m)return false;flb.querySelectorAll('input[type=checkbox]').forEach(i=>i.checked=false);$('q').value='';$('dvs').value='';$('pf').value='';$('pt').value='';const v=m[2];
 if(m[1]==='type')flb.querySelectorAll('[data-k="Property type"] input').forEach(i=>i.checked=i.value===v);
 else if(m[1]==='ho')flb.querySelectorAll('[data-k="Handover"] input').forEach(i=>i.checked=v.endsWith('+')?+i.value>=parseInt(v):i.value===v);
 else if(m[1]==='dev'){const o=[...$('dvs').options].find(o=>o.value.toLowerCase()===v.toLowerCase()||o.value.toLowerCase().startsWith(v.toLowerCase()+' '));if(o)$('dvs').value=o.value;else $('q').value=v;}
 else $('q').value=v;return true};
addEventListener('hashchange',()=>{if(applyHash()){run();scrollTo({top:0});}});
loadList().then(a=>{ALL=a;const dc={};a.forEach(x=>{if(x.d)dc[x.d]=(dc[x.d]||0)+1});$('dvs').insertAdjacentHTML('beforeend',Object.keys(dc).sort((p,q)=>p.localeCompare(q)).map(d=>`<option value="${E(d)}">${E(d)} (${dc[d]})</option>`).join(''));applyHash();const m=location.hash.match(/page-(\d+)/);run();if(m){page=+m[1];draw();}}).catch(()=>{plg.innerHTML='<p class="empty">Projects could not load.</p>'});}
}
