// In the papers: the broadsheet spins in, unfolds, and turns its pages. Also the postcard in Let's talk.
(function(){
const box=document.getElementById('papers');if(!box)return;
const wide=matchMedia('(min-width:901px)'),$=q=>box.querySelector(q),stage=$('.npstage'),prev=$('.npprev'),next=$('.npnext'),count=$('.npcount');
// pages in reading order
const A=box.querySelector('.npleaf[style*="2"]'),B=box.querySelector('.npleaf[style*="1"]'),leaves=[A,B];
const pages=[$('.npf'),A.children[0],A.children[1],B.children[0],B.children[1],$('.npright .npg')];
let at=0; // first page in view, 0 to 5
function show(k){at=Math.max(0,Math.min(5,k));
 if(wide.matches){at-=at%2;leaves.forEach((l,i)=>l.classList.toggle('turned',at/2>i));pages.forEach((p,i)=>p.inert=i!==at&&i!==at+1);count.textContent=`Pages ${at+1} and ${at+2} of 6`}
 else{pages.forEach(p=>p.inert=false);count.textContent=`${at+1} of 6`}
 prev.disabled=at<=0;next.disabled=at>=(wide.matches?4:5)}
function go(k){if(!wide.matches){const p=pages[Math.max(0,Math.min(5,k))];stage.scrollTo({left:stage.scrollLeft+p.getBoundingClientRect().left-stage.getBoundingClientRect().left,behavior:'smooth'})}show(k)}
prev.addEventListener('click',()=>go(at-(wide.matches?2:1)));next.addEventListener('click',()=>go(at+(wide.matches?2:1)));
box.querySelectorAll('[data-np]').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.np-1)));
let t=0;stage.addEventListener('scroll',()=>{if(wide.matches)return;clearTimeout(t);t=setTimeout(()=>{const w=pages[1].offsetLeft-pages[0].offsetLeft;show(Math.round(stage.scrollLeft/w))},120)},{passive:true});
wide.addEventListener('change',()=>{stage.scrollLeft=0;show(0)});show(0);
const once=(el,wait,cls,amount,then)=>{el.classList.add(wait);const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();el.classList.remove(wait);el.classList.add(cls);if(then)then()}},{threshold:amount});io.observe(el)};
once(stage,'npwait','npgo',.4);stage.addEventListener('animationend',e=>{if(e.animationName==='npopen')stage.classList.remove('npgo')});
const card=document.querySelector('.postcard'),plane=card.querySelector('.pcplane'),fly=()=>{plane.classList.remove('pcfly');void plane.getBoundingClientRect();plane.classList.add('pcfly')};
const holder=card.parentElement,io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();card.classList.remove('pcwait');card.classList.add('pcin');setTimeout(fly,1000)}},{threshold:.3});card.classList.add('pcwait');io.observe(holder);
const mail=card.querySelector('.pcto a'),copy=document.getElementById('pccopy');mail.addEventListener('click',fly);
copy.addEventListener('click',()=>{const ok=()=>{copy.textContent='Copied';fly();setTimeout(()=>copy.textContent='Copy',2200)};navigator.clipboard?navigator.clipboard.writeText(mail.textContent).then(ok,()=>getSelection().selectAllChildren(mail)):getSelection().selectAllChildren(mail)});
// whole perforations on every side of a stamp, whatever its size
const ro=new ResizeObserver(es=>es.forEach(({target:t})=>{const w=t.offsetWidth,h=t.offsetHeight;if(!w||!h)return;t.style.setProperty('--tw',w/Math.round(w/14)+'px');t.style.setProperty('--th',h/Math.round(h/14)+'px')}));document.querySelectorAll('.stamp>span').forEach(t=>ro.observe(t));
})();
