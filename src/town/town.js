/* ================= town ================= */
const MGPOOL=[[400,240,84],[110,400,34],[690,120,38],[250,480,30],[560,470,36],[220,110,24]]; /* lava pools: for show */
const MGB=[400,240,66]; /* where the Magma Behemoth sits in its hollow: x, y, and how wide (solid) */
const NPCS=npcList(0).concat([ /* the people come from npcs/ (one file each); these are things you walk up to */
 {id:'lb',x:520,y:190,z:5,n:'Leaderboards',r:'Skills, Mayhem & Chaos',c:'#6a4a2a'} /* it2: the top 10 of Boss Mayhem and Chaos */,
 {id:'kc',x:540,y:262,z:5,n:'Keep chest',r:'Your bank',c:'#6a4a2a'} /* it2: like the Lakeside chest, unlocked by Sir Aldric's task (5 Web Queens) */,
 {id:'mg',x:MGB[0],y:MGB[1]+78,z:MGZ,n:'Magma Behemoth',r:'Feed it',c:'#b83a12'},
 {id:'mk',x:530,y:226,n:'Market board',r:'Buy & sell',c:'#6a4a2a'} /* it2 (2026-12-18): the market, as at the auction house by the bank (online/market.js) */,
 {id:'hd',x:400,y:515,n:'the door',r:'enter house',c:'#000'}
]);
/* ---- town scenery: drawn once into townBg. Lights, smoke, water and butterflies animate in drawTownFx ---- */
/* ---- the art kit (it2, 2026-12-07: the map's art redone, sun from the top-left). All for show, made once.
   ground(): grass and earth from smooth noise in world coordinates, so neighbouring areas line up; sprites: shaded trees and bushes ---- */
const ART=(()=>{
 const hash=(x,y,s)=>{let h=(x*374761393+y*668265263+s*1442695041)|0;h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
 const vn=(x,y,s)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),a=hash(xi,yi,s),b=hash(xi+1,yi,s),c=hash(xi,yi+1,s),d=hash(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 const fbm=(x,y,s)=>vn(x,y,s)*.55+vn(x*2.3,y*2.3,s+7)*.3+vn(x*5.1,y*5.1,s+13)*.15;
 const R=Math.random,pk=a=>a[Math.floor(R()*a.length)];
 const GRASS=['#3c7428','#44802e','#4c8a33','#549438','#5c9e3e','#66a845'];
 /* fill w x h with ground: ramp dark..light, noise at world offset (ox, oy) */
 /* it2: every area's ground merges gradually into its neighbours and the woods. Each world point picks a ramp: its own area's, or,
    within BIOB of an edge, the other side's, along a ragged noisy line. Areas (copied from WO, which comes later): [x, y, w, h, kind] */
 const ZR={'0':[0,0,800,560,'g'],'1':[1600,0,800,560,'g'],'2':[1600,-1680,1600,840,'f'],'3':[3200,0,1600,840,'p'],'4':[1600,1680,1600,840,'s'],'5':[0,-1120,800,560,'g'],'6':[1600,4480,800,560,'s'],'7':[-800,0,800,560,'g'],'9':[-800,560,800,560,'g'],'14':[-800,1120,800,560,'g'],'15':[0,1120,800,560,'g'],'16':[1600,1120,800,280,'g'],'17':[1600,3360,800,560,'s'],'18':[2400,-3360,1600,840,'d'],'20':[-1040,3360,1320,620,'f'],'21':[4800,1680,800,760,'p'],'22':[0,-3360,1200,840,'s']};
 const RAMPS={g:GRASS,w:['#346a24','#3a7228','#417c2c','#488632','#509036','#589a3c'],f:['#2c5e20','#336a24','#3a7428','#41802d','#4a8a33','#559a3c'],p:['#66862e','#708f34','#7a9a3a','#84a442','#90ae4a','#9cba56'],s:['#8a9a40','#94a244','#9eac4c','#a8b458','#b4bc62','#c2c470'],d:['#16281a','#1a2e1c','#1e3420','#223a24','#284228','#2e4a2c']},BIOB=150;
 const zoneOf=(x,y)=>{for(const k in ZR){const [a,b,w,h]=ZR[k];if(x>=a&&x<a+w&&y>=b&&y<b+h)return +k}return -1};
 const kindAt=(x,y)=>{const z=zoneOf(x,y);return z<0?'w':ZR[z][4]};
 const hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)],RGB={};for(const k in RAMPS)RGB[k]=RAMPS[k].map(hx);
 /* the ground colour blends every kind of ground near a point by distance: each kind's weight falls from 1 (on it) to 0 (BIOB away),
    the falloff wobbling with noise, then they're averaged. Distances are continuous, so the two sides of any edge always meet */
 const KI={g:0,w:1,f:2,p:3,s:4,d:5},WSEG={};
 for(const k in ZR){const [a,b,w,h]=ZR[k],L=[];
  const edge=(x0,y0,dx,dy,n,ox,oy)=>{let cur=null;for(let i=0;i<n;i++){const mx=x0+dx*(i*40+20),my=y0+dy*(i*40+20);if(zoneOf(mx+ox,my+oy)<0){const ex=x0+dx*(i+1)*40,ey=y0+dy*(i+1)*40;if(cur){cur[2]=ex;cur[3]=ey}else{cur=[x0+dx*i*40,y0+dy*i*40,ex,ey];L.push(cur)}}else cur=null}};
  edge(a,b,1,0,w/40,0,-2);edge(a,b+h,1,0,w/40,0,2);edge(a,b,0,1,h/40,-2,0);edge(a+w,b,0,1,h/40,2,0);WSEG[k]=L} /* where each area meets the woods */
 const segD=(x,y,[ax,ay,bx,by])=>{const vx=bx-ax,vy=by-ay,q=vx*vx+vy*vy,t=Math.max(0,Math.min(1,((x-ax)*vx+(y-ay)*vy)/(q||1))),ex=ax+vx*t-x,ey=ay+vy*t-y;return Math.sqrt(ex*ex+ey*ey)};
 /* it2 (2026-12-11): each area's kind of land reaches well out past its edges in a ragged patch (REACH, wobbling with noise), then fades into the woods
    over BIOB2. So an area sits inside a wide patch of its own land (savanna round the savanna, dark ground round the Dark Oak Forest) and no edge shows */
 const REACH0=520,REACH1=640,BIOB2=300;
 function bioW(x,y){const z=zoneOf(x,y),rch=REACH0+(fbm(x/300,y/300,33)-.5)*REACH1,L=rch+BIOB2,D={};let dm=1e9; /* one rule inside and outside the areas, so the two sides of an edge always meet */
  for(const k in ZR){const [a,b,w,h,q]=ZR[k],dx=Math.max(a-x,0,x-a-w),dy=Math.max(b-y,0,y-b-h);if(dx>L||dy>L)continue;const d=+k===z?0:Math.sqrt(dx*dx+dy*dy);if(d<L&&(D[q]==null||d<D[q]))D[q]=d;if(d<dm)dm=d}
  {const d=dofD(x,y)+rch*.7;if(d<L){if(D.d==null||d<D.d)D.d=d;if(d<dm)dm=d}} /* the Dark Oak Forest's wider woods (DOFX): its ground right to the outline, then the usual fade */
  if(dm>=L)return ['w',null];const W={};let best='w',bw=-1;
  for(const k in D){const v=Math.max(0,Math.min(1,D[k]/L+(fbm(x/120,y/120,21+KI[k])-.5)*.3));W[k]=1-v*v*(3-2*v);if(W[k]>bw){bw=W[k];best=k}}
  {const v=Math.max(0,Math.min(1,(dm-rch)/BIOB2+(fbm(x/120,y/120,27)-.5)*.4)),ww=v*v*(3-2*v);if(ww>0)W.w=ww;if(ww>bw)best='w'}
  if(Object.keys(W).length<2)return [best,null];return [best,W]}
 /* the ground colour at world (x, y) for shade t (0 dark .. 1 light) */
 function gcol(x,y,t){const i=Math.max(0,Math.min(5,Math.floor(t*6))),[base,W]=bioW(x,y);if(!W)return RAMPS[base][i];const K=Object.keys(W);
  let s=0;for(const k of K)s+=W[k];if(s<=0)return RAMPS[base][i];const c=[0,1,2].map(j=>{let v=0;for(const k of K)v+=RGB[k][i][j]*W[k];return Math.round(v/s)});return 'rgb('+c.join(',')+')'}
 function bio(x,y){const [base]=bioW(x,y);return RAMPS[base]}
 function ground(g,w,h,ramp,ox,oy,sc,seed){ramp=ramp||GRASS;sc=sc||110;for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){const t=fbm((x+ox)/sc,(y+oy)/sc,seed||1)*1.25-.12+(R()-.5)*.22;g.fillStyle=ramp==='bio'?gcol(x+ox+2,y+oy+2,t):ramp[Math.max(0,Math.min(ramp.length-1,Math.floor(t*ramp.length)))];g.fillRect(x,y,4,4)}}
 /* grass tufts and little flowers where ok(x, y) */
 function tufts(g,w,h,n,ok,flowers){for(let i=0;i<n;i++){const x=R()*w|0,y=R()*h|0;if(ok&&!ok(x,y))continue;
   if(flowers&&R()<.08){const c=pk(['#f0e070','#ffffff','#e86a8a','#a8b8ff','#f0a040']);g.fillStyle='#2e6422';g.fillRect(x+1,y+2,1,3);g.fillStyle=c;g.fillRect(x,y,3,3);g.fillStyle='#fff6c0';g.fillRect(x+1,y+1,1,1);continue}
   g.fillStyle='#2f6422';g.fillRect(x,y+1,1,3);g.fillRect(x+3,y+1,1,3);g.fillStyle='#78b850';g.fillRect(x+1,y-1,1,4);g.fillStyle='#5a9a3c';g.fillRect(x+2,y,1,3)}}
 /* a sprite drawn from a mask: lit from the top-left in 2 px blocks, with a dark outline */
 function shade(mask,w,h,pal,cx,cy,r,soft){const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d'),m=mask.getContext('2d').getImageData(0,0,w,h).data,on=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&m[(y*w+x)*4+3]>128;
  for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){if(!on(x,y))continue;const edge=!on(x-2,y)||!on(x+2,y)||!on(x,y-2)||!on(x,y+2);
   let t=.5+((cx-x)*.55+(cy-y)*.75)/r*.55+(R()-.5)*(soft||.35);if(edge&&(x>cx||y>cy))t-=.25;const i=edge?0:Math.max(1,Math.min(pal.length-1,Math.round(1+t*(pal.length-2))));q.fillStyle=pal[i];q.fillRect(x,y,2,2)}return c}
 const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 const OAKP=[['#173a14','#1f4c1a','#2a6222','#367a2a','#4a9436','#68b04a'],['#1c3a12','#284e18','#356420','#457a28','#5a9232','#7aac48'],['#143618','#1c4a20','#25602a','#307634','#3e8e42','#5aa85a']];
 function oakS(v){const c=mk(84,92),q=c.getContext('2d'),m=mk(84,92),mq=m.getContext('2d');mq.fillStyle='#000';
  const L=[[42,34,25]];for(let i=0;i<7;i++){const a=i/7*6.28+R()*.6,d=14+R()*6;L.push([42+Math.cos(a)*d,32+Math.sin(a)*d*.8,10+R()*7])}for(const [x,y,r] of L){mq.beginPath();mq.arc(x,y,r,0,7);mq.fill()}
  /* trunk: lit left, dark right, roots */
  const tx=37;q.fillStyle='#3a2414';q.fillRect(tx-2,46,14,26);q.fillStyle='#6e4a2c';q.fillRect(tx,46,10,26);q.fillStyle='#8a6240';q.fillRect(tx,46,3,26);q.fillStyle='#4e3220';q.fillRect(tx+7,46,3,26);
  q.fillStyle='#4e3220';q.fillRect(tx-5,68,6,4);q.fillRect(tx+9,68,6,4);for(let i=0;i<5;i++){q.fillStyle='rgba(0,0,0,.25)';q.fillRect(tx+1+R()*7|0,48+R()*20|0,2,3)}
  q.drawImage(shade(m,84,92,OAKP[v%3],32,22,30),0,0);
  for(let i=0;i<14;i++){const a=R()*6.28,d=R()*20;q.fillStyle=OAKP[v%3][5];q.fillRect((36+Math.cos(a)*d)&~1,(26+Math.sin(a)*d*.8)&~1,2,2)} /* sunlit leaves */
  return c}
 const PINEP=['#0e2a14','#143a1c','#1c4c24','#24602c','#2e7436','#3e8a44'];
 function pineS(v){const c=mk(64,92),q=c.getContext('2d'),m=mk(64,92),mq=m.getContext('2d');mq.fillStyle='#000';
  for(let k=0;k<5;k++){const w=26-k*4.5+R()*2,ty=66-k*12;mq.beginPath();mq.moveTo(32-w,ty);mq.lineTo(32,ty-22);mq.lineTo(32+w,ty);mq.fill()}
  q.fillStyle='#3a2414';q.fillRect(28,60,9,24);q.fillStyle='#6e4a2c';q.fillRect(29,60,6,24);q.fillStyle='#8a6240';q.fillRect(29,60,2,24);
  q.drawImage(shade(m,64,92,PINEP,24,30,30,.3),0,0);for(let k=0;k<5;k++){q.fillStyle='rgba(0,0,0,.18)';q.fillRect(14+k*2,66-k*12,36-k*4,2)}return c}
 function bushS(v){const c=mk(36,26),m=mk(36,26),mq=m.getContext('2d');mq.fillStyle='#000';mq.beginPath();mq.arc(12,15,9,0,7);mq.arc(23,15,9,0,7);mq.arc(18,10,8,0,7);mq.fill();
  const q=c.getContext('2d');q.drawImage(shade(m,36,26,OAKP[v%3],14,8,14),0,0);if(v%2){for(let i=0;i<4;i++){q.fillStyle='#d83a3a';q.fillRect(8+R()*20|0,8+R()*10|0,2,2)}}return c}
 const S={oak:[],pine:[],bush:[]};const get=(k,v)=>{const L=S[k],f=k==='oak'?oakS:k==='pine'?pineS:bushS;while(L.length<6)L.push(f(L.length));return L[Math.abs(v|0)%6]};
 /* stamp a tree with its base point (x, y) as the old trees used: trunk from y to y+28 */
 function oak(g,x,y,v){g.fillStyle='rgba(0,0,0,.24)';g.beginPath();g.ellipse(x+8,y+27,26,7,0,0,7);g.fill();g.drawImage(get('oak',v==null?(x*7+y*3):v),Math.round(x-42),Math.round(y-46))}
 function pine(g,x,y,v){g.fillStyle='rgba(0,0,0,.24)';g.beginPath();g.ellipse(x+7,y+25,20,6,0,0,7);g.fill();g.drawImage(get('pine',v==null?(x*5+y*3):v),Math.round(x-32),Math.round(y-58))}
 function bush(g,x,y,v){g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(x+4,y+9,15,4,0,0,7);g.fill();g.drawImage(get('bush',v==null?(x+y):v),Math.round(x-18),Math.round(y-15))}
 /* cobbles in rows: each stone lit top-left, shadowed bottom-right, a little moss */
 function cobble(g,w,h,cols){g.fillStyle='#4e4a42';g.fillRect(0,0,w,h);for(let y=0,r=0;y<h;y+=9,r++)for(let x=-(r%2)*7;x<w;){const sw=9+Math.floor(R()*6);g.fillStyle=pk(cols);g.fillRect(x+1,y+1,sw-2,7);
   g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x+1,y+1,sw-2,1);g.fillRect(x+1,y+1,1,6);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+1,y+7,sw-2,1);g.fillRect(x+sw-2,y+2,1,6);
   if(R()<.06){g.fillStyle='#5a7a3a';g.fillRect(x+sw-3,y+6,2,2)}x+=sw}}
 const ACP=['#26380e','#344c14','#42601a','#507220','#62862a','#7a9c38'];
 function acaciaS(v){const c=mk(104,72),q=c.getContext('2d'),m=mk(104,72),mq=m.getContext('2d');mq.fillStyle='#000';
  for(let i=0;i<6;i++){mq.beginPath();mq.ellipse(52+(R()-.5)*44,20+(R()-.5)*8,22+R()*12,7+R()*3,0,0,7);mq.fill()}
  q.strokeStyle='#3a2414';q.lineWidth=6;q.lineCap='round';q.beginPath();q.moveTo(52,70);q.lineTo(52,44);q.lineTo(38,24);q.moveTo(52,44);q.lineTo(68,26);q.stroke();
  q.strokeStyle='#6e4a2c';q.lineWidth=3;q.beginPath();q.moveTo(51,70);q.lineTo(51,44);q.lineTo(37,24);q.moveTo(51,44);q.lineTo(67,26);q.stroke();
  q.drawImage(shade(m,104,72,ACP,40,10,40,.3),0,0);return c}
 S.acacia=[];
 /* the special trees, in the same shaded style: maple (autumn red), yew (dark, tall), magic (violet, pale bark), willow (drooping) */
 const SPP={maple:['#4a1408','#7a2410','#a8381a','#c8541e','#e07830','#f0a050'],yew:['#0a2010','#10301a','#183e22','#204c2a','#2a5c32','#386a3c'],
  magic:['#1a1050','#2a1c7a','#3a2a9a','#5244c0','#6e60dc','#9a8cf0'],doak:['#0a140c','#0f1c12','#152418','#1b2e1e','#223826','#2c4430'],willow:['#1e3a12','#2a5018','#3a6a22','#4a802c','#5e9638','#7cb04c']};
 function spS(k,v){const c=mk(84,92),q=c.getContext('2d'),m=mk(84,92),mq=m.getContext('2d');mq.fillStyle='#000';
  if(k==='yew'){for(let i=0;i<5;i++){const w=30-i*5+R()*2,ty=70-i*12;mq.beginPath();mq.moveTo(42-w,ty);mq.lineTo(42,ty-26);mq.lineTo(42+w,ty);mq.fill()}
   q.fillStyle='#2a1a0e';q.fillRect(37,62,11,24);q.fillStyle='#4e3220';q.fillRect(38,62,8,24);q.fillStyle='#6a4a30';q.fillRect(38,62,2,24);q.drawImage(shade(m,84,92,SPP.yew,32,30,32,.3),0,0);return c}
  const bark=k==='magic'?['#8a8a9a','#c8c8d8','#e8e8f4','#a0a0b4']:k==='doak'?['#140e0a','#2a2018','#3a2e22','#1e1610']:['#3a2414','#6e4a2c','#8a6240','#4e3220'];
  const L=[[42,32,k==='willow'?22:25]];for(let i=0;i<7;i++){const a=i/7*6.28+R()*.6,d=14+R()*6;L.push([42+Math.cos(a)*d,30+Math.sin(a)*d*.7,10+R()*7])}for(const [x,y,r] of L){mq.beginPath();mq.arc(x,y,r,0,7);mq.fill()}
  if(k==='willow')for(let x=16;x<70;x+=4){const h=18+R()*22-Math.abs(x-42)*.2;mq.fillRect(x,36,3,h+10)} /* the hanging fronds */
  const tx=37;q.fillStyle=bark[0];q.fillRect(tx-2,46,14,26);q.fillStyle=bark[1];q.fillRect(tx,46,10,26);q.fillStyle=bark[2];q.fillRect(tx,46,3,26);q.fillStyle=bark[3];q.fillRect(tx+7,46,3,26);
  q.drawImage(shade(m,84,92,SPP[k],32,22,32,k==='willow'?.5:.35),0,0);
  if(k==='willow')for(let x=18;x<68;x+=4){q.fillStyle='rgba(0,0,0,.16)';q.fillRect(x+2,40,1,30)} /* strands */
  for(let i=0;i<14;i++){const a=R()*6.28,d=R()*20;q.fillStyle=SPP[k][5];q.fillRect((36+Math.cos(a)*d)&~1,(24+Math.sin(a)*d*.8)&~1,2,2)}
  if(k==='magic')for(let i=0;i<8;i++){q.fillStyle='#e8e0ff';q.fillRect((20+R()*44)&~1,(12+R()*40)&~1,2,2)} /* sparkles */
  return c}
 function tree(g,x,y,k,v){if(!SPP[k])return (k==='tree'?pine:oak)(g,x,y,v);g.fillStyle='rgba(0,0,0,.24)';g.beginPath();g.ellipse(x+8,y+27,k==='willow'?30:26,7,0,0,7);g.fill();
  const L=S[k]||(S[k]=[]);while(L.length<4)L.push(spS(k,L.length));g.drawImage(L[Math.abs(Math.floor(v==null?(x*7+y*3):v))%4],Math.round(x-42),Math.round(y-46))}
 function acacia(g,x,y,v){g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x+12,y+26,40,8,0,0,7);g.fill();const L=S.acacia;while(L.length<6)L.push(acaciaS(L.length));g.drawImage(L[Math.abs(Math.floor(v==null?(x*3+y):v))%6],Math.round(x-52),Math.round(y-44))}
 /* a dirt path where on(x, y): noise-shaded earth, the edges worn darker and ragged, pebbles */
 function path(g,w,h,on,ramp,ox,oy){ramp=ramp||['#5e4a30','#6e5638','#7a6040','#866c4a','#927652'];for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){if(!on(x+2,y+2))continue;
   const edge=!on(x-4,y+2)||!on(x+8,y+2)||!on(x+2,y-4)||!on(x+2,y+8);if(edge&&R()<.35)continue;let t=fbm((x+ox)/40,(y+oy)/40,3)+(R()-.5)*.3;if(edge)t-=.35;
   g.fillStyle=ramp[Math.max(0,Math.min(ramp.length-1,Math.floor(t*ramp.length)))];g.fillRect(x,y,4,4)}
  for(let i=0;i<w*h/500;i++){const x=R()*w|0,y=R()*h|0;if(!on(x,y))continue;g.fillStyle=pk(['#9a8a70','#a89a80','#5a4630']);g.fillRect(x,y,2,2);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x,y,1,1)}}
 /* sea water: shallow turquoise at the shore to deep blue, with soft swells */
 const SEA=['#1e5a86','#245f8c','#286a98','#2e74a4','#3680b0','#3e8cba','#4a9cc4','#5aaccc'];
 function sea(x,y,d,r){const t=1-Math.min(1,d/260)+(fbm(x/120,y/60,41)-.5)*.35+(r-.5)*.1;return SEA[Math.max(0,Math.min(7,Math.floor(t*8)))]}
 return {bio,bioW,gcol,tree,sea,hash,vn,fbm,ground,tufts,oak,pine,bush,acacia,path,cobble,GRASS,get}})();
/* small scenery in 3D (it2, 2026-12-08): rocks, flowers, mushrooms, ferns, tall grass, bushes, reeds and cattails, stumps, logs, mounds
   and old bones. Each area's builder still paints them on its 2D picture, but records them here (PROPS[zone]) after taking the
   3D ground picture (TGRZ) without them; drawWorld3 stands them up as little models */
const PROPS={},prop=(z,k,x,y,o)=>(PROPS[z]=PROPS[z]||[]).push(Object.assign({k,x:Math.round(x),y:Math.round(y),v:Math.random()*4|0},o||{}));
const PRM={
 rock:q=>grp3({k:q.s||1},sph3(0,2.6,0,6,q.c||'#8a8a8a',{n:6,m:4,sy:.6,sz:.8}),sph3(5,1.4,3,3,q.c2||'#767676',{n:5,m:3,sy:.7})),
 flower:q=>{const r=[];for(const [x,z,h] of [[0,0,6],[-2,1.5,4.5],[2,-1,5]])r.push(...box3(x-.3,0,z-.3,x+.3,h,z+.3,'#3e7a2a'),...sph3(x,h+.8,z,1.5,q.c,{n:6,m:4}),...sph3(x,h+1.2,z,.6,'#ffe060',{n:4,m:3}));return r},
 shroom:q=>[].concat(lat3(0,0,0,1.2,1,4,6,'#e8e0d0'),sph3(0,4.4,0,3.6,q.c||'#c83030',{n:8,m:4,sy:.55}),q.c&&q.c!=='#c83030'?[]:[].concat(sph3(1.5,5.7,1,.7,'#fff',{n:4,m:3}),sph3(-1.4,5.5,-.6,.6,'#fff',{n:4,m:3}))),
 fern:q=>{const r=[];for(let k=0;k<6;k++)r.push(...grp3({rz:.8,ry:k*Math.PI/3+.3},box3(0,-.2,-1.3,9,.2,1.3,k%2?(q.c||'#2e7a2a'):'#3a8a30')));return r},
 grass:q=>{const C=q.cs||['#4e8a32','#5ea040','#3e7a2a'],r=[];for(let k=0;k<7;k++){const a=k*.9,d=1.6;r.push(...grp3({rz:(k%3-1)*.22,ry:a,x:Math.cos(a)*d,z:Math.sin(a)*d},box3(-.4,0,-.4,.4,7+(k*37)%5,.4,C[k%3])))}return q.s?grp3({k:q.s},r):r},
 bush:q=>[].concat(sph3(-4,5,0,6,'#3e7228',{n:7,m:5}),sph3(4,4.5,1,5.5,'#4a7a28',{n:7,m:5}),sph3(0,8,-1,5,'#5e9a34',{n:7,m:5}),q.b?[].concat(sph3(-3,7,5,.9,q.b,{n:4,m:3}),sph3(3,5,5.4,.9,q.b,{n:4,m:3})):[]),
 reed:q=>{const r=[];for(let k=0;k<6;k++){const x=(k%3-1)*2.2,z=(k/3|0)*2.4-1.2,h=10+(k*5)%7;r.push(...grp3({rz:(k%3-1)*.12},box3(x-.35,0,z-.35,x+.35,h,z+.35,k%2?'#4e8a32':'#5a9638')));if(k%2===0)r.push(...lat3(x+(k%3-1)*h*.12,h-1,z,.95,.95,3.6,6,'#6a4024'))}return r},
 stump:q=>[].concat(lat3(0,0,0,4.6,4,5,8,'#6e4c2c'),lat3(0,5,0,4,3.6,.25,8,'#c8a070')),
 log:q=>grp3({rz:Math.PI/2,y:3.2*(q.s||1),k:q.s||1},lat3(0,-11,0,3.2,3.2,22,8,'#6e4c2c'),lat3(0,-11.2,0,2.9,2.9,.2,8,'#c8a070'),lat3(0,11,0,2.9,2.9,.2,8,'#c8a070')),
 mound:q=>[].concat(lat3(0,0,0,9,2.5,22,7,'#a87848'),sph3(0,22,0,2.6,'#b88858',{n:6,m:4})),
 bones:q=>grp3({ry:.6},bone3(.55,'#e8e0cc'),grp3({x:2,z:3,ry:1.3},bone3(.45,'#ddd6c0')))};
function props3(z,px,py){const o=WO[z],R=760*VFR;for(const q of PROPS[z]){const wx=o[0]+q.x,wy=o[1]+q.y;if(Math.abs(wx-px)>R||Math.abs(wy-py)>R||RLD&&foBare(wx,wy))continue;
 UP3.push({wx,wy,f:()=>{OX3=o[0];OY3=o[1];U3(q.x,q.y);if(q.k!=='flower'&&q.k!=='grass'&&q.k!=='reed')sh3(q.x,q.y,q.k==='log'?11*(q.s||1):q.k==='bush'?9:q.k==='mound'?9:q.k==='rock'?6:3);
  m3('pr:'+q.k+':'+(q.c||'')+':'+(q.b||'')+':'+(q.cs?q.cs[0]:'')+':'+(q.s||''),()=>PRM[q.k](q),q.x,q.y,CAMYAW+(q.v%4)*Math.PI/2,8,false,{st:1})}})}}
const townBg=document.createElement('canvas');townBg.width=W;townBg.height=H;let TGR0=null; /* TGR0: the town's ground only, for 3D (the buildings and props stand up instead) */
const TLAMP=[[240,318],[566,250],[238,398],[548,402]]; /* lantern posts (base point) */
const TTORCH=[[358,50],[442,50]];                      /* the north gate's torches */
const NTORCH=[[344,96],[456,96]];                      /* the dungeon keep's torches, on the north road */
const TCHIM=[];                                         /* chimney tops, filled in as buildings are drawn */
const TTREE=[[228,500],[100,480],[205,545],[30,400],[262,540],[110,540],[26,286],[20,346],[70,505],[60,450],[150,486],[190,462],[20,548]]; /* it2 (2026-12-11): the ones by the house moved away from it */
CHOPT[0]=TTREE.map(([x,y])=>({x,y,k:'oak'}));
(function(){
 const g=townBg.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)];
 const px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
 /* grass in 4 px blocks, with lighter and darker patches */
 ART.ground(g,W,H,'bio',0,0); /* the town is at the world's 0, 0 */
 /* cobbled plaza and paths, with a ragged dirt edge */
 const PATHS=[[[400,330],[300,272],[195,216],[150,196]],[[400,330],[400,0]],[[400,330],[500,272],[608,216],[650,196]],
  [[400,330],[270,362],[190,370],[150,372]],[[400,330],[540,392],[606,440],[624,504],[712,516]],[[400,330],[400,436]],[[560,346],[680,347],[830,347]],[[150,196],[70,204],[-30,206]]];
 const shape=(c,ex,col)=>{const q=c.getContext('2d');q.fillStyle=q.strokeStyle=col;q.lineCap=q.lineJoin='round';
  q.beginPath();q.ellipse(400,330,172+ex,104+ex,0,0,7);q.fill();
  q.lineWidth=38+ex*2;PATHS.forEach(L=>{q.beginPath();L.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.stroke()})};
 const ms=mk();shape(ms,0,'#000');const md=ms.getContext('2d').getImageData(0,0,W,H).data;
 const inPath=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&md[((y|0)*W+(x|0))*4+3]>0;
 const dc=mk(),dq=dc.getContext('2d');shape(dc,9,'#7d6444');
 for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4)if(!inPath(x+2,y+2)&&Math.random()<.45)dq.clearRect(x,y,4,4);
 dq.globalCompositeOperation='source-atop';for(let i=0;i<2500;i++){dq.fillStyle=pick(['#6e5638','#8f7650','#735a3a']);dq.fillRect(Math.random()*W|0,Math.random()*H|0,2,2)}
 g.drawImage(dc,0,0);
 const sc=mk(),sq=sc.getContext('2d');ART.cobble(sq,W,H,['#a8a090','#9c9484','#b2aa98','#948c7c','#aaa292','#a09888','#b4aa96','#8e8678']);
 /* a ring of pale stones around the fountain */
 for(let a=0;a<Math.PI*2;a+=.11){sq.fillStyle=pick(['#c8c0ac','#d0c8b4']);sq.fillRect(400+Math.cos(a)*64-3,322+Math.sin(a)*64-3,7,6)}
 sq.globalCompositeOperation='destination-in';sq.drawImage(ms,0,0);g.drawImage(sc,0,0);
 /* things on the grass, kept off paths, buildings, trees and villagers */
 const BLDR=[[618,224,144,100],[638,394,144,100],[34,16,232,146],[534,16,232,146],[340,0,120,70],[270,96,64,40],[64,346,104,56],[294,412,212,132],[452,166,108,66]];
 const free=(x,y,r)=>!inPath(x,y)&&!BLDR.some(([a,b,c,d])=>x>a-r&&x<a+c+r&&y>b-r&&y<b+d+r)&&!TTREE.some(([tx,ty])=>Math.hypot(tx-x,ty-y)<28+r)&&
  !NPCS.some(n=>!n.z&&Math.hypot(n.x-x,n.y-y)<20+r)&&!TLAMP.some(([lx,ly])=>Math.hypot(lx-x,ly-y)<14+r)&&y>36&&y<H-30;
 const spot=(r,n,fn)=>{let k=0;for(let i=0;i<n*8&&k<n;i++){const x=8+Math.random()*(W-16),y=8+Math.random()*(H-16);if(free(x,y,r)){fn(Math.round(x),Math.round(y));k++}}};
 ART.tufts(g,W,H,700,(x,y)=>free(x,y,2),true);
 [[302,290],[520,376],[186,368],[612,228]].forEach(([x,y])=>{g.fillStyle='#3e5a6e';g.beginPath();g.ellipse(x,y,15,6,0,0,7);g.fill();g.fillStyle='#5a7f9a';g.beginPath();g.ellipse(x,y-1,12,4,0,0,7);g.fill();px(x-6,y-3,5,1,'#a8c8e0')});
 /* fountain basin (the water itself is animated) */
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(404,330,52,46,0,0,7);g.fill();
 const oct=(r,col,dy)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;g.lineTo(400+Math.cos(a)*r,322+(dy||0)+Math.sin(a)*r)}g.fill()};
 oct(50,'#6e6e78',2);oct(48,'#9a9aa4');oct(44,'#b4b4bc');oct(40,'#2e5e90');
 TGR0=document.createElement('canvas');TGR0.width=W;TGR0.height=H;TGR0.getContext('2d').drawImage(townBg,0,0);
 /* flowers and pebbles after the 3D ground (TGR0): in 3D they stand up as models (it2, 2026-12-08) */
 spot(6,55,(x,y)=>{const c=pick(['#e84848','#f0d040','#e070c0','#ffffff','#8ab0ff']);prop(0,'flower',x,y+5,{c});for(let k=0;k<4;k++){const fx=x+(k%2)*5-2,fy=y+Math.floor(k/2)*4-2;px(fx,fy,3,3,c);px(fx+1,fy+1,1,1,'#ffe060')}px(x,y+5,1,3,'#2e6a22')});
 spot(5,26,(x,y)=>{prop(0,'rock',x+3,y+3,{s:.6});px(x-1,y+3,8,2,'rgba(0,0,0,.25)');px(x,y,7,4,'#8a8a8a');px(x+1,y,4,1,'#b0b0b0');px(x+5,y+2,2,2,'#6a6a6a')});
 /* town wall along the top, with a sign board for the title */
 px(0,0,372,34,'#5a564e');px(428,0,W-428,34,'#5a564e');for(let y=0;y<34;y+=8)for(let x=-((y/8)%2)*10;x<W;x+=20){if(x+20>372&&x<428)continue;px(x+1,y+1,18,6,pick(['#6e6a60','#76726a','#686459']));px(x+1,y+1,18,1,'rgba(255,255,255,.12)')}
 px(0,34,372,4,'rgba(0,0,0,.3)');px(428,34,W-428,4,'rgba(0,0,0,.3)');px(156,1,148,23,'#3a2414');px(158,3,144,19,'#7a5634');px(158,3,144,2,'#9a7650');
 /* the north gate: two stone towers either side of the road out of town */
 for(const tx0 of [348,428]){px(tx0+2,66,24,5,'rgba(0,0,0,.3)');px(tx0,0,24,66,'#5c5c66');for(let y=2,r=0;y<64;y+=8,r++)for(let x=tx0-(r%2)*6;x<tx0+24;x+=12){const a=Math.max(tx0,x+1);px(a,y,Math.min(10,tx0+24-a),6,pick(['#6a6a74','#62626c','#70707a']))}px(tx0-2,0,28,5,'#4a4a52')}
 px(296,100,4,30,'#5e3e22');px(270,96,64,15,'#3a2414');px(271,97,62,13,'#7a5634');px(271,97,62,1,'#9a7650');
 g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('^ DUNGEON',303,107);g.fillStyle='#f8e0a0';g.fillText('^ DUNGEON',302,106);
 /* timber-framed buildings */
 function bld(x,y,w,h,o){
  px(x+8,y+h,w,8,'rgba(0,0,0,.28)');px(x+w,y+20,8,h-12,'rgba(0,0,0,.2)');
  px(x-2,y+h-14,w+4,14,'#5e594f');for(let i=0,k=0;i<w+4;i+=12,k++){px(x-1+i,y+h-13,11,6,pick(['#7d776b','#857f72','#746e63']));px(x+5+i,y+h-6,11,5,pick(['#7d776b','#857f72','#746e63']))}
  px(x,y+18,w,h-32,o.wall);for(let i=0;i<160;i++)px(x+Math.random()*(w-2),y+18+Math.random()*(h-34),2,2,Math.random()<.5?'rgba(0,0,0,.06)':'rgba(255,255,255,.08)');
  const bm=o.beam;px(x,y+18,w,5,bm);px(x,y+h-19,w,5,bm);px(x,y+18,6,h-32,bm);px(x+w-6,y+18,6,h-32,bm);px(x+w*.3-3,y+18,6,h-32,bm);px(x+w*.7-3,y+18,6,h-32,bm);
  [x+w*.15,x+w*.85].forEach(cx=>{const ww=24,wh=22,wx=Math.round(cx-ww/2),wy=y+40;
   px(wx-3,wy-3,ww+6,wh+6,'#2e1c10');px(wx,wy,ww,wh,'#e8b850');px(wx,wy,ww,wh/2,'#f4d478');px(wx+2,wy+2,4,6,'rgba(255,255,255,.5)');
   px(wx+ww/2-1,wy,2,wh,'#2e1c10');px(wx,wy+wh/2-1,ww,2,'#2e1c10');
   px(wx-3,wy+wh+3,ww+6,5,'#6a4426');for(let k=0;k<6;k++){px(wx-1+k*5,wy+wh,3,3,pick(['#e04848','#f0d040','#e070c0','#ffffff']));px(wx+k*5,wy+wh+2,1,1,'#2e6a22')}});
  const dx=x+w/2-15,dy=y+h-46;px(dx-3,dy-4,36,46,'#2e1c10');px(dx,dy,30,42,o.door);for(let k=0;k<4;k++)px(dx+4+k*7,dy+1,1,41,'rgba(0,0,0,.3)');
  px(dx,dy+8,12,3,'#2a2a2a');px(dx,dy+30,12,3,'#2a2a2a');px(dx+24,dy+22,3,3,'#e8c040');px(dx-6,y+h,42,5,'#8a8478');px(dx-6,y+h,42,1,'#a8a294');
  g.fillStyle=o.roof;g.beginPath();g.moveTo(x-14,y+24);g.lineTo(x+16,y-16);g.lineTo(x+w-16,y-16);g.lineTo(x+w+14,y+24);g.fill();
  for(let ry=y-12,k=0;ry<y+22;ry+=6,k++){const f=(ry-(y-16))/40,l=x+16-30*f,r=x+w-16+30*f;px(l,ry,r-l,1,o.roofDk);px(l,ry+1,r-l,1,o.roofHi);for(let sx=l+(k%2)*6;sx<r-2;sx+=12)px(sx,ry+1,1,5,o.roofDk)}
  px(x+12,y-19,w-24,5,o.roofDk);px(x-14,y+22,w+28,3,o.roofDk);px(x,y+25,w,4,'rgba(0,0,0,.3)');
  {const gr=g.createLinearGradient(x-14,0,x+w+14,0);gr.addColorStop(0,'rgba(255,240,200,.16)');gr.addColorStop(.5,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.2)');g.fillStyle=gr;g.beginPath();g.moveTo(x-14,y+24);g.lineTo(x+16,y-16);g.lineTo(x+w-16,y-16);g.lineTo(x+w+14,y+24);g.fill();
   const gw=g.createLinearGradient(x,0,x+w,0);gw.addColorStop(0,'rgba(255,240,200,.08)');gw.addColorStop(1,'rgba(0,0,0,.14)');g.fillStyle=gw;g.fillRect(x,y+29,w,h-43)}
  if(o.chim!=null){const cx=x+o.chim;px(cx,y-34,16,26,'#7a4a3a');for(let r=0;r<5;r++)px(cx,y-30+r*5,16,1,'#5a3428');px(cx-2,y-36,20,4,'#4a2c22');TCHIM.push([cx+8,y-38])}
  if(o.lab){px(x+w/2-46,y+28,92,18,'#2e1c10');px(x+w/2-44,y+30,88,14,'#7a5634');px(x+w/2-44,y+30,88,1,'#9a7650');
   g.font='bold 11px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText(o.lab,x+w/2+1,y+42);g.fillStyle='#f8e0a0';g.fillText(o.lab,x+w/2,y+41)}
  if(o.icon){px(x+w-4,y+32,22,3,'#2a2a2a');px(x+w+5,y+35,1,4,'#2a2a2a');px(x+w+15,y+35,1,4,'#2a2a2a');px(x+w+2,y+39,18,18,'#2e1c10');px(x+w+3,y+40,16,16,'#8a6038');o.icon(x+w+11,y+48)}
 }
 bld(50,52,200,100,{wall:'#b49a76',beam:'#4a2e1a',roof:'#8a3a2a',roofDk:'#5e2418',roofHi:'#a8523e',door:'#6a4226',chim:150,lab:'WEAPONS',
  icon:(x,y)=>{g.strokeStyle='#d8dce8';g.lineWidth=2;g.beginPath();g.moveTo(x-5,y-5);g.lineTo(x+5,y+5);g.moveTo(x+5,y-5);g.lineTo(x-5,y+5);g.stroke();px(x-6,y+3,4,2,'#8b5a2b');px(x+2,y+3,4,2,'#8b5a2b')}});
 bld(550,52,200,100,{wall:'#c8c2b4',beam:'#34344a',roof:'#46587a',roofDk:'#2e3a52',roofHi:'#5e7298',door:'#4a4a5e',chim:40,lab:'ARMOUR',
  icon:(x,y)=>{g.fillStyle='#9aa4c0';g.beginPath();g.moveTo(x-6,y-6);g.lineTo(x+6,y-6);g.lineTo(x+6,y+1);g.lineTo(x,y+7);g.lineTo(x-6,y+1);g.fill();px(x-1,y-5,2,10,'#e8c040')}});
 /* Shifty Sid's covered cart (he has no shop) */
 {const x=70,y=360;px(x-4,y+34,96,6,'rgba(0,0,0,.25)');px(x,y+10,88,24,'#6a4226');px(x,y+10,88,3,'#8a5a32');for(let k=0;k<4;k++)px(x+4+k*22,y+14,1,18,'#4a3018');
  g.fillStyle='#4a3a5a';g.beginPath();g.moveTo(x-6,y+14);g.quadraticCurveTo(x+44,y-22,x+94,y+14);g.fill();g.fillStyle='#5e4a72';g.beginPath();g.moveTo(x,y+12);g.quadraticCurveTo(x+44,y-14,x+88,y+12);g.fill();
  for(let k=0;k<5;k++)px(x+2+k*18,y+12,10,6,k%2?'#4a3a5a':'#c8a040');
  for(const wx of [x+14,x+72]){g.fillStyle='#3a2414';g.beginPath();g.arc(wx,y+36,9,0,7);g.fill();g.fillStyle='#7a5634';g.beginPath();g.arc(wx,y+36,6,0,7);g.fill();px(wx-1,y+35,2,2,'#3a2414')}
  px(x+92,y+20,20,4,'#5a3d22')}
 bld(310,440,180,90,{wall:'#e4d6b8',beam:'#5a3a22',roof:'#7a4a3a',roofDk:'#5a3428',roofHi:'#9a604c',door:'#7a2e2a',chim:130,lab:' '});
 /* Pip's general store stall */
 px(464,226,96,6,'rgba(0,0,0,.25)');px(466,178,6,50,'#5e3e22');px(548,178,6,50,'#5e3e22');px(460,210,100,18,'#8a6038');px(460,210,100,2,'#a87a4a');px(460,226,100,2,'#5e3e22');
 for(let i=0;i<7;i++){px(456+i*16,166,16,16,i%2?'#ece4cc':'#3a7ab0');g.fillStyle=i%2?'#ece4cc':'#3a7ab0';g.beginPath();g.arc(464+i*16,182,8,0,Math.PI);g.fill()}
 px(456,164,112,3,'#2a4a70');
 [[470,204,'#d04030'],[478,205,'#e05040'],[474,200,'#c83828']].forEach(([x,y,c])=>{g.fillStyle=c;g.beginPath();g.arc(x,y,4,0,7);g.fill()});
 px(492,198,14,10,'#c8964a');px(494,200,10,2,'#e0b070');px(516,196,7,12,'rgba(200,230,255,.7)');px(526,198,7,10,'rgba(255,200,120,.7)');px(538,200,12,8,'#8a6a3a');
 /* props */
 const barrel=(x,y)=>{px(x-1,y+16,16,3,'rgba(0,0,0,.25)');px(x,y,14,17,'#7a4e2a');px(x+2,y,2,17,'#8e5e34');px(x,y+3,14,2,'#3a3a3a');px(x,y+12,14,2,'#3a3a3a');px(x+1,y-1,12,2,'#5a3a1e')};
 const crate=(x,y)=>{px(x-1,y+14,18,3,'rgba(0,0,0,.25)');px(x,y,16,14,'#a07840');px(x,y,16,2,'#c09858');px(x,y+6,16,1,'#6e5028');g.strokeStyle='#6e5028';g.lineWidth=1;g.beginPath();g.moveTo(x+1,y+1);g.lineTo(x+15,y+13);g.stroke()};
 const sack=(x,y)=>{px(x,y+10,12,2,'rgba(0,0,0,.25)');g.fillStyle='#c8b080';g.beginPath();g.ellipse(x+6,y+6,6,6,0,0,7);g.fill();px(x+4,y-1,4,3,'#a89060')};
 const bench=(x,y)=>{px(x,y+9,36,3,'rgba(0,0,0,.25)');px(x,y,36,5,'#8a6038');px(x,y,36,1,'#a87a4a');px(x+3,y+5,3,6,'#5e3e22');px(x+30,y+5,3,6,'#5e3e22');px(x,y-8,36,3,'#7a5030')};
 barrel(60,166);barrel(76,172);crate(232,166);
 px(206,182,22,4,'rgba(0,0,0,.3)');px(208,172,18,6,'#3a3a42');px(204,170,6,4,'#3a3a42');px(212,178,10,6,'#2a2a30');px(209,172,16,1,'#6a6a74');
 px(592,186,12,3,'rgba(0,0,0,.25)');px(597,166,2,20,'#5e3e22');px(590,168,16,12,'#9aa4c0');px(588,168,4,5,'#9aa4c0');px(604,168,4,5,'#9aa4c0');px(594,160,8,8,'#aab4d0');px(596,163,4,2,'#111');
 crate(730,168);crate(738,156);
 sack(262,470);sack(270,480);crate(256,488);barrel(36,520);
 bench(318,392);bench(448,392);bench(330,236);
 TLAMP.forEach(([x,y])=>{px(x-4,y+2,8,3,'rgba(0,0,0,.3)');px(x-2,y-30,4,34,'#2a2a30');px(x-4,y,8,4,'#3a3a40');px(x-6,y-42,12,14,'#2a2a30');px(x-4,y-40,8,10,'#e8c060');px(x-7,y-44,14,3,'#3a3a40')});
 /* bushes, then trees */
 [[40,172],[262,176],[536,176],[762,176],[30,412],[22,470],[520,446],[480,540],[180,540],[690,516],[702,262]].forEach(([x,y])=>{
  ART.bush(g,x,y)});
 /* signpost to the bank, by the west road */
 px(29,234,4,22,'#5e3e22');px(6,224,52,15,'#3a2414');px(7,225,50,13,'#7a5634');px(7,225,50,1,'#9a7650');
 g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('< BANK',33,235);g.fillStyle='#f8e0a0';g.fillText('< BANK',32,234);
 /* signpost to the lakeside, by the east path */
 px(767,384,4,24,'#5e3e22');px(744,374,52,15,'#3a2414');px(745,375,50,13,'#7a5634');px(745,375,50,1,'#9a7650');
 g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('LAKE >',771,385);g.fillStyle='#f8e0a0';g.fillText('LAKE >',770,384);
 tcap(g,0,TTREE);TTREE.forEach(([x,y])=>ART.oak(g,x,y));
})();
