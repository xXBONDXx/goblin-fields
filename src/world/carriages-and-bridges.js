/* the carriages and boats: stand by one and press E; pick where to go; the fare comes off your bank */
const vNear=()=>{if(!P||rlIn(P)||elUp(P)||state!=='town'||!WO[P.zn])return null;const x=WO[P.zn][0]+P.x,y=WO[P.zn][1]+P.y;for(const v of VSTOP)if(Math.abs(v.wx-x)<60&&Math.abs(v.wy-y)<60)return v;return null};
const vFare=(a,b)=>{const d=Math.hypot(a.wx-b.wx,a.wy-b.wy);return a.kind==='cart'?Math.round(30+d/120):Math.round(60+d/100)};
/* carriages can't cross the sea (it2, 2026-12-15): they only go to stops on the same land. vLand(v) = which land a stop is on, found once by
   spreading over the map's squares from each stop (a river is no barrier, the sea and the lakes are) */
let VLND=null;
function vLand(v){if(!VLND){VLND=new Map();const N=WGW*WGH,id=new Int16Array(N).fill(-1),wet=new Uint8Array(N);for(let j=0,s=0;j<WGH;j++)for(let i=0;i<WGW;i++,s++){const k=WKIND[gK(WGX0+(i+.5)*WCELL,WGY0+(j+.5)*WCELL)];wet[s]=k==='sea'||k==='lake'?1:0}
  for(const b of BRG)for(let t=0;t<=20;t++){const i=Math.floor((b[3]+(b[5]-b[3])*t/20-WGX0)/WCELL),j=Math.floor((b[4]+(b[6]-b[4])*t/20-WGY0)/WCELL);if(i>=0&&j>=0&&i<WGW&&j<WGH)wet[j*WGW+i]=0}
  VSTOP.forEach((q,n)=>{const ci=Math.floor((q.wx-WGX0)/WCELL),cj=Math.floor((q.wy-WGY0)/WCELL);let s=-1,bd=1e9;for(let b=-8;b<=8;b++)for(let a=-8;a<=8;a++){const i=ci+a,j=cj+b,d=a*a+b*b;if(i>=0&&j>=0&&i<WGW&&j<WGH&&d<bd&&!wet[j*WGW+i]){bd=d;s=j*WGW+i}}
   if(s<0){VLND.set(q,-1-n);return}if(id[s]<0){id[s]=n;const Q=[s];while(Q.length){const u=Q.pop(),i=u%WGW;for(const w of [i?u-1:-1,i<WGW-1?u+1:-1,u-WGW,u+WGW])if(w>=0&&w<N&&!wet[w]&&id[w]<0){id[w]=n;Q.push(w)}}}VLND.set(q,id[s])})}return VLND.get(v)}
const vTo=v=>VSTOP.filter(q=>q.kind===v.kind&&q.n!==v.n&&(v.kind!=='cart'||vLand(q)===vLand(v)));
function vMenu(v){const L=vTo(v).map(q=>[q,vFare(v,q)]).sort((a,b)=>a[1]-b[1]).map(([q,f])=>[q.n+': '+f.toLocaleString()+' coins',()=>vGo(v,q,f)]);
 if(!L.length)return note('Nowhere to go from here yet.',2);openMenu(v.kind==='cart'?'Take the carriage to':'Sail to',L.concat([['Cancel',()=>{}]]))}
function vGo(a,b,f){if(!vTo(a).includes(b))return note('The carriage can\'t cross the sea. Take a boat from a port.',3);if(vNear()!==a)return note('Stand by the '+(a.kind==='cart'?'carriage':'boat')+' first.',2);if(performance.now()-TPHIT<8000)return note('You are in a fight! Get away from the monsters first.',2);
 if(G.bank<f)return note('The fare is '+f.toLocaleString()+' coins. You have '+G.bank.toLocaleString()+'.',3);G.bank-=f;sfx('coin');MNP=CHP=null;
 if(ONLINE){toTown();order({k:'tp',v:b.id});save();return}const o=WO[0];state='town';P.zn=0;P.x=b.wx-o[0];P.y=b.wy-o[1];CX=CY=0;GOTO=null;save();note((a.kind==='cart'?'The carriage rattles along the road to ':'You sail to ')+b.n+'.',3)}
/* a bridge wherever a road crosses a river (+ - * / only) */
/* a bridge wherever a road crosses a stretch of water shorter than 1,400 px (a river; not the sea): [x, y, r] (+ - * / only) */
for(const R_ of WROADS){if(R_.gone)continue;let run=null;const L=R_.L; /* (it2, 2026-12-17: a road taken away takes its bridges with it) */for(let i=1;i<L.length;i++){const [ax,ay]=L[i-1],[bx,by]=L[i],n=Math.max(1,Math.ceil(Math.sqrt((bx-ax)*(bx-ax)+(by-ay)*(by-ay))/16));
 for(let k=(i>1?1:0);k<=n;k++){const x=ax+(bx-ax)*k/n,y=ay+(by-ay)*k/n,w=gSm(x,y,1)>.45;if(w){if(!run)run=[x,y,x,y,0];run[2]=x;run[3]=y;run[4]+=16}else if(run){if(run[4]<1400)BRG.push([Math.round((run[0]+run[2])/2),Math.round((run[1]+run[3])/2),Math.round(run[4]/2+70),run[0],run[1],run[2],run[3],R_.pave||R_.ruin?1:0]);run=null}}}}
/* the bridges in 3D (it2, 2026-12-14: "bridges modelled, some wood some stone, they shouldn't be flat"). Each BRG is [x, y, r, ax, ay, bx, by]:
   its middle, the radius walking uses, and the ends of the water it crosses. The deck rises in a gentle arch from the road at each end; you
   are drawn standing on it (brLift, for show only: walking is unchanged). Stone arches on the long crossings, wooden ones on the short (brStone) */
const BRX=40,BRHW=40; /* how far past the water each end reaches; half the deck's width */
const brStone=b=>b[7]===1; /* it2 (2026-12-17): stone under a paved (or ruined) road, wood under a dirt path */
const brH=b=>brStone(b)?22:8; /* the arch's height in the middle */
function brGeo(b){const dx=b[5]-b[3],dy=b[6]-b[4],d=Math.sqrt(dx*dx+dy*dy)||1,ux=dx/d,uy=dy/d;return {ux,uy,L:d+BRX*2,cx:(b[3]+b[5])/2,cy:(b[4]+b[6])/2}}
const brHt=(H,L,z)=>{const t=z/L*2;return t<=-1||t>=1?0:H*(1-t*t)}; /* z from the middle */
function brLift(x,y){for(const b of BRG){const dx=x-b[0],dy=y-b[1];if(dx*dx+dy*dy>b[2]*b[2]+4e4)continue;const g=brGeo(b),ax=x-g.cx,ay=y-g.cy,z=ax*g.ux+ay*g.uy,s=-ax*g.uy+ay*g.ux;
 if(Math.abs(s)<BRHW+4&&Math.abs(z)<g.L/2)return brHt(brH(b),g.L,z)}return 0}
function brWood(L,H){const F=[],a=q=>{for(const f of q)F.push(f)},h=z=>brHt(H,L,z),w=BRHW,P=['#8a6a3a','#7a5a30','#94743f'],dk='#4a3018',rl='#6a4a28';
 for(let z=-L/2,i=0;z<L/2;z+=6,i++){const m=z+3,y=h(m);a(box3(-w,y-1.6,z+.3,w,y,z+5.8,P[i%3]))} /* planks across */
 for(let z=-L/2;z<L/2;z+=12){const y0=h(z),y1=h(z+12),y=Math.min(y0,y1);for(const x of[-w+2,w-2])a(box3(x-2,y-4.5,z,x+2,y-1.4,z+12.2,dk))} /* the beams under the planks */
 const posts=[];for(let z=-L/2+4;z<=L/2-3;z+=26)posts.push(z);posts.push(L/2-4);
 for(const z of posts)for(const x of[-w+1.5,w-1.5])a(box3(x-1.4,h(z)-1,z-1.4,x+1.4,h(z)+12,z+1.4,dk)); /* rail posts */
 for(let z=-L/2+4;z<L/2-4;z+=8){const z1=Math.min(z+8,L/2-4),y=(h(z)+h(z1))/2;for(const x of[-w+1.5,w-1.5]){a(box3(x-.9,y+10,z,x+.9,y+11.8,z1,rl));a(box3(x-.6,y+5,z,x+.6,y+6.2,z1,rl))}} /* top and middle rails */
 for(let z=-L/2+BRX+10;z<L/2-BRX-6;z+=56){const y=h(z);for(const x of[-w+4,w-4])a(lat3(x,-4,z,2.2,2.2,y+2,6,dk));a(box3(-w+3,y-7,z-1.3,w-3,y-4.5,z+1.3,dk))} /* pilings in the water, a cross beam on each pair */
 return F}
function brStoneM(L,H,n){const F=[],a=q=>{for(const f of q)F.push(f)},h=z=>brHt(H,L,z),w=BRHW,st='#8e8a80',s2='#a29e92',s3='#7a766c',cob=['#9a958a','#8a857a','#a49f94'],dark='#1c1a18';
 for(let z=-L/2,i=0;z<L/2;z+=8,i++){const y=h(z+4);a(box3(-w+4,y-2,z,w-4,y,z+8.2,cob[i%3]))} /* the cobbled road over it */
 for(let z=-L/2,i=0;z<L/2;z+=8,i++){const y=h(z+4);for(const d of[-1,1]){a(box3(d>0?w-4:-w,y-2,z,d>0?w:-w+4,y+7,z+8.2,i%2?st:s3));a(box3(d>0?w-4.6:-w-.6,y+7,z,d>0?w+.6:-w+4.6,y+8.4,z+8.2,s2))}} /* parapets with a capstone */
 /* the side walls down to the water, in strips, with an arch through them for each span: a curve of lighter stones round it and the dark
    under the bridge behind */
 const span=L-BRX*2,aw=span/n,AR=[];for(let k=0;k<n;k++){const c=-span/2+aw*(k+.5);AR.push([c,aw*.4,Math.max(5,H-7)])}
 const arcY=z=>{for(const [c,r,t] of AR){const q=(z-c)/r;if(q>-1&&q<1)return -3+(t+3)*Math.sqrt(1-q*q)}return null};
 for(let z=-L/2;z<L/2;z+=4){const m=z+2,y=h(m)-1.5,ay=arcY(m);if(y<=-2.5)continue;for(const d of[-1,1]){const xo=d*w,xi=xo-d*4,X=(p,q)=>[Math.min(p,q),Math.max(p,q)],[x0,x1]=X(xo,xi);
  if(ay==null){a(box3(x0,-3,z,x1,y,z+4.1,st));continue}
  if(y>ay+2.2)a(box3(x0,ay+2.2,z,x1,y,z+4.1,st));const [r0,r1]=X(xo,xo+d*.7);a(box3(r0,ay,z,r1,Math.min(y,ay+2.2),z+4.1,(Math.floor(z/4)&1)?s2:'#b4b0a4')); /* the arch stones */
  const [q0,q1]=X(xi,xi-d*3);a(box3(q0,-3,z,q1,ay,z+4.1,dark))}} /* the dark under the arch */
 for(const [c,r] of AR.slice(1).map((q,k)=>[(AR[k][0]+q[0])/2,0]))for(const d of[-1,1]){const xo=d*w;a(box3(d>0?xo:xo-3,-3,c-4,d>0?xo+3:xo,Math.max(2,arcY(c-AR[0][1]*.9)||4),c+4,s3))} /* cutwaters between the arches */
 for(const z of[-L/2+2,L/2-2])for(const x of[-w+2,w-2])a(box3(x-2.6,0,z-2.6,x+2.6,12,z+2.6,s3),box3(x-3,12,z-3,x+3,13.4,z+3,s2)); /* end pillars */
 return F}
const BR3={};
function brDraw(px,py){if(!BRG.length)return;BRG.forEach((b,i)=>{if(Math.abs(b[0]-px)>1100*VFR+b[2]||Math.abs(b[1]-py)>900*VFR+b[2])return;const g=brGeo(b),sk=brStone(b),H=brH(b),
  ang=Math.atan2(g.ux,g.uy);let wx=0,wy=0,dm=1e18;
  for(const a of[-1,1])for(const c of[-1,1]){const x=g.cx+a*g.ux*g.L/2-c*g.uy*BRHW,y=g.cy+a*g.uy*g.L/2+c*g.ux*BRHW,d=GT[1]*x+GT[3]*y;if(d<dm){dm=d;wx=x;wy=y}} /* sorted at its farthest corner, so whoever walks on it is drawn on top */
  UP3.push({wx,wy,f:()=>{OX3=OY3=0;U3(g.cx,g.cy);m3('brg'+i,()=>grp3({ry:ang},sk?brStoneM(g.L,H,Math.max(1,Math.round((g.L-BRX*2)/90))):brWood(g.L,H)),g.cx,g.cy,CAMYAW,8,false,{st:1})}})})}
/* it2 (2026-12-16): roads speed you up; paved ones more than dirt. Paved: the city's streets, and roads marked pave. Part of the online world: + - * / and sqrt only (polyD) */
const PAVEX=1.3;
function roadMul(x,y){let b=1e9,pv=false;for(const R_ of WROADS)if(!R_.gone&&x>R_.x0&&x<R_.x1&&y>R_.y0&&y<R_.y1){const d=polyD(x,y,R_.L);if(d<26&&R_.pave)pv=true;if(d<b)b=d}
 if(pv||inCity(x,y)&&(b<26||cstrD(x,y)<30))return PAVEX;return b<26?ROADX:brushMul(x,y)}
/* slower through forest and brush (bond, it2, 2026-12-22, item 21 of the #suggestions list: "player should move slower through forest and brush to
   push them onto the trails"): BSLX off the roads on wooded land (BRK) out in the wild, not in a town, camp or hunting area. Part of the online world */
const BSLX=.8,BRK=new Set(['forest','pine','elder','grove'].map(k=>WKIND.indexOf(k)));
function brushMul(x,y){return BRK.has(gK(x,y))&&zAt(x,y)<0&&!safeW(x,y)?BSLX:1}
let BRN=0;
function brushNote(){if(state!=='town'||!P||P.zn===ELZ||rlIn(P)||!WO[P.zn])return;const t=performance.now()/1000;if(t<BRN)return;const o=WO[P.zn];
 if(P.mv&&roadMul(o[0]+P.x,o[1]+P.y)<1){BRN=t+600;note('The undergrowth slows you down. The roads are quicker.',2.5)}}
function roadD(x,y){let b=1e9;for(const R_ of WROADS)if(!(RDOLD&&R_.nw)&&x>R_.x0&&x<R_.x1&&y>R_.y0&&y<R_.y1){const d=polyD(x,y,R_.L);if(d<b)b=d}return b}
/* the roads you can see and walk faster on (it2, 2026-12-17: the ones taken away still lay out the towns, through roadD) */
function roadV(x,y){let b=1e9;for(const R_ of WROADS)if(!R_.gone&&x>R_.x0&&x<R_.x1&&y>R_.y0&&y<R_.y1){const d=polyD(x,y,R_.L);if(d<b)b=d}return b}
