/* ---- the building kit (list 12): roofs, walls, windows and doors modelled in Godot (tools/godot-models/building_kit.gd), put on every building
   here, in the building's own colours ---- A building is still made from boxes and prisms by its own function; kSkin then covers their faces:
   a wall or roof whose colour is in the look's list gets that surface laid over it, side by side and cut to its edges, and a lit window gets its
   frame and panes. kp puts one piece somewhere. Show only: walls stand where they stood.
   Every new face keeps `o`, the middle of the face it lies on, for painting far things first (cmp3), so a building sorts as its plain one did.
   With Detail: Low, or no graphics card, buildings keep their plain shapes (KHI) ---- */
const KHI=()=>!!(MONHI||!mLo());
/* a surface: how big one patch is, and how dark what shows between its stones or tiles is */
const KSZ={tile:[36,20,.5],slate:[36,18,.5],scale:[32,18,.55],thatch:[36,18,.6],stone:[48,22,.6],block:[64,26,.62],brick:[16.2,12,.7],plast:[60,44,1],adobe:[72,48,1],plank:[64,25,.5]};
const KROOF={tile:1,slate:1,scale:1,thatch:1},KTN=new Map(),KPC=new Map();
const kTint=(c,g)=>{g=Math.round(g*48)/48;const K=c+'|'+g;let r=KTN.get(K);if(r)return r;if(KTN.size>6000)KTN.clear();r='#'+rgb3(c).map(v=>Math.max(0,Math.min(255,Math.round(v*g))).toString(16).padStart(2,'0')).join('');KTN.set(K,r);return r};
/* a piece's faces with their shade (1 = the building's own colour); those on a wall are put in order, nearest the wall first */
function kPiece(n){let L=KPC.get(n);if(L!==undefined)return L;const F=mdl('kit_'+n);if(!F){KPC.set(n,null);return null}
 const M=[];for(let i=0;i<F.length;i++){const a=F[i],b=F[i+1];if(b&&a.c===b.c&&a.s===b.s&&a.e===b.e){const s=q=>a.p.findIndex(r=>r[0]===q[0]&&r[1]===q[1]&&r[2]===q[2]),k=b.p.map(s),n=k.findIndex(v=>v<0);
   if(n>=0&&k.filter(v=>v>=0).length===2){const u=v3x(v3s(a.p[1],a.p[0]),v3s(a.p[2],a.p[0])),w=v3x(v3s(b.p[1],b.p[0]),v3s(b.p[2],b.p[0]));if(v3d(u,w)>.999*Math.hypot(...u)*Math.hypot(...w)){const j=k[(n+2)%3],P=a.p.slice();P.splice(j||3,0,b.p[n]);const e=k[(n+1)%3];if((j===(e+1)%3||e===(j+1)%3)){if(e===(j+1)%3){P.length=0;P.push(...a.p);P.splice(j+1,0,b.p[n])}M.push({...a,p:P});i++;continue}}}}M.push(a)} /* two triangles that make one flat four-cornered face: one face */
 L=M.map(f=>({p:f.p,c:f.c,s:f.s||0,e:f.e||0,g:f.s?rgb3(f.c)[0]/191:1,z:Math.max(...f.p.map(q=>q[2]))}));if(!KSZ[n])L.sort((a,b)=>a.z-b.z);KPC.set(n,L);return L}
/* one piece at x, y, z, turned by ry, sx sy sz times as big. cols: its slots' colours; gl: the glass's colour; b: how much nearer it counts (it stands
   on a wall); fr: it stands free, so its faces are sorted one by one. When buildings are plain: `old`, the shapes it stands in for */
function kp(n,o,...old){const L=KHI()&&kPiece(n);if(!L)return [].concat(...old);const c=Math.cos(o.ry||0),s=Math.sin(o.ry||0),X=o.x||0,Y=o.y||0,Z=o.z||0,sx=o.sx||o.k||1,sy=o.sy||o.k||1,sz=o.sz||o.k||1,cs=o.cols||[],C=o.fr?null:[X+s*1.5,Y+8*sy,Z+c*1.5];
 return L.map(f=>{const q={p:f.p.map(([x,y,z])=>{x*=sx;z*=sz;return [X+x*c+z*s,Y+y*sy,Z-x*s+z*c]}),c:f.s?kTint(cs[f.s-1]||'#8a6a4a',f.g):f.e&&o.gl?kTint(o.gl,.85+.15*(rgb3(f.c)[2]-96)/80):f.c,b:o.b==null?24:o.b};if(f.e)q.e=1;if(C)q.o=C;return q})}
/* ridge tiles along x from x0 to x1 (rz 1: along z), at height y over the middle m */
function kRidge(x0,x1,y,m,c,rz){const L=KHI()&&kPiece('ridge');if(!L)return null;const F=[],n=Math.max(1,Math.round((x1-x0)/12)),k=(x1-x0)/n/12;for(let i=0;i<n;i++)for(const f of L)F.push({p:f.p.map(([x,y_,z])=>{const u=x0+(i*12+x)*k;return rz?[m-z,y+y_,u]:[u,y+y_,m+z]}),c:kTint(c,f.g),b:6});
 return F}
/* cut a face (points [u, v, h]) to one side of a line: keep a*u + b*v <= d */
function kCut(P,a,b,d){const R=[];for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],s=a*p[0]+b*p[1]-d,t=a*q[0]+b*q[1]-d;if(s<=0)R.push(p);if(s<0&&t>0||s>0&&t<0){const k=s/(s-t);R.push([p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,p[2]+(q[2]-p[2])*k])}}return R}
/* cover a building's faces. S: the look {m: {colour: surface}, any: the surface for other big upright faces, no: [colours any leaves alone],
   roof: the roofs' colour and gab, trim: what colour its gable ends and their boards are, win: which window ('win', 'winA' or 0), fr: its frame's colours}.
   ox, oz: where the faces' own middle is in the building (a piece of wall by itself: the stones carry on from the next piece) */
function kSkin(F,S,ox,oz){if(!KHI()||!mdl('kit_tile'))return F;ox=ox||0;oz=oz||0;const R=[],W=S.win===0?null:S.win||'win';
 for(const f of F){const P=f.p,n=P.length;if(f.o||n<3||n>14){R.push(f);continue}
  let N=[0,0,0];for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];N[0]+=(a[1]-b[1])*(a[2]+b[2]);N[1]+=(a[2]-b[2])*(a[0]+b[0]);N[2]+=(a[0]-b[0])*(a[1]+b[1])}
  const A=Math.hypot(...N);if(A/2<50){R.push(f);continue}N=N.map(q=>q/A);
  if(N[1]>.985||N[1]<-.25){R.push(f);continue} /* floors, flat tops and undersides stay plain */
  const h=Math.hypot(N[0],N[2]),V=[-N[0]*N[1]/h,h,-N[2]*N[1]/h],U=v3x(V,N),up=Math.abs(N[1])<.13;
  const Q=P.map(p=>{const q=[p[0]+ox,p[1],p[2]+oz];return [v3d(q,U),v3d(q,V),0]}),us=Q.map(q=>q[0]),vs=Q.map(q=>q[1]),u0=Math.min(...us),u1=Math.max(...us),v0=Math.min(...vs),v1=Math.max(...vs),w=u1-u0,t=v1-v0,C=v3c(P);
  const off=v3d([P[0][0]+ox,P[0][1],P[0][2]+oz],N),at=(u,v,z)=>[U[0]*u+V[0]*v+N[0]*(off+z)-ox,U[1]*u+V[1]*v+N[1]*(off+z),U[2]*u+V[2]*v+N[2]*(off+z)-oz];
  if(f.e){ /* a lit window: panes and a frame, as big as it is */
   if(W&&up&&n===4&&w>6.5&&w<27&&t>7&&t<22&&A/2>w*t*.95){const L=kPiece(W);if(L){const aw=W==='win'?24:11.2,ah=W==='win'?17:18.6,y0=W==='win'?1.6:0,sx=w/aw,sy=t/ah,sz=Math.min(1,Math.max(.6,sx)),fc=S.fr||['#4a3018','#7a5636'],b=(f.b||0)+6;
    for(const q of L){const g={p:q.p.map(([x,y,z])=>at((u0+u1)/2+x*sx,v0+(y-y0)*sy,z*sz)),c:q.s?kTint(fc[q.s-1],q.g):q.e?kTint(f.c,.86+.22*(rgb3(q.c)[2]-96)/80):q.c,o:C,b};if(q.e)g.e=1;R.push(g)}continue}}
   R.push(f);continue}
  let k=S.m&&S.m[f.c],c=f.c;const gab=n===3&&up&&KROOF[k];
  if(gab){c=S.gab||c;k=S.gabk||S.m[c]||'plast'}else if(k&&KROOF[k]&&up&&!S.steep)k=null;
  if(!k&&S.any&&up&&Math.min(w,t)>=11&&!(S.no&&S.no.includes(f.c)))k=S.any;
  if(!k||A/2<(KROOF[k]?50:110)||Math.min(w,t)<(KROOF[k]?5:7)){R.push(f);continue}
  /* is it a plain shape without dents? (which side of each edge is inside) */
  const E=[];let ok=true;for(let i=0;i<n;i++){const a=Q[i],b=Q[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(l<1e-6)continue;E.push([dy/l,-dx/l,(dy*a[0]-dx*a[1])/l])}
  for(const [a,b,d] of E)for(const q of Q)if(a*q[0]+b*q[1]-d>.05)ok=false;if(!ok){R.push(f);continue}
  const L=kPiece(k),[pw,ph,bk]=KSZ[k],B=f.b||0,vb=KROOF[k]?v0:Math.min(0,Math.floor(v0/ph)*ph),y0=Math.min(...P.map(p=>p[1])),y1=Math.max(...P.map(p=>p[1]));
  R.push({p:P,c:kTint(c,bk),o:C,b:B});
  for(let j=Math.floor((v0-vb)/ph);vb+j*ph<v1;j++)for(let i=Math.floor(u0/pw)-1;i*pw<u1;i++)for(const q of L){let X=q.p.map(p=>[p[0]+i*pw,p[1]+vb+j*ph,p[2]]),mu=1e9,Mu=-1e9,mv=1e9,Mv=-1e9;for(const p of X){if(p[0]<mu)mu=p[0];if(p[0]>Mu)Mu=p[0];if(p[1]<mv)mv=p[1];if(p[1]>Mv)Mv=p[1]}
   if(Mu<=u0||mu>=u1||Mv<=v0-2.5||mv>=v1)continue;
   for(const [a,b,d] of E){let out=false;for(const p of X)if(a*p[0]+b*p[1]-d>1e-3){out=true;break}if(out){X=kCut(X,a,b,d);if(X.length<3)break}}if(X.length<3)continue;
   const p=X.map(([u,v,z])=>at(u,v,z)),y=v3c(p)[1];let g=S.amp&&q.g>.62?1+(q.g-1)*S.amp:q.g;if(!KROOF[k])g*=(1-.2*Math.max(0,1-(y-y0)/11))*(1-.14*Math.max(0,1-(y1-y)/7));else g*=.93+.12*(y-y0)/(y1-y0||1); /* darker by the ground and under the eaves */
   R.push({p,c:kTint(c,g),o:C,b:B})}
  if(gab&&S.trim){ /* boards along the gable's two slopes, and one across */
   const top=Q.reduce((a,b)=>b[1]>a[1]?b:a),lo=Q.filter(q=>q!==top);for(const q of lo){const dx=top[0]-q[0],dy=top[1]-q[1],l=Math.hypot(dx,dy),nx=(q[0]<top[0]?1:-1)*dy/l*3.4,ny=(q[0]<top[0]?-1:1)*dx/l*3.4,a=at(q[0],q[1],1),b=at(top[0],top[1],1),d=at(top[0],top[1]+ny*1.2,1),e=at(q[0]+nx,q[1]+ny+.01,1),z=q[0]<top[0]?[a,e,d,b]:[a,b,d,e];R.push({p:z,c:kTint(S.trim,1),o:C,b:B})}
   if(w>30){const v=v0+t*.42,x=w*.27,m=(u0+u1)/2;R.push({p:[at(m-x,v,.9),at(m+x,v,.9),at(m+x-1.6,v+2.8,.9),at(m-x+1.6,v+2.8,.9)],c:kTint(S.trim,.9),o:C,b:B},{p:[at(m-1.4,v0,.95),at(m+1.4,v0,.95),at(m+1.4,v,.95),at(m-1.4,v,.95)],c:kTint(S.trim,.95),o:C,b:B})}}}
 return R}
/* ---- the looks ---- */
const kM=(...a)=>{const m={};for(let i=0;i<a.length;i+=2)for(const c of [].concat(a[i]))if(c)m[c]=a[i+1];return m};
const KDRK=['#2e1c10','#5a3a22','#3a2a1e','#3a2414','#2a1c10','#5a4030','#2a1a10','#4a3420','#5a3a1e','#2a0e08','#3a3230','#4a3018','#1a1210']; /* doors and dark openings */
/* a country's stone and roofs */
const KST={humans:['block','slate','win'],elves:['plast','scale','winA'],sand:['adobe','scale','winA'],mesa:['adobe','scale','winA'],dwarves:['block','slate','win'],ice:['block',0,'win'],pirate:['plank','slate','win'],forgotten:['stone','slate','winA'],none:['stone','slate','win']};
function kSty(s){const S=STY[s]||STY.none,[w,r,q]=KST[s]||KST.none,o={m:{},any:w,no:KDRK.concat(S.bn,S.tr,'#e8e0d0','#141414'),win:q,fr:s==='elves'?[S.tr,S.w2]:s==='sand'||s==='mesa'||s==='dwarves'||s==='forgotten'?[S.w2,S.w2]:['#4a3018','#7a5636'],gab:S.w,gabk:w,trim:S.tr};if(r){o.m[S.rf]=r;o.steep=1}return o}
/* these functions' buildings, covered in that look */
{const W=(f,S)=>(...a)=>{const F=f(...a);return KHI()?kSkin(F,typeof S==='function'?S(...a):S):F};
 bld3=W(bld3,(w,d,o)=>({m:kM(o.wall,'plast',o.roof,o.beam==='#c8a840'?'scale':'tile',['#7a4a3a','#8a8478'],'brick'),gab:o.wall,trim:o.beam,fr:[o.beam,o.beam]}));
 house3=W(house3,i=>{const q=HSPEC[i%HSPEC.length],st=q[3]<0,wl=st?HSTN:HWL[q[3]],rf=q[4];return {m:kM(HRF[rf],rf==='thatch'?'thatch':/slate/.test(rf)?'slate':'tile',wl,st?'stone':'plast',['#7a4a3a','#8a8479'],st?'stone':'brick'),gab:wl,trim:['#5a3a22','#4a3020','#6a4426'][i%3],fr:['#4a3018','#7a5636']}});
 innModel=W(innModel,s=>{const S=kSty(s);S.any=0;if(s==='humans'){S.m=kM('#8a3a2a','tile','#9a948a','stone','#e8dcc0','plast');S.gab='#e8dcc0';S.gabk='plast';S.trim='#4a3018'}else{S.m[STY[s].w]=S.m[STY[s].w2]=KST[s][0]}S.m['#7a746a']='stone';return S});
 const P=s=>kSty(s);stlHouse=W(stlHouse,s=>s==='humans'||s==='ice'?{win:0}:P(s));stlWall=W(stlWall,P);stlTower=W(stlTower,P);stlGate=W(stlGate,P);stlKeep=W(stlKeep,P);stlRuin=W(stlRuin,()=>({any:'block',no:KDRK,win:0}));
 spTower3=W(spTower3,{m:kM(['#ece8e0','#d8d2c6',shade('#ece8e0',-22)],'block'),win:'winA',fr:['#d8d2c6','#d8b040']});spTop3=W(spTop3,{m:kM('#ece8e0','block','#9a8ad8','scale'),steep:1,win:'winA',fr:['#d8d2c6','#d8b040']});
 dfForge3=W(dfForge3,{m:kM(['#5e5864','#4a4450','#3e3638'],'block'),win:0});dfGate3=W(dfGate3,{m:kM(['#5e5864','#4a4450'],'block'),win:0});
 vtGate3=W(vtGate3,{m:kM(['#d4ae6c','#b08a50'],'block'),win:0});vtWall3=W(vtWall3,{m:kM('#c8a468','block'),win:0});htGate3=W(htGate3,{m:kM(['#46404f','#2e2936','#5c5466'],'stone'),win:0});htWall3=W(htWall3,{m:kM('#3a3642','stone'),win:0});
 rmWal=(old=>(F,b,c,sd)=>{const n=F.length,r=old(F,b,c,sd);if(KHI()){const L=F.splice(n);for(const q of kSkin(L,{any:'adobe',win:0}))F.push(q)}return r})(rmWal)}
/* Dawnwatch Keep's walls and gate, and the keeps with their own boxes (town.js), before models.js puts the refined ones over them */
const KOLD={keep:T3M.keep,bh:T3M.bh,elfh:T3M.elfh};
castle3=(old=>()=>{if(KCAS)return KCAS;const L=old(),S={m:kM(['#6e6c74','#7e7c86'],'block'),win:0};for(const q of L)if(/^c(wall|gate)/.test(q.k)){const mk=q.mk;q.mk=()=>kSkin(mk(),S)}return L})(castle3);
