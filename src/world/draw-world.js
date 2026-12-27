/* the world in 3D: the ground of every area near you flat, then everything standing (players, villagers, pets, trees) upright */
/* day and night (it2, 2026-12-08: 1a 2a 3a 4a): a 20-minute day, 15 of daylight and 5 of night, outside only (not the dungeons, mines or houses).
   Drawing only: the time comes from the clock, so everyone online shares it. The Dark Oak Forest (18) is always at twilight.
   At night the world darkens and turns blue, and lamps, windows and fires glow (LIT: lights saved while drawing, in screen pixels) */
const DNL=1200,DNTW=.5;let LIT=[],DNX=null; /* DNX: a fixed time of day for tests and pictures (0..1) */
const dnPhase=()=>DNX!=null?DNX:(Date.now()/1000%DNL)/DNL;
function dnDark(){const p=dnPhase(),q=p<.5?p+1:p;return q<.73?0:q<.77?(q-.73)/.04:q<.98?1:q<1.02?1-(q-.98)/.04:0}
const isNight=()=>dnDark()>.5;
function litW(wx,wy,h,r,c){if(LIT.length>160||c!=='180,110,255'&&c!==FOLC&&c!=='255,60,20'&&rlIn(P))return; /* (in the Forgotten Realm only its portal shines) */const [sx,sy]=w2s(wx+OX3,wy+OY3);LIT.push({x:sx,y:sy-h*ZM*.85,r:r*ZM/2,c})} /* a light at a world spot, h up */
function litHere(x,y,h,r,c){if(LIT.length>160)return;const m=ctx.getTransform();LIT.push({x:(m.a*x+m.c*y+m.e)/SCL-VX,y:(m.b*x+m.d*y+m.f)/SCL-h*ZM*.85,r:r*ZM/2,c})} /* the same, inside U3 */
function drawNight(){let d=dnDark();if(P&&P.zn===18)d=Math.max(d,DNTW);d=Math.max(d,vhDark()); /* it is always dusk round Castle Draymoor */if(rlIn(P))d=.34; /* it is always the same grey hour there */if(d<=0)return;
 ctx.fillStyle='rgba(8,14,44,'+(.58*d)+')';ctx.fillRect(-VX,0,VWD(),H);
 const p=dnPhase(),q=p<.5?p+1:p,warm=Math.max(0,1-Math.abs(q-.75)/.03,1-Math.abs(q-1)/.03);if(warm>0){ctx.fillStyle='rgba(255,120,50,'+(.1*warm)+')';ctx.fillRect(-VX,0,VWD(),H)}
 const o=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';const t=performance.now()/1000;
 for(const l of LIT){if(l.x<-l.r-VX||l.x>VWD()-VX+l.r||l.y<-l.r||l.y>H+l.r)continue;const f=1+.06*Math.sin(t*7+l.x),g=ctx.createRadialGradient(l.x,l.y,1,l.x,l.y,l.r*f);
  g.addColorStop(0,'rgba('+l.c+','+(.55*d)+')');g.addColorStop(.4,'rgba('+l.c+','+(.2*d)+')');g.addColorStop(1,'rgba('+l.c+',0)');ctx.fillStyle=g;ctx.fillRect(l.x-l.r*f,l.y-l.r*f,l.r*2*f,l.r*2*f)}
 ctx.globalCompositeOperation=o}
const GLC=[['#7ae8ff','#d8f8ff'],['#c08aff','#f0e0ff'],['#6affc8','#e0fff4'],['#ffb0e8','#fff0fa']];
let GLBB=null; /* the box round the glowing floor: far from it there is nothing to look through (it2: lag) */
function glowFloor(px,py){/* (on a hill, moved up with it) */if(!GLOWF.length)return;if(!GLBB||GLBB.f!==GLOWF){GLBB={f:GLOWF,x0:1e9,x1:-1e9,y0:1e9,y1:-1e9};for(const [x,y] of GLOWF){GLBB.x0=Math.min(GLBB.x0,x);GLBB.x1=Math.max(GLBB.x1,x);GLBB.y0=Math.min(GLBB.y0,y);GLBB.y1=Math.max(GLBB.y1,y)}}if(px<GLBB.x0-760||px>GLBB.x1+760||py<GLBB.y0-640||py>GLBB.y1+640)return;const t=performance.now()/1000,oc=ctx.globalCompositeOperation;
 for(const [x0,y0,k,c,ph] of GLOWF){if(Math.abs(x0-px)>760*VFR||Math.abs(y0-py)>640*VFR)continue;const [hx,hy]=hlOff(x0,y0),x=x0+hx,y=y0+hy;const [a,b]=GLC[c],p=.6+.4*Math.sin(t*1.6+ph);
  if(k){ctx.fillStyle='#e8e0d0';ctx.fillRect(x-1,y-1,2,5);ctx.fillRect(x+4,y+1,2,4);ctx.fillStyle=a;ctx.beginPath();ctx.ellipse(x,y-2,4,3,0,0,7);ctx.ellipse(x+5,y,3,2.4,0,0,7);ctx.fill();ctx.fillStyle=b;ctx.fillRect(x-1,y-3,2,1)} /* mushrooms */
  else{ctx.fillStyle='#2a7a4a';ctx.fillRect(x,y-2,1,4);for(let i=0;i<5;i++){ctx.fillStyle=i%2?a:b;ctx.fillRect(x-3+i*1.5,y-4+(i%2)*2,2,2)}} /* flowers */
  ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(x,y-1,0,x,y-1,16);g.addColorStop(0,a+Math.round(60*p).toString(16).padStart(2,'0'));g.addColorStop(1,a+'00');ctx.fillStyle=g;ctx.fillRect(x-16,y-17,32,32);ctx.globalCompositeOperation=oc}}
function glowWisps(px,py){if(!WISP.length)return;const t=performance.now()/1000,oc=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';
 for(const [x0,y0,ph,c] of WISP){if(Math.abs(x0-px)>800*VFR||Math.abs(y0-py)>700*VFR)continue;const x=x0+Math.sin(t*.31+ph)*60+Math.sin(t*.73+ph*2)*20,y=y0+Math.cos(t*.27+ph)*50,[sx,sy]=w2s(x,y),h=(26+10*Math.sin(t*.9+ph))*ZM,b=.55+.45*Math.sin(t*2.3+ph*3),col=c<.5?'170,230,255':c<.8?'210,170,255':'190,255,220',R=10*ZM;
  const g=ctx.createRadialGradient(sx,sy-h,0,sx,sy-h,R);g.addColorStop(0,'rgba('+col+','+(.9*b)+')');g.addColorStop(.25,'rgba('+col+','+(.45*b)+')');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.fillRect(sx-R,sy-h-R,R*2,R*2)}ctx.globalCompositeOperation=oc}
function drawWorld3(){if(!FOREST)mkForest();LIT=[];{const t=performance.now()/1000;camKeys(Math.min(.05,t-(drawWorld3.t||t)));vfrSet();drawWorld3.t=t}
 const o=WO[P.zn],eu=elCam(),px=o[0]+P.x+eu[0],py=o[1]+P.y+eu[1];V3ON=true; /* eu: up in the elven treetops the view is centred on you, not on the ground under you */
 if(!CAM3||Math.abs(CAM3.x-px)+Math.abs(CAM3.y-py)>300)CAM3={x:px,y:py};CAM3.x+=(px-CAM3.x)*.15;CAM3.y+=(py-CAM3.y)*.15;{const k=shake>0&&SET.shake?shake:0;camSet(CAM3.x,CAM3.y,k?R(-k,k)/2:0,k?R(-k,k)/2:0)} /* hits shake the screen out here too */
 const cx=Math.round(cl(px-W/2,WX0,WX1-W)),cy=Math.round(cl(py-H/2,WY0,WY1-H));CX=cx-o[0];CY=cy-o[1];
 ctx.fillStyle='#0e0a07';ctx.fillRect(-VX,0,VWD(),H);OX3=OY3=0;G3();
 const RL=rlIn(P);wTiles(px,py);cityGroundDraw(px,py);hlDraw(px,py);G3();HLW=true;if(RL)rlWays(px,py);else{regToast();glowFloor(px,py)}fxWater(px,py,RL);
 {const t=performance.now()/1000;for(const [x,y,ph] of SPK)if(Math.abs(x-px)<700*VFR&&Math.abs(y-py)<600*VFR){ctx.fillStyle='rgba(230,245,255,'+(.25+.3*Math.sin(t*2+ph))+')';ctx.fillRect(x,y,6,1)}}
 UIQ=[];UP3=[];const R0=760*VFR,land=()=>{const vis=Object.keys(WO).map(Number).filter(z=>{const q=WO[z];return (q[0]<px+R0&&q[0]+zW(z)>px-R0&&q[1]<py+R0&&q[1]+zH(z)>py-R0)||(ONLINE?PL:[P]).some(p=>p&&p.zn===z&&!p.left)});
 for(const z of vis){const q=WO[z];DZ=z;OX3=OY3=0;G3();ctx.translate(q[0],q[1]);drawZone(z);if(SG3[z])stand3(z,SG3[z]);{const A_=mapAdds(z);if(A_)stand3(z,A_)}if(PROPS[z])props3(z,px,py);skbDraw(z,px,py);wstDraw(z);if(z!==1&&!HZ(z))for(const f of FIRES)if(f.z===z)fireW(z,f.x,f.y,1,f.t);lootW(z,q);graveW(z,q)} /* your own fires where the zone doesn't draw them itself */if(!RL&&!TXHIDE){trDraw(px,py);wlDraw();tvDraw();evDraw()}UIQ.push(evHud);cityDraw(px,py);if(!RL)stbDraw(px,py);vtWorld(px,py);htWorld(px,py);hdWorld(px,py);vhWorld(px,py);gravePlots(px,py);smltDraw(px,py);stlDraw(px,py);elGroundAt(px,py);brDraw(px,py);innDraw(px,py);ibFloors(px,py);ibDrawAll(px,py);rpDraw(px,py)};
 V3W=true;try{if(RL){rlHide(land);rlDraw(px,py)}else land();V3W=true;elCollect(px,py)}finally{V3W=false}DZ=P.zn;
 const rAft=false;drawRng3(px,py);wfDraw(px,py); /* the mountains (everywhere now): under everything standing, so you and the trees always show */ /* the mountains: behind everything standing, unless the camera looks from the west (then they're in front) */
 clDraw(px,py,RL);
 forNear(px,py,R0,F_=>{const [x,y,pn]=F_,ct=WFT.get(F_);if(RL&&foBare(x,y+20))return;if(VFR>1){const [a,b]=w2s(x,y);if(a<-VX-40||a>VWD()-VX+40||b<-20||b>H+90)return} /* zoomed far out: only the trees on the screen */UP3.push({wx:x,wy:y+20,f:()=>{OX3=OY3=0;U3(x,y+20);const v=tvOf(x,y);if(ct&&ct.dt>0)m3('tr3:stump',T3M.stump,x,y+20,CAMYAW,8,false,{st:1,sc:1.3}); /* a woods tree you chopped down */else if(RL&&pn!=='cactus'){sh3(x,y+20,9*TSC*TVAR[v].s);tfade(x,y+20,38);mTree('tr3:rdead',TREE3.rdead,x,y+20,TSC,v)}else if(typeof pn==='string'){sh3(x,y+20,(pn==='cactus'?7:pn==='spine'?9:13)*TSC*TVAR[v].s);tfade(x,y+20,38);mTree('tr3:'+pn,TREE3[pn],x,y+20,TSC,v)}else{sh3(x,y+20,(pn?9:12)*TSC*TVAR[v].s);tfade(x,y+20,38);mTree(pn?'prop:pine':'prop:tree',pn?TREE3.tree:PROP3.tree,x,y+20,TSC,v)}ctx.globalAlpha=1}})});
 UP3.forEach(o=>o.dp=GT[1]*o.wx+GT[3]*o.wy);UP3.sort((a,b)=>a.dp-b.dp);for(const u of UP3)u.f();UP3=[];OX3=OY3=0;elPaint(px,py);const upH=elUp(P)?cnH(P.x,P.y):0;if(elUp(P)){atH(upH,()=>{OX3=o[0];OY3=o[1];G3();drawChop()});zt(elHud);OX3=OY3=0}mspWorld();if(rAft)drawRng3(px,py);
 if(PA.length)for(const z of new Set(PA.map(b=>b.z)))if(WO[z]&&(z===RLM)===RL)atH(z===ELZ?upH:0,()=>{OX3=OY3=0;G3();ctx.translate(WO[z][0],WO[z][1]);drawShots(hlMv(PA.filter(b=>b.z===z),WO[z][0],WO[z][1]))}) /* shots fly over everything, into the next area too */
 if(HV.length)atH(upH,()=>{OX3=OY3=0;G3();ctx.translate(o[0],o[1]);drawHV()}) /* attack effects over the trees too */
 const hits=()=>atH(upH,()=>{OX3=OY3=0;G3();ctx.translate(o[0],o[1]);const S0=S;S=hlMv(S,o[0],o[1]);try{drawHits()}finally{S=S0}});if(S.length&&!RL)hits(); /* and hit numbers, upright */
 ctx.setTransform(SCL,0,0,SCL,0,0);V3ON=false;glowWisps(px,py);
 if(!RL)drawFog(cx,cy);drawNight();evTint();if(!RL&&vhDark()>0){vhTint();if(RZ.length){V3ON=true;rzDraw(27);vhBats();ctx.setTransform(SCL,0,0,SCL,0,0);V3ON=false}}if(RL){rlTint();V3ON=true;rzDraw(RLM);rbSnow();ctx.setTransform(SCL,0,0,SCL,0,0);V3ON=false;if(S.length){V3ON=true;hits();ctx.setTransform(SCL,0,0,SCL,0,0);V3ON=false}}
 if(TXHIDE){HLW=false;return} /* the intro's cutscene: no maps, no hints */
 WNAME=wildName();try{for(const f of UIQ)f()}finally{WNAME=null;HLW=false}drawSign();drawMini(cx,cy);if(MAPBIG)drawBigMap()}
function drawWorld2(){if(!FOREST)mkForest();const o=WO[P.zn],cx=Math.round(cl(o[0]+P.x-W/2,WX0,WX1-W)),cy=Math.round(cl(o[1]+P.y-H/2,WY0,WY1-H));
 CX=cx-o[0];CY=cy-o[1]; /* your area's coordinates = the screen's + (CX, CY): clicks and aiming use this */
 ctx.drawImage(FILL,(cx-WX0)/4,(cy-WY0)/4,W/4,H/4,0,0,W,H);
 {const t=performance.now()/1000;for(const [x,y,ph] of SPK)if(x>cx&&x<cx+W&&y>cy&&y<cy+H){ctx.fillStyle='rgba(230,245,255,'+(.25+.3*Math.sin(t*2+ph))+')';ctx.fillRect(x-cx,y-cy,6,1)}} /* the sea glints */
 UIQ=[];const vis=Object.keys(WO).map(Number).filter(z=>{const q=WO[z];return (q[0]<cx+W&&q[0]+zW(z)>cx&&q[1]<cy+H&&q[1]+zH(z)>cy)||(ONLINE?PL:[P]).some(p=>p&&p.zn===z&&!p.left&&q[0]+p.x>cx-60&&q[0]+p.x<cx+W+60&&q[1]+p.y>cy-60&&q[1]+p.y<cy+H+60)}) /* and the areas of anyone out in the woods on screen */.sort((a,b)=>(a===P.zn)-(b===P.zn));
 for(const z of vis){const q=WO[z];DZ=z;ctx.save();ctx.translate(q[0]-cx,q[1]-cy);drawZone(z);ctx.restore()}DZ=P.zn;
if(MTN&&cx<MTN.width+WX0)ctx.drawImage(MTN,WX0-cx,WY0-cy);
 {const L=[];forNear(cx+W/2,cy+H/2,W/2+60,([x,y,pn])=>{if(x>cx-40&&x<cx+W+40&&y>cy-30&&y<cy+H+80)L.push([y+18,()=>fTree(x-cx,y-cy,pn)])});
  /* anyone out in the woods is drawn again among the trees, in front of the ones behind them */
  for(const p of (ONLINE?PL.filter(p=>p&&!p.left&&inTown(p)):[P]))if(p&&WO[p.zn]){const q=WO[p.zn],wx=q[0]+p.x,wy=q[1]+p.y;if(zAt(wx,wy)<0&&wx>cx-40&&wx<cx+W+40&&wy>cy-40&&wy<cy+H+60)L.push([wy,()=>{ctx.save();ctx.translate(q[0]-cx,q[1]-cy);drawPlayer(p,true);ctx.restore()}])}
  L.sort((a,b)=>a[0]-b[0]);for(const [,f] of L)f()}
 drawFog(cx,cy);
 for(const f of UIQ)f();drawMini(cx,cy);if(MAPBIG)drawBigMap()}
/* it2: the minimap can be turned off or resized in Options (SET.mm, SET.mms); off, a small Map button still opens the big map */
/* another player on a map: a blue dot with a dark edge and their name over it */
function mDot(x,y,n,fs,big){x=Math.round(x);y=Math.round(y);const r=big?4:3;ctx.fillStyle='#000';ctx.beginPath();ctx.arc(x,y,r+1.2,0,7);ctx.fill();ctx.fillStyle='#5ab8ff';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
 if(n){const t=String(n).slice(0,12),w=t.length*fs*.6+4;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(x-w/2,y-r-fs-3,w,fs+2);tx(t,x,y-r-3,'#bfe4ff',fs,'center')}}
