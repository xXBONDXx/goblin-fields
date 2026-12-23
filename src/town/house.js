/* ================= house ================= */
/* it2 (2026-12-09): the storage chest moves in build mode too. G.house.cp = its spot's top-left [x, y] once moved (default 555, 88); CHD() = how far it moved */
const CHB=()=>{const c=G.house.cp;return Array.isArray(c)&&c.length===2&&c.every(Number.isFinite)?c:[555,88]},CHD=()=>{const c=CHB();return [c[0]-555,c[1]-88]};
const chR=c=>{c=c||CHB();return [c[0],c[1],100,64]};
/* it2 (2026-12-09): the pet house moves in build mode too. G.house.pp = its box's top-left [x, y] once moved (default 46, 148); PHD() = how far it moved */
const PHB=()=>{const c=G.house.pp;return Array.isArray(c)&&c.length===2&&c.every(Number.isFinite)?c:[46,148]},PHD=()=>{const c=PHB();return [c[0]-46,c[1]-148]},phR=c=>{c=c||PHB();return [c[0],c[1],120,72]};
const nearChest=()=>{if(!G.house.chest||HRM)return false;const [dx,dy]=CHD();return Math.abs(P.x-605-dx)<75&&P.y<225+dy&&P.y>dy+40};
function openStor(){state='stor';ptab='inv';menu=null}
/* it2: walk into your house's door, the quarry's mine mouth, or a mine level's ladder or hole, as you walk into another area.
   DOORARM: you have stepped away since the last one, so standing in a doorway after arriving doesn't send you straight back */
let DOORARM=false,DOORT=0,DOORD=1e9;
function doorWalk(){if(!P||menu||BUILD)return;const up=keys.w||keys.arrowup||(JOY&&JOY.y<-.38),down=keys.s||keys.arrowdown||(JOY&&JOY.y>.38),mv=up||down||JMV()||keys.a||keys.d||keys.arrowleft||keys.arrowright;
 if(state==='house'){if(!HRM&&P.y>=516&&Math.abs(P.x-400)<60){if(DOORARM&&down){DOORARM=false;if(ONLINE)toTown();else{state='town';P.x=400;P.y=530}}}else DOORARM=true;return}
 if(state!=='town'||GOTO)return;
 if(P.zn===0){if(!(Math.abs(P.x-400)<22&&P.y>=512&&P.y<=532)){DOORARM=true;return}
  if(DOORARM&&up){DOORARM=false;if(G.house.own)open(NPCS.find(n=>n.id==='hd'));else note('The house is for sale. Ask Barnaby Deeds, the land agent!',2.5)}return}
 /* it2: the mine's ladders and holes were too easy to walk out of. Now you must walk right into one (within 22 px), moving towards it, for 0.35 s */
 const c=CAVE[P.zn];if(!c){DOORARM=true;DOORT=0;return}let k=null,d=1e9;for(const q of ['up','dn'])if(c[q]){const e=Math.hypot(c[q][0]-P.x,c[q][1]-P.y);if(e<22&&e<d){k=q;d=e}}
 const now=performance.now(),cl0=d<DOORD-.05||d<6;DOORD=d;
 if(!k){DOORARM=true;DOORT=0;return}if(!DOORARM||!mv||!cl0){if(!mv)DOORT=0;return}
 if(!DOORT)DOORT=now;else if(now-DOORT>=350){DOORARM=false;DOORT=0;caveUse(k)}}
function houseUpdate(dt){
 let [dx,dy]=kAx();
 if(!BUILD&&(dx||dy)){const [a,b,c,d]=GT,det=a*d-b*c,wx=(d*dx-c*dy)/det,wy=(-b*dx+a*dy)/det,q=Math.hypot(wx,wy)||1;dx=wx/q;dy=wy/q} /* 3D: the screen's way, in the room */
 const l=Math.hypot(dx,dy)||1,ms=moveSpd();
 P.x=cl(P.x+dx/l*ms*dt,30,W-30);P.y=cl(P.y+dy/l*ms*dt,170,520);walk(dx,dy,dt);
 if(!BUILD&&G.house.cr&&Math.abs(P.y-SDY)<56&&(HRM?P.x<=31&&dx<0:P.x>=W-31&&dx>0))sideGo(); /* walk through the doorway */
}
/* the house's room, in the town's pixel style: the wall and floor you picked are drawn once per choice into a cached canvas
   (4 px blocks, beams, wainscot, skirting, the door); furniture and the fire's light are drawn each frame */
const HBGC={};
function houseBg(wi,fi,rm){const k=wi+'|'+fi+'|'+(rm|0);if(HBGC[k])return HBGC[k];
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');let sd=wi*97+fi*31+7;
 const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},pick=a=>a[Math.floor(rr()*a.length)];
 const px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)};
 const wc=WALLS[wi][1],fc=FLOORS[fi][1];
 /* the wall: plaster in 4 px blocks with a faint pattern, timber posts and a beam, wainscot panels below */
 for(let y=0;y<112;y+=4)for(let x=0;x<W;x+=4)px(x,y,4,4,shade(wc,Math.round(rr()*10-5)));
 if(wi>0)for(let x=8;x<W;x+=24)for(let y=8;y<104;y+=24){px(x,y,2,2,shade(wc,18));px(x+12,y+12,2,2,shade(wc,-14))}
 px(0,0,W,10,'#4a3018');px(0,8,W,2,'#2e1e0e');px(0,0,W,2,'#6a4628');
 for(const x of [0,196,396,596,792]){px(x,10,8,102,'#5a3a1e');px(x,10,2,102,'#7a5430');px(x+6,10,2,102,'#3a2412')}
 px(0,112,W,6,'#6a4628');px(0,112,W,2,'#8a6238');
 for(let x=0;x<W;x+=50){px(x,118,50,28,'#5a3d22');px(x+4,122,42,20,'#6a4a2a');px(x+4,122,42,2,'#7e5a34');px(x+4,140,42,2,'#4a3018')}
 px(0,146,W,8,'#3a2614');px(0,146,W,2,'#5a3d22');
 /* the floor */
 const F=(x,y,w,h,col)=>px(x,y+154,w,h,col),FH=H-154;
 if(fi===0){for(let r=0,y=0;y<FH;y+=16,r++){let x=-(r%3)*40;while(x<W){const L=60+Math.floor(rr()*70),base=shade(fc,Math.round(rr()*16-8));
   F(x,y,L,16,base);F(x,y,L,2,shade(base,14));F(x,y+14,L,2,shade(base,-22));for(let k=0;k<3;k++)F(x+6+rr()*(L-12),y+5+rr()*6,8,1,shade(base,-12));F(x+L-2,y,2,16,shade(base,-30));x+=L}}}
 else if(fi===1||fi===2){const T=32;for(let ty=0;ty*T<FH;ty++)for(let tx_=0;tx_*T<W;tx_++){const x=tx_*T,y=ty*T,dark=fi===2&&(tx_+ty)%2,b=fi===2?(dark?'#3a3a44':shade(fc,6)):shade(fc,Math.round(rr()*14-7));
   F(x,y,T,T,b);F(x,y,T,2,shade(b,18));F(x,y,2,T,shade(b,10));F(x,y+T-2,T,2,shade(b,-26));F(x+T-2,y,2,T,shade(b,-20));for(let k=0;k<4;k++)F(x+4+rr()*24,y+4+rr()*24,2,2,shade(b,rr()<.5?-10:10))}}
 else{for(let y=0;y<FH;y+=4)for(let x=0;x<W;x+=4)F(x,y,4,4,'#3a4438');
  for(let r=0,y=0;y<FH;y+=22,r++)for(let x=-(r%2)*18;x<W;){const L=30+Math.floor(rr()*16),b=shade(fc,Math.round(rr()*18-9));F(x+2,y+2,L-4,18,b);F(x+2,y+2,L-4,2,shade(b,16));F(x+2,y+18,L-4,2,shade(b,-20));
   if(rr()<.5)for(let k=0;k<5;k++)F(x+2+rr()*(L-8),y+2+rr()*4,3,2,pick(['#5a8a3a','#4a7a30','#6a9a44']));x+=L}}
 /* the wall's shadow on the floor, and the door at the front */
 const sh=g.createLinearGradient(0,154,0,190);sh.addColorStop(0,'rgba(0,0,0,.35)');sh.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sh;g.fillRect(0,154,W,36);
 if(rm)return HBGC[k]=c;
 px(362,508,76,52,'#3a2412');px(366,512,68,48,'#6a4424');for(let x=370;x<430;x+=10)px(x,512,2,48,'#5a3a1e');px(366,512,68,2,'#8a5e34');px(420,536,4,4,'#e8c040');
 px(370,546,60,14,'#8a3a2a');for(let x=372;x<428;x+=4)px(x,548+(x%8?0:4),2,2,'#b85a3a');
 g.font='bold 10px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('EXIT',401,505);g.fillStyle='#f8e0a0';g.fillText('EXIT',400,504);
 return HBGC[k]=c}
/* furniture you can move (it2, 2026-12-06): each piece's footprint where it stands by default [x, y, w, h]; G.house.fp[i] = [x, y, turned] once moved.
   Pieces can't overlap each other (anything may stand on the rug) or cover the door, the storage chest or the pet house */
const FBOX=[[48,58,98,90],[178,26,86,120],[298,30,124,116],[478,58,64,88],[246,290,308,120],[684,78,46,68],[690,296,72,100],[56,300,104,100],[600,440,70,56],[564,184,64,84],[206,176,40,92],[734,46,62,100]];
for(let j=0;j<8;j++)FBOX.push([[170,340,510,680][j%4]-40,(j<4?224:396)-80,80,80]);
const HKEEP0=[[352,462,96,98],[555,88,100,64],[46,148,120,72]]; /* the door and the space in front of it, the chest (where it stands), the pet house */
const SDR=[[W-90,250,90,140],[0,250,90,140]],SDY=320; /* the doorway between the rooms: main room's east wall, crafting room's west wall (y = SDY) */
const hKeepR=rm=>rm?[SDR[1]]:[HKEEP0[0],chR(),phR()].concat(G.house.cr?[SDR[0]]:[]),hKeep=()=>hKeepR(HRM);
const fPos=i=>(G.house.fp&&G.house.fp[i])||[FBOX[i][0],FBOX[i][1],0];
const fRect=(i,p)=>{p=p||fPos(i);return [p[0],p[1],FBOX[i][2],FBOX[i][3]]};
const rHit=(a,b)=>a[0]<b[0]+b[2]&&b[0]<a[0]+a[2]&&a[1]<b[1]+b[3]&&b[1]<a[1]+a[3];
function fFree(i,p){const r=fRect(i,p);if(r[0]<0||r[1]<12||r[0]+r[2]>W||r[1]+r[3]>H-4)return false;
 const rm=fRoom(i);for(const k of hKeepR(rm))if(rHit(r,k))return false;
 if(i!==4)for(let j=0;j<FURN.length;j++)if(j!==i&&j!==4&&G.house.it[j]===1&&fRoom(j)===rm&&rHit(r,fRect(j)))return false;
 return true}
/* a free place for piece i: where it is, else the first free spot */
function fSpot(i){if(fFree(i))return true;for(let y=12;y<H;y+=8)for(let x=0;x<W;x+=8)if(fFree(i,[x,y,fPos(i)[2]])){fSet(i,[x,y,fPos(i)[2]]);return true}return false}
function fSet(i,p){const h=G.house;if(!Array.isArray(h.fp))h.fp=[];h.fp[i]=p}
/* draw a piece where it stands, turned if you turned it (its drawing is in default-position coordinates) */
function fDraw(i,f){const p=fPos(i),[bx,by,bw]=FBOX[i];ctx.save();ctx.translate(p[0]-bx,p[1]-by);if(p[2]){ctx.translate(2*bx+bw,0);ctx.scale(-1,1)}f();ctx.restore()}
/* the teleporter's floor (it2, 2026-12-06): step into the brick box and press E to travel. More places come later */
const TELE=[['Town square',0],['The Lakeside',1]];
function nearTele(){if(!fIn(6)||!P)return false;const p=fPos(6);return P.x>p[0]+12&&P.x<p[0]+60&&P.y+14>p[1]+34&&P.y+14<p[1]+100}
function teleMenu(){openMenu('Teleporter',TELE.map(([n,z])=>[n,()=>teleGo(z)]).concat(tpsOpts(true).filter(o=>!/^The town square/.test(o[0])),[['Cancel',()=>{}]]))}
function teleGo(z){if(!nearTele())return note('Step into the teleporter first.',2);sfx('summon');burst(P.x,P.y-14,30,['#7aff9a','#ffffff','#2ab060'],160,.8,-60);
 if(ONLINE){toTown();order({k:'tp',z});return}
 state='town';P.zn=z;if(z===1){P.x=170;P.y=455}else{P.x=W/2;P.y=405}CX=CY=0;GOTO=null;save();note('Whoosh! '+ZONES[z]+'.',2)}
/* the fireplace's hearth, for cooking */
function homeFire(){if(!fIn(2))return null;const p=fPos(2);return {x:p[0]+62,y:p[1]+FBOX[2][3]+24,home:1}}
/* build mode: drag pieces about, right-click one to turn or store it */
let BUILD=null;
/* the chest's spot is free: in the room, off the door and the pet house, and off every piece but the rug */
function chFree(c){const r=chR(c);if(r[0]<0||r[1]<12||r[0]+r[2]>W||r[1]+r[3]>H-4)return false;if(rHit(r,HKEEP0[0])||rHit(r,phR())||G.house.cr&&rHit(r,SDR[0]))return false;
 for(let j=0;j<FURN.length;j++)if(j!==4&&G.house.it[j]===1&&!fRoom(j)&&rHit(r,fRect(j)))return false;return true}
function phFree(c){const r=phR(c);if(r[0]<0||r[1]<12||r[0]+r[2]>W||r[1]+r[3]>H-4)return false;if(rHit(r,HKEEP0[0])||G.house.chest&&rHit(r,chR())||G.house.cr&&rHit(r,SDR[0]))return false;
 for(let j=0;j<FURN.length;j++)if(j!==4&&G.house.it[j]===1&&!fRoom(j)&&rHit(r,fRect(j)))return false;return true}
/* the mouse in the room (through build mode's 3D camera) */
function bRoom(f){return(...a)=>{const x0=mx,y0=my;if(BGT){const [p,q,c,d,e,f_]=BGT,det=p*d-q*c,X=x0-e,Y=y0-f_;mx=(d*X-c*Y)/det;my=(-q*X+p*Y)/det}try{return f(...a)}finally{mx=x0;my=y0}}}
function buildDown(){if(!HRM){const r=phR();if(inR(r[0],r[1],r[2],r[3])){const c=PHB();BUILD.drag={i:'p',dx:mx-c[0],dy:my-c[1],from:c.slice()};return true}}if(G.house.chest&&!HRM){const r=chR();if(inR(r[0],r[1],r[2],r[3])){const c=CHB();BUILD.drag={i:'c',dx:mx-c[0],dy:my-c[1],from:c.slice()};return true}}
 const L=[0,1,2,3,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,4].filter(fIn);
 for(const i of L){const r=fRect(i);if(inR(r[0],r[1],r[2],r[3])){const p=fPos(i);BUILD.drag={i,dx:mx-p[0],dy:my-p[1],from:p.slice()};return true}}return false}
function buildMove(){const d=BUILD&&BUILD.drag;if(!d)return;if(d.i==='p'){G.house.pp=[Math.round((mx-d.dx)/4)*4,Math.round((my-d.dy)/4)*4];return}if(d.i==='c'){G.house.cp=[Math.round((mx-d.dx)/4)*4,Math.round((my-d.dy)/4)*4];return}const p=fPos(d.i);fSet(d.i,[Math.round((mx-d.dx)/4)*4,Math.round((my-d.dy)/4)*4,p[2]])}
function buildUp(){const d=BUILD&&BUILD.drag;if(!d)return;BUILD.drag=null;if(d.i==='p'){if(!phFree()){G.house.pp=d.from;note("It won't fit there.",2)}else sfx('click');save();return}if(d.i==='c'){if(!chFree()){G.house.cp=d.from;note("It won't fit there.",2)}else sfx('click');save();return}if(!fFree(d.i)){fSet(d.i,d.from);note("It won't fit there.",2)}else sfx('click');save()}
function buildMenu(){for(const i of [0,1,2,3,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,4]){if(!fIn(i))continue;const r=fRect(i);if(!inR(r[0],r[1],r[2],r[3]))continue;
  openMenu(FURN[i][0],[['Turn it round',()=>{const p=fPos(i);fSet(i,[p[0],p[1],p[2]?0:1]);save()}],['Store it',()=>{G.house.it[i]=2;save()}]].concat((i===7||i===8)&&G.house.cr?[[HRM?'Move to the main room':'Move to the crafting room',()=>{if(!fMoveTo(i,HRM?0:1)){G.house.it[i]=2;note('No room there: it is stored.',2.5)}save()}]]:[],[['Cancel',()=>{}]]));return true}return false}
const BZM=.92,BCY=350;let BGT=null; /* build mode's camera: zoom, the room's middle; BGT: its view, for the mouse */
buildDown=bRoom(buildDown);buildMove=bRoom(buildMove);buildUp=bRoom(buildUp);buildMenu=bRoom(buildMenu);
function drawBuild(){const h=G.house,d=BUILD.drag;
 for(let i=0;i<FURN.length;i++)if(fIn(i)){const r=fRect(i),bad=d&&d.i===i&&!fFree(i);ctx.strokeStyle=bad?'#ff4040':d&&d.i===i?'#fff':'rgba(255,230,80,.8)';ctx.lineWidth=2;ctx.setLineDash(d&&d.i===i?[]:[5,4]);ctx.strokeRect(r[0]+1,r[1]+1,r[2]-2,r[3]-2);ctx.setLineDash([])}
 ctx.fillStyle='rgba(255,60,60,.12)';hKeep().forEach((k,j)=>{if(j!==1||!h.chest)ctx.fillRect(k[0],k[1],k[2],k[3])});
 if(h.chest&&!HRM){const r=chR(),bad=d&&d.i==='c'&&!chFree();ctx.strokeStyle=bad?'#ff4040':d&&d.i==='c'?'#fff':'rgba(255,230,80,.8)';ctx.lineWidth=2;ctx.setLineDash(d&&d.i==='c'?[]:[5,4]);ctx.strokeRect(r[0]+1,r[1]+1,r[2]-2,r[3]-2);ctx.setLineDash([])}
 ctx.setTransform(SCL,0,0,SCL,0,0);ctx.fillStyle='rgba(20,12,4,.85)';ctx.fillRect(0,H-44,W,44);
 tx('BUILD MODE: drag furniture, the chest and pet house. Right-click to turn or store. Keep red areas clear.',W/2,H-30,'#ffd860',11,'center');
 const st=FURN.map((f,i)=>i).filter(i=>h.it[i]===2&&fRoom(i)===HRM);
 tx(st.length?'Stored: click to place':'',12,H-10,'#aaa',10);let x=150;
 if(!h.it[11]&&!HRM){const w=200;btn(x,H-22,w,18,'Build a wardrobe: 5,000 gp',wardBuild,'#3a5a30',cash()<FURN[11][1]);if(inR(x,H-22,w,18))tip=['Wardrobe','A slot for every skilling set piece: a hat, body and legs for each skill. It doesn\'t use your storage chest\'s space.'];x+=w+4}
 for(const i of st){const w=FURN[i][0].length*7+16;btn(x,H-22,w,18,FURN[i][0],()=>{h.it[i]=1;if(!fSpot(i)){h.it[i]=2;note('There is no room for that.',2)}save()});x+=w+4}
 btn(W-196,H-24,90,20,'Reset',()=>{h.fp=(h.fp||[]).map((p,i)=>fRoom(i)===HRM?null:p);if(!HRM){delete h.cp;delete h.pp}for(let i=0;i<FURN.length;i++)if(fIn(i)&&i!==4&&!fFree(i))fSpot(i);save()});
 btn(W-100,H-24,90,20,'Done [Esc]',()=>{BUILD=null})}
/* the house in 3D (it2): the room on the 3D camera, real furniture models. Build mode keeps the flat plan view, so dragging stays exact */
const HF3={0:()=>grp3({ry:Math.PI/2},[].concat(box3(-26,0,-36,26,10,36,'#6a4426'),box3(-27,0,-40,27,26,-35,'#5a3a1e'),box3(-25,10,-34,25,15,34,'#efe8dc'),box3(-20,15,-32,20,19,-22,'#ffffff'),box3(-25.5,15,-16,25.5,16.5,34.5,'#b83030'),...[-8,0,8,16,24].map(z=>box3(-25.6,16.4,z,25.6,16.8,z+2,'#d84848')).flat())),
 1:()=>{const F=[].concat(box3(-38,0,-10,38,72,10,'#3a2412'),box3(-35,3,-8,35,69,9.5,'#5a3a1e'));let k=0;for(let r=0;r<3;r++){F.push(...box3(-35,3+r*22,-8,35,5+r*22,10,'#7a5430'));for(let x=-33;x<31;){const bw=4+(k*7)%4,bh=12+(k*5)%6;F.push(...box3(x,5+r*22,-6,x+bw,5+r*22+bh,8,['#a83030','#3050a8','#30905a','#c8902a','#7a40a0','#8a5a30'][k%6]));x+=bw+1;k++}}return F},
 2:()=>[].concat(box3(-50,0,-16,-22,62,14,'#6e6a76'),box3(22,0,-16,50,62,14,'#6e6a76'),box3(-22,36,-16,22,62,14,'#7a7682'),box3(-22,0,-16,22,36,-8,'#141010'),box3(-22,0,-8,22,1,14,'#3a3640'),box3(-24,34,13,24,38,15,'#3a3640'),box3(-56,62,-18,56,67,18,'#6a4628'),box3(-18,0,-2,18,3,8,'#5a3a1e'),
  sph3(-6,6,2,7,'#ff7a20',{e:1,sy:1.8,n:6,m:4}),sph3(5,5,4,5,'#ffd060',{e:1,sy:1.8,n:6,m:4})),
 3:()=>[].concat(box3(-24,0,-14,24,26,14,'#7a5430'),box3(-25,26,-15,25,28,15,'#9a7040'),lat3(0,28,0,6,6,4,8,'#c8a030'),lat3(0,32,0,2,2,8,6,'#c8a030'),sph3(0,46,0,10,'#e8c040',{sy:.9,n:9,m:5}),
  grp3({x:-10,y:46},lat3(0,-2,0,2,2,4,5,'#e8c040')),grp3({x:10,y:46},lat3(0,-2,0,2,2,4,5,'#e8c040'))),
 5:()=>[].concat(lat3(0,0,0,9,9,16,8,'#8a4a2a'),lat3(0,16,0,11,11,3,8,'#a85a32'),sph3(-6,24,2,8,'#2a7a30',{n:7,m:5}),sph3(6,26,-2,8,'#2a7a30',{n:7,m:5}),sph3(0,32,0,9,'#3a8a3a',{n:7,m:5}),sph3(2,40,2,6,'#5ab858',{n:6,m:4})),
 6:()=>{const F=[];for(let r=0;r<5;r++)F.push(...box3(-36,r*12,-20,-26,r*12+11,20,['#9a4a32','#8a4028','#a85238'][r%3]),...box3(26,r*12,-20,36,r*12+11,20,['#a85238','#9a4a32','#8a4028'][r%3]),...box3(-26,r*12,-20,26,r*12+11,-12,['#8a4028','#a85238','#9a4a32'][r%3]));
  F.push(...box3(-38,60,-22,38,64,22,'#6a4628'),...box3(-26,0,-12,26,1,20,'#1a1612'),...sph3(-8,6,2,6,'#40e070',{e:1,sy:2,n:6,m:4}),...sph3(6,5,6,5,'#90ffb0',{e:1,sy:2,n:6,m:4}));return F},
 8:()=>T3M.anvil(),
 9:()=>[].concat(box3(-26,0,-18,26,20,14,'#a8801e'),box3(-22,20,-14,22,24,12,'#c83a2a'),box3(-26,20,-24,26,70,-16,'#e8c040'),box3(-20,28,-16.2,20,64,-15.5,'#a8281e'),box3(-30,20,-20,-24,38,14,'#a8801e'),box3(24,20,-20,30,38,14,'#a8801e'),sph3(0,72,-20,5,'#e04050',{n:6,m:4})),
 10:()=>[].concat(lat3(0,0,0,8,8,4,8,'#a8801e'),lat3(0,4,0,2,2,44,6,'#c8a030'),box3(-8,46,-2,8,48,2,'#e8c040'),sph3(0,58,0,9,'#bef0ff',{e:1,sy:1.4,n:4,m:2})),
 /* the wardrobe: a tall oak cabinet on a plinth, a moulded top, two panelled doors and brass handles */
 11:()=>[].concat(box3(-30,0,-13,30,5,13,'#3a2412'),box3(-28,5,-12,28,88,12,'#5a3a1e'),box3(-32,88,-15,32,93,15,'#6a4628'),box3(-30,93,-13,30,96,13,'#7a5430'),
  box3(-27,8,12,-0.8,84,13.5,'#7a5430'),box3(0.8,8,12,27,84,13.5,'#7a5430'),box3(-0.8,8,12,0.8,84,13.2,'#3a2412'),
  ...[[-23,14,-5,44],[-23,50,-5,80],[5,14,23,44],[5,50,23,80]].map(([a,b,c,d])=>box3(a,b,13.5,c,d,14.3,'#8a6238')).flat(),
  box3(-4.5,42,13.5,-2,54,16,'#e8c040'),box3(2,42,13.5,4.5,54,16,'#e8c040'))};
const forge3h=L=>[].concat(box3(-52,0,-30,52,22,30,L[3]),sph3(0,22,0,46,L[2],{sy:1.1,n:10,m:6}).filter(f=>1),box3(14,30,-14,28,96,0,L[3]),box3(12,94,-16,30,100,2,shade(L[3],-10)),box3(-18,0,26,18,34,31,'#120a06'),sph3(0,10,26,10,L[4],{e:1,sy:1.6,n:6,m:4}));
const chest3h=c=>{const wood=c===3?'#5a5a68':'#6a4426',hi=c===3?'#8a8a98':'#8a5e34',band=c>=2?'#e8c040':'#4a4a50';return [].concat(box3(-40,0,-14,40,28,14,wood),box3(-41,28,-15,41,40,15,hi),box3(-30,0,-15,-24,40,15.4,band),box3(24,0,-15,30,40,15.4,band),box3(-5,22,14.6,5,32,15.6,band))};
const kennel3=()=>grp3({k:.72},[].concat(box3(-46,0,-24,46,32,24,'#8a5a32'),...[6,12,18,24].map(y=>box3(-46.2,y,-24.2,46.2,y+1,24.2,'#6e4426')).flat(),grp3({ry:Math.PI/2},pri3(-28,30,-50,28,52,50,'#a8402a')),box3(-13,0,24,13,22,24.6,'#2a1a10')));
function drawHouseScene(){if(state!=='house'&&state!=='stor'&&state!=='pets'&&state!=='ward')return drawHouse2();const by=BUILD?[CAMYAW,ZM]:null; /* it2 (2026-12-11): build mode is 3D too, seen from a fixed camera over the room (BZM) */
 const h=G.house,it=h.it,t=performance.now()/1000,bg=houseBg(h.wall,h.floor,HRM),hs=.6,dz=DZ;V3ON=true;
 if(by){CAMYAW=0;ZM=BZM;camSet(400,BCY,0,-34)}else{{const t2=performance.now()/1000;camKeys(Math.min(.05,t2-(drawHouseScene.t||t2)));drawHouseScene.t=t2}
 if(!CAM3||Math.abs(CAM3.x-P.x)+Math.abs(CAM3.y-P.y)>300)CAM3={x:P.x,y:P.y};CAM3.x+=(P.x-CAM3.x)*.15;CAM3.y+=(P.y-CAM3.y)*.15;camSet(CAM3.x,CAM3.y)}
 ctx.setTransform(SCL,0,0,SCL,0,0);ctx.fillStyle='#0c0806';ctx.fillRect(-VX,0,VWD(),H);OX3=OY3=0;G3();ctx.drawImage(bg,0,154,W,H-154,0,154,W,H-154);
 if(fIn(4))fDraw(4,()=>{const px=(x,y,w,hh,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,hh)};px(250,290,300,120,'#7a1e2a');px(256,296,288,108,'#a03040');px(262,302,276,96,'#7a1e2a');px(270,310,260,80,'#b04050');
  for(let x=280;x<520;x+=20){px(x,346,10,6,'#e8c040');px(x+5,342,2,14,'#e8c040')}px(256,296,288,2,'#e8c040');px(256,402,288,2,'#e8c040');px(256,296,2,108,'#e8c040');px(542,296,2,108,'#e8c040')});
 const ring=(x,y,r)=>{ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,r,r*.6,0,0,7);ctx.stroke()};
 /* the back wall, a real upright plane (seen from the room's side only) */
 if(GT[3]>0){ctx.setTransform(SCL*GT[0],SCL*GT[1],0,SCL*ZM*hs,SCL*(GT[2]*154+GT[4]),SCL*(GT[3]*154+GT[5])-SCL*ZM*hs*154);ctx.drawImage(bg,0,0,W,154,0,0,W,154);OX3=OY3=0;G3()}
 UP3=[];DZ=-1;const add=(k,x,y,mk,o)=>UP3.push({wx:x,wy:y,f:()=>{U3(x,y);sh3(x,y,o&&o.sh||20);m3(k,mk,x,y,CAMYAW,8,false,{st:1});if(o&&o.fx){U3(x,y);o.fx(x,y)}if(o&&o.lab){U1(x,y);tx(o.lab,x,y-o.lh*ZM,o.c||'#fd8',10,'center')}}});
 const at=fAt;
 for(const n of [0,1,2,3,5,6,8,9,10,11])if(fIn(n)){const [x,y]=at(n);add('hf'+n,x,y,HF3[n],{sh:n===5?10:24,
  fx:n===2?(X,Y)=>{const f=Math.sin(t*9)*.5+Math.sin(t*13.7)*.5,g=ctx.createRadialGradient(X,Y-14,4,X,Y-14,110);g.addColorStop(0,'rgba(255,170,70,'+(.22+.06*f)+')');g.addColorStop(1,'rgba(255,140,40,0)');ctx.fillStyle=g;ctx.fillRect(X-110,Y-124,220,220)}
   :n===6?(X,Y)=>{const on=nearTele(),g=ctx.createRadialGradient(X,Y-10,2,X,Y-10,on?70:40);g.addColorStop(0,'rgba(90,255,140,'+(on?.55:.25)+')');g.addColorStop(1,'rgba(40,200,90,0)');ctx.fillStyle=g;ctx.fillRect(X-70,Y-80,140,140)}
   :n===10?(X,Y)=>{const g=ctx.createRadialGradient(X,Y-58,2,X,Y-58,70),a=.35*(.6+.25*Math.sin(t*2));g.addColorStop(0,'rgba(200,240,255,'+a+')');g.addColorStop(1,'rgba(200,240,255,0)');ctx.fillStyle=g;ctx.fillRect(X-70,Y-128,140,140)}:null,
  lab:n===8?'ANVIL':n===11?'WARDROBE':null,lh:n===11?104:36});if(n===8&&nearAnvil()||n===11&&nearWard()){OX3=OY3=0;G3();ring(x,y,n===11?44:40)}}
 if(fIn(7)){const [x,y]=at(7),L=FLOOK[h.fl|0]||FLOOK[0];add('hforge'+(h.fl|0),x,y,()=>forge3h(L),{sh:40,lab:L[0].toUpperCase()+' FORGE',lh:110,fx:(X,Y)=>{const on=SMP&&SMP.k==='f',g=ctx.createRadialGradient(X,Y-10,4,X,Y-10,on?130:100);g.addColorStop(0,'rgba('+L[5]+','+(on?.4:.25)+')');g.addColorStop(1,'rgba('+L[5]+',0)');ctx.fillStyle=g;ctx.fillRect(X-130,Y-140,260,260)}});if(nearForge()){G3();ring(x,y,60)}}
 for(let j=0;j<CBN.length;j++){const i=12+j,k=CBN[j];if(!fIn(i))continue;const [x,y]=at(i);add('hb:'+k,x,y,k==='barrel'?T3M.phbarrel:T3M[k],{sh:26,lab:FURN[i][0].toUpperCase(),lh:k==='loom'?64:k==='kiln'?50:k==='distill'?56:40,c:'#e0c0f0'});if(nearStation()===k){G3();ring(x,y,44)}}
 if(h.cr){const e=HRM?14:W-14;add('hside'+HRM,e,SDY,sdoor3,{sh:1,lab:HRM?'< MAIN ROOM':'CRAFTING ROOM >',lh:92,c:'#e0c0f0'})}
 if(h.chest&&!HRM){const [cdx,cdy]=CHD();add('hchest'+h.chest,605+cdx,190+cdy,()=>chest3h(h.chest),{sh:30,lab:CHEST[h.chest-1].n.toUpperCase(),lh:52});if(nearChest()){G3();ring(605+cdx,190+cdy,50)}}
 if(!HRM){const [pdx,pdy]=PHD();add('hkennel',106+pdx,264+pdy,kennel3,{sh:30,lab:'PET HOUSE'+(G.pets.length?' ('+G.pets.length+')':''),lh:48,c:'#9fe8ff'});if(nearPets()){G3();ring(106+pdx,264+pdy,56)}}
 if(!HRM)add('hdoor',400,552,()=>[].concat(box3(-40,0,-3,-34,80,3,'#3a2412'),box3(34,0,-3,40,80,3,'#3a2412'),box3(-40,76,-3,40,82,3,'#3a2412'),box3(-34,0,-2,34,76,-1,'#6a4424'),box3(18,36,-1,22,40,0,'#e8c040')),{sh:1,lab:'EXIT',lh:90,c:'#f8e0a0'});
 V3W=true;try{const L=[];petFollow(P,L);L.forEach(o=>o.f());drawPlayer(P,true)}finally{V3W=false}
 UP3.forEach(o=>o.dp=GT[1]*o.wx+GT[3]*o.wy);UP3.sort((a,b)=>a.dp-b.dp);for(const u of UP3)u.f();UP3=[];DZ=dz;
 U1(P.x,P.y);ctx.translate(P.x,P.y);ctx.scale(ZM*.6,ZM*.6);ctx.translate(-P.x,-P.y);
 ctx.setTransform(SCL,0,0,SCL,0,0);{const d=DZ;DZ=-1;if(!by)headBar();DZ=d}V3ON=false;OX3=OY3=0;
 if(by){G3();BGT=GT.slice();drawBuild();[CAMYAW,ZM]=by}
 const atDoor=!HRM&&P.y>480&&Math.abs(P.x-400)<70,ns=nearStation(),sd=atSide();
 if(CRP){const [sx,sy]=w2s(P.x,P.y);inset(sx-20,sy-74*ZM*.6,40,6);ctx.fillStyle=COL.craft;ctx.fillRect(sx-19,sy-74*ZM*.6+1,38*Math.min(1,CRP.w/crT()),4)}
 if(!BUILD)tx(atDoor?'[E] leave the house':sd?'[E] or walk through: '+(HRM?'back to the main room':'the crafting room'):SMP||CRP?'':ns?'[E] use the '+WST[ns].n.toLowerCase():nearForge()?'[E] use your forge: smelt ore into bars':nearAnvil()?'[E] use your anvil'+(hamT()<0?' (needs a hammer)':''):nearTele()?'[E] or right-click: use the teleporter':nearFire()&&G.inv.some(v=>ckR(v))?'[E] cook your raw food on the fire':nearChest()?'[E] or click: open your '+CHEST[h.chest-1].n.toLowerCase():nearWard()?'[E] or click: open your wardrobe':nearPets()?'[E] or click: open the pet house':HRM?'Your crafting room: walk up to a bench and press E.':h.chest?'WASD to walk. Your storage is by the back wall.':'WASD to walk around. Build storage at the land agent in town.',W/2,24,'#ff0',13,'center');
}
/* the doorway between the rooms: a timber frame with a dark opening, side-on to the room */
const sdoor3=()=>grp3({ry:Math.PI/2},[].concat(box3(-34,0,-4,-28,84,4,'#3a2412'),box3(28,0,-4,34,84,4,'#3a2412'),box3(-34,80,-4,34,88,4,'#3a2412'),box3(-28,0,-1,28,80,0,'#140c06'),box3(-30,0,-6,30,1,6,'#8a3a2a')));
const atSide=()=>!!(G.house.cr&&P&&Math.abs(P.y-SDY)<64&&(HRM?P.x<110:P.x>W-110));
function sideGo(){if(HRM){HRM=0;P.x=W-80}else{HRM=1;P.x=80}P.y=SDY;CAM3=null;CRP=null;SMP=null;sfx('click')}
const HDHA=[28,10,16,14,0,11,22,30,10,24,8,13],fAt=i=>{const r=fRect(i);return [r[0]+r[2]/2,cl(r[1]+r[3]-14,158+(HDHA[i]==null?12:HDHA[i]),520)]};
function drawHouse2(){
 const h=G.house,it=h.it,t=performance.now()/1000;
 ctx.drawImage(houseBg(h.wall,h.floor),0,0);
 const px=(x,y,w,hh,col)=>{ctx.fillStyle=col;ctx.fillRect(Math.round(x),Math.round(y),w,hh)};
 /* a fancy rug: a red field, a gold border and tassels */
  const FD=[];
 FD[0]=()=>{px(48,58,98,90,'#3a2412');px(50,60,94,8,'#7a5030');px(50,60,8,86,'#6a4426');px(136,60,8,86,'#6a4426');px(58,70,78,20,'#efe8dc');px(60,72,74,4,'#fff');
  px(58,90,78,54,'#b83030');for(let y=94;y<144;y+=8)px(58,y,78,2,'#d84848');px(58,90,78,3,'#e8e0d0');px(50,140,94,6,'#5a3a1e')};
 FD[1]=()=>{px(178,26,86,120,'#3a2412');px(182,30,78,112,'#5a3a1e');let k=0;for(let r=0;r<3;r++){px(182,62+r*36,78,4,'#7a5430');
  for(let x=186;x<256;){const bw=6+(k*7)%5,bh=22+(k*5)%8,col=['#a83030','#3050a8','#30905a','#c8902a','#7a40a0','#8a5a30'][k%6];px(x,62+r*36-bh,bw,bh,col);px(x,62+r*36-bh,bw,2,shade(col,25));px(x+1,62+r*36-bh+6,bw-2,1,'#e8d8a0');x+=bw+1;k++}}};
 FD[2]=()=>{px(304,34,112,112,'#5a5660');for(let y=36;y<144;y+=10)for(let x=306+(y%20?0:8);x<412;x+=16)px(x,y,14,8,['#7a7682','#6e6a76','#86828e'][(x+y)%3]);
  px(298,30,124,10,'#6a4628');px(298,30,124,3,'#8a6238');px(334,80,52,66,'#141010');px(330,76,60,6,'#3a3640');
  const f=Math.sin(t*9)*.5+Math.sin(t*13.7)*.5;
  const gl=ctx.createRadialGradient(360,140,4,360,140,150);gl.addColorStop(0,'rgba(255,170,70,'+(.28+.06*f)+')');gl.addColorStop(1,'rgba(255,140,40,0)');ctx.fillStyle=gl;ctx.fillRect(210,40,300,260);
  px(340,136,40,6,'#5a3a1e');ctx.fillStyle='#ff7a20';ctx.beginPath();ctx.moveTo(340,138);ctx.quadraticCurveTo(350+f*3,102,360,96+f*5);ctx.quadraticCurveTo(368,110,380,138);ctx.fill();
  ctx.fillStyle='#ffd060';ctx.beginPath();ctx.moveTo(350,138);ctx.quadraticCurveTo(358-f*2,116,362,110-f*3);ctx.quadraticCurveTo(368,124,372,138);ctx.fill()};
 FD[3]=()=>{px(478,96,64,50,'#3a2412');px(482,100,56,46,'#7a5430');px(482,100,56,3,'#9a7040');px(490,118,40,10,'#5a3a1e');
  ctx.fillStyle='#e8c040';ctx.beginPath();ctx.arc(510,74,14,0,Math.PI);ctx.fill();px(496,62,28,12,'#e8c040');px(506,86,8,8,'#c8a030');px(500,94,20,4,'#c8a030');
  px(492,66,4,8,'#c8a030');px(524,66,4,8,'#c8a030');px(500,64,4,10,'#fff6c0');if(Math.sin(t*2)>.7)px(516,60,3,3,'#fff')};
 FD[4]=()=>{px(250,290,300,120,'#7a1e2a');px(256,296,288,108,'#a03040');px(262,302,276,96,'#7a1e2a');px(270,310,260,80,'#b04050');
  for(let x=280;x<520;x+=20){px(x,346,10,6,'#e8c040');px(x+5,342,2,14,'#e8c040')}for(let y=300;y<400;y+=8){px(246,y,4,2,'#e8d8a0');px(550,y,4,2,'#e8d8a0')}
  px(256,296,288,2,'#e8c040');px(256,402,288,2,'#e8c040');px(256,296,2,108,'#e8c040');px(542,296,2,108,'#e8c040')};
 FD[5]=()=>{px(690,112,36,34,'#8a4a2a');px(686,108,44,8,'#a85a32');px(690,112,6,34,'#a85a32');px(686,108,44,2,'#c87a4a');
  for(const [dx,dy,r,c] of [[-14,-8,12,'#2a7a30'],[12,-10,12,'#2a7a30'],[0,-22,13,'#3a8a3a'],[-6,-14,9,'#4aa048'],[8,-26,7,'#5ab858']]){ctx.fillStyle=c;ctx.beginPath();ctx.arc(708+dx,104+dy,r,0,7);ctx.fill()}};
 if(it[4]===1)fDraw(4,FD[4]);
 FD[6]=()=>{const x=690,y=296,on=nearTele(),g=on?1:.35+.1*Math.sin(t*3); /* a brick box, open at the front, with a green fire on its floor */
  px(x,y+30,72,70,'#2a2420');px(x+12,y+34,48,62,'#1a1612');
  for(let r=0;r<3;r++)for(let k=0;k<5;k++)px(x+(r%2?6:0)+k*14,y+r*10,13,9,['#9a4a32','#8a4028','#a85238'][(k+r)%3]);
  for(const sx of [x,x+60])for(let r=0;r<9;r++)px(sx,y+30+r*8,12,7,['#9a4a32','#8a4028','#a85238'][(r+sx)%3]);
  px(x-4,y-4,80,6,'#6a4628');px(x-4,y-4,80,2,'#8a6238');
  const gl=ctx.createRadialGradient(x+36,y+84,2,x+36,y+70,on?70:40);gl.addColorStop(0,'rgba(90,255,140,'+(.55*g)+')');gl.addColorStop(1,'rgba(40,200,90,0)');ctx.fillStyle=gl;ctx.fillRect(x-30,y,132,110);
  for(let k=0;k<(on?6:3);k++){const ph=t*(on?4:2)+k*1.7,fx=x+20+((k*13)%34),fh=(on?26:10)+6*Math.sin(ph);
   ctx.fillStyle=k%2?'rgba(120,255,160,.85)':'rgba(40,220,110,.8)';ctx.beginPath();ctx.moveTo(fx-5,y+92);ctx.quadraticCurveTo(fx-3,y+92-fh*.6,fx+Math.sin(ph)*3,y+92-fh);ctx.quadraticCurveTo(fx+3,y+92-fh*.6,fx+5,y+92);ctx.fill()}
  if(on&&Math.random()<.3)burst(fPos(6)[0]+36,fPos(6)[1]+70,1,['#7aff9a','#c8ffd8'],30,.9,-50)};
 FD[7]=()=>{const L=FLOOK[h.fl|0]||FLOOK[0],x=56,y=300,f=Math.sin(t*9)*.5+Math.sin(t*13.7)*.5,on=SMP&&SMP.k==='f'; /* the forge: a domed furnace, its fire and glow */
  const gl=ctx.createRadialGradient(x+52,y+82,4,x+52,y+82,on?130:100);gl.addColorStop(0,'rgba('+L[5]+','+(on?.4:.25)+')');gl.addColorStop(1,'rgba('+L[5]+',0)');ctx.fillStyle=gl;ctx.fillRect(x-80,y-40,264,200);
  px(x+4,y+92,96,8,'rgba(0,0,0,.3)');px(x,y+70,104,24,L[3]);px(x,y+70,104,3,shade(L[2],20));
  ctx.fillStyle=L[3];ctx.beginPath();ctx.ellipse(x+52,y+72,50,58,0,Math.PI,0);ctx.fill();ctx.fillStyle=L[2];ctx.beginPath();ctx.ellipse(x+52,y+72,46,54,0,Math.PI,0);ctx.fill();
  for(let r=0;r<5;r++)for(let k=0;k<6;k++){const bx=x+12+k*14+(r%2?7:0),by=y+26+r*10;if(Math.hypot(bx+6-x-52,(by-y-72)*46/54)<44)px(bx,by,12,1,shade(L[2],-25))}
  px(x+68,y-2,14,34,L[3]);px(x+70,y-2,10,34,shade(L[3],15));px(x+66,y-6,18,6,shade(L[3],-10));
  if(Math.random()<.04)burst(fPos(7)[0]+75,fPos(7)[1]-10,1,['rgba(120,120,120,.5)','rgba(90,90,90,.5)'],18,1.6,-30);
  ctx.fillStyle='#120a06';ctx.beginPath();ctx.ellipse(x+52,y+72,20,26,0,Math.PI,0);ctx.fill();
  ctx.fillStyle=L[4];ctx.beginPath();ctx.moveTo(x+34,y+72);ctx.quadraticCurveTo(x+44+f*3,y+50,x+52,y+44+f*5);ctx.quadraticCurveTo(x+60,y+56,x+70,y+72);ctx.fill();
  ctx.fillStyle='#ffe0a0';ctx.beginPath();ctx.moveTo(x+44,y+72);ctx.quadraticCurveTo(x+50-f*2,y+60,x+53,y+56-f*3);ctx.quadraticCurveTo(x+58,y+64,x+61,y+72);ctx.fill();
  tx(L[0].toUpperCase()+' FORGE',x+52,y-12,'#fd8',9,'center');if(nearForge()){ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.strokeRect(x-4,y-20,112,124)}};
 FD[8]=()=>{const x=600,y=440;px(x+4,y+50,64,6,'rgba(0,0,0,.3)');px(x+16,y+26,38,26,'#6a4424');px(x+16,y+26,38,4,'#8a5e34');for(let k=0;k<3;k++)px(x+18,y+34+k*6,34,1,'#5a3a1e'); /* an anvil on a stump */
  ctx.fillStyle='#2a2a30';ctx.beginPath();ctx.moveTo(x+2,y+8);ctx.lineTo(x+60,y+8);ctx.lineTo(x+68,y+4);ctx.lineTo(x+56,y+18);ctx.lineTo(x+46,y+18);ctx.lineTo(x+44,y+26);ctx.lineTo(x+26,y+26);ctx.lineTo(x+24,y+18);ctx.lineTo(x+12,y+18);ctx.closePath();ctx.fill();
  px(x+4,y+6,56,4,'#5a5a64');px(x+6,y+6,30,1,'#8a8a94');tx('ANVIL',x+35,y-6,'#fd8',9,'center');if(nearAnvil()){ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.strokeRect(x-4,y-16,78,74)}};
 FD[9]=()=>{const x=564,y=184; /* a gilded throne with a red cushion */
  px(x+4,y+78,58,6,'rgba(0,0,0,.3)');px(x+6,y,52,62,'#a8801e');px(x+10,y+4,44,54,'#e8c040');px(x+16,y+10,32,44,'#a8281e');px(x+18,y+12,28,6,'#c83a2a');
  px(x,y+44,64,14,'#a8801e');px(x+2,y+46,60,10,'#e8c040');px(x+10,y+48,44,8,'#c83a2a');px(x+4,y+58,8,22,'#a8801e');px(x+52,y+58,8,22,'#a8801e');
  ctx.fillStyle='#e04050';ctx.beginPath();ctx.arc(x+32,y+6,5,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x+30,y+3,2,2)};
 FD[10]=()=>{const x=206,y=176,g=.6+.25*Math.sin(t*2); /* a crystal lamp: a gold stand and a glowing diamond */
  const gl=ctx.createRadialGradient(x+20,y+18,2,x+20,y+18,70);gl.addColorStop(0,'rgba(200,240,255,'+(.35*g)+')');gl.addColorStop(1,'rgba(200,240,255,0)');ctx.fillStyle=gl;ctx.fillRect(x-50,y-52,140,140);
  px(x+10,y+84,20,6,'rgba(0,0,0,.3)');px(x+12,y+80,16,8,'#a8801e');px(x+18,y+30,4,52,'#c8a030');px(x+12,y+30,16,4,'#e8c040');
  ctx.fillStyle='rgba(190,240,255,.95)';ctx.beginPath();ctx.moveTo(x+20,y+2);ctx.lineTo(x+32,y+16);ctx.lineTo(x+20,y+30);ctx.lineTo(x+8,y+16);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x+16,y+10,3,3)};
 FD[11]=()=>{const x=734,y=46; /* the wardrobe: two panelled doors with brass handles */
  px(x+2,y+94,62,6,'rgba(0,0,0,.3)');px(x+2,y+8,58,90,'#3a2412');px(x,y,62,8,'#6a4628');px(x,y,62,2,'#8a6238');px(x+4,y+10,26,84,'#7a5430');px(x+32,y+10,26,84,'#7a5430');
  for(const dx of [4,32])for(const [dy,hh] of [[6,32],[44,34]]){px(x+dx+4,y+10+dy,18,hh,'#6a4426');px(x+dx+4,y+10+dy,18,2,'#8a6238')}
  px(x+25,y+48,3,12,'#e8c040');px(x+34,y+48,3,12,'#e8c040');tx('WARDROBE',x+31,y-4,'#fd8',9,'center');if(nearWard()){ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.strokeRect(x-4,y-14,70,118)}};
 const DL=[];for(const n of [0,1,2,3,5,6,7,8,9,10,11])if(it[n]===1){const r=fRect(n);DL.push({y:n===6?r[1]+40:r[1]+r[3],f:()=>fDraw(n,FD[n])})}
 /* a bed: a wooden frame, a pillow and a striped blanket */
 
 /* a bookshelf: three shelves of books of different heights and colours */
 
 /* a fireplace: stone bricks, a mantel, a fire and its warm light */
 
 /* a trophy stand: a pedestal and a shining gold cup */
 
 /* a potted plant: a terracotta pot and leafy fronds */
 
  if(h.chest)DL.push({y:148+CHD()[1],f:()=>{const c=h.chest,cx=565+CHD()[0],cy=104+CHD()[1],wood=c===3?'#5a5a68':'#6a4426',hi=c===3?'#8a8a98':'#8a5e34',band=c>=2?'#e8c040':'#4a4a50';
  px(cx-4,cy+40,88,6,'rgba(0,0,0,.25)');px(cx,cy+14,80,30,wood);for(let y=cy+18;y<cy+44;y+=7)px(cx,y,80,1,shade(wood,-18));
  px(cx-2,cy,84,16,hi);px(cx-2,cy,84,2,shade(hi,20));px(cx+10,cy,6,44,band);px(cx+64,cy,6,44,band);px(cx+35,cy+11,10,12,band);px(cx+38,cy+15,4,4,'#2a1a10');
  tx(CHEST[c-1].n.toUpperCase(),cx+40,cy-6,'#fd8',10,'center');
  if(nearChest()){ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.strokeRect(cx-5,cy-3,90,51)}}});
 /* the pet house: a little kennel on the floor by the left wall */
  DL.push({y:216+PHD()[1],f:()=>{const kx=60+PHD()[0],ky=170+PHD()[1];ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(kx+4,ky+44,92,6);ctx.fillStyle='#8a5a32';ctx.fillRect(kx,ky+14,92,32);ctx.fillStyle='#6e4426';for(let i=0;i<5;i++)ctx.fillRect(kx,ky+18+i*6,92,1);
  ctx.fillStyle='#a8402a';ctx.beginPath();ctx.moveTo(kx-6,ky+16);ctx.lineTo(kx+46,ky-10);ctx.lineTo(kx+98,ky+16);ctx.fill();ctx.fillStyle='#2a1a10';ctx.beginPath();ctx.arc(kx+46,ky+36,13,Math.PI,0);ctx.fill();ctx.fillRect(kx+33,ky+36,26,10);
  tx('PET HOUSE'+(G.pets.length?' ('+G.pets.length+')':''),kx+46,ky-16,'#9fe8ff',10,'center');if(nearPets()){ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.strokeRect(kx-9,ky-12,110,62)}}});
 DL.push({y:P.y+14,f:()=>{const L=[];petFollow(P,L);L.forEach(o=>o.f());drawPlayer(P,true)}});
 DL.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 if(BUILD)drawBuild();
 if(CKP){inset(P.x-20,P.y-64,40,6);ctx.fillStyle='#e07a30';ctx.fillRect(P.x-19,P.y-63,38*Math.min(1,CKP.w/(1.4*(1-(TOOLB[bestOf('t')]||{sp:0}).sp))),4)}
 if(SMP)smDraw();
 const atDoor=P.y>480&&Math.abs(P.x-400)<70;
 if(!BUILD)tx(atDoor?'[E] leave the house':SMP?'':nearForge()?'[E] use your forge: smelt ore into bars':nearAnvil()?'[E] use your anvil'+(hamT()<0?' (needs a hammer)':''):nearTele()?'[E] or right-click: use the teleporter':nearFire()&&G.inv.some(v=>ckR(v))?'[E] cook your raw food on the fire':nearChest()?'[E] or click: open your '+CHEST[h.chest-1].n.toLowerCase():nearWard()?'[E] or click: open your wardrobe':nearPets()?'[E] or click: open the pet house':HRM?'Your crafting room: walk up to a bench and press E.':h.chest?'WASD to walk. Your storage is by the back wall.':'WASD to walk around. Build storage at the land agent in town.',W/2,24,'#ff0',13,'center');
}
/* the pet house: a kennel by the left wall that keeps spare pets (every duplicate pet drop lands here) */
const nearPets=()=>{if(HRM)return false;const [dx,dy]=PHD();return P.x<210+dx&&P.x>dx-60&&P.y<310+dy&&P.y>dy+60}; /* 3D: the kennel stands a little further into the room */
function openPets(){state='pets';ptab='inv';menu=null}
function petIn(i){const id=G.inv[i];if(!id||id[0]!=='e')return note('Only pets live in the pet house.');G.pets.push(id);G.inv[i]=null;save()}
function petOut(i){const id=G.pets[i];if(!id)return;if(!invAdd(id))return note('Your inventory is full!');G.pets.splice(i,1);save()}
function drawPetStor(){
 drawHouseScene();ctx.fillStyle='rgba(10,6,2,.78)';ctx.fillRect(-VX,0,VWD(),H);
 const cols=12,sz=44,gap=6,x0=W/2-(cols*(sz+gap)-gap)/2,y0=92,n=Math.max(24,Math.ceil((G.pets.length+1)/cols)*cols);
 card(16,16,768,528);
 tx('PET HOUSE  ('+G.pets.length+' pet'+(G.pets.length===1?'':'s')+')',W/2,48,'#ff0',18,'center');
 tx('Click a pet here to take it. Click a pet in your inventory to put it here.',W/2,72,'#bbb',11,'center');
 for(let i=0;i<n&&i<96;i++)slot(x0+(i%cols)*(sz+gap),y0+Math.floor(i/cols)*(sz+gap),sz,G.pets[i],()=>petOut(i));
 if(!G.pets.length)tx('No pets here yet. A pet you already have goes here when it drops again.',W/2,y0+130,'#999',11,'center');
 btn(W/2-70,H-70,140,38,'Close [E]',storBack);
}
function drawStorage(){
 drawHouseScene();ctx.fillStyle='rgba(10,6,2,.78)';ctx.fillRect(-VX,0,VWD(),H);
 const cap=chestCap(),cols=12,sz=44,gap=6,x0=W/2-(cols*(sz+gap)-gap)/2,y0=92;
 card(16,16,768,528);
 tx(CHEST[G.house.chest-1].n.toUpperCase()+'  ('+G.stor.length+'/'+cap+')',W/2,38,'#ff0',16,'center');
 tx('Click an item here to take it. Click an item in your inventory to store it.',W/2,54,'#bbb',10,'center');
 STABS.forEach((t,j)=>btn(x0+j*82,60,78,24,t[0],()=>{STAB=j},STAB===j?'#6a5a20':null));btn(x0+6*82+30,60,74,24,'Sort',storSort,'#3a5a30',G.stor.length<2);
 {const L=STAB?G.stor.map((v,i)=>i).filter(i=>stTab(G.stor[i])===STAB):null,n=L?L.length:cap; /* a tab shows only its kind */
  for(let j=0;j<n;j++){const i=L?L[j]:j;slot(x0+(j%cols)*(sz+gap),y0+Math.floor(j/cols)*(sz+gap),sz,G.stor[i],()=>withdraw(i),()=>storMenu(i))}
  if(L&&!n)tx('Nothing of this kind in the chest.',W/2,y0+60,'#999',11,'center')}
 if(atBank()){btn(W/2+200,H-114,120,34,NOTEM?'Notes: on':'Notes: off',()=>{NOTEM=!NOTEM},NOTEM?'#6a5a20':null);if(inR(W/2+200,H-114,120,34))tip=['Take out as notes','A note holds any number of one thing in one bag slot.','Use notes for contracts, trades and the market, not for crafting.','Put a note back here to get the real thing.']}
 btn(W/2-320,H-70,120,38,'Store all',depositAll);
 btn(W/2-190,H-70,120,38,'Store food',()=>{for(let i=0;i<INV;i++)if(G.inv[i]&&G.inv[i][0]==='f'&&storAdd(G.inv[i]))G.inv[i]=null;save()});
 btn(W/2-60,H-70,120,38,'Empty sacks',emptySacks,null,!SKEYS.some(k=>skN(G,k)>0));if(inR(W/2-60,H-70,120,38))tip=['Empty sacks','Put everything in your sacks into the chest. The sacks stay in your bag.'];
 btn(W/2+70,H-70,120,38,'Bank coins',depositCoins,'#3a6a30',!(G.purse>0)); /* it2: coins into the bank from any chest */
 if(inR(W/2+70,H-70,120,38))tip=['Bank coins','Put the '+(G.purse||0).toLocaleString()+' coins in your pouch into the bank, where they are safe.'];
 tx('Pouch: '+(G.purse||0).toLocaleString()+'  ·  Bank: '+G.bank.toLocaleString(),W/2,H-104,'#e8c020',11,'center');
 btn(W/2+200,H-70,120,38,'Close [E]',storBack);
}

/* the wardrobe (it2, 2026-12-09, "2a"): furniture 11, built for 5,000 in build mode (or at Barnaby Deeds). One slot for every skilling
   set piece: a hat, body and legs for each set in SKSET. G.ward = the pieces hung in it ('a:<set>:<piece>'); it doesn't use the chest's space */
const wardOK=id=>{if(typeof id!=='string')return false;const q=ip(id);return q.length===3&&q[0]==='a'&&/^[012]$/.test(q[2])&&Object.values(SKSET).some(v=>String(v)===q[1])};
const nearWard=()=>{if(!P||!fIn(11))return false;const r=fRect(11);return Math.hypot(r[0]+r[2]/2-P.x,r[1]+r[3]-P.y-14)<72};
function openWard(){state='ward';ptab='inv';menu=null}
function wardBuild(){const h=G.house;if(h.it[11])return;if(cash()<FURN[11][1])return note('A wardrobe costs '+FURN[11][1].toLocaleString()+' coins.',2);spend(FURN[11][1]);h.it[11]=1;
 if(!fSpot(11)){h.it[11]=2;note('Wardrobe built, but there is no room for it: move things round, then place it from the bar below.',3.5)}else note('Wardrobe built! Hang your skilling sets in it.',3);sfx('coin');save()}
function wardIn(i){const id=G.inv[i];if(!id)return;if(!wardOK(id))return note('Only skilling set pieces go in the wardrobe.',2.5);
 if(G.ward.includes(id))return note('Your wardrobe already has a '+iName(id).toLowerCase()+'.',2.5);G.ward.push(id);G.inv[i]=null;sfx('click');save()}
function wardOut(id){const j=G.ward.indexOf(id);if(j<0)return;if(!invAdd(id))return note('Your inventory is full!');G.ward.splice(j,1);sfx('click');save()}
/* put on every piece of a set the wardrobe holds; what you wore there goes in its own wardrobe slot if it's a skilling piece, else in your bag */
function wardWear(k){const S=SKSET[k],A=ARMS[S];if(G.lv[A.s]<A.req)return note('You need '+SK[A.s]+' level '+A.req+' to wear that.');if(!G.wg)G.wg=[0,0,0];let n=0;
 for(let p=0;p<3;p++){const id='a:'+S+':'+p,j=G.ward.indexOf(id);if(j<0||G.wr[p]===S)continue;
  const o=G.wr[p],oid=o>=0?(G.wg[p]?'v:':'')+'a:'+o+':'+p:null;G.ward.splice(j,1);
  if(oid){if(wardOK(oid)&&!G.ward.includes(oid))G.ward.push(oid);else if(!invAdd(oid)){G.ward.push(id);note('Your inventory is full!');break}}
  G.wr[p]=S;G.wg[p]=0;n++}
 if(n){sfx('drop');note(full()===A?A.n+' set on! '+A.d+'.':'You put on '+n+' '+A.n.toLowerCase()+' piece'+(n>1?'s':'')+'.',3)}save()}
function drawWard(){
 drawHouseScene();ctx.fillStyle='rgba(10,6,2,.78)';ctx.fillRect(-VX,0,VWD(),H);
 const K=Object.keys(SKSET),sz=44,gap=12,x0=300,y0=104,rh=51;
 card(16,16,768,528);
 tx('WARDROBE  ('+G.ward.length+'/'+K.length*3+')',W/2,48,'#ff0',18,'center');
 tx('Click a piece here to take it. Click a skilling set piece in your inventory to hang it up.',W/2,72,'#bbb',11,'center');
 ['Hat','Body','Legs'].forEach((l,p)=>tx(l,x0+p*(sz+gap)+sz/2,y0-6,'#c8a050',10,'center'));
 K.forEach((k,r)=>{const S=SKSET[k],A=ARMS[S],y=y0+r*rh,worn=G.wr.filter(w=>w===S).length;
  ctx.fillStyle=A.col||'#888';ctx.fillRect(44,y+6,6,sz-12);
  tx(A.n+' set',60,y+19,'#ffd860',13);tx(k==='magma'?'Mining, Smithing, Crafting, speed':A.d,60,y+35,'#aaa',10);
  for(let p=0;p<3;p++){const id='a:'+S+':'+p,x=x0+p*(sz+gap);
   if(G.ward.includes(id))slot(x,y,sz,id,()=>wardOut(id));
   else{slot(x,y,sz,null);ctx.save();ctx.globalAlpha=.16;drawIcon(id,x,y,sz);ctx.restore();
    ctx.strokeStyle='rgba(200,160,80,.35)';ctx.lineWidth=1;ctx.setLineDash([3,3]);ctx.strokeRect(x+3.5,y+3.5,sz-7,sz-7);ctx.setLineDash([]);
    if(inR(x,y,sz,sz))tip=[iName(id),G.wr[p]===S?'You are wearing it.':owned(id)?'Click it in your bag to hang it here.':k==='magma'?'From Forgekeeper Ignar, for the Magma Behemoth\'s points.':'Not found yet: a rare drop while training '+SK[A.s]+'.']}}
  const can=[0,1,2].some(p=>G.ward.includes('a:'+S+':'+p)&&G.wr[p]!==S),bx=x0+3*(sz+gap)+8;
  btn(bx,y+5,118,34,'Wear set',()=>wardWear(k),'#3a5a30',!can);
  if(inR(bx,y+5,118,34))tip=['Wear set','Put on the '+A.n.toLowerCase()+' pieces in the wardrobe. What you wear now goes back in the wardrobe (or your bag).'];
  tx(worn?'Wearing '+worn+'/3':'',bx+132,y+30,worn===3?'#8f8':'#ccc',11)});
 btn(W/2-70,H-70,140,38,'Close [E]',storBack);
}

