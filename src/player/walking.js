/* right-click Pick up on your trap: walk to it, collect any catch and take the trap (two 'tc' orders, played in order) */
/* walk to your trap, then pick it up (collecting any catch first), or with only=true just collect the catch and leave it set */
function walkTrap(q,only){goWay(q.x+(P.x<q.x?-24:24),q.y+4,()=>{const r=TR.find(r=>r.id===q.id);if(!r)return;if(Math.hypot(r.x-P.x,r.y-P.y)>60)return note('You could not reach your trap.',2);
 if(only){if(r.c)order({k:'tc',id:r.id});return}
 if(r.c)order({k:'tc',id:r.id});order({k:'tc',id:r.id});note('You pick up your '+TRAPS[r.k].n.toLowerCase()+'.',2)})}
/* it2: right-click walking finds its way round the lake and anything else in the way (a grid search over where you can stand, freeAt).
   Returns the turns of the way in the zone's own coordinates, or null (no way, or not a world zone) */
function findWay(z,tx,ty){const o=WO[z];if(!o||!P)return null;const f0=WO[0],freeAt=(x,y,a,b)=>(z===RLM?rlFree:z===ELZ?elWay:FREE)(x,y,a,b)&&Math.hypot(x-f0[0]-400,y-f0[1]-320)>62&&!(z===0&&[[-8,0],[8,0],[0,-8],[0,8]].some(([u,v])=>inHouse(x-f0[0]+u,y-f0[1]+v))); /* and keep off the house walls a little, so a walk never scrapes along one (it2) */ /* and round the town fountain (zoneMove pushes you off it) */const C=10,sx=o[0]+P.x,sy=o[1]+P.y,ex=o[0]+tx,ey=o[1]+ty,M=360,
  X0=Math.min(sx,ex)-M,Y0=Math.min(sy,ey)-M,nx=Math.ceil((Math.max(sx,ex)+M-X0)/C),ny=Math.ceil((Math.max(sy,ey)+M-Y0)/C);if(nx*ny>90000)return null;
 const cx=i=>X0+(i%nx)*C+C/2,cy=i=>Y0+Math.floor(i/nx)*C+C/2,id=(x,y)=>Math.floor((y-Y0)/C)*nx+Math.floor((x-X0)/C),from=new Int32Array(nx*ny).fill(-1),s0=id(sx,sy);
 let goal=-1,best=1e9;const Q=[s0];from[s0]=s0;
 for(let h=0;h<Q.length;h++){const i=Q[h],x=cx(i),y=cy(i),d=Math.hypot(x-ex,y-ey);if(d<best){best=d;goal=i}if(d<C)break;
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const gx=i%nx+u,gy=Math.floor(i/nx)+v;if(gx<0||gy<0||gx>=nx||gy>=ny)continue;const j=gy*nx+gx;
   if(from[j]>=0)continue;const px=cx(j),py=cy(j);if(!freeAt(px,py,x,y)||(u&&v&&(!freeAt(x+u*C,y,x,y)||!freeAt(x,y+v*C,x,y))))continue;from[j]=i;Q.push(j)}}
 if(goal<0||best>40)return null;const L=[];for(let i=goal;i!==s0;i=from[i])L.push([cx(i)-o[0],cy(i)-o[1]]);L.reverse();
 const T=[];for(let k=0;k<L.length;k++){const a=L[k-1]||[P.x,P.y],b=L[k],c=L[k+1];if(!c||Math.sign(b[0]-a[0])!==Math.sign(c[0]-b[0])||Math.sign(b[1]-a[1])!==Math.sign(c[1]-b[1]))T.push(b)}return T}
/* walk to x,y (in your zone), then fn: along a found way when there is one */
function goWay(x,y,fn){const W_=findWay(P.zn,x,y),n=W_?W_.reduce((t,q,i)=>t+Math.hypot(q[0]-(i?W_[i-1][0]:P.x),q[1]-(i?W_[i-1][1]:P.y)),0):0;
 GOTO={x,y,z:P.zn,t:Math.max(10,4+n/50),fn,path:W_&&W_.length>1?W_.slice(0,-1):null}}
function walkCook(f,b){goWay(f.x+(P.x<f.x?-26:26),f.y+10,()=>{if(nearFire())startCook(b);else note('You could not reach the fire.',2)})}
/* online: your own character is drawn where it will be once your latest key presses come back in a turn.
   Only for show: the world isn't touched. LMV: this computer's moves in the last moments; LAT: how long a key press
   takes to come back (measured from our own 'in' orders, SENT); PD: where we draw ourselves */
let LMV=[],LAT=.2,SENT=[],PD=null,LP0=null; /* LP0: where the world had us before its last step */
/* C: online, enemies, other players, shots, followers and animals are drawn between the world's last two steps, by its clock
   (PCK, online.js). When the next turn is late they keep gliding along their last speed (for up to 0.12 s), and any
   correction is eased in. Only for show */
let STEPN=0,LSTEP=0,SMO=new WeakMap(),SMS=[];
/* rollback (a test, switched on in the online badge; only changes what this computer shows): each frame a copy of
   the shared world is run ahead by about our delay (LAT), with our own orders that haven't come back yet (PEND)
   played at the moments we sent them, and others carrying on as they were. The copy is drawn, then thrown away:
   rewards, saves, orders and sounds only ever come from the real world */
var PRED=false,PEND=[],ROLLX='',RD=null; /* var: save() and order() may run before this line during start-up */
function rollOK(){return SET.roll&&ONLINE&&!ROLLX&&P&&P===PL[ME]&&!P.left&&(state==='town'||state==='play')}
function rollDraw(){
 const keep={WP,GO,AFT,RS,NID,OVER,NP,MB,mode,cur,wave,kills,timer,spawning,mS,mN,mK,mT,mE,mC,WV,AWS,EXT,PL,E,D,B,PB,F,A,TR,TRN,PA,HD,SEA,SKB,WEV,KM,DFP,VTP,HTP,HDP,FOP,RZ,G,P,state,S,FX,PRT,QD,runDrops,menu,newBest,tmsg,tmT,bannerTxt,bannerT,shake,wonBonus,huntMsg,HV,ACP,TCP,RWD,LIVE,quiet},lg=LOGM.length;
 let c;try{c=structuredClone({GO,MB,PL,E,D,B,PB,F,A:rlPack(A),TR,PA,HD,SEA,SKB,WEV,KM,DFP,VTP,HTP,HDP,FOP,RZ,G,ACP,TCP});{let k=0;const n=c.A;c.A=A.map(a=>a.fz?a:n[k++])} /* (the Forgotten Realm's creatures that stand still aren't copied: the run-ahead never touches them) */ /* KM: the keep's maze (it2's 'Floor 0' bug: the run-ahead built a floor into the real world) */}catch(e){ROLLX='copy: '+e.message;logOnce('rollback',e);draw0();return}
 PRED=true;quiet=true;RWD=false;LIVE=false;let bad=false;
 try{try{({GO,MB,PL,E,D,B,PB,F,A,TR,PA,HD,SEA,SKB,WEV,KM,DFP,VTP,HTP,HDP,FOP,RZ,G,ACP,TCP}=c);P=PL[ME];
  /* the run-ahead's own hit numbers, effects, particles and delayed actions go into throwaway lists: only the real world's are shown or run */
  S=S.slice();FX=FX.slice();PRT=PRT.slice();QD=QD.slice();runDrops=runDrops.slice();
  /* the real world is LAT behind its last step, and that step was (now - LSTEP) ago: run that far ahead */
  const now=pNow(),n=Math.max(0,Math.min(45,Math.round((LAT+PCK.dry)/TK))),t0=now-n*TK;let k=0;const L=PEND.slice();
  for(let i=0;i<n;i++){const t=t0+i*TK;while(k<L.length&&L[k].t<=t){applyOrder(ME,JSON.parse(L[k].s));k++}
   if(WP==='town')townStep();else if(WP==='fight'){townStep();if(!OVER)step()}}
  while(k<L.length){applyOrder(ME,JSON.parse(L[k].s));k++}
  /* ease small corrections of our own spot (a guess about our delay that was a little off) */
  if(P){const dt=Math.min(.05,now-(rollDraw.t||now));if(!RD||RD.zn!==P.zn||Math.abs(RD.x-P.x)+Math.abs(RD.y-P.y)>40)RD={x:P.x,y:P.y,zn:P.zn};else{const q=Math.min(1,dt*20);RD.x+=(P.x-RD.x)*q;RD.y+=(P.y-RD.y)*q}P.x=RD.x;P.y=RD.y}
  S=keep.S;FX=keep.FX;PRT=keep.PRT;QD=keep.QD;runDrops=keep.runDrops;
  rollDraw.t=now}catch(e){bad=true;ROLLX=String(e&&e.message||e);logOnce('rollback',e)} /* a fault in the run-ahead turns rollback off */
  if(!bad)draw0()} /* a fault in drawing is an ordinary bad frame */
 finally{({WP,GO,AFT,RS,NID,OVER,NP,MB,mode,cur,wave,kills,timer,spawning,mS,mN,mK,mT,mE,mC,WV,AWS,EXT,PL,E,D,B,PB,F,A,TR,TRN,PA,HD,SEA,SKB,WEV,KM,DFP,VTP,HTP,HDP,FOP,RZ,G,P,state,S,FX,PRT,QD,runDrops,menu,newBest,tmsg,tmT,bannerTxt,bannerT,shake,wonBonus,huntMsg,HV,ACP,TCP,RWD,LIVE,quiet}=keep);LOGM.length=Math.min(LOGM.length,lg);PRED=false}
 if(bad)draw0()}
function smoothOn(dt){SMS=[];if(!ONLINE||!(state==='play'||state==='town'))return;const ex=Math.min(.12,PCK.dry)-(1-pcA())*TK,k=Math.min(1,dt*25);
 const one=e=>{if(!e||e===P||typeof e.x!=='number')return;let m=SMO.get(e);
  if(!m){m={px:e.x,py:e.y,sn:STEPN,vx:0,vy:0,dx:e.x,dy:e.y};SMO.set(e,m)}
  if(STEPN>m.sn){const t=(STEPN-m.sn)*TK;m.vx=(e.x-m.px)/t;m.vy=(e.y-m.py)/t;m.px=e.x;m.py=e.y;m.sn=STEPN}
  const tx=e.x+m.vx*ex,ty=e.y+m.vy*ex;if(Math.abs(tx-m.dx)+Math.abs(ty-m.dy)>40){m.dx=tx;m.dy=ty}else{m.dx+=(tx-m.dx)*k;m.dy+=(ty-m.dy)*k}
  SMS.push([e,e.x,e.y]);e.x=m.dx;e.y=m.dy};
 /* our own shots leave the world from where the world has us, which is behind where we're drawn while walking (65-95 px
    through the public address, it2 2026-12-21): start each one at our hand and ease it onto its real path in SHE s */
 const now=frNow(),own=b=>{let m=SMO.get(b);if(!m){const ok=PD&&PD.zn===P.zn&&Math.abs(PD.x-P.x)+Math.abs(PD.y-P.y)<200;m={t:now,ox:ok?PD.x-P.x:0,oy:ok?PD.y-P.y:0};SMO.set(b,m)}
  const f=Math.max(0,1-(now-m.t)/SHE);if(f>0){SMS.push([b,b.x,b.y]);b.x+=m.ox*f;b.y+=m.oy*f}};
 for(const L of [E,PL,PB,PA,F,A])if(L)for(const e of L){if((L===PB||L===PA)&&e.o===ME)own(e);else one(e)}}
const SHE=.25;
function smoothOff(){for(const [e,x,y] of SMS){e.x=x;e.y=y}SMS=[]}
const pNow=()=>performance.now()/1000;
function predOK(){return ONLINE&&P&&P===PL[ME]&&!P.left&&!P.away&&((state==='town'&&inTown(P))||(state==='play'&&inF(P)&&P.hp>0))}
function predPos(dt){
 if(!predOK()){PD=null;LMV=[];return}
 const now=frNow(),c={x:P.x,y:P.y,zn:P.zn,kit:P.kit,tw:P.tw},fight=state==='play';const win=LAT+PCK.dry;LMV=LMV.filter(m=>now-m.t<win+.2);
 {const o=LP0,q=1-pcA();if(o&&o.zn===P.zn&&Math.abs(o.x-P.x)+Math.abs(o.y-P.y)<40){c.x+=(o.x-P.x)*q;c.y+=(o.y-P.y)*q}} /* between the last two steps, like everyone else */
 for(const v of LMV){const m={dx:v.dx,dy:v.dy,v:v.v,dt:Math.min(v.dt,v.t-now+win)};if(m.dt<=0||!(m.dx||m.dy))continue; /* only the part of a frame that is inside the window, or we'd wobble by a frame */const ms=kMove(P)/(P.iv||100)*(m.v||100);
  if(fight){const l=Math.sqrt(m.dx*m.dx+m.dy*m.dy);if(KG())[c.x,c.y]=kClamp(c.x,c.y,c.x+m.dx/l*ms*m.dt,c.y+m.dy/l*ms*m.dt,10);else{c.x=cl(c.x+m.dx/l*ms*m.dt,ab(0),ab(1));c.y=cl(c.y+m.dy/l*ms*m.dt,ab(2),ab(3));arKeep(c,ARM)}}
  else{const b={x:c.x,y:c.y};zoneMove(c,m.dx,m.dy,ms,m.dt);if(c.zn!==P.zn){c.x=b.x;c.y=b.y;c.zn=P.zn;break}}}
 if(!PD||PD.zn!==P.zn||PD.st!==state||Math.abs(PD.x-c.x)+Math.abs(PD.y-c.y)>90)PD={x:c.x,y:c.y,zn:P.zn,st:state};
 else{const k=Math.min(1,dt*18);PD.x+=(c.x-PD.x)*k;PD.y+=(c.y-PD.y)*k}}
/* which way you're steering: the keys, or the phone's joystick (analog; whole steps where the world is flat 2D) */
const JMV=()=>!!(typeof JOY!=='undefined'&&JOY&&(JOY.x||JOY.y));
function kAx(){const dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);if(dx||dy||!JMV())return [dx,dy];
 const w3=state==='play'||(state==='town'&&P&&w3z(P.zn))||(state==='house'&&!BUILD);return w3?[JOY.x,JOY.y]:[Math.abs(JOY.x)>.38?Math.sign(JOY.x):0,Math.abs(JOY.y)>.38?Math.sign(JOY.y):0]}
function localInput(){
 let [dx,dy]=kAx();
 if(dx)faceX=dx;const w3=state==='play'||state==='town'&&P&&w3z(P.zn);
 if(w3&&(dx||dy)){const [a,b,c,d]=GT,det=a*d-b*c,wx=(d*dx-c*dy)/det,wy=(-b*dx+a*dy)/det,l=Math.hypot(wx,wy)||1;dx=Math.round(wx/l*8);dy=Math.round(wy/l*8)} /* the screen's way, in the world */
 if(ONLINE){const a=autoWalk(dx,dy,1/60);if(a)[dx,dy]=a}
 let mv=100;if(w3&&(dx||dy)){const [a,b,c,d]=GT,sx=a*dx+c*dy,sy=b*dx+d*dy,sl=Math.sqrt(sx*sx+sy*sy);if(sl>0)mv=Math.round(cl(ZM*Math.sqrt(dx*dx+dy*dy)/sl,1,1.7)*100)} /* the screen's speed the same every way */
 const pl=state==='play',fr=(state==='town'&&!TRD)||pl,aim=pl||hunting();
 /* in town only which way you face matters, so moving the mouse sends nothing; in a fight the aim is rounded to 4 px */
 const [amx,amy]=aimW(),s=JSON.stringify({k:'in',x:fr?dx:0,y:fr?dy:0,v:fr&&(dx||dy)?mv:100,d:down&&aim?1:0,tx:aim?Math.round(amx/4)*4:faceX,ty:aim?Math.round(amy/4)*4:0});
 /* back in town but the world still thinks we are in a shop (a reload or a repair while inside): say so again */
 if(ONLINE&&state==='town'&&!TRD&&P&&P.busy&&ROOM&&ROOM.turn-busyAt>10){busyAt=ROOM.turn;order({k:'busy',v:0})}
 const keyCh=!lastIn||(()=>{const a=JSON.parse(lastIn);return a.x!==(fr?dx:0)||a.y!==(fr?dy:0)||a.v!==(fr&&(dx||dy)?mv:100)||a.d!==(down&&aim?1:0)})();
 if(s!==lastIn&&(typeof netReady!=='function'||(keyCh&&typeof netBurst==='function'?netBurst():netReady()))){lastIn=s;order(JSON.parse(s));if(ONLINE){SENT.push({s,t:pNow()});if(SENT.length>30)SENT.shift()}}
 if(ONLINE&&fr&&P){const t=frNow(),dt=cl(t-(localInput.t||t),0,.05);LMV.push({t,dx,dy,dt,v:mv})}localInput.t=frNow();
 const kj=JSON.stringify(mkKit());if(kj!==lastKit&&!(DEVDR&&down)){lastKit=kj; /* (a dev slider is sent when you let go of it) */order({k:'kit',v:JSON.parse(kj)})}
}
