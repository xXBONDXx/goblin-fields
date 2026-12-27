/* small pictures for every item, drawn inside an s x s box */
function shrimpIcon(raw){ctx.strokeStyle=raw?'#c8a8a0':'#f08a70';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,2,10,-.4,Math.PI*1.1);ctx.stroke();ctx.lineCap='butt';
 ctx.strokeStyle=raw?'#a88880':'#d06850';ctx.lineWidth=1;for(let k=0;k<5;k++){const q=-.2+k*.6;ctx.beginPath();ctx.moveTo(Math.cos(q)*6,2+Math.sin(q)*6);ctx.lineTo(Math.cos(q)*14,2+Math.sin(q)*14);ctx.stroke()}ctx.fillStyle='#111';ctx.fillRect(9,-2,2,2)}
/* a shark side-on, nose left: torpedo body, tall dorsal fin, crescent tail, white belly, gill slits (raw = darker) */
function sharkIcon(raw){const top=raw?'#56677a':'#7a8a9a',bel=raw?'#c8ccd0':'#e8ecef';ctx.save();ctx.lineJoin='round';
 ctx.fillStyle=top;ctx.beginPath();ctx.moveTo(-4,-5);ctx.lineTo(1,-15);ctx.lineTo(5,-5);ctx.fill(); /* dorsal fin */
 ctx.beginPath();ctx.moveTo(11,-1);ctx.lineTo(20,-13);ctx.lineTo(17,-1);ctx.lineTo(19,8);ctx.closePath();ctx.fill(); /* tail, bigger top lobe */
 ctx.beginPath();ctx.moveTo(-18,0);ctx.quadraticCurveTo(-14,-7,-2,-6);ctx.quadraticCurveTo(10,-5,15,-1);ctx.lineTo(15,1);ctx.quadraticCurveTo(8,5,-2,5);ctx.quadraticCurveTo(-13,5,-18,0);ctx.fill(); /* body */
 ctx.fillStyle=bel;ctx.beginPath();ctx.moveTo(-17,1);ctx.quadraticCurveTo(-8,5,8,3);ctx.quadraticCurveTo(-2,2,-17,1);ctx.fill(); /* belly */
 ctx.fillStyle=top;ctx.beginPath();ctx.moveTo(-5,3);ctx.lineTo(-1,10);ctx.lineTo(1,3);ctx.fill(); /* side fin */
 ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=1;ctx.beginPath();for(const gx of [-10,-8,-6]){ctx.moveTo(gx,-3);ctx.lineTo(gx-1,2)}ctx.stroke(); /* gills */
 ctx.fillStyle='#111';ctx.fillRect(-14,-3,2,2);ctx.restore()}
/* a (g) item's picture: the normal icon with a dark then a golden outline that follows its shape, made once per size */
const GGC=new Map();
function ggIcon(id,s){const k=id+'|'+s;let F=GGC.get(k);if(F)return F;const q=2,N=Math.ceil((s+8)*q),mk=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c};
 const o=mk(),c0=ctx;ctx=o.getContext('2d');try{ctx.setTransform(q,0,0,q,4*q,4*q);drawIcon(id,0,0,s)}finally{ctx=c0}
 const sil=col=>{const c=mk(),g=c.getContext('2d');g.drawImage(o,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,N,N);return c};
 const dk=sil('#5a3a08'),gd=sil('#ffd84a');F=mk();const f=F.getContext('2d');
 for(const [c,r] of [[dk,2.6*q],[gd,1.5*q]])for(let a=0;a<8;a++)f.drawImage(c,Math.round(Math.cos(a*Math.PI/4)*r),Math.round(Math.sin(a*Math.PI/4)*r));
 f.drawImage(o,0,0);GGC.set(k,F);return F}
/* it2 (2026-12-09): right-click Inspect anywhere an item shows: every icon drawn flat on a screen or menu is noted here (ICN,
   cleared with BT each frame), and a right-click on one that no button claims inspects it */
let ICN=[];
/* icon detail (it2, 2026-12-10: "everything that goes into your inventory more detail, mainly combat gear"): dark outlines,
   a lit and a shaded side, rivets, grip wraps, plate bands, stitching and trims on the plain weapons and armour */
const IOL='#120c08';
function iPath(g,pts){g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()}
function iFill(g,pts,c){iPath(g,pts);g.lineJoin='round';g.strokeStyle=IOL;g.lineWidth=2.4;g.stroke();g.fillStyle=c;g.fill()}
function iShape(g,c,mk){g.beginPath();mk();g.lineJoin='round';g.strokeStyle=IOL;g.lineWidth=2.4;g.stroke();g.fillStyle=c;g.fill()}
function rivet(g,x,y,c){g.fillStyle=shade(c,-80);g.fillRect(x-1.2,y-1.2,2.6,2.6);g.fillStyle=shade(c,80);g.fillRect(x-1.2,y-1.2,1.2,1.2)}
function stitch(g,x0,y0,x1,y1,n,c){g.fillStyle=c;for(let i=0;i<=n;i++){const f=i/n;g.fillRect(x0+(x1-x0)*f-.6,y0+(y1-y0)*f-.6,1.3,1.3)}}
/* the bag pictures of the archers' hats and helmets (ahat3), side on, facing left, in a 44 px box round (0, 0) */
function archIcon(k,c,d,l){const P=(L,col,st)=>{ctx.beginPath();ctx.moveTo(L[0],L[1]);for(let i=2;i<L.length;i+=2)ctx.lineTo(L[i],L[i+1]);ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.strokeStyle=st||'#1a120a';ctx.lineWidth=1.2;ctx.stroke()},
 steel='#9aa0a8',sd='#5a6068',gold='#e8c040';ctx.save();ctx.translate(0,2);ctx.scale(1.12,1.12);try{
 if(k==='robin'){const [cr,cg]=rgb3(c),fc=cr>cg*1.6?'#f4ecd8':'#c8302a';
  ctx.strokeStyle=fc;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(2,-2);ctx.quadraticCurveTo(14,-14,20,-21);ctx.stroke();ctx.strokeStyle='#f0e8d0';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(3,-3);ctx.quadraticCurveTo(14,-14,20,-21);ctx.stroke(); /* the feather */
  P([-10,4,-6,-10,2,-15,8,-12,12,0],c);P([-20,4,-8,1,12,1,16,-6,18,4,6,7,-12,7],d);ctx.fillStyle=shade(c,-25);ctx.fillRect(-8,1,19,2); /* crown, the bill and the turned-up back */
  ctx.strokeStyle=l;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-5,-6);ctx.quadraticCurveTo(-2,-12,3,-13);ctx.stroke();return}
 if(k==='kettle'){P([-21,6,-12,-1,12,-1,21,6,12,4,-12,4],sd);P([-12,1,-11,-10,-3,-16,4,-16,11,-10,12,1],steel);ctx.fillStyle=c;ctx.fillRect(-12,-2,24,3); /* bowl, brim, band */
  ctx.fillStyle='#2e5a22';for(let x=-11;x<12;x+=3)ctx.fillRect(x,-3+((x/3)&1),2.4,2.4);ctx.fillStyle='#9ab860';for(let x=-10;x<12;x+=4)ctx.fillRect(x,-5,1,2);
  ctx.fillStyle='#d8304a';ctx.beginPath();ctx.arc(-9,-2,3,0,7);ctx.fill();ctx.fillStyle='#ff7090';ctx.beginPath();ctx.arc(-9,-2.5,1.4,0,7);ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-6,-12);ctx.quadraticCurveTo(-2,-15,2,-15);ctx.stroke();return}
 if(k==='mongol'){const sc='#b02a1a';ctx.fillStyle='#d83020';ctx.beginPath();ctx.ellipse(0,-18.5,2.3,3,0,0,7);ctx.fill();ctx.fillStyle=gold;ctx.fillRect(-1,-17,2,3); /* tassel, plume tube */
  P([2,-2,11,-2,17,12,3,12],sc);ctx.strokeStyle='#701810';ctx.lineWidth=1;for(let y=2;y<12;y+=3){ctx.beginPath();ctx.moveTo(3,y);ctx.lineTo(12+y*.4,y);ctx.stroke()} /* the scale neck guard */
  P([-11,0,-2,-15,2,-15,11,0],steel);ctx.fillStyle=gold;ctx.fillRect(-12,-1,24,3);P([-13,0,-9,-2,-9,3],gold); /* bowl, band, brow */
  for(let i=0;i<4;i++){ctx.fillStyle=sc;ctx.beginPath();ctx.moveTo(4+i*2,-12+i*3);ctx.lineTo(8+i*2,-14+i*3);ctx.lineTo(6+i*2,-9+i*3);ctx.fill()} /* spines */
  ctx.fillStyle='#e8dcc0';ctx.beginPath();ctx.moveTo(-4,-6);ctx.lineTo(-9,-13);ctx.lineTo(-2,-8);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-5,-4);ctx.lineTo(-1,-12);ctx.stroke();return}
 if(k==='kabuto'){const lq=c,ld=shade(c,-35);
  P([0,-2,12,-2,21,11,2,9],lq);ctx.strokeStyle=gold;ctx.lineWidth=1;for(const y of[2.5,6]){ctx.beginPath();ctx.moveTo(1,y);ctx.lineTo(14+y,y+1.4);ctx.stroke()} /* the flared neck guard */
  P([-14,1,-12,-8,-4,-13,4,-13,11,-8,13,1],lq);ctx.strokeStyle=ld;ctx.lineWidth=1;for(const x of[-6,-1,4,9]){ctx.beginPath();ctx.moveTo(x*.9,-12);ctx.lineTo(x*1.2,0);ctx.stroke()} /* the ribbed bowl */
  P([-17,1,13,1,13,3,-17,4],ld);P([-15,1,-20,-3,-17,6],lq); /* peak, turned-back flap */
  P([-11,-4,-15,-12,-12,-12,-17,-21,-9,-12,-12,-12,-7,-4],gold);ctx.fillStyle=gold;ctx.fillRect(-2,-15,4,2);return} /* the lightning crest */
 if(k==='chichak'){P([3,-1,12,-1,17,11,4,10],shade(c,-15));P([-12,0,-11,-9,-4,-13,-1,-17,1,-13,8,-9,11,0],c);ctx.fillStyle=gold;ctx.fillRect(-13,-1,25,3); /* neck guard, bowl, band */
  P([-13,1,-22,4,-13,4],shade(c,-25));ctx.fillStyle=gold;ctx.fillRect(-11,-1,2,12);P([-7,1,1,1,0,10,-4,11],c); /* peak, nasal bar, cheek piece */
  for(const [x,y] of[[-6,-6],[1,-8],[6,-4]])spStar(x,y,2,-Math.PI/2,gold);spStar(-1,-19,3.6,-Math.PI/2,'#ffe890');return}}finally{ctx.restore()}}
/* the Godot axes and pickaxes as bag and shop pictures (it2, 2026-12-22: "anywhere they are shown"): drawn once each, seen from the side and
   tilted like the old ones; null without the models (the old flat drawing then) */
const TICO=new Map();
/* a tool with no model of its own (the found pickaxes, the Worldwalker tools) borrows another's, its top dyed in its own colour (the models have theirs painted on) */
const TLC=w=>w==='rod'?RODC:w==='axe'?AXEC:PICKC,TLMN={pick:8,axe:8,rod:4}; /* from this number on they borrow */
const tlDye=(w,F,i)=>{if(!F||i<(TLMN[w]||99))return F;const ys=F.flatMap(f=>f.p.map(q=>q[1])),t=Math.min(...ys)+(Math.max(...ys)-Math.min(...ys))*.62;return F.map(f=>f.p.reduce((a,q)=>a+q[1],0)/f.p.length>t?{...f,c:gmMix(f.c,TLC(w)[i],.72)}:f)};
const tlM=(w,i)=>i<(TLMN[w]||99)?i:w==='pick'?[6,5,7,6,7,5][i-8]||7:TLMN[w]-1; /* which model */
function toolIco(w,i){const K=w+i;if(TICO.has(K))return TICO.get(K);let r=null;const n=TLMN[w]?w+tlM(w,i):w,F0=mdl('tool_'+n)&&mq('tool_'+n,[w==='rod'?RODC[i]:w==='axe'?AXEC[i]:PICKC[i]]),F=tlDye(w,F0,i);
 if(F){const c0=CP3,s0=SP3,l0=LT3.slice();CP3=Math.cos(.35);SP3=Math.sin(.35);FENL.forEach((v,i)=>LT3[i]=v);try{r=pic3(grp3({rz:w==='pick'?-.7:.7},grp3({y:w==='rod'?-15:-7},F)),w==='pick'?-1.25:0,5,.9,false)}catch(e){r=null}finally{CP3=c0;SP3=s0;l0.forEach((v,i)=>LT3[i]=v)}}
 if(r&&!r.cv)r=null;TICO.set(K,r);return r}
function drawIcon(id,x,y,s){if(!V3ON&&id){const m=ctx.getTransform();if(!m.b&&!m.c&&Math.abs(m.a-SCL)<1e-6&&Math.abs(m.d-SCL)<1e-6)ICN.push({id:String(id),x:(m.a*x+m.e)/SCL-VX,y:(m.d*y+m.f)/SCL,s})}
 if(id&&id[0]==='N')return noteIcon(id,x,y,s);
 if(isGG(id)){ctx.drawImage(ggIcon(gB(id),s),x-4,y-4,s+8,s+8); /* it2: (g) gear keeps its look, with a golden trim round its shape */
  const t=performance.now()/500+x*.1,a=t%6.28,px=x+s/2+Math.cos(a)*(s/2-5),py=y+s/2+Math.sin(a)*(s/2-5);ctx.fillStyle='#fff8c0';ctx.fillRect(Math.round(px)-1,Math.round(py),3,1);ctx.fillRect(Math.round(px),Math.round(py)-1,1,3);return}
 if(isGold(id)){const g=ctx.createRadialGradient(x+s/2,y+s/2,2,x+s/2,y+s/2,s*.55);g.addColorStop(0,'rgba(255,220,90,.75)');g.addColorStop(1,'rgba(255,200,60,0)');ctx.fillStyle=g;ctx.fillRect(x,y,s,s);
  ctx.save();if('filter' in ctx)ctx.filter='sepia(1) saturate(4) hue-rotate(-12deg) brightness(1.15)';drawIcon(gB(id),x,y,s);ctx.restore();
  const t=performance.now()/400+x*.1;ctx.fillStyle='#fff8c0';for(let k=0;k<2;k++){const a=(t+k*3.1)%6.28,px=x+s/2+Math.cos(a)*s*.32,py=y+s/2+Math.sin(a*1.3)*s*.3;ctx.fillRect(Math.round(px)-1,Math.round(py),3,1);ctx.fillRect(Math.round(px),Math.round(py)-1,1,3)}return}
 if(id[0]==='O'){phIcon(id,x+s*.05,y+s*.05,s*.9);return}
 const [t,a,b]=ip(id),k=s/44;
 ctx.save();ctx.translate(x+s/2,y+s/2);ctx.scale(k,k);
 if(ugUniq(id)){const gl=ctx.createRadialGradient(0,0,2,0,0,22);gl.addColorStop(0,'rgba(255,215,80,.45)');gl.addColorStop(1,'rgba(255,215,80,0)');ctx.fillStyle=gl;ctx.fillRect(-22,-22,44,44)}
 if(t==='m'){const r=MJ[+a],c={w:'#a8a8b8',a:'#a87848',s:'#6ab04a',v:'#a060d0',g:'#d0a040'}[r[0]];ctx.fillStyle='rgba(255,230,120,.25)';ctx.beginPath();ctx.arc(0,0,17,0,7);ctx.fill();
  ctx.fillStyle=shade(c,-40);ctx.beginPath();ctx.moveTo(0,-15);ctx.lineTo(13,-2);ctx.lineTo(7,14);ctx.lineTo(-7,14);ctx.lineTo(-13,-2);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,-12);ctx.lineTo(10,-2);ctx.lineTo(5,11);ctx.lineTo(-5,11);ctx.lineTo(-10,-2);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(-5,-6,3,8);ctx.fillStyle='#ffe070';ctx.fillRect(8,-14,3,3)}
 else if(t==='w'){if(spW(a,+b)){ctx.restore();spWIcon(a,+b,x,y,s);return}if(dfW(a,+b)){ctx.restore();dfWIcon(a,+b,x,y,s);return}if(vtW(a,+b)){ctx.restore();vtWIcon(a,+b,x,y,s);return}if(htW(a,+b)){ctx.restore();htWIcon(a,+b,x,y,s);return}if(rbW(a,+b)){ctx.restore();rbWIcon(a,+b,x,y,s);return}const c=TIERC[a][+b],boss=bossW(+b);if(WKO[a+':'+b]){ctx.rotate(Math.PI/4);wtIcon(WKO[a+':'+b],c,ctx);ctx.restore();return}
  if(a==='melee'){ctx.rotate(Math.PI/4);
   if(+b===10){ctx.fillStyle='#8a8270';ctx.beginPath();ctx.moveTo(-6,4);ctx.quadraticCurveTo(-9,-12,2,-24);ctx.quadraticCurveTo(4,-10,6,4);ctx.fill(); /* the Razor tooth: a curved, jagged tooth blade */
    ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-4,3);ctx.quadraticCurveTo(-7,-11,1,-21);ctx.quadraticCurveTo(2,-9,4,3);ctx.fill();ctx.fillStyle='#fff';for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(4.5,1-k*5);ctx.lineTo(7.5,-1-k*5);ctx.lineTo(4,-3-k*5);ctx.fill()}
    ctx.fillStyle='#3a2a1a';ctx.fillRect(-7,4,14,3);ctx.fillStyle='#6b4423';ctx.fillRect(-2,7,4,9);ctx.fillStyle='#e8e0c0';ctx.fillRect(-3,15,6,3)}
   else{if(+b===7){ctx.fillStyle='#3a0808';ctx.beginPath();ctx.moveTo(-6,4);ctx.lineTo(-6,-16);ctx.lineTo(0,-23);ctx.lineTo(6,-16);ctx.lineTo(6,4);ctx.fill();
    ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-5,4);for(let k=0;k<5;k++){ctx.lineTo(-7,2-k*4);ctx.lineTo(-5,0-k*4)}ctx.lineTo(0,-21);ctx.lineTo(1,4);ctx.fill();ctx.fillStyle='#ffd0a0';ctx.fillRect(-1,-17,1,20)}
   else if(boss){iFill(ctx,[[-6,4],[-6,-15],[0,-22],[6,-15],[6,4]],c);ctx.fillStyle=shade(c,-45);iPath(ctx,[[0,4],[0,-22],[6,-15],[6,4]]);ctx.fill();
    ctx.fillStyle=shade(c,60);ctx.fillRect(-5,-14,1.5,17);ctx.fillStyle=shade(c,-85);ctx.fillRect(-1,-17,2,20);ctx.fillStyle='rgba(255,255,255,.9)';ctx.fillRect(-4.5,-12,1,3)}
   else{iFill(ctx,[[-3.5,4],[-3.5,-15],[0,-21],[3.5,-15],[3.5,4]],c);ctx.fillStyle=shade(c,-45);iPath(ctx,[[0,4],[0,-21],[3.5,-15],[3.5,4]]);ctx.fill(); /* lit left, shaded right, a fuller, a glint */
    ctx.fillStyle=shade(c,60);ctx.fillRect(-3,-14,1.2,17);ctx.fillStyle=shade(c,-80);ctx.fillRect(-.5,-15,1,16);ctx.fillStyle='rgba(255,255,255,.9)';ctx.fillRect(-2.7,-12,1,2.5)}
   if(boss){iFill(ctx,[[-11,3],[0,6],[11,3],[11,7],[0,9],[-11,7]],'#e8c040');ctx.fillStyle='#c02030';ctx.beginPath();ctx.arc(0,6.5,1.8,0,7);ctx.fill()} /* the guard (a gem on a boss's), a wrapped grip, a round pommel */
   else{iFill(ctx,[[-9,4],[9,4],[9,7],[-9,7]],'#c8a040');ctx.fillStyle='#7a5a20';ctx.fillRect(-9,6,18,1);for(const s2 of[-1,1]){ctx.fillStyle=IOL;ctx.beginPath();ctx.arc(s2*9.5,5.5,2.6,0,7);ctx.fill();ctx.fillStyle='#e0b850';ctx.beginPath();ctx.arc(s2*9.5,5.5,1.6,0,7);ctx.fill()}}
   iFill(ctx,[[-2,7],[2,7],[2,15],[-2,15]],'#6b4423');ctx.fillStyle='#3a2412';for(let yy=8.5;yy<15;yy+=2.2)ctx.fillRect(-2,yy,4,1);
   ctx.fillStyle=IOL;ctx.beginPath();ctx.arc(0,17,3.8,0,7);ctx.fill();ctx.fillStyle=+b===7?'#ff5020':'#e8c040';ctx.beginPath();ctx.arc(0,17,2.7,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillRect(-1.4,15.4,1.2,1.2);if(+b===7){ctx.rotate(-Math.PI/4);flick(ctx,-8,-8,2.4)}}}
  else if(a==='ranged'&&+b===11){ctx.rotate(-Math.PI/4);ctx.strokeStyle='#6a4a2a';ctx.lineWidth=4;ctx.beginPath();ctx.arc(-8,0,18,-1.15,1.15);ctx.stroke(); /* the Vine bow: wood wound with vine, leaves */
   ctx.strokeStyle=c;ctx.lineWidth=1.5;for(let k=0;k<7;k++){const a2=-1+k*.33;ctx.beginPath();ctx.arc(-8,0,18,a2,a2+.16);ctx.stroke()}const ex=-8+18*Math.cos(1.15),ey=18*Math.sin(1.15);ctx.strokeStyle='#8ac050';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(ex,-ey);ctx.lineTo(ex,ey);ctx.stroke();
   ctx.fillStyle='#5aa83a';for(const [lx,ly] of [[9,-6],[9,7],[4,-14]]){ctx.beginPath();ctx.ellipse(lx,ly,4,2.2,.6,0,7);ctx.fill()}}
  else if(a==='ranged'&&+b===10){ctx.rotate(-Math.PI/4);ctx.lineCap='round';for(const [w,col] of [[6,'#3a2414'],[4,'#8a5a30'],[1.5,'#e8e0c0']]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(6,-19);ctx.quadraticCurveTo(0,-15,-6,-8);ctx.quadraticCurveTo(-10,0,-6,8);ctx.quadraticCurveTo(0,15,6,19);ctx.stroke()} /* the Composite bow: a layered recurve */
   ctx.lineCap='butt';ctx.strokeStyle='#c8a060';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(6,-19);ctx.lineTo(6,19);ctx.stroke();ctx.fillStyle='#e8e0c0';ctx.fillRect(-10,-3,4,6)}
  else if(a==='ranged'){ctx.rotate(-Math.PI/4);const lw=boss?5:4;ctx.lineCap='round'; /* outlined limbs with a lit edge, a leather grip, dark nocks */
   for(const [w,col,r] of [[lw+2.6,IOL,18],[lw,c,18],[1.3,shade(c,65),16.8]]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.arc(-8,0,r,-1.12,1.12);ctx.stroke()}ctx.lineCap='butt';
   iFill(ctx,[[8,-4],[12.5,-4],[12.5,4],[8,4]],'#5a3a1e');ctx.fillStyle='#2e1c0e';for(let yy=-3;yy<4;yy+=2)ctx.fillRect(8,yy,4.5,.9);
   {const ex=-8+18*Math.cos(1.12),ey=18*Math.sin(1.12);ctx.fillStyle=IOL;for(const s2 of[-1,1]){ctx.beginPath();ctx.arc(ex,s2*ey,2.2,0,7);ctx.fill()}}
   const ex=-8+18*Math.cos(1.15),ey=18*Math.sin(1.15);ctx.strokeStyle='#eee';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(ex,-ey);ctx.lineTo(ex,ey);ctx.stroke();
   if(boss){ctx.fillStyle='#e8c040';ctx.fillRect(7,-4,5,8);ctx.strokeStyle=c;ctx.lineWidth=3;for(const s2 of[-1,1]){ctx.beginPath();ctx.moveTo(ex,s2*ey);ctx.lineTo(ex-5,s2*(ey+4));ctx.stroke()}}
   if(+b===7){ctx.fillStyle='#e8dcc0';for(const a2 of[-.7,.7]){const px=-8+18*Math.cos(a2),py=18*Math.sin(a2);ctx.beginPath();ctx.moveTo(px,py-2);ctx.lineTo(px+6,py*1.2);ctx.lineTo(px,py+2);ctx.fill()}ctx.rotate(Math.PI/4);flick(ctx,6,6,2.2)}}
  else if(+b===13){ctx.rotate(Math.PI/4);ctx.fillStyle='#5a3a1e';ctx.fillRect(-2,-6,4,24);ctx.fillStyle='#5aa83a';ctx.fillRect(-2.5,4,5,2);ctx.fillRect(-2.5,10,5,2); /* the Goblin shaman staff: a bladder lashed on top, feathers */
   ctx.strokeStyle='#e8e0c0';ctx.lineWidth=1.5;for(const s2 of[-1,1]){ctx.beginPath();ctx.moveTo(s2*3,-8);ctx.lineTo(s2*10,-4);ctx.stroke()}ctx.fillStyle=shade(c,-40);ctx.beginPath();ctx.ellipse(0,-14,8,8,0,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(-.5,-14.5,6.5,6.5,0,0,7);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(-4,-18,2,3);ctx.strokeStyle='#5a3a1a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-5,-9);ctx.lineTo(5,-9);ctx.stroke()}
  else if(+b===12){ctx.rotate(Math.PI/4);ctx.strokeStyle='#3a2a1a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,18);ctx.lineTo(1,4);ctx.lineTo(-1,-8);ctx.stroke(); /* the Orc staff: dark wood, tusks round a beating heart */
   ctx.fillStyle='#e8e0c0';for(const s2 of[-1,1]){ctx.beginPath();ctx.moveTo(s2*2,-8);ctx.quadraticCurveTo(s2*11,-10,s2*8,-22);ctx.lineTo(s2*5,-11);ctx.closePath();ctx.fill()}
   const bt=1+.08*Math.sin(performance.now()/180);ctx.save();ctx.translate(0,-14);ctx.scale(bt,bt);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,6);ctx.bezierCurveTo(-9,0,-7,-9,0,-3);ctx.bezierCurveTo(7,-9,9,0,0,6);ctx.fill();ctx.fillStyle='#ff8a80';ctx.fillRect(-4,-4,2,2);ctx.restore()}
  else if(+b===11){ctx.rotate(Math.PI/4);ctx.fillStyle='#6b4a2b';ctx.fillRect(-2,-6,4,24);ctx.fillStyle='#3a2614';for(const yy of [2,9])ctx.fillRect(-2.5,yy,5,2); /* the Goblin staff: a crude stick, a green stone, two goblin ears */
   ctx.fillStyle='#5aa83a';for(const s2 of[-1,1]){ctx.beginPath();ctx.moveTo(s2*3,-10);ctx.quadraticCurveTo(s2*15,-14,s2*13,-20);ctx.lineTo(s2*4,-15);ctx.closePath();ctx.fill()}ctx.fillStyle='#c87a6a';for(const s2 of[-1,1]){ctx.beginPath();ctx.ellipse(s2*8,-14,2,4,s2*.9,0,7);ctx.fill()}
   ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-12,5.5,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(-2,-15,2,2)}
  else if(+b===10){ctx.rotate(Math.PI/4);ctx.strokeStyle='#4a3420';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(1,18);ctx.quadraticCurveTo(-4,6,1,-2);ctx.quadraticCurveTo(5,-8,0,-12);ctx.stroke(); /* the Entwood staff: a living branch */
   ctx.strokeStyle='#6a4a2a';ctx.lineWidth=1.5;for(const s2 of[-1,1]){ctx.beginPath();ctx.moveTo(0,-11);ctx.quadraticCurveTo(s2*9,-14,s2*7,-21);ctx.stroke()}
   ctx.fillStyle='#4a9a2a';for(const [lx,ly,r2] of [[-6,2,.6],[5,-5,-.6],[-4,10,.4]]){ctx.save();ctx.translate(lx,ly);ctx.rotate(r2);ctx.beginPath();ctx.ellipse(0,0,4,2,0,0,7);ctx.fill();ctx.restore()}
   ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-16,5.5,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(-2,-19,2,2)}
  else{ctx.rotate(Math.PI/4);const wc=+b===7?'#2a0a0a':boss?'#3a2a3a':'#8b5a2b'; /* an outlined shaft with grain and metal bands, prongs round a glowing orb */
   iFill(ctx,[[-2,-10],[2,-10],[2,18],[-2,18]],wc);ctx.fillStyle=shade(wc,35);ctx.fillRect(-1.3,-9,1,26);ctx.fillStyle=shade(wc,-40);ctx.fillRect(.6,-9,1,26);
   if(!boss){iFill(ctx,[[-2.6,-8],[2.6,-8],[2.6,-5.5],[-2.6,-5.5]],'#a8a8b0');iFill(ctx,[[-2.6,13],[2.6,13],[2.6,15],[-2.6,15]],'#a8a8b0');
    ctx.strokeStyle=IOL;ctx.lineWidth=3;for(const s2 of[-1,1]){ctx.beginPath();ctx.moveTo(s2*2,-8);ctx.quadraticCurveTo(s2*7,-11,s2*5,-17);ctx.stroke()}ctx.strokeStyle='#b8b8c0';ctx.lineWidth=1.5;for(const s2 of[-1,1]){ctx.beginPath();ctx.moveTo(s2*2,-8);ctx.quadraticCurveTo(s2*7,-11,s2*5,-17);ctx.stroke()}}if(boss){ctx.fillStyle='#e8c040';ctx.fillRect(-2.5,0,5,2);ctx.fillRect(-2.5,10,5,2);ctx.strokeStyle=+b===7?'#e8dcc0':'#e8c040';ctx.lineWidth=2;for(const s2 of[-1,1]){ctx.beginPath();ctx.moveTo(s2*2,-8);ctx.quadraticCurveTo(s2*10,-12,s2*7,-20);ctx.stroke()}}
   {const r=boss?8:6;ctx.globalAlpha=.3;ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-13,r+4,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle=IOL;ctx.beginPath();ctx.arc(0,-13,r+1.2,0,7);ctx.fill();
    const g=ctx.createRadialGradient(-r*.35,-13-r*.35,.5,0,-13,r);g.addColorStop(0,'#ffffff');g.addColorStop(.35,shade(c,40));g.addColorStop(1,shade(c,-55));ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,-13,r,0,7);ctx.fill()}
   if(+b===7){ctx.rotate(-Math.PI/4);flick(ctx,-9,-6,2.6)}}
 }else if(t==='a'&&ARMS[+a].boss==='dragon'){const j=+b;
  if(j===0){ctx.fillStyle=DBT;ctx.beginPath();ctx.arc(0,2,14,0,7);ctx.fill();ctx.fillStyle=DBR;ctx.beginPath();ctx.arc(0,2,12.5,0,7);ctx.fill();ctx.fillStyle=DBD;ctx.fillRect(4,-9,5,20);
   ctx.fillStyle='#110608';ctx.fillRect(-9,1,18,3);ctx.fillRect(-1.5,1,3,9);ctx.fillStyle='#e8dcc0';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*9,-6);ctx.quadraticCurveTo(s*19,-8,s*18,-19);ctx.lineTo(s*14,-7);ctx.closePath();ctx.fill()}
   ctx.fillStyle=DBT;ctx.beginPath();ctx.moveTo(-3,-10);ctx.lineTo(0,-18);ctx.lineTo(3,-10);ctx.fill()}
  else if(j===1){ctx.fillStyle=DBT;ctx.fillRect(-12,-12,24,25);ctx.fillStyle=DBR;ctx.fillRect(-11,-11,22,23);ctx.fillStyle=DBD;ctx.fillRect(3,-11,8,23);ctx.fillRect(-1,-11,2,23);
   ctx.fillStyle=DBT;ctx.fillRect(-11,-1,22,1.5);ctx.fillRect(-11,4,22,1.5);ctx.fillStyle='#e8a030';ctx.fillRect(-3,-7,6,4);
   for(const s of[-1,1]){ctx.fillStyle=DBT;ctx.fillRect(s*14-5,-14,10,10);ctx.fillStyle=DBR;ctx.fillRect(s*14-4,-13,8,8);ctx.fillStyle=DBT;ctx.beginPath();ctx.moveTo(s*14-3,-13);ctx.lineTo(s*17,-21);ctx.lineTo(s*14+3,-13);ctx.fill()}}
  else{ctx.fillStyle=DBT;ctx.fillRect(-12,-15,24,7);ctx.fillRect(-12,-9,10,25);ctx.fillRect(2,-9,10,25);ctx.fillStyle=DBR;ctx.fillRect(-11,-14,22,5);ctx.fillRect(-11,-8,8,23);ctx.fillRect(3,-8,8,23);
   ctx.fillStyle=DBD;ctx.fillRect(-5,-8,2,23);ctx.fillRect(9,-8,2,23);ctx.fillStyle=DBT;for(const s of[-7,7]){ctx.beginPath();ctx.moveTo(s-3,3);ctx.lineTo(s,-2);ctx.lineTo(s+3,3);ctx.fill()}}
  flick(ctx,-10,-12,2.4);flick(ctx,11,-6,2)
 }else if(t==='a'&&ARMS[+a].skill){const s=ARMS[+a].s,j=+b;HX=ctx;ctx.scale(1.6,1.6);
  if(j===0){ctx.translate(0,12);pArmHead(0,0,[+a,-1,-1],G.look);if(s==='hunt'){ctx.fillStyle='#2a1f14';ctx.beginPath();ctx.ellipse(0,-8,5.5,6.5,0,0,7);ctx.fill()}}else if(j===1){ctx.translate(0,-1);skBody(0,0,s)}else{ctx.scale(1.4,1.4);ctx.translate(0,-10);skLegs(0,0,s,0,0)}
 }else if(t==='a'&&ARMS[+a].boss==='fone'&&obIcon(+a,+b)){const q=obIcon(+a,+b),f=42/Math.max(q.w,q.h);ctx.imageSmoothingQuality='high';ctx.drawImage(q.cv,-q.w*f/2,-q.h*f/2,q.w*f,q.h*f); /* the piece itself, in 3D (oblivion.js) */
 }else if(t==='a'){const A=ARMS[+a],j=+b,st=A.s,c=armCol(+a),d=shade(c,-50),l=shade(c,55),dk='rgba(0,0,0,.28)';
  if(j===0){
   if(st==='melee'){ /* the Greek crested helm, side on, facing left, like the one you wear (it2, 2026-12-13): the horsehair crest
     over the top and down the back, the eye hole and the cheek guard's point at the front, a notch under the ear, the brow band and
     a disc on the temple (gold on a boss helm) */
    const cr=shade(c,A.boss?-22:-36),cr2=shade(cr,-22),tr=A.boss?'#e8c040':l;ctx.save();ctx.translate(-3,4);
    const crP=()=>{ctx.moveTo(-10,-10);ctx.quadraticCurveTo(-8,-22,2,-22);ctx.quadraticCurveTo(16,-22,18,-6);ctx.quadraticCurveTo(19,2,21,6);ctx.lineTo(15,3);ctx.quadraticCurveTo(13,-11,1,-12);ctx.quadraticCurveTo(-6,-12,-10,-10);ctx.closePath()};
    iShape(ctx,cr,crP);ctx.save();ctx.beginPath();crP();ctx.clip(); /* the strands, kept inside the crest */
    ctx.strokeStyle=cr2;ctx.lineWidth=1;ctx.beginPath();for(let i=1;i<9;i++){const a=Math.PI*(1.05+i*.11),r0=11.5,r1=20.5;ctx.moveTo(2+Math.cos(a)*r0*.9,-1+Math.sin(a)*r0);ctx.lineTo(2+Math.cos(a)*r1*.95,-1+Math.sin(a)*r1)}ctx.stroke();ctx.restore();
    iShape(ctx,c,()=>{ctx.moveTo(-12,11);ctx.lineTo(-14,-1);ctx.quadraticCurveTo(-13,-13,0,-13);ctx.quadraticCurveTo(12,-13,13,-1);ctx.lineTo(13,9);ctx.quadraticCurveTo(14,12,16,13);ctx.lineTo(6,13);
     ctx.quadraticCurveTo(4,6,-1,8);ctx.lineTo(-5,14);ctx.closePath()});
    ctx.fillStyle=dk;ctx.beginPath();ctx.moveTo(4,-12);ctx.quadraticCurveTo(12,-12,13,-1);ctx.lineTo(13,9);ctx.quadraticCurveTo(14,12,16,13);ctx.lineTo(6,13);ctx.quadraticCurveTo(7,0,4,-12);ctx.fill();
    ctx.strokeStyle=l;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-11,-6);ctx.quadraticCurveTo(-9,-11,-3,-12);ctx.stroke(); /* the shine */
    ctx.strokeStyle=tr;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-13.5,-4);ctx.quadraticCurveTo(0,-7,13,-4);ctx.stroke(); /* the brow band */
    iFill(ctx,[[-14.2,-1],[-7,-2.5],[-5.5,.5],[-8.5,2.5],[-13.4,3.5]],'#0a0806'); /* the eye hole */
    ctx.strokeStyle=d;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-13,4);ctx.quadraticCurveTo(-9,6,-7,13);ctx.stroke(); /* the cheek guard's edge */
    ctx.fillStyle=tr;ctx.beginPath();ctx.arc(3,1,2.8,0,7);ctx.fill();ctx.strokeStyle=d;ctx.lineWidth=1;ctx.stroke();ctx.fillStyle=d;ctx.beginPath();ctx.arc(3,1,1,0,7);ctx.fill(); /* the temple disc */
    ctx.strokeStyle=tr;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(6,13);ctx.lineTo(16,13);ctx.stroke();ctx.restore()}
   else if(st==='ranged')archIcon(archK(+a),c,d,l); /* an archer's hat or helmet, side on, facing left (it2, 2026-12-14) */
   else{iShape(ctx,c,()=>ctx.ellipse(0,10,17,4.5,0,0,7)); /* a wizard hat: a brim, a bent tip, a band and a star */
    iShape(ctx,c,()=>{ctx.moveTo(-11,10);ctx.quadraticCurveTo(-4,-4,4,-16);ctx.lineTo(9,-19);ctx.lineTo(6,-12);ctx.quadraticCurveTo(8,0,11,10);ctx.closePath()});
    ctx.fillStyle=dk;ctx.beginPath();ctx.moveTo(2,-12);ctx.quadraticCurveTo(7,0,11,10);ctx.lineTo(3,10);ctx.closePath();ctx.fill();
    ctx.fillStyle=d;ctx.fillRect(-11,5,22,4);ctx.fillStyle='#e8c040';ctx.fillRect(-2,5,4,4);
    ctx.fillStyle='#fff6a0';ctx.beginPath();for(let i=0;i<10;i++){const r=i%2?1.2:3,an=i*Math.PI/5-Math.PI/2;ctx.lineTo(-2+Math.cos(an)*r,-3+Math.sin(an)*r)}ctx.closePath();ctx.fill()}}
  else if(j===1){
   for(const s2 of[-1,1])iShape(ctx,st==='magic'?c:shade(c,15),()=>{ctx.rect(s2>0?10:-17,-11,7,st==='magic'?18:14)}); /* shoulders or sleeves */
   iFill(ctx,[[-11,-12],[11,-12],[12,12],[-12,12]],c);ctx.fillStyle=dk;ctx.fillRect(2,-11,9.5,22);ctx.fillStyle=l;ctx.fillRect(-8,-9,2.5,15);
   if(st==='melee'){ctx.fillStyle=d;ctx.fillRect(-.8,-11,1.6,19);ctx.fillRect(-11,0,22,1.2);ctx.fillRect(-11,4.5,22,1.2); /* plate: a ridge, bands, rivets, a belt */
    for(const s2 of[-1,1]){rivet(ctx,s2*13.5,-8,c);rivet(ctx,s2*13.5,-1,c)}ctx.fillStyle='#2a1a0e';ctx.fillRect(-12,8,24,3);ctx.fillStyle='#e8c040';ctx.fillRect(-2,7.5,4,4)}
   else if(st==='ranged'){ctx.strokeStyle='#e8d8b0';ctx.lineWidth=1; /* leather: laces down the front, stitching, a belt and pouch */
    for(let yy=-9;yy<5;yy+=4){ctx.beginPath();ctx.moveTo(-2.5,yy);ctx.lineTo(2.5,yy+3);ctx.moveTo(2.5,yy);ctx.lineTo(-2.5,yy+3);ctx.stroke()}
    stitch(ctx,-9.5,-10,-9.5,7,7,l);stitch(ctx,9.5,-10,9.5,7,7,l);ctx.fillStyle='#2a1a0e';ctx.fillRect(-12,7.5,24,3);iFill(ctx,[[4,8],[9,8],[9,13],[4,13]],shade(c,-25))}
   else{ctx.fillStyle=d;iPath(ctx,[[-5,-12],[5,-12],[0,-4]]);ctx.fill();ctx.fillStyle='#e8c040';ctx.fillRect(-1,-4,2,16);ctx.fillRect(-5,-12,1.2,4);ctx.fillRect(3.8,-12,1.2,4); /* a robe: a V neck, gold trim, a sash */
    ctx.fillStyle=shade(c,-30);ctx.fillRect(-12,4,24,3.5);ctx.fillStyle='#e8c040';ctx.fillRect(-12,4,24,.9)}}
  else{if(st==='magic'){iFill(ctx,[[-10,-13],[10,-13],[15,15],[-15,15]],c);ctx.fillStyle=dk;iPath(ctx,[[2,-13],[10,-13],[15,15],[4,15]]);ctx.fill(); /* a robe skirt: folds, a trimmed hem */
    ctx.fillStyle=d;for(const fx of[-6,0,6])ctx.fillRect(fx-.5,-6,1,20);ctx.fillStyle='#e8c040';ctx.fillRect(-14.5,12,29,2);ctx.fillStyle=shade(c,-30);ctx.fillRect(-10,-13,20,3)}
   else{iFill(ctx,[[-11,-14],[11,-14],[11,-8],[-11,-8]],shade(c,-20));for(const s2 of[-1,1])iFill(ctx,s2<0?[[-11,-8],[-2,-8],[-2.5,15],[-11,15]]:[[2,-8],[11,-8],[11,15],[2.5,15]],c);
    ctx.fillStyle=dk;ctx.fillRect(7,-7,3.5,21);ctx.fillRect(-5.5,-7,3,21);ctx.fillStyle=l;ctx.fillRect(-9.5,-6,1.6,12);ctx.fillRect(3.5,-6,1.6,12);ctx.fillStyle='#1a120a';ctx.fillRect(-11,11,8.5,4);ctx.fillRect(2.5,11,8.5,4);
    if(st==='melee'){for(const kx of[-6.5,6.5]){ctx.fillStyle=IOL;ctx.beginPath();ctx.ellipse(kx,2,4.2,3.4,0,0,7);ctx.fill();ctx.fillStyle=l;ctx.beginPath();ctx.ellipse(kx,2,3,2.3,0,0,7);ctx.fill()}rivet(ctx,-8,-11,c);rivet(ctx,8,-11,c)} /* plate legs: knee guards */
    else{stitch(ctx,-6.5,-7,-6.5,10,6,l);stitch(ctx,6.5,-7,6.5,10,6,l)}}} /* leather: stitching down each leg */
  if(A.boss&&!(j===0&&st==='ranged')){ctx.fillStyle='#e8c040';ctx.fillRect(-12,j===0?9:j===1?9:-10,24,2)}
 }else if(t==='f'&&MEALO['f:'+a]){mealIco(a,ctx);
 }else if(t==='f'){const f=FOOD[a];
  if(f.m){ctx.fillStyle='#f0e8d8';ctx.fillRect(4,-14,5,16);ctx.beginPath();ctx.arc(4,-15,3.5,0,7);ctx.arc(9,-15,3.5,0,7);ctx.fill();ctx.fillStyle=shade(f.col,-40);ctx.beginPath();ctx.ellipse(-3,6,14,11,-.5,0,7);ctx.fill();
   ctx.fillStyle=f.col;ctx.beginPath();ctx.ellipse(-3,6,12,9,-.5,0,7);ctx.fill();ctx.strokeStyle=shade(f.col,-60);ctx.lineWidth=2;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(-10+i*6,2);ctx.lineTo(-2+i*6,12);ctx.stroke()}}
  else if(a==='shrimp')shrimpIcon(false);
  else if(a==='shark')sharkIcon(false);
  else if(a==='bread'){ctx.fillStyle=f.col;ctx.beginPath();ctx.ellipse(0,2,16,10,0,0,7);ctx.fill();ctx.strokeStyle='#8a5a2a';ctx.lineWidth=2;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(i*7-3,-4);ctx.lineTo(i*7+3,6);ctx.stroke()}}
  else{const L=a==='catfish'?15:a==='sword'?14:12;ctx.fillStyle=f.col;ctx.beginPath();ctx.ellipse(-2,0,L,L*.45,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(L-6,0);ctx.lineTo(L+6,-8);ctx.lineTo(L+6,8);ctx.fill();
   ctx.fillStyle='#111';ctx.fillRect(-L+2,-2,3,3);if(a==='sword'){ctx.fillStyle='#ccd';ctx.fillRect(-L-6,-1,6,2)}
   if(a==='catfish'){ctx.strokeStyle='#ddd';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-L,2);ctx.lineTo(-L-6,6);ctx.moveTo(-L,3);ctx.lineTo(-L-5,9);ctx.stroke()}}
 }else if(t==='p'){ctx.fillStyle='#ccd';ctx.fillRect(-4,-17,8,8);ctx.fillStyle='#8b5a2b';ctx.fillRect(-5,-20,10,4);ctx.fillStyle='rgba(220,230,255,.45)';ctx.beginPath();ctx.arc(0,4,13,0,7);ctx.fill();ctx.fillStyle=POT[a].col;ctx.beginPath();ctx.arc(0,6,10,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillRect(-7,-2,3,4)}
 else if(t==='r'){const i=+a;
  if(ARTS[i]&&ARTS[i].jw)jwIcon(ARTS[i]);else if(i===6){ctx.fillStyle='#3a1a1a';ctx.fillRect(-13,-13,26,26);ctx.fillStyle='#e8c040';ctx.fillRect(-13,-13,26,3);ctx.fillRect(-13,10,26,3);ctx.strokeStyle='#ff4020';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-7,-6);ctx.lineTo(0,6);ctx.lineTo(7,-6);ctx.stroke();ctx.shadowColor='#ff4020';ctx.shadowBlur=8;ctx.stroke();ctx.shadowBlur=0} /* Greater Rune of Fury */
  else if(i===7){ctx.fillStyle='#7a6a5a';ctx.beginPath();ctx.moveTo(-14,12);ctx.lineTo(0,-14);ctx.lineTo(14,12);ctx.fill();ctx.fillStyle='#d03040';ctx.beginPath();ctx.arc(-3,3,4.5,0,7);ctx.arc(3,3,4.5,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-7.5,4);ctx.lineTo(0,12);ctx.lineTo(7.5,4);ctx.fill()} /* Heart of the Mountain */
  else if(i===8){ctx.fillStyle='#c8a030';ctx.fillRect(-11,-6,22,18);ctx.fillStyle='#f0d060';ctx.fillRect(-11,-6,22,3);ctx.beginPath();ctx.moveTo(-12,-6);ctx.lineTo(0,-15);ctx.lineTo(12,-6);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-1.5,-2,3,12);ctx.fillRect(-5,1,10,3)} /* Saint's Reliquary */
  else if(i===0){ctx.strokeStyle='#e8c040';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-10,-1);ctx.arc(0,-6,11,Math.PI*.85,Math.PI*.15);ctx.lineTo(0,6);ctx.closePath();ctx.stroke();ctx.fillStyle='#a050e0';ctx.beginPath();ctx.arc(0,9,7,0,7);ctx.fill()}
  else if(i===1){ctx.strokeStyle='#e8c040';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,5,10,0,7);ctx.stroke();ctx.fillStyle='#40c060';ctx.beginPath();ctx.arc(0,-6,5,0,7);ctx.fill()}
  else if(i===2){ctx.fillStyle='#8a8a94';ctx.fillRect(-13,-13,26,26);ctx.fillStyle='#6a6a74';ctx.fillRect(-13,9,26,4);ctx.strokeStyle='#e04040';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-6,-7);ctx.lineTo(4,0);ctx.lineTo(-6,7);ctx.stroke()}
  else if(i===3){ctx.fillStyle='#c89a20';ctx.beginPath();ctx.arc(0,0,14,0,7);ctx.fill();ctx.fillStyle='#f0c840';ctx.beginPath();ctx.arc(0,0,10,0,7);ctx.fill();ctx.fillStyle='#a07c10';ctx.fillRect(-2,-6,4,12)}
  else if(ARTS[i]&&ARTS[i].n==='Dreadhunter helm'){ctx.fillStyle='#3a3a42';ctx.beginPath();ctx.arc(0,0,12,Math.PI,0);ctx.lineTo(12,10);ctx.lineTo(-12,10);ctx.fill();ctx.fillStyle='#5a5a66';ctx.fillRect(-12,-2,24,4);ctx.fillStyle='#101014';ctx.fillRect(-8,3,6,3);ctx.fillRect(2,3,6,3);ctx.fillRect(-1,3,2,8);ctx.fillStyle='#d8d0b8';for(const d of[-1,1]){ctx.beginPath();ctx.moveTo(d*10,-6);ctx.quadraticCurveTo(d*20,-10,d*17,-18);ctx.lineTo(d*13,-8);ctx.fill()}ctx.fillStyle='#b070d0';ctx.fillRect(-2,-11,4,4)}
  else if(i===4){ctx.fillStyle='#e8b040';ctx.beginPath();ctx.arc(0,-10,6,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-6,-4);ctx.lineTo(6,-4);ctx.lineTo(10,16);ctx.lineTo(-10,16);ctx.fill();ctx.fillStyle='#e04040';ctx.fillRect(-1,2,3,3)}
  else{ctx.fillStyle='#eee8d8';ctx.beginPath();ctx.arc(0,-3,12,0,7);ctx.fill();ctx.fillRect(-7,6,14,8);ctx.fillStyle='#222';ctx.beginPath();ctx.arc(-5,-3,3.5,0,7);ctx.arc(5,-3,3.5,0,7);ctx.fill();ctx.fillRect(-4,9,2,5);ctx.fillRect(2,9,2,5)}
 }else if(t==='q'||(t==='f'&&a==='shrimp')){const f=t==='q'?FISH[a]:FOOD[a],raw=t==='q';
  if(a==='shrimp')shrimpIcon(raw);
  else if(a==='shark')sharkIcon(raw);
  else{const L=a==='sword'?14:12;ctx.fillStyle=raw?shade(f.col,-25):f.col;ctx.beginPath();ctx.ellipse(-2,0,L,L*.45,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(L-6,0);ctx.lineTo(L+6,-8);ctx.lineTo(L+6,8);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(-L+4,-3,L,2);ctx.fillStyle='#111';ctx.fillRect(-L+2,-2,3,3);if(a==='sword'){ctx.fillStyle='#ccd';ctx.fillRect(-L-6,-1,6,2)}}
 }else if(t==='o'&&!toolIco('rod',+a)){ctx.rotate(-Math.PI/4);ctx.fillStyle='#5a3d22';ctx.fillRect(-2,-20,4,40);ctx.fillStyle='#8a6038';ctx.fillRect(-1,-19,2,38);ctx.fillStyle='#888';ctx.fillRect(-4,8,8,6);
  ctx.strokeStyle='#ddd';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,-20);ctx.quadraticCurveTo(14,-14,12,6);ctx.stroke();ctx.fillStyle='#e04040';ctx.beginPath();ctx.arc(12,8,3,0,7);ctx.fill();if(+a){ctx.fillStyle=['','#7ad8e8','#c8a8ff','#ffcf40'][+a];ctx.fillRect(-3,-18,6,10);ctx.fillRect(-4,8,8,6)}
 }else if(t==='d'&&a==='b'&&b==='2'){const ft=performance.now()/1000; /* the Starfall cape: deep night blue, a gold hem and stars that twinkle */
  ctx.fillStyle='#0e1430';ctx.beginPath();ctx.moveTo(-12,-18);ctx.lineTo(12,-18);ctx.lineTo(18,19);ctx.lineTo(-18,19);ctx.fill();
  const gr=ctx.createLinearGradient(0,-16,0,18);gr.addColorStop(0,'#1a2458');gr.addColorStop(1,'#3a4aa0');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(-10,-16);ctx.lineTo(10,-16);ctx.lineTo(15,17);ctx.lineTo(-15,17);ctx.fill();
  ctx.fillStyle='#e8c040';ctx.fillRect(-15,15,30,3);ctx.fillRect(-11,-18,22,3);ctx.fillStyle='#fff0b0';ctx.fillRect(-2,-20,4,5);
  for(const [x,y,r,k] of [[-5,-6,3,0],[6,2,2.4,1],[-7,8,2,2],[3,-11,1.8,3],[8,11,1.6,4]]){ctx.globalAlpha=.6+.4*Math.sin(ft*3+k*1.7);spStar(x,y,r,ft*.5+k,'#ffe890')}ctx.globalAlpha=1
 }else if(t==='d'&&a==='b'&&b==='1'){ /* the Silkweaver's cape: pale silk with a web across it */
  const gr=ctx.createLinearGradient(0,-16,0,18);gr.addColorStop(0,'#5a5670');gr.addColorStop(.5,'#9a96b4');gr.addColorStop(1,'#d8d4ec');ctx.fillStyle='#2a2838';ctx.beginPath();ctx.moveTo(-12,-18);ctx.lineTo(12,-18);ctx.lineTo(18,19);ctx.lineTo(-18,19);ctx.fill();
  ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(-10,-16);ctx.lineTo(10,-16);ctx.lineTo(15,17);ctx.lineTo(-15,17);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=1;
  for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(k*6.5,17);ctx.stroke()}for(const r of [9,17,25]){ctx.beginPath();for(let k=-2;k<=2;k++){const x=k*6.5*r/31,y=-14+r;k===-2?ctx.moveTo(x,y):ctx.quadraticCurveTo((k-.5)*6.5*r/31,y-2.5,x,y)}ctx.stroke()}
  ctx.fillStyle='#2a2030';ctx.beginPath();ctx.ellipse(3,2,2.6,3.2,0,0,7);ctx.fill();ctx.fillStyle='#e0283a';ctx.fillRect(2,1,2,2)
 }else if(t==='d'&&a==='b'&&+b>2)mantIcon(+b); /* the dungeon kings' mantles */
 else if(t==='d'&&a==='b'){const ft=performance.now()/1000;
  const gw=ctx.createRadialGradient(0,6,2,0,6,24);gw.addColorStop(0,'rgba(255,130,30,.45)');gw.addColorStop(1,'rgba(255,130,30,0)');ctx.fillStyle=gw;ctx.fillRect(-24,-20,48,46);
  ctx.fillStyle='#2a0602';ctx.beginPath();ctx.moveTo(-12,-18);ctx.lineTo(12,-18);ctx.lineTo(18,19);ctx.lineTo(-18,19);ctx.fill();
  const gr=ctx.createLinearGradient(0,-16,0,18);gr.addColorStop(0,'#5a0c04');gr.addColorStop(.45,'#a8200a');gr.addColorStop(.8,'#e0501a');gr.addColorStop(1,'#ff9a30');ctx.fillStyle=gr;
  ctx.beginPath();ctx.moveTo(-10,-16);ctx.lineTo(10,-16);ctx.lineTo(15,17);ctx.lineTo(-15,17);ctx.fill();
  ctx.fillStyle='rgba(40,4,0,.45)';ctx.fillRect(-6,-13,2,28);ctx.fillRect(4,-13,2,28);ctx.fillStyle='rgba(255,170,80,.35)';ctx.fillRect(-4,-13,1,26);ctx.fillRect(6,-13,1,26);
  for(let k=0;k<4;k++){const ph=(ft*1.2+k*.3)%1;ctx.fillStyle='rgba(255,200,80,'+(1-ph)+')';ctx.fillRect(-8+k*5,12-ph*26,2,2)}
  for(let k=0;k<7;k++){const xx=-16+k*5,h=7+Math.sin(ft*9+k*1.7)*3;ctx.fillStyle='#ff5a10';ctx.beginPath();ctx.moveTo(xx-1,18);ctx.lineTo(xx+2.5,17-h);ctx.lineTo(xx+6,18);ctx.fill();ctx.fillStyle='#ffd040';ctx.beginPath();ctx.moveTo(xx+1,18);ctx.lineTo(xx+2.5,17-h*.55);ctx.lineTo(xx+4,18);ctx.fill()}
  ctx.fillStyle='#c8a028';ctx.fillRect(-11,-18,22,3);ctx.fillStyle='#e8c040';ctx.fillRect(-11,-18,22,1);ctx.fillStyle='#e02020';ctx.fillRect(-3,-20,6,6);ctx.fillStyle='#ff9090';ctx.fillRect(-2,-19,2,2)
 }else if(t==='d'){const cc=a==='m'?COL[b]:CAPEC[+b][1];ctx.fillStyle=shade(cc,-45);ctx.beginPath();ctx.moveTo(-11,-17);ctx.lineTo(11,-17);ctx.lineTo(17,19);ctx.lineTo(-17,19);ctx.fill();
  ctx.fillStyle=cc;ctx.beginPath();ctx.moveTo(-9,-15);ctx.lineTo(9,-15);ctx.lineTo(14,17);ctx.lineTo(-14,17);ctx.fill();ctx.fillStyle=shade(cc,35);ctx.fillRect(-9,-15,18,3);ctx.fillStyle='#c8a028';ctx.fillRect(-3,-17,6,4);
  if(a==='m'){ctx.fillStyle='#e8c020';ctx.fillRect(-14,15,28,3);ctx.beginPath();ctx.arc(0,2,5,0,7);ctx.fill();ctx.fillStyle=cc;ctx.beginPath();ctx.arc(0,2,3,0,7);ctx.fill()}
 }else if(t==='i'){const k=+a;
  if(k===0){ctx.strokeStyle='#e8e0c8';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-10,12);ctx.quadraticCurveTo(0,-4,8,-14);ctx.stroke();ctx.fillStyle='#ff9a30';ctx.beginPath();ctx.arc(9,-15,3,0,7);ctx.fill()}
  else if(k===1){ctx.fillStyle='rgba(180,220,255,.55)';ctx.fillRect(-9,-12,18,24);ctx.strokeStyle='#d8f0ff';ctx.lineWidth=2;ctx.strokeRect(-9,-12,18,24);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(-6,-9,3,14)}
  else if(k===2){ctx.strokeStyle='#4a4a52';ctx.lineWidth=3;ctx.strokeRect(-10,-10,20,22);ctx.beginPath();ctx.moveTo(-10,-10);ctx.lineTo(0,-18);ctx.lineTo(10,-10);ctx.stroke();ctx.beginPath();ctx.arc(0,-20,4,0,7);ctx.stroke()}
  else if(k===3)lantIcon(0,0,1);
  else if(k===5){ctx.strokeStyle='#e8c020';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,4,10,0,7);ctx.stroke();ctx.fillStyle='#a01818';ctx.fillRect(-5,-12,10,8);ctx.fillStyle='#e85050';ctx.fillRect(-3,-10,3,3)} /* the relics */
  else if(k===6){ctx.strokeStyle='#9a8a5a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-8,12,.2,Math.PI-.2);ctx.stroke();ctx.fillStyle='#7a6a3a';ctx.beginPath();ctx.moveTo(0,4);ctx.lineTo(7,10);ctx.lineTo(0,17);ctx.lineTo(-7,10);ctx.fill();ctx.fillStyle='#4a9a8a';ctx.fillRect(-2,8,4,4)}
  else if(k===7){ctx.rotate(-Math.PI/4);ctx.fillStyle='#c8ccd4';ctx.beginPath();ctx.moveTo(-3,-4);ctx.lineTo(-3,-14);ctx.lineTo(0,-11);ctx.lineTo(3,-16);ctx.lineTo(3,-4);ctx.fill();ctx.fillStyle='#e8c020';ctx.fillRect(-9,-4,18,4);ctx.fillStyle='#5a3a1a';ctx.fillRect(-2,0,4,12);ctx.fillStyle='#e8c020';ctx.fillRect(-3,12,6,4)}
  else if(k===8){ctx.fillStyle='#c8a030';ctx.beginPath();ctx.moveTo(-14,10);ctx.lineTo(-14,-6);ctx.lineTo(-7,2);ctx.lineTo(0,-10);ctx.lineTo(7,2);ctx.lineTo(14,-6);ctx.lineTo(14,10);ctx.fill();ctx.strokeStyle='#3a2a10';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(2,-6);ctx.lineTo(-2,2);ctx.lineTo(3,10);ctx.stroke();ctx.fillStyle='#4a7ad0';ctx.fillRect(-9,3,4,4);ctx.fillRect(5,3,4,4)}
  else if(k===9){ctx.fillStyle='#5a3a1a';ctx.fillRect(-12,-18,3,36);ctx.fillStyle='#8a5a5a';ctx.beginPath();ctx.moveTo(-9,-16);ctx.lineTo(12,-14);ctx.lineTo(8,-4);ctx.lineTo(13,6);ctx.lineTo(-9,4);ctx.fill();ctx.fillStyle='#c8b888';ctx.fillRect(-2,-10,6,8)}
  else{ctx.fillStyle='#3a5a2a';ctx.fillRect(-8,-6,16,20);ctx.fillStyle='#5a8a3a';ctx.fillRect(-6,-4,4,16);ctx.fillStyle='#8a6a2a';ctx.fillRect(-4,-12,8,7);ctx.fillStyle='#e8c040';ctx.fillRect(-6,2,12,5)}
 }else if(t==='g'){ctx.rotate(-Math.PI/5);ctx.fillStyle='#3a2a1a';ctx.fillRect(-3,-20,7,40);ctx.fillStyle='#6a5034';ctx.fillRect(-2,-19,4,38);ctx.fillStyle='#3a2a1a';ctx.fillRect(1,-6,10,4);ctx.fillRect(-10,6,9,4);
  ctx.fillStyle='#4a8a3a';for(const [dx,dy] of [[12,-8],[-12,5],[2,-22]]){ctx.beginPath();ctx.ellipse(dx,dy,5,3,.6,0,7);ctx.fill()}ctx.fillStyle='#c8c8d0';for(const yy of [-12,0,12])ctx.fillRect(-2,yy,4,1)
 }else if(t==='s'){const S=SACK[a]||{},sc={fish:'#9a8a5a',meat:'#a8705a',fur:'#8a6a48',cook:'#b09060',ore:'#7a7a6a',log:'#8a7048',bar:'#6a6a78',craft:'#a07aa8'}[a]||'#9a8a5a';
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,18,15,4,0,0,7);ctx.fill();
  ctx.fillStyle=shade(sc,-40);ctx.beginPath();ctx.moveTo(-6,-12);ctx.quadraticCurveTo(-19,-2,-16,12);ctx.quadraticCurveTo(-14,20,0,20);ctx.quadraticCurveTo(14,20,16,12);ctx.quadraticCurveTo(19,-2,6,-12);ctx.fill();
  ctx.fillStyle=sc;ctx.beginPath();ctx.moveTo(-5,-11);ctx.quadraticCurveTo(-17,-1,-14,11);ctx.quadraticCurveTo(-12,18,0,18);ctx.quadraticCurveTo(12,18,14,11);ctx.quadraticCurveTo(17,-1,5,-11);ctx.fill();
  ctx.fillStyle=shade(sc,25);ctx.fillRect(-10,-2,3,12);ctx.fillStyle=shade(sc,-25);ctx.fillRect(-6,-16,12,5);ctx.fillStyle='#c8a060';ctx.fillRect(-7,-12,14,2);ctx.fillStyle=shade(sc,-10);ctx.beginPath();ctx.moveTo(-6,-16);ctx.lineTo(-10,-20);ctx.lineTo(-3,-17);ctx.lineTo(0,-21);ctx.lineTo(3,-17);ctx.lineTo(10,-20);ctx.lineTo(6,-16);ctx.fill();
  ctx.fillStyle='#f0e6cc';ctx.beginPath();ctx.arc(0,6,8,0,7);ctx.fill();ctx.strokeStyle=COL[S.sk]||'#888';ctx.lineWidth=1.5;ctx.stroke();ctx.save();ctx.translate(0,6);skIcon(S.sk,a);ctx.restore()
 }else if(t==='z'){ctx.rotate(-Math.PI/4);ctx.fillStyle='#5a3d22';ctx.fillRect(-2,-6,4,28);ctx.fillStyle='#8a6038';ctx.fillRect(-1,-5,2,26);
  ctx.fillStyle=+a?'#c83a3a':'#b03030';ctx.beginPath();ctx.arc(0,-12,10,0,7);ctx.fill();ctx.fillStyle='#f0e8d8';for(const [dx,dy] of [[-5,-15],[3,-14],[-2,-8],[5,-8]]){ctx.beginPath();ctx.arc(dx,dy,1.6,0,7);ctx.fill()}
  ctx.fillStyle='#7a2020';ctx.beginPath();ctx.moveTo(-3,-3);ctx.lineTo(3,-3);ctx.lineTo(6,1);ctx.lineTo(-6,1);ctx.fill();
  if(+a){ctx.fillStyle='#e8c020';ctx.fillRect(7,-22,6,6);ctx.fillStyle='#5a6a3a';ctx.fillRect(-14,-20,6,6);ctx.fillStyle='#f4f4ee';ctx.fillRect(-12,-4,6,6)}
 }else if(t==='j'){const k=(+a)%4;
  if(k===0){ctx.strokeStyle='#c8b080';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(0,2,10,7,0,0,7);ctx.stroke();ctx.fillStyle='#6e4c2c';ctx.fillRect(-1,-13,3,10);ctx.strokeStyle='#a89060';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,-4);ctx.lineTo(0,-6);ctx.stroke()}
  else if(k===1){ctx.fillStyle='#8a6038';ctx.fillRect(-12,-8,24,18);ctx.fillStyle='#5e3e22';ctx.fillRect(-12,-8,24,3);ctx.fillRect(-12,2,24,2);ctx.fillStyle='#2a1a10';ctx.fillRect(-6,-3,12,10);ctx.fillStyle='#ccc';ctx.fillRect(-7,-12,14,3)}
  else if(k===2){ctx.strokeStyle='#c8c0a0';ctx.lineWidth=1.2;for(let i=-10;i<=10;i+=5){ctx.beginPath();ctx.moveTo(i,-10);ctx.lineTo(i+4,12);ctx.stroke();ctx.beginPath();ctx.moveTo(-12,i);ctx.lineTo(12,i+3);ctx.stroke()}ctx.fillStyle='#6e4c2c';ctx.fillRect(-13,-12,3,24);ctx.fillRect(10,-12,3,24)}
  else{ctx.fillStyle='#2a1a10';ctx.beginPath();ctx.ellipse(0,2,13,9,0,0,7);ctx.fill();ctx.fillStyle='#5a8a2a';for(let i=0;i<6;i++)ctx.fillRect(-11+i*4,-4+(i%2)*4,5,2);ctx.fillStyle='#ddd';for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*4-2,6);ctx.lineTo(i*4,0);ctx.lineTo(i*4+2,6);ctx.fill()}}
 }else if(t==='u'){ctx.fillStyle='#3a4a6a';ctx.beginPath();ctx.moveTo(-13,-6);ctx.lineTo(-7,-15);ctx.lineTo(9,-14);ctx.lineTo(14,-3);ctx.lineTo(10,13);ctx.lineTo(-9,14);ctx.lineTo(-14,5);ctx.closePath();ctx.fill();
  ctx.fillStyle='#5a7ab0';ctx.beginPath();ctx.moveTo(-11,-5);ctx.lineTo(-6,-12);ctx.lineTo(7,-11);ctx.lineTo(11,-3);ctx.lineTo(8,10);ctx.lineTo(-7,11);ctx.lineTo(-11,4);ctx.closePath();ctx.fill();
  ctx.fillStyle='#bfe8ff';ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(0,-6);ctx.lineTo(6,0);ctx.fill();ctx.fillRect(-4,0,8,6);ctx.fillStyle='#3a4a6a';ctx.fillRect(-1,2,3,4);
 }else if(t==='b'){ctx.fillStyle='#7a5a3a';ctx.fillRect(-12,-8,24,18);ctx.fillStyle='#5a3d22';ctx.fillRect(-12,-8,24,3);ctx.fillStyle='#c87a6a';for(let k=0;k<5;k++){ctx.beginPath();ctx.arc(-7+k*3.5,0+(k%2)*4,2.6,0,7);ctx.fill()}
 }else if(t==='k'){ctx.rotate(-Math.PI/4);ctx.fillStyle='#3a2414';ctx.fillRect(-4,6,8,16);ctx.fillStyle='#7a4a28';ctx.fillRect(-3,7,6,14);ctx.fillStyle='#c8a040';ctx.fillRect(-6,4,12,3);
  ctx.fillStyle='#7a7a88';ctx.beginPath();ctx.moveTo(-5,4);ctx.lineTo(-5,-18);ctx.quadraticCurveTo(4,-22,7,-10);ctx.lineTo(5,4);ctx.fill();ctx.fillStyle='#d8d8e4';ctx.beginPath();ctx.moveTo(-3,3);ctx.lineTo(-3,-16);ctx.quadraticCurveTo(3,-19,5,-10);ctx.lineTo(3,3);ctx.fill()
 }else if(t==='t'){ctx.fillStyle='#2a2a30';ctx.beginPath();ctx.ellipse(-3,6,15,11,0,0,7);ctx.fill();ctx.fillStyle='#5a5a66';ctx.beginPath();ctx.ellipse(-3,5,13,9,0,0,7);ctx.fill();
  ctx.fillStyle='#3a3a44';ctx.beginPath();ctx.ellipse(-3,-2,13,4,0,0,7);ctx.fill();ctx.fillStyle='#7a7a88';ctx.fillRect(-17,0,4,3);ctx.fillRect(7,0,4,3);ctx.fillStyle='#8a8a98';ctx.fillRect(-12,2,3,8);
  ctx.save();ctx.rotate(.5);ctx.fillStyle='#6e4c2c';ctx.fillRect(8,-20,3,22);ctx.fillStyle='#b8b8c4';ctx.fillRect(5,-28,9,9);ctx.fillStyle='#d8d8e0';ctx.fillRect(6,-27,3,7);ctx.restore();if(+a){ctx.fillStyle=['','#c87a3a','#6a7ae0','#e04010'][+a];ctx.beginPath();ctx.ellipse(-3,5,13,9,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(-12,2,4,6)}
 }else if('xyo'.includes(t)&&toolIco({x:'axe',y:'pick',o:'rod'}[t],+a)){const c=toolIco({x:'axe',y:'pick',o:'rod'}[t],+a).cv,q=42/Math.max(c.width,c.height);ctx.drawImage(c,-c.width*q/2,-c.height*q/2,c.width*q,c.height*q)
 }else if(t==='x'){ctx.rotate(-Math.PI/4);ctx.fillStyle='#3a2414';ctx.fillRect(-3,-18,6,38);ctx.fillStyle='#8a5a30';ctx.fillRect(-2,-17,4,36);
  const c=AXEC[+a];ctx.fillStyle=shade(c,-50);ctx.beginPath();ctx.moveTo(-2,-18);ctx.lineTo(-17,-24);ctx.quadraticCurveTo(-21,-11,-17,0);ctx.lineTo(-2,-6);ctx.fill();
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-2,-16);ctx.lineTo(-15,-21);ctx.quadraticCurveTo(-18,-11,-15,-2);ctx.lineTo(-2,-8);ctx.fill();ctx.fillStyle=shade(c,50);ctx.fillRect(-17,-19,2,15)
 }else if(t==='y'){ctx.rotate(-Math.PI/4);ctx.fillStyle='#3a2414';ctx.fillRect(-3,-16,6,36);ctx.fillStyle='#8a5a30';ctx.fillRect(-2,-15,4,34);
  const c=PICKC[+a];ctx.fillStyle=shade(c,-50);ctx.beginPath();ctx.moveTo(-22,-8);ctx.quadraticCurveTo(0,-26,22,-8);ctx.lineTo(18,-6);ctx.quadraticCurveTo(0,-19,-18,-6);ctx.fill();
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-20,-9);ctx.quadraticCurveTo(0,-24,20,-9);ctx.lineTo(17,-8);ctx.quadraticCurveTo(0,-20,-17,-8);ctx.fill();ctx.fillStyle=shade(c,50);ctx.fillRect(-4,-21,8,3);
 }else if(t==='J'){gemIcon(a)
 }else if(t==='F'){const FC={flax:'#7aa83a',wool:'#f4f0e8',string:'#e8e0c0',linen:'#e8e0c8',wcloth:'#c8a890',rcloth:'#8a9ae8',star:'#2a2a6a',clay:'#8a5a3a',sand:'#e8d8a0',upot:'#b89070',ujug:'#b89070',pot:'#a8502a',jug:'#a8502a',glass:'#a8e8f0',vial:'#c8f0ff',dhide:'#a82a1a',entl:'#5a4228',gear:'#5aa83a',otooth:'#e8e0c0',cstring:'#c8a060',oheart:'#a8202a',vine:'#4a8a2a',bladder:'#d8c060'},c=FC[a]||'#aaa';
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,15,15,4,0,0,7);ctx.fill();
  if(a==='rift')riftIcon();else if(a.startsWith('fob'))foBIcon(+a[3]);
  else if(/^hdt\d$/.test(a))hdTIcon(+a[3]);
  else if(a==='flax'){for(let i=0;i<7;i++){ctx.strokeStyle='#5a8a2a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-6+i*2,14);ctx.lineTo(-12+i*4,-12);ctx.stroke();ctx.fillStyle='#6a8ae8';ctx.fillRect(-13+i*4,-15,3,3)}ctx.fillStyle='#c8a060';ctx.fillRect(-7,4,14,4)}
  else if(a.startsWith('frag')){const r=+a[4],q=FRAGC[r];for(const [dx,dy,s_,an] of [[-6,5,9,-.5],[7,4,8,.6],[0,-5,11,.1]]){ctx.save();ctx.translate(dx,dy);ctx.rotate(an);ctx.fillStyle='#1a120a';ctx.beginPath();ctx.moveTo(0,-s_-1.5);ctx.lineTo(s_*.62+1.5,-1);ctx.lineTo(s_*.3,s_+1);ctx.lineTo(-s_*.5-1.5,s_*.5);ctx.closePath();ctx.fill();ctx.fillStyle=q;ctx.beginPath();ctx.moveTo(0,-s_);ctx.lineTo(s_*.62,-1);ctx.lineTo(s_*.25,s_);ctx.lineTo(-s_*.5,s_*.45);ctx.closePath();ctx.fill();ctx.fillStyle=shade(q,45);ctx.beginPath();ctx.moveTo(0,-s_);ctx.lineTo(1,s_*.1);ctx.lineTo(-s_*.5,s_*.45);ctx.closePath();ctx.fill();ctx.restore()}}
  else if(a==='wool'){ctx.fillStyle=c;ctx.beginPath();for(const [dx,dy] of [[-7,2],[0,-4],[7,2],[-3,8],[4,8]])ctx.arc(dx,dy,8,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.08)';ctx.beginPath();ctx.arc(3,6,6,0,7);ctx.fill()}
  else if(a==='vine'){ctx.lineCap='round';for(const [w,col] of [[4,'#2a5a1a'],[2,c]]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();for(let k=0;k<=24;k++){const a2=k/24*Math.PI*5,r=13-k*.35;ctx.lineTo(Math.cos(a2)*r,Math.sin(a2)*r*.7)}ctx.stroke()}ctx.lineCap='butt';ctx.fillStyle='#6ab83a';ctx.beginPath();ctx.ellipse(10,-8,4,2.5,.6,0,7);ctx.fill()}
  else if(a==='bladder'){ctx.fillStyle=shade(c,-40);ctx.beginPath();ctx.ellipse(0,3,13,12,0,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(-1,2,11,10,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.ellipse(-5,-3,3,4,.4,0,7);ctx.fill();ctx.fillStyle='#8a6a3a';ctx.fillRect(-2,-13,4,6);ctx.strokeStyle='#5a3a1a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-3,-9);ctx.lineTo(3,-9);ctx.stroke()}
  else if(a==='otooth'){ctx.fillStyle=shade(c,-40);ctx.beginPath();ctx.moveTo(-8,-12);ctx.quadraticCurveTo(-2,-16,8,-12);ctx.quadraticCurveTo(6,4,0,16);ctx.quadraticCurveTo(-6,4,-8,-12);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-6,-11);ctx.quadraticCurveTo(-1,-14,6,-11);ctx.quadraticCurveTo(4,3,0,13);ctx.quadraticCurveTo(-4,3,-6,-11);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-3,-9,2,8)}
  else if(a==='cstring'){ctx.strokeStyle='#5a3a1a';ctx.lineWidth=3.5;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,0,13-i*3,9-i*2,.3,0,7);ctx.stroke()}ctx.strokeStyle=c;ctx.lineWidth=1.5;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,0,13-i*3,9-i*2,.3,0,7);ctx.stroke()}}
  else if(a==='oheart'){ctx.fillStyle=shade(c,-40);ctx.beginPath();ctx.moveTo(0,14);ctx.bezierCurveTo(-18,2,-14,-16,0,-6);ctx.bezierCurveTo(14,-16,18,2,0,14);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,11);ctx.bezierCurveTo(-14,1,-11,-13,0,-4);ctx.bezierCurveTo(11,-13,14,1,0,11);ctx.fill();ctx.fillStyle='#e85a60';ctx.fillRect(-7,-7,3,3);ctx.strokeStyle='#5a8a3a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(2,-6);ctx.lineTo(4,-13);ctx.stroke()}
  else if(a==='gear'){ctx.fillStyle=shade(c,-35);ctx.beginPath();ctx.moveTo(-10,12);ctx.quadraticCurveTo(-14,-4,4,-16);ctx.lineTo(10,-14);ctx.quadraticCurveTo(4,0,6,12);ctx.closePath();ctx.fill();
   ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-8,10);ctx.quadraticCurveTo(-11,-3,4,-13);ctx.lineTo(7,-12);ctx.quadraticCurveTo(2,0,4,10);ctx.closePath();ctx.fill();ctx.fillStyle='#c87a6a';ctx.beginPath();ctx.ellipse(-1,2,2.5,7,.5,0,7);ctx.fill();ctx.fillStyle='#8a2a1a';ctx.fillRect(-6,9,9,3)}
  else if(a==='entl'){ctx.strokeStyle=shade(c,-25);ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-14,12);ctx.quadraticCurveTo(-2,4,4,-6);ctx.quadraticCurveTo(8,-12,14,-14);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=4;ctx.stroke();
   ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(2,-3);ctx.quadraticCurveTo(-4,-10,-6,-16);ctx.stroke();ctx.fillStyle='#4a9a2a';for(const [lx,ly] of [[-7,-16],[14,-15],[-2,2]]){ctx.beginPath();ctx.ellipse(lx,ly,4,2.5,.5,0,7);ctx.fill()}ctx.fillStyle='#90ff60';ctx.fillRect(5,-8,2,2)}
  else if(a==='pan'){ctx.fillStyle='#5a5e66';ctx.beginPath();ctx.ellipse(0,2,16,11,0,0,7);ctx.fill();ctx.fillStyle='#8a8e96';ctx.beginPath();ctx.ellipse(0,0,14,9,0,0,7);ctx.fill();ctx.fillStyle='#6a6e76';ctx.beginPath();ctx.ellipse(0,1,9,5.5,0,0,7);ctx.fill();ctx.fillStyle='#e8c020';for(const [u,v] of [[-3,1],[2,2],[4,-1]])ctx.fillRect(u,v,2,2)} /* gold panning (skills/panning.js) */
  else if(a==='paydirt'){ctx.fillStyle='#5a4228';ctx.beginPath();ctx.ellipse(0,4,15,9,0,0,7);ctx.fill();ctx.fillStyle='#7a5a38';ctx.beginPath();ctx.ellipse(-2,0,11,8,0,0,7);ctx.fill();ctx.fillStyle='#9a7a50';for(const [u,v] of [[-6,-2],[3,2],[6,-3],[-1,4]])ctx.fillRect(u,v,3,2);ctx.fillStyle='#e8c020';ctx.fillRect(1,-3,2,2)}
  else if(a==='nugget'){ctx.fillStyle='#a8820a';ctx.beginPath();ctx.moveTo(-10,4);ctx.lineTo(-6,-8);ctx.lineTo(4,-10);ctx.lineTo(11,-2);ctx.lineTo(8,8);ctx.lineTo(-4,10);ctx.closePath();ctx.fill();ctx.fillStyle='#e8c020';ctx.beginPath();ctx.moveTo(-7,3);ctx.lineTo(-4,-6);ctx.lineTo(4,-7);ctx.lineTo(8,-1);ctx.lineTo(5,5);ctx.closePath();ctx.fill();ctx.fillStyle='#fff4b0';ctx.fillRect(-2,-4,3,2)}
  else if(a==='deed'){ctx.fillStyle='#d8c8a0';ctx.fillRect(-11,-13,22,26);ctx.fillStyle='#b8a878';ctx.fillRect(-11,-13,22,4);ctx.fillRect(-11,9,22,4);ctx.fillStyle='#7a6a4a';for(let j=0;j<4;j++)ctx.fillRect(-7,-6+j*4,14,1.5);ctx.fillStyle='#a82a2a';ctx.beginPath();ctx.arc(5,6,3.5,0,7);ctx.fill()} /* the house quest's deed */
  else if(a==='sdust'){ctx.fillStyle='#4a5a8a';ctx.beginPath();ctx.ellipse(0,6,11,5,0,0,7);ctx.fill();ctx.fillStyle='#a0d8ff';ctx.beginPath();ctx.ellipse(0,4,9,4,0,0,7);ctx.fill();ctx.fillStyle='#fff';for(const [x,y] of [[-6,-4],[0,-9],[5,-3],[-2,0],[7,-8]])ctx.fillRect(x,y,2,2);ctx.fillStyle='#e8f8ff';ctx.fillRect(-1,-12,2,6);ctx.fillRect(-3,-10,6,2)} /* stardust (world events) */
  else if(a==='dbln'){ctx.fillStyle='#8a6a10';ctx.beginPath();ctx.arc(0,0,11,0,7);ctx.fill();ctx.fillStyle='#e0b830';ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.fill();ctx.strokeStyle='#8a6a10';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(0,6);ctx.moveTo(-5,-2);ctx.lineTo(5,-2);ctx.stroke();ctx.lineWidth=1;ctx.fillStyle='#fff4b0';ctx.fillRect(-6,-6,2,2)} /* an old doubloon */
  else if(a==='hwood'){ctx.fillStyle='#5a3a1e';ctx.beginPath();ctx.ellipse(0,0,12,9,-.4,0,7);ctx.fill();ctx.fillStyle='#c8904a';ctx.beginPath();ctx.ellipse(0,0,9,6.4,-.4,0,7);ctx.fill();ctx.fillStyle='#b8ff80';ctx.beginPath();ctx.ellipse(0,0,4,3,-.4,0,7);ctx.fill()} /* the four trophies of world/more-events.js */
  else if(a==='kbeak'){ctx.fillStyle='#1e1620';ctx.beginPath();ctx.moveTo(-11,-8);ctx.quadraticCurveTo(12,-14,10,10);ctx.quadraticCurveTo(4,-1,-11,1);ctx.closePath();ctx.fill();ctx.fillStyle='#5a3a4e';ctx.beginPath();ctx.moveTo(-10,3);ctx.quadraticCurveTo(2,3,5,11);ctx.quadraticCurveTo(-8,13,-10,3);ctx.fill();ctx.fillStyle='#8a6a80';ctx.fillRect(-5,-8,8,2)}
  else if(a==='gtoe'){ctx.strokeStyle='#7a5a10';ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(0,1,10,8,0,0,7);ctx.stroke();ctx.strokeStyle='#f0c840';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(0,1,10,8,0,0,7);ctx.stroke();ctx.lineWidth=1;ctx.fillStyle='#e04050';ctx.fillRect(-3,-11,6,6)}
  else if(a==='wyrms'){ctx.fillStyle='#4a0a0a';ctx.beginPath();ctx.moveTo(0,13);ctx.quadraticCurveTo(-14,0,-8,-11);ctx.lineTo(8,-11);ctx.quadraticCurveTo(14,0,0,13);ctx.fill();ctx.fillStyle='#c0301a';ctx.beginPath();ctx.moveTo(0,10);ctx.quadraticCurveTo(-10,0,-6,-9);ctx.lineTo(6,-9);ctx.quadraticCurveTo(10,0,0,10);ctx.fill();ctx.fillStyle='#ffa040';ctx.fillRect(-1,-7,2,13)}
  else if(a==='belt2'||a==='belt3'){const g=a==='belt3';ctx.fillStyle='#2a180c';ctx.fillRect(-14,-6,28,11);ctx.fillStyle=g?'#7a2a2a':'#7a5230';ctx.fillRect(-13,-5,26,9);ctx.fillStyle=g?'#a84040':'#9a6c40';ctx.fillRect(-13,-5,26,2);ctx.fillStyle=g?'#f0c840':'#c8c8d0';ctx.fillRect(-5,-7,10,13);ctx.fillStyle='#2a180c';ctx.fillRect(-2,-4,4,7);ctx.fillStyle=g?'#e0f4ff':'#8a8a98';ctx.fillRect(-1,-3,2,5);ctx.fillStyle='#3a2414';ctx.fillRect(-12,2,6,8);ctx.fillRect(6,2,6,8);ctx.fillStyle=g?'#45d0e8':'#5ac8e8';ctx.fillRect(-10,-1,2,4);ctx.fillStyle='#8fe08f';ctx.fillRect(8,-1,2,4)}
  else if(/^pt[wmfh]\d$/.test(a)){const s=a[2],l=+a[3]-1,c=['#c8a040','#5ad0a0','#f08a40','#a0a8b8','#b080f0'][l],d=shade(c,-60),lt=shade(c,50);ctx.fillStyle='rgba(255,240,180,.16)';ctx.beginPath();ctx.arc(0,0,19,0,7);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#1a120a';const pg=(L,f)=>{ctx.beginPath();L.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=f;ctx.fill();ctx.stroke()};
   if(s==='w'){if(l===3)pg([[-14,-10],[8,-14],[14,0],[8,14],[-14,10],[-6,0]],c);else if(l===2){for(const y of[-9,-2,5]){pg([[-14,y+4],[-10,y],[12,y-3],[14,y+1],[-10,y+6]],y===-2?lt:c)}}else pg(l===4?[[-14,8],[14,-2],[14,8]]:[[-15,11],[10,-15],[15,-10],[-10,15]],c);if(l<2){ctx.fillStyle=lt;ctx.save();ctx.rotate(-.8);ctx.fillRect(-12,-2,24,2);ctx.restore()}}
   else if(s==='m'){if(l===2){ctx.lineWidth=6;ctx.strokeStyle=d;ctx.beginPath();ctx.arc(0,0,10,0,7);ctx.stroke();ctx.lineWidth=3;ctx.strokeStyle=c;ctx.stroke()}else if(l===3)pg([[-18,8],[-8,-8],[8,-8],[18,8],[6,0],[-6,0]],c);else{pg([[-5,-15],[5,-15],[7,2],[0,16],[-7,2]],c);ctx.fillStyle=lt;ctx.fillRect(-3,-12,2,14)}}
   else if(s==='f'){if(l===0){pg([[-12,-6],[-6,-12],[6,-12],[12,-6],[12,6],[6,12],[-6,12],[-12,6]],c);ctx.fillStyle=d;ctx.beginPath();ctx.arc(0,0,5,0,7);ctx.fill();ctx.fillStyle=lt;ctx.fillRect(9,-2,8,4)}else if(l===1){ctx.strokeStyle=d;for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(0,-7+i*5,13,5,0,0,7);ctx.stroke()}ctx.strokeStyle=lt;ctx.lineWidth=1;for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(0,-7+i*5,13,5,0,0,7);ctx.stroke()}}else if(l===2){pg([[-8,-4],[0,-14],[8,-4],[8,6],[0,14],[-8,6]],c);ctx.fillStyle='#f8f0e0';ctx.fillRect(-7,-2,14,4)}else if(l===3){ctx.lineWidth=7;ctx.strokeStyle='#1a120a';ctx.lineCap='round';const hk=()=>{ctx.beginPath();ctx.moveTo(6,-14);ctx.lineTo(6,4);ctx.arc(-2,4,8,0,Math.PI);ctx.lineTo(-10,-1);ctx.stroke()};hk();ctx.lineWidth=4;ctx.strokeStyle='#e8e4d8';hk();ctx.lineCap='butt'}else pg([[-16,14],[12,-16],[15,-13],[-11,16]],c)}
   else{if(l===0){ctx.lineWidth=5;ctx.strokeStyle=d;const sp=()=>{ctx.beginPath();for(let i=0;i<=40;i++){const t=i/40;ctx.lineTo(Math.sin(t*25)*9,-14+t*28)}ctx.stroke()};sp();ctx.lineWidth=2.6;ctx.strokeStyle=lt;sp()}else if(l===1)for(const x of[-11,0,11])pg([[x-5,-10],[x+5,-10],[x,13]],'#e8e4d8');else if(l===2)pg([[-12,12],[-2,8],[12,-14],[8,10],[2,15]],c);else if(l===3){ctx.lineWidth=5;for(const [x,y] of[[-10,8],[-1,0],[8,-8]]){ctx.strokeStyle='#1a120a';ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(x,y,7,5,-.8,0,7);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=3;ctx.stroke()}}else{pg([[-11,8],[-13,-2],[-4,-11],[8,-9],[13,2],[8,12],[-4,13]],c);ctx.fillStyle=lt;ctx.fillRect(-5,-5,4,3);ctx.fillRect(3,3,4,3)}}}
  else if(a==='gash'){ctx.fillStyle='#3a3844';ctx.beginPath();ctx.ellipse(0,7,13,5,0,0,7);ctx.fill();ctx.fillStyle='#6e6a80';ctx.beginPath();ctx.moveTo(-11,7);ctx.quadraticCurveTo(-3,-9,1,-6);ctx.quadraticCurveTo(7,-6,11,7);ctx.fill();ctx.fillStyle='#a8a4b8';ctx.fillRect(-4,-2,3,2);ctx.fillRect(2,1,4,2);ctx.fillStyle='#c090ff';ctx.fillRect(-1,-9,2,2);ctx.fillRect(5,-7,2,2);ctx.fillRect(-7,-4,2,2)}
  else if(a==='gant'){ctx.strokeStyle='#8a6a10';ctx.lineWidth=4;const an=d=>{ctx.beginPath();ctx.moveTo(d*2,10);ctx.lineTo(d*6,-2);ctx.lineTo(d*4,-12);ctx.moveTo(d*6,-2);ctx.lineTo(d*12,-6);ctx.moveTo(d*5,-7);ctx.lineTo(d*10,-13);ctx.stroke()};an(-1);an(1);ctx.strokeStyle='#f0c840';ctx.lineWidth=2;an(-1);an(1);ctx.lineWidth=1} /* golden antlers */
  else if(a==='tinder'){ctx.fillStyle='#6a4a2a';ctx.fillRect(-12,-2,14,12);ctx.fillStyle='#8a6a3a';ctx.fillRect(-11,-1,12,4);ctx.fillStyle='#5a5e66';ctx.fillRect(4,-10,10,5);ctx.fillStyle='#9aa0a8';ctx.fillRect(5,-9,8,2);ctx.fillStyle='#ffb030';ctx.beginPath();ctx.arc(2,-8,2.5,0,7);ctx.fill();ctx.fillStyle='#fff0a0';ctx.fillRect(-1,-12,2,2);ctx.fillRect(4,-14,2,2)} /* a fire starter: tinder box and steel (it2, 2026-12-22) */
  else if(a==='paper'){for(let i=2;i>=0;i--){ctx.fillStyle=shade('#f4ecd8',-i*14);ctx.save();ctx.rotate((i-1)*.12);ctx.fillRect(-10,-13,20,26);ctx.restore()}ctx.fillStyle='#b8a888';for(let j=0;j<5;j++)ctx.fillRect(-6,-8+j*4,12,1)}
  else if(a==='guide'){ctx.fillStyle='#1e1640';ctx.fillRect(-12,-14,24,28);ctx.fillStyle='#3a2a7a';ctx.fillRect(-11,-14,22,26);ctx.fillStyle='#f4ecd8';ctx.fillRect(-10,12,21,2);ctx.fillStyle='#e8c040';ctx.fillRect(-11,-14,2,26);
   ctx.beginPath();for(let k=0;k<10;k++){const r=k%2?3:7,an=k*Math.PI/5-Math.PI/2;ctx.lineTo(1+Math.cos(an)*r,-2+Math.sin(an)*r)}ctx.fill();ctx.fillStyle='rgba(180,200,255,'+(.25+.2*Math.sin(Date.now()/300))+')';ctx.fillRect(-12,-14,24,28)}
  else if(a==='string'){ctx.strokeStyle=c;ctx.lineWidth=2.5;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,0,13-i*3,9-i*2,.3,0,7);ctx.stroke()}}
  else if(['linen','wcloth','rcloth','star','dhide'].includes(a)){ctx.fillStyle=shade(c,-35);ctx.fillRect(-15,-8,30,22);ctx.fillStyle=c;ctx.fillRect(-15,-12,30,20);ctx.fillStyle=shade(c,25);ctx.fillRect(-15,-12,30,3);if(a==='star'){ctx.fillStyle='#fff';for(const [x,y] of [[-8,-4],[4,-6],[8,3],[-3,4]])ctx.fillRect(x,y,2,2)}if(a==='rcloth'){ctx.fillStyle='#fff';ctx.fillRect(-2,-6,4,8)}}
  else if(a==='pot'||a==='upot'){ctx.fillStyle=shade(c,-30);ctx.beginPath();ctx.ellipse(0,4,13,11,0,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(-1,3,11,9,0,0,7);ctx.fill();ctx.fillStyle=shade(c,-30);ctx.fillRect(-8,-9,16,5)}
  else if(BAITK(a)>=0)baitIco(BAITK(a),ctx);else if(cropOf('F:'+a))cropIco(a,ctx)
  else if(a==='jug'||a==='ujug'){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,6,11,10,0,0,7);ctx.fill();ctx.fillRect(-5,-12,10,12);ctx.strokeStyle=shade(c,-30);ctx.lineWidth=3;ctx.beginPath();ctx.arc(10,0,6,-1.2,1.2);ctx.stroke()}
  else if(a==='vial'){ctx.fillStyle='rgba(200,240,255,.6)';ctx.fillRect(-6,-6,12,20);ctx.fillStyle='#fff';ctx.fillRect(-4,-4,2,14);ctx.fillStyle='#8a6a4a';ctx.fillRect(-4,-12,8,6)}
  else if(MATI[a])MATI[a]();
  else{ctx.fillStyle=shade(c,-35);ctx.beginPath();ctx.ellipse(0,5,15,10,0,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(-1,3,13,8,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(-7,0,6,2)}
 }else if(t==='G'||t==='K'){const c=GEMS[a].c;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,14,13,4,0,0,7);ctx.fill();
  if(t==='G'){ctx.fillStyle='#5a5652';ctx.beginPath();ctx.moveTo(-14,8);ctx.lineTo(-10,-8);ctx.lineTo(4,-12);ctx.lineTo(14,-2);ctx.lineTo(10,12);ctx.lineTo(-6,13);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-6,2);ctx.lineTo(0,-6);ctx.lineTo(8,-2);ctx.lineTo(4,8);ctx.lineTo(-4,8);ctx.fill()}
  else{ctx.fillStyle=shade(c,-45);ctx.beginPath();ctx.moveTo(0,14);ctx.lineTo(-14,-2);ctx.lineTo(-8,-10);ctx.lineTo(8,-10);ctx.lineTo(14,-2);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,11);ctx.lineTo(-11,-2);ctx.lineTo(-6,-8);ctx.lineTo(6,-8);ctx.lineTo(11,-2);ctx.fill();ctx.fillStyle=shade(c,40);ctx.fillRect(-6,-8,12,3)}
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(-3,-5,3,2)
 }else if(t==='E'){const c=HERBS[+a].c;ctx.strokeStyle='#3a6a22';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,16);ctx.lineTo(0,-6);ctx.stroke();ctx.fillStyle='#4a8a2a';for(const [dx,dy,r] of [[-7,2,-.6],[7,-2,.6],[-6,-8,-.5],[6,-12,.5]]){ctx.beginPath();ctx.ellipse(dx,dy,7,3.5,r,0,7);ctx.fill()}
  ctx.fillStyle=c;for(const [dx,dy] of [[0,-12],[-4,-15],[4,-15]]){ctx.beginPath();ctx.arc(dx,dy,3,0,7);ctx.fill()}
 }else if(t==='A'){const m=AMMO[a]||{c:'#aaa',s:'ranged'};
  if(m.s==='ranged'){ctx.rotate(-Math.PI/4);for(let i=-1;i<=1;i++){ctx.fillStyle='#a87a48';ctx.fillRect(i*5-1,-14,2,28);ctx.fillStyle=m.c;ctx.beginPath();ctx.moveTo(i*5-3,-14);ctx.lineTo(i*5,-20);ctx.lineTo(i*5+3,-14);ctx.fill();ctx.fillStyle='#e8e0d0';ctx.fillRect(i*5-2,10,4,5)}}
  else{runeTile();runeSym(a)} /* it2: the essence's grey tile with the rune's symbol (it2's drawings) */
 }else if(t==='C'&&+a<2&&toolIco(+a?'needle':'chisel',0)){const c=toolIco(+a?'needle':'chisel',0).cv,q=40/Math.max(c.width,c.height);ctx.drawImage(c,-c.width*q/2,-c.height*q/2,c.width*q,c.height*q)
 }else if(t==='C'){const i=+a;ctx.rotate(-Math.PI/4);
  if(i===1){ctx.fillStyle='#c8c8d0';ctx.fillRect(-1,-16,2,30);ctx.strokeStyle='#c8c8d0';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,-17,2,3,0,0,7);ctx.stroke();ctx.strokeStyle='#c83a8a';ctx.beginPath();ctx.moveTo(0,-17);ctx.quadraticCurveTo(10,-6,4,8);ctx.stroke()}
  else if(i===0){ctx.fillStyle='#8a5a30';ctx.fillRect(-3,0,6,16);ctx.fillStyle='#a8a8b4';ctx.fillRect(-2,-16,4,16);ctx.fillStyle='#d8d8e0';ctx.beginPath();ctx.moveTo(-2,-16);ctx.lineTo(0,-20);ctx.lineTo(2,-16);ctx.fill()}
  else{ctx.rotate(Math.PI/4);const c=['','','#e0283a','#e8f4ff','#b040e0'][i];ctx.fillStyle='#6a4428';ctx.fillRect(-15,-8,30,20);ctx.fillStyle='#8a5e34';ctx.fillRect(-15,-12,30,6);ctx.fillStyle='#e8c040';ctx.fillRect(-3,-13,6,4);ctx.fillStyle=c;ctx.fillRect(-4,0,8,6);ctx.fillStyle='#c8c8d0';ctx.fillRect(-12,-4,8,2);ctx.fillRect(6,-4,7,2)}
 }else if(t==='B'){const c=BARS[a].c;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,12,17,4,0,0,7);ctx.fill();
  ctx.fillStyle=shade(c,-45);ctx.beginPath();ctx.moveTo(-17,10);ctx.lineTo(-11,-6);ctx.lineTo(11,-6);ctx.lineTo(17,10);ctx.fill();
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-15,8);ctx.lineTo(-10,-4);ctx.lineTo(10,-4);ctx.lineTo(15,8);ctx.fill();
  ctx.fillStyle=shade(c,40);ctx.fillRect(-9,-4,18,3);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(-7,-3,6,1);ctx.fillStyle=shade(c,-20);ctx.fillRect(-15,6,30,2);
 }else if(t==='H'){const c=HAMC[+a]||HAMC[0];ctx.rotate(-Math.PI/4);ctx.fillStyle='#3a2414';ctx.fillRect(-3,-6,6,26);ctx.fillStyle='#8a5a30';ctx.fillRect(-2,-5,4,24);
  ctx.fillStyle=shade(c,-50);ctx.fillRect(-13,-17,26,12);ctx.fillStyle=c;ctx.fillRect(-12,-16,24,10);ctx.fillStyle=shade(c,45);ctx.fillRect(-12,-16,24,2);ctx.fillStyle=shade(c,-30);ctx.fillRect(-14,-15,3,8);
 }else if(t==='n'&&a==='ess'){runeTile(); /* it2: raw essence is a smooth grey rune-stone tile, blank */
 }else if(t==='n'){const c=ORES[a].c,c2=ORES[a].c2;ctx.fillStyle='#4a4644';ctx.beginPath();ctx.moveTo(-16,8);ctx.lineTo(-12,-8);ctx.lineTo(0,-14);ctx.lineTo(13,-9);ctx.lineTo(17,6);ctx.lineTo(6,14);ctx.lineTo(-9,14);ctx.fill();
  ctx.fillStyle='#6a6662';ctx.beginPath();ctx.moveTo(-12,-8);ctx.lineTo(0,-14);ctx.lineTo(13,-9);ctx.lineTo(4,-2);ctx.lineTo(-8,0);ctx.fill();
  for(const [ox,oy,s,i] of [[-8,2,5,0],[3,-6,4,1],[7,5,5,2],[-2,8,3,3],[-5,-6,3,4]]){const q=c2&&i%2?c2:c;ctx.fillStyle=shade(q,-30);ctx.fillRect(ox-1,oy-1,s+2,s+2);ctx.fillStyle=q;ctx.fillRect(ox,oy,s,s);ctx.fillStyle='rgba(255,255,255,.45)';ctx.fillRect(ox,oy,1,1)}
 }else if(t==='c'){ctx.strokeStyle='#6a4a24';ctx.lineWidth=5;for(const r of [14,9,4]){ctx.beginPath();ctx.ellipse(0,2,r,r*.7,0,0,7);ctx.stroke()}ctx.strokeStyle='#c8a060';ctx.lineWidth=3;for(const r of [14,9,4]){ctx.beginPath();ctx.ellipse(0,2,r,r*.7,0,0,7);ctx.stroke()}
  ctx.strokeStyle='#c8a060';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(12,4);ctx.quadraticCurveTo(20,14,14,20);ctx.stroke()
 }else if(t==='l'){const c=LOGS[+a].c;for(const [lx,ly] of [[-8,6],[8,6],[0,-6]]){ctx.fillStyle=shade(c,-45);ctx.fillRect(lx-12,ly-6,24,12);ctx.fillStyle=c;ctx.fillRect(lx-11,ly-5,20,10);
   ctx.fillStyle='#e8d0a0';ctx.beginPath();ctx.ellipse(lx+9,ly,4,6,0,0,7);ctx.fill();ctx.strokeStyle=shade(c,-30);ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(lx+9,ly,2,3,0,0,7);ctx.stroke()}
 }else if(t==='h'){const c=ANI[a].c;
  if(b==='0'){ctx.fillStyle='#f0e8d8';ctx.fillRect(4,-14,5,18);ctx.beginPath();ctx.arc(4,-15,3.5,0,7);ctx.arc(9,-15,3.5,0,7);ctx.fill();
   ctx.fillStyle='#7a2a2a';ctx.beginPath();ctx.ellipse(-3,6,14,11,-.5,0,7);ctx.fill();ctx.fillStyle='#d05a5a';ctx.beginPath();ctx.ellipse(-3,6,12,9,-.5,0,7);ctx.fill();
   ctx.fillStyle='#f0b0a0';ctx.beginPath();ctx.ellipse(-6,3,5,3,-.5,0,7);ctx.fill();ctx.fillStyle=c;ctx.fillRect(-14,13,6,4)}
  else{ctx.fillStyle=shade(c,-50);ctx.beginPath();ctx.moveTo(-14,-12);ctx.lineTo(-6,-8);ctx.lineTo(6,-8);ctx.lineTo(14,-12);ctx.lineTo(10,0);ctx.lineTo(15,14);ctx.lineTo(4,10);ctx.lineTo(0,17);ctx.lineTo(-4,10);ctx.lineTo(-15,14);ctx.lineTo(-10,0);ctx.closePath();ctx.fill();
   ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-11,-9);ctx.lineTo(-5,-6);ctx.lineTo(5,-6);ctx.lineTo(11,-9);ctx.lineTo(8,0);ctx.lineTo(12,11);ctx.lineTo(3,8);ctx.lineTo(0,14);ctx.lineTo(-3,8);ctx.lineTo(-12,11);ctx.lineTo(-8,0);ctx.closePath();ctx.fill();
   ctx.fillStyle=shade(c,30);ctx.fillRect(-3,-4,6,10)}
 }else if(t==='e'){const q=PETS[+a];ctx.fillStyle='rgba(159,232,255,.18)';ctx.beginPath();ctx.arc(0,0,19,0,7);ctx.fill();if(q.sk||q.t==='fone')petIcon(+a,1);else drawChar(0,2,12,T[q.t].c,false,q.t,0)
 }
 ctx.restore();
 if(s>=32&&G.gem&&G.gem[id]&&UNQ(id))gemsOf(id).forEach((k,i)=>{ctx.fillStyle=GEMC;ctx.fillRect(x+1,y+1+i*7,6,6);ctx.fillStyle=GMK[k].c;ctx.fillRect(x+2,y+2+i*7,4,4)}); /* the gems in it */
 if((ugUniq(id)||UNQ(id))&&dur(id)<DURMAX){const f=dur(id)/DURMAX;ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(x+4,y+s-6,s-8,4);ctx.fillStyle=f>.5?'#5ac85a':f>.2?'#e8c020':f>0?'#e05030':'#666';ctx.fillRect(x+5,y+s-5,Math.max(f>0?1:0,(s-10)*f),2)}
}

