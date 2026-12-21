/* the western mountains in 3D (it2, 2026-12-09: "make it look more like a mountain range"): one low-poly range of joined ridges,
   foothills by the east foot, a few higher summits with snow, running past the world's west edge so the edge is mountains, not a void.
   Heights come from rngH (for show only: never used by walking, which stops at mtnE). The mesh is made once (RNG3), and drawn
   face by face each frame, nearest last, lit like the models */
const RSUM=(()=>{const L=[],h=ART.hash;let i=0;for(let y=OWY0-160;y<OWY1+120;y+=210+h(i,1,71)*170,i++)L.push([y,130+h(i,2,71)*230,60+h(i,3,71)*110,100+h(i,4,71)*70]);return L})(); /* summits: [y, distance west of the foot, extra height, spread] */
function rngH(x,y){const u=mtnE(y)-x;if(u<=0)return 0;const vn=ART.vn;
 const U0=(130+100*vn(y/520,3.1,41))*(1-.55*Math.exp(-((y-756)/170)*((y-756)/170))),a=u/U0; /* steeper behind the mine's mouth */
 const base=(118+70*vn(y/380,.5,43))*(a<1?a*a*(3-2*a):1-.22*Math.min(1,(a-1)/2.5)*(.4+vn(x/210,y/210,47)));
 let s=0;for(const [sy,su,sh,sw] of RSUM){const dy=(y-sy)/sw,du=(u-su)/(sw*.9),q=dy*dy+du*du;if(q<8)s+=sh*Math.exp(-q)}
 const rid=1-Math.abs(2*vn(x/120,y/150,53)-1),hill=a<.75?30*vn(x/64,y/64,59)*Math.sin(Math.PI*a/.75):0;
 let h=base*(.74+.38*rid)+s*Math.min(1,a*1.4)+hill;const t=cl((y-2380)/460,0,1),um=mtnE(y)-OWX0+460,w=cl((um-u)/(um*.28),0,1),n_=cl((y+1460)/260,0,1),p_=cl((Math.abs(y-PASSY)-100)/130,0,1);return h*(1-.8*t*t*(3-2*t))*w*w*(3-2*w)*n_*n_*(3-2*n_)*p_*p_*(3-2*p_)} /* it2 (2026-12-10): the ridge now ends in the north and has a pass west by the woodlands */ /* lower toward the sea, and down to the ground again at the far (west) side */
/* the colour of the range at a height, for a slope (ny: 1 flat .. 0 a cliff) and a random r */
function rngC(h,ny,r,x,y){const sn=178+40*ART.vn(x/150,y/150,61);
 if(h>sn&&ny>.42)return r<.55?'#f2f4f6':'#e0e6ee';if(h>sn-28&&ny>.7&&r<.55)return '#e6eaf0';
 if(h<12)return r<.5?'#5c6a3a':'#687444';if(h<60&&ny>.78&&r<.5)return r<.25?'#56683a':'#6a6c48';
 if(ny<.55)return r<.5?'#6a625a':'#746b62';return ['#8a8076','#7e766c','#948a7e','#82786e'][r*4|0]}
let RNG3=null;
/* the new world's mountains (2026-12-13): every peak, rocky hill, crag, mesa and cliff cell of the grid stands up in 3D. WGD: how many
   cells in from the mountain's edge each cell is (for its height); the mesh is made in chunks of MCH px as you come near (for show only) */
const MTK=new Set(['peak','hill','mesa','crag','cliff'].map(k=>WKI[k])),MCH=2048,MST=64;
const WGD=(()=>{const D=new Float32Array(WGW*WGH);for(let i=0;i<D.length;i++)D[i]=MTK.has(WGK[i]&31)?99:0;
 for(let j=0;j<WGH;j++)for(let i=0;i<WGW;i++){const q=j*WGW+i;if(!D[q])continue;let v=D[q];if(i)v=Math.min(v,D[q-1]+1);if(j)v=Math.min(v,D[q-WGW]+1);if(i&&j)v=Math.min(v,D[q-WGW-1]+1.4);if(j&&i<WGW-1)v=Math.min(v,D[q-WGW+1]+1.4);D[q]=v}
 for(let j=WGH-1;j>=0;j--)for(let i=WGW-1;i>=0;i--){const q=j*WGW+i;if(!D[q])continue;let v=D[q];if(i<WGW-1)v=Math.min(v,D[q+1]+1);if(j<WGH-1)v=Math.min(v,D[q+WGW]+1);if(i<WGW-1&&j<WGH-1)v=Math.min(v,D[q+WGW+1]+1.4);if(j<WGH-1&&i)v=Math.min(v,D[q+WGW-1]+1.4);D[q]=v}return D})();
const MCHK=(()=>{const n=Math.ceil(WGW*WCELL/MCH),m=Math.ceil(WGH*WCELL/MCH),o=new Uint8Array(n*m),k=MCH/WCELL;for(let j=0;j<WGH;j++)for(let i=0;i<WGW;i++)if(WGD[j*WGW+i])o[Math.floor(j/k)*n+Math.floor(i/k)]=1;return {n,m,o}})();
/* the mountain's height at world (x, y), and its kind */
function mtnH(x,y){const u=(x-WGX0)/WCELL-.5,v=(y-WGY0)/WCELL-.5,i=Math.floor(u),j=Math.floor(v),fx=u-i,fy=v-j,c=(a,b)=>a<0||b<0||a>=WGW||b>=WGH?0:WGD[b*WGW+a];
 const d=(c(i,j)*(1-fx)+c(i+1,j)*fx)*(1-fy)+(c(i,j+1)*(1-fx)+c(i+1,j+1)*fx)*fy-.4;if(d<=0)return 0;const vn=ART.vn,K=mtnK(x,y);
 if(K==='mesa'){const t=Math.min(1,d/.7),rd=roadD(x,y);return rd<90?0:t*t*(3-2*t)*(78+22*vn(x/300,y/300,55))}
 const t=Math.min(1,d/(4.5-3.1*wfK(x,y))),a=t*t*(3-2*t),r=Math.min(1,d/1.6),hh=a*(170+130*vn(x/560,y/560,51))+r*(60+40*a)*vn(x/170,y/170,53)+r*24*vn(x/60,y/60,57);
 const rd=roadD(x,y),cv=rd<70?0:rd<260?(rd-70)/190:1; /* a road cuts its way through (you can walk it: wildBlk) */
 return hh*(K==='peak'?1:K==='crag'?.62:K==='cliff'?.5:.34)*cv*cv*(3-2*cv)}
/* the colour of a mountain face: Frostpeak's rock and snow (rngC), the others in their own colours */
const mtnK=(x,y)=>{for(const [a,b] of [[0,0],[128,0],[-128,0],[0,128],[0,-128],[128,128],[-128,-128],[128,-128],[-128,128]]){const k=gK(x+a,y+b);if(MTK.has(k))return WKIND[k]}return 'peak'};
function mtnC(h,ny,r,x,y){const K=mtnK(x,y);if(K==='peak'){const sn=270+60*ART.vn(x/150,y/150,61);if(h>sn&&ny>.4)return r<.55?'#f2f4f6':'#e0e6ee';if(h>sn-30&&ny>.68&&r<.5)return '#e6eaf0';return rngC(Math.min(h,170),ny,r,x,y)}
 if(K==='mesa')return ny>.8?(r<.5?'#c07a4a':'#b46e40'):[ '#a8583a','#9a4e34','#b46440','#8e4630'][r*4|0];
 if(K==='crag')return ny<.55?(r<.5?'#5e5070':'#665878'):['#7e6e8e','#726284','#8a7a98','#6a5c7c'][r*4|0];
 if(K==='hill')return ny>.8&&r<.5?(r<.25?'#6a7444':'#76784c'):['#8a7458','#7e6a50','#967e60','#6e5c46'][r*4|0];
 return ['#6a5a50','#5e5048','#766458'][r*3|0]}
/* with high detail: rock from Godot (gnd_crag) and pines (gnd_pine) stand on the slopes, colours come in patches instead of face by face, and the
   ground's rock patch lies over it all (rngTex) */
function rngPut3(L,n,x,y,z,k,a,c,pal){const F=mdl(n);if(!F)return false;const s=Math.sin(a)*k,q=Math.cos(a)*k;for(const f of F){const v=f.p.slice(0,3).map(p=>[x+p[0]*q+p[2]*s,y-p[0]*s+p[2]*q,z+p[1]*k]);L.push({v,n:rngNrm(v),ci:pal(kTint(c,parseInt(f.c.slice(1,3),16)/191))})}return true}
/* (snow a little darker, so its slopes and the patch still show) */
const RNGS={'#f2f4f6':'#d6dee8','#e0e6ee':'#cbd6e2','#e6eaf0':'#c4cfdb'};let RNGM=null;
function rngTex(cv,rs,x0,y0){const pt=grPatch(GD.rock);if(!pt)return;if(!RNGM)RNGM=document.createElement('canvas');RNGM.width=cv.width;RNGM.height=cv.height;RNGM.getContext('2d').drawImage(cv,0,0);const g=cv.getContext('2d');g.save();const p=g.createPattern(pt,'repeat'),[a,b,c,d,e,f]=GT;p.setTransform(new DOMMatrix([a*rs*1.5,b*rs*1.5,c*rs*2.1,d*rs*2.1,(e-x0)*rs,(f-y0)*rs]));g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='overlay';g.fillStyle=p;g.fillRect(0,0,cv.width,cv.height);g.globalCompositeOperation='destination-in';g.drawImage(RNGM,0,0);g.restore()}
function mkRng3(){const PL_=[],PM=new Map(),hi=KHI(),pal=s=>{if(hi)s=RNGS[s]||s;if(!PM.has(s)){PM.set(s,PL_.length);PL_.push(rgb3(s))}return PM.get(s)};RNG3={hi:KHI(),T:new Map(),pal:PL_,pm:pal,cs:new Map()}}
const rngNrm=t=>{const [p,q,r]=t,ux=q[0]-p[0],uy=q[2]-p[2],uz=q[1]-p[1],vx=r[0]-p[0],vy=r[2]-p[2],vz=r[1]-p[1];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const m=Math.hypot(nx,ny,nz)||1;return ny<0?[-nx/m,-ny/m,-nz/m]:[nx/m,ny/m,nz/m]};
/* one chunk of the mesh: a grid of MST px, each point nudged a little (the same nudge in both chunks at an edge), two faces a square */
function rngChunk(ci,cj){const hs=ART.hash,N=MCH/MST,pal=RNG3.pm,rows=[];
 for(let i=0;i<=N;i++){const R_=[];for(let j=0;j<=N;j++){const gx=ci*N+j,gy=cj*N+i,x=WGX0+gx*MST+(hs(gx,gy,181)-.5)*MST*.5,y=WGY0+gy*MST+(hs(gx,gy,183)-.5)*MST*.5;R_.push([x,y,mtnH(x,y)])}rows.push(R_)}
 const L=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++){const A=rows[i][j],B=rows[i][j+1],C=rows[i+1][j+1],D=rows[i+1][j];for(const t of (hs(ci*N+j,cj*N+i,87)<.5?[[A,B,C],[A,C,D]]:[[A,B,D],[B,C,D]])){
  const [p,q,r]=t,h=(p[2]+q[2]+r[2])/3,n=rngNrm(t),cx=(p[0]+q[0]+r[0])/3,cy=(p[1]+q[1]+r[1])/3;if(Math.max(p[2],q[2],r[2])<1)continue;
  const hi=RNG3.hi,rk=hi?cl((ART.vn(cx/150,cy/150,89)-.5)*1.7+.5,0,.999):hs(i*31+j+ci*977,L.length+cj*131,89);L.push({v:t,n,ci:pal(mtnC(h,n[1],rk,cx,cy))});
  if(hi&&h>14&&n[1]<.86&&hs(i*41+j+ci,cj*17+L.length,99)<.075&&polyD(cx,cy,WFP)>110)rngPut3(L,'gnd_crag',cx,cy,h-3,.7+hs(i,j+L.length,101)*.9,hs(j,i+L.length,103)*6.3,mtnC(Math.min(h,120),.5,rk,cx,cy),pal);
  if(h>6&&h<110&&n[1]>.72&&WKIND[gK(cx,cy)]!=='mesa'&&hs(i*37+j+ci,L.length,93)<.22&&polyD(cx,cy,WFP)>90){const k=.8+hs(i,j*7+L.length,95)*.5,rr=8*k,th=24*k,top=[cx,cy,h+th],cp=hs(i,j,97)<.5?'#2c5a28':'#336430',c0=pal(cp);if(RNG3.hi&&rngPut3(L,'gnd_pine',cx,cy,h-2,k*1.15,hs(j,i,95)*6,cp,pal))continue; /* pines on the lower slopes */
   for(let a=0;a<6;a++){const a0=a*Math.PI/3+.3,a1=a0+Math.PI/3,f=[[cx+Math.cos(a0)*rr,cy+Math.sin(a0)*rr,h-1],[cx+Math.cos(a1)*rr,cy+Math.sin(a1)*rr,h-1],top];L.push({v:f,n:rngNrm(f),ci:c0})}}}}
 return {x0:WGX0+ci*MCH,y0:WGY0+cj*MCH,L}}
/* is there a mountain within R of (x, y)? */
const mtnNear=(x,y,R)=>{const n=MCHK.n;for(let j=Math.floor((y-R-WGY0)/MCH);j<=Math.floor((y+R-WGY0)/MCH);j++)for(let i=Math.floor((x-R-WGX0)/MCH);i<=Math.floor((x+R-WGX0)/MCH);i++)if(i>=0&&j>=0&&i<n&&j<MCHK.m&&MCHK.o[j*n+i])return true;return false};
/* paint the range's faces near world y py onto g, in screen units through the camera (GT), inside the screen box X0..X1, Y0..Y1:
   back faces skipped, the rest nearest last, each lit as pic3 lights the models */
function rngPaint(g,px,py,X0,Y0,X1,Y1){const [a,b,c,d,e,f]=GT,hz=ZM*CP3,cy=Math.cos(CAMYAW),sy=Math.sin(CAMYAW),F=[],cs=RNG3.cs,PAL=RNG3.pal,K=rngPaint.k=(rngPaint.k||0)+1;
 const n=MCHK.n,BL=[];for(let j=Math.floor((py-1700-WGY0)/MCH);j<=Math.floor((py+1700-WGY0)/MCH);j++)for(let i=Math.floor((px-1900-WGX0)/MCH);i<=Math.floor((px+1900-WGX0)/MCH);i++){if(i<0||j<0||i>=n||j>=MCHK.m||!MCHK.o[j*n+i])continue;const k=i+','+j;let B=RNG3.T.get(k);if(!B){B=rngChunk(i,j);RNG3.T.set(k,B)}BL.push(B)}
 for(const B of BL){
  for(const t of B.L){const [p,q,r]=t.v;for(const v of t.v){if(v.k!==K){v.k=K;const s=v.s||(v.s=[0,0]);s[0]=a*v[0]+c*v[1]+e;s[1]=b*v[0]+d*v[1]+f-v[2]*hz}}
   const P=p.s,Q=q.s,Rr=r.s;if(Math.max(P[0],Q[0],Rr[0])<X0||Math.min(P[0],Q[0],Rr[0])>X1||Math.max(P[1],Q[1],Rr[1])<Y0||Math.min(P[1],Q[1],Rr[1])>Y1)continue;
   const [nx,ny,nz]=t.n,X=nx*cy+nz*sy,Z=-nx*sy+nz*cy,Y=ny*CP3-Z*SP3,Zc=Z*CP3+ny*SP3;if(Zc<=.001)continue;
   const l=X*LT3[0]+Y*LT3[1]+Zc*LT3[2],ql=Math.round((.58+.56*Math.max(0,l))*40),key=t.ci*64+ql;let col=cs.get(key);
   if(!col){const qq=ql/40,C=PAL[t.ci];col='rgb('+Math.min(255,C[0]*qq|0)+','+Math.min(255,C[1]*qq|0)+','+Math.min(255,C[2]*qq|0)+')';cs.set(key,col)}
   const cx_=(p[0]+q[0]+r[0])/3,cy_=(p[1]+q[1]+r[1])/3,ch=(p[2]+q[2]+r[2])/3;F.push({P,Q,R:Rr,col,dp:(-cx_*sy+cy_*cy)*CP3+ch*SP3})}}
 if(!F.length)return;F.sort((u,v)=>u.dp-v.dp);
 g.beginPath();for(const t of F){g.moveTo(t.P[0],t.P[1]);g.lineTo(t.Q[0],t.Q[1]);g.lineTo(t.R[0],t.R[1]);g.closePath()}g.fillStyle='#5e5750';g.fill(); /* one rock-coloured fill under the faces, so no gaps show between them */
 let cur=null;for(const t of F){if(t.col!==cur){if(cur)g.fill();cur=g.fillStyle=t.col;g.beginPath()}g.moveTo(t.P[0],t.P[1]);g.lineTo(t.Q[0],t.Q[1]);g.lineTo(t.R[0],t.R[1]);g.closePath()}g.fill()} /* faces of one shade in a row: one fill */
/* draw the range for a player at world (px, py). Its faces are painted into one picture a little bigger than the screen (RNGC), and
   only painted again when the camera turns, tilts or zooms, or moves far enough to need more of it: walking just slides the picture.
   While the camera turns it's painted at half size (quicker), then sharp again once it stops */
let RNGC=null;
function drawRng3(px,py){if(!mtnNear(px,py,1800*VFR))return;if(!RNG3||RNG3.hi!==KHI()){mkRng3();RNGC=null}const lo=LOT||performance.now()-CTT<300,k=CAMYAW+'|'+PITD+'|'+SCL+'|'+VX+'|'+(lo?1:0),V0=-VX,V1=VWD()-VX;let C=RNGC;
 ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);
 if(C){const [sx,sy]=w2s(C.a[0],C.a[1]),s=ZM/C.zm,x0=sx+s*(C.x0-C.s0[0]),y0=sy+s*(C.y0-C.s0[1]),w=C.w*s,h=C.h*s;
  if(C.k===k&&Math.abs(s-1)<.08&&x0<=V0&&y0<=0&&x0+w>=V1&&y0+h>=H){rngPut(C.cv,x0,y0,w,h,px,py);ctx.restore();return}}
 const M=200,x0=V0-M,y0=-M,w=V1-V0+2*M,h=H+2*M,rs=SCL*(lo?.5:1),cw=Math.ceil(w*rs),ch=Math.ceil(h*rs);let cv=C&&C.cv;
 if(!cv||cv.width!==cw||cv.height!==ch){cv=document.createElement('canvas');cv.width=cw;cv.height=ch}
 const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cw,ch);g.setTransform(rs,0,0,rs,-x0*rs,-y0*rs);rngPaint(g,px,py,x0,y0,x0+w,y0+h);if(KHI())rngTex(cv,rs,x0,y0);
 const a=[px,py];RNGC={cv,k,a,s0:w2s(a[0],a[1]),zm:ZM,x0,y0,w,h};rngPut(cv,x0,y0,w,h,px,py);
 ctx.restore()}
/* put the range's picture on the screen. Seen from the west it stands in front of you: then it's see-through round you, as trees are */
function rngPut(cv,x,y,w,h,px,py){if(Math.sin(CAMYAW)<=.2){ctx.drawImage(cv,x,y,w,h);return}const [sx,sy]=w2s(px,py),r=150*ZM,cy=sy-14*ZM;
 /* bond (2026-12-12): the hard-edged see-through circle looked like a glitch. Now a bigger hole that fades out softly: the faces round you go
    nearly clear in the middle and fully solid only at its edge */
 ctx.save();ctx.beginPath();ctx.rect(-VX,0,VWD(),H);ctx.rect(sx-r,cy-r,2*r,2*r);ctx.clip('evenodd');ctx.drawImage(cv,x,y,w,h);ctx.restore();
 const s=SCL,n=Math.ceil(2*r*s),T=rngPut.t||(rngPut.t=document.createElement('canvas'));if(T.width!==n||T.height!==n){T.width=n;T.height=n}
 const g=T.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,n,n);g.setTransform(s,0,0,s,-(sx-r)*s,-(cy-r)*s);g.drawImage(cv,x,y,w,h);
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-out';const G=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);G.addColorStop(0,'rgba(0,0,0,.82)');G.addColorStop(.45,'rgba(0,0,0,.72)');G.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=G;g.fillRect(0,0,n,n);g.globalCompositeOperation='source-over';ctx.drawImage(T,sx-r,cy-r,2*r,2*r)}
function mkMtn(){MTN=null;return; /* the ridge is gone (it2, 2026-12-10) */
const x0=OWX0-500,y0=OWY0,w=Math.ceil(Math.max(...MTNE.map(q=>q[1]))-x0+20),c=document.createElement('canvas');c.width=w;c.height=OWY1-OWY0;const g=c.getContext('2d');
 const id=g.createImageData(c.width,c.height),D=id.data,nx=Math.ceil(w/4)+1,ny_=(OWY1-OWY0)/4+1,HG=new Float32Array(nx*ny_);for(let j=0;j<ny_;j++)for(let i=0;i<nx;i++)HG[j*nx+i]=rngH(x0+i*4+2,y0+j*4+2); /* the heights once, every 4 px */
 for(let j=0;j<ny_-1;j++)for(let i=0;i<nx-1;i++){const h=HG[j*nx+i];if(h<=0)continue;const x=x0+i*4,y=y0+j*4,hx=HG[j*nx+i+1]-h,hy=HG[(j+1)*nx+i]-h,ny=1/Math.hypot(hx/4,hy/4,1),[r,gg,bb]=rgb3(rngC(h,ny,ART.hash(x,y,91),x,y)),q=cl(1+(hx+hy)*.05,.62,1.3); /* lit from the north-west */
  const cr=Math.min(255,r*q|0),cg=Math.min(255,gg*q|0),cb=Math.min(255,bb*q|0);for(let v=0;v<4;v++)for(let u=0;u<4;u++){const X=i*4+u,Y=j*4+v;if(X>=c.width)continue;const o=(Y*c.width+X)*4;D[o]=cr;D[o+1]=cg;D[o+2]=cb;D[o+3]=255}}
 g.putImageData(id,0,0);
 /* (the mine's mouth is a 3D model: mine3, in quarry3) */
 c.x0=x0;c.y0=y0;MTN=c}
function fTree(x,y,pine){if(ART){(pine?ART.pine:ART.oak)(ctx,x,y);return}if(pine){ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x-14,y+20,32,7);ctx.fillStyle='#5a3d22';ctx.fillRect(x-3,y+6,7,18);
  for(let k=0;k<4;k++){const w=24-k*5,ty=y+8-k*13;ctx.fillStyle='#173f1f';ctx.beginPath();ctx.moveTo(x-w-1,ty+2);ctx.lineTo(x,ty-20);ctx.lineTo(x+w+1,ty+2);ctx.fill();ctx.fillStyle=k%2?'#1f5a2a':'#256a30';ctx.beginPath();ctx.moveTo(x-w,ty);ctx.lineTo(x,ty-18);ctx.lineTo(x+w,ty);ctx.fill()}}
 else{ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x-18,y+22,40,8);ctx.fillStyle='#5a3d22';ctx.fillRect(x-5,y,10,28);ctx.fillStyle='#24601e';ctx.beginPath();ctx.arc(x,y-6,26,0,7);ctx.fill();
  ctx.fillStyle='#2e7426';ctx.beginPath();ctx.arc(x-6,y-12,18,0,7);ctx.arc(x+9,y-4,15,0,7);ctx.fill();ctx.fillStyle='#3c8a30';ctx.beginPath();ctx.arc(x-9,y-17,9,0,7);ctx.arc(x+4,y-14,7,0,7);ctx.fill()}}
const ZBG=z=>z===0?townBg:z===1?lakeBg:HZ(z)?HBG[z]:z===5?NBG:z===6?PBG:z===7?KBG:z===9?QBG:z===14?FBG:z===15?WBG:z===17?CRBG:TRBG;
let MMC=null,MMB=null; /* the world drawn small, once: for the minimap (k .04) and the big map */
function drawZone(z){if(z===0)drawTown0();else if(z===1)drawLake();else if(HZ(z))drawHunt(z);else if(z===5)drawNorth();else if(z===6)drawPort();else if(z===7)drawBankSq();else if(z===9)drawQuarry();else if(z===14)drawForgeZ();else if(z===15)drawWork();else if(z===16||z===17)drawTrail(z);tpsDraw(z)}
function drawWorld(){drawWorld3()}
