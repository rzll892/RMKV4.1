'use strict';
(()=>{
 const bs=[...document.querySelectorAll('.tabs button')],ps=[...document.querySelectorAll('.panel')];
 function show(id){bs.forEach(b=>{const on=b.dataset.p===id;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});ps.forEach(p=>{p.hidden=p.id!==id})}
 bs.forEach((b,i)=>{b.onclick=()=>{show(b.dataset.p);window.scrollTo(0,0)};
  b.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();const n=bs[(i+d+bs.length)%bs.length];n.focus();n.click()})});
 show('p-lirik')})();

if(window.claude&&claude.use)claude.use('sample').then(s=>{SM=s;if(s)$('#aib').hidden=false}).catch(()=>{});
if(window.claude&&claude.use)claude.use('downloads').then(d=>{DL=d}).catch(()=>{});

setSize();parse();sync();
Promise.all(['600 40px "Playfair Display"','italic 600 40px "Playfair Display"','800 40px "Playfair Display"','600 40px "Cormorant Garamond"','500 20px "Instrument Sans"','600 40px "Caveat"'].map(f=>document.fonts.load(f))).then(()=>S.cache.clear()).catch(()=>{});
requestAnimationFrame(loop);
