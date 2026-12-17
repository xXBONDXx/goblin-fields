/* ===== redmesa ===== */
/* the sand people's town (it2, 2026-12-15: "the sand people should have a full town in this style", with a picture of a red mud-brick kasbah
   town climbing a hillside). It is the Redmesa Outpost of it2's map, grown up: settlements.js calls rmTown for it instead of laying out a
   few houses, and it keeps its place in STL, its inn's number, and its pad's and carriage's ids (made from the old name, RMN).
   The plan, in px from the town's middle (RM): a wall (RMW) with a gate south (the market) and one east (the road), rows of houses stacked
   up the hill (rmRow) and the kasbah on top. Walking is flat and only looks at boxes (S.B, through stlBlk, like every settlement); the
   hill RMH is show only, one more hill of world/hills.js, so people, houses and lights climb it by themselves.
   Loaded before settlements.js, so nothing here may use STL or STY while loading */
const RMN='Redmesa Outpost',RM={x:34120,y:-12780,mx:34120,my:-12435},RMW=[-430,-340,430,470],RMGE=330; /* mx, my: the fountain; RMGE: how far down the east wall its gate is */
/* in the town, or m px round it (walking, monsters and healing ask this: comparisons only) */
const rmIn=(x,y,m)=>x>RM.x+RMW[0]-m&&x<RM.x+RMW[2]+m&&y>RM.y+RMW[1]-m&&y<RM.y+RMW[3]+m;
/* the hill: its top is under the kasbah, and the market at its foot is flat */
const RMH=(()=>{const h={x:RM.x,y:RM.y-150,kd:'mesa',hk:1,t0:.2,H:150,s:[0,0,0,0,0,0],w:[],town:1},Q=[];let m=0;
 for(let n=0;n<48;n++){const t=n/48*Math.PI*2,r=438+18*Math.sin(t)+7*Math.sin(3*t+1)+5*Math.sin(5*t+2);Q.push(r);m=Math.max(m,r)}h.R=Math.ceil(m);h.w=Q.map(r=>r/h.R);h.w.push(h.w[0]);return h})(); /* 48 = HLN, which loads later */
const rmHill=(x,y)=>{const dx=x-RMH.x,dy=y-RMH.y;return dx*dx+dy*dy<RMH.R*RMH.R};
/* ---- models: mud brick. Walls are cut into small patches, each a shade lighter or darker, so they look patted on by hand (and so the
   painter, who sorts by the middle of a face, gets blocks of different sizes right) ---- */
const RMC=['#c9683a','#bc5c32','#d47a48','#c5703f','#ad5230','#cf8852'],RMDK='#4a1e10',RMRF='#d89a68';
/* a block [x0, z0, x1, z1, y0, y1, t]: t = how far its walls lean in at the top */
function rmWal(F,b,c,sd){const [x0,z0,x1,z1,y0,y1,t]=b,H_=y1-y0,ny=Math.max(1,Math.round(H_/17)),at=(s,u,y)=>{const i=(t||0)*(y-y0)/H_,X0=x0+i,X1=x1-i,Z0=z0+i,Z1=z1-i;return s===0?[X0+(X1-X0)*u,y,Z1]:s===1?[X1,y,Z1+(Z0-Z1)*u]:s===2?[X1+(X0-X1)*u,y,Z0]:[X0,y,Z0+(Z1-Z0)*u]};
 for(let s=0;s<4;s++){const L=s%2?z1-z0:x1-x0,nx=Math.max(1,Math.round(L/20));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=i/nx,d=(i+1)/nx,p=y0+H_*j/ny,q=y0+H_*(j+1)/ny,h=ART.hash(i*7+s*31+(sd||0),j,411);
   F.push({p:[at(s,a,p),at(s,d,p),at(s,d,q),at(s,a,q)],c:shade(c,h<.28?-5:h>.74?5:0)})}}
 const T=t||0;F.push(...out3([[[x0+T,y1,z0+T],[x0+T,y1,z1-T],[x1-T,y1,z1-T],[x1-T,y1,z0+T]]],[0,y1-9,0],RMRF));return at}
/* something flat on a wall: side s (0 front, 1 right, 2 back, 3 left), u across (0..1), y up, w wide, h high */
function rmPan(F,b,s,u,y,w,h,c,e,bb){const [x0,z0,x1,z1,y0,y1,t]=b,ins=v=>(t||0)*(v-y0)/(y1-y0)-.6,L=(s%2?z1-z0:x1-x0),o=u*L,P=(d,v)=>{const i=ins(v);return s===0?[x0+o+d,v,z1-i]:s===1?[x1-i,v,z1-o-d]:s===2?[x1-o-d,v,z0+i]:[x0+i,v,z0+o+d]};
 F.push({p:[P(-w/2,y),P(w/2,y),P(w/2,y+h),P(-w/2,y+h)],c,e,b:bb||9})}
/* a low edge round a flat roof, with a raised point on each corner */
function rmRim(F,b,c,pk,h){const [x0,z0,x1,z1,,y,t]=b,T=t||0,X0=x0+T-1,X1=x1-T+1,Z0=z0+T-1,Z1=z1-T+1,k=h||4,w=3.4,cut=(a,d)=>{const n=Math.max(1,Math.round((d-a)/22)),r=[];for(let i=0;i<n;i++)r.push([a+(d-a)*i/n,a+(d-a)*(i+1)/n]);return r};
 for(const [a,d] of cut(X0,X1))F.push(...box3(a,y-1,Z0,d,y+k,Z0+w,c),...box3(a,y-1,Z1-w,d,y+k,Z1,c));for(const [a,d] of cut(Z0+w,Z1-w))F.push(...box3(X0,y-1,a,X0+w,y+k,d,c),...box3(X1-w,y-1,a,X1,y+k,d,c));
 if(pk)for(const x of[X0,X1-pk])for(const z of[Z0,Z1-pk])F.push(...box3(x,y+k,z,x+pk,y+k+pk*.9,z+pk,c),...box3(x+pk*.25,y+k+pk*.9,z+pk*.25,x+pk*.75,y+k+pk*1.6,z+pk*.75,shade(c,10)))}
/* carved bands near the top of a wall: rows of little dark niches between pale lines, the zigzag of the picture's towers */
function rmBand(F,b,c,y,k){for(let s=0;s<4;s++){const L=s%2?b[3]-b[1]:b[2]-b[0],n=Math.max(2,Math.floor(L/(8*k)));rmPan(F,b,s,.5,y,L*.9-(b[6]||0)*1.6,1.4*k,shade(c,22));rmPan(F,b,s,.5,y+17*k,L*.86-(b[6]||0)*1.7,1.4*k,shade(c,22));
  for(let i=0;i<n;i++){const u=.5+(i-(n-1)/2)*(.8/n);rmPan(F,b,s,u,y+3.5*k,3*k,5*k,RMDK,0,11);rmPan(F,b,s,u+(i%2?.02:-.02),y+10.5*k,4*k,4*k,i%2?shade(c,26):shade(c,-34),0,11)}}}
/* a square tower that leans in and ends in four points: w wide, h high */
function rmTwr(F,x,z,w,h,c,o){o=o||{};const b=[x-w/2,z-w/2,x+w/2,z+w/2,o.y0==null?-16:o.y0,h,w*.13];rmWal(F,b,c,x*3+z);rmRim(F,b,shade(c,8),w*.2,3);const k=w/40;rmBand(F,b,c,h-24*k,k);if(h>70)rmBand(F,b,c,h-47*k,k);
 for(let s=0;s<4;s++){for(const y of o.win||[h*.3,h*.52])rmPan(F,b,s,.5,y,4.5*k+1,8*k+1,RMDK,0,11)}return b}
const rmDoor=(F,b,u,w,h,c)=>{rmPan(F,b,0,u,Math.max(0,b[4]),w+6,h+4,shade(c,20),0,12);rmPan(F,b,0,u,Math.max(0,b[4]),w,h,'#5a3018',0,14);rmPan(F,b,0,u,Math.max(0,b[4]),1,h,'#2e160a',0,16);rmPan(F,b,0,u,h*.6,w,1.4,'#2e160a',0,16)};
const rmWins=(F,b,y,n,r)=>{for(let s=0;s<4;s++)for(let i=0;i<n;i++)if(r(s*5+i+y)<.78)rmPan(F,b,s,(i+.5+(r(s*9+i)-.5)*.25)/n,y,4.6,6.8,RMDK,0,11)};
/* the awning of a roof or a stall: striped cloth on four poles */
function rmCloth(F,x0,z0,x1,z1,y,c,o){o=o||{};for(const x of[x0+1,x1-1])for(const z of[z0+1,z1-1])F.push(...box3(x-1,o.y0||0,z-1,x+1,y,z+1,'#6a4426'));const n=Math.max(3,Math.round((x1-x0)/8));for(let k=0;k<n;k++)F.push(...box3(x0+(x1-x0)*k/n,y-(o.dip||0),z0,x0+(x1-x0)*(k+1)/n,y+1.6,z1,k%2?c:'#f0dcb4'));
 for(let k=0;k<n;k++)F.push(...box3(x0+(x1-x0)*k/n,y-4-(k%2)*1.5,z1-.8,x0+(x1-x0)*(k+1)/n,y,z1+.6,k%2?c:'#f0dcb4'))}
const rmJar=(F,x,y,z,k,c)=>F.push(...lat3(x,y,z,2.2*k,4.4*k,5*k,7,c),...lat3(x,y+5*k,z,4.4*k,2*k,4*k,7,c),...lat3(x,y+9*k,z,2.6*k,2.6*k,1.2*k,7,shade(c,-20)));
/* the houses: RMHS[i] = [width, height for the fade, what to build]. All are 54 deep with the door in front, and stand side by side */
const RMHS=[
 [72,66,(F,r)=>{const c=RMC[0],a=[-36,-27,36,27,-20,32,1],b=[-34,-26,4,10,30,56,1.5];rmWal(F,a,c,1);rmWal(F,b,RMC[2],2);rmRim(F,a,shade(c,10));rmRim(F,b,RMC[2],5);rmDoor(F,a,.68,11,19,c);rmWins(F,a,17,3,r);rmWins(F,b,40,2,r);rmJar(F,20,33,-8,1,'#8a4a2a');rmJar(F,27,33,-14,.8,'#a8663a')}],
 [88,78,(F,r)=>{const c=RMC[1],a=[-44,-27,44,27,-20,30,1],b=[2,-27,43,12,28,52,1.5];rmWal(F,a,c,3);rmWal(F,b,RMC[0],4);rmRim(F,a,shade(c,12));rmRim(F,b,RMC[0],4);rmTwr(F,-30,-13,27,70,RMC[3],{y0:26,win:[44]});rmDoor(F,a,.36,11,19,c);rmWins(F,a,15,4,r);rmWins(F,b,38,2,r);rmCloth(F,-12,-2,30,22,44,'#2f7a8a',{y0:30})}],
 [56,88,(F,r)=>{const c=RMC[2],a=[-28,-27,28,27,-20,74,4.5];rmWal(F,a,c,5);rmRim(F,a,shade(c,10),7);rmBand(F,a,c,52,.8);rmDoor(F,a,.5,12,21,c);rmWins(F,a,32,2,r)}],
 [100,74,(F,r)=>{const a=[-50,-27,-14,27,-20,42,1],b=[-14,-27,20,22,-20,60,1.5],d=[20,-27,50,27,-20,30,1];rmWal(F,a,RMC[0],6);rmWal(F,b,RMC[3],7);rmWal(F,d,RMC[4],8);rmRim(F,a,RMC[2]);rmRim(F,b,RMC[2],5);rmRim(F,d,RMC[0]);rmDoor(F,a,.5,11,20,RMC[0]);rmDoor(F,d,.5,10,18,RMC[4]);rmWins(F,a,27,2,r);rmWins(F,b,42,2,r);rmWins(F,b,20,2,r);rmJar(F,28,31,-14,1,'#8a4a2a')}],
 [64,60,(F,r)=>{const c=RMC[4],a=[-32,-27,32,27,-20,38,1.5];rmWal(F,a,c,9);rmRim(F,a,RMC[1],5);rmDoor(F,a,.32,11,20,c);rmWins(F,a,23,3,r);rmCloth(F,-22,-18,20,14,52,'#c8902a',{y0:38})}],
 [80,84,(F,r)=>{const c=RMC[3],a=[-40,-27,40,27,-20,48,1.5];rmWal(F,a,c,10);rmRim(F,a,shade(c,10));rmTwr(F,-29,15,25,66,RMC[0],{y0:-20,win:[18,32]});rmTwr(F,29,15,25,66,RMC[0],{y0:-20,win:[18,32]});rmDoor(F,a,.5,12,21,c);rmWins(F,a,32,4,r);rmWal(F,[-14,-25,14,-2,46,62,1],RMC[2],11)}],
 [60,52,(F,r)=>{const a=[-30,-27,30,27,-20,26,1],b=[-29,-27,2,0,24,45,1];rmWal(F,a,RMC[5],12);rmWal(F,b,RMC[1],13);rmRim(F,a,RMC[2]);rmRim(F,b,RMC[0],4);rmDoor(F,a,.62,11,18,RMC[5]);rmWins(F,a,13,3,r);rmWins(F,b,33,1,r);for(const x of[11,18])F.push(...grp3({x,y:0,z:27,rx:-.2},box3(-.8,0,0,.8,34,1.4,'#7a5030')));for(let k=0;k<5;k++)F.push(...box3(11,5+k*6,29-k*1.2,18,6.2+k*6,30-k*1.2,'#7a5030'));rmJar(F,18,27,-14,1,'#a8663a')}],
 [110,98,(F,r)=>{const c=RMC[0],a=[-50,-24,50,22,-20,56,1.5];rmWal(F,a,c,14);rmRim(F,a,shade(c,10),0,5);for(const x of[-42,42])for(const z of[-15,14])rmTwr(F,x,z,26,82,RMC[2],{y0:-20,win:[20,36]});rmBand(F,a,c,38,.8);rmDoor(F,a,.5,15,25,c);rmWins(F,a,28,5,r);rmWal(F,[-18,-20,18,6,54,74,1.5],RMC[3],15);rmRim(F,[-18,-20,18,6,54,74,1.5],RMC[2],5)}]];
/* the sun on mud brick: it shines from the south-west whichever way you look, so the fronts glow as in the picture (the other models are lit
   from the camera, which leaves every front in shadow). r: how the model is turned in the world (0 front south, 1 front east) */
function rmSun(F,r){for(const f of F){if(f.e)continue;const v=v3x(v3s(f.p[1],f.p[0]),v3s(f.p[2],f.p[0])),l=Math.hypot(v[0],v[1],v[2])||1,a=v[0]/l,z=v[2]/l,nx=r?z:a,nz=r?-a:z,k=.66+.52*Math.max(0,-.45*nx+.55*v[1]/l+.72*nz)+.1*Math.max(0,nx),c=rgb3(f.c);f.c='rgb('+c.map(q=>Math.min(255,q*k|0)).join(',')+')';f.e=1}return F}
const rmHouse3=i=>{const F=[];RMHS[i][2](F,k=>ART.hash(i,Math.round(k*10),433));return F};
/* the kasbah on top: a keep in steps between four great towers */
const RMKS=[190,130,150];
function rmKasbah3(){const F=[],c=RMC[0],a=[-88,-58,88,58,-22,62,2],b=[-58,-50,58,24,60,96,2.5],d=[-32,-46,32,6,94,146,4];const r=k=>ART.hash(77,Math.round(k*10),433);
 rmWal(F,a,c,21);rmRim(F,a,shade(c,10),0,6);rmBand(F,a,c,40,1);rmWal(F,b,RMC[3],22);rmRim(F,b,RMC[2],7,5);rmBand(F,b,RMC[3],74,.9);rmWal(F,d,RMC[2],23);rmRim(F,d,RMC[2],8,5);rmBand(F,d,RMC[2],124,.8);rmBand(F,d,RMC[2],103,.8);
 for(const x of[-78,78])for(const z of[-48,48])rmTwr(F,x,z,40,z>0?112:128,RMC[2],{y0:-22,win:[20,42]});for(const x of[-34,34])rmTwr(F,x,56,25,80,RMC[5],{y0:-22,win:[22,40]});
 rmDoor(F,[-88,-58,88,59.5,-22,62,2],.5,24,34,c);rmWins(F,a,24,7,r);rmWins(F,b,66,5,r);for(const x of[-15,15])F.push(...box3(x-3,44,60,x+3,62,60.8,'#2f7a8a'),...box3(x-3,40,60,x+3,44,60.8,'#e8c050'));return F}
function rmWall3(){const F=[],b=[-24,-7,24,7,-34,30,1.5];rmWal(F,b,RMC[1],31);for(let x=-24;x<23;x+=12)F.push(...box3(x+1,29,-6,x+8,35,6,RMC[0]),...box3(x+3,35,-4,x+6,38,4,RMC[2]));for(const u of[.25,.75]){rmPan(F,b,0,u,18,3,5,RMDK,0,11);rmPan(F,b,2,u,18,3,5,RMDK,0,11)}return F}
function rmGate3(){const F=[];for(const x of[-66,66])rmTwr(F,x,0,46,92,RMC[2],{y0:-16,win:[22,42]});const b=[-46,-12,46,12,44,62,0];rmWal(F,b,RMC[0],33);F.push(...box3(-46,43.5,-12,46,44.5,12,shade(RMC[4],-20)));rmBand(F,b,RMC[0],45,.75);for(let x=-44;x<40;x+=15)F.push(...box3(x,61,-10,x+9,68,10,RMC[2]),...box3(x+3,68,-6,x+6,72,6,RMC[2]));
 for(const x of[-41,41])F.push(...box3(x-2.4,0,-9,x+2.4,44,9,RMC[4]));for(const x of[-30,30])F.push(...box3(x-5,24,12.5,x+5,46,13.2,'#2f7a8a'),...box3(x-5,20,12.5,x+5,24,13.2,'#e8c050'));return F}
function rmFount3(){const F=[],T=['#2f8a9a','#e8d8b0','#2a6a8a'];for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;F.push(...grp3({x:Math.cos(a)*23,z:Math.sin(a)*23,ry:-a-Math.PI/2},box3(-10,0,-2.5,10,9,2.5,T[i%3]),box3(-10.6,9,-3.4,10.6,11,3.4,'#e8c890')))}
 F.push(...lat3(0,6,0,21,21,.6,8,'#5ac0d8',{a0:Math.PI/8,e:1}),...lat3(0,6,0,5,3.4,16,8,'#e8c890'),...lat3(0,22,0,4,12,4,8,'#2f8a9a'),...lat3(0,25,0,10.5,10.5,.6,8,'#8ad8ea',{e:1}),...lat3(0,25,0,2.4,1.8,9,6,'#e8c890'),...sph3(0,36,0,3,'#e8c050',{n:6,m:4}));return F}
/* a market stall: cloth overhead, a table of goods in front (its own per stall, k) */
const RMST={arms:'#b83a2a',food:'#c8902a',bank:'#2f7a8a',heal:'#4a8a4a',pots:'#8a4a8a',rugs:'#b83a2a'};
function rmStall3(k){const F=[];rmCloth(F,-31,-20,31,17,46,RMST[k]);F.push(...box3(-27,0,4,27,12,15,'#8a5a34'),...box3(-28,12,3,28,14,16,'#b07a48'));const B=(...q)=>F.push(...q);
 if(k==='arms'){for(let i=0;i<4;i++)B(...box3(-23+i*9,14,6,-21+i*9,15.4,14,i%2?'#d8dce4':'#b8bcc8'),...box3(-24+i*9,14,5,-20+i*9,15.8,6.4,'#8a5a2a'));B(...sph3(18,17,9,4.5,'#c8a048',{n:8,m:5}),...box3(13,0,-14,23,24,-10,'#7a4a2a'),...box3(15,10,-10,21,22,-8.6,'#a8b0bc'))}
 if(k==='food')for(let i=0;i<5;i++)B(...lat3(-22+i*11,14,9,4.6,5,3.4,8,'#a8763a'),...sph3(-22+i*11,17.5,9,4.2,['#d8502a','#e8b030','#7a9a3a','#c86a2a','#e8d070'][i],{n:7,m:4,sy:.6}));
 if(k==='bank')B(...box3(-12,14,5,12,21,14,'#6a3a1a'),...box3(-12.6,16.5,4.6,12.6,18,14.5,'#e8c050'),...box3(-2,17,14.4,2,20,15.2,'#e8c050'),...lat3(19,14,9,3.4,3.4,4,8,'#e8c050'),...lat3(-20,14,9,3.4,3.4,2.6,8,'#e8c050'));
 if(k==='heal')for(let i=0;i<5;i++)B(...lat3(-21+i*10.5,14,9,2.6,2.2,5,7,['#c83a3a','#3a8ac8','#4aa84a','#c8a03a','#8a4ab8'][i]),...lat3(-21+i*10.5,19,9,1,1,2.4,6,'#e8d8b0'));
 if(k==='pots')for(let i=0;i<5;i++)rmJar(F,-22+i*11,14,9,.9+(i%3)*.15,['#a85a32','#c8844a','#2f7a8a','#b8623a','#8a4a2a'][i]);
 if(k==='rugs')for(let i=0;i<5;i++)B(...grp3({x:-22+i*11,y:17,z:9,rx:Math.PI/2},lat3(0,-5,0,3.6,3.6,10,8,['#b83a2a','#2f7a8a','#c8902a','#7a3a6a','#b85a2a'][i])));
 return F}
const RMM={rmg:rmGate3,rmf:rmFount3,rmw:rmWall3,rmk:rmKasbah3};
/* ---- laying it out ---- (called once by settlements.js; put and solid are its own) */
function rmTown(S,put,solid){const X=RM.x,Y=RM.y,r=stlRng(90417),sol=(a,b,c,d)=>solid(S,X+a,Y+b,X+c,Y+d),add=(k,x,y,w,d,h,o)=>put(S,k,X+x,Y+y,Object.assign({rm:1,hw:w/2,hd:d/2,hh:h},o||{}));
 S.x=X;S.y=Y;S.m=[RM.mx,RM.my];S.r=600;S.pl=200;S.rm=1;
 /* a row of houses from x = a to b, its middle at y: the widths are picked to fill it */
 let last=-1;const rmRow=(y,a,b,T)=>{let x=a;while(b-x>=56){const L=T.filter(i=>RMHS[i][0]<=b-x),ok=L.filter(i=>{const q=b-x-RMHS[i][0];return (q<5||q>=56)&&i!==last}),P_=ok.length?ok:L;if(!P_.length)break;const i=P_[Math.floor(r()*P_.length)%P_.length],w=RMHS[i][0];last=i;sol(x,y-27,x+w,y+27);add('rmh:'+i,x+w/2,y,w,54,RMHS[i][1],{i,lt:r()<.4});x+=w}};
 const lo=[0,4,6,3,1],mid=[0,1,3,4,5,2],hi=[2,5,7,1,3,0];
 for(const [a,b] of[[-388,-205],[-165,-32],[32,165]])rmRow(178,a,b,lo); /* (east of these, the smithy with the sun kiln: it2 2026-12-17, skills/smelters.js) */
 for(const [a,b] of[[-388,-150],[-110,110],[150,226]])rmRow(82,a,b,mid);
 for(const [a,b] of[[-388,-215],[-175,-35],[35,175],[215,388]])rmRow(-14,a,b,hi);
 for(const y of[-110,-205])for(const [a,b] of[[-388,-140],[140,388]])rmRow(y,a,b,hi);for(const [a,b] of[[-388,-22],[22,388]])rmRow(-300,a,b,mid);
 sol(-95,-215,95,-85);add('rmk',0,-150,190,130,172,{lt:2});
 /* the wall: 48 px pieces, towers at the corners and between, a gate south and one east */
 const [x0,y0,x1,y1]=RMW,wl=(a,b,c,d,v,gap)=>{const L=v?d-b:c-a,n=Math.round(L/48);for(let i=0;i<n;i++){const t=(i+.5)*L/n+(v?b:a);if(gap!=null&&Math.abs(t-gap)<72)continue;add('rmw',v?a:t,v?t:b,v?14:L/n,v?L/n:14,36,{r:v?1:0,len:L/n/48})}
  const g=gap==null?null:[gap-44,gap+44];if(v){if(g){sol(a-8,b,a+8,g[0]);sol(a-8,g[1],a+8,d)}else sol(a-8,b,a+8,d)}else if(g){sol(a,b-8,g[0],b+8);sol(g[1],b-8,c,b+8)}else sol(a,b-8,c,b+8)};
 wl(x0,y1,x1,y1,0,0);wl(x0,y0,x1,y0,0);wl(x0,y0,x0,y1,1);wl(x1,y0,x1,y1,1,RMGE);
 for(const [x,y,h] of[[x0,y0,96],[x1,y0,96],[x0,y1,90],[x1,y1,90],[-215,y1,78],[215,y1,78],[x0,65,84],[x1,65,84],[-200,y0,88],[200,y0,88],[0,y0,100]]){sol(x-22,y-22,x+22,y+22);add('rmt:'+h,x,y,44,44,h,{h})}
 for(const [x,y,v] of[[0,y1,0],[x1,RMGE,1]]){for(const s of[-66,66]){const a=v?x:x+s,b=v?y+s:y;sol(a-24,b-24,a+24,b+24)}add('rmg',x,y,v?48:180,v?180:48,96,{r:v,lab:v?0:1,lt:3})}
 /* the market at the foot of the hill */
 sol(-27,345-27,27,345+27);add('rmf',0,345,0,0,0);
 for(const [k,x] of[['arms',-152],['bank',-72],['food',72],['heal',152]]){sol(x-28,250,x+28,262);add('rms:'+k,x,246,0,0,0,{st:k})}for(const [k,x,y] of[['pots',-165,428],['rugs',160,428]]){sol(x-28,y+4,x+28,y+16);add('rms:'+k,x,y,0,0,0,{st:k})}
 for(const [x,y] of[[-95,300],[95,300],[-95,405],[95,405]]){sol(x-6,y-6,x+6,y+6);put(S,'t3:brazier',X+x,Y+y,{m:'brazier',lamp:1})}
 for(const [x,y,m] of[[-190,262,'amph'],[-112,262,'crate'],[112,262,'barrel'],[190,258,'sack'],[204,418,'amph'],[-60,-72,'amph'],[60,-72,'amph']])put(S,'t3:'+m,X+x,Y+y,{m});
 /* palms: in the market, and groves along the wall outside */
 for(const [x,y,k] of[[-122,440,.72],[112,444,.7],[222,444,.75],[402,252,.75],[-408,300,.75],[-404,226,.7],[-140,545,1],[-205,525,.85],[-285,560,1.05],[-250,610,.9],[165,530,.85],[235,600,1],[330,528,.95],[-365,525,.9],[-410,590,1.05],[-505,440,.95],[-485,330,.8],[-520,230,1],[490,450,.9],[535,495,1],[500,150,.9],[550,80,1],[-490,30,.9],[480,-120,.95],[-500,-180,1]]){if(gSm(X+x,Y+y,1)>.15||gSm(X+x,Y+y,2)>.1)continue;sol(x-6,y-6,x+6,y+6);add('rmp',x,y,0,0,0,{k_:k})}
 /* the pad, the carriage by the road side of the east gate, and the two roads in. Their ids come from the old name: saves hold them */
 const id=stlHash(RMN).toString(36);put(S,'pad',X+298,Y+412,{lit:[0,10,120,'190,140,255']});S.padT={id:'st'+id,n:S.n,z:0,x:X+298,y:Y+412-44,lv:50,pad:1};
 sol(540-16,250-30,540+16,250+30);put(S,'cart',X+540,Y+250,{r:0});VSTOP.push({id:'c'+id,n:S.n,kind:'cart',wx:X+576,wy:Y+250,c:'sand'});
 const road=L0=>{const L=L0.map(q=>[X+q[0],Y+q[1]]);WROADS.push({L,x0:Math.min(...L.map(q=>q[0]))-40,x1:Math.max(...L.map(q=>q[0]))+40,y0:Math.min(...L.map(q=>q[1]))-40,y1:Math.max(...L.map(q=>q[1]))+40});return L};
 S.spur=road([[190,330],[430,330],[560,335],[930,338]]);road([[0,415],[0,470],[0,540],[60,575],[520,570],[650,450],[740,338]]);S.gates=[[X,Y+y1],[X+x1,Y+RMGE]]}
/* ---- the ground: swept red earth in the streets, tiles in the market, red dust blown out round the walls ---- */
const RMST_=[[-17,112,17,214],[-17,112,147,147],[113,17,147,147],[-17,17,147,51],[-17,-84,17,51]];
const RMGR=['#c88452','#be7a4a','#d08e5c','#b87244'],RMTL=['#e0b078','#d8a46a','#e8bc88','#d09a60'];
function rmGround(x,y,r){const a=x-RM.x,b=y-RM.y,od=Math.max(RMW[0]-a,a-RMW[2],RMW[1]-b,b-RMW[3]);let c;
 if(od>0){const q=od/150+(ART.vn(x/46,y/46,93)-.5)*.7;if(q>.95||roadD(x,y)<26||r<q)return null;c=C3(RMGR[Math.floor(r*9)%4])}
 else{const mk=Math.max(Math.abs(a)-205,212-b,b-462),st=Math.min(...RMST_.map(([u,v,w,h])=>Math.max(u-a,a-w,v-b,b-h))); /* the market; the paved street up to the kasbah */
  if(mk<0){const dx=a,dy=b-345,d=Math.sqrt(dx*dx+dy*dy);if(d<62)c=C3(d>54?'#2f7a8a':Math.floor((Math.atan2(dy,dx)+Math.PI)/(Math.PI/8))%2?'#e8c890':'#c8683a');else{const u=Math.floor(a/18),v=Math.floor(b/18);c=C3(a-u*18<2||b-v*18<2?'#b88050':(u+v)%6===0?'#c8683a':RMTL[Math.floor(ART.hash(u,v,95)*4)])}}
  else if(st<0||Math.abs(a)<30&&b>440){const v=Math.floor(b/10),u=Math.floor((a+(v&1)*8)/16);c=C3(b-v*10<2?'#a8683e':RMTL[Math.floor(ART.hash(u,v,97)*4)])}
  else c=C3(RMGR[Math.floor((ART.vn(x/30,y/30,99)*.6+r*.4)*4)%4])}
 const sh=hlSh(x,y);return [cl(c[0]*sh|0,0,255),cl(c[1]*sh|0,0,255),cl(c[2]*sh|0,0,255)]}
/* ---- drawing one piece (called in stlDraw) ---- A house in front of you turns to glass, so you're never lost behind one */
function rmFade(q){if(!P||!WO[P.zn])return;const o=WO[P.zn],px=o[0]+P.x,py=o[1]+P.y,u=GT[1],v=GT[3],l=Math.sqrt(u*u+v*v)||1;if(u*q.x+v*q.y<=u*px+v*py)return;
 const ca=Math.abs(v/l),sa=Math.abs(u/l),[hx,hy]=w2s(q.x,q.y),[sx,sy]=w2s(px,py),hw=q.hw*ca+q.hd*sa,hd=(q.hw*sa+q.hd*ca)*SP3;if(Math.abs(sx-hx)<(hw+9)*ZM&&sy<hy+hd*ZM&&sy-22*ZM*CP3>hy-(hd+q.hh*CP3+24)*ZM)ctx.globalAlpha=.32}
function rmPush(q){const u=GT[1],v=GT[3],l=Math.sqrt(u*u+v*v)||1,b=(q.hd*Math.abs(v)+q.hw*Math.abs(u))/l*.92; /* sorted by its far side, whichever way you look */
 UP3.push({wx:q.x-u/l*b,wy:q.y-v/l*b,f:()=>{OX3=OY3=0;U3(q.x,q.y);const {x,y,k}=q,yw=CAMYAW+(q.r||0)*Math.PI/2;
  if(k==='rmp'){sh3(x,y,10*q.k_);tfade(x,y,38);m3('tr3:palm',TREE3.palm,x,y,CAMYAW,8,false,{st:1,sc:2.3*q.k_});ctx.globalAlpha=1;return}
  if(q.hw)rmFade(q);const mk=RMM[k]||(q.i!=null?()=>rmHouse3(q.i):q.st?()=>rmStall3(q.st):()=>{const F=[];rmTwr(F,0,0,44,q.h,RMC[2],{y0:-34,win:[26,44]});return F});
  m3(q.st||k==='rmf'?k:k+'/'+(q.r||0),q.st||k==='rmf'?mk:()=>rmSun(mk(),q.r),x,y,yw,8,false,k==='rmw'?{st:1,ow:.5}:{st:1});ctx.globalAlpha=1;
  if(q.lt===true)litW(x,y+q.hd,24,60,'255,170,80');else if(q.lt===2){litW(x-40,y+66,40,110,'255,170,80');litW(x+40,y+66,40,110,'255,170,80')}else if(q.lt===3)litW(x,y,34,130,'255,170,80');else if(q.st)litW(x,y,36,80,'255,190,110');
  if(q.lab&&!rlIn(P)&&WO[P.zn][1]+P.y>y){U1(x,y);tx('REDMESA',x,y-50*ZM*CP3,'#f8e0a0',13,'center')}}})}
/* ===== end of redmesa ===== */
