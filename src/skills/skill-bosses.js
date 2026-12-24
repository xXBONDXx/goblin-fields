/* ---- the mining and smithing bosses (it2, 2026-12-22, item 13 of the #suggestions list: "mining and smithing bosses, like the fishing boss").
   Built like the Tidemaw (world/hunting.js): they rise when someone is in their zone, never hurt you, and have a time limit; a team shares their
   health (+75% per extra player) and has 30 s less each (never under 3 minutes).
   0 The Stoneheart, in its hall off level 1 of the mine (it2, 2026-12-23; world/stone-hall.js; it was in the quarry): mine it with your pickaxe (E). A blow does more with a better pick and a higher Mining level.
   1 The Iron Colossus, on the forge's round floor: hammer bars into it (E, a hammer and bars in your bag). Each blow uses your best bar you can work.
   SKB = their state, part of the online world (saveWorld, loadWorld, the run-ahead's copy, netBuild); a blow is the order 'sb' {b, d}.
   A win pays every player there: coins, 1,500 XP in the skill, ore (Stoneheart) or bars back (Colossus), and 1 in SKBPET a pet, sure on the SKBSURE'th win */
const SKBD=[{n:'THE STONEHEART',nm:'The Stoneheart',z:SKZ,x:360,y:290,sk:'mine',pet:'@stone',hint:'mine it with your pickaxe'},
 {n:'THE IRON COLOSSUS',nm:'The Iron Colossus',z:14,x:400,y:432,sk:'smith',pet:'@anvil',hint:'hammer bars into it'}];
const SKBHP=1200,SKBR=120,SKBDMX=80,SKBPET=40,SKBSURE=80;
const newSkb=()=>SKBD.map(()=>({on:0,hp:0,max:0,t:0,cd:3,k:0}));
let SKB=newSkb(),SKBP=null,SKBFL=[0,0],SKBLB='bronze'; /* SKBLB: the last bar you hammered in (what a win gives back) */
/* the shared world: rise, run out of time, rest */
function skbStep(dt){SKBD.forEach((D,i)=>{const S=SKB[i],n=PL.filter(p=>inTown(p)&&p.zn===D.z).length,here=!PRED&&P&&P.zn===D.z&&state==='town';
 if(!S.on){if(!n){S.cd=Math.max(S.cd,3);return}S.cd-=dt;if(S.cd>0)return;
  S.on=1;S.k++;S.max=Math.round(SKBHP*(1+.75*(n-1)));S.hp=S.max;S.t=Math.max(180,300-30*(n-1));
  if(here){note(D.nm+' wakes! Go and '+D.hint+'.',5);sfx('boss')}return}
 if(!n){S.on=0;S.cd=3;return}
 S.t-=dt;if(S.t<=0){S.on=0;S.cd=20;if(here)note('Time is up: '+D.nm+' goes still. It will wake again soon.',5)}})}
/* a blow (an order, so every computer agrees on its health) */
function skbHit(p,o){const i=o.b,D=SKBD[i],S=SKB[i];if(!D||!inTown(p)||p.zn!==D.z||!S.on||!isI(o.d,1,SKBDMX))return;const dx=p.x-D.x,dy=p.y-D.y;if(Math.sqrt(dx*dx+dy*dy)>SKBR)return;
 S.hp-=o.d;if(!PRED&&atMe(D.z)){SKBFL[i]=.15;splat(D.x+R(-30,30),D.y-90,o.d,'#ffd860')}
 if(S.hp>0)return;S.on=0;S.hp=0;S.cd=20;
 for(const q of PL)if(inTown(q)&&q.zn===D.z&&q===P&&earn())skbWin(i);
 if(!PRED&&P&&P.zn===D.z){fireworks(D.x,D.y,D.x,D.y-80);sfx('win')}}
/* your own blows: E by a risen boss (on your own computer; each blow is sent as an order) */
const skbNear=()=>{if(state!=='town'||!P)return -1;return SKBD.findIndex(D=>P.zn===D.z&&Math.hypot(P.x-D.x,P.y-D.y)<SKBR-10)};
function skbBar(){let b=null;for(const k in BARS)if(bl('smith')>=BARS[k].lv&&G.inv.some(v=>v&&sBase(v)==='B:'+k))b=k;return b}
function skbStart(i){const D=SKBD[i];if(!SKB[i].on)return note(D.nm+' is asleep. Wait for it to wake.',2.5);CHP=MNP=FSH=CKP=PNP=null;
 if(i===0){const k=bestPick();if(k<0)return note('You need a pickaxe you can use. Dorrin sells them, in the quarry.',3);SKBP={i,w:0,iv:PICKS[k][2]*.5}}
 else{const h=hamT();if(h<0)return note('You need a hammer in your bag. Marcus sells them, here at the forge.',3);if(!skbBar())return note('You need bars to hammer into it, ones your Smithing level can work.',3);SKBP={i,w:0,iv:Math.max(.6,1.2-.1*h)}}}
function skbUpdate(dt){if(!SKBP)return;const i=SKBP.i,mv=JMV()||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright;
 if(mv||skbNear()!==i||!SKB[i].on){SKBP=null;return}SKBP.w+=dt;if(SKBP.w<SKBP.iv)return;SKBP.w=0;const D=SKBD[i],L=bl(D.sk);let d;
 if(i===0){const k=bestPick();if(k<0){SKBP=null;return}d=8+4*pkQ(k)+Math.floor(L/4);burst(D.x+R(-20,20),D.y-40,8,['#8a8a84','#6a6a64','#c8c8c0'],120,.5,160);sfx('hit',40)}
 else{const b=skbBar();if(!b){note('Out of bars you can work.',2.5);SKBP=null;return}takeId('B:'+b,1);SKBLB=b;d=8+7*Object.keys(BARS).indexOf(b)+Math.floor(L/6);burst(D.x+R(-20,20),D.y-50,10,['#ffb030','#ffe080','#fff4c0'],160,.4,200);sfx('hit',70)}
 order({k:'sb',b:i,d:Math.min(SKBDMX,Math.round(d))});save()}
function skbWin(i){const D=SKBD[i];if(!G.skbk)G.skbk=[0,0];G.skbk[i]++;const kc=G.skbk[i],c=2500+250*Math.min(20,kc);G.bank+=c;G.xp[D.sk]+=1500;lvl(D.sk);
 let m=D.nm+' is beaten! +'+c.toLocaleString()+' coins (in the bank), +1,500 '+SK[D.sk]+' XP';
 if(i===0){const ok=['copper','tin','iron','coal','gold','mithril','adamant','rune'].filter(k=>ORES[k]&&ORES[k].lv<=bl('mine')),k=ok[Math.floor(Math.random()*ok.length)]||'copper';
  for(let j=0;j<5;j++)if(!gotIt('n:'+k)){G.claim.push('n:'+k)}m+=', and 5 '+iName('n:'+k).toLowerCase()+' fell out of it'}
 else{const k=BARS[SKBLB]?SKBLB:'bronze';for(let j=0;j<3;j++)if(!gotIt('B:'+k))G.claim.push('B:'+k);m+=', and 3 '+BARS[k].n.toLowerCase()+'s came back out'}
 const pi=PETS.findIndex(q=>q.t===D.pet);if(pi>=0&&!owned('e:'+pi)&&G.pet!==pi&&(kc>=SKBSURE||Math.random()<1/SKBPET)){const id='e:'+pi;G.log[id]=1;wLoot(id);m+='. Something small follows you: a '+PETS[pi].n+'! Press E to open the box'}
 note(m+'.',7);save()}
/* drawing: the boss (asleep, a heap) and its bar at the top of the screen */
/* a skilling boss's health and time left, between your special bar and the minimap, whatever size that is (it2, 2026-12-23) */
function skbHp(n,hp,max,t,y){const bx=260,rl=SET.mm&&!(SET.mmp|0)?mmPos((MMW+4)*cl(+SET.mms||1,.6,1.6),0)[0]:W-180,bw=Math.max(160,Math.min(300,rl-bx-84)),s=Math.max(0,Math.ceil(t));
 inset(bx,y,bw,16);ctx.fillStyle='#c03a3a';ctx.fillRect(bx+1,y+1,(bw-2)*Math.max(0,hp/max),14);tx(n+'  '+Math.max(0,Math.ceil(hp))+' / '+max,bx+bw/2,y+12,'#fff',10,'center');
 inset(bx+bw+8,y-2,66,20);tx(Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),bx+bw+41,y+13,s<30?'#f88':'#ffd860',13,'center')}
function skbDraw(z,px,py){const i=SKBD.findIndex(D=>D.z===z);if(i<0)return;const D=SKBD[i],S=SKB[i],o=WO[z]||[0,0] /* a cave has its own coordinates */,wx=o[0]+D.x,wy=o[1]+D.y;if(Math.abs(wx-px)>900*VFR||Math.abs(wy-py)>900*VFR)return;
 const t=performance.now()/1000;SKBFL[i]=Math.max(0,SKBFL[i]-1/60);
 UP3.push({wx,wy,f:()=>{OX3=o[0];OY3=o[1];U3(D.x,D.y);sh3(D.x,D.y,S.on?34:26);
  if(!S.on)return m3('skbz:'+i,()=>i?skbHeap1():skbHeap0(),D.x,D.y,CAMYAW,8,false,{st:1});
  const fr=Math.floor(t*4)%8;if(i)m3('skb:'+i+':'+fr,po=>hum3(SKB3C,po),D.x,D.y,yaw3(0,1),fr,SKBFL[i]>0,{sc:2.3});else m3('skb:0:'+fr,()=>stoneh3(fr),D.x,D.y,yaw3(0,1),8,SKBFL[i]>0,{sc:2.4})}});
 if(P&&P.zn===z&&S.on)UIQ.push(()=>{ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);skbHp(D.n,S.hp,S.max,S.t,46);
  if(skbNear()===i&&!SKBP)tx('[E] '+D.hint,W/2,80,'#ffe080',12,'center');ctx.restore()})}
/* the Stoneheart (it2, 2026-12-23): a giant of heaped boulders with a glowing heart, veins of ore, crystals on its back and moss on its shoulders.
   crag3 = a boulder: a ball with its corners pushed in and out, always the same way for the same boulder */
const crag3=(x,y,z,r,c,o)=>sph3(x,y,z,r,c,{n:7,m:5,...o}).map(f=>({...f,p:f.p.map(q=>{const a=q[0]-x,b=q[1]-y,d=q[2]-z,h=Math.sin(Math.round(a*9)*1.7+Math.round(b*9)*2.9+Math.round(d*9)*4.3+x*3.1+y*1.3)*43758.5,k=.86+.24*(h-Math.floor(h));return [x+a*k,y+b*k,z+d*k]})}));
const crys3=(x,y,z,r,h,rz,rx,c)=>grp3({x,y,z,rz,rx},lat3(0,0,0,r,r*.85,h*.65,5,c,{e:1}),lat3(0,h*.65,0,r*.85,0,h*.35,5,'#c8f4ff',{e:1}));
function stoneh3(fr){const a=fr/8*Math.PI*2,br=.35*Math.sin(a),sw=.07*Math.sin(a),S1='#7c7a74',S2='#686660',S3='#8c8a82',S4='#565450',HOT='#ff8a28',F=[];
 for(const d of[-1,1])F.push(...crag3(d*5.4,2.6,1.2,4.2,S4,{sy:.62,sz:1.25}),...crag3(d*5.1,7.2,0,3.7,S2,{sy:1.1}));
 F.push(...grp3({y:br},crag3(0,12.4,0,6.2,S4,{sx:1.15,sy:.75}),crag3(0,20,-.6,9.6,S1,{sx:1.15,sy:.95,sz:.82,n:9,m:6}),crag3(-6.4,16.6,2.6,4.2,S2,{}),crag3(6.2,17,2.8,4,S3,{}),
  sph3(0,20.2,6.7,3,'#ffb850',{e:1,n:7,m:5,sz:.6}),sph3(0,20.2,7.6,1.6,'#fff0b0',{e:1,n:6,m:4,sz:.6}),
  ...[[-3.4,23.6,6.3,.7],[-5.6,24.6,5,1.25],[4,22.4,6.4,-1.1],[-1.6,15.6,7,-.3],[3.4,17,6.9,.55],[4.4,14.6,6.4,.1]].map(([x,y,z,r])=>grp3({x,y,z,rz:r},box3(-.45,-2.6,-.5,.45,2.6,.6,HOT,1))),
  crys3(-4.5,25,-5,1.7,9,.45,-.45,'#58b8e8'),crys3(1,26,-6,2,11,-.05,-.5,'#48a0d8'),crys3(5.5,24.6,-4.6,1.5,8,-.5,-.4,'#58b8e8'),
  crag3(0,29,2.4,4.6,S3,{sx:1.05,sy:.92}),crag3(0,30.9,4.9,2.6,S2,{sx:1.6,sy:.42}),crag3(0,26.4,4.4,2.8,S2,{sx:1.25,sy:.6}),
  ...[-1,1].map(d=>sph3(d*1.9,29,6.2,.95,'#7ae0ff',{e:1,n:6,m:4}))));
 for(const d of[-1,1])F.push(...grp3({x:d*11,y:24.4+br,rz:d*.1,rx:d*sw},crag3(0,0,0,5.3,d<0?S3:S1,{sy:.92}),sph3(d*.4,3.3,-.4,3.9,d<0?'#5e8a3c':'#6a9444',{sy:.42,n:8,m:4}),crag3(d*1.5,-6.6,.8,3.5,S2,{sy:1.15}),
  grp3({x:d*1.5,y:-9,z:3.6},box3(-.4,-1,0,.4,3.4,.7,HOT,1)),crag3(d*2,-13.4,1.8,4.9,S1,{}),crag3(d*.4,-16.4,4.2,2.2,S3,{}),crag3(d*3.7,-16.2,4,2.1,S3,{})));
 return F}
const skbHeap0=()=>[].concat(crag3(0,5,0,9.5,'#7c7a74',{sy:.72,n:9,m:6}),crag3(-10,3.4,2,6,'#686660',{sy:.75}),crag3(10.4,3.6,1,6.2,'#8c8a82',{sy:.75}),crag3(-4,3,8,4.8,'#8c8a82',{sy:.8}),crag3(5,2.8,8.6,4.4,'#565450',{sy:.8}),crag3(0,11.6,-1,5,'#8c8a82',{sy:.8}),
 sph3(-9.6,7.2,1.6,4,'#5e8a3c',{sy:.35,n:8,m:4}),sph3(9.8,7.6,.6,4,'#6a9444',{sy:.35,n:8,m:4}),crys3(-3,11,-6,1.6,8,.4,-.4,'#58b8e8'),crys3(3.6,11,-6,1.8,9,-.3,-.45,'#48a0d8'),sph3(0,6.4,7.4,1.5,'#c86a20',{e:1,n:6,m:4}));
const SKB3C={...MON3.dknight,hum:1,sk:'#6a6e76',top:'#7a7e86',bot:'#4a4e56',arm:'#6a6e76',boot:'#3a3c42',helm:{c:'#8a8e96',boss:1,g:'#ff8a20'},wp:'hammer'};
const skbHeap1=()=>[].concat(box3(-14,0,-10,14,8,10,'#5a5e66'),box3(-10,8,-7,10,20,7,'#6a6e76'),sph3(0,26,0,7,'#7a7e86',{n:8,m:5}),box3(-12,1,8,12,4,12,'#3a3c42'));
