/* ===== the wandering trader ===== (it2, 2026-12-11)
   Corwin (npcs/wandering-trader.js, id wt) walks the roads between the towns and the castle in TRSTOP order and back to the first,
   TRSTAY s at each. **Add every new town or castle to TRSTOP** (it2: "update him when we add new areas").
   Where he is comes from the clock (Date.now), so every player sees him in the same place; nothing about him is in the online world.
   At each stop he has WTN items picked at random (seeded by the visit) from every shop's stock, at TRUP x the shop price; each can be
   bought once a visit (G.trb). He buys anything with a price: uniques (UNQ) at their full value, the rest at the usual 1/3; wallet 250k */
/* it2 (2026-12-13): every new village, fort and outpost is a stop too (2026-12-18: on the main continent only, in the order that's shortest by road) */
const TRNEW=n=>{const S=STL.find(q=>q.n===n);if(!S)return null;if(S.rm)return [n,0,S.m[0]+60,S.m[1]+85];if(S.tree)return [n,ELZ,...S.tree.stop,S.tree.i];const o=WO[0],c=[[60,90],[-60,90],[90,-60],[-90,-60],[0,120]].find(([dx,dy])=>!wildBlk(S.x+dx,S.y+dy)&&!wildBlk(S.x+dx,S.y+dy+20))||[0,120];return [n,0,S.x+c[0]-o[0],S.y+c[1]-o[1]]};
const TRSTOP=[ /* it2 (2026-12-18): the shortest loop along the roads, mainland only (Riversend Village and Emerald Watch are across the water: skipped) */
 ['the town square',0,490,380],TRNEW('Crossway'),TRNEW('Snowhollow Camp'),TRNEW('Gullhaven'),TRNEW('Northwatch Fort'),TRNEW('Pinebrook Village'),TRNEW('Starfall Cove'),TRNEW('Redmesa'),
 TRNEW('Southshore Village'),TRNEW('Emberwatch Fort'),TRNEW('Fernford'),TRNEW('Stonefield Fort'),TRNEW('Mosswater Village'),['the elven town',ELZ,...ELTRS],['Dawnwatch Keep',33,640,560]].filter(Boolean),TRSTAY=600,TRSPD=70,WTN=20,TRUP=1.1,TRG=40;
let TRP=null,TRA=null,WTK=null; /* a stop in ELZ is up in the elven trees: he walks the ground to the stairs, then elTrWay */
const wtW=i=>{const q=TRSTOP[i],o=WO[q[1]];return [o[0]+q[2],o[1]+q[3]]};
/* a walk from a to b on a TRG grid: roads cost 1, elsewhere 3; each step checked every 10 px. Then pulled straight where it can be */
function trPath(a,b){const TRG=Math.max(40,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/600)),pad=900,x0=Math.min(a[0],b[0])-pad,y0=Math.min(a[1],b[1])-pad,nx=Math.ceil((Math.max(a[0],b[0])+pad-x0)/TRG)+1,ny=Math.ceil((Math.max(a[1],b[1])+pad-y0)/TRG)+1;
 const N=nx*ny,cx=i=>x0+(i%nx)*TRG,cy=i=>y0+Math.floor(i/nx)*TRG,fr=new Int8Array(N),cs=new Float32Array(N);
 const ok=i=>{if(!fr[i]){const x=cx(i),y=cy(i);fr[i]=freeAt(x,y)?1:2;if(fr[i]===1){const z=zAt(x,y);cs[i]=roadD(x,y)<45||cstrD(x,y)<30||(z>=0&&onRoad(z,x-WO[z][0],y-WO[z][1]))?1:3}}return fr[i]===1};
 const seg=(ax,ay,bx,by)=>{const d=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(d/10));for(let k=1;k<=n;k++)if(!freeAt(ax+(bx-ax)*k/n,ay+(by-ay)*k/n))return false;return true};
 const at=(x,y)=>{let bi=-1,bd=1e9;const gx=Math.round((x-x0)/TRG),gy=Math.round((y-y0)/TRG);for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const q=(gy+j)*nx+gx+i;if(gx+i<0||gx+i>=nx||gy+j<0||gy+j>=ny||!ok(q))continue;const d=Math.hypot(cx(q)-x,cy(q)-y);if(d<bd){bd=d;bi=q}}return bi};
 const s0=at(a[0],a[1]),s1=at(b[0],b[1]);if(s0<0||s1<0)return [a,b];
 const g=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),H=[];g[s0]=0;
 const push=(f,i)=>{H.push([f,i]);let k=H.length-1;while(k){const p=(k-1)>>1;if(H[p][0]<=H[k][0])break;[H[p],H[k]]=[H[k],H[p]];k=p}};
 const pop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let k=0;for(;;){const a_=2*k+1,b_=a_+1;let m=k;if(a_<H.length&&H[a_][0]<H[m][0])m=a_;if(b_<H.length&&H[b_][0]<H[m][0])m=b_;if(m===k)break;[H[m],H[k]]=[H[k],H[m]];k=m}}return t};
 const hh=i=>Math.hypot(cx(i)-cx(s1),cy(i)-cy(s1))/TRG;push(hh(s0),s0);const done=new Uint8Array(N);
 while(H.length){const [,i]=pop();if(done[i])continue;done[i]=1;if(i===s1)break;const ix=i%nx,iy=Math.floor(i/nx);
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const jx=ix+dx,jy=iy+dy;if(jx<0||jx>=nx||jy<0||jy>=ny)continue;const j=jy*nx+jx;if(done[j]||!ok(j)||!seg(cx(i),cy(i),cx(j),cy(j)))continue;
   const c=g[i]+(dx&&dy?1.414:1)*(cs[i]+cs[j])/2;if(c<g[j]){g[j]=c;from[j]=i;push(c+hh(j),j)}}}
 if(from[s1]<0&&s1!==s0)return [a,b];const L=[];for(let i=s1;i>=0;i=from[i])L.push([cx(i),cy(i)]);L.reverse();L.unshift(a);L.push(b);
 const out=[L[0]];let i=0;while(i<L.length-1){let j=i+1;while(j+1<L.length&&Math.hypot(L[j+1][0]-L[i][0],L[j+1][1]-L[i][1])<320&&seg(L[i][0],L[i][1],L[j+1][0],L[j+1][1]))j++;out.push(L[j]);i=j}return out}
/* the new world is big: far stops are joined along the roads (a graph of the roads' points, joined where roads meet); the grid walk only for the ends */
let TRGR=null;const TLK=new Set();
function trGraph(){if(TRGR)return TRGR;const RS=WROADS.filter(r=>!r.gone); /* only the roads that are there (it2, 2026-12-18) */const N=[],E=[],H=new Map(),key=(x,y)=>Math.floor(x/60)*65536+Math.floor(y/60);
 const node=(x,y)=>{N.push([x,y]);E.push([]);const i=N.length-1,k=key(x,y);if(!H.has(k))H.set(k,[]);H.get(k).push(i);return i},link=(a,b)=>{const d=Math.hypot(N[a][0]-N[b][0],N[a][1]-N[b][1]);E[a].push([b,d]);E[b].push([a,d])};
 for(const R_ of RS){const L=R_.L;let prev=-1;for(let k=0;k+1<L.length||k===L.length-1;k++){const [ax,ay]=L[k];if(k===L.length-1){const i=node(ax,ay);if(prev>=0)link(prev,i);break}const [bx,by]=L[k+1],n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/80));for(let j=0;j<n;j++){const i=node(ax+(bx-ax)*j/n,ay+(by-ay)*j/n);if(prev>=0)link(prev,i);prev=i}}}
 for(let i=0;i<N.length;i++){const [x,y]=N[i],gx=Math.floor(x/60),gy=Math.floor(y/60);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const L=H.get((gx+a)*65536+gy+b);if(L)for(const j of L)if(j>i&&Math.hypot(N[j][0]-x,N[j][1]-y)<70)link(i,j)}}
 /* a road that ends short of another joins the nearest point of a different road (the picture's roads don't always quite meet) */
 {let r0=0;const rid=[];for(const R_ of RS){const n0=r0;r0=n0;rid.push(n0)}const own=new Int32Array(N.length);let ri=0,c=0;for(const R_ of RS){const L=R_.L;let n=0;for(let k=0;k+1<L.length;k++)n+=Math.max(1,Math.ceil(Math.hypot(L[k+1][0]-L[k][0],L[k+1][1]-L[k][1])/80));n+=1;for(let j=0;j<n&&c<N.length;j++)own[c++]=ri;ri++}
  const ends=[];{let c2=0;for(const R_ of RS){const L=R_.L;let n=0;for(let k=0;k+1<L.length;k++)n+=Math.max(1,Math.ceil(Math.hypot(L[k+1][0]-L[k][0],L[k+1][1]-L[k][1])/80));n+=1;ends.push(c2,c2+n-1);c2+=n}}
  const dry=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/64);for(let k=1;k<n;k++)if(gSm(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,3)>.5)return false;return true}; /* never across water or rock */
  for(const e of ends){if(e>=N.length)continue;let bj=-1,bd=5000;for(let j=0;j<N.length;j++){if(own[j]===own[e])continue;const d=Math.abs(N[j][0]-N[e][0])+Math.abs(N[j][1]-N[e][1]);if(d<bd&&dry(N[e],N[j])){bd=d;bj=j}}if(bj>=0)link(e,bj)}
  /* it2 (2026-12-18): roads stop at a town's edge, so a town joined the roads only by chance. Each stop is a point on the graph, joined to the
     nearest point of every road within 1500 px; he walks those bits on the grid (TLK, trPath) */
  const N0=N.length;TRSTOP.forEach((q,si)=>{const h=q[1]===ELZ?elTrWay(ELTN[q[4]||0])[0]:wtW(si),hi=node(h[0],h[1]),best=new Map();
   for(let e=0;e<N0;e++){const d=Math.hypot(N[e][0]-h[0],N[e][1]-h[1]);if(d<1500&&(!best.has(own[e])||d<best.get(own[e])[1]))best.set(own[e],[e,d])}
   for(const [e] of best.values())if(dry(h,N[e])){link(hi,e);TLK.add(hi+','+e);TLK.add(e+','+hi)}})}
 return TRGR={N,E,H}}
function trRoad(a,b){const {N,E}=trGraph(),near_=p=>{let bi=-1,bd=900;for(let i=0;i<N.length;i++){const d=Math.abs(N[i][0]-p[0])+Math.abs(N[i][1]-p[1]);if(d<bd){bd=d;bi=i}}return bi},s0=near_(a),s1=near_(b);if(s0<0||s1<0)return null;
 const g=new Float64Array(N.length).fill(1e18),fr=new Int32Array(N.length).fill(-1),Hp=[[0,s0]];g[s0]=0;
 const push=(f,i)=>{Hp.push([f,i]);let k=Hp.length-1;while(k){const p=(k-1)>>1;if(Hp[p][0]<=Hp[k][0])break;[Hp[p],Hp[k]]=[Hp[k],Hp[p]];k=p}},pop=()=>{const t=Hp[0],l=Hp.pop();if(Hp.length){Hp[0]=l;let k=0;for(;;){const x=2*k+1,y=x+1;let m=k;if(x<Hp.length&&Hp[x][0]<Hp[m][0])m=x;if(y<Hp.length&&Hp[y][0]<Hp[m][0])m=y;if(m===k)break;[Hp[m],Hp[k]]=[Hp[k],Hp[m]];k=m}}return t};
 while(Hp.length){const [f,i]=pop();if(i===s1)break;if(f>g[i])continue;for(const [j,d] of E[i]){const v=g[i]+d;if(v<g[j]){g[j]=v;fr[j]=i;push(v,j)}}}if(g[s1]>=1e18)return null;
 const I_=[];for(let i=s1;i>=0;i=fr[i]){I_.push(i);if(i===s0)break}I_.reverse();const P_=[N[I_[0]]];for(let k=1;k<I_.length;k++){if(TLK.has(I_[k-1]+','+I_[k]))P_.push(...trPath(N[I_[k-1]],N[I_[k]]).slice(1,-1));P_.push(N[I_[k]])} /* through a town on the grid */
 const st=trPath(a,P_[0]),en=trPath(P_[P_.length-1],b);return st.concat(P_.slice(1,-1),en)}
/* no road joins the two: over open land on the world grid (128 px cells, round water and rock), straightened (show only) */
function trLand(a,b){const ci=p=>[Math.floor((p[0]-WGX0)/WCELL),Math.floor((p[1]-WGY0)/WCELL)],[ax,ay]=ci(a),[bx,by]=ci(b),N=WGW*WGH,RV=WKI.river,okC=(x,y)=>x>=0&&y>=0&&x<WGW&&y<WGH&&(!(WGF[y*WGW+x]&3)||(WGK[y*WGW+x]&31)===RV); /* he fords a river where there's no bridge */
 const snap=(x,y)=>{for(let r=0;r<12;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(okC(x+i,y+j))return [x+i,y+j];return null},s=snap(ax,ay),e=snap(bx,by);if(!s||!e)return null;
 const S=s[1]*WGW+s[0],E_=e[1]*WGW+e[0],g=new Float32Array(N).fill(1e9),fr=new Int32Array(N).fill(-1),dn=new Uint8Array(N),H=[];g[S]=0;
 const push=(f,i)=>{H.push([f,i]);let k=H.length-1;while(k){const p=(k-1)>>1;if(H[p][0]<=H[k][0])break;[H[p],H[k]]=[H[k],H[p]];k=p}},pop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let k=0;for(;;){const x=2*k+1,y=x+1;let m=k;if(x<H.length&&H[x][0]<H[m][0])m=x;if(y<H.length&&H[y][0]<H[m][0])m=y;if(m===k)break;[H[m],H[k]]=[H[k],H[m]];k=m}}return t};
 const hh=i=>Math.hypot(i%WGW-e[0],Math.floor(i/WGW)-e[1]);push(hh(S),S);let n=0;
 while(H.length&&n<300000){const [,i]=pop();if(dn[i])continue;dn[i]=1;n++;if(i===E_)break;const x=i%WGW,y=Math.floor(i/WGW);
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const X=x+dx,Y=y+dy;if(!okC(X,Y)||dx&&dy&&(!okC(x+dx,y)||!okC(x,y+dy)))continue;const j=Y*WGW+X,c=g[i]+(dx&&dy?1.414:1)*(WGF[j]&3?12:1);if(c<g[j]){g[j]=c;fr[j]=i;push(c+hh(j),j)}}}
 if(!dn[E_])return null;const C=[];for(let i=E_;i>=0;i=fr[i]){C.push([WGX0+(i%WGW+.5)*WCELL,WGY0+(Math.floor(i/WGW)+.5)*WCELL]);if(i===S)break}C.reverse();
 const out=[a];for(let k=4;k<C.length-1;k+=4)out.push(C[k]);out.push(b);return out}
function trPlan(){if(TRP)return TRP;const legs=TRSTOP.map((q,i)=>{const r=TRSTOP[(i+1)%TRSTOP.length],ua=q[1]===ELZ,ub=r[1]===ELZ,U_=ua?elTrWay(ELTN[q[4]||0]):null,V_=ub?elTrWay(ELTN[r[4]||0]):null,A_=ua?U_[0]:wtW(i),B_=ub?V_[0]:wtW((i+1)%TRSTOP.length);let pts=Math.hypot(B_[0]-A_[0],B_[1]-A_[1])>1500?(trRoad(A_,B_)||trLand(A_,B_)||Array.from({length:21},(_,k)=>[A_[0]+(B_[0]-A_[0])*k/20,A_[1]+(B_[1]-A_[1])*k/20])):trPath(A_,B_);pts=(ua?U_.slice(1).reverse():[]).concat(pts.map(p=>[p[0],p[1],0]),ub?V_.slice(1):[]);let len=0;const cum=[0];for(let k=1;k<pts.length;k++){len+=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);cum.push(len)}return {pts,cum,len}});
 return TRP={legs,T:legs.reduce((t,l)=>t+TRSTAY+l.len/TRSPD,0)}}
/* where he is at time ms: at a stop {st, left, visit} or walking {to}; x, y in the world */
/* it2 (2026-12-21): "make him be in the main town so i can test": while TRHOLD is on he stays in the town square, new stock every TRSTAY s. Turn it off to send him on his rounds again. it2 (2026-12-22): "corwin can return to his rounds" */
let TRHOLD=0;
function trAt(ms){if(TRHOLD){const [x,y]=wtW(0),s=ms/1000,v=Math.floor(s/TRSTAY);return {st:0,left:TRSTAY-(s-v*TRSTAY),visit:v,x,y,up:false}}const p=trPlan(),s=ms/1000;let t=((s%p.T)+p.T)%p.T;const cyc=Math.floor(s/p.T);
 for(let i=0;i<TRSTOP.length;i++){const [x,y]=wtW(i);if(t<TRSTAY)return {st:i,left:TRSTAY-t,visit:cyc*TRSTOP.length+i,x,y,up:TRSTOP[i][1]===ELZ};t-=TRSTAY;const L=p.legs[i],d=t*TRSPD;
  if(d<L.len){let k=1;while(k<L.cum.length-1&&L.cum[k]<d)k++;const a=L.pts[k-1],b=L.pts[k],f=(d-L.cum[k-1])/Math.max(1,L.cum[k]-L.cum[k-1]);return {st:-1,to:(i+1)%TRSTOP.length,x:a[0]+(b[0]-a[0])*f,y:a[1]+(b[1]-a[1])*f,fx:b[0]-a[0],fy:b[1]-a[1],up:!!(a[2]&&b[2])}}t-=L.len/TRSPD}
 const [x,y]=wtW(0);return {st:0,left:TRSTAY,visit:0,x,y}}
/* the uniques: boss drops, the region bosses' artifacts, the boss capes */
let UNQS=null;const UNQ=id=>{if(!UNQS){UNQS=new Set();for(const t in BOSSDROP)for(const v of BOSSDROP[t])UNQS.add(v);ARTS.forEach((a,i)=>{if(a.bd)UNQS.add('r:'+i)});for(const k in BCDROP)UNQS.add(BCDROP[k]);for(const k in BCROLL)UNQS.add(BCROLL[k][0]);for(const k in RGWD)UNQS.add(RGWD[k]);for(const v of FOGEAR)UNQS.add(v)}return !!id&&UNQS.has(gB(id))};
/* everything the shops sell (no uniques, no golden things) */
let TRPOOL=null;function trPool(){if(TRPOOL)return TRPOOL;const L=[];for(const s of ST){for(let t=0;t<4;t++)L.push('w:'+s+':'+t);if(ELW[s]!=null)L.push('w:'+s+':'+ELW[s])}
 ARMS.forEach((A,i)=>{if(!A.boss&&!A.skill&&!A.t2)for(let p=0;p<3;p++)L.push('a:'+i+':'+p)});L.push(...OLWS);ARTS.forEach((a,i)=>{if(!a.t2&&!a.jw&&!a.sh&&!a.bd)L.push('r:'+i)});
 TRAPS.forEach((r,i)=>{if(!r.u)L.push('j:'+i)});for(let i=0;i<5;i++){if(AXES[i])L.push('x:'+i);if(PICKS[i])L.push('y:'+i)}L.push('t:0','o:0','b:0','u:0','c:0','H:0','C:0','C:1');CAPEC.forEach((c,i)=>L.push('d:c:'+i));
 return TRPOOL=[...new Set(L)].filter(id=>{try{return iPrice(id)>0&&!UNQ(id)&&iName(id)}catch(e){return false}})}
function trStock(visit){let sd=(visit*2654435761>>>0)%2147483646+1;const r=()=>(sd=sd*16807%2147483647)/2147483647,P_=trPool().slice(),L=[];while(L.length<WTN&&P_.length)L.push(P_.splice(Math.floor(r()*P_.length),1)[0]);return L}
const trPrice=id=>Math.ceil(bPrice(id)*TRUP);
/* one rare thing at every stop (it2, 2026-12-23, 3a): mostly a Worldwalker part, sometimes a boss's unique or an enhanced gem. Nothing in it is only sold here */
let TRRP=null;function trRare(visit){let sd=(visit*1597334677>>>0)%2147483646+1;const r=()=>(sd=sd*16807%2147483647)/2147483647;r();r();
 if(!TRRP){UNQ('x');TRRP=[Object.keys(CRM).filter(k=>/^pt[wmfh]\d$/.test(k)).map(k=>'F:'+k),[...UNQS].filter(id=>'war'.includes(id[0])&&iPrice(id)>0),Object.keys(GMK).map(k=>'J:'+k)]}
 const q=r(),L=TRRP[q<.6?0:q<.9?1:2];return L[Math.floor(r()*L.length)]}
const trRareP=id=>id[0]==='F'?750000:id[0]==='J'?1000000:Math.max(1500000,iPrice(id)*8);
function trBuy(k,id,visit){if(!G.trb||G.trb.v!==visit)G.trb={v:visit,b:[]};if(G.trb.b.includes(k))return note('Sold out. New stock at my next stop!',3);const c=k==='r'?trRareP(id):trPrice(id);if(cash()<c)return note('Not enough coins.',3);if(!invAdd(id))return note('Your inventory is full!',3);spend(c);G.log[id]=1;G.trb.b.push(k);sfx('coin');save()}
function shopTrader(){const a=trAt(Date.now());if(a.st<0){card(W/2-220,140,440,90);tx("I'm on the road to "+TRSTOP[a.to][0]+'.',W/2,178,'#ffe8a8',14,'center');tx('Catch me there to see my wares, or sell me something now.',W/2,204,'#ccc',11,'center');return}
 const L=trStock(a.visit),b=G.trb&&G.trb.v===a.visit?G.trb.b:[];tx('In '+TRSTOP[a.st][0]+' for '+Math.ceil(a.left/60)+' more min  ·  new stock at every stop',W/2,90,'#9d9',11,'center');
 L.forEach((id,k)=>{const x=12+(k%4)*196,y=100+Math.floor(k/4)*64,sold=b.includes(k),c=trPrice(id),hov=inR(x,y,188,58);card(x,y,188,58,hov);drawIcon(id,x+6,y+7,44);
  wrap(iName(id),17).slice(0,2).forEach((l,j)=>txFit(l,x+56,y+15+j*11,sold?'#777':'#fff',10,'left',126));btn(x+108,y+31,74,22,sold?'Sold':c.toLocaleString(),()=>trBuy(k,id,a.visit),sold?null:cash()>=c?'#3a5a30':'#5a2a2a');if(hov&&!sold)tip=iTip(id)});
 {const id=trRare(a.visit),x=12,y=422,w=776,h=50,sold=b.includes('r'),c=trRareP(id),hov=inR(x,y,w,h);card(x,y,w,h,true);drawIcon(id,x+10,y+5,40);tx('THE RARE ONE',x+62,y+19,'#ffb040',10);tx(iName(id),x+62,y+37,sold?'#777':'#ffe8a8',14);txFit('One at every stop, a different one each time',x+w-150,y+29,'#bca888',10,'right',300);btn(x+w-136,y+11,124,28,sold?'Sold':c.toLocaleString(),()=>trBuy('r',id,a.visit),sold?null:cash()>=c?'#3a5a30':'#5a2a2a');if(hov&&!sold)tip=iTip(id)}}
setTimeout(()=>{try{trPlan()}catch(e){}},1500); /* work his route out early (about half a second), on the title screen */
/* he walks: his spot each frame, his zone for talking, and a message for everyone when he arrives and a minute before he leaves */
function trStep(){const n=NPCS.find(q=>q.id==='wt');if(!n)return null;const a=trAt(Date.now());let z=a.up?ELZ:zAt(a.x,a.y);if(z<0)z=P&&P.zn!==ELZ&&P.zn!==RLM&&WO[P.zn]?P.zn:0; /* out in the open country there's no zone: you keep the one you walked out of (zoneMove1), so he takes yours, or nobody could talk to him at the wild stops (it2, 2026-12-18) */n.z=-1;n.tz=z;n.wx=a.x;n.wy=a.y;
 if(z>=0){n.x=a.x-WO[z][0];n.y=a.y-WO[z][1]}n.bw=a.st<0?{fx:a.fx,fy:a.fy,wk:performance.now()/90}:null;
 const k=a.st>=0?(a.left<=60?'l':'a')+a.visit:'w';if(WTK!==null&&k!==WTK&&k!=='w'&&state!=='title'&&state!=='lobby'){const m=k[0]==='a'?'The wandering trader Corwin has arrived in '+TRSTOP[a.st][0]+'! He stays for 10 minutes.':'Corwin the wandering trader leaves '+TRSTOP[a.st][0]+' in 1 minute!';note(m,5);{const L=LOGM[LOGM.length-1];if(L&&L.t===m)L.c='#ffb040'} /* note() logs it already: just colour it (it showed twice) */sfx('coin')}WTK=k;TRA=a;return n}
/* drawn standing in the world with everything else */
/* the city's models (it2, 2026-12-11) */
const CM3={palH:()=>{const F=[];for(let i=0;i<8;i++){const x=-21+i*6,h=32+(i%3)*2;F.push(...lat3(x,0,0,3.2,3.2,h,6,i%2?'#7a5a38':'#6e5030'),...lat3(x,h,0,3.2,0,6,6,'#8a6a44'))}F.push(...box3(-24,16,-4.5,24,20,-2.5,'#5a4028'),...box3(-24,26,-4.5,24,29,-2.5,'#5a4028'));return F},
 palV:()=>grp3({ry:Math.PI/2},CM3.palH()),
 tower:()=>{const F=[];for(const [x,z] of [[-11,-11],[11,-11],[-11,11],[11,11]])F.push(...box3(x-2,0,z-2,x+2,58,z+2,'#5a4028'));F.push(...box3(-15,54,-15,15,58,15,'#7a5a38'));for(const [a,b,c,d] of [[-15,-15,15,-13],[-15,13,15,15],[-15,-15,-13,15],[13,-15,15,15]])F.push(...box3(a,58,b,c,66,d,'#6e5030'));
  F.push(...lat3(0,66,0,22,0,18,4,'#6a3a2a',{a0:Math.PI/4}),...box3(-.6,84,-.6,.6,96,.6,'#3a2a1a'),...box3(.6,90,-.3,10,95,.3,'#a83a2a'));return F},
 tent:()=>[].concat(lat3(0,0,0,18,0,28,8,'#d8ccb0'),lat3(0,0,0,18.4,14,8,8,'#a83a2a'),box3(-4,0,17,4,14,18.5,'#3a2a1a'),box3(-.5,28,-.5,.5,36,.5,'#5a4028'),box3(.5,32,-.3,7,36,.3,'#a83a2a')),
 dummy:()=>[].concat(lat3(0,0,0,1.6,1.6,30,6,'#6a4a2a'),box3(-12,22,-1,12,24.5,1,'#6a4a2a'),sph3(0,22,0,7,'#c8a868',{sy:1.4,n:7,m:5}),sph3(0,34,0,5,'#d8b878',{n:7,m:5}),box3(-4,18,6,4,20,7,'#a83a2a')),
 flag:()=>[].concat(lat3(0,0,0,1.4,1,70,6,'#8a8a90'),box3(1,48,-.4,26,68,.4,'#a83a2a'),box3(6,54,-.6,20,62,.6,'#e8c040'),lat3(0,0,0,6,6,3,8,'#7a7468')),
 rack:()=>{const F=[].concat(box3(-18,0,-2,-16,26,2,'#5a4028'),box3(16,0,-2,18,26,2,'#5a4028'),box3(-18,20,-2,18,23,2,'#6e5030'));for(let i=0;i<6;i++){const x=-13+i*5;F.push(...box3(x-.6,0,0,x+.6,34,1.2,'#8a6a44'),...box3(x-1.2,34,-.2,x+1.2,40,1.4,'#b8bcc8'))}return F},
 well:()=>[].concat(lat3(0,0,0,14,14,12,10,'#8e8678'),lat3(0,10,0,14.5,14.5,2,10,'#a8a090'),lat3(0,11,0,11,11,.5,10,'#3a6a8a'),box3(-13,12,-1.5,-11,36,1.5,'#5a4028'),box3(11,12,-1.5,13,36,1.5,'#5a4028'),pri3(-17,36,-12,17,12,10,'#7a4a3a')),
 gpost:()=>[].concat(lat3(0,0,0,8,7,52,8,'#6e5030'),lat3(0,52,0,9,0,8,8,'#8a6a44'),sph3(0,44,8,3,'#f0c860',{e:1,n:6,m:4}))};
/* where the palisade's pieces go: 48 px each along the four sides, skipped where a road goes out; posts either side of each gap */
let CPAL_=null;function cityPal(){if(CPAL_)return CPAL_;const L=CPAL_=[],[X0,Y0,X1,Y1]=CITY;
 const side=(ax,ay,bx,by,v)=>{const n=Math.round(Math.abs(bx-ax+by-ay)/48);let prev=false;for(let i=0;i<n;i++){const t=(i+.5)/n,x=ax+(bx-ax)*t,y=ay+(by-ay)*t,g=cGap(x,y);if(!g)L.push({k:v?'palV':'palH',x,y});if(g!==prev&&i)L.push({k:'gpost',x:ax+(bx-ax)*i/n,y:ay+(by-ay)*i/n});prev=g}};
 side(X0,Y0,X1,Y0,0);side(X0,Y1,X1,Y1,0);side(X0,Y0,X0,Y1,1);side(X1,Y0,X1,Y1,1);for(const [x,y] of [[X0,Y0],[X1,Y0],[X0,Y1],[X1,Y1]])L.push({k:'tower',x,y});
 /* the garrison: its own palisade, a gate to the road, two watchtowers, tents, a training yard, a weapon rack and a flag */
 const [g0,h0,g1,h1]=GAR,gs=(ax,ay,bx,by,v)=>{const n=Math.round(Math.abs(bx-ax+by-ay)/48);for(let i=0;i<n;i++){const t=(i+.5)/n,x=ax+(bx-ax)*t,y=ay+(by-ay)*t;if(!v&&ay===h1&&x>GARG[0]-20&&x<GARG[1]+20)continue;L.push({k:v?'palV':'palH',x,y})}};
 gs(g0,h0,g1,h0,0);gs(g0,h1,g1,h1,0);gs(g0,h0,g0,h1,1);gs(g1,h0,g1,h1,1);L.push({k:'gpost',x:GARG[0]-6,y:h1},{k:'gpost',x:GARG[1]+6,y:h1},{k:'tower',x:g0+20,y:h0+20},{k:'tower',x:g1-20,y:h0+20},
  {k:'tent',x:950,y:120},{k:'tent',x:1000,y:200},{k:'tent',x:940,y:220},{k:'dummy',x:1110,y:150},{k:'dummy',x:1150,y:150},{k:'dummy',x:1130,y:210},{k:'rack',x:1180,y:240},{k:'flag',x:1050,y:140});
 for(const [x,y] of CLAMP)L.push({k:'lamp',x,y,lamp:1});L.push({k:'well',x:538,y:912}); /* beside the inn */
 CHSE.forEach(([x,y],i)=>L.push({k:'chs',x,y,i}));CYARD.forEach(([x,y,w,d],j)=>{L.push({k:'yd',x,y,j,sy:y-d/2},{k:'ydf',x,y,j,sy:y+d/2})});return L}
const CGUARD=[[1022,306],[1078,306],[1100,190],[960,160]]; /* the garrison's guards, dressed like Dawnwatch's gate guard (for show) */
function cityDraw(px,py){if(Math.abs(GFIR[0]-px)<900*VFR&&Math.abs(GFIR[1]-py)<760*VFR)fireW(0,GFIR[0],GFIR[1],1.3,undefined,true);for(const q of cityPal()){if(Math.abs(q.x-px)>900*VFR||Math.abs(q.y-py)>760*VFR)continue;const {x,y,k}=q;
  UP3.push({wx:x,wy:q.sy!=null?q.sy:y,f:()=>{OX3=OY3=0;U3(x,y);if(k==='lamp'){m3('t3:lamp',T3M.lamp,x,y,CAMYAW,8,false,{st:1});litW(x,y,40,90,'255,200,110');return}
   if(k==='chs'){const i=q.i,d=HSPEC[i%HSPEC.length][1];m3('hs3:'+i,()=>house3(i),x,y,CAMYAW,8,false,{st:1});for(const wx of houseWin(i))litW(x+wx,y+d/2+4,26,60,'255,190,90');return}
   if(k==='yd'||k==='ydf'){m3('yd3:'+q.j+k,()=>yard3(q.j,k==='ydf'?'f':'b'),x,y,CAMYAW,8,false,{st:1});return}
   m3('cm:'+k,CM3[k],x,y,CAMYAW,8,false,{st:1});if(k==='gpost')litW(x,y+8,44,70,'255,200,110')}})}
 const b=NPCS.find(n=>n.id==='k4');if(b)for(const [x,y] of CGUARD){if(Math.abs(x-px)>900*VFR||Math.abs(y-py)>760*VFR)continue;UP3.push({wx:x,wy:y+10,f:()=>{OX3=OY3=0;const d=DZ;DZ=0;if(!NPC3.gg&&NPC3.k4)NPC3.gg={...NPC3.k4,uw:.08}; /* on watch: spear upright (it2) */npc3({...b,id:NPC3.gg?'gg':b.id,x,y,n:'Guard',r:'Garrison',title:'GUARD',says:null},false);DZ=d}})}}
function trDraw(px,py){const n=trStep();if(!n||n.tz===ELZ||Math.abs(n.wx-px)>900*VFR||Math.abs(n.wy-py)>700*VFR)return;const nr=near(),hl=nr===n;
 UP3.push({wx:n.wx,wy:n.wy+10,f:()=>{OX3=OY3=0;const d=DZ;DZ=0;const t={...n,x:n.wx,y:n.wy};npc3(t,hl);DZ=d}})}
