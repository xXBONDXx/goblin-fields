/* which region is at (x, y), or -1 (the nearest centre wins where two overlap) */
function regAt(x,y){const r=gRg(x,y);return r?r-1:-1}
/* ---- how the wide world looks (for show only) ---- */
const C3M=new Map();function C3(s){let v=C3M.get(s);if(!v){const q=C3.g||(C3.g=document.createElement('canvas').getContext('2d'));q.fillStyle=s;const h=q.fillStyle;v=h[0]==='#'?[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]:h.match(/\d+/g).slice(0,3).map(Number);if(C3M.size<20000)C3M.set(s,v)}return v}
const WPAL={snow:['#e8eef4','#dde6ee','#f2f6fa','#d2dde8'],elder:['#1f2a1a','#262f1e','#2c2a32','#22261c','#2a2438'],desert:['#e2bc68','#d8b05c','#e8c878','#cfa452'],
 mire:['#4a5634','#3e4a2c','#56603a','#45502f','#3a4430'],volc:['#4a3e3a','#3e3430','#56484a','#5a4a40'],grove:['#2e9a7e','#38a890','#2a8a72','#44b09e'],
 rock:['#6e6660','#78706a','#645c56','#5e5650'],stone:['#8a8a82','#7a7a74','#969690'],ice:['#bfe0f0','#cce8f4','#b2d6ea'],lava:['#ff6a1a','#e04010','#ffa030','#c83008']};
/* Frostpeak's height (u: how far past its foot) */
const fpHt=(x,y)=>{const u=fpE(y)-x;if(u<=0)return 0;const q=fpVq(x,y),w=q<=0?0:Math.min(1,q/220),of=w*w*(3-2*w);if(of<=0)return 0;const vn=ART.vn,a=Math.min(1,u/520);return (a*a*(3-2*a)*(150+70*vn(x/420,y/420,51))+Math.min(1,u/260)*80*vn(x/150,y/150,53))*of};
/* the ground's colour at world (x, y) as [r, g, b]; r is a random 0..1 */
/* each kind of land's colours (meadow, forest and ruins use the areas' flowing grass, darker under trees) */
const KPAL={pine:['#4e6e40','#4a683c','#547444','#466238'],elder:['#1f3a1e','#24421f','#2a4a26','#1c3a1c','#26402a'],snow:WPAL.snow,ice:WPAL.ice,peak:['#8a8a92','#9a9aa2','#7a7a84','#6e6e78'],hill:['#8a7458','#7e6a50','#967e60','#6e5c46'],
 mesa:['#a8583a','#b46440','#9a4e34','#c07048'],steppe:['#b8b468','#aca85e','#c2be72','#a49c58'],ash:WPAL.volc,lava:WPAL.lava,mire:WPAL.mire,marsh:WPAL.mire,grove:WPAL.grove,crag:['#7e6e8e','#726284','#8a7a98','#665a78'],
 highland:['#5e8048','#587a44','#66884e','#527240'],beach:['#e8d498','#e0cc90','#d8c488'],isle:['#3a8a4a','#348044','#44944e'],cliff:['#6a5a50','#5e5048','#766458']};
/* each country's tint on its land, as on it2's picture: [r, g, b] added (by WCTY's order) */
const CTINT=[null,null,null,[18,16,-14],[18,16,-14],null,[12,-2,20],[24,-12,-12]];
/* the roads by a spot, for wcol (it2, 2026-12-23: "terrain renders slow"): looking at every road in the world for every spot was most of the work. Each
   128 px square keeps the bits of road within RDR of it, in WROADS' order. Closer than RDR it says just what roadV and polyD say; farther, 1e9. For
   show only: walking (roadV, roadMul) is as it was */
const RDR=60,RDGC=new Map();let RDGN=-1,RDGK=NaN,RDGL=null;
function rdBits(x,y){const i=Math.floor(x/128),j=Math.floor(y/128),K=i*65536+j;if(RDGN!==WROADS.length){RDGC.clear();RDGN=WROADS.length;RDGK=NaN}if(K===RDGK)return RDGL;let L=RDGC.get(K);
 if(!L){L=[];const cx=i*128+64,cy=j*128+64,m=(RDR+91)*(RDR+91);for(const R_ of WROADS){if(R_.gone||R_.x0>cx+64||R_.x1<cx-64||R_.y0>cy+64||R_.y1<cy-64)continue;const S=[];for(let n=1;n<R_.L.length;n++){const a=R_.L[n-1],b=R_.L[n];if(segD2(cx,cy,a[0],a[1],b[0],b[1])<m)S.push(a[0],a[1],b[0],b[1])}if(S.length)L.push([R_,S])}
  if(RDGC.size>6000)RDGC.clear();RDGC.set(K,L)}RDGK=K;return RDGL=L}
function rdOne(x,y,q){const R_=q[0];if(!(x>R_.x0&&x<R_.x1&&y>R_.y0&&y<R_.y1))return 1e9;const S=q[1];let b=1e18;for(let n=0;n<S.length;n+=4){const d=segD2(x,y,S[n],S[n+1],S[n+2],S[n+3]);if(d<b)b=d}return Math.sqrt(b)}
/* the ground's colour at world (x, y) as [r, g, b]; r is a random 0..1 */
function wcol(x,y,r){const pk=a=>C3(a[Math.floor(r*a.length)%a.length]);
 GKD=0;const RB=rdBits(x,y);let RV=1e9;for(let n=0;n<RB.length;n++){const d=rdOne(x,y,RB[n]);if(d<RV)RV=d}const wet=gSm(x,y,1)+(r-.5)*.03;
 if(wet>.5){GKD=GD.water;if(x>WSTNB[0]&&x<WSTNB[1]&&y>WSTNB[2]&&y<WSTNB[3]){let sd=1e9;for(const q of WSTN){const dx=x-q[0],dy=y-q[1],d=Math.sqrt(dx*dx+dy*dy)-14+ART.hash(q[0],q[1],7)*3;if(d<sd)sd=d}if(sd<2){GKD=GD.keep;return pk(sd<-7?['#a6a298','#b0aca2']:sd<-2?['#8a867c','#94908a','#7e7a72']:['#4a4a46','#3e3e3a'])}}
  const d=(wet-.5)*128;if(d<4)return C3('#8ac8d4');return C3(ART.sea(x,y,gK(x,y)===WKI.sea?d*2.4:d*1.4,r))}
 const n1=ART.vn(x/70,y/70,71)-.5,n2=ART.vn(x/70,y/70,73)-.5;let kd=gK(x+n1*150,y+n2*150);if(MTK.has(kd)){for(const [a,b] of [[192,0],[-192,0],[0,192],[0,-192],[384,0],[-384,0],[0,384],[0,-384]]){const k=gK(x+a,y+b);if(!MTK.has(k)&&!(WGF[gI(x+a,y+b)]&1)){kd=k;break}}}const K=WKIND[kd];
 if(wet>.4&&K!=='snow'&&K!=='ice'&&K!=='peak'&&K!=='crag'&&K!=='cliff')return GKD=GD.sand,pk(wet>.46?['#d8c488','#e0cc90','#e8d49c']:['#c8c078','#bcb868','#b8b070']);
 {const od=Math.max(CITY[0]-30-x,x-CITY[2]-30,CITY[1]-30-y,y-CITY[3]-30,0);if(od<90){const rd=Math.min(RV,cstrD(x,y));if(rd<26){const by=Math.floor(y/12),bx=Math.floor((x+(by&1)*8)/16);
  /* bond (2026-12-12): the cobbles stopped dead at the city's edge. Past it they thin out stone by stone into the dirt road */
  if(od<=0||ART.hash(bx,by,79)>od/90+(ART.vn(x/30,y/30,81)-.5)*.3){if(rd>21)return od>0?(GKD=GD.dirt,pk(['#7a6a3a','#6e6236'])):(GKD=GD.cobble,C3('#6a6356'));GKD=GD.cobble;if(y-by*12<3&&r<.6)return C3('#7a7468');return C3(CITYC[Math.floor(ART.hash(bx,by,77)*8)])}}}} /* one city: cobbled streets */
 {GKD=GD.flag;const g=stlGround(x,y,r);if(g)return g;GKD=0} /* a town's paving */
 {if(RV<26)for(const Q_ of RB)if(Q_[0].pave){const rd=rdOne(x,y,Q_);if(rd<26){GKD=GD.cobble;const by=Math.floor(y/12),bx=Math.floor((x+(by&1)*8)/16);if(rd>21)return C3('#6a6356');if(y-by*12<3&&r<.6)return C3('#7a7468');return C3(CITYC[Math.floor(ART.hash(bx,by,77)*8)])}}} /* a paved road: the town's cobbles (it2) */
 {if(RV<26)for(const Q_ of RB)if(Q_[0].ruin){const rd=rdOne(x,y,Q_);if(rd<26){const by=Math.floor(y/12),bx=Math.floor((x+(by&1)*8)/16);if(ART.hash(bx,by,97)+rd/52+(ART.vn(x/90,y/90,98)-.5)*.5<.72){GKD=GD.cobble;if(y-by*12<3&&r<.6)return C3('#5c6448');return C3(['#7c786c','#6e6a5e','#868276','#646e4c','#747a5c'][Math.floor(ART.hash(bx,by,99)*5)])}GKD=GD.grass;return pk(['#5a7a32','#4e6e2c','#66843a','#6e6a4a'])}}} /* a ruined road: broken, mossy cobbles with grass between (it2, 2026-12-17) */
 if(RV<40){const rd=RV+(ART.vn(x/40,y/40,67)-.5)*8+(r-.5)*4;if(rd<24)return GKD=GD.dirt,pk(rd<18?['#9a7a4a','#8e7044','#a48452','#94764a']:['#7a6a3a','#6e6236','#86744a'])}
 {const m=marshCol(x,y,r,pk);if(m){GKD=m[2]>m[0]?GD.marsh:GD.mud;return m}} /* a marshy river */
 {const dx=x-CRATER[0],dy=y-CRATER[1],cd=Math.sqrt(dx*dx+dy*dy);if(cd<CRATER[2]||polyD(x,y,LAVA)<26)return GKD=GD.lava,pk(WPAL.lava);if(cd<CRATER[2]+30)return GKD=GD.rock,pk(['#2a201c','#3a2a24'])}
 let c;const tr=gTr(x,y);GKD=GKK[K]||GD.grass;
 if(K==='peak'||K==='crag'){const sl=gSm(x,y,2),v=ART.vn(x/160,y/160,51),sh=ART.vn(x/60,y/60,53);if(K==='peak'&&sl>.85&&v+sh*.4>.78){c=pk(WPAL.snow);GKD=GD.snow}else{const b=pk(KPAL[K]),q=.62+sh*.36+v*.16;c=[Math.min(255,b[0]*q|0),Math.min(255,b[1]*q|0),Math.min(255,b[2]*q|0)]}}
 else if(K==='sand'){const v=ART.vn(x/260,y/120,63);c=pk(v<.35?['#d8b05c','#cfa452','#d4aa58']:v>.68?['#ecd086','#e8c878','#f0d48c']:WPAL.desert)}
 else if(K==='farm'){const st=Math.floor((x*.8+y*.6)/90),fd=ART.hash(Math.floor(x/700),Math.floor(y/520),87);if(fd<.25)GKD=GD.grass;c=fd<.25?C3(ART.gcol(x,y,.5)):pk((st&1)?['#c8b850','#d8c860']:fd<.6?['#a8a040','#b4ac48']:['#8a9a40','#7a8a38'])}
 else if(K==='ruins'&&ART.hash(Math.floor(x/28),Math.floor(y/28),5)<.24){c=pk(WPAL.stone);GKD=GD.flag}
 else if(KPAL[K]){c=pk(KPAL[K]);if(tr>2){const q=1-(tr-2)*.04;c=[c[0]*q|0,c[1]*q|0,c[2]*q|0]}}
 else c=C3(ART.gcol(x,y,ART.fbm(x/110,y/110,1)*1.25-.12+(r-.5)*.22-(K==='forest'?.18+tr*.03:tr*.025)));
 const ct=K==='snow'||K==='ice'||K==='peak'?null:CTINT[gCt(x,y)];if(ct)c=[cl(c[0]+ct[0],0,255),cl(c[1]+ct[1],0,255),cl(c[2]+ct[2],0,255)];
 const sh=hlSh(x,y);if(sh!==1)c=[cl(c[0]*sh|0,0,255),cl(c[1]*sh|0,0,255),cl(c[2]*sh|0,0,255)]; /* a hill's light and dark sides */
 return c}
/* the ground in tiles of 1024 x 1024 world px (one pixel per 4 px), made a slice at a time, nearest first */
const TL=1024,TLPX=TL/4,TILES=new Map(),TQ=[];
function tileNew(i,j){const k=i+','+j;let t=TILES.get(k);if(t)return t;const c=document.createElement('canvas');c.width=c.height=TLPX;const g=c.getContext('2d');
 /* until it's made: a soft, rough picture of it, 16 x 16 spots (it2, 2026-12-23: it was one plain colour, so whole squares stood empty) */
 {const q=tileNew.c||(tileNew.c=document.createElement('canvas'));q.width=q.height=16;const h=q.getContext('2d'),I=h.createImageData(16,16),D=I.data;for(let b=0;b<16;b++)for(let a=0;a<16;a++){const v=wcol(WX0+i*TL+a*64+32,WY0+j*TL+b*64+32,.5),o=(b*16+a)*4;D[o]=v[0];D[o+1]=v[1];D[o+2]=v[2];D[o+3]=255}h.putImageData(I,0,0);g.imageSmoothingEnabled=true;g.drawImage(q,0,0,TLPX,TLPX)}
 const M=KHI()?GRM:0,n=TLPX+M*2;t={i,j,c,g,row:0,M,id:g.createImageData(n,n),k:new Uint8Array(n*n),sd:(i*7919+j*104729+13)%2147483647||7};TILES.set(k,t);TQ.push(t);return t}
function tileWork(ms){const t0=performance.now();while(TQ.length&&performance.now()-t0<ms){const t=TQ[0],D=t.id.data;let sd=t.sd;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const M=t.M,N=TLPX+M*2;for(let n=0;t.row<N&&(!n||performance.now()-t0<ms);n++,t.row++){const j=t.row;/* look at the clock after every row: 8 at a time ran 16 ms over, and over 100 ms on a slow computer, a small freeze (2026-12-23) */for(let i=0;i<N;i++){const v=wcol(WX0+t.i*TL+(i-M)*4+2,WY0+t.j*TL+(j-M)*4+2,r()),q=j*N+i,o=q*4;t.k[q]=GKD;D[o]=v[0];D[o+1]=v[1];D[o+2]=v[2];D[o+3]=255}}
  t.sd=sd;if(t.row>=N){t.g.putImageData(t.id,-M,-M);t.px=M?t.g.getImageData(0,0,TLPX,TLPX).data:t.id.data;clPaint(t);if(M)t.raw=t.id;else t.k=null;t.px=t.id=null;TQ.shift()}}}
/* make the tiles near (x, y) first */
function tileNear(x,y,R){const i0=Math.max(0,Math.floor((x-R-WX0)/TL)),i1=Math.min(Math.ceil((WX1-WX0)/TL)-1,Math.floor((x+R-WX0)/TL)),j0=Math.max(0,Math.floor((y-R-WY0)/TL)),j1=Math.min(Math.ceil((WY1-WY0)/TL)-1,Math.floor((y+R-WY0)/TL)),L=[];
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)L.push(tileNew(i,j));
 const d=t=>{const dx=WX0+t.i*TL+TL/2-x,dy=WY0+t.j*TL+TL/2-y;return dx*dx+dy*dy};
 if(TILES.size>(VFR>1?140:70))for(const [k,t] of TILES)if(d(t)>4200*4200){TILES.delete(k);const q=TQ.indexOf(t);if(q>=0)TQ.splice(q,1)} /* far away tiles are dropped (made again if you come back) */
 TQ.sort((a,b)=>d(a)-d(b));return L}
/* the ground and the map are made in the browser's spare time between frames, so the game never slows down for them */
const idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:250}):setTimeout(()=>f(null),12);
let TPUMP=0;function tilePump(dl){grWork();const ms=dl&&!dl.didTimeout?Math.max(1,dl.timeRemaining()-1):5,mDone=MAPR&&MAPR.row>=MAPR.c.height,cam=performance.now()-CTT>400; /* the world map waits while the camera turns (it2: lag) */if(TQ.length&&!mDone){tileWork(cam?ms*.6:ms);if(cam)mapWork(Math.max(1,ms*.4))}else if(TQ.length)tileWork(ms);else if(cam)mapWork(ms); /* it2 (2026-12-16): the map gets a share even while you walk, or on a slower computer new ground tiles kept it from ever starting */if(TQ.length||!MAPR||MAPR.row<MAPR.c.height)TPUMP=idle(tilePump)||1;else{TPUMP=0;mapReady()}}
/* ground you can see isn't left to spare time: on a busy screen there's next to none, and it took up to a minute (it2, 2026-12-23: "terrain renders
   slow"). While a tile within TSEE px of you isn't made, each frame gives it a few ms: its colours first, then its detail */
const TSEE=800;let TFR=0,TFL=0;
function tileSee(L,px,py){const n=performance.now(),dt=n-TFL;TFL=n;if(dt<250)TFR+=(dt-TFR)*.1;let raw=false,hq=false;for(const t of L){const x=WX0+t.i*TL,y=WY0+t.j*TL;if(px<x-TSEE||px>x+TL+TSEE||py<y-TSEE||py>y+TL+TSEE)continue;if(t.id)raw=true;else if(!t.h)hq=true}
 if(raw)tileWork(TFR>30?4:7);else if(hq&&KHI()&&GRQ.length)grWork()}
/* draw the ground around (px, py), under the 3D ground transform */
function wTiles(px,py){const far=VFR>1.3&&mapReady();if(far){ctx.drawImage(MAPR.c,WX0,WY0,WX1-WX0,WY1-WY0)} /* dev mode, zoomed far out: the world map's picture lies under the tiles still being made */
 const L=tileNear(px,py,Math.min(2600,1700*VFR));for(const t of L)if(!far||!t.id)ctx.drawImage(grTile(t,px,py)||t.c,WX0+t.i*TL-3,WY0+t.j*TL-3,TL+6,TL+6); /* a little overlap, so no seam shows between tiles (it2) */tileSee(L,px,py);if(TQ.length&&!TPUMP)TPUMP=idle(tilePump)||1}
/* new tree looks for the new lands: a snowy pine and a cactus */
{const mix=(c,t,to)=>{if(typeof c!=='string'||!/^#[0-9a-f]{6}$/i.test(c))return c;const n=parseInt(c.slice(1),16),T=[parseInt(to.slice(1,3),16),parseInt(to.slice(3,5),16),parseInt(to.slice(5,7),16)];return '#'+[n>>16,n>>8&255,n&255].map((v,i)=>Math.round(v+(T[i]-v)*t).toString(16).padStart(2,'0')).join('')};
 TREE3.spine=()=>pine3(1.25).map(f=>{const c=f.c;if(typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c)){const n=parseInt(c.slice(1),16);if((n>>8&255)>(n>>16)+8)return {...f,c:mix(c,.38,'#f0f4f8')}}return f});
 TREE3.cactus=()=>[].concat(lat3(0,0,0,2.6,2.3,24,8,'#4a8a3a'),grp3({x:2.4,y:9},box3(0,0,-1.1,5,2.2,1.1,'#4a8a3a'),grp3({x:4},lat3(0,0,0,1.2,1,9,6,'#56963e'))),grp3({x:-2.4,y:14},box3(-4,0,-1,0,2,1,'#4a8a3a'),grp3({x:-3.4},lat3(0,0,0,1.1,.9,7,6,'#56963e'))))}
/* which tree grows where: [chance of a tree, then the looks it picks from] (0 oak, 1 pine, or a TREE3 name) */
/* the trees round each kind of area (ZR's kinds; w = the woods): [how many, the looks] */
const ATREE={w:[1,[0,1,0,1,0,1,0,1,0]],g:[.2,[0,0,0,1]],f:[.85,[0,1,0,1,0]],p:[.12,[0,0,0,0,1]],s:[.1,['acacia','acacia','acacia',0]],d:[.9,['doak','doak','doak','doak',1]]};
const WTREE={keep:[.3,[0,1,0,0,1]],snow:[.32,['spine','spine','spine','spine',1]],elder:[.36,['doak','doak','doak','doak','doak','doak','doak',1,1,1,1,1,1,'magic']],desert:[.04,['cactus','cactus','acacia']],
 mire:[.35,['willow','willow',0]],volc:[.08,['doak']],grove:[.6,['willow','willow','magic','magic','magic','silver','silver','glowb','glowb',0,1,1]],ruins:[.22,[0,'maple',0,0]],isle:[.22,['palm','palm',0,'acacia']],peak:[.6,['spine',1]],lake:[.9,[1,1,0]]};
/* is a tree allowed here (dry land, not in the mountains)? */
function treeOK(x,y){{const h=GMHILL(),dx=x-h[0],dy=y-h[1]-60;if(dx*dx+dy*dy<190*190)return false} /* the Gloamdeep's mouth */if(frmIn(x,y,50)||frmIn(x,y-170,30))return false;if(guIn(x,y,40)||guIn(x,y-170,30))return false;if(eglAt(x,y-50,190))return false;if(MBT.some(b=>Math.abs(x-b.x)<110&&y>b.y&&y<b.y+260))return false; /* where Marlo's boats land */ /* the eagles' roosts */ /* the Skilling Guild */ /* the farms, and in front of them, where a tree would hide the plots */if(vhClear(x,y))return false; /* Castle Draymoor */if(hdIn(x,y,90)||dcIn(x,y,50))return false;if(stbNear(x,y,60))return false; /* the stable */ /* the Hoard's beach */if(Math.abs(x-470)<90&&y>-290&&y<-120)return false; /* the signpost to the dungeon (SG3[0]) */{const o=WO[28],lx=x-o[0],ly=y-o[1];if(elUnder(lx,ly,34)||elTrunk(lx,ly))return false} /* under the elven treetops */if(INNS)for(const I of INNS)if(!I.up&&Math.abs(x-I.x)<I.w/2+50&&y>I.y-I.d/2-30&&y<I.y+I.d/2+130)return false; /* the inns */if(SMLT)for(const s of SMLT)if(!s.up&&Math.abs(x-s.ox)<SMB[0]/2+50&&y>s.oy-SMB[1]/2-30&&y<s.oy+SMB[1]/2+130)return false; /* the smithies (skills/smelters.js) */{const o=WO[28];if(o){const lx=x-o[0],ly=y-o[1];if(spIn(lx,ly,50)||(lx>SPG.sx-110&&lx<SPG.sx+110&&ly>SPG.y1&&ly<ELT.y-ELT.r+40))return false}} /* the spire's grounds, and the way down to the elven town */{const o=WO[40];if(o&&dfIn(x-o[0],y-o[1],60)||vtIn(x,y,60)||Math.abs(x-VTG.sx)<130&&y>VTG.y1&&y<VTG.y1+300||htIn(x,y,60)||Math.abs(x-HTG.sx)<130&&y>HTG.y1&&y<HTG.y1+300)return false} /* the Deepforge's */{const o=WO[30];if(o&&Math.abs(x-o[0]-RPT[0]-40)<170&&Math.abs(y-o[1]-RPT[1])<150)return false} /* the Forgotten Realm's portal */if(x<fpE(y)+30)return false;{const T=elTnAt(x-WO[28][0],y-WO[28][1],300),S=T&&T.S||stlAt(x,y);for(const b of STLMVB)if(x>b[0]&&x<b[2]&&y>b[1]&&y<b[3])return false;if(S){if(!S.tree)return false;const dx=x-S.x,dy=y-S.y;if(dx*dx+dy*dy<(S.pl+50)*(S.pl+50))return false;for(const q of S.P)if((q.k==='pad'||q.k==='cart')&&x>q.x-100&&x<q.x+130&&y>q.y-70&&y<q.y+210)return false}} /* the new towns, forts and ruins; the forest comes right up to an elven village's square */if(inCity(x,y))return false; /* the city has no wild trees */{const dx=x-EHILL[0],dy=y-EHILL[1]-60;if(dx*dx+dy*dy<240*240)return false} /* a clearing round the essence mine */if(x>WO[0][0]+60&&x<WO[0][0]+740&&y>WO[0][1]+530&&y<WO[0][1]+960)return false; /* a clearing in front of your house (it2) */{const o=WO[33];if(o&&x>o[0]+CKW[0]-110&&x<o[0]+CKW[2]+110&&y>o[1]+CKW[1]-110&&y<o[1]+CKW[3]+190)return false} /* no forest in or right round the castle */{const o=WO[28],dx=x-o[0]-ELT.x,dy=y-o[1]-ELT.y;if(dx*dx+dy*dy<(ELT.r+60)*(ELT.r+60))return false} /* no forest in the elven town's square */{const dx=x-MHILL[0],dy=y-MHILL[1];if(dx*dx+dy*dy<(MHILL[2]+40)*(MHILL[2]+40))return false}
 if(gSm(x,y,1)>.25||gSm(x,y,2)>.45||gSm(x,y,4)>.2)return false;{const k=gK(x,y);if(k===WKI.ice||k===WKI.lava||k===WKI.beach)return false}
 if(roadV(x,y)<46)return false;{const dx=x-CRATER[0],dy=y-CRATER[1];if(dx*dx+dy*dy<500*500)return false}if(polyD(x,y,LAVA)<60)return false;return true}
/* the trees in buckets of 512 px, so a frame only looks at the ones near you */
const FBK=512;let FB=new Map();
let GLD=null;const gladeAt=(x,y)=>{const L=GLD.get(Math.floor(x/512)*65536+Math.floor(y/512));if(L)for(const [a,b] of L)if(Math.abs(a-x)+Math.abs(b-y)<280)return true;return false};
function fBucket(){}
function forNear(px,py,R,f){for(let j=Math.floor((py-R)/FBK);j<=Math.floor((py+R)/FBK);j++)for(let i=Math.floor((px-R)/FBK);i<=Math.floor((px+R)/FBK);i++){const k=i+','+j;let L=FB.get(k);if(!L){L=fbGen(i,j);FB.set(k,L)}for(const t of L)if(Math.abs(t[0]-px)<R&&Math.abs(t[1]-py)<R)f(t)}}
/* the region you're in: its name shows when you walk into it */
let WREG=-1;
function regToast(){if(!P||!WO[P.zn]||state!=='town')return;const o=WO[P.zn],x=o[0]+P.x,y=o[1]+P.y;ctyCheck(x,y);let i=regAt(x,y);
 if(i!==WREG){const t=performance.now();if(i>=0&&WREG!==-2&&(i!==regToast.i||t-regToast.t>60000)){note(REG[i][0],2.6);regToast.i=i;regToast.t=t}WREG=i}} /* bond (2026-12-12): walking along a region's edge showed its name over and over: the same name only once a minute */
/* the world map, made a few rows at a time (one pixel per 25 world px): the minimap shows a window of it, the big map all of it */
const MAPK=1/64;let MAPR=null;
function mapWork(ms){const t0=performance.now();if(!MAPR){const c=document.createElement('canvas');c.width=Math.round((WX1-WX0)*MAPK);c.height=Math.round((WY1-WY0)*MAPK);const g=c.getContext('2d');MAPR={c,g,id:g.createImageData(c.width,c.height),row:0,fin:false}}
 const M=MAPR,w=M.c.width,D=M.id.data;for(;M.row<M.c.height&&performance.now()-t0<ms;M.row++){const j=M.row;for(let i=0;i<w;i++){const v=wcol(WX0+(i+.5)/MAPK,WY0+(j+.5)/MAPK,ART.hash(i,j,3)),o=(j*w+i)*4;D[o]=v[0];D[o+1]=v[1];D[o+2]=v[2];D[o+3]=255}}
 if(M.row>=M.c.height&&!M.id.done){M.g.putImageData(M.id,0,0);M.id.done=1}}
function mapFinish(){const M=MAPR,g=M.g,k=MAPK;g.imageSmoothingEnabled=false;
 {const I=g.getImageData(0,0,M.c.width,M.c.height),D=I.data,w=M.c.width;for(let j=0;j<M.c.height;j++)for(let i=0;i<w;i++){const x=WX0+(i+.5)/k,y=WY0+(j+.5)/k,t=gTr(x,y),kd=WKIND[gK(x,y)];if(t>2&&LTREE[kd]&&gSm(x,y,1)<.3){const q=1-(t-2)*.07*(ART.hash(i,j,9)<.6?1:.5),o=(j*w+i)*4;D[o]*=q;D[o+1]*=q;D[o+2]*=q}}g.putImageData(I,0,0)} /* the woods: darker where the picture is wooded */
 /* it2 (2026-12-11): no hard lines. The regions are painted by wcol already (no area picture on top), and each old area's picture fades into the land round it, except where it meets another area */
 const ZIN=(z,x,y)=>{for(const q in WO){if(RGZ(+q)||+q===z)continue;const o=WO[q];if(x>=o[0]&&x<o[0]+zW(+q)&&y>=o[1]&&y<o[1]+zH(+q))return true}return false};
 for(const z in WO){if(RGZ(+z)||+z===16||+z===17)continue;const o=WO[z],x0=Math.round((o[0]-WX0)*k),y0=Math.round((o[1]-WY0)*k),w=Math.max(1,Math.round(zW(+z)*k)),h=Math.max(1,Math.round(zH(+z)*k));
  const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');q.drawImage(ZBG(+z),0,0,w,h);const I=q.getImageData(0,0,w,h),D=I.data,f=Math.max(4,Math.min(w,h)*.5);
  const zw=zW(+z),zh=zH(+z),sh=[ZIN(+z,o[0]+zw/2,o[1]-30),ZIN(+z,o[0]+zw/2,o[1]+zh+30),ZIN(+z,o[0]-30,o[1]+zh/2),ZIN(+z,o[0]+zw+30,o[1]+zh/2)]; /* top, bottom, left, right: another area there? */
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){let e=1e9;if(!sh[0])e=Math.min(e,j);if(!sh[1])e=Math.min(e,h-1-j);if(!sh[2])e=Math.min(e,i);if(!sh[3])e=Math.min(e,w-1-i);
   const a0=Math.max(0,Math.min(1,(e+.5)/f+(ART.vn((x0+i)/5,(y0+j)/5,19)-.5)*1.1+(ART.hash(x0+i,y0+j,11)-.5)*.35)),a=a0*a0*(3-2*a0); /* a ragged, soft edge */D[(j*w+i)*4+3]=Math.round(D[(j*w+i)*4+3]*a)}
  q.putImageData(I,0,0);g.drawImage(c,x0,y0)}
 if(WO[33]){const o=WO[33],X=v=>Math.round((o[0]+v-WX0)*k),Y=v=>Math.round((o[1]+v-WY0)*k);g.fillStyle='#8a8478';g.fillRect(X(CKW[0]),Y(CKW[1]),X(CKW[2])-X(CKW[0]),Y(CKW[3])-Y(CKW[1]));g.strokeStyle='#4a4a54';g.lineWidth=2;g.strokeRect(X(CKW[0])+.5,Y(CKW[1])+.5,X(CKW[2])-X(CKW[0]),Y(CKW[3])-Y(CKW[1]));g.fillStyle='#5c5c66';g.fillRect(X(CKK[0]-CKK[2]),Y(CKK[1]-CKK[3]),X(CKK[0]+CKK[2])-X(CKK[0]-CKK[2]),Y(CKK[1]+CKK[3])-Y(CKK[1]-CKK[3]));for(const [a,b] of CKT)g.fillRect(X(a)-2,Y(b)-2,4,4)} /* Dawnwatch Keep on the map */
 g.fillStyle='#8a6a3a';for(const [z,rx] of [[16,630],[17,300]])if(WO[z])g.fillRect(Math.round((WO[z][0]+rx-WX0)*k)-1,Math.round((WO[z][1]-WY0)*k),2,Math.round(zH(z)*k)); /* the trails' roads (their pictures aren't drawn on the map: the land round them is) */
 if(MTN)g.drawImage(MTN,Math.round((MTN.x0-WX0)*k),Math.round((MTN.y0-WY0)*k),Math.round(MTN.width*k),Math.round(MTN.height*k));M.fin=true;MMC=M.c}
/* while the map isn't made yet and something wants it (the minimap, the big map), it also gets a few ms of each frame, so it never waits on spare time alone */
const mapNeed=ms=>{if(!MAPR||MAPR.row<MAPR.c.height)mapWork(ms)};
const mapReady=()=>{if(!MAPR||MAPR.row<MAPR.c.height)return false;if(!MAPR.fin)mapFinish();return true};

const WGR=['#346a24','#3a7228','#417c2c','#488632','#509036','#589a3c']; /* the woods' floor: the same flowing grass as the areas, a shade darker (it2) */
/* which trees grow on each kind of land: [chance, more per tree-level (0-7, how wooded the picture is there), the looks] */
const LTREE={meadow:[.01,.03,[0,1,0]],forest:[.1,.065,[0,1,0,1,0]],pine:[.12,.065,[1,1,1,'spine']],elder:[.12,.07,WTREE.elder[1]],snow:[.05,.07,['spine','spine',1]],sand:[.03,0,['cactus','cactus','acacia']],
 steppe:[.03,.03,['acacia',0]],mire:[.25,.06,['willow','willow',0]],grove:[.2,.06,WTREE.grove[1]],ruins:[.1,.05,[0,'maple',0]],isle:[.15,.1,['palm','palm',0,'acacia']],highland:[.08,.08,[1,0,1]],ash:[.04,.02,['doak']],farm:[0,.02,[0]]};
const ELWD=[.46,0,['willow','willow',0,1,0,1,'maple','silver','glowb']];
const nearOld=(x,y,m)=>{for(const z in WO){if(RGZ(+z))continue;const o=WO[z];if(x>o[0]-m&&x<o[0]+zW(+z)+m&&y>o[1]-m&&y<o[1]+zH(+z)+m)return true}return false};
function fbGen(bi,bj){const L=[];let sd=((Math.imul(bi,73856093)^Math.imul(bj,19349663))>>>0)%2147483646+1;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(let y=bj*FBK;y<(bj+1)*FBK;y+=46)for(let x=bi*FBK;x<(bi+1)*FBK;x+=50){const tx_=x+25+r()*30-15,ty=y+23+r()*24-12,q_=r(),q2=r(),q3=r();if(tx_<WX0||tx_>WX1||ty<WY0||ty>WY1)continue;
  const rz=RZL.find(z=>{const o=WO[z];return tx_>o[0]-40&&tx_<o[0]+zW(z)+40&&ty>o[1]-40&&ty<o[1]+zH(z)+40});
  if(rz){const o=WO[rz];if(rz===26&&q_>.12&&WLKI.some(e=>inEl(tx_,ty,e,40)))continue; /* the Wraith's island: a few trees, room to fight */if(rcampNear(rz,tx_-o[0],ty-o[1],230)||q_>=(rz>=35?.3:.5)||!treeOK(tx_,ty+30))continue}
  else{const rg=ART.vn(tx_/240,ty/240,23)*240; /* it2 (2026-12-11): the clearing round each area has a ragged edge */
   const thin=(q_<.85&&inArea(tx_,ty,70+rg))||(q_<.6&&inArea(tx_,ty,150+rg))||(q_<.3&&inArea(tx_,ty,250+rg)); /* fewer trees near the areas: the woods thicken gradually (it2) */
   if(thin||inArea(tx_,ty,34+rg*.6)||inArea(tx_,ty-40,34)||!treeOK(tx_,ty+30))continue;
   if(GLD&&q_<.8&&gladeAt(tx_,ty)||q_<.65&&hlOn(tx_,ty))continue; /* a glade round each wild creature's home, so you can see them in the woods (2b) */
   if(nearOld(tx_,ty,900)||dofD(tx_,ty)<900){const [bk,BW0]=ART.bioW(tx_,ty),BW=BW0||(bk==='d'?{d:1}:null);if(BW){ /* (deep in the Dark Oak Forest's wider woods there is only its kind: dark oaks) */
    let n=0,dn=0;for(const k in BW){n+=BW[k];dn+=BW[k]*ATREE[k][0]}dn/=n;if(!BW0)dn=.32; /* (thinner there, so you can see yourself) */if(q3>=dn)continue; /* round an old area, its own kind of trees: they thin or thicken into the woods */
    let u=q2*n,pick='w';for(const k in BW){u-=BW[k];if(u<=0){pick=k;break}}const L_=ATREE[pick][1];L.push([Math.round(tx_),Math.round(ty),L_[Math.floor(ART.hash(Math.round(tx_),Math.round(ty),91)*L_.length)]]);continue}}}
  let T_=LTREE[WKIND[gK(tx_,ty)]];{const T=elTnAt(tx_-WO[28][0],ty-WO[28][1],500);if(T&&T.i)T_=ELWD} /* a wood of its own round each elven village */if(vhWood(tx_,ty))T_=VHWD; /* the dark forest round Castle Draymoor */if(!T_)continue;if(q3<T_[0]+T_[1]*gTr(tx_,ty))L.push([Math.round(tx_),Math.round(ty),T_[2][Math.floor(q2*T_[2].length)]])}
 for(const [x,y] of CTREE)if(Math.floor(x/FBK)===bi&&Math.floor(y/FBK)===bj)L.push([x,y,0]); /* the city's own trees */
 return L.sort((a,b)=>a[1]-b[1])}
/* each region's box (from the grid) */
const REGBB=REG.map(()=>[1e9,1e9,-1e9,-1e9]);for(let j=0;j<WGH;j++)for(let i=0;i<WGW;i++){const r=WGC[j*WGW+i]&31;if(r){const b=REGBB[r-1],x=WGX0+i*WCELL,y=WGY0+j*WCELL;if(x<b[0])b[0]=x;if(y<b[1])b[1]=y;if(x+WCELL>b[2])b[2]=x+WCELL;if(y+WCELL>b[3])b[3]=y+WCELL}}
function mkForest(){FOREST=[];let sd=7;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;FILL=true;mkMtn();
 {GLOWF=[];WISP=[];const gi=REG.findIndex(q=>q[5]==='grove'),b=REGBB[gi];for(let i=0;i<40000;i++){const x=b[0]+r()*(b[2]-b[0]),y=b[1]+r()*(b[3]-b[1]),k=r(),c=r();if(regAt(x,y)!==gi||!freeAt(x,y)||inArea(x,y,0)&&!(WO[28]&&x>WO[28][0]&&y>WO[28][1]&&x<WO[28][0]+zW(28)&&y<WO[28][1]+zH(28)))continue;if(k<.82)GLOWF.push([Math.round(x),Math.round(y),k<.4?0:1,Math.floor(c*4),r()*6.3]);else WISP.push([x,y,r()*6.3,c])}GLOWF.sort((a,b)=>a[1]-b[1])}
 for(let i=0;i<60000&&SPK.length<20000;i++){const x=WX0+r()*(WX1-WX0),y=WY0+r()*(WY1-WY0);if(gSm(x,y,1)>.99&&gK(x,y)===WKI.sea)SPK.push([Math.round(x),Math.round(y),r()*7])}
 tileNear(400,280,1800);if(KHI())grWarm();if(!TPUMP)TPUMP=idle(tilePump)||1}
setTimeout(()=>{try{if(!FOREST)mkForest()}catch(e){}},300); /* build the world's woods, ground and mountains while the title shows, not on the first step into town */
let MTN=null; /* the mountain range seen from above (shaded by its heights), for the maps and the flat view; the 3D view stands it up (drawRng3) */
