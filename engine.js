'use strict';
const gc=document.createElement('canvas');gc.width=gc.height=256;
{const g=gc.getContext('2d'),im=g.createImageData(256,256);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}g.putImageData(im,0,0)}
const gp=ctx.createPattern(gc,'repeat');
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function fit(s,mw){if(ctx.measureText(s).width<=mw)return s;while(s.length>1&&ctx.measureText(s+'…').width>mw)s=s.slice(0,-1);return s+'…'}
const empIdx=ws=>{let b=-1,m=4;ws.forEach((w,i)=>{const l=w.replace(/[^\p{L}]/gu,'').length;if(l>m){m=l;b=i}});return b};
function lay(text,fs,maxW,font,up,wt){
 const key=text+'|'+(fs|0)+font+up+wt+(maxW|0),c=S.cache.get(key);if(c)return c;
 const ok=text;if(up)text=text.toUpperCase();
 const ws=text.split(/\s+/),em=EMPH[ok],e=em?ws.findIndex(w=>w.toLowerCase().replace(/[^\p{L}]/gu,'')===em):empIdx(ws);
 ctx.font=`${wt} ${fs}px ${font}`;const sp=ctx.measureText(' ').width;
 const rows=[];let cur=[],cw=0;
 ws.forEach((w,i)=>{const it=i===e;ctx.font=`${it?'italic ':''}${wt} ${fs}px ${font}`;const wd=ctx.measureText(w).width;
  if(cur.length&&cw+sp+wd>maxW){rows.push({it:cur,w:cw});cur=[];cw=0}
  cw+=(cur.length?sp:0)+wd;cur.push({w,it,wd})});
 rows.push({it:cur,w:cw});
 if(S.cache.size>400)S.cache.clear();
 const r={rows,sp,lh:fs*1.2,n:ws.length,e:ws[e]||ws[0]};S.cache.set(key,r);return r}
function block(L,cx,cy,fs,font,o){
 const th=TH[S.theme],wt=o.wt||600;let y=cy-L.rows.length*L.lh/2+L.lh/2,k=0;
 ctx.textBaseline='middle';ctx.textAlign='left';
 L.rows.forEach(r=>{let x=o.align==='l'?cx:cx-r.w/2;
  r.it.forEach(w=>{
   const st=o.wf?o.wf(k):{a:1,b:0,dy:0};k++;bbAdd(x,y,w.wd,L.lh);
   if(st.a>.01){
    ctx.save();ctx.globalAlpha=clamp(o.alpha??1)*st.a;
    if(st.b>.4&&HAS_F)ctx.filter=`blur(${st.b.toFixed(1)}px)`;
    ctx.font=`${w.it?'italic ':''}${wt} ${fs}px ${font}`;ctx.fillStyle=o.col||th.tx;
    if(w.it){ctx.shadowColor=th.ac;ctx.shadowBlur=fs*.4}
    ctx.fillText(st.s!=null?w.w.slice(0,st.s):w.w,x,y+(st.dy||0));ctx.restore()}
   x+=w.wd+L.sp});
  y+=L.lh})}


const bq=document.createElement('canvas');
function drawBgm(){
 const m=S.bgm,mw=m.videoWidth||m.naturalWidth,mh=m.videoHeight||m.naturalHeight;if(!mw||!mh)return;
 const k=S.blur>0?1/(2+S.blur*.8):1;
 if(k<1){const w=Math.max(8,Math.round(W*k)),h=Math.max(8,Math.round(H*k)),s=Math.max(w/mw,h/mh);
  if(bq.width!==w||bq.height!==h){bq.width=w;bq.height=h}
  bq.getContext('2d').drawImage(m,(w-mw*s)/2,(h-mh*s)/2,mw*s,mh*s);ctx.imageSmoothingEnabled=true;ctx.drawImage(bq,0,0,W,H)}
 else{const s=Math.max(W/mw,H/mh);ctx.drawImage(m,(W-mw*s)/2,(H-mh*s)/2,mw*s,mh*s)}}
function bg(t,th){
 const g=ctx.createRadialGradient(W*.5,H*.38,0,W*.5,H*.38,Math.max(W,H)*.8);
 g.addColorStop(0,th.b1);g.addColorStop(1,th.b2);if(S.bgm)drawBgm();ctx.save();ctx.globalAlpha=S.bgm?S.dim/100:1;ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();
 const bx=W*(.5+.25*Math.sin(t*.23)),by=H*(.35+.12*Math.cos(t*.19)),g2=ctx.createRadialGradient(bx,by,0,bx,by,W*.75);
 g2.addColorStop(0,rgba(th.ac,.14+S.pulse*.16));g2.addColorStop(1,rgba(th.ac,0));ctx.fillStyle=g2;ctx.fillRect(0,0,W,H);
 for(let i=0;i<70;i++){
  const x=rnd(i*3)*W+Math.sin(t*.4+i)*U*.01,y=(((rnd(i*5)-t*(.008+rnd(i)*.018))%1)+1)%1*H,a=.15+.45*Math.max(0,Math.sin(t*1.6+i*2.1));
  ctx.fillStyle=rgba(th.tx,a*.6);const s=U*(.0016+rnd(i*7)*.0026);ctx.fillRect(x,y,s,s)}}
function finish(th,t){
 const v=ctx.createRadialGradient(W/2,H/2,U*.3,W/2,H/2,Math.hypot(W,H)*.55);
 v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
 if(S.grain){const o=Math.floor(t*24)%16;ctx.save();ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.1;
  ctx.translate(-(rnd(o)*256|0),-(rnd(o+9)*256|0));ctx.fillStyle=gp;ctx.fillRect(0,0,W+256,H+256);ctx.restore()}}

function clash(ln,c,t,p,d,out,th,mw,cy){
 const fs=U*.088,L=lay(ln.text,fs,mw,FS.pf,false,600),g=(L.e||'').toUpperCase();
 if(g){ctx.save();ctx.font=`800 100px ${FS.pf}`;const w=ctx.measureText(g).width,gs=Math.min(100*W*1.1/w,H*.3);
  ctx.font=`800 ${gs}px ${FS.pf}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.globalAlpha=.1*eo(p/.6)*out;ctx.fillStyle=th.tx;
  if(HAS_F)ctx.filter=`blur(${U*.004}px)`;ctx.fillText(g,W/2-p*U*.02,cy-fs*.2);ctx.restore()}
 const bh=L.rows.length*L.lh;
 ctx.save();ctx.globalAlpha=.8*out;ctx.fillStyle=th.ac;ctx.font=`500 ${U*.02}px ${FS.ui}`;ctx.textAlign='left';ctx.textBaseline='middle';
 if('letterSpacing' in ctx)ctx.letterSpacing='3px';
 ctx.fillText(String(c+1).padStart(2,'0')+'   '+mmss(ln.t)+'   CLASH',W/2-mw/2,cy-bh/2-fs*.8);ctx.restore();
 block(L,W/2,cy,fs,FS.pf,{alpha:out,wf:k=>{const q=eo((p-k*.09)/.35);return{a:q,b:(1-q)*10,dy:(1-q)*fs*.25}}});
 ctx.save();ctx.globalAlpha=out;ctx.strokeStyle=th.ac;ctx.lineWidth=Math.max(2,U*.003);ctx.beginPath();
 const x0=W/2-mw/2,yy=cy+bh/2+fs*.35;ctx.moveTo(x0,yy);ctx.lineTo(x0+mw*eo(p/.9),yy-U*.008*eo(p/.9));ctx.stroke();ctx.restore()}
function word(ln,c,t,p,d,out,th,mw,cy){
 const fs=U*.1,L=lay(ln.text,fs,mw*.9,FS.cg,false,600),n=L.n,mp=wmap(ln,n,d,.62);
 let r=0;for(let k=0;k<n;k++)if(p>=mp.at(k))r=k+1;
 block(L,W/2,cy,fs,FS.cg,{alpha:out,wf:k=>{const ts=mp.at(k);
  if(p>=ts){const q=eo((p-ts)/.28);return{a:q,b:(1-q)*14,dy:(1-q)*fs*.12}}
  return k===r?{a:.28,b:12,dy:0}:{a:0,b:0,dy:0}}})}
function car(ln,c,t,p,d,out,th,mw,cy){
 const pos=c-1+eio(p/.6),fs=U*.082;
 for(let j=c-3;j<=c+3;j++){const l=S.lines[j];if(!l)continue;const a=(j-pos)*.62;if(Math.abs(a)>1.4)continue;
  const sc=Math.cos(a),L=lay(l.text,fs,mw*.95,FS.cg,false,600);
  ctx.save();ctx.translate(W/2,cy+Math.sin(a)*H*.2);ctx.scale(.88+.12*sc,sc);
  block(L,0,0,fs,FS.cg,{alpha:Math.pow(sc,2.4)*out*(j===c?1:.75)});ctx.restore()}}
function wall(ln,c,t,p,d,out,th,mw,cy){
 const fs=U*.072,L=lay(ln.text,fs,W*.74,FS.pf,true,800),k=eo(p/.6);
 ctx.save();ctx.translate(W*.09+(1-k)*W*.55,cy);ctx.transform(1,-.11,0,1,0,0);ctx.scale(.9+.1*k,1);
 block(L,0,0,fs,FS.pf,{align:'l',wt:800,alpha:out*Math.min(1,k*1.5),wf:w=>{const q=eo((p-w*.07)/.5);return{a:q,b:(1-q)*8,dy:0}}});
 ctx.restore();
 ctx.fillStyle=rgba(th.tx,.7*out);ctx.fillRect(W*.955,cy-H*.12*k,Math.max(2,U*.003),H*.24*k)}
function karaoke(ln,c,t,p,d,out,th,mw,cy){
 const fs=U*.088,L=lay(ln.text,fs,mw,FS.pf,false,600),mp=wmap(ln,L.n,d,.85);
 block(L,W/2,cy,fs,FS.pf,{alpha:out*.3*eo(p/.3)});
 block(L,W/2,cy,fs,FS.pf,{alpha:out,wf:k=>{const q=clamp((p-mp.at(k))/(mp.du(k)*.9));return{a:eio(q),b:0,dy:-Math.sin(q*Math.PI)*fs*.06}}})}
function glitch(ln,c,t,p,d,out,th,mw,cy){
 const fs=U*.09,L=lay(ln.text,fs,mw,FS.pf,true,800),g=p<.5||rnd(Math.floor(t*14))>.86,j=g?(rnd(Math.floor(t*30))-.5)*U*.035:0,o=g?U*.009:U*.002,fl=eo(p/.2);
 ctx.save();ctx.globalCompositeOperation='lighter';
 block(L,W/2-o+j,cy,fs,FS.pf,{wt:800,col:'#ff2a55',alpha:.55*out*fl});
 block(L,W/2+o+j,cy,fs,FS.pf,{wt:800,col:'#22e6ff',alpha:.55*out*fl});ctx.restore();
 block(L,W/2+j*.4,cy,fs,FS.pf,{wt:800,alpha:out*fl})}
function type(ln,c,t,p,d,out,th,mw,cy){
 const fs=U*.072,L=lay(ln.text,fs,mw*.92,FS.cg,false,600),sh=Math.floor((ln.text.length+1)*clamp(p/(d*.6)));
 let acc=0;const wl=L.rows.flatMap(r=>r.it),st=wl.map(w=>{const s=acc;acc+=w.w.length+1;return s}),mp=wreal(ln,L.n)?wmap(ln,L.n,d,.6):null;
 block(L,W/2,cy,fs,FS.cg,{alpha:out,wf:k=>{
  if(mp){const s=Math.ceil(wl[k].w.length*clamp((p-mp.at(k))/(mp.du(k)*.9)));return{a:s>0?1:0,b:0,dy:0,s}}
  const s=clamp(sh-st[k],0,99);return{a:s>0?1:0,b:0,dy:0,s}}})}
function hand(ln,c,t,p,d,out,th,mw,cy){
 const fs=U*.125,L=lay(ln.text,fs,mw*.9,FS.hw,false,600),mp=wmap(ln,L.n,d,.5),ue=wreal(ln,L.n)?mp.at(L.n-1)+.4:d*.5+.1;
 ctx.save();ctx.translate(W/2,cy);ctx.rotate(-.035);
 block(L,0,0,fs,FS.hw,{alpha:out,wf:k=>{const q=eo((p-mp.at(k))/.4);return{a:q,b:(1-q)*6,dy:(1-q)*fs*.1}}});
 const bh=L.rows.length*L.lh/2+fs*.05,wd=mw*.5*eo(p/ue),x0=-mw*.25;
 ctx.strokeStyle=th.ac;ctx.lineWidth=Math.max(2,U*.004);ctx.globalAlpha=out;ctx.beginPath();
 for(let x=0;x<=wd;x+=U*.01){const y=bh+Math.sin(x/(U*.02))*U*.006;x?ctx.lineTo(x0+x,y):ctx.moveTo(x0+x,y)}
 ctx.stroke();ctx.restore()}
function cine(ln,c,t,p,d,out,th,mw,cy){
 const bh=H*.1,fs=U*.05,L=lay(ln.text,fs,mw*.9,FS.cg,false,600);
 ctx.save();ctx.translate(-S.pos.text[0]*W,-S.pos.text[1]*H);ctx.fillStyle='#000';ctx.fillRect(0,0,W,bh);ctx.fillRect(0,H-bh,W,bh);ctx.restore();
 block(L,W/2,H*(S.player?.64:.78),fs,FS.cg,{alpha:out*eo(p/.4)})}
function quote(ln,c,t,p,d,out,th,mw,cy){
 const fs=U*.075,L=lay(ln.text,fs,mw*.9,FS.pf,false,600),bh=L.rows.length*L.lh;
 ctx.save();ctx.globalAlpha=out*eo(p/.5);ctx.fillStyle=th.ac;ctx.font=`800 ${U*.3}px ${FS.pf}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('“',W/2,cy-bh/2-U*.1);ctx.restore();
 block(L,W/2,cy,fs,FS.pf,{alpha:out,wf:k=>{const q=eo((p-.2-k*.06)/.4);return{a:q,b:(1-q)*8,dy:0}}});
 ctx.save();ctx.globalAlpha=out*eo((p-.5)/.5)*.7;ctx.fillStyle=th.tx;ctx.font=`500 ${U*.032}px ${FS.ui}`;ctx.textAlign='center';ctx.fillText('— '+$('#artist').value,W/2,cy+bh/2+U*.07);ctx.restore()}
/* Template transisi: baris sebelumnya ikut keluar bila template sama */
function tpOf(i){const l=S.lines[i];return l?(l.tp||(S.tpl==='auto'?['clash','karaoke','car','glitch','word','wall','type'][i%7]:S.tpl)):null}
const lend=i=>{const l=S.lines[i];return S.vend&&l.vend?l.vend:l.e};
const gapOK=i=>!!S.lines[i+1]&&S.lines[i+1].t-lend(i)<=.6;
const sameP=c=>c>0&&tpOf(c-1)===tpOf(c)&&gapOK(c-1),sameN=c=>!!S.lines[c+1]&&tpOf(c+1)===tpOf(c)&&gapOK(c);
/* Waktu kata relatif terhadap awal baris: dari nyanyian bila ada, jika tidak dibagi rata */
const wreal=(ln,n)=>{const w=S.wsync&&ln.wd&&ln.wd.w;return w&&w.length===n?w:null};
function wmap(ln,n,d,fr){
 const w=wreal(ln,n);
 if(w){const e=S.vend&&ln.vend?ln.vend:ln.e;return{at:k=>w[k]-ln.t,du:k=>Math.min(.7,Math.max(.12,(k+1<n?w[k+1]:e)-w[k]))}}
 const sp=d*fr/Math.max(1,n);return{at:k=>k*sp,du:()=>sp}}
function zoom(ln,c,t,p,d,out,th,mw,cy){
 const fs=U*.095,tr=.45,o=sameN(c)?1:out,same=sameP(c);
 if(same&&p<tr){const q=eio(p/tr),pl=lay(S.lines[c-1].text,fs,mw,FS.pf,false,600);
  ctx.save();ctx.translate(W/2,cy);ctx.scale(1+q*3,1+q*3);block(pl,0,0,fs,FS.pf,{alpha:1-q,wf:()=>({a:1,b:q*10,dy:0})});ctx.restore()}
 const q=eio(p/(same?tr:.55)),L=lay(ln.text,fs,mw,FS.pf,false,600),sc=(.35+.65*q)*(1+Math.min(p,d)*.012);
 ctx.save();ctx.translate(W/2,cy);ctx.scale(sc,sc);block(L,0,0,fs,FS.pf,{alpha:o*q,wf:()=>({a:1,b:(1-q)*10,dy:0})});ctx.restore()}
function wipe(ln,c,t,p,d,out,th,mw,cy){
 const fs=U*.09,L=lay(ln.text,fs,mw,FS.pf,false,600),k=eio(p/.9),o=sameN(c)?1:out,bh=L.rows.length*L.lh,x=W*(-.1+1.2*k);
 if(k<1){ctx.save();ctx.beginPath();ctx.rect(x,0,W-x,H);ctx.clip();
  block(L,W/2,cy,fs,FS.pf,{alpha:o*(HAS_F?.9:.3),wf:()=>({a:1,b:U*.025,dy:0})});ctx.restore()}
 ctx.save();ctx.beginPath();ctx.rect(0,0,Math.max(0,x),H);ctx.clip();block(L,W/2,cy,fs,FS.pf,{alpha:o});ctx.restore();
 if(k<1){const g=ctx.createLinearGradient(x-U*.08,0,x,0);g.addColorStop(0,rgba(th.ac,0));g.addColorStop(1,rgba(th.ac,.55));
  ctx.fillStyle=g;ctx.fillRect(x-U*.08,cy-bh/2-U*.05,U*.08,bh+U*.1)}}
function push(ln,c,t,p,d,out,th,mw,cy){
 const fs=U*.09,tr=.5,dir=c%2?1:-1,o=sameN(c)?1:out,q=eio(p/tr);
 const dr=(L,off,a,b)=>{ctx.save();ctx.translate(off,0);block(L,W/2,cy,fs,FS.pf,{alpha:a,wf:()=>({a:1,b,dy:0})});ctx.restore()};
 if(sameP(c)&&p<tr)dr(lay(S.lines[c-1].text,fs,mw,FS.pf,false,600),-dir*q*W,1-q*.5,q*8);
 dr(lay(ln.text,fs,mw,FS.pf,false,600),dir*(1-q)*W,o*Math.min(1,.4+q),(1-q)*8)}
function cam(ln,c,t,p,d,out,th,mw,cy){
 const fs=U*.06,L=lay(ln.text,fs,mw*.92,FS.ui,false,600),m=U*.05,l=U*.05,by=H-m-(S.player?U*.2:0),ty=m+U*.065;
 ctx.save();ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=Math.max(2,U*.004);ctx.globalAlpha=out;
 [[m,m,1,1],[W-m,m,-1,1],[m,by,1,-1],[W-m,by,-1,-1]].forEach(([x,y,sx,sy])=>{ctx.beginPath();ctx.moveTo(x,y+sy*l);ctx.lineTo(x,y);ctx.lineTo(x+sx*l,y);ctx.stroke()});
 if(Math.floor(t*2)%2===0){ctx.fillStyle='#ff3b30';ctx.beginPath();ctx.arc(m+U*.014,ty,U*.012,0,7);ctx.fill()}
 ctx.font=`500 ${U*.03}px ${FS.ui}`;ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText('REC',m+U*.04,ty);
 ctx.fillStyle='#ffb347';ctx.textAlign='right';ctx.fillText(new Date().toLocaleDateString('en-GB')+'  '+mmss(t),W-m,ty);ctx.restore();
 ctx.save();ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=U*.012;block(L,W/2,cy+U*.1,fs,FS.ui,{alpha:out*eo(p/.2)});ctx.restore()}
const TPF={clash,word,car,wall,karaoke,glitch,type,hand,cine,quote,zoom,wipe,push,cam};
function scene(c,t,th){
 const ln=S.lines[c],end=lend(c),p=t-ln.t,d=Math.max(.5,end-ln.t),out=clamp((end-t)/.28);
 const tp=tpOf(c);
 const cy=baseCy();ctx.save();ctx.translate(S.pos.text[0]*W,S.pos.text[1]*H);S.bb=null;TPF[tp](ln,c,t,p,d,out,th,Math.min(W*.82,U*1.15),cy);S.bbT=S.bb;
 if(ln.sub){ctx.save();ctx.translate(S.pos.sub[0]*W,S.pos.sub[1]*H);ctx.globalAlpha=out*eo(p/.5)*.75;ctx.fillStyle=th.tx;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`italic 500 ${U*.034}px ${FS.ui}`;ctx.fillText(fit(ln.sub,W*.84),W/2,cy+U*.26);ctx.restore()}ctx.restore()}
function intro(t,th){
 const f=S.lines[0]?S.lines[0].t:2,a=eo(t)*clamp((f-t)/.4),fs=U*.1;
 ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=th.tx;
 ctx.font=tf(fs);ctx.shadowColor=th.ac;ctx.shadowBlur=fs*.3;
 ctx.fillText(fit($('#title').value||'Tanpa judul',W*.84),W/2,H*.4);ctx.shadowBlur=0;
 ctx.font=`500 ${U*.032}px ${FS.ui}`;ctx.fillStyle=rgba(th.tx,.6);ctx.fillText($('#artist').value,W/2,H*.4+fs*.9);ctx.restore()}

/* ===== Pemutar: gaya (kartu, kaset, piringan hitam, CD, minimal, lower-third), posisi, dan judul ===== */
const tf=px=>{const f=S.ptf;return f==='cg'?`600 ${px}px ${FS.cg}`:f==='ui'?`600 ${px}px ${FS.ui}`:f==='hw'?`600 ${px*1.15}px ${FS.hw}`:`italic 600 ${px}px ${FS.pf}`};
const ttl=()=>$('#title').value||'Tanpa judul';
/* Teks yang terlalu panjang berjalan (marquee) sesuai waktu lagu, bukan dipotong */
function mq(s,x,y,mw,al,t,fs){
 const w=ctx.measureText(s).width;
 if(w<=mw){ctx.textAlign=al;ctx.fillText(s,al==='center'?x+mw/2:al==='right'?x+mw:x,y);return}
 const gap=mw*.3,cyc=w+gap,off=(Math.max(0,t-1.5)*U*.05)%cyc;
 ctx.save();ctx.beginPath();ctx.rect(x,y-fs*.75,mw,fs*1.5);ctx.clip();ctx.textAlign='left';ctx.fillText(s,x-off,y);ctx.fillText(s,x-off+cyc,y);ctx.restore()}
function cover(x,y,w,h,r,th){
 ctx.save();rr(x,y,w,h,r);const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,th.ac);g.addColorStop(1,th.b1);ctx.fillStyle=g;ctx.fill();
 if(COV){ctx.clip();ctx.drawImage(COV,x,y,w,h)}
 else{ctx.fillStyle=rgba(th.tx,.9);ctx.font=`800 ${Math.min(w,h)*.42}px ${FS.pf}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText((Array.from(ttl().trim())[0]||'\u266a').toUpperCase(),x+w/2,y+h/2+h*.03)}
 ctx.restore()}
function pbar(x,y,w,t,th,fs){
 const fr=clamp(t/S.dur);ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(x,y,w,3);ctx.fillStyle=th.tx;ctx.fillRect(x,y,w*fr,3);
 ctx.beginPath();ctx.arc(x+w*fr,y+1.5,4,0,7);ctx.fill();
 if(fs){ctx.font=`500 ${fs}px ${FS.ui}`;ctx.textBaseline='middle';ctx.fillStyle=rgba(th.tx,.6);ctx.textAlign='left';ctx.fillText(mmss(t),x,y+fs*1.2);ctx.textAlign='right';ctx.fillText(mmss(S.dur),x+w,y+fs*1.2)}
 return fr}
const beatQ=()=>S.beat?S.kick*S.bti/100:0;
/* Zona aman: persentase [atas, bawah, kiri, kanan] dari bingkai 9:16, angka perkiraan dari panduan platform */
const SZ={tt:[.125,.34,.11,.11],ig:[.14,.35,.06,.06],yt:[.15,.35,.04,.18],all:[.15,.35,.11,.18]};
const SZN={tt:'TikTok',ig:'Instagram Reels',yt:'YouTube Shorts',all:'Gabungan semua'};
function szRect(){if(!S.sz||S.ratio!=='9:16')return null;const z=SZ[S.szp]||SZ.all;return{x0:W*z[2],x1:W*(1-z[3]),y0:H*z[0],y1:H*(1-z[1])}}
function szGuide(){
 if(!S.sz||!S.szg||S.exporting)return;const sr=szRect();if(!sr)return;
 ctx.save();ctx.fillStyle='rgba(255,70,70,.14)';
 ctx.fillRect(0,0,W,sr.y0);ctx.fillRect(0,sr.y1,W,H-sr.y1);ctx.fillRect(0,sr.y0,sr.x0,sr.y1-sr.y0);ctx.fillRect(sr.x1,sr.y0,W-sr.x1,sr.y1-sr.y0);
 ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=Math.max(2,U*.003);ctx.setLineDash([U*.02,U*.012]);ctx.strokeRect(sr.x0,sr.y0,sr.x1-sr.x0,sr.y1-sr.y0);ctx.setLineDash([]);
 ctx.fillStyle='rgba(255,255,255,.85)';ctx.font=`600 ${U*.026}px ${FS.ui}`;ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText('Zona aman: '+(SZN[S.szp]||''),sr.x0+U*.012,sr.y0+U*.012);ctx.restore()}
/* Kotak dasar pemutar (tanpa geseran seret), dipakai untuk menggambar, kotak sentuh, dan ruang lirik */
function pbox(){
 const k=S.psz/100,st=S.pst;let w,h,D=0;
 if(st==='cassette'){w=Math.min(W*.8,U*.95)*k;h=w*.6+U*.06*k}
 else if(st==='vinyl'||st==='cd'){w=W*.8*k;D=Math.min(w*.72,U*.4*k);h=D+U*.14*k}
 else if(st==='minimal'){w=W*.86*k;h=U*.14*k}
 else if(st==='lower'){w=W*.92*k;h=U*.15*k}
 else{w=W*.9*k;h=U*.14*k}
 w=Math.min(w,W*.96);const m=U*.04,sr=szRect();
 if(sr){w=Math.min(w,sr.x1-sr.x0);return{x:(sr.x0+sr.x1-w)/2,y:S.pa==='t'?sr.y0+U*.01:S.pa==='m'?clamp((H-h)/2,sr.y0,sr.y1-h):sr.y1-h-U*.01,w,h,D}}
 return{x:(W-w)/2,y:S.pa==='t'?m:S.pa==='m'?(H-h)/2:H-h-m,w,h,D}}
function player(t,th){
 if(!S.player)return;
 const b=pbox(),st=S.pst;
 ctx.save();
 if(st==='cassette')pCass(b,t,th);else if(st==='vinyl'||st==='cd')pDisc(b,t,th,st);else if(st==='minimal')pMin(b,t,th);else if(st==='lower')pLow(b,t,th);else pCard(b,t,th);
 ctx.restore()}
function pCard(b,t,th){
 const pw=b.w,ph=b.h,x=b.x,y=b.y;
 rr(x,y,pw,ph,ph*.18);ctx.fillStyle='rgba(0,0,0,.32)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.09)';ctx.lineWidth=1;ctx.stroke();
 const cs=ph*.72,c0=x+ph*.14,c1=y+ph*.14;cover(c0,c1,cs,cs,cs*.1,th);
 const tx=c0+cs+ph*.16,ww=Math.min(pw*.22,ph*1.7),wx=x+pw-ph*.16-ww,tw=wx-ph*.2-tx;
 ctx.textBaseline='middle';ctx.fillStyle=th.tx;ctx.font=tf(ph*.17);mq(ttl(),tx,y+ph*.26,tw-ph*.4,'left',t,ph*.17);
 ctx.fillStyle=rgba(th.tx,.55);ctx.font=`500 ${ph*.125}px ${FS.ui}`;mq($('#artist').value,tx,y+ph*.47,tw-ph*.4,'left',t,ph*.125);
 const bx=tx+tw-ph*.12,by=y+ph*.3,r=ph*.12;ctx.fillStyle=th.tx;ctx.beginPath();ctx.arc(bx,by,r,0,7);ctx.fill();ctx.fillStyle=th.b2;
 if(S.playing){ctx.fillRect(bx-r*.38,by-r*.4,r*.28,r*.8);ctx.fillRect(bx+r*.1,by-r*.4,r*.28,r*.8)}
 else{ctx.beginPath();ctx.moveTo(bx-r*.25,by-r*.45);ctx.lineTo(bx+r*.5,by);ctx.lineTo(bx-r*.25,by+r*.45);ctx.fill()}
 const fr=clamp(t/S.dur),py=y+ph*.72;
 ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(tx,py,tw,3);ctx.fillStyle=th.tx;ctx.fillRect(tx,py,tw*fr,3);
 ctx.beginPath();ctx.arc(tx+tw*fr,py+1.5,4,0,7);ctx.fill();
 ctx.font=`500 ${ph*.1}px ${FS.ui}`;ctx.fillStyle=rgba(th.tx,.5);ctx.textAlign='left';ctx.fillText(mmss(t),tx,y+ph*.89);ctx.textAlign='right';ctx.fillText(mmss(S.dur),tx+tw,y+ph*.89);
 const n=18,bw=ww/n;
 for(let i=0;i<n;i++){let v;
  if(S.fa&&S.playing)v=S.fa[2+i*3]/255;else if(S.playing)v=.35+.3*Math.sin(t*7+i*.9)*Math.sin(t*3+i);else v=.1;
  const h=Math.max(3,clamp(v)*ph*.55);ctx.fillStyle=i/n<fr?th.tx:rgba(th.tx,.35);ctx.fillRect(wx+i*bw,y+ph*.5-h/2,bw*.55,h)}}
function pMin(b,t,th){
 ctx.fillStyle='rgba(0,0,0,.22)';rr(b.x,b.y,b.w,b.h,b.h*.2);ctx.fill();
 const px=b.x+b.h*.3,w=b.w-b.h*.6;ctx.textBaseline='middle';
 ctx.fillStyle=th.tx;ctx.font=tf(b.h*.3);mq(ttl(),px,b.y+b.h*.3,w,'left',t,b.h*.3);
 ctx.fillStyle=rgba(th.tx,.6);ctx.font=`500 ${b.h*.17}px ${FS.ui}`;mq($('#artist').value,px,b.y+b.h*.57,w,'left',t,b.h*.17);
 ctx.fillStyle=th.tx;pbar(px,b.y+b.h*.8,w,t,th,0)}
function pLow(b,t,th){
 const a=(S.mv||S.dg)?1:eo((t-.2)/.5)*clamp((6.2-t)/.5);if(a<=0)return;
 ctx.globalAlpha=a;ctx.translate((1-a)*-b.w*.08,0);
 const g=ctx.createLinearGradient(b.x,0,b.x+b.w,0);g.addColorStop(0,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(b.x,b.y,b.w,b.h);
 ctx.fillStyle=th.ac;ctx.fillRect(b.x,b.y,b.h*.07,b.h);
 const px=b.x+b.h*.25,w=b.w-b.h*.3;ctx.textBaseline='middle';
 ctx.fillStyle=th.tx;ctx.font=tf(b.h*.36);mq(ttl(),px,b.y+b.h*.36,w,'left',t,b.h*.36);
 ctx.fillStyle=rgba(th.tx,.65);ctx.font=`500 ${b.h*.2}px ${FS.ui}`;mq($('#artist').value,px,b.y+b.h*.72,w,'left',t,b.h*.2)}
/* Kaset: dua roda pita berputar, pita berpindah kiri ke kanan sesuai progres lagu */
function pCass(b,t,th){
 const w=b.w,ch=w*.6,x=b.x,y=b.y,r=w*.04,fr=clamp(t/S.dur),q=beatQ();
 let g=ctx.createLinearGradient(x,y,x,y+ch);g.addColorStop(0,'#2d2d34');g.addColorStop(1,'#141418');
 ctx.fillStyle=g;rr(x,y,w,ch,r);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=2;ctx.stroke();
 const lx=x+w*.07,ly=y+ch*.07,lw=w*.86,lh=ch*.5;
 ctx.fillStyle=rgba(th.tx,.94);rr(lx,ly,lw,lh,r*.6);ctx.fill();
 ctx.fillStyle=th.ac;ctx.fillRect(lx,ly+lh*.74,lw,lh*.12);
 ctx.textBaseline='middle';ctx.fillStyle=th.b2;ctx.font=tf(lh*.25);mq(ttl(),lx+lw*.05,ly+lh*.28,lw*.9,'left',t,lh*.25);
 ctx.fillStyle=rgba(th.b2,.7);ctx.font=`500 ${lh*.14}px ${FS.ui}`;mq($('#artist').value,lx+lw*.05,ly+lh*.55,lw*.9,'left',t,lh*.14);
 const ww=w*.62,wh=ch*.27,wx=x+(w-ww)/2,wy=y+ch*.62,yc=wy+wh/2,xL=wx+ww*.26,xR=wx+ww*.74,rmax=wh*.62,rmin=wh*.25;
 ctx.fillStyle='#08080a';rr(wx,wy,ww,wh,wh*.5);ctx.fill();
 ctx.save();rr(wx,wy,ww,wh,wh*.5);ctx.clip();
 const rL=rmin+(rmax-rmin)*(1-fr),rR=rmin+(rmax-rmin)*fr;
 ctx.fillStyle='#3a2a22';ctx.beginPath();ctx.arc(xL,yc,rL,0,7);ctx.fill();ctx.beginPath();ctx.arc(xR,yc,rR,0,7);ctx.fill();
 ctx.strokeStyle='#6b4a37';ctx.lineWidth=Math.max(2,wh*.04);ctx.beginPath();ctx.moveTo(xL,yc+rL);ctx.lineTo(x+w*.43,wy+wh*.95);ctx.lineTo(x+w*.57,wy+wh*.95);ctx.lineTo(xR,yc+rR);ctx.stroke();
 const ang=-t*5.2;
 [xL,xR].forEach(cx=>{ctx.save();ctx.translate(cx,yc);ctx.scale(1+q*.06,1+q*.06);
  ctx.fillStyle='#e9e9ec';ctx.beginPath();ctx.arc(0,0,rmin*.84,0,7);ctx.fill();
  ctx.fillStyle='#08080a';ctx.beginPath();ctx.arc(0,0,rmin*.55,0,7);ctx.fill();
  ctx.rotate(ang);ctx.fillStyle='#e9e9ec';for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.fillRect(-rmin*.07,-rmin*.56,rmin*.14,rmin*.2)}
  ctx.restore()});
 g=ctx.createLinearGradient(0,wy,0,wy+wh);g.addColorStop(0,'rgba(255,255,255,.12)');g.addColorStop(.5,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(wx,wy,ww,wh);
 ctx.restore();
 ctx.fillStyle='rgba(255,255,255,.07)';ctx.beginPath();ctx.moveTo(x+w*.17,y+ch);ctx.lineTo(x+w*.25,y+ch*.9);ctx.lineTo(x+w*.75,y+ch*.9);ctx.lineTo(x+w*.83,y+ch);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.28)';[[.04,.07],[.96,.07],[.04,.93],[.96,.93]].forEach(([a,c])=>{ctx.beginPath();ctx.arc(x+w*a,y+ch*c,w*.012,0,7);ctx.fill()});
 [.31,.69].forEach(a=>{ctx.fillStyle='#08080a';ctx.beginPath();ctx.arc(x+w*a,y+ch*.955,w*.011,0,7);ctx.fill()});
 ctx.fillStyle=th.tx;pbar(x+w*.07,y+ch+(b.h-ch)*.4,w*.86,t,th,Math.max(9,U*.02))}
/* Piringan hitam dan CD: berputar sesuai waktu lagu; piringan punya jarum yang turun dan bergeser ke dalam */
function pDisc(b,t,th,kind){
 const D=b.D,R=D/2,cx=b.x+b.w/2,cy=b.y+R,q=beatQ(),vin=kind==='vinyl';
 ctx.save();ctx.translate(cx,cy);ctx.scale(1+q*.025,1+q*.025);
 if(vin){
  let g=ctx.createRadialGradient(0,0,R*.2,0,0,R);g.addColorStop(0,'#1a1a1f');g.addColorStop(1,'#08080a');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.fill();
  ctx.lineWidth=1;ctx.strokeStyle='rgba(255,255,255,.05)';for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(0,0,R*(.42+i*.08),0,7);ctx.stroke()}
  ctx.fillStyle='rgba(255,255,255,.06)';[[-1.25,-.7],[1.89,2.44]].forEach(([a0,a1])=>{ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R*.97,a0,a1);ctx.closePath();ctx.fill()});
  ctx.save();ctx.rotate(t*3.49);
  ctx.strokeStyle='rgba(255,255,255,.1)';ctx.lineWidth=2;[[.62,.5],[.8,.4]].forEach(([rf,sp],i)=>{ctx.beginPath();ctx.arc(0,0,R*rf,i*2,i*2+sp);ctx.stroke()});
  ctx.save();ctx.beginPath();ctx.arc(0,0,R*.36,0,7);ctx.clip();cover(-R*.36,-R*.36,R*.72,R*.72,0,th);ctx.restore();
  ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillRect(-R*.012,-R*.36,R*.024,R*.07);
  ctx.restore();
  ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,R*.36,0,7);ctx.stroke();
  ctx.fillStyle='#08080a';ctx.beginPath();ctx.arc(0,0,R*.035,0,7);ctx.fill();
 }else{
  ctx.save();ctx.rotate(t*7);
  ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.save();ctx.clip();
  if(COV){ctx.drawImage(COV,-R,-R,D,D)}else{const g=ctx.createRadialGradient(0,0,R*.1,0,0,R);g.addColorStop(0,'#e8eef5');g.addColorStop(1,'#9aa7b6');ctx.fillStyle=g;ctx.fillRect(-R,-R,D,D)}
  if(ctx.createConicGradient){const cg=ctx.createConicGradient(0,0,0);['#ff6ad5','#c774e8','#94d0ff','#8bf5c8','#fff59a','#ff9a76','#ff6ad5'].forEach((c,i,a)=>cg.addColorStop(i/(a.length-1),c));ctx.globalAlpha=.38;ctx.fillStyle=cg;ctx.fillRect(-R,-R,D,D);ctx.globalAlpha=1}
  ctx.restore();
  ctx.fillStyle='rgba(235,240,246,.85)';ctx.beginPath();ctx.arc(0,0,R*.3,0,7);ctx.fill();
  ctx.fillStyle=th.b2;ctx.beginPath();ctx.arc(0,0,R*.1,0,7);ctx.fill();
  ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.stroke();
 }
 ctx.restore();
 if(vin){
  const fr=clamp(t/S.dur),Px=cx+R*1.15,Py=cy-R*.85,Lr=R*1.1,rN=R*(.92-.5*fr),dx=cx-Px,dy=cy-Py,d=Math.hypot(dx,dy),a=(Lr*Lr-rN*rN+d*d)/(2*d),hh=Math.sqrt(Math.max(0,Lr*Lr-a*a)),ux=dx/d,uy=dy/d;
  let nx=Px+a*ux+hh*uy,ny=Py+a*uy-hh*ux;
  const n2x=Px+a*ux-hh*uy,n2y=Py+a*uy+hh*ux;if(n2y>ny){nx=n2x;ny=n2y}
  const lift=(1-eo(clamp(t/.8)))*.5,ca=Math.cos(lift),sa=Math.sin(lift),vx=nx-Px,vy=ny-Py,ex=Px+vx*ca-vy*sa,ey=Py+vx*sa+vy*ca;
  ctx.lineCap='round';ctx.strokeStyle=rgba(th.tx,.85);ctx.lineWidth=D*.022;ctx.beginPath();ctx.moveTo(Px,Py);ctx.lineTo(ex,ey);ctx.stroke();
  const L=Math.hypot(ex-Px,ey-Py),hx=(ex-Px)/L,hy=(ey-Py)/L;
  ctx.lineWidth=D*.05;ctx.beginPath();ctx.moveTo(ex-hx*R*.12,ey-hy*R*.12);ctx.lineTo(ex,ey);ctx.stroke();
  ctx.fillStyle=rgba(th.tx,.95);ctx.beginPath();ctx.arc(Px,Py,R*.1,0,7);ctx.fill();ctx.fillStyle=th.b2;ctx.beginPath();ctx.arc(Px,Py,R*.045,0,7);ctx.fill();
  ctx.fillStyle=rgba(th.tx,.85);ctx.beginPath();ctx.arc(Px-hx*R*.2,Py-hy*R*.2,R*.07,0,7);ctx.fill();ctx.lineCap='butt'}
 const ty=b.y+D+(b.h-D)*.3,tw=b.w*.84,tx=b.x+(b.w-tw)/2,f=U*.036*S.psz/100;
 ctx.textBaseline='middle';ctx.fillStyle=th.tx;ctx.font=tf(f);mq(ttl(),tx,ty,tw,'center',t,f);
 ctx.fillStyle=rgba(th.tx,.6);ctx.font=`500 ${f*.62}px ${FS.ui}`;mq($('#artist').value,tx,ty+f*.95,tw,'center',t,f*.62);
 ctx.fillStyle=th.tx;pbar(tx,b.y+b.h-U*.012*S.psz/100,tw,t,th,0)}


/* ===== Visualizer audio: batang spektrum, radial, gelombang, debu bass. Digambar di belakang lirik ===== */
const VZ={b:new Float32Array(64)};
const VZL={none:'Mati',bars:'Batang spektrum',radial:'Radial',wave:'Gelombang',dust:'Debu bass'};
const vzReal=()=>!!(S.an&&S.hasAudio&&S.playing&&S.fa);
/* Isi VZ.b (0..1, 64 pita) dari analyser, atau dari gerak sintetis bila belum ada audio; turun perlahan agar tidak berkedip */
function vzData(t){
 const b=VZ.b,real=vzReal();
 for(let i=0;i<64;i++){let v;
  if(real){const k=Math.min(S.fa.length-1,Math.floor(1+Math.pow(i/64,1.6)*86));v=S.fa[k]/255}
  else if(S.playing)v=.3+.25*Math.sin(t*6+i*.7)*Math.sin(t*2.3+i*.3)+.1*Math.sin(t*11+i);
  else v=0;
  b[i]=Math.max(clamp(v),b[i]*.86)}}
function vzBars(t,th,k){
 const n=48,sr=szRect(),x0=sr?sr.x0:W*.06,x1=sr?sr.x1:W*.94,bw=(x1-x0)/n,pb=S.player?pbox():null;
 const base=pb&&S.pa==='b'?pb.y-U*.015:(sr?sr.y1:H)-U*.03,mh=U*.16*k;
 ctx.fillStyle=rgba(th.ac,Math.min(.8,.25+.45*k));
 for(let i=0;i<n;i++){const h=Math.max(2,VZ.b[Math.floor(i*64/n)]*mh);ctx.fillRect(x0+i*bw+bw*.15,base-h,bw*.7,h)}}
function vzRadial(t,th,k){
 const cx=W/2,cy=baseCy(),r0=U*.2,m=64,len=U*.12*k;
 ctx.save();ctx.translate(cx,cy);ctx.rotate(t*.12);ctx.strokeStyle=rgba(th.ac,Math.min(.85,.3+.5*k));ctx.lineCap='round';ctx.lineWidth=Math.max(2,U*.006);
 ctx.beginPath();
 for(let i=0;i<m;i++){const j=i<m/2?i:m-1-i,v=VZ.b[Math.min(63,j*2)],a=i/m*Math.PI*2,l=U*.01+v*len,c=Math.cos(a),s=Math.sin(a);ctx.moveTo(c*r0,s*r0);ctx.lineTo(c*(r0+l),s*(r0+l))}
 ctx.stroke();ctx.globalAlpha=.3;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r0*.9,0,7);ctx.stroke();ctx.restore()}
function vzWave(t,th,k){
 const sr=szRect(),x0=sr?sr.x0:W*.06,x1=sr?sr.x1:W*.94,w=x1-x0,cy=baseCy(),N=120,amp=U*.08*k,td=S.an&&S.hasAudio&&S.playing&&S.ta;
 ctx.beginPath();
 for(let i=0;i<=N;i++){const f=i/N;let v;
  if(td)v=(S.ta[Math.floor(f*(S.ta.length-1))]-128)/128*1.6;
  else if(S.playing)v=Math.sin(f*18+t*7)*.5*Math.sin(f*5+t*2)+.2*Math.sin(f*40-t*11);
  else v=0;
  const y=cy+clamp(v,-1,1)*amp*Math.sin(f*Math.PI);if(i)ctx.lineTo(x0+f*w,y);else ctx.moveTo(x0+f*w,y)}
 ctx.strokeStyle=rgba(th.ac,Math.min(.9,.35+.5*k));ctx.lineWidth=Math.max(2,U*.005);ctx.lineJoin='round';ctx.stroke()}
function vzDust(t,th,k){
 const n=70,q=beatQ(),pu=S.pulse||0;
 for(let i=0;i<n;i++){
  const sp=.012+rnd(i+7)*.03,x=(((rnd(i)+Math.sin(t*.3+i)*.02)%1)+1)%1*W,y=(((rnd(i+50)-t*sp)%1)+1)%1*H;
  const r=(U*.003+rnd(i+90)*U*.006)*(1+q*1.2*k+pu*.8);
  ctx.globalAlpha=clamp((.15+.35*rnd(i+30))*Math.min(1,.5+k)*(.6+.4*Math.sin(t*2+i)));
  ctx.fillStyle=i%3?th.tx:th.ac;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}}
function viz(t,th){
 const s=S.vzs;if(!s||s==='none'||!VZL[s])return;
 vzData(t);const k=clamp((+S.vzi||60)/100*RK.g,.1,1.2);
 ctx.save();ctx.globalAlpha=1;
 if(s==='bars')vzBars(t,th,k);else if(s==='radial')vzRadial(t,th,k);else if(s==='wave')vzWave(t,th,k);else if(s==='dust')vzDust(t,th,k);
 ctx.restore()}

/* ===== Reaksi pada bagian lagu: reff terdeteksi dari energi audio dan baris lirik berulang ===== */
const RK={e:null,src:null,rep:0,runs:[],g:1,lv:.5,fl:0,pk:0};
function rkInfo(){
 const e=$('#rkh');if(!e)return;
 e.textContent='Sumber deteksi: '+(RK.e?'energi audio siap':'energi audio belum ada (pilih audio di kotak Lagu)')+'; '+(RK.rep?RK.rep+' baris lirik berulang (dianggap reff)':'tidak ada baris lirik berulang')+'.'}
/* rms: energi audio per 0,1 detik. Dihaluskan sekitar 4 detik lalu dinormalkan ke 0..1 (kuartil bawah sampai persentil 92) */
function rkBuild(rms){
 const n=rms.length;RK.e=null;
 if(n>=50){
  const w=20,p=new Float64Array(n+1);for(let i=0;i<n;i++)p[i+1]=p[i]+rms[i];
  const sm=new Float32Array(n);for(let i=0;i<n;i++){const a=Math.max(0,i-w),b=Math.min(n,i+w+1);sm[i]=(p[b]-p[a])/(b-a)}
  const s=Array.from(sm).sort((x,y)=>x-y),lo=s[Math.floor(n*.25)],hi=s[Math.floor(n*.92)];
  if(hi>0&&(hi-lo)/hi>.12){const e=new Float32Array(n);for(let i=0;i<n;i++)e[i]=clamp((sm[i]-lo)/(hi-lo));RK.e=e}}
 rkInfo()}
/* Baris yang teksnya muncul 2 kali atau lebih dianggap reff; baris reff berurutan digabung menjadi satu rentang */
function rkLines(){
 if(RK.src===S.lines)return;RK.src=S.lines;
 const L=S.lines,cnt=new Map(),key=l=>l.text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
 L.forEach(l=>{const k=key(l);if(k.length>=6)cnt.set(k,(cnt.get(k)||0)+1)});
 const rep=L.map(l=>(cnt.get(key(l))||0)>=2);RK.runs=[];let a=-1;
 L.forEach((l,i)=>{if(rep[i]){if(a<0)a=i}else if(a>=0){RK.runs.push([L[a].t,L[i-1].e]);a=-1}});
 if(a>=0)RK.runs.push([L[a].t,L[L.length-1].e]);
 RK.rep=rep.filter(Boolean).length;rkInfo()}
/* Tingkat bagian lagu 0..1 pada waktu t (0 bait tenang, 1 reff); 0,5 bila tidak ada data */
function rkLevel(t){
 rkLines();
 let a=-1,b=-1;
 if(RK.e){const v=RK.e[clamp(Math.floor(t*10),0,RK.e.length-1)];a=v*v*(3-2*v)}
 if(RK.runs.length){b=0;for(const r of RK.runs)if(t>=r[0]&&t<=r[1])b=Math.max(b,Math.min(clamp((t-r[0])/.8),clamp((r[1]-t)/.8)))}
 if(a<0&&b<0)return .5;
 if(a<0)return .15+.75*b;
 if(b<0)return a;
 return Math.max(a,.9*b)}
const rkGain=lv=>{const s=clamp(S.rks/100,.1,1);return 1-.5*s+1.3*s*lv};
function rkStep(t){
 if(!S.rk){RK.g=1;RK.lv=.5;RK.fl=0;return}
 RK.lv=rkLevel(t);RK.g=rkGain(RK.lv);
 if(S.rkf&&S.playing&&S.kick>.6&&RK.pk<.35&&RK.lv>.4)RK.fl=Math.min(1,RK.lv);
 RK.pk=S.kick;RK.fl*=.88;if(RK.fl<.01)RK.fl=0}
function rkDraw(th){
 if(!S.rk)return;const s=clamp(S.rks/100,.1,1),lift=Math.max(0,RK.lv-.5)*2;
 if(lift>.02){ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(W/2,H*.45,U*.1,W/2,H*.45,Math.hypot(W,H)*.6);
  g.addColorStop(0,rgba(th.ac,.16*s*lift));g.addColorStop(1,rgba(th.ac,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}
 if(RK.fl>0){ctx.save();ctx.globalCompositeOperation='screen';ctx.fillStyle=rgba(th.ac,.14*s*RK.fl);ctx.fillRect(0,0,W,H);ctx.restore()}}

function render(t){
 const th=TH[S.theme];ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;
 rkStep(t);bg(t,th);viz(t,th);
 let c=-1;for(let i=0;i<S.lines.length;i++){if(t>=S.lines[i].t)c=i;else break}
 {const q=(S.beat?S.kick*S.bti/100:0)*RK.g,j=U*.012*q;ctx.save();ctx.translate(W/2+(rnd(Math.floor(t*40))-.5)*j,H/2+(rnd(Math.floor(t*40)+5)-.5)*j);ctx.scale(1+q*.07,1+q*.07);ctx.translate(-W/2,-H/2);
  if(c<0){S.bbT=null;intro(t,th)}else scene(c,t,th);ctx.restore()}
 finish(th,t);rkDraw(th);ctx.save();ctx.translate(S.pos.player[0]*W,S.pos.player[1]*H);player(t,th);ctx.restore();wmDraw(t);guides();szGuide()}
const LV={s:'',t:'',sk:$('#seek'),tm:$('#tm')};
function loop(){
 const t=T();
 if(S.an&&S.playing){S.an.getByteFrequencyData(S.fa);if(S.vzs==='wave'&&S.ta)S.an.getByteTimeDomainData(S.ta);let s=0;for(let i=1;i<7;i++)s+=S.fa[i];const pl=s/6/255;S.kick=Math.max(S.kick*.85,pl-S.avg>.04?(pl-S.avg)*4:0);S.avg=S.avg*.92+pl*.08;S.pulse=pl}else{S.pulse*=.9;S.kick*=.8}
 if(S.playing&&t>=S.dur-.03){
  S.playing=false;if(S.hasAudio)S.audio.pause();S.base=S.dur;sync();
  if(S.exporting){if(!S.stopping){S.stopping=true;setTimeout(()=>S.rec.stop(),500)}}else seek(0)}
 const tt=Math.min(t,S.dur);render(tt);
 if(!S.drag){const v=tt.toFixed(2);if(LV.s!==v){LV.s=v;LV.sk.value=tt}}
 const tx=mmss(tt)+' / '+mmss(S.dur);if(LV.t!==tx){LV.t=tx;LV.tm.textContent=tx}
 requestAnimationFrame(loop)}

/* Posisi elemen: kotak sentuh, panduan geser */
function baseCy(){const c=baseCy0(),sr=szRect();if(!sr)return c;const a=sr.y0+U*.14,b=sr.y1-U*.14;return a<b?clamp(c,a,b):(sr.y0+sr.y1)/2}
function baseCy0(){
 if(!S.player)return H*.46;
 const b=pbox(),y1=b.y+b.h,below=S.pa==='t'||(S.pa==='m'&&H-y1>=b.y);
 return below?y1+U*.02+(H-y1-U*.02)*.48:(b.y-U*.02)*.46}
function curLine(){const t=T();let c=null;for(const l of S.lines){if(t>=l.t)c=l;else break}return c}
function rects(){
 const r={},cy=baseCy(),P=S.pos,mw=Math.min(W*.82,U*1.15),ln=curLine();
 const B=S.bbT;r.text=B?{x:B.x0,y:B.y0,w:B.x1-B.x0,h:B.y1-B.y0}:{x:W/2-mw/2+P.text[0]*W,y:cy-U*.15+P.text[1]*H,w:mw,h:U*.3};
 if(ln&&ln.sub)r.sub={x:W*.1+(P.text[0]+P.sub[0])*W,y:cy+U*.23+(P.text[1]+P.sub[1])*H,w:W*.8,h:U*.06};
 if(S.player){const b=pbox();r.player={x:b.x+P.player[0]*W,y:b.y+P.player[1]*H,w:b.w,h:b.h}}
 const w=wmRect();if(w)r.wm=w;return r}
function guides(){
 if(!(S.mv||S.dg)||S.exporting)return;
 const R=rects(),sel=$('#pel').value;
 ctx.save();ctx.lineWidth=Math.max(2,U*.003);ctx.setLineDash([U*.02,U*.012]);
 for(const k in R){const r=R[k];ctx.strokeStyle=k===sel?'#ffffff':'rgba(255,255,255,.35)';ctx.strokeRect(r.x,r.y,r.w,r.h)}
 ctx.setLineDash([]);ctx.strokeStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.moveTo(W/2,0);ctx.lineTo(W/2,H);ctx.stroke();ctx.restore()}

function bbAdd(x,y,w,h){
 const m=ctx.getTransform(),b=S.bb||(S.bb={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9});
 [[x,y-h/2],[x+w,y-h/2],[x,y+h/2],[x+w,y+h/2]].forEach(([px,py])=>{const X=m.a*px+m.c*py+m.e,Y=m.b*px+m.d*py+m.f;
  b.x0=Math.min(b.x0,X);b.y0=Math.min(b.y0,Y);b.x1=Math.max(b.x1,X);b.y1=Math.max(b.y1,Y)})}
