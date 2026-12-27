/* ---- buildings you walk into (it2, 2026-12-09, "3a"): Smithy Brom's weapons shop, Elda's armour shop and the bank are part of the
   world, like the roads: walk through the doorway and you're inside (no loading, no screen of their own), walk out and you're back
   on the street. The walls are solid, the doorway is open, and the shopkeeper (or Marigold Finch) stands behind a counter inside.
   From outside a building is one closed model with its roof. While you're inside, the roof goes, the walls between you and the
   camera drop to a low cut-away, and the walls behind you stand full height with their racks, shields or vault door.
   Anyone inside a building is only drawn for players inside it too (you can't see through walls).
   x0..x1, y0..y1: the outside of the walls, in the area's own coordinates; dx, dw: the doorway (middle, width) in the front (y1) wall.
   so: furniture you can't walk through [x0, y0, x1, y1] (feet). Collision (ibWalk) runs in the online world: only < > tests. ---- */
const IB=[
 {id:'w',z:0,x0:50,y0:40,x1:250,y1:148,dx:150,dw:30,h:40,T:4,lab:'WEAPONS',lh:62,
  so:[[92,66,208,94],[50,40,92,94],[208,40,250,94],[66,92,102,144],[224,90,250,146]]},
 {id:'a',z:0,x0:550,y0:40,x1:750,y1:148,dx:650,dw:30,h:40,T:4,lab:'ARMOUR',lh:62,
  so:[[592,66,708,94],[550,40,592,94],[708,40,750,94],[556,94,592,146],[712,94,750,146]]},
 {id:'bk',z:7,x0:296,y0:66,x1:504,y1:170,dx:400,dw:30,h:48,T:5,lab:'BANK',lh:50,ly:192,
  so:[[330,92,470,116],[296,66,336,116],[464,66,504,116],[306,142,328,164],[472,142,494,164]],blk:[272,54,528,196]}];
IB[0].blk=[34,0,266,150];IB[1].blk=[534,0,766,150];
/* Aurelia's house in the workshop (it2, 2026-12-22, item 27): her counter at the back, the sewing and gemsetting benches inside (WST.sew, WST.gem; town/masters.js) */
IB.push({id:'cr',z:15,x0:430,y0:300,x1:650,y1:430,dx:540,dw:30,h:40,T:4,lab:'CRAFTER',lh:62,so:[[430,300,650,344],[436,348,504,388],[576,348,644,388]]});
/* it2 (2026-12-15, part 1 of the master plan): the small shops. Olwen, Pip, Madame Fenwick, Barnaby Deeds and Veylin have a 140 x 96 building
   each, the shopkeeper at the back behind a counter (Shifty Sid keeps his cart). The inns join this list once they are placed (ibInns) */
{const sm=(id,z,cx,y0,lab)=>IB.push({id,z,x0:cx-70,y0,x1:cx+70,y1:y0+96,dx:cx,dw:30,h:40,T:4,lab,lh:62,sm:1,so:[[cx-70,y0,cx+70,y0+52],[cx-70,y0+52,cx-42,y0+96],[cx+42,y0+52,cx+70,y0+96]]});
 sm('s',5,190,140,'SUPPLIES');sm('g',0,690,226,'GENERAL STORE');sm('c',7,710,90,'MAKEOVERS');sm('h',0,710,396,'LAND AGENT');sm('ap',ELZ,1390,1200,'APOTHECARY');sm('au',7,170,100,'AUCTION HOUSE');
 sm('lj',9,580,300,'LUMBERJACK');sm('mn',9,560,30,'MINER'); /* (east of the quarry's road: its gates are at x 380-420) */sm('mo',6,200,170,'FISHERMAN');sm('tr',1,180,370,'HUNTER');sm('hs',18,200,110,'A HIDDEN SMITHY')} /* the skill masters' own buildings (it2, 2026-12-22, item 27: 1a 2a 3a 4a; town/masters.js) */ /* the market (it2, 2026-12-18): its own building by the bank */
for(const b of IB)if(!b.blk)b.blk=[b.x0-8,b.y0-6,b.x1+8,b.y1+3]; /* blk: the solid box round it (feet) */
for(const b of IB)b.up=b.z===ELZ; /* up in the elven treetops (world/treetops.js): not there for anyone on the ground. Asked for with u */
const IBI={};for(const b of IB)IBI[b.id]=b;
/* a building's own coordinates: an area's for a shop; for an inn or a smithy (b.ox, b.oy set) from its middle, its door towards +y, turned by r (0 south,
   1 east, 2 north, 3 west). [x, y] in the world -> in the building, and back */
const IBF=[[0,1],[1,0],[0,-1],[-1,0]];
const ibL=(b,wx,wy)=>{if(b.ox==null){const o=WO[b.z];return [wx-o[0],wy-o[1]]}const [fx,fy]=IBF[b.r],dx=wx-b.ox,dy=wy-b.oy;return [fy*dx-fx*dy,fx*dx+fy*dy]};
const ibW=(b,u,v)=>{if(b.ox==null){const o=WO[b.z];return [o[0]+u,o[1]+v]}const [fx,fy]=IBF[b.r];return [b.ox+fy*u+fx*v,b.oy+fy*v-fx*u]};
/* the building whose walls (x, y) is inside, in area z, or null */
function ibAt(z,x,y){const o=WO[z];return o?ibAtW(o[0]+x,o[1]+y,z===ELZ):null}
/* the first building from number i on that is within IBRD of the spot, or -1: most of the world is nowhere near one, so this comes first
   (IBM_: each one's middle x, y in one flat list, made once at load by ibInns) */
let IBM_=null;const IBRD=310; /* (the grand church is the biggest: world/abbey.js) */
function ibNext(i,wx,wy){if(!IBM_)return i<IB.length?i:-1;for(let j=i*2;j<IBM_.length;j+=2){const dx=wx-IBM_[j],dy=wy-IBM_[j+1];if(dx<IBRD&&dx>-IBRD&&dy<IBRD&&dy>-IBRD)return j/2}return -1}
function ibAtW(wx,wy,u){for(let i=ibNext(0,wx,wy);i>=0;i=ibNext(i+1,wx,wy)){const b=IB[i];if(!!b.up!==!!u)continue;const [x,y]=ibL(b,wx,wy);if(x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1)return b}return null}
/* is this spot (world, feet) in a building's walls or furniture (walking: the online world, so only + - * < >) */
function ibBlkW(wx,wy,u){for(let i=ibNext(0,wx,wy);i>=0;i=ibNext(i+1,wx,wy)){const b=IB[i];if(!!b.up!==!!u)continue;const [x,y]=ibL(b,wx,wy);if(x>b.blk[0]&&x<b.blk[2]&&y>b.blk[1]&&y<b.blk[3])return !(ibWalk(b,x,y)||(b.id==='bk'&&bkPorch(x,y)))}return false}
/* in or right at a building at all (m: how close): monsters and wandering townsfolk keep out */
function ibBoxW(wx,wy,m){m=m||0;for(let i=ibNext(0,wx,wy);i>=0;i=ibNext(i+1,wx,wy)){const b=IB[i];if(b.up)continue;const [x,y]=ibL(b,wx,wy);if(x>b.x0-m&&x<b.x1+m&&y>b.y0-m&&y<b.y1+m)return b}return null}
/* can you stand here (feet) in or at building b: in its room (less the furniture), or in its doorway */
function ibWalk(b,x,y){if(x>b.dx-b.dw/2+5&&x<b.dx+b.dw/2-5&&y>b.y1-14&&y<b.y1+30)return true;
 if(!(x>b.x0+10&&x<b.x1-10&&y>b.y0+14&&y<b.y1-10))return false;for(const r of b.so)if(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3])return false;return true}
/* the bank's porch under its columns (zn 7): you can walk under it, round the four columns */
const bkPorch=(x,y)=>x>298&&x<502&&y>172&&y<196&&!(y<192&&[311,345,455,489].some(c=>x>c-8&&x<c+8));
/* which building this computer's player is in (it decides what's drawn), and whether something at (x, y) in area z can be seen:
   anything outside always; anything inside only from inside the same building */
const ibMe=()=>P&&WO[P.zn]?ibAt(P.zn,P.x,P.y):null;
function ibSee(z,x,y){const b=ibAt(z,x,y);return !b||b===ibMe()||b.cut>.5}
/* it2 ("2a"): the door always stands open; come up close and the roof fades and the front wall drops, so you see in. b.cut 0..1 (show only) */
const IBNR=80;let IBT=0,ELA=1; /* ELA: how solid the treetops are drawn (they fade when you stand behind them on the ground) */
function ibCuts(px,py){const t=performance.now()/1000,dt=Math.min(.1,t-IBT);IBT=t;const me=ibMe();for(const b of IB){const [x,y]=ibL(b,px,py),dx=Math.max(b.x0-x,0,x-b.x1),dy=Math.max(b.y0-y,0,y-b.y1),on=b===me||!!b.up===elUp(P)&&dx*dx+dy*dy<IBNR*IBNR?1:0;
  if(b===me)b.cut=1;else{const c=b.cut||0;b.cut=c<on?Math.min(1,c+dt*4):Math.max(on,c-dt*4)}}}
const IBLOW=9; /* how high the cut-away walls are */
/* a building's walls, roof and fittings: a list of boxes {s: side n/s/w/e, b: box (building-local: x, height, y), c, e: glows,
   m: none = the wall itself, 'o' on its outside, 'i' on its inside, 'f' the door frame (through it), 'c' closed model only, 'L' cut-away only}
   and parts {s, a: where along the side, f: faces, m}, in building-local coordinates
   (x from the middle, y up, z = the area's y from the middle) */
const IBS={s:{wall:'#c8b890',beam:'#4a5a2e',door:'#6a4a26',frame:'#2e2410',base:'#7d776b',trim:'#4a5a2e',roof:'#3a7a4a',pl:['#94703e','#86643a','#9c7846','#8c6a3c'],rug:['#3a7a3a','#e0d0a0']},
 g:{wall:'#c0a880',beam:'#5a3a1e',door:'#3a5a7a',frame:'#2e1c10',base:'#7d776b',trim:'#5a3a1e',roof:'#3a6a9a',pl:['#8a6038','#7e5632','#94683e','#83592f'],rug:['#2e5a8a','#e0d0a0']},
 c:{wall:'#ecdce4',beam:'#8a3a6a',door:'#b04a8a',frame:'#5a2040',base:'#a89aa0',trim:'#b04a8a',roof:'#9a3a7a',pl:['#c8b0a0','#bca494','#d0b8a8','#c2aa9a'],rug:['#c85a9a','#f8e0ec']},
 h:{wall:'#a8a094',beam:'#34302c',door:'#3a3a48',frame:'#1e1a18',base:'#6a665e',trim:'#3a2a1e',roof:'#4a4a58',pl:['#6a4a30','#60422a','#725034','#664830'],rug:['#2a4a3a','#c8a050']},
 au:{wall:'#d8c8a4',beam:'#5a2a1a',door:'#7a2a1a',frame:'#2e1410',base:'#7d776b',trim:'#5a2a1a',roof:'#8a2a24',pl:['#8a6038','#7e5632','#94683e','#83592f'],rug:['#8a2a24','#e8c060']},
 ap:{wall:'#e0dcc8',beam:'#4a6a5a',door:'#5a3a7a',frame:'#2e2440',base:'#7a8a78',trim:'#5a3a7a',roof:'#7a4a8a',pl:['#7a7a68','#6e6e5c','#848472','#747462'],rug:['#5a3a8a','#9ae0c0']}};
const ibSt=b=>{if(b.inn){const S=STY[b.s],hu=b.s==='humans';return {wall:hu?'#e0d0ac':S.w2,beam:hu?'#4a3018':S.tr,door:'#6a4426',frame:'#2e1c10',base:hu?'#9a948a':S.w,trim:hu?'#5a3a20':S.tr,roof:S.rf,
  pl:b.s==='forgotten'?['#4a3a34','#42342e','#52403a','#463832']:/^(sand|mesa)$/.test(b.s)?['#c89a68','#bc8e5c','#d0a474','#c29462']:['#8a6038','#7e5632','#94683e','#83592f'],
  rug:b.s==='elves'?['#2a7a6a','#e8e0b0']:b.s==='dwarves'?['#5a3a8a','#c89a4a']:b.s==='forgotten'?['#6a1a1a','#8a6a3a']:/^(sand|mesa)$/.test(b.s)?['#b8502a','#f0d89a']:['#8a2a24','#d0a850']}}return IBS[b.id]};
function ibWalls(b){if(b.A)return b.wl||(b.wl=b.A.walls(b));if(b.wl&&b.wlh===KHI())return b.wl;b.wlh=KHI();const w=b.x1-b.x0,d=b.y1-b.y0,X0=-w/2,X1=w/2,Z0=-d/2,Z1=d/2,T=b.T,H_=b.h,dl=b.dx-(b.x0+b.x1)/2-b.dw/2,dr=dl+b.dw,L=[],
  bx=(s,x0,y0,z0,x1,y1,z1,c,m,e)=>L.push({s,b:[x0,y0,z0,x1,y1,z1],c,m,e}),o=(...a)=>bx(...a.slice(0,8),'o',a[8]),i=(...a)=>bx(...a.slice(0,8),'i',a[8]),
  pt=(s,a,f,m)=>L.push({s,a,f,m:m||'i'}),bank=b.id==='bk',
  st=ibSt(b)||(bank?{wall:'#b8b0a0',beam:'#a8a090',door:'#6a4424',frame:'#4a3018',base:'#a8a090',trim:'#6a4424'}:b.id==='w'?{wall:'#b49a76',beam:'#4a2e1a',door:'#6a4226',frame:'#2e1c10',base:'#7d776b',trim:'#4a2e1a'}:{wall:'#c8c2b4',beam:'#34344a',door:'#4a4a5e',frame:'#2e1c10',base:'#7d776b',trim:'#34344a'});
 /* the four walls (the front one round its doorway), a plinth outside, a skirting and top beam inside, and the cut-away's cap */
 bx('n',X0,0,Z0,X1,H_,Z0+T,st.wall);bx('w',X0,0,Z0+T,X0+T,H_,Z1-T,st.wall);bx('e',X1-T,0,Z0+T,X1,H_,Z1-T,st.wall);
 bx('s',X0,0,Z1-T,dl,H_,Z1,st.wall);bx('s',dr,0,Z1-T,X1,H_,Z1,st.wall);bx('s',dl,bank?36:31,Z1-T,dr,H_,Z1,st.wall);
 o('n',X0-1.5,0,Z0-1.5,X1+1.5,3,Z0,st.base);o('w',X0-1.5,0,Z0,X0,3,Z1,st.base);o('e',X1,0,Z0,X1+1.5,3,Z1,st.base);o('s',X0-1.5,0,Z1,dl-2.5,3,Z1+1.5,st.base);o('s',dr+2.5,0,Z1,X1+1.5,3,Z1+1.5,st.base);
 i('n',X0+T,0,Z0+T,X1-T,4,Z0+T+.8,st.trim);i('w',X0+T,0,Z0+T,X0+T+.8,4,Z1-T,st.trim);i('e',X1-T-.8,0,Z0+T,X1-T,4,Z1-T,st.trim);i('s',X0+T,0,Z1-T-.8,dl,4,Z1-T,st.trim);i('s',dr,0,Z1-T-.8,X1-T,4,Z1-T,st.trim);
 i('n',X0+T,H_-4,Z0+T,X1-T,H_,Z0+T+1.2,st.trim);i('w',X0+T,H_-4,Z0+T,X0+T+1.2,H_,Z1-T,st.trim);i('e',X1-T-1.2,H_-4,Z0+T,X1-T,H_,Z1-T,st.trim);i('s',X0+T,H_-4,Z1-T-1.2,X1-T,H_,Z1-T,st.trim);
 for(const [s,x0,z0,x1,z1] of [['n',X0,Z0,X1,Z0+T],['w',X0,Z0+T,X0+T,Z1-T],['e',X1-T,Z0+T,X1,Z1-T],['s',X0,Z1-T,dl,Z1],['s',dr,Z1-T,X1,Z1]])bx(s,x0-.3,IBLOW,z0-.3,x1+.3,IBLOW+1.4,z1+.3,st.trim,'L');
 /* the doorway: a frame, the door standing open against the wall inside, and from outside a dark way in */
 for(const q of [[dl-2.5,0,dl,bank?39:34],[dr,0,dr+2.5,bank?39:34],[dl-2.5,bank?36:31,dr+2.5,bank?39:34]])bx('s',q[0],q[1],Z1-T-.6,q[2],q[3],Z1+1.2,st.frame,'f');
 if(bank){i('s',dl-14,0,Z1-T-1.6,dl-.5,35,Z1-T,st.door);i('s',dr+.5,0,Z1-T-1.6,dr+14,35,Z1-T,st.door);i('s',dl-3,15,Z1-T-2.2,dl-1.5,19,Z1-T-1.6,'#e8c020');i('s',dr+1.5,15,Z1-T-2.2,dr+3,19,Z1-T-1.6,'#e8c020')}
 else if(KHI())pt('s',dl-b.dw/2+1.2,kp('leaf',{x:dl-b.dw/2+1.2,z:Z1-T,ry:Math.PI,sx:1.08,cols:[st.door]}));else{i('s',dl-b.dw+3,0,Z1-T-1.6,dl-.5,30,Z1-T,st.door);i('s',dl-b.dw+5,14,Z1-T-2.4,dl-b.dw+7,16,Z1-T-1.6,'#e8c040')}
 /* it2 (2026-12-15): the doorway is open from outside too (no dark box in it); the door stands open against the front wall */
 if(!bank&&KHI())pt('s',dl-b.dw/2-.8,kp('leaf',{x:dl-b.dw/2-.8,z:Z1+1.2,sx:1.08,cols:[st.door]}),'c');else if(!bank){bx('s',dl-b.dw+1,0,Z1+1.2,dl-2.6,30,Z1+2.6,st.door,'c');bx('s',dl-b.dw+4,14,Z1+2.6,dl-b.dw+6,16,Z1+3.4,'#e8c040','c')}
 if(!bank){
  /* timber framing outside, like the old shop fronts */
  for(const q of [X0+2.5,X0+w*.3,X0+w*.7,X1-2.5]){o('s',q-2.5,3,Z1-.2,q+2.5,H_,Z1+1,st.beam);o('n',q-2.5,3,Z0-1,q+2.5,H_,Z0+.2,st.beam)}
  for(const q of [Z0+2.5,0,Z1-2.5]){o('w',X0-1,3,q-2.5,X0+.2,H_,q+2.5,st.beam);o('e',X1-.2,3,q-2.5,X1+1,H_,q+2.5,st.beam)}
  o('n',X0-.5,H_-3,Z0-1,X1+.5,H_,Z0+1,st.beam);o('n',X0-.5,3,Z0-1,X1+.5,6,Z0+1,st.beam);o('s',X0-.5,H_-3,Z1-1,X1+.5,H_,Z1+1,st.beam);
  o('s',X0-.5,3,Z1-1,dl-2.5,6,Z1+1,st.beam);o('s',dr+2.5,3,Z1-1,X1+.5,6,Z1+1,st.beam);
  o('w',X0-1,H_-3,Z0,X0+1,H_,Z1,st.beam);o('w',X0-1,3,Z0,X0+1,6,Z1,st.beam);o('e',X1-1,H_-3,Z0,X1+1,H_,Z1,st.beam);o('e',X1-1,3,Z0,X1+1,6,Z1,st.beam);
  /* two front windows with flower boxes, lit inside too */
  for(const q of [X0+w*.15,X1-w*.15])if(KHI()){pt('s',q,[].concat(kp('win',{x:q,y:17,z:Z1,sx:.92,sy:.88,cols:[st.frame,st.beam]}),kp('fbox',{x:q,y:10.8,z:Z1,b:30,cols:['#6a4426']})),'o');pt('s',q,kp('win',{x:q,y:17,z:Z1-T,ry:Math.PI,sx:.92,sy:.88,cols:[st.frame,st.trim]}))}else{o('s',q-13,17,Z1,q+13,35,Z1+1,'#2e1c10');o('s',q-11,19,Z1+.3,q+11,33,Z1+1.3,'#f0c860',1);o('s',q-13,13,Z1,q+13,16,Z1+5,'#6a4426');
   o('s',q-11,16,Z1+1,q-7,19,Z1+4,'#e04848');o('s',q-3,16,Z1+1,q+1,19,Z1+4,'#f0d040');o('s',q+5,16,Z1+1,q+9,19,Z1+4,'#e070c0');
   i('s',q-13,17,Z1-T-1,q+13,35,Z1-T,'#2e1c10');i('s',q-11,19,Z1-T-1.3,q+11,33,Z1-T-.3,'#f4e4b0',1);i('s',q-.6,19,Z1-T-1.6,q+.6,33,Z1-T-1,'#2e1c10');i('s',q-11,25.4,Z1-T-1.6,q+11,26.6,Z1-T-1,'#2e1c10')}
  /* lanterns on the side walls inside */
  for(const [s,x] of [['w',X0+T],['e',X1-T]]){const k=s==='w'?1:-1,m=x+k*3;if(KHI()){pt(s,0,kp('lamp',{x,y:27,ry:k*Math.PI/2,k:.8,fr:1}));continue}i(s,Math.min(x,x+k*5),26,-1,Math.max(x,x+k*5),27.4,1,'#2a2a30');i(s,m-2,19,-2,m+2,25,2,'#ffd070',1);i(s,m-2.5,25,-2.5,m+2.5,26.4,2.5,'#2a2a30');i(s,m-2.5,17.6,-2.5,m+2.5,19,2.5,'#2a2a30')}
 }else{
  /* the bank: stone bands outside, dark wood panelling inside, a porch on four columns, and a vault door behind the counter */
  for(const y of [16,32]){o('n',X0-.4,y,Z0-.4,X1+.4,y+1.2,Z0,'#a49c8c');o('w',X0-.4,y,Z0,X0,y+1.2,Z1,'#a49c8c');o('e',X1,y,Z0,X1+.4,y+1.2,Z1,'#a49c8c');o('s',X0-.4,y,Z1,dl-2.5,y+1.2,Z1+.4,'#a49c8c');o('s',dr+2.5,y,Z1,X1+.4,y+1.2,Z1+.4,'#a49c8c')}
  i('n',X0+T,4,Z0+T,X1-T,15,Z0+T+.7,'#6a4424');i('w',X0+T,4,Z0+T,X0+T+.7,15,Z1-T,'#6a4424');i('e',X1-T-.7,4,Z0+T,X1-T,15,Z1-T,'#6a4424');i('s',X0+T,4,Z1-T-.7,dl-2.5,15,Z1-T,'#6a4424');i('s',dr+2.5,4,Z1-T-.7,X1-T,15,Z1-T,'#6a4424');
  i('n',X0+T,15,Z0+T,X1-T,16.2,Z0+T+1,'#c8a030');i('w',X0+T,15,Z0+T,X0+T+1,16.2,Z1-T,'#c8a030');i('e',X1-T-1,15,Z0+T,X1-T,16.2,Z1-T,'#c8a030');i('s',X0+T,15,Z1-T-1,dl-2.5,16.2,Z1-T,'#c8a030');i('s',dr+2.5,15,Z1-T-1,X1-T,16.2,Z1-T,'#c8a030');
  /* the porch: a floor, steps, four columns and the beam over them; the rim all round the top under the roof */
  o('s',-112,0,Z1,112,2.5,Z1+22,'#a8a090');o('s',-64,0,Z1+22,64,1.4,Z1+29,'#988f80');
  for(const c of [-89,-55,55,89]){o('s',c-6,2.5,Z1+7,c+6,4.5,Z1+19,'#c8c0b0');o('s',c-6,44.5,Z1+7,c+6,47,Z1+19,'#c8c0b0');pt('s',c,lat3(c,4.5,Z1+13,4.6,4,40,10,'#d8d0c0'),'o')}
  o('s',-108,47,Z1,108,56,Z1+22,'#c8c0b0');bx('s',X0,48,Z1-T,X1,56,Z1,'#c8c0b0');bx('n',-108,48,Z0-4,108,56,Z0+T,'#c8c0b0');bx('w',-108,48,Z0,X0+T,56,Z1,'#c8c0b0');bx('e',X1-T,48,Z0,108,56,Z1,'#c8c0b0');
  /* the vault door on the back wall, behind Ben; a lamp either side */
  const zi=Z0+T;i('n',-21,0,zi,21,40,zi+1.2,'#5a5a62');i('n',-23,40,zi,23,43,zi+1.6,'#c8a030');
  pt('n',0,grp3({y:21,z:zi+1.2,rx:Math.PI/2},lat3(0,0,0,17,17,2.4,18,'#8a8a94'),lat3(0,2.4,0,13,13,.8,18,'#a4a4ae'),lat3(0,3.2,0,4,4,2.6,10,'#c8a030')));
  for(let k=0;k<4;k++)pt('n',0,grp3({y:21,z:zi+5.4,rz:k*Math.PI/4},box3(-12,-.8,-.6,12,.8,.6,'#c8a030')));
  for(const q of [-15,-9,9,15])i('n',q-1.4,8,zi+1.2,q+1.4,10,zi+2.2,'#3a3a40');
  for(const x of [-60,60]){i('n',x-1,22,zi,x+1,25,zi+4,'#2a2a30');i('n',x-2.5,25,zi+2,x+2.5,31,zi+6,'#ffd070',1);i('n',x-3,31,zi+1.5,x+3,32.5,zi+6.5,'#2a2a30')}
 }
 if(b.id==='w'){ /* Brom's back wall: swords on a rack either side, two crossed axes over him */
  const zi=Z0+T;for(const x0 of [-80,24]){i('n',x0,13,zi,x0+56,15,zi+2.4,'#6a4424');i('n',x0,33,zi,x0+56,35,zi+2.4,'#6a4424');
   for(let k=0;k<5;k++){const x=x0+6+k*11;i('n',x-.9,18,zi+.6,x+.9,36,zi+1.4,'#c8c8d0');i('n',x-3.4,16,zi+.4,x+3.4,17.6,zi+1.8,'#a88a30');i('n',x-.7,11,zi+.6,x+.7,16,zi+1.6,'#4a2e1a')}}
  for(const d of [-1,1])pt('n',0,grp3({y:26,z:zi+1.5,rz:d*.75},box3(-.9,-14,-.6,.9,14,.6,'#6a4424'),box3(d>0?-1:-6,8,-.9,d>0?6:1,15,.9,'#9a9aa4')));
  i('n',-6,20,zi+.2,6,32,zi+1.4,'#8a2020');i('n',-4,22,zi+1.4,4,30,zi+1.9,'#e8c040');
 }
 if(b.id==='a'){ /* Elda's back wall: kite shields in a row, and a shelf of helmets */
  const zi=Z0+T,SH=[[-76,'#b02820'],[-52,'#3a5ab0'],[52,'#2a7a3a'],[76,'#e0b020']];
  for(const [x,c] of SH){pt('n',x,grp3({x,y:26,z:zi},ext3([0,10,8,7,7,-3,0,-11,-7,-3,-8,7],0,1.4,c)));i('n',x-1,18,zi+1.4,x+1,34,zi+2,'#e8e0c8');i('n',x-6,28,zi+1.4,x+6,30,zi+2,'#e8e0c8')}
  i('n',-30,30,zi,30,32,zi+6,'#4a4a5e');
  for(const [x,c] of [[-20,'#aab0c0'],[0,'#c8904a'],[20,'#5a5a6a']]){pt('n',x,sph3(x,36,zi+3.4,4.4,c,{sy:1.05,n:10,m:6}));i('n',x-3,35,zi+7.6,x+3,36.2,zi+8,'#1a1a1a')}
 }
 if(IBDEC[b.dec||b.id])IBDEC[b.dec||b.id]({i,pt,zi:Z0+T,X0,X1,Z0,Z1,T,st,b});
 return b.wl=L}
/* the back walls of the small shops and the inns: shelves of goods, mirrors, a map, potions, a hearth */
const IBDEC=(()=>{
 const shelf=({i,zi,st},x0,x1,y)=>{i('n',x0,y,zi,x1,y+1.4,zi+6,st.trim);i('n',x0+2,y-3,zi,x0+3.4,y,zi+4,st.trim);i('n',x1-3.4,y-3,zi,x1-2,y,zi+4,st.trim)},
  bot=(q,x,y,c,e)=>q.pt('n',x,[].concat(lat3(x,y,q.zi+3,1.9,1.9,4.4,7,c,{e:e?1:0}),lat3(x,y+4.4,q.zi+3,1.9,.7,1.4,7,c),lat3(x,y+5.8,q.zi+3,.8,.8,1.6,6,'#e8e0c8')));
 return {
 s(q){for(const s of [-1,1]){const a=s<0?-60:22,b=a+38;shelf(q,a,b,14);shelf(q,a,b,26);for(let k=0;k<4;k++)q.pt('n',a+5+k*9,sph3(a+5+k*9,17.6,q.zi+3,3.1,k%2?'#d09a50':'#b87a38',{sx:1.35,sy:.8,n:8,m:5}));
   for(let k=0;k<5;k++)bot(q,a+4+k*7.5,27.4,['#c83a3a','#3a8ac8','#e0b040','#4a9a4a','#c86a2a'][k])}
  for(let k=0;k<5;k++)q.pt('n',-12+k*6,[].concat(lat3(-12+k*6,24,q.zi+2,.5,.5,9,4,'#c8b080'),sph3(-12+k*6,22,q.zi+2,2.2,k%2?'#f0e8d8':'#b05a3a',{n:7,m:4})))},
 g(q){for(const s of [-1,1]){const a=s<0?-60:22,b=a+38;shelf(q,a,b,13);shelf(q,a,b,25);const C=['#8a5a3a','#3a6a9a','#c8a050','#7a3a3a','#4a7a4a','#9a9aa4'];
   for(let k=0;k<4;k++){const x=a+5+k*9,h=4+(k*7+(s>0?3:0))%5;q.i('n',x-3.4,14.4,q.zi+.6,x+3.4,14.4+h,q.zi+5,C[(k+(s>0?2:0))%6]);if(k%2)bot(q,x,26.4,C[(k+3)%6]);else q.i('n',x-3,26.4,q.zi+.6,x+3,31,q.zi+5,C[(k+4)%6])}}
  q.pt('n',-7,grp3({x:-7,y:28,z:q.zi+1,rx:Math.PI/2},lat3(0,0,0,6,6,2,12,'#c8a868'),lat3(0,2,0,3,3,.4,10,'#6a5030')));q.i('n',5,18,q.zi,6.4,36,q.zi+1.2,'#7a5230');q.i('n',2,14,q.zi,9.4,18.6,q.zi+1.4,'#9a9aa4')},
 c(q){for(const x of [-42,0,42]){q.i('n',x-10,9,q.zi,x+10,37,q.zi+1.2,'#d8b040');q.i('n',x-8.4,10.6,q.zi+1.2,x+8.4,35.4,q.zi+1.7,'#b4dcec');q.i('n',x-5,15,q.zi+1.7,x-3.6,32,q.zi+1.9,'#eafaff');q.i('n',x-1.6,20,q.zi+1.7,x-.8,33,q.zi+1.9,'#eafaff')}
  for(const x of [-62,-24,18,56])q.i('n',x,4,q.zi,x+7,36,q.zi+1.6,'#d86aa8')},
 h(q){q.i('n',-24,12,q.zi,24,37,q.zi+1,'#5a3a1e');q.i('n',-22,14,q.zi+1,22,35,q.zi+1.5,'#e8d8a8');q.i('n',-18,17,q.zi+1.5,-4,30,q.zi+1.8,'#8ab06a');q.i('n',-4,20,q.zi+1.5,12,33,q.zi+1.8,'#a8c07a');q.i('n',12,15,q.zi+1.5,20,27,q.zi+1.8,'#7aa8c8');q.i('n',-16,23,q.zi+1.8,16,24,q.zi+2,'#b89a60');
  for(const [x,y] of [[-10,26],[3,28],[7,22]])q.i('n',x-1,y-1,q.zi+1.8,x+1,y+1,q.zi+3,'#d83a2a');
  for(const s of [-1,1]){const a=s<0?-62:30,b=a+32;for(const y of [12,22,32]){shelf(q,a,b,y);for(let k=0;k<5;k++){const x=a+4+k*6;if((k+y)%3)q.i('n',x-2,y+1.4,q.zi+.5,x+2,y+6.5+(k%2),q.zi+5,['#7a2a2a','#2a4a7a','#2a6a4a','#8a6a2a'][(k+y)%4]);else q.pt('n',x,grp3({x,y:y+3.4,z:q.zi,rx:Math.PI/2},lat3(0,0,0,1.8,1.8,5.6,7,'#efe6cc')))}}}},
 au(q){q.i('n',-40,10,q.zi,40,36,q.zi+1.2,'#7a4e2a');for(let k=0;k<8;k++){const x=-34+(k%4)*18,y=13+Math.floor(k/4)*11;q.i('n',x,y,q.zi+1.2,x+12,y+9,q.zi+1.6,k%3?'#efe6cc':'#f8e0a0');q.i('n',x+5,y+7,q.zi+1.6,x+7,y+8.6,q.zi+2,'#c83a3a')} /* the back wall: a board of pinned notices, and a red banner either side */
  for(const a of [-62,50]){q.i('n',a,6,q.zi,a+12,36,q.zi+1.2,'#8a2a24');q.i('n',a+2,30,q.zi+1.2,a+10,33,q.zi+1.6,'#e8c020');q.i('n',a+4,12,q.zi+1.2,a+8,26,q.zi+1.6,'#c8a030')}},
 ap(q){for(const s of [-1,1]){const a=s<0?-60:20,b=a+40;shelf(q,a,b,12);shelf(q,a,b,24);const C=['#d0608a','#6ae0b0','#7a8ae8','#e8c040','#c86aff','#5ad0e8'];for(let k=0;k<5;k++){bot(q,a+5+k*7.6,13.4,C[(k+(s>0?2:0))%6],1);bot(q,a+5+k*7.6,25.4,C[(k+3+(s>0?1:0))%6],k%2)}}
  HERBS.slice(0,5).forEach((hb,k)=>q.pt('n',-12+k*6,[].concat(lat3(-12+k*6,27,q.zi+2,.4,.4,9,4,'#c8b080'),sph3(-12+k*6,25,q.zi+2,2.3,hb.c,{sy:1.6,n:6,m:4}))))},
 inn(q){const c=q.b.s==='forgotten'?'#4a4044':/^(sand|mesa)$/.test(q.b.s)?'#c89a64':'#7a746a'; /* a hearth with a fire, a shelf of mugs, and the stairs up */
  q.i('n',-54,0,q.zi,-24,26,q.zi+5,c);q.i('n',-48,0,q.zi+5,-30,17,q.zi+5.4,'#1a1210');q.i('n',-57,26,q.zi,-21,29,q.zi+7,q.st.trim);q.i('n',-47,0,q.zi+5,-31,2,q.zi+9,'#4a3018');
  q.i('n',-45,2,q.zi+5.4,-33,8,q.zi+7,'#ff8a2a',1);q.i('n',-42,7,q.zi+5.6,-36,12.5,q.zi+6.8,'#ffd050',1);
  shelf(q,-14,18,25);for(let k=0;k<5;k++)q.pt('n',-10+k*6,lat3(-10+k*6,26.4,q.zi+3,1.8,1.8,4,7,k%2?'#c8a050':'#a8a8b0'));
  for(let k=0;k<5;k++)q.i('n',26+k*6,0,q.zi,32+k*6,6+k*6,q.zi+11,k%2?'#8a5e34':'#7a5230');q.i('n',25,16,q.zi+10,27,24,q.zi+11.4,q.st.trim)}}})();
/* the roof and chimney of a closed building (and the bank's gold sign) */
function ibRoof(b){const w=b.x1-b.x0,d=b.y1-b.y0,X0=-w/2,X1=w/2,Z0=-d/2,Z1=d/2;
 if(b.id==='bk')return [].concat(grp3({ry:Math.PI/2},pri3(-(Z1+24),56,X0-8,-(Z0-6),X1+8,24,'#d0c8b8')),ibB(box3(-8,60,Z1+24.2,8,74,Z1+25.2,'#e8c020')),ibB(box3(-4,63,Z1+25.2,4,71,Z1+25.6,'#b8901a')));
 const rf=IBS[b.id]?IBS[b.id].roof:b.id==='w'?'#8a3a2a':'#46587a',ch=b.ch!=null?b.ch:b.sm?-44:b.id==='w'?50:-60,cz=b.chz||0,rh=b.sm?32:36;
 return [].concat(pri3(X0-9,b.h,Z0-10,X1+9,Z1+10,rh,rf),kRidge(X0-9,X1+9,b.h+rh,0,shade(rf,-10))||[],box3(ch-8,b.h,cz-6,ch+8,b.h+rh+12,cz+6,'#7a4a3a'),kp('chcap',{x:ch,y:b.h+rh+11.6,z:cz,fr:1,b:0,sx:1.1,cols:['#8a5444','#b06a48']},box3(ch-9.5,b.h+rh+12,cz-7.5,ch+9.5,b.h+rh+15,cz+7.5,'#4a2c22')))}
/* the kit's look for one of these: its plaster (the bank: blocks of stone), its roof */
const ibLook=b=>{const bank=b.id==='bk',st=ibSt(b)||(bank?{wall:'#b8b0a0',trim:'#a8a090'}:b.id==='w'?{wall:'#b49a76',beam:'#4a2e1a'}:{wall:'#c8c2b4',beam:'#34344a'}),q=b.inn?KST[b.s]:null,sf=q&&b.s!=='humans'?q[0]:'plast',rf=IBS[b.id]?IBS[b.id].roof:b.id==='w'?'#8a3a2a':'#46587a';
 return {m:bank?kM(['#b8b0a0','#c8c0b0'],'block','#d0c8b8','slate'):kM(st.wall,sf,rf,b.id==='ap'?'scale':/^(a|h)$/.test(b.id)?'slate':'tile','#7a4a3a','brick'),win:0,amp:bank?.45:0,gab:bank?'#c8c0b0':st.wall,trim:bank?'#e4dccc':st.beam}};
/* each side cut into pieces about 44 long, so you and the furniture sort in front of or behind each piece */
function ibSegs(b){if(b.sg)return b.sg;const w=b.x1-b.x0,d=b.y1-b.y0,cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,S=[];
 for(const s of ['n','s','w','e']){const ax=s==='n'||s==='s',L=ax?w:d,n=Math.ceil(L/44),A=-L/2;
  for(let i=0;i<n;i++){const a=i?A+L*i/n:A-30,e=i<n-1?A+L*(i+1)/n:-A+30,m=(Math.max(a,A)+Math.min(e,-A))/2,lx=ax?m:s==='w'?-w/2+2:w/2-2,lz=ax?s==='n'?-d/2+2:d/2-2:m;
   S.push({s,a,e,k:s+i,lx,lz,x:cx+lx,y:cy+lz,nx:s==='w'?-1:s==='e'?1:0,ny:s==='n'?-1:s==='s'?1:0})}}
 return b.sg=S}
/* things fixed on a wall are drawn after the wall face behind them (pic3 sorts faces by their middles, which put a window at the far
   end of a long wall behind it): a nudge nearer, less than any wall's distance from another */
const IBB=30,ibB=(F,k)=>{for(const f of F)f.b=k==null?IBB:k;return F};
/* which of a building's boxes and parts are drawn: in the closed model (not the inside), in a full wall seen from inside (not the outside,
   which faces away), in a cut-away wall (the outside and what's under the cut) */
const ibUse=(m,v)=>v==='c'?m!=='i'&&m!=='L':v==='h'?m!=='o'&&m!=='L'&&m!=='c':m!=='i'&&m!=='c';
/* one piece of wall, full height or cut away, built round its own middle */
function ibSegM(b,g,low){const F=[],ax=g.s==='n'||g.s==='s';
 for(const q of ibWalls(b)){if(q.s!==g.s||!ibUse(q.m,low?'l':'h'))continue;
  if(q.f){if(low||q.a<g.a||q.a>=g.e)continue;{const R=ibB(grp3({x:-g.lx,z:-g.lz},q.f));if(b.A)q.f.forEach((f,i)=>{R[i].b=IBB+(f.b||0)});F.push(...R)}continue}
  let [x0,y0,z0,x1,y1,z1]=q.b;if(ax){x0=Math.max(x0,g.a);x1=Math.min(x1,g.e)}else{z0=Math.max(z0,g.a);z1=Math.min(z1,g.e)}
  if(low&&q.m!=='L'){if(y0>=IBLOW)continue;y1=Math.min(y1,IBLOW)}if(x1<=x0||z1<=z0||y1<=y0)continue;
  F.push(...ibB(box3(x0-g.lx,y0,z0-g.lz,x1-g.lx,y1,z1-g.lz,q.c,q.e),q.m?IBB:0))}
 return b.A?abSun(F):kSkin(F,ibLook(b),g.lx,g.lz)}
function ibClosed(b){if(b.A)return b.A.closed(b);if(b.inn)return innModel(b.s);const F=[];for(const q of ibWalls(b)){if(!ibUse(q.m,'c'))continue;if(q.f)F.push(...ibB(grp3({},q.f)));else F.push(...ibB(box3(...q.b,q.c,q.e),q.m&&q.m!=='c'?IBB:0))}return kSkin(F.concat(ibRoof(b)),ibLook(b))}
/* ---- the furniture: [model, x, y] in the area's coordinates ---- */
const IBM={
 cnt:()=>{const F=[].concat(box3(-52,0,-7,52,14,7,'#6a4424'),box3(-54,14,-8,54,16.5,8,'#a87a4a'),ibB(box3(-52,0,6.6,52,1.6,7.4,'#3a2414'),10));for(let x=-44;x<=44;x+=11)F.push(...ibB(box3(x-.5,1.6,7,x+.5,14,7.5,'#4a2e1a'),10));return F},
 cntW:()=>[].concat(IBM.cnt(),box3(-38,16.5,-1,-10,17.6,1,'#c8c8d0'),box3(-10,16.5,-3.4,-8,18.4,3.4,'#a88a30'),box3(-8,16.5,-.9,-2,18,.9,'#4a2e1a'),
  box3(12,16.5,-.9,36,17.8,.9,'#6a4424'),box3(30,16.5,-5,36,18.6,1.4,'#8a8a92'),lat3(-46,16.5,2,3,3,2.6,8,'#e8c020'),lat3(-44,16.5,-3,3,3,1.6,8,'#d8b018')),
 cntA:()=>[].concat(IBM.cnt(),sph3(-26,19.5,0,5.4,'#aab0c0',{sy:.95,n:10,m:6}),box3(-27,13,4.6,-25,20,5.6,'#8a8a96'),box3(4,16.5,-5,26,19,5,'#8a8a96'),box3(6,19,-4,24,20,4,'#9a9aa6'),
  box3(32,16.5,-3,38,20,2,'#5a4a3a'),box3(40,16.5,-3,46,20,2,'#5a4a3a')),
 cntB:()=>{const F=[].concat(box3(-64,0,-6,64,12,6,'#d8d0c0'),box3(-66,12,-7,66,14,7,'#f0ead8'),ibB(box3(-64,0,5.6,64,1.6,6.6,'#a8a090'),10),box3(-66,30,-1.2,-24,32.4,1.2,'#c8a030'),box3(24,30,-1.2,66,32.4,1.2,'#c8a030'),box3(-25.5,14,-1.4,-23,33,1.4,'#c8a030'),box3(23,14,-1.4,25.5,33,1.4,'#c8a030'));
  for(let x=-58;x<=58;x+=26)F.push(...ibB(box3(x-8,3,6,x+8,10,6.6,'#c8c0b0'),10));
  for(let x=-63;x<=63;x+=5.25)if(Math.abs(x)>26)F.push(...box3(x-.45,14,-.45,x+.45,30,.45,'#c8a030'));
  return F.concat(lat3(-6,14,2,2.4,2.4,3,8,'#e8c020'),lat3(-1,14,3,2.4,2.4,1.6,8,'#d8b018'),lat3(5,14,1,2.4,2.4,4.4,8,'#e8c020'),box3(-12,14,-5,-8,15.5,-1,'#efe6cc'))},
 grind:()=>[].concat(box3(-12,0,-5,-9,14,5,'#5a3a1e'),box3(9,0,-5,12,14,5,'#5a3a1e'),box3(-12,13,-.8,12,14.6,.8,'#3a2414'),grp3({y:16,rz:Math.PI/2},lat3(0,-3,0,11,11,6,14,'#8a8478')),box3(-14,0,-8,14,5,-5,'#5a3a1e')),
 bsw:()=>{const F=T3M.barrel();for(let k=0;k<5;k++){const a=k*1.26,x=Math.cos(a)*3.2,z=Math.sin(a)*3.2;F.push(...grp3({x,z,rz:(k%2?.12:-.12)},box3(-.8,8,-.5,.8,24,.5,'#c8c8d0'),box3(-3,24,-.8,3,25.4,.8,'#a88a30'),box3(-.6,25.4,-.6,.6,30,.6,'#4a2e1a')))}return F},
 crateX:()=>[].concat(T3M.crate(),grp3({y:13,rz:.3},box3(-1,0,-1,1,16,1,'#6a4424'),box3(-1,12,-4,4,17,1,'#8a8a92')),grp3({x:-3,y:13,rz:-.25},box3(-.8,0,-.8,.8,14,.8,'#6a4424'),sph3(0,15,0,2.8,'#5a5a62',{n:7,m:4}))),
 anvil:()=>grp3({ry:Math.PI/2},T3M.anvil(),box3(-30,0,12,-18,9,20,'#3a3a3a'),box3(-29,9,13,-19,9.6,19,'#ff7a20',1)),
 rackR:()=>{const F=[].concat(box3(-28,0,-2,-24,36,2,'#5a3a1e'),box3(24,0,-2,28,36,2,'#5a3a1e'),box3(-30,34,-3,30,38,3,'#6a4424'),box3(-30,2,-6,30,4,6,'#6a4424'));
  for(let k=0;k<4;k++){const x=-18+k*12;if(k%2)F.push(...box3(x-.6,6,-.6,x+.6,32,.6,'#6a4424'),...box3(x-.6,24,-.9,x+4.4,31,.9,'#9a9aa4'));else F.push(...box3(x-.9,8,-.6,x+.9,30,.6,'#c8c8d0'),...box3(x-3.4,6,-1,x+3.4,8,1,'#a88a30'))}
  return grp3({ry:Math.PI/2},F)},
 mann:c=>{const k=c||'#aab0c0';return [].concat(box3(-6,0,-6,6,2,6,'#5a3a1e'),box3(-1,2,-1,1,12,1,'#5a3a1e'),box3(-5.5,9,-3.4,5.5,13,3.4,'#4a4a5a'),box3(-5,12,-3,5,23,3,k),box3(-7.5,20,-3.6,7.5,24.5,3.6,k),
  box3(-7.5,14,-2,-5.5,21,2,k),box3(5.5,14,-2,7.5,21,2,k),lat3(0,24.5,0,1.6,1.6,1.4,6,'#5a3a1e'),sph3(0,28.6,0,4.2,k,{sy:1.1,n:10,m:6}),box3(-2.8,28,3.4,2.8,29,4.3,'#1a1a1a'),box3(-.6,23,3,.6,26,3.6,'#e8c040'))},
 mannS:()=>IBM.mann('#aab0c0'),mannB:()=>IBM.mann('#c8904a'),mannD:()=>[].concat(IBM.mann('#4a4a5a'),box3(-6,6,-4.6,6,23,-3.6,'#7a2020')),mannC:()=>IBM.mann('#8a8a96'),
 shStand:()=>{const F=[].concat(box3(-26,0,-6,26,3,6,'#5a3a1e'),box3(-26,3,-1.5,-23,24,1.5,'#5a3a1e'),box3(23,3,-1.5,26,24,1.5,'#5a3a1e'),box3(-26,22,-2,26,24.5,2,'#6a4424'));
  [[-13,'#b02820'],[0,'#3a5ab0'],[13,'#c8904a']].forEach(([x,c])=>F.push(...grp3({x,y:13,z:2.2,rx:Math.PI/2+.25},lat3(0,0,0,7,7,1.4,12,c),lat3(0,1.4,0,2,2,1.2,8,'#e8c040'))));return grp3({ry:-Math.PI/2},F)},
 chest:()=>CHEST3(false),chestO:()=>[].concat(CHEST3(true),sph3(0,18,0,9,'#e8c020',{sy:.4,n:9,m:4})),
 coins:()=>[].concat(sph3(0,0,0,13,'#e8c020',{sy:.45,n:12,m:5}),sph3(-6,0,5,8,'#d8b018',{sy:.4,n:9,m:4}),lat3(9,0,-4,3,3,6,8,'#e8c020'),lat3(12,0,2,3,3,4,8,'#d8b018'),sph3(2,5.2,-1,1.6,'#e8f4ff',{n:6,m:4})),
 bags:()=>[].concat(grp3({x:-6},T3M.sack()),grp3({x:6,z:3},T3M.sack()),grp3({z:-6},T3M.sack())).map(f=>({p:f.p,c:f.c==='#c8b080'?'#b89a5a':f.c})),
 plant:()=>[].concat(lat3(0,0,0,5,6.5,9,10,'#9a5a3a'),lat3(0,9,0,6.4,6.4,1,10,'#7a4a2a'),sph3(0,16,0,7,'#3f7a2e',{n:8,m:5}),sph3(-3,20,2,4.6,'#4a8a34',{n:7,m:4}),sph3(3,19,-2,4.4,'#376a28',{n:7,m:4})),
 bench:()=>T3M.bench(),
 cntS:()=>[].concat(IBM.cnt(),...[-40,-31,-22].map((x,k)=>sph3(x,19,k%2?2:-1,4,k%2?'#d09a50':'#b87a38',{sx:1.4,sy:.75,n:9,m:5})),...[8,14,20].map((x,k)=>J3(lat3(x,16.5,0,2.2,2.2,5,8,['#3a8ac8','#c83a8a','#3a8ac8'][k]),lat3(x,21.5,0,2.2,.8,1.6,8,['#3a8ac8','#c83a8a','#3a8ac8'][k]),lat3(x,23,0,.9,.9,1.4,6,'#e8e0c8'))),box3(30,16.5,-4,46,17.6,4,'#a8a8b0'),sph3(38,18.6,0,3,'#7aa0b8',{sx:2.2,sy:.5,n:8,m:4})),
 cntG:()=>[].concat(IBM.cnt(),box3(-36,16.5,-3,-28,18,3,'#a88a30'),box3(-32.6,18,-.6,-31.4,30,.6,'#a88a30'),box3(-42,29,-.6,-22,30,.6,'#a88a30'),lat3(-41,24,0,3.4,3.4,1,9,'#d8b040'),lat3(-23,22,0,3.4,3.4,1,9,'#d8b040'),box3(-41.3,25,-.3,-40.7,29,.3,'#8a7030'),box3(-23.3,23,-.3,-22.7,29,.3,'#8a7030'),
  box3(10,16.5,-5,24,25,4,'#8a5e34'),box3(9,24,-6,25,26,5,'#a87a4a'),lat3(38,16.5,0,4,3.4,8,9,'#9a5a3a'),sph3(36,26,1,2,'#e84a4a',{n:6,m:4}),sph3(40,26,-1,2,'#e8c040',{n:6,m:4}),sph3(38,27,2,2,'#4ac86a',{n:6,m:4})),
 cntF:()=>[].concat(IBM.cnt(),lat3(-40,16.5,0,3,2.4,2,8,'#8a6a4a'),sph3(-40,23,0,4.6,'#f0d8c0',{sy:1.2,n:9,m:6}),sph3(-40,25.4,-.8,5.4,'#e070b0',{sy:.9,n:9,m:6}),...[[-24,'#d0608a'],[-18,'#8a6ad0'],[-12,'#e8b040']].map(([x,c])=>J3(sph3(x,19,0,2.6,c,{n:8,m:5}),lat3(x,21,0,.8,.8,2,6,'#d8b040'))),
  box3(14,16.5,-4,30,18,4,'#f8e0ec'),box3(16,18,-.6,28,18.8,.4,'#c8c8d0'),box3(36,16.5,-.8,37.4,24,.8,'#d8b040'),grp3({x:36.7,y:28,rx:Math.PI/2},lat3(0,-.6,0,5,5,1.2,12,'#d8b040'),lat3(0,.6,0,4,4,.3,12,'#b4dcec'))),
 cntL:()=>[].concat(IBM.cnt(),box3(-46,16.5,-5,-24,17.4,5,'#6aa04a'),box3(-42,17.4,-3.6,-28,24,3.6,'#e8dcc0'),pri3(-43.4,24,-4.6,-26.6,4.6,6,'#8a3a2a'),box3(-36.4,17.4,3.6,-33.6,21.6,4,'#5a3a1e'),box3(-4,16.5,-5,8,17,4,'#efe6cc'),box3(-2,17,-3,10,17.5,5,'#f8f0d8'),
  lat3(18,16.5,0,2,2,3,8,'#1e1e28'),grp3({x:18,y:19,rz:-.4},box3(-.3,0,-.3,.3,10,.3,'#f8f8f8'),box3(-1.2,4,-.2,1.2,10,.2,'#f0f0f0')),box3(30,16.5,-4,44,19,4,'#7a2a2a'),box3(31,19,-3.6,43,21.4,3.6,'#2a4a7a')),
 cntV:()=>[].concat(IBM.cnt(),lat3(0,16.5,0,5,8,6,12,'#3a3a44'),lat3(0,22.5,0,8.6,8.6,1.6,12,'#4a4a56'),lat3(0,23.2,0,7.6,7.6,1,12,'#6ae0b0',{e:1}),lat3(-32,16.5,0,3,4.4,5,9,'#c8c0b0'),grp3({x:-31,y:19,rz:-.5},lat3(0,0,0,.9,1.4,9,6,'#e8e0d0')),
  ...[[22,'#d0608a'],[29,'#e8c040'],[36,'#7a8ae8']].map(([x,c])=>J3(lat3(x,16.5,0,2.4,2.4,4.6,8,c,{e:1}),lat3(x,21,0,2.4,.8,1.8,8,c),lat3(x,22.8,0,.9,.9,1.6,6,'#c8a070')))),
 cntI:()=>[].concat(IBM.cnt(),...[[-36,0],[-28,3],[30,-1]].map(([x,z])=>J3(lat3(x,16.5,z,2.2,2,5,8,'#c8a050'),lat3(x,21.5,z,2.2,2.4,1,8,'#fff8e8'),box3(x+2,17.6,z-.5,x+3.6,20.6,z+.5,'#c8a050'))),
  grp3({x:12,y:22,rx:Math.PI/2},lat3(0,-6,0,5.4,5.4,12,12,'#8a5e34'),lat3(0,-4.6,0,5.8,5.8,1.2,12,'#4a3a2a'),lat3(0,3.4,0,5.8,5.8,1.2,12,'#4a3a2a')),box3(11.4,18,6,12.6,20,9,'#d8b040')),
 tbl:()=>{const F=[].concat(lat3(0,0,0,4,2,2,8,'#5a3a1e'),lat3(0,2,0,1.6,1.6,11,8,'#5a3a1e'),lat3(0,13,0,10.4,10.4,1.8,14,'#8a5e34'),lat3(3,14.8,2,1.8,1.6,4,8,'#c8a050'),lat3(-4,14.8,-2,1.2,1.2,3,8,'#f4ecd0'),lat3(-4,17.8,-2,.6,0,1.6,6,'#ffc040',{e:1}));
  for(const [x,z] of [[-9,10],[10,-9]])F.push(...lat3(x,7,z,4.2,4.2,1.6,9,'#7a5230'),...lat3(x,0,z,2.6,2,7,7,'#5a3a1e'));return F},
 appl:()=>[].concat(T3M.barrel(),...[[-3,0],[3,1],[0,-3],[0,3],[1,0]].map(([x,z],k)=>sph3(x,k===4?16.5:14.6,z,2.6,k%2?'#c83a2a':'#e05a3a',{n:7,m:4}))),
 crateF:()=>T3M.crate(),
 chairF:()=>[].concat(lat3(0,0,0,6,5,2,10,'#c8c8d0'),lat3(0,2,0,1.6,1.6,6,8,'#a8a8b0'),box3(-7,8,-7,7,12,7,'#c84a8a'),box3(-7,12,-7,7,28,-4,'#d86aa8'),box3(-8.6,12,-6,-7,17,5,'#8a3a6a'),box3(7,12,-6,8.6,17,5,'#8a3a6a')),
 dress:()=>[].concat(box3(-5,0,-5,5,1.6,5,'#5a3a1e'),lat3(0,1.6,0,8.4,3.4,14,12,'#c84a9a'),lat3(0,15.6,0,3.4,4.6,7,10,'#e070b0'),sph3(0,23,0,4,'#e8d0b8',{sy:.6,n:9,m:5}),lat3(0,24,0,1.4,1.4,3,7,'#8a6a4a')),
 globe:()=>[].concat(lat3(0,0,0,6,4,2,10,'#5a3a1e'),lat3(0,2,0,1.4,1.4,8,8,'#6a4426'),sph3(0,18,0,7.6,'#4a8ac0',{n:12,m:8}),sph3(3,20,4.4,3.6,'#6aa04a',{n:7,m:5}),sph3(-4,16,4.2,3.2,'#6aa04a',{n:7,m:5}),lat3(0,25,0,.8,.8,3,6,'#d8b040')),
 scrolls:()=>[].concat(box3(-7,0,-7,7,12,7,'#6a4424'),...[[-3,-3],[3,-2],[0,3],[-4,3],[4,4]].map(([x,z],k)=>grp3({x,y:6,z,rz:(k%2?.12:-.12)},lat3(0,0,0,1.8,1.8,16+k,7,'#efe6cc')))),
 herbp:()=>[].concat(box3(-8,0,-8,8,8,8,'#6a4424'),...[[-4,-3,'#d0608a'],[3,-4,'#e8c040'],[0,3,'#9ae8f0'],[5,4,'#c86aff'],[-5,5,'#6ae0b0']].map(([x,z,c])=>J3(lat3(x,8,z,.6,.6,7,5,'#3a6a2a'),sph3(x,16,z,2.8,c,{n:7,m:4})))),
 cntU:()=>[].concat(IBM.cnt(),box3(-42,16.5,-4,-26,17.6,4,'#efe6cc'),box3(-40,17.6,-3,-28,18.2,3,'#f8f0d8'),lat3(-6,16.5,0,3.6,3.6,1.2,10,'#6a4424'),grp3({x:4,y:18.6,ry:.5},box3(-1,-.6,-.6,10,.6,.6,'#7a5230'),box3(8,-2.2,-2.2,12,2.2,2.2,'#5a3a1e')),lat3(28,16.5,0,3,3,1.8,8,'#e8c020'),lat3(28,18.3,0,2,2,1.6,8,'#d8b018'),lat3(40,16.5,-2,2.6,2.6,2.4,8,'#e8c020')), /* the auctioneer's counter: papers, a gavel on its block, coins */
 potV:()=>[].concat(lat3(0,0,0,6,9,9,12,'#3a3a44'),lat3(0,9,0,9.6,9.6,1.8,12,'#4a4a56'),lat3(0,10,0,8.4,8.4,1,12,'#c86aff',{e:1}))};
/* where each building's furniture stands, and the lights inside at night ([x, y, height]) */
const IBP={w:[['cntW',150,80],['grind',72,62],['bsw',226,56],['bsw',234,76],['crateX',212,74],['anvil',84,118],['rackR',238,118]],
 a:[['cntA',650,80],['mannB',570,64],['mannD',730,64],['mannS',574,108],['mannC',574,132],['shStand',732,120]],
 bk:[['cntB',400,104],['chest',314,84],['chestO',318,104],['bags',486,80],['coins',482,102],['plant',317,153],['plant',483,153]],
 inn:[['cntI',0,-4],['tbl',-46,22],['tbl',46,22]]};
for(const [id,cn,l1,l2,r1,r2] of [['s','cntS','appl','bags','crateF','appl'],['g','cntG','crateF','appl','bags','crateF'],['c','cntF','dress','plant','chairF','dress'],['h','cntL','globe','plant','scrolls','plant'],['ap','cntV','herbp','plant','potV','herbp'],['au','cntU','scrolls','plant','bags','crateX'],['lj','cntJ','logsI','crateX','stumpI','bags'],['mn','cntD','oreI','crateX','heapI','bags'],['mo','cntM','qbarrelI','crateF','crateX','bags'],['tr','cntT','crateX','crateF','stavesI','bags'],['hs','cntD','oreI','crateX','heapI','stumpI']]){const x=IBI[id].dx,y=IBI[id].y0;
 IBP[id]=[[cn,x,y+42],[l1,x-55,y+62],[l2,x-56,y+82],[r1,x+55,y+62],[r2,x+56,y+82]]}
IBP.cr=[['cntC',540,336],['sewI',470,380],['gemI',610,380],['scrolls',450,318],['bags',630,318]];
const IBL={w:[[150,60,34],[60,94,28],[240,94,28]],a:[[650,60,34],[560,94,28],[740,94,28]],bk:[[340,72,30],[460,72,30],[400,80,40]],inn:[[-39,-34,14],[46,20,22],[0,-30,32]],cr:[[540,316,36],[470,362,30],[610,362,30]]};
for(const id of ['s','g','c','h','ap','au','lj','mn','mo','tr','hs']){const b=IBI[id];IBL[id]=[[b.dx,b.y0+16,34],[b.dx-56,b.y0+50,28],[b.dx+56,b.y0+50,28]]}
/* the inns join the buildings once mkInns has placed them: their own coordinates, the box 128 x 88, the innkeeper behind the counter */
function ibInns(){for(const I of INNS){if(I.gone||I.dh!=null)continue;const w=INNSZ[0]/2,d=INNSZ[1]/2,b={id:'inn'+I.i,inn:1,up:!!I.up,I,s:I.s,dec:'inn',ox:I.x,oy:I.y,r:I.r,x0:-w,y0:-d,x1:w,y1:d,dx:0,dw:30,h:40,T:4,lab:I.n.toUpperCase(),so:[[-w,-d,w,6],[-w,6,-32,d],[32,6,w,d]],blk:[-w-6,-d-6,w+6,d+3]};
  IB.push(b);IBI[b.id]=b;[I.kx,I.ky]=ibW(b,0,-26)}
 IBM_=new Float64Array(IB.flatMap(b=>ibW(b,(b.x0+b.x1)/2,(b.y0+b.y1)/2)));
 for(const z in PROPS)if(WO[z])PROPS[z]=PROPS[z].filter(q=>!IB.some(b=>{if(b.up)return false;const [x,y]=ibL(b,WO[z][0]+q.x,WO[z][1]+q.y);return x>b.x0-14&&x<b.x1+14&&y>b.y0-40&&y<b.y1+12}))} /* no flowers or rocks in or right behind them */
const ibK=b=>b.inn?'inn:'+b.s:b.id;
/* the floor inside (ground, drawn once): planks in the shops, with a rug before the counter; marble in the bank, a red carpet to the counter */
function ibFloors(px,py,u){for(const b of IB){if(!!b.up!==!!u)continue;const [cx,cy]=ibW(b,(b.x0+b.x1)/2,(b.y0+b.y1)/2);if(Math.abs(cx-px)>1000*VFR||Math.abs(cy-py)>800*VFR)continue;if(!b.fl)b.fl=ibFloorPic(b);
 const dr=()=>{OX3=OY3=0;G3();const [ox,oy]=ibW(b,0,0),[fx,fy]=IBF[b.r||0];ctx.transform(fy,-fx,fx,fy,ox,oy);ctx.drawImage(b.fl,b.x0,b.y0)};if(b.up){const x=cx-WO[ELZ][0],y=cy-WO[ELZ][1];ctx.globalAlpha=ELF[elNr(x,y)];atH(cnH(x,y),dr);ctx.globalAlpha=1}else dr()}}
function ibFloorPic(b){if(b.A)return b.A.floor(b);const w=b.x1-b.x0,h=b.y1-b.y0,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),px=(x,y,ww,hh,col)=>{g.fillStyle=col;g.fillRect(x,y,ww,hh)},R_=Math.random;
 if(b.id==='bk'){for(let y=0;y<h;y+=12)for(let x=0;x<w;x+=12){const k=((x+y)/12)%2;px(x,y,12,12,k?'#d8d0c0':'#9a948a');px(x,y,12,1,'rgba(255,255,255,.18)');px(x,y+11,12,1,'rgba(0,0,0,.15)')}
  const cx=b.dx-b.x0;px(cx-17,50,34,h-50,'#c8a030');px(cx-15,50,30,h-50,'#8a2020');for(let y=54;y<h;y+=8)px(cx-13,y,26,1,'#a02828');px(cx-1,50,2,h-50,'#a83030')}
 else{const st=ibSt(b),P_=st?st.pl:b.id==='w'?['#8a6038','#7e5632','#94683e','#83592f']:['#7a6a58','#6e604e','#857462','#736452'];
  for(let y=0;y<h;y+=6){let x=-Math.floor(R_()*30);while(x<w){const l=24+Math.floor(R_()*36);px(x,y,l,6,P_[Math.floor(R_()*P_.length)]);px(x,y+5,l,1,'rgba(0,0,0,.25)');px(x+l-1,y,1,6,'rgba(0,0,0,.35)');px(x+2,y+2,1,1,'rgba(0,0,0,.3)');x+=l}}
  const cx=b.dx-b.x0,rc=st?st.rug:b.id==='w'?['#8a3020','#c8a050']:['#2e4a7a','#c8c0a0'],ry=st?h-38:58,rh=st?26:34;px(cx-40,ry,80,rh,rc[1]);px(cx-38,ry+2,76,rh-4,rc[0]);for(let x=cx-34;x<cx+34;x+=8)px(x,ry+6,4,rh-12,'rgba(255,255,255,.12)')}
 return c}
/* draw a building: closed from far off; from inside and up close (b.cut), the cut-away walls, the furniture and the lights, with the closed
   one fading over them while you come and go */
function ibDraw(b){const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,[X,Y]=ibW(b,cx,cy),c=b.cut||0,me=b===ibMe(),yw=(b.r||0)*Math.PI/2,K=ibK(b);
 if(c<1){let kx=X,ky=Y;if(c>0){let m=-1e18;for(const u of [b.x0,b.x1])for(const v of [b.y0,b.y1]){const [x,y]=ibW(b,u,v),d=GT[1]*x+GT[3]*y;if(d>m){m=d;kx=x;ky=y}}} /* fading: over everything inside */
  UP3.push({wx:kx,wy:ky,f:()=>{OX3=OY3=0;if(b.inn)litW(X,Y,20,140,b.s==='forgotten'?'255,90,40':'255,200,110');else if(b.id!=='bk'&&!b.A){const l=(b.x1-b.x0)*.35,y=Y+(b.y1-b.y0)/2;litW(X-l,y,26,70,'255,190,90');litW(X+l,y,26,70,'255,190,90')}
   ctx.globalAlpha=(1-c)*ELA;U3(X,Y);if(b.A&&!c)rmFade({x:X,y:Y,hw:(b.x1-b.x0)/2,hd:(b.y1-b.y0)/2,hh:200});m3('ib:'+K,()=>ibClosed(b),X,Y,CAMYAW+yw,8,false,{st:1});
   if(b.inn){U1(X,Y);tx(b.lab,X,Y-118*ZM,'#f8e0a0',11,'center')}else{const ly=Y-cy+(b.ly||b.y1);U1(X,ly);tx(b.lab,X,ly-b.lh*ZM,'#f8e0a0',13,'center')}ctx.globalAlpha=1}})}
 if(!c)return;
 const [ox,oy]=ibW(b,0,0);
 for(const g of ibSegs(b)){const [gx,gy]=ibW(b,g.x,g.y),[qx,qy]=ibW(b,g.nx,g.ny),nx=qx-ox,ny=qy-oy,low=nx*GT[1]+ny*GT[3]>0,k=low?4:me?30:9; /* walls facing the camera drop low; the ones behind sort behind everything inside */
  UP3.push({wx:gx+nx*k,wy:gy+ny*k,f:()=>{OX3=OY3=0;U3(gx,gy);m3('ibs:'+K+':'+g.k+(low?'l':'h'),()=>ibSegM(b,g,low),gx,gy,CAMYAW+yw,8,false,{st:1})}})}
 for(const [k,x,y] of IBP[b.dec||b.id]){const [wx,wy]=ibW(b,x,y);UP3.push({wx,wy,f:()=>{OX3=OY3=0;U3(wx,wy);m3('ibp:'+k,IBM[k],wx,wy,CAMYAW+yw,8,false,{st:1})}})}
 for(const [x,y,h] of IBL[b.dec||b.id]){const [wx,wy]=ibW(b,x,y);litW(wx,wy,h,80,b.s==='forgotten'?'255,110,60':'255,200,120')}}
function ibDrawAll(px,py,u){OX3=OY3=0;if(!u){const o=WO[P.zn]||[0,0];ibCuts(o[0]+P.x,o[1]+P.y)}for(const b of IB){if(!!b.up!==!!u)continue;const [x,y]=ibW(b,(b.x0+b.x1)/2,(b.y0+b.y1)/2);if(Math.abs(x-px)<1100*VFR&&Math.abs(y-py)<900*VFR)ibDraw(b)}}
let NORTH3=null;
function north3(t){if(!NORTH3){const L=NORTH3=[{k:'keep',x:400,y:116,lab:'DUNGEON',lh:74,ly:168},{k:'sign',x:344,y:494,lab:'v TOWN',lh:20}];
  for(let x=40;x<=360;x+=40)L.push({k:'fence',x,y:304,mk:()=>wall3('fence','#8a6440')});for(let x=450;x<=770;x+=40)L.push({k:'fence',x,y:304,mk:()=>wall3('fence','#8a6440')});for(let y=44;y<=284;y+=40)for(const x of [20,780])L.push({k:'fenceV',x,y,mk:()=>grp3({ry:Math.PI/2},wall3('fence','#8a6440'))}); /* it2 (2026-12-09): the fence goes round the dungeon */
  for(const tx_ of[344,456])L.push({k:'none',x:tx_,y:172,mk:()=>[],fx:(x,y)=>flame(x,y-50,performance.now()/1000,1)})}
 stand3(5,NORTH3);const o=WO[5];
 for(const g of guards(t)){const a=g.mv?(g.f>0?0:Math.PI):Math.PI/2;UP3.push({wx:o[0]+g.x,wy:o[1]+g.y,f:()=>{OX3=o[0];OY3=o[1];U3(g.x,g.y);sh3(g.x,g.y,8);m3('guard3',po=>hum3(GUARD3,po),g.x,g.y,yaw3(Math.cos(a),Math.sin(a)),g.mv?Math.floor(t*10)%8:8,false)}})}}
const GUARD3={top:'#7a7a88',bot:'#4a4a58',arm:'#8a8a98',sk:SKIN[2],helm:{c:'#9aa0b0'},cape:'#7a2020',belt:'#3a2614',wp:'spear',uw:.08,h:1.12,lg:1.12};
function town3(){if(!TOWN3)TOWN3=mkTown3();const o=WO[0],L=RLD||TXHIDE?TOWN3.filter(q=>q.k!==(RLD?"fount":"statue")&&(!RLD||q.k!=="statue")):TOWN3.slice();
 for(const q0 of L){const q=mapQ(0,q0);if(!q)continue;const {x,y}=q,mk_=q.mk||T3M[q.k];if(MAPED)MAPH.push({z:0,q:q0,x,y,key:mapK(0,q0)});UP3.push({wx:o[0]+x,wy:o[1]+y,f:()=>{OX3=o[0];OY3=o[1];if(MAPED)mapRing(0,mapK(0,q0),x,y);if(q.k==='lamp')litW(x,y,40,90,'255,200,110');else if(BWIN[q.k]){const [a,b]=BWIN[q.k];litW(x-a,y+b,26,70,'255,190,90');litW(x+a,y+b,26,70,'255,190,90')}if(q.house)for(const d of[-26,26])litW(x+d,y+47,30,80,'255,210,110'); /* the porch lanterns */U3(x,y);if(q.sh)sh3(x,y,q.sh);m3('t3:'+q.k,mk_,x,y,CAMYAW+(q.r||0)*Math.PI/2,8,false,{st:1});
  const lab=q.house?(G.house.own?'YOUR HOUSE':'FOR SALE'):q.lab;if(signText(q,x,y)){}else if(lab){U1(x,q.ly||y);tx(lab,x,(q.ly||y)-q.lh*ZM,q.house?(G.house.own?'#8f8':'#f88'):'#f8e0a0',q.lh>30?13:10,'center')}}})}}
