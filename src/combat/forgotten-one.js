/* ===== the Forgotten One ===== (it2, 2026-12-27: the final boss behind the Forgotten Realm). A fight of its own (mode 'fone'), alone or as a team, for
   whoever has beaten every realm boss once (kit fo). No waves: just him. If everyone falls it is over, and the next try starts from the beginning.
   He fights with all three styles and is weak to the answer to the one he's using now (foSt), which he keeps for a few attacks:
   sword: marked lanes in front of him. Crossbow: he stabs the sword into the floor, leans on it and shoots along narrow lanes; while he leans he takes
   FOOP x damage. Magic: orbs that curve in from the sides and meet, and burst, on a marked spot.
   Part 1 (over 65% health): sword and crossbow. Part 2 (to 30%): magic too, more lanes, and he calls three ash spirits; he heals while they live.
   Part 3: quicker, and the cracks his sword leaves keep burning, so there is less and less floor.
   Part of the lockstep fight: whole steps, SR / rnd, dsin / dcos, + - * / sqrt only. FOP = the fight's state (null elsewhere): {k steps, pt part 0-2,
   a attack 0 sword 1 crossbow 2 magic 3 calling, -1 none, t steps into it, n how many it has, u v the way he faces, g the slot he aims at, lk aim
   locked, s style, q attacks left in this style, w steps till the next, sn steps till he may call again,
   L lanes [x, y, u, v, length, half width], C burning cracks [x0, y0, x1, y1, steps left], O orbs [x, y, vx, vy, turn, steps left, age],
   (an orb hurts nobody in its first 16 steps, or standing next to him would be a sure hit)
   M marked spots [x, y, r, steps left, steps in all]} */
let FOP=null;
const foOn=()=>mode==='fone',FOA=AREAS.length-1,FOBON=3000000,
 FON=[96,156,124,176],FOK=[1,.9,.78],FOW=[46,32,12],FOQ=[[3,2,0],[2,2,2],[2,1,2]],FOLK=[0,.2,.2],FOOP=1.25,FOSN=3300,FOHE=8000,FOCM=6,FOCL=1080,
 FOD_=[1.15,1,.85,.6,.25]; /* what each hurts, times his d: a sword lane, a bolt, a burst, an orb, a burning crack */
const FOAR={n:'The Last Fortress',boss:'fone',mini:'fone',pool:[['foa1',1]],bonus:FOBON,rec:99};
const foNew=()=>({k:0,pt:0,a:-1,t:0,n:0,u:0,v:1,g:0,lk:0,s:0,q:3,w:50,sn:0,L:[],C:[],O:[],M:[]});
/* every realm boss has told what it knew of him */
const foKnow=()=>RBS.every((r,i)=>((G.rbk||[])[i]|0)>0);
const foSt=()=>FOP?ST[FOP.s]:'melee',eSt=e=>T[e.t].fo===1?foSt():T[e.t].s;
const foOpen=()=>!!FOP&&FOP.a===1&&FOP.t>FOP.n*FBSTAB&&FOP.t<FOP.n*FBPULL; /* leaning on his sword */
const foLive=()=>PL.filter(p=>inF(p)&&!p.ghost&&!p.away);
/* a spawn: he stands in his hall, waiting */
function foSpawn(){wave=FINAL;const e=addEnemy('fone',1);e.x=AW/2;e.y=300;e.intro=2.4;sfx('boss');say('THE FORGOTTEN ONE',3)}
/* how far a lane goes before it meets the wall */
function foLen(x,y,u,v,max){const i=arI();let l=40;while(l<max&&(i<0||arF(x+u*l,y+v*l,i)>4))l+=20;return l}
const foRot=(u,v,a)=>{const c=dcos(a),s=dsin(a);return [u*c-v*s,u*s+v*c]};
function foLanes(e){const q=FOP;q.L=[];const fan=q.a===0?(q.pt?[-.6,0,.6]:[0]):q.pt===2?[-.5,-.25,0,.25,.5]:q.pt?[-.3,0,.3]:[0];
 for(const a of fan){const [u,v]=foRot(q.u,q.v,a);q.L.push([e.x,e.y,u,v,foLen(e.x,e.y,u,v,q.a===0?(q.pt===2?330:260):1300),q.a===0?34:16])}}
function foStart(e,tg){const q=FOP,L=foLive();q.a=q.pt>0&&q.sn<=0&&!E.some(o=>T[o.t].fo===2)?3:q.s;q.t=0;q.n=Math.round(FON[q.a]*FOK[q.pt]);q.lk=0;
 const p=q.a===1||q.a===2?L[SR(0,L.length-1)]||tg:tg;q.g=p&&p.slot!=null?p.slot:-1;[q.u,q.v]=unit(p.x-e.x,p.y-e.y)}
/* the moment the aim is fixed: what's about to be hit shows on the floor */
function foLock(e){const q=FOP;q.lk=1;if(q.a<2)return foLanes(e);
 const p=PL[q.g],d=Math.max(130,Math.min(480,p?dist(p.x,p.y,e.x,e.y):240)),o={x:e.x+q.u*d,y:e.y+q.v*d};arKeep(o,20);const n=Math.round(q.n*FBHIT)-q.t+foFly(dist(o.x,o.y,e.x,e.y));q.M.push([o.x,o.y,q.pt===2?84:72,n,n])}
const foFly=d=>Math.max(30,Math.round(d/4.2)); /* an orb's flight, in steps */
function foHit(e){const q=FOP,d=T.fone.d;
 if(q.a===2){const m=q.M[q.M.length-1];if(!m)return;const l=Math.max(40,dist(m[0],m[1],e.x,e.y)),n=foFly(l),[u,v]=unit(m[0]-e.x,m[1]-e.y);
  for(const h of q.pt===2?[-1.15,-.6,0,.6,1.15]:[-1,0,1]){const w=(h?l*h/dsin(h):l)/n,[a,b]=foRot(u,v,h);q.O.push([e.x,e.y,a*w,b*w,-2*h/n,n,0])}
  if(!quiet)sfx('boss',60);return}
 const kd=q.a?'ranged':'melee',h=FOD_[q.a]*d,hit=p=>q.L.some(([x,y,u,v,l,w])=>{const a=(p.x-x)*u+(p.y-y)*v,b=(p.x-x)*v-(p.y-y)*u;return a>-14&&a<l+8&&b<w+9&&b>-w-9});
 for(const p of foLive())if(hit(p))hurtPlayer(p,SR(Math.round(h*.85),Math.round(h)),kd,q.a?null:e);
 for(const f of F)if(f.hp>0&&hit(f))hurtFol(f,SR(Math.round(h*.3),Math.round(h*.5)));
 if(q.a===0&&q.pt===2){const [x,y,u,v,l]=q.L[1]||q.L[0]; /* (the middle one) */if(q.C.length>=FOCM)q.C.shift();q.C.push([x+u*44,y+v*44,x+u*l,y+v*l,FOCL])}
 if(!quiet){shake=Math.max(shake,q.a?3:7);sfx(q.a?'hit':'kill',60)}q.L=[]}
/* three ash spirits climb out of the floor round him */
const FOSP=[[-1.15,96],[0,118],[1.15,96]];
function foCall(e){const q=FOP;FOSP.forEach(([a,r],i)=>{const [u,v]=foRot(q.u,q.v,a),m=addEnemy('foa'+(i+1),1);m.x=e.x+u*r;m.y=e.y+v*r;m.ia=1;m.intro=.7;arKeep(m,20)});q.sn=FOSN}
/* his turn in the step */
function foBoss(e,d,tg,dt){const q=FOP;if(!q)return;q.k++;if(q.sn>0)q.sn--;
 const f=e.hp/e.max,pt=f>.65?0:f>.3?1:2;
 if(pt>q.pt){q.pt=pt;if(pt===1)q.sn=0;if(q.a<0)q.w=Math.min(q.w,20);say(pt===1?'He calls the forgotten to his side!':'The floor breaks under his sword!',3);if(!quiet)sfx('boss')}
 if(q.k%60===0){const n=E.filter(o=>T[o.t].fo===2&&o.hp>0).length;if(n&&e.hp<e.max){const h=Math.round(e.max/FOHE*n);e.hp=Math.min(e.max,e.hp+h);splat(e.x,e.y-60,'+'+h,'#60e060')}}
 if(!tg)return;
 if(q.a<0){const l=dist(tg.x,tg.y,e.x,e.y),[u,v]=unit(tg.x-e.x,tg.y-e.y);q.u=u;q.v=v;q.w--;
  const near=q.s===0?110:300;if(l>near){const s=d.sp*(1+.15*q.pt)*(e.slow>0?.6:1)*dt;e.x+=u*s;e.y+=v*s}
  if(q.w<=0&&(q.s!==0||l<190||q.w<-150))foStart(e,tg);return}
 q.t++;const p=PL[q.g],h=Math.round(q.n*FBHIT);
 if(q.a<3){if(!q.lk&&q.a&&p&&inF(p)&&!p.ghost)[q.u,q.v]=unit(p.x-e.x,p.y-e.y);if(!q.lk&&q.t>=q.n*FOLK[q.a])foLock(e);if(q.t===h)foHit(e)}
 else if(q.t===Math.round(q.n*.56))foCall(e);
 if(q.t>=q.n){if(q.a<3&&--q.q<=0){do q.s=(q.s+1)%3;while(!FOQ[q.pt][q.s]);q.q=FOQ[q.pt][q.s];splat(e.x,e.y-70,['Sword!','Crossbow!','Magic!'][q.s],'#ff8a60')}q.a=-1;q.w=FOW[q.pt];q.L=[]}}
/* the hall: orbs in the air, marked spots, burning cracks */
function foStep(){const q=FOP,d=T.fone.d;if(OVER||EXT>0)return;
 for(const o of q.O){const [a,b]=foRot(o[2],o[3],o[4]);o[0]+=(o[2]+a)/2;o[1]+=(o[3]+b)/2;o[2]=a;o[3]=b;o[5]--;o[6]++;
  for(const p of foLive())if(o[5]>4&&o[6]>16&&dist(p.x,p.y,o[0],o[1])<19){o[5]=0;hurtPlayer(p,SR(Math.round(d*FOD_[3]*.85),Math.round(d*FOD_[3])),'magic');FX.push({x:o[0],y:o[1],r:26,t:.25,col:FBR})}}
 q.O=q.O.filter(o=>o[5]>0);
 for(const m of q.M)if(--m[3]<=0){FX.push({x:m[0],y:m[1],r:m[2],t:.35,col:FBR2});if(!quiet)sfx('kill',60);
  for(const p of foLive())if(dist(p.x,p.y,m[0],m[1])<m[2]+6)hurtPlayer(p,SR(Math.round(d*FOD_[2]*.85),Math.round(d*FOD_[2])),'magic');
  for(const f of F)if(f.hp>0&&dist(f.x,f.y,m[0],m[1])<m[2])hurtFol(f,SR(Math.round(d*.25),Math.round(d*.45)))}
 q.M=q.M.filter(m=>m[3]>0);
 for(const c of q.C)c[4]--;q.C=q.C.filter(c=>c[4]>0);
 if(q.k%30===0)for(const p of foLive())if(q.C.some(c=>FOCL-c[4]>20&&foSeg(p,c)<15))hurtPlayer(p,Math.round(d*FOD_[4]),'magic')}
function foSeg(p,c){const x=c[2]-c[0],y=c[3]-c[1],l=x*x+y*y||1;let t=((p.x-c[0])*x+(p.y-c[1])*y)/l;t=t<0?0:t>1?1:t;return dist(p.x,p.y,c[0]+x*t,c[1]+y*t)}
/* he falls: his spirits go with him, and everything burning goes out */
function foFall(e){for(const o of E.slice())if(o!==e){o.hp=0;E.splice(E.indexOf(o),1);FX.push({x:o.x,y:o.y,r:34,t:.4,col:FBR})}
 for(const b of B)b.dead=true;Object.assign(FOP,{a:-1,L:[],C:[],O:[],M:[]});if(earn())G.fok=(G.fok|0)+1;
 FX.push({x:e.x,y:e.y,r:260,t:.45,col:FBR2});burst(e.x,e.y-30,90,[FBR,'#ffffff','#2a2830'],280,1.6,40);if(!quiet)shake=Math.max(shake,14)}
/* a world copy's fight from another computer: rebuilt, or undefined = refused */
function foClean(v,on){if(!on)return null;if(!v||typeof v!=='object')return undefined;const N=x=>fin(x,-4000,4000),
 A=(a,n,w)=>Array.isArray(a)&&a.length<=n&&a.every(r=>Array.isArray(r)&&r.length===w&&r.every(N));
 if(!isI(v.k,0,1e9)||!isI(v.pt,0,2)||!isI(v.a,-1,3)||!isI(v.t,0,400)||!isI(v.n,0,400)||!fin(v.u,-1.01,1.01)||!fin(v.v,-1.01,1.01)||!isI(v.g,-1,15)||!isI(v.lk,0,1)||!isI(v.s,0,2)||!isI(v.q,-1,9)||!isI(v.w,-400,400)||!isI(v.sn,0,FOSN))return undefined;
 if(!A(v.L,5,6)||!A(v.C,FOCM,5)||!A(v.O,20,7)||!A(v.M,6,5))return undefined;
 const c=a=>a.map(r=>r.slice());return {k:v.k,pt:v.pt,a:v.a,t:v.t,n:v.n,u:v.u,v:v.v,g:v.g,lk:v.lk,s:v.s,q:v.q,w:v.w,sn:v.sn,L:c(v.L),C:c(v.C),O:c(v.O),M:c(v.M)}}
const foHash=add=>{const q=FOP;for(const k of ['k','pt','a','t','n','u','v','g','lk','s','q','w','sn'])add(q[k]);for(const k of ['L','C','O','M'])for(const r of q[k])for(const v of r)add(v)};
/* ---- drawing ---- */
MON3.fone=Object.assign({},FB3,{ht:37});FBMN.forEach((S,i)=>MON3['foa'+(i+1)]=S);
const foE=()=>E.find(e=>e.t==='fone'),FOANG=['melee','ranged','magic','summon'];
/* the hall's floor when the detailed ones are off */
let FOBG_=null;const foBg=()=>FOBG_||(FOBG_=mkBg('#26222c','#211e27','#141118',()=>{}));
/* lava runs along the foot of the walls all the way round: the hall's only light */
let FOLV=null;
function foLava(){if(!FOLV){const L=arRing(arI(),5),p=new Path2D();L.forEach(([x,y],i)=>i%4||p.lineTo(x,y));p.closePath();FOLV=p}
 const t=performance.now()/1000;ctx.save();ctx.lineJoin='round';ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,80,20,'+(.13+.03*Math.sin(t*1.3))+')';ctx.lineWidth=74;ctx.stroke(FOLV);ctx.lineWidth=36;ctx.stroke(FOLV);ctx.globalCompositeOperation='source-over';
 ctx.strokeStyle='#120a0a';ctx.lineWidth=17;ctx.stroke(FOLV);ctx.strokeStyle='#d8420c';ctx.lineWidth=13;ctx.stroke(FOLV);ctx.strokeStyle='#ff8a24';ctx.lineWidth=7;ctx.setLineDash([46,22,18,30]);ctx.lineDashOffset=-t*26;ctx.stroke(FOLV);
 ctx.strokeStyle='#ffe08a';ctx.lineWidth=2.5;ctx.setLineDash([14,52,30,40]);ctx.lineDashOffset=-t*38;ctx.stroke(FOLV);ctx.restore()}
function foFloor(){const q=FOP,e=foE(),t=performance.now()/1000;foLava();
 ctx.save();ctx.lineCap='round';
 for(const c of q.C){const a=Math.min(1,c[4]/90,(FOCL-c[4])/12),n=Math.max(3,Math.round(Math.hypot(c[2]-c[0],c[3]-c[1])/26)),nx=-(c[3]-c[1]),ny=c[2]-c[0],l=Math.hypot(nx,ny)||1,pt=i=>{const j=i&&i<n?((i*37+Math.round(c[0]))%9-4)*1.5:0;return [c[0]+(c[2]-c[0])*i/n+nx/l*j,c[1]+(c[3]-c[1])*i/n+ny/l*j]};
  for(const [w,s,k] of[[26,'255,60,16',.22+.06*Math.sin(t*5+c[0])],[13,'60,12,8',.95],[8,'240,84,20',.95],[3,'255,214,120',.9]]){ctx.strokeStyle='rgba('+s+','+k*a+')';ctx.lineWidth=w;ctx.beginPath();for(let i=0;i<=n;i++)ctx.lineTo(...pt(i));ctx.stroke()}}
 if(q.a>=0&&q.L.length&&q.t<=q.n*FBHIT){const f=Math.min(1,(q.t-q.n*FOLK[q.a])/(q.n*(FBHIT-FOLK[q.a])));
  for(const [x,y,u,v,l,w] of q.L){const P_=(a,b)=>[x+u*a-v*b,y+v*a+u*b],box=(m,W_)=>{ctx.beginPath();ctx.moveTo(...P_(20,-W_));ctx.lineTo(...P_(m,-W_));ctx.lineTo(...P_(m,W_));ctx.lineTo(...P_(20,W_));ctx.closePath()};
   box(l,w);ctx.fillStyle='rgba(255,40,24,'+(.14+.14*f)+')';ctx.fill();ctx.strokeStyle='rgba(255,90,60,'+(.6+.3*Math.sin(t*16))+')';ctx.lineWidth=2;ctx.stroke();box(20+(l-20)*f,w);ctx.fillStyle='rgba(255,70,40,.2)';ctx.fill()}}
 ctx.restore();
 for(const [x,y,r,s,n] of q.M){const f=1-s/n;if(KHI()){fxWarn(x,y,r,f);continue}ctx.fillStyle='rgba(255,40,30,'+(.12+.2*f)+')';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(255,200,180,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r*f,0,7);ctx.stroke()}
 if(e)fbGround(e.x,e.y,q.a<0?null:FOANG[q.a],q.a<0?0:q.t/(q.n||1),q.u,q.v);G3()}
const foU=()=>FOP.a<0?(performance.now()/2000)%1:Math.min(.999,FOP.t/(FOP.n||1));
function foDraw(e){const q=FOP;if(!q)return;let tr=TR3[e.id];if(!tr||Math.abs(tr.x-e.x)+Math.abs(tr.y-e.y)>80)tr=TR3[e.id]={x:e.x,y:e.y,wk:0,mv:0};const m=Math.hypot(e.x-tr.x,e.y-tr.y);tr.mv=m>.05?.25:Math.max(0,tr.mv-.016);tr.wk+=m*.085;tr.x=e.x;tr.y=e.y;
 sh3(e.x,e.y,26);fbDraw(e.x,e.y,q.a<0?null:FOANG[q.a],q.a<0&&tr.mv>0?0:foU(),yaw3(q.u,q.v),q.a<0&&tr.mv>0?Math.floor(tr.wk)&7:null)}
function foAir(){const q=FOP,e=foE(),t=performance.now()/1000;
 for(const o of q.O){const lift=54*CP3*Math.min(1,o[5]/26);for(let k=4;k>=0;k--){const x=o[0]-o[2]*k*3.2,y=o[1]-o[3]*k*3.2;U3(x,y);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=k?.5-.09*k:1;const r=k?17-k*2:26;ctx.drawImage(halo3(FBR),x-r,y-lift-r,r*2,r*2)}
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.fillStyle='#1a0808';ctx.beginPath();ctx.arc(o[0],o[1]-lift,8,0,7);ctx.fill();ctx.strokeStyle=FBR2;ctx.lineWidth=1.8;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(o[0],o[1]-lift,3.5+i*2.4,t*6+i*2,t*6+i*2+3.6);ctx.stroke()}}
 G3();if(e){const u=foU(),a=q.a<0||q.a===2&&u>FBHIT-.05?null:FOANG[q.a];
  if(q.a===1&&u>FBHIT&&u<.7){ctx.save();ctx.globalCompositeOperation='lighter';const f=(u-FBHIT)/.14;for(const o of q.pt===2?[-.5,-.25,.25,.5]:q.pt?[-.3,.3]:[]){const [x,y]=foRot(q.u,q.v,o),l=foLen(e.x,e.y,x,y,1300);for(const w of[10,3]){ctx.strokeStyle='rgba(255,90,50,'+.8*(1-f)+')';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(e.x+x*(60+l*f*.6),e.y+y*(60+l*f*.6));ctx.lineTo(e.x+x*Math.min(l,120+l*f*1.4),e.y+y*Math.min(l,120+l*f*1.4));ctx.stroke()}}ctx.restore()}
  fbAir(e.x,e.y,a,u,q.u,q.v,q.a===1?foLen(e.x,e.y,q.u,q.v,1300):0)}G3()}
