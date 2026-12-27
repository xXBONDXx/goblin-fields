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
let CHOLD=0,CGO=null,CGT=0; /* how long the last step's pictures took, the step being made now, and since when */
function camTurn(){const st=Math.PI/32,T=Math.round(CAMT/st)*st;let d=T-CAMYAW;d=((d+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;if(Math.abs(d)<1e-6)return;const was=CTT;CTT=performance.now();
 const now=CTT,n=Math.min(Math.floor(Math.abs(d)/st+.01),Math.max(SET.lo?2:1,gl3()||!CHOLD?1:CHOLD>200?4:CHOLD>100?2:1)),s2=st*(n>3?4:n>1?2:1),t=Math.abs(d)<=st*1.01?T:Math.round(((CAMYAW+Math.sign(d)*s2+Math.PI*3)%(Math.PI*2)-Math.PI)/s2)*s2; /* quick turning: steps twice as big (to the even angles) while it catches up */ /* one step at a time toward where you're turning, so no picture made is wasted */ /* it2 (2026-12-15): without a graphics card, a computer that takes long over a step (CHOLD) takes bigger ones, so the view keeps up instead of sticking */
 if(t!==CGO){CGO=t;CGT=now}
 const L=M3S;M3S=[];M3T=Math.max(M3T,performance.now()+cl((CTT-was)*.5,6,24));let miss=0;GLJ=gl3()?new Map():null;
 for(const [key,mk,yw,fr,fl,o] of L){const ow=CAMYAW;CAMYAW=t;const s=m3(key,mk,0,0,yw-ow+t,fr,fl,Object.assign({},o,{cy:t}));CAMYAW=ow;if(!s)miss++}
 if(GLJ){const J=[...GLJ.values()];GLJ=null;if(J.length)bake3(J);miss=0}
 if(!miss){CAMYAW=t;CHOLD=performance.now()-CGT;CGO=null}}
function camKeys(dt){if(keys.z)CAMT-=CAMSP*dt;if(keys.x)CAMT+=CAMSP*dt;CAMT=((CAMT+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;
 if(ZMT<ZMIN)ZMT=Math.max(ZMT,ZMINP()); /* dev mode zooms out further (player/dev-fly.js) */ZM+=(ZMT-ZM)*Math.min(1,dt*10);if(Math.abs(ZMT-ZM)<.005)ZM=ZMT}
/* the camera's angle in steps, for the pictures of things that don't turn (walls, props) */
const CAMQ=()=>Math.round(CAMYAW/(Math.PI/32))*(Math.PI/32),ZQ=()=>ZM<.9?Math.max(.3,Math.round(ZM*8)/8):Math.round(ZM*4)/4;
const LT3=(()=>{const l=[-.5,.7,.55],m=Math.hypot(...l);return l.map(v=>v/m)})();
let V3ON=false,V3W=false,UP3=[],OX3=0,OY3=0,GT=[1,0,0,1,0,0],CAM3=null; /* V3W: drawing the world's areas flat, with standing things saved in UP3 for later; OX3/OY3: the area's place in the world */
/* the camera: world point (cx, cy) at the middle of the play area, a little low so you see more ahead */
function camSet(cx,cy,ox,oy){const c=Math.cos(CAMYAW),s=Math.sin(CAMYAW),a=ZM*c,b=-ZM*SP3*s,cc=ZM*s,d=ZM*SP3*c,X0=W/2+(ox||0),Y0=H*.56+(oy||0);GT=[a,b,cc,d,X0-(a*cx+cc*cy),Y0-(b*cx+d*cy)]}
let HLW=false; /* the outside world is being drawn: what stands on a hill is lifted (world/hills.js) */
const w2s0=(x,y)=>[GT[0]*x+GT[2]*y+GT[4],GT[1]*x+GT[3]*y+GT[5]],w2s=(x,y)=>[GT[0]*x+GT[2]*y+GT[4],GT[1]*x+GT[3]*y+GT[5]-(HLW?hlAt(x,y)*CP3*ZM:0)];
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
function grp3(o,...parts){const r=[],rx=o.rx||0,ry=o.ry||0,rz=o.rz||0,k=o.k||1,X=o.x||0,Y=o.y||0,Z=o.z||0,cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry),cz=Math.cos(rz),sz=Math.sin(rz);
 /* rot3's sums with the angles worked out once: the sculpted creatures have thousands of corners */
 for(const P of parts)for(const f of P){const A=f.p,n=A.length,B=new Array(n);for(let i=0;i<n;i++){const q=A[i];let x=q[0]*k,y=q[1]*k,z=q[2]*k,t;if(rz){t=x*cz-y*sz;y=x*sz+y*cz;x=t}if(rx){t=y*cx-z*sx;z=y*sx+z*cx;y=t}if(ry){t=x*cy+z*sy;z=-x*sy+z*cy;x=t}B[i]=[x+X,y+Y,z+Z]}const g={p:B,c:f.c,e:f.e};if(f.o){g.o=rot3(f.o,o);g.b=f.b}r.push(g)}return r}
/* ---- drawing a model to a picture ---- */
const RGB3={};const rgb3=c=>RGB3[c]||(RGB3[c]=c[0]==='#'?c.length===4?[1,2,3].map(i=>parseInt(c[i]+c[i],16)):[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]:(c.match(/[\d.]+/g)||[128,128,128]).slice(0,3).map(Number));
/* it2 (2026-12-15): turning the camera lagged. A model's shape is worked out once (cmp3: its points, and each face's middle and
   the way it faces, in flat lists) and kept with its faces, so a picture from a new angle only turns and paints it */
const CMP3=new WeakMap();let PT3=null;
function cmp3(faces){let m=CMP3.get(faces);if(m)return m;const n=faces.length,P=[],I=new Uint32Array(n+1),N=new Float64Array(n*3),C=new Float64Array(n*3),B=new Float64Array(n),R=new Float64Array(n*3),E=new Uint8Array(n);
 faces.forEach((f,i)=>{for(const q of f.p)P.push(q[0],q[1],q[2]);I[i+1]=P.length/3;const v=v3x(v3s(f.p[1],f.p[0]),v3s(f.p[2],f.p[0])),l=Math.hypot(v[0],v[1],v[2])||1,c=f.o||v3c(f.p),r=rgb3(f.c);
  for(let j=0;j<3;j++){N[i*3+j]=v[j]/l;C[i*3+j]=c[j];R[i*3+j]=r[j]}B[i]=f.b||0;E[i]=f.e?1:0});
 m={n,P:new Float64Array(P),I,N,C,B,R,E,V:new Float64Array(P.length/3*2),D:new Float64Array(n),L:new Float64Array(n),zb:!!faces.z||faces.some(f=>f.o),zs:!!faces.z};CMP3.set(faces,m);return m}
function look3(M,yaw,k,ow){const {P,I,N,C,B,V,D,L}=M,c=Math.cos(yaw),sn=Math.sin(yaw),O=[];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 for(let i=0;i<M.n;i++){const j=i*3,nx=N[j]*c+N[j+2]*sn,nz=-N[j]*sn+N[j+2]*c,ny=N[j+1]*CP3-nz*SP3,nn=nz*CP3+N[j+1]*SP3;if(nn<=.001)continue;
  for(let q=I[i];q<I[i+1];q++){const X=P[q*3]*c+P[q*3+2]*sn,Z=-P[q*3]*sn+P[q*3+2]*c,sx=X*k,sy=-(P[q*3+1]*CP3-Z*SP3)*k;V[q*2]=sx;V[q*2+1]=sy;if(sx<x0)x0=sx;if(sx>x1)x1=sx;if(sy<y0)y0=sy;if(sy>y1)y1=sy}
  D[i]=(-C[j]*sn+C[j+2]*c)*CP3+C[j+1]*SP3+B[i];L[i]=nx*LT3[0]+ny*LT3[1]+nn*LT3[2];O.push(i)}
 if(!O.length)return null;
 O.sort((a,b)=>D[a]-D[b]);const pad=Math.ceil(ow)+2,w=Math.ceil(x1-x0)+pad*2,h=Math.ceil(y1-y0)+pad*2,ax=pad-x0,ay=pad-y0;return {O,w,h,ax,ay}}
/* a model with faces.z (a player in a costume): painted with a depth for every dot, so nothing behind shows through a hat's brim or a collar, also without a
   graphics card (with one, zb does the same). Twice the size, then shrunk, for smooth edges */
function picZ(M,lk,g,yaw,k,flash){const {O,w,h,ax,ay}=lk,{I,P,R,E,V,L}=M,Q=2,w2=w*Q,h2=h*Q,t=document.createElement('canvas');t.width=w2;t.height=h2;const tg=t.getContext('2d'),im=tg.createImageData(w2,h2),px=new Uint32Array(im.data.buffer),zz=new Float32Array(w2*h2).fill(-1e9),c=Math.cos(yaw),sn=Math.sin(yaw);
 const X=q=>(V[q*2]+ax)*Q-.5,Y=q=>(V[q*2+1]+ay)*Q-.5,Z=q=>(-P[q*3]*sn+P[q*3+2]*c)*CP3+P[q*3+1]*SP3;
 for(const i of O){const q0=flash?1:E[i]?1:.5+.62*Math.max(0,L[i]),j=i*3,u=v=>flash?255:Math.min(255,R[j+v]*q0|0),col=(255<<24|u(2)<<16|u(1)<<8|u(0))>>>0,a=I[i],xa=X(a),ya=Y(a),za=Z(a);
  for(let b=a+1;b<I[i+1]-1;b++){const xb=X(b),yb=Y(b),zb=Z(b),xc=X(b+1),yc=Y(b+1),zc=Z(b+1),d=(xb-xa)*(yc-ya)-(xc-xa)*(yb-ya);if(Math.abs(d)<1e-6)continue;
   const x0=Math.max(0,Math.ceil(Math.min(xa,xb,xc))),x1=Math.min(w2-1,Math.floor(Math.max(xa,xb,xc))),y0=Math.max(0,Math.ceil(Math.min(ya,yb,yc))),y1=Math.min(h2-1,Math.floor(Math.max(ya,yb,yc)));
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const m=((x-xa)*(yc-ya)-(xc-xa)*(y-ya))/d,n=((xb-xa)*(y-ya)-(x-xa)*(yb-ya))/d;if(m<-1e-4||n<-1e-4||m+n>1.0001)continue;const z=za+m*(zb-za)+n*(zc-za),o=y*w2+x;if(z>=zz[o]){zz[o]=z;px[o]=col}}}}
 tg.putImageData(im,0,0);g.imageSmoothingQuality='high';g.drawImage(t,0,0,w,h)}
function pic3(faces,yaw,k,ow,flash){const M=cmp3(faces),lk=look3(M,yaw,k,ow);if(!lk)return null;const {O,w,h,ax,ay}=lk,{I,R,E,V,L}=M;
 const o=document.createElement('canvas');o.width=w;o.height=h;const g=o.getContext('2d');g.lineJoin='round';
 const face=i=>{let q=I[i];g.moveTo(V[q*2]+ax,V[q*2+1]+ay);for(q++;q<I[i+1];q++)g.lineTo(V[q*2]+ax,V[q*2+1]+ay);g.closePath()};
 g.lineWidth=.8;let last='',open=false;const end=()=>{if(open){g.fill();g.stroke();open=false}};
 if(M.zs)picZ(M,lk,g,yaw,k,flash);else for(const i of O){let col;if(flash)col='#ffffff';else{const q=E[i]?1:.5+.62*Math.max(0,L[i]),j=i*3;col='rgb('+Math.min(255,R[j]*q|0)+','+Math.min(255,R[j+1]*q|0)+','+Math.min(255,R[j+2]*q|0)+')'}
  if(col!==last){end();g.fillStyle=col;g.strokeStyle=col;last=col}if(!open){g.beginPath();open=true}face(i)} /* faces next to each other in the same colour go in one go */
 end();
 if(ow>0){if(!PT3){PT3=document.createElement('canvas');PT3.g=PT3.getContext('2d')}const t=PT3,tg=t.g;if(t.width<w||t.height<h){t.width=Math.max(t.width,w);t.height=Math.max(t.height,h)} /* the dark outline goes underneath: one scratch picture for all of them */
  tg.globalCompositeOperation='copy';tg.drawImage(o,0,0);tg.globalCompositeOperation='source-in';tg.fillStyle='rgba(18,10,4,.92)';tg.fillRect(0,0,t.width,t.height);
  g.globalCompositeOperation='destination-over';for(let i=0;i<8;i++)g.drawImage(t,0,0,w,h,Math.cos(i*Math.PI/4)*ow,Math.sin(i*Math.PI/4)*ow,w,h)}
 return {cv:o,ax,ay,w,h}}
/* it2 (2026-12-15): turning the camera lagged: every step paints every building and tree in view again, by hand. The graphics
   card does it here instead, all in one go (GLW x GLW, as many as fit, then copied out): the same faces in the same order and
   colours as pic3, which still paints everything when there is no graphics card to use (GL3 === false) */
let GL3=null;const GLW=2048;
function gl3(){if(GL3!==null)return GL3;GL3=false;try{const cv=document.createElement('canvas');cv.width=cv.height=GLW;
  const g=cv.getContext('webgl',{alpha:true,antialias:true,depth:true,premultipliedAlpha:true,failIfMajorPerformanceCaveat:true});if(!g||!g.getExtension('OES_element_index_uint')||g.getContextAttributes().antialias===false)return false;
  {const i=g.getExtension('WEBGL_debug_renderer_info'),n=i?String(g.getParameter(i.UNMASKED_RENDERER_WEBGL)):'';if(/swiftshader|llvmpipe|softpipe|basic render/i.test(n))return false} /* a graphics card played by the processor: slower than painting by hand */
  const sh=(t,c)=>{const o=g.createShader(t);g.shaderSource(o,c);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},pr=g.createProgram();
  g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec3 p,n;attribute vec4 c;uniform vec4 r;uniform vec4 o;uniform vec3 l;uniform float f;varying vec3 v;'+
   'vec3 t(vec3 q){float X=q.x*r.x+q.z*r.y,Z=-q.x*r.y+q.z*r.x;return vec3(X,q.y*r.z-Z*r.w,Z*r.z+q.y*r.w);}'+
   'void main(){vec3 a=t(p);gl_Position=vec4((a.x*o.x+o.y)/'+GLW/2+'.-1.,1.-(-a.y*o.x+o.z)/'+GLW/2+'.,clamp(-a.z/4096.,-1.,1.),1.);float q=c.a>.5?1.:.5+.62*max(0.,dot(t(n),l));v=f>1.5?vec3(1.):f>.5?vec3(18.,10.,4.)/255.:min(vec3(255.),floor(c.rgb*q))/255.;}'));
  g.attachShader(pr,sh(g.FRAGMENT_SHADER,'precision mediump float;varying vec3 v;void main(){gl_FragColor=vec4(v,1.);}'));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error('link');g.useProgram(pr);
  const a=n=>g.getAttribLocation(pr,n),u=n=>g.getUniformLocation(pr,n);GL3={cv,g,p:a('p'),n:a('n'),c:a('c'),r:u('r'),o:u('o'),l:u('l'),f:u('f'),ib:g.createBuffer()};for(const k of ['p','n','c'])g.enableVertexAttribArray(GL3[k]);g.viewport(0,0,GLW,GLW);g.disable(g.DEPTH_TEST);g.disable(g.CULL_FACE);g.disable(g.BLEND);
  cv.addEventListener('webglcontextlost',()=>{GL3=false})}catch(e){GL3=false}return GL3}
function glMesh(M){if(M.vb&&M.gl===GL3)return;const {g}=GL3,A=[],T=new Uint32Array(M.n+1);let nv=0;
 for(let i=0;i<M.n;i++){const a=M.I[i],b=M.I[i+1];for(let q=a;q<b;q++)A.push(M.P[q*3],M.P[q*3+1],M.P[q*3+2],M.N[i*3],M.N[i*3+1],M.N[i*3+2],M.R[i*3],M.R[i*3+1],M.R[i*3+2],M.E[i]);nv+=Math.max(0,b-a-2)*3;T[i+1]=nv}
 M.gl=GL3;M.vb=g.createBuffer();M.X=new Uint32Array(nv);g.bindBuffer(g.ARRAY_BUFFER,M.vb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(A),g.STATIC_DRAW)}
/* paint every job {F, yaw, k, ow, flash, done(picture)} */
function bake3(J){const {g,cv}=GL3;let x=0,y=0,row=0,out=[];
 const flush=()=>{for(const [j,q,X,Y] of out){const o=document.createElement('canvas');o.width=q.w;o.height=q.h;o.getContext('2d').drawImage(cv,X,Y,q.w,q.h,0,0,q.w,q.h);j.done({cv:o,ax:q.ax,ay:q.ay,w:q.w,h:q.h})}out=[];x=y=row=0};
 for(const j of J){const M=cmp3(j.F),q=look3(M,j.yaw,j.k,j.ow);if(!q){j.done(null);continue}if(q.w>GLW||q.h>GLW){j.done(pic3(j.F,j.yaw,j.k,j.ow,j.flash));continue}
  if(x+q.w>GLW){x=0;y+=row;row=0}if(y+q.h>GLW)flush();if(!out.length){g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)}
  glMesh(M);let n=0;for(const i of q.O){const a=M.I[i],b=M.I[i+1];for(let v=a+1;v<b-1;v++){M.X[n++]=a;M.X[n++]=v;M.X[n++]=v+1}}
  g.bindBuffer(g.ARRAY_BUFFER,M.vb);g.vertexAttribPointer(GL3.p,3,g.FLOAT,false,40,0);g.vertexAttribPointer(GL3.n,3,g.FLOAT,false,40,12);g.vertexAttribPointer(GL3.c,4,g.FLOAT,false,40,24);
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,GL3.ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,M.X.subarray(0,n),g.STREAM_DRAW);
  g.uniform4f(GL3.r,Math.cos(j.yaw),Math.sin(j.yaw),CP3,SP3);g.uniform3f(GL3.l,LT3[0],LT3[1],LT3[2]);const X=x+q.ax,Y=y+q.ay;
  if(j.ow>0){g.uniform1f(GL3.f,1);const w=j.ow+.4;for(let i=0;i<8;i++){g.uniform4f(GL3.o,j.k,X+Math.cos(i*Math.PI/4)*w,Y+Math.sin(i*Math.PI/4)*w,0);g.drawElements(g.TRIANGLES,n,g.UNSIGNED_INT,0)}}
  g.uniform1f(GL3.f,j.flash?2:0);g.uniform4f(GL3.o,j.k,X,Y,0);if(M.zb){g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL)} /* buildings from the kit (zb): nothing behind shows through, whatever the order */
  g.drawElements(g.TRIANGLES,n,g.UNSIGNED_INT,0);if(M.zb)g.disable(g.DEPTH_TEST);
  out.push([j,q,x,y]);x+=q.w;row=Math.max(row,q.h)}
 flush()}
/* one picture now: big models on the graphics card (the same picture, much sooner), small ones by hand */
function pnt3(F,yaw,k,ow,fl){if(F.length<1200&&!cmp3(F).zb||!gl3())return pic3(F,yaw,k,ow,fl);let r=null;bake3([{F,yaw,k,ow,flash:fl,done:p=>{r=p}}]);return r}
/* a model's faces, by look and frame: kept, so a new angle doesn't build the model again. The longest unused go first */
const F3=new Map();let F3N=0;
function faces3(key,fr,mk){const K=key+'|'+fr;let F=F3.get(K);if(F)F3.delete(K);else{F=mk(pose3(fr));F3N+=F.length;while(F3N>5e5&&F3.size){const [a,b]=F3.entries().next().value;F3N-=b.length;F3.delete(a)}}F3.set(K,F);return F}
/* the picture store: one per model look, facing, frame, flash and size. Kept small by forgetting the oldest */
const S3=new Map();let S3K=0,S3B=0;const S3MAX=3e8; /* it2 (2026-12-15): capped by memory (300 MB), the longest unused go first: it used to keep every angle of everything, over 1 GB */
function s3Put(K,s){S3.set(K,s);S3B+=(s.w||0)*(s.h||0)*4;while(S3B>S3MAX&&S3.size>1){const [k,o]=S3.entries().next().value;S3B-=(o.w||0)*(o.h||0)*4;S3.delete(k)}}
function m3lPut(LK,s){M3L.delete(LK);M3L.set(LK,s);if(M3L.size>700)M3L.delete(M3L.keys().next().value)}
let GLJ=null; /* pictures camTurn is asking the graphics card for */
function pose3(fr){return fr<8?{w:fr/8*Math.PI*2}:fr===9?{at:1}:fr===10?{pk:1}:fr>10?{w:(fr-11)/8*Math.PI*2,at:1}:{}} /* 10: bending to pick something up; 11-18: attacking on the move */
/* draw model `key` (built by mk(pose)) standing at world (x, y), facing world yaw `yw`, frame fr (0-7 walking, 8 idle, 9 attacking).
   Call it inside U3(x, y). sc scales the model */
/* things that move face one of 32 ways (so turning the camera reuses their pictures); things that don't (o.st) are drawn
   at the camera's own angle, in 64 steps */
let M3T=0,M3S=[];const M3L=new Map(); /* M3S: the still models drawn this frame (camTurn makes their next angle first) */ /* M3T: until when this frame may make new model pictures; M3L: each model's last picture */
let LOT=0,CTT=0; /* it2's setting: low-detail pictures while the camera turns (LOT), sharp again 0.25 s after it stops */
function m3(key,mk,x,y,yw,fr,fl,o){o=o||{};mLoCheck();const q=Math.max(1,Math.min(3,Math.round(SCL*2)/2))*(o.st&&LOT?.5:1),zq=ZQ(),k=zq*q*(o.sc||1);let db,ry;
 if(o.cy==null){const L=M3L.get(key+'|'+fr+'|'+(fl?1:0));if(L&&L.cv){const m=ctx.getTransform(),sx=(m.a*x+m.c*y+m.e)/SCL,sy=(m.b*x+m.d*y+m.f)/SCL,r=Math.max(L.w,L.h)/(L.z||1)*Math.hypot(m.a,m.b)/SCL+30;
  if(sx<-r||sx>(VX||TXHIDE?FW:W)+r||sy<-r*.5-30||sy>H+r)return}} /* it2: town lag: a model nowhere near the screen isn't drawn (or remade when the camera turns) */
 if(o.st){const c=o.cy!=null?o.cy:CAMQ(),r=Math.round((yw-CAMYAW)/(Math.PI/2));db='s'+Math.round(c/(Math.PI/32))+'_'+r;ry=c+r*Math.PI/2;if(o.cy==null)M3S.push([key,mk,yw,fr,fl,o])}
 else{db=((Math.round(yw/(Math.PI/16))%32)+32)%32;ry=db*Math.PI/16}
 const K=key+'|'+db+'|'+fr+'|'+(fl?1:0)+'|'+k+'|'+PITD;
 const LK=key+'|'+fr+'|'+(fl?1:0);let s=S3.get(K);const ow=o.ow==null?Math.max(1.2,1.1*q):o.ow*q;if(o.cy!=null){if(s)return s;const put=p=>{s=p||{cv:null};s.z=zq*q;s.db=db;s3Put(K,s)};if(GLJ){if(!GLJ.has(K))GLJ.set(K,{F:faces3(key,fr,mk),yaw:ry,k,ow,flash:fl,done:put});return null}if(performance.now()<M3T)put(pnt3(faces3(key,fr,mk),ry,k,ow,fl));return s}
 if(s){S3.delete(K);S3.set(K,s);m3lPut(LK,s)}else{const old=M3L.get(LK);if(old&&performance.now()>M3T&&(!o.st||old.db===db))s=old; /* it2: turning the camera lagged: past ~6 ms of new pictures a frame, show the last one and draw the new one next frame */
  else{s=pnt3(faces3(key,fr,mk),ry,k,ow,fl)||{cv:null};s.z=zq*q;s.db=db;s3Put(K,s);m3lPut(LK,s)}}
 if(!s.cv)return;const z=s.z||zq*q;if(o.gl)csHalo(s,o.gl,x-s.ax/z,y-s.ay/z+(o.dy||0),z);ctx.drawImage(s.cv,x-s.ax/z,y-s.ay/z+(o.dy||0),s.w/z,s.h/z)}
/* a ground shadow under a model, drawn standing up at its spot (so call it in U3 too): an ellipse squashed like the ground */
function sh3(x,y,r){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y,r,r*SP3,0,0,7);ctx.fill()}
/* the walk frame for a walk phase, or idle */
const fr3=(mv,wk)=>mv?(Math.floor(((wk||0)/(Math.PI*2))*8)%8+8)%8:8;

