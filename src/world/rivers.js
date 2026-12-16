/* shallow marshy rivers and the waterfall (it2, 2026-12-15, on a marked map: "the blue lines the rivers, yellow lines shallow marshy rivers you can
   walk over with a speed penalty and the green with blue right next to it a waterfall"). The rivers themselves are land made by
   tools/worldmap (RIVER, MARSH in world.mjs); the marsh is its own kind of land, 'marsh' (WGF bit 4) */
/* wading: slower on marsh, but not where a road goes through it. Part of the online world: + - * / only */
const MARX=.55;
const marshAt=(x,y)=>gSm(x,y,4)>.45&&roadD(x,y)>26;
const MARPAL=['#4c7470','#557d70','#43695f','#5f8674'],MARMUD=['#5a6238','#4e5832','#66703e'];
/* the marsh's ground at (x, y): murky water with tufts of mud and grass in it, and a muddy edge; null outside */
function marshCol(x,y,r,pk){const q=gSm(x,y,4);if(q<.13)return null;const m=q+(ART.vn(x/26,y/26,91)-.5)*.34;if(m<.3)return null;if(m<.42)return pk(MARMUD);
 const v=ART.vn(x/34,y/22,93);return v>.74?pk(MARMUD):v>.69?C3('#7a9a52'):v<.2&&r<.2?C3('#86aca0'):pk(MARPAL)}
/* ripples round the feet of whoever wades (show only), and a word the first time */
let MARN=0;
function wadeDraw(p){const x=p.x+OX3,y=p.y+OY3;if(state!=='town'||p.zn===ELZ||!marshAt(x,y)||flyH(p))return;const t=performance.now()/1000;if(p===P&&t>MARN){MARN=t+240;note('You wade into the marsh. It\'s slow going.',2)}
 ctx.save();ctx.strokeStyle='#cfe6de';ctx.lineWidth=1;const ga=ctx.globalAlpha;for(let k=0;k<2;k++){const u=p.mv?(t*1.3+k*.5)%1:.35+k*.3;ctx.globalAlpha=ga*(p.mv?.6*(1-u):.22);ctx.beginPath();ctx.ellipse(p.x,p.y,8+u*13,(8+u*13)*.6,0,0,7);ctx.stroke()}ctx.restore()}
/* ---- the waterfall: down the cliff at Frostpeak's foot into the pool that joins Moonshadow Lake. WFP: its stream from up in the mountains to the
   pool, in picture px; the cliff is made steep round it (wfK, used by mtnH) ---- */
const WFP=[[366,340],[370,350],[376,360],[379,369],[379,378],[379,388]].map(q=>PW(q[0],q[1])),WFC=PW(379,378);
const wfK=(x,y)=>{const dx=x-WFC[0],dy=y-WFC[1],d=Math.sqrt(dx*dx+dy*dy);return d>1100?0:d<600?1:(1100-d)/500};
let WFS=null;
function wfMake(){const L=[];let s=0;for(let i=1;i<WFP.length;i++){const [a,b]=WFP[i-1],[c,d]=WFP[i],l=Math.hypot(c-a,d-b),n=Math.round(l/14);for(let k=i>1?1:0;k<=n;k++){const x=a+(c-a)*k/n,y=b+(d-b)*k/n;L.push({x:x+Math.sin((s+l*k/n)/90)*9,y,z:mtnH(x,y)})}s+=l}
 /* smooth its bed, never uphill, and over the edge in one go */
 for(let n=0;n<3;n++)for(let i=1;i<L.length-1;i++)L[i].z=(L[i-1].z+L[i].z*2+L[i+1].z)/4;for(let i=1;i<L.length;i++)L[i].z=Math.min(L[i].z,L[i-1].z);
 let d=0;for(let i=0;i<L.length;i++){const p=L[i],a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],h=Math.hypot(b.x-a.x,b.y-a.y)||1;p.nx=-(b.y-a.y)/h;p.ny=(b.x-a.x)/h;if(i)d+=Math.hypot(p.x-a.x,p.y-a.y,p.z-a.z);p.d=d}
 const e=L.findIndex(p=>p.z<3);if(e>0)L.length=Math.min(L.length,e+2);const D=L[L.length-1].d;for(const p of L)p.w=34+56*Math.pow(p.d/D,2);return WFS=L}
function wfDraw(px,py){if(Math.abs(WFC[0]-px)>1500*VFR||Math.abs(WFC[1]-py)>1500*VFR)return;const L=WFS||wfMake(),t=performance.now()/1000,hz=ZM*CP3,N=16,S=(p,u)=>{const q=w2s0(p.x+p.nx*p.w*u,p.y+p.ny*p.w*u);return [q[0],q[1]-p.z*hz]};
 ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);const R=L.map(p=>Array.from({length:N+1},(_,k)=>S(p,k/N*2-1)));
 const B={},X0=-VX,X1=VWD()-VX,vis=i=>{const r=R[i],s=R[i-1],y0=Math.min(r[0][1],r[N][1],s[0][1],s[N][1]),y1=Math.max(r[0][1],r[N][1],s[0][1],s[N][1]),x0=Math.min(r[0][0],r[N][0],s[0][0],s[N][0]),x1=Math.max(r[0][0],r[N][0],s[0][0],s[N][0]);return y1>0&&y0<H&&x1>X0&&x0<X1};
 ctx.fillStyle='#a8d4e8';ctx.beginPath(); /* one colour under it all, so no gaps show between the pieces */
 for(let i=1;i<L.length;i++){const a=R[i-1][0],b=R[i-1][N],c=R[i][N],d=R[i][0];L[i].on=vis(i)&&(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])<=0;if(!L[i].on)continue;ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath()}ctx.fill();
 for(let i=1;i<L.length;i++){if(!L[i].on)continue;const st=(L[i-1].z-L[i].z)/(L[i].d-L[i-1].d||1);for(let k=0;k<N;k++){const a=R[i-1][k],b=R[i-1][k+1],c=R[i][k+1],d=R[i][k];   const v=.62*ART.vn(k*.9+3,(L[i].d-t*(70+260*st))/(26+54*st),97)+.38*ART.vn(k*2.3+40,(L[i].d-t*(90+330*st))/(18+30*st),99),c_=st>.5?(v>.64?'#ffffff':v>.54?'#e6f5fb':v>.44?'#c4e4f2':v>.34?'#9fd0e8':'#7cbcdc'):v>.68?'#b8e0ee':v>.5?'#7cbcdc':v>.35?'#66aed4':'#5aa2cc';(B[c_]||(B[c_]=[])).push(a,b,c,d)}}
 for(const c in B){const Q=B[c];ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<Q.length;i+=4){ctx.moveTo(Q[i][0],Q[i][1]);for(let k=1;k<4;k++)ctx.lineTo(Q[i+k][0],Q[i+k][1]);ctx.closePath()}ctx.fill()}
 /* foam and spray where it lands */
 const e=L[L.length-1];for(let k=0;k<26;k++){const u=(t*.6+k*.37)%1,a=k*2.4,r=10+46*u,q=w2s0(e.x+(k/25*2-1)*e.w*1.05+Math.cos(a)*r*.4,e.y+6+Math.abs(Math.sin(a))*r*.8);ctx.globalAlpha=.5*(1-u);ctx.fillStyle='#eefaff';ctx.beginPath();ctx.ellipse(q[0],q[1],(7+9*u)*ZM,(4+5*u)*ZM,0,0,7);ctx.fill()}
 for(let k=0;k<14;k++){const u=(t*.3+k*.21)%1,q=w2s0(e.x+Math.sin(k*5.1)*e.w,e.y);ctx.globalAlpha=.16*Math.sin(u*Math.PI);ctx.beginPath();ctx.arc(q[0]+Math.sin(t+k)*6*ZM,q[1]-u*70*hz,(9+16*u)*ZM,0,7);ctx.fill()}
 ctx.restore()}
