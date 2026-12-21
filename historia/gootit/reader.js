(function(){
var S=window.GOOTIT,i=0,fs=20;
var rd=document.getElementById('rd'),lab=document.getElementById('lab'),toc=document.getElementById('toc');
S.forEach(function(s,k){var a=document.createElement('a');a.href='#'+s.id;a.textContent=s.short;a.onclick=function(e){e.preventDefault();go(k)};toc.appendChild(a)});
function go(k){i=Math.max(0,Math.min(S.length-1,k));var s=S[i];
 rd.className='spread '+(s.tr?'two':'one');
 rd.innerHTML='<div class="pg scan"><img alt="'+s.label+'" src="'+s.src+'"></div>'+(s.tr?'<div class="pg tr">'+s.tr+'</div>':'');
 lab.textContent=s.label;
 Array.prototype.forEach.call(toc.children,function(a,j){a.classList.toggle('on',j===i)});
 history.replaceState(null,'','#'+s.id)}
document.getElementById('pv').onclick=function(){go(i-1)};document.getElementById('nx').onclick=function(){go(i+1)};
function sz(d){fs=Math.max(13,Math.min(30,fs+d));document.getElementById('gootit').style.setProperty('--fs',fs+'px')}
document.getElementById('am').onclick=function(){sz(-1)};document.getElementById('ap').onclick=function(){sz(1)};
addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
var h=location.hash.slice(1),k=0;S.forEach(function(s,j){if(s.id===h)k=j});go(k);
})();
