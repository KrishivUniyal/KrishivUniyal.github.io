// Journey: a sketchbook page of Himalayan peaks. Each peak is one point of my CV,
// and a kid climbs them. It fits one screen and plays itself slowly; Back and Next
// go one peak at a time, and the page scrolls past it like any other section.
(function(){
const STOPS=[
 {d:"Mussoorie",t:"Where it starts",x:"I grew up in the hills, where talented kids had very little to learn with."},
 {d:"May 2023 – Present",t:"Founder, MediMate",x:"Learned to code independently and built an app that helps small private clinics in India manage patient records. 39th of 9,000+ in ATL Tinkerpreneur 2023; Atal Catalysts at ISB.",mine:1,href:"#medimate"},
 {d:"Aug 2023 – Jun 2024",t:"Director, Teach A Man To Fish",x:"Led student-run startups in the School Enterprise Challenge to profit and a Silver Award."},
 {d:"May 2024 – Present",t:"Founder, Walk The Summit",x:"A student-led non-profit bringing quality education to remote Himalayan villages.",mine:1,href:"#wts"},
 {d:"Apr – Oct 2025",t:"ESL Instructor, ENGin",x:"1:1 spoken English for Ukrainian learners, built around their job goals.",img:"img/engin.jpg",alt:"A 1:1 ENGin English session on a video call with a learner in Ukraine"},
 {d:"Jul – Aug 2025",t:"Finance Research Fellowship, SRCC",x:"Top 6% of applicants; trained by investment banking, VC and consulting professionals."},
 {d:"2025",t:"Recognition",x:"Commended by the Uttarakhand SCPCR. Project MATE Excellence Award, AIIMS. PHDCCI Junior Astitva Samman. Top 500 of 300,000+ in CBSE Youth Ideathon."},
 {d:"Dec 2025 – Jan 2026",t:"Young Changemakers Bootcamp, IIT Delhi",x:"Design thinking, teamwork and turning ideas into real-world solutions."},
 {d:"Jan – Mar 2026",t:"Co-Founder, The Money Thesis",x:"A finance and trading programme for teens: 52 students in 2 countries and a 10-day live-market simulation.",mine:1,href:"#tmt"},
 {d:"Jan 2026",t:"Republic Day Parade, AIM, NITI Aayog",x:"Invited by the Government of India as 1 of 100 students nationwide."},
 {d:"Apr – May 2026",t:"The Himalayan Adventure Institute",x:"Business Development Intern at Kempty Falls, Mussoorie, working directly with the director."},
 {d:"Oct 2026 – Present",t:"Independent Researcher",x:"Studying whether microcredit-funded skill centers can create jobs and slow migration from the Himalayas."},
 {d:"Today",t:"Walk The Summit so far",x:"2,500+ students, 75+ rural classrooms, 800+ hours, ₹15 lakh ($16K) in CSR and ₹1.6 lakh+ ($1.7K+) crowdfunded."},
 {d:"2027",t:"The next summit?",x:""}
];
const box=document.getElementById('journey');if(!box)return;
const stick=box.querySelector('.pjstick'),page=box.querySelector('.pjpage'),world=document.getElementById('pjworld'),svg=document.getElementById('pjscene'),kid=document.getElementById('pjkid'),bar=document.getElementById('pjbar');
const NS='http://www.w3.org/2000/svg',N=STOPS.length,H=700,GAP=290,X0=420;let W=X0+GAP*(N-1)+560;
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};const j=a=>(rnd()-.5)*2*a;
const GR='#2b2f38',SOFT='#7b8697',BLUE='#5d7fa8',MARI='#f2a531';
function wob(pts,amp,step=12){const o=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/step));for(let k=0;k<n;k++){const t=k/n;o.push([a[0]+(b[0]-a[0])*t+j(amp),a[1]+(b[1]-a[1])*t+j(amp)])}}o.push(pts[pts.length-1]);return o}
const dd=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L');
function el(tag,at,par){const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
// a pencil line: one firm stroke plus a lighter second pass, like a real sketch
function line(g,pts,w=1.5,c=GR,amp=1.4,op=1){el('path',{d:dd(wob(pts,amp)),fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',opacity:op},g);el('path',{d:dd(wob(pts,amp*1.3)),fill:'none',stroke:c,'stroke-width':w*.5,'stroke-linecap':'round',opacity:op*.45},g)}
function wash(g,pts,c,op){el('path',{d:dd(pts)+' Z',fill:c,opacity:op,filter:'url(#pjwash)'},g)}
function hatch(g,a,b,len,gap){const n=Math.floor(Math.hypot(b[0]-a[0],b[1]-a[1])/gap);for(let k=1;k<n;k++){const t=k/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,l=len*(.45+rnd()*.6);el('path',{d:`M${(x+1).toFixed(1)} ${(y+3).toFixed(1)} L${(x-l*.4).toFixed(1)} ${(y+l).toFixed(1)}`,stroke:SOFT,'stroke-width':.8,opacity:.7,'stroke-linecap':'round'},g)}}
function pine(g,x,y,s){const h=44*s,w=15*s;line(g,[[x,y-h],[x-w*.7,y-h*.5],[x-w*.3,y-h*.5],[x-w*1.2,y],[x+w*1.2,y],[x+w*.3,y-h*.5],[x+w*.7,y-h*.5],[x,y-h]],1,GR,.6);line(g,[[x,y],[x,y+7*s]],1,GR,.3);wash(g,[[x,y-h],[x-w*1.2,y],[x+w*1.2,y]],'#5f8a6a',.35)}

// geometry
// uneven peaks: different heights, spacing and valley depths, with rocky steps on every climb
const R=(()=>{let q=29;return()=>{q=(q*16807)%2147483647;return (q-1)/2147483646}})();
const xs=[X0];for(let i=1;i<N;i++)xs.push(xs[i-1]+GAP*(.82+R()*.4));
const sx=i=>xs[i];W=xs[N-1]+560;
const HT=[480,420,455,370,410,350,395,325,375,340,390,320,360,300];
const pos=STOPS.map((s,i)=>[sx(i),HT[i%HT.length]+(R()-.5)*16]);
const route=[[0,640]],peakIdx=[],valleys=[];
function climb(a,b,n){// from a to b in n uneven steps: a steep pitch, then a flat ledge
 for(let k=1;k<n;k++){const t=k/n,u=t+(R()-.5)*.08,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*Math.pow(t,.9)+(R()-.5)*10;
  route.push([x-(b[0]-a[0])*.03,y+(b[1]<a[1]?6:-6)]);route.push([x+(b[0]-a[0])*.03,y])}}
for(let i=0;i<N;i++){const prevX=i?sx(i-1):0,v=[prevX+(sx(i)-prevX)*(.45+R()*.15),i?Math.min(640,Math.max(pos[i-1][1],pos[i][1])+85+R()*60):620];
 const last=route[route.length-1];climb(last,v,3+Math.floor(R()*2));route.push(v);valleys.push(v);
 climb(v,pos[i],4+Math.floor(R()*3));peakIdx.push(route.length);route.push(pos[i])}
{const last=route[route.length-1],v=[last[0]+GAP*.55,630];climb(last,v,4);route.push(v);route.push([W,640])}
const RL=[0];for(let i=1;i<route.length;i++)RL.push(RL[i-1]+Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]));
function at(len){len=Math.max(0,Math.min(RL[RL.length-1],len));let i=1;while(i<RL.length-1&&RL[i]<len)i++;const t=(len-RL[i-1])/((RL[i]-RL[i-1])||1),a=route[i-1],b=route[i];return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
// route index of peak i is 2i+2; walking from peak to peak covers that stretch of the path
const peakLen=i=>RL[peakIdx[i]];

// draw
svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('width',W);svg.setAttribute('height',H);
const defs=el('defs',{},svg);
const f=el('filter',{id:'pjwash',x:'-5%',y:'-5%',width:'110%',height:'110%'},defs);
el('feTurbulence',{type:'fractalNoise',baseFrequency:'.035',numOctaves:'3',seed:'4',result:'t'},f);
el('feDisplacementMap',{in:'SourceGraphic',in2:'t',scale:'14',xChannelSelector:'R',yChannelSelector:'G'},f);
const bg=el('g',{},svg),mid=el('g',{},svg),fg=el('g',{},svg);
// sun and sky
wash(bg,Array.from({length:24},(_,k)=>[260+Math.cos(k/24*Math.PI*2)*52,140+Math.sin(k/24*Math.PI*2)*52]),MARI,.35);
const sun=[];for(let k=0;k<=24;k++)sun.push([260+Math.cos(k/24*Math.PI*2)*44,140+Math.sin(k/24*Math.PI*2)*44]);line(bg,sun,1.4,'#c98a10',1.2);
for(let k=0;k<10;k++){const x=520+k*520+rnd()*220,y=80+rnd()*90;line(bg,[[x,y],[x+9,y-7],[x+18,y]],1,SOFT,.4);line(bg,[[x+18,y],[x+27,y-7],[x+36,y]],1,SOFT,.4)}
// clouds
for(let k=0;k<7;k++){const x=900+k*720+rnd()*200,y=110+rnd()*60;line(bg,[[x,y],[x+14,y-16],[x+36,y-18],[x+50,y-6],[x+72,y-10],[x+84,y]],1,SOFT,.8,.7)}
// far ranges: soft blue pencil with a light wash
function range(y0,amp,c,op,wop){const p=[[0,y0]];for(let x=0;x<=W;x+=120){p.push([x+60,y0-amp*(.4+rnd()*.6)]);p.push([x+120,y0-amp*.15*rnd()])}wash(bg,[...p,[W,H],[0,H]],c,wop);line(bg,p,1,c,1.8,op)}
range(420,170,BLUE,.5,.12);range(500,90,BLUE,.6,.14);
// the main ridge: wash, outline, hatching, snow, flags, pines
wash(mid,[...route,[W,H],[0,H]],'#9bb3c9',.22);
line(mid,route,2.1,GR,1.6);
for(let k=1;k<route.length;k++){const a=route[k-1],b=route[k];if(b[1]>a[1]+2)hatch(mid,a,b,30,7)}
const flags=[];
for(let i=0;i<N;i++){const p=pos[i],r=valleys[i+1]||route[route.length-2],l=valleys[i];
 const sn=[[p[0]-30,p[1]+34],[p[0]-14,p[1]+22],[p[0]-5,p[1]+36],[p[0]+10,p[1]+24],[p[0]+28,p[1]+36]];
 wash(mid,[[p[0],p[1]],...sn.slice().reverse()],'#ffffff',.8);line(mid,sn,1,GR,.7,.8);
 const g=el('g',{class:'pjflag'},mid);line(g,[[p[0],p[1]],[p[0],p[1]-46]],1.5);
 el('path',{d:`M${p[0]} ${p[1]-46} L${p[0]+28} ${p[1]-38} L${p[0]} ${p[1]-31} Z`,fill:STOPS[i].mine?MARI:'#fffdf7',stroke:GR,'stroke-width':1.2},g);flags.push(g);
 for(let k=0;k<3;k++)pine(mid,l[0]+26+k*28+rnd()*10,l[1]+16-k*9,.55+rnd()*.3)}
// a little village and a footpath at the start
for(let k=0;k<3;k++){const x=60+k*70,y=630-k*4;line(fg,[[x,y],[x,y-26],[x+40,y-26],[x+40,y]],1.2);line(fg,[[x-6,y-24],[x+20,y-42],[x+46,y-24]],1.3);wash(fg,[[x-6,y-24],[x+20,y-42],[x+46,y-24]],'#c0602f',.35)}
const lbl=el('text',{x:70,y:572,class:'pjplace'},fg);lbl.textContent='Mussoorie';

// cards: notes taped into the sketchbook
const cards=STOPS.map((s,i)=>{const c=document.createElement('div');c.className='pjcard'+(s.mine?' mine':'');c.style.left=pos[i][0]+'px';c.style.top=(pos[i][1]-86)+'px';c.style.setProperty('--r',((i%2?1:-1)*(.8+rnd()*1.4)).toFixed(1)+'deg');
 c.innerHTML=(s.mine?'<span class="pjstamp">I started this</span>':'')+'<p class="cd"></p><h3></h3>'+(s.x?'<p class="cx"></p>':'')+(s.img?'<img class="pjimg" loading="lazy" width="1200" height="610">':'')+(s.href?'<a class="pjgo"></a>':'');
 c.querySelector('.cd').textContent=s.d;c.querySelector('h3').textContent=s.t;if(s.x)c.querySelector('.cx').textContent=s.x;if(s.img){const im=c.querySelector('.pjimg');im.src=s.img;im.alt=s.alt}if(s.href){const a=c.querySelector('.pjgo');a.href=s.href;a.textContent='see it →'}
 world.appendChild(c);return c});

// The journey is one screen. `goal` is the peak he is heading for, `shown` where he is now.
// Back and Next move the goal by one peak; left alone, it plays itself slowly.
let sc=1,off=0,shown=0,vel=0,goal=0,hurry=false;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const btnPrev=box.querySelector('.pjprev'),btnNext=box.querySelector('.pjnext'),btnPlay=box.querySelector('.pjplay'),btnSkip=box.querySelector('.pjskip'),count=box.querySelector('.pjcount');
function size(){const ph=page.clientHeight;sc=Math.min(1.2,Math.max(.5,(ph-70)/H),Math.max(.5,page.clientWidth/600));off=Math.max(70,(ph-H*sc)/2+30)}
function draw(v){const i0=Math.min(N-2,Math.floor(v)),t=v-i0;
 const L=peakLen(i0)+(peakLen(i0+1)-peakLen(i0))*t,[kx,ky]=at(L);
 const cam=Math.max(0,Math.min(W*sc-page.clientWidth,kx*sc-page.clientWidth*(page.clientWidth<700?.5:.42)));
 world.style.transform=`translate(${-cam}px,${off}px) scale(${sc})`;
 kid.style.left=kx+'px';kid.style.top=ky+'px';
 bar.style.width=(v/(N-1)*100)+'%';
 const cur=Math.round(v);cards.forEach((c,k)=>c.classList.toggle('here',k===cur));flags.forEach((g,k)=>g.classList.toggle('on',k<=cur))}
function label(){btnPrev.disabled=goal<=0;btnNext.disabled=goal>=N-1;count.textContent=(goal+1)+' of '+N}
// a smooth start and a smooth stop, and no jolt when a button is pressed mid-walk
let raf=0,prev=0;
function tick(now){const dt=Math.min(.05,prev?(now-prev)/1000:.016);prev=now;
 const st=hurry?.3:.6,top=hurry?Math.max(1.5,Math.abs(goal-shown)*.9):.5,w=2/st,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x);
 const d=Math.max(-top*st,Math.min(top*st,shown-goal)),to=shown-d,tmp=(vel+w*d)*dt;
 vel=(vel-w*tmp)*e;shown=Math.max(0,Math.min(N-1,to+(d+tmp)*e));
 const moving=Math.abs(goal-shown)>.002;if(!moving){shown=goal;vel=0}
 draw(shown);kid.classList.toggle('walking',moving);if(moving)kid.classList.toggle('back',goal<shown);
 raf=moving?requestAnimationFrame(tick):0;if(!raf){prev=0;rest()}}
function go(k,fast){goal=Math.max(0,Math.min(N-1,k));hurry=fast;clearTimeout(timer);label();
 if(reduce){shown=goal;draw(shown);return}
 if(!raf)raf=requestAnimationFrame(tick)}
// auto-play: stop at each peak long enough to read its note, then walk to the next one
let playing=!reduce,seen=false,timer=0;
const PLAY='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>',PAUSE='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" fill="currentColor"/></svg>';
function setPlay(on){playing=on;btnPlay.innerHTML=(on?PAUSE:PLAY)+(on?'Pause':'Play');clearTimeout(timer);if(on)rest()}
function rest(){clearTimeout(timer);if(!playing||raf)return;if(goal>=N-1){setPlay(false);return}
 if(!seen||document.hidden)return;
 timer=setTimeout(()=>{const lb=document.getElementById('lb');if(lb&&lb.open)return rest();go(goal+1,false)},Math.min(6000,1800+cards[goal].textContent.length*28))}
new IntersectionObserver(es=>{seen=es[es.length-1].intersectionRatio>=.55;if(seen)rest();else clearTimeout(timer)},{threshold:[0,.55]}).observe(page);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else rest()});
// any move by hand takes over from auto-play until Play is pressed
function step(k){setPlay(false);go(k,true)}
btnPrev.addEventListener('click',()=>step(goal-1));
btnNext.addEventListener('click',()=>step(goal+1));
btnPlay.addEventListener('click',()=>{if(playing)return setPlay(false);setPlay(true);if(goal>=N-1){playing=true;btnPlay.innerHTML=PAUSE+'Pause';go(0,true)}else if(!raf)go(goal+1,false)});
// a click on another mountain's note goes to that mountain
cards.forEach((c,k)=>c.addEventListener('click',e=>{if(k!==goal){e.preventDefault();e.stopPropagation();step(k)}},true));
btnSkip.addEventListener('click',e=>{e.preventDefault();const n=box.nextElementSibling;scrollTo({top:n.getBoundingClientRect().top+scrollY-58,behavior:'auto'})});
addEventListener('keydown',e=>{if(!seen||e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||document.querySelector('dialog[open]'))return;
 if(e.key==='ArrowRight'){e.preventDefault();step(goal+1)}else if(e.key==='ArrowLeft'){e.preventDefault();step(goal-1)}});
// swipe on a phone, or a sideways push on a trackpad: one mountain each
let tx=0,ty=0;
page.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
page.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)step(goal+(dx<0?1:-1))},{passive:true});
let quiet=0;
page.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();const t=performance.now(),fresh=t-quiet>160;if(fresh&&Math.abs(e.deltaX)<4)return;quiet=t;if(fresh)step(goal+(e.deltaX>0?1:-1))},{passive:false});
addEventListener('resize',()=>{size();draw(shown)});
const QP=new URLSearchParams(location.search).get('jp');if(QP!==null){goal=shown=Math.max(0,Math.min(N-1,+QP||0));playing=false}
size();draw(shown);label();setPlay(playing);
})();
