/* ===== the skill guilds (it2, 2026-12-23: 11, "skilling guilds which give players access to easy training / money making", 15, "different kinds of contracts", then
   "split up into guilds for each skill ... and a bank chest in each that you unlock by a quest from the guild master") =====
   Eight guilds (GDL, data/guild-data.js). Each asks for level GUL in its skill, has what the skill needs close together and gives GUXP more XP in it. Trees, rocks, the pond, herbs and
   trap posts are your own, like all gathering. The guild master (npcs/guild-*.js, id gm<skill>) has a quest (GUQ, G.guq[skill] = {s: 1 taken / 2 done, g: [handed in]}) that opens the
   guild's bank chest, and gives out contracts of three kinds (GUK), one at a time in G.gc = {k, g: which guild, L:[[item, how many]], c: coins, m: marks, end: a rush order's time (Date.now)}.
   Guild marks (G.gm) are shared by all guilds (GUM). The grounds are in zone 0 (zoneMove1), whose units are the world's */
const GUXP=.1,GLK=Object.fromEntries(GDL.map(g=>[g.k,g])),guSp=(kd,f)=>GDL.flatMap(g=>g.sp.filter(q=>q[0]===kd).map(q=>f(q[1],g.x-WO[0][0]+q[2],g.y-WO[0][1]+q[3],g)));
const guT=guSp('tree',(k,x,y)=>({k,x,y,gu:1})),guR=guSp('rock',(k,x,y)=>({z:0,k,x,y,dt:0,big:0,gu:1})),
 guG=guSp('herb',(t,x,y)=>({k:'herb',t,x,y,n:3,dt:0,gu:1})).concat(guSp('trap',(a,x,y)=>({k:'gtrap',a,x,y,n:1,dt:0,gu:1})));
guSp('fish',(t,x,y)=>FSPOT.push({z:0,x,y,at:'guild',gu:1,r:62}));
for(const g of GDL)NPCS.push({id:'lc',g:g.k,z:0,x:g.x-WO[0][0]+GLP.chest[0],y:g.y-WO[0][1]+GLP.chest[1],n:'Bank chest',r:'Your bank',c:'#6a4a2a'}); /* lcOpen, shopLChest (ui/shops.js) */
const guTr=()=>P&&P.zn===0?guT:[],guRk=()=>P&&P.zn===0?guR:[],guGs=()=>P&&P.zn===0?guG:[],GUF=['salmon','sword','shark'],GUTR=50; /* GUTR: seconds till a trap post has a catch again */
/* the guild you're in */
const guMe=()=>state==='town'&&P&&P.zn===0&&!rlIn(P)?guAtW(WO[0][0]+P.x,WO[0][1]+P.y,0):null;
const guOK=k=>G.lv[k]>=GUL,guXp=k=>{const g=guMe();return g&&g.k===k&&guOK(k)?GUXP:0};
const guNo=k=>note('This is for guild members: '+SK[k]+' '+GUL+' or higher.',3);
/* the station you're at: a bench of the workshop, or 'range', 'forge', 'anvil' */
function guAt(){const g=guMe();if(!g||!guOK(g.k))return null;const ox=g.x-WO[0][0],oy=g.y-WO[0][1];for(const [k,x,y] of g.b)if(Math.hypot(ox+x-P.x,oy+y+18-P.y)<(k==='forge'||k==='range'?56:46))return {k,x:ox+x,y:oy+y};return null}
const guBench=()=>{const s=guAt();return s&&WST[s.k]?s.k:null},guFire=()=>{const s=guAt();return s&&s.k==='range'?{x:s.x,y:s.y,camp:1}:null},guForge=()=>{const s=guAt();return s&&s.k==='forge'?{gu:1}:null},guAnvil=()=>{const s=guAt();return s&&s.k==='anvil'?{gu:1,x:s.x,y:s.y}:null};
function guTick(dt){for(const t of guT){if(t.ft>0)t.ft-=dt;if(t.dt>0)t.dt=Math.max(0,t.dt-dt)}for(const r of guR)if(r.dt>0)r.dt=Math.max(0,r.dt-dt);for(const g of guG)if(g.dt>0){g.dt=Math.max(0,g.dt-dt);if(!g.dt)g.n=g.k==='herb'?3:1}
 const c=G&&G.gc;if(c&&(!GUK[c.k]||!GLK[c.g])){G.gc=null;return}if(c&&c.end&&!c.late&&Date.now()>c.end){c.late=1;note('Your rush order is late. The guild will still pay half for it, but no marks.',5);save()}}
/* a trap post emptied (craftUpdate, crafting.js) */
function guTrap(g){GTH=null;if(g.dt>0)return;if(!invFree())return note('Your inventory is full!');g.dt=GUTR*dv('res');trapLoot(P,g.a)}
/* ---- the quests: [[a batch of the skill's own things], [one harder thing]]. 'v:l' = any golden log; a potion counts at any strength ---- */
const GUQ={wc:[['l:3',100],['l:4',60],['v:l',1]],mine:[['n:coal',120],['n:mithril',60],['v:n',1]],fish:[['q:salmon',80],['q:shark',60],['v:q',1]],hunt:[['h:bear:1',40],['h:lion:1',40],['v:h',1]],
 smith:[['B:steel',80],['B:mithril',60],['a:2:1',1]],cook:[['f:sword',80],['f:shark',60],['f:lroast',5]],craft:[['F:rcloth',60],['K:ruby',20],['r:15',1]],pharm:[['E:4',40],['O:barks:100:300:0',12],['O:emhrt:100:300:0',4]]};
const GUQT={'v:l':'golden log (any)','v:n':'golden ore (any)','v:q':'golden raw fish (any)','v:h':'golden catch (any)'},GUQI={'v:l':'v:l:4','v:n':'v:n:mithril','v:q':'v:q:sword','v:h':'v:h:lion:1'};
/* does this thing in your bag count for id? null = count it the usual way (hasC, notes and sacks too) */
const guM=id=>GUQT[id]?v=>isGold(v)&&v.startsWith(id+':'):id[0]==='O'?v=>v&&ip(sBase(v))[0]==='O'&&ip(v)[1]===ip(id)[1]&&phM(sBase(v))!==9:null;
const guHas=id=>{const f=guM(id);return f?G.inv.reduce((s,v)=>s+(v&&f(v)?qty(v):0),0):hasC(id)},guNm=id=>GUQT[id]||iName(id),guIc=id=>GUQI[id]||id;
function guTk(id,n){const f=guM(id);if(!f)return takeC(id,n);let t=0;for(let i=0;i<INV&&t<n;i++)if(G.inv[i]&&f(G.inv[i]))t+=takeN(G.inv,i,n-t);return t}
const guDone=k=>!!(G.guq&&G.guq[k]&&G.guq[k].s===2),guQs=k=>{const q=G.guq&&G.guq[k];return q&&q.s===1?q:null};
function guQTake(k){if(!guOK(k))return guNo(k);(G.guq=G.guq||{})[k]={s:1,g:[0,0,0]};sfx('click');note('It shows in your Quests tab. You can hand things in bit by bit.',4);save()}
function guQGive(k){const q=guQs(k);if(!q)return;let t=0;GUQ[k].forEach(([id,n],i)=>{const m=guTk(id,Math.max(0,n-(q.g[i]||0)));q.g[i]=(q.g[i]||0)+m;t+=m});if(!t)return note('You have nothing with you that is still needed.',2.5);
 if(GUQ[k].some(([,n],i)=>q.g[i]<n)){sfx('coin');note('Handed in '+t+'.',2);return save()}
 G.guq[k]={s:2,g:[]};G.gm=(G.gm||0)+15;const x=spareXp(k);G.xp[k]+=x;lvl(k);sfx('drop');burst(P.x,P.y-30,30,['#ffd84a','#fff2a0'],180,1,60);note('Quest done! The guild\'s bank chest is yours to use. +15 guild marks and +'+x.toLocaleString()+' '+SK[k]+' XP.',6);save()}
/* ---- guild contracts, all from the guild's own skill ---- */
const GUK={rush:{n:'Rush order',d:'Late: half the coins, no marks'},mix:{n:'Mixed order',d:'Three kinds of goods'},gold:{n:'Golden order',d:'Two golden finds, any way you get them'}},GURT=25,GUWT=15; /* GURT: minutes for a rush; GUWT: minutes before a master wants gold again */
/* what a golden order may ask of each guild: whose things, and which of them can be golden */
const GUGO={smith:['mine'],craft:['hunt',/:1$/],pharm:['pharm',/^E/]};
const guPick=(k,top,re)=>{const L=sqOpts(k).filter(o=>sqMV(o[0])>0&&(!re||re.test(o[0])));return L.length?L[R(0,Math.min(top,L.length)-1)][0]:null},guN=(id,min,hi)=>cl(Math.round(min*60/sqSec(id)/5)*5,5,hi);
function guNew(k,g){let L=[],c=0,m=0;
 if(k==='rush'){const id=guPick(g,4);if(!id)return null;L=[[id,guN(id,14,200)]];c=1.5;m=4}
 else if(k==='mix'){for(let i=0;i<40&&L.length<3;i++){const id=guPick(g,7);if(id&&!L.some(q=>q[0]===id))L.push([id,guN(id,7,100)])}if(L.length<3)return null;c=1.35;m=6}
 else{const [s,re]=GUGO[g]||[g],id=guPick(s,4,re);if(!id)return null;const v='v:'+id;return {k,g,L:[[v,2]],c:Math.round(sqMV(v)*2*1.5),m:7}}
 return {k,g,L,c:Math.max(1,Math.round(L.reduce((s,[id,n])=>s+sqEach(id)*n,0)*c)),m}}
let GUOF=null,GUS_='wc',GUTB=0; /* the offers on the board now {g, L}; the guild whose master you're talking to; 0 = contracts, 1 = the quest */
const guWait=()=>!!(G.gct&&Date.now()-(G.gct.gold||0)<GUWT*6e4),guOffers=g=>(GUOF&&GUOF.g===g?GUOF:(GUOF={g,L:['rush','mix','gold'].filter(k=>k!=='gold'||!guWait()).map(k=>guNew(k,g)).filter(Boolean)})).L;
const guHave=c=>c.L.every(([id,n])=>guHas(id)>=n);
function guTake(o){if(G.gc)return;G.gc=JSON.parse(JSON.stringify(o));if(o.k==='rush')G.gc.end=Date.now()+GURT*6e4;GUOF=null;sfx('click');note(GUK[o.k].n+' taken. It shows in your Quests tab.',3);save()}
function guGive(){const c=G.gc;if(!c||!guHave(c))return note('You don\'t have everything yet.',2);for(const [id,n] of c.L){guTk(id,n);if(!isGold(id))mkpAdd(id,n)}
 const late=c.late||c.end&&Date.now()>c.end,p=late?Math.round(c.c/2):c.c,m=late?0:c.m;G.purse=(G.purse||0)+p;G.gm=(G.gm||0)+m;if(c.k==='gold')(G.gct=G.gct||{}).gold=Date.now();G.gc=null;GUOF=null;sfx('coin');burst(P.x,P.y-30,30,['#ffd84a','#fff2a0'],180,1,60);
 note('Contract done! +'+p.toLocaleString()+' coins (into your pouch)'+(m?' and '+m+' guild marks':'')+'.',4);save()}
const guLeft=c=>{const s=Math.max(0,Math.ceil((c.end-Date.now())/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
/* ---- what marks buy: [name, marks, what it does, go(): false = not bought] ---- */
const guSkMenu=(t,go)=>openMenu(t,go.concat([['Cancel',()=>{}]]));
const guPay=(n,f)=>{if((G.gm||0)<n)return note('You need '+n+' guild marks for that. You have '+(G.gm||0)+'.',3);if(f()===false)return;G.gm-=n;sfx('coin');save()},guGet=id=>{if(!invAdd(id))G.claim.push(id);G.log[id]=1;note('You get: '+iName(id)+'.',3)};
const GUM=[['A lesson',8,'XP in this guild\'s skill',()=>guPay(8,()=>{const k=GUS_,x=spareXp(k);G.xp[k]+=x;lvl(k);note('+'+x.toLocaleString()+' '+SK[k]+' XP!',3)})],
 ['Rare fragment',4,'Repairs a rare unique',()=>guPay(4,()=>guGet('F:frag1'))],['Legendary fragment',12,'Repairs a legendary unique',()=>guPay(12,()=>guGet('F:frag2'))],
 ['Enhanced gem',45,'A stat gem of your choice',()=>guSkMenu('Which gem? (45 marks)',Object.keys(GMK).filter(k=>!GMK[k].wp).map(k=>[GMK[k].n+': '+GMK[k].d,()=>guPay(45,()=>guGet('J:'+k))]))],
 ['Skilling set piece',60,'One you don\'t have yet',()=>{const L=(SKSET[GUS_]?[GUS_]:Object.keys(SKSET)).filter(k=>[0,1,2].some(j=>!skCopies('a:'+SKSET[k]+':'+j)));if(!L.length)return note(SKSET[GUS_]?'You already have the whole '+SK[GUS_]+' set!':'You already have every piece!',3);
  guSkMenu('Which set? (60 marks)',L.map(k=>[SK[k],()=>guPay(60,()=>{const j=[0,1,2].find(j=>!skCopies('a:'+SKSET[k]+':'+j));guGet('a:'+SKSET[k]+':'+j)})]))}]];
const guGm=k=>{const n=NPCS.find(q=>q.id==='gm'+k);return n?n.n:'the guild master'};
function guRow(x,yy,w,id,n,h){inset(x+16,yy,w-32,48);drawIcon(guIc(id),x+22,yy+4,40);tx(n+' x '+guNm(id),x+74,yy+20,'#fff',12);tx(h[0],x+74,yy+37,h[1]?'#8f8':'#f8a',11);if(inR(x+16,yy,w-32,48)&&!GUQT[id])tip=iTip(id)}
function shopGuild(k){if(GUS_!==k){GUS_=k;GUTB=guDone(k)?0:1}const x=14,y=92,w=452,g=GLK[k],c=G.gc,ok=guOK(k);card(x,y,w,380);
 btn(x+16,y+10,206,26,'Contracts',()=>{GUTB=0;sfx('click')},GUTB?null:'#6a5a20');btn(x+230,y+10,206,26,guDone(k)?'Bank chest: open':'Quest: the bank chest',()=>{GUTB=1;sfx('click')},GUTB?'#6a5a20':null);
 const say=(t,yy,col)=>wrap(t,54).forEach((l,i)=>tx(l,x+w/2,yy+i*18,col||'#ccc',12,'center'));
 if(!ok)say('Reach level '+GUL+' in '+SK[k]+' to join. Members may use everything on these grounds, and learn 10% faster here.',y+90);
 else if(GUTB){const q=guQs(k);
  if(guDone(k))say('You have done the guild a great service. The bank chest beside me is yours to use whenever you like.',y+90,'#9d9');
  else{say(q?'Bring me these, a few at a time if you like:':'Help me fill the guild\'s stores, and I will open our bank chest for you. The last one is the hard part.',y+58);
   GUQ[k].forEach(([id,n],i)=>{const got=q?q.g[i]||0:0,h=guHas(id);guRow(x,y+98+i*54,w,id,n,q?got>=n?['All handed in',1]:['Handed in '+got+' / '+n+'  (you have '+h+')',got+h>=n]:['You have '+h,h>=n])});
   tx('Reward: the bank chest, 15 guild marks and a '+SK[k]+' lesson',x+w/2,y+282,'#e8c020',11,'center');btn(x+w/2-90,y+302,180,34,q?'Hand in':'I will do it',()=>q?guQGive(k):guQTake(k),'#3a5a30')}}
 else if(c&&c.g!==k)say('You are already working on a '+GUK[c.k].n.toLowerCase()+' for '+GLK[c.g].n.replace('The','the')+' at '+GLK[c.g].t+'. Finish it, or give it up here.',y+90),btn(x+w/2-80,y+170,160,34,'Give it up',()=>{G.gc=null;GUOF=null;save()},'#5a2a2a');
 else if(c){tx(GUK[c.k].n,x+w/2,y+60,'#fff',14,'center');tx(c.end?c.late?GUK.rush.d:'Time left: '+guLeft(c):GUK[c.k].d,x+w/2,y+78,c.late?'#f88':'#ccc',11,'center');
  c.L.forEach(([id,n],i)=>{const h=guHas(id);guRow(x,y+92+i*54,w,id,n,['You have '+Math.min(h,n)+' / '+n,h>=n])});
  tx('Reward: '+c.c.toLocaleString()+' coins and '+c.m+' guild marks',x+w/2,y+280,'#e8c020',12,'center');btn(x+60,y+300,160,34,'Hand in',guGive,'#3a5a30',!guHave(c));btn(x+232,y+300,160,34,'Give it up',()=>{G.gc=null;GUOF=null;save()},'#5a2a2a')}
 else{guOffers(k).forEach((o,i)=>{const yy=y+48+i*92;inset(x+10,yy,w-20,84);tx(GUK[o.k].n,x+20,yy+18,'#ffe8a0',13);tx(o.c.toLocaleString()+' coins  +'+o.m+' marks',x+w-20,yy+18,'#e8c020',11,'right');
   o.L.forEach(([id,n],j)=>{const xx=x+20+j*106;drawIcon(guIc(id),xx,yy+28,32);tx('x'+n,xx+36,yy+50,'#fff',12);if(inR(xx,yy+26,70,36))tip=iTip(id)});tx((o.k==='rush'?GURT+' minutes. ':'')+GUK[o.k].d,x+20,yy+76,'#aaa',10);btn(x+w-90,yy+36,70,28,'Take',()=>guTake(o),'#3a5a30')});
  if(guWait())tx('A new golden order comes every '+GUWT+' minutes',x+w/2,y+332,'#aaa',10,'center');btn(x+w/2-70,y+342,140,28,'Other offers',()=>{GUOF=null;sfx('click')})}
 const X=476,W_=312;card(X,y,W_,380);tx('GUILD MARKS: '+(G.gm||0).toLocaleString(),X+W_/2,y+22,'#ffd860',14,'center');
 GUM.forEach(([n,m,d,go],i)=>{const yy=y+36+i*66;inset(X+10,yy,W_-20,60);tx(n,X+20,yy+20,'#fff',12);tx(i?d:'+'+spareXp(k).toLocaleString()+' '+SK[k]+' XP',X+20,yy+38,'#bbb',10);btn(X+W_-98,yy+16,80,28,m+' marks',()=>ok?go():guNo(k),ok&&(G.gm||0)>=m?'#3a5a30':'#5a2a2a')})}
for(const g of GDL)SHOPFN['gm'+g.k]=()=>shopGuild(g.k);
/* the locked chest (shopLChest, ui/shops.js) */
function guChest(k){const x=W/2-230,y=130;card(x,y,460,150);tx('The guild\'s bank chest',W/2,y+36,'#ffd860',16,'center');tx(guGm(k)+' holds the key.',W/2,y+72,'#fff',13,'center');tx(guOK(k)?'Do the guild\'s quest, and it is yours to use.':'Members only: '+SK[k]+' '+GUL+'.',W/2,y+98,'#ccc',12,'center')}
/* ---- looks ---- */
const guPond3=()=>{const F=[],n=34,p=GLP.pond;for(let i=0;i<n;i++){const a=i*6.2832/n,b=(i*7)%5;F.push(...sph3(Math.cos(a)*(p[2]+5),1,Math.sin(a)*(p[3]+5),8+b,['#7a766c','#8a867a','#6e6a62'][i%3],{sy:.6,n:7,m:4}))}return F};
const guWat3=()=>{const p=GLP.pond,o={sz:p[3]/p[2]},r=p[2]+2;return [].concat(lat3(0,.2,0,r,r,.6,30,'#3a7aa8',o),lat3(0,.9,0,r-24,r-24,.5,30,'#2e6a9a',o),lat3(0,1.5,0,r-62,r-62,.4,30,'#275c88',o))};
const guPost3=()=>[].concat(box3(-2,0,-2,2,34,2,'#5a3a1e'),box3(-22,20,-1.2,22,33,1.2,'#7a5230'),box3(-20,21.5,1.2,20,31.5,1.8,'#94683e'),sph3(0,36,0,2.6,'#e8c050',{n:7,m:5}));
const guFl3=c=>[].concat(lat3(0,0,0,1.6,1.2,62,7,'#6a4a2a'),box3(0,40,-.6,24,60,.6,c),box3(4,46,-.9,20,54,.9,'#ffe8a0'),sph3(0,63,0,2.8,'#e8c050',{n:7,m:5}));
const guDesk3=()=>[].concat(box3(-34,0,-10,34,18,10,'#6a4426'),box3(-37,18,-13,37,21,13,'#8a5e34'),box3(-24,21,-6,-8,22,6,'#f0e8d0'),box3(6,21,-4,14,26,4,'#8a2a24'),lat3(24,21,0,2,2,5,7,'#2a2a3a'));
/* the guild hall's front: a stone wall under a tiled roof, with two banners in the guild's colour */
const guHall3=c=>[].concat(box3(-76,0,-14,76,42,4,'#8a8478'),box3(-79,0,-16,-68,46,7,'#6e6a62'),box3(68,0,-16,79,46,7,'#6e6a62'),box3(-13,0,4,13,30,5,'#4a2e18'),box3(-16,30,4,16,33,6,'#6e6a62'),box3(-84,46,-20,84,50,12,shade(c,-25)),box3(-80,50,-16,80,54,7,c),box3(-74,54,-11,74,58,2,shade(c,18)),...[-42,42].map(x=>[].concat(box3(x-12,12,4,x+12,40,5,c),box3(x-7,18,5,x+7,32,5.6,'#ffe8a0'))));
const guSlab3=(w,d)=>[].concat(box3(-w,0,-d,w,1.4,d,'#8e897c'),box3(-w+3,1.4,-d+3,w-3,2,d-3,'#a09a8c'));
function guDraw(){if(state!=='town'||!P||!WO[P.zn]||rlIn(P)||RLD||!V3ON)return;const wx=WO[P.zn][0]+P.x,wy=WO[P.zn][1]+P.y,g=guAtW(wx,wy,900*VFR);if(!g)return;const o3=OX3,p3=OY3,gx=g.x,gy=g.y,me=guOK(g.k);
 const flat=(u,v,k,F)=>{OX3=OY3=0;U3(gx+u,gy+v);m3('gu:'+k,F,gx+u,gy+v,CAMYAW,8,false,{st:1})};
 const put=(u,v,k,F,o)=>{o=o||{};UP3.push({wx:gx+u,wy:gy+v,f:()=>{const x=gx+u,y=gy+v;OX3=OY3=0;U3(x,y);if(o.sh)sh3(x,y,o.sh);m3('gu:'+k,F,x,y,CAMYAW+(o.r||0),8,false,{st:1});if(o.lab){U1(x,y);tx(o.lab,x,y-(o.lh||44)*ZM,o.c||'#f8e0a0',11,'center');if(o.lab2)tx(o.lab2,x,y-(o.lh||44)*ZM+12,'#ff9a80',9,'center')}if(o.fx){U3(x,y);o.fx(x,y)}}})};
 if(g.pond){flat(GLP.pond[0],GLP.pond[1],'water',guWat3);flat(GLP.pond[0],GLP.pond[1],'pond',guPond3)}
 for(const [k,u,v] of g.b)flat(u,v+6,'slab',()=>guSlab3(46,38));
 /* low fences round the grounds, open to the south */
 for(let u=20;u<GDW;u+=40)put(u,4,'fn',()=>wall3('fence','#8a6440'));for(let v=24;v<GLH;v+=40)for(const u of[2,GDW-2])put(u,v,'fn',()=>wall3('fence','#8a6440'),{r:Math.PI/2});
 for(const u of[180,465])put(u,GLH-14,'fl'+g.c,()=>guFl3(g.c),{sh:6});
 put(GLP.hall[0],GLP.hall[1]+9,'hall'+g.c,()=>guHall3(g.c),{lab:g.n.toUpperCase(),lab2:me?'':SK[g.k]+' '+GUL,lh:78});put(GLP.desk[0],GLP.desk[1],'desk',guDesk3,{sh:16});
 const O=[WO[0][0],WO[0][1]],here=q=>{const x=O[0]+q.x-gx,y=O[1]+q.y-gy;return x>-1&&y>-1&&x<=GDW&&y<=GLH};
 for(const t of guT){if(!here(t))continue;const x=O[0]+t.x,y=O[1]+t.y+26;UP3.push({wx:x,wy:y,f:()=>{OX3=OY3=0;U3(x,y);if(t.dt>0){m3('tr3:stump',T3M.stump,x,y,CAMYAW,8,false,{st:1,sc:1.3});return}const v=tvOf(t.x,t.y);sh3(x,y,12*TSC*TVAR[v].s*.75);tfade(x,y,30);mTree('tr3:'+t.k,TREE3[t.k],x,y,TSC*.75,v);if(t.k==='magic')mglow(x,y,t.x);ctx.globalAlpha=1}})}
 for(const r of guR){if(!here(r))continue;const x=O[0]+r.x,y=O[1]+r.y+12,e=r.dt>0,ro=rockO(r);UP3.push({wx:x,wy:y,f:()=>{OX3=OY3=0;U3(x,y);sh3(x,y,16);m3('ore:'+(e?'x':r.k),()=>orock3(ro.c,e,r.k==='gem',ro.c2),x,y,CAMYAW,8,false,{st:1})}})}
 for(const q of guG){if(!here(q))continue;const u=O[0]+q.x-gx,v=O[1]+q.y-gy,e=q.dt>0;if(q.k==='herb')put(u,v+4,'herb'+q.t+(e?1:0),()=>herb3(q.t,e?1:0));
  else{const k=TRAPS.findIndex(t=>t.a.includes(q.a)),A_=ANI[q.a];put(u,v+4,'trap'+k,()=>trap3(k),{sh:14,lab:e?'SET':A_.n.toUpperCase(),lh:34,c:e?'#a0a090':'#c8f0a0'})}}
 for(const [k,u,v] of g.b){const b=WST[k];put(u,v,k,k==='range'?()=>smFurn('#b8a07a','#6a5038','#ffa040'):k==='forge'?()=>smFurn('#7a6a5a','#4a4038','#ff7a20'):k==='barrel'?T3M.phbarrel:T3M[k]||T3M.wbench,{sh:k==='forge'||k==='range'?20:0,lab:b?b.n.toUpperCase().replace(/ BENCH$/,''):k==='range'?'COOKING RANGE':k==='forge'?'FURNACE':'ANVIL',lh:k==='loom'||k==='forge'||k==='range'?72:k==='kiln'||k==='distill'?54:42,
   fx:k==='forge'||k==='range'?(x,y)=>litW(x,y+16,14,110,'255,140,60'):k==='kiln'||k==='cauldron'?(x,y)=>litW(x,y+17,8,110,'255,140,60'):0})}
 OX3=o3;OY3=p3}
