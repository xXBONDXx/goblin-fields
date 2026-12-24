/* ===== Castle Draymoor ===== (it2, 2026-12-23: "in the mire a dracula esque castle"; a dark forest, level 60 to 75, the vampire inside). Its ground
   plan is world/vampire-grounds.js. Here: its creatures (ANI, HUNT), Count Vesper Draymoor and his attacks (vhStep, part of the online world: SR / rnd,
   dsin / dcos, + - * / and sqrt only), and how it all looks. His attacks lie on the ground in RZ (world/realm-bosses.js: kinds 0, 1 and 17).
   Loaded before world/realm.js, which puts the Forgotten Realm's creatures at the end of HUNT. They have no doubles there (nrl) */
{const m=(t,n,cl,s,o)=>{ANI[t]=Object.assign({n:n+' (lvl '+cl+')',lv:1,xp:0,b:'semi',p:0,hide:'claw',mon:1,cl,rg:'blood',nrl:1},s,o||{})};
 m('vwolf','Gloom wolf',60,{hp:620,d:32,sp:135,r:14,c:'#2a2630'});m('vhbat','Vampire bat',60,{hp:480,d:30,sp:125,r:10,c:'#4a3a4a'});
 m('vthrall','Blood thrall',63,{hp:760,d:34,sp:90,r:13,c:'#8a7a80'});m('vknight','Crimson knight',67,{hp:1050,d:38,sp:80,r:15,c:'#6a1420'},{big:1});
 m('vmage','Blood mage',69,{hp:760,d:38,sp:85,r:12,c:'#8a1424',rng:195,mag:1});m('vbride','Vampire bride',71,{hp:900,d:41,sp:125,r:12,c:'#e8e0e4'});
 m('vcount','Count Vesper Draymoor',75,{hp:4200,d:38,sp:92,r:21,c:'#8a0a18'},{b:'agg',mb:1,big:1,vb:1});}
Object.assign(CAVE3,{
 vwolf:{...ANI3.wolf,h:1.5,c:'#2a2630',lc:'#1e1a24',hd:ahd('#2a2630',{ears:3.2,ew:1.2,ml:6.6,mw:1.3,sn:'#5a2028'})},vhbat:{bat:1,h:1},
 vthrall:{...CAVE3.ghoul,h:1.15,th:1,sk:'#c8bcc0',top:'#3a2a30',bot:'#241c22',arm:'#c8bcc0',eye:'#ff4040'},
 vknight:{hum:1,h:1.4,th:1.25,sk:'#d8ccd0',top:'#3a3a46',bot:'#2a2a34',arm:'#4a4a58',boot:'#16161c',helm:{c:'#4a1a22'},eye:'#ff3030',eg:1,wp:'gsword',wc:'#c8c0cc',cape:'#6a0c18'},
 vmage:{...MON3.wizard,hum:1,h:1.1,robe:'#3a0814',trim:'#c8a040',top:'#4a0c1a',arm:'#4a0c1a',sk:'#e0d4d8',orb:'#ff3048',hat:undefined,hood:'#2a0610'},
 vbride:{hum:1,h:1.1,fem:1,sk:'#ece4e8',top:'#e4dce0',robe:'#d8ccd4',trim:'#8a0a18',arm:'#ece4e8',boot:'#c8bcc4',hair:{s:3,c:'#1a1016'},eye:'#ff2a2a',eg:1,wp:'fist'},
 vcount:{hum:1,h:1.8,th:1.1,sk:'#ece4e4',top:'#160a10',bot:'#100a0e',arm:'#160a10',boot:'#080608',hair:{s:1,c:'#0c0a0c'},eye:'#ff2020',eg:1,cape:'#8a0a18',trim:'#d8b040',belt:'#8a0a18',wp:'fist'}});
/* where they are (zone 27's units). The 1 keeps them where they are put: they may stand close together in here */
/* what stood where the castle is now moves out of its walls */
HUNT.forEach((h,i)=>{if(h[0]===27&&vhIn(WO[27][0]+h[2],WO[27][1]+h[3],60))h[3]=800+i%5*30});
const VHB0=HUNT.length;HUNT.push([27,'vcount',500,130,1]); /* the Count comes first: VHB0 is his place in A */
for(const [t,L] of [['vbride',[[270,190],[730,190]]],['vmage',[[400,270],[600,270]]],['vthrall',[[190,430],[810,430],[240,570],[760,570]]],['vknight',[[410,430],[590,430]]],
 ['vhbat',[[100,300],[900,300],[1080,380],[300,740]]],['vwolf',[[160,860],[420,900],[1130,240],[1090,520]]]])for(const [x,y] of L)HUNT.push([27,t,x,y,1]);
if(PROPS[27])PROPS[27]=PROPS[27].filter(q=>!vhIn(WO[27][0]+q.x,WO[27][1]+q.y,20));
/* the Count's own treasure (last in ARTS, so nobody's artifacts change) */
ARTS.push({n:'Signet of House Draymoor',cost:110000,d:'+2.2 HP per second',k:'rg',v:2.2,q:'',bd:'vcount'});
/* ---- the Count ---- bats down marked lanes; blood that bursts up under everyone and stays (he drinks from it, so lead him away from it); and mist: he
   is gone, and strikes from behind you. Faster once he's at half his health. His a.bq bn bs work as for the realm's bosses */
const VHHIT=[31,21,40],VHFAR=640;
function vhStep(a,d,tp,dt){RZZ=a.z;if(!tp||a.rt){if(a.bn||a.bq||a.bs){a.bn=0;a.bq=0;a.bs=0}return false}
 if(dist(tp.x,tp.y,a.hx,a.hy)>VHFAR){let q=null;for(const p of PL)if(!q&&rbP(p)&&dist(p.x,p.y,a.hx,a.hy)<VHFAR*.8)q=p;if(q)a.tg=q.slot;else{a.tg=-1;a.rt=1;a.hl=1}return true} /* he doesn't leave his castle */
 for(const z of RZ)if(z.k===0&&z.o===a.id&&!(z.w>0)&&z.l>0&&dist(a.x,a.y,z.x,z.y)<z.r+8){a.hp=Math.min(aMax(a),a.hp+18*dt);if(atMe(a.z)&&!quiet&&Math.random()<.04)splat(a.x,a.y-80,'He drinks!','#ff6070');break}
 if(a.bs>0){a.bs=Math.max(0,a.bs-dt);return true}
 if(!(a.bn>0)&&!(a.bq>0)){a.bq=1.8;if(tp===P&&!quiet)note('Count Vesper Draymoor. He drinks from the pools of blood: lead him away from them!',6)}
 a.bq-=dt;if(a.bq>0)return false;a.bn=(a.bn|0)+1;const ra=a.hp<aMax(a)/2,i=(a.bn-1)%5,id=a.id,[ux,uy]=unit(tp.x-a.x,tp.y-a.y);
 if(i===0||i===2){a.bq=ra?2:2.7;a.bs=.5;for(const g of ra?[-.7,-.35,0,.35,.7]:[-.45,0,.45]){const c=dcos(g),s=dsin(g);rz(1,a.x,a.y,a.x+(ux*c-uy*s)*560,a.y+(ux*s+uy*c)*560,24,1,.7,VHHIT[0],id,.7)}if(atMe(a.z))sfx('boss',60)}
 else if(i===1||i===3){a.bq=ra?1.9:2.5;for(const p of PL)if(rbP(p)&&dist(p.x,p.y,a.x,a.y)<700)rz(0,p.x,p.y,0,0,54,1.1,3,VHHIT[1],id);for(let k=0;k<(ra?3:1);k++)rz(0,tp.x+SR(-170,170),tp.y+SR(-130,130),0,0,50,1.25+k*.12,3,VHHIT[1],id)}
 else{a.bq=ra?1.6:2.3;const o=WO[a.z];rzFx(a.x,a.y,60,'#8a7a90'); /* mist: to a clear spot behind you (or beside you), and a wide bite */
  for(const [f,g] of[[78,0],[60,60],[60,-60],[-78,0]]){const x=tp.x+ux*f-uy*g,y=tp.y+uy*f+ux*g;if(x<40||y<ZTOP||wildBlk(o[0]+x,o[1]+y))continue;a.x=x;a.y=y;break}
  const [vx,vy]=unit(tp.x-a.x,tp.y-a.y);a.bs=ra?.95:1.2;rz(17,a.x,a.y,vx,vy,190,ra?.8:1.05,.25,VHHIT[2],id,.35);rzFx(a.x,a.y,70,'#c01028')}
 return false}
/* ================= how it looks (show only) ================= */
const VHS=['#38343e','#413c48','#302c36','#4a4450'],VHD='#231f29',VHR='#2a1822',VHW='#ff3a30',VHG='#c89a38';
const vhBox=(F,x0,z0,x1,z1,y0,y1,sd,o)=>abWal(F,x0,z0,x1,z1,y0,y1,sd,Object.assign({c:0,top:'#57505e'},o||{}));
/* abWal paints in the abbey's marble unless told one colour: the castle's stones are picked here instead */
const vhWal=(F,x0,z0,x1,z1,y0,y1,sd,o)=>{const n=F.length;vhBox(F,x0,z0,x1,z1,y0,y1,sd,{...o,c:'#000001'});let i=0;for(const f of F.slice(n))if(f.c==='#000001')f.c=VHS[Math.floor(ART.hash(i++,sd||0,733)*4)];return F};
/* a pointed window that glows red, facing +z */
const vhWin=(x,y,z,w,h)=>[].concat(ext3([x-w-1.6,y-1.6,x+w+1.6,y-1.6,x+w+1.6,y+h,x,y+h+w*1.9,x-w-1.6,y+h],z-.5,z+.6,'#17131b'),ext3([x-w,y,x+w,y,x+w,y+h,x,y+h+w*1.5,x-w,y+h],z+.6,z+1.4,VHW).map(f=>(f.e=1,f)),box3(x-.5,y,z+1.4,x+.5,y+h+w,z+1.9,'#17131b'));
const VHM={
 wall:v=>{const F=vhWal([],-24,-9,24,9,0,58,v);F.push(...box3(-24,58,-10.5,24,62,10.5,VHD));for(const x of[-18,-2,14])F.push(...box3(x-5,62,4,x+5,72,10,VHS[1]));if(v%3===1)F.push(...box3(-4,0,9,4,50,13,VHS[2]),...pri3(-4,50,9,4,13,6,VHD));return F},
 hwall:v=>{const F=vhWal([],-24,-9,24,9,0,92,v+7);F.push(...box3(-24,92,-11,24,97,11,VHD));if(v%2)F.push(...vhWin(0,34,9,7,26),...grp3({ry:Math.PI},vhWin(0,34,9,7,26)));else F.push(...box3(-4,0,9,4,78,14,VHS[2]),...pri3(-4,78,9,4,14,8,VHD));for(const x of[-16,0,16])F.push(...lat3(x,97,0,2.6,0,11,4,VHD));return F},
 tower:(r,h,sp)=>{const F=[];for(let i=0;i<Math.ceil(h/34);i++)F.push(...lat3(0,i*34,0,r*(1-.012*i),r*(1-.012*(i+1)),Math.min(34,h-i*34),8,VHS[i%3],{a0:Math.PI/8}));F.push(...lat3(0,h,0,r*.95,r*1.22,10,8,VHD,{a0:Math.PI/8}),...lat3(0,h+10,0,r*1.22,r*1.22,8,8,VHS[1],{a0:Math.PI/8}));
  F.push(...lat3(0,h+18,0,r*1.12,r*.42,sp*.5,8,VHR,{a0:Math.PI/8}),...lat3(0,h+18+sp*.5,0,r*.42,0,sp*.6,8,'#341e2a',{a0:Math.PI/8}),...lat3(0,h+14+sp*1.08,0,.9,.3,16,4,VHG));
  for(const a of[0,Math.PI/2,Math.PI,-Math.PI/2])for(const y of h>120?[h*.42,h*.74]:[h*.62])F.push(...grp3({ry:a},vhWin(0,y,r*.94,r*.16,r*.42)));return F},
 gate:()=>{const F=vhWal([],-34,-10,34,10,72,100,3);F.push(...box3(-34,100,-12,34,105,12,VHD));for(const x of[-26,-13,0,13,26])F.push(...box3(x-1.2,56,-1.2,x+1.2,74,1.2,'#0e0c12'),...grp3({x,y:56,rx:Math.PI},lat3(0,0,0,1.8,0,5,4,'#0e0c12')));F.push(...box3(-34,64,-1,34,66,1,'#0e0c12'),...lat3(0,86,10,8,8,1.6,8,VHG).map(f=>f));for(const s of[-1,1])F.push(...grp3({x:s*12,y:100},lat3(0,0,0,3,0,12,4,VHR)));return F},
 arch:()=>{const F=vhWal([],-34,-9,34,9,66,92,5);F.push(...box3(-34,92,-11,34,97,11,VHD),...ext3([-14,97,14,97,0,120],-4,4,VHS[2]),...box3(-1.4,104,4,1.4,116,5,VHG),...box3(-5,110,4,5,112,5,VHG));return F},
 col:()=>[].concat(lat3(0,0,0,13,12,5,8,VHD),lat3(0,5,0,9,8,74,8,VHS[1]),lat3(0,30,0,9.6,9.6,2.5,8,VHG),lat3(0,79,0,8,13,7,8,VHS[3]),lat3(0,86,0,13,13,3,8,VHD)),
 throne:()=>{const F=[];for(let i=0;i<3;i++)F.push(...box3(-34+i*5,i*4,-26,34-i*5,i*4+4,27-i*7,i%2?'#4a4450':'#38343e'));F.push(...box3(-13,12,-14,13,24,6,'#1c1016'),...box3(-10.5,24,-11,10.5,27,5,'#9a1020'),...box3(-13,24,-15,13,66,-10.5,'#1c1016'),...box3(-9,30,-10.5,9,60,-9.6,'#8a0c1c'),...ext3([-13,66,13,66,0,86],-15,-10.5,'#1c1016'),...lat3(0,84,-12.7,2.4,0,9,6,VHG));for(const s of[-1,1])F.push(...box3(s*11.5-2.6,24,-13,s*11.5+2.6,37,5,'#2a161e'),...sph3(s*11.5,38.5,4,2.6,VHG,{n:7,m:5}),...lat3(s*13,66,-12.7,1.8,0,13,4,VHG));return F},
 coffin:()=>[].concat(ext3([-11,0,11,0,11,3,-11,3],-26,26,VHD),grp3({y:3,rx:-Math.PI/2,z:0},ext3([-6,-24,6,-24,10,10,6,24,-6,24,-10,10],0,9,'#3a1a16')),grp3({y:12,rx:-Math.PI/2},ext3([-6.6,-24.6,6.6,-24.6,10.8,10,6.6,24.6,-6.6,24.6,-10.8,10],0,2,'#4e241c')),box3(-1,14.1,-12,1,14.9,14,VHG),box3(-5,14.1,-6,5,14.9,-4,VHG)),
 fnt:()=>[].concat(lat3(0,0,0,31,30,9,10,VHS[1]),lat3(0,9,0,27,27,.6,10,'#8a0a18'),lat3(0,8,0,6,4,20,8,VHS[3]),lat3(0,28,0,4,15,5,8,VHS[1]),lat3(0,33,0,13,13,.5,8,'#a81020'),lat3(0,33,0,2.6,1.6,12,6,VHS[3]),lat3(0,45,0,2.4,0,8,4,VHD)),
 grave:v=>v%3===2?[].concat(box3(-6,0,-3.5,6,3,3.5,VHD),box3(-1.6,3,-1.6,1.6,24,1.6,'#5a5462'),box3(-7,14,-1.4,7,17.4,1.4,'#5a5462')):[].concat(box3(-8,0,-3.5,8,3,3.5,VHD),grp3({rz:v%3?.09:-.05,rx:-.06},ext3([-6.5,2,6.5,2,6.5,17,4,21,-4,21,-6.5,17],-1.8,1.8,'#5a5462'),box3(-3.6,11,1.8,3.6,12.2,2.3,VHD),box3(-3,8,1.8,3,9.2,2.3,VHD))),
 garg:()=>[].concat(box3(-11,0,-11,11,20,11,VHS[1]),box3(-12.5,20,-12.5,12.5,23,12.5,VHD),sph3(0,31,-1,7,'#5c5664',{sy:1.1,n:8,m:6}),sph3(0,41,3,4.6,'#665f6e',{n:8,m:6}),[-1,1].flatMap(s=>[].concat(grp3({x:s*3,y:44,z:2,rz:-s*.35},lat3(0,0,0,1.3,0,6,4,'#47414e')),sph3(s*1.8,42,7,.8,VHW,{e:1,n:5,m:4}),grp3({x:s*5,y:34,z:-4,rz:s*.12},ext3([0,-4,s*13,13,s*11,2,s*8,-3],-.6,.6,'#47414e')),lat3(s*4,23,6,2.6,2,8,6,'#5c5664')))),
 cand:()=>[].concat(lat3(0,0,0,5,2,3,6,'#1a161e'),lat3(0,3,0,1,1,30,5,'#1a161e'),box3(-8,32,-.8,8,33.6,.8,'#1a161e'),[-7.4,0,7.4].flatMap(x=>[].concat(lat3(x,33,0,1.3,1.2,x?6:9,6,'#e8dcc8'),sph3(x,x?41.5:44.5,0,1.5,'#ffb050',{e:1,sy:1.7,n:6,m:5})))),
 ban:()=>[].concat(box3(-12,78,0,12,80,1.6,VHG),ext3([-10,78,-10,34,0,24,10,34,10,78],.2,1.2,'#7a0a18'),ext3([-3,60,0,66,3,60,2,50,0,44,-2,50],1.2,1.8,VHG))};
let VHP=null;
/* everything that stands: {m model, v its variant, x y, r turned a quarter, hw hd hh its size (what hides you behind it is drawn see-through), lt light} */
function vhList(){if(VHP)return VHP;const L=VHP=[],o=WO[27],add=(m,x,y,q)=>L.push(Object.assign({m,v:0,x:o[0]+x,y:o[1]+y,r:0,hw:12,hd:8,hh:30},q||{}));
 const run=(m,x0,y0,x1,y1,hh)=>{const V=x0===x1,len=V?y1-y0:x1-x0,n=Math.round(len/48),s=len/n;for(let i=0;i<n;i++){const t=(i+.5)*s;add(m,V?x0:x0+t,V?y0+t:y0,{v:(i+(V?1:0))%6,r:V?1:0,hw:V?9:24,hd:V?24:9,hh,w:1})}};
 run('wall',40,20,40,640,72);run('wall',960,20,960,640,72);run('wall',40,20,160,20,72);run('wall',840,20,960,20,72);run('wall',40,640,424,640,72);run('wall',576,640,960,640,72);
 run('hwall',160,20,840,20,104);run('hwall',160,20,160,350,104);run('hwall',840,20,840,350,104);run('hwall',160,350,448,350,104);run('hwall',552,350,840,350,104);
 for(const [x,y,r,h,sp] of[[40,20,32,104,64],[960,20,32,104,64],[40,640,32,92,58],[960,640,32,92,58],[440,640,25,96,50],[560,640,25,96,50],[160,20,38,190,96],[840,20,38,190,96],[500,-14,44,250,130]])add('tower',x,y,{a:[r,h,sp],hw:r,hd:r,hh:h+sp,lt:h>150?0:1});
 add('gate',500,640,{hw:34,hd:10,hh:105,lab:VHN.toUpperCase()});add('arch',500,350,{hw:34,hd:9,hh:105});add('throne',500,48,{hw:34,hd:26,hh:90});
 for(const x of[330,670])for(const y of[110,200,290])add('col',x,y,{hw:13,hd:13,hh:89});for(const x of[205,795])for(const y of[120,230])add('coffin',x,y,{hw:12,hd:27,hh:16});
 for(const x of[250,405,595,750])add('ban',x,31,{hw:12,hd:2,hh:80});for(const [x,y] of[[440,62],[560,62],[250,310],[750,310],[440,320],[560,320],[205,176],[795,176],[330,155],[670,155]])add('cand',x,y,{hw:8,hd:5,hh:46,lt:2});
 add('fnt',500,480,{hw:31,hd:31,hh:50,lt:3});for(const s of[-1,1])add('garg',500+s*92,412,{hw:12,hd:12,hh:48});VHGR.forEach(([x,y],i)=>add('grave',x,y,{v:i,hw:8,hd:4,hh:24}));
 for(const [x,y] of[[250,470],[750,470],[330,610],[670,610],[455,700],[545,700]])add('cand',x,y,{hw:8,hd:5,hh:46,lt:2});return L}
let VHGC=null;
function vhGround(){if(!VHGC){const w=1000,h=880,c=VHGC=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');let sd=313;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  /* the way down to the road, trodden into the mud; the yard's cobbles; the hall's black and red tiles; the carpet from the gate to the throne */
  for(let i=0;i<1500;i++){const t=r(),x=t<.35?500+(r()-.5)*80:500+(t-.35)*400+(r()-.5)*50,y=t<.35?640+t*340:760+(t-.35)*140+(r()-.5)*56,v=Math.floor(r()*18);g.fillStyle='rgba('+(44+v)+','+(38+v)+','+(38+v)+',.55)';g.beginPath();g.ellipse(x,y,6+r()*9,4+r()*5,r()*3,0,7);g.fill()}
  g.fillStyle='#26222b';g.fillRect(40,20,920,620);for(let y=20;y<640;y+=11)for(let x=40+((y-20)/11%2)*9;x<960;x+=18){const v=Math.floor(r()*18);g.fillStyle='rgb('+(50+v)+','+(46+v)+','+(54+v)+')';g.fillRect(x+1,y+1,Math.min(16,959-x),9)}
  for(let i=0;i<260;i++){const x=46+r()*908,y=360+r()*274;g.fillStyle=r()<.7?'rgba(40,58,36,.4)':'rgba(16,12,20,.4)';g.beginPath();g.ellipse(x,y,3+r()*9,2+r()*5,0,0,7);g.fill()}
  for(const [x0,x1] of[[49,151],[849,951]]){g.fillStyle='#2e2a24';g.fillRect(x0,29,x1-x0,300);for(let i=0;i<420;i++){g.fillStyle=['#34301f','#2a2a1c','#3a3428','#26221c'][Math.floor(r()*4)];g.fillRect(x0+r()*(x1-x0-6),29+r()*296,6,3)}}
  for(let y=29;y<341;y+=26)for(let x=169;x<831;x+=26){const q=((x-169)/26+(y-29)/26)%2,v=Math.floor(r()*8);g.fillStyle=q?'rgb('+(30+v)+','+(26+v)+','+(34+v)+')':'rgb('+(66+v)+','+(18+v)+','+(28+v)+')';g.fillRect(x,y,Math.min(25,831-x),Math.min(25,341-y))}
  g.fillStyle='#6a0a18';g.fillRect(472,74,56,376);g.fillRect(472,512,56,140);g.fillStyle=VHG;for(const x of[474,524]){g.fillRect(x,74,2,376);g.fillRect(x,512,2,140)}for(let y=90;y<440;y+=30){g.fillStyle='rgba(200,154,56,.55)';g.beginPath();g.moveTo(500,y-7);g.lineTo(506,y);g.lineTo(500,y+7);g.lineTo(494,y);g.fill()}
  g.strokeStyle='#4a4450';g.lineWidth=5;g.beginPath();g.arc(500,480,44,0,7);g.stroke()}
 ctx.drawImage(VHGC,WO[27][0],WO[27][1])}
function vhNear(px,py){const o=WO[27];return !!o&&Math.abs(px-o[0]-500)<1500*VFR&&Math.abs(py-o[1]-330)<1300*VFR}
/* how dark it is round here: 0 out in the mire, .8 in the castle */
function vhDark(){if(!P||!WO[P.zn]||rlIn(P)||elUp(P))return 0;const o=WO[27],x=WO[P.zn][0]+P.x-o[0]-500,y=WO[P.zn][1]+P.y-o[1]-330,q=Math.sqrt(x*x+y*y);return .8*Math.max(0,Math.min(1,(1150-q)/600))}
function vhTint(){const k=vhDark()/.8;ctx.fillStyle='rgba(70,6,22,'+(.13*k).toFixed(3)+')';ctx.fillRect(-VX,0,VWD(),H)}
let VHSEEN=0;
function vhWorld(px,py){if(!V3W||!vhNear(px,py))return;OX3=OY3=0;G3();vhGround();
 for(const q of vhList()){if(Math.abs(q.x-px)>1000*VFR||Math.abs(q.y-py)>900*VFR)continue;const u=GT[1],v=GT[3],l=Math.sqrt(u*u+v*v)||1,b=(q.hd*Math.abs(v)+q.hw*Math.abs(u))/l*.6;
  UP3.push({wx:q.x-u/l*b,wy:q.y-v/l*b,f:()=>{OX3=OY3=0;U3(q.x,q.y);const {x,y,m}=q;if(!q.w&&m!=='ban'&&m!=='gate'&&m!=='arch')sh3(x,y,q.hw*.9);if(q.hh>40)rmFade(q);
   m3('vh:'+m+(q.a?q.a.join('_'):q.v),q.a?()=>VHM.tower(...q.a):()=>VHM[m](q.v),x,y,CAMYAW+q.r*Math.PI/2,8,false,q.w?{st:1,ow:.6}:{st:1});ctx.globalAlpha=1;
   if(q.lt===2)litW(x,y,42,95,'255,150,70');else if(q.lt===3)litW(x,y,30,110,'255,50,50');else if(q.lt===1)litW(x,y+q.hd,60,70,'255,60,50');else if(m==='hwall'&&q.v%2)litW(x,y,50,60,'255,50,40');
   if(q.lab){U1(x,y);tx(q.lab,x,y-128*ZM,'#ff9a8a',12,'center')}}})}
 const o=WO[27],t=performance.now()/1000;if(!RLD)for(let i=0;i<7;i++){const a=t*(.5+i*.07)*(i%2?1:-1)+i*2.1,x=o[0]+500+Math.cos(a)*(120+i*42),y=o[1]+60+Math.sin(a)*(70+i*24);UP3.push({wx:x,wy:y+500,f:()=>{OX3=OY3=0;U3(x,y);m3('ani:vhbat',bat3,x,y,yaw3(-Math.sin(a)*(i%2?1:-1),Math.cos(a)*(i%2?1:-1)),Math.floor(t*14+i*3)%8,false,{dy:-150-i*13})}})} /* bats round the towers */
 if(P.zn===27&&vhIn(px,py,0)){if(!VHSEEN){VHSEEN=1;note(VHN+'. Something in here is awake.',4)}}else if(!vhIn(px,py,500))VHSEEN=0}
/* the swarms flying down their lanes (over the dusk, with the marks) */
function vhBats(){const o=WO[27],t=performance.now()/1000;for(const z of RZ){if(z.k!==1||z.w>0||!A[z.o]||!ANI[A[z.o].t].vb)continue;const f=1-z.l/z.g,dx=z.u-z.x,dy=z.v-z.y,L=Math.sqrt(dx*dx+dy*dy)||1;for(let i=0;i<9;i++){const q=f*1.1-(i%5)*.035,s=((i*37)%9-4)*5;if(q<0||q>1)continue;const x=o[0]+z.x+dx*q-dy/L*s,y=o[1]+z.y+dy*q+dx/L*s;U3(x,y);m3('ani:vhbat',bat3,x,y,yaw3(dx,dy),Math.floor(t*18+i*3)%8,false)}}G3()}
