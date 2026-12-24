/* ---- natural caverns (it2, 2026-12-23: "the mine seems way too square, make them feel like real natural underground caverns") ----
   Every cave (CVZ) gets a shape of its own: an open pocket round everything in it (rocks, ladders, monsters, the Stoneheart...), winding passages that
   join the pockets, and solid stone between. So whatever stands in a cave can always be reached; a new rock or monster carves its own room.
   cvF(z, x, y) > 0 is open floor, about how many px from the stone. Walking and monsters use it (part of the online world: + - * / and sqrt only) */
/* the essence mine's crystal clusters: [x, y, blue?] */
const ECRY=[[90,240,0],[720,120,1],[740,320,0],[90,470,1],[440,500,0],[620,500,1],[330,90,1],[200,350,0]];
const CVC=20,CVG={}; /* the grid a cave is worked out on, px; kept per cave */
/* [x, y, how wide] of every pocket */
function cvPts(z){if(z===DPZ)return DPP.concat(DPR.slice(0,4).map(r=>[r.x,r.y,r.r]));const L=[],c=CAVE[z],w=zW(z),h=zH(z);if(c.up)L.push([c.up[0]+12,c.up[1]+18,64],[c.up[0]+56,c.up[1]+40,54]);if(c.dn)L.push([c.dn[0]-14,c.dn[1]-4,70],[c.dn[0]-64,c.dn[1]-10,54]); /* the ways in and out, and where you arrive */
 if(z===10)L.push([104,SKDY,56]);if(z===SKZ)L.push([w-104,SKDY,60],[620,SKDY,76],[550,SKDY,84]); /* the Stoneheart's doors */
 for(const r of ROCKS[z])L.push([r.x,r.y+12,r.big?70:58]);for(const q of HUNT)if(q[0]===z)L.push([q[2],q[3],56]);for(const [x,y] of HOOKS[z]||[])L.push([x>w-80?x-36:x,y<90?y+44:y,44]);
 if(z===34)for(const [x,y] of ECRY)L.push([x,y,42]);
 if(z===MGZ){for(const [x,y,r] of MGPOOL)L.push([x,y,r+34]);L.push([400,318,120],[640,335,64],[400,250,150])}
 if(z===SKZ){L.push([SKC[0],SKC[1],196]);for(const [x,y] of SKPL)L.push([x,y,62]);for(const [x,y] of SKCRY)L.push([x,y,36])}
 return L}
function cvGrid(z){let G_=CVG[z];if(G_)return G_;const w=zW(z),h=zH(z),N=Math.ceil(w/CVC)+1,M=Math.ceil(h/CVC)+1,F=new Float64Array(N*M),L=cvPts(z),S=L.map(q=>[q[0],q[1],q[0],q[1],q[2]]),H=ART.hash;
 const pas=(a,b,i)=>{const mx=(a[0]+b[0])/2+(H(i,z,71)-.5)*70,my=(a[1]+b[1])/2+(H(i,z,72)-.5)*70,r=40+H(i,z,73)*10;S.push([a[0],a[1],mx,my,r],[mx,my,b[0],b[1],r])};
 /* join each pocket to the nearest one already joined, and now and then to another, so there are ways round */
 if(z===DPZ){for(let i=1;i<DPP.length;i++)pas(DPP[i-1],DPP[i],i);DPR.slice(0,4).forEach((r,i)=>pas(DPP[r.f],[r.x,r.y],40+i))} /* one way in, and a door to each room */
 const IN=[L[0]],OUT=z===DPZ?[]:L.slice(1);let n=0;const d2=(a,b)=>(a[0]-b[0])*(a[0]-b[0])+(a[1]-b[1])*(a[1]-b[1]);
 while(OUT.length){let bi=0,bj=0,bd=1e12;for(let i=0;i<OUT.length;i++)for(let j=0;j<IN.length;j++){const d=d2(OUT[i],IN[j]);if(d<bd){bd=d;bi=i;bj=j}}
  const a=OUT.splice(bi,1)[0];pas(a,IN[bj],++n);let o=null,od=1e12;for(const q of IN)if(q!==IN[bj]){const d=d2(a,q);if(d<od){od=d;o=q}}if(o&&od<300*300&&H(n,z,74)<.4)pas(a,o,100+n);IN.push(a)}
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){const x=i*CVC,y=j*CVC;let f=-1e9;
  for(const [ax,ay,bx,by,r] of S){const ux=bx-ax,uy=by-ay,q=ux*ux+uy*uy;let t=q>0?((x-ax)*ux+(y-ay)*uy)/q:0;t=t<0?0:t>1?1:t;const dx=x-ax-ux*t,dy=y-ay-uy*t,v=r-Math.sqrt(dx*dx+dy*dy);if(v>f)f=v}
  f+=(ART.vn(x/62,y/62,80+z)-.5)*30+(ART.vn(x/26,y/26,81+z)-.5)*14;
  f=Math.min(f,x-20,w-20-x,y-48,h-24-y); /* always stone round the very edge */
  if(z===10||z===SKZ){const e=z===10?x:w-x,v=Math.min(56-Math.abs(y-SKDY),130-e);if(v>f)f=v} /* but not at the Stoneheart's doors */
  F[j*N+i]=f}
 return CVG[z]={N,M,F}}
function cvF(z,x,y){const {N,M,F}=cvGrid(z);let u=x/CVC,v=y/CVC;u=u<0?0:u>N-1.001?N-1.001:u;v=v<0?0:v>M-1.001?M-1.001:v;const i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,k=j*N+i;
 return (F[k]*(1-a)+F[k+1]*a)*(1-b)+(F[k+N]*(1-a)+F[k+N+1]*a)*b}
const CVE=7,cvOK=(z,x,y)=>cvF(z,x,y)>=CVE&&(z!==SKZ||skOK(x,y)); /* CVE: how close to the stone you can stand */
/* stepping from x0, y0 to x, y: along the stone if it's in the way */
function cvStep(z,x0,y0,x,y){if(cvOK(z,x,y))return [x,y];const gx=(cvF(z,x+5,y)-cvF(z,x-5,y))/10,gy=(cvF(z,x,y+5)-cvF(z,x,y-5))/10,q=gx*gx+gy*gy;
 if(q>.01){const k=(CVE+.6-cvF(z,x,y))/q,nx=x+gx*k,ny=y+gy*k,dx=nx-x0,dy=ny-y0,sx=x-x0,sy=y-y0;if(dx*dx+dy*dy<=(sx*sx+sy*sy)*1.2+4&&cvOK(z,nx,ny))return [nx,ny]}
 if(cvOK(z,x,y0))return [x,y0];if(cvOK(z,x0,y))return [x0,y];return [x0,y0]}
/* ---- looks (show only) ---- the torches: where the stone meets the floor, along the far side */
const CVT={};
function cvTorch(z){if(CVT[z])return CVT[z];const w=zW(z),h=zH(z),L=[];for(const fx of w>1000?[.06,.2,.35,.5,.64,.78,.93]:[.1,.36,.63,.88])for(const y0 of w>1000?[50,430]:[50]){const x=fx*w;for(let y=y0;y<h-60;y+=4)if(cvF(z,x,y)<4&&cvF(z,x,y+4)>=4&&cvF(z,x,y+40)>=4){if(!L.some(q=>Math.hypot(q[0]-x,q[1]-y)<150))L.push([x,y-26]);break}}
 {const x=.3*w;for(let y=h*.55;y<h-60;y+=4)if(cvF(z,x,y)<4&&cvF(z,x,y+4)>=4&&cvF(z,x,y+40)>=4){L.push([x,y-26]);break}}return CVT[z]=L}
/* the dark of the stone over a cave's painted floor: g = its canvas, cv = its px per world px */
function cvDark(g,z,c){const w=zW(z),h=zH(z),K=4,m=document.createElement('canvas');m.width=Math.ceil(w/K);m.height=Math.ceil(h/K);const q=m.getContext('2d'),I=q.createImageData(m.width,m.height),[r,e,b]=rgb3(shade(c,-26));
 for(let j=0;j<m.height;j++)for(let i=0;i<m.width;i++){const f=cvF(z,i*K+2,j*K+2),a=f<0?1:f<34?.62*(1-f/34)*(1-f/34):0,p=(j*m.width+i)*4,d=Math.max(0,Math.min(1,1+f/60));I.data[p]=r*d;I.data[p+1]=e*d;I.data[p+2]=b*d;I.data[p+3]=Math.round(a*255)}
 q.putImageData(I,0,0);g.save();g.imageSmoothingEnabled=true;g.drawImage(m,0,0,w,h);g.restore()}
/* the stones along the edge: [x, y, which look, size, how tall] */
const CVW={};
function cvWalls(z){if(CVW[z])return CVW[z];const w=zW(z),h=zH(z),L=[],H=ART.hash,near=(x,y,d)=>L.some(q=>Math.abs(q[0]-x)<d&&Math.abs(q[1]-y)<d&&Math.hypot(q[0]-x,q[1]-y)<d);
 const row=(lv,sp,sz,n)=>{for(let y=4;y<h+30;y+=6)for(let x=-6;x<w+12;x+=6){const f=cvF(z,x,y);if(Math.abs(f-lv)>5||skGap(z,x,y)||near(x,y,sp))continue;const gx=cvF(z,x+6,y)-cvF(z,x-6,y),gy=cvF(z,x,y+6)-cvF(z,x,y-6),q=Math.hypot(gx,gy)||1,
   up=gy/q; /* 1: floor on this side of it (a far wall, tall), -1: floor behind it (a near wall: low, or it would hide you) */
   L.push([x,y,Math.floor(H(x,y,z)*4),sz*(.85+.4*H(x,y,z+7)),up>.35?1.5:up>-.25?1:.6,n])}};
 row(-9,25,1,0);row(-34,34,1.3,1);row(-66,46,1.5,2);return CVW[z]=L}
const cvRock3=(v,c,t)=>{const a=shade(c,16),b=shade(c,4),d=shade(c,-8),y=t>1?1.75:t<1?.72:1.2;
 return v===0?[].concat(crag3(0,6*y,0,14,a,{sy:y,n:8,m:6}),crag3(-10,3,5,8,b,{}),crag3(10,3,3,7,d,{})):v===1?[].concat(crag3(-6,6*y,-2,12,b,{sy:y*1.1,n:7}),crag3(8,5*y,0,11,a,{sy:y*.9,n:7}),crag3(1,2,8,7,d,{sy:.8})):
  v===2?[].concat(crag3(0,5*y,0,13,d,{sy:y*.85,sx:1.2,n:8}),lat3(-5,4,3,5,1,16*y,6,a),lat3(6,4,1,4.4,.8,12*y,6,b)):[].concat(crag3(2,7*y,-3,12,a,{sy:y*1.15,n:8,m:6}),crag3(-9,4*y,2,9,d,{sy:y}),crag3(9,3,6,7,b,{sy:.8}))};
/* small things on the floor by the walls: stalagmites, pebbles, glowing mushrooms */
const CVD={};
function cvBits(z){if(CVD[z])return CVD[z];const w=zW(z),h=zH(z),L=[],H=ART.hash,K=cvPts(z);for(let y=60;y<h-20;y+=16)for(let x=20;x<w-20;x+=16){const f=cvF(z,x,y),r=H(x,y,z+21);if(f<9||f>24||r>.16||(z===10&&x<130||z===SKZ)&&Math.abs(y-SKDY)<48||z===SKZ&&!skOK(x,y))continue;if(K.some(q=>Math.hypot(q[0]-x,q[1]-y)<30))continue;L.push([x,y,r<.07?0:r<.12?1:2,.7+.6*H(x,y,z+22)])}return CVD[z]=L}
const cvBit3=(k,c,gl)=>k===0?[].concat(lat3(0,0,0,3.4,.3,15,6,shade(c,22)),lat3(4.4,0,1.6,2.4,.2,9,6,shade(c,12)),lat3(-3.6,0,2.4,1.9,.2,6.5,6,shade(c,16))):k===1?[].concat(crag3(0,1,0,3.4,shade(c,14),{sy:.7}),crag3(4.6,.6,2,2,shade(c,4),{sy:.7}),crag3(-4,.5,1.4,1.7,shade(c,20),{sy:.7})):
 [].concat(...[[0,0,7,2.9],[3.8,1.6,4.6,2.1],[-3.4,2,3.6,1.7]].map(([x,z,h,r])=>[].concat(lat3(x,0,z,.7,.5,h,5,'#d8d0b8'),lat3(x,h-.4,z,r,.4,r*.8,8,gl,{e:1}))));
const cvGlow=z=>z===11||z===DKM+1?'#58d8a0':z===13||z===MGZ?'#ff9a50':z===34?'#c89cff':'#6ac8e8';
function cvDraw(z,C,nearP){for(const [x,y,v,s,t,n] of cvWalls(z))if(nearP(x,y))UP3.push({wx:x,wy:y-(n?6:0),f:()=>{U3(x,y);m3('cvr:'+z+':'+v+':'+t,()=>cvRock3(v,C[2],t),x,y,CAMYAW,8,false,{st:1,sc:Math.round(s*8)/8})}});
 const gl=cvGlow(z);for(const [x,y,k,s] of cvBits(z))if(nearP(x,y))UP3.push({wx:x,wy:y,f:()=>{U3(x,y);m3('cvb:'+z+':'+k,()=>cvBit3(k,C[2],gl),x,y,CAMYAW,8,false,{st:1,sc:Math.round(s*8)/8});
  if(k===2){const g=ctx.createRadialGradient(x,y-5,1,x,y-5,22);g.addColorStop(0,gl);g.addColorStop(1,'rgba(0,0,0,0)');const o=ctx.globalCompositeOperation,a=ctx.globalAlpha;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.28;ctx.fillStyle=g;ctx.fillRect(x-22,y-27,44,44);ctx.globalAlpha=a;ctx.globalCompositeOperation=o}}})}
