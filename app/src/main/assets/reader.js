const PG=QuranData.Page.map(([s,a])=>s>114?6236:D.ref.findIndex(r=>r[0]==s&&r[1]==a));
const st=document.createElement('style');st.textContent=`#R{position:fixed;inset:0;background:var(--bg);display:none;flex-direction:column;z-index:9}#R nav{display:flex;gap:6px;padding:6px;align-items:center;justify-content:space-between}#R select{min-width:0}
#F{flex:1;margin:0 6px 6px;border:3px double #d9b45b;border-radius:8px;overflow:auto;padding:6px 10px;touch-action:pan-y}#P{font-family:"Amiri Quran",Amiri,"Noto Naskh Arabic",serif;text-align:justify;text-align-last:center;line-height:2}
#P h4{margin:4px 0;text-align:center;border:1px solid #d9b45b;border-radius:6px;font-size:.9em}.bs{text-align:center}.n{color:var(--ac);font-size:.8em}.tr{font:.65em/1.9 Tahoma,sans-serif;text-align:right;text-align-last:auto;border-bottom:1px solid var(--ln)}`;document.head.append(st);
document.body.insertAdjacentHTML('beforeend','<div id="R"><nav><button id="X">✕</button><select id="RS"></select><button id="TB">ترجمه</button><button id="NX">◀</button><span id="PN"></span><button id="PV">▶</button></nav><div id="F"><div id="P"></div></div></div>');
const el=id=>document.getElementById(id),R=el('R'),F=el('F'),P=el('P');
let pg=1,zoom=1,tr=false,base=20;
NM.forEach((n,i)=>el('RS').add(new Option(n,i+1)));
const pageOf=i=>{let p=1;while(p<604&&PG[p+1]<=i)p++;return p};
const dg=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function draw(){let h='';for(let i=PG[pg];i<PG[pg+1];i++){const[s,v]=D.ref[i];let x=D.ar[i];
if(v==1){h+='<h4>سورة '+NM[s-1]+'</h4>';if(s!=1&&s!=9){const w=x.split(' ');h+='<div class="bs">'+w.slice(0,4).join(' ')+'</div>';x=w.slice(4).join(' ')}}
h+='<span>'+x+' <span class="n">﴿'+dg(v)+'﴾</span> </span>';if(tr)h+='<div class="tr">'+D[T.value][i]+'</div>'}
P.innerHTML=h;el('PN').textContent=pg;el('RS').value=D.ref[PG[pg]][0];set('p',pg);
if(tr)base=22;else{let lo=10,hi=40;for(let k=0;k<9;k++){const m=(lo+hi)/2;P.style.fontSize=m+'px';P.offsetHeight<=F.clientHeight-16?lo=m:hi=m}base=Math.max(lo,14)}
P.style.fontSize=base*zoom+'px';F.scrollTop=0}
function openP(p){pg=Math.min(604,Math.max(1,p));R.style.display='flex';zoom=1;draw()}
window.closeP=()=>{const o=R.style.display=='flex';R.style.display='none';return o};
const go=d=>openP(pg+d);
el('X').onclick=closeP;el('NX').onclick=()=>go(1);el('PV').onclick=()=>go(-1);
el('TB').onclick=()=>{tr=!tr;draw()};
el('RS').onchange=e=>openP(pageOf(D.ref.findIndex(r=>r[0]==e.target.value)));
let x0,y0,d0,z0;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
F.addEventListener('touchstart',e=>{if(e.touches.length==2){d0=dist(e.touches);z0=zoom;x0=null}else{x0=e.touches[0].clientX;y0=e.touches[0].clientY}},{passive:true});
F.addEventListener('touchmove',e=>{if(e.touches.length==2){e.preventDefault();zoom=Math.min(3,Math.max(1,z0*dist(e.touches)/d0));P.style.fontSize=base*zoom+'px'}},{passive:false});
F.addEventListener('touchend',e=>{if(x0==null)return;const t=e.changedTouches[0],dx=t.clientX-x0;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(t.clientY-y0))go(dx>0?1:-1);x0=null});
const mb=document.createElement('button');mb.textContent='مصحف';mb.onclick=()=>openP(+get('p')||1);document.querySelector('header').append(mb);
const home=H.onclick;H.onclick=()=>{home();[...G.children].forEach((b,i)=>b.onclick=()=>openP(pageOf(JZ[i])))};H.onclick();
