/* dev mode: flying and zooming far out (it2, 2026-12-15: "a dev mode fly option that lets you not collide with any terrain ... coming out of the
   fly mode just puts you on the ground below", "zoom out a lot more"). Solo only, like god mode: online everybody's computer walks everybody, so
   flying would have to be one of the shared orders. G.dev.t.fly, G.dev.t.mspd (the Tuning page's speed) */
const devFly=()=>!ONLINE&&!!dvs('fly')&&!!P&&state==='town'&&!!WO[P.zn];
const FLYH=26; /* how high you hover (show) */
const flyH=p=>p===P&&devFly()?FLYH+2*Math.sin(performance.now()/300):0;
/* the zoom: dev mode may go out to .3 in the outside world; VFR = how much farther than usual things are drawn then */
const ZMINP=()=>G&&G.dev&&P&&state==='town'&&WO[P.zn]?.3:ZMIN;
let VFR=1;const vfrSet=()=>{VFR=Math.max(1,ZMIN/ZM)};
function flyMove(p,dx,dy,ms,dt){const o=WO[p.zn],l=Math.hypot(dx,dy)||1,s=ms*dt,x=cl(o[0]+p.x+dx/l*s,WX0+20,WX1-20),y=cl(o[1]+p.y+dy/l*s,WY0+40,WY1-20);
 const n=p.zn===RLM?RLM:Math.max(0,zAt(x,y));p.zn=n;p.x=x-WO[n][0];p.y=y-WO[n][1]}
/* down again: the ground right below, or the nearest spot where you can stand */
function flyLand(){const o=WO[P.zn],x=o[0]+P.x,y=o[1]+P.y,rl=P.zn===RLM,ok=(a,b)=>{const f=rl?rlFree:freeAt;return f(a,b,a,b)&&[[14,0],[-14,0],[0,14],[0,-14]].some(([u,v])=>f(a+u,b+v,a,b))};
 for(let r=0;r<=9000;r+=r<600?12:60)for(let k=0,n=r?Math.max(8,Math.round(r/14)):1;k<n;k++){const a=x+Math.cos(k/n*6.2832)*r,b=y+Math.sin(k/n*6.2832)*r;if(!ok(a,b))continue;const z=rl?RLM:Math.max(0,zAt(a,b));P.zn=z;P.x=a-WO[z][0];P.y=b-WO[z][1];return true}
 return false}
function flySet(v){if(!G||!G.dev)return;if(ONLINE)return note('Flying is solo only.',2);if(!G.dev.t)G.dev.t={};const on=devFly();
 if(v&&!on){if(state==='shop'&&tab==='dev')toTown();G.dev.t.fly=1;if(!WO[P.zn])note('You take off as soon as you are outside.',2.5);else note('Flying  [V] to land',2.5);GOTO=null;sfx('cast')}
 else if(!v&&G.dev.t.fly){G.dev.t.fly=0;if(P&&WO[P.zn]&&state!=='play'&&P.zn!==ELZ)flyLand();note('Back on the ground.',1.5);sfx('click')}save()}
