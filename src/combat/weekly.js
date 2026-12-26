/* the weekly challenge (the 1.0 plan; it2 2026-12-24, "start on 1-5" 2026-12-26): one special fight, the same for everybody, new every Monday (UTC).
   Mode 'week'. It is made from the week's number alone (wkDef): an arena `cur`, and MB = [three dungeons whose monsters come, two twists of WKTW],
   which online travels with the order like Mayhem's bosses. Endless waves, a boss every 5th; the score is per player, so a team has no head start.
   Every monster is fitted to the highest combat level in the fight (wkFit), so it is a fair fight at any level and scores can be compared.
   Part of the fight on every computer: + - * / and rnd only, and no state of its own. Only wkEnd (the save, G.wk) looks at the clock */
const WKTW=[{n:'Stampede',d:'Half again as many monsters, each a bit weaker',c:1.5,h:.75},{n:'Giants',d:'Fewer monsters, but huge health and heavier blows',c:.6,h:1.8,m:1.25},
 {n:'Quick feet',d:'Monsters move a third faster',s:1.33},{n:'Glass',d:'Monsters fall faster, and hit much harder',h:.6,m:1.45},
 {n:'No rest',d:'No healing between waves, and the next one comes at once',r:1},{n:'Boss parade',d:'A boss every 3rd wave instead of every 5th',b:3},
 {n:'Thick hides',d:'Monsters have far more health',h:1.4},{n:'Champions',d:'A mini-boss comes with every 2nd wave',e:2},
 {n:'Fury',d:'Monsters hit a third harder',m:1.3},{n:'Fading faith',d:'Prayers drain twice as fast',p:2}],WKX=[[0,1],[3,6]],WKA=9; /* WKX: twists that would cancel out. WKA: the arenas and monsters of the first nine dungeons (the dragon stays in its lair) */
const wkOn=()=>mode==='week',wkNow=t=>Math.floor((Math.floor((t==null?Date.now():t)/864e5)+3)/7),wkLeft=()=>((wkNow()+1)*7-3)*864e5-Date.now();
function wkDef(n){let s=(n*7919+13)%233280;const r=k=>{s=(s*9301+49297)%233280;return Math.floor(s/233280*k)};for(let i=0;i<4;i++)r(9);
 const L=[];while(L.length<4){const i=r(WKA);if(!L.includes(i))L.push(i)}let a,b;do{a=r(WKTW.length);b=r(WKTW.length)}while(a===b||WKX.some(x=>x.includes(a)&&x.includes(b)));return {n,a:L[0],mb:[L[1],L[2],L[3],a,b]}}
const wkOK=(a,mb)=>isI(a,0,WKA-1)&&Array.isArray(mb)&&mb.length===5&&mb.every((v,i)=>isI(v,0,i<3?WKA-1:WKTW.length-1));
/* the twists of this fight, multiplied together (or the first one that has it) */
const wkM=k=>{let v=1;for(const i of [MB[3],MB[4]])if(WKTW[i]&&WKTW[i][k])v*=WKTW[i][k];return v},wkV=(k,o)=>{for(const i of [MB[3],MB[4]])if(WKTW[i]&&WKTW[i][k])return WKTW[i][k];return o};
/* how strong monsters are at combat level L: between the dungeons meant for the levels around it */
let WKC=null;const WKD={};AREAS.slice(0,WKA).forEach((a,i)=>[...a.pool.map(q=>q[0]),a.mini,a.boss].forEach(t=>{if(WKD[t]==null)WKD[t]=i}));
const wkLvl=()=>{let l=1;for(const p of PL)if(p&&!p.left&&inF(p)&&p.kit.cl>l)l=p.kit.cl;return l};
function wkFit(L){if(WKC&&WKC.L===L)return WKC;const X=AREAS.slice(0,WKA).map(a=>recCmb(a.adv));let i=0;while(i<WKA-2&&L>=X[i+1])i++;
 const f=L<X[0]?0:L>X[i+1]?1:(L-X[i])/(X[i+1]-X[i]),q=L<X[0]?Math.max(.5,L/X[0]):L>X[WKA-1]?1+(L-X[WKA-1])*.012:1,w={L,i:L>=X[WKA-1]?WKA-1:i};
 for(const k of ['p','m','b'])w[k]=[0,1].map(j=>(DGST[i][k][j]+(DGST[i+1][k][j]-DGST[i][k][j])*f)*q);return WKC=w}
const wkI=()=>wkFit(wkLvl()).i; /* coins and bones like that dungeon's */
function wkFight(t){if(WKD[t]==null)return [1,1];const r=mLift(t,WKD[t],wkFit(wkLvl()),.01);return [r[0]*wkM('h'),r[1]*wkM('m')]}
function spawnWeek(){revive();wave++;const L=MB.slice(0,3),sc=1+wave*.08,n=Math.max(2,Math.min(36,Math.round((3+wave)*wkM('c')*(1+.5*(NP-1))))),bs=wave%wkV('b',5)===0,ms=!bs&&wave%wkV('e',1e9)===0;
 for(let i=0;i<n;i++){const a=L[SR(0,2)],pl=AREAS[a].pool;addEnemy(pl[SR(0,pl.length-1)][0],sc).ai=a}
 let b='';if(bs||ms){const a=L[SR(0,2)];b=bs?AREAS[a].boss:AREAS[a].mini;addEnemy(b,sc).ai=a}
 say('Wave '+wave+(b?': '+T[b].nm+'!':''),2.5);if(b&&!quiet)sfx('boss')}
const wkPts=t=>Math.round((T[t].boss?200:T[t].mini?60:10)*(1+wave*.1)/NP);
/* what a week pays, once each, for clearing this many waves: coins by combat level */
const WKW=[5,10,15],WKP=[1000,2500,5000],wkPay=(i,l)=>Math.round(WKP[i]*(.2+.8*Math.min(99,l)/99)/50)*50;
const wkMine=()=>{const w=wkNow();if(!G.wk||typeof G.wk!=='object'||G.wk.w!==w)return {w,s:0,v:0,r:0};return G.wk};
let WKGOT=0;
function wkEnd(){WKGOT=0;const w=wkNow(),q=wkDef(w);if(cur!==q.a||MB.join()!==q.mb.join())return; /* last week's fight: too late */
 const o=G.wk=Object.assign({},wkMine());newBest=mS>o.s;if(newBest){o.s=mS;o.v=wave}
 WKW.forEach((n,i)=>{if(wave-1>=n&&!(o.r>>i&1)){o.r|=1<<i;WKGOT+=wkPay(i,cmbLv(G))}});G.bank+=WKGOT}
/* the page at Captain Garrick (WKPG), and the short version beside the best scores */
let WKPG=false;
const wkEnds=()=>{const h=Math.max(1,Math.ceil(wkLeft()/36e5));return h>48?Math.floor(h/24)+' days':h+(h===1?' hour':' hours')};
function drawWeek(){const q=wkDef(wkNow()),o=wkMine(),ok=!!(G.clr[0]||G.kc[0]),cl=cmbLv(G);
 card(24,84,460,372);tx("THIS WEEK'S CHALLENGE",254,112,'#ffd860',18,'center');tx('The same fight for everyone. A new one in '+wkEnds()+'.',254,132,'#bbb',11,'center');
 tx('Where',44,162,'#999',11);tx(AREAS[q.a].n,130,162,'#fff',13);tx('Monsters',44,186,'#999',11);q.mb.slice(0,3).forEach((i,k)=>tx('from '+AREAS[i].n,130,186+k*18,'#fff',12));
 tx('Twists',44,248,'#999',11);q.mb.slice(3).forEach((i,k)=>{inset(40,258+k*50,428,44);tx(WKTW[i].n,54,276+k*50,'#ff9a60',14);tx(WKTW[i].d,54,293+k*50,'#ddd',11)});
 ['Monsters are fitted to your combat level: a fair fight for all.','Endless waves with a boss every '+(WKTW[q.mb[3]].b||WKTW[q.mb[4]].b||5)+(WKTW[q.mb[3]].b||WKTW[q.mb[4]].b?'rd':'th')+' one. You keep your pouch.','In a team, every player gets an equal share of the score.'].forEach((l,k)=>tx(l,44,378+k*18,'#bbb',10));
 card(500,84,276,372);tx('YOUR WEEK',638,112,'#ffd860',15,'center');tx(o.s?o.s.toLocaleString('en-US'):'No score yet',638,146,o.s?'#fff':'#aaa',o.s?24:15,'center');if(o.s)tx('best score, on wave '+o.v,638,166,'#bbb',11,'center');
 tx('Once a week, for clearing',638,196,'#ddd',11,'center');WKW.forEach((n,i)=>{const y=206+i*36,d=o.r>>i&1;inset(516,y,244,30,d?'#24401e':null);tx(n+' waves',528,y+20,'#fff',12);tx(d?'PAID':wkPay(i,cl).toLocaleString('en-US')+' coins',750,y+20,d?'#8f8':'#e8c020',12,'right')});
 btn(24,H-54,140,38,'< Dungeons',()=>{WKPG=false});
 btn(538,330,200,42,ok?'Start':'Locked',()=>goFight(q.a,'week'),'#3a5a30',!ok);if(!ok)tx('Beat the Goblin King first',638,390,'#f88',11,'center');
 btn(538,400,200,32,'Best scores',()=>{open({id:'lb',n:'Leaderboards'});LBPG=2},'#5a4a20')}
