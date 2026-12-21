/* the workshop (zn 15), east of the forge: a long hall, the benches in the yard, a sheep pen and the rune obelisk */
crrBuild(); /* the recipes use ARMS, ARTS, TRAPS and FURN, made above */
/* ground helpers for the workshop and the forge (it2, 2026-12-09), on 4 px blocks: flagstones of different sizes (a light top edge, dark joints, the odd crack),
   worn patches (dark blocks, thicker in the middle), things scattered on the ground, a soft round stain */
/* a cobbled street or yard: shape(q, ex) draws it (ex: how much wider), first the kerb, then the cobbles */
function cityPave(g,w,h,shape){const mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},e=mk(),eq=e.getContext('2d');eq.fillStyle=eq.strokeStyle='#6a6356';eq.lineCap=eq.lineJoin='round';shape(eq,5);
 const c=mk(),cq=c.getContext('2d');ART.cobble(cq,w,h,CITYC);const m=mk(),mq=m.getContext('2d');mq.fillStyle=mq.strokeStyle='#000';mq.lineCap=mq.lineJoin='round';shape(mq,0);cq.globalCompositeOperation='destination-in';cq.drawImage(m,0,0);g.drawImage(e,0,0);g.drawImage(c,0,0)}
function flagG(g,x0,y0,w,h,pal,gr){const R=Math.random,px=(x,y,ww,hh,c)=>{g.fillStyle=c;g.fillRect(x,y,ww,hh)};
 for(let y=y0;y<y0+h;){const rh=20+4*Math.floor(R()*3);for(let x=x0-4*Math.floor(R()*8);x<x0+w;){const sw=24+4*Math.floor(R()*6),c=pal[Math.floor(R()*pal.length)];px(x,y,sw,rh,c);
   for(let k=0;k<sw*rh/60;k++)px(x+4*Math.floor(R()*sw/4),y+4*Math.floor(R()*rh/4),4,4,shade(c,R()<.5?-9:8));
   px(x,y,sw,2,'rgba(255,240,210,.16)');px(x,y+rh-2,sw,2,gr);px(x+sw-2,y,2,rh,gr);
   if(R()<.1){let cx=x+4+R()*(sw-8),cy=y+2;g.fillStyle=gr;for(let i=0;i<rh/3;i++){g.fillRect(Math.round(cx),Math.round(cy),1,2);cx+=R()*2-1;cy+=2}}
   x+=sw}y+=rh}}
function wearG(g,x,y,rx,ry,a,c){for(let i=0;i<rx*ry/5;i++){const t=Math.random()*6.283,r=Math.sqrt(Math.random());g.fillStyle='rgba('+(c||'80,50,26')+','+(a*(1-r*.8)).toFixed(3)+')';g.fillRect(Math.round((x+Math.cos(t)*rx*r)/4)*4,Math.round((y+Math.sin(t)*ry*r)/4)*4,4,4)}}
function dotsG(g,x,y,rx,ry,n,cs,w,h){for(let i=0;i<n;i++){g.fillStyle=cs[Math.floor(Math.random()*cs.length)];g.fillRect(Math.round(x+(Math.random()-.5)*2*rx),Math.round(y+(Math.random()-.5)*2*ry),w||2,h||2)}}
function blotG(g,x,y,rx,ry,c,a){const gr=g.createRadialGradient(0,0,2,0,0,rx);gr.addColorStop(0,'rgba('+c+','+a+')');gr.addColorStop(1,'rgba('+c+',0)');g.save();g.translate(x,y);g.scale(1,ry/rx);g.fillStyle=gr;g.fillRect(-rx,-rx,rx*2,rx*2);g.restore()}
const WBG=document.createElement('canvas');WBG.width=W;WBG.height=H;
(function(){const g=WBG.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)],px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4)px(x,y,4,4,pick(CITYC));
 /* it2 (2026-12-09): flagstones in the yard; terracotta tiles under the halls, a stone step and a gutter along their front */
 flagG(g,0,216,W,H-216,CITYC,'rgba(60,56,48,.5)'); /* one city: the town's grey stone */
 for(let y=80;y<204;y+=12)for(let x=(y/12%2)*6-12;x<W;x+=12){px(x,y,12,12,pick(['#b0623e','#a85a38','#b86a44','#a35838','#ac6040']));px(x,y,12,1,'rgba(255,220,180,.18)');px(x,y+11,12,1,'rgba(60,24,10,.4)');px(x+11,y,1,12,'rgba(60,24,10,.4)')}
 px(0,80,W,8,'rgba(40,20,8,.3)');px(0,204,W,6,'#d8ccb4');px(0,204,W,1,'rgba(255,255,255,.35)');px(0,209,W,3,'rgba(40,24,10,.35)');px(0,212,W,4,'#7a6450');px(0,212,W,1,'rgba(0,0,0,.35)');px(0,215,W,1,'rgba(255,240,210,.2)');
 /* the way in from the forge (dirt, wearing away into the flagstones), worn stone on across the yard, by Aurelia, and where you stand at each bench */
 cityPave(g,W,H,(q,ex)=>q.fillRect(0,376-ex,W,48+ex*2)); /* the owner (2026-12-13): right across the yard to the street east */
 for(let x=120;x<640;x+=20)wearG(g,x,400-(x>420?(x-420)*.25:0),26,16,.14);wearG(g,560,350,30,16,.14);for(let x=40;x<780;x+=40)wearG(g,x,228,22,8,.1);
 for(const k in WST){const s=WST[k];if(s.z||k==='obelisk')continue;wearG(g,s.x,s.y+20,24,10,.2)}
 /* it2: the paving fades into the grass at the edges (keep: where buildings stand; sides: which edges fade) */
 const fade=(ox,oy,keep,sides)=>{for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4){let d=1e9;if(sides.includes('n'))d=Math.min(d,y);if(sides.includes('s'))d=Math.min(d,H-4-y);if(sides.includes('e'))d=Math.min(d,W-4-x);if(sides.includes('w'))d=Math.min(d,x);
   if(d>=150||keep.some(([a,b,c,e])=>x>=a&&x<a+c&&y>=b&&y<b+e))continue;const v=d/150+(ART.fbm((x+ox)/70,(y+oy)/70,21)-.5)*.9+(Math.random()-.5)*.14;
   const gr=()=>px(x,y,4,4,ART.gcol(ox+x+2,oy+y+2,ART.fbm((x+ox)/110,(y+oy)/110,1)*1.25-.12+(Math.random()-.5)*.22));
   if(v<.3)gr();else if(v<.7){const k=(v-.3)/.4;if(Math.random()>k)gr();else if(Math.random()>k)px(x,y,4,4,pick(['#9a8a64','#8a7a58','#a49470','#7e7050']))}}};
 fade(0,1120,[[0,0,800,215]],'nse');
 /* what each bench leaves on the ground: fleece, threads, feathers, shavings, clay, soot and shards; a rug at the jeweller's */
 {const S=WST;dotsG(g,S.spin.x,S.spin.y+8,34,18,26,['#f4f0e6','#e8e2d4']);dotsG(g,S.loom.x,S.loom.y+8,34,16,18,['#f4f0e6','#c84a3a','#3a6ab0']);
  dotsG(g,S.sew.x,S.sew.y+10,30,14,16,['#c83a8a','#3a6ab0','#e8c040'],1,3);dotsG(g,S.fletch.x,S.fletch.y+10,34,16,22,['#f0ece0','#c83a2a','#d8b880'],3,1);
  dotsG(g,S.wood.x,S.wood.y+6,38,18,60,['#e8d098','#d8b878','#f0dca8']);dotsG(g,S.potter.x,S.potter.y+4,30,16,30,['#8a5a3a','#7a4a2e','#9a6a4a'],4,4);
  blotG(g,S.kiln.x,S.kiln.y+4,50,26,'30,22,18',.5);dotsG(g,S.kiln.x,S.kiln.y+14,34,14,24,['#6a6a6a','#8a8a88','#a85a32']);
  {const s=S.jewel;px(s.x-24,s.y+10,48,18,'#c8a040');px(s.x-22,s.y+12,44,14,'#5a2a6a');for(let x=s.x-18;x<s.x+18;x+=8)px(x,s.y+17,4,4,'#c8a040')}}
 /* the air obelisk's circle: rings of pale stone in the grass, with wind swirls set into it in blue-white */
 {const cx=WST.obelisk.x,cy=WST.obelisk.y-2;for(let y=cy-60;y<cy+60;y+=4)for(let x=cx-68;x<cx+68;x+=4){const dx=x+2-cx,dy=(y+2-cy)*1.15,d=Math.hypot(dx,dy);if(d>64)continue;
   const a=Math.atan2(dy,dx),rg=d<22?0:d<42?1:d<54?2:3,seg=Math.floor((a+Math.PI)/(Math.PI*2)*[1,12,1,24][rg]);
   let c=rg===2?'#9aa8b4':pick(['#c8ccd0','#bec4c8','#d0d4d6','#c4c8cc']);if(rg!==2&&seg%2)c=shade(c,-8);if(Math.abs(d-22)<2||Math.abs(d-42)<2||Math.abs(d-54)<1.5||d>61)c='#8a9098';px(x,y,4,4,c)}
  g.strokeStyle='#e8f6ff';g.lineWidth=2;for(let i=0;i<10;i++){const a=i/10*Math.PI*2,gx=cx+Math.cos(a)*48,gy=cy+Math.sin(a)*48/1.15;g.beginPath();g.arc(gx,gy,3.4,a,a+4.2);g.stroke()}
  g.strokeStyle='rgba(232,246,255,.7)';g.lineWidth=2;g.beginPath();for(let k=0;k<=40;k++){const a=k/40*Math.PI*3.2,r=4+k*.42;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r/1.15)}g.stroke()}
 {const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(WBG,0,0);TGRZ[15]=c} /* 3D: the paving before the hall and benches */
 /* the hall: plastered walls, shelves of goods, columns and a tiled roof */
 px(0,44,W,156,'#e0d0b0');px(0,44,W,4,'#c8b898');for(let x=20;x<W;x+=140){px(x,90,100,4,'#6a4424');px(x,140,100,4,'#6a4424');
  for(let k=0;k<6;k++){px(x+6+k*16,76,10,14,pick(['#a85a32','#c8a060','#6a8ae8','#e8e0c0','#7a4a8a']));px(x+6+k*16,126,10,14,pick(['#a85a32','#8a5a3a','#d8d8f0','#2ab05a','#e0283a']))}}
 for(let x=30;x<W;x+=128){px(x,46,20,154,'#f0e8d8');px(x+4,46,2,154,'#d0c4ae');px(x+14,46,2,154,'#d0c4ae');px(x-4,192,28,8,'#f0e8d8')}
 g.fillStyle='#9a3a22';g.fillRect(0,0,W,46);for(let x=0;x<W;x+=12){px(x,0,10,44,'#b84a2a');px(x,40,10,6,'#7a2a18')}
 g.font='bold 11px "Courier New",monospace';g.textAlign='center';px(330,8,140,22,'#5a3a1e');px(332,10,136,18,'#7a5634');g.fillStyle='#f8e0a0';g.fillText('WORKSHOP',400,23);
 /* the benches */
 const S=WST;let s=S.spin;g.strokeStyle='#5a3a1e';g.lineWidth=3;g.beginPath();g.arc(s.x-6,s.y-32,17,0,7);g.stroke();g.lineWidth=1;for(let a=0;a<6;a++){g.beginPath();g.moveTo(s.x-6,s.y-32);g.lineTo(s.x-6+Math.cos(a)*17,s.y-32+Math.sin(a)*17);g.stroke()}
  px(s.x-22,s.y-12,34,6,'#6a4424');px(s.x-20,s.y-8,4,10,'#5a3a1e');px(s.x+6,s.y-8,4,10,'#5a3a1e');px(s.x+12,s.y-34,4,28,'#6a4424');px(s.x+10,s.y-38,10,6,'#e8e0c0');
 s=S.loom;px(s.x-30,s.y-60,6,58,'#6a4424');px(s.x+24,s.y-60,6,58,'#6a4424');px(s.x-30,s.y-60,60,6,'#8a5e34');px(s.x-30,s.y-14,60,6,'#8a5e34');
  for(let x=s.x-22;x<s.x+24;x+=4)px(x,s.y-54,1,40,'#e8e0c8');px(s.x-24,s.y-40,48,22,'#c8b0a0');for(let y=s.y-40;y<s.y-18;y+=4)px(s.x-24,y,48,1,'#a89080');
 s=S.sew;px(s.x-32,s.y-26,64,8,'#8a5e34');px(s.x-30,s.y-18,4,16,'#5a3a1e');px(s.x+26,s.y-18,4,16,'#5a3a1e');px(s.x-24,s.y-34,24,10,'#8a2a1e');px(s.x+4,s.y-32,20,8,'#e8e0c8');px(s.x+14,s.y-38,8,6,'#c83a8a');px(s.x+17,s.y-44,1,8,'#ddd');
 s=S.fletch;px(s.x-32,s.y-26,64,8,'#8a5e34');px(s.x-30,s.y-18,4,16,'#5a3a1e');px(s.x+26,s.y-18,4,16,'#5a3a1e');g.strokeStyle='#7a5430';g.lineWidth=3;g.beginPath();g.arc(s.x-6,s.y-34,14,-2.3,-.8);g.stroke();g.strokeStyle='#e8e0c0';g.lineWidth=1;g.beginPath();g.moveTo(s.x-16,s.y-44);g.lineTo(s.x+4,s.y-44);g.stroke();
  for(let k=0;k<5;k++){px(s.x+12+k*3,s.y-44,1,18,'#c8a070');px(s.x+11+k*3,s.y-46,3,3,'#8a8a92')}
 s=S.jewel;px(s.x-28,s.y-26,56,8,'#5a3a2a');px(s.x-26,s.y-18,4,16,'#3a2a1a');px(s.x+22,s.y-18,4,16,'#3a2a1a');px(s.x-20,s.y-30,40,4,'#2a2030');for(const [dx,c] of [[-14,'#3a6ae8'],[-6,'#2ab05a'],[2,'#e0283a'],[10,'#e8f4ff']])px(s.x+dx,s.y-32,4,4,c);px(s.x+18,s.y-44,3,14,'#888');px(s.x+14,s.y-48,10,6,'#ffd860');
 s=S.potter;g.fillStyle='#6a5a4a';g.beginPath();g.ellipse(s.x,s.y-12,22,8,0,0,7);g.fill();g.fillStyle='#8a7a6a';g.beginPath();g.ellipse(s.x,s.y-16,20,7,0,0,7);g.fill();px(s.x-8,s.y-30,16,14,'#9a6a4a');px(s.x-6,s.y-32,12,3,'#b08060');px(s.x+24,s.y-10,14,8,'#5a3a1e');
 s=S.kiln;g.fillStyle='#7a3a22';g.beginPath();g.ellipse(s.x,s.y-6,30,40,0,Math.PI,0);g.fill();g.fillStyle='#9a4a32';g.beginPath();g.ellipse(s.x,s.y-6,26,36,0,Math.PI,0);g.fill();g.fillStyle='#140a06';g.beginPath();g.ellipse(s.x,s.y-6,12,16,0,Math.PI,0);g.fill();px(s.x+10,s.y-56,8,18,'#7a3a22');
 s=S.wood;px(s.x-34,s.y-24,68,8,'#9a6e44');px(s.x-32,s.y-16,4,14,'#5a3a1e');px(s.x+28,s.y-16,4,14,'#5a3a1e');for(let k=0;k<3;k++)px(s.x-28,s.y-32-k*5,40,4,['#c89a60','#b88a50','#d8aa70'][k]);px(s.x+16,s.y-40,3,14,'#8a8a92');px(s.x+12,s.y-28,12,3,'#5a3a1e');
 s=S.obelisk;px(s.x-24,s.y-10,48,10,'#8a8478');px(s.x-20,s.y-14,40,6,'#a8a294');g.fillStyle='#5a5a6a';g.beginPath();g.moveTo(s.x-14,s.y-14);g.lineTo(s.x-10,s.y-104);g.lineTo(s.x+10,s.y-104);g.lineTo(s.x+14,s.y-14);g.fill();
  g.fillStyle='#7a7a8a';g.beginPath();g.moveTo(s.x-10,s.y-104);g.lineTo(s.x,s.y-120);g.lineTo(s.x+10,s.y-104);g.fill();px(s.x-10,s.y-104,4,90,'#6a6a7a');
 /* the sheep pen */
 /* labels */
 g.font='bold 9px "Courier New",monospace';for(const k in S){if(S[k].z)continue;const q=S[k],ly=k==='obelisk'?q.y-126:k==='loom'?q.y-66:k==='spin'?q.y-54:k==='kiln'?q.y-64:q.y-52;g.fillStyle='#000';g.fillText(q.n.toUpperCase(),q.x+1,ly+1);g.fillStyle='#f8e0a0';g.fillText(q.n.toUpperCase(),q.x,ly)}
 px(20,350,4,22,'#5e3e22');px(4,340,62,15,'#3a2414');px(5,341,60,13,'#7a5634');g.fillStyle='#000';g.fillText('< FORGE',36,351);g.fillStyle='#f8e0a0';g.fillText('< FORGE',35,350);
})();
function drawWork(){const t=performance.now()/1000;ctx.drawImage(bgz(WBG,15),0,0);if(V3W)work3(t);else{
 {const s=WST.kiln,f=Math.sin(t*9)*.5+Math.sin(t*13.7)*.5,gl=ctx.createRadialGradient(s.x,s.y-12,3,s.x,s.y-12,60);gl.addColorStop(0,'rgba(255,150,60,.35)');gl.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=gl;ctx.fillRect(s.x-60,s.y-72,120,120);
  ctx.fillStyle='#ff8a20';ctx.beginPath();ctx.moveTo(s.x-9,s.y-6);ctx.quadraticCurveTo(s.x-3+f*2,s.y-16,s.x,s.y-20+f*3);ctx.quadraticCurveTo(s.x+4,s.y-14,s.x+9,s.y-6);ctx.fill()}
 {const s=WST.obelisk,g=.5+.5*Math.sin(t*2),on=CRP&&CRR[CRP.r].st==='obelisk',gl=ctx.createRadialGradient(s.x,s.y-60,4,s.x,s.y-60,on?110:80);gl.addColorStop(0,'rgba(140,200,255,'+((on?.45:.25)*g+.1)+')');gl.addColorStop(1,'rgba(140,200,255,0)');ctx.fillStyle=gl;ctx.fillRect(s.x-110,s.y-170,220,220);
  ctx.fillStyle='rgba(170,230,255,'+(.5+.5*g)+')';for(const [dy,w] of [[-90,8],[-74,10],[-58,8],[-42,10],[-26,8]])ctx.fillRect(s.x-w/2,s.y+dy,w,2);
  for(let k=0;k<3;k++){const ph=(t*.5+k*.33)%1;ctx.fillStyle='rgba(190,240,255,'+(1-ph)+')';ctx.fillRect(s.x-12+k*12+Math.sin(ph*7+k)*4,s.y-20-ph*90,2,2)}}}
 const nr=near(),all=NPCS.filter(n=>n.z===15).map(n=>({y:n.y,f:()=>drawNpc(n,n===nr)}));
 if(ONLINE){for(const p of PL)if(inTown(p)&&p.zn===15){all.push({y:p.y,f:()=>{drawPlayer(p,true);if(p.busy&&p!==P)tx('...',p.x,p.y-46,'#fff',14,'center')}});if(!p.busy)petFollow(p,all)}}
 else if(P.zn===DZ){all.push({y:P.y,f:()=>drawPlayer(P,true)});petFollow(P,all)}
 all.sort((a,b)=>a.y-b.y).forEach(o=>o.f());if(!nr)drawChop();
 zt(()=>tx('THE WORKSHOP',W/2,20,'#f8e0a0',14,'center'));
 zt(()=>tx(nr?'[E] or click: talk to '+nr.n+' ('+nr.r+')':'Craft at the benches and make runes at the obelisk. The forge is west.',W/2,H-16,'#ff0',12,'center'))}
/* the forge (zn 14), drawn once: a Roman courtyard of pale paving and a mosaic, a portico with a brick furnace, the anvil and trough, Marcus's stall */
const FBG=document.createElement('canvas');FBG.width=W;FBG.height=H;
(function(){const g=FBG.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)],px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 flagG(g,0,0,W,H,CITYC,'rgba(60,56,48,.5)'); /* one city (it2): the same grey flagstones as the workshop */
 /* it2: the paving fades into the grass at the edges (keep: where buildings stand; sides: which edges fade) */
 const fade=(ox,oy,keep,sides)=>{for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4){let d=1e9;if(sides.includes('n'))d=Math.min(d,y);if(sides.includes('s'))d=Math.min(d,H-4-y);if(sides.includes('e'))d=Math.min(d,W-4-x);if(sides.includes('w'))d=Math.min(d,x);
   if(d>=150||keep.some(([a,b,c,e])=>x>=a&&x<a+c&&y>=b&&y<b+e))continue;const v=d/150+(ART.fbm((x+ox)/70,(y+oy)/70,21)-.5)*.9+(Math.random()-.5)*.14;
   const gr=()=>px(x,y,4,4,ART.gcol(ox+x+2,oy+y+2,ART.fbm((x+ox)/110,(y+oy)/110,1)*1.25-.12+(Math.random()-.5)*.22));
   if(v<.3)gr();else if(v<.7){const k=(v-.3)/.4;if(Math.random()>k)gr();else if(Math.random()>k)px(x,y,4,4,pick(['#9a8a64','#8a7a58','#a49470','#7e7050']))}}};
 fade(-800,1120,[[40,0,330,260],[540,0,260,250]],'ns');
 /* the road in from the quarry */
 cityPave(g,W,H,(q,ex)=>q.fillRect(376-ex,0,48+ex*2,310)); /* the owner (2026-12-13): on down to the mosaic */
 cityPave(g,W,H,(q,ex)=>{q.lineWidth=46+ex*2;q.lineCap=q.lineJoin='round';q.beginPath();q.moveTo(-30,284);q.lineTo(300,292);q.lineTo(350,330);q.stroke()}); /* and west, out through the west gate */
 cityPave(g,W,H,(q,ex)=>q.fillRect(440,378-ex,W-440,48+ex*2)); /* and east to the workshop, right up to the mosaic, which lies on its end (it2, 2026-12-20) */
 /* a mosaic in the middle of the courtyard: rings of red, white and black tesserae */
 for(let y=300;y<460;y+=4)for(let x=320;x<480;x+=4){const d=Math.hypot(x+2-400,(y+2-380)*1.15);if(d>78)continue;
  const c=d>72?'#2a2420':d>64?'#e8dcc4':d>58?'#a8382a':d>40?((Math.floor((Math.atan2(y-380,x-400)+3.2)*4)%2)?'#e8dcc4':'#c8a060'):d>34?'#2a2420':d>12?'#a8382a':'#e8c040';px(x,y,4,4,c);if(Math.random()<.2)px(x,y,4,1,'rgba(0,0,0,.12)')}
 /* it2 (2026-12-09): the portico's shadow, soot and coal dust before the furnace, scale round the anvil, wet stone by the trough; a worn path east to the
    workshop (dirt, like the road from the quarry) and worn stone down from the road, in front of the stall and where you stand to work */
 px(56,250,300,4,'rgba(30,18,8,.22)');blotG(g,206,262,96,40,'28,20,14',.6);
 {const R=Math.random;for(let i=0;i<40;i++){const a=R()*6.283,r=R();px(206+Math.cos(a)*r*80,262+Math.sin(a)*r*30,1,1,pick(['#2a2420','#3a3430']))}
  blotG(g,480,322,46,22,'30,26,24',.4);for(let i=0;i<46;i++){const a=R()*6.283,r=Math.sqrt(R());px(480+Math.cos(a)*r*46,322+Math.sin(a)*r*22,2,1,pick(['#2a2a30','#4a4a52','#6a5a50']))}}
 blotG(g,549,332,48,24,'60,80,96',.35);
 for(let y=150;y<300;y+=16)wearG(g,400+(Math.random()-.5)*8,y,24,12,.12);wearG(g,668,246,50,14,.12);wearG(g,480,344,30,12,.16);wearG(g,205,288,40,14,.12);
 {const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(FBG,0,0);TGRZ[14]=c} /* 3D: the courtyard before the portico */
 /* the portico: a stepped platform, the brick back wall, the furnace's dome, marble columns and a red tiled roof */
 px(56,214,300,30,'#d8ccb4');px(56,214,300,4,'#ece4d0');px(60,236,292,8,'#b8ac94');
 for(let y=70;y<214;y+=8)for(let x=66;x<346;x+=16)px(x+(y/8%2)*8,y,15,7,pick(['#a8543a','#9a4a32','#b05c40']));
 px(66,184,280,30,'#d8ccb4');px(66,184,280,3,'#ece4d0');
 g.fillStyle='#6a2a18';g.beginPath();g.ellipse(205,206,72,94,0,Math.PI,0);g.fill();g.fillStyle='#8a3a22';g.beginPath();g.ellipse(205,206,66,88,0,Math.PI,0);g.fill();
 for(let r=0;r<9;r++)for(let k=0;k<10;k++){const bx=139+k*14+(r%2?7:0),by=124+r*10;if(Math.hypot(bx+6-205,(by-206)*66/88)<62)px(bx,by,13,1,'#6a2a18')}
 g.fillStyle='#140a06';g.beginPath();g.ellipse(205,214,30,40,0,Math.PI,0);g.fill();px(171,206,68,10,'#4a2a1a');
 px(226,40,22,90,'#7a3a22');px(230,40,14,90,'#9a4a32');px(222,34,30,8,'#5a2a18');
 for(const cx of [80,330]){px(cx-12,62,24,152,'#e8e0d0');for(let k=-8;k<=8;k+=5)px(cx+k,66,2,146,'#c8bca8');px(cx-16,56,32,8,'#f0e8d8');px(cx-16,206,32,8,'#f0e8d8')}
 px(52,48,308,14,'#f0e8d8');px(52,58,308,4,'#c8bca8');
 g.fillStyle='#9a3a22';g.beginPath();g.moveTo(44,50);g.lineTo(206,8);g.lineTo(368,50);g.fill();g.fillStyle='#b84a2a';g.beginPath();g.moveTo(56,46);g.lineTo(206,14);g.lineTo(356,46);g.fill();
 for(let k=0;k<10;k++){const x=70+k*28;px(x,46-Math.max(0,14-Math.abs(x-206)*.2),3,4,'#7a2a18')}
 px(232,8,18,26,'#7a3a22');px(234,8,14,26,'#9a4a32'); /* the chimney through the roof */
 g.font='bold 10px "Courier New",monospace';g.textAlign='center';g.fillStyle='#5a3a1a';g.fillText('FABRICA',206,40);
 /* coal and ore heaps, bellows */
 for(const [x,y,c] of [[110,262,'#262626'],[300,262,'#a85a40']])for(let i=0;i<18;i++)px(x-16+Math.random()*32,y-Math.random()*12+Math.abs(i-9),6,5,i%3?c:shade(c,30));
 px(262,170,30,16,'#6a4424');px(264,172,26,4,'#8a5e34');px(256,176,8,4,'#4a3018');
 /* the anvil on its stone block, and the quenching trough */
 px(456,304,48,20,'#8a8478');px(456,304,48,3,'#a8a294');
 g.fillStyle='#26262c';g.beginPath();g.moveTo(446,292);g.lineTo(504,292);g.lineTo(514,288);g.lineTo(500,302);g.lineTo(490,302);g.lineTo(488,306);g.lineTo(470,306);g.lineTo(468,302);g.lineTo(456,302);g.closePath();g.fill();px(448,290,54,4,'#5a5a64');px(450,290,30,1,'#8a8a94');
 px(522,314,54,26,'#6a5a48');px(526,318,46,16,'#3a6a8a');px(526,318,46,3,'#5a8aaa');
 /* a rack of blades and a red shield */
 px(430,214,80,6,'#6a4424');px(434,220,4,40,'#5a3a1e');px(502,220,4,40,'#5a3a1e');
 for(let k=0;k<4;k++){const x=444+k*14;px(x,184,4,32,'#c8c8d0');px(x+1,184,1,30,'#f0f0f8');px(x-3,212,10,3,'#a88a30');px(x,215,4,8,'#5a3a1e')}
 px(528,200,24,34,'#8a1a14');px(530,202,20,30,'#b02820');px(538,208,4,18,'#e8c040');px(532,215,16,4,'#e8c040');
 /* Marcus's stall: posts, a striped awning and a table of bars */
 for(const x of [572,764])px(x,112,6,120,'#5a3a1e');
 for(let k=0;k<12;k++){g.fillStyle=k%2?'#f0e8d8':'#a8281e';g.beginPath();g.moveTo(566+k*17,104);g.lineTo(583+k*17,104);g.lineTo(583+k*17,130);g.lineTo(566+k*17,130);g.fill()}
 px(566,100,204,6,'#7a1a14');for(let k=0;k<12;k++){g.fillStyle=k%2?'#e8e0d0':'#9a2018';g.beginPath();g.arc(574+k*17,130,8.5,0,Math.PI);g.fill()}
 px(590,196,160,24,'#6a4424');px(590,196,160,4,'#8a5e34');
 for(const [x,c] of [[600,'#c08040'],[624,'#8a8a92'],[648,'#f0c828'],[672,'#6070e0'],[696,'#3aa060'],[720,'#45d0e8']]){px(x,188,18,8,shade(c,-30));px(x+2,186,14,6,c)}
 /* amphorae, cypresses and the sign back north */
 for(const [x,y] of [[770,300],[760,340],[776,372]]){g.fillStyle='#a85a32';g.beginPath();g.ellipse(x,y,10,15,0,0,7);g.fill();px(x-3,y-22,6,8,'#a85a32');px(x-6,y-24,12,3,'#8a4a2a');px(x-4,y-6,3,10,'rgba(255,255,255,.15)')}
 for(const [x,y] of [[40,330],[44,450],[760,470],[640,520],[150,520]]){px(x-3,y+20,6,10,'#4a3018');g.fillStyle='#1e3a22';g.beginPath();g.ellipse(x,y-6,13,32,0,0,7);g.fill();g.fillStyle='#2a4e2c';g.beginPath();g.ellipse(x-3,y-10,8,24,0,0,7);g.fill()}
 px(445,40,4,22,'#5e3e22');px(418,30,62,15,'#3a2414');px(419,31,60,13,'#7a5634');g.font='bold 9px "Courier New",monospace';g.fillStyle='#000';g.fillText('QUARRY ^',450,41);g.fillStyle='#f8e0a0';g.fillText('QUARRY ^',449,40);
})();
function drawForgeZ(){const t=performance.now()/1000;ctx.drawImage(bgz(FBG,14),0,0);
 if(V3W)forge3(t);else{const f=Math.sin(t*9)*.5+Math.sin(t*13.7)*.5,hot=SMP&&SMP.k==='f',gl=ctx.createRadialGradient(205,200,6,205,200,hot?180:140);gl.addColorStop(0,'rgba(255,150,60,'+(.32+.06*f)+')');gl.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=gl;ctx.fillRect(25,40,360,330);
  ctx.fillStyle='#ff7a20';ctx.beginPath();ctx.moveTo(181,214);ctx.quadraticCurveTo(193+f*3,184,205,176+f*6);ctx.quadraticCurveTo(217,190,229,214);ctx.fill();
  ctx.fillStyle='#ffd060';ctx.beginPath();ctx.moveTo(193,214);ctx.quadraticCurveTo(201-f*2,196,206,190-f*4);ctx.quadraticCurveTo(212,202,217,214);ctx.fill();
  for(let k=0;k<4;k++){const ph=(t*.35+k*.25)%1;ctx.fillStyle='rgba(110,110,110,'+(.45*(1-ph))+')';ctx.beginPath();ctx.arc(241+Math.sin(ph*6+k)*6,4-ph*40,5+ph*12,0,7);ctx.fill()}
  for(let k=0;k<3;k++){const ph=(t*.8+k*.33)%1;ctx.fillStyle='rgba(255,'+(160+k*30)+',60,'+(1-ph)+')';ctx.fillRect(196+k*8+Math.sin(ph*9)*6,206-ph*40,2,2)}
  ctx.fillStyle='rgba(255,255,255,'+(.12+.08*Math.sin(t*2))+')';ctx.fillRect(530,321,20+Math.sin(t*1.3)*8,1)}
 const nr=near(),all=NPCS.filter(n=>n.z===14).map(n=>({y:n.y,f:()=>drawNpc(n,n===nr)}));
 if(ONLINE){for(const p of PL)if(inTown(p)&&p.zn===14){all.push({y:p.y,f:()=>{drawPlayer(p,true);if(p.busy&&p!==P)tx('...',p.x,p.y-46,'#fff',14,'center')}});if(!p.busy)petFollow(p,all)}}
 else if(P.zn===DZ){all.push({y:P.y,f:()=>drawPlayer(P,true)});petFollow(P,all)}
 all.sort((a,b)=>a.y-b.y).forEach(o=>o.f());if(!nr)drawChop();
 zt(()=>tx('THE FORGE',W/2,20,'#f8e0a0',14,'center'));
 zt(()=>tx(nr?'[E] or click: talk to '+nr.n+' ('+nr.r+')':'Smelt at the furnace, smith at the anvil. Quarry north, workshop east.',W/2,H-16,'#ff0',13,'center'))}
/* the mine's levels (zn 10-13): dark rock, torches, ore rocks, a way up and a hole down. Drawn once each into CBG */
const CBG=[],CTORCH=[[40,70],[760,70],[40,500],[400,40]],ctor=z=>z===19?[[40,70],[760,40],[1560,70],[40,780],[800,800],[1560,780],[400,40],[1200,40]]:CTORCH,CPAL={[MGZ]:['#3a2624','#34211f','#40292a','#2e1c1a','#1a0e0c'],[DKM]:['#38402e','#343c2a','#3c4432','#303826','#181e12'],[DKM+1]:['#2e4038','#2a3c34','#32443c','#263830','#10201a'],[DKM+2]:['#26363e','#22323a','#2a3a42','#1e2e36','#0c181e'],34:['#3a3450','#36304a','#3e3856','#322c46','#1c1830'],10:['#4a4038','#463c34','#4e443a','#42382f','#2a221c'],11:['#3c3c40','#38383c','#404044','#343438','#1c1c20'],12:['#34404a','#303c46','#38444e','#2c3842','#18202a'],13:['#3e3448','#3a3044','#42384c','#362c40','#1e1626'],19:['#2e3a2e','#2a362a','#323e30','#263226','#141c14']}; /* 19: the old shaft, damp and mossy */
for(const z of [10,11,12,13,19,34,DKM,DKM+1,DKM+2,MGZ]){const W=zW(z),H=zH(z),CTORCH=ctor(z),c=CBG[z]=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),C=CPAL[z],pick=a=>a[Math.floor(Math.random()*a.length)],px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)};
 for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4)px(x,y,4,4,pick(C.slice(0,4)));
 for(let i=0;i<60*(W*H)/(800*560);i++)px(Math.random()*W,Math.random()*H,6,4,'rgba(0,0,0,.2)');
 /* the walls round the edge */
 for(let x=0;x<W;x+=4){const t=30+Math.sin(x*.07)*8+Math.sin(x*.19)*5,b=14+Math.sin(x*.11)*5;px(x,0,4,t,C[4]);px(x,t-4,4,4,'rgba(255,255,255,.06)');px(x,H-b,4,b,C[4])}
 for(let y=0;y<H;y+=4){const l=10+Math.sin(y*.09)*5;px(0,y,l,4,C[4]);px(W-l,y,l,4,C[4])}
 for(let i=0;i<10*(W*H)/(800*560);i++){const x=40+Math.random()*(W-80),y=60+Math.random()*(H-100);if(Math.hypot(x-120,y-110)<70||Math.hypot(x-680,y-470)<70)continue;g.fillStyle=C[4];g.beginPath();g.moveTo(x-7,y+6);g.lineTo(x,y-16);g.lineTo(x+7,y+6);g.fill()}
 if(z>=12)for(let i=0;i<(z===34?60:14);i++){const x=20+Math.random()*760,y=Math.random()<.5?20+Math.random()*16:H-24;px(x,y,4,8,z===12?'#6a9ae8':DKZ(z)?(i%2?'#3aa060':'#45d0e8'):z===MGZ?(i%2?'#ff7a20':'#ffc040'):z===34?(i%3?'#b89cff':'#8ad8ff'):'#c070f0');px(x+1,y+1,2,3,'rgba(255,255,255,.6)')}
 /* the way up: a ladder in the light from outside (level 1), or a rope from the level above */
 if(z===19)for(let i=0;i<48;i++){const x=60+Math.random()*(W-120),y=60+Math.random()*(H-120);px(x,y-30,6,60,'#4a3420');px(x-14,y-34,34,6,'#5a4028')} /* old props, half rotten */
 if(caveOut(z)){const gr=g.createRadialGradient(120,90,4,120,90,80);gr.addColorStop(0,'rgba(255,240,190,.45)');gr.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=gr;g.fillRect(30,0,180,200)} /* the ladder and rope stand up in 3D */
 else{g.fillStyle='#000';g.beginPath();g.ellipse(120,30,26,10,0,0,7);g.fill()}
 if(z===MGZ)magFloor(g);
 if(z===13){const gr=g.createRadialGradient(680,470,6,680,470,110);gr.addColorStop(0,'rgba(255,140,40,.6)');gr.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=gr;g.fillRect(560,350,240,210);for(let i=0;i<16;i++){const a=i*.9,r=24+i*4;px(680+Math.cos(a)*r,474+Math.sin(a)*r*.6,8,3,i%2?'#ff7a20':'#ffc040')}}
 /* the hole down, with a wooden frame */
 if(CAVE[z].dn){g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(680,476,44,22,0,0,7);g.fill();/* the tunnel mouth stands over it in 3D (tunnel3) */
  }
 g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#d8c8a0';g.fillText(caveOut(z)?'OUT':'UP',120,140);if(CAVE[z].dn)g.fillText(z===13?'':'DOWN',680,508);
}
