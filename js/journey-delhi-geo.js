// The ground for the trial journey: hills, a road down, a train over the plains, Delhi, and a train home.
// Shared by js/journey-delhi.js and the scenery painter (tools/journey-art/delhi.ts).
function JDGEO(){
const H=700,X0=420,N=14,GAP=[300,290,310,1020,2100,580,450,450,470,2200,320,300,310];
const Y=[480,420,455,370,520,555,555,555,555,555,400,350,385,300];
const R=(()=>{let q=29;return()=>{q=(q*16807)%2147483647;return (q-1)/2147483646}})();
const xs=[X0];GAP.forEach((g,i)=>xs.push(xs[i]+g));
const pos=xs.map((x,i)=>[x,Y[i]]),W=xs[N-1]+560,route=[[0,640]],peakIdx=[],valleys=[];
function climb(a,b,n){for(let k=1;k<n;k++){const t=k/n,u=t+(R()-.5)*.08,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*Math.pow(t,.9)+(R()-.5)*10;
 route.push([x-(b[0]-a[0])*.03,y+(b[1]<a[1]?6:-6)]);route.push([x+(b[0]-a[0])*.03,y])}}
const end=()=>route[route.length-1],put=p=>route.push(p),stop=i=>{peakIdx.push(route.length);put(pos[i])};
const hill=i=>{const px=i?xs[i-1]:0,v=[px+(xs[i]-px)*(.45+R()*.15),i?Math.min(640,Math.max(pos[i-1][1],pos[i][1])+85+R()*60):620];climb(end(),v,3+Math.floor(R()*2));put(v);valleys.push(v);climb(v,pos[i],4+Math.floor(R()*3));stop(i)};
for(let i=0;i<4;i++)hill(i);
// the hill road: long bends that flatten out as it leaves the mountains
const bus=[xs[3]+190,xs[4]-170];climb(pos[3],[bus[0]-40,478],5);put([bus[0]-40,478]);
for(let x=bus[0];x<=bus[1];x+=20){const t=(x-bus[0])/(bus[1]-bus[0]);put([x,478+44*t+Math.sin(t*Math.PI*4)*20*(1-t)*Math.min(1,t*6)])}
stop(4);
// Dehradun to New Delhi, dead flat
const train=[xs[4]+230,xs[5]-700];put([xs[4]+130,555]);put([train[0],555]);put([train[1],555]);stop(5);
for(let i=6;i<10;i++)stop(i);
const home=[xs[9]+230,xs[10]-930];put([home[0],555]);put([home[1],555]);put([xs[10]-330,555]);climb([xs[10]-330,555],pos[10],7);stop(10);
for(let i=11;i<N;i++)hill(i);
{const v=[end()[0]+160,630];climb(end(),v,4);put(v);put([W,640])}
return{N,H,W,xs,pos,route,peakIdx,valleys,bus,train,home}}
