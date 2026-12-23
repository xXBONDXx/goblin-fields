/* ===== moonshadow abbey ===== */
/* the grand church by Moonshadow Lake and the convent round it (it2, 2026-12-22: "near the lake", "its own sort of convent or nunnery around
   it", "marble with gold accents"). It's a place of STL like a town (abTown, called once by settlements.js), so its walls are solid through
   stlBlk, monsters keep out and no trees grow in it. The church itself is a building you walk into (IB 'ch', 3d/buildings.js) with walls, roof and
   floor of its own (b.A). Everything is in px from the abbey's middle (AB): the wall ABW, gates south (the road) and west (the lake).
   Loaded before settlements.js, so nothing here may use STL while loading. The nuns are npcs/abbey-*.js */
const ABN='Moonshadow Abbey',AB={x:-4120,y:-5350},ABW=[-560,-600,560,520],ABG=-200; /* ABG: how far down the west wall its gate is */
/* in the abbey, or m px round it (walking, healing ask this: comparisons only) */
const abIn=(x,y,m)=>x>AB.x+ABW[0]-m&&x<AB.x+ABW[2]+m&&y>AB.y+ABW[1]-m&&y<AB.y+ABW[3]+m;
const ABC={m:['#f2eee4','#ebe6da','#f7f4ec','#e6e0d2'],d:'#cfc8b8',g:'#e0b83c',g2:'#c89a28',r:'#46648e',r2:'#5878a4',k:'#3a2c20'};
/* grp3, but every face keeps its b (how far forward the painter puts it): the glass must win over its frame */
const abG=(o,...L)=>{const S=L.flat(),R=grp3(o,S);S.forEach((f,i)=>{if(f.b)R[i].b=f.b});return R};
/* ---- models. A wall in patches (so the painter gets blocks of a size right), with a flat top ---- */
function abWal(F,x0,z0,x1,z1,y0,y1,sd,o){o=o||{};const H_=y1-y0,ny=Math.max(1,Math.round(H_/30));for(let s=0;s<4;s++){if(o.no&&o.no.includes(s))continue;const L=s%2?z1-z0:x1-x0,nx=Math.max(1,Math.round(L/34));
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=i/nx,d=(i+1)/nx,p=y0+H_*j/ny,q=y0+H_*(j+1)/ny,X=x1-x0,Z=z1-z0,at=(u,y)=>s===0?[x0+X*u,y,z1]:s===1?[x1,y,z1-Z*u]:s===2?[x1-X*u,y,z0]:[x0,y,z0+Z*u];
   F.push({p:[at(a,p),at(d,p),at(d,q),at(a,q)],c:o.c||ABC.m[Math.floor(ART.hash(i*5+s*17+(sd||0),j,611)*4)]})}}
 if(!o.nt)F.push(...out3([[[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0]]],[x0,y1-9,z0],o.top||ABC.d))}
/* a band round a block, a little proud of it */
const abBand=(F,x0,z0,x1,z1,y,h,c,t)=>{t=t||1.2;F.push(...box3(x0-t,y,z1,x1+t,y+h,z1+t,c),...box3(x0-t,y,z0-t,x1+t,y+h,z0,c),...box3(x0-t,y,z0,x0,y+h,z1,c),...box3(x1,y,z0,x1+t,y+h,z1,c))};
/* a tall window with a pointed top, facing +z from the spot (0, y, 0): a gold frame and coloured glass. k picks the colours */
const ABGL=[['#3a7ad8','#e8c040','#d84a5a','#7ac8f0'],['#8a5ad8','#f0d060','#3aa0c8','#e87aa0'],['#2aa088','#f0c848','#5a7ae8','#e86a4a']];
function abWin(w,h,k,b){const F=[],C=ABGL[(k||0)%3],n=Math.max(3,Math.round(h/7)),t=h-w*.75,q=(p,c,e,bb)=>F.push({p,c,e,b:bb});b=b||0;
 q([[-w/2-1.6,-1.6,.3],[w/2+1.6,-1.6,.3],[w/2+1.6,t,.3],[0,h+2.6,.3],[-w/2-1.6,t,.3]],ABC.g,0,b+3);b+=h*.45+4;
 for(let j=0;j<n;j++){const y0=t*j/n,y1=t*(j+1)/n;for(const s of[-1,1])q([[s<0?-w/2:0,y0,.6],[s<0?0:w/2,y0,.6],[s<0?0:w/2,y1,.6],[s<0?-w/2:0,y1,.6]],C[(j*3+(s>0?1:0))%4],1,b+8)}
 q([[-w/2,t,.6],[0,t,.6],[0,h,.6]],C[1],1,b+8);q([[0,t,.6],[w/2,t,.6],[0,h,.6]],C[3],1,b+8);
 q([[-.5,0,.9],[.5,0,.9],[.5,h,.9],[-.5,h,.9]],ABC.g2,0,b+12);return F}
/* the rose window: rings of coloured glass petals in gold */
function abRose(R,b){const F=[],n=12;b=b||0;const P=(r,a)=>[Math.cos(a)*r,Math.sin(a)*r];const ring=(r0,r1,z,cf,e,bb)=>{for(let i=0;i<n;i++){const a=i*Math.PI*2/n,d=(i+1)*Math.PI*2/n;F.push({p:[[...P(r0,a),z],[...P(r1,a),z],[...P(r1,d),z],[...P(r0,d),z]],c:cf(i),e,b:b+bb})}};
 ring(R*.05,R*1.1,.3,()=>ABC.g,0,4);b+=R*.9;ring(R*.62,R*.98,.6,i=>['#3a6ad0','#d04a60'][i%2],1,8);ring(R*.26,R*.56,.6,i=>['#f0d060','#5ab0e8','#8a5ad8'][i%3],1,8);ring(.1,R*.2,.7,()=>'#fff0b0',1,10);return F}
/* a sun rising out of a crescent moon, the abbey's sign, facing +z */
function abSign(k,b){const F=[],n=16;b=b||0;for(let i=0;i<n;i++){const a=i*Math.PI/8,r=i%2?15:20;F.push({p:[[Math.cos(a-.12)*9*k,Math.sin(a-.12)*9*k,.8],[Math.cos(a)*r*k,Math.sin(a)*r*k,.8],[Math.cos(a+.12)*9*k,Math.sin(a+.12)*9*k,.8]],c:ABC.g,e:1,b:b+6})}
 const c=[];for(let i=0;i<n;i++)c.push([Math.cos(i*Math.PI/8)*9*k,Math.sin(i*Math.PI/8)*9*k,1.2]);F.push({p:c,c:'#ffe48a',e:1,b:b+10});
 const m=[];for(let i=0;i<=8;i++){const a=Math.PI+i*Math.PI/8;m.push([Math.cos(a)*15*k,Math.sin(a)*15*k,1.4])}for(let i=8;i>=0;i--){const a=Math.PI+i*Math.PI/8;m.push([Math.cos(a)*14*k,Math.sin(a)*10*k+1*k,1.4])}for(let i=0;i<8;i++)F.push({p:[m[i],m[i+1],m[16-i],m[17-i]],c:'#f4f0ff',b:b+14});return F}
/* the light on marble, fixed to the world as on Redmesa's brick (rmSun): the sun stands south-west, whichever way you look. r: quarter turns */
function abSun(F,r){const [c,s]=[[1,0],[0,1],[-1,0],[0,-1]][r||0];for(const f of F){if(f.e)continue;const v=v3x(v3s(f.p[1],f.p[0]),v3s(f.p[2],f.p[0])),l=Math.hypot(v[0],v[1],v[2])||1,a=v[0]/l,z=v[2]/l,nx=c*a+s*z,nz=c*z-s*a,k=.72+.4*Math.max(0,-.4*nx+.6*v[1]/l+.62*nz)+.06*Math.max(0,nx),q=rgb3(f.c);f.c='rgb('+q.map(u=>Math.min(255,u*k|0)).join(',')+')';f.e=1}return F}
/* a roof with its ridge along z (turned pri3), the ends in marble */
function abRoof(x0,z0,x1,z1,y,h,c){const F=[],m=(x0+x1)/2,n=Math.max(1,Math.round((z1-z0)/50));for(let i=0;i<n;i++){const a=z0+(z1-z0)*i/n,b=z0+(z1-z0)*(i+1)/n,cc=i%2?c:shade(c,6);F.push({p:[[x0,y,a],[x0,y,b],[m,y+h,b],[m,y+h,a]],c:cc},{p:[[x1,y,b],[x1,y,a],[m,y+h,a],[m,y+h,b]],c:cc})}
 F.push({p:[[x0,y,z1],[x1,y,z1],[m,y+h,z1]],c:ABC.m[0]},{p:[[x1,y,z0],[x0,y,z0],[m,y+h,z0]],c:ABC.m[1]},...box3(m-1.6,y+h-1,z0-1,m+1.6,y+h+2,z1+1,ABC.g));return F}
const abBall=(x,y,z,k)=>[].concat(lat3(x,y,z,1.4*k,1*k,6*k,6,ABC.g),sph3(x,y+8*k,z,3*k,ABC.g,{n:8,m:5}),lat3(x,y+10*k,z,.9*k,0,7*k,5,'#ffe48a'));
/* a round tower with a blue cone */
function abTur3(h){const F=[],n=12;F.push(...lat3(0,0,0,24,22,8,n,ABC.d));for(let j=0;j<3;j++)F.push(...lat3(0,8+(h-8)*j/3,0,20-j*.5,19.5-j*.5,(h-8)/3,n,ABC.m[j]));F.push(...lat3(0,h-10,0,20.6,20.6,2.4,n,ABC.g),...lat3(0,h,0,21,24,5,n,ABC.m[0]),...lat3(0,h+5,0,25,0,34,n,ABC.r),...lat3(0,h+4,0,25.4,25.4,1.8,n,ABC.g),...abBall(0,h+37,0,.8));
 for(let i=0;i<4;i++)F.push(...abG({ry:i*Math.PI/2},abG({y:h*.45,z:19.6},abWin(6,16,i,2))));return F}
/* ---- the church from outside. Its box is 300 x 480; the middle of it is (0, 0) here, its doors at +z ---- */
const ABH=[300,480],ABD=56;
function abChurch3(){const F=[],a=(...L)=>{for(const l of L)for(const f of l)F.push(f)},[w,d]=ABH,X=w/2,Z=d/2;
 abWal(F,-X-5,-Z-5,X+5,Z+3,0,8,1,{c:ABC.d});
 /* the side aisles, their lean-to roofs, and the buttresses between their windows */
 abWal(F,-X,-Z,X,Z-60,8,58,2,{nt:1});abBand(F,-X,-Z,X,Z-60,54,4,ABC.g);
 for(const s of[-1,1])for(let i=0;i<8;i++){const z0=-Z-4+(d-56)*i/8,z1=-Z-4+(d-56)*(i+1)/8,p=[[s*(X+5),57,z0],[s*(X+5),57,z1],[s*86,80,z1],[s*86,80,z0]];F.push({p:s<0?p:p.reverse(),c:i%2?ABC.r:ABC.r2})}
 for(const s of[-1,1])for(let i=0;i<7;i++){const z=-Z+34+i*56;a(abG({x:s*X,y:14,z,ry:s*Math.PI/2},abWin(15,36,i,3)));const b=z+28;if(i<6)a(box3(s>0?X:-X-9,8,b-5,s>0?X+9:-X,50,b+5,ABC.m[2]),box3(s>0?X:-X-9.6,50,b-5.6,s>0?X+9.6:-X,53,b+5.6,ABC.g))}
 /* the nave above them */
 abWal(F,-86,-Z,86,Z-30,70,122,3,{nt:1});abBand(F,-86,-Z,86,Z-30,117,4,ABC.g);
 for(const s of[-1,1])for(let i=0;i<7;i++)a(abG({x:s*86,y:86,z:-Z+34+i*56,ry:s*Math.PI/2},abWin(11,26,i+1,3)));
 a(abRoof(-93,-Z-3,93,-Z+90,121,46,ABC.r),abRoof(-93,-Z+190,93,Z-26,121,46,ABC.r));
 /* the crossing: arms to both sides and the gold dome */
 abWal(F,-X-8,-Z+92,X+8,-Z+188,8,104,4,{nt:1});abBand(F,-X-8,-Z+92,X+8,-Z+188,99,4,ABC.g);a(abG({z:-Z+140,ry:Math.PI/2},abRoof(-54,-X-11,54,X+11,103,40,ABC.r)));
 for(const s of[-1,1])a(abG({x:s*(X+8),y:18,z:-Z+140,ry:s*Math.PI/2},abWin(34,66,1,5)));
 {const z=-Z+140,n=16;a(box3(-62,118,z-60,62,142,z+60,ABC.m[1]));a(lat3(0,142,z,57,57,5,n,ABC.g),lat3(0,147,z,53,53,30,n,ABC.m[0]),lat3(0,177,z,58,58,5,n,ABC.g));for(let i=0;i<n;i++){const t=(i+.5)*Math.PI*2/n;a(abG({x:Math.sin(t)*52.4,y:150,z:z+Math.cos(t)*52.4,ry:t},abWin(9,24,i,4)))}
  let r0=55;for(let j=0;j<7;j++){const r1=55*Math.cos((j+1)*Math.PI/2/7.6),y0=182+52*Math.sin(j*Math.PI/2/7.6),y1=182+52*Math.sin((j+1)*Math.PI/2/7.6);for(let i=0;i<n*2;i++){const t=i*Math.PI/n,u=(i+1)*Math.PI/n;F.push({p:[[Math.cos(u)*r0,y0,z+Math.sin(u)*r0],[Math.cos(t)*r0,y0,z+Math.sin(t)*r0],[Math.cos(t)*r1,y1,z+Math.sin(t)*r1],[Math.cos(u)*r1,y1,z+Math.sin(u)*r1]].reverse(),c:i%4===0?'#fff0b0':i%2?ABC.g:'#d4a830'})}r0=r1}
  a(lat3(0,232,z,12,11,14,10,ABC.m[0]),lat3(0,246,z,13,0,14,10,ABC.g),abBall(0,258,z,1.5))}
 /* the round end behind the altar */
 a(lat3(0,0,-Z,62,62,8,14,ABC.d),lat3(0,8,-Z,58,58,72,14,ABC.m[1]),lat3(0,76,-Z,59.4,59.4,4,14,ABC.g),lat3(0,80,-Z,62,0,34,14,ABC.r));for(let i=0;i<5;i++){const t=Math.PI/2+(i+1)*Math.PI/6;a(abG({x:Math.cos(t+Math.PI/2)*-57,y:20,z:-Z-Math.sin(i*Math.PI/6+Math.PI/6)*57,ry:Math.PI/2+(i+1)*Math.PI/6},abWin(13,46,i,4)))}
 /* the front: two bell towers, the gable between them with the rose window, and the doors */
 abWal(F,-86,Z-40,86,Z,8,126,5,{nt:1});a(abRoof(-90,Z-40,90,Z+1,126,48,ABC.r));a(abG({y:104,z:Z},abRose(27,8)));abBand(F,-86,Z-40,86,Z,68,3,ABC.g);
 for(const s of[-1,1]){const x=s*118;abWal(F,x-34,Z-64,x+34,Z+4,0,196,6+s);for(const [y,h] of[[56,3],[118,4],[190,6]])abBand(F,x-34,Z-64,x+34,Z+4,y,h,ABC.g,2);
  a(abG({x,y:18,z:Z+4},abWin(16,34,1+s,6)),abG({x,y:70,z:Z+4},abWin(16,42,2+s,6)),abG({x:x+s*34,y:70,z:Z-30,ry:s*Math.PI/2},abWin(16,42,s+1,6)));
  for(let k=0;k<4;k++){const t=k*Math.PI/2,ox=Math.sin(t)*34,oz=Math.cos(t)*34;for(const e of[-13,13]){const g=[[-7,0,.5],[7,0,.5],[7,32,.5],[0,42,.5],[-7,32,.5]];a(abG({x:x+ox,y:132,z:Z-30+oz,ry:t},abG({x:e},[{p:g,c:'#2a3450',b:8}])))}}
  a(abG({x,z:Z-30,ry:Math.PI/4},lat3(0,196,0,52,0,72,4,ABC.r),lat3(0,195,0,53,53,2.6,4,ABC.g)),abBall(x,264,Z-30,1.5));for(const u of[-29,29])for(const v of[-29,29])a(lat3(x+u,196,Z-30+v,4.5,3.6,10,6,ABC.m[2]),lat3(x+u,206,Z-30+v,4.8,0,14,6,ABC.g))}
 {const g=[],n=8,R=30;for(const [m,z,c,b] of[[1.32,.6,ABC.g,6],[1.14,1.2,ABC.m[2],12],[1,1.8,'#7a4a24',18]]){const p=[[-R*m,8,Z+z],[R*m,8,Z+z],[R*m,40,Z+z]];for(let i=1;i<n;i++){const t=i*Math.PI/n;p.push([Math.cos(t)*R*m,40+Math.sin(t)*22*m,Z+z])}p.push([-R*m,40,Z+z]);g.push({p,c,b})}a(g);
  for(const s of[-1,1]){a([{p:[[s<0?-27:2,9,Z+2.4],[s<0?-2:27,9,Z+2.4],[s<0?-2:27,44,Z+2.4],[s<0?-27:2,44,Z+2.4]],c:'#8a5830',b:24}]);for(const y of[16,30])a(box3(s<0?-26:4,y,Z+2.4,s<0?-4:26,y+2,Z+3.2,ABC.g).map(f=>(f.b=28,f)));a(sph3(s*5,26,Z+4,1.8,ABC.g,{n:6,m:4}).map(f=>(f.b=30,f)))}
  a(abG({y:51,z:Z+2.4},abSign(.42,26)))}
 a(box3(-52,0,Z+3,52,6,Z+12,ABC.m[2]),box3(-58,0,Z+12,58,3,Z+21,ABC.m[0]));return abSun(F)}
/* ---- the church from inside: its walls as pieces for ibWalls (3d/buildings.js) ---- */
function abWalls(b){const L=[],[w,d]=ABH,X=w/2,Z=d/2,T=b.T,H_=b.h,D=ABD/2,bx=(s,x0,y0,z0,x1,y1,z1,c,m,e)=>L.push({s,b:[x0,y0,z0,x1,y1,z1],c,m,e}),pt=(s,a,f,m)=>L.push({s,a,f,m:m||'i'}),M=ABC.m[0],G_=ABC.g;
 bx('n',-X,0,-Z,X,H_,-Z+T,M);bx('w',-X,0,-Z+T,-X+T,H_,Z-T,M);bx('e',X-T,0,-Z+T,X,H_,Z-T,M);bx('s',-X,0,Z-T,-D,H_,Z,M);bx('s',D,0,Z-T,X,H_,Z,M);bx('s',-D,54,Z-T,D,H_,Z,M);
 for(const [y,h,t,c] of[[0,8,2,ABC.d],[8,1.6,2.4,G_],[74,2.4,2,G_],[H_-7,7,3,ABC.m[2]],[H_-9,2,3.4,G_]]){bx('n',-X+T,y,-Z+T,X-T,y+h,-Z+T+t,c,'i');bx('w',-X+T,y,-Z+T,-X+T+t,y+h,Z-T,c,'i');bx('e',X-T-t,y,-Z+T,X-T,y+h,Z-T,c,'i');
  if(y>54)bx('s',-X+T,y,Z-T-t,X-T,y+h,Z-T,c,'i');else{bx('s',-X+T,y,Z-T-t,-D-4,y+h,Z-T,c,'i');bx('s',D+4,y,Z-T-t,X-T,y+h,Z-T,c,'i')}}
 for(const [x0,z0,x1,z1] of[[-X,-Z,X,-Z+T],[-X,-Z+T,-X+T,Z-T],[X-T,-Z+T,X,Z-T],[-X,Z-T,-D,Z],[D,Z-T,X,Z]])bx(z0===-Z&&z1===-Z+T?'n':z0===Z-T?'s':x0<0?'w':'e',x0-.4,IBLOW,z0-.4,x1+.4,IBLOW+2,z1+.4,G_,'L');
 /* the doors stand open, folded back against the wall inside */
 for(const s of[-1,1]){bx('s',s<0?-D-4:D,0,Z-T-.8,s<0?-D:D+4,58,Z+1.2,G_,'f');bx('s',s<0?-D-29:D+4,0,Z-T-2.6,s<0?-D-4:D+29,50,Z-T-.6,'#8a5830','i')}bx('s',-D-4,54,Z-T-.8,D+4,58,Z+1.2,G_,'f');
 /* the windows down both sides, and two either side of the altar */
 for(let i=0;i<7;i++){const z=-Z+34+i*56;pt('w',z,abG({x:-X+T,y:20,z,ry:Math.PI/2},abWin(22,48,i,2)));pt('e',z,abG({x:X-T,y:20,z,ry:-Math.PI/2},abWin(22,48,i+1,2)))}
 for(const s of[-1,1]){pt('n',s*70,abG({x:s*70,y:18,z:-Z+T},abWin(24,50,1,2)));pt('n',s*114,abG({x:s*114,y:18,z:-Z+T},abWin(24,50,0,2)));
  /* blue hangings with the sign on them */
  pt('n',s*44,[].concat(box3(s*44-8,14,-Z+T,s*44+8,70,-Z+T+1,'#2e4a86'),box3(s*44-8,14,-Z+T+1,s*44+8,17,-Z+T+1.6,G_),box3(s*44-8,67,-Z+T+1,s*44+8,70,-Z+T+1.6,G_),abG({x:s*44,y:46,z:-Z+T+1},abSign(.34,8))))}
 /* the great sun over the altar */
 pt('n',0,[].concat(box3(-32,8,-Z+T,32,100,-Z+T+1.4,ABC.m[2]),box3(-34,8,-Z+T,-31,100,-Z+T+2.4,G_),box3(31,8,-Z+T,34,100,-Z+T+2.4,G_),abG({y:72,z:-Z+T+1.6},abSign(1.25,10))));
 pt('s',0,abG({y:80,z:Z-T,ry:Math.PI},abRose(20,4)));return L}
/* the floor: marble squares, a blue carpet up the middle, a gold sun under the dome, the raised end by the altar, and light through the glass */
function abFloor(b){const [w,d]=ABH,c=document.createElement('canvas');c.width=w;c.height=d;const g=c.getContext('2d'),px=(x,y,ww,hh,col)=>{g.fillStyle=col;g.fillRect(x,y,ww,hh)},m=w/2;
 for(let y=0;y<d;y+=20)for(let x=0;x<w;x+=20){const k=(x/20+y/20)%2;px(x,y,20,20,k?'#efeade':'#c6ccd4');px(x,y,20,1,'rgba(255,255,255,.5)');px(x,y+19,20,1,'rgba(60,60,80,.18)');px(x+19,y,1,20,'rgba(60,60,80,.14)');if(ART.hash(x,y,617)<.3)px(x+4+ART.hash(x,y,618)*8,y+5,6,1,'rgba(120,120,140,.25)')}
 px(18,8,w-36,106,'#f8f5ee');px(18,110,w-36,4,ABC.g);px(24,104,w-48,2,'#d8d0c0');
 px(m-24,60,48,d-60,ABC.g);px(m-22,60,44,d-60,'#2e4a86');for(let y=66;y<d;y+=14){px(m-18,y,2,7,'#5a78b8');px(m+16,y,2,7,'#5a78b8')}
 g.save();g.translate(m,160);g.fillStyle='#f8f5ee';g.beginPath();g.arc(0,0,46,0,7);g.fill();g.lineWidth=3;g.strokeStyle=ABC.g;g.beginPath();g.arc(0,0,44,0,7);g.stroke();g.fillStyle=ABC.g;g.beginPath();for(let i=0;i<32;i++){const r=i%2?16:i%4?30:40,t=i*Math.PI/16;g.lineTo(Math.cos(t)*r,Math.sin(t)*r)}g.fill();g.fillStyle='#fff0b0';g.beginPath();g.arc(0,0,13,0,7);g.fill();g.restore();
 for(let i=0;i<7;i++)for(const s of[0,1]){const y=22+i*56,C=ABGL[(i+s)%3];for(let k=0;k<4;k++){g.globalAlpha=.2;px(s?w-34-k*12:22+k*12,y+k*3,12,26,C[k])}}g.globalAlpha=1;return c}
IBS.ch={wall:ABC.m[0],beam:ABC.g,door:'#8a5830',frame:ABC.g,base:ABC.d,trim:ABC.g,roof:ABC.r,pl:ABC.m,rug:['#2e4a86',ABC.g]};
/* its furniture: pillars, pews, the altar and its statue, candle stands, a lectern, the font */
const ABPL=[-190,-78,34,146],ABPW=[10,46,82,118,154,190]; /* down the church, from its middle */
const abCnd=(x,y,z,h)=>[].concat(lat3(x,y,z,1.1,1.1,h||6,6,'#fff8e8'),lat3(x,y+(h||6),z,.9,0,3.4,5,'#ffb040',{e:1}));
Object.assign(IBM,{
 abPil:()=>[].concat(box3(-9,0,-9,9,5,9,ABC.d),lat3(0,5,0,7.4,7.4,2,10,ABC.g),lat3(0,7,0,6.2,5.6,38,10,ABC.m[0]),lat3(0,45,0,5.6,5.2,36,10,ABC.m[2]),lat3(0,81,0,5.6,8.6,6,10,ABC.g),box3(-9,87,-9,9,91,9,ABC.m[0])),
 abPew:()=>[].concat(box3(-23,0,-5,-20.5,17,6,'#6a4424'),box3(20.5,0,-5,23,17,6,'#6a4424'),box3(-21,7,-5,21,9,4,'#9a6a3c'),box3(-21,9,4,21,18,5.6,'#8a5a30'),box3(-23.4,17,3.4,23.4,19,6.4,ABC.g2)),
 abAlt:()=>{const F=[].concat(box3(-38,0,-13,38,3,15,ABC.d),box3(-32,3,-9,32,19,9,ABC.m[0]),box3(-35,19,-11,35,22,11,ABC.m[2]),box3(-35.6,21,-11.6,35.6,22.6,11.6,ABC.g),box3(-10,22.6,-11.8,10,22.9,11.8,'#2e4a86'),box3(-10,8,11.8,10,22.6,12.2,'#2e4a86'),abG({y:14,z:12.4},abSign(.3,20)));
  for(const x of[-28,-21,21,28])F.push(...lat3(x,22.6,0,2,1.4,4,6,ABC.g),...abCnd(x,26.6,0,8));F.push(...lat3(0,22.6,0,4,2,2,8,ABC.g),...lat3(0,24.6,0,1.4,5.4,6,10,ABC.g),...lat3(0,30.4,0,4.6,0,9,7,'#fff0b0',{e:1}));return F},
 abSta:()=>[].concat(box3(-13,0,-7,13,12,7,ABC.m[1]),box3(-14,12,-8,14,14,8,ABC.g),lat3(0,14,0,8.6,4.6,24,10,ABC.m[2]),lat3(0,38,0,5,5.6,9,10,ABC.m[0]),sph3(0,51,0,4.6,ABC.m[2],{n:10,m:6}),...[-1,1].map(s=>[].concat(abG({x:s*3,y:42,z:-3,rz:-s*.5},box3(s<0?-22:0,-4,-1,s<0?0:22,13,1,ABC.m[0]),box3(s<0?-20:3,-12,-1,s<0?-3:20,-4,1,ABC.m[1])),abG({x:s*5,y:44,z:2,rz:-s*.9},box3(-1.6,-1.6,-1.6,1.6,14,1.6,ABC.m[2])))).flat(),lat3(0,57,0,6.4,6.4,.9,14,ABC.g,{e:1}),sph3(0,62,2,3.4,'#fff0b0',{e:1,n:8,m:5})),
 abCan:()=>{const F=[].concat(lat3(0,0,0,6,3,2.4,8,ABC.g2),lat3(0,2.4,0,1.1,1.1,22,6,ABC.g),box3(-10,24,-1,10,25.4,1,ABC.g));for(const x of[-9,-4.5,0,4.5,9])F.push(...lat3(x,25.4,0,1.6,1.6,1,6,ABC.g),...abCnd(x,26.4,0,5+(x?0:3)));return F},
 abLec:()=>[].concat(lat3(0,0,0,7,3,3,8,ABC.m[0]),lat3(0,3,0,2.2,2.2,17,8,ABC.g),abG({y:21,rx:.45},box3(-8,-1,-6,8,1,6,'#7a4a24'),box3(-6.6,1,-5,-.2,2,5,'#f8f4e8'),box3(.2,1,-5,6.6,2,5,'#f8f4e8'))),
 abFon:()=>[].concat(lat3(0,0,0,11,9,3,8,ABC.d),lat3(0,3,0,4,3.4,11,8,ABC.m[0]),lat3(0,14,0,5,12,6,8,ABC.m[2]),lat3(0,20,0,12.4,12.4,1.4,8,ABC.g),lat3(0,20.6,0,10.4,10.4,1,8,'#7ad0f0',{e:1})),
 abVot:()=>{const F=[].concat(box3(-15,0,-6,15,12,-1,'#6a4424'),box3(-15,0,-1,15,8,4,'#7a5230'),box3(-15.6,12,-6.4,15.6,13,-1,ABC.g),box3(-15.6,8,-1,15.6,9,4.4,ABC.g));for(let i=0;i<6;i++){F.push(...abCnd(-12.5+i*5,13,-3.6,3+(i*7%4)));F.push(...abCnd(-10+i*4.2,9,1.6,2.4+(i*5%3)))}return F}});
for(const k of['abPil','abAlt','abSta','abLec','abFon']){const f=IBM[k];IBM[k]=()=>abSun(f())} /* marble stays white from every side */
{const [w,d]=ABH,cx=AB.x,cy=AB.y-200,x0=cx-w/2,y0=cy-d/2,S=[[x0,y0,cx+w/2,y0+30],[cx-38,y0+30,cx+38,y0+62]],P_=IBP.ch=[['abSta',cx,y0+22],['abAlt',cx,y0+46]],s=(x,y,a,b)=>S.push([x-a,y-b,x+a,y+b]);
 for(const y of ABPL)for(const q of[-86,86]){P_.push(['abPil',cx+q,cy+y]);s(cx+q,cy+y,8,8)}
 for(const y of ABPW)for(const q of[-51,51]){P_.push(['abPew',cx+q,cy+y]);s(cx+q,cy+y,24,8)}
 for(const q of[-1,1]){P_.push(['abCan',cx+q*62,y0+52],['abLec',cx+q*58,y0+96],['abVot',cx+q*118,cy-106],['abCan',cx+q*118,cy+62],['abCan',cx+q*118,cy+174]);s(cx+q*62,y0+52,10,5);s(cx+q*58,y0+96,8,7);s(cx+q*118,cy-106,16,8);s(cx+q*118,cy+62,10,5);s(cx+q*118,cy+174,10,5)}
 P_.push(['abFon',cx-118,cy+118]);s(cx-118,cy+118,12,10);
 IBL.ch=[[cx,y0+40,34],[cx-62,y0+52,28],[cx+62,y0+52,28],[cx,y0+130,40],[cx-118,cy-100,16],[cx+118,cy-100,16],[cx-118,cy+62,26],[cx+118,cy+62,26],[cx,cy+40,50],[cx,cy+150,50],[cx-118,cy+174,26],[cx+118,cy+174,26]];
 const b={id:'ch',z:0,x0,y0,x1:cx+w/2,y1:cy+d/2,dx:cx,dw:ABD,h:104,T:8,lab:'THE GRAND CHURCH',lh:58,so:S,A:{walls:abWalls,closed:abChurch3,floor:abFloor},blk:[x0-12,y0-62,cx+w/2+12,cy+d/2+6]};IB.push(b);IBI.ch=b}
/* ---- the convent's buildings and gardens ---- */
/* a long house, L wide and D deep, its door at +z: the nuns' dormitory, the dining hall, the infirmary, the guest house. s: the badge over its door */
function abHouse3(L,D,s){const F=[],a=(...Q)=>{for(const l of Q)for(const f of l)F.push(f)},X=L/2,Z=D/2;abWal(F,-X-3,-Z-3,X+3,Z+3,0,5,1,{c:ABC.d});abWal(F,-X,-Z,X,Z,5,44,L,{nt:1});abBand(F,-X,-Z,X,Z,40,3,ABC.g);a(abG({ry:Math.PI/2},abRoof(-Z-8,-X-6,Z+8,X+6,43,34,ABC.r)));
 const n=Math.floor((X-20)/26);for(const q of[-1,1])for(let i=0;i<n;i++){const x=q*(30+i*26);a(abG({x,y:13,z:Z},abWin(11,23,i+(q>0?1:0),3)));a(abG({x,y:13,z:-Z,ry:Math.PI},abWin(11,23,i,3)))}for(const q of[-1,1])a(abG({x:q*X,y:13,ry:q*Math.PI/2},abWin(12,26,1,3)));
 a([[13,.6,ABC.g,6],[11,1.2,'#7a4a24',12]].map(([r,z,c,b])=>{const p=[[-r,4,Z+z],[r,4,Z+z],[r,24,Z+z]];for(let i=1;i<6;i++)p.push([Math.cos(i*Math.PI/6)*r,24+Math.sin(i*Math.PI/6)*r*.8,Z+z]);p.push([-r,24,Z+z]);return {p,c,b}}));
 a(box3(-15,0,Z+3,15,3,Z+11,ABC.m[2]));if(s==='moon')a(abG({y:50,z:Z+9},abSign(.5,10)));if(s==='heal')a(box3(-5,46,Z+8,5,58,Z+9,ABC.m[2]),abG({y:52,z:Z+9.4},lat3(0,-4,0,2.4,3.4,6,8,'#c84a6a'),lat3(0,2,0,1,1,3,6,ABC.g)).map(f=>(f.b=10,f)));
 a(lat3(0,74,0,9,8,14,8,ABC.m[0]),lat3(0,88,0,10,0,16,8,ABC.g),abBall(0,102,0,.7));return F}
const ABM={
 abgate:()=>{const F=[];for(const x of[-64,64])F.push(...abG({x},abTur3(82)));F.push(...box3(-46,46,-10,46,62,10,ABC.m[0]),...box3(-47,60,-11,47,63,11,ABC.g),...box3(-47,45,-11,47,47,11,ABC.g),...abG({y:54,z:10.2},abSign(.36,10)),...abG({y:54,z:-10.2,ry:Math.PI},abSign(.36,10)));
  for(const x of[-41,41])F.push(...box3(x-4,0,-9,x+4,46,9,ABC.m[2]));for(const x of[-30,-10,10,30])F.push(...box3(x-6,63,-7,x+6,68,7,ABC.m[1]));return F},
 abwall:()=>{const F=[];abWal(F,-24,-6,24,6,0,30,3,{nt:1});F.push(...box3(-24,30,-8,24,34,8,ABC.m[2]),...box3(-24,28.6,-7.4,24,30,7.4,ABC.g),...lat3(0,34,0,3.4,2.4,6,6,ABC.m[0]),...sph3(0,43,0,3,ABC.g,{n:7,m:5}));return F},
 abtur:()=>abTur3(74),
 /* the cloister: a stretch of it 44 long, two columns on a low wall and the beam over them */
 abclo:()=>{const F=[].concat(box3(-22,0,-5,22,10,5,ABC.m[1]),box3(-22,10,-6,22,12,6,ABC.d),box3(-22,38,-5,22,45,5,ABC.m[0]),box3(-22,45,-6.4,22,47,6.4,ABC.g),box3(-22,47,-8,22,50,8,ABC.r));for(const x of[-11,11])F.push(...lat3(x,12,0,3.4,2.8,20,8,ABC.m[2]),...lat3(x,32,0,3,5,6,8,ABC.g));return F},
 abfnt:()=>{const F=[];for(let i=0;i<10;i++)F.push(...abG({ry:i*Math.PI/5},box3(-11,0,29,11,11,34,ABC.m[i%4]),box3(-11.6,11,28,11.6,13,35,ABC.g)));F.push(...lat3(0,7,0,29,29,.8,16,'#6ac8ec',{e:1}),...lat3(0,8,0,6,4,18,10,ABC.m[0]),...lat3(0,26,0,4,17,5,14,ABC.m[2]),...lat3(0,31,0,17.4,17.4,1.4,14,ABC.g),...lat3(0,31.4,0,15,15,1.2,14,'#9ae0f8',{e:1}),...abG({y:30,k:.72},IBM.abSta().filter((f,i)=>i>11)));return F},
 abang:()=>[].concat(box3(-9,0,-9,9,4,9,ABC.d),abG({y:4,k:.8},IBM.abSta())),
 ablmp:()=>[].concat(lat3(0,0,0,5,3.4,4,8,ABC.d),lat3(0,4,0,1.6,1.3,30,8,ABC.m[2]),lat3(0,34,0,2,4.4,3,6,ABC.g),lat3(0,37,0,3.8,4.6,9,6,'#fff0b0',{e:1}),lat3(0,46,0,5.4,0,6,6,ABC.g)),
 abcyp:()=>[].concat(lat3(0,0,0,2.6,2.2,12,6,'#5a4028'),lat3(0,9,0,8,10,16,8,'#2f5a3a'),lat3(0,25,0,10,7.6,26,8,'#35653f'),lat3(0,51,0,7.6,0,30,8,'#3c7048')),
 abapl:()=>{const F=[].concat(lat3(0,0,0,4.4,3,24,7,'#6a4a2e'),sph3(0,40,0,20,'#4f8a3a',{n:9,m:6,sy:.8}),sph3(-13,34,5,12,'#5a9644',{n:8,m:5}),sph3(13,35,-4,12,'#478034',{n:8,m:5}));for(let i=0;i<9;i++){const t=i*2.4;F.push(...sph3(Math.cos(t)*18,34+(i*5)%14,Math.sin(t)*17,2.4,'#d8382c',{n:6,m:4}))}return F},
 abbls:()=>{const F=[].concat(lat3(0,0,0,9,8,6,10,ABC.m[0]),lat3(0,6,0,5,3.6,26,7,'#7a5a44'),sph3(0,48,0,25,'#f4d8e4',{n:10,m:6,sy:.72}),sph3(-17,42,6,14,'#fbe8f0',{n:8,m:5}),sph3(17,43,-6,14,'#ecc4d8',{n:8,m:5}),sph3(3,58,8,12,'#fff4f8',{n:8,m:5}));return F}, /* the white blossom tree in the middle of the cloister */
 abbch:()=>[].concat(box3(-17,0,-4,-12,8,4,ABC.d),box3(12,0,-4,17,8,4,ABC.d),box3(-20,8,-5,20,11,5,ABC.m[2])),
 abhiv:()=>[].concat(box3(-9,0,-8,9,8,8,'#7a5230'),lat3(0,8,0,8.6,8.8,5,10,'#e0b45a'),lat3(0,13,0,8.8,7.4,5,10,'#d4a44a'),lat3(0,18,0,7.4,4.4,5,10,'#e0b45a'),lat3(0,23,0,4.4,0,3,10,'#d4a44a'),box3(-2,9,8,2,12,9.4,'#2a1a10')),
 abrot:()=>{const F=[].concat(lat3(0,0,0,46,46,4,16,ABC.d),lat3(0,4,0,42,42,3,16,ABC.m[2]),lat3(0,48,0,44,44,7,16,ABC.m[0]),lat3(0,55,0,45,45,2,16,ABC.g));for(let i=0;i<8;i++){const t=i*Math.PI/4+Math.PI/8,x=Math.cos(t)*36,z=Math.sin(t)*36;F.push(...lat3(x,7,z,3.6,3,41,8,ABC.m[2]))}
  let r0=42;for(let j=0;j<5;j++){const r1=42*Math.cos((j+1)*Math.PI/2/5.2),y0=57+30*Math.sin(j*Math.PI/2/5.2),y1=57+30*Math.sin((j+1)*Math.PI/2/5.2);F.push(...lat3(0,y0,0,r0,r1,y1-y0,16,j%2?ABC.g:'#d4a830'));r0=r1}F.push(...abBall(0,86,0,1));return F}};
for(let i=0;i<3;i++)ABM['abgrv'+i]=()=>[].concat(box3(-8,0,-3,8,3,3,ABC.d),i===0?box3(-6,3,-2,6,16,2,ABC.m[1]):i===1?[].concat(box3(-5,3,-2,5,13,2,ABC.m[0]),abG({y:13,rx:Math.PI/2},lat3(0,-2,0,5,5,4,10,ABC.m[0]))):lat3(0,3,0,4,2.4,17,4,ABC.m[2]),i===2?sph3(0,21,0,2,ABC.g,{n:6,m:4}):abG({y:10,z:2},abSign(.2,6)),...[-4,0,4].map(x=>sph3(x,3,5,1.6,['#e8e8f8','#e8c0d8','#c0d0f8'][(x+4)/4],{n:5,m:3})));
/* a garden bed 80 x 26 edged in marble. k: what grows */
['rose','lav','cab','herb'].forEach((k,n)=>{ABM['abbed'+n]=()=>{const F=[].concat(box3(-40,0,-13,40,6,13,ABC.d),box3(-37,6,-10,37,7,10,'#5a3e26'));for(let i=0;i<7;i++)for(const z of[-5,5]){const x=-32+i*10.6,h=ART.hash(i,z+n,619);
  if(k==='rose')F.push(...sph3(x,11,z,4.4,'#3f7a34',{n:7,m:4}),...sph3(x-1.5,14,z+2,2,['#e8f0ff','#f0a8b8','#d84a5a'][i%3],{n:6,m:4}),...sph3(x+2,13,z-1,1.8,'#ffffff',{n:6,m:4}));
  if(k==='lav')F.push(...lat3(x,7,z,3.6,4.6,5,7,'#6a8a5a'),...lat3(x,12,z,4,1.4,6+h*3,7,'#9a7ad8'));if(k==='cab')F.push(...sph3(x,10,z,4.4,i%3?'#7ab05a':'#a06ab0',{n:8,m:5,sy:.75}));
  if(k==='herb')F.push(...lat3(x,7,z,1.2,3.6,6+h*5,6,['#4a8a3a','#7aa84a','#3a7a5a'][i%3]))}return F}});
/* ---- laying it out ---- (called once by settlements.js; put, solid and near are its own) */
function abTown(S,put,solid,near){const X=AB.x,Y=AB.y,sol=(a,b,c,d)=>solid(S,X+a,Y+b,X+c,Y+d),add=(m,x,y,o)=>put(S,'ab',X+x,Y+y,Object.assign({ab:m},o||{}));
 S.x=X;S.y=Y;S.r=700;S.pl=200;S.ab=1;
 /* the wall, its corner turrets and the two gates */
 const [x0,y0,x1,y1]=ABW,wl=(a,b,c,d,v,gap)=>{const L=v?d-b:c-a,n=Math.round(L/48);for(let i=0;i<n;i++){const t=(i+.5)*L/n+(v?b:a);if(gap!=null&&Math.abs(t-gap)<78)continue;add('abwall',v?a:t,v?t:b,{r:v?1:0,ow:.6})}
  if(gap==null)v?sol(a-8,b,a+8,d):sol(a,b-8,c,b+8);else if(v){sol(a-8,b,a+8,gap-42);sol(a-8,gap+42,a+8,d)}else{sol(a,b-8,gap-42,b+8);sol(gap+42,b-8,c,b+8)}};
 wl(x0,y1,x1,y1,0,0);wl(x0,y0,x1,y0,0);wl(x0,y0,x0,y1,1,ABG);wl(x1,y0,x1,y1,1);
 for(const [x,y] of[[x0,y0],[x1,y0],[x0,y1],[x1,y1],[-280,y1],[280,y1],[x0,160],[x1,-40]]){sol(x-22,y-22,x+22,y+22);add('abtur',x,y,{sh:24})}
 for(const [x,y,v] of[[0,y1,0],[x0,ABG,3]]){for(const s of[-64,64])sol((v?x:x+s)-22,(v?y+s:y)-22,(v?x:x+s)+22,(v?y+s:y)+22);add('abgate',x,y,{r:v,lab:v?0:ABN.toUpperCase(),lh:112,lt:2})}
 /* the long houses: [name, x, y, length, depth, r, badge] */
 for(const [n,x,y,L,D,r,s] of[["NUNS' QUARTERS",-370,-510,250,80,0,'moon'],['DINING HALL',-490,-20,200,80,1,''],['INFIRMARY',380,-510,220,80,0,'heal'],['GUEST HOUSE',470,300,170,80,3,'']]){const w=r%2?D:L,d=r%2?L:D;sol(x-w/2-3,y-d/2-3,x+w/2+3,y+d/2+3);add('abh:'+L+':'+D+':'+s,x,y,{r,hw:L/2+6,hd:D/2+8,hh:78,w,d,H:[L,D,s],lab:n,lh:88,ly:y+d/2,lt:1})}
 /* the cloister west of the church, open in the middle of each side, round its garden */
 const CX=-330,CY=-265,CR=132;for(let i=0;i<6;i++){const t=-CR+22+i*44;if(i===2||i===3){continue}for(const s of[-1,1]){add('abclo',CX+t,CY+s*CR,{hw:22,hd:6,hh:50});add('abclo',CX+s*CR,CY+t,{r:1,hw:22,hd:6,hh:50})}}
 for(const s of[-1,1])for(const [a,b] of[[-CR,-44],[44,CR]]){sol(CX+a,CY+s*CR-6,CX+b,CY+s*CR+6);sol(CX+s*CR-6,CY+a,CX+s*CR+6,CY+b)}
 sol(CX-10,CY-10,CX+10,CY+10);add('abbls',CX,CY,{hw:26,hd:20,hh:66,sh:24});for(const [i,x,y] of[[0,-66,-66],[1,66,-66],[1,-66,66],[0,66,66]]){sol(CX+x-40,CY+y-13,CX+x+40,CY+y+13);add('abbed'+i,CX+x,CY+y)}
 /* the avenue: the fountain, angels, cypresses and lamps */
 sol(-34,250-34,34,250+34);add('abfnt',0,250,{sh:34});for(const s of[-1,1]){for(const y of[110,400]){sol(s*82-9,y-9,s*82+9,y+9);add('abang',s*82,y,{sh:11})}for(const y of[70,155,345,455]){sol(s*92-5,y-5,s*92+5,y+5);add('abcyp',s*92,y,{sh:10})}for(const y of[130,370,480]){sol(s*66-4,y-4,s*66+4,y+4);add('ablmp',s*66,y,{lt:3})}
  sol(s*150-20,250-6,s*150+20,250+6);}
 for(const s of[-1,1])add('abbch',s*150,250,{});
 /* the kitchen garden and the beehives (south-west), the orchard (east), the resting place (south-east of the church) */
 for(let j=0;j<3;j++)for(let i=0;i<2;i++){const x=-330+i*110,y=320+j*58;sol(x-40,y-13,x+40,y+13);add('abbed'+(j===1?2:i?3:2-j),x,y)}for(let i=0;i<4;i++){const x=-490+i*34;sol(x-9,470-8,x+9,470+8);add('abhiv',x,470,{sh:9})}
 for(const [x,y] of[[250,-360],[340,-380],[430,-350],[510,-370],[260,-270],[350,-285],[440,-260],[520,-275],[270,-180],[360,-195],[450,-170]]){sol(x-7,y-7,x+7,y+7);add('abapl',x,y,{sh:18,hw:22,hd:16,hh:54})}
 for(let j=0;j<3;j++)for(let i=0;i<5;i++){const x=250+i*52,y=0+j*58;sol(x-8,y-5,x+8,y+5);add('abgrv'+(i*2+j)%3,x,y)}
 for(const [x,y] of[[-210,-430],[210,-430],[-190,60],[190,60],[-460,-420],[540,180],[-210,470],[210,-60],[-470,180]]){sol(x-4,y-4,x+4,y+4);add('ablmp',x,y,{lt:3})}
 /* outside the west gate: a path to the shore and a round temple looking over the lake */
 for(let i=0;i<8;i++){const t=i*Math.PI/4+Math.PI/8,x=-680+[.924,.383,-.383,-.924,-.924,-.383,.383,.924][i]*36,y=ABG+[.383,.924,.924,.383,-.383,-.924,-.924,-.383][i]*36;sol(x-4,y-4,x+4,y+4)}add('abrot',-680,ABG,{hw:46,hd:46,hh:90,fl:1});
 /* the teleport pad inside the gate, the carriage outside it, and the road */
 const id=stlHash(ABN).toString(36);put(S,'pad',X+215,Y+390,{lit:[0,10,120,'190,140,255']});S.padT={id:'st'+id,n:ABN,z:0,x:X+215,y:Y+390-44,lv:25,pad:1};
 sol(130-16,640-30,130+16,640+30);put(S,'cart',X+130,Y+640,{r:0});VSTOP.push({id:'c'+id,n:ABN,kind:'cart',wx:X+166,wy:Y+640,c:'humans'});
 const rd=near(X,Y+700,6000),L=[[X,Y+470],[X,Y+600],[X,Y+760]].concat(rd?[[X+(rd[0]-X)*.35+90,Y+760+(rd[1]-Y-760)*.3],[X+(rd[0]-X)*.7-70,Y+760+(rd[1]-Y-760)*.68],[rd[0],rd[1]]]:[]);
 WROADS.push({L,x0:Math.min(...L.map(q=>q[0]))-40,x1:Math.max(...L.map(q=>q[0]))+40,y0:Math.min(...L.map(q=>q[1]))-40,y1:Math.max(...L.map(q=>q[1]))+40});S.spur=L;S.gates=[[X,Y+y1],[X+x0,Y+ABG]]}
/* ---- the ground: marble paths with gold lines, lawns mown in stripes, dark earth in the gardens ---- */
const ABPT=[[-46,40,46,600],[-520,-172,-150,-120],[-560,-232,-478,-172],[-700,-226,-540,-174],[150,-110,500,-70],[-440,225,440,275],[-440,-115,-400,275],[-180,40,180,72],[395,-460,425,-70],[-385,-470,-355,-400],[-215,-440,-160,72],[160,-440,215,72],[190,275,240,400]]; /* [x0, y0, x1, y1] */
const ABPV=['#e6e0d2','#dcd5c5','#efeadf','#d6cfc0'];
function abGround(x,y,r){const a=x-AB.x,b=y-AB.y,pt=Math.min(...ABPT.map(([u,v,w,h])=>Math.max(u-a,a-w,v-b,b-h))),f=Math.sqrt(a*a+(b-250)*(b-250)),cx=Math.abs(a+330),cy=Math.abs(b+265),cl_=Math.max(cx,cy),rt=Math.sqrt((a+680)*(a+680)+(b-ABG)*(b-ABG));
 const pave=pt<0||f<122||cl_<168&&cl_>104||rt<54||Math.abs(a)<176&&b>-520&&b<72;let c;
 if(pave){GKD=GD.flag;{const v=Math.floor(b/16),u=Math.floor((a+(v&1)*12)/24);c=C3(b-v*16<2?'#bfb7a6':ABPV[Math.floor(ART.hash(u,v,621)*4)])}}
 else if(!abIn(x,y,-6))return null;
 else if(a>-385&&a<-165&&b>296&&b<456){GKD=GD.dirt;c=C3(r<.5?'#7a5a3c':'#6e5034')}
 else{GKD=GD.grass;c=C3((Math.floor((a+b*.25)/40)&1)?(r<.2?'#6aa04a':'#64984a'):(r<.2?'#72aa50':'#6ca24e'))}
 const sh=hlSh(x,y);return [cl(c[0]*sh|0,0,255),cl(c[1]*sh|0,0,255),cl(c[2]*sh|0,0,255)]}
/* the fine lines over it, drawn once at full size: gold edges to the paths and the sun round the fountain */
let ABLN=null;
function abLines(){if(!ABLN){const X0=-720,Y0=-620,c=ABLN=document.createElement('canvas');c.width=1300;c.height=1230;const g=c.getContext('2d');g.translate(-X0,-Y0);
  const inP=(a,b,m)=>ABPT.some(([u,v,w,h])=>a>u+m&&a<w-m&&b>v+m&&b<h-m)||Math.hypot(a,b-250)<122-m||Math.abs(a)<176-m&&b>-520+m&&b<72-m||(q=>q<168-m&&q>104+m)(Math.max(Math.abs(a+330),Math.abs(b+265)))||Math.hypot(a+680,b-ABG)<54-m;
  g.fillStyle='#d8b03a';for(let b=Y0;b<Y0+1230;b+=2)for(let a=X0;a<X0+1300;a+=2)if(inP(a,b,6)&&!inP(a,b,9))g.fillRect(a,b,2,2);
  g.translate(0,250);const ring=(r,w,s)=>{g.lineWidth=w;g.strokeStyle=s;g.beginPath();g.arc(0,0,r,0,7);g.stroke()},sun=(a,b,c_,s)=>{g.fillStyle=s;g.beginPath();for(let i=0;i<48;i++){const r=i%2?a:i%4?b:c_,t=i*Math.PI/24;g.lineTo(Math.cos(t)*r,Math.sin(t)*r)}g.fill()};
  g.fillStyle='rgba(120,144,184,.75)';g.beginPath();g.arc(0,0,104,0,7);g.fill();sun(58,84,100,'#f4efe2');sun(50,68,88,'#e0b83c');ring(104,4,'#d8b03a');ring(48,3,'#f4efe2')}
 OX3=OY3=0;G3();ctx.drawImage(ABLN,AB.x-720,AB.y-620)}
/* ---- drawing one piece (called in stlDraw) ---- the big ones turn to glass when they hide you (rmFade) */
function abPush(q){const u=GT[1],v=GT[3],l=Math.sqrt(u*u+v*v)||1,odd=(q.r||0)%2,hw=q.hw||0,hd=q.hd||0,wx=odd?hd:hw,wy=odd?hw:hd,b=hw&&!q.fl?(wy*Math.abs(v)+wx*Math.abs(u))/l*.92:0;
 UP3.push({wx:q.x-u/l*b,wy:q.y-v/l*b,f:()=>{OX3=OY3=0;U3(q.x,q.y);const {x,y}=q;if(q.sh)sh3(x,y,q.sh);if(hw)rmFade({x,y,hw:wx,hd:wy,hh:q.hh});if(q.fl&&P&&WO[P.zn]&&Math.abs(WO[P.zn][0]+P.x-x)<50&&Math.abs(WO[P.zn][1]+P.y-y)<50)ctx.globalAlpha=.3;
  m3(q.ab+'/'+(q.r||0),()=>abSun(q.H?abHouse3(...q.H):ABM[q.ab](),q.r),x,y,CAMYAW+(q.r||0)*Math.PI/2,8,false,q.ow?{st:1,ow:q.ow}:{st:1});ctx.globalAlpha=1;
  if(q.lt===3)litW(x,y,40,90,'255,225,150');else if(q.lt===2){litW(x-40,y,46,110,'255,225,150');litW(x+40,y,46,110,'255,225,150')}else if(q.lt===1)for(const s of[-60,60])litW(x+(odd?0:s),y+(odd?s:q.d/2),24,70,'255,210,130');
  if(q.lab&&!rlIn(P)){const ly=q.ly!=null?AB.y+q.ly:y;U1(x,ly);tx(q.lab,x,ly-q.lh*ZM*(q.H?1:CP3),'#f8e8b0',q.H?10:13,'center')}}})}
/* ===== end of moonshadow abbey ===== */
