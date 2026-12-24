/* @@WORLD_TERRAIN@@ */
/* ===== the new world (it2, 2026-12-13: "the attached image is the new full map ... make the current one match") =====
   it2's picture, traced (tools/worldmap/), is the land: one picture px = 64 world px, so walking from the desert's north-east to the
   elves' south-west takes about 10 minutes. The grid (WGK, WGC) holds a cell per 2 x 2 picture px (128 world px): its kind of land
   (WKIND), how wooded it is (0-7), its region (WREGN) and its country (WCTY). World (0, 0), the town square, is picture px (WTX, WTY).
   Walking reads it with + - * / and floor only (gSm), so every browser agrees: it's part of the online world. */
const WTX=619,WTY=542,PW=(a,b)=>[Math.round((a-WTX)*64),Math.round((b-WTY)*64)],WGX0=-WTX*64,WGY0=-WTY*64;
const WGK=(()=>{const b=atob(WKT),o=new Uint8Array(WGW*WGH);let k=0;for(let i=0;i<b.length;i+=2){const n=b.charCodeAt(i+1);o.fill(b.charCodeAt(i),k,k+n);k+=n}return o})(),
 WGC=(()=>{const b=atob(WRC),o=new Uint8Array(WGW*WGH);let k=0;for(let i=0;i<b.length;i+=2){const n=b.charCodeAt(i+1);o.fill(b.charCodeAt(i),k,k+n);k+=n}return o})();
const WKI=Object.fromEntries(WKIND.map((k,i)=>[k,i]));
const gI=(x,y)=>{const i=Math.floor((x-WGX0)/WCELL),j=Math.floor((y-WGY0)/WCELL);return i<0||j<0||i>=WGW||j>=WGH?-1:j*WGW+i};
const gK=(x,y)=>{const q=gI(x,y);return q<0?0:WGK[q]&31},gTr=(x,y)=>{const q=gI(x,y);return q<0?0:WGK[q]>>5},gRg=(x,y)=>{const q=gI(x,y);return q<0?0:WGC[q]&31},gCt=(x,y)=>{const q=gI(x,y);return q<0?0:WGC[q]>>5};
/* per cell: 4 marsh (walkable, slow: world/rivers.js), 1 water (the sea, lakes, rivers; ice is walkable), 2 solid (peaks, rocky hills, mesas, crags, cliffs, lava) */
const WGF=(()=>{const o=new Uint8Array(WGW*WGH),wet=new Set(['sea','lake','river'].map(k=>WKI[k])),sol=new Set(['peak','hill','mesa','crag','cliff','lava'].map(k=>WKI[k]));for(let i=0;i<o.length;i++){const k=WGK[i]&31;o[i]=wet.has(k)?1:sol.has(k)?2:k===WKI.marsh?4:0}return o})();
/* how much of flag f is at (x, y): the four nearest cells' centres, blended (a smooth coast, not 128 px steps); off the grid is sea */
function gSm(x,y,f){const u=(x-WGX0)/WCELL-.5,v=(y-WGY0)/WCELL-.5,i=Math.floor(u),j=Math.floor(v),fx=u-i,fy=v-j;
 const c=(a,b)=>a<0||b<0||a>=WGW||b>=WGH?(f===1?1:0):(WGF[b*WGW+a]&f?1:0);return (c(i,j)*(1-fx)+c(i+1,j)*fx)*(1-fy)+(c(i,j+1)*(1-fx)+c(i+1,j+1)*fx)*fy}
/* where each area sits: its old place (WO0) moved to its spot on it2's picture. A region's hunting area keeps what's inside it in its own
   units; a few of their landmarks (the volcano's crater, the Wraith's island, Frostpeak's camp, the keep) are pinned to the picture's */
const WO0={'0':[0,0],'1':[1600,0],'2':[1600,-1680],'3':[3200,0],'4':[1600,1680],'5':[0,-1120],'6':[1600,4480],'7':[-800,0],'9':[-800,560],'14':[-800,1120],'15':[0,1120],'16':[1600,1120],'17':[1600,3360],'18':[2400,-3360],'20':[-1040,3360],'21':[4800,1680],'22':[0,-3360],'23':[6300,-2000],'24':[2100,-5800],'25':[-1600,-5860],'26':[-5400,-2700],'27':[-5500,0],'28':[-5300,3200],'29':[6800,-5800],'30':[7400,1400],'31':[6340,5120],'32':[-6000,-5880],'33':[-3150,6700],'35':[0,0],'36':[0,0],'37':[0,0],'38':[0,0],'39':[0,0],'40':[0,0],'41':[0,0],'42':[0,0],...Object.fromEntries(WZL.map(z=>[z,[0,0]]))};
const WOA={'0':null,'1':[733,524],'2':[736,470],'3':[832,520],'4':[730,612],'5':[640,505],'6':[706,751] /* moved south onto the coast (it2, 2026-12-18) */,'16':[684,660],'17':[706,718],'18':[872,452],'20':[548,644],'21':[664,534] /* moved near town (it2, 2026-12-22, item 25 of the #suggestions list: "it needs to be closer they are starter enemys"; was [900,602]) */,'22':[598,478],
 '23':[1050,470],'24':[820,300],'25':[600,236],'26':[425,428,1820,1240],'27':[390,560],'28':[384,692,860,1440],'29':[1110,262],'30':[1120,600,2080,300],'31':[978,800,1400,1000],'32':[335,228,1500,1580],'33':[462,836,550,470],
 '35':[78,922],'36':[752,934],'37':[822,1020],'38':[1219,924],'39':[1209,699],'40':[1356,464],'41':[66,108],'42':[1347,93],...Object.fromEntries(WLD.map((q,i)=>[43+i,[q[0],q[1]]]))}; /* the new regions (2b) */
const WO=(()=>{const o={};for(const z in WO0){const a=WOA[z];if(!a){o[z]=WO0[z].slice();continue}const p=PW(a[0],a[1]),lx=a.length>2?a[2]:zW(+z)/2,ly=a.length>2?a[3]:zH(+z)/2;o[z]=[Math.round(p[0]-lx),Math.round(p[1]-ly)]}return o})();
const MVZ=(z,q)=>[q[0]-WO0[z][0]+WO[z][0],q[1]-WO0[z][1]+WO[z][1]]; /* an old world point that belongs to area z, moved with it */
const WX0=WGX0,WY0=WGY0,WX1=WGX0+WGW*WCELL,WY1=WGY0+WGH*WCELL,inWorld=z=>WO[z]!=null;
let DZ=0,UIQ=[],MAPBIG=false; /* DZ: the area being drawn; UIQ: its words and buttons, drawn on the screen afterwards (yours only) */
const zt=f=>{if(DZ===P.zn)UIQ.push(f)};
const inArea=(x,y,m)=>{for(const z in WO){if(+z>=43)continue;const o=WO[z];if(x>o[0]-m&&x<o[0]+zW(+z)+m&&y>o[1]-m&&y<o[1]+zH(+z)+m)return true}return false};
let FOREST=null,FILL=null,SPK=[],GLOWF=[],WISP=[]; /* the Elven Grove's glowing mushrooms and flowers, and its wisps (it2, 2026-12-11) */ /* the land between areas: trees on a grid, and the ground and the sea in 4 px blocks (FILL, a pixel per block), made once (for show) */
/* the coast (it2's red line, 2026-12-07): the sea lies south of it. World x, y; it meets the port's own shore at its edges */
const COAST=[[-6200,7900],[-5800,7400],[-5560,6600],[-4800,6480],[-4000,6440],[-3200,6000],[-2600,5760],[-2000,5520],[-1640,5432],[-1120,5452],[-600,5424],[-260,5328],[-60,5200],[80,5080],[280,4840],[-200,4030],[40,4002],[1600,4576],[2400,4576],[3400,4500],[3600,4280],[4000,4160],[4320,4000],[4560,3760],[4720,3520],[3220,2540],[5000,2484],[5300,2464],[5640,2440],[7000,3440],[7600,4100],[8400,4500],[9400,4600],[10600,4500]];
/* the western mountains (it2, 2026-12-07): from the top of the map down its west side to the sea. MTNE: their east foot, world [y, x] */
const MTNE=[[-840,-420],[-640,-450],[-420,-520],[-200,-620],[0,-700],[280,-730],[560,-760],[620,-728],[820,-728],[880,-775],[1120,-775],[1400,-770],[1690,-760],[1800,-660],[2000,-580],[2250,-550],[2500,-570],[2700,-600],[2800,-600]];
const mtnE=y=>{if(y<=MTNE[0][0])return MTNE[0][1];for(let i=1;i<MTNE.length;i++){const [a,b]=MTNE[i-1],[c,d]=MTNE[i];if(y<=c)return b+(d-b)*(y-a)/(c-a)}return MTNE[MTNE.length-1][1]};
/* it2 (2026-12-11): no straight lines on the map: the coast and Frostpeak's foot wander a little (a smooth wobble from + - * / only), but not where an old area meets the sea */
const wob=(t,s,p)=>{const u=t/p,k=Math.floor(u),f=u-k,a=ART.hash(k,s,401),b=ART.hash(k+1,s,401),g=f*f*(3-2*f);return a+(b-a)*g-.5};
let CFX=null;const cfade=x=>{if(!CFX)CFX=[6,17,20].filter(z=>WO[z]).map(z=>[WO[z][0],WO[z][0]+zW(z)]).concat([[17584,18384]]); /* the goblin camp's old stretch of coast stays as it was */let m=1;for(const [a,b] of CFX){const d=x<a?a-x:x>b?x-b:0;m=Math.min(m,d/300)}return m};
const seaY0=x=>{if(x<COAST[0][0])return 1e9;for(let i=1;i<COAST.length;i++){const [a,b]=COAST[i-1],[c,d]=COAST[i];if(x<=c)return b+(d-b)*(x-a)/(c-a)}return COAST[COAST.length-1][1]};
const seaY=x=>{const y=seaY0(x);if(y>1e8)return y;const f=cfade(x);return f>0?y+(wob(x,3,760)*300+wob(x,4,230)*90)*f:y};
/* ===== the wide world (it2, 2026-12-10: "expand the map 9x", phase 1: the land) =====
   The old world (x -800..3200, y -1680..2800) now sits in the middle of one 3x wider and 3x taller. Around it, from
   it2's picture: Frostpeak Mountains (NW), the Icewind Wilderness and the Elder Woods (N), the Blazing Desert (NE),
   Moonshadow Lake and The Mire (W), the Ancient Ruins and the Ember Volcano (E), the Elven Grove (SW), and the sea
   with Seafarer Isle and small islands (S). Reshaped the same evening to follow it2's picture closely, and the old western ridge went
   just south of the forge.
   Walking (wildBlk, ridgeBlk) uses only + - * / and sqrt on fixed shapes, so every browser agrees: it's part of the
   online world. How the ground looks (wcol, made in tiles near you) can use any noise: it's for show. */
const OWX0=-1600,OWY0=-3360,OWX1=4800,OWY1=5600; /* the old world: the western ridge (MTNE) only stands here */
/* regions: [name, centre x, y, radius x, y, biome] (the biome picks the ground, the trees and the map colour) */
/* regions: [name, label x, label y, -, -, biome] (the grid says which cells are whose) */
const REG=WREGN.map(r=>{const p=PW(r[2][0],r[2][1]);return [r[0],p[0],p[1],0,0,r[1]]});
const REGL={};
/* land out in the sea [x, y, rx, ry] (the first joins the south-west peninsula to the land), and lakes on the land */
const ISL=[]; /* islands: the grid's (it2's picture) */
const WLAKE=[]; /* lakes: the grid's */
const WLKI=[[...MVZ(26,[-3580,-1460]),420,300]]; /* the Wraith's island in Moonshadow Lake (the picture's island: area 26 is pinned to it) */
/* stepping stones out to it from the south-west shore (it2, 2026-12-10): [x, y, r]; they overlap, so you can walk across */
/* stepping stones out to the Wraith's island (it2, 2026-12-10): from the island's shore to the nearest lake shore, [x, y, r]; they overlap */
const WSTN=(()=>{const c=WLKI[0],wet=(x,y)=>gSm(x,y,1)>.5;let best=null;for(let a=0;a<16;a++){const dx=[1,.92,.71,.38,0,-.38,-.71,-.92,-1,-.92,-.71,-.38,0,.38,.71,.92][a],dy=[0,.38,.71,.92,1,.92,.71,.38,0,-.38,-.71,-.92,-1,-.92,-.71,-.38][a];
 let t=0;while(t<3000&&!wet(c[0]+dx*t,c[1]+dy*t))t+=8;const s0=t;while(t<6000&&wet(c[0]+dx*t,c[1]+dy*t))t+=8;if(t>=6000)continue;if(!best||t-s0<best[3]-best[2])best=[dx,dy,s0,t]}
 const L=[];if(best){const [dx,dy,s0,s1]=best,n=Math.max(2,Math.ceil((s1-s0+60)/32));for(let i=0;i<=n;i++){const t=s0-30+(s1-s0+60)*i/n;L.push([Math.round(c[0]+dx*t+(i%2?2:-2)),Math.round(c[1]+dy*t+(i%3-1)*2),25])}}return L})();
const MHILL=[WO[9][0]+18,WO[9][1]+188,62];
const EMX=190,EMY=1080,EHILL=[WO[28][0]+EMX,WO[28][1]+EMY-58,60]; /* the essence mine (it2, 2026-12-11): its mouth in the Elven Grove (zone 28's units) and the hill it's dug into, world [x, y, r] */ 
const DHILL=[WO[18][0]+DKE[0],WO[18][1]+DKE[1]-58,60]; /* the Dark Oak mine's hill */ /* the rocky hill the mine's mouth is dug into (quarry 58, 196), world [x, y, r] (it2, 2026-12-10: the ridge is gone) */
const WSTNB=[Math.min(...WSTN.map(q=>q[0]))-40,Math.max(...WSTN.map(q=>q[0]))+40,Math.min(...WSTN.map(q=>q[1]))-40,Math.max(...WSTN.map(q=>q[1]))+40];
const onStn=(x,y)=>{for(const q of WSTN){const dx=x-q[0],dy=y-q[1];if(dx*dx+dy*dy<q[2]*q[2])return true}return false};
const ICE=[]; /* frozen lakes: the grid's ('ice') */
/* the river from the north down the east side to the sea (half width 36), crossed by bridges [x, y, r] */
/* the rivers (it2's picture): one from the north, between the Elder Woods and the desert, past the Ruins and off to the east; one down from
   the north by Frostpeak into Moonshadow Lake. Bridges (BRG) go wherever a road crosses one (worked out below, from the roads) */
const RIVS=[]; /* rivers: the grid's ('river'); bridges where a road crosses one */
const rivD=(x,y)=>1e9;
const BRG=[]; /* filled in from the roads, below */
const LAVA=[[9480,1700],[9560,2040],[9480,2600],[9660,2800]].map(q=>MVZ(30,q)),CRATER=[...MVZ(30,[9480,1700]),300]; /* the volcano's crater and lava (area 30's), with the picture's lava round them */
/* Frostpeak's foot [y, x]: west of it is mountain (none south of -1900) */
const FPE=[[-5880,-2900],[-4700,-2840],[-4000,-2660],[-3200,-2840],[-2500,-3000],[-2200,-4572],[-1674,-4826],[-396,-4762],[186,-5716],[500,-6600],[3900,-6600],[4252,-5780],[4602,-5720],[8120,-5588]]; /* it2: down the whole west edge, as in the picture (none from y 250 to 1950) */
const fpE0=y=>{if(y<=FPE[0][0])return FPE[0][1];for(let i=1;i<FPE.length;i++){const [a,b]=FPE[i-1],[c,d]=FPE[i];if(y<=c)return b+(d-b)*(y-a)/(c-a)}return -1e9};
const fpE=y=>-1e9; /* the old Frostpeak range is gone: the picture's peaks are solid cells in the grid */
/* it2 (2026-12-10): "make every area less circular". Each shape's edge goes in and out with its direction: a few waves round it
   (2 to 6 a turn), their sizes picked once from the shape's centre. Worked out with + - * / and sqrt only (no sin or atan2), so walking
   on lakes' and islands' edges is the same in every browser. shpK: the waves; elQ: above 0 inside (1 at the centre), below 0 outside */
const shpK=(x,y,a)=>{const h=ART.hash,X=Math.round(x),Y=Math.round(y),A=[.13,.13,.1,.1,.07,.07,.05,.05,.035,.035];return A.map((v,j)=>(h(X,Y,301+j)-.5)*2*v*a)};
function elQ(x,y,cx,cy,rx,ry,k,m){const dx=(x-cx)/(rx+m),dy=(y-cy)/(ry+m),q=dx*dx+dy*dy;if(q<1e-9)return 1;const r=Math.sqrt(q),c=dx/r,sn=dy/r,
 c2=c*c-sn*sn,s2=2*c*sn,c3=c2*c-s2*sn,s3=s2*c+c2*sn,c4=c3*c-s3*sn,s4=s3*c+c3*sn,c5=c4*c-s4*sn,s5=s4*c+c4*sn,c6=c5*c-s5*sn,s6=s5*c+c5*sn;
 let w=1+k[0]*c2+k[1]*s2+k[2]*c3+k[3]*s3+k[4]*c4+k[5]*s4+k[6]*c5+k[7]*s5+k[8]*c6+k[9]*s6;if(w<.55)w=.55;const t=r/w;return 1-t*t}
const eK=e=>e.k||(e.k=shpK(e[0],e[1],1.25)),rK=R_=>R_.k||(R_.k=shpK(R_[1],R_[2],1.9));
const elIn=(x,y,e,m)=>elQ(x,y,e[0],e[1],e[2],e[3],eK(e),m||0);
const inEl=(x,y,e,m)=>elIn(x,y,e,m)>0;
const segD2=(x,y,ax,ay,bx,by)=>{const vx=bx-ax,vy=by-ay,q=vx*vx+vy*vy,t=Math.max(0,Math.min(1,((x-ax)*vx+(y-ay)*vy)/(q||1))),ex=ax+vx*t-x,ey=ay+vy*t-y;return ex*ex+ey*ey};
const polyD=(x,y,L)=>{let b=1e18;for(let i=1;i<L.length;i++){const d=segD2(x,y,L[i-1][0],L[i-1][1],L[i][0],L[i][1]);if(d<b)b=d}return Math.sqrt(b)};
const RIDN=-1300,RIDS=2650,RIDW=-1180,PASSY=1810,PASSH=145; /* the old ridge: walk-blocking from y RIDN to RIDS, east of RIDW, but not in the pass */
const ridgeBlk=(x,y)=>false; /* it2 (2026-12-10): the western ridge is gone, as in the picture; the mine is a cave mouth in the quarry */
/* out in the wild (not in an area, not the sea): mountains, lakes, the river (bar its bridges), the volcano */
/* Frostpeak's valleys and pass (it2, 2026-12-10, 2a): the pass runs in from the east by the Icewind Wilderness to the camp's basin and on
   to the Frost Wyrm's lair in the north-west; a branch goes south and out towards Moonshadow Lake. Peaks stay solid */
const FPV=[[[-2500,-4300],[-3400,-4300],[-4000,-4000],[-4500,-4300],[-5000,-4700],[-5240,-5160]],[[-4000,-4000],[-4300,-3400],[-3700,-3000],[-2700,-2860]]].map(L=>L.map(q=>MVZ(32,q))),FPVR=[165,150],
 FPB=[[-4500,-4300,520],[-5240,-5160,500],[-4300,-3400,400]].map(q=>[...MVZ(32,q),q[2]]);
const fpOpen=(x,y)=>{for(const [a,b,r] of FPB){const dx=x-a,dy=y-b;if(dx*dx+dy*dy<r*r)return true}for(let k=0;k<FPV.length;k++){const L=FPV[k],r=FPVR[k];for(let i=1;i<L.length;i++)if(segD2(x,y,L[i-1][0],L[i-1][1],L[i][0],L[i][1])<r*r)return true}return false};
const fpVq=(x,y)=>{let b=1e9;for(const [a,c,r] of FPB)b=Math.min(b,Math.hypot(x-a,y-c)-r);for(let k=0;k<FPV.length;k++)b=Math.min(b,polyD(x,y,FPV[k])-FPVR[k]);return b}; /* (for show) */
/* the elven town in the Elven Grove (it2, 2026-12-10): on the ground a square with a fountain, lanterns, the fire, the bank chest, the
   teleport stone and the carriage; the town itself is up in the trees (world/treetops.js, it2 2026-12-15). No monster may enter it */
const ELT={z:28,x:860,y:1440,r:250},ELTRS=[815,1310] /* where the trader stops, up there */,ELL=[[775,1375],[945,1375],[730,1480],[990,1480],[860,1600],[1110,1500]];
/* safe ground round every town and camp (it2, 2026-12-17): no monster lives, walks or chases you there. Each teleport stone (every
   town and camp has one) SAFER px round it, each town of STL its own size + SAFET, and the city. Made once TPS exists; + - * / only (online) */
const SAFER=450,SAFET=200;let SAFEW=null;
function safeW(x,y){if(!SAFEW){if(typeof TPS==='undefined')return false;SAFEW=[];for(const t of TPS){if(t.z===RLM||!WO[t.z])continue;SAFEW.push([WO[t.z][0]+t.x,WO[t.z][1]+t.y,SAFER])}
  for(const S of STL)if(S.pl||S.safe)SAFEW.push([S.x,S.y,S.r+SAFET])}
 if(x>CITY[0]-SAFET&&x<CITY[2]+SAFET&&y>CITY[1]-SAFET&&y<CITY[3]+SAFET)return true;
 for(const [cx,cy,r] of SAFEW){const dx=x-cx,dy=y-cy;if(dx>-r&&dx<r&&dy>-r&&dy<r&&dx*dx+dy*dy<r*r)return true}return false}
const inElfT=(z,x,y)=>{if(z===RLM)return rlSafe(WX0+x,WY0+y);if(cvSafe(z,x,y)||WO[z]&&(guIn(WO[z][0]+x,WO[z][1]+y,80)||eglAt(WO[z][0]+x,WO[z][1]+y,240)))return true; /* the guilds' grounds */ /* a cave's mouth (world/hunting.js) */if(HDG&&WO[z]&&hdIn(WO[z][0]+x,WO[z][1]+y,70))return true; /* the Hoard's beach */if(RGZ(z)&&z!==28&&WO[z]&&safeW(WO[z][0]+x,WO[z][1]+y))return true; /* round towns and camps */if(z===ELZ)return true; /* up in the treetops */if(z===40)return dfIn(x,y,70); /* the Deepforge's grounds */if(z!==28){const o=WO[z];return !!o&&(rmIn(o[0]+x,o[1]+y,60)||abIn(o[0]+x,o[1]+y,60)||dcIn(o[0]+x,o[1]+y,60))} /* Redmesa */if(spIn(x,y,70))return true; /* the spire's grounds */const dx=x-ELT.x,dy=y-ELT.y;if(dx*dx+dy*dy<ELT.r*ELT.r)return true;const ax=x-ELST.x,ay=y-ELST.y;return ax*ax+ay*ay<170*170}; /* + the foot of the stairs */
const elfBlk=(x,y)=>{const o=WO[28],lx=x-o[0],ly=y-o[1];if(lx<0||ly<0||lx>zW(28)||ly>zH(28))return false;if(elTrunk(lx,ly))return true;const dx=lx-ELT.x,dy=ly-ELT.y;return dx*dx+dy*dy<62*62}; /* the great trees, the posts and the stairs; the fountain */
/* Dawnwatch Keep (it2, 2026-12-11): a walled castle on the south-west peninsula, safe, with elven warriors and human soldiers (npcs/, zone 33).
   In the zone's own units: curtain walls CKW (x0, y0, x1, y1), towers CKT, the gate's gap CKG (x0, x1, on the south wall), the keep CKK (cx, cy, half-width, half-depth) */
const CKW=[250,200,850,740],CKG=[500,600],CKT=[[250,200],[850,200],[250,740],[850,740],[478,740],[622,740]],CKK=[550,360,111,75];
function keepBlk(x,y){const o=WO[33];if(!o)return false;const lx=x-o[0],ly=y-o[1];if(lx<200||ly<150||lx>900||ly>800)return false;
 for(const [a,b] of CKT)if(lx>a-24&&lx<a+24&&ly>b-24&&ly<b+24)return true;
 if(lx>CKK[0]-CKK[2]&&lx<CKK[0]+CKK[2]&&ly>CKK[1]-CKK[3]&&ly<CKK[1]+CKK[3])return true;
 const inX=lx>CKW[0]-12&&lx<CKW[2]+12,inY=ly>CKW[1]-12&&ly<CKW[3]+12;
 if(inX&&ly>CKW[1]-12&&ly<CKW[1]+12)return true;if(inX&&ly>CKW[3]-12&&ly<CKW[3]+12&&!(lx>CKG[0]&&lx<CKG[1]))return true;
 if(inY&&lx>CKW[0]-12&&lx<CKW[0]+12)return true;if(inY&&lx>CKW[2]-12&&lx<CKW[2]+12)return true;return false}
function wildBlk(x,y){if(guBlk(x,y))return true;if(eglAt(x,y,EGR))return true; /* an eagle's perch */ /* the Skilling Guild */if(vhBlk(x,y))return true; /* Castle Draymoor */if(stbBlk(x,y))return true; /* the stable (world/stable.js) */if(spBlk(x,y)||dfBlk(x,y)||vtBlk(x,y)||htBlk(x,y)||hdBlk(x,y))return true;if(innBlk(x,y))return true; /* the inns */ /* the spire and its fence */if(keepBlk(x,y))return true;if(stlBlk(x,y)||elWildBlk(x,y))return true;if(cityBlk(x,y))return true;if(x<fpE(y)&&!fpOpen(x,y))return true;if(elfBlk(x,y))return true;{const dx=x-MHILL[0],dy=y-MHILL[1];if(dx*dx+dy*dy<MHILL[2]*MHILL[2])return true}{const dx=x-EHILL[0],dy=y-EHILL[1];if(dx*dx+dy*dy<EHILL[2]*EHILL[2])return true}{const h=GMHILL(),dx=x-h[0],dy=y-h[1];if(dx*dx+dy*dy<h[2]*h[2])return true}{const dx=x-DHILL[0],dy=y-DHILL[1];if(dx*dx+dy*dy<DHILL[2]*DHILL[2])return true}
 if(x<WX0+14||x>WX1-14||y<WY0+14||y>WY1-14)return true;
 if(gSm(x,y,1)>.5){if(onStn(x,y)||stlWalk(x,y))return false;for(const b of BRG){const dx=x-b[0],dy=y-b[1];if(dx*dx+dy*dy<b[2]*b[2]&&roadD(x,y)<44)return false}return true} /* water, but for the bridges (on the road) and stepping stones */
 if(gSm(x,y,2)>.5&&!fpOpen(x,y)&&roadD(x,y)>=70)return true; /* peaks, rocky hills, mesas, crags: a road goes through */
 {const dx=x-CRATER[0],dy=y-CRATER[1];if(dx*dx+dy*dy<CRATER[2]*CRATER[2])return true}
 return polyD(x,y,LAVA)<26}
/* the countries (it2's picture, 3a): each one's land, as named out in the wilds and on the border signs (by WCTY's order, 1 up) */
const CTYN=[null,'The Human lands','The Human lands','The Elven lands','The Elven lands','The Sand People\'s lands','The Dwarven lands','The Forgotten lands'];
function wildName(){if(!P||P.zn===ELZ||!WO[P.zn])return null;if(P.x>=0&&P.x<zW(P.zn)&&P.y>=0&&P.y<zH(P.zn))return null;const o=WO[P.zn],i=regAt(o[0]+P.x,o[1]+P.y);return (i>=0?REG[i][0]:CTYN[gCt(o[0]+P.x,o[1]+P.y)]||'The wilds').toUpperCase()}
/* "Now entering ...": a sign when you cross into another country (yours only). Human and Elven lands in two parts count as one each */
let CTYS=null,CTYC=-1;
function ctyCheck(x,y){const c=gCt(x,y),n=c?CTYN[c]:null;if(c&&n!==(CTYC>0?CTYN[CTYC]:null)&&CTYC!==-1&&(!CTYS||CTYS.n!==n||performance.now()-CTYS.t>20000)){CTYS={n,c,t:performance.now()};sfx('click')}if(c)CTYC=c;else if(CTYC===-1)CTYC=0}
function drawSign(){if(!CTYS||state!=='town')return;const a=(performance.now()-CTYS.t)/1000;if(a>4.5){CTYS=null;return}const al=Math.min(1,a*3,(4.5-a)*1.5),col=WCTY[CTYS.c-1][2];
 ctx.save();ctx.globalAlpha=al;const w=360,x=W/2-w/2,y=60;ctx.fillStyle='rgba(28,20,12,.82)';ctx.fillRect(x,y,w,58);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,w-2,56);ctx.strokeStyle='#a8843c';ctx.lineWidth=1;ctx.strokeRect(x+5.5,y+5.5,w-11,47);
 tx('Now entering',W/2,y+20,'#e8d8b0',11,'center');tx(CTYS.n.toUpperCase(),W/2,y+42,col,18,'center');ctx.restore()}
/* roads from the old world out to the regions (for show: you can walk anywhere that's land) */
const CSTREET=[[580,560],[580,1000],[880,1000],[880,1520],[800,1520]]; /* the street from the square's south side round to the workshop (it2) */
const LONGX=[];
/* it2 (2026-12-17): the old areas' exits that no longer get a road out (zone + side) */
/* while the towns that were there before 2026-12-17 are laid out, roadD doesn't see the new roads (nw), so they keep their layout */
let RDOLD=false;const RDNEW=new Set(['Pinebrook Village']),RDGATE=new Set(['Northwatch Fort']); const STLMV={'Pinebrook Village':{pad:[-78,300],cart:[206,300]}},STLMVB=[]; /* STLMVB: the ground kept clear of trees round them (they can stand past the town's edge) */ /* hand-placed pads and carriages, from the place's middle (it2, 2026-12-18: Pinebrook's both south of the road) */ /* RDGATE: forts whose roads are cut at the walls, not 500 px out, so a road can reach the gate (it2, 2026-12-18) */ /* old towns laid out round the new roads all the same, so a road runs in to the square (it2, 2026-12-18: Pinebrook, its inn moved aside) */
const RDNO=new Set(['1n','1e','1s','2s','16n','16s','4n','4s']);
/* the town's own areas: the roads between them are its streets, the only ones kept besides it2's new roads (2026-12-17) */
const CITYZ=new Set([0,5,7,9,14,15]);
function GROADS(){const L=[],seen=new Set(['0:15']) /* that street is laid by hand (CSTREET) */,pt=(z,d,lo,hi)=>{const o=WO[z],m=(lo+hi)/2;return d==='e'?[o[0]+zW(z),o[1]+m]:d==='w'?[o[0],o[1]+m]:d==='n'?[o[0]+m,o[1]]:[o[0]+m,o[1]+zH(z)]};
 for(const [a,b,d,lo,hi] of GATES){if(!WO[a]||!WO[b])continue;const k=Math.min(a,b)+':'+Math.max(a,b);if(seen.has(k))continue;const r=GATES.find(g=>g[0]===b&&g[1]===a);if(!r)continue;seen.add(k);
  const A_=pt(a,d,lo,hi),B_=pt(b,r[2],r[3],r[4]),h=d==='e'||d==='w',mx=(A_[0]+B_[0])/2,my=(A_[1]+B_[1])/2;
  const inw=(p,dd)=>dd==='e'?[p[0]-160,p[1]]:dd==='w'?[p[0]+160,p[1]]:dd==='n'?[p[0],p[1]+160]:[p[0],p[1]-160];
  if(k==='0:5'){const P0=[A_[0],A_[1]-420],P1=[B_[0],B_[1]+420],Q_=[P0[0]+(P1[0]-P0[0])*.7,P0[1]+(P1[1]-P0[1])*.62],EWY=-1280,X_=[Q_[0]+(P1[0]-Q_[0])*(EWY-Q_[1])/(P1[1]-Q_[1]),EWY],R_=[inw(A_,d),A_,P0,[P0[0]+(P1[0]-P0[0])*.35,P0[1]+(P1[1]-P0[1])*.5],Q_,X_];R_.pave=1;L.push(R_);
   const G_=[X_,P1,B_,inw(B_,r[2])];G_.pave=1;G_.gone=1;L.push(G_);continue} /* it2 (2026-12-18): it now stops at the east-west road (pic y 522, EWY); the rest up to the keep's gate was a second road beside the north road, so it's gone */ /* it2 (2026-12-16): Captain Garrick's keep, nearer the town, and a paved road straight up to it from the north gate */
  if(Math.abs(A_[0]-B_[0])+Math.abs(A_[1]-B_[1])>2600){ /* the new world (2026-12-13): areas far apart get a road out of each exit, on to the picture's roads (PROADS) */
   const out=(p,dd,k)=>dd==='e'?[p[0]+k,p[1]]:dd==='w'?[p[0]-k,p[1]]:dd==='n'?[p[0],p[1]-k]:[p[0],p[1]+k];for(const [P_,dd,zz] of [[A_,d,a],[B_,r[2],b]]){if(RDNO.has(zz+dd))continue;let k=420,e=out(P_,dd,k);while(k<3000&&e[0]>-1060&&e[0]<1460&&e[1]>-260&&e[1]<1940)e=out(P_,dd,k+=100); /* out past the city's palisade */const S_=[inw(P_,dd),P_,e];if(zz)S_.gone=1;L.push(S_);e.z=zz;LONGX.push(e)}continue} /* it2 (2026-12-17): only the town's own exits keep a road */
  /* bond (2026-12-12): each road ran up to an area's edge and stopped, so where the area's picture fades into the land the road faded out too.
     It now runs 160 px on into both areas, under the fade, and meets the area's own path */
  const N_=[inw(A_,d)].concat(h?[A_,[mx,A_[1]],[mx,B_[1]],B_]:[A_,[A_[0],my],[B_[0],my],B_],[inw(B_,r[2])]);if(!CITYZ.has(a)||!CITYZ.has(b))N_.gone=1;L.push(N_)}
 {const N_=[[-640,250],[-800,250],[-1500,250]];N_.gone=1;L.push(N_)} /* the bank square's west road, out through the palisade's west gate (it2, 2026-12-17: no longer on to the old road to the grove) */
 return L}
/* it2's picture's roads (2026-12-13): cut where they reach the city (its palisade keeps its own gates) and joined to the nearest gate road;
   then every far exit of an old area gets a road to the nearest picture road */
function PROADS(){const CB=[-860,-60,1260,1740] /* CITY's box (CITY is made further down) */,C0=CB[0]-160,C1=CB[1]-160,C2=CB[2]+160,C3_=CB[3]+160,inC=q=>q[0]>C0&&q[0]<C2&&q[1]>C1&&q[1]<C3_,out=[],G0=[CSTREET].concat(GROADS());
 const gates=[];for(const L of G0)for(let i=1;i<L.length;i++){const [ax,ay]=L[i-1],[bx,by]=L[i],n=Math.ceil(Math.hypot(bx-ax,by-ay)/20);for(let k=0;k<=n;k++){const q=[ax+(bx-ax)*k/n,ay+(by-ay)*k/n];if(!inC(q)&&q[0]>C0-120&&q[0]<C2+120&&q[1]>C1-120&&q[1]<C3_+120)gates.push(q)}}
 const near=(q,P_)=>{let b=null,bd=1e18;for(const g of P_){const d=(g[0]-q[0])*(g[0]-q[0])+(g[1]-q[1])*(g[1]-q[1]);if(d<bd){bd=d;b=g}}return b};
 for(const [ri,R0] of WROADP.entries()){const v_=WROADV[ri]&7,pv=v_===1,gn=v_===2,ru=v_===3,nw=WROADV[ri]&8,L=R0.map(q=>PW(q[0],q[1])),D=[];for(let i=0;i<L.length;i++){if(!i){D.push(L[0]);continue}const a=L[i-1],q=L[i],n=Math.max(1,Math.ceil(Math.hypot(q[0]-a[0],q[1]-a[1])/60));for(let k=1;k<=n;k++)D.push([Math.round(a[0]+(q[0]-a[0])*k/n),Math.round(a[1]+(q[1]-a[1])*k/n)])}
  let cur=[];const fin=()=>{if(cur.length>1){if(pv)cur.pave=1;if(gn)cur.gone=1;if(ru)cur.ruin=1;if(nw)cur.nw=1;out.push(cur)}cur=[]},gj=q=>{const g=near(q,gates);return g?[Math.round(g[0]),Math.round(g[1])]:null};
  for(let i=0;i<D.length;i++){const q=D[i];if(inC(q)){if(cur.length){const g=gj(cur[cur.length-1]);if(g)cur.push(g);fin()}continue}if(!cur.length&&i&&inC(D[i-1])){const g=gj(q);if(g)cur.push(g)}cur.push(q)}fin()}
 const pts=[];for(const L of out)for(let i=1;i<L.length;i++){const [ax,ay]=L[i-1],[bx,by]=L[i],n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/150));for(let k=0;k<=n;k++){const q=[Math.round(ax+(bx-ax)*k/n),Math.round(ay+(by-ay)*k/n)];q.pv=L.pave;q.gn=L.gone;pts.push(q)}}
 const seenX=new Set();for(const q of LONGX){const kq=q[0]+','+q[1];if(inC(q)||seenX.has(kq))continue;seenX.add(kq);const g=near(q,pts);if(g&&Math.hypot(g[0]-q[0],g[1]-q[1])>60){const C=[[Math.round(q[0]),Math.round(q[1])],[g[0],g[1]]];if(g.pv)C.pave=1;if(q.z||g.gn)C.gone=1;out.push(C)}} /* on to a paved road: paved too */
 return out}
/* a road that would run a long way through water (a lake, the sea: it2's roads cross some on the picture) goes round by the shore instead;
   short crossings get bridges (below). The detour is found on the land grid with whole-number steps only, so every browser builds the same road */
function rdDry(L){const wet=(x,y)=>gSm(x,y,1)>.45,out=[];let i=0;
 const cell=(x,y)=>[Math.floor((x-WGX0)/WCELL),Math.floor((y-WGY0)/WCELL)],okC=(x,y)=>x>=0&&y>=0&&x<WGW&&y<WGH&&!(WGF[y*WGW+x]&3);
 const snap=(x,y)=>{for(let r=0;r<5;r++)for(let j=-r;j<=r;j++)for(let k=-r;k<=r;k++)if(okC(x+k,y+j))return [x+k,y+j];return null},path=(a,b)=>{const s0=snap(...cell(a[0],a[1])),s1=snap(...cell(b[0],b[1]));if(!s0||!s1)return null;const [ax,ay]=s0,[bx,by]=s1;const S=ay*WGW+ax,E=by*WGW+bx,g=new Map(),fr=new Map(),dn=new Set(),H=[];g.set(S,0);
  const hh=i=>{const dx=Math.abs(i%WGW-bx),dy=Math.abs(Math.floor(i/WGW)-by);return 10*(dx+dy)-6*Math.min(dx,dy)};
  const push=(f,i)=>{H.push([f,i]);let k=H.length-1;while(k){const p=(k-1)>>1;if(H[p][0]<=H[k][0])break;[H[p],H[k]]=[H[k],H[p]];k=p}},pop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let k=0;for(;;){const x=2*k+1,y=x+1;let m=k;if(x<H.length&&H[x][0]<H[m][0])m=x;if(y<H.length&&H[y][0]<H[m][0])m=y;if(m===k)break;[H[m],H[k]]=[H[k],H[m]];k=m}}return t};
  push(hh(S),S);let n=0;while(H.length&&n<150000){const [,c]=pop();if(dn.has(c))continue;dn.add(c);n++;if(c===E)break;const x=c%WGW,y=Math.floor(c/WGW);
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const X=x+dx,Y=y+dy;if(!okC(X,Y)||dx&&dy&&(!okC(x+dx,y)||!okC(x,y+dy)))continue;
    let w=dx&&dy?14:10;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(!okC(X+a,Y+b))w+=6; /* keep a little back from the water */
    const j=Y*WGW+X,v=g.get(c)+w;if(!g.has(j)||v<g.get(j)){g.set(j,v);fr.set(j,c);push(v+hh(j),j)}}}
  if(!dn.has(E))return null;const C=[];for(let c=E;;c=fr.get(c)){C.push([WGX0+(c%WGW)*WCELL+WCELL/2,WGY0+Math.floor(c/WGW)*WCELL+WCELL/2]);if(c===S)break}C.reverse();return C.filter((q,k)=>k%2===0||k===C.length-1)};
 while(i<L.length){if(!wet(L[i][0],L[i][1])||!i){out.push(L[i]);i++;continue}
  let j=i,len=0;while(j<L.length&&wet(L[j][0],L[j][1])){if(j>i)len+=Math.abs(L[j][0]-L[j-1][0])+Math.abs(L[j][1]-L[j-1][1]);j++}
  if(len<1400||j>=L.length){for(let k=i;k<j;k++)out.push(L[k]);i=j;continue}
  const D=path(L[i-1],L[j]);if(D)for(const q of D.slice(1,-1))out.push(q);else for(let k=i;k<j;k++)out.push(L[k]);i=j}
 return out}
const WROADS=(()=>{ /* .gone: a road it2 took away (2026-12-17). It stays in this list so towns are laid out as before and its bridges stay, but it isn't drawn and doesn't speed you up: see roadV */const A_=[CSTREET].concat(GROADS(),PROADS()); /* an exit's own short road is paved when the road it joins is */
 for(const L of A_)if(!L.pave&&L.length===3&&A_.some(M=>M.pave&&!M.gone&&M.length===2&&Math.abs(M[0][0]-L[2][0])<1&&Math.abs(M[0][1]-L[2][1])<1))L.pave=1;return A_})().map(L=>{const D=rdDry(L);D.pave=L.pave;D.gone=L.gone;D.ruin=L.ruin;D.nw=L.nw;return D}).map(L=>({L,pave:L.pave,gone:L.gone,ruin:L.ruin,nw:L.nw,x0:Math.min(...L.map(p=>p[0]))-40,x1:Math.max(...L.map(p=>p[0]))+40,y0:Math.min(...L.map(p=>p[1]))-40,y1:Math.max(...L.map(p=>p[1]))+40}));
/* it2 (2026-12-10, the world 2x): a road across each new gap, from an area's exit to the area it used to open into */
/* (GROADS is defined above WROADS) */
