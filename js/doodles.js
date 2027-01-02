// Chalk doodles that fill the empty spots in each section.
// Each section gets a grid of candidate spots; a doodle goes in a spot only if it
// touches no text, photo or card. Re-placed when the window is resized.
(function(){
const P={
 pencil:'M20 80 L70 30 L80 40 L30 90 Z M70 30 L76 24 L86 34 L80 40 M20 80 L16 94 L30 90',
 book:'M50 30 C40 22 22 22 12 26 V80 C22 76 40 76 50 84 C60 76 78 76 88 80 V26 C78 22 60 22 50 30 V84',
 peak:'M8 82 L38 36 L52 56 L64 40 L92 82 Z M38 36 V14 L54 20 L38 26 M30 48 L38 44 L44 50',
 star:'M50 12 L60 40 L90 40 L66 58 L75 88 L50 70 L25 88 L34 58 L10 40 L40 40 Z',
 plane:'M10 50 L90 18 L62 86 L48 58 Z M48 58 L90 18 M18 70 C10 76 6 84 8 92',
 laptop:'M22 28 H78 V64 H22 Z M12 74 H88 L82 64 H18 Z M44 70 H56',
 wifi:'M18 46 C36 28 64 28 82 46 M29 58 C42 47 58 47 71 58 M40 70 C46 65 54 65 60 70 M50 80 L50.5 80.5',
 bulb:'M50 14 C32 14 24 30 30 44 C34 52 40 56 40 66 H60 C60 56 66 52 70 44 C76 30 68 14 50 14 Z M42 74 H58 M44 82 H56 M50 4 V8 M18 20 L22 24 M82 20 L78 24',
 cloud:'M24 66 C10 66 10 48 24 48 C24 32 46 28 52 42 C58 30 80 34 76 50 C90 50 90 66 76 66 Z',
 heart:'M50 82 C20 60 12 44 24 30 C34 20 46 26 50 36 C54 26 66 20 76 30 C88 44 80 60 50 82 Z',
 squig:'M8 60 C22 38 34 82 50 60 C66 38 72 72 86 52 M74 46 L88 50 L84 63',
 cap:'M10 40 L50 22 L90 40 L50 58 Z M26 48 V68 C40 78 60 78 74 68 V48 M90 40 V62 M88 62 H92',
 sun:'M50 36 C58 36 64 42 64 50 C64 58 58 64 50 64 C42 64 36 58 36 50 C36 42 42 36 50 36 Z M50 12 V24 M50 76 V88 M12 50 H24 M76 50 H88 M23 23 L31 31 M69 69 L77 77 M77 23 L69 31 M31 69 L23 77',
 pine:'M50 10 L34 38 H44 L28 62 H42 L24 84 H76 L58 62 H72 L56 38 H66 Z M50 84 V94',
 chart:'M14 86 H88 M14 86 V14 M22 72 L40 54 L54 64 L80 32 M68 32 H80 V44',
 ball:'M50 16 C69 16 84 31 84 50 C84 69 69 84 50 84 C31 84 16 69 16 50 C16 31 31 16 50 16 Z M50 38 L62 46 L58 60 H42 L38 46 Z M50 38 V18 M62 46 L80 40 M58 60 L68 78 M42 60 L32 78 M38 46 L20 40',
 spiral:'M50 50 C54 46 58 52 54 56 C48 62 40 54 44 46 C50 36 64 42 64 54 C64 68 46 74 38 64 C28 52 36 30 56 30',
 bus:'M14 30 H78 C84 30 88 36 88 42 V70 H14 Z M14 46 H88 M24 34 H38 V44 H24 Z M44 34 H58 V44 H44 Z M64 34 H78 V44 H64 Z M30 70 C30 78 40 78 40 70 M66 70 C66 78 76 78 76 70',
 phone:'M34 10 H66 C70 10 72 12 72 16 V84 C72 88 70 90 66 90 H34 C30 90 28 88 28 84 V16 C28 12 30 10 34 10 Z M44 18 H56 M48 82 H52 M38 34 H62 M38 44 H58 M38 54 H62',
 sparkle:'M50 14 C52 40 60 48 86 50 C60 52 52 60 50 86 C48 60 40 52 14 50 C40 48 48 40 50 14 Z',
 flag:'M30 90 V12 M30 14 C46 6 58 22 74 14 V44 C58 52 46 36 30 44',
 rupee:'M30 20 H72 M30 34 H72 M30 20 C66 20 66 52 30 52 L66 86'
};
const SETS={
 life:['pencil','book','peak','ball','pine','heart','star','spiral','cloud','sparkle'],
 wts:['bus','laptop','wifi','book','peak','pencil','cap','heart','star','pine','sparkle'],
 medimate:['phone','heart','bulb','sparkle','plane','squig','star'],
 tmt:['chart','rupee','bulb','squig','star','sparkle','plane'],
 research:['rupee','book','pencil','squig','bulb','star','chart'],
 honours:['star','flag','sparkle','cap','sun','heart','squig'],
 school:['cap','book','pencil','bulb','star','spiral','plane'],
 connect:['plane','heart','squig','sparkle','star','cloud']
};
const NS='http://www.w3.org/2000/svg',CELL=130,PAD=14;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SEL='h1,h2,h3,p,figure,img,.cmp,.note,li,a,button,.chap,.card,.tk,.seal,.pol,.phones,.place,.divider,.tally>div,input,dialog,blockquote,.pjpage,canvas,video,iframe,svg:not(.dd)';
let seed=3;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
function place(){
 document.querySelectorAll('.ddl').forEach(e=>e.remove());seed=3;
 const small=innerWidth<700;
 Object.keys(SETS).forEach(id=>{const sec=document.getElementById(id);if(!sec)return;
  const sr=sec.getBoundingClientRect(),ox=sr.left,oy=sr.top;
  const boxy=e=>{if(e.matches(SEL))return true;if(e.closest('.ddl')||e.classList.contains('wrap'))return false;const cs=getComputedStyle(e);return (cs.backgroundColor!=='rgba(0, 0, 0, 0)'&&cs.backgroundColor!=='transparent')||cs.backgroundImage!=='none'||parseFloat(cs.borderTopWidth)>0||parseFloat(cs.borderLeftWidth)>0};
  const rects=[...sec.querySelectorAll('*')].filter(boxy).map(e=>e.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0&&r.width<sr.width*.98).map(r=>[r.left-ox-PAD,r.top-oy-PAD,r.right-ox+PAD,r.bottom-oy+PAD]);
  const layer=document.createElement('div');layer.className='ddl';layer.setAttribute('aria-hidden','true');
  const set=SETS[id];let n=0,k=0;const placed=[];
  const cols=Math.floor(sr.width/CELL),rows=Math.floor(sr.height/CELL);
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
   const roll=rnd(),sz=(small?.7:1)*(roll<.22?96+rnd()*64:roll<.55?28+rnd()*18:52+rnd()*30),x=c*CELL+rnd()*Math.max(4,CELL-sz),y=r*CELL+rnd()*Math.max(4,CELL-sz);
   if(y<80)continue; // keep clear of the divider line at the top
   const box=[x,y,x+sz,y+sz];
   if(rects.some(q=>!(box[2]<q[0]||box[0]>q[2]||box[3]<q[1]||box[1]>q[3])))continue;
   if(placed.some(q=>Math.hypot(q[0]-x,q[1]-y)<sz*1.4))continue;
   if(rnd()<.15)continue; // leave some breathing room
   placed.push([x,y]);
   const name=set[k++%set.length],s=document.createElementNS(NS,'svg');
   s.setAttribute('viewBox','0 0 100 100');s.setAttribute('class','dd'+(rnd()<.28?' dm':'')+(sz>90?' dbig':''));
   s.style.cssText=`left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;width:${sz.toFixed(0)}px;height:${sz.toFixed(0)}px;--r:${((rnd()-.5)*30).toFixed(0)}deg;--d:${(rnd()*.6).toFixed(2)}s`;
   const p=document.createElementNS(NS,'path');p.setAttribute('d',P[name]);p.setAttribute('pathLength','1');s.appendChild(p);layer.appendChild(s);n++}
  if(n){if(getComputedStyle(sec).position==='static')sec.style.position='relative';sec.insertBefore(layer,sec.firstChild);io&&io.observe(layer)}
 })}
const io=reduce?null:new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -15% 0px'});
let t;const again=()=>{clearTimeout(t);t=setTimeout(place,250)};
addEventListener('load',place);addEventListener('doodles',again);addEventListener('resize',()=>{if(innerWidth!==again.w){again.w=innerWidth;again()}});again.w=innerWidth;
setTimeout(place,1600);
})();
// the pin board grows when "See all photos" is pressed: lay the doodles out again
document.addEventListener('click',e=>{if(e.target.closest('#moreph'))setTimeout(()=>dispatchEvent(new Event('doodles')),60)});
