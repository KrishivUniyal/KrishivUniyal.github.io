// Ink-sketch journey: a scroll-driven scene drawn as SVG with a hand-drawn wobble.
// MODE is set by each preview page: 'peaks', 'train' or 'both'.
(function(){
const STOPS=[{"d": "Mussoorie", "t": "Where it starts", "x": "I grew up in the hills, where talented kids had very little to learn with.", "mine": false}, {"d": "May 2023 – Present", "t": "Founder, MediMate", "x": "Taught myself to code and built an app for small clinics. 39th of 9,000+ in ATL Tinkerpreneur 2023; Atal Catalysts at ISB.", "mine": true}, {"d": "Aug 2023 – Jun 2024", "t": "Director, Teach A Man To Fish", "x": "Led student-run startups in the School Enterprise Challenge to profit and a Silver Award.", "mine": false}, {"d": "May 2024 – Present", "t": "Founder, Walk The Summit", "x": "A student-led non-profit bringing quality education to remote Himalayan villages.", "mine": true}, {"d": "Apr – Oct 2025", "t": "ESL Instructor, ENGin", "x": "1:1 spoken English for Ukrainian learners, built around their job goals.", "mine": false}, {"d": "Jul – Aug 2025", "t": "Finance Research Fellowship, SRCC", "x": "Top 6% of applicants; trained by investment banking, VC and consulting professionals.", "mine": false}, {"d": "2025", "t": "Recognition", "x": "Commended by the Uttarakhand SCPCR. Project MATE Excellence Award, AIIMS. PHDCCI Junior Astitva Samman. Top 500 of 300,000+ in CBSE Youth Ideathon.", "mine": false}, {"d": "Dec 2025 – Jan 2026", "t": "Young Changemakers Bootcamp, IIT Delhi", "x": "Design thinking, teamwork and turning ideas into real-world solutions.", "mine": false}, {"d": "Jan – Mar 2026", "t": "Co-Founder, The Money Thesis", "x": "A finance and trading programme for teens: 52 students in 2 countries and a 10-day live-market simulation.", "mine": true}, {"d": "Jan 2026", "t": "Republic Day Parade, AIM, NITI Aayog", "x": "Invited by the Government of India as 1 of 100 students nationwide.", "mine": false}, {"d": "Apr – May 2026", "t": "The Himalayan Adventure Institute", "x": "Business Development Intern at Kempty Falls, Mussoorie, working directly with the director.", "mine": false}, {"d": "Oct 2026 – Present", "t": "Independent Researcher", "x": "Studying whether microcredit-funded skill centers can create jobs and slow migration from the Himalayas.", "mine": false}, {"d": "Today", "t": "Walk The Summit so far", "x": "2,500+ students, 75+ rural classrooms, 800+ hours, ₹15 lakh ($16K) in CSR and ₹1.6 lakh+ ($1.7K+) crowdfunded.", "mine": false}, {"d": "2027", "t": "The next summit?", "x": "", "mine": false}];
const MODE=document.body.dataset.mode;
const NS='http://www.w3.org/2000/svg';
const H=700,GAP=360,X0=420;
const N=STOPS.length,W=X0+GAP*(N-1)+520;
// seeded random so the drawing is the same on every visit
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
const j=(a)=>(rnd()-.5)*2*a;
const INK='#ece6d8',SOFT='#8fa3b8',MARI='#f2a531',PAPER='#ece6d8',DARK='#1d2433';
// wobbly polyline -> path data, drawn as a sketchy line
function wob(pts,amp=1.6,step=14){const out=[];for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);const n=Math.max(1,Math.round(L/step));for(let k=0;k<n;k++){const t=k/n;out.push([a[0]+(b[0]-a[0])*t+j(amp),a[1]+(b[1]-a[1])*t+j(amp)])}}out.push(pts[pts.length-1]);return out}
function d(pts){return 'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')}
function line(g,pts,w=1.6,c=INK,amp=1.6,op=1){[0,1].forEach(k=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d(wob(pts,amp)));p.setAttribute('fill','none');p.setAttribute('stroke',c);p.setAttribute('stroke-width',k?w*.55:w);p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');p.setAttribute('opacity',k?op*.6:op);g.appendChild(p)})}
function el(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
// hatching under a slope (shadow side)
function hatch(g,a,b,len=26,gap=9,c=SOFT){const L=Math.hypot(b[0]-a[0],b[1]-a[1]);const n=Math.floor(L/gap);for(let k=1;k<n;k++){const t=k/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;const l=len*(0.5+rnd()*.6);line(g,[[x+2,y+4],[x-l*.35,y+l]],.8,c,.6,.7)}}
function pine(g,x,y,s=1){const h=46*s,w=16*s;line(g,[[x,y-h],[x-w,y-h*.45],[x-w*.4,y-h*.45],[x-w*1.3,y],[x+w*1.3,y],[x+w*.4,y-h*.45],[x+w,y-h*.45],[x,y-h]],1.1,INK,.8);line(g,[[x,y],[x,y+8*s]],1.1)}
function rangeBack(g,y0,amp,peaks,c,op){const pts=[[0,y0]];for(let x=0;x<=W;x+=110){pts.push([x+55,y0-amp*(.4+rnd()*.6)]);pts.push([x+110,y0-amp*.15*rnd()])}line(g,pts,1.1,c,2,op)}

// ---------- geometry ----------
// where each stop sits
const split=MODE==='both'?7:(MODE==='peaks'?N:0); // stops [0,split) are peaks, the rest are stations
const sx=i=>X0+GAP*i;
const peakY=i=>Math.max(250,470-i*(MODE==='both'?24:16));
const trackY=i=>{const k=i-split,M=Math.max(1,N-split-1);return (MODE==='train'?330:560)+(MODE==='train'?250:60)*Math.min(1,k/M)};
const pos=STOPS.map((s,i)=>i<split?[sx(i),peakY(i)]:[sx(i),trackY(i)]);
// walker route: valley-peak-valley ... (for the peaks part)
const route=[];
if(split>0){route.push([0,640]);for(let i=0;i<split;i++){const v=[sx(i)-GAP/2,600-i*6];route.push(v);route.push(pos[i])}
 if(MODE==='both'){route.push([sx(split)-GAP/2+40,560])}else{route.push([sx(N-1)+GAP/2,640]);route.push([W,650])}}
// track route (for the train part)
const track=[];
if(split<N){const start=MODE==='train'?[0,300]:[sx(split)-GAP/2+40,560];track.push(start);for(let i=split;i<N;i++){track.push([sx(i)-GAP/2,(pos[i][1]+(i>split?pos[i-1][1]:start[1]))/2+18]);track.push([pos[i][0],pos[i][1]])}track.push([W,pos[N-1][1]+6])}
function lens(r){const L=[0];for(let i=1;i<r.length;i++)L.push(L[i-1]+Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]));return L}
function at(r,L,len){len=Math.max(0,Math.min(L[L.length-1],len));let i=1;while(i<L.length-1&&L[i]<len)i++;const t=(len-L[i-1])/((L[i]-L[i-1])||1);const a=r[i-1],b=r[i];return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(b[1]-a[1],b[0]-a[0])]}
function lenAtX(r,L,x){let i=1;while(i<r.length-1&&r[i][0]<x)i++;const t=(x-r[i-1][0])/((r[i][0]-r[i-1][0])||1);return L[i-1]+(L[i]-L[i-1])*Math.max(0,Math.min(1,t))}

// ---------- draw ----------
const svg=document.getElementById('scene');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('width',W);svg.setAttribute('height',H);
const bg=el('g',{},svg),mid=el('g',{},svg),fg=el('g',{},svg);
// sky marks: a few birds and a sun
line(bg,[[180,120],[192,112],[204,120]],1,SOFT,.5);line(bg,[[206,120],[216,113],[226,120]],1,SOFT,.5);
for(let k=0;k<8;k++){const x=600+k*560+rnd()*200,y=90+rnd()*80;line(bg,[[x,y],[x+9,y-7],[x+18,y]],1,SOFT,.5);line(bg,[[x+18,y],[x+27,y-7],[x+36,y]],1,SOFT,.5)}
const sun=el('circle',{cx:W-260,cy:150,r:46,fill:'none',stroke:MARI,'stroke-width':2.2,opacity:.9},bg);
for(let k=0;k<12;k++){const a=k*Math.PI/6;line(bg,[[W-260+Math.cos(a)*60,150+Math.sin(a)*60],[W-260+Math.cos(a)*76,150+Math.sin(a)*76]],1.4,MARI,.8)}
// far ranges
if(MODE!=='train'||true){rangeBack(bg,MODE==='train'?360:430,MODE==='train'?120:170,0,SOFT,.35);rangeBack(bg,MODE==='train'?420:500,90,0,SOFT,.5)}
// ---- peaks ----
if(split>0){
 line(mid,route,2.2,INK,1.8);
 for(let i=0;i<split;i++){const p=pos[i],l=route[2*i+1],r=route[2*i+3]||[p[0]+GAP/2,600];
  hatch(mid,p,[r[0],r[1]],28,8);
  // snow cap
  line(mid,[[p[0]-26,p[1]+30],[p[0]-12,p[1]+20],[p[0]-4,p[1]+34],[p[0]+10,p[1]+22],[p[0]+24,p[1]+32]],1.2,INK,.8);
  // flag on the summit
  const fg2=el('g',{class:'flag','data-i':i},mid);line(fg2,[[p[0],p[1]],[p[0],p[1]-44]],1.6);
  el('path',{d:`M${p[0]} ${p[1]-44} L${p[0]+26} ${p[1]-37} L${p[0]} ${p[1]-30} Z`,fill:STOPS[i].mine?MARI:PAPER,stroke:INK,'stroke-width':1.3},fg2);
  // pines on the lower slopes
  for(let k=0;k<3;k++)pine(mid,l[0]+30+k*26+rnd()*10,l[1]+10-k*8,.6+rnd()*.3)}
}
// ---- track + stations ----
if(split<N){
 // hills the track runs through, getting flatter towards Delhi
 const hills=[[track[0][0],track[0][1]+30]];for(let i=split;i<N;i++){const f=(i-split)/Math.max(1,N-split-1);hills.push([sx(i)-GAP/2,pos[i][1]+60-(1-f)*160*(MODE==='train'?1:.6)]);hills.push([sx(i),pos[i][1]+70])}
 line(mid,hills,1.4,SOFT,2.4,.7);
 // rails and sleepers
 const off=r=>r.map(p=>[p[0],p[1]+7]);line(mid,track,1.6);line(mid,off(track),1.6);
 const TL=lens(track);for(let s=8;s<TL[TL.length-1];s+=16){const[a,b,ang]=at(track,TL,s);const dx=Math.sin(ang)*6,dy=-Math.cos(ang)*6;line(mid,[[a-dx*.2,b-dy*.2-3],[a+dx*.2,b+dy*.2+11]],1,INK,.4,.8)}
 for(let i=split;i<N;i++){const[x,y]=pos[i];
  // station hut
  const hx=x+22,hy=y-6;line(mid,[[hx,hy],[hx,hy-40],[hx+58,hy-40],[hx+58,hy]],1.4);line(mid,[[hx-8,hy-38],[hx+29,hy-62],[hx+66,hy-38]],1.6);line(mid,[[hx+20,hy],[hx+20,hy-22],[hx+36,hy-22],[hx+36,hy]],1.1);
  const sg=el('g',{class:'flag','data-i':i},mid);line(sg,[[x-30,y],[x-30,y-48]],1.4);el('rect',{x:x-62,y:y-66,width:64,height:20,rx:3,fill:STOPS[i].mine?MARI:'#fff',stroke:DARK,'stroke-width':1.3},sg);
  const t=el('text',{x:x-30,y:y-52,'text-anchor':'middle','font-family':'Caveat, cursive','font-size':14,'font-weight':700,fill:DARK},sg);t.textContent=(STOPS[i].d.match(/\d{4}/)||['Now'])[0]}
 // Delhi at the end of the line
 if(true){const bx=W-420,by=pos[N-1][1]+6;
  line(fg,[[bx,by],[bx,by-90],[bx+70,by-90],[bx+70,by]],1.6);line(fg,[[bx+18,by],[bx+18,by-50],[bx+52,by-50],[bx+52,by]],1.4);line(fg,[[bx-8,by-90],[bx+78,by-90],[bx+70,by-102],[bx,by-102],[bx-8,by-90]],1.4);
  line(fg,[[bx+150,by],[bx+156,by-150],[bx+166,by-150],[bx+172,by]],1.6);for(let k=1;k<5;k++)line(fg,[[bx+153+k*.2,by-k*30],[bx+169-k*.2,by-k*30]],1,INK,.4);
  for(let k=0;k<6;k++){const x=bx+200+k*36,h=40+rnd()*70;line(fg,[[x,by],[x,by-h],[x+28,by-h],[x+28,by]],1.2,SOFT,1)}
  const tt=el('text',{x:bx+110,y:by+40,'text-anchor':'middle','font-family':'Caveat, cursive','font-size':30,'font-weight':700,fill:INK},fg);tt.textContent='Delhi'}
}
// place names
const lbl=(x,y,t)=>{const e=el('text',{x,y,'font-family':'Caveat, cursive','font-size':30,'font-weight':700,fill:INK},fg);e.textContent=t};
lbl(40,MODE==='train'?270:600,'Mussoorie');

// ---------- cards ----------
const scene=document.getElementById('world');
const cards=STOPS.map((s,i)=>{const c=document.createElement('div');c.className='card'+(s.mine?' mine':'');c.style.left=pos[i][0]+'px';c.style.top=(pos[i][1]-(i<split?64:84))+'px';c.style.setProperty('--r',((i%2?1:-1)*(1+rnd()*1.5)).toFixed(1)+'deg');
 c.innerHTML=(s.mine?'<span class="stamp">I started this</span>':'')+`<p class="cd"></p><h3></h3>`+(s.x?'<p class="cx"></p>':'');c.querySelector('.cd').textContent=s.d;c.querySelector('h3').textContent=s.t;if(s.x)c.querySelector('.cx').textContent=s.x;scene.appendChild(c);return c});

// ---------- movers ----------
const kid=document.getElementById('kid'),train=document.getElementById('train');
const RL=route.length?lens(route):null,TL=track.length?lens(track):null;
// progress -> which stop. Each stop gets an equal share of the scroll.
const box=document.getElementById('journey'),stick=box.querySelector('.stick'),bar=document.getElementById('bar');
let sc=1;
function size(){sc=Math.min(1.25,Math.max(.62,innerHeight/H*.92));scene.style.transform=`scale(${sc})`;box.style.height=(W*sc-innerWidth+innerHeight*1.2)+'px'}
const QP=new URLSearchParams(location.search).get("p");
function frame(){const r=box.getBoundingClientRect(),total=box.offsetHeight-innerHeight;const prog=QP!==null?parseFloat(QP):Math.min(1,Math.max(0,-r.top/Math.max(1,total)));
 const f=prog*(N-1),i0=Math.floor(f),t=f-i0;const i1=Math.min(N-1,i0+1);
 const x=pos[i0][0]+(pos[i1][0]-pos[i0][0])*t; // focus x
 const cam=Math.max(0,Math.min(W*sc-innerWidth,x*sc-innerWidth*.42));scene.style.left=(-cam)+'px';
 bar.style.width=(prog*100)+'%';
 const onPeaks=split>0&&(f<split-1+ (MODE==='both'?.55:1)||split===N);
 if(RL){let L;if(f<=split-1){const a=lenAtX(route,RL,pos[i0][0]),b=lenAtX(route,RL,pos[Math.min(split-1,i1)][0]);L=a+(b-a)*t}else{L=lenAtX(route,RL,x)}
  const[kx,ky]=at(route,RL,L);kid.style.left=kx+'px';kid.style.top=ky+'px';kid.style.opacity=onPeaks?1:0}
 if(TL){const L=lenAtX(track,TL,Math.max(track[0][0]+40,x));const[tx,ty,ang]=at(track,TL,L);train.style.left=tx+'px';train.style.top=(ty+4)+'px';train.style.transform=`translate(-88%,-100%) rotate(${ang}rad)`;train.style.opacity=(split===0||f>split-1.4)?1:0}
 const cur=Math.round(f);cards.forEach((c,k)=>c.classList.toggle('here',k===cur));
 document.querySelectorAll('.flag').forEach(g=>g.classList.toggle('on',+g.dataset.i<=cur));
 kid.classList.toggle('walking',true);clearTimeout(frame.t);frame.t=setTimeout(()=>kid.classList.remove('walking'),160)}
addEventListener("scroll",frame,{passive:true});addEventListener("resize",()=>{size();frame()});size();frame();
if(QP!==null){document.querySelector(".intro").style.display="none";box.style.height="auto";stick.style.position="relative";stick.style.height="100vh";frame()}
})();
