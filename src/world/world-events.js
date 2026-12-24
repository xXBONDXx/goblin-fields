/* ---- world events (gary, it2, 2026-12-22, item 24 of the #suggestions list: shared timed events everyone online sees and can join).
   The full list of 24 is docs/world-events.md; these are it2's first six, the other eighteen are in more-events.js (what its fields mean is there). One at a time: every EVGAP0 + up to EVGAP1 s one starts, announced
   EVWARN s before, with a marker on the maps, for its own time (EVK[k].t). WEV is part of the online world (saveWorld, cleanWorld, the run-ahead's
   lists, netBuild); solo keeps its own. Only + - * / sqrt and SR here: every computer must agree.
   0 goblin raid: the village's raiders are HUNT creatures with ev:'raid' that sleep (dead) until it starts. Kill them all: everyone near gets coins.
   1 fallen star: mine it (E with a pickaxe, order 'ev' {d}); Mining XP and now and then stardust each blow, coins for everyone near when it's gone.
   2 treasure ship: search the wreck (E, order 'ev' {d:1}); loot each search, coins for everyone near when it's empty.
   3 golden stag: one HUNT creature with ev:'stag'; whoever brings it down gets its golden antlers.
   4 gold rush: panning within EVGR_R of the spot finds 3x the nuggets.
   5 blood moon: monsters out in the world bite 25% harder and drop twice. */
const EVGAP0=1200,EVGAP1=1200,EVWARN=60,EVFIRST=900,EVNEAR=1500,EVGR_R=1800,EVHR=110;
CRM.sdust={n:'Stardust',p:600,d:'Glittering dust from a fallen star. Merchants pay well for it'};
CRM.dbln={n:'Old doubloon',p:900,d:'A gold coin from a wrecked treasure ship'};
CRM.gant={n:'Golden antlers',p:12000,d:'The golden stag\'s antlers: a hunter\'s finest trophy'};
/* the places (plain world coordinates), found by a search for open ground of the right kind (raids and stags: inside a hunting area) */
const EVPL=L=>L.map(([x,y])=>{let b=null,bd=1e18;for(const S of STL){const d=(S.x-x)*(S.x-x)+(S.y-y)*(S.y-y);if(d<bd){bd=d;b=S}}return{x,y,n:b?b.n:'the wilds'}});
const EVS=[EVPL([[13483,-26048],[-6582,-29251],[-2907,8283],[-32150,-7728],[37716,-25088],[42512,28352]]),
 EVPL([[31784,-25988],[8984,-22188],[-36616,-16488],[3284,-10788],[-29016,-6988],[12784,-3188],[24184,612],[-23316,6312],[29884,12012],[-13816,13912],[14684,17712],[3284,21512]]),
 EVPL([[14884,-33188],[-23116,-31688],[49884,-8688],[-36616,-5188],[46884,3312],[384,11312],[-13116,17312],[24884,24812],[-10616,29312]]),
 EVPL([[-3616,-29288],[25284,-25888],[-32516,-17388],[3184,-7188],[37184,-388],[-22316,4712],[-13816,14912],[35484,23412]]),
 EVPL([[18184,-32688],[1984,-27288],[20884,-20988],[-8816,-19188],[37084,-10188],[23584,-9288],[34384,1512],[49684,7812],[33484,24012],[-23216,30312]]),
 []];
const EVK=[{n:'Goblin raid',t:480,kill:1,pay:2500,w:s=>'In 1 minute goblins will raid '+s.n+'!',go:s=>'Goblins are raiding '+s.n+'! Drive them off (it\'s on your map).',ok:s=>s.n+' is safe: the raiders are beaten!',no:s=>'The raiders got away from '+s.n+' with their loot.'},
 {n:'Fallen star',t:600,pool:900,wk:'mine',pay:1500,w:s=>'A falling star lights up the sky: it will land near '+s.n+' in 1 minute!',go:s=>'A star has fallen near '+s.n+'! Mine it with a pickaxe before it cools.',ok:()=>'The fallen star is mined out.',no:()=>'The fallen star has cooled to plain rock.'},
 {n:'Treasure ship',t:540,pool:36,wk:'search',pay:1500,w:s=>'A ship is breaking up on the rocks near '+s.n+'...',go:s=>'A treasure ship has washed up near '+s.n+'! Search the wreck (E).',ok:()=>'The wreck is picked clean.',no:()=>'The tide takes the wreck back out to sea.'},
 {n:'Golden stag',t:480,w:s=>'Hunters say a golden stag has been seen near '+s.n+'...',go:s=>'The golden stag is near '+s.n+'! Bring it down before it escapes.',ok:()=>'The golden stag has been brought down!',no:()=>'The golden stag got away.'},
 {n:'Gold rush',t:420,w:s=>'Prospectors are hurrying to the river near '+s.n+'...',go:s=>'Gold rush near '+s.n+'! Panning there finds three times the nuggets.',ok:s=>'The gold rush near '+s.n+' is over.',no:s=>'The gold rush near '+s.n+' is over.'},
 {n:'Blood moon',t:360,w:()=>'The moon is turning red...',go:()=>'Blood moon! Monsters out in the world hit harder and drop twice as much.',ok:()=>'The blood moon sets.',no:()=>'The blood moon sets.'}];
/* the creatures: the raiders round each raid spot and a stag at each stag spot, asleep until their event */
ANI.egob={...ANI.gob10,n:'Goblin raider (lvl 10)',ev:'raid'};ANI.egoba={...ANI.goba,n:'Goblin raider archer (lvl 10)',ev:'raid'};ANI.egobr={...ANI.gob20,n:'Goblin raid leader (lvl 20)',hp:260,ev:'raid'};
ANI.gstag={...ANI.deer,n:'Golden stag',lv:1,hp:420,sp:190,c:'#e0b030',ev:'stag'};
CAVE3.egob=CAVE3.gob10||ANI3.gob10;CAVE3.egoba=CAVE3.goba||ANI3.goba;CAVE3.egobr=CAVE3.gob20||ANI3.gob20;
ANI3.gstag={...ANI3.deer,c:'#e0b030',lc:'#b88a20',hd:ahd('#e0b030',{hy:8,hz:9.4,ears:2.6,ex:2.4,ml:6,x:(y,z)=>[-1,1].map(d=>grp3({x:d*1.4,y:y+2.4,z:z-.4,rz:-d*.45},box3(-.4,0,-.4,.4,7,.4,'#fff0a0'),grp3({y:4.6,rz:d*1.1},box3(-.35,0,-.35,.35,3,.35,'#fff0a0')))).flat()})};
const EVA=[[],[],[],[],[],[]]; /* EVA[k][s] = the HUNT numbers of that place's creatures */
{const put=(k,s,t,x,y)=>{const z=zAt(x,y);if(z<0||!WO[z])return;(EVA[k][s]=EVA[k][s]||[]).push(HUNT.length);HUNT.push([z,t,Math.round(x-WO[z][0]),Math.round(y-WO[z][1])])};
 EVS[0].forEach((q,s)=>['egobr','egob','egob','egoba','egoba','egob'].forEach((t,i)=>put(0,s,t,q.x+(i?dcos(i*1.2566)*80:0),q.y+(i?dsin(i*1.2566)*80:0))));
 EVS[3].forEach((q,s)=>put(3,s,'gstag',q.x,q.y))}
const newWev=()=>({k:-1,nk:-1,s:0,t:0,cd:EVFIRST,w:0,hp:0,max:0,n:0,pk:-1,fb:null});
let WEV=newWev(),EVP=null,EVFL=0;
const evSite=()=>{if(WEV.k<0&&!WEV.w)return null;const k=WEV.k>=0?WEV.k:WEV.nk,q=EVS[k][WEV.s]||null;if(q&&WEV.k>=0&&EVK[k].march)for(const i of EVA[k][WEV.s]||[]){const a=A[i];if(a&&!(a.dead>0)&&!a.fz)return{...q,x:WO[a.z][0]+a.x,y:WO[a.z][1]+a.y}}return q};
/* the spots round a site where its work is */
const evAt=q=>(WEV.k>=0&&EVK[WEV.k].at||[[0,0]]).map(([a,b])=>[q.x+a,q.y+b]);
/* where a player is in plain world coordinates, or null where events don't reach (caves, the treetops, the realm, a fight) */
const evW=p=>{if(!p||!inTown(p)||p.zn===ELZ||CVZ(p.zn)||p.zn===MGZ||rlIn(p))return null;const o=WO[p.zn];return o?[o[0]+p.x,o[1]+p.y]:null};
const evDist=(p,q)=>{const w=evW(p);if(!w||!q)return 1e9;const dx=w[0]-q.x,dy=w[1]-q.y;return Math.sqrt(dx*dx+dy*dy)};
const evSay=(m,t)=>{if(PRED||quiet||!P)return;note(m,t||6)};
function evStep(dt){const V=WEV;
 if(V.k<0){V.cd-=dt;
  if(!V.w&&V.cd<=EVWARN){let k=SR(0,EVK.length-1);if(k===V.pk)k=(k+1)%EVK.length;V.nk=k;V.s=EVS[k].length?SR(0,EVS[k].length-1):0;V.w=1;evSay(EVK[k].w(evSite()||{}),6);if(!PRED&&!quiet)sfx('boss')}
  if(V.cd<=0&&V.w)evGo();return}
 V.t-=dt;
 const K=EVK[V.k];if(K.kill){const L=EVA[V.k][V.s]||[];if(L.length&&L.every(i=>A[i]&&A[i].dead>0))return evEnd(true)}if(K.march)evMarch(V,K);if(K.lost){evLostStep(V);if(V.k<0)return}
 if(V.t<=0)evEnd(false)}
function evGo(){const V=WEV,k=V.nk,n=Math.max(1,PL.filter(p=>p&&!p.left).length);V.k=k;V.fb=null;V.t=EVK[k].t;V.hp=V.max=0;
 if(EVK[k].pool)V.hp=V.max=Math.round(EVK[k].pool*(1+.75*(n-1)));
 for(const i of EVA[k][V.s]||[]){const a=A[i];if(!a)continue;rlRest(a);a.dead=0;a.fz=0;a.hp=aMax(a)*(EVK[k].boss?1+.75*(n-1):1)}
 evSay(EVK[k].go(evSite()||{}),7)}
let EVLP=null; /* where the last of the marching ones fell */
function evEnd(ok){const V=WEV,k=V.k,K=EVK[k],q=K.lost&&ok?{...EVS[k][V.s],x:EVS[k][V.s].ex,y:EVS[k][V.s].ey}:K.march&&ok&&EVLP?{...EVS[k][V.s],...EVLP}:evSite();EVLP=null;
 for(const i of EVA[k][V.s]||[])if(A[i])rlRest(A[i]); /* back to sleep */
 if(q)evSay((ok?EVK[k].ok:EVK[k].no)(q),6);
 if(ok&&K.pay&&P&&evDist(P,q)<EVNEAR&&earn()){const c=K.pay;G.bank+=c;G.evc=(G.evc||0)+1;note('+'+c.toLocaleString()+' coins (in the bank) for taking part!',5);evPrize(K);sfx('win');save()}
 V.pk=k;V.k=-1;V.nk=-1;V.w=0;V.cd=EVGAP0+SR(0,EVGAP1);V.n++;EVP=null}
/* a blow on the star or a search of the wreck (an order, so everyone agrees how much is left) */
function evHit(p,o){if(o.f!==undefined)return fesOrder(p,o);const V=WEV,q=evSite(),K=V.k>=0?EVK[V.k]:null;if(!K||!q||!isI(o.d,1,80))return;if(K.lost){if(!V.hp&&evDist(p,q)<EVHR+20){V.hp=p.slot+1;evSay((p===P?'You':pn(p))+' found the lost villager! Walk them home to '+q.n+'.',6)}return}if(!K.pool||!evAt(q).some(([x,y])=>evDist(p,{x,y})<=(K.see||EVHR)+20))return;V.hp-=o.d;if(!PRED&&evDist(P,q)<900)EVFL=.15;if(V.hp<=0)evEnd(true)}
/* the stag falls (hitAnimal: every computer) */
function evKill(a,p,me){const d=ANI[a.t];if(d.ev==='more'&&WO[a.z])EVLP={x:WO[a.z][0]+a.x,y:WO[a.z][1]+a.y};if(d.ev!=='stag'||WEV.k!==3)return;
 if(me){if(!gotIt('F:gant'))G.claim.push('F:gant');G.log['F:gant']=1;G.bank+=1000;note('You brought down the golden stag! Golden antlers, and +1,000 coins (in the bank).',6);save()}
 else if(!PRED&&!quiet&&P)note(pn(p)+' brought down the golden stag!',5);
 evEnd(true)}
/* what the events change elsewhere */
const evBite=d=>WEV.k===5&&d.mon?1.25:1,evBlood=()=>WEV.k===5;
const evGold=()=>{if(WEV.k!==4)return 1;return evDist(P,evSite())<EVGR_R?3:1};
/* your own work at the star or the wreck (E): each blow or search is sent as an order */
const evNear=()=>{const V=WEV,K=V.k>=0?EVK[V.k]:null,q=K&&evSite();if(state!=='town'||!P||!q||!(K.pool||K.talk||K.lost&&!V.hp))return false;return evAt(q).some(([x,y])=>evDist(P,{x,y})<(K.see||EVHR))};
/* [the thing, what you do with it] */
const evWhat=()=>{const k=WEV.k,K=EVK[k];return k===1?['The fallen star','Mine the star']:k===2?['The wreck','Search the wreck']:K.lost?['The lost villager','Lead them home']:K.talk==='evf'?['The festival stall','Join the festival']:K.talk?['The smuggler','See the goods']:EVWK[K.wk]};
function evStart(){const K=EVK[WEV.k];if(!K)return;if(K.talk)return open({id:K.talk});if(K.lost)return order({k:'ev',d:1});if(K.wk==='chop'||K.wk==='spear')EVP={w:0,iv:1.6};else if(K.wk!=='search'){const k=bestPick();if(k<0)return note('You need a pickaxe you can use for that.',3);EVP={w:0,iv:PICKS[k][2]*.6}}else EVP={w:0,iv:2.4};CHP=MNP=FSH=CKP=PNP=SKBP=null}
function evUpdate(dt){if(!EVP)return;const mv=JMV()||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright;
 if(mv||!evNear()){EVP=null;return}EVP.w+=dt;if(EVP.w<EVP.iv)return;EVP.w=0;const q=evSite();
 const K=EVK[WEV.k];if(['chop','dig','spear'].includes(K.wk))order({k:'ev',d:evBlow(K)});
 else if(K.wk==='mine'){const k=bestPick();if(k<0){EVP=null;return}const L=bl('mine');burst(P.x,P.y-30,10,['#a0e0ff','#ffffff','#7090c0'],140,.5,180);sfx('hit',50);
  G.xp.mine+=sxp('mine',20+L*.6);lvl('mine');if(Math.random()<.22){if(gotIt('F:sdust')){G.log['F:sdust']=1;splat(P.x,P.y-48,'+1 stardust','#c8e8ff')}else note('Your inventory is full!',2)}
  order({k:'ev',d:Math.min(80,6+3*k+Math.floor(L/5))})}
 else{burst(P.x,P.y-10,8,['#8a6a3a','#e8d8a0'],80,.5,140);sfx('hit',30);const r=Math.random();let m;
  if(r<.55){const c=40+Math.floor(Math.random()*181);G.bank+=c;m='+'+c+' coins'}
  else if(r<.75)m=gotIt('F:dbln')?(G.log['F:dbln']=1,'+1 old doubloon'):'bag full';
  else if(r<.92)m=gotIt('f:sword')?'+1 swordfish':'bag full';
  else m=gotIt('F:scarab')?(G.log['F:scarab']=1,'+1 golden scarab'):'bag full';
  splat(P.x,P.y-48,m,'#ffd860');order({k:'ev',d:1})}
 save()}
/* drawing: the star or the wreck where it is, the creatures are drawn as any others */
function evDraw(){const q=evSite();if(!q||WEV.k<0||!P||rlIn(P))return;const k=WEV.k;if(k!==1&&k!==2&&!EVD[k])return;const w=evW(P);if(!w||Math.abs(w[0]-q.x)>1400*VFR||Math.abs(w[1]-q.y)>1100*VFR)return;
 if(EVFL>0)EVFL-=1/60;const now=performance.now()/1000;
 if(EVD[k])return EVD[k](q,evAt(q));
 if(k===1){const f=WEV.hp/Math.max(1,WEV.max),s=.6+.4*f,tw=Math.floor(now*6)%4;UP3.push({wx:q.x,wy:q.y,f:()=>{OX3=OY3=0;U3(q.x,q.y);sh3(q.x,q.y,34*s);litHere(q.x,q.y,20,EVFL>0?220:170,'140,200,255');
  m3('ev:star'+Math.round(s*10),()=>[].concat(sph3(0,10*s,0,20*s,'#3a3a4a',{n:9,m:6}),sph3(-12*s,8*s,8*s,12*s,'#2a2a36',{n:7,m:5}),sph3(10*s,14*s,-6*s,12*s,'#4a4a5e',{n:7,m:5}),sph3(0,30*s,0,11*s,'#a0e0ff',{n:8,m:6}),sph3(-8*s,26*s,8*s,7*s,'#e8f8ff',{n:6,m:4}),sph3(9*s,24*s,6*s,6*s,'#80c8ff',{n:6,m:4})),q.x,q.y,0,8,false);
  m3('ev:spark'+tw,()=>[0,1,2,3,4].map(i=>{const a=i*1.2566+tw*.4,r=24+((i+tw)%3)*6;return sph3(Math.cos(a)*r*s,(38+((i*7+tw*3)%5)*5)*s,Math.sin(a)*r*s,1.6,'#ffffff',{n:4,m:3})}).flat(),q.x,q.y,0,8,false)}})}
 else UP3.push({wx:q.x,wy:q.y,f:()=>{OX3=OY3=0;U3(q.x,q.y);sh3(q.x,q.y,60);
  m3('ev:wreck',()=>grp3({ry:.5,rz:.25},[].concat(box3(-60,0,-20,60,22,20,'#5a3a1e'),box3(-70,8,-14,-56,26,14,'#4a2e16'),box3(-50,22,-18,50,26,18,'#7a5430'),box3(-4,22,-3,4,90,3,'#6a4a28'),box3(-30,60,-1,26,64,1,'#c8b890'),box3(20,26,-10,36,40,10,'#8a6a3a'),box3(-36,26,-8,-24,36,8,'#8a6a3a'))),q.x,q.y,0,8,false)}})}
/* the banner while one is on, and the hint by the star or wreck */
function evHud(){if(state!=='town'||!P)return;ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);try{evHud0()}finally{ctx.restore()}}
function evHud0(){fesHud();const V=WEV;const q=evSite();
 if(V.k>=0){const m=Math.floor(V.t/60),s=Math.floor(V.t%60),txt=EVK[V.k].n+(q?' near '+q.n:'')+'  '+m+':'+String(s).padStart(2,'0')+(V.max?'  ('+Math.max(0,Math.round(100*V.hp/V.max))+'% left)':''),w=txt.length*6.6+20;
  ctx.fillStyle='rgba(40,8,8,.78)';if(V.k!==5)ctx.fillStyle='rgba(20,14,6,.8)';ctx.fillRect(W/2-w/2,48,w,18);ctx.strokeStyle='#d8a040';ctx.strokeRect(W/2-w/2+.5,48.5,w-1,17);tx(txt,W/2,61,V.k===5?'#ff8070':'#ffe08a',11,'center')}
 else if(V.w&&V.cd>0){const txt=EVK[V.nk].n+' in '+Math.ceil(V.cd)+' s',w=txt.length*6.6+20;ctx.fillStyle='rgba(20,14,6,.8)';ctx.fillRect(W/2-w/2,48,w,18);tx(txt,W/2,61,'#e8d8b0',11,'center')}
 if(evNear()&&!EVP&&!FEG)tx('[E] '+evWhat()[1].toLowerCase(),W/2,186,'#fff',12,'center')}
/* the blood moon's red, after the scene */
function evTint(){if(WEV.k!==5||!P||rlIn(P)||CVZ(P.zn))return;ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);ctx.fillStyle='rgba(140,10,10,.14)';ctx.fillRect(0,0,W,H);ctx.restore()}
/* a marker on the maps: (mx, my) = where the world spot lands */
function evMark(x0,y0,k,r){let q=evSite();if(q&&WEV.k>=0&&EVK[WEV.k].lost&&WEV.hp>0)q={...q,x:q.ex,y:q.ey};if(!q||WEV.k===5||WEV.nk===5&&WEV.k<0)return null;const x=x0+(q.x-WX0)*k,y=y0+(q.y-WY0)*k,t=performance.now()/1000,R=(r||6)+2*Math.sin(t*4);
 ctx.strokeStyle='rgba(255,216,96,'+(.5+.4*Math.sin(t*4))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,R*2.2,0,7);ctx.stroke();ctx.lineWidth=1;
 const st=(r1,r2,c)=>{ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?r2:r1;ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}ctx.closePath();ctx.fill()};st(R+3,R*.5+2,'#000');st(R+1.5,R*.5+1,WEV.k>=0?'#ffd040':'#c8a060');
 return{x,y,n:(WEV.k>=0?EVK[WEV.k].n:EVK[WEV.nk].n+' (soon)')+' near '+q.n}}
