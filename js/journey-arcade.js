// The Journey as an arcade game (trials/arcade-journey). Made by tools/arcade/build.py from js/journey-delhi.js.
// He takes a bus down the hill road and a train over the plains. Same notes and controls as js/journey.js.
// Each stop is one point of my CV,
// and a kid climbs them. It fits one screen and plays itself slowly; Back and Next
// go one peak at a time, and the page scrolls past it like any other section.
(function(){
const STOPS=[
 {d:"Mussoorie",t:"Where it starts",x:"I grew up in the hills, where talented kids had very little to learn with."},
 {d:"May 2023 – Present",t:"Founder, MediMate",x:"Learned to code independently and built an app that helps small private clinics in India manage patient records. 39th of 9,000+ in ATL Tinkerpreneur 2023; Atal Catalysts at ISB.",mine:1,href:"#medimate"},
 {d:"May 2024 – Present",t:"Founder, Walk The Summit",x:"A student-led non-profit bringing quality education to remote Himalayan villages.",mine:1,href:"#wts"},
 {d:"Apr – Oct 2025",t:"ESL Instructor, ENGin",x:"1:1 spoken English for Ukrainian learners, built around their job goals.",img:"img/engin.jpg",alt:"A 1:1 ENGin English session on a video call with a learner in Ukraine"},
 {d:"Jul – Aug 2025",t:"Finance Research Fellowship, SRCC",x:"Top 6% of applicants; trained by investment banking, VC and consulting professionals."},
 {d:"2025",t:"Recognition",x:"Commended by the Uttarakhand SCPCR. Project MATE Excellence Award, AIIMS. PHDCCI Junior Astitva Samman. Top 500 of 300,000+ in CBSE Youth Ideathon."},
 {d:"Dec 2025 – Jan 2026",t:"Young Changemakers Bootcamp, IIT Delhi",x:"Design thinking, teamwork and turning ideas into real-world solutions."},
 {d:"Jan – Mar 2026",t:"Co-Founder, The Money Thesis",x:"A finance and trading programme for teens: 52 students in 2 countries and a 10-day live-market simulation.",mine:1,href:"#tmt"},
 {d:"Jan 2026",t:"Republic Day Parade, AIM, NITI Aayog",x:"Invited by the Government of India as 1 of 100 students nationwide."},
 {d:"Apr – May 2026",t:"The Himalayan Adventure Institute",x:"Business Development Intern at Kempty Falls, Mussoorie, working directly with the director."},
 {d:"Oct 2026 – Present",t:"Independent Researcher",x:"Authored a paper on how microfinance, self-help groups and skill development can build rural enterprise for women and youth in the Himalayas and the Northeast.",href:"#research"},
 {d:"Today",t:"Walk The Summit so far",x:"2,500+ students, 75+ rural classrooms, 800+ hours, ₹15 lakh ($16K) in CSR and ₹1.6 lakh+ ($1.7K+) crowdfunded."},
 {d:"2027",t:"The next summit?",x:""}
];
const box=document.getElementById('journey');if(!box)return;
const stick=box.querySelector('.pjstick'),page=box.querySelector('.pjpage'),world=document.getElementById('pjworld'),svg=document.getElementById('pjscene'),kid=document.getElementById('pjkid'),bar=document.getElementById('pjbar');
const NS='http://www.w3.org/2000/svg',{N,H,W,xs,pos,route,peakIdx,bus,train,home}=JDGEO();
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};const j=a=>(rnd()-.5)*2*a;
const GR='#2b2f38',MARI='#f2a531';
function wob(pts,amp,step=12){const o=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/step));for(let k=0;k<n;k++){const t=k/n;o.push([a[0]+(b[0]-a[0])*t+j(amp),a[1]+(b[1]-a[1])*t+j(amp)])}}o.push(pts[pts.length-1]);return o}
const dd=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L');
function el(tag,at,par){const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
// a pencil line: one firm stroke plus a lighter second pass, like a real sketch
function line(g,pts,w=1.5,c=GR,amp=1.4,op=1){el('path',{d:dd(wob(pts,amp)),fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',opacity:op},g);el('path',{d:dd(wob(pts,amp*1.3)),fill:'none',stroke:c,'stroke-width':w*.5,'stroke-linecap':'round',opacity:op*.45},g)}

const RL=[0];for(let i=1;i<route.length;i++)RL.push(RL[i-1]+Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]));
function at(len){len=Math.max(0,Math.min(RL[RL.length-1],len));let i=1;while(i<RL.length-1&&RL[i]<len)i++;const t=(len-RL[i-1])/((RL[i]-RL[i-1])||1),a=route[i-1],b=route[i];return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
const groundAt=x=>{let i=1;while(i<route.length-1&&route[i][0]<x)i++;const a=route[i-1],b=route[i];return a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,(x-a[0])/((b[0]-a[0])||1)))};
// route index of peak i is 2i+2; walking from peak to peak covers that stretch of the path
const peakLen=i=>RL[peakIdx[i]];
// long rides take longer: U is each stop's place on the clock, in ordinary walks
const U=[0];for(let i=1;i<N;i++)U.push(U[i-1]+(i===3?2:i===4||i===9?3.2:xs[i]-xs[i-1]>400?1.3:1));
const ease=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const hilly=x=>x<(xs[6])?1-ease(xs[2]+250,xs[3]+800,x):ease(xs[9]-1150,xs[9]-250,x);
const urban=x=>x<(xs[6])?ease(xs[4]-1200,xs[4]-600,x):1-ease(xs[8]+450,xs[8]+1000,x);

// the painted scenery (tools/journey-art): far layers drift slower than near ones.
// It loads after the rest of the page, or sooner if the reader is close.
svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('width',W);svg.setAttribute('height',H);
const LAY=[['sky',2600,.03,'?v=1'],['far',2900,.1,'?v=1'],['d-plain',2900,.16,''],['d-far',2900,.14,''],['mid',3700,.24,'?v=1'],['d-mid',3700,.26,'']];
const layers=LAY.map(([n,w,p,v])=>{const d=document.createElement('div');d.className='pjlay pj-'+n;d.innerHTML='<img alt="" decoding="async" data-src="img/journey/px/'+n+'.webp" width="'+w+'" height="900">';page.insertBefore(d,world);return[d,w,p]});
const dust=document.createElement('div');dust.className='pjdust';page.insertBefore(dust,layers[1][0]);
for(let x=0,i=0;x<W;x+=1200,i++){const im=document.createElement('img');im.alt='';im.decoding='async';im.className='pjart';im.dataset.src='img/journey/px/d-main'+i+'.webp';im.style.left=x+'px';im.width=Math.min(1200,W-x);im.height=900;world.insertBefore(im,svg)}
const load=()=>{page.querySelectorAll('img[data-src]').forEach(im=>{im.src=im.dataset.src;im.removeAttribute('data-src')})};
const lazy=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){lazy.disconnect();load()}},{rootMargin:'250% 0px'});lazy.observe(page);
// otherwise fetch it once the rest of the page is in, so it is ready before anyone gets here
addEventListener('load',()=>setTimeout(load,1200));
const flags=pos.map((p,i)=>{const g=el('g',{class:'pjflag','shape-rendering':'crispEdges'},svg),x=p[0],y=p[1];el('path',{d:`M${x-2.5} ${y+5}V${y-50}h5V${y+5}z`,fill:'#1d1b26'},g);
 el('path',{d:`M${x+2.5} ${y-50}h15v2.5h15v5h-5v5h-5v5h5v5h-10v-2.5h-15z`,fill:STOPS[i].mine?MARI:'#e0452f'},g);return g});

// the rides wait where he boards and stay where he gets off; `seat` is the window he looks out of
const rides=[['d-bus',236,135,bus],['d-train',820,165,train],['d-train',820,165,home]].map(([n,w,seat,[a,b]])=>{const im=document.createElement('div');im.className='pjride';im.innerHTML=['0',''].map(k=>'<img alt="" data-src="img/journey/px/'+n+k+'.webp" width="'+w+'" height="130">').join('');im.style.transformOrigin=seat+'px 120px';world.appendChild(im);return{im,seat,a,b,rail:n==='d-train'}});
// cards: notes taped into the sketchbook
const cards=STOPS.map((s,i)=>{const c=document.createElement('div');c.className='pjcard'+(s.mine?' mine':'')+(s.img?' pic':'')+(s.x.length>115?' long':'');c.style.left=pos[i][0]+'px';c.style.top=(pos[i][1]-104)+'px';c.style.setProperty('--r',((i%2?1:-1)*(.8+rnd()*1.4)).toFixed(1)+'deg');
 c.innerHTML=(s.mine?'<span class="pjstamp">I started this</span>':'')+'<p class="cd"></p><h3></h3>'+(s.x?'<p class="cx"></p>':'')+(s.img?'<img class="pjimg" loading="lazy" width="1200" height="610">':'')+(s.href?'<a class="pjgo"></a>':'');
 c.querySelector('.cd').textContent=s.d;c.querySelector('h3').textContent=s.t;if(s.x)c.querySelector('.cx').textContent=s.x;if(s.img){const im=c.querySelector('.pjimg');im.src=s.img;im.alt=s.alt}if(s.href){const a=c.querySelector('.pjgo');a.href=s.href;a.textContent='see it →'}
 world.appendChild(c);return c});

const blocks=STOPS.map((q,i)=>{const b=document.createElement('button');b.type='button';b.className='pjblock'+(q.mine?' mine':'');b.tabIndex=-1;b.setAttribute('aria-label','Go to '+q.t);b.style.left=pos[i][0]+'px';b.style.top=pos[i][1]-78+'px';b.addEventListener('click',()=>step(i));world.appendChild(b);return b});
const segs=STOPS.map(q=>{const i=document.createElement('i');if(q.mine)i.className='mine';bar.appendChild(i);return i});
const $=q=>box.querySelector(q),zone=$('.pjhudzone'),stars=$('.pjhudstars i'),stickEl=$('.pjjoy'),btnSnd=$('.pjsnd');
const ZONE=i=>i<3?'The hills':i<4?'On the way':i<9?'Delhi':i<12?'Back in the hills':'To be continued...';
const RIDE=['Bus down the hills','Train to New Delhi','Train back home'];
let snd=false,ac=null,lastCur=-1,far=0;
// notes of stages already reached stay open; they step aside so none covers the note he is on
function spread(){if(lastCur<0)return;const hx=k=>parseFloat(cards[k].style.getPropertyValue('--hx'))||0,hw=k=>cards[k].offsetWidth/2*(k===lastCur?+cards[k].style.getPropertyValue('--cz'):oz[k]);[-1,1].forEach(d=>{let sh=d*hx(lastCur);for(let k=lastCur+d;k>=0&&k<N;k+=d){sh=Math.max(0,sh+hw(k)+hw(k-d)+12-Math.abs(pos[k][0]-pos[k-d][0]));cards[k].style.setProperty('--sx',(d*sh).toFixed(1)+'px')}});cards.forEach((c,k)=>c.classList.toggle('open',k<=far&&k!==lastCur))}
let oz=[];
function beep(notes,len=.07,vol=.05){if(!snd)return;const t=ac.currentTime;notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(vol,t+i*len);g.gain.exponentialRampToValueAtTime(.0008,t+(i+1)*len+.05);o.connect(g).connect(ac.destination);o.start(t+i*len);o.stop(t+(i+1)*len+.06)})}
btnSnd.addEventListener('click',()=>{snd=!snd;if(snd){ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}btnSnd.setAttribute('aria-pressed',snd);btnSnd.querySelector('b').textContent='Sound '+(snd?'on':'off');beep([523,659,784])});
// The journey is one screen. `goal` is the peak he is heading for, `shown` where he is now.
// Back and Next move the goal by one peak; left alone, it plays itself slowly.
const X1=pos[0][0];let dock=false,sc=1,off=0,shown=0,vel=0,goal=0,hurry=false;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const btnPrev=box.querySelector('.pjprev'),btnNext=box.querySelector('.pjnext'),btnPlay=box.querySelector('.pjplay'),btnSkip=box.querySelector('.pjskip'),count=box.querySelector('.pjcount');
const camAt=kx=>Math.max(0,Math.min(W*sc-page.clientWidth,kx*sc-page.clientWidth*(dock?.76:page.clientWidth<700?.5:.42)));
function size(){const ph=page.clientHeight;sc=Math.min(1.35,Math.max(.5,(ph-30)/650),Math.max(.5,page.clientWidth/600));dock=ph<300;box.classList.toggle('dock',dock);box.classList.toggle('low',!dock&&ph<470);if(dock)sc=Math.max(.4,ph/600);else if(ph<560)sc=Math.max(.36,(ph-(page.clientWidth<600?150:100))/650);off=Math.round(ph-650*sc);
 // the note he is standing at grows until it reads easily, as far as the space above it allows
 if(!dock)cards.forEach((c,i)=>c.style.left=pos[i][0]+'px');
 cards.forEach((c,i)=>c.style.setProperty('--cz',(c.style.top=pos[i][1]-90-26/sc+'px',dock?Math.min(1.1/sc,(ph-50)/(c.offsetHeight*sc),(Math.max(pos[i][0]*sc-camAt(pos[i][0]),page.clientWidth-pos[i][0]*sc+camAt(pos[i][0]))-44)/(c.offsetWidth*sc)):Math.min(1.3/sc,(off+(pos[i][1]-90)*sc-26-(page.clientWidth<700?50:56))/(c.offsetHeight*sc),(page.clientWidth-28)/(c.offsetWidth*sc))).toFixed(3)))
 cards.forEach((c,i)=>{const pw=page.clientWidth,cam=camAt(pos[i][0]),cx=pos[i][0]*sc-cam,h=c.offsetWidth*c.style.getPropertyValue('--cz')*sc/2+12;c.style.setProperty('--hx',(cx<h?h-cx:cx>pw-h?pw-h-cx:0)/sc+'px')});
 oz=cards.map((c,i)=>Math.min(+c.style.getPropertyValue('--cz'),(Math.min(...[i-1,i+1].filter(q=>q>=0&&q<N).map(q=>Math.abs(pos[q][0]-pos[i][0])))-12)/c.offsetWidth));cards.forEach((c,i)=>c.style.setProperty('--oz',oz[i].toFixed(3)));spread()}
function draw(v){let i0=0;while(i0<N-2&&v>=U[i0+1])i0++;const t=(v-U[i0])/(U[i0+1]-U[i0]);
 const L=peakLen(i0)+(peakLen(i0+1)-peakLen(i0))*t,[kx,ky]=at(L);
 let cam=camAt(kx);if(!vel)cam=Math.round(cam);
 world.style.transform=`translate3d(${-cam}px,${off}px,0) scale(${sc})`;
 const pw=page.clientWidth,hl=hilly(kx),ur=urban(kx),dy=[0,(1-hl)*190,0,(1-ur)*46,(1-hl)*130,(1-ur)*70],op=[1,Math.min(1,hl*1.5),Math.min(1,(1-hl)*2),ur,Math.min(1,hl*1.7),Math.min(1,ur*1.3)];
 layers.forEach(([d,w,p],i)=>{const s=Math.max(sc,pw/w),room=w*s-pw;d.style.opacity=op[i].toFixed(3);d.style.visibility=op[i]>0?'':'hidden';d.style.transform=`translate3d(${-room*Math.min(1,cam/Math.max(1,W*sc-pw))}px,${i?off+dy[i]*sc:Math.min(0,page.clientHeight-900*s)}px,0) scale(${s})`});
 dust.style.opacity=(ur*.55).toFixed(3);
 let riding=false;rides.forEach(q=>{const x=Math.max(q.a,Math.min(q.b,kx)),on=kx>q.a&&kx<q.b,e2=18,y=groundAt(x),sl=q.rail?0:Math.atan2(groundAt(x+40)-groundAt(x-40),80)*57.3,near=Math.abs(x-kx)<2600;if(on)riding=true;q.im.classList.toggle('on',on);
  q.im.style.visibility=near?'':'hidden';q.im.style.transform=`translate(${(x-q.seat).toFixed(1)}px,${(y-(q.rail?119:116)+(on?-jy*.3:0)+(on&&Math.abs(vel)>.05?Math.sin(x/(q.rail?37:15))*(q.rail?.5:1.1):0)).toFixed(1)}px) rotate(${sl.toFixed(1)}deg)`});
 kid.style.opacity=riding?0:1;
 kid.style.left=kx+'px';kid.style.top=(ky+3-jy)+'px';pose(L);if(jy&&!riding)kid.style.backgroundPosition=-3*82.5+'px 0';
  const cur=i0+(t>.5?1:0);roof=1e3;cards.forEach((c,k)=>{c.classList.toggle('here',k===cur);const gap=26/sc-6,under=jr&&k===cur&&!dock&&!riding&&Math.abs(kx-pos[k][0])<c.offsetWidth*c.style.getPropertyValue('--cz')/2,up=under?Math.max(0,Math.min(jy-gap,14/sc)):0;if(under)roof=gap+14/sc;c.style.translate=up?'0 '+-up+'px':''});
 if(dock){const c=cards[cur],half=c.offsetWidth*c.style.getPropertyValue('--cz')*sc/2+14;c.style.left=(cam+(kx*sc-cam<pw/2?pw-half:half))/sc+'px';c.style.top=(page.clientHeight-10-off)/sc+'px'}flags.forEach((g,k)=>g.classList.toggle('on',k<=cur));
 const on=rides.findIndex(q=>kx>q.a&&kx<q.b);zone.textContent=on<0?ZONE(cur):RIDE[on];
 stickEl.style.setProperty('--tilt',(Math.abs(vel)<.05?0:Math.sign(vel)*Math.min(20,8+Math.abs(vel)*12)).toFixed(1)+'deg');
 if(cur!==lastCur){lastCur=cur;far=Math.max(far,cur);spread();blocks.forEach((b,k)=>b.classList.toggle('off',k<=far));segs.forEach((g,k)=>g.classList.toggle('on',k<=cur));stars.textContent=STOPS.slice(0,cur+1).filter(q=>q.mine).length}}
function label(){btnPrev.disabled=goal<=0;btnNext.disabled=goal>=N-1;count.textContent=String(goal+1).padStart(2,'0')+'/'+N}
// the walk: the frame comes from the distance covered, so his feet match the ground speed
function pose(L){const f=Math.abs(vel)<.05?0:1+((Math.round(L/17/(2*Math.PI)*8)%8)+8)%8;kid.style.backgroundPosition=-f*82.5+'px 0'}
let jy=0,jv=0,jr=0,jp0=0,roof=1e3;
function jump(){if(jr)return;jv=560;jy=.01;jp0=0;beep([392,523,698],.045);jr=requestAnimationFrame(hop)}
function hop(now){const dt=Math.min(.034,jp0?(now-jp0)/1000:.016);jp0=now;jy+=jv*dt-950*dt*dt;jv-=1900*dt;if(jy>roof){jy=roof;jv=Math.min(jv,-40)}if(jy<=0)jy=jv=0;jr=jy?requestAnimationFrame(hop):0;if(!raf)draw(shown)}
// a smooth start and a smooth stop, and no jolt when a button is pressed mid-walk
let raf=0,prev=0;
function tick(now){const dt=Math.min(.05,prev?(now-prev)/1000:.016);prev=now;
 const st=hurry?.3:.42,aim=U[goal],top=hurry?Math.max(1.5,Math.abs(aim-shown)*.62):.9,w=2/st,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x);
 const d=Math.max(-top*st,Math.min(top*st,shown-aim)),to=shown-d,tmp=(vel+w*d)*dt;
 vel=(vel-w*tmp)*e;shown=Math.max(0,Math.min(U[N-1],to+(d+tmp)*e));
 const moving=Math.abs(aim-shown)>.002;if(!moving){shown=aim;vel=0}
 draw(shown);kid.classList.toggle('walking',moving);if(moving)kid.classList.toggle('back',aim<shown);
 raf=moving?requestAnimationFrame(tick):0;if(!raf){prev=0;draw(shown);beep(STOPS[goal].mine?[523,659,784,1047]:[659,880]);if(STOPS[goal].mine)jump();rest()}}
function go(k,fast){goal=Math.max(0,Math.min(N-1,k));hurry=fast;clearTimeout(timer);label();
 if(reduce){shown=U[goal];draw(shown);return}
 if(!raf)raf=requestAnimationFrame(tick)}
// auto-play: stop at each peak long enough to read its note, then walk to the next one
let playing=!reduce,seen=false,timer=0;
const ico=d=>'<span class="pjcap"><svg viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><path d="'+d+'" fill="currentColor"/></svg></span><b>',PLAY=ico('M2 0h1v1h1v1h1v1h1v1h1v1H6v1H5v1H4v1H3v1H2z'),PAUSE=ico('M1 1h3v7H1zM5 1h3v7H5z');
function setPlay(on){playing=on;btnPlay.innerHTML=(on?PAUSE:PLAY)+(on?'Pause':'Play')+'</b>';clearTimeout(timer);if(on)rest()}
function rest(){clearTimeout(timer);if(!playing||raf)return;if(goal>=N-1){setPlay(false);return}
 if(!seen||document.hidden)return;
 timer=setTimeout(()=>{const lb=document.getElementById('lb');if(lb&&lb.open)return rest();go(goal+1,false)},Math.max(3000,Math.min(4000,2000+cards[goal].textContent.length*10))-50)}
new IntersectionObserver(es=>{seen=es[es.length-1].intersectionRatio>=.55;if(seen)rest();else clearTimeout(timer)},{threshold:[0,.55]}).observe(page);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else rest()});
// any move by hand takes over from auto-play until Play is pressed
function step(k){beep([330],.05);setPlay(false);go(k,true)}
btnPrev.addEventListener('click',()=>step(goal-1));
btnNext.addEventListener('click',()=>step(goal+1));
btnPlay.addEventListener('click',()=>{if(playing)return setPlay(false);setPlay(true);if(goal>=N-1){playing=true;btnPlay.innerHTML=PAUSE+'Pause</b>';go(0,true)}else if(!raf)go(goal+1,false)});
$('.pjjump').addEventListener('click',jump);page.addEventListener('click',e=>{if(!e.target.closest('.pjcard,.pjblock')&&!swiped)jump()});
// a click on another mountain's note goes to that mountain
cards.forEach((c,k)=>c.addEventListener('click',e=>{if(k!==goal){e.preventDefault();e.stopPropagation();step(k)}},true));
addEventListener('keydown',e=>{if(!seen||e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||document.querySelector('dialog[open]'))return;
 if(e.key==='ArrowRight'){e.preventDefault();step(goal+1)}else if(e.key==='ArrowLeft'){e.preventDefault();step(goal-1)}else if(e.key===' '&&!/^(BUTTON|A)$/.test(e.target.tagName)){e.preventDefault();if(!e.repeat)jump()}});
// swipe on a phone, or a sideways push on a trackpad: one mountain each
let tx=0,ty=0,swiped=false;
page.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;swiped=false},{passive:true});
page.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;swiped=Math.abs(dx)>12||Math.abs(dy)>12;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)step(goal+(dx<0?1:-1))},{passive:true});
let quiet=0;
page.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();const t=performance.now(),fresh=t-quiet>160;if(fresh&&Math.abs(e.deltaX)<4)return;quiet=t;if(fresh)step(goal+(e.deltaX>0?1:-1))},{passive:false});
addEventListener('resize',()=>{size();draw(shown)});
const QP=new URLSearchParams(location.search).get('jp');if(QP!==null){goal=Math.max(0,Math.min(N-1,Math.round(+QP)||0));shown=+QP%1?U[Math.floor(+QP)]+(U[Math.ceil(+QP)]-U[Math.floor(+QP)])*(+QP%1):U[goal];playing=false}
size();draw(shown);label();setPlay(playing);if(document.fonts)document.fonts.ready.then(()=>{size();draw(shown)});addEventListener('load',()=>{size();draw(shown)});
})();
