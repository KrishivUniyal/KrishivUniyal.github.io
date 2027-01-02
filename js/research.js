// Research: leaf through the paper. Two pages at a time on a desktop, one on a phone; tap a page to enlarge it.
(function(){
const box=document.getElementById('paper');if(!box)return;
const PG=[1,5,20,24],NAME=["Abstract","The question","Comparison","Conclusion"],N=PG.length,$=q=>box.querySelector(q),wide=matchMedia('(min-width:901px)'),calm=matchMedia('(prefers-reduced-motion:reduce)'),L=$('.ppl'),R=$('.ppr'),flip=$('.pflip'),[front,back]=flip.children,prev=$('.pprev'),next=$('.pnext'),tabs=[...box.querySelectorAll('.ptabs button')];
let at=1,busy=null;
const src=n=>`img/paper/${String(PG[n-1]).padStart(2,'0')}.webp`,load=n=>{if(n<1||n>N)return Promise.resolve();const i=new Image();i.src=src(n);return i.decode().catch(()=>{})};
const put=(b,n)=>{const i=b.firstElementChild;i.src=src(n);i.alt=`${NAME[n-1]}, a page of the paper`;b.dataset.full=src(n);b.dataset.cap=`From Credit to Enterprise: ${NAME[n-1]}`;b.setAttribute('aria-label',`Enlarge: ${NAME[n-1]}`)};
function label(){const w=wide.matches;$('.pcount').textContent=w?`Pages ${at} and ${at+1} of ${N}`:`Page ${at} of ${N}`;prev.disabled=at<=1;next.disabled=at>=(w?N-1:N);
 tabs.forEach(t=>t.classList.toggle('on',+t.dataset.p===at||w&&+t.dataset.p===at+1))}
async function go(n){const w=wide.matches;n=Math.max(1,Math.min(w?N-1:N,n));if(w)n-=(n+1)%2;if(n===at)return;
 if(busy)busy.finish();const old=at,fwd=n>old;at=n;label();
 await Promise.all(w?[load(n),load(n+1)]:[load(n)]);if(at!==n)return;
 if(!w||calm.matches||!flip.animate){put(L,n);put(R,Math.min(N,n+1))}
 else{const a=L.dataset.full,b=R.dataset.full;
  front.src=fwd?b:src(n+1);back.src=fwd?src(n):a;flip.hidden=false;
  if(fwd)put(R,n+1);else put(L,n);
  const k=[{transform:'rotateY(0deg)'},{transform:'rotateY(-180deg)'}],an=busy=flip.animate(fwd?k:k.reverse(),{duration:750,easing:'cubic-bezier(.45,.05,.3,1)',fill:'both'});
  an.onfinish=()=>{put(L,n);put(R,n+1);flip.hidden=true;an.cancel();if(busy===an)busy=null}}
 load(n+(w?2:1));if(w)load(n+3)}
const step=()=>wide.matches?2:1;
prev.addEventListener('click',()=>go(at-step()));next.addEventListener('click',()=>go(at+step()));
tabs.forEach(t=>t.addEventListener('click',()=>go(+t.dataset.p)));
let x=null;const bk=$('.pbook');bk.addEventListener('touchstart',e=>{x=e.touches.length===1?e.touches[0].clientX:null},{passive:true});bk.addEventListener('touchend',e=>{if(x===null)return;const d=e.changedTouches[0].clientX-x;x=null;if(Math.abs(d)>45)go(at+(d<0?step():-step()))},{passive:true});
wide.addEventListener('change',()=>{if(wide.matches)at-=(at+1)%2;put(L,at);put(R,Math.min(N,at+1));label()});
label();
})();
