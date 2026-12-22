/* ---- wildlife (laforge_gary, it2, 2026-12-22, item 23 of the #suggestions list: "random forest animals wandering around to add ambiance").
   Show only, on your own screen (Math.random, never the online world): rabbits, squirrels, foxes and deer wander the wild round you, bolt when you
   come close, and go once you're far away; now and then a flock of birds flies over. The animals you can hunt are the wild country's own (HUNT) */
const WLK={rabbit:{s:()=>ANI3.rabbit,w:28,run:170,r:150},squir:{s:()=>SPET3.squir,w:30,run:160,r:130},fox:{s:()=>ANI3.fox,w:34,run:190,r:170},deer:{s:()=>ANI3.deer,w:30,run:210,r:200}};
const WLMAX=7;let WLWOOD=null,WLOPEN=null; /* made the first time (the land's kinds load later) */
const wlSets=()=>{if(!WLWOOD){WLWOOD=new Set(['forest','pine','elder','grove'].map(k=>WKIND.indexOf(k)));WLOPEN=new Set(['meadow','farm','steppe','hill','highland'].map(k=>WKIND.indexOf(k)))}};
let WLA=[],WLT=0,WLB=null,WLBT=20;
/* where they may be: open land out in the wild, off roads and out of towns */
const wlOk=(x,y)=>(WLWOOD.has(gK(x,y))||WLOPEN.has(gK(x,y)))&&freeAt(x,y)&&!safeW(x,y)&&roadV(x,y)>40&&!ibBoxW(x,y,10);
const wlHere=()=>state==='town'&&P&&!rlIn(P)&&P.zn!==ELZ&&!CVZ(P.zn)&&WO[P.zn]&&(P.zn>=23||P.zn===0);
function wlStep(dt){if(!wlHere()){WLA=[];WLB=null;return}wlSets();const o=WO[P.zn],px=o[0]+P.x,py=o[1]+P.y;
 WLA=WLA.filter(a=>Math.abs(a.x-px)+Math.abs(a.y-py)<1500);
 WLT-=dt;if(WLT<=0&&WLA.length<WLMAX){WLT=.8;const an=Math.random()*6.283,d=420+Math.random()*320,x=px+Math.cos(an)*d,y=py+Math.sin(an)*d;
  if(wlOk(x,y)){const wd=WLWOOD.has(gK(x,y)),L=wd?['rabbit','squir','squir','fox','deer']:['rabbit','rabbit','fox','deer'],k=L[Math.floor(Math.random()*L.length)];WLA.push({k,x,y,tx:x,ty:y,wt:Math.random()*3,run:0,m:0,a:Math.random()*6.283})}}
 for(const a of WLA){const K=WLK[a.k],dx=a.x-px,dy=a.y-py,dp=Math.hypot(dx,dy);
  if(dp<K.r&&!a.run){a.run=1.6;const l=dp||1;a.tx=a.x+dx/l*260;a.ty=a.y+dy/l*260} /* too close: bolt away */
  if(a.run>0)a.run=Math.max(0,a.run-dt);
  const ex=a.tx-a.x,ey=a.ty-a.y,el=Math.hypot(ex,ey);
  if(el<4){a.m=0;a.wt-=dt;if(a.wt<=0){a.wt=1.5+Math.random()*4;const an=Math.random()*6.283,r=40+Math.random()*120;a.tx=a.x+Math.cos(an)*r;a.ty=a.y+Math.sin(an)*r}continue}
  const sp=(a.run>0?K.run:K.w)*dt,nx=a.x+ex/el*Math.min(sp,el),ny=a.y+ey/el*Math.min(sp,el);
  if(!freeAt(nx,ny)){a.tx=a.x;a.ty=a.y;continue}a.x=nx;a.y=ny;a.a=Math.atan2(ey,ex);a.m=performance.now()/1000}
 /* birds: a flock crosses the sky now and then */
 if(WLB){WLB.t+=dt;if(WLB.t>WLB.d)WLB=null}else{WLBT-=dt;if(WLBT<=0){WLBT=25+Math.random()*50;const fr=Math.random()<.5,y=60+Math.random()*200;WLB={t:0,d:9+Math.random()*4,x0:fr?-60:W+60,x1:fr?W+60:-60,y,dy:(Math.random()-.5)*120,n:3+Math.floor(Math.random()*5)}}}}
function wlDraw(){if(!wlHere())return;if(!SPET3.squir)spetInit();const now=performance.now()/1000;
 for(const a of WLA){const S=WLK[a.k].s();if(!S)continue;const fr=now-a.m<.15?Math.floor(now*(a.run>0?16:10)+a.x)%8:8;
  UP3.push({wx:a.x,wy:a.y,f:()=>{OX3=OY3=0;U3(a.x,a.y);sh3(a.x,a.y,a.k==='deer'?11:6);m3('wl:'+a.k,po=>qd3(S,po),a.x,a.y,yaw3(Math.cos(a.a),Math.sin(a.a)),fr,false)}})}
 if(WLB)UIQ.push(()=>{const b=WLB,q=b.t/b.d,cx=b.x0+(b.x1-b.x0)*q,cy=b.y+b.dy*q,dir=b.x1>b.x0?-1:1;ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);ctx.strokeStyle='rgba(30,30,36,.75)';ctx.lineWidth=1.5;
  for(let i=0;i<b.n;i++){const x=cx+dir*Math.ceil(i/2)*16,y=cy+Math.ceil(i/2)*(i%2?9:-9),f=Math.sin(now*9+i*1.3)*3;ctx.beginPath();ctx.moveTo(x-6,y-f);ctx.lineTo(x,y+1);ctx.lineTo(x+6,y-f);ctx.stroke()}ctx.restore()})}
