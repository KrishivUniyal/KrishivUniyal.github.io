// TRIAL of the Journey (trials/journey-to-delhi): the hills turn into Delhi on the way, and back.
// He takes a bus down the hill road and a train over the plains. Same notes and controls as js/journey.js.
// Each stop is one point of my CV,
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
 {d:"Oct 2026 – Present",t:"Independent Researcher",x:"Authored a paper on how microfinance, self-help groups and skill development can build rural enterprise for women and youth in the Himalayas and the Northeast."},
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
const U=[0];for(let i=1;i<N;i++)U.push(U[i-1]+(i===4?2:i===5||i===10?3.2:xs[i]-xs[i-1]>400?1.3:1));
const ease=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const hilly=x=>x<(xs[7])?1-ease(xs[3]+250,xs[4]+800,x):ease(xs[10]-1150,xs[10]-250,x);
const urban=x=>x<(xs[7])?ease(xs[5]-1200,xs[5]-600,x):1-ease(xs[9]+450,xs[9]+1000,x);

// the painted scenery (tools/journey-art): far layers drift slower than near ones.
// It loads after the rest of the page, or sooner if the reader is close.
svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('width',W);svg.setAttribute('height',H);
const LAY=[['sky',2600,.03,'?v=1'],['far',2900,.1,'?v=1'],['d-plain',2900,.16,''],['d-far',2900,.14,''],['mid',3700,.24,'?v=1'],['d-mid',3700,.26,'']];
const layers=LAY.map(([n,w,p,v])=>{const d=document.createElement('div');d.className='pjlay pj-'+n;d.innerHTML='<img alt="" decoding="async" data-src="img/journey/'+n+'.webp'+v+'" width="'+w+'" height="900">';page.insertBefore(d,world);return[d,w,p]});
const dust=document.createElement('div');dust.className='pjdust';page.insertBefore(dust,layers[1][0]);
for(let x=0,i=0;x<W;x+=1200,i++){const im=document.createElement('img');im.alt='';im.decoding='async';im.className='pjart';im.dataset.src='img/journey/d-main'+i+'.webp';im.style.left=x+'px';im.width=Math.min(1200,W-x);im.height=900;world.insertBefore(im,svg)}
const load=()=>{page.querySelectorAll('img[data-src]').forEach(im=>{im.src=im.dataset.src;im.removeAttribute('data-src')})};
const lazy=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){lazy.disconnect();load()}},{rootMargin:'250% 0px'});lazy.observe(page);
// otherwise fetch it once the rest of the page is in, so it is ready before anyone gets here
addEventListener('load',()=>setTimeout(load,1200));
const flags=pos.map((p,i)=>{const g=el('g',{class:'pjflag'},svg);line(g,[[p[0],p[1]+4],[p[0],p[1]-46]],1.8);
 el('path',{d:`M${p[0]} ${p[1]-46} Q${p[0]+10} ${p[1]-51} ${p[0]+18} ${p[1]-45} T${p[0]+36} ${p[1]-45} L${p[0]+30} ${p[1]-36} L${p[0]+35} ${p[1]-26} Q${p[0]+27} ${p[1]-22} ${p[0]+18} ${p[1]-27} T${p[0]} ${p[1]-27} Z`,fill:STOPS[i].mine?MARI:'#d9583b',stroke:GR,'stroke-width':1.3,'stroke-linejoin':'round'},g);return g});

// the rides wait where he boards and stay where he gets off; `seat` is the window he looks out of
const rides=[['d-bus',236,135,bus],['d-train',820,165,train],['d-train',820,165,home]].map(([n,w,seat,[a,b]])=>{const im=document.createElement('div');im.className='pjride';im.innerHTML=['0',''].map(k=>'<img alt="" data-src="img/journey/'+n+k+'.webp" width="'+w+'" height="130">').join('');im.style.transformOrigin=seat+'px 120px';world.appendChild(im);return{im,seat,a,b,rail:n==='d-train'}});
// cards: notes taped into the sketchbook
const cards=STOPS.map((s,i)=>{const c=document.createElement('div');c.className='pjcard'+(s.mine?' mine':'');c.style.left=pos[i][0]+'px';c.style.top=(pos[i][1]-104)+'px';c.style.setProperty('--r',((i%2?1:-1)*(.8+rnd()*1.4)).toFixed(1)+'deg');
 c.innerHTML=(s.mine?'<span class="pjstamp">I started this</span>':'')+'<p class="cd"></p><h3></h3>'+(s.x?'<p class="cx"></p>':'')+(s.img?'<img class="pjimg" loading="lazy" width="1200" height="610">':'')+(s.href?'<a class="pjgo"></a>':'');
 c.querySelector('.cd').textContent=s.d;c.querySelector('h3').textContent=s.t;if(s.x)c.querySelector('.cx').textContent=s.x;if(s.img){const im=c.querySelector('.pjimg');im.src=s.img;im.alt=s.alt}if(s.href){const a=c.querySelector('.pjgo');a.href=s.href;a.textContent='see it →'}
 world.appendChild(c);return c});

// The journey is one screen. `goal` is the peak he is heading for, `shown` where he is now.
// Back and Next move the goal by one peak; left alone, it plays itself slowly.
const X1=pos[0][0];let sc=1,off=0,shown=0,vel=0,goal=0,hurry=false;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const btnPrev=box.querySelector('.pjprev'),btnNext=box.querySelector('.pjnext'),btnPlay=box.querySelector('.pjplay'),btnSkip=box.querySelector('.pjskip'),count=box.querySelector('.pjcount');
function size(){const ph=page.clientHeight;sc=Math.min(1.2,Math.max(.5,(ph-70)/H),Math.max(.5,page.clientWidth/600));off=Math.max(70,(ph-H*sc)/2+30);
 // the note he is standing at grows until it reads easily, as far as the space above it allows
 cards.forEach((c,i)=>c.style.setProperty('--cz',Math.max(1.05,Math.min(1.5,Math.max(i>3&&i<10?1.36:1.07,.96/sc),(off+(pos[i][1]-104)*sc-(page.clientWidth<700?112:90))/(c.offsetHeight*sc))).toFixed(3)))}
function draw(v){let i0=0;while(i0<N-2&&v>=U[i0+1])i0++;const t=(v-U[i0])/(U[i0+1]-U[i0]);
 const L=peakLen(i0)+(peakLen(i0+1)-peakLen(i0))*t,[kx,ky]=at(L);
 const cam=Math.max(0,Math.min(W*sc-page.clientWidth,kx*sc-page.clientWidth*(page.clientWidth<700?.5:.42)));
 world.style.transform=`translate3d(${-cam}px,${off}px,0) scale(${sc})`;
 const pw=page.clientWidth,hl=hilly(kx),ur=urban(kx),dy=[0,(1-hl)*190,0,(1-ur)*46,(1-hl)*130,(1-ur)*70],op=[1,Math.min(1,hl*1.5),Math.min(1,(1-hl)*2),ur,Math.min(1,hl*1.7),Math.min(1,ur*1.3)];
 layers.forEach(([d,w,p],i)=>{const s=Math.max(sc,pw/w),room=w*s-pw;d.style.opacity=op[i].toFixed(3);d.style.visibility=op[i]>0?'':'hidden';d.style.transform=`translate3d(${-room*Math.min(1,cam/Math.max(1,W*sc-pw))}px,${i?off+dy[i]*sc:Math.min(0,page.clientHeight-900*s)}px,0) scale(${s})`});
 dust.style.opacity=(ur*.55).toFixed(3);
 let riding=false;rides.forEach(q=>{const x=Math.max(q.a,Math.min(q.b,kx)),on=kx>q.a&&kx<q.b,e2=18,y=groundAt(x),sl=q.rail?0:Math.atan2(groundAt(x+40)-groundAt(x-40),80)*57.3,near=Math.abs(x-kx)<2600;if(on)riding=true;q.im.classList.toggle('on',on);
  q.im.style.visibility=near?'':'hidden';q.im.style.transform=`translate(${(x-q.seat).toFixed(1)}px,${(y-(q.rail?119:116)+(on&&Math.abs(vel)>.05?Math.sin(x/(q.rail?37:15))*(q.rail?.5:1.1):0)).toFixed(1)}px) rotate(${sl.toFixed(1)}deg)`});
 kid.style.opacity=riding?0:1;
 kid.style.left=kx+'px';kid.style.top=(ky+3)+'px';pose(L);
 bar.style.width=(kx-X1)/(pos[N-1][0]-X1)*100+'%';
 const cur=i0+(t>.5?1:0);cards.forEach((c,k)=>c.classList.toggle('here',k===cur));flags.forEach((g,k)=>g.classList.toggle('on',k<=cur))}
function label(){btnPrev.disabled=goal<=0;btnNext.disabled=goal>=N-1;count.textContent=(goal+1)+' of '+N}
// the walk: both legs are placed from the distance covered, so his feet match the ground speed
const part=q=>kid.querySelector(q),legs=[['.k1','.s1',0],['.k2','.s2',Math.PI]];
function pose(L){const on=Math.min(1,Math.abs(vel)*6),ph=L/17;
 legs.forEach(([a,b,o])=>{const t=ph+o,hip=Math.sin(t)*27*on,knee=Math.max(0,Math.cos(t))*46*on+4*on;part(a).setAttribute('transform',`rotate(${-hip.toFixed(1)} 40 72)`);part(b).setAttribute('transform',`rotate(${knee.toFixed(1)} 40 87)`)});
 part('.a1').setAttribute('transform',`rotate(${(Math.sin(ph)*24*on).toFixed(1)} 39 49)`);part('.a2').setAttribute('transform',`rotate(${(-Math.sin(ph)*18*on).toFixed(1)} 42 49)`);
 part('.up').setAttribute('transform',`translate(0 ${(-Math.abs(Math.cos(ph))*2.2*on).toFixed(1)}) rotate(${(4*on).toFixed(1)} 40 72)`)}
// a smooth start and a smooth stop, and no jolt when a button is pressed mid-walk
let raf=0,prev=0;
function tick(now){const dt=Math.min(.05,prev?(now-prev)/1000:.016);prev=now;
 const st=hurry?.3:.42,aim=U[goal],top=hurry?Math.max(1.5,Math.abs(aim-shown)*.62):.9,w=2/st,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x);
 const d=Math.max(-top*st,Math.min(top*st,shown-aim)),to=shown-d,tmp=(vel+w*d)*dt;
 vel=(vel-w*tmp)*e;shown=Math.max(0,Math.min(U[N-1],to+(d+tmp)*e));
 const moving=Math.abs(aim-shown)>.002;if(!moving){shown=aim;vel=0}
 draw(shown);kid.classList.toggle('walking',moving);if(moving)kid.classList.toggle('back',aim<shown);
 raf=moving?requestAnimationFrame(tick):0;if(!raf){prev=0;rest()}}
function go(k,fast){goal=Math.max(0,Math.min(N-1,k));hurry=fast;clearTimeout(timer);label();
 if(reduce){shown=U[goal];draw(shown);return}
 if(!raf)raf=requestAnimationFrame(tick)}
// auto-play: stop at each peak long enough to read its note, then walk to the next one
let playing=!reduce,seen=false,timer=0;
const PLAY='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>',PAUSE='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" fill="currentColor"/></svg>';
function setPlay(on){playing=on;btnPlay.innerHTML=(on?PAUSE:PLAY)+(on?'Pause':'Play');clearTimeout(timer);if(on)rest()}
function rest(){clearTimeout(timer);if(!playing||raf)return;if(goal>=N-1){setPlay(false);return}
 if(!seen||document.hidden)return;
 timer=setTimeout(()=>{const lb=document.getElementById('lb');if(lb&&lb.open)return rest();go(goal+1,false)},Math.min(2600,900+cards[goal].textContent.length*11))}
new IntersectionObserver(es=>{seen=es[es.length-1].intersectionRatio>=.55;if(seen)rest();else clearTimeout(timer)},{threshold:[0,.55]}).observe(page);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else rest()});
// any move by hand takes over from auto-play until Play is pressed
function step(k){setPlay(false);go(k,true)}
btnPrev.addEventListener('click',()=>step(goal-1));
btnNext.addEventListener('click',()=>step(goal+1));
btnPlay.addEventListener('click',()=>{if(playing)return setPlay(false);setPlay(true);if(goal>=N-1){playing=true;btnPlay.innerHTML=PAUSE+'Pause';go(0,true)}else if(!raf)go(goal+1,false)});
// a click on another mountain's note goes to that mountain
cards.forEach((c,k)=>c.addEventListener('click',e=>{if(k!==goal){e.preventDefault();e.stopPropagation();step(k)}},true));
addEventListener('keydown',e=>{if(!seen||e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||document.querySelector('dialog[open]'))return;
 if(e.key==='ArrowRight'){e.preventDefault();step(goal+1)}else if(e.key==='ArrowLeft'){e.preventDefault();step(goal-1)}});
// swipe on a phone, or a sideways push on a trackpad: one mountain each
let tx=0,ty=0;
page.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
page.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)step(goal+(dx<0?1:-1))},{passive:true});
let quiet=0;
page.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();const t=performance.now(),fresh=t-quiet>160;if(fresh&&Math.abs(e.deltaX)<4)return;quiet=t;if(fresh)step(goal+(e.deltaX>0?1:-1))},{passive:false});
addEventListener('resize',()=>{size();draw(shown)});
const QP=new URLSearchParams(location.search).get('jp');if(QP!==null){goal=Math.max(0,Math.min(N-1,Math.round(+QP)||0));shown=+QP%1?U[Math.floor(+QP)]+(U[Math.ceil(+QP)]-U[Math.floor(+QP)])*(+QP%1):U[goal];playing=false}
size();draw(shown);label();setPlay(playing);if(document.fonts)document.fonts.ready.then(size);addEventListener('load',size);
})();
