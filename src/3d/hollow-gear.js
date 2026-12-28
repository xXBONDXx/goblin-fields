/* ================= the Hollow Throne's armour and weapons, as players hold and wear them =================
   it2 (2026-12-28): "yes" to looks of their own for the Hollow Throne sets and to weapons that match their pictures in the bag; then "white and gold". White plates and cloth, gold edges, golden light inside empty
   armour, and an echo of it standing a little way off, as everything in the Throne has.
   melee (Hollowplate): a closed knight's helm with one slit of light and a broken crown, a chest you can see is empty, shoulder plates with an echo beside them.
   ranged (Duskhide): a deep cowl and a mask, a short mantle of white feathers, a small hourglass on the chest and bolts on the back.
   magic (Shroudweave): a long veil under a ring of floating shards, wrapped bands with names on them, a robe with torn ends.
   Built like the Forgotten One's (oblivion.js), whose helpers it uses. Dyes colour the cloth and plates, a trim colours the light. For show only */
const HTLT='#ffd45a',HTLT2='#fff3c4',HTGD='#d9a93a',HTGD2='#a87820',htIs=i=>i>=HTA0&&i<HTA0+3;
const htHalf=(F,y)=>F.filter(f=>f.p.some(q=>q[1]>y)); /* the upper part of a dome */
function htHelm(st,c,g,HY,HR){const [F,add]=obF(),u=HR/5.4,a=shade(c,-12),b=shade(c,8),e=HTGD,dk=shade(c,-46);
 const open=(r,z,top,wd)=>sph3(0,HY+.7*u,z,r,c,{n:12,m:8}).filter(f=>!f.p.some(([x,y,z])=>z>1.6*u&&y<HY+top*u&&Math.abs(x)<HR*wd));
 if(st==='melee'){add(sph3(0,HY+.9*u,-.2*u,HR*1.16,c,{n:12,m:8}),lat3(0,HY-5.6*u,-.1*u,HR*1.06,HR*1.16,6.4*u,12,a)); /* closed all round */
  add(box3(-.75*u,HY-5.4*u,HR*1.02,.75*u,HY+5.4*u,HR*1.3,b),box3(-4.4*u,HY+1.5*u,HR*.82,4.4*u,HY+2.7*u,HR*1.16,e));
  add(obSide(d=>[].concat(grp3({x:d*2.3*u,y:HY+.7*u,z:HR*1.02,ry:d*.38},box3(-1.9*u,-.42*u,-.3,1.9*u,.42*u,.55*u,g,1)),[0,1,2].map(i=>box3(d*2.2*u-.9*u,HY-(2.2+i*1.1)*u,HR*.98,d*2.2*u+.9*u,HY-(1.8+i*1.1)*u,HR*1.1,'#1a1206')).flat()))); /* one slit of light, and slots to breathe through */
  add(lat3(0,HY+3.6*u,0,HR*1.15,HR*1.18,1.3*u,12,e));
  for(let i=0;i<9;i++){const t=i*2*Math.PI/9,h=[7.4,4.4,5.8,1.4,5,4.4,2,6.2,4][i]*u;add(grp3({x:Math.sin(t)*HR*1.08,y:HY+4.6*u,z:Math.cos(t)*HR*1.08,ry:t},lat3(0,0,0,1.5*u,h<2.4*u?1.2*u:0,h,4,h<2.4*u?dk:b,{sz:.45}),h>4.2*u?grp3({z:.75*u},lat3(0,.5*u,0,.45*u,0,h*.62,4,g,{e:1,sz:.4})):[]))}} /* a crown, two of its points broken off */
 else if(st==='ranged'){add(open(HR*1.18,-.6*u,3.4,.8));
  add(grp3({y:HY+HR*.78,z:HR*.52,rx:1.3},lat3(0,0,0,3.5*u,0,5*u,6,a,{sz:.5})),grp3({y:HY+1.6*u,z:-HR*.9,rx:-2.35},lat3(0,0,0,3.8*u,0,8.5*u,8,c)));
  add(out3([[[-4*u,HY-.7*u,HR*.62],[0,HY-1.1*u,HR*1.1],[4*u,HY-.7*u,HR*.62]],[[-4*u,HY-.7*u,HR*.62],[-2.4*u,HY-5*u,HR*.74],[0,HY-5.2*u,HR*1.02],[0,HY-1.1*u,HR*1.1]],[[4*u,HY-.7*u,HR*.62],[0,HY-1.1*u,HR*1.1],[0,HY-5.2*u,HR*1.02],[2.4*u,HY-5*u,HR*.74]]],[0,HY-2.5*u,HR*.4],shade(c,-10))); /* a cloth over nose and mouth */
  add(obSide(d=>[].concat(grp3({x:d*2*u,y:HY+.8*u,z:HR*.86,rz:d*.12},box3(-1.2*u,-.5*u,-.2,1.2*u,.5*u,.6*u,g,1),box3(-.45*u,-.2*u,.6*u,.55*u,.2*u,.75*u,'#ffffff',1)),box3(d*HR*.94-.35*u,HY-4.6*u,HR*.3,d*HR*.94+.35*u,HY+2.6*u,HR*.46,b))));
  add(grp3({x:0,y:HY+HR*.92,z:HR*.74},lat3(0,-.9*u,0,0,1*u,.9*u,4,g,{e:1}),lat3(0,0,0,1*u,0,1.3*u,4,g,{e:1})))}
 else{add(open(HR*1.17,-.7*u,3,.74));
  add(grp3({y:HY+HR*.75,z:-HR*.4,rx:-.35},lat3(0,-9.5*u,0,HR*1.35,HR*.95,9.5*u,10,shade(c,-8),{sz:.62})));
  for(let i=0;i<5;i++){const x=(i-2)*1.45*u;add(box3(x-.6*u,HY-(5.6-Math.abs(i-2)*.7)*u,HR*(1.08-Math.abs(i-2)*.09),x+.6*u,HY+3.2*u,HR*(1.12-Math.abs(i-2)*.09),i%2?b:a))} /* a veil in strips, light behind it */
  add(obSide(d=>box3(d*1.95*u-1.15*u,HY+.25*u,HR*1.06,d*1.95*u+1.15*u,HY+1.2*u,HR*1.2,g,1)));
  add(lat3(0,HY+3*u,0,HR*1.2,HR*1.17,1*u,12,e));add(grp3({y:HY+3.4*u,z:HR*1.2},lat3(0,-1.2*u,0,0,1*u,1.2*u,4,g,{e:1}),lat3(0,0,0,1*u,0,1.7*u,4,g,{e:1})));
  for(let i=0;i<8;i++){const t=i*Math.PI/4,R=7.4*u,h=(i%2?2.6:4.2)*u;add(grp3({x:Math.sin(t)*R,y:HY+(7.6+(i%2)*.8)*u,z:Math.cos(t)*R*.86,ry:t},lat3(0,-1.5*u,0,0,.8*u,1.5*u,4,g,{e:1}),lat3(0,0,0,.8*u,0,h,4,i%2?b:HTLT2,i%2?{}:{e:1})))}} /* a crown of shards that floats: nobody wears it */
 return F}
/* the chest (it follows the body's shape) */
function htChest(st,c,g,k,L,T0,T1){const [F,add]=obF(),z=3*k,a=shade(c,-12),b=shade(c,8),e=HTGD,dk=shade(c,-46);
 if(st==='magic'){const Z=4.4*k;for(let i=0;i<4;i++)add(grp3({y:T1-2.2-i*2.5,z:Z+.1,rz:i%2?.13:-.13},box3(-4.9*k,-.85,-.4,4.9*k,.85,.5,i%2?b:a),...[-3,-1.4,.4,2].map((x,j)=>box3(x*k,-.22,.5,(x+[.9,1.2,.8,1.1][j])*k,.22,.66,g,1)))); /* bands with names on them */
  add(box3(-5.2*k,T0+.6,-4.6*k,5.2*k,T0+2.4,Z+.4,dk),sph3(0,T0+1.5,Z+.6,1.4,g,{e:1,sz:.6,n:7,m:5}));return F}
 if(st==='melee'){add(box3(-3.6*k,T0+2.8,z+.05,3.6*k,T1-1.6,z+.3,'#1c1408'),box3(-2.4*k,T0+3.6,z+.3,2.4*k,T1-2.4,z+.5,shade(g,-110),1)); /* nobody in there */
  for(let i=0;i<4;i++)add(obSide(d=>grp3({x:d*2.5*k,y:T1-2.4-i*1.75,z:z+.5,rz:d*.2},box3(-2.1*k,-.42,-.2,2.1*k,.42,.85,b)))); /* ribs of steel */
  add(box3(-.6,T0+2.4,z+.5,.6,T1-1,z+1.5,e),box3(-5.4*k,T1-1.7,z,5.4*k,T1-.1,z+1.1,a),sph3(0,T0+6,z+.9,1.7,g,{e:1,n:8,m:5}),box3(-5.7*k,T0+.2,-3.3*k,5.7*k,T0+2.7,z+.7,dk),box3(-1.5,T0+.4,z+.7,1.5,T0+2.5,z+1.2,e),box3(-.6,T0+.9,z+1.2,.6,T0+2,z+1.4,g,1));return F}
 for(let i=0;i<4;i++)add(box3((-4.4+i*.3)*k,T1-3-i*1.9,z,(4.4-i*.3)*k,T1-1.3-i*1.9,z+.7+i*.1,i%2?a:b));
 add(obSide(d=>grp3({x:d*2.6*k,y:T0+5.6,z:z+.9,rz:-d*.5},box3(-.55,-5.6,-.2,.55,5.2,.35,dk))));
 add(grp3({y:T0+6.2,z:z+1.5},lat3(0,.1,0,.2,1.45,1.9,6,g,{e:1}),lat3(0,-1.9,0,1.45,.2,1.9,6,HTLT2,{e:1}),lat3(0,1.95,0,1.75,1.75,.55,6,e),lat3(0,-2.45,0,1.75,1.75,.55,6,e),...[-1,1].map(d=>box3(d*1.55-.2,-2,-.2,d*1.55+.2,2.1,.2,e)))); /* an hourglass: whoever wore this waited */
 add(box3(-1.4,T0+.3,z+.1,1.4,T0+2.7,z+1,e));return F}
/* what stands out from the body. cp: they wear a cape */
function htBack(st,c,g,k,L,T0,T1,sw,cp,sx){const [F,add]=obF(),a=shade(c,-12),b=shade(c,8),e=HTGD,dk=shade(c,-46),X=7.8*k*sx;
 if(st==='melee'){add(obSide(d=>[].concat(grp3({x:d*X,y:T1+.5,rz:-d*.25},htHalf(sph3(0,0,0,3.9*k,b,{sy:.7,sx:1.08,n:12,m:7}),-.8),lat3(0,-1.3,0,4.2*k,4*k,1,12,e),lat3(0,-3,0,4.1*k,4.1*k,1.5,12,a),lat3(0,-4.3,0,3.7*k,4*k,1.1,12,dk)),
   grp3({x:d*(X+4.4*k),y:T1+2.6,rz:-d*.5},[0,1,2].flatMap(i=>grp3({ry:(i-1)*.62},box3(d>0?1.7*k:-2.1*k,-2.6+Math.abs(i-1)*.6,-1.1*k,d>0?2.1*k:-1.7*k,2.7-Math.abs(i-1)*.9,1.1*k,i===1?HTLT2:g,1)))), /* its echo: thin plates of light, a step away */
   grp3({x:d*5*k*sx,y:T0+1,rz:d*.18},box3(-1.9*k,-5.6,-3.4*k,1.9*k,.4,3.4*k,a),box3(-2*k,-6,-3.5*k,2*k,-5.2,3.5*k,e)))));
  add(lat3(0,T1-.4,0,4.6*k,4*k,2,10,dk));
  if(!cp)add(grp3({y:T1+.2,z:-3.7*k,rx:.17},fbRags([14,17,15,18,14.5,17,13.5].map(v=>v*T1/21*.92),2*k,sw+.02,dk,g)))}
 else if(st==='ranged'){const fe=(d,t,l,y,i)=>grp3({x:d*Math.sin(t)*6.9*k*sx,y,z:Math.cos(t)*3.7*k-.3,ry:d*t,rx:.42},lat3(0,-l,0,0,1.15*k,l*.45,4,i%2?a:b,{sz:.3}),lat3(0,-l*.55,0,1.15*k,1*k,l*.55,4,i%2?a:b,{sz:.3}),box3(-.14,-l*.9,.3,.14,-.3,.45,shade(g,-40),1)); /* a feather, hanging */
  for(let r=0;r<2;r++)for(let i=0;i<6;i++){const t=.75+i*.44+r*.2;add(obSide(d=>fe(d,t,(r?4.6:6.6)*k,T1+(r?1.2:-.2),i+r)))}
  add(lat3(0,T1-.4,0,5*k,4.3*k,1.9,10,dk),lat3(0,T1+1.1,0,4.5*k,4.4*k,.45,10,g,{e:1}));
  add(grp3({x:1*k,y:T0+2,z:-4.6*k-(cp?1.2:0),rz:-.4},lat3(0,0,0,1.6,1.9,9.6,8,dk),lat3(0,8,0,2.05,2.05,.8,8,e),...[[-.7,.3],[.7,.4],[0,-.7]].map(([x,z],i)=>[].concat(lat3(x,9,z,.2,.2,3+i*.6,4,'#a87820'),grp3({x,y:11.8+i*.6,z},lat3(0,0,0,.65,0,2,4,g,{e:1}))))));
  if(!cp)add(grp3({y:T0+4,z:-3.3*k,rx:.16},fbRags([10,12.5,11,13,10.5].map(v=>v*T0/11*.95),2.1*k,sw+.02,dk,shade(c,-34))))}
 else{add(lat3(0,T1-4,0,7.2*k*sx,3.7*k,4.7,12,a,{sz:.76}),lat3(0,T1-4.6,0,7.4*k*sx,7.2*k*sx,.7,12,g,{e:1,sz:.76}));
  add(obSide(d=>grp3({x:d*6.2*k*sx,y:T1-3,z:.4,rz:d*.12,rx:sw*.6},fbRags([9,12,8].map(v=>v*T1/21),1.5*k,sw*.5,b,a)))); /* long loose ends */
  for(let i=0;i<9;i++){const t=(i+.5)*2*Math.PI/9;add(grp3({x:Math.sin(t)*9.8*k,y:T1-6.4+Math.sin(t*2)*1.1,z:Math.cos(t)*8.4*k,ry:t},box3(-1.9*k,-.7,-.12,1.9*k,.7,.12,i%2?e:b),box3(-1.3*k,-.22,.12,1.1*k,.22,.24,g,1)))} /* strips with names on them, going round */
  if(!cp)add(grp3({y:T1-1,z:-4.4*k,rx:.2},fbRags([13,16,18,16.5,18.5,15.5,13].map(v=>v*T1/21*.92),2*k,sw+.02,dk,a)))}
 return F}
function htLeg(st,c,g,k,L){const a=shade(c,-12),b=shade(c,8),e=HTGD;
 if(st==='melee')return [].concat(box3(-2.1*k,-L*.42,-2.05*k,2.1*k,-L*.08,2.3*k,a),box3(-2.15*k,-L*.46,-2.15*k,2.15*k,-L*.41,2.4*k,e),grp3({y:-L*.5,z:2.3*k},lat3(0,-1.7,0,0,1.6*k,1.7,4,b,{sz:.5}),lat3(0,0,0,1.6*k,0,2.3,4,b,{sz:.5})),box3(-2.15*k,-L+1.6,-2.2*k,2.15*k,-L*.6,2.5*k,a),box3(-.24,-L+2,2.5*k,.24,-L*.64,2.5*k+.3,g,1));
 return [].concat([0,1,2].flatMap(i=>box3(-2.05*k,-L*.16-i*1.7,-2.05*k,2.05*k,-L*.16-i*1.7+.7,2.1*k,i%2?a:b)),box3(-2.1*k,-L+2.4,-2.3*k,2.1*k,-L*.58,2.35*k,a),box3(-2.2*k,-L*.62,-2.4*k,2.2*k,-L*.56,2.5*k,e),box3(-.2,-L+2.8,2.35*k,.2,-L*.64,2.35*k+.25,g,1))}
const htHem=(c,g)=>(k,L)=>[].concat(csPanel(k,L,1.9,shade(c,-22),HTGD),lat3(0,0,0,7.35*k,7.1*k,1.6,12,HTGD),lat3(0,L*.62,0,5.9*k,5.75*k,.6,12,HTGD),csRunes(k,L,g,3.4,10),...Array.from({length:12},(_,i)=>{const t=(i+.5)*Math.PI/6;return grp3({ry:t},grp3({y:1.9,z:6.75*k,rx:-.12},lat3(0,0,0,1.6,.3,i%2?8.5:5.5,4,i%2?c:HTGD,{sz:.22})))}));
/* put it on a player's look (heroSpec), like obWear */
function htWear(S,wr,C,L){const on=i=>C[i]!=null&&htIs(wr[i]),g=L.at?trimOf(L):HTLT,h=on(0),b=on(1),l=on(2);if(!h&&!b&&!l)return;const st=i=>ARMS[wr[i]].s;
 if(h){S.helm=S.ahat=S.hat=S.hair=null;S.head='void';S.face='#120d06';S.eye=g}
 if(b){const s=st(1),c=C[1];S.top=c;S.arm=shade(c,s==='melee'?-6:-14);S.belt=HTGD2;S.glove=s==='melee'?HTGD:shade(c,-50);S.cuff=HTGD;S.body=(k,Lg,T0,T1)=>htChest(s,c,g,k,Lg,T0,T1)}
 if(l){const s=st(2),c=C[2];if(s==='magic'){S.robe=c;S.trim=HTGD;S.hem=htHem(c,g)}else{S.bot=c;S.legx=(k,Lg)=>htLeg(s,c,g,k,Lg)}S.boot='#8a6a34'}
 const ex=S.extra;if(h||b)S.extra=(k,Lg,T0,T1,HY,HR,po)=>[].concat(ex?ex(k,Lg,T0,T1,HY,HR,po):[],b?htBack(st(1),C[1],g,k,Lg,T0,T1,po&&po.w!=null?Math.sin(po.w)*.12:0,!!S.cape,S.fem?.92:1):[],h?htHelm(st(0),C[0],g,HY,HR):[])}
/* the Mantle of the Hollow King: a gold edge and a sign on the back */
const HTCP=200+BCAPE.findIndex(q=>q.boss==='htb5');
/* a whole set gives off a few pale lights */
const htFull=wr=>!!wr&&htIs(wr[0])&&wr[1]===wr[0]&&wr[2]===wr[0],HTFX={m:'rise',s:'ember',n:8,c:['#ffd45a','#d9a93a','#fff3c4']};
/* the pieces themselves are their pictures in the bag (painted once per colour, like obIcon) */
const HTIC=new Map();
function htIcon(i,j){const c=armCol(i),K=i+':'+j+':'+c;if(HTIC.has(K))return HTIC.get(K);const st=ARMS[i].s,g=HTLT;let F,r=null;
 if(j===0)F=[].concat(sph3(0,0,0,5,'#120d06',{n:9,m:6}),htHelm(st,c,g,0,5.4));
 else if(j===1)F=[].concat(st==='magic'?lat3(0,16,0,4.6,4.2,6,10,c):[],box3(-5.4,11,-3,5.4,21,3,c),htChest(st,c,g,1,12,11,21),htBack(st,c,g,1,12,11,21,0,true,1),...[-1,1].map(d=>grp3({x:d*6.9,y:20.5,rz:d*.12},box3(-1.7,-5.4,-1.7,1.7,0,1.7,shade(c,-10)))));
 else if(st==='magic')F=[].concat(lat3(0,0,0,7.2,4.4,17,12,c),htHem(c,g)(1,12));
 else F=[-1,1].flatMap(d=>grp3({x:d*2.9,y:12},box3(-1.75,-12,-1.9,1.75,0,1.9,c),box3(-2,-12,-2.3,2,-9,3,'#8a6a34'),htLeg(st,c,g,1,12))).concat(box3(-5.2,11,-2.6,5.2,13.4,2.6,HTGD),box3(-1,11.4,2.6,1,13,3.2,g,1));
 const c0=CP3,s0=SP3,l0=LT3.slice();CP3=Math.cos(.22);SP3=Math.sin(.22);FENL.forEach((v,q)=>LT3[q]=v);try{r=pic3(F,j===0?-.42:-.3,7,3,false)}catch(e){r=null}finally{CP3=c0;SP3=s0;l0.forEach((v,q)=>LT3[q]=v)}
 if(r&&!r.cv)r=null;HTIC.set(K,r);return r}
/* the five weapons in the hand: S.htw = which (HTWX's number). Poses and moves stay those of the kind they are */
const HTWK=['gsword','tome','sword','xbow','sceptre'];
for(const q in HTWX)if(!q.startsWith('melee'))WKO[q]=HTWK[HTWX[q]]; /* the hymnal is a book, the Long Wait a crossbow, the last a sceptre: looks only, their attacks stay their own */
function htGrip(S,s,w){if(htW(s,w))S.htw=htWF(s,w)}
function htWpn(S,y,at){const c=S.wc||'#fbf8ee',R=S.tr!=null?S.tr:at?2.6:.85,W=S.tr===0?0:at?1.6:.45,o=S.orb||'#ffe08a',f=S.htw;
 if(f===2)return grp3({y,rx:R},box3(-.6,-3,-.6,.6,1.8,.6,'#6a4a18'),sph3(0,-3.4,0,1,'#d9a93a',{n:7,m:5}),box3(-3.4,1.8,-.8,3.4,2.9,.8,'#d9a93a'),...[-1,1].map(d=>lat3(d*3.6,1.2,0,.9,0,2.6,4,'#f0d070',{sz:.7})),box3(-1.15,2.9,-.32,1.15,18,.32,c),box3(-.35,3.4,-.42,.35,17.4,.42,'#ffffff',1),lat3(0,18,0,1.6,0,3,4,c,{a0:Math.PI/4,sz:.3}), /* a mirror with an edge */
  box3(2.5,4.4,-.14,3.7,16.4,.14,'#ffd45a',1),lat3(3.1,16.4,0,.85,0,2.4,4,'#ffd45a',{a0:Math.PI/4,sz:.2,e:1})); /* and its reflection beside it */
 if(f===3){const q=S.hd||'#d9a93a',l='#f4eedd';return grp3({y,rx:S.tr===0?0:at?2.77:1.15},box3(-.9,-6,-1.6,.9,1,.7,'#8a6420'),box3(-.75,1,-.9,.75,14,.9,'#efe8d6'),box3(-.2,-.4,.8,.2,1.6,2,'#d9a93a'),...[-1,1].flatMap(d=>[stk3([d*.5,13,0],[d*5,13.8,0],.8,q),stk3([d*5,13.8,0],[d*8.6,10.4,0],.65,l),stk3([d*8.6,10.4,0],[d*9.4,7.4,0],.4,l),stk3([d*9.4,7.4,0],[0,4.4,-1],.13,'#fff6d8')]),box3(-1.2,12.2,-1.1,1.2,14,1.1,shade(q,-30)),box3(-.28,4.4,-1.45,.28,15,-.95,'#ffd45a',1),lat3(0,15,-1.2,.7,0,2.4,4,'#fff3c4',{e:1}),
   grp3({y:8,z:-1.9},lat3(0,-1.5,0,.95,.15,1.5,6,'#fff3c4',{e:1}),lat3(0,0,0,.15,.95,1.5,6,'#ffd45a',{e:1}),lat3(0,1.5,0,1.2,1.2,.35,6,l),lat3(0,-1.85,0,1.2,1.2,.35,6,l)))} /* its hourglass sits on the stock */
 if(f===4){const v='#d9a93a',vl='#f4eedd';return grp3({y,rx:W},lat3(0,-9,0,.75,.6,24,8,'#f1ead8'),sph3(0,-9.4,0,1.2,v,{n:7,m:5}),...[-3,3,9].map(h=>lat3(0,h,0,1,1,.6,8,vl)),lat3(0,15,0,1.1,3.1,1.8,8,v),lat3(0,16.8,0,3.3,3.4,1,8,vl),
   ...Array.from({length:6},(_,i)=>{const t=i*Math.PI/3;return grp3({x:Math.sin(t)*3.1,y:17.8,z:Math.cos(t)*3.1,ry:t,rx:.12},lat3(0,0,0,1.15,0,i%2?3.4:5.2,4,i%2?v:vl,{sz:.45}))}),sph3(0,20.2,0,1.9,o,{e:1,n:10,m:7}),sph3(0,20.2,1.1,1.05,'#2a1c06',{n:7,m:5}))} /* a crown on a staff, with nothing in it */
 return null}
