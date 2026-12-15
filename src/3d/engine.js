/* ================= 3D =================
   it2 (2026-12-07): the game goes 3D. Things standing up (people, monsters, later buildings and trees) are low-poly
   models built in code from boxes, spheres and lathes, lit from the top left and outlined in dark brown like the old art.
   The ground (backgrounds, drops, markers, projectiles) is drawn flat through one canvas transform: the camera is
   turned by CAMYAW, looks down at PIT, and shows the world at ZM times its size, following you. Each model is drawn
   once per facing (16), walk frame (8), idle and attack, and kept (S3), so a frame only copies pictures.
   All of this is for show: it never touches the fight (lockstep), so it may use Math.random, sin, atan2 and the rest. */
let ZM=2,ZMT=2,CAMYAW=0,CAMT=0,PIT=36*Math.PI/180,CP3=Math.cos(PIT),SP3=Math.sin(PIT),PITD=36;
/* it2: the middle mouse tilts the camera too, in 2 degree steps (each step has its own model pictures) from 22 to 70 degrees */
function setPit(d){d=Math.round(cl(d,22,70)/2)*2;if(d===PITD)return;PITD=d;PIT=d*Math.PI/180;CP3=Math.cos(PIT);SP3=Math.sin(PIT)}
/* it2 (2026-12-07): Z and X turn the camera round, the mouse wheel zooms (1.25x to 3x); WASD always moves the way the screen shows */
const CAMSP=1.8,ZMIN=1.25,ZMAX=3;
/* it2: buildings seemed to turn with the camera: they are pictures made at 64 angles while the ground turned smoothly.
   Now the view turns in those same steps (CAMYAW), toward where you are turning it (CAMT), and only once every
   building in view has its picture at the next step: so nothing ever stands at the wrong angle. */
function camTurn(){const st=Math.PI/32,T=Math.round(CAMT/st)*st;let d=T-CAMYAW;d=((d+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;if(Math.abs(d)<1e-6)return;CTT=performance.now();
 const s2=SET.lo&&Math.abs(d)>st*1.5?st*2:st,t=Math.abs(d)<=st*1.01?T:Math.round(((CAMYAW+Math.sign(d)*s2+Math.PI*3)%(Math.PI*2)-Math.PI)/s2)*s2; /* quick turning: steps twice as big (to the even angles) while it catches up */ /* one step at a time toward where you're turning, so no picture made is wasted */
 const L=M3S;M3S=[];M3T=Math.max(M3T,performance.now()+6);let miss=0;
 for(const [key,mk,yw,fr,fl,o] of L){const ow=CAMYAW;CAMYAW=t;const s=m3(key,mk,0,0,yw-ow+t,fr,fl,Object.assign({},o,{cy:t}));CAMYAW=ow;if(!s)miss++}
 if(!miss)CAMYAW=t}
function camKeys(dt){if(keys.z)CAMT-=CAMSP*dt;if(keys.x)CAMT+=CAMSP*dt;CAMT=((CAMT+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;
 ZM+=(ZMT-ZM)*Math.min(1,dt*10);if(Math.abs(ZMT-ZM)<.005)ZM=ZMT}
/* the camera's angle in steps, for the pictures of things that don't turn (walls, props) */
const CAMQ=()=>Math.round(CAMYAW/(Math.PI/32))*(Math.PI/32),ZQ=()=>Math.round(ZM*4)/4;
const LT3=(()=>{const l=[-.5,.7,.55],m=Math.hypot(...l);return l.map(v=>v/m)})();
let V3ON=false,V3W=false,UP3=[],OX3=0,OY3=0,GT=[1,0,0,1,0,0],CAM3=null; /* V3W: drawing the world's areas flat, with standing things saved in UP3 for later; OX3/OY3: the area's place in the world */
/* the camera: world point (cx, cy) at the middle of the play area, a little low so you see more ahead */
function camSet(cx,cy,ox,oy){const c=Math.cos(CAMYAW),s=Math.sin(CAMYAW),a=ZM*c,b=-ZM*SP3*s,cc=ZM*s,d=ZM*SP3*c,X0=W/2+(ox||0),Y0=H*.56+(oy||0);GT=[a,b,cc,d,X0-(a*cx+cc*cy),Y0-(b*cx+d*cy)]}
const w2s=(x,y)=>[GT[0]*x+GT[2]*y+GT[4],GT[1]*x+GT[3]*y+GT[5]];
function s2w(sx,sy){const [a,b,c,d,e,f]=GT,det=a*d-b*c,x=sx-e,y=sy-f;return [(d*x-c*y)/det,(-b*x+a*y)/det]}
/* draw on the ground (world units, turned and squashed), or standing up at a world spot (world units, ZM times bigger) */
function G3(){ctx.setTransform(SCL,0,0,SCL,0,0);ctx.transform(GT[0],GT[1],GT[2],GT[3],GT[4],GT[5]);if(OX3||OY3)ctx.translate(OX3,OY3)}
function U3(x,y){const [sx,sy]=w2s(x+OX3,y+OY3);ctx.setTransform(SCL*ZM,0,0,SCL*ZM,SCL*sx,SCL*sy);ctx.translate(-x,-y)}
function S3S(){ctx.setTransform(SCL,0,0,SCL,0,0)}
/* standing up at a world spot, at normal size (for labels and bars) */
function U1(x,y){const [sx,sy]=w2s(x+OX3,y+OY3);ctx.setTransform(SCL,0,0,SCL,SCL*sx,SCL*sy);ctx.translate(-x,-y)}
/* the facing to draw for a world direction (dx, dy) */
const yaw3=(dx,dy)=>Math.atan2(dx,dy)+CAMYAW;
/* ---- shapes: a part is a list of faces {p: points, c: colour, e: glows (no shading)} ---- */
const v3s=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],v3x=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],v3d=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const v3c=f=>{let x=0,y=0,z=0;for(const p of f){x+=p[0];y+=p[1];z+=p[2]}return [x/f.length,y/f.length,z/f.length]};
function out3(F,m,c,e){return F.map(f=>{const n=v3x(v3s(f[1],f[0]),v3s(f[2],f[0]));if(v3d(n,v3s(v3c(f),m))<0)f=f.slice().reverse();return {p:f,c,e}})}
function box3(x0,y0,z0,x1,y1,z1,c,e){const P=(x,y,z)=>[x,y,z];
 return out3([[P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x0,y1,z1)],[P(x0,y0,z0),P(x0,y1,z0),P(x1,y1,z0),P(x1,y0,z0)],[P(x0,y0,z0),P(x0,y0,z1),P(x0,y1,z1),P(x0,y1,z0)],[P(x1,y0,z0),P(x1,y1,z0),P(x1,y1,z1),P(x1,y0,z1)],[P(x0,y1,z0),P(x0,y1,z1),P(x1,y1,z1),P(x1,y1,z0)],[P(x0,y0,z0),P(x1,y0,z0),P(x1,y0,z1),P(x0,y0,z1)]],[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],c,e)}
/* a torso that is wa wide at the bottom (y0) and wb at the shoulders (y1), d deep (NPC Builder: shoulders and hips) */
function tap3(wa,wb,y0,y1,d,c){const P=(x,y,z)=>[x,y,z],a=[P(-wa,y0,d),P(wa,y0,d),P(wa,y0,-d),P(-wa,y0,-d)],b=[P(-wb,y1,d),P(wb,y1,d),P(wb,y1,-d),P(-wb,y1,-d)];
 return out3([[a[0],a[1],b[1],b[0]],[a[1],a[2],b[2],b[1]],[a[2],a[3],b[3],b[2]],[a[3],a[0],b[0],b[3]],[a[0],a[3],a[2],a[1]],[b[0],b[1],b[2],b[3]]],[0,(y0+y1)/2,0],c)}
function sph3(x,y,z,r,c,o){o=o||{};const N=o.n||10,M=o.m||7,sx=o.sx||1,sy=o.sy||1,sz=o.sz||1,F=[];
 const pt=(i,j)=>{const t=Math.PI*j/M,ph=2*Math.PI*i/N;return [x+r*sx*Math.sin(t)*Math.cos(ph),y+r*sy*Math.cos(t),z+r*sz*Math.sin(t)*Math.sin(ph)]};
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){const f=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)];F.push(j===0?[f[0],f[2],f[3]]:j===M-1?[f[0],f[1],f[2]]:f)}
 return out3(F,[x,y,z],c,o.e)}
/* a lathe: radius r1 at y, r2 at y + h, n sides (r2 = 0 makes a cone) */
function lat3(x,y,z,r1,r2,h,n,c,o){o=o||{};const F=[],a0=o.a0||0,P=(r,yy,i)=>{const a=a0+2*Math.PI*i/n;return [x+r*Math.cos(a)*(o.sx||1),yy,z+r*Math.sin(a)*(o.sz||1)]};
 for(let i=0;i<n;i++){if(r2>0)F.push([P(r1,y,i),P(r1,y,i+1),P(r2,y+h,i+1),P(r2,y+h,i)]);else F.push([P(r1,y,i),P(r1,y,i+1),[x,y+h,z]])}
 if(r1>0)F.push(Array.from({length:n},(_,i)=>P(r1,y,i)));if(r2>0)F.push(Array.from({length:n},(_,i)=>P(r2,y+h,i)));
 return out3(F,[x,y+h/2,z],c,o.e)}
/* a roof-like prism: ridge along x at height h over the middle of z0..z1 */
function pri3(x0,y0,z0,x1,z1,h,c){const m=(z0+z1)/2,P=(x,y,z)=>[x,y,z];
 return out3([[P(x0,y0,z1),P(x1,y0,z1),P(x1,y0+h,m),P(x0,y0+h,m)],[P(x0,y0,z0),P(x0,y0+h,m),P(x1,y0+h,m),P(x1,y0,z0)],[P(x0,y0,z0),P(x0,y0,z1),P(x0,y0+h,m)],[P(x1,y0,z0),P(x1,y0+h,m),P(x1,y0,z1)],[P(x0,y0,z0),P(x1,y0,z0),P(x1,y0,z1),P(x0,y0,z1)]],[(x0+x1)/2,y0+h/3,m],c)}
function rot3(p,o){let [x,y,z]=p;const rx=o.rx||0,ry=o.ry||0,rz=o.rz||0,k=o.k||1;x*=k;y*=k;z*=k;
 if(rz){const c=Math.cos(rz),s=Math.sin(rz);[x,y]=[x*c-y*s,x*s+y*c]}
 if(rx){const c=Math.cos(rx),s=Math.sin(rx);[y,z]=[y*c-z*s,y*s+z*c]}
 if(ry){const c=Math.cos(ry),s=Math.sin(ry);[x,z]=[x*c+z*s,-x*s+z*c]}
 return [x+(o.x||0),y+(o.y||0),z+(o.z||0)]}
/* a group: parts moved, turned (about the group's own origin) and scaled (k) together */
function grp3(o,...parts){const r=[];for(const P of parts)for(const f of P)r.push({p:f.p.map(q=>rot3(q,o)),c:f.c,e:f.e});return r}
/* ---- drawing a model to a picture ---- */
const RGB3={};const rgb3=c=>RGB3[c]||(RGB3[c]=c[0]==='#'?[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]:(c.match(/[\d.]+/g)||[128,128,128]).slice(0,3).map(Number));
function pic3(faces,yaw,k,ow,flash){const c=Math.cos(yaw),sn=Math.sin(yaw),fs=[];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 for(const f of faces){const v=f.p.map(([x,y,z])=>{const X=x*c+z*sn,Z=-x*sn+z*c;return [X,y*CP3-Z*SP3,Z*CP3+y*SP3]});
  const n=v3x(v3s(v[1],v[0]),v3s(v[2],v[0])),ml=Math.hypot(n[0],n[1],n[2])||1;if(n[2]/ml<=.001)continue;
  const sv=v.map(q=>[q[0]*k,-q[1]*k]);for(const q of sv){if(q[0]<x0)x0=q[0];if(q[0]>x1)x1=q[0];if(q[1]<y0)y0=q[1];if(q[1]>y1)y1=q[1]}
  fs.push({v:sv,d:v3c(v)[2]+(f.b||0),l:(n[0]*LT3[0]+n[1]*LT3[1]+n[2]*LT3[2])/ml,c:f.c,e:f.e})}
 if(!fs.length)return null;
 fs.sort((a,b)=>a.d-b.d);const pad=Math.ceil(ow)+2,w=Math.ceil(x1-x0)+pad*2,h=Math.ceil(y1-y0)+pad*2,ax=pad-x0,ay=pad-y0;
 const m=document.createElement('canvas');m.width=w;m.height=h;const g=m.getContext('2d');
 for(const f of fs){let col;if(flash)col='#ffffff';else{const [r,gg,b]=rgb3(f.c),q=f.e?1:.5+.62*Math.max(0,f.l);col='rgb('+Math.min(255,r*q|0)+','+Math.min(255,gg*q|0)+','+Math.min(255,b*q|0)+')'}
  g.fillStyle=col;g.strokeStyle=col;g.lineWidth=.8;g.lineJoin='round';g.beginPath();f.v.forEach(([x,y],i)=>i?g.lineTo(x+ax,y+ay):g.moveTo(x+ax,y+ay));g.closePath();g.fill();g.stroke()}
 const o=document.createElement('canvas');o.width=w;o.height=h;const og=o.getContext('2d');
 if(ow>0){const t=document.createElement('canvas');t.width=w;t.height=h;const tg=t.getContext('2d');tg.drawImage(m,0,0);tg.globalCompositeOperation='source-in';tg.fillStyle='rgba(18,10,4,.92)';tg.fillRect(0,0,w,h);
  for(let i=0;i<8;i++)og.drawImage(t,Math.cos(i*Math.PI/4)*ow,Math.sin(i*Math.PI/4)*ow)}
 og.drawImage(m,0,0);return {cv:o,ax,ay,w,h}}
/* the picture store: one per model look, facing, frame, flash and size. Kept small by forgetting the oldest */
const S3=new Map();let S3K=0;
function pose3(fr){return fr<8?{w:fr/8*Math.PI*2}:fr===9?{at:1}:fr===10?{pk:1}:{}} /* 10: bending to pick something up */
/* draw model `key` (built by mk(pose)) standing at world (x, y), facing world yaw `yw`, frame fr (0-7 walking, 8 idle, 9 attacking).
   Call it inside U3(x, y). sc scales the model */
/* things that move face one of 32 ways (so turning the camera reuses their pictures); things that don't (o.st) are drawn
   at the camera's own angle, in 64 steps */
let M3T=0,M3S=[];const M3L=new Map(); /* M3S: the still models drawn this frame (camTurn makes their next angle first) */ /* M3T: until when this frame may make new model pictures; M3L: each model's last picture */
let LOT=0,CTT=0; /* it2's setting: low-detail pictures while the camera turns (LOT), sharp again 0.25 s after it stops */
function m3(key,mk,x,y,yw,fr,fl,o){o=o||{};const q=Math.max(1,Math.min(3,Math.round(SCL*2)/2))*(o.st&&LOT?.5:1),zq=ZQ(),k=zq*q*(o.sc||1);let db,ry;
 if(o.cy==null){const L=M3L.get(key+'|'+fr+'|'+(fl?1:0));if(L&&L.cv){const m=ctx.getTransform(),sx=(m.a*x+m.c*y+m.e)/SCL,sy=(m.b*x+m.d*y+m.f)/SCL,r=Math.max(L.w,L.h)/(L.z||1)*Math.hypot(m.a,m.b)/SCL+30;
  if(sx<-r||sx>(VX?FW:W)+r||sy<-r*.5-30||sy>H+r)return}} /* it2: town lag: a model nowhere near the screen isn't drawn (or remade when the camera turns) */
 if(o.st){const c=o.cy!=null?o.cy:CAMQ(),r=Math.round((yw-CAMYAW)/(Math.PI/2));db='s'+Math.round(c/(Math.PI/32))+'_'+r;ry=c+r*Math.PI/2;if(o.cy==null)M3S.push([key,mk,yw,fr,fl,o])}
 else{db=((Math.round(yw/(Math.PI/16))%32)+32)%32;ry=db*Math.PI/16}
 const K=key+'|'+db+'|'+fr+'|'+(fl?1:0)+'|'+k+'|'+PITD;
 const LK=key+'|'+fr+'|'+(fl?1:0);let s=S3.get(K);if(o.cy!=null){if(!s&&performance.now()<M3T){s=pic3(mk(pose3(fr)),ry,k,o.ow==null?Math.max(1.2,1.1*q):o.ow*q,fl)||{cv:null};s.z=zq*q;s.db=db;S3.set(K,s)}return s}
 if(!s){const old=M3L.get(LK);if(old&&performance.now()>M3T&&(!o.st||old.db===db))s=old; /* it2: turning the camera lagged: past ~6 ms of new pictures a frame, show the last one and draw the new one next frame */
  else{s=pic3(mk(pose3(fr)),ry,k,o.ow==null?Math.max(1.2,1.1*q):o.ow*q,fl)||{cv:null};s.z=zq*q;s.db=db;S3.set(K,s);M3L.set(LK,s);if(S3.size>4000)S3.delete(S3.keys().next().value)}}
 if(!s.cv)return;const z=s.z||zq*q;ctx.drawImage(s.cv,x-s.ax/z,y-s.ay/z+(o.dy||0),s.w/z,s.h/z)}
/* a ground shadow under a model, drawn standing up at its spot (so call it in U3 too): an ellipse squashed like the ground */
function sh3(x,y,r){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y,r,r*SP3,0,0,7);ctx.fill()}
/* the walk frame for a walk phase, or idle */
const fr3=(mv,wk)=>mv?(Math.floor(((wk||0)/(Math.PI*2))*8)%8+8)%8:8;

