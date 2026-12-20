// Train scroll bar: a train runs from Mussoorie to Delhi as you scroll. Drag it (or the track) to move through the page.
(function(){
const S=[['top','Mussoorie','मसूरी','Start'],['then','Dehradun','देहरादून','Then and now'],['journey','Haridwar','हरिद्वार','Journey'],['build','Roorkee','रुड़की','What I build'],['about','Muzaffarnagar','मुज़फ़्फ़रनगर','About me'],['wts','Meerut','मेरठ','Walk The Summit'],['medimate','Modinagar','मोदीनगर','MediMate'],['work','Ghaziabad','ग़ाज़ियाबाद','Business and finance'],['honours','Sahibabad','साहिबाबाद','Honours'],['school','Shahdara','शाहदरा','School'],['connect','Delhi','दिल्ली','Say hi']];
const secs=S.map(s=>s[0]==='top'?document.body:document.getElementById(s[0]));
const rail=document.createElement('div');rail.className='rail';rail.setAttribute('role','navigation');rail.setAttribute('aria-label','Train journey: jump to a section');
const train=`<div class="train" aria-hidden="true"><svg viewBox="0 0 84 30"><g fill="#fffaf0" stroke="#1e2a42" stroke-width="1.8" stroke-linejoin="round"><circle class="puff" cx="70" cy="2" r="4"/><circle class="puff" cx="70" cy="2" r="4"/><circle class="puff" cx="70" cy="2" r="4"/><rect x="2" y="6" width="34" height="16" rx="3"/><path d="M7 10h8v6H7zM20 10h8v6h-8z" fill="#cfe3ef"/><path d="M40 10h26v12H40z" fill="#c2412d"/><path d="M58 4h14v18H58z" fill="#1e2a42"/><path d="M61 7h8v6h-8z" fill="#cfe3ef"/><path d="M44 10v-6h6v6" fill="#1e2a42"/><path d="M72 22l8 0-4-6h-4z" fill="#f2a531"/><path d="M36 15h4"/></g><g fill="#1e2a42"><circle cx="10" cy="24" r="3.6"/><circle cx="28" cy="24" r="3.6"/><circle cx="46" cy="24" r="4"/><circle cx="58" cy="24" r="4"/><circle cx="68" cy="24" r="3.2"/></g></svg></div>`;
rail.innerHTML=`<div class="track"></div><div class="now"></div><div class="stops">${S.map((s,i)=>`<div class="stop"><a class="board" href="#${s[0]==='top'?'':s[0]}" data-i="${i}" title="${s[3]}"><i>${s[2]}</i>${s[1].toUpperCase()}</a><span class="lbl">${s[3]}</span></div>`).join('')}</div>${train}`;
document.body.appendChild(rail);
const stops=[...rail.querySelectorAll('.stop')],tr=rail.querySelector('.train'),trk=rail.querySelector('.track'),now=rail.querySelector('.now');
const wide=()=>innerWidth>=1100;
let pos=[],marks=[],moveT;
function measure(){const H=document.documentElement.scrollHeight-innerHeight;
 pos=secs.map((el,i)=>i===0?0:Math.min(H,Math.max(0,el.getBoundingClientRect().top+scrollY-70)));
 for(let i=1;i<pos.length;i++)if(pos[i]<pos[i-1])pos[i]=pos[i-1];
 pos[pos.length-1]=Math.min(pos[pos.length-1],H);
 const rr=rail.getBoundingClientRect();
 marks=stops.map(s=>{const b=s.getBoundingClientRect();return wide()?b.top+b.height/2-rr.top:b.left+b.width/2-rr.left})}
function at(y){let i=0;while(i<pos.length-2&&y>=pos[i+1])i++;const span=pos[i+1]-pos[i];const t=span>0?Math.min(1,Math.max(0,(y-pos[i])/span)):1;return{i,t,m:marks[i]+(marks[i+1]-marks[i])*t}}
function tick(){const y=scrollY,a=at(y),cur=a.t>.98?a.i+1:a.i;
 if(wide()){tr.style.transform=`translateY(${a.m-42}px)`}else{tr.style.transform=`translateX(${Math.max(0,a.m-39)}px)`}
 stops.forEach((s,k)=>{s.classList.toggle('on',k===cur);s.querySelector('.board').classList.toggle('on',k===cur)});
 const s=S[cur];now.innerHTML=`<i>${s[2]}</i>${s[1].toUpperCase()}<small>${s[3]}</small>`;
 tr.classList.add('moving');clearTimeout(moveT);moveT=setTimeout(()=>tr.classList.remove('moving'),260)}
function toScroll(m){let i=0;while(i<marks.length-2&&m>=marks[i+1])i++;const span=marks[i+1]-marks[i];const t=span?Math.min(1,Math.max(0,(m-marks[i])/span)):0;return pos[i]+(pos[i+1]-pos[i])*t}
let drag=false;
function pointAt(e){const rr=rail.getBoundingClientRect();return wide()?e.clientY-rr.top:e.clientX-rr.left}
trk.addEventListener('pointerdown',e=>{drag=true;trk.setPointerCapture(e.pointerId);document.documentElement.style.scrollBehavior='auto';scrollTo(0,toScroll(pointAt(e)))});
trk.addEventListener('pointermove',e=>{if(drag)scrollTo(0,toScroll(pointAt(e)))});
trk.addEventListener('pointerup',()=>{drag=false;document.documentElement.style.scrollBehavior=''});
rail.querySelectorAll('.board').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();const i=+b.dataset.i;scrollTo({top:pos[i],behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}));
measure();tick();addEventListener('scroll',tick,{passive:true});addEventListener('resize',()=>{measure();tick()});addEventListener('load',()=>{measure();tick()});setTimeout(()=>{measure();tick()},1500);
})();
