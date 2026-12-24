/* ---- the elven festival's games, tickets and buff (it2, 2026-12-24: "a": archery, a lantern hunt and a foot race) ----
   The festival itself is event 21 (more-events.js); this is what you do there. The games are your own, on your own screen: nobody else sees your
   lanterns or flags. Only your best scores are shared: WEV.fb, one [slot, score] a game (order 'ev' with f), so everyone at the festival sees who
   leads. Every score is "higher is better": archery points; lanterns * 1000 + tenths of a second left; 1e5 - tenths of a second for the race.
   A game pays FTMAX tickets at most in one festival: playing again only pays what a better result is worth more (G.evs.p, by game).
   G.fes = {t: tickets, b: your best ever by game, bf: the buff {k: which FBUF, t: seconds of play left} or null}. */
const FTMAX=10,FBT=1800,FBCOST=5,FPET=40;
const FGAME=[{n:'Archery',d:['10 arrows at moving targets.','Click where the target will be:','arrows take a moment to land.'],b:'Shoot'},
 {n:'Lantern hunt',d:['8 lanterns are hidden round the','festival. Find them in 2 minutes.','You see one when you get close.'],b:'Start the hunt'},
 {n:'Foot race',d:['Run through 8 flags in order and','back to the stall, on foot.','The faster, the more tickets.'],b:'Start the race'}];
const FBUF=[{n:'Song of learning',d:'+10% XP in every skill',k:'xp',v:.1,c:'#9fe8ff'},{n:'Song of battle',d:'+5% damage, all styles',k:'dm_all',v:.05,c:'#ff8a7a'},{n:'Song of plenty',d:'Gather 10% faster',k:'gs',v:.1,c:'#9ae06a'}];
PCOS.push({n:'Festival jester',a:'jester hat #3a9a5a',fest:1,tk:10},{n:'Festival lute',a:'lute',fest:1,tk:15},{n:'Elven circlet',a:'circlet',fest:1,tk:20});
const fesG=()=>{const f=G.fes;if(!f||!Array.isArray(f.b)||!(f.t>=0))G.fes={t:0,b:[0,0,0],bf:null};return G.fes};
const fesPaid=()=>{evMine();if(!Array.isArray(G.evs.p))G.evs.p=[0,0,0];return G.evs.p}; /* tickets had from each game this festival */
/* what the buff gives (phEff adds it to the potions') */
function fesV(f){const b=G.fes&&G.fes.bf,B=b&&b.t>0&&FBUF[b.k];return B&&B.k===f?B.v:0}
const gSpd=()=>1+phEff('gs'); /* how much faster you chop, mine, fish, pan and pick */
const fesShow=(g,v)=>!v?'-':g===0?v+' points':g===1?Math.floor(v/1000)+' of 8'+(v>=8000?', '+((v%1000)/10).toFixed(0)+' s left':''):((1e5-v)/10).toFixed(1)+' s';
/* a game is over: tickets, your best, and the festival's best */
function fesScore(g,v,tk){const p=fesPaid(),f=fesG(),n=Math.max(0,Math.min(FTMAX,tk)-p[g]);p[g]+=n;f.t+=n;const best=v>(f.b[g]||0);if(best)f.b[g]=v;
 if(v>0){const o={k:'ev',f:g,v};if(ONLINE)order(o);else fesOrder(P,o)} /* (alone, nothing moves while the stall is open) */sfx(n?'win':'click');note(FGAME[g].n+': '+fesShow(g,v)+(best&&v?', your best ever!':'.')+(n?' +'+n+' ticket'+(n>1?'s':'')+'.':p[g]>=FTMAX?' You have won all its tickets this time.':' Beat your best to win more tickets.'),5);save()}
/* the order: a score in the shared world (evHit; every computer) */
function fesOrder(p,o){if(WEV.k!==evFest||!isI(o.f,0,2)||!isI(o.v,1,1e5))return;const L=WEV.fb||(WEV.fb=[null,null,null]);if(L[o.f]&&L[o.f][1]>=o.v)return;const had=L[o.f];L[o.f]=[p.slot,o.v];
 if(ONLINE&&!PRED&&!quiet&&p!==P&&P&&evDist(P,evSite())<EVNEAR)note(pn(p)+(had?' takes the lead in the ':' leads the ')+FGAME[o.f].n.toLowerCase()+': '+fesShow(o.f,o.v)+'!',4)}
const fesGone=slot=>{if(WEV.fb)WEV.fb=WEV.fb.map(q=>q&&q[0]===slot?null:q)};
const fesClean=q=>q===undefined||q===null?null:Array.isArray(q)&&q.length===3&&q.every(e=>e===null||Array.isArray(e)&&e.length===2&&isI(e[0],0,63)&&isI(e[1],1,1e5))?q.map(e=>e&&[e[0],e[1]]):undefined; /* undefined = bad */
/* ---- where you can walk round the festival: a grid of FGS px cells, and the seconds it takes a plain walker from a cell to every other ---- */
const FGS=35,FGN=43; /* 43 x 43 cells, the stall in the middle one */
let FGR=null;
function fesGrid(q){if(FGR&&FGR.x===q.x&&FGR.y===q.y)return FGR;const R={x:q.x,y:q.y,ok:[],m:[]},c=(FGN-1)/2;
 for(let j=0;j<FGN;j++)for(let i=0;i<FGN;i++){const x=q.x+(i-c)*FGS,y=q.y+(j-c)*FGS,k=j*FGN+i;R.ok[k]=[[0,0],[-14,0],[14,0],[0,-14],[0,14]].every(([a,b])=>freeAt(x+a,y+b,x+a,y+b));R.m[k]=R.ok[k]?1/brushMul(x,y):9}
 R.at=k=>[q.x+(k%FGN-c)*FGS,q.y+(Math.floor(k/FGN)-c)*FGS];R.s=c*FGN+c;
 if(!R.ok[R.s]){let b=1e9;for(let k=0;k<R.ok.length;k++)if(R.ok[k]){const [x,y]=R.at(k),d=(x-q.x)*(x-q.x)+(y-q.y)*(y-q.y);if(d<b){b=d;R.s=k}}}
 return FGR=R}
function fesDist(R,s){const D=R.ok.map(()=>1e9),Q=[s];D[s]=0;for(let h=0;h<Q.length;h++){const k=Q[h],i=k%FGN,j=Math.floor(k/FGN);
  for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){if(!a&&!b)continue;const u=i+a,v=j+b,n=v*FGN+u;if(u<0||v<0||u>=FGN||v>=FGN||!R.ok[n]||a&&b&&(!R.ok[j*FGN+u]||!R.ok[v*FGN+i]))continue;
   const d=D[k]+FGS*(a&&b?1.4142:1)*(R.m[k]+R.m[n])/2/155;if(d<D[n]-1e-6){D[n]=d;Q.push(n)}}}return D}
const fesRnd=(n,i)=>ART.hash(WEV.n*31+n*7+i,WEV.s*17+i*3,57);
/* 8 lanterns: anywhere you can walk to, 210 px or more from the stall and from each other */
function fesLanterns(q,n){const R=fesGrid(q),D=fesDist(R,R.s),C=[];for(let k=0;k<D.length;k++)if(D[k]<12){const [x,y]=R.at(k);if(Math.hypot(x-q.x,y-q.y)>210)C.push([x,y])}
 const L=[];for(const gap of[210,150,90,0])for(let i=0;i<400&&L.length<8&&C.length;i++){const c=C[Math.floor(fesRnd(n,i+gap)*C.length)%C.length];if(L.every(l=>Math.hypot(l[0]-c[0],l[1]-c[1])>gap&&l!==c))L.push(c)}return L}
/* the race: 8 flags in a ring round the stall and back; par = what a plain walker needs. The same course all festival, so times compare */
let FRC=null;
function fesCourse(q){if(FRC&&FRC.x===q.x&&FRC.y===q.y)return FRC;const R=fesGrid(q),D=fesDist(R,R.s),L=[],K=[];
 for(let i=0;i<8;i++){const a=i*Math.PI/4+.4,X=q.x+Math.cos(a)*430,Y=q.y+Math.sin(a)*430;let b=1e18,w=-1;for(let k=0;k<D.length;k++)if(D[k]<20&&!K.includes(k)){const [x,y]=R.at(k),d=(x-X)*(x-X)+(y-Y)*(y-Y);if(d<b){b=d;w=k}}K.push(w);L.push(R.at(w))}
 K.push(R.s);L.push(R.at(R.s));let par=0,s=R.s;for(const k of K){par+=fesDist(R,s)[k];s=k}
 return FRC={x:q.x,y:q.y,L,par}}
const fesRaceT=(t,par)=>Math.max(2,FTMAX-Math.max(0,Math.ceil((t/par-1)/.06)));
/* ---- the hunt and the race while they are on ---- */
let FEG=null,FENQ=0; /* {g: 1 or 2, t: seconds, L: the spots, got: which lanterns / i: the next flag} */
function fesStart(g){const q=evSite();if(WEV.k!==evFest||!q)return;if(P.rd)return note('Get off your horse first.',2.5);
 if(WEV.t<(g===1?125:60))return note('The festival is nearly over: there is no time for that.',3);
 FEG=g===1?{g,t:0,L:fesLanterns(q,++FENQ),got:[]}:{g,t:0,L:fesCourse(q).L,par:fesCourse(q).par,i:0};
 toTown();sfx('boss');note(g===1?'Find the 8 lanterns! The hint at the top tells you if you are getting warmer.':'Go! Run through the glowing flag.',4)}
function fesEnd(why){const F=FEG;FEG=null;if(why)note(why,3.5);if(F.g===1){const n=F.got.length;fesScore(1,n*1000+Math.round(cl(120-F.t,0,99)*10)*(n===8?1:0),n+(n===8?2:0))}}
function fesUpdate(dt){const f=G&&G.fes;if(f&&f.bf&&state!=='title'&&state!=='make'&&state!=='lobby'){f.bf.t-=dt;if(!(f.bf.t>0)||!FBUF[f.bf.k]){const B=FBUF[f.bf.k];f.bf=null;fixHp();save();if(B)note('The '+B.n.toLowerCase()+' fades.',3)}else{FEB-=dt;if(FEB<=0){FEB=20;save()}}}
 if(!FEG||!P)return;const F=FEG,q=evSite(),w=evW(P);F.t+=dt;
 if(WEV.k!==evFest||!q||state!=='town'&&state!=='shop')return fesEnd('The game is over: the festival has ended.');
 if(!w||evDist(P,q)>1500)return fesEnd('You left the festival, so the game is over.');
 if(P.rd||devFly(P)){FEG=null;return note('On foot, please! The game is over.',3)}
 const at=([x,y],r)=>(w[0]-x)*(w[0]-x)+(w[1]-y)*(w[1]-y)<r*r;
 if(F.g===1){F.L.forEach((l,i)=>{if(!F.got.includes(i)&&at(l,42)){F.got.push(i);sfx('coin');burst(P.x,P.y-30,14,['#ffd860','#ffb040','#ffffff'],110,.6,60);splat(P.x,P.y-54,F.got.length+' of 8','#ffd860')}});if(F.got.length===8||F.t>=120)fesEnd()}
 else if(at(F.L[F.i],46)){F.i++;sfx('coin');if(F.i===F.L.length){FEG=null;const t=Math.max(1,Math.round(F.t*10));fesScore(2,Math.max(1,1e5-t),fesRaceT(t/10,F.par))}}
 else if(F.t>240)fesEnd('The race is over: that took too long.')}
let FEB=20;
/* the lanterns close enough to see, and the next flag: trees in front of them fade (evHides) */
function fesSeen(){const F=FEG,w=F&&evW(P);return !w?[]:F.g===2?F.L.slice(F.i,F.i+1):F.L.filter((l,i)=>!F.got.includes(i)&&Math.hypot(l[0]-w[0],l[1]-w[1])<240)}
/* the lanterns you are close to, and the flags */
function fesDraw(){const F=FEG;if(!F||!P)return;const w=evW(P);if(!w)return;
 const now=performance.now()/1000;
 if(F.g===1)F.L.forEach(([x,y],i)=>{const d=Math.hypot(x-w[0],y-w[1]);if(F.got.includes(i)||d>240)return;evUp(x,y,6,()=>{ctx.save();ctx.globalAlpha=cl((240-d)/90,.15,1);litHere(x,y,16,110,'255,210,120');m3('evm:hlan',()=>[].concat(lat3(0,3,0,5,7,8,8,'#ffb040',{e:1}),lat3(0,11,0,7,3,8,8,'#ffd070',{e:1}),lat3(0,0,0,4,5,3,8,'#7a5230'),lat3(0,19,0,4,2,3,8,'#7a5230')),x,y,CAMYAW,8,false);ctx.restore()})});
 else F.L.forEach(([x,y],i)=>{if(i<F.i||i>F.i+1)return;const on=i===F.i,wv=on?Math.floor(now*5)%4:0;evUp(x,y,8,()=>{if(on)litHere(x,y,24,170,'255,220,110');m3('evm:flag'+(on?1:0)+wv,()=>[].concat(lat3(0,0,0,1.2,1.2,46,6,'#e8d8b0'),[0,1,2,3].map(j=>box3(1+j*6,34+Math.sin(j+wv*1.57)*1.2,-.5,7+j*6,45+Math.sin(j+wv*1.57)*1.2,.5,on?(j%2?'#ffd040':'#ff7a40'):(j%2?'#a8a8a0':'#888880'),{e:on?1:0})).flat()),x,y,CAMYAW,8,false)})})}
/* the time, how you're doing, and an arrow to the next flag */
function fesHud(){const F=FEG;if(!F||!P)return;const w=evW(P);if(!w)return;let s;
 if(F.g===1){let b=1e9;F.L.forEach((l,i)=>{if(!F.got.includes(i))b=Math.min(b,Math.hypot(l[0]-w[0],l[1]-w[1]))});const h=b<240?['very close','#ff6a3a']:b<340?['hot','#ff9a4a']:b<480?['warm','#ffd860']:['cold','#8ac8ff'];
  s='Lanterns '+F.got.length+' of 8   '+Math.max(0,Math.ceil(120-F.t))+' s   ';const W_=(s.length+h[0].length)*7.4+24;ctx.fillStyle='rgba(20,14,6,.85)';ctx.fillRect(W/2-W_/2,102,W_,22);tx(s,W/2-W_/2+12,117,'#ffe8a8',12);tx(h[0],W/2+W_/2-12,117,h[1],12,'right');return}
 s=(F.i<8?'Flag '+(F.i+1)+' of 8':'Back to the stall!')+'   '+F.t.toFixed(1)+' s   now worth '+fesRaceT(Math.max(F.t,.1),F.par)+' tickets';const W_=s.length*7.4+24;ctx.fillStyle='rgba(20,14,6,.85)';ctx.fillRect(W/2-W_/2,102,W_,22);tx(s,W/2,117,'#ffe8a8',12,'center');
 const [x,y]=F.L[F.i],dx=x-w[0],dy=y-w[1];if(dx*dx+dy*dy<90*90)return;const a=Math.atan2(GT[1]*dx+GT[3]*dy,GT[0]*dx+GT[2]*dy);
 ctx.save();ctx.translate(W/2,148);ctx.rotate(a);ctx.fillStyle='#1a120a';ctx.beginPath();ctx.moveTo(19,0);ctx.lineTo(-10,-13);ctx.lineTo(-4,0);ctx.lineTo(-10,13);ctx.fill();ctx.fillStyle='#ffd040';ctx.beginPath();ctx.moveTo(15,0);ctx.lineTo(-7,-9);ctx.lineTo(-2,0);ctx.lineTo(-7,9);ctx.fill();ctx.restore()}
/* the buff's icon, after the potions' */
const fesNote=(c,x,y)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x-4,y+6,4,3,-.3,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(x+5,y+4,4,3,-.3,0,7);ctx.fill();ctx.fillRect(x-1.5,y-8,2,14);ctx.fillRect(x+7.5,y-10,2,14);ctx.beginPath();ctx.moveTo(x-1.5,y-8);ctx.lineTo(x+9.5,y-11);ctx.lineTo(x+9.5,y-7);ctx.lineTo(x-1.5,y-4);ctx.fill()};
function fesBuffHud(){const b=G&&G.fes&&G.fes.bf,B=b&&FBUF[b.k];if(!B||!P)return;const x=258+G.ph.bf.length*30,y=56;inset(x,y,26,26);fesNote(B.c,x+11,y+13);
 ctx.strokeStyle='#ffd860';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+1,y+27);ctx.lineTo(x+1+24*b.t/FBT,y+27);ctx.stroke();tx(b.t>=60?Math.ceil(b.t/60)+'m':Math.ceil(b.t)+'s',x+13,y+38,'#e8dcc0',8,'center');if(inR(x,y,26,30))tip=[B.n,B.d,fmtT(b.t)+' left']}
/* ---- the archery range, on the stall's screen ---- */
let FAR=null; /* {n: arrows left, s: points, a: the arrow in the air {x, y, at}, h: where the last ones struck, w: when to stop} */
const FAX=100,FAY=128,FAW=600,FAH=300,FAT=.42,FROW=[{y:64,r:19,A:240,w:1.5,p:0},{y:132,r:24,A:215,w:1.1,p:2.1},{y:206,r:30,A:190,w:.8,p:4}];
const faAt=(i,t)=>[FAX+FAW/2+Math.sin(t*FROW[i].w+FROW[i].p)*FROW[i].A,FAY+FROW[i].y];
/* the points for an arrow landing at (x, y) at time t: 10 in the middle, 7, 4, or 0 */
function faHit(x,y,t){for(let i=0;i<3;i++){const [u,v]=faAt(i,t),d=Math.hypot(x-u,y-v)/FROW[i].r;if(d<=1)return{i,p:d<.36?10:d<.7?7:4,dx:x-u,dy:y-v}}return null}
const faTk=s=>Math.min(FTMAX,Math.round(s/8));
function shopArchery(){const t=performance.now()/1000,R=FAR;card(FAX-12,FAY-40,FAW+24,FAH+52);tx('Arrows: '+R.n,FAX,FAY-14,'#ffe8a8',13);tx('Points: '+R.s,FAX+FAW/2,FAY-14,'#ffd860',14,'center');tx('Worth '+faTk(R.s)+' tickets',FAX+FAW,FAY-14,'#9d9',13,'right');
 ctx.save();ctx.beginPath();ctx.rect(FAX,FAY,FAW,FAH);ctx.clip();const g=ctx.createLinearGradient(0,FAY,0,FAY+FAH);g.addColorStop(0,'#1e3a34');g.addColorStop(.55,'#2e5a3a');g.addColorStop(1,'#4a7a3a');ctx.fillStyle=g;ctx.fillRect(FAX,FAY,FAW,FAH);
 for(let i=0;i<9;i++){const x=FAX+i*76-10;ctx.fillStyle='#16302a';ctx.fillRect(x+18,FAY,14,40);ctx.beginPath();ctx.ellipse(x+25,FAY+6,40,26,0,0,7);ctx.fill();ctx.fillStyle=['#ffb040','#ff80a0','#90e0ff'][i%3];ctx.fillRect(x+56,FAY+22+i%2*6,7,9)}
 FROW.forEach((r,i)=>{ctx.fillStyle='#3a2a1a';ctx.fillRect(FAX,FAY+r.y+r.r+3,FAW,5);const [x,y]=faAt(i,t);ctx.fillStyle='#5a4028';ctx.fillRect(x-2,y,4,r.r+6);[['#e8dcc0',1],['#3a7ac0',.7],['#d03a2a',.36]].forEach(([c,k])=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r.r*k,0,7);ctx.fill();ctx.strokeStyle='#1a120a';ctx.lineWidth=1.5;ctx.stroke()});
  for(const h of R.h)if(h.i===i){ctx.fillStyle='#e8d8a0';ctx.fillRect(x+h.dx-1.5,y+h.dy-1.5,3,3);ctx.fillStyle='#c03030';ctx.fillRect(x+h.dx-1,y+h.dy-7,2,5)}});
 if(R.a){const k=1-(R.a.at-t)/FAT;if(k>=1){const h=faHit(R.a.x,R.a.y,R.a.at);if(h){R.s+=h.p;R.h.push(h);sfx('hit',50)}R.f={x:R.a.x,y:R.a.y,t:t+.8,m:h?'+'+h.p:'Miss',c:h?h.p===10?'#ffd040':'#ffffff':'#b0a898'};R.a=null;if(R.n<=0)R.w=t+1.1}
  else{const x0=FAX+FAW/2,y0=FAY+FAH,x=x0+(R.a.x-x0)*k,y=y0+(R.a.y-y0)*k-Math.sin(k*Math.PI)*24,an=Math.atan2(R.a.y-y0-Math.cos(k*Math.PI)*24*Math.PI,R.a.x-x0),L=26*(1-k*.6);ctx.save();ctx.translate(x,y);ctx.rotate(an);ctx.fillStyle='#c8a060';ctx.fillRect(-L,-1.2,L,2.4);ctx.fillStyle='#e8eef4';ctx.fillRect(-2,-2.4,6,4.8);ctx.fillStyle='#c03030';ctx.fillRect(-L,-3,6,6);ctx.restore()}}
 if(R.f&&t<R.f.t)tx(R.f.m,R.f.x,R.f.y-14-(R.f.t>t?(.8-(R.f.t-t))*22:0),R.f.c,15,'center');
 if(R.n>0&&inR(FAX,FAY,FAW,FAH)){ctx.strokeStyle='#ffffff';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(mx,my,7,0,7);ctx.moveTo(mx-12,my);ctx.lineTo(mx+12,my);ctx.moveTo(mx,my-12);ctx.lineTo(mx,my+12);ctx.stroke()}
 ctx.restore();
 BT.push({x:FAX,y:FAY,w:FAW,h:FAH,fn:()=>{const R=FAR;if(!R||R.a||R.n<=0)return;R.n--;R.a={x:mx,y:my,at:performance.now()/1000+FAT};sfx('swing')}});
 if(R.w&&t>R.w){FAR=null;fesScore(0,R.s,faTk(R.s))}}
/* ---- the stall ---- */
let FTAB=0;
function fesBuy(tk){const f=fesG();if(f.t<tk){note('You need '+tk+' tickets for that. Win them in the games.',3);return false}f.t-=tk;sfx('coin');return true}
function fesBuff(k){const f=fesG();if(f.bf&&f.bf.k===k&&f.bf.t>FBT-60)return note('That song is still fresh in your ears.',2.5);if(!fesBuy(FBCOST))return;const o=f.bf&&f.bf.k!==k?FBUF[f.bf.k]:null;f.bf={k,t:FBT};fixHp();note('The '+FBUF[k].n.toLowerCase()+': '+FBUF[k].d.toLowerCase()+' for 30 minutes of play.'+(o?' It takes the place of the '+o.n.toLowerCase()+'.':''),5);save()}
const fesPet=()=>PETS.findIndex(q=>q.t==='@fest');
function fesPetBuy(){const id='e:'+fesPet();if(owned(id)||(G.pet===fesPet())||G.pets.includes(id))return note('You already have a festival fawn.',3);if(!fesBuy(FPET))return;const ok=giveItem(id);note(ok?'A festival fawn! Click it in your bag and it follows you.':'Your bag is full: Captain Garrick has your festival fawn.',5);rareLog('You got a pet: '+PETS[fesPet()].n+'!',id);save()}
function shopFest(){if(WEV.k!==evFest){FAR=null;return tx('The festival is over. See you next time!',W/2,200,'#ffe8a8',14,'center')}
 if(FAR)return shopArchery();const f=fesG(),b=evMine(),paid=fesPaid(),x=12;
 ['Games','Prizes'].forEach((n,i)=>btn(x+i*112,86,106,28,n,()=>{FTAB=i;SHS.y=0},FTAB===i?'#6a5a20':null));tx('Your tickets: '+f.t,W/2+60,105,'#ffd860',15,'center');tx('Ends in '+Math.max(1,Math.ceil(WEV.t/60))+' min',W-16,105,'#9d9',11,'right');
 if(FTAB===0){FGAME.forEach((q,g)=>{const cx=x+g*262,cy=124,w=252,L=WEV.fb&&WEV.fb[g],who=L&&PL[L[0]];card(cx,cy,w,266);tx(q.n,cx+w/2,cy+28,'#ffd860',15,'center');q.d.forEach((l,i)=>txFit(l,cx+w/2,cy+54+i*17,'#e8dcc0',11,'center',w-16));
   tx('Tickets won: '+paid[g]+' of '+FTMAX,cx+w/2,cy+126,paid[g]>=FTMAX?'#9d9':'#ffe8a8',12,'center');inset(cx+12,cy+140,w-24,62);tx('Best here',cx+20,cy+158,'#bbb',10);txFit(L?fesShow(g,L[1]):'nobody yet',cx+w-20,cy+158,'#fff',11,'right',w-110);if(L&&who)txFit(who===P?'by you':'by '+pn(who),cx+w-20,cy+173,'#9fe8ff',10,'right',w-60);
   tx('Your best ever',cx+20,cy+193,'#bbb',10);txFit(fesShow(g,f.b[g]),cx+w-20,cy+193,'#fff',11,'right',w-130);
   btn(cx+36,cy+214,w-72,36,q.b,()=>{if(g)return fesStart(g);if(WEV.t<30)return note('The festival is nearly over: there is no time for that.',3);FAR={n:10,s:0,a:null,h:[],w:0,f:null};sfx('click')},'#3a6a30')});
  card(x+188,402,400,70);tx('The feast table: help yourself',W/2,422,'#ffe8a8',12,'center');btn(W/2-120,430,240,32,b.includes('f')?'You have had your share':'Take 5 swordfish, free',()=>{if(b.includes('f'))return;let n=0;for(let i=0;i<5;i++)if(invAdd('f:sword'))n++;if(!n)return note('Your inventory is full!',2);b.push('f');sfx('coin');save()},'#3a6a30',b.includes('f'));return}
 cosFest().forEach((i,k)=>{const c=PCOS[i],cx=x+(k%4)*196,cy=122+(k>>2)*98,w=188,can=c.tk?f.t>=c.tk:cash()>=c.fest;card(cx,cy,w,92,cosOn(i));txFit(c.n,cx+w/2,cy+22,'#fff',12,'center',w-12);tx(cosOwn(i)?(cosOn(i)?'Wearing':'Yours'):c.tk?c.tk+' tickets':c.fest.toLocaleString()+' coins',cx+w/2,cy+42,cosOwn(i)?'#9d9':c.tk?'#9fe8ff':'#e8c020',11,'center');
  if(!cosOwn(i))btn(cx+34,cy+54,120,28,'Buy',()=>{if(cosOwn(i))return;if(c.tk){if(!fesBuy(c.tk))return}else{if(cash()<c.fest)return;spend(c.fest);sfx('coin')}(G.cos=G.cos||[]).push(i);cosWear(i);note(c.n+': yours! Dorrin in the quarry can help you change it later.',4)},'#6a5a20',!can);else btn(cx+34,cy+54,120,28,cosOn(i)?'Take off':'Wear',()=>cosOn(i)?cosOff(i):cosWear(i))});
 {const cx=x+3*196,cy=220,id='e:'+fesPet(),has=G.pet===fesPet()||owned(id)||G.pets.includes(id);card(cx,cy,188,92,has);drawIcon(id,cx+8,cy+8,38);txFit(PETS[fesPet()].n,cx+52,cy+22,'#fff',12,'left',130);tx(has?'Yours':FPET+' tickets',cx+52,cy+40,has?'#9d9':'#9fe8ff',11);btn(cx+34,cy+54,120,28,has?'You have it':'Buy',fesPetBuy,'#6a5a20',has||f.t<FPET);if(inR(cx,cy,188,50))tip=[PETS[fesPet()].n,PETS[fesPet()].d,'Follows you and fights by your side']}
 card(x,320,776,152);tx('The elven singers: one song at a time, for 30 minutes of play',W/2,342,'#ffe8a8',13,'center');
 FBUF.forEach((B,k)=>{const cx=x+14+k*254,on=f.bf&&f.bf.k===k;card(cx,352,240,108,on);fesNote(B.c,cx+24,374);tx(B.n,cx+44,374,'#fff',12);tx(B.d,cx+44,391,B.c,11);tx(on?fmtT(f.bf.t)+' left':FBCOST+' tickets',cx+120,411,on?'#9d9':'#9fe8ff',11,'center');btn(cx+50,420,140,30,on?'Start it again':'Listen',()=>fesBuff(k),'#3a5a6a',f.t<FBCOST)})}
