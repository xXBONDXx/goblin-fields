/* ================= the elven town, up in the trees =================
   (it2, 2026-12-15: "you walk up the stairs, no key"; everyone but the carriage driver lives up there, with the bank chest, the fire and the trader's stop; Veylin has a tree of his own; the
   spire's door is at its top, reached over the treetops.) The treetops are an area of their own, ELZ, in the Elven Grove's own coordinates
   (WO[ELZ] is WO[28], not enumerable, like the Forgotten Realm's): so whoever is up there can't be seen, talked to, bitten or robbed from
   the ground below, or the other way round, and p.zn (already part of the online world) says which of the two you are in.
   You change by walking: on to the stairs' first steps and you are in ELZ, off the bottom and you are back in zone 28 (elMove).
   ELD   the decks [x, y, r, h]: 0 Faelan's, 1 the elder's hall, 2 Sylwen's, 3 the inn, 4 Veylin's, 5 the landing, 6 the ring round the spire
   ELB   the bridges [deck, deck]; ELST the stairs; ELT_ the great trees' trunks; ELPO the posts; ELSOL what's solid up there
   ELTN  the towns up there: 0 this one, then the elven villages (it2, 2026-12-15: "all elven villages should be in trees like the 1st"), each with
   its decks d0..d1 of ELD, its bridges, trunks, posts, stairs, huts, lamps and box bb. They share ELZ and its coordinates, far from each other.
   A new one: an entry in ELVT under its name in WPLACE; settlements.js calls elTown for it (its inn goes on deck `inn`, the trader stops at `tr`)
   cnFree(x, y) where you can stand up there; cnH(x, y) how high it is. Walking: + - * / and sqrt only (dcos / dsin once, at load) */
Object.defineProperty(WO,ELZ,{value:WO[28].slice(),enumerable:false});ZSZ[ELZ]=ZSZ[28];
const ELD=[[600,1400,92,100],[860,1210,150,104],[1110,1390,92,100],[350,1270,128,98],[1390,1330,152,100],[860,965,50,108],[860,660,142,160],[1400,1650,125,100]],ELRH=46, /* 7: the smithy's, south of Veylin's (it2, 2026-12-17) */ /* ELRH: the spire itself, through the ring */
 elBridge=(a,b)=>{const A_=ELD[a],B_=ELD[b],dx=B_[0]-A_[0],dy=B_[1]-A_[1],l=Math.sqrt(dx*dx+dy*dy),ux=dx/l,uy=dy/l; /* its line from edge to edge, and the heights */
  return {a,b,x0:A_[0]+ux*(A_[2]-4),y0:A_[1]+uy*(A_[2]-4),x1:B_[0]-ux*(B_[2]-4),y1:B_[1]-uy*(B_[2]-4),ux,uy,l:l-A_[2]-B_[2]+8,h0:A_[3],h1:B_[3]}},ELB=[[0,1],[1,2],[0,2],[0,3],[2,4],[1,5],[5,6],[4,7]].map(([a,b])=>elBridge(a,b)),ELBW=14,
 ELT_=[[590,1300],[750,1072],[970,1072],[1125,1288],[320,1128],[1400,1166],[932,975],[735,540],[985,540],[682,655],[1038,655],[1545,1590]],
 ELPO=[[545,1452],[655,1452],[778,1296],[942,1296],[1052,1442],[1168,1442],[273,1346],[427,1346],[1299,1420],[1481,1420],[775,745],[945,745],[1325,1721],[1475,1721]],
 ELSOL=[[564,1330,636,1374],[752,1136,848,1194],[1074,1320,1146,1364]], /* Faelan's hut, the elder's hall, Sylwen's hut (boxes; Veylin's shop and the inn are in IB) */
 ELSTS=[],ELHUT=[[1,0,600,1352,.58],[2,1,800,1165,.8,1],[0,2,1110,1342,.58]]; /* ELHUT: [its colours in ELV, its deck, x, y, size, the hall?] */
/* stairs: round their own trunk from its east side by the south and west to the north, then straight on to deck 0 (118 px north) */
function elStairs(x,y,h){const S={x,y,R:44,h,P:[],L:0,A:0};for(let i=0;i<=24;i++){const a=(-20+290*i/24)*Math.PI/180;S.P.push([S.x+dcos(a)*S.R,S.y+dsin(a)*S.R,0])}S.P.push([S.x,S.y-118,0]);
 for(let i=1;i<S.P.length;i++){const p=S.P[i-1],q=S.P[i],dx=q[0]-p[0],dy=q[1]-p[1];q[2]=p[2]+Math.sqrt(dx*dx+dy*dy)}S.A=S.P[24][2];S.L=S.P[25][2];ELSTS.push(S);return S}
const ELST=elStairs(600,1600,ELD[0][3]),ELTN=[{i:0,n:'the elven town',d0:0,d1:8,b0:0,b1:8,t0:0,t1:12,p0:0,p1:14,st:ELST,huts:ELHUT.slice(),bb:[240,500,1580,1810],cx:870,cy:1080,hx:870,hy:1080,sign:[692,1646],
 lamps:[[525,1440],[677,1436],[736,1278],[984,1278],[1040,1440],[1182,1436],[258,1340],[446,1336],[1262,1380],[1516,1392],[796,750],[924,750],[776,596],[944,596],[1295,1700],[1505,1700]]}];
/* the villages' towns, round their fountain at (0, 0): st the stairs (deck 0 stands 200 north of them), d the decks [x, y, r, h], b the bridges, t the
   trunks, h the huts [colours, deck, dx, dy, size, hall?], inn [deck, dx, dy], tr the trader's stop [deck (a bridge from 0), dx, dy] */
const ELVT={
 'Mosswater Village':{st:[-260,160],d:[[-260,-40,100,100],[-520,120,150,108],[-560,-230,128,100],[-400,440,110,104],[-100,420,100,100],[-820,60,72,142]],b:[[0,1],[0,2],[1,2],[1,3],[3,4],[1,5]],
  t:[[-250,-152],[-438,-21],[-640,236],[-646,-344],[-474,-344],[-523,452],[-326,341],[14,428],[-890,12]],h:[[2,1,-50,-55,.8,1],[0,3,35,-46,.58],[1,4,10,-46,.58]],inn:[2,0,-45],tr:[1,55,40]},
 'Riversend Village':{st:[200,260],d:[[200,60,96,100],[560,50,140,100],[330,-330,150,112],[-30,-290,105,106],[140,-640,80,152],[-330,-300,100,100],[880,-130,96,108]],b:[[0,1],[0,3],[1,2],[2,3],[2,4],[3,5],[1,6]],
  t:[[238,-44],[599,-102],[714,90],[429,-462],[494,-322],[-101,-384],[-104,-192],[140,-736],[44,-650],[-432,-350],[956,-206]],h:[[0,0,32,-45,.58],[2,2,45,-55,.8,1],[1,3,-26,-50,.58],[4,5,0,-46,.58],[3,6,12,-46,.58]],inn:[1,22,-42],tr:[1,-70,60]},
 'Driftwood Cove':{st:[-230,-130],d:[[-230,-330,96,100],[60,-450,140,104],[-520,-260,150,110],[-120,-720,110,106],[-480,-620,100,102],[-800,-60,78,144]],b:[[0,1],[0,2],[1,3],[3,4],[2,4],[2,5]],
  t:[[-215,-441],[170,-557],[205,-400],[-640,-371],[-470,-105],[-70,-831],[-560,-699],[-885,-90]],h:[[0,0,-25,-48,.58],[2,2,-65,-55,.8,1],[1,3,-10,-50,.58],[3,4,-5,-48,.58]],inn:[1,15,-42],tr:[2,50,55]}};
function elTown(n,wx,wy){const V=ELVT[n];if(!V)return null;const ox=wx-WO[28][0],oy=wy-WO[28][1],d0=ELD.length,T={i:ELTN.length,n,d0,b0:ELB.length,t0:ELT_.length,p0:ELPO.length,hx:ox,hy:oy,huts:[],lamps:[],tr:V.tr};
 for(const [x,y,r,h] of V.d)ELD.push([ox+x,oy+y,r,h]);T.d1=ELD.length;for(const [a,b] of V.b)ELB.push(elBridge(d0+a,d0+b));T.b1=ELB.length;for(const [x,y] of V.t)ELT_.push([ox+x,oy+y]);T.t1=ELT_.length;
 T.st=elStairs(ox+V.st[0],oy+V.st[1],V.d[0][3]);T.sign=[T.st.x+92,T.st.y+46];
 for(const [c,d,dx,dy,k,hall] of V.h){const q=ELD[d0+d],x=q[0]+dx,y=q[1]+dy,w=hall?48:36,e=hall?29:22,H_=[c,d0+d,x,y,k,hall];T.huts.push(H_);ELHUT.push(H_);ELSOL.push([x-w,y-e,x+w,y+e])}
 const clr=(x,y,m)=>elBr(x,y,m)<0&&!(x>T.st.x-75&&x<T.st.x+75&&y>T.st.y-130&&y<T.st.y+75);
 V.d.forEach(([x,y,r],i)=>{x+=ox;y+=oy;for(const s of [-1,1]){const a=[x+s*r*.6,y+r*.57],b=[x+s*r*.84,y+r*.42];if(clr(a[0],a[1],0))ELPO.push(a.map(Math.round));if(clr(b[0],b[1],30))T.lamps.push(b.map(Math.round))}});T.p1=ELPO.length;
 const X=[...V.d.flatMap(q=>[ox+q[0]-q[2],ox+q[0]+q[2]]),T.st.x-130,T.st.x+190],Y=[...V.d.flatMap(q=>[oy+q[1]-q[2],oy+q[1]+q[2]]),T.st.y+90];T.bb=[Math.min(...X)-40,Math.min(...Y)-40,Math.max(...X)+40,Math.max(...Y)+40];T.cx=(T.bb[0]+T.bb[2])/2;T.cy=(T.bb[1]+T.bb[3])/2;
 T.inn=[ELD[d0+V.inn[0]][0]+V.inn[1],ELD[d0+V.inn[0]][1]+V.inn[2]];T.stop=[ELD[d0+V.tr[0]][0]+V.tr[1],ELD[d0+V.tr[0]][1]+V.tr[2]];ELTN.push(T);return T}
/* the town whose box, m wider, (x, y) is in, or null (zone units) */
function elTnAt(x,y,m){for(const T of ELTN){const b=T.bb;if(x>b[0]-m&&x<b[2]+m&&y>b[1]-m&&y<b[3]+m)return T}return null}
/* out in the wild (world coordinates): the villages' trunks, posts and stairs are in the way (the first town's: elfBlk) */
function elWildBlk(wx,wy){const x=wx-WO[28][0],y=wy-WO[28][1],T=elTnAt(x,y,0);return !!T&&T.i>0&&elTrunk(x,y)}
/* the stairs near (x, y), zone units: [how far off squared, how far along, which], or null */
function elSt(x,y){let S=null;for(const q of ELSTS)if(!(x<q.x-75||x>q.x+75||y<q.y-138||y>q.y+75)){S=q;break}if(!S)return null;let b=1e9,t=0;
 for(let i=1;i<S.P.length;i++){const p=S.P[i-1],q=S.P[i],ux=q[0]-p[0],uy=q[1]-p[1],l=ux*ux+uy*uy;let k=((x-p[0])*ux+(y-p[1])*uy)/l;k=k<0?0:k>1?1:k;const dx=x-p[0]-ux*k,dy=y-p[1]-uy*k,d=dx*dx+dy*dy;if(d<b){b=d;t=p[2]+(q[2]-p[2])*k}}return [b,t,S]}
const elStH=(t,S)=>{S=S||ELST;return t<20?0:t>S.A?S.h:S.h*(t-20)/(S.A-20)},ELUP=18,ELDN=12; /* ELUP: this far along the stairs you're on them; back below ELDN you're on the ground */
/* the bridge near (x, y): its number, or -1 */
function elBr(x,y,w){for(let i=0;i<ELB.length;i++){const b=ELB[i],dx=x-b.x0,dy=y-b.y0,t=dx*b.ux+dy*b.uy;if(t<-14||t>b.l+14)continue;const d=dx*b.uy-dy*b.ux;if(d<w&&d>-w)return i}return -1}
function elDk(x,y,m){for(let i=0;i<ELD.length;i++){const q=ELD[i],dx=x-q[0],dy=y-q[1],r=q[2]-m;if(dx*dx+dy*dy<r*r)return i}return -1}
function cnFree(x,y){const s=elSt(x,y);if(s&&s[0]<14*14&&s[1]>=ELDN)return true;const k=elDk(x,y,10);if(k<0&&elBr(x,y,ELBW)<0)return false;
 for(const b of ELSOL)if(x>b[0]&&x<b[2]&&y>b[1]&&y<b[3])return false;if(k===6){const dx=x-ELD[6][0],dy=y-ELD[6][1];if(dx*dx+dy*dy<ELRH*ELRH)return false}
 if(k===4)for(const q of PHST){const S=WST[q],dx=x-S.x,dy=y-S.y;if(dx*dx+dy*dy<20*20)return false}
 return !ibBlkW(WO[28][0]+x,WO[28][1]+y,1)}
/* can you step here from (ox, oy), up there: also off the stairs' lowest steps on to the ground. World coordinates, like freeAt */
function elFree(wx,wy,ox,oy){const o=WO[28],x=wx-o[0],y=wy-o[1];if(cnFree(x,y))return true;const s=elSt(ox-o[0],oy-o[1]);return !!s&&s[1]<34&&s[0]<40*40&&freeAt(wx,wy,ox,oy)}
/* the same for finding a way (findWay's 10 px steps), with a little room to spare: a deck's edge and a bridge's meet in a notch you could catch on */
const elWay=(wx,wy,ox,oy)=>elFree(wx,wy,ox,oy)&&elFree((wx+ox)/2,(wy+oy)/2,ox,oy)&&elFree(wx-4,wy,ox,oy)&&elFree(wx+4,wy,ox,oy)&&elFree(wx,wy-4,ox,oy)&&elFree(wx,wy+4,ox,oy);
/* which of the two you're in after a step to (x, y) (z: before it); the first town stands in zone 28, the villages out in the wild (0) */
function elMove(z,x,y){const s=elSt(x,y);if(z===ELZ)return s&&elDk(x,y,10)<0&&(s[1]<ELDN||!cnFree(x,y))?Math.max(0,zAt(WO[28][0]+x,WO[28][1]+y)):ELZ;return s&&s[0]<15*15&&s[1]>=ELUP&&s[1]<70?ELZ:z}
const elLerp=(b,x,y)=>{let t=((x-b.x0)*b.ux+(y-b.y0)*b.uy)/b.l;t=t<0?0:t>1?1:t;return b.h0+(b.h1-b.h0)*t};
function cnH(x,y){const k=elDk(x,y,0);if(k>=0)return ELD[k][3];const b=elBr(x,y,26);if(b>=0)return elLerp(ELB[b],x,y);const s=elSt(x,y);if(s&&s[0]<34*34)return elStH(s[1],s[2]);return ELD[elNr(x,y)][3]}
function elNr(x,y){let b=0,bd=1e9;ELD.forEach((q,i)=>{const dx=x-q[0],dy=y-q[1],d=Math.sqrt(dx*dx+dy*dy)-q[2];if(d<bd){bd=d;b=i}});return b}
/* on the ground: the trunks, the posts and the stairs (but their lowest steps) are in the way (zone units) */
function elTrunk(x,y){const T=elTnAt(x,y,0);if(!T)return false;for(let i=T.t0;i<T.t1;i++){const [a,b]=ELT_[i], dx=x-a,dy=y-b;if(dx*dx+dy*dy<30*30)return true}for(let i=T.p0;i<T.p1;i++){const [a,b]=ELPO[i],dx=x-a,dy=y-b;if(dx*dx+dy*dy<12*12)return true}
 const dx=x-T.st.x,dy=y-T.st.y;if(dx*dx+dy*dy<30*30)return true;const s=elSt(x,y);return !!s&&s[1]>30&&s[1]<s[2].A&&s[0]<17*17}
const elUnder=(x,y,m)=>{const T=elTnAt(x,y,130);if(!T)return false;const S=T.st;return elDk(x,y,-m)>=0||x>S.x-130&&x<S.x+190&&y>S.y-130&&y<S.y+210}; /* (no wild trees there) */
const elUp=p=>!!p&&p.zn===ELZ;
/* the trader's way up, from the ground by town T's stairs to his stop [x, y, up there?] (world coordinates; the trader is show only). He crosses the
   town's first bridge (deck 0 to the deck of his stop) */
function elTrWay(T){T=T||ELTN[0];const o=WO[28],S=T.st,b=ELB[T.i?ELB.findIndex(q=>q.a===T.d0&&q.b===T.d0+T.tr[0]):0],q=T.stop||ELTRS;return [[S.x+75,S.y-8,0]].concat(S.P.map(q=>[q[0],q[1],1]),[[S.x,S.y-160,1],[b.x0,b.y0,1],[b.x1,b.y1,1],[q[0],q[1],1]]).map(q=>[o[0]+q[0],o[1]+q[1],q[2]])}
/* ---------------- how it looks (show only) ----------------
   Everything up there is drawn after the ground and all that stands on it, h pixels higher: atH moves the camera's transform, so models,
   shadows, names and floors all follow. On the stairs' lower half you and the steps are sorted in with the ground instead (ELLOW).
   The floors and bridges are flat pictures and polygons, not models, so turning the camera makes no new pictures of them */
const atH=(h,f)=>{const k=h*CP3*ZM;GT[5]-=k;try{f()}finally{GT[5]+=k}},ELLOW=50,ELSH=95;
/* looking at someone h up: the camera aims at the ground this much further off, in the world's x and y */
function elCam(){if(!elUp(P)){const o=WO[P.zn];return o?hlOff(o[0]+P.x,o[1]+P.y):[0,0]}const k=cnH(P.x,P.y)*CP3/SP3;return [Math.sin(CAMYAW)*k,-Math.cos(CAMYAW)*k]}
let ELQ=null,ELF=[],ELFB=[],ELPS=[0,0],ELFP=[];
const elS=(x,y,h)=>{const s=w2s(WO[28][0]+x,WO[28][1]+y);return [s[0],s[1]-h*CP3*ZM]}; /* (OX3, OY3 aren't in it) */
/* a deck's floor: planks, a paler ring and a star, a gilded edge (drawn once) */
function elFloor(i){if(ELFP[i])return ELFP[i];const r=ELD[i][2],c=ELFP[i]=document.createElement('canvas');c.width=c.height=2*r;const g=c.getContext('2d');let sd=51+i;const R_=()=>(sd=(sd*16807)%2147483647)/2147483647;
 g.beginPath();g.arc(r,r,r,0,7);g.clip();for(let y=0;y<2*r;y+=9){let x=-Math.floor(R_()*50);while(x<2*r){const l=40+Math.floor(R_()*50),v=Math.floor(R_()*16);g.fillStyle='rgb('+(156+v)+','+(124+v)+','+(84+v)+')';g.fillRect(x,y,l,9);g.fillStyle='rgba(50,28,10,.38)';g.fillRect(x,y+8,l,1);g.fillRect(x+l-1,y,1,9);g.fillStyle='rgba(255,240,210,.13)';g.fillRect(x,y,l,1);x+=l}}
 const ring=(q,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(r,r,q,0,7);g.stroke()};ring(r-5,10,'#6a4c2a');ring(r-10.5,1.6,'#d8b860');ring(r-1,2,'#3a2614');
 if(i!==6&&r>=75){const q=Math.min(34,r*.36);ring(q+5,3,'rgba(236,224,190,.7)');g.fillStyle='rgba(236,224,190,.6)';g.beginPath();for(let k=0;k<16;k++){const a=k*Math.PI/8,d=k%2?q*.38:q;g.lineTo(r+Math.sin(a)*d,r-Math.cos(a)*d)}g.fill();g.fillStyle='rgba(60,140,110,.75)';g.beginPath();g.arc(r,r,q*.22,0,7);g.fill()}
 else if(i===6){ring(64,5,'rgba(236,232,224,.8)');for(let k=0;k<24;k++){const a=k*Math.PI/12;g.fillStyle=k%2?'#d8b860':'rgba(236,232,224,.8)';g.beginPath();g.arc(r+Math.cos(a)*100,r+Math.sin(a)*100,k%2?3:4.4,0,7);g.fill()}}
 return c}
/* a smooth fade per deck and bridge while you're on the ground behind it: else the town would hide you */
const elEach=(L,a,b,f)=>{for(let i=a;i<b;i++)f(L[i],i)};
function elFades(T){const up=elUp(P),[sx,sy0]=ELPS,sy=sy0-16*ZM,g=(a,i,t)=>{a[i]=a[i]==null?t:a[i]+(t-a[i])*.16};
 elEach(ELD,T.d0,T.d1,(q,i)=>{const [x,y]=elS(q[0],q[1],q[3]),dx=(sx-x)/(q[2]*ZM+20),dy=(sy-y)/(q[2]*ZM*SP3+(sy<y?70:30)*(i===5||i===6?.6:1)*ZM);g(ELF,i,!up&&dx*dx+dy*dy<1?.22:1)},T);
 elEach(ELB,T.b0,T.b1,(b,i)=>{const [x0,y0]=elS(b.x0,b.y0,b.h0),[x1,y1]=elS(b.x1,b.y1,b.h1),ux=x1-x0,uy=y1-y0,k=cl(((sx-x0)*ux+(sy-y0)*uy)/(ux*ux+uy*uy||1),0,1);g(ELFB,i,!up&&Math.hypot(sx-x0-ux*k,sy-y0-uy*k)<44*ZM?.25:1)})}
/* something tall at (x, y, h), w wide and H high: see-through when it's over you (front: only when it stands in front of you) */
function elCov(x,y,h,w,H,front){const k=GT[5];const [a,b]=elS(x,y,0),[sx,sy]=ELPS,p=WO[P.zn];if(!p)return 1;if(front&&elUp(P)){const o=WO[28],d=GT[1]*(o[0]+x-p[0]-P.x)+GT[3]*(o[1]+y-p[1]-P.y);if(d<=0)return 1}
 return Math.abs(sx-a)<(w+8)*ZM&&sy>b-H*CP3*ZM-6&&sy-34*ZM<b+8*ZM?.28:1} /* (called inside atH: the camera is already h up) */
/* the models */
const ELCN=[['#7a2cff','#9e4cff','#5a1ee0'],['#2a8ae8','#4ab0ff','#1a6ac8'],['#5aa860','#8ac860','#3a8a50'],['#d4dcea','#f0f4fc','#b8c4d8']];
const elLow3=()=>{const F=[].concat(lat3(0,0,0,40,27,12,11,'#5a4230'),lat3(0,12,0,27,20,ELSH-12,11,'#6a5038'));for(let j=0;j<7;j++){const a=j*.9;F.push(...grp3({x:Math.cos(a)*26,z:Math.sin(a)*26,ry:-a,rz:-1},lat3(0,-4,0,9,2,30,5,'#5a4230')))}
  for(let j=0;j<5;j++){const a=j*1.26+.4;F.push(...grp3({ry:a},box3(-1.2,14,20,1.2,ELSH,23,'#4a8a3a')),...grp3({ry:a},sph3(0,30+j*12,23,3,'#5aa848',{n:6,m:4})))}return F},
 elTop3=c=>()=>{const C=ELCN[c],F=lat3(0,0,0,20,13,112,11,'#6a5038');for(let j=0;j<4;j++){const a=j*1.57+.5;F.push(...grp3({y:70+j*6,ry:a,rz:-.95},lat3(0,0,0,5,2,44,5,'#5a4230')))}
  F.push(...sph3(0,128,0,62,C[0],{sy:.6,n:11,m:7}),...sph3(-42,112,18,34,C[1],{sy:.65,n:9,m:5}),...sph3(44,114,-14,36,C[2],{sy:.65,n:9,m:5}),...sph3(8,108,44,30,C[1],{sy:.6,n:9,m:5}));
  for(const [x,y,z] of [[-34,126,34],[36,120,30],[4,150,34],[-58,112,10]])F.push(...sph3(x,y,z,2.2,'#ffffff',{e:1,n:5,m:3}));return F},
 elPost3=()=>[].concat(lat3(0,0,0,9,7,6,8,'#5a4230'),lat3(0,6,0,6,5,90,8,'#7a5c3c'),grp3({y:74,rz:.7},lat3(0,0,0,3,3,26,6,'#6a5038')),grp3({y:74,rz:-.7},lat3(0,0,0,3,3,26,6,'#6a5038'))),
 elStem3=k=>()=>k?[].concat(lat3(0,0,0,24,22,80,11,'#6a5038'),lat3(0,80,0,30,0,26,11,'#3a8a7a'),lat3(0,78,0,31,30,3,11,'#c8a840'),sph3(0,110,0,5,'#d8ffe8',{e:1,n:8,m:6})):[].concat(lat3(0,0,0,30,25,8,11,'#5a4230'),lat3(0,8,0,25,24,ELLOW-8,11,'#6a5038')),
 elHut3=q=>()=>{const V=ELV[q[0]],o={wall:V.wall,beam:'#c8a840',roof:V.roof,door:'#3a6a3a'},F=bld3(110,64,o);return q[5]?[].concat(F,grp3({y:40,k:.62},bld3(110,64,o)),box3(58,0,20,60,66,22,'#c8a840'),box3(60,48,20.5,80,64,21.5,'#2a6a3a'),box3(64,52,20.2,76,60,21.8,'#e8c040')):F};
/* on the ground: the shade under the decks, the trunks, the posts and the foot of the stairs. The first town's from drawHunt (zone 28), a village's
   from elGroundAt (drawWorld3) */
function elGroundAt(px,py){const o=WO[28],T=elTnAt(px-o[0],py-o[1],900);if(!T||!T.i)return;OX3=OY3=0;G3();ctx.translate(o[0],o[1]);elGround(T)}
function elGround(T){T=T||ELTN[0];ctx.fillStyle='rgba(6,24,20,.2)';elEach(ELD,T.d0,T.d1,([x,y,r])=>{ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()});
 ctx.strokeStyle='rgba(6,24,20,.2)';ctx.lineWidth=2*ELBW;ctx.beginPath();elEach(ELB,T.b0,T.b1,b=>{ctx.moveTo(b.x0+b.ux*4,b.y0+b.uy*4);ctx.lineTo(b.x1-b.ux*4,b.y1-b.uy*4)});ctx.stroke();
 if(!V3W)return;const o=WO[28],tr=(x,y,key,mk,H)=>UP3.push({wx:o[0]+x,wy:o[1]+y,f:()=>{OX3=OY3=0;U3(o[0]+x,o[1]+y);if(!elUp(P))tfade(o[0]+x,o[1]+y,H);m3(key,mk,o[0]+x,o[1]+y,CAMYAW,8,false,{st:1});ctx.globalAlpha=1}});
 elEach(ELT_,T.t0,T.t1,([x,y])=>tr(x,y,'eltl',elLow3,40));elEach(ELPO,T.p0,T.p1,([x,y])=>tr(x,y,'elpo',elPost3,40));tr(T.st.x,T.st.y,'elst0',elStem3(0),20);
 if(!rlIn(P))stand3(28,[{k:'sign',x:T.sign[0],y:T.sign[1],lab:T.i?'UP TO THE VILLAGE':'UP TO THE TOWN',sh:4}])}
/* rails: pieces [points [x, y, h], a post at its start, one at its end], all in one go (a rope on posts) */
function elRail(R){if(!R.length)return;S3S();const A_=[],B_=[],Z=ZM;for(const [L,post,end] of R){const p=L.map(([x,y,h])=>{const q=elS(x,y,h);return [q[0],q[1],q[1]-12*CP3*Z]});A_.push(p);if(post)B_.push(p[0]);if(end)B_.push(p[p.length-1])}
 ctx.beginPath();for(const p of A_)p.forEach((q,i)=>i?ctx.lineTo(q[0],q[2]):ctx.moveTo(q[0],q[2]));ctx.strokeStyle='#3a2614';ctx.lineWidth=2.6*Z;ctx.stroke();ctx.strokeStyle='#ead8a4';ctx.lineWidth=1.3*Z;ctx.stroke();
 ctx.fillStyle='#3a2614';for(const b of B_)ctx.fillRect(b[0]-1.5*Z,b[2]-Z,3*Z,b[1]-b[2]+Z);ctx.fillStyle='#c8a050';for(const b of B_)ctx.fillRect(b[0]-.8*Z,b[2]-.4*Z,1.6*Z,b[1]-b[2])}
/* the stairs: each step with its side, and the rail on its outer edge (both edges once it runs straight on to the deck) */
function elSteps(put,S){const n=26,w=16;let ELSP=S.sp;
 if(!ELSP){const at=t=>{let i=1;while(i<S.P.length-1&&S.P[i][2]<t)i++;const p=S.P[i-1],q=S.P[i],l=q[2]-p[2]||1,k=(t-p[2])/l,ux=(q[0]-p[0])/l,uy=(q[1]-p[1])/l;return [p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,-uy,ux]}; /* (-uy, ux): towards the trunk */
  ELSP=S.sp=[];for(let i=0;i<=n;i++){const t=6+(S.L-6)*i/n,q=at(t);ELSP.push({x:q[0],y:q[1],h:Math.max(2,elStH(t,S)),o:[q[0]-q[2]*w,q[1]-q[3]*w],i:[q[0]+q[2]*w,q[1]+q[3]*w]})}}
 const poly=(P_,c)=>{ctx.fillStyle=c;ctx.beginPath();P_.forEach(([x,y],k)=>k?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()};
 for(let i=0;i<n;i++){const a=ELSP[i],b=ELSP[i+1],h=b.h,Q=[a.o,a.i,b.i,b.o];
  put((a.x+b.x)/2,(a.y+b.y)/2-4,h,()=>{S3S();const T=Q.map(([x,y])=>elS(x,y,h)),B_=Q.map(([x,y])=>elS(x,y,h-8));poly(B_,'#4a3420');for(let k=0;k<4;k++){const j=(k+1)%4;poly([T[k],T[j],B_[j],B_[k]],k===3?'#6e5232':'#5c4228')}poly(T,i%2?'#b08c5c':'#a48050');ctx.strokeStyle='rgba(40,24,10,.75)';ctx.lineWidth=1;ctx.stroke()},0);
  const rail=(p,q)=>put((p[0]+q[0])/2,(p[1]+q[1])/2,h,()=>elRail([[[[...p,a.h],[...q,h]],i%2===0]]),0);if(i>3)rail(a.o,b.o);if(a.h>=S.h)rail(a.i,b.i)}}
/* is the deck's edge at this spot open, for a bridge or the stairs */
const elGap=(x,y)=>{if(elBr(x,y,ELBW+3)>=0)return true;const s=elSt(x,y);return !!s&&s[0]<17*17&&s[1]>s[2].A};
/* gather everything up there: UP3 gets what stands low on the stairs, ELQ the rest */
let ELT1=null; /* the town being drawn */
function elCollect(px,py){ELQ=null;const o=WO[28],T=ELT1=elTnAt(px-o[0],py-o[1],860);if(!T)return;const T0=!T.i,RL=rlIn(P),keep=UP3,dz=DZ,up=elUp(P),Q=ELQ=[];OX3=OY3=0;
 {const q=WO[P.zn]||[0,0],h=up?cnH(P.x,P.y):0,s=w2s(q[0]+P.x,q[1]+P.y);ELPS=[s[0],s[1]-h*CP3*ZM]}elFades(T);
 const on=(x,y,h,m)=>{const [a,b]=elS(x,y,h);return a>-VX-m*ZM&&a<VWD()-VX+m*ZM&&b>-m*ZM&&b<H+m*ZM*1.4},put=(x,y,h,f,g,m)=>on(x,y,h,m||40)&&(h<ELLOW?keep:Q).push({wx:o[0]+x,wy:o[1]+y,f:g?()=>atH(h,f):()=>{OX3=OY3=0;f();ctx.globalAlpha=1}});
 UP3=[];DZ=ELZ;try{
  if(!RL){const nr=up?near():null,all=[];for(const n of NPCS)if(n.z===ELZ&&elTnAt(n.x,n.y,60)===T)all.push({y:n.y,f:()=>drawNpc(n,n===nr)});
   for(const p of ONLINE?PL:[P])if(p&&p.zn===ELZ&&elTnAt(p.x,p.y,60)===T&&(p===P||inTown(p))){all.push({y:p.y,f:()=>drawPlayer(p,true)});petFollow(p,all)}all.sort((a,b)=>a.y-b.y).forEach(q=>q.f());{const w=NPCS.find(n=>n.id==='wt');if(w&&w.tz===ELZ&&elTnAt(w.x,w.y,60)===T)UP3.push({wx:w.wx,wy:w.wy+2,f:()=>{OX3=OY3=0;const d=DZ;DZ=0;npc3({...w,x:w.wx,y:w.wy},w===nr);DZ=d}})} /* Corwin, when he's up here */
   if(T.i)elFolk(T);lootW(ELZ,o);graveW(ELZ,o);if(T0){phWorld();smltDraw(px,py,1);dgDoorSign(ELZ)}if(up)huntFx()}
  innDraw(px,py,1);const np=UP3.length;if(T0)fireW(ELZ,...RCAMP[ELZ].f,1.2);ibDrawAll(px,py,1);
  stand3(ELZ,T.lamps.map(([x,y])=>({k:'elfl',x,y,sh:5,fx:(a,b)=>litW(a,b,34,80,'200,255,200')})));
  UP3.forEach((u,i)=>{const x=u.wx-o[0],y=u.wy-o[1],h=cnH(x,y),k=elNr(x,y),f=u.f,me=i<np;(h<ELLOW?keep:Q).push({wx:u.wx,wy:u.wy,f:()=>{const a=h<ELLOW?1:ELF[k];if(me&&a<.6)return;ELA=a;ctx.globalAlpha=a;try{atH(h,f)}finally{ELA=1;ctx.globalAlpha=1}}})}) /* people, and the words, aren't drawn on a faded deck */
 }finally{UP3=keep;DZ=dz;OX3=OY3=0}
 elSteps(put,T.st);
 const st=(x,y,h,key,mk,w,H,fr,op,k)=>put(x,y,h,()=>{OX3=OY3=0;const X=o[0]+x,Y=o[1]+y;U3(X,Y);ctx.globalAlpha=Math.min(elCov(x,y,h,w,H,fr),k==null?1:ELF[k]);m3(key,mk,X,Y,CAMYAW,8,false,Object.assign({st:1},op));ctx.globalAlpha=1},1,H);
 elEach(ELT_,T.t0,T.t1,([x,y],i)=>{const c=i%4;st(x,y,ELSH,'eltt'+c,elTop3(c),66,170)});st(T.st.x,T.st.y,ELLOW,'elst1',elStem3(1),26,100,1);
 for(const q of T.huts)st(q[2],q[3],ELD[q[1]][3],'elhu'+q[0]+(q[5]?'h':''),elHut3(q),60*q[4],90*q[4],1,{sc:q[4]},q[1]);
 if(T0){const T=SPG;st(T.sx,T.sy,ELD[6][3],'sptop',spTop3,36,128,1,null,6);put(T.sx,T.sy+1,ELD[6][3],()=>{OX3=OY3=0;const X=o[0]+T.sx,Y=o[1]+T.sy;U1(X,Y);tx(SPN.toUpperCase(),X,Y-146*ZM*CP3,'#f8e0a0',13,'center')},1,160)}
 /* the rails: the far side's go under everybody (in elPaint); the near side's, which nobody can stand in front of, a few pieces at a time at the depth of their front end (a tree outside may still stand before them). Where they go is worked out once per town (T.rl) */
 let ELRL=T.rl;if(!ELRL){ELRL=T.rl=[];elEach(ELD,T.d0,T.d1,([x,y,r,h],i)=>{const n=Math.round(r/7)*2,q=r-3,p=k=>{const a=k*Math.PI*2/n;return [x+Math.cos(a)*q,y+Math.sin(a)*q,h]},R=[];
   for(let k=0;k<n;k+=2){const L=[p(k),p(k+1),p(k+2)];if(!L.some(q=>elGap(q[0],q[1])))R.push({s:[L,true,elGap(...p(k+3))||elGap(...p(k+4))],nx:L[1][0]-x,ny:L[1][1]-y})}ELRL.push({R,d:i})});
  elEach(ELB,T.b0,T.b1,(b,i)=>{const n=Math.max(2,Math.round(b.l/26)),R=[];for(const sd of [-1,1])for(let k=0;k<n;k++){const P_=t=>{const s=b.l*t;return [b.x0+b.ux*s-b.uy*sd*(ELBW+2),b.y0+b.uy*s+b.ux*sd*(ELBW+2),b.h0+(b.h1-b.h0)*t]};R.push({s:[[P_(k/n),P_((k+1)/n)],true,k===n-1],nx:-b.uy*sd,ny:b.ux*sd})}ELRL.push({R,b:i})})}
 Q.far=[];for(const g of ELRL){const F=[],al=()=>g.b==null?ELF[g.d]:ELFB[g.b];let N=[],dp=-1e9,m=null;const out=()=>{if(m){const n=N;put(m[0],m[1]+1,m[2],()=>{ctx.globalAlpha=al();elRail(n)},0)}N=[];dp=-1e9;m=null};
  g.R.forEach((e,k)=>{const p=e.s[0][1];if(on(p[0],p[1],p[2],40)){if(GT[1]*e.nx+GT[3]*e.ny<0)F.push(e.s);else{N.push(e.s);const d=GT[1]*p[0]+GT[3]*p[1];if(d>dp){dp=d;m=p}}}if(k%4===3)out()});out();if(F.length)Q.far.push(()=>{ctx.globalAlpha=al();elRail(F)})}}
/* draw it: the floors and bridges, then everything on them */
function elPaint(px,py){if(!ELQ)return;const o=WO[28],Q=ELQ,T=ELT1;ELQ=null;OX3=OY3=0;S3S();
 if(elUp(P)){const k=Math.min(1,cnH(P.x,P.y)/90);ctx.fillStyle='rgba(8,34,44,'+(.24*k)+')';ctx.fillRect(-VX,0,VWD(),H)} /* the ground is a long way down */
 const fill=(L,c,d)=>{ctx.fillStyle=c;ctx.beginPath();for(const P_ of L){P_.forEach(([x,y],k)=>k?ctx.lineTo(x,y+d):ctx.moveTo(x,y+d));ctx.closePath()}ctx.fill()};
 elEach(ELB,T.b0,T.b1,(b,i)=>{ctx.globalAlpha=ELFB[i];const n=Math.round(b.l/6),w=ELBW+2,C=[[],[]],E_=t=>{const s=b.l*t,h=b.h0+(b.h1-b.h0)*t;return [elS(b.x0+b.ux*s-b.uy*w,b.y0+b.uy*s+b.ux*w,h),elS(b.x0+b.ux*s+b.uy*w,b.y0+b.uy*s-b.ux*w,h)]};
  for(let k=0;k<n;k++){const A_=E_(k/n),B_=E_((k+.9)/n);C[k%2].push([A_[0],A_[1],B_[1],B_[0]])}fill(C[0].concat(C[1]),'#3a2614',3.4*ZM);fill(C[0],'#b08c5c',0);fill(C[1],'#9c7a4c',0)});
 elEach(ELD,T.d0,T.d1,([x,y,r,h],i)=>{ctx.globalAlpha=ELF[i];S3S();const [sx,sy]=elS(x,y,h),rx=r*ZM,ry=r*ZM*SP3,th=9*ZM,e=(d,k,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(sx,sy+d,rx*k,ry*k,0,0,7);ctx.fill()};
  if(ELF[i]>.9){e(th*2.4,.82,'#2e2014');ctx.fillStyle='#2a1a0e';ctx.beginPath();ctx.ellipse(sx,sy+th+1.5,rx+1.5,ry+1.5,0,0,7);ctx.fill();e(th,1,'#5c4228');ctx.fillRect(sx-rx,sy,2*rx,th);e(th*.45,1,'#7a5a36')}
  atH(h,()=>{G3();ctx.drawImage(elFloor(i),o[0]+x-r,o[1]+y-r)})});
 ctx.globalAlpha=1;ibFloors(px,py,1);OX3=OY3=0;for(const f of Q.far)f();ctx.globalAlpha=1;
 for(const u of Q)u.dp=GT[1]*u.wx+GT[3]*u.wy;Q.sort((a,b)=>a.dp-b.dp);for(const u of Q)u.f();ctx.globalAlpha=1;OX3=OY3=0}
/* a village's elves (show only, like stlFolk): strolling on their deck, resting, and crossing the bridges to the next one */
function elFolk(T){if(RLD||!V3W)return;const o=WO[28],now=performance.now()/1000;
 const spot=d=>{const q=ELD[d];for(let k=0;k<24;k++){const a=Math.random()*6.283,r=Math.random()*(q[2]-24),x=q[0]+Math.cos(a)*r,y=q[1]+Math.sin(a)*r;if(cnFree(x,y)&&cnFree(x,y+10)&&cnFree(x-8,y)&&cnFree(x+8,y)&&!ibAtW(o[0]+x,o[1]+y,1))return [x,y]}return [q[0],q[1]+q[2]*.5]};
 if(!T.F)T.F=[...Array(6)].map((_,i)=>{const d=T.d0+i%(T.d1-T.d0),[x,y]=spot(d);return {i,d,x,y,sp:folkSpec('elves',stlHash(T.n)+i),w:Math.random()*4,wk:0,a:Math.PI/2,L:[]}}),T.ft=now;
 const dt=Math.min(.1,now-T.ft);T.ft=now;
 for(const f of T.F){let mv=false;if(f.w>0)f.w-=dt;else if(!f.L.length){const bs=[];elEach(ELB,T.b0,T.b1,b=>{if(b.a===f.d||b.b===f.d)bs.push(b)});
   if(Math.random()<.35&&bs.length){const b=bs[Math.floor(Math.random()*bs.length)],fw=b.a===f.d,A_=[b.x0-b.ux*8,b.y0-b.uy*8],B_=[b.x1+b.ux*8,b.y1+b.uy*8];f.d=fw?b.b:b.a;f.L=[fw?A_:B_,fw?B_:A_,spot(f.d)]}else f.L=[spot(f.d)]}
  else{const [tx_,ty]=f.L[0],dx=tx_-f.x,dy=ty-f.y,l=Math.hypot(dx,dy);if(l<3){f.L.shift();if(!f.L.length)f.w=2+Math.random()*7}
   else{const st=Math.min(l,38*dt);let nx=f.x+dx/l*st,ny=f.y+dy/l*st;if(!cnFree(nx,ny)){/* round a hut or the inn: slide along it */const s=f.i%2?1:-1;nx=f.x-dy/l*st*s;ny=f.y+dx/l*st*s}if(cnFree(nx,ny)){f.a=Math.atan2(ny-f.y,nx-f.x);f.x=nx;f.y=ny;f.wk+=st*.18;mv=true;f.s=0}if(!mv||(f.t=(f.t||0)+dt)>25){f.t=0;f.L=[];f.w=1;const k=elDk(f.x,f.y,10);if(k>=0)f.d=k}if(!f.L.length&&elDk(f.x,f.y,10)<0){[f.x,f.y]=spot(f.d)}}}
  const x=f.x,y=f.y,K='folk:elves:'+stlHash(T.n)+':'+f.i,fr=fr3(mv,f.wk);UP3.push({wx:o[0]+x,wy:o[1]+y,f:()=>{OX3=o[0];OY3=o[1];U3(x,y);sh3(x,y,8);m3(K,po=>hum3(f.sp,po),x,y,yaw3(Math.cos(f.a),Math.sin(f.a)),fr,false)}})}}
/* the words on the screen when you're up there */
function elHud(){const n=near(),d=dgDoor(),I=innNear(),s=nearStation(),T=elTnAt(P.x,P.y,60)||ELTN[0];tx(T.n.toUpperCase(),W/2,20,'#f8e0a0',14,'center');if(s)return;
 tx(d?'[E] '+d.door.toLowerCase():I?'[E] talk to the innkeeper':n?(n.id==='lc'?'[E] open the bank chest':'[E] talk to '+n.n):T.i?'No monster can reach you up here.  ·  The stairs down are by the fountain':P.y<900?'The Silverbough Spire. Keeper Caelith opens its door.':'No monster can reach you up here.  ·  The spire: over the north bridge.  ·  The stairs down: south-west',W/2,H-16,n||d||I?'#ffe890':'#c8e0b8',12,'center')}
