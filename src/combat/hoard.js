/* ===== the Sunken Hoard ===== (it2, 2026-12-17: "a dungeon with unique mechanics focused around getting gold. this dungeon should give more gold than
   the others so this place can be a gold farm"). The fifth dungeon with floors (floors 20-24 in SPF): Captain Redtide's treasure, sunk in a sea cave by
   his stronghold in Emerald Reach. Gold is the mechanic. Piles of gold come up through the wet sand while there are monsters about; walk over one and
   its coins are the team's, shared like any coins. But every pile makes the team greedier (HDP.gr, at most HDGM): the hoard's monsters hit harder and
   move faster the greedier you are, and everything pays more. Greed fades a point every HDDC steps. Its bosses are cursed treasure-keepers: they take
   HDB0 + HDBK x greed of your damage, so a timid team barely scratches them, and every HDCS steps they fling a coin storm of piles round themselves.
   Coin drops pay HDCX times what they would elsewhere.
   Part of the lockstep fight: whole steps, SR / rnd, + - * / sqrt only. HDP = the floor's state (null elsewhere): {k steps, g: piles [x, y, size 1-2,
   steps left], gr greed, nt steps till the next pile, dc steps till greed fades, cs steps till the next coin storm} */
let HDP=null;
const HDN='The Sunken Hoard',HDMX=10,HDGM=10,HDDC=900,HDCS=720,HDLF=600,HDB0=.4,HDBK=.12,HDGD=.06,HDGS=.02,HDGC=.1,HDCX=2;
const hdOn=()=>spOn()&&dgI()===4,hdOnW=o=>(o.mode==='spire'||o.mode==='sboss')&&Math.floor(o.cur/SPFN)===4;
const hdMul=()=>HDP?Math.min(1.6,HDB0+HDBK*HDP.gr):1; /* how much of your damage a keeper takes */
DGN.push({n:HDN,s:'Hoard',id:'hdk',z:0,x:HDDX,y:HDDY,go:'Dive in',door:'ENTER THE HOARD',end:'The hoard is yours, curse and all!',hc:'#ffe08a',
 col:['#e8c860','#ffd84a','#f0b040','#ffe890','#ff9a3a'],tip:'Grab the gold piles for coins, but every pile makes you greedier: monsters hit harder. The keepers only bleed for the greedy.'});
SPF.push(
 {n:'The Wet Steps',rec:99,lv:90,pool:[['hd1m',1],['hd1m',1],['hd1r',2],['hd1g',3]],boss:'hdb1',bonus:520000,ci:9},
 {n:'Smugglers\' Gallery',rec:99,lv:94,pool:[['hd2m',1],['hd2m',1],['hd2r',2],['hd2g',3]],boss:'hdb2',bonus:600000,ci:9},
 {n:'The Wreck',rec:99,lv:98,pool:[['hd3m',1],['hd3m',1],['hd3r',2],['hd3g',3]],boss:'hdb3',bonus:690000,ci:9},
 {n:'Pearl Grotto',rec:99,lv:102,pool:[['hd4m',1],['hd4m',1],['hd4r',2],['hd4g',3]],boss:'hdb4',bonus:800000,ci:9},
 {n:'The Hoard',rec:99,lv:106,pool:[['hd5m',1],['hd5m',1],['hd5r',2],['hd5g',3]],boss:'hdb5',bonus:950000,ci:9});
/* the drowned crew: cutlass hands, pistoleers and sea-witches, stronger floor by floor */
[[270,38],[290,40],[310,42],[335,45],[360,48]].forEach(([hp,d],i)=>{const f=i+1,
 N=[['Drowned deckhand','Drowned pistoleer','Brine witch'],['Smuggler cutthroat','Smuggler gunner','Smuggler hexer'],['Wreck boarder','Wreck musketeer','Wreck priest'],['Pearl diver','Pearl harpooner','Pearl siren'],['Hoard guard','Hoard gunner','Hoard warlock']][i],
 c=['#5a7a6a','#6a5a4a','#4a5a6a','#7a8a9a','#a8883a'][i];
 T['hd'+f+'m']={nm:N[0],s:'melee',hp,sp:88,d,r:12,c,a:'goblin'};T['hd'+f+'r']={nm:N[1],s:'ranged',hp:Math.round(hp*.8),sp:76,d:d+1,r:11,c,a:'archer'};T['hd'+f+'g']={nm:N[2],s:'magic',hp:Math.round(hp*.82),sp:68,d:d+1,r:11,c,a:'wizard'}});
Object.assign(T,{ /* hd: which floor's keeper */
 hdb1:{nm:'Bosun Barnacle',s:'melee',hp:8200,sp:90,d:98,r:24,c:'#5a7a6a',boss:1,hd:1,a:'giant'},
 hdb2:{nm:'Mother Sly, the Smuggler Queen',s:'ranged',hp:9000,sp:84,d:90,r:22,c:'#6a4a3a',boss:1,hd:2,rof:.9,a:'archer'},
 hdb3:{nm:'The Wreck-Hulk',s:'melee',hp:11000,sp:76,d:108,r:28,c:'#4a4a3a',boss:1,hd:3,a:'giant'},
 hdb4:{nm:'Pearlmaw the Siren',s:'magic',hp:11500,sp:80,d:100,r:24,c:'#8aa8c8',boss:1,hd:4,a:'wizard'},
 hdb5:{nm:'Captain Redtide\'s Ghost',s:'melee',hp:15000,sp:96,d:118,r:27,c:'#a8883a',boss:1,hd:5,a:'giant'}});
[[90,170],[94,178],[98,186],[102,194],[106,204]].forEach(([m,b],i)=>{for(const k of['m','r','g'])CL['hd'+(i+1)+k]=m;CL['hdb'+(i+1)]=b});
Object.assign(ZSP,{hdb1:[8,6,8,4,'Anchor drop'],hdb2:[7,7,9,5,'Powder keg'],hdb3:[8,6,8,4,'Hull crash'],hdb4:[3,7,9,5,'Pearl rain'],hdb5:[8,5,7,4,'Broadside']});
/* ---- the gold ---- */
const hdNew=()=>({k:0,g:[],gr:0,nt:180,dc:HDDC,cs:HDCS});
function hdPile(x,y,v){if(HDP.g.length<HDMX){const o={x,y};arKeep(o,30);HDP.g.push([Math.round(cl(o.x,AX0+30,AX1-30)),Math.round(cl(o.y,AY0+40,AY1-30)),v,HDLF])}} /* (always on the floor) */
/* a pile is picked up: its coins are shared by the team like any coins (each computer pays its own player), and the team gets greedier */
function hdTake(p,g){const q=HDP,team=PL.filter(o=>inF(o)&&!o.away),n=team.length||1,raw=g[2]*SR(120,220)*(1+(cur%SPFN)*.3)*(1+HDGC*q.gr)*HDCX/CSLOW;
 q.gr=Math.min(HDGM,q.gr+g[2]);q.dc=HDDC;
 for(const o of team){const c=Math.max(1,Math.round(raw*(1+o.kit.coin)/n*(mine(o)?dv('gold'):1)));if(mine(o)){G.purse=(G.purse||0)+c;run+=c;splat(P.x,P.y-34,'+'+c,'#ffd84a')}}
 FX.push({x:g[0],y:g[1],r:30+g[2]*10,t:.25,col:'#ffd84a'});if(!quiet){sfx('coin',60);if(q.gr>=HDGM&&p===P)say('You are as greedy as you can get!',1.5)}}
function hdStep(){const q=HDP;q.k++;if(OVER||EXT>0)return;
 if(E.some(e=>e.hp>0&&!(e.intro>0))&&--q.nt<=0){q.nt=SR(150,260);hdPile(SR(AX0+50,AX1-50),SR(AY0+60,AY1-40),SR(1,4)>3?2:1)}
 for(const g of q.g)g[3]--;
 for(const p of PL){if(!inF(p)||p.ghost||p.away)continue;for(const g of q.g)if(g[3]>0&&dist(p.x,p.y,g[0],g[1])<24+g[2]*4){hdTake(p,g);g[3]=0}}
 q.g=q.g.filter(g=>g[3]>0);
 if(q.gr>0&&--q.dc<=0){q.gr--;q.dc=HDDC}
 const b=E.find(e=>T[e.t].hd&&e.hp>0&&!(e.intro>0));if(b&&--q.cs<=0){q.cs=HDCS;for(let i=0;i<5;i++){const a=i*1.2566+SR(0,60)/100,r=SR(90,200);hdPile(Math.round(b.x+dcos(a)*r),Math.round(b.y+dsin(a)*r),2)}
  FX.push({x:b.x,y:b.y,r:160,t:.4,col:'#ffd84a'});if(!quiet){say(T[b.t].nm.split(',')[0]+' flings a coin storm!',2);sfx('coin',80)}}}
/* a world copy's hoard from another computer: rebuilt, or undefined = refused */
function hdClean(v,on){if(!on)return null;if(!v||typeof v!=='object')return undefined;
 if(!Array.isArray(v.g)||v.g.length>HDMX||!v.g.every(g=>Array.isArray(g)&&g.length===4&&isI(g[0],-200,1500)&&isI(g[1],-200,1500)&&isI(g[2],1,2)&&isI(g[3],0,HDLF)))return undefined;
 if(!isI(v.k,0,1e9)||!isI(v.gr,0,HDGM)||!isI(v.nt,-2,300)||!isI(v.dc,-2,HDDC)||!isI(v.cs,-2,HDCS))return undefined;
 return {k:v.k,g:v.g.map(g=>g.slice()),gr:v.gr,nt:v.nt,dc:v.dc,cs:v.cs}}
const hdHash=add=>{const q=HDP;add(q.k);add(q.gr);add(q.nt);add(q.dc);add(q.cs);for(const g of q.g){add(g[0]);add(g[1]);add(g[2]);add(g[3])}};
/* ---- drawing ---- */
/* the floors: wet sand and rock, pools of sea water, coins trodden in */
function hdBg(f){const P_=[['#7a7a62','#72725a','#3a3a2a','#4a8a8a'],['#6a5a48','#625240','#2e2418','#4a7a7a'],['#5a5446','#524c3e','#26221a','#3a6a7a'],['#7a8a8a','#728282','#34403e','#6ac8d8'],['#8a7448','#826c40','#3a2e14','#4a8a8a']][f];
 return mkBg(P_[0],P_[1],P_[2],g=>{for(let i=0;i<9;i++){const x=AX0+60+Math.random()*(AX1-AX0-120),y=AY0+60+Math.random()*(AY1-AY0-120),rx=30+Math.random()*50;g.fillStyle=P_[3];g.globalAlpha=.55;g.beginPath();g.ellipse(x,y,rx,rx*.55,Math.random()*3,0,7);g.fill();g.globalAlpha=.35;g.fillStyle='#e8f8f8';g.fillRect(x-rx*.4,y-2,rx*.5,2);g.globalAlpha=1}
  for(let i=0;i<140;i++){const x=AX0+Math.random()*(AX1-AX0),y=AY0+Math.random()*(AY1-AY0);g.fillStyle=Math.random()<.5?'#d8b040':'#b88a28';g.fillRect(x,y,3,2)} /* coins */
  for(let i=0;i<40;i++){const x=AX0+Math.random()*(AX1-AX0),y=AY0+Math.random()*(AY1-AY0);g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y,6+Math.random()*10,4,0,0,7);g.fill()}})}
/* the piles on the floor: bigger ones for size 2, fading out in their last 2 s */
function hdFloor(){const t=performance.now()/1000;ctx.save();for(const g of HDP.g){const [x,y,v,l]=g,r=10+v*6;ctx.globalAlpha=l<120?.4+.6*Math.abs(Math.sin(t*8)):1;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+3,r+3,(r+3)*.45,0,0,7);ctx.fill();
  ctx.fillStyle='#9a6a10';ctx.beginPath();ctx.ellipse(x,y,r,r*.55,0,0,7);ctx.fill();ctx.fillStyle='#e8b830';ctx.beginPath();ctx.ellipse(x,y-r*.25,r*.82,r*.5,0,0,7);ctx.fill();
  ctx.fillStyle='#ffe070';ctx.beginPath();ctx.ellipse(x-r*.15,y-r*.45,r*.5,r*.3,0,0,7);ctx.fill();
  for(let k=0;k<3;k++){const a=t*2+k*2.1+x,s=(Math.sin(a*1.7)+1)/2;ctx.fillStyle='rgba(255,255,220,'+s+')';ctx.fillRect(x+Math.cos(a)*r*.6-1,y-r*.4+Math.sin(a)*r*.2-4,2,6);ctx.fillRect(x+Math.cos(a)*r*.6-3,y-r*.4+Math.sin(a)*r*.2-2,6,2)}}ctx.restore()}
/* the greed meter */
function hdHud(){const q=HDP,k=q.gr/HDGM,x=W/2-160,y=H-146; /* over the food bar, clear of the boss bar at the top */ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);ctx.fillStyle='rgba(20,14,4,.75)';ctx.fillRect(x-4,y-4,328,30);
 ctx.fillStyle='#3a2a0a';ctx.fillRect(x,y+10,320,8);const g=ctx.createLinearGradient(x,0,x+320,0);g.addColorStop(0,'#ffe070');g.addColorStop(1,'#e04a1a');ctx.fillStyle=g;ctx.fillRect(x,y+10,320*k,8);
 for(let i=1;i<HDGM;i++){ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(x+i*32,y+10,1,8)}
 tx('GREED '+q.gr+'  ·  foes +'+Math.round(q.gr*HDGD*100)+'% dmg  ·  keepers take '+Math.round(hdMul()*100)+'%',W/2,y+6,k>.6?'#ffb080':'#ffe8a0',9,'center');ctx.restore()}
/* a treasure in the bag: 1 goblet, 2 chalice, 3 crown, 4 idol, 5 chest, 6 necklace */
function hdTIcon(i){const gd='#e8b830',dk='#8a6010',lt='#fff0a0',P_=(c,L)=>{ctx.fillStyle=c;ctx.beginPath();L.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()};
 if(i===1||i===2){P_(dk,[[-9,-14],[9,-14],[6,-2],[2,0],[2,8],[8,12],[-8,12],[-2,8],[-2,0],[-6,-2]]);P_(gd,[[-7,-13],[7,-13],[5,-3],[1,-1],[1,9],[6,11],[-6,11],[-1,9],[-1,-1],[-5,-3]]);ctx.fillStyle=lt;ctx.fillRect(-5,-12,3,8);
  if(i===1){ctx.fillStyle='#d8d8c8';for(const [x,y] of [[4,-8],[-3,5],[5,9]]){ctx.beginPath();ctx.arc(x,y,2.2,0,7);ctx.fill()}}else{ctx.fillStyle='#f8f0f0';for(let k=0;k<5;k++){ctx.beginPath();ctx.arc(-5+k*2.5,-6+(k%2),1.6,0,7);ctx.fill()}}}
 else if(i===3){P_(dk,[[-13,8],[-14,-8],[-7,-1],[0,-12],[7,-1],[14,-8],[13,8]]);P_(gd,[[-11,7],[-12,-5],[-6,1],[0,-9],[6,1],[12,-5],[11,7]]);ctx.fillStyle='#3a8a6a';ctx.fillRect(-11,4,22,3);ctx.fillStyle='#e04a4a';ctx.beginPath();ctx.arc(0,1,2.4,0,7);ctx.fill();ctx.fillStyle='#4a8a7a';ctx.fillRect(-12,9,24,2)}
 else if(i===4){ctx.fillStyle=dk;ctx.beginPath();ctx.ellipse(0,-6,8,9,0,0,7);ctx.fill();ctx.fillStyle=gd;ctx.beginPath();ctx.ellipse(0,-7,6.5,7.5,0,0,7);ctx.fill();ctx.strokeStyle=gd;ctx.lineWidth=3;ctx.lineCap='round';for(let k=0;k<6;k++){const a=Math.PI*(.15+k*.14);ctx.beginPath();ctx.moveTo(Math.cos(a)*4,1);ctx.quadraticCurveTo(Math.cos(a)*12,8,Math.cos(a)*14+(k%2?3:-3),14);ctx.stroke()}ctx.fillStyle='#2a1a08';ctx.fillRect(-4,-8,2,2);ctx.fillRect(2,-8,2,2)}
 else if(i===5){ctx.fillStyle='#4a2a14';ctx.fillRect(-14,-6,28,18);ctx.fillStyle='#6a3e1e';ctx.fillRect(-13,-5,26,7);P_('#3a2010',[[-14,-6],[14,-6],[12,-13],[-12,-13]]);ctx.fillStyle=gd;ctx.fillRect(-14,-1,28,2);ctx.fillRect(-2,-4,4,6);
  ctx.fillStyle='#1a1a1a';for(const [x,y] of [[-8,-11],[-2,-12],[4,-11],[9,-12]]){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill()}ctx.fillStyle='#8a8a7a';for(const [x,y] of [[-8,-11],[4,-11]]){ctx.beginPath();ctx.arc(x,y,1.4,0,7);ctx.fill()}}
 else{ctx.strokeStyle=gd;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,-6,11,.2,Math.PI-.2);ctx.stroke();for(let k=0;k<7;k++){const a=.3+k*.42;ctx.fillStyle=k%2?'#4ad8a8':'#2a9a7a';ctx.beginPath();ctx.arc(Math.cos(a)*11,-6+Math.sin(a)*11,2.6,0,7);ctx.fill()}ctx.fillStyle='#6af0c0';ctx.beginPath();ctx.moveTo(0,6);ctx.lineTo(5,11);ctx.lineTo(0,16);ctx.lineTo(-5,11);ctx.fill()}}
/* the arenas: wet rock walls, open chests, heaps of gold and a broken mast */
const hdChest3=()=>[].concat(box3(-14,0,-9,14,12,9,'#4a2a14'),box3(-14,12,-9,14,14,9,'#c8a030'),grp3({y:14,z:-9,rx:-.9},box3(-14,0,0,14,3,16,'#5a3418')),sph3(0,12,0,9,'#e8b830',{n:8,m:5,sy:.45})),
 hdGold3=()=>[].concat(sph3(0,0,0,16,'#c8981e',{n:10,m:6,sy:.5}),sph3(-5,4,3,9,'#e8b830',{n:8,m:5,sy:.5}),sph3(6,3,-2,7,'#ffd860',{n:8,m:5,sy:.5})),
 hdMast3=()=>[].concat(grp3({rz:.35},lat3(0,0,0,4,3.4,60,6,'#5a3e22')),box3(-20,40,-1,14,42,1,'#4a3218'),box3(-18,30,-.3,8,40,.3,'#c8c0a8'));
Object.assign(PROP3,{hdchest:hdChest3,hdgold:hdGold3,hdmast:hdMast3});
ARN3S.push(...['#4a5a52','#5a4a3a','#3e3e34','#5a6a70','#6a5a34'].map((c,i)=>({w:'stone',c,p:[['hdgold',70,100],['hdchest',730,100],['hdchest',70,500],['hdgold',730,500],...(i===2||i===4?[['hdmast',400,60]]:[['hdgold',60,290],['hdchest',740,290]])]})));
/* the drowned crew */
{const a1=['#3a5a4a','#4a3a2a','#3a4a5a','#5a7080','#7a5a20'],a2=['#8ab8a0','#a88a5a','#8aa0c0','#c8e8f0','#ffd84a'],sk=['#8aa898','#c8a888','#9aa8a0','#b8d0d8','#a8b898'];
 for(let i=0;i<5;i++){const f=i+1,o={sk:sk[i],eye:'#e8f8e0',bot:shade(a1[i],-20),boot:'#2a2018'};
  MON3['hd'+f+'m']={...o,h:1.02,top:a1[i],arm:sk[i],hood:shade(a1[i],-24),belt:a2[i],wp:'sword',wc:'#c8c8d0'};
  MON3['hd'+f+'r']={...o,h:.98,top:a1[i],arm:a1[i],hood:shade(a1[i],-16),belt:a2[i],wp:'bow',bowc:'#5a3a1a'};
  MON3['hd'+f+'g']={...o,h:1,robe:a1[i],trim:a2[i],top:a1[i],arm:a1[i],hood:shade(a1[i],-20),wp:'staff',orb:a2[i],wc:'#2a2018',fem:i%2}}
 Object.assign(MON3,{
  hdb1:{h:1.55,shw:1.3,th:1.3,sk:'#7a9a88',top:'#3a5a4a',bot:'#2a3a32',arm:'#7a9a88',boot:'#1a2018',beard:'#4a6a5a',eye:'#e8f8e0',belt:'#8a6a2a',wp:'maul',wc:'#5a5a5a'},
  hdb2:{h:1.4,fem:1,sk:'#c8a888',top:'#6a3a2a',bot:'#3a2a1e',arm:'#c8a888',boot:'#2a1a10',hair:{s:2,c:'#2a1a12'},hood:'#4a2418',eye:'#2a1a10',belt:'#e8b830',cape:'#2a1a12',wp:'bow',bowc:'#3a2a1a'},
  hdb3:{h:1.8,shw:1.4,th:1.4,sk:'#5a5a48',top:'#4a4a3a',bot:'#3a3a2a',arm:'#5a5a48',boot:'#2a2a1e',head:'block',eye:'#ffd84a',eg:1,belt:'#6a4a2a',wp:'fist'},
  hdb4:{h:1.5,fem:1,sk:'#a8c8d8',robe:'#4a7a9a',trim:'#f0f0ff',top:'#4a7a9a',arm:'#a8c8d8',hair:{s:5,c:'#3a8a9a'},eye:'#c8f8ff',eg:1,wp:'staff',orb:'#f8f8ff',wc:'#c8b8a0'},
  hdb5:{h:1.7,shw:1.25,sk:'#c8d8c0',top:'#8a1a1a',bot:'#2a1a1a',arm:'#8a1a1a',boot:'#1a1008',beard:'#8a8a7a',eye:'#ffe070',eg:1,belt:'#e8b830',cape:'#3a0a0a',helm:{c:'#1a1a1a'},wp:'gsword',wc:'#e8d8a0'}})}
/* ---- the grounds by Redtide Stronghold: a dark sea cave in a mound of wet rock, torches either side, a chest left on the beach ---- */
function hdCave3(){const F=[],a=(...A)=>{for(const L of A)for(const q of L)F.push(q)},r1='#3a3a36',r2='#4a4a44',r3='#2a2a26';
 a(sph3(0,0,-20,110,r1,{n:12,m:6,sy:.62,sz:.5}),sph3(-60,0,0,60,r2,{n:10,m:5,sy:.7}),sph3(66,0,-4,56,r2,{n:10,m:5,sy:.75}),sph3(10,40,-30,64,r3,{n:10,m:5,sy:.6}));
 a(box3(-34,0,22,34,58,30,'#0a0c0e'),lat3(0,0,30,34,30,2,10,'#0e1416'),box3(-30,0,30,30,2,46,'#2a5a6a')); /* the mouth, and sea water running out of it */
 for(const x of [-26,-10,10,26])a(lat3(x,58,26,3,0,-10,4,'#5a6a5a')); /* drips of weed */
 a(box3(-44,34,28,-40,58,32,'#6a4a2a'),box3(40,34,28,44,58,32,'#6a4a2a'),box3(-46,58,30,46,62,34,'#5a3a1e')); /* old timbers holding it up */
 a(grp3({x:-8,y:62,z:33},box3(-20,0,0,20,12,1,'#2a1a10'),box3(-16,3,1,16,9,1.4,'#e8b830',1))); /* a board: THE HOARD in gold */
 return F}
function hdTorch3(){return [].concat(lat3(0,0,0,2.4,2,40,6,'#4a3420'),lat3(0,40,0,4,5,5,6,'#2a1a10'),lat3(0,45,0,4.4,0,13,6,'#ffb040',{e:1}),lat3(0,45,0,2.4,0,8,5,'#fff0a0',{e:1}))}
let HDGR=null;
function hdGround(){if(!HDGR){const D_=HDG,w=D_.x1-D_.x0+40,h=D_.y1-D_.y0+40,c=HDGR=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');let sd=211;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<900;i++){const x=20+r()*(w-40),y=20+r()*(h-40),v=Math.floor(r()*30);g.fillStyle='rgb('+(110+v)+','+(104+v)+','+(88+v)+')';g.beginPath();g.ellipse(x,y,3+r()*5,2+r()*3,r()*3,0,7);g.fill()} /* shingle */
  const px=D_.sx-D_.x0+20,y0=HDDY-D_.y0;g.fillStyle='rgba(42,90,106,.55)';g.beginPath();g.ellipse(px,y0+10,40,70,0,0,7);g.fill(); /* water running out */
  for(let i=0;i<30;i++){g.fillStyle=r()<.5?'#e8b830':'#c8981e';g.fillRect(px-50+r()*100,y0-10+r()*120,3,2)}} /* coins washed out */
 ctx.drawImage(HDGR,HDG.x0-20,HDG.y0-20)}
function hdWorld(px,py){const g=HDG;if(!g||!V3W||RLD||Math.abs(g.sx-px)>1100*VFR||Math.abs(g.sy+120-py)>1000*VFR)return;OX3=OY3=0;G3();hdGround();
 const L=[{k:'hdcave',x:g.sx,y:g.sy+10,mk:hdCave3,lab:HDN.toUpperCase(),lh:130,sh:0},{k:'hdtorch',x:g.sx-70,y:HDDY,mk:hdTorch3,sh:6},{k:'hdtorch',x:g.sx+70,y:HDDY,mk:hdTorch3,sh:6},{k:'hdchest',x:g.sx-110,y:HDDY+70,mk:hdChest3,sh:12},{k:'hdgold',x:g.sx+120,y:HDDY+90,mk:hdGold3,sh:10}];
 for(const [x,y] of [[g.sx-70,HDDY],[g.sx+70,HDDY]])litW(x,y,40,130,'255,180,80');
 stand3(0,L);dgDoorSign(0)}
