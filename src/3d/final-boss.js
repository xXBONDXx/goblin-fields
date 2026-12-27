/* ================= the final boss's figure =================
   it2 (2026-12-27): "dark grey/black with red glowing eyes and some red highlights and wield a magical looking sword, uses all combat
   styles and has an animation for summoning minions much like player summons". Only his look and his moves so far: he isn't in the world yet.
   fbDraw(x, y, act, u, yaw, wk) draws him: act is one of FBACT (null: he stands, or walks when wk is 0-7), u 0-1 how far through the move he is.
   The blow lands / the arrow flies / the spell goes off at FBHIT; his minions climb out of the ground from FBRISE on. For show only. */
const FBR='#ff2a1a',FBR2='#ff7a50',FBN={idle:20,melee:34,ranged:50,magic:40,summon:64},FBHIT=.56,FBRISE=.5,FBSTAB=.145,FBPULL=.87,FBACT=['melee','ranged','magic','summon'];
/* a spike that bends: n pieces, each turned a little further (bx forward, bz sideways) */
function fbHorn(r,len,n,c,bx,bz,tip,i){i=i||0;const h=len/n;return grp3({y:i?h:0,rx:i?bx:0,rz:i?bz:0},lat3(0,0,0,r*(1-i/n),i===n-1?0:r*(1-(i+1)/n),h+.15,6,i===n-1&&tip||c),i<n-1?fbHorn(r,len,n,c,bx,bz,tip,i+1):[])}
/* his sword: a black blade with burning edges and runes; pieces of it float beside the tip. y = 0 is the grip */
function fbSword(n){const F=[],c='#16131a',add=a=>{for(const f of a)F.push(f)},E={e:1};
 add(lat3(0,-4.4,0,.75,.75,7.4,6,'#2a2228'));for(let i=0;i<3;i++)add(lat3(0,-3.6+i*2,0,.92,.92,.5,6,'#5a1414'));add(sph3(0,-5.4,0,1.5,FBR,{e:1,n:7,m:5}));add(lat3(0,-5,0,1.3,1.3,.8,6,c)); /* grip and pommel */
 add(box3(-1.7,2.6,-1.2,1.7,4.8,1.2,c));for(const d of[-1,1])add(grp3({x:d*1.3,y:3.6,rz:-d*1.15},lat3(0,0,0,1.25,.9,3.4,5,c),grp3({y:3.4,rz:d*.75},lat3(0,0,0,.95,0,4.6,5,'#2c2832')))); /* a guard like claws */
 add(sph3(0,3.7,1.1,1.15,FBR2,{e:1,n:7,m:5}));add(sph3(0,3.7,-1.1,1.15,FBR2,{e:1,n:7,m:5}));
 const W=[[4.8,1.5],[8,2.3],[12,1.7],[17,1.95],[23,1.75],[28,1.5]],z=.42; /* the blade, a little uneven; the edges glow */
 for(let i=0;i<W.length-1;i++){const [y0,a]=W[i],[y1,b]=W[i+1];add(out3([[[-a,y0,z],[a,y0,z],[b,y1,z],[-b,y1,z]],[[-a,y0,-z],[-b,y1,-z],[b,y1,-z],[a,y0,-z]]],[0,(y0+y1)/2,0],i%2?'#1c1820':c));
  for(const d of[-1,1])add(out3([[[d*a,y0,z],[d*(a+.75),y0+.2,0],[d*(b+.75),y1,0],[d*b,y1,z]],[[d*a,y0,-z],[d*b,y1,-z],[d*(b+.75),y1,0],[d*(a+.75),y0+.2,0]]],[0,(y0+y1)/2,0],i%2?'#e01e12':FBR,1))}
 add(out3([[[-1.5,28,z],[1.5,28,z],[0,34,0]],[[-1.5,28,-z],[0,34,0],[1.5,28,-z]]],[0,30,0],c));for(const d of[-1,1])add(out3([[[d*1.5,28,z],[d*2.25,28,0],[0,34.6,0]],[[d*1.5,28,-z],[0,34.6,0],[d*2.25,28,0]]],[0,30,0],FBR,1));
 for(const [y,k] of[[8,0],[11.6,1],[15.2,2],[18.8,0],[22.4,1],[26,2]])for(const s of[-1,1])add([].concat(...(k===0?[[-.45,.55,.75],[.45,.55,-.75],[0,-.9,0]]:k===1?[[-.4,.8,-.7],[.4,0,.7],[-.4,-.8,-.7]]:[[-.55,0,0],[.55,0,0],[0,-1,1.57]]).map(([a,b,r])=>grp3({x:a,y:y+b,rz:r},box3(-.18,-.72,s*z-.14,.18,.72,s*z+.14,FBR2,1))))); /* runes */
 const w=n||0;for(const [x,y,r,q] of[[3.9,19,.5,0],[-4.1,24,-.4,2],[3.5,29.5,.7,4]])add(grp3({x,y:y+Math.sin(w+q)*.5,rz:r},lat3(0,-1.5,0,0.01,.65,1.5,4,FBR,E),lat3(0,0,0,.65,0,2.2,4,c))); /* the splinters */
 return F}
/* strips of torn cloth, hanging from y = 0. sw: how far they swing */
function fbRags(L,w,sw,c,cl){return [].concat(...L.map((ln,i)=>{const x=(i-(L.length-1)/2)*w,h=w*.56;return grp3({x,rx:sw*(1+(i%3)*.18)+.03*(i%2)},box3(-h,-ln*.72,-.35,h,.4,.35,i%2?c:shade(c,7)),out3([[[-h,-ln*.72,.35],[0,-ln,0],[h,-ln*.72,.35]],[[-h,-ln*.72,-.35],[h,-ln*.72,-.35],[0,-ln,0]]],[0,-ln*.8,0],cl))}))}
const FB3={hum:1,h:2.6,th:1.12,shw:1.16,lg:1.4,tl:1.12,hs:.88,al:1.46,ath:1.05,stn:1.4,sk:'#1a181e',top:'#2b2932',bot:'#1c1a21',arm:'#45414f',boot:'#141217',glove:'#57525f',cuff:'#8a1a14',belt:'#121014',head:'void',face:'#08060a',eye:FBR,eg:1,noNose:1,wp:'fsword',wc:'#16131a',
 legx:(k,L)=>[].concat(box3(-2.2*k,-L*.62,1.2*k,2.2*k,-L*.42,2.7*k,'#3a3742'),grp3({y:-L*.5,z:2.6*k,rx:.9},lat3(0,0,0,1.1,0,3.4,4,'#4a4654')),box3(-1.3*k,-L+3.4,2*k,1.3*k,-L*.62,2.5*k,'#34313b')),
 body:(k,L,T0,T1)=>{const F=[],add=a=>{for(const f of a)F.push(f)},z=3*k;
  add(out3([[[-5.4*k,T1-.4,z+.2],[5.4*k,T1-.4,z+.2],[3.4*k,T0+4,z+1.5],[-3.4*k,T0+4,z+1.5]].reverse()],[0,T0+6,0],'#35323d')); /* the breastplate */
  add([-1,1].flatMap(d=>grp3({x:d*2.7*k,y:T1-3.4,z:z+.4,rz:d*.12},box3(-2.3*k,-1.8,0,2.3*k,2.2,1.1,'#3e3b47'))));
  for(const [x,y,l,r] of[[0,T0+5.4,2.6,0],[-1.5,T0+7.2,1.7,.9],[1.4,T0+6.8,1.6,-.8],[.9,T0+3.6,1.4,.6],[-3,T1-3,1.4,-.5],[3.2,T1-3.6,1.5,.55]])add(grp3({x:x*k,y,z:z+1.55,rz:r},box3(-.24,-l,-.3,.24,l,.2,FBR,1))); /* cracks with fire behind them */
  add(sph3(0,T0+6.2,z+1.3,1.5,FBR2,{e:1,n:8,m:5}));add(box3(-1.4,T0+.2,z+.1,1.4,T0+2.8,z+.9,'#4a4654'));add(box3(-.6,T0+.8,z+.9,.6,T0+2.2,z+1.2,FBR,1)); /* his heart, the belt's buckle */
  for(const d of[-1,1])add(grp3({x:d*4.6*k,y:T0+1,rz:d*.2},box3(-1.9*k,-6,-3.3*k,1.9*k,.4,3.3*k,'#2f2c36'),box3(-2*k,-6.5,-3.4*k,2*k,-5.8,3.4*k,'#7a1512'))); /* hip plates */
  return F},
 extra:(k,L,T0,T1,HY,HR,po)=>{const F=[],add=a=>{for(const f of a)F.push(f)},sw=po&&po.w!=null?Math.sin(po.w)*.12:0,S=FBX;
  /* the helmet: black, open at the front, with a crown of blades and two great horns */
  const H0=F.length;
  add(sph3(0,HY+.7,-.7,HR*1.08,'#24222a',{n:12,m:8}).filter(f=>!f.p.some(([x,y,z])=>z>1.6&&y<HY+2.7&&Math.abs(x)<HR*.74)));
  for(const d of[-1,1]){add(grp3({x:d*HR*.72,y:HY-1.8,z:HR*.5,ry:d*.55,rz:-d*.12},box3(-.6,-3.6,-1.6,.6,3.4,1.6,'#34313b')));add(grp3({x:d*1.9,y:HY+2.5,z:HR*.86,rz:d*.36,rx:.1},box3(-2.2,-.5,-.6,2.2,.75,.8,'#4a4654'))); /* cheeks and brow */
   add(grp3({x:d*1.95,y:HY+.75,z:HR*.93,rz:d*.36},box3(-1.25,-.5,-.2,1.25,.5,.5,FBR,1),box3(-.5,-.22,.5,.6,.22,.62,'#ffd0b0',1))); /* the eyes */
   add(grp3({x:d*HR*.8,y:HY+2.6,z:-.6,rz:-d*1.05,rx:-.15},fbHorn(1.75,15,5,'#17151b',.06,d*.3,FBR))); /* horns, burning at the tip */
   for(let i=0;i<2;i++)add(grp3({x:d*(1.7+i*1.7),y:HY+HR*.86-i*.9,z:1.5-i*1.4,rz:-d*(.14+i*.16),rx:.12},lat3(0,0,0,1,0,5.6-i*1.4,4,'#3a3742')))}
  add(grp3({y:HY+HR*.92,z:2,rx:.1},lat3(0,0,0,1.15,0,7.6,4,'#4a4654')));add(sph3(0,HY+HR*.86,HR*.72,.95,FBR,{e:1,n:7,m:5}));
  if(S.hy)turnF(F,H0,F.length,T1,0,0,S.hy,0); /* with the head */
  /* shoulders: two plates and three spikes each, a red seam between */
  for(const d of[-1,1])add(grp3({x:d*8*k,y:T1+1,rz:-d*.28},sph3(0,0,0,3.9*k,'#2f2c36',{sy:.62,sx:1.08,n:12,m:7}).filter(f=>f.p.some(q=>q[1]>-.8)),lat3(0,-1.1,0,4.2*k,4*k,.8,12,FBR,{e:1}),lat3(0,-2.8,0,4.4*k,4.2*k,1.3,12,'#3a3742'),...[[-1.2,.35,5],[1.4,-.15,7.4],[3,-.65,5]].map(([x,r,h])=>grp3({x:d*x*k,y:1.2*k,rz:d*r},lat3(0,0,0,1.25,0,h,5,'#4a4654')))));
  add(box3(-4.6*k,T1-.6,-3.2*k,4.6*k,T1+2.2,-1.6*k,'#24222a')); /* a collar */
  /* the torn cape, red inside, and a rag in front */
  add(grp3({y:T1+.6,z:-3.7*k,rx:.17+(S.cw||0)},fbRags([19,22,25,21.5,26,23,18.5].map(v=>v*L/12*.9),1.9*k,sw+.02,'#1b181f','#8a1410'),grp3({z:.8},fbRags([17,20,23,20,24,21,17].map(v=>v*L/12*.86),1.8*k,sw,'#5e100e','#5e100e'))));
  if(!S.nf)add(grp3({y:T0+.6,z:3.5*k},fbRags([7.5,10.5,8],1.35*k,-sw-.06,'#4a0f10','#8a1410')));
  return F}};
let FBX={}; /* what the figure's parts need to know about this picture */
/* ---- his moves: keyframes of u 0-1 (joints.js has the fields) ---- */
const FBMV=(()=>{const W0=[[-.24,.2],[.24,.16]],WF=[[-.62,.6],[.42,.3]],WU=[[-.32,.12],[.34,.08]],
  P=(o,a,b,g,tw,ln,lg,r)=>({s1:1,o,a,b,r:r||0,g,tw,ln,hy:-tw*.7,lg:lg||W0});
 const idle=P([7.9,9,4.6],2.06,.55,[0,[-8.8,7.6,2.4]],-.1,.02); /* the sword low, its tip near the ground */
 const up=P([9.4,27,7.6],Math.PI-.12,.1,[0,[-9.4,15,5]],-.12,-.1,WU),dn=P([10,14.6,7.4],Math.PI-.1,.1,[0,[-9.8,12,1]],.06,.24,WF);
 return {ranged:[[0,idle],[.095,up,'out'],[FBSTAB,dn,'in'],[FBPULL,dn],[.94,up,'out'],[1,idle]], /* it2: he stabs the sword into the ground, shoots, and pulls it out again (the shot itself is fbXbow) */
  idle:[[0,idle],[.5,P([7.9,9.4,4.6],2.03,.55,[0,[-8.9,8,2.4]],-.1,0)],[1,idle]],
  melee:[[0,idle],[.2,P([3.4,17,9],1,-.2,[1.2,-1.8],-.1,.04)],[.44,P([1.6,28,6.4],-.7,-.2,[1.2,-1.8],-.34,-.16,WU),'out'],[FBHIT,P([1.2,13,10.5],1.62,-.2,[1.2,-1.8],.3,.3,WF),'in'],[.68,P([1.1,11.4,10.3],1.8,-.2,[1.2,-1.8],.36,.4,WF),'out'],[.82,P([2,12,9.6],1.6,-.2,[1.2,-1.8],.2,.2,W0)],[1,idle]],
  magic:[[0,idle],[.22,P([8.6,22,1.4],.3,.2,[0,[-7,14,8]],-.2,0)],[.42,P([7.4,29,1],-.1,0,[0,[-8.4,24,7]],-.18,-.14,WU),'out'],[FBHIT,P([4.4,18.4,12],1.35,-.2,[0,[-9,11,-2]],.24,.2,WF),'in'],[.72,P([4.4,18,12],1.4,-.2,[0,[-9,11,-2]],.24,.2,WF)],[1,idle]],
  summon:[[0,idle],[.2,P([3,22,8],2.4,0,[0,-1.8],0,-.04)],[.33,P([.6,29,9],Math.PI,0,[.8,-1.8],0,-.14,WU),'out'],[.42,P([.4,17.4,11],Math.PI,0,[.8,-1.8],0,.2,WF),'in'],[.5,P([.4,16.6,11],Math.PI,0,[.8,-1.8],0,.22,WF)],[.66,P([.4,17,11],Math.PI,0,[.8,[-9.6,28,7]],0,-.08,W0),'out'],[.86,P([.4,17,11],Math.PI,0,[.8,[-10,30,6]],0,-.12,W0)],[1,idle]]}})();
const fbN=act=>FBN[act||'idle']; /* pictures in each move */
/* his arms (it2: "his arms are quite glitchy"). The keyframes say how far up the handle a hand holds (a number) or where it is (a point); FBS is his
   own shoulders, so a hand can go from one to the other smoothly, and no hand is put further away than his arm is long */
const FBS=(()=>{const S=FB3,k=S.th,T1=12*S.lg+10*S.tl;return {jx:k*S.shw,jy:T1-21,jz:3*(k-1),X:6.9*k*S.shw,Y:T1-1.2,m:(9*S.al+1)*1.02}})();
const fbIn=(d,v)=>{const s=[d*FBS.X,FBS.Y,0],e=v.map((q,i)=>q-s[i]),l=Math.hypot(...e),k=l>FBS.m?FBS.m/l:1;return e.map((q,i)=>s[i]+q*k)};
const fbTo=p=>[p[0]*FBS.jx,p[1]+FBS.jy,p[2]+FBS.jz],fbBk=p=>[p[0]/FBS.jx,p[1]-FBS.jy,p[2]-FBS.jz];
function fbArms(K,u){let i=0;while(i<K.length-2&&u>=K[i+1][0])i++;const gA=K[i][1].g[1],gB=K[i+1][1].g[1],N=K.map(([t,p,e])=>[t,{...p,g:[p.g[0],0]},e]),J=kf3(N,u),q=kf3([[0,0],[1,1,K[i+1][2]]],(u-K[i][0])/(K[i+1][0]-K[i][0]));
 const D=[Math.sin(J.a)*Math.sin(J.b),Math.cos(J.a),Math.sin(J.a)*Math.cos(J.b)];let o=fbTo(J.o);
 for(let n=0;n<10;n++){let h=fbIn(1,o.map((v,c)=>v+D[c]*J.g[0]));o=h.map((v,c)=>v-D[c]*J.g[0]);if(typeof gA==='number'&&typeof gB==='number'){const g=mixJ(gA,gB,q);h=fbIn(-1,o.map((v,c)=>v+D[c]*g));o=h.map((v,c)=>v-D[c]*g)}}
 const at=g=>typeof g==='number'?o.map((v,c)=>v+D[c]*g):fbTo(g);J.o=fbBk(o);J.g=[J.g[0],fbBk(fbIn(-1,mixJ(at(gA),at(gB),q)))];return J}
/* the ranged move (it2: "a one handed crossbow instead of a bow"): the sword stands in the ground (FBSTAB) with his right hand resting on it, a
   crossbow grows in his left hand, he aims it with one arm, it kicks at FBHIT, and it is gone before he pulls the sword out again (FBPULL).
   FBXK: h = where that hand is, seen from outside (not turning with his waist), a = the crossbow's tilt (1.57 = level), s = its size */
const fbTurn=(p,ln,tw)=>{const F=[{p:[p]}];turnF(F,0,1,12*FB3.lg,0,ln,tw,0);return F[0].p[0]};
const fbUnTurn=(p,ln,tw)=>{const T=12*FB3.lg,cb=Math.cos(tw),sb=Math.sin(tw),ca=Math.cos(ln),sa=Math.sin(ln),y=p[1]-T,z=p[0]*sb+p[2]*cb;return [p[0]*cb-p[2]*sb,y*ca+z*sa+T,z*ca-y*sa]};
let FBXS=null;const fbXK=()=>{if(FBXS)return FBXS;const D=fbArms(FBMV.ranged,.5),h0=fbTurn(fbTo(D.g[1]),D.ln,D.tw),hip={h:h0,a:2.5,s:0,tw:D.tw,ln:D.ln},out={...hip,s:1},aim={h:[-7.4,27.2,17],a:Math.PI/2,s:1,tw:.4,ln:.04},kick={h:[-8,29.6,12.6],a:1.02,s:1,tw:.52,ln:-.1};
 return FBXS={D,W:fbTurn(fbTo(D.o),D.ln,D.tw),K:[[FBSTAB+.03,hip],[.27,out],[.41,aim,'out'],[FBHIT,aim],[.595,kick,'out'],[.7,{...aim,ln:.08}],[.81,out],[FBPULL-.01,hip]]}};
const fbXon=u=>u>=FBSTAB+.03&&u<FBPULL-.01;
function fbXbow(u){const {D,W,K}=fbXK(),X=kf3(K,u);
 return {...D,s1:1,o:fbBk(fbIn(-1,fbUnTurn(X.h,X.ln,X.tw))),a:X.a-X.ln,b:-X.tw,r:0,g:[fbBk(fbIn(1,fbUnTurn(W,X.ln,X.tw))),0],tw:X.tw,ln:X.ln,hy:-X.tw*.9,cs:X.s}}
/* the crossbow: black like his sword, with burning limbs. y = along the bolt, the hand at 0, z = down. cock: how far the string is back; bolt: it is loaded */
function fbCross(k,cock,bolt){const F=[],c='#16131a',c2='#2c2832',add=a=>{for(const f of a)F.push(f)};
 add(grp3({rx:-.22},box3(-.95,-1.3,-2.2,.95,1.3,2.6,'#2a2228'),box3(-1.1,-1.45,2.4,1.1,1.45,3.1,'#5a1414'))); /* the grip */
 add(box3(-1.35,-5,-4.6,1.35,11.5,-1.9,c));add(box3(-.95,-7.6,-4.2,.95,-5,-2.3,c2));add(box3(-1.42,-3.6,-3.6,1.42,9.6,-3,FBR,1)); /* the stock, with a burning line down each side */
 add(sph3(0,-7.8,-3.2,1.3,FBR,{e:1,n:7,m:5}));add(grp3({y:3.4,z:-1.7,rx:.5},lat3(0,0,0,.7,0,3.4,4,c2))); /* its end, and a guard before the fingers */
 for(const d of[-1,1]){const P=[[1,10.4,1.5],[4.4,11.4,1.25],[8,9.6,.95],[11,5.6,.5]];for(let i=0;i<3;i++){const [x0,y0,r0]=P[i],[x1,y1,r1]=P[i+1],l=Math.hypot(x1-x0,y1-y0),q=-Math.atan2(x1-x0,y1-y0);add(grp3({x:d*x0,y:y0,z:-3.2,rz:d*q},lat3(0,0,0,r0,r1,l+.25,6,i%2?c2:c)));add(grp3({x:d*x0,y:y0,z:-3.2,rz:d*q},box3(-.3,.1,-r0-.22,.3,l,r0+.22,FBR,1)))}
  add(grp3({x:d*11,y:5.8,z:-3.2,rz:d*-2.5},lat3(0,0,0,.75,0,3.6,4,FBR2,{e:1})));add(grp3({x:d*4.4,y:11.2,z:-3.2,rz:d*-.5},lat3(0,0,0,.85,0,4,4,'#4a4654')));
  const ny=5.4-8*cock,l=Math.hypot(11,5.8-ny);add(grp3({x:d*.1,y:ny,z:-4.4,rz:-d*Math.atan2(11,5.8-ny)},box3(-.2,0,-.2,.2,l,.2,'#ffd0b0',1)))} /* two horns, claws and the string */
 add(lat3(0,11.5,-3.2,1.7,1.2,1.6,6,c2));
 if(bolt)add(lat3(0,-1.6,-5.2,.42,.42,14.5,5,FBR2,{e:1}).concat(lat3(0,12.9,-5.2,1.15,0,3.8,4,'#ffd0b0',{e:1}),[-1,1].flatMap(d=>grp3({x:d*.3,y:-1.4,z:-5.2,rz:d*.5},box3(-.2,-.2,-.15,.2,2.4,.15,FBR,1)))));
 return k<1?grp3({k:Math.max(.02,k)},F):F}
function fbPose(act,u,wk){u=Math.max(0,Math.min(.9999,u));const J=act==='ranged'&&fbXon(u)?fbXbow(u):fbArms(FBMV[act]||FBMV.idle,u);J.pole=[.9,-.35,-.75]; /* his elbows always point out, down and back */
 if(wk!=null){const a=wk/8*Math.PI*2;J.wk=a;J.lg=[-1,1].map(d=>[-Math.sin(a)*d*.46,.1+.6*Math.max(0,Math.cos(a)*d)])}return J}
function fbFig(act,q,wk,B){const n=fbN(act),u=q/n,J=fbPose(act,u,wk),b=act==='ranged'&&fbXon(u),S=Object.assign({},B||FB3,{J},b?{wp:'fxbow'}:null);
 FBX={xb:b?[J.cs,u<FBHIT?1:0,u<FBHIT&&u>.3?1:0]:null,hy:J.hy,n:q*Math.PI*2/n,cw:act&&u>FBHIT-.1&&u<.85?.16*Math.sin(cl((u-FBHIT+.1)/(.95-FBHIT),0,1)*Math.PI):0};let F=hum3(S,wk!=null?{w:wk/8*Math.PI*2}:{});FBX={};
 if(b)F=F.concat(fbStuck(q*Math.PI*2/n));
 return csZ(act==='summon'&&u>.4||act==='ranged'&&u>.05&&u<.97?cut3(F,.4)[0]:F)} /* the sword stands in the ground */
const fbHole=()=>{if(!FBHL){let a=0,b=0,n=0;for(const f of fbStuck(0))for(const p of f.p)if(Math.abs(p[1])<9){a+=p[0];b+=p[2];n++}FBHL=[a/n,b/n]}return FBHL};let FBHL=null; /* [to his right, in front of him] */
/* the sword standing in the ground by itself: just where his hand put it */
function fbStuck(n){const J=fbPose('ranged',.5*(FBSTAB+.18)),h=fbTo(J.o),T0=12*FB3.lg,low=Math.min(...J.lg.map(([a,b])=>T0-T0/2*(Math.cos(a)+Math.cos(a+b)))),F=grp3({x:h[0],y:h[1],z:h[2],rx:J.a,ry:J.b},fbSword(n));turnF(F,0,F.length,T0,0,J.ln,J.tw,0);return grp3({k:FB3.h,y:-low*FB3.h},F)}
function fbDraw(x,y,act,u,yaw,wk){const q=Math.floor(Math.max(0,Math.min(.9999,u))*fbN(act));if(wk!=null&&wk>7)wk=null;m3('fboss:'+(act||'i')+q+(wk==null?'':'w'+wk),()=>fbFig(act,q,wk),x,y,yaw,8,false,{sc:1})}
/* ---- his minions: the players' own spirits (FOL3), turned to ash and embers. up: how far out of the ground, 0-1 ---- */
const FBMN=[0,1,2].map(i=>{const S=Object.assign({},FOL3[i],{h:1.05,sk:'#2a2830',eye:FBR,arm:'#34313b',boot:'#141217',top:'#34313b',bot:'#24222a',wc:'#2a2228'});if(S.robe){S.robe='#26242c';S.trim='#a01c14';S.orb=FBR;S.hat={c:'#1c1a21',band:'#a01c14'}}if(S.helm)S.helm={c:'#1c1a21'};if(S.hood)S.hood='#1c1a21';if(S.wp==='bow')S.bowc='#a01c14';if(S.wp==='sword'){S.wc=FBR;S.gc='#3a3742'}return S});
function fbMinion(x,y,i,up,yaw){const S=FBMN[i%3],n=Math.round(cl(up,0,1)*10),d=(1-n/10)*34;if(!n)return;m3('fbmin:'+i%3+'|'+n,po=>{const F=hum3(S,po);return n<10?grp3({y:-d},cut3(F,d)[0]):F},x,y,yaw,8,false)}
/* ---- what glows round him. fbGround goes under everybody, fbAir over them. (dx, dy): the way he faces; far: how far off his target is ---- */
const FBSP=[[-1.15,96],[0,118],[1.15,96]]; /* where the three come up: [turned from where he faces, how far] */
const fbSpot=(x,y,dx,dy,i)=>{const [a,r]=FBSP[i],c=Math.cos(a),s=Math.sin(a);return [x+(dx*c-dy*s)*r,y+(dx*s+dy*c)*r]};
const fbOn=(u,a,b)=>cl((u-a)/(b-a),0,1);
function fbRing(x,y,r,al,t,n){if(al<=0||r<2)return;ctx.save();ctx.translate(x,y);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=al;const g=ctx.createRadialGradient(0,0,r*.2,0,0,r);g.addColorStop(0,'rgba(255,60,30,.34)');g.addColorStop(.8,'rgba(200,20,10,.16)');g.addColorStop(1,'rgba(200,20,10,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();
 ctx.strokeStyle=FBR;for(const [q,w] of[[.96,3],[.8,1.4],[.42,1.6]]){ctx.lineWidth=w;ctx.beginPath();ctx.arc(0,0,r*q,0,7);ctx.stroke()}
 ctx.rotate(t*.5);ctx.lineWidth=1.8;ctx.globalAlpha=al*.8;ctx.beginPath();for(let i=0;i<=n;i++){const a=i*3*Math.PI*2/n;ctx.lineTo(Math.cos(a)*r*.8,Math.sin(a)*r*.8)}ctx.stroke(); /* n is 7 or 8: a star of six or five points already means something */
 ctx.globalAlpha=al;ctx.strokeStyle=FBR2;ctx.lineWidth=2;for(let i=0;i<n*2;i++){ctx.save();ctx.rotate(i*Math.PI/n);ctx.translate(r*.88,0);ctx.beginPath();if(i%3===0){ctx.moveTo(-5,-4);ctx.lineTo(0,0);ctx.lineTo(-5,4);ctx.moveTo(0,0);ctx.lineTo(5,0)}else if(i%3===1){ctx.moveTo(-5,-3);ctx.lineTo(1,-3);ctx.lineTo(-1,3);ctx.lineTo(5,3)}else{ctx.moveTo(-5,4);ctx.lineTo(-5,-4);ctx.lineTo(5,-4);ctx.lineTo(5,4)}ctx.stroke();ctx.restore()}ctx.restore()}
function fbGround(x,y,act,u,dx,dy){const t=performance.now()/1000;G3();ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.3+.06*Math.sin(t*2.2);ctx.drawImage(halo3(FBR),x-60,y-60,120,120);ctx.restore(); /* the ground glows under him */
 if(act==='summon'){const g=fbOn(u,.4,.52),a=g*(1-fbOn(u,.9,1));fbRing(x,y,64*(1-(1-g)*(1-g)),a,t,8);const w=fbOn(u,.4,.62);if(w>0&&w<1){ctx.strokeStyle='rgba(255,70,40,'+(1-w)+')';ctx.lineWidth=7*(1-w)+1;ctx.beginPath();ctx.arc(x,y,20+w*150,0,7);ctx.stroke()}
  FBSP.forEach((_,i)=>{const [mx,my]=fbSpot(x,y,dx,dy,i),q=fbOn(u,.46+i*.04,.58+i*.04);if(q<=0)return;const al=a*q;ctx.strokeStyle='rgba(255,60,30,'+al*.8+')';ctx.lineWidth=2.4;ctx.beginPath();for(let k=0;k<=9;k++){const f=k/9*q,j=k%9?((k*7+i*5)%5-2)*4:0;ctx.lineTo(x+(mx-x)*f-dy*j*.6,y+(my-y)*f+dx*j*.6)}ctx.stroke();fbRing(mx,my,30*q,al,-t*1.6,7)})}
 if(act==='magic'){const g=fbOn(u,.12,.4)*(1-fbOn(u,FBHIT,FBHIT+.12));fbRing(x,y,46,g*.8,t*2,8)}
 if(act==='ranged'){const [r,f]=fbHole(),hx=x+dy*r+dx*f,hy=y-dx*r+dy*f,w=fbOn(u,FBSTAB,.4),g=fbOn(u,FBSTAB-.01,FBSTAB+.03)*(1-fbOn(u,.9,.99)); /* where the sword goes in: the floor cracks, and glows while it stands there */
  if(g>0){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=g*.8;ctx.drawImage(halo3(FBR),hx-30,hy-30,60,60);ctx.restore();ctx.strokeStyle='rgba(255,80,45,'+g*.9+')';ctx.lineWidth=2.2;for(let i=0;i<7;i++){const a=i*.9+.3,l=(20+(i*13)%16)*Math.min(1,w*5);ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(hx+Math.cos(a)*l*.6+3,hy+Math.sin(a)*l*.6);ctx.lineTo(hx+Math.cos(a+.15)*l,hy+Math.sin(a+.15)*l);ctx.stroke()}}
  if(w>0&&w<1){ctx.strokeStyle='rgba(255,70,40,'+(1-w)+')';ctx.lineWidth=5*(1-w)+1;ctx.beginPath();ctx.arc(hx,hy,6+w*44,0,7);ctx.stroke()}}
 if(act==='melee'){const w=fbOn(u,FBHIT,.86);if(w>0&&w<1){const hx=x+dx*92,hy=y+dy*92;ctx.strokeStyle='rgba(255,70,40,'+(1-w)+')';ctx.lineWidth=6*(1-w)+1;ctx.beginPath();ctx.arc(hx,hy,8+w*52,0,7);ctx.stroke();ctx.lineWidth=3;for(let i=0;i<7;i++){const a=i*.9+.3,l=(22+(i*13)%20)*Math.min(1,w*4);ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(hx+Math.cos(a)*l*.6+4,hy+Math.sin(a)*l*.6);ctx.lineTo(hx+Math.cos(a+.15)*l,hy+Math.sin(a+.15)*l);ctx.stroke()}}}}
/* a point h up over (x, y), as picture coordinates inside U3(x, y) */
function fbAir(x,y,act,u,dx,dy,far){const t=performance.now()/1000,f=far||230,ball=(wx,wy,h,r,c)=>{U3(wx,wy);ctx.globalCompositeOperation='lighter';const Y=wy-h*CP3;ctx.drawImage(halo3(FBR),wx-r*3,Y-r*3,r*6,r*6);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#1a0808';ctx.beginPath();ctx.arc(wx,Y,r,0,7);ctx.fill();ctx.strokeStyle=c||FBR2;ctx.lineWidth=1.6;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(wx,Y,r*(.45+i*.3),t*6+i*2,t*6+i*2+3.6);ctx.stroke()}};
 ctx.save();for(let i=0;i<9;i++){const q=(t*.35+i*.37)%1,a=i*2.4+t*.4,ex=x+Math.cos(a)*30,ey=y+Math.sin(a)*30;U3(ex,ey);ctx.globalAlpha=(1-q)*.9;ctx.fillStyle=i%2?FBR:FBR2;ctx.fillRect(ex-.9,ey-q*105*CP3-.9,1.8,1.8)}ctx.globalAlpha=1; /* embers rise off him */
 if(act==='melee'){const q=fbOn(u,.5,.76);if(q>0&&q<1){const n=Math.min(1,q*2.6),pt=(k,r)=>{const A=1.75-2*n*k,l=Math.cos(A)*r,sd=26*Math.sin(A),p=w2s(x+dx*l+dy*sd+OX3,y+dy*l-dx*sd+OY3);return [p[0],p[1]-Math.max(4,58+Math.sin(A)*r)*CP3*ZM]};ctx.setTransform(SCL,0,0,SCL,0,0);ctx.globalCompositeOperation='lighter';
  for(const [r0,c] of[[62,'rgba(255,40,20,'+.42*(1-q)+')'],[88,'rgba(255,170,130,'+.8*(1-q)+')']]){ctx.fillStyle=c;ctx.beginPath();for(let k=0;k<=14;k++)ctx.lineTo(...pt(k/14,104));for(let k=14;k>=0;k--)ctx.lineTo(...pt(k/14,104-(104-r0)*k/14));ctx.fill()}ctx.globalCompositeOperation='source-over'}} /* the air his sword cuts: thin where it began */
 if(act==='magic'){const g=fbOn(u,.2,.44),v=fbOn(u,FBHIT-.04,.84);const ox=x+dy*22,oy=y-dx*22; /* over the sword in his right hand */if(g>0&&v<=0){ball(ox,oy,196,3+g*9);for(let i=0;i<10;i++){const q=(t*1.4+i*.1)%1,a=i*2.1+t;U3(ox,oy);ctx.globalAlpha=q*g;ctx.fillStyle=FBR2;ctx.fillRect(ox+Math.cos(a)*(1-q)*46-1,oy-196*CP3+Math.sin(a)*(1-q)*46-1,2,2)}ctx.globalAlpha=1}
  else if(v>0&&v<1)for(const s of[-1,0,1]){const l=40+(f-40)*v,b=Math.sin(v*Math.PI)*46*s,h=110-92*v;for(let k=3;k>0;k--){const v2=Math.max(0,v-k*.035),l2=40+(f-40)*v2,b2=Math.sin(v2*Math.PI)*46*s;ctx.globalAlpha=.28*(4-k)/3;U3(x,y);const X=x+dx*l2-dy*b2,Y=y+dy*l2+dx*b2;U3(X,Y);ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3(FBR),X-14,Y-(110-92*v2)*CP3-14,28,28);ctx.globalCompositeOperation='source-over'}ctx.globalAlpha=1;ball(x+dx*l-dy*b,y+dy*l+dx*b,h,s?7:9)}}
 if(act==='ranged'){const v=fbOn(u,FBHIT,.7),c=fbOn(u,.4,FBHIT)*(u<FBHIT?1:0),m=u>=FBHIT?1-fbOn(u,FBHIT,FBHIT+.05):0,at=(l,h,q)=>{const A=w2s(x+dx*l-dy*q+OX3,y+dy*l+dx*q+OY3);A[1]-=h*CP3*ZM;return A}; /* c: the bolt gathers light; m: the flash as it leaves */
  ctx.setTransform(SCL,0,0,SCL,0,0);ctx.globalCompositeOperation='lighter';ctx.lineCap='round';const M=at(88,80,17),r=(c*(13+2*Math.sin(t*30))+m*34)*ZM;if(r>1)ctx.drawImage(halo3(m?FBR2:FBR),M[0]-r,M[1]-r,r*2,r*2);
  if(v>0&&v<1){const p=q=>at(88+(f-88)*q,80-62*q,17*(1-q)),A=p(v),B=p(Math.max(0,v-.42)),g=ctx.createLinearGradient(...A,...B);g.addColorStop(0,'rgba(255,90,50,.9)');g.addColorStop(1,'rgba(255,40,20,0)');for(const w of[9,3]){ctx.strokeStyle=g;ctx.lineWidth=w*ZM*.6;ctx.beginPath();ctx.moveTo(...A);ctx.lineTo(...B);ctx.stroke()}ctx.drawImage(halo3(FBR2),A[0]-16*ZM,A[1]-16*ZM,32*ZM,32*ZM)}}
 if(act==='summon')FBSP.forEach((_,i)=>{const [mx,my]=fbSpot(x,y,dx,dy,i),q=fbOn(u,.5+i*.04,.6+i*.04)*(1-fbOn(u,.68+i*.04,.84+i*.04));if(q<=0)return;U3(mx,my);ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(0,my,0,my-120*CP3);g.addColorStop(0,'rgba(255,60,30,'+.3*q+')');g.addColorStop(1,'rgba(255,60,30,0)');ctx.fillStyle=g;ctx.fillRect(mx-19,my-120*CP3,38,120*CP3);ctx.globalCompositeOperation='source-over';for(let k=0;k<8;k++){const v=(t*1.1+k*.13)%1;ctx.globalAlpha=q*(1-v);ctx.fillStyle=k%2?'#fff0e8':FBR;ctx.fillRect(mx+Math.sin(k*2.6)*17,my-v*70,2.2,2.2)}ctx.globalAlpha=1});
 ctx.restore()}
/* all of him: the ground under him, his minions when he calls them, and him. (dx, dy) the way he faces */
function fbShow(x,y,act,u,dx,dy,wk,far){fbGround(x,y,act,u,dx,dy);const Q=[{y,f:()=>{U3(x,y);sh3(x,y,26);fbDraw(x,y,act,u,yaw3(dx,dy),wk)}}];
 if(act==='summon')FBSP.forEach((_,i)=>{const [mx,my]=fbSpot(x,y,dx,dy,i),up=fbOn(u,FBRISE+i*.04,.76+i*.05);if(up>0)Q.push({y:my,f:()=>{U3(mx,my);if(up>.6)sh3(mx,my,8);fbMinion(mx,my,i,up,yaw3(dx,dy))}})});
 Q.sort((a,b)=>w2s(0,a.y)[1]-w2s(0,b.y)[1]).forEach(q=>q.f());fbAir(x,y,act,u,dx,dy,far)}
/* ---- the pet he drops (it2, 2026-12-27: "a mini version of the boss but with shackles"): himself, small, with an iron cuff on both wrists, both
   ankles and his neck, and the broken chains still hanging from them. fbPetDraw is for the world, fbPetIcon for the bag and Madame Fenwick ---- */
const FBIR='#a9b0b8',FBIR2='#6f767f';
/* n links of chain hanging from y = 0, every other one turned a quarter, the last one snapped open */
const fbChain=(n,r)=>[].concat(...Array.from({length:n},(_,i)=>{const h=r*1.55,w=r*.95,t=r*.34,c=i%2?FBIR2:FBIR;return grp3({y:-(i*h*1.5+h),ry:i%2?Math.PI/2:0,rz:i===n-1?.35:0},box3(-w,-h,-t,-w+t*1.6,h,t,c),box3(w-t*1.6,i===n-1?0:-h,-t,w,h,t,c),box3(-w,h-t*1.6,-t,w,h,t,c),i===n-1?[]:box3(-w,-h,-t,w,-h+t*1.6,t,c))}));
/* a cuff round a limb (r wide, h high, its middle at y = 0), with two rims, a bolt and a chain at the side (d) */
const fbCuff=(r,h,n,d,l)=>[].concat(lat3(0,-h/2,0,r,r,h,10,FBIR),lat3(0,-h/2-.3,0,r*1.12,r*1.12,.75,10,FBIR2),lat3(0,h/2-.45,0,r*1.12,r*1.12,.75,10,FBIR2),box3(-.6,-h*.28,r-.2,.6,h*.28,r+.7,FBIR2),grp3({x:d*(r+.3),y:-h*.1},fbChain(n,l)));
const FBPET=Object.assign({},FB3,{ /* his own look, and the irons */
 wrx:(al,aw)=>grp3({y:-al+1.6},fbCuff(aw*1.62,3,4,-1,1.15)),
 legx:(k,L,d)=>FB3.legx(k,L).concat(grp3({y:-L+4.6},fbCuff(3.3*k,3.2,3,d,1.05))),
 extra:(k,L,T0,T1,HY,HR,po)=>FB3.extra(k,L,T0,T1,HY,HR,po).concat(grp3({y:T1+1.5,z:.4},fbCuff(4.5*k,2.4,0,1,1)),grp3({y:T1+.6,z:5.3*k,rx:-.1},fbChain(4,1.35)))});
function fbPetDraw(x,y,yaw,mv,wk){const f=mv?fr3(true,wk):null;m3('fbpet:'+(f==null?'i':f),()=>fbFig('idle',0,f,FBPET),x,y,yaw,8,false,{sc:.62/FB3.h})}
let FBPI=null;
function fbPetIcon(s){if(!FBPI){const c0=CP3,s0=SP3,l0=LT3.slice();CP3=Math.cos(.2);SP3=Math.sin(.2);FENL.forEach((v,q)=>LT3[q]=v);try{FBPI=pic3(fbFig('idle',0,null,FBPET),.35,3,3,false)}catch(e){}finally{CP3=c0;SP3=s0;l0.forEach((v,q)=>LT3[q]=v)}if(!FBPI||!FBPI.cv)return FBPI=null}
 const f=s/Math.max(FBPI.w,FBPI.h);ctx.imageSmoothingQuality='high';ctx.drawImage(FBPI.cv,-FBPI.w*f/2,-FBPI.h*f/2,FBPI.w*f,FBPI.h*f)}
