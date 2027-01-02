// The video recorders (The Money Thesis, School): play, pause, skip, seek, mute and full screen.
document.querySelectorAll('.vcr').forEach(box=>{
const q=s=>box.querySelector(s),v=q('video'),play=q('.vplay'),bar=q('.vbar'),time=q('time'),mute=q('.vmute'),full=q('.vfull');
const IC={play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2v12l10-6z" fill="currentColor"/></svg>Play',pause:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z" fill="currentColor"/></svg>Pause'};
const clock=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const toggle=()=>{if(v.paused)v.play().catch(()=>{});else v.pause()};
let held=false;
function show(){const d=v.duration||0;time.textContent=clock(v.currentTime)+(d?' / '+clock(d):'');if(!held)bar.value=d?v.currentTime/d*1000:0;bar.setAttribute('aria-valuetext',time.textContent)}
function state(){const on=!v.paused&&!v.ended;box.classList.toggle('on',on);play.innerHTML=on?IC.pause:IC.play}
play.addEventListener('click',toggle);v.addEventListener('click',toggle);q('.vcrbig').addEventListener('click',()=>{toggle();play.focus({preventScroll:true})});
['play','pause','ended'].forEach(e=>v.addEventListener(e,state));['timeupdate','loadedmetadata','seeked'].forEach(e=>v.addEventListener(e,show));
box.querySelectorAll('[data-skip]').forEach(b=>b.addEventListener('click',()=>{if(v.duration)v.currentTime=Math.max(0,Math.min(v.duration,v.currentTime+ +b.dataset.skip))}));
bar.addEventListener('input',()=>{held=true;if(v.duration)time.textContent=clock(bar.value/1000*v.duration)+' / '+clock(v.duration)});
bar.addEventListener('change',()=>{held=false;if(v.duration)v.currentTime=bar.value/1000*v.duration});
mute.addEventListener('click',()=>{v.muted=!v.muted;mute.textContent=v.muted?'Unmute':'Mute'});
full.addEventListener('click',()=>{const s=q('.vcrscreen');if(document.fullscreenElement)document.exitFullscreen();else if(s.requestFullscreen)s.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()});
// stop talking once the reader has moved on
new IntersectionObserver(es=>{if(!es[0].isIntersecting&&!v.paused&&!document.fullscreenElement)v.pause()},{threshold:0}).observe(box);
// one recorder at a time
v.addEventListener('play',()=>document.querySelectorAll('.vcr video').forEach(o=>{if(o!==v)o.pause()}));
state();show();
});
