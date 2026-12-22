const V=BOOK.views,TOC=BOOK.toc,$=id=>document.getElementById(id);
const sp=$('spread'),L=$('L'),R=$('R'),frame=$('frame'),flow=$('flow'),scan=$('scan'),folio=$('folio');
let vi=0,sub=0,fs=+localStorage.getItem('fs')||22,fsBase=fs,narrow=false,PW=600,PH=830,PAD=44,np=1,busy=0,GAP=0,COLS=1;
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,rm?0:ms));
const idx=k=>V.findIndex(v=>v.key===k);
function layout(){
  const vw=innerWidth,vh=innerHeight,availH=vh-44-44-14;narrow=vw<900;
  if(narrow){PW=Math.min(vw-8,availH*0.78);PH=availH}else{PH=Math.min(availH,(vw-24)/2/0.72);PW=PH*0.72}
  PW=Math.floor(PW);PH=Math.floor(PH);PAD=Math.round(PW*0.075);
  const r=document.documentElement.style;r.setProperty('--pw',PW+'px');r.setProperty('--ph',PH+'px');r.setProperty('--pad',PAD+'px');r.setProperty('--fs',fs+'px');
  sp.classList.toggle('narrow',narrow);
  const textonly=V[vi].kind==='text';
  COLS=(textonly&&!narrow)?2:1;
  const fw=COLS*PW-2*PAD,fh=PH-Math.round(PAD*.9)-Math.round(PAD*1.15);
  GAP=2*PAD;frame.style.width=fw+'px';frame.style.height=fh+'px';
  flow.style.width=fw+'px';flow.style.columnWidth=((fw-(COLS-1)*GAP)/COLS)+'px';flow.style.columnGap=GAP+'px';flow.style.columnCount=COLS;
}
function fit(){
  if(V[vi].kind!=='scan'){fs=fsBase;layout();measure();return}
  const floor=Math.max(16,fsBase-3);
  for(let f=fsBase;f>=floor;f--){fs=f;layout();measure();if(np<=3)break}
}
function measure(){
  const cw=(parseFloat(frame.style.width)-(COLS-1)*GAP)/COLS;
  const c=Math.max(1,Math.round((flow.scrollWidth+GAP)/(cw+GAP)));
  np=Math.ceil(c/COLS);return {step:COLS*(cw+GAP)}
}
function setSub(){const m=measure();flow.style.transform='translateX('+(-sub*m.step)+'px)'}
function total(){return np+(narrow&&V[vi].kind!=='text'?1:0)}
function narrowScan(){return narrow&&V[vi].kind!=='text'&&sub===0}
function label(){
  const v=V[vi];let s=v.label;const t=total();
  const pos=narrow&&v.kind!=='text'?sub+1:sub+1;
  if(t>1)s+=' · '+(pos)+'/'+t;
  folio.textContent=narrow&&narrowScan()?'':s;
  const pn=$('pn');pn.value=v.kind==='scan'?String(v.n):v.label;
  $('rng').max=V.length-1;$('rng').value=vi;
  try{history.replaceState(null,'','#'+v.key+(sub?'-'+(sub+1):''))}catch(e){}
}
function applyView(){
  const v=V[vi];
  document.documentElement.style.setProperty('--paper','rgb('+(v.kind==='cover'?[203,187,152]:v.color).join(',')+')');
  sp.classList.toggle('textonly',v.kind==='text');sp.classList.toggle('cv',v.kind==='cover');
  if(v.img){scan.src=v.img}
  flow.innerHTML=v.html;
  layout();
  if(v.kind==='cover'){}
}
async function go(nvi,nsub,dir){
  if(nvi<0||nvi>=V.length)return;const my=++busy;
  const viewChange=nvi!==vi;
  flow.style.opacity=0;if(viewChange)scan.style.opacity=0;
  await wait(viewChange?260:180);if(my!==busy)return;
  if(viewChange){vi=nvi;applyView();await (document.fonts?document.fonts.ready:0);}
  fit();
  const off=narrow&&V[vi].kind!=='text'?1:0;
  // sub counts text pages (wide) or scan+text (narrow)
  sub=nsub==='last'?total()-1:Math.max(0,Math.min(nsub||0,total()-1));
  if(narrow&&V[vi].kind!=='text'&&sub===0){sp.classList.add('sc')}else{sp.classList.remove('sc')}
  const ts=narrow&&V[vi].kind!=='text'?sub-1:sub;
  const m=measure();flow.style.transition='none';flow.style.transform='translateX('+(-Math.max(0,ts)*m.step+(dir||0)*14)+'px)';flow.getBoundingClientRect();
  flow.style.transition='';flow.style.transform='translateX('+(-Math.max(0,ts)*m.step)+'px)';
  label();flow.style.opacity=1;scan.style.opacity=1;
  preload();
}
const _pre={};
function preload(){[vi-1,vi+1].forEach(i=>{const v=V[i];if(!v||!v.img||_pre[v.img])return;const im=new Image();im.src=v.img;_pre[v.img]=im;if(im.decode)im.decode().catch(()=>{})})}
function next(){const t=total();if(sub<t-1)go(vi,sub+1,1);else if(vi+1>=V.length&&BOOK.next)location.href=BOOK.next;else go(vi+1,0,1)}
function prev(){if(sub>0)go(vi,sub-1,-1);else if(vi>0){go(vi-1,'last',-1)}else if(BOOK.prev)location.href=BOOK.prev+'#sanasto'}
$('bNext').onclick=next;$('bPrev').onclick=prev;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'&&e.key!=='Escape')return;
  if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();next()}
  else if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();prev()}
  else if(e.key==='Home')go(0,0);else if(e.key==='End')go(V.length-1,0);
  else if(e.key==='+'||e.key==='=')size(2);else if(e.key==='-')size(-2);
  else if(e.key==='/'){e.preventDefault();openP('srch');$('q').focus()}else if(e.key==='Escape')closeP()});
function size(d){fsBase=Math.max(16,Math.min(40,fsBase+d));localStorage.setItem('fs',fsBase);const keep=sub/Math.max(1,np);fit();sub=Math.min(np-1,Math.round(keep*np));setSub();label()}
$('bSm').onclick=()=>size(-2);$('bLg').onclick=()=>size(2);
sp.addEventListener('click',e=>{if(e.target.closest('a'))return;const r=sp.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
  if(x>0.62)next();else if(x<0.38)prev()});
let tx=null;sp.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
sp.addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>50){d<0?next():prev()}},{passive:true});
$('rng').oninput=e=>go(+e.target.value,0);
$('pn').onchange=e=>{const t=e.target.value.trim();const n=V.findIndex(v=>v.n===+t||v.label.toLowerCase()===t.toLowerCase());if(n>=0)go(n,0)};
$('pn').onfocus=e=>e.target.select();
// panels
function openP(id){closeP();$(id).classList.add('on')}function closeP(){document.querySelectorAll('.panel').forEach(p=>p.classList.remove('on'))}
$('bToc').onclick=()=>{const o=$('toc').classList.contains('on');closeP();if(!o)$('toc').classList.add('on')};
$('bSrch').onclick=()=>{const o=$('srch').classList.contains('on');closeP();if(!o){$('srch').classList.add('on');$('q').focus()}};
$('toc').innerHTML='<a data-k="kansi">Kansi ja nimiösivu</a>'+(idx('johdanto')>=0?'<a data-k="johdanto">Toimittajan johdanto</a>':'')+TOC.map(t=>`<a data-k="${t.k}"><small>${V[idx(t.k)].label}</small>${t.t}</a>`).join('')+(idx('sanasto')>=0?'<a data-k="sanasto">Sanasto</a>':'');
$('toc').onclick=e=>{const a=e.target.closest('a');if(a){go(idx(a.dataset.k),0);closeP()}};
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const FT=V.map(v=>fold(v.txt));
$('q').oninput=e=>{const q=fold(e.target.value.trim());const out=$('res');if(q.length<2){out.innerHTML='';return}
  let h='',c=0;
  for(const t of TOC){if(fold(t.t).includes(q)){h+=`<a data-k="${t.k}"><small>Otsikko · ${V[idx(t.k)].label}</small>${t.t}</a>`;if(++c>25)break}}
  let n=0;for(let i=0;i<V.length&&n<40;i++){const p=FT[i].indexOf(q);if(p<0)continue;n++;const s=V[i].txt;const a=Math.max(0,p-40);const sn=s.slice(a,p+q.length+60);
    h+=`<a data-k="${V[i].key}"><small>${V[i].label}</small>…${sn.replace(/</g,'&lt;')}…</a>`}
  out.innerHTML=h||'<p>Ei tuloksia.</p>'};
$('res').onclick=e=>{const a=e.target.closest('a');if(a){go(idx(a.dataset.k),0);closeP()}};
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{const was=narrow;fit();if(was!==narrow){sub=0}sub=Math.min(sub,total()-1);if(narrow&&V[vi].kind!=='text')sp.classList.toggle('sc',sub===0);setSub();label()},120)});
function fromHash(){const m=location.hash.match(/^#([a-z0-9]+)(?:-(\d+))?/);let i=0,s=0;if(m){const k=idx(m[1]);if(k>=0){i=k;s=(+m[2]||1)-1}}return [i,s]}
addEventListener('hashchange',()=>{const [i,s]=fromHash();if(i!==vi||s!==sub)go(i,s)});
(async()=>{await document.fonts.load('24px "EB Garamond"');await document.fonts.load('italic 24px "EB Garamond"');const [i,s]=fromHash();vi=i;applyView();layout();measure();sub=0;await go(i,s,0)})();
