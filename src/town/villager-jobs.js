/* ---- villager jobs (the owner, 2026-12-12): what a villager does at their spot (move: stand, job) or at a point on their
   path ([x, y, job, seconds]) instead of standing idle. t: what they work at, the nearest within reach (none: they face you).
   m: sw swings a tool (chips fly at each hit), swp sweeps, saw goes to and fro, fish casts a line, bend stoops over the ground, train practises blows.
   For show only, like all villager walking (Math.random is fine here) ---- */
const JOBS={chop:{n:'Chop wood',wp:'axe',m:'sw',t:'tree',fx:['#c8a070','#8a6038','#e8d0a0']},
 mine:{n:'Mine rocks',wp:'pick',m:'sw',t:'rock',fx:['#9a9a9a','#6a6a6a','#c8c8c8']},
 fish:{n:'Fish',wp:'rod',m:'fish',t:'water'},
 smith:{n:'Hammer at the anvil',wp:'hammer',m:'sw',t:'anvil',r:1.5,fx:['#ffd060','#ff8020','#fff0a0']},
 dig:{n:'Dig',wp:'shovel',m:'sw',r:.8,fx:['#7a5a34','#5a3e22','#9a7a4a']},
 hoe:{n:'Hoe the ground',wp:'hoe',m:'sw',r:.8,fx:['#7a5a34','#5a3e22']},
 reap:{n:'Cut crops',wp:'sickle',m:'swp',fx:['#d8c060','#a8c050']},
 rake:{n:'Rake',wp:'rake',m:'swp',fx:['#7a9a40','#a08040']},
 sweep:{n:'Sweep',wp:'broom',m:'swp',fx:['#c8b898','#a89878']},
 saw:{n:'Saw wood',wp:'saw',m:'saw',fx:['#e8d0a0','#c8a070']},
 stir:{n:'Stir a pot',wp:'ladle',m:'saw'},
 gather:{n:'Pick things up',m:'bend'},
 coins:{n:'Count coins',m:'bend',t:'coins'},
 train:{n:'Practise with their weapon',m:'train'}}; /* their own weapon's move (weapon-moves.js), or their fists */
const JREACH={tree:[50,64],rock:[50,64],water:[80,160],anvil:[56,72],coins:[18,24]},JSTAND={tree:24,rock:26,water:34,anvil:28,coins:12}; /* [guess, work] reach; how far from it they stand */
function jobThings(z,t){if(t==='tree')return (CHOPT[z]||[]).map(q=>({x:q.x,y:q.y+26}));if(t==='rock')return (ROCKS[z]||[]).map(q=>({x:q.x,y:q.y+16})); /* their foot, as nearTree / nearRock see it */if(t==='water')return FSPOT.filter(f=>f.z===z);
 if(t==='anvil')return z===14?[{x:ANVIL.x,y:ANVIL.y+22}]:[];if(t==='coins')return z===CPZ?CPILE.map(c=>({x:c[0],y:c[1],c})):[];return []}
/* the nearest thing a job works at, from a spot on the ground (x, gy) */
function jobAt(z,x,gy,k,far){const t=JOBS[k]&&JOBS[k].t;if(!t)return null;let b=null,bd=JREACH[t][far?1:0];for(const q of jobThings(z,t)){const d=Math.hypot(q.x-x,q.y-gy);if(d<bd){bd=d;b=q}}return b}
/* the editor: what's by a clicked spot, and a free place to stand beside it, on the side it was clicked from */
function jobGuess(z,x,y){const gy=y+10;let b=null,br=1;for(const k of ['coins','smith','mine','chop','fish']){const t=JOBS[k].t,R=JREACH[t][0];for(const q of jobThings(z,t)){const r=Math.hypot(q.x-x,q.y-gy)/R;if(r<br){br=r;b={k,q}}}}
 if(!b)return null;const R=JSTAND[JOBS[b.k].t],a0=Math.atan2(gy-b.q.y,x-b.q.x)||Math.PI/2,o=WO[z];
 for(let i=0;i<16;i++){const a=a0+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/8,px=b.q.x+Math.cos(a)*R,py=b.q.y+Math.sin(a)*R-10;
  if(!o||freeAt(o[0]+px,o[1]+py,o[0]+px,o[1]+py)&&zAt(o[0]+px,o[1]+py)===z)return {k:b.k,x:px,y:py}}return null}
/* the job a villager is doing now: at a path point until its time is up, or the standing job from their file */
function npcJob(n){if(n.jb&&performance.now()<n.jb.until)return n.jb.k;const M=NPCMOVE[n.id];return M&&M.type==='stand'&&JOBS[M.job]?M.job:null}
function jobPose(n,k){const J=JOBS[k],now=performance.now()/1000,sd=n.jsd||(n.jsd=Math.random()*9),z=n.z||0;
 if(!n.jt||n.jt.k!==k||n.jt.x!==n.x||n.jt.y!==n.y)n.jt={k,x:n.x,y:n.y,t:jobAt(P?P.zn:z,n.x,n.y+10,k,1)};const t=n.jt.t,a=t?Math.atan2(t.y-n.y-10,t.x-n.x):Math.PI/2;
 const per=(J.m==='sw'?1.1:J.m==='bend'?2.4:J.m==='fish'?9:1.4)/(J.r||1),q=(now/per+sd)%1,lq=n.jq==null?q:n.jq;n.jq=q;
 if(J.m==='train'){const L=now/.95+sd;return {a,fr:8,tr:[Math.floor(L),L%1]}}
 const hit=x=>lq<x&&q>=x||lq>q&&(q>=x||lq<x),fx=(x,y,c,s)=>{if(J.fx)burst(x,y,c,J.fx,s,.4,200)},close=P&&Math.hypot(P.x-n.x,P.y-n.y)<130;
 const fwd=[n.x+Math.cos(a)*(t?Math.min(26,Math.hypot(t.x-n.x,t.y-n.y-10)):18),n.y+10+Math.sin(a)*(t?Math.min(26,Math.hypot(t.x-n.x,t.y-n.y-10)):18)];
 if(J.m==='bend'){if(t&&t.c){n.cnt=t.c;n.cntT=performance.now()+300}if(close&&k==='coins'&&hit(.05))sfx('coin');return {a,fr:q<.7?10:8}}
 if(J.m==='fish'){const c=q>.9&&q<.95;if(hit(.9)&&t)burst(n.x+Math.cos(a)*76,n.y+10+Math.sin(a)*76,4,['#bfe8ff','#ffffff'],40,.4,120);return {a,fr:8,wp:'rod',ra:0,jq:rodQ(c?-2.6:-.5),line:{x:n.x+Math.cos(a)*76,y:n.y+10+Math.sin(a)*76},bite:q>.85&&q<.9}} /* the float lands out past the spot, beyond the rod's tip */
 const qq=Math.floor(q*8)/8;let ra;
 if(J.m==='sw'){ra=qq<.75?-.4-qq/.75*2.4:-2.8+(qq-.75)/.25*2;if(hit(.75)){fx(fwd[0],fwd[1]-(k==='chop'?6:0),k==='smith'?6:5,k==='smith'?90:70);if(close&&k!=='dig'&&k!=='hoe')sfx('hit',60)}}
 else if(J.m==='swp'){ra=-.9+.45*Math.sin(qq*Math.PI*2);if(hit(.25))fx(fwd[0],fwd[1],3,40)}
 else{ra=-1.1+.3*Math.sin(qq*Math.PI*2);if(hit(.5))fx(fwd[0],fwd[1]-8,2,30)}
 return TLM[J.wp]?{a,fr:8,wp:J.wp,ra:0,jq:Math.floor(q*TLN)%TLN}:{a,fr:8,wp:J.wp,ra:Math.round(ra*10)/10}}
/* a villager's fishing line, from the rod's tip to the float (as fishLine3 does for you) */
function npcLine(x,y,f,bite){const dx=f.x-x,dy=f.y-y,d=Math.hypot(dx,dy)||1,u=dx/d,v=dy/d,RT=RODTIP;U3(x+u*RT[0],y+v*RT[0]);const a=ctx.getTransform().transformPoint({x:x+u*RT[0],y:y+v*RT[0]-RT[1]});G3();
 const bob=bite?Math.sin(performance.now()/40)*2:Math.sin(performance.now()/300)*1.2,b=ctx.getTransform().transformPoint({x:f.x,y:f.y+bob});
 ctx.save();ctx.rawST(1,0,0,1,0,0);ctx.strokeStyle='rgba(240,240,240,.85)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo((a.x+b.x)/2,Math.max(a.y,b.y)+6,b.x,b.y);ctx.stroke();
 ctx.fillStyle='#e04040';ctx.beginPath();ctx.arc(b.x,b.y-2,3,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(b.x-1,b.y-7,2,3);ctx.restore()}
function drawBankSq(){bkStep();
 ctx.drawImage(bgz(KBG,7),0,0);drawFelled(7);drawGsp(7);;const t=performance.now()/1000;if(V3W)bank3();else for(const [x,y] of KLAMP)flame(x,y-36,t,.7);
 const nr=near(),all=NPCS.filter(n=>n.z===7&&ibSee(7,n.x,n.y)).map(n=>({y:n.y,f:()=>drawNpc(n,n===nr)}));for(const c of CPILE)all.push({y:c[1],f:()=>drawCoins(c)});CSPOD.forEach((q,i)=>all.push({y:q[1],f:()=>drawCsPod(i)}));
 if(ONLINE){for(const p of PL)if(inTown(p)&&p.zn===7&&ibSee(7,p.x,p.y)){all.push({y:p.y,f:()=>{drawPlayer(p,true);if(p.busy&&p!==P)tx('...',p.x,p.y-46,'#fff',14,'center')}});if(!p.busy)petFollow(p,all)}}
 else if(P.zn===DZ){all.push({y:P.y,f:()=>drawPlayer(P,true)});petFollow(P,all)}
 all.sort((a,b)=>a.y-b.y).forEach(o=>o.f());if(!nr)drawChop();
 zt(()=>tx(nr?'[E] or click: talk to '+nr.n+' ('+nr.r+')':'Town is back east. The quarry is south.',W/2,H-16,'#ff0',13,'center'));
}
