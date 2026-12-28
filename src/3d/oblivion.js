/* ================= the Forgotten One's armour, as players wear it =================
   it2 (2026-12-27): "his armor needs to look cooler when players get it doesn't have a end game best in slot vibe right now". Three looks, one per style, all from
   his own armour (final-boss.js): black plates, fire behind the cracks, burning eyes in a dark hood. Each piece works by itself; the whole set also gives off embers (obFx).
   melee: his horned helm, great spiked shoulders, a torn cape. ranged: a hood with swept-back horns, one bladed shoulder, feathers of black steel, a quiver of burning
   bolts, coat tails. magic: a cowl under a burning halo with floating splinters, a collar of blades, a robe with burning runes.
   it2 (2026-12-28): "make the forgotten armor look like it contains pices of both armor sets": it is mended with a piece of the Hollow Throne's, so one side of every
   piece (their left) is that set's white plate with gold edges (obMx), and gold runs where the two were joined (obSeam).
   Dyes colour the black plates and a trim colours the fire (Madame Fenwick). For show only */
let OBW='#ece7da',OBGO='#f0b63c',OBPL=false; /* OBPL: before the repair (the broken ones' pictures), black and fire only */
function obPlain(f){const w=OBW,g=OBGO;OBW=shade(FOCOL[0],24);OBGO=FBR;OBPL=true;try{return f()}finally{OBW=w;OBGO=g;OBPL=false}}
const obMx=(d,...v)=>d<0?v:[OBW,shade(OBW,-10),shade(OBW,-26),OBGO], /* v: the black side's four colours, dark to light, and the fire */
 obSeam=(L,z)=>L.slice(1).flatMap(([x,y],i)=>{const [p,q]=L[i],l=Math.hypot(x-p,y-q);return grp3({x:(x+p)/2,y:(y+q)/2,z,rz:-Math.atan2(x-p,y-q)},box3(-.34,-l/2-.1,-.3,.34,l/2+.1,.3,OBGO,1))}); /* a joint filled with gold, point to point */
const obF=()=>{const F=[];return [F,(...L)=>{for(const a of L)for(const f of a)F.push(f)}]},obSide=f=>[-1,1].flatMap(f),
 obSpk=(x,y,z,r,h,rz,rx,c,g)=>grp3({x,y,z,rz:rz||0,rx:rx||0},lat3(0,0,0,r,r*.45,h*.62,4,c),lat3(0,h*.62,0,r*.45,0,h*.38,4,g||c,g?{e:1}:{})), /* a spike, its tip burning if g */
 obCr=(L,z,g)=>L.flatMap(([x,y,l,r])=>grp3({x,y,z,rz:r},box3(-.27,-l,-.3,.27,l,.22,g,1))); /* cracks */
/* the head: a dark face with burning eyes is hum3's own ('void'); this is what goes round it */
function obHelm(st,c,g,HY,HR){const [F,add]=obF(),u=HR/5.4,a=shade(c,10),b=shade(c,24),e=shade(c,48);
 const open=(r,z,top,wd)=>sph3(0,HY+.7*u,z,r,c,{n:12,m:8}).filter(f=>!f.p.some(([x,y,z])=>z>1.6*u&&y<HY+top*u&&Math.abs(x)<HR*wd));
 if(st==='melee'){add(open(HR*1.12,-.6*u,2.9,.74));
  const FI=g;add(obSide(d=>{const [a,b,e,g]=obMx(d,shade(c,10),shade(c,24),shade(c,48),FI);return [].concat(grp3({x:d*HR*.76,y:HY-1.9*u,z:HR*.54,ry:d*.55,rz:-d*.12},box3(-.7*u,-3.9*u,-1.8*u,.7*u,3.6*u,1.8*u,a),box3(-.35*u,-4*u,1.75*u,.35*u,2.6*u,2.05*u,g,1)), /* cheeks, their edge burning */
   grp3({x:d*2.15*u,y:HY+2.7*u,z:HR*.92,rz:d*.36,rx:.1},box3(-2.5*u,-.55*u,-.7*u,2.5*u,.85*u,.9*u,e)), /* the brow */
   grp3({x:d*2.05*u,y:HY+.7*u,z:HR*.86,rz:d*.34},box3(-1.45*u,-.62*u,-.2,1.45*u,.62*u,.7*u,FI,1),box3(-.6*u,-.26*u,.7*u,.7*u,.26*u,.85*u,'#ffe0c0',1)), /* the eyes */
   grp3({x:d*HR*.84,y:HY+2.7*u,z:-.7*u,rz:-d*1.05,rx:-.15},lat3(0,-.4*u,0,2.3*u,2.1*u,1.3*u,8,e),fbHorn(1.95*u,16.5*u,6,d<0?shade(c,-12):OBW,.05,d*.26,g),d>0?[.7,4.6].map((y,i)=>lat3(0,y*u,0,(2.15-i*.35)*u,(2.1-i*.35)*u,.75*u,8,OBGO,{e:1})).flat():[]), /* two great horns, one of them the Hollow Throne's */
   [0,1].flatMap(i=>obSpk(d*(1.9+i*1.9)*u,HY+HR*.9-i*1*u,(1.4-i*1.5)*u,1.1*u,(6.4-i*1.5)*u,-d*(.14+i*.17),.12,b,i?null:g)))}));
  add(obSeam([[.3*u,HY+5*u],[-.5*u,HY+3.9*u],[.4*u,HY+3*u],[-.1*u,HY+2*u]],HR*1.06));add(obSpk(0,HY+HR*.96,1.9*u,1.3*u,8.6*u,0,.1,e,g),sph3(0,HY+HR*.9,HR*.78,1.1*u,g,{e:1,n:7,m:5}))}
 else if(st==='ranged'){add(open(HR*1.16,-.7*u,3.1,.78)); /* a hood drawn to a point over the brow, a steel mask, horns swept back */
  add(grp3({y:HY+HR*.72,z:HR*.5,rx:1.15},lat3(0,0,0,3.4*u,0,5.4*u,6,a,{sz:.5})),grp3({y:HY+2*u,z:-HR*.95,rx:-2.1},lat3(0,0,0,3.4*u,0,7*u,7,c)));
  add(out3([[[-3.9*u,HY-.9*u,HR*.62],[3.9*u,HY-.9*u,HR*.62],[2.2*u,HY-4.9*u,HR*.8],[-2.2*u,HY-4.9*u,HR*.8]],[[-3.9*u,HY-.9*u,HR*.62],[0,HY-.2*u,HR*1.12],[3.9*u,HY-.9*u,HR*.62]],[[-3.9*u,HY-.9*u,HR*.62],[-2.2*u,HY-4.9*u,HR*.8],[0,HY-4.9*u,HR*1.1],[0,HY-.2*u,HR*1.12]],[[3.9*u,HY-.9*u,HR*.62],[0,HY-.2*u,HR*1.12],[0,HY-4.9*u,HR*1.1],[2.2*u,HY-4.9*u,HR*.8]]],[0,HY-2.5*u,HR*.4],e));
  add(out3([[[3.9*u,HY-.9*u,HR*.64],[0,HY-.2*u,HR*1.14],[0,HY-4.9*u,HR*1.12],[2.2*u,HY-4.9*u,HR*.82]]],[0,HY-2.5*u,HR*.3],OBW)); /* half the mask is white */
  add(box3(-.25*u,HY-4.7*u,HR*1.06,.25*u,HY-.5*u,HR*1.19,OBGO,1));
  add([0,1,2].flatMap(i=>grp3({x:HR*(1.1-i*.03),y:HY+(1.6-i*2.1)*u,z:(-.6-i*.3)*u,rz:-.1,ry:Math.PI/2-.35},lat3(0,-1.7*u,0,.2*u,1.5*u,1.7*u,4,OBW,{sz:.3}),lat3(0,0,0,1.5*u,1.1*u,1.2*u,4,OBW,{sz:.3}),box3(-1.3*u,1.05*u,-.5*u,1.3*u,1.35*u,.5*u,OBGO,1)))); /* white scales down one side of the hood */
  const FI=g;add(obSide(d=>{const [a,b,e,g]=obMx(d,shade(c,10),shade(c,24),shade(c,48),FI);return [].concat(grp3({x:d*2.05*u,y:HY+.9*u,z:HR*.84,rz:d*.3},box3(-1.35*u,-.5*u,-.2,1.35*u,.5*u,.6*u,FI,1),box3(-.5*u,-.2*u,.6*u,.6*u,.2*u,.75*u,'#ffe0c0',1)),
   grp3({x:d*HR*.72,y:HY+HR*.62,z:-.4*u,rz:-d*.55,rx:-.85},lat3(0,-.4*u,0,1.8*u,1.6*u,1.1*u,7,e),fbHorn(1.45*u,14*u,6,b,-.13,d*.04,g),d>0?lat3(0,1.2*u,0,1.7*u,1.6*u,.7*u,7,OBGO,{e:1}):[]),
   grp3({x:d*HR*.98,y:HY-.6*u,z:-.6*u,rz:-d*.9,rx:-1.05},fbHorn(1*u,7.5*u,4,b,-.12,0,g)))}))}
 else{add(open(HR*1.18,-.8*u,3.2,.76)); /* a cowl, a burning halo behind it, splinters floating round it */
  add(grp3({y:HY+HR*.8,z:HR*.42,rx:1.2},lat3(0,0,0,3.2*u,0,4.6*u,6,a,{sz:.5})),grp3({y:HY+HR*.7,z:-HR*.55,rx:-.95},lat3(0,0,0,4*u,0,8.5*u,8,c)));
  add(obSide(d=>grp3({x:d*2*u,y:HY+.6*u,z:HR*.84,rz:d*.28},box3(-1.3*u,-.55*u,-.2,1.3*u,.55*u,.6*u,g,1),box3(-.5*u,-.22*u,.6*u,.6*u,.22*u,.75*u,'#ffe0c0',1))));
  const R=9.4*u,N=18,Y=HY+2.6*u,Z=-HR*1.05;for(let i=0;i<N;i++){const t=i*2*Math.PI/N,l=R*Math.PI/N+.12;const w=Math.sin(t)>.01;add(grp3({x:Math.sin(t)*R,y:Y+Math.cos(t)*R,z:Z,rz:-t},box3(-l,-.42*u,-.35,l,.42*u,.35,w?OBGO:i%3?g:FBR2,1),box3(-l,.4*u,-.6,l,1*u,.6,w?OBW:b)));
   if(i%2===0&&Math.cos(t)>-.5)add(grp3({x:Math.sin(t)*(R+.8*u),y:Y+Math.cos(t)*(R+.8*u),z:Z,rz:-t},lat3(0,0,0,.95*u,0,(i%6?2.6:5)*u,4,w?OBW:i%6?b:e)))}
  for(let i=0;i<5;i++){const t=(i-2)*.62;add(grp3({x:Math.sin(t)*7.6*u,y:HY+(8.8-Math.abs(i-2)*1.5)*u,z:Math.cos(t)*3.4*u,rz:-t*.5},lat3(0,-1.5*u,0,.01,.85*u,1.5*u,4,i%2?OBGO:g,{e:1}),lat3(0,0,0,.85*u,0,3*u,4,i%2?OBW:e)))}
  add(lat3(0,HY+3.1*u,-.8*u,HR*1.31,HR*1.27,1.1*u,16,OBW),lat3(0,HY+2.8*u,-.8*u,HR*1.34,HR*1.34,.5*u,16,OBGO,{e:1}))} /* the crown nobody wears: it floats */
 return F}
/* the chest, close to the body (it follows the body's shape) */
function obChest(st,c,g,k,L,T0,T1){const [F,add]=obF(),z=3*k,a=shade(c,10),b=shade(c,24),e=shade(c,48);
 if(st==='magic'){const Z=4.4*k;add(box3(-2.1*k,L+4,Z-.5,2.1*k,T1-.6,Z+.35,a));add(box3(.2,L+4,Z,2.1*k,T1-.6,Z+.5,OBW),obSeam([[0,T1-.8],[.7,T1-3],[-.5,T0+3.6]],Z+.6));for(const d of[-1,1])add(box3(d*2.1*k-.28,L+4,Z-.3,d*2.1*k+.28,T1-.6,Z+.62,d<0?g:OBGO,1));
  add(box3(-5.2*k,T0+1,-4.6*k,0,T0+3,Z+.3,b),box3(0,T0+1,-4.6*k,5.2*k,T0+3,Z+.3,OBW),box3(0,T0+.7,-4.5*k,5.3*k,T0+1.1,Z+.4,OBGO,1),sph3(0,T0+2,Z+.5,1.5,g,{e:1,sz:.6,n:7,m:5}),sph3(0,T0+6.4,Z+.6,1.7,FBR2,{e:1,n:8,m:5}));
  add(obCr([[0,T0+8.6,1.1,0],[-1.2,T0+5,1,.7],[1.2,T0+5,1,-.7]],Z+.45,g));return F}
 add(out3([[[-5.4*k,T1-.4,z+.2],[5.4*k,T1-.4,z+.2],[3.6*k,T0+3.6,z+1.4],[-3.6*k,T0+3.6,z+1.4]]],[0,T0+6,0],a));
 if(st==='melee'){const FI=g;add(obSide(d=>{const [a,b,,g]=obMx(d,shade(c,10),shade(c,24),0,FI);return [].concat(grp3({x:d*2.75*k,y:T1-3.3,z:z+.35,rz:d*.14},box3(-2.35*k,-1.9,0,2.35*k,2.2,1.2,b),box3(-2.35*k,-2.25,.1,2.35*k,-1.8,1.35,g,1)),
   [0,1].flatMap(i=>grp3({x:d*1.9*k,y:T0+4.4-i*1.8,z:z+.5,rz:d*.2},box3(-1.6*k,-.6,0,1.6*k,.7,1,i?a:b))))}));add(obSeam([[.1,T1-.8],[-.6*k,T1-2.4],[.5*k,T1-4],[0,T0+4.6]],z+1.5));
  add(obCr([[-3.1*k,T1-3,1.3,-.5],[-1.6*k,T0+4,1.2,.9],[1.5*k,T0+3.8,1.2,-.8]],z+1.6,g),box3(-1.6,T0+.2,z+.1,1.6,T0+2.8,z+1.1,e),box3(-.7,T0+.8,z+1.1,.7,T0+2.2,z+1.4,g,1))}
 else{for(let i=0;i<4;i++)add(box3((-4.6+i*.35)*k,T1-2.6-i*1.9,z+.3,.2*k,T1-1.2-i*1.9,z+1+i*.12,i%2?a:b),box3(.2*k,T1-2.6-i*1.9,z+.3,(4.6-i*.35)*k,T1-1.2-i*1.9,z+1.1+i*.12,i%2?OBW:shade(OBW,-14)),box3(.2*k,T1-2.75-i*1.9,z+.4,(4.6-i*.35)*k,T1-2.5-i*1.9,z+1.25+i*.12,OBGO,1)); /* overlapping scales of black leather */
  add(grp3({x:0,y:T0+5.4,z:z+1.5,rz:.72},box3(-.95,-6,-.4,.95,6,.35,shade(c,-14)),box3(-.28,-6,.3,.28,6,.55,OBGO,1)),box3(-1.5,T0+.2,z+.1,1.5,T0+2.8,z+1,e),box3(-.6,T0+.8,z+1,.6,T0+2.2,z+1.3,g,1));
  add([-1,1].flatMap(d=>[0,1].flatMap(i=>grp3({x:d*(3.2+i*1.5)*k,y:T0+.6,z:z+.4,rz:d*.12},box3(-.45,-3.4,0,.45,.4,.8,b),box3(-.45,-4.2,0,.45,-3.4,.8,g,1)))))} /* knives at the belt */
 add(sph3(0,T0+6.2,z+1.5,st==='melee'?1.9:1.45,FBR2,{e:1,n:8,m:5})); /* his heart */
 return F}
/* what stands out from the body: shoulders, collar, cape. cp: they wear a cape of their own */
function obBack(st,c,g,k,L,T0,T1,sw,cp,sx){const [F,add]=obF(),a=shade(c,10),b=shade(c,24),e=shade(c,48),dk=shade(c,-14),rag='#8a1410',X=8*k*sx;
 if(st==='melee'){const FI=g;add(obSide(d=>{const [a,b,e,g]=obMx(d,shade(c,10),shade(c,24),shade(c,48),FI);return [].concat(grp3({x:d*X,y:T1+.9,rz:-d*.28},sph3(0,0,0,4.3*k,b,{sy:.66,sx:1.08,n:12,m:7}).filter(f=>f.p.some(q=>q[1]>-.8)),lat3(0,-1.2,0,4.65*k,4.45*k,.9,12,g,{e:1}),lat3(0,-3,0,4.7*k,4.6*k,1.5,12,a),lat3(0,-4,0,4.2*k,4.5*k,.8,12,d<0?dk:shade(OBW,-34)),
    obSpk(-d*1.1*k,1.5*k,0,1.45,6,d*.3,0,e,null),obSpk(d*1.5*k,1.6*k,0,1.6,9,-d*.16,0,e,g),obSpk(d*3.2*k,.6*k,0,1.4,6.4,-d*.7,0,e,g)),
   grp3({x:d*5*k*sx,y:T0+1,rz:d*.22},box3(-2*k,-6.2,-3.5*k,2*k,.5,3.5*k,a),box3(-2.1*k,-6.7,-3.6*k,2.1*k,-5.9,3.6*k,g,1)))})); /* hip plates */
  add(box3(-4.8*k,T1-.6,-3.6*k,4.8*k,T1+3,-1.8*k,dk),box3(-4.8*k,T1+2.8,-3.5*k,4.8*k,T1+3.3,-1.9*k,g,1));
  if(!cp)add(grp3({y:T1+.6,z:-3.9*k,rx:.2},fbRags([16,19,21.5,18.5,22,20,16.5].map(v=>v*T1/21*.92),2*k,sw+.02,dk,rag),grp3({z:.8},fbRags([14,17,19.5,17,20,18,14].map(v=>v*T1/21*.9),1.9*k,sw,'#6e1410','#6e1410'))));
  add(grp3({y:T0+.4,z:3.7*k},fbRags([5.5,8.4,6],1.4*k,-sw-.06,'#5a1210',rag)))}
 else if(st==='ranged'){const fe=(x,y,z,l,rz,rx,i)=>grp3({x,y,z,rz,rx},lat3(0,0,0,.6,1.35,l*.5,4,i%2?OBW:b,{sz:.3}),lat3(0,l*.5,0,1.35,0,l*.5,4,i%2?OBW:b,{sz:.3}),box3(-.16,.4,.28,.16,l*.86,.5,i%2?OBGO:g,1)); /* a feather of black steel, its quill burning */
  for(let i=0;i<4;i++)add(fe(-(5+i*1.5)*k*sx,T1+.4-i*.7,-.8-i*.3,8.6-i*1.1,.5+i*.42,-.35,i)); /* the great left shoulder */
  add(grp3({x:-X,y:T1+.4,rz:.3},sph3(0,0,0,3.7*k,b,{sy:.62,sx:1.1,n:11,m:7}).filter(f=>f.p.some(q=>q[1]>-.8)),lat3(0,-1.1,0,4*k,3.8*k,.8,11,g,{e:1}),lat3(0,-2.5,0,3.9*k,3.9*k,1.2,11,a)));
  for(let i=0;i<2;i++)add(fe((5.6+i*1.6)*k*sx,T1+.1-i*.6,-.8,5.4-i*.8,-.65-i*.45,-.35,i));add(grp3({x:X,y:T1-.2,rz:-.3},sph3(0,0,0,2.7*k,OBW,{sy:.6,n:10,m:6}).filter(f=>f.p.some(q=>q[1]>-.6)),lat3(0,-.9,0,2.9*k,2.8*k,.6,10,OBGO,{e:1})));
  add(grp3({x:1.4*k,y:T0+1.6,z:-4.6*k-(cp?1.2:0),rz:-.42},lat3(0,0,0,1.9,2.2,10.4,8,dk),lat3(0,8.8,0,2.35,2.35,.9,8,g,{e:1}),lat3(0,1.4,0,2.15,2.15,.8,8,e),...[[-.8,.3],[.8,.4],[0,-.8]].map(([x,z],i)=>[].concat(lat3(x,10,z,.22,.22,3.4+i*.6,4,'#4a4048'),grp3({x,y:12.6+i*.6,z},lat3(0,0,0,.75,0,2.4,4,g,{e:1})))))); /* the quiver */
  if(!cp)add(box3(-5*k,T1-.8,-3.8*k,5*k,T1+1.8,-2.4*k,dk));
  add(grp3({x:5.1*k*sx,y:T0+1,rz:.2},box3(-1.8*k,-5.6,-3.1*k,1.8*k,.5,3.4*k,OBW),box3(-1.9*k,-6.1,-3.2*k,1.9*k,-5.3,3.5*k,OBGO,1),box3(-1.9*k,-2.8,-3.2*k,1.9*k,-2.3,3.5*k,shade(OBW,-26)))); /* a white hip plate */
  add(grp3({y:T0+1.2,z:-3.3*k,rx:.2},fbRags([9,11.4,10.2,11.6,9.2].map(v=>v*T0/11*.93),2.3*k,sw+.03,dk,rag)));
  add(obSide(d=>grp3({x:d*5.7*k*sx,y:T0+1.4,ry:d*Math.PI/2,rx:.16},fbRags([8,9.8,7.4].map(v=>v*T0/11*.95),2*k,sw*.5,a,rag))))} /* coat tails */
 else{add(lat3(0,T1-4.2,0,7.6*k*sx,3.6*k,5,12,a,{sz:.74}),lat3(0,T1-4.8,0,7.8*k*sx,7.6*k*sx,.8,12,OBGO,{e:1,sz:.74}),lat3(0,T1-3.4,0,7.15*k*sx,6.6*k*sx,.7,12,OBW,{sz:.74})); /* a mantle over the shoulders */
  for(let i=0;i<7;i++){const t=(i-3)*.42;add(grp3({x:Math.sin(t)*6*k,y:T1-1,z:-Math.cos(t)*3.9*k,ry:-t},grp3({rx:-.42},lat3(0,0,0,1,1.75,3.4,4,i%2?b:OBW,{sz:.34}),lat3(0,3.4,0,1.75,0,6.4-Math.abs(i-3)*.9,4,i%2?b:OBW,{sz:.34}),box3(-.17,1,.4,.17,8.2-Math.abs(i-3)*.9,.68,i%2?g:OBGO,1))))} /* a collar of blades */
  add(obSide(d=>[].concat(obSpk(d*7*k*sx,T1-1.6,0,1.5,6.6,-d*.72,0,d<0?e:OBW,d<0?g:OBGO),obSpk(d*6.4*k*sx,T1-1,-1.8,1.2,5,-d*.42,-.3,e,null))));
  if(!cp)add(grp3({y:T1-.6,z:-4.6*k,rx:.24},fbRags([15,18,20,17.5,20.5,18.5,15.5].map(v=>v*T1/21*.92),2*k,sw+.02,dk,rag)))}
 return F}
/* one leg (from the hip down), or a robe */
function obLeg(st,c,g,k,L){const a=shade(c,10),b=shade(c,24),e=shade(c,48),z=1.9*k;
 if(st==='melee')return [].concat(box3(-2.15*k,-L*.42,-2.1*k,2.15*k,-L*.1,2.4*k,a),box3(-2.2*k,-L*.46,-2.2*k,2.2*k,-L*.41,2.5*k,g,1),sph3(0,-L*.5,z+.2,1.75*k,OBW,{n:8,m:5}),grp3({y:-L*.48,z:z+1.2,rx:.95},lat3(0,0,0,1.05,0,3.6,4,OBGO)), /* thigh, knee and its spike */
  box3(-2.2*k,-L+1.6,-2.3*k,2.2*k,-L*.6,2.6*k,a),box3(-1.5*k,-L+2,2.5*k,1.5*k,-L*.63,2.6*k+.3,OBW),box3(-2.25*k,-L*.63,-2.35*k,2.25*k,-L*.59,2.7*k,OBGO,1),box3(-.28,-L+2,2.6*k,.28,-L*.66,2.6*k+.5,g,1),grp3({y:-L+1.2,z:3*k,rx:1.15},lat3(0,0,0,1.3,0,3,4,e)));
 return [].concat(box3(-2.1*k,-L*.3,-2.1*k,2.1*k,-L*.2,2.15*k,b),box3(-2.1*k,-L*.42,-2.1*k,2.1*k,-L*.36,2.15*k,g,1),grp3({y:-L*.52,z:z,rx:.12},lat3(0,-2,0,.6,1.7*k,2,4,OBW,{sz:.4}),lat3(0,0,0,1.7*k,0,2.4,4,OBW,{sz:.4})), /* straps, a pointed knee */
  box3(-2.15*k,-L+2.4,-2.35*k,2.15*k,-L*.66,2.4*k,a),box3(-1.4*k,-L+2.6,2.3*k,1.4*k,-L*.64,2.8*k,OBW),[0,1].flatMap(i=>box3(-2.25*k,-L+3.1+i*1.5,-2.45*k,2.25*k,-L+3.6+i*1.5,2.55*k,i?OBW:OBGO,!i)))}
const obHem=(c,g)=>(k,L)=>[].concat(csPanel(k,L,1.9,shade(c,10),g),...[.78,2.3,-2.4].map(t=>grp3({ry:t},csPanel(k,L,1.5,OBW,OBGO))),csRunes(k,L,g,3.2,12),csRunes(k,L,FBR2,8.4,8),...Array.from({length:10},(_,i)=>{const t=(i+.5)*Math.PI/5;return grp3({ry:t},grp3({y:0,z:7.1*k,rx:-.14},lat3(0,0,0,1.7,0,5.6,4,i%2?shade(c,24):OBW,{sz:.25}),i%2?[]:lat3(0,-.3,0,1.75,1.75,.6,4,OBGO,{e:1,sz:.27})))})); /* tongues of black cloth and runes round the hem */
/* put it on a player's look. wr: what they wear, C: the colours of helm, body and legs (null: not worn) */
function obWear(S,wr,C,L){const on=i=>C[i]!=null&&ARMS[wr[i]].boss==='fone',st=i=>ARMS[wr[i]].s,g=L.at?trimOf(L):FBR,h=on(0),b=on(1),l=on(2);if(!h&&!b&&!l)return;
 if(h){S.helm=S.ahat=S.hat=S.hair=null;S.head='void';S.face='#070508';S.eye=g}
 if(b){const s=st(1),c=C[1];S.top=c;S.arm=shade(c,s==='magic'?0:14);S.belt=shade(c,-22);S.glove=shade(c,s==='melee'?48:-10);S.cuff=g;S.body=(k,Lg,T0,T1)=>obChest(s,c,g,k,Lg,T0,T1)}
 if(l){const s=st(2),c=C[2];if(s==='magic'){S.robe=c;S.trim=g;S.hem=obHem(c,g)}else{S.bot=c;S.legx=(k,Lg)=>obLeg(s,c,g,k,Lg)}S.boot=shade(c,-18)}
 const ex=S.extra;if(h||b)S.extra=(k,Lg,T0,T1,HY,HR,po)=>[].concat(ex?ex(k,Lg,T0,T1,HY,HR,po):[],b?obBack(st(1),C[1],g,k,Lg,T0,T1,po&&po.w!=null?Math.sin(po.w)*.12:0,!!S.cape,S.fem?.92:1):[],h?obHelm(st(0),C[0],g,HY,HR):[])}
/* the whole set gives off embers */
const obFull=wr=>!!wr&&wr.every(i=>ARMS[i]&&ARMS[i].boss==='fone'),OBFX={m:'rise',s:'ember',n:14,c:['#ff5a1c','#ff2a1a','#ffb060']},obFx=(wr,x,y,s,back)=>{if(obFull(wr))csFx(0,x,y,s,back,OBFX);else if(htFull(wr))csFx(0,x,y,s,back,HTFX)};
/* the pictures in the bag are the pieces themselves, painted once per colour (like toolIco) */
const OBIC=new Map();
function obIcon(i,j){const c=armCol(i),K=i+':'+j+':'+c+(OBPL?':p':'');if(OBIC.has(K))return OBIC.get(K);const st=ARMS[i].s,g=FBR;let F,r=null;
 if(j===0)F=[].concat(sph3(0,0,0,5,'#070508',{n:9,m:6}),obHelm(st,c,g,0,5.4));
 else if(j===1)F=[].concat(st==='magic'?lat3(0,16,0,4.6,4.2,6,10,c):[],box3(-5.4,11,-3,5.4,21,3,c),obChest(st,c,g,1,12,11,21),obBack(st,c,g,1,12,11,21,0,true,1),...[-1,1].map(d=>grp3({x:d*6.9,y:20.5,rz:d*.12},box3(-1.7,-5.4,-1.7,1.7,0,1.7,shade(c,14)))));
 else if(st==='magic')F=[].concat(lat3(0,0,0,7.2,4.4,17,12,c),obHem(c,g)(1,12));
 else F=[-1,1].flatMap(d=>grp3({x:d*2.9,y:12},box3(-1.75,-12,-1.9,1.75,0,1.9,c),box3(-2,-12,-2.3,2,-9,3,shade(c,-18)),obLeg(st,c,g,1,12))).concat(box3(-5.2,11,-2.6,5.2,13.4,2.6,shade(c,24)),box3(-1,11.4,2.6,1,13,3.2,g,1));
 const c0=CP3,s0=SP3,l0=LT3.slice();CP3=Math.cos(.22);SP3=Math.sin(.22);FENL.forEach((v,q)=>LT3[q]=v);try{r=pic3(F,j===0?-.42:-.3,7,3,false)}catch(e){r=null}finally{CP3=c0;SP3=s0;l0.forEach((v,q)=>LT3[q]=v)}
 if(r&&!r.cv)r=null;OBIC.set(K,r);return r}
