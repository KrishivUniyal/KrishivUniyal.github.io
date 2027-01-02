# Builds trials/arcade-journey and js/journey-arcade.js from the Delhi trial. Run from the repo root.
import re
s=open('js/journey-delhi.js').read()
def r(a,b):
    global s
    assert a in s,a; s=s.replace(a,b)
r("// TRIAL of the Journey (trials/journey-to-delhi): the hills turn into Delhi on the way, and back.","// The Journey as an arcade game (trials/arcade-journey). Made by tools/arcade/build.py from js/journey-delhi.js.")
r("data-src=\"img/journey/'+n+'.webp'+v+'\"","data-src=\"img/journey/px/'+n+'.webp\"")
r("im.dataset.src='img/journey/d-main'+i+'.webp?v=2'","im.dataset.src='img/journey/px/d-main'+i+'.webp'")
r("data-src=\"img/journey/'+n+k","data-src=\"img/journey/px/'+n+k")
# flags built from blocks
i=s.index("const flags=");k=s.index("\n\n// the rides wait")
s=s[:i]+"""const flags=pos.map((p,i)=>{const g=el('g',{class:'pjflag','shape-rendering':'crispEdges'},svg),x=p[0],y=p[1];el('path',{d:`M${x-2.5} ${y+5}V${y-50}h5V${y+5}z`,fill:'#1d1b26'},g);
 el('path',{d:`M${x+2.5} ${y-50}h15v2.5h15v5h-5v5h-5v5h5v5h-10v-2.5h-15z`,fill:STOPS[i].mine?MARI:'#e0452f'},g);return g});"""+s[k:]
# blocks over the stages he is not on, game display, sound
r("// The journey is one screen. `goal`","""const blocks=STOPS.map((q,i)=>{const b=document.createElement('button');b.type='button';b.className='pjblock'+(q.mine?' mine':'');b.tabIndex=-1;b.setAttribute('aria-label','Go to '+q.t);b.style.left=pos[i][0]+'px';b.style.top=pos[i][1]-78+'px';b.addEventListener('click',()=>step(i));world.appendChild(b);return b});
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
// The journey is one screen. `goal`""")
r("sc=Math.min(1.2,Math.max(.5,(ph-70)/H),Math.max(.5,page.clientWidth/600));off=Math.max(70,(ph-H*sc)/2+30);","sc=Math.min(1.35,Math.max(.5,(ph-30)/650),Math.max(.5,page.clientWidth/600));dock=ph<300;box.classList.toggle('dock',dock);box.classList.toggle('low',!dock&&ph<470);if(dock)sc=Math.max(.4,ph/600);else if(ph<560)sc=Math.max(.36,(ph-(page.clientWidth<600?150:100))/650);off=Math.round(ph-650*sc);")
r("(page.clientWidth<700?112:90)","(page.clientWidth<700?84:72)")
r("let sc=1,off=0,","let dock=false,sc=1,off=0,")
r("page.clientWidth*(page.clientWidth<700?.5:.42)))","page.clientWidth*(dock?.76:page.clientWidth<700?.5:.42)))")
i=s.index("Math.max(1.05,Math.min(1.5,");k=s.index(".toFixed(3)))}",i)
s=s[:i]+"(c.style.top=pos[i][1]-90-26/sc+'px',dock?Math.min(1.1/sc,(ph-50)/(c.offsetHeight*sc),(Math.max(pos[i][0]*sc-camAt(pos[i][0]),page.clientWidth-pos[i][0]*sc+camAt(pos[i][0]))-44)/(c.offsetWidth*sc)):Math.min(1.3/sc,(off+(pos[i][1]-90)*sc-26-(page.clientWidth<700?50:56))/(c.offsetHeight*sc),(page.clientWidth-28)/(c.offsetWidth*sc)))"+s[k:]
r("bar.style.width=(kx-X1)/(pos[N-1][0]-X1)*100+'%';\n","")
r("flags.forEach((g,k)=>g.classList.toggle('on',k<=cur))}","flags.forEach((g,k)=>g.classList.toggle('on',k<=cur));\n const on=rides.findIndex(q=>kx>q.a&&kx<q.b);zone.textContent=on<0?ZONE(cur):RIDE[on];\n stickEl.style.setProperty('--tilt',(Math.abs(vel)<.05?0:Math.sign(vel)*Math.min(20,8+Math.abs(vel)*12)).toFixed(1)+'deg');\n if(cur!==lastCur){lastCur=cur;far=Math.max(far,cur);spread();blocks.forEach((b,k)=>b.classList.toggle('off',k<=far));segs.forEach((g,k)=>g.classList.toggle('on',k<=cur));stars.textContent=STOPS.slice(0,cur+1).filter(q=>q.mine).length}}")
r("count.textContent=(goal+1)+' of '+N}","count.textContent=String(goal+1).padStart(2,'0')+'/'+N}")
# the hiker: nine frames, one standing and eight walking
i=s.index("// the walk: both legs");k=s.index("// a smooth start")
s=s[:i]+"// the walk: the frame comes from the distance covered, so his feet match the ground speed\nfunction pose(L){const f=Math.abs(vel)<.05?0:1+((Math.round(L/17/(2*Math.PI)*8)%8)+8)%8;kid.style.backgroundPosition=-f*82.5+'px 0'}\n"+s[k:]
r("raf=moving?requestAnimationFrame(tick):0;if(!raf){prev=0;rest()}}","raf=moving?requestAnimationFrame(tick):0;if(!raf){prev=0;draw(shown);beep(STOPS[goal].mine?[523,659,784,1047]:[659,880]);rest()}}")
i=s.index("const PLAY=");k=s.index("function setPlay")
s=s[:i]+"""const ico=d=>'<span class="pjcap"><svg viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><path d="'+d+'" fill="currentColor"/></svg></span><b>',PLAY=ico('M2 0h1v1h1v1h1v1h1v1h1v1H6v1H5v1H4v1H3v1H2z'),PAUSE=ico('M1 1h3v7H1zM5 1h3v7H5z');
"""+s[k:]
r("(on?'Pause':'Play')","(on?'Pause':'Play')+'</b>'");r("PAUSE+'Pause'","PAUSE+'Pause</b>'")
r("function step(k){","function step(k){beep([330],.05);")
i=s.index("function size(){");k=s.index("\nfunction draw(v)",i);f=s[i:k];assert f.endswith("}")
s=s[:i]+f[:-1]+"\n oz=cards.map((c,i)=>Math.min(+c.style.getPropertyValue('--cz'),(Math.min(...[i-1,i+1].filter(q=>q>=0&&q<N).map(q=>Math.abs(pos[q][0]-pos[i][0])))-12)/c.offsetWidth));cards.forEach((c,i)=>c.style.setProperty('--oz',oz[i].toFixed(3)));spread()}"+s[k:]
# notes near either end of the road slide in so nothing is cut off
r("\n oz=cards.map(","\n cards.forEach((c,i)=>{const pw=page.clientWidth,cam=camAt(pos[i][0]),cx=pos[i][0]*sc-cam,h=c.offsetWidth*c.style.getPropertyValue('--cz')*sc/2+12;c.style.setProperty('--hx',(cx<h?h-cx:cx>pw-h?pw-h-cx:0)/sc+'px')});\n oz=cards.map(")
r("const cam=Math.max(0,","const camAt=0;const cam=Math.max(0,")
i=s.index("const camAt=0;const cam=");k=s.index(";",i+len("const camAt=0;const cam="));expr=s[i+len("const camAt=0;const cam="):k]
s=s[:i]+"let cam=camAt(kx);if(!vel)cam=Math.round(cam)"+s[k:]
r("function size(){","const camAt=kx=>"+expr+";\nfunction size(){")
r("document.fonts.ready.then(size);addEventListener('load',size);","document.fonts.ready.then(()=>{size();draw(shown)});addEventListener('load',()=>{size();draw(shown)});")
r("(s.mine?' mine':'');c.style.left","(s.mine?' mine':'')+(s.img?' pic':'')+(s.x.length>115?' long':'');c.style.left")
# the research stop opens the paper
r('the Himalayas and the Northeast."}','the Himalayas and the Northeast.",href:"#research"}')
# the jump: space, the Jump button, or a tap on the scene. A note over his head is pushed up
r("// a smooth start","""let jy=0,jv=0,jr=0,jp0=0,roof=1e3;
function jump(){if(jr)return;jv=560;jy=.01;jp0=0;beep([392,523,698],.045);jr=requestAnimationFrame(hop)}
function hop(now){const dt=Math.min(.034,jp0?(now-jp0)/1000:.016);jp0=now;jy+=jv*dt-950*dt*dt;jv-=1900*dt;if(jy>roof){jy=roof;jv=Math.min(jv,-40)}if(jy<=0)jy=jv=0;jr=jy?requestAnimationFrame(hop):0;if(!raf)draw(shown)}
// a smooth start""")
r("kid.style.top=(ky+3)+'px';pose(L);","""kid.style.top=(ky+3-jy)+'px';pose(L);if(jy&&!riding)kid.style.backgroundPosition=-3*82.5+'px 0';""")
r("(on&&Math.abs(vel)>.05?","(on?-jy*.3:0)+(on&&Math.abs(vel)>.05?")
r("cards.forEach((c,k)=>c.classList.toggle('here',k===cur));","""roof=1e3;cards.forEach((c,k)=>{c.classList.toggle('here',k===cur);const gap=26/sc-6,under=jr&&k===cur&&!dock&&!riding&&Math.abs(kx-pos[k][0])<c.offsetWidth*c.style.getPropertyValue('--cz')/2,up=under?Math.max(0,Math.min(jy-gap,14/sc)):0;if(under)roof=gap+14/sc;c.style.translate=up?'0 '+-up+'px':''});
 if(dock){const c=cards[cur],half=c.offsetWidth*c.style.getPropertyValue('--cz')*sc/2+14;c.style.left=(cam+(kx*sc-cam<pw/2?pw-half:half))/sc+'px';c.style.top=(page.clientHeight-10-off)/sc+'px'}""")
r("rest()}}\nfunction go","if(STOPS[goal].mine)jump();rest()}}\nfunction go")
r("cards.forEach((c,i)=>c.style.setProperty('--cz'","if(!dock)cards.forEach((c,i)=>c.style.left=pos[i][0]+'px');\n cards.forEach((c,i)=>c.style.setProperty('--cz'")
r("// a click on another mountain","$('.pjjump').addEventListener('click',jump);page.addEventListener('click',e=>{if(!e.target.closest('.pjcard,.pjblock')&&!swiped)jump()});\n// a click on another mountain")
r("{passive:true});\nlet quiet","{passive:true});\nlet quiet")
r("let tx=0,ty=0;","let tx=0,ty=0,swiped=false;")
r("ty=e.touches[0].clientY}","ty=e.touches[0].clientY;swiped=false}")
r("if(Math.abs(dx)>45","swiped=Math.abs(dx)>12||Math.abs(dy)>12;if(Math.abs(dx)>45")
r("step(goal-1)}});","step(goal-1)}else if(e.key===' '&&!/^(BUTTON|A)$/.test(e.target.tagName)){e.preventDefault();if(!e.repeat)jump()}});")
open('js/journey-arcade.js','w').write(s)
h=open('index.html').read();css=re.sub(r'/\*A\*/.*?/\*Z\*/','',h[h.index('<style>'):h.index('</style>')+8],flags=re.S)
fonts='\n'.join(re.findall(r'<link[^>]*(?:fonts|preconnect)[^>]*>',h))+'\n<link href="https://fonts.googleapis.com/css2?family=Jersey+10&family=Press+Start+2P&display=swap" rel="stylesheet">'
t=open('tools/arcade/page.html').read().replace('{{fonts}}',fonts).replace('{{css}}',css)
open('trials/arcade-journey/index.html','w').write(t)

# the main page: same section and styles, between the arcade markers
css=t[t.index('/*A*/'):t.index('/*Z*/')+5];css=css
a=t.index('<section class="pj"');sec=t[a:t.index('</section>',a)+10].replace('<a href="/#journey"><em style="font-style:normal">Trial page. </em>Back to the site</a>','<a href="#medimate">Skip the game</a>')
if '/*A*/' in h: h=h[:h.index('/*A*/')]+css+h[h.index('/*Z*/')+5:]
else: i=h.index('</style>');h=h[:i]+css+'\n'+h[i:]
a=h.index('<section class="pj" id="journey"');h=h[:a]+sec+h[h.index('</section>',a)+10:]
px='<link href="https://fonts.googleapis.com/css2?family=Jersey+10&family=Press+Start+2P&display=swap" rel="stylesheet">'
if px not in h: i=h.index('<style>');h=h[:i]+px+'\n'+h[i:]
v=re.search(r'<script src="js/journey-delhi-geo.*?</script><script.*?</script>',t).group(0)
h=re.sub(r'<script src="js/journey(?:-delhi-geo)?\.js[^>]*></script>(?:<script src="js/journey-arcade[^>]*></script>)?',lambda m:v,h,count=1)
open('index.html','w').write(h)
