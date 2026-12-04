

{const sn=document.getElementById('sn'),as=[...sn.children],secs=as.map(a=>document.querySelector(a.getAttribute('href')));
const on=()=>{const y=scrollY;sn.classList.toggle('on',y>innerHeight*.8&&y<document.getElementById('lead').offsetTop-innerHeight*.5);let k=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)k=i;});as.forEach((a,i)=>a.classList.toggle('on',i===k));};
addEventListener('scroll',on,{passive:true});on();
document.querySelectorAll('#fpt button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('#fpt button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b))});const f=b.textContent;document.querySelectorAll('#fpr .fpc').forEach(c=>c.hidden=!(f==='All'||c.dataset.k===f));}));
const lm=()=>document.querySelectorAll('iframe[data-src]').forEach(f=>{f.src=f.dataset.src;f.removeAttribute('data-src');});
if(document.readyState==='complete')setTimeout(lm,600);else addEventListener('load',()=>setTimeout(lm,600));}

