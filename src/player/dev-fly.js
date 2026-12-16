/* dev mode's tools in the world: flying, speed, god mode, difficulty ... and zooming far out (it2, 2026-12-15: "a dev mode fly option that lets you
   not collide with any terrain ... coming out of the fly mode just puts you on the ground below", "zoom out a lot more"; 2026-12-16: "all dev mode
   tools should work online including god mode but only in dev mode"). The Tuning page's values are G.dev.t. The ones every computer has to know
   (DVN: value's range) travel in the kit as kit.dev, only while that character is in dev mode, so online everybody's world agrees.
   Read them with kdv(p, key), or wdv(key) for what belongs to a whole fight */
const DVN={fly:[0,1],god:[0,1],mspd:[.5,12],drop:[.25,20],spawn:[.1,4],hunt:[.1,4],diff:[.1,5]};
/* the kit's dev part: only what isn't as normal; null when there's nothing (or no dev mode) */
function devKit(t){if(!t||typeof t!=='object'||Array.isArray(t))return null;let o=null;for(const k in DVN){const [a,b]=DVN[k],v=own(t,k)?t[k]:DVD[k];if(v===DVD[k]||!fin(v,a,b)||(b===1&&a===0&&v!==1))continue;(o||(o={}))[k]=v}return o}
const kdv=(p,k)=>!ONLINE&&p===P?dv(k):p&&p.kit&&p.kit.dev&&p.kit.dev[k]!=null?p.kit.dev[k]:DVD[k];
/* a fight's own settings (how tough the foes are, how fast they come): the first player in it, by slot, who changed them */
const wdv=k=>{if(!ONLINE)return dv(k);for(const p of PL)if(inF(p)&&kdv(p,k)!==DVD[k])return kdv(p,k);return DVD[k]};
const devFly=(p=P)=>!!p&&!!WO[p.zn]&&!!kdv(p,'fly')&&(ONLINE?WP==='town'||!!p.tw:state==='town');
const FLYH=26; /* how high you hover (show) */
const flyH=p=>state==='town'&&devFly(p)?FLYH+2*Math.sin(performance.now()/300+(p.slot||0)):0;
/* the zoom: dev mode may go out to .3 in the outside world; VFR = how much farther than usual things are drawn then (yours only) */
const ZMINP=()=>G&&G.dev&&P&&state==='town'&&WO[P.zn]?.3:ZMIN;
let VFR=1;const vfrSet=()=>{VFR=Math.max(1,ZMIN/ZM)};
/* over anything. Part of the online world, as is landing: + - * / and sqrt only */
function flyMove(p,dx,dy,ms,dt){const o=WO[p.zn],l=Math.sqrt(dx*dx+dy*dy)||1,s=ms*dt,x=cl(o[0]+p.x+dx/l*s,WX0+20,WX1-20),y=cl(o[1]+p.y+dy/l*s,WY0+40,WY1-20);
 const n=p.zn===RLM?RLM:Math.max(0,zAt(x,y));p.zn=n;p.x=x-WO[n][0];p.y=y-WO[n][1]}
/* down again: the ground right below, or the nearest spot where you can stand (else the town square) */
function flyLand(p){if(p.zn===ELZ||!WO[p.zn])return;const o=WO[p.zn],x=o[0]+p.x,y=o[1]+p.y,rl=p.zn===RLM,f=rl?rlFree:freeAt,ok=(a,b)=>f(a,b,a,b)&&[[14,0],[-14,0],[0,14],[0,-14]].some(([u,v])=>f(a+u,b+v,a,b));
 for(let r=0;r<=9000;r+=r<600?12:60)for(let k=0,n=r?Math.max(8,Math.round(r/14)):1;k<n;k++){const a=x+dcos(k/n*6.2832)*r,b=y+dsin(k/n*6.2832)*r;
  if(r){const q=gI(a,b);if(q<0||WGF[q]&3)continue} /* open water or rock: no need to look closer */
  if(!ok(a,b))continue;const z=rl?RLM:Math.max(0,zAt(a,b));p.zn=z;p.x=a-WO[z][0];p.y=b-WO[z][1];return}
 if(rl){p.x=RPE[0]+92-WX0;p.y=RPE[1]+24-WY0}else{p.zn=0;p.x=400;p.y=405}}
/* V, or the Tuning page. Online the new kit tells everyone (setKit lands you) */
function flySet(v){if(!G||!G.dev)return;if(!G.dev.t)G.dev.t={};const t=G.dev.t;
 if(v&&!t.fly){if(state==='shop'&&tab==='dev')toTown();t.fly=1;if(!WO[P.zn])note('You take off as soon as you are outside.',2.5);else note('Flying  [V] to land',2.5);GOTO=null;sfx('cast')}
 else if(!v&&t.fly){const up=!ONLINE&&P&&state!=='play'&&WO[P.zn];t.fly=0;if(up)flyLand(P);note('Back on the ground.',1.5);sfx('click')}save()}
