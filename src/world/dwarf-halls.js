/* ===== the dwarven halls (it2's second drawing, 2026-12-17; 3a: "all the dwarven towns should be underground and have access to them from the surface") =====
   Each dwarven town is a hall of its own under the ground, like the mine's floors: zones DHZ0.. (DKM+6.., written as 101-104 in the npcs/ files;
   checked by the smoke test), no world position of their own (no WO), so nothing out in the world sees them. On the surface each has a stone gate in
   a hillside where its road ends (settlements.js lays it out, kind 'dgate'; the camp's is 'dcamp'), with the town's pad and carriage before it.
   Inside: houses cut into the walls, stone pillars, a great hearth, an inn (INNS, with dh = which hall: you wake up down here), a smithy with its
   smith (npcs/), a bank chest (no lock in the towns) and the folk. The Ashen Cliffs camp moved down too (hall 3): its fire (RCAMP, non-enumerable,
   like the elven town's), its chest (still the camp's lock, 40), its teleport stone and the bellows forge (SMLT, dh). In and out is the order
   'tp' with h = the hall: dhGo, the same for everyone online. Walking: dhOK (in zoneMove0). Drawing: drawHall (show only). */
const DHZ0=DKM+6,DHZ=z=>z>=DHZ0&&z<DHZ0+4;
const DH=[{n:'Stonedeep',town:1},{n:'Hammerhold',town:1},{n:'Emberdelve',town:1},{n:'The Ashen Cliffs camp',camp:1}];
{const T=[[1600,1000],[1600,1000],[1600,1000],[2400,1600]]; /* the camp's hall: twice as wide and deep, with the Deepforge in it (it2, 2026-12-18) */DH.forEach((h,i)=>{const z=DHZ0+i;h.z=z;h.i=i;ZSZ[z]=T[i];ZONES[z]=h.camp?'The Ashen Cliffs camp, underground':h.n+', the dwarven hall';
  const w=T[i][0],c=w/2;h.st=[c,70];h.in=[c,220]; /* the stairs up to the gate, and where you come in */
  h.B=[];h.C=[];h.P=[];const box=(x0,y0,x1,y1)=>h.B.push([x0,y0,x1,y1]),put=(k,x,y,o)=>h.P.push(Object.assign({k,x,y},o||{}));
  box(c-70,0,c-44,120);box(c+44,0,c+70,120); /* the stair's side walls */
  if(h.town){for(const [x,y] of [[420,360],[640,360],[960,360],[1180,360],[420,640],[640,640],[960,640],[1180,640]]){h.C.push([x,y,24]);put('pil',x,y)}
   h.C.push([c,500,46]);put('hearth',c,500);h.fire=[c,500];
   h.inn=[330,190];box(262,142,398,238);h.ik=[330,296]; /* the inn, its door to the south; the innkeeper stands before it */
   h.sm=[1270,176];box(1224,140,1316,212);put('anvil',1214,262);h.C.push([1214,262,16]); /* the smithy: the forge against the back wall, an anvil */
   [[130,470,1],[130,690,1],[130,880,1],[1470,470,3],[1470,690,3],[1470,880,3],[520,930,2],[1080,930,2]].forEach(([x,y,r],k)=>{const [a,b]=r%2?[40,56]:[56,40];box(x-a,y-b,x+a,y+b);put('h',x,y,{r,i:(i*7+k*3)%997})});
   h.chest=[c,870];for(const x of [600,1000]){put('carv',x,48);box(x-106,30,x+106,66)} /* carvings of the serpent on the back wall */
   for(const [x,y] of [[300,100],[1300,100],[60,300],[1540,300],[60,780],[1540,780],[300,960],[1300,960],[c-130,120],[c+130,120]])put('braz',x,y)}
  else{h.C.push([c,640,30]);h.fire=[c,640];put('camp',c,640);h.chest=[640,1000];h.tps=[520,460];h.sm=[1700,380];box(1660,346,1740,400);
   [[110,900,1],[110,1250,1],[2290,500,3],[640,1480,2],[1100,1480,2]].forEach(([x,y,r],k)=>{const [a,b]=r%2?[40,56]:[56,40];box(x-a,y-b,x+a,y+b);put('h',x,y,{r,i:(k*11+5)%997})});
   for(const x of [760,1640]){put('carv',x,48);box(x-106,30,x+106,66)} /* carvings of the serpent on the back wall */
   h.df=[1750,1000];box(1654,860,1846,1040); /* the Deepforge, cut into the rock (it2, 2026-12-18: moved down here from the Ashen Cliffs); its door just in front, DGN's entry below */
   for(const [x,y] of [[300,100],[2100,100],[60,600],[2340,700],[60,1400],[2340,1400],[c-130,120],[c+130,120],[1630,1100],[1870,1100],[900,1200],[1300,300]])put('braz',x,y)}})}
/* the camp down here: its fire (cooking), its chest and its stone; the surface keeps only its gate */
{const h=DH[3],o=RCAMP[40];if(o){Object.defineProperty(RCAMP,h.z,{value:{f:h.fire,c:h.chest,t:[]},enumerable:false});o.nf=1;o.t=[];
  const k=NPCS.findIndex(n=>n.id==='lc'&&n.z===40);if(k>=0)NPCS.splice(k,1);
  const t=TPS.find(q=>q.z===40&&!q.pad);if(t){t.z=h.z;t.x=h.tps[0];t.y=h.tps[1]-44}}}
for(const h of DH)NPCS.push({id:'lc',z:h.z,x:h.chest[0],y:h.chest[1],n:'Bank chest',r:'Your bank',c:'#6a4a2a'});
INNNM.dwarves.push('The Iron Flagon','The Stone Mug','The Glowing Forge');
/* walking: inside the walls (zoneMove0 keeps you in the room), round the pillars, hearth, houses and the rest */
function dhOK(z,x,y){const h=DH[z-DHZ0];if(!h)return true;for(const b of h.B)if(x>b[0]-10&&x<b[2]+10&&y>b[1]-6&&y<b[3]+12)return false;for(const [cx,cy,r] of h.C){const dx=x-cx,dy=y-cy;if(dx*dx+dy*dy<(r+10)*(r+10))return false}return true}
/* the gates up top (from the places settlements.js laid out) */
let DHG=null;
function dhGates(){if(DHG)return DHG;DHG=[];for(let i=0;i<DH.length;i++){const S=STL.find(q=>(q.k==='dgate'||q.k==='dcamp')&&q.dh===i);if(S&&S.door)DHG[i]=S.door}return DHG}
const dhWorld=p=>{const o=WO[p.zn];return o?[o[0]+p.x,o[1]+p.y]:null};
/* where you are: by a gate, or at the stairs inside (-1 = neither) */
function dhNear(p){p=p||P;if(!p||state!=='town')return -1;if(DHZ(p.zn)){const h=DH[p.zn-DHZ0];return Math.hypot(h.st[0]-p.x,h.st[1]+40-p.y)<80?p.zn-DHZ0:-1}
 const w=dhWorld(p);if(!w||p.zn===RLM||p.zn===ELZ)return -1;const G_=dhGates();for(let i=0;i<G_.length;i++){const d=G_[i];if(d&&Math.hypot(d[0]-w[0],d[1]-w[1])<90)return i}return -1}
/* in or out: the same on every computer (online it's the order 'tp' with h) */
function dhGo(p,i,slot){const h=DH[i],d=dhGates()[i];if(!h||!d)return;slot=slot||0;
 if(p.zn===h.z){const x=d[0]+d[2]*50,y=d[1]+d[3]*50,z=zAt(x,y),zz=z>=0?z:0,o=WO[zz];p.zn=zz;p.x=x-o[0]+(slot%4)*12-18;p.y=y-o[1]}
 else{if(dhNear(p)!==i)return;p.zn=h.z;p.x=h.in[0]+(slot%4)*12-18;p.y=h.in[1]}p.ix=p.iy=p.dn=0}
function dhUse(){const i=dhNear();if(i<0)return;MNP=CHP=null;if(ONLINE){order({k:'tp',h:i});return}const inn=DHZ(P.zn);dhGo(P,i,0);CX=CY=0;GOTO=null;save();
 note(inn?'Back up in the daylight.':DH[i].camp?'Down the steps into the Ashen Cliffs camp.':'Down the steps into '+DH[i].n+'.',2)}
/* the inn down here: the innkeeper stands before its door */
const dhInn=i=>INNS&&INNS.find(I=>I.dh===i)||null;
function dhInnNear(){if(!P||!DHZ(P.zn))return null;const h=DH[P.zn-DHZ0],I=dhInn(h.i);return I&&h.ik&&Math.hypot(h.ik[0]-P.x,h.ik[1]-P.y)<60?I:null}
/* ---- the looks (show only) ---- */
const DHS={w:'#6e6a74',w2:'#827e88',d:'#4a4650',tr:'#b8863a',fl:['#4e4a54','#545058','#48444e','#5a5660']};
const dhPil3=()=>[].concat(box3(-26,0,-26,26,10,26,DHS.d),lat3(0,10,0,20,18,120,8,DHS.w),box3(-24,120,-24,24,132,24,DHS.w2),box3(-26,40,-26,26,44,26,DHS.tr),box3(-26,100,-26,26,104,26,DHS.tr));
const dhHearth3=()=>[].concat(lat3(0,0,0,44,44,10,12,DHS.d),lat3(0,10,0,40,40,6,12,DHS.w2),lat3(0,16,0,30,30,2,12,'#2a1a10'),...[0,1,2,3,4,5].map(k=>grp3({ry:k*1.05,y:18},box3(-24,0,-3,24,6,3,'#5a3a1e'))),lat3(0,16,0,16,0,26,8,'#ff9a30',{e:1}),lat3(0,16,0,9,0,36,8,'#ffd060',{e:1}));
const dhBraz3=()=>[].concat(lat3(0,0,0,10,6,6,8,DHS.d),lat3(0,6,0,3,3,26,6,'#3a3230'),lat3(0,32,0,10,13,8,8,'#3a3230'),lat3(0,40,0,8,0,14,8,'#ff8a2a',{e:1}));
const dhStair3=w=>{const F=[];for(let k=0;k<7;k++)F.push(...box3(-42,0,-k*14-14,42,k*9+9,-k*14,k%2?DHS.w:DHS.w2));F.push(...box3(-70,0,-110,-44,150,40,DHS.d),...box3(44,0,-110,70,150,40,DHS.d),...box3(-70,130,-20,70,160,40,DHS.w2),...box3(-30,140,40,30,150,41,DHS.tr));return F};
const dhForge3=()=>[].concat(box3(-46,0,-36,46,10,36,DHS.d),box3(-40,10,-30,40,56,30,DHS.w),box3(-18,12,29,18,36,31,'#ff6a20',1),box3(-14,56,-14,14,120,14,DHS.d),grp3({x:-58,y:14,rz:-.25},box3(-14,0,-12,14,12,12,'#7a4a2a')),grp3({x:-58,y:26,rz:-.25},box3(-15,0,-13,15,2,13,'#5a3a1e')));
/* a carved stone (it2, 2026-12-18): the four-legged serpent that drove the dwarves and the elves from their old lands, falling on both. Its face (+z) is the relief */
function dhCarv3(){const F=[],a=L=>{for(const q of L)F.push(q)},sl='#6a6670',sp='#2e2a34',fg='#d8d2c4',dk='#3a3640';
 a(box3(-66,0,-10,66,8,10,dk));for(let y=8;y<104;y+=8)for(let x=-60;x<60;x+=24)a(box3(x,y,-6,x+24,y+8,6,sl)); /* (in small pieces, so the faces sort right behind the figures) */a(box3(-63,104,-8,63,111,8,DHS.w2));a(box3(-63,8,-8,-59,104,8,DHS.w2));a(box3(59,8,-8,63,104,8,DHS.w2)); /* the slab and its frame */
 for(let x=-52;x<52;x+=8)a(box3(x,106,8,x+4,109,8.6,DHS.tr)); /* a band of gilded runes along the top */
 a(box3(-58,10,6,58,14,9,sp)); /* the ground line */
 const by=x=>58+10*dsin((x+54)/14); /* the serpent: a long winding body, four legs, a crest and open jaws */
 for(let x=-54;x<14;x+=6){const y=by(x);a(box3(x,y-5,6,x+7,y+5,10,sp));if(((x+54)/6)%2===0)a(box3(x+2,y+5,7,x+5,y+9,9,sp))}
 a(box3(-60,by(-54)-2,6,-54,by(-54)+12,9,sp));a(box3(-62,by(-54)+10,6,-57,by(-54)+16,9,sp)); /* the tail curls up */
 for(const x of [-44,-30,-10,4]){const y=by(x);a(box3(x,30,6,x+5,y-3,9.5,sp));a(box3(x-3,26,6,x+8,30,9.5,sp))} /* legs and clawed feet */
 {const y=by(14);a(box3(14,y-4,6,32,y+8,10.5,sp));a(box3(16,y-12,6,32,y-7,10,sp));a(box3(26,y+2,10.5,28,y+4,11,dk));for(const t of [20,25,30])a(box3(t,y-7,8,t+1.5,y-4,10,fg))} /* head, lower jaw, eye, fangs */
 const dwarf=(x,y0,ax)=>{a(box3(x-4,y0,6,x+4,y0+8,9,fg));a(box3(x-6,y0+8,6,x+6,y0+20,10,fg));a(box3(x-4,y0+20,6,x+4,y0+27,10,fg));a(box3(x-4,y0+13,10,x+4,y0+21,11.5,fg));
  if(ax){a(box3(x-9,y0+8,9,x-7,y0+32,10.5,fg));a(box3(x-15,y0+25,9,x-9,y0+32,10.5,fg))}};
 const elf=(x,y0)=>{a(box3(x-3,y0,6,x+3,y0+15,9,fg));a(box3(x-4,y0+15,6,x+4,y0+31,9.5,fg));a(box3(x-3,y0+31,6,x+3,y0+38,9.5,fg));a(box3(x+3,y0+34,7,x+6,y0+37,8.5,fg));
  a(box3(x-8,y0+4,8,x-6.5,y0+50,10,fg));a(box3(x-9,y0+50,8,x-5.5,y0+56,10,fg))};
 dwarf(38,14,1);elf(52,14);dwarf(-46,14,1);elf(-26,14); /* a dwarf with his axe up and an elf with her spear before the jaws; more behind it */
 a(box3(-14,14,6,8,20,9.5,fg));a(box3(8,14,6,14,20,9.5,fg)); /* one fallen beneath it */
 return F}
const dhAnvil3=()=>[].concat(box3(-8,0,-6,8,14,6,'#3a3230'),box3(-16,14,-7,16,22,7,'#4a4650'),box3(16,16,-4,24,21,4,'#4a4650'));
/* the gate up top: a hill of rock, and a stone arch with iron-bound doors set into it, its front (+z) towards the road */
function dhHill3(i){const F=[],r=k=>ART.hash(i,k,361);F.push(...sph3(0,0,0,175,'#6a6470',{sy:.8,n:14,m:7}),...sph3(-60,0,-40,120,'#625c68',{sy:.9,n:12,m:6}),...sph3(70,0,-50,110,'#6e6874',{sy:.85,n:12,m:6}));
 for(let k=0;k<14;k++){const a=r(k)*Math.PI*2,d=40+r(k+20)*100,s=20+r(k+40)*30;F.push(...sph3(Math.cos(a)*d,30+r(k+60)*70,Math.sin(a)*d*.8-20,s,k%3?'#7a7480':'#5e5864',{sy:.7,n:7,m:4}))}
 for(let k=0;k<10;k++){const a=r(k+80)*Math.PI*2,d=60+r(k+90)*80;F.push(...sph3(Math.cos(a)*d,70+r(k+70)*50,Math.sin(a)*d*.7-30,10+r(k+50)*8,'#5a7a3a',{n:6,m:4}))}return F}
const dhGate3=()=>grp3({k:.8},[].concat(box3(-60,0,-30,60,10,30,DHS.d),box3(-60,10,-24,-30,96,24,DHS.w),box3(30,10,-24,60,96,24,DHS.w),box3(-60,80,-24,60,112,24,DHS.w2),box3(-66,112,-28,66,120,28,DHS.d),
 box3(-30,10,-10,30,80,-6,'#2a1a10'),box3(-28,10,-6,-1,76,-3,'#5a3a22'),box3(1,10,-6,28,76,-3,'#5a3a22'),...[22,44,66].map(y=>box3(-28,y,-3,28,y+3,-2,'#3a3230')),box3(-8,88,24,8,104,25,DHS.tr),
 lat3(-44,96,26,3,3,8,6,'#ffd060',{e:1}),lat3(44,96,26,3,3,8,6,'#ffd060',{e:1}),box3(-80,0,-60,80,120,-24,'#625c68')));
/* the floor: dark flagstones, a red runner from the stairs to the hearth */
const DHBG={};
function dhBg(z){if(DHBG[z])return DHBG[z];const h=DH[z-DHZ0],w=zW(z),hh=zH(z),c=document.createElement('canvas');c.width=w;c.height=hh;const g=c.getContext('2d');
 for(let y=0;y<hh;y+=32)for(let x=(y/32%2)*24;x<w;x+=48){g.fillStyle=DHS.fl[Math.floor(ART.hash(x,y,363)*4)];g.fillRect(x,y,47,31);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,y+30,48,2);g.fillRect(x+46,y,2,32)}
 g.fillStyle='#7a2a22';g.fillRect(w/2-34,120,68,(h.fire[1]-150));g.fillStyle='#b8863a';g.fillRect(w/2-34,120,4,h.fire[1]-150);g.fillRect(w/2+30,120,4,h.fire[1]-150);
 g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,0,w,40);return DHBG[z]=c}
function drawHall(z){const h=DH[z-DHZ0],t=performance.now()/1000,w=zW(z),hh=zH(z);V3ON=true;
 {const t2=performance.now()/1000;camKeys(Math.min(.05,t2-(drawHall.t||t2)));drawHall.t=t2}
 if(!CAM3||Math.abs(CAM3.x-P.x)+Math.abs(CAM3.y-P.y)>300)CAM3={x:P.x,y:P.y};CAM3.x+=(P.x-CAM3.x)*.15;CAM3.y+=(P.y-CAM3.y)*.15;camSet(CAM3.x,CAM3.y);
 CX=Math.round(cl(P.x-W/2,0,w-W));CY=Math.round(cl(P.y-H/2,0,hh-H));
 ctx.setTransform(SCL,0,0,SCL,0,0);ctx.fillStyle='#050403';ctx.fillRect(-VX,0,VWD(),H);OX3=OY3=0;G3();ctx.drawImage(dhBg(z),0,0);
 UIQ=[];UP3=[];DZ=z;const nearP=(x,y)=>Math.abs(x-P.x)<900&&Math.abs(y-P.y)<700,up=(x,y,key,mk,r,sh)=>{if(nearP(x,y))UP3.push({wx:x,wy:y,f:()=>{U3(x,y);if(sh)sh3(x,y,sh);m3(key,mk,x,y,CAMYAW+(r||0)*Math.PI/2,8,false,{st:1})}})};
 const wk='dhw';for(let x=20;x<w;x+=40)for(const y of [22,hh-8])if(Math.abs(x-w/2)>70||y>100)up(x,y,wk,()=>grp3({k:2.2},wall3('rock','#3a3640')));
 for(let y=40;y<hh-20;y+=40)for(const x of [8,w-8])up(x,y,wk,()=>grp3({k:2.2},wall3('rock','#3a3640')),1);
 up(h.st[0],h.st[1]+50,'dhstair',dhStair3);
 for(const q of h.P){if(q.k==='pil')up(q.x,q.y,'dhpil',dhPil3,0,26);else if(q.k==='hearth'||q.k==='camp')up(q.x,q.y,'dhhearth',dhHearth3,0,40);else if(q.k==='braz')up(q.x,q.y,'dhbraz',dhBraz3);else if(q.k==='carv')up(q.x,q.y,'dhcarv',()=>grp3({k:1.6},dhCarv3()),0,40);
  else if(q.k==='anvil')up(q.x,q.y,'dhanvil',dhAnvil3);else if(q.k==='h')up(q.x,q.y,'sh:dwarves:'+q.i,()=>stlHouse('dwarves',q.i),q.r)}
 if(h.inn){const I=dhInn(h.i);up(h.inn[0],h.inn[1],'innm:dwarves',()=>innModel('dwarves'));if(I&&nearP(h.ik[0],h.ik[1]))UP3.push({wx:h.ik[0],wy:h.ik[1],f:()=>{U3(h.ik[0],h.ik[1]);sh3(h.ik[0],h.ik[1],8);const sp=innSpec(I);m3('innk:'+I.i,po=>hum3(sp,po),h.ik[0],h.ik[1],CAMYAW,8,false,{});
  const nr=dhInnNear()===I;U1(h.ik[0],h.ik[1]);tx(nr?'[E] TALK':'Innkeeper '+I.k,h.ik[0],h.ik[1]-44*ZM,nr?'#ffe890':'#f8e0a0',10,'center');tx(I.n.toUpperCase(),h.inn[0],h.inn[1]-110*ZM,'#f8e0a0',11,'center')}})}
 if(h.town)up(h.sm[0],h.sm[1],'dhforge',dhForge3);if(h.df){up(h.df[0],h.df[1],'dfforge',dfForge3);if(nearP(h.df[0],h.df[1]))UIQ.push(()=>{const [x,y]=w2s(h.df[0],h.df[1]);tx(DFN.toUpperCase(),x,y-170*ZM,'#ffd8a8',12,'center')});dgDoorSign(z)}
 for(const s of SMLT)if(s.dh&&s.z===z)up(s.x,s.y,'dhsm:'+s.k,()=>grp3({k:SMBK[s.k]},SMM0[s.k]()));
 for(const tq of TPS)if(tq.z===z&&nearP(tq.x,tq.y)){const nr=nearTps()===tq;UP3.push({wx:tq.x,wy:tq.y,f:()=>{U3(tq.x,tq.y);sh3(tq.x,tq.y,22);m3('t3:tps',T3M.tps,tq.x,tq.y,CAMYAW,8,false,{st:1});U1(tq.x,tq.y);tx(nr?'[E] TELEPORT':'TELEPORT STONE',tq.x,tq.y+10*ZM,'#f8e0a0',10,'center');if(!nr&&!tpsHas(tq.id))tx('walk up to attune',tq.x,tq.y+22*ZM,'#f8e0a0',10,'center')}})}
 lootW(z,[0,0]);const all=[];
 {const nr=near();for(const n of NPCS)if(n.z===z)all.push({y:n.y,f:()=>drawNpc(n,n===nr)})}
 if(ONLINE){for(const p of PL)if(inTown(p)&&p.zn===z){all.push({f:()=>drawPlayer(p,true)});if(!p.busy)petFollow(p,all)}}else{all.push({f:()=>drawPlayer(P,true)});petFollow(P,all)}
 V3W=true;try{all.forEach(o=>o.f())}finally{V3W=false}
 UP3.forEach(o=>o.dp=GT[1]*o.wx+GT[3]*o.wy);UP3.sort((a,b)=>a.dp-b.dp);for(const u of UP3)u.f();UP3=[];
 OX3=OY3=0;G3();huntFx();ctx.setTransform(SCL,0,0,SCL,0,0);V3ON=false;
 /* lit by braziers and the hearth: dim at the edges */
 {const k=ZM*.75;DKX.globalCompositeOperation='source-over';DKX.clearRect(0,0,W,H);DKX.fillStyle='rgba(0,0,0,.42)';DKX.fillRect(-VX,0,VWD(),H);DKX.globalCompositeOperation='destination-out';
  const hole=(wx,wy,r0,r1)=>{const [x,y]=w2s(wx,wy);r0*=k;r1*=k;const g=DKX.createRadialGradient(x,y,r0,x,y,r1);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');DKX.fillStyle=g;DKX.fillRect(x-r1,y-r1,r1*2,r1*2)};
  hole(P.x,P.y,60,240);hole(h.fire[0],h.fire[1],80,300+6*Math.sin(t*9));for(const q of h.P)if(q.k==='braz')hole(q.x,q.y,30,170+4*Math.sin(t*11+q.x));else if(q.k==='carv')hole(q.x,q.y+30,50,190);if(h.inn)hole(h.ik[0],h.ik[1]-20,40,200);if(h.sm)hole(h.sm[0],h.sm[1]+40,40,200);if(h.df)hole(h.df[0],h.df[1]+60,60,320);ctx.drawImage(DKC,0,0)}
 for(const f of UIQ)f();
 huntHp(W-172,30);tx(ZONES[z].toUpperCase(),W/2,20,'#f8e0a0',14,'center');
 const i=dhNear();tx(i>=0?'[E] climb the stairs back up':dhInnNear()?'[E] talk to the innkeeper':'',W/2,H-16,'#ff0',13,'center')}
