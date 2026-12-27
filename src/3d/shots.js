/* flying shots: the dungeon's, and since it2's ask the hunting grounds' too */
/* player shots fly at chest height (it2, 2026-12-08): a soft shadow on the ground under each one, then the shot itself drawn
   lifted straight up the screen by a chest's height at the camera's zoom and tilt */
const SHOTH=22;
function drawShots(L){if(!L.length)return;const m=ctx.getTransform();
 ctx.fillStyle='rgba(0,0,0,.22)';for(const b of L){ctx.beginPath();ctx.arc(b.x,b.y,b.s==='ranged'?3:5,0,7);ctx.fill()}
 ctx.setTransform(m.a,m.b,m.c,m.d,m.e,m.f-SHOTH*ZM*CP3*SCL);
 try{drawShots0(L)}finally{ctx.setTransform(m)}}
function drawShots0(L){
 for(const b of L){
  const sh=PL[b.o],df=!b.fol&&sh&&sh.kit&&sh.kit.w[b.s]==='dfire';
  if(df&&!b.sp){const tl=b.s==='ranged'?.05:.06;ctx.strokeStyle='rgba(255,90,20,.5)';ctx.lineWidth=b.s==='ranged'?7:12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*tl,b.y-b.vy*tl);ctx.stroke();
   ctx.strokeStyle='#ffb040';ctx.lineWidth=b.s==='ranged'?2.5:5;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*tl*.6,b.y-b.vy*tl*.6);ctx.stroke();ctx.lineCap='butt';
   ctx.fillStyle=b.s==='ranged'?'#fff0b0':'#ff6020';ctx.beginPath();ctx.arc(b.x,b.y,b.s==='ranged'?2.5:7,0,7);ctx.fill();if(b.s==='magic'){ctx.fillStyle='#ffe080';ctx.beginPath();ctx.arc(b.x,b.y,3.5,0,7);ctx.fill();flick(ctx,b.x,b.y-4,2.4)}continue}
  if(b.vk){const v=b.vk,a=Math.atan2(b.vy,b.vx);if(spShotDraw(b)||dfShotDraw(b)||vtShotDraw(b)||htShotDraw(b)||rbShotDraw(b))continue;
   if(v==='flame'){ctx.strokeStyle='rgba(255,120,30,.45)';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.05,b.y-b.vy*.05);ctx.stroke();ctx.strokeStyle='#ffc060';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.03,b.y-b.vy*.03);ctx.stroke();continue}
   if(v==='silk'){ctx.strokeStyle='#f4f0ff';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.03,b.y-b.vy*.03);ctx.stroke();ctx.fillStyle='rgba(230,220,255,.6)';ctx.fillRect(b.x-b.vx*.05-1,b.y-b.vy*.05-1,2,2);continue}
   if(v==='bolt'){ctx.strokeStyle='rgba(150,220,255,.5)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.025,b.y-b.vy*.025);ctx.stroke();ctx.strokeStyle='#e8f8ff';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.02,b.y-b.vy*.02);ctx.stroke();
    ctx.strokeStyle='#9ce8ff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(b.x,b.y);for(let k=1;k<4;k++)ctx.lineTo(b.x-b.vx*.008*k+Math.random()*6-3,b.y-b.vy*.008*k+Math.random()*6-3);ctx.stroke();continue}
   if(v==='skull'){ctx.fillStyle='rgba(120,255,140,.35)';ctx.beginPath();ctx.arc(b.x-b.vx*.03,b.y-b.vy*.03,6,0,7);ctx.fill();ctx.fillStyle='#e8e4d8';ctx.beginPath();ctx.arc(b.x,b.y-1,6,0,7);ctx.fill();ctx.fillRect(b.x-4,b.y+2,8,4);
    ctx.fillStyle='#1a1a1a';ctx.fillRect(b.x-4,b.y-3,3,3);ctx.fillRect(b.x+1,b.y-3,3,3);ctx.fillStyle='#4f4';ctx.fillRect(b.x-3,b.y-2,1,1);ctx.fillRect(b.x+2,b.y-2,1,1);continue}
   if(v==='ice'){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a);ctx.fillStyle='rgba(180,230,255,.45)';ctx.fillRect(-16,-2,12,4);ctx.fillStyle='#c8f0ff';ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(0,-5);ctx.lineTo(-8,0);ctx.lineTo(0,5);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-1,-1,5,2);ctx.restore();continue}
   if(v==='beam'){ctx.strokeStyle='rgba(255,220,90,.35)';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.12,b.y-b.vy*.12);ctx.stroke();ctx.strokeStyle='#fff6c0';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.12,b.y-b.vy*.12);ctx.stroke();continue}}
  if(b.s==='ranged'&&b.sp){ctx.strokeStyle='rgba(255,92,224,.45)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.045,b.y-b.vy*.045);ctx.stroke();ctx.strokeStyle='#ff9cf0';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.03,b.y-b.vy*.03);ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(b.x,b.y,2.5,0,7);ctx.fill()}
  else if(b.s==='ranged'){ctx.strokeStyle=b.fol?'#8ae080':b.blast?'#ffa040':'#e8d8a0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.02,b.y-b.vy*.02);ctx.stroke()}
  else{const r=b.fol?4:6,m=ctx.getTransform(),q=m.transformPoint({x:b.x,y:b.y}),k=Math.hypot(m.a,m.b); /* a round orb facing the camera, not a disc on the floor */
   ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=b.fol?'#8ab0ff':'#59f';ctx.beginPath();ctx.arc(q.x,q.y,r*k,0,7);ctx.fill();ctx.fillStyle='#cdf';ctx.beginPath();ctx.arc(q.x,q.y,r*k/2,0,7);ctx.fill();ctx.setTransform(m)}
 }
}
/* dropped coins and bones in 3D (it2, 2026-12-08): a little stack of gold coins; a bone with knobbly ends (big bones bigger and creamier) */
const bone3=(s,c)=>[].concat(box3(-6*s,.8*s,-1.1*s,6*s,3*s,1.1*s,c),...[[-7,-1.5],[-7,1.5],[7,-1.5],[7,1.5]].map(([x,z])=>sph3(x*s,1.9*s,z*s,1.8*s,c,{n:7,m:5})));
/* food on the ground in 3D (it2, 2026-12-11): a loaf, a cooked fish in its own colour, or a joint of meat on the bone */
function food3(k){const f=FOOD[k]||{},c=f.col||'#b8743a',d=shade(c,-30),F=[];const add=a=>{for(const q of a)F.push(q)};
 if(k==='bread'){add(sph3(0,2.6,0,4.2,c,{sx:1.6,sy:.75,sz:1,n:10,m:6}));for(const x of[-3,0,3])add(box3(x-.4,4.9,-2.6,x+.4,5.4,2.6,shade(c,25)));return F}
 if(f.m){add(sph3(1.8,3,0,4,'#8a4a24',{sx:1.25,sy:.9,sz:1,n:9,m:6}));add(sph3(2.4,4.2,.6,2.2,'#a85e30',{n:7,m:5}));add(box3(-6.5,2.2,-.8,-1.5,3.6,.8,'#f0e8d8'));add(sph3(-7,2.9,0,1.5,'#f8f0e0',{n:6,m:4}));return F}
 add(sph3(0,2.2,0,3.4,c,{sx:2.1,sy:.75,sz:.85,n:10,m:6}));add(sph3(-1,2.5,0,2.4,shade(c,18),{sx:1.6,sy:.6,sz:.7,n:8,m:5}));
 add(pri3(-10.5,.8,-3,-6.5,3,3,d));add(box3(5.6,2.6,1.2,6.4,3.4,2.1,'#1a1a1a'));add(box3(-1,4.3,-.3,2,5.4,.3,d));return F}
const DROP3={coin:()=>[].concat(lat3(0,0,0,4,4,1.2,10,'#c89a18'),lat3(.8,1.2,.4,4,4,1.2,10,'#e8c020'),lat3(-.4,2.4,-.2,4,4,1.2,10,'#f4d040')),
 bone:()=>bone3(1,'#ece8dc'),bbone:()=>bone3(1.45,'#fff4d0')};
/* enemy shots in 3D (it2, 2026-12-09, "4a"): arrows, glowing magic orbs, fire bolts, and each boss its own bigger shot.
   Drawing only: a shot (B) doesn't say who fired it, so the first time one is drawn the enemy it most likely came from is
   picked (the one it flies straight away from) and remembered. Models point along +z (yaw3 turns them to the flight) */
const fc3=(z,r,h,n,c,a0)=>grp3({rx:Math.PI/2,z},lat3(0,0,0,r,0,h,n,c,{a0:a0||0})), /* a cone pointing forwards */
 bc3=(z,r,h,n,c)=>grp3({rx:-Math.PI/2,z},lat3(0,0,0,r,0,h,n,c)); /* ... and backwards */
const arrow3=(fl,hd)=>()=>fxP('arrow',{cols:['#8a6638',hd,fl]})||[].concat(box3(-.45,-.45,-9,.45,.45,5,'#7a5a32'),fc3(5,1.7,5,4,hd,Math.PI/4),box3(-.12,-2,-9.6,.12,2,-5.4,fl),box3(-2,-.12,-9.6,2,.12,-5.4,fl));
const orb3=c=>()=>fxP('orb',{cols:[shade(c,-50),shade(c,50),'#ffffff'],gl:'123'})||sph3(0,0,0,4.5,c,{n:12,m:8});
const fbolt3=()=>fxP('fbolt')||[].concat(bc3(0,3,12,8,'#e8501a'),sph3(0,0,1.6,3.6,'#ffc040',{n:10,m:7,sz:1.25}));
const lump3=(r,L)=>L.map(([x,y,z,c])=>{const q=Math.hypot(x,y,z)||1;return sph3(x/q*r,y/q*r,z/q*r,r*.36,c,{n:7,m:5})});
const BSHOT={ /* the bosses' own shots */
 lich:{mk:()=>[].concat(sph3(0,1,0,5,'#e8e4d8',{n:12,m:8}),box3(-3,-4,.5,3,-1.5,4.4,'#d0ccbc'),box3(-2.4,-2,4.3,2.4,-1.4,4.7,'#f4f0e4'),
   box3(-3,0,3.6,-.6,2.5,5.05,'#1a1410'),box3(.6,0,3.6,3,2.5,5.05,'#1a1410'),box3(-2.3,.7,4.9,-1.3,1.7,5.4,'#80ff90',1),box3(1.3,.7,4.9,2.3,1.7,5.4,'#80ff90',1),box3(-.45,-1.2,4.4,.45,-.1,5.1,'#2a2418')),sc:1.5,gl:'#50ff70',gr:17,tr:'wisp',fc:1,tc:'#60ff80',sh:7}, /* a flying skull, green eyes (it turns its face to the camera as much as it can, so it reads as a skull) */
 drake:{mk:()=>[].concat(fbolt3(),box3(-.2,-4.2,-9,.2,4.2,-4,'#8a1a10'),box3(-4.2,-.2,-9,4.2,.2,-4,'#8a1a10')),sc:1.5,gl:'#ff7020',gr:22,tr:'fire',sh:6}, /* a finned fire lance */
 frostq:{mk:()=>[].concat(grp3({rx:Math.PI/2},sph3(0,0,0,3.6,'#d8f4ff',{n:6,m:2,sy:3.2})),grp3({rx:Math.PI/2,x:-2.6,y:.6,z:-3},sph3(0,0,0,1.8,'#9ad4ff',{n:5,m:2,sy:2.6})),grp3({rx:Math.PI/2,x:2.6,y:-.6,z:-3},sph3(0,0,0,1.8,'#9ad4ff',{n:5,m:2,sy:2.6}))),
   sc:1.6,gl:'#a8e4ff',gr:20,tr:'ice',sh:6}, /* an ice shard with two splinters */
 webq:{mk:()=>[].concat(fc3(2.5,2.4,8,6,'#2a1020'),sph3(0,0,-1.5,3.8,'#78d040',{n:10,m:7,sz:1.35}),grp3({rx:Math.PI/2,z:-1.5},lat3(0,-.6,0,3.95,3.95,1.2,10,'#2a1020'))),sc:1.5,gl:'#80e040',gr:18,tr:'venom',sh:6}, /* a venom stinger */
 pharaoh:{mk:()=>[].concat(sph3(0,0,0,4.6,'#e8c040',{n:12,m:8,sx:.85,sz:1.25}),sph3(0,.3,5.4,2.3,'#9a7010',{n:8,m:6}),box3(-1.6,.6,7.1,-.6,1.4,7.8,'#60e0ff',1),box3(.6,.6,7.1,1.6,1.4,7.8,'#60e0ff',1),
   ...[-2.5,0,2.5].flatMap(z=>[box3(3,-1.6,z-.35,6,-1,z+.35,'#6a4808'),box3(-6,-1.6,z-.35,-3,-1,z+.35,'#6a4808')])),sc:1.5,gl:'#ffd060',gr:20,tr:'gold',sh:6}, /* a golden scarab */
 stormg:{mk:()=>[].concat(box3(-.6,-.6,-13,.6,.6,6,'#d8e4ff',1),fc3(6,2.4,7,4,'#fff6a0',Math.PI/4),box3(-.15,-2.6,3,.15,2.6,6.5,'#fff6a0'),box3(-2.6,-.15,3,2.6,.15,6.5,'#fff6a0')),sc:1.5,gl:'#bcd8ff',gr:22,tr:'zap',sh:5}, /* a thunder javelin */
 dragon:{mk:()=>[].concat(bc3(-3,7,20,10,'#d83c10'),sph3(0,0,0,9,'#ff7a18',{n:14,m:10}),...lump3(8.4,[[1,1,.8,'#ffd040'],[-1,.6,.4,'#c83008'],[.4,-1,1,'#ffd040'],[-.6,-.8,-1,'#c83008'],[1,-.4,-.6,'#c83008'],[0,1,-.4,'#ffd040'],[-.8,.2,1,'#ffd040']])),
   sc:1.6,gl:'#ff6010',gr:34,tr:'fire',tl:1.6,sh:12}}; /* a molten fireball */
const FIREU={imp:1,ember:1,firebow:1,flamecaller:1};
const ORBC={wizard:'#b070ff',necro:'#78e060',frostmage:'#9ad8ff',broodwitch:'#a0e050',seawitch:'#40d8c8',sandpriest:'#f0c860',voidcaller:'#c050ff',thunderer:'#fff070'};
const AHC={icearcher:'#bfe8ff',skyarcher:'#e8f0ff',nightbow:'#b070ff',scorpio:'#3a2a10',harpooner:'#9ab0b8'};
const SHL={};
function shotLook(t,s){const id=(t||'?')+':'+s;if(SHL[id])return SHL[id];const d=t&&T[t];let l;
 if(t&&BSHOT[t]&&(T[t].bs||T[t].s)===s)l=Object.assign({key:'shot:'+t},BSHOT[t]);
 else if(FIREU[t])l={key:'shot:fire',mk:fbolt3,sc:s==='ranged'?.85:1,gl:'#ff8a20',gr:14,tr:'fire',sh:4};
 else if(s==='ranged')l={key:'shot:a:'+(t||'?'),mk:arrow3(d?d.c:'#e8e0d0',AHC[t]||'#c8ccd4'),sc:d&&d.boss?1.6:1,tr:'arrow',sh:3};
 else{const c=ORBC[t]||'#b070ff';l={key:'shot:o:'+c,mk:orb3(c),sc:d&&d.boss?1.6:1,gl:c,gr:12,tr:'orb',tc:c,sh:4.5}}
 return SHL[id]=l}
const SHW=new WeakMap(); /* shot -> the enemy type that (most likely) fired it */
function shotT(b){let t=SHW.get(b);if(t!==undefined)return t;let bs=1e9;t=null;const vl=Math.hypot(b.vx,b.vy)||1,ux=b.vx/vl,uy=b.vy/vl;
 for(const e of E){const d=T[e.t];if(!d||(d.bs||d.s)!==b.s)continue;const rx=b.x-e.x,ry=b.y-(e.y+d.r*(d.mo||0)),al=rx*ux+ry*uy,sc=Math.abs(rx*uy-ry*ux)+(al<0?-al*3:al*.05);if(sc<bs){bs=sc;t=e.t}}
 if(bs>60)t=null;SHW.set(b,t);return t}
const HALO3={},rgba3=(c,a)=>{const [r,g,b]=rgb3(c);return 'rgba('+r+','+g+','+b+','+a+')'};
function halo3(c){if(HALO3[c])return HALO3[c];const m=document.createElement('canvas');m.width=m.height=64;const g=m.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);
 gr.addColorStop(0,rgba3(c,.9));gr.addColorStop(.3,rgba3(c,.45));gr.addColorStop(1,rgba3(c,0));g.fillStyle=gr;g.fillRect(0,0,64,64);return HALO3[c]=m}
/* a shot's trail, drawn on the lifted ground (adding light) */
function trail3(b,l){const s=l.sc,tl=l.tl||1,st=(c,w,k)=>{ctx.strokeStyle=c;ctx.lineWidth=w*s;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*k*tl,b.y-b.vy*k*tl);ctx.stroke()},
 sp=(c,n,k,j)=>{ctx.fillStyle=c;for(let i=0;i<n;i++){const f=Math.random()*k*tl;ctx.fillRect(b.x-b.vx*f+(Math.random()-.5)*j*s-1,b.y-b.vy*f+(Math.random()-.5)*j*s-1,2*s,2*s)}};
 switch(l.tr){
  case 'arrow':st('rgba(255,250,230,.16)',1.2,.035);break;
  case 'orb':st(rgba3(l.tc,.3),6,.05);st(rgba3(l.tc,.5),2.5,.03);break;
  case 'fire':st('rgba(255,70,10,.35)',9,.075);st('rgba(255,160,40,.55)',4.5,.05);st('rgba(255,240,170,.7)',1.8,.025);sp('rgba(255,150,40,.9)',3,.1,8);sp('rgba(255,230,120,.9)',2,.06,5);break;
  case 'ice':st('rgba(170,225,255,.35)',7,.06);st('rgba(230,248,255,.5)',2.5,.035);sp('rgba(255,255,255,.9)',3,.09,9);break;
  case 'wisp':st(rgba3(l.tc,.25),10,.07);st(rgba3(l.tc,.4),3,.045);sp(rgba3(l.tc,.8),3,.1,10);break;
  case 'venom':st('rgba(110,220,60,.3)',7,.055);sp('rgba(150,240,80,.9)',3,.08,6);break;
  case 'gold':st('rgba(255,200,70,.3)',8,.055);sp('rgba(255,240,160,.95)',3,.09,10);break;
  case 'zap':st('rgba(160,200,255,.35)',8,.08);st('rgba(235,245,255,.6)',2.2,.06);break}}
/* boss specials in 3D (it2, 2026-12-10: "make boss special attacks 3d where it makes sense"). Drawing only: the fight never reads
   any of this, so it runs on the clock and Math.random. The red warning circles, the web and the poison pool stay flat on the ground.
   Standing up: Fire rain's fireballs drop from the sky during the warning and burst on the hit; on the hit, Ice ring / Avalanche push
   up ice spikes, the slams (Ground slam, Shell slam, Cloud stomp) rock spikes and a dust ring, Lightning / Sandstorm a bolt from the
   sky, Shadow leap / Pounce a column of shadow. ZFX: the hits still playing (they outlast the fight's short hit) */
const ZFX=[],ZSEEN=new WeakMap(),ZFXT={1:1.4,5:.9,6:.6,7:.9,8:1.2};
const zspk3=(c,c2)=>()=>[].concat(lat3(0,0,0,6,0,34,5,c),lat3(3,0,2,3.2,0,20,4,c2),lat3(-3,0,-1.5,2.8,0,16,4,c2));
const ZSPK={ice:zspk3('#a8dcff','#eaf8ff'),rock:zspk3('#5e5040','#8a7a62')};
const meteor3=()=>grp3({rx:Math.PI/2},BSHOT.dragon.mk()); /* its tail points up */
const zr=(s,i)=>{const v=Math.sin(s+i*12.9898)*43758.5453;return v-Math.floor(v)}; /* a fixed random number for spike i */
function zfxSeen(e){if(e.zw>0){ZSEEN.delete(e);return}if(!(e.zt>0)||ZSEEN.has(e))return;ZSEEN.set(e,1);
 if(ZFXT[e.zk])ZFX.push({k:e.zk,t:e.t,L:zSpots(e).map(s=>s.slice()),t0:performance.now(),d:ZFXT[e.zk]*1000,sd:Math.random()*1000})}
function zSpikes(all,q,f,key){const vis=Math.min(1,f/.12)*(f>.7?Math.max(0,1-(f-.7)/.3):1);if(vis<=0)return;
 q.L.forEach(([x,y,r],j)=>{const n=Math.max(7,Math.round(r/11)),m=Math.round(n/3);
  for(let i=0;i<n+m;i++){const s=q.sd+j*97,a=(i<n?i/n:zr(s,i+50))*6.283+zr(s,i)*.5,d=i<n?r*(.72+zr(s,i+9)*.22):r*.45*zr(s,i+20),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d,
    sc=i<n?.9+zr(s,i+3)*.5:.7+zr(s,i+3)*.4,yw=zr(s,i+7)*6.283,off=(1-vis)*40*sc;
   all.push({x:px,y:py,f:()=>{U3(px,py);sh3(px,py,7*sc*vis);ctx.save();ctx.beginPath();ctx.rect(px-90,py-400,180,402);ctx.clip();m3('zfx:'+key,ZSPK[key],px,py,yw,8,false,{dy:off,sc:sc>1.1?1.3:1});ctx.restore()}})}})}
function zBolt(x,y,a,c){U3(x,y);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a;ctx.lineJoin='round';const pts=[[x,y-360]];
 for(let i=1;i<10;i++)pts.push([x+(Math.random()-.5)*34*(1-i/12),y-360+i*36]);pts.push([x,y]);
 for(const [w,col] of [[10,rgba3(c,.22)],[4.5,rgba3(c,.55)],[1.8,'#ffffff']]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();pts.forEach(([u,v],i)=>i?ctx.lineTo(u,v):ctx.moveTo(u,v));ctx.stroke()}
 const r=60;ctx.drawImage(halo3(c),x-r,y-r*SP3,2*r,2*r*SP3);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.lineJoin='miter'}
function zFire(x,y,r,f,sd){U3(x,y);ctx.globalCompositeOperation='lighter';const a=Math.max(0,1-f);
 ctx.globalAlpha=a*.8;ctx.drawImage(halo3('#ff7020'),x-r*1.3,y-r*1.3*SP3,2.6*r,2.6*r*SP3);
 for(let i=0;i<16;i++){const g=zr(sd,i)*6.283,d=r*(.2+.8*zr(sd,i+30))*Math.min(1,f*3),h=(20+60*zr(sd,i+60))*f,s=(6+8*zr(sd,i+90))*(1-f*.6);
  ctx.globalAlpha=a;ctx.fillStyle=i%3?'#ff7a1a':'#ffd040';ctx.beginPath();ctx.arc(x+Math.cos(g)*d,y+Math.sin(g)*d*SP3-h,s,0,7);ctx.fill()}
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
function zShadow(x,y,r,f){U3(x,y);const a=Math.max(0,1-f),w=r*.7,h=200*(.6+.4*Math.min(1,f*4)),g=ctx.createLinearGradient(0,y-h,0,y);
 g.addColorStop(0,'rgba(60,10,90,0)');g.addColorStop(.6,'rgba(90,30,150,'+(.35*a)+')');g.addColorStop(1,'rgba(40,0,70,'+(.6*a)+')');
 ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,w,w*SP3,0,0,Math.PI);ctx.lineTo(x-w,y-h);ctx.lineTo(x+w,y-h);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(30,0,50,'+(.5*a)+')';ctx.beginPath();ctx.ellipse(x,y,w*1.2,w*1.2*SP3,0,0,7);ctx.fill()}
function zfx3(all){const now=performance.now();
 for(let i=ZFX.length-1;i>=0;i--)if(now-ZFX[i].t0>ZFX[i].d)ZFX.splice(i,1);
 for(const e of E)if(e.zk===7&&e.zw>0)for(const [x,y] of zSpots(e)){const h=330*e.zw/ZWARN; /* Fire rain: the fireballs on their way down */
  all.push({x,y,f:()=>{U3(x,y);sh3(x,y,10+14*(1-e.zw/ZWARN));ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.75;const r=26;ctx.drawImage(halo3('#ff6010'),x-r,y-h-r,2*r,2*r);
   ctx.strokeStyle='rgba(255,140,40,.45)';ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y-h-60);ctx.lineTo(x,y-h);ctx.stroke();ctx.lineCap='butt';ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
   m3('zfx:meteor',meteor3,x,y,0,8,false,{dy:-h,sc:1.1})}})}
 for(const q of ZFX){const f=(now-q.t0)/q.d;
  if(q.k===1)zSpikes(all,q,f,'ice');
  else if(q.k===8){zSpikes(all,q,f,'rock');for(const [x,y,r] of q.L)all.push({x,y:y-r,f:()=>{U3(x,y);ctx.strokeStyle='rgba(210,190,150,'+Math.max(0,.7-f*.7)+')';ctx.lineWidth=6*(1-f)+1;ctx.beginPath();ctx.ellipse(x,y,r*(.3+f),r*(.3+f)*SP3,0,0,7);ctx.stroke()}})}
  else if(q.k===6){const c=q.t==='sphinx'?'#f0d890':'#cfe0ff',a=Math.max(0,1-f);for(const [x,y] of q.L)all.push({x,y,f:()=>zBolt(x,y,a,c)})}
  else if(q.k===7)for(const [x,y,r] of q.L)all.push({x,y,f:()=>zFire(x,y,r,f,q.sd+x)});
  else if(q.k===5)for(const [x,y,r] of q.L)all.push({x,y:y+1,f:()=>zShadow(x,y,r,f)})}}
function drawEShots(){if(!B.length)return;const now=performance.now(),L=(spOn()?(spOrbs(B.filter(b=>b.bh)),B.filter(b=>!b.bh)):B).map(b=>[b,shotLook(shotT(b),b.s)]),lift=SHOTH*CP3;
 G3();ctx.fillStyle='rgba(0,0,0,.22)';for(const [b,l] of L){ctx.beginPath();ctx.arc(b.x,b.y,l.sh*l.sc,0,7);ctx.fill()} /* shadows on the ground */
 const m=ctx.getTransform();ctx.setTransform(m.a,m.b,m.c,m.d,m.e,m.f-SHOTH*ZM*CP3*SCL);ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 try{for(const [b,l] of L)trail3(b,l)}finally{ctx.globalCompositeOperation='source-over';ctx.lineCap='butt';ctx.setTransform(m)}
 for(const [b,l] of L){U3(b.x,b.y);const y=b.y-lift,ph=now/90+b.x*.05+b.y*.03;
  if(l.gl){const r=l.gr*(1+.12*Math.sin(ph));ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.7;ctx.drawImage(halo3(l.gl),b.x-r,y-r,2*r,2*r);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
  let yw=yaw3(b.vx,b.vy);if(l.fc){yw=Math.atan2(Math.sin(yw),Math.cos(yw));yw=Math.max(-.7,Math.min(.7,yw))}
  m3(l.key,l.mk,b.x,b.y,yw,8,false,{dy:-lift,sc:l.sc});
  if(l.gl){const r=l.gr*.5*(1+.3*Math.sin(ph*1.3));ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.2;ctx.drawImage(halo3(l.gl),b.x-r,y-r,2*r,2*r);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'} /* a pulsing glow over it */
  if(l.tr==='zap'){ctx.strokeStyle='#eef6ff';ctx.lineWidth=.9;for(let k=0;k<2;k++){let x=b.x,yy=y;ctx.beginPath();ctx.moveTo(x,yy);for(let i=0;i<4;i++){x+=(Math.random()-.5)*14;yy+=(Math.random()-.5)*14;ctx.lineTo(x,yy)}ctx.stroke()}}}
 G3()}
function drawGame(){V3ON=true;try{drawGame3()}finally{V3ON=false}drawCine()}
let DRC={};const DRCT=6, /* DRCT is also the fight's: the dragon's e.intro, in seconds of steps */DRCZ=1.3; /* the dragon's entrance: 6 s, ending zoomed out to 1.3x (you can zoom back in) */
function drawCine(){if(!DRC.e||DRC.e.dead||!(DRC.e.intro>0))return;const t=DRCT-DRC.e.intro;
 const a=Math.min(1,t/.8,(DRCT-t)/.8),bh=Math.round(44*a);ctx.fillStyle='#000';ctx.fillRect(0,0,W,bh);ctx.fillRect(0,H-bh,W,bh);
 const ta=Math.max(0,Math.min(1,(t-1.2)/1,(DRCT-.5-t)/1));if(ta>0){ctx.globalAlpha=ta;tx('THE ELDER DRAGON',W/2,H-96,'#ff8030',30,'center');tx('awakens',W/2,H-70,'#f0d0a0',14,'center');ctx.globalAlpha=1}}
function drawGame3(){
 ctx.save();ctx.beginPath();ctx.rect(-VX,0,VWD(),H);ctx.clip();ctx.fillStyle='#0e0a07';ctx.fillRect(-VX,0,VWD(),H);
 /* the camera follows you (where you are drawn), smoothly */
 {const t=performance.now()/1000;camKeys(Math.min(.05,t-(drawGame3.t||t)));drawGame3.t=t}
 let fx=P?P.x:W/2,fy=P?P.y:H/2;if(!CAM3||Math.abs(CAM3.x-fx)+Math.abs(CAM3.y-fy)>300)CAM3={x:fx,y:fy};
 /* it2: the Elder Dragon's entrance: the camera drifts over to it and slowly pulls back (drawing only) */
 {const d=E.find(e=>e.t==='dragon'&&!e.dead);if(d&&DRC.e!==d&&d.intro>0){DRC={e:d,z0:ZM};sfx('boss')}
  if(DRC.e&&DRC.e===d){const t=DRCT-(d.intro||0);if(t<DRCT){const w=.85*Math.sin(Math.PI*Math.min(1,t/(DRCT-.6))),k=Math.min(1,t/(DRCT-1)),ez=k*k*(3-2*k);fx+=(d.x-fx)*w;fy+=(d.y-fy)*w;ZM=ZMT=DRC.z0+(DRCZ-DRC.z0)*ez;if(t<2.5)shake=Math.max(shake,1.5)}}}
 CAM3.x+=(fx-CAM3.x)*.15;CAM3.y+=(fy-CAM3.y)*.15;
 const shx=shake>0&&SET.shake?R(-shake,shake)/2:0,shy=shake>0&&SET.shake?R(-shake,shake)/2:0;camSet(CAM3.x,CAM3.y,shx,shy);
 G3();
 if(KG()){ctx.fillStyle=kFloorP();ctx.fillRect(0,0,KM.n*KC,KM.n*KC)}else if(mode!=='keep'){const f=arFloor();if(f)ctx.drawImage(f,0,0,AW,AH);else ctx.drawImage(mode==='mayhem'?MBG():mode==='fone'?foBg():spOn()?spBg(cur):BGS[cur],0,0);}
 if(DFP)dfPlates(); /* the Deepforge's hot plates */
 if(VTP){vtFloor();vtStorm()} /* the Vault's sunbeam, and the storm */
 if(mode!=='keep'){const i=arI();if(i>=0){ctx.imageSmoothingEnabled=true;ctx.drawImage(arMask(i),0,0,AW,AH)}} /* (over the plates, beams and storm: they end at the wall) */
 if(HTP)htFloor(); /* the Throne's mark */if(HDP)hdFloor(); /* the Hoard's gold */if(FOP)foFloor();
 if(KHI())fxRings();else for(const f of FX){ctx.globalAlpha=f.t/.3;ctx.strokeStyle=f.col;ctx.fillStyle=f.col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(1-f.t/.3*.6),0,7);ctx.globalAlpha=f.t/.3*.35;ctx.fill();ctx.globalAlpha=f.t/.3;ctx.stroke();ctx.globalAlpha=1}
 for(const d of D){
  if(d.life<3&&Math.floor(d.life*6)%2)continue;
  if(V3ON&&(d.k==='coin'||d.k==='bone'||d.k==='bbone')){const k=d.k,yw=CAMYAW+(k==='coin'?0:.7); /* 3D drops (it2, 2026-12-08) */
   U3(d.x,d.y);sh3(d.x,d.y,k==='bbone'?11:k==='bone'?8:5);m3('drop:'+k,DROP3[k],d.x,d.y,yw,8,false,{st:1});if(k==='coin'){const g=.35+.35*Math.sin(performance.now()/300+d.x);U1(d.x,d.y);ctx.fillStyle='rgba(255,240,160,'+g+')';ctx.fillRect(d.x+2,d.y-5*ZM*CP3,2,2)}G3()}
  else if(!V3ON&&d.k==='coin'){ctx.fillStyle='#e8c020';ctx.beginPath();ctx.arc(d.x,d.y,6,0,7);ctx.fill();ctx.fillStyle='#a07c10';ctx.fillRect(d.x-1,d.y-3,2,6)}
  else if(d.k==='bone'){ctx.fillStyle='#eee';ctx.fillRect(d.x-7,d.y-2,14,4);ctx.fillRect(d.x-8,d.y-4,4,8);ctx.fillRect(d.x+4,d.y-4,4,8)}
  else if(d.k==='chest'&&V3ON){U3(d.x,d.y+8);sh3(d.x,d.y+8,18);m3('kchest',kchest3,d.x,d.y+8,CAMYAW,8,false,{st:1});G3()}
  else if(d.k==='chest'){ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(d.x-14,d.y+8,30,5);ctx.fillStyle='#6a4424';ctx.fillRect(d.x-14,d.y-8,28,18);ctx.fillStyle='#8a5e34';ctx.fillRect(d.x-14,d.y-12,28,7);ctx.fillStyle='#c8a040';ctx.fillRect(d.x-14,d.y-6,28,2);ctx.fillRect(d.x-2,d.y-6,4,6);const g=.3+.3*Math.sin(performance.now()/250+d.x);ctx.fillStyle='rgba(255,220,100,'+g+')';ctx.fillRect(d.x-1,d.y-14,2,2)}
  else if(d.k==='bbone'){ctx.fillStyle='#fff6d8';ctx.fillRect(d.x-11,d.y-3,22,6);ctx.fillRect(d.x-13,d.y-6,6,12);ctx.fillRect(d.x+7,d.y-6,6,12)}
  else if(V3ON&&d.f){U3(d.x,d.y);sh3(d.x,d.y,7);m3('drop:f:'+d.f,()=>food3(d.f),d.x,d.y,CAMYAW+.6,8,false,{st:1,sc:1.25});G3()} /* food in 3D too (it2, 2026-12-11) */
  else drawIcon('f:'+d.f,d.x-14,d.y-14,28);
 }
 drawLoot();
 for(const e of E)if(e.zk>0&&(e.zw>0||e.zt>0)){zfxSeen(e);const warn=e.zw>0,k=e.zk,now=performance.now(); /* a boss special: red marker, then the hit */
  for(const [x,y,r] of zSpots(e)){
   if(warn&&KHI())fxWarn(x,y,r,1-e.zw/ZWARN);else if(warn){const f=1-e.zw/ZWARN;ctx.fillStyle='rgba(255,40,30,'+(.12+.18*f)+')';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(255,70,50,'+(.5+.4*Math.sin(now/60))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();
    ctx.strokeStyle='rgba(255,200,180,.7)';ctx.beginPath();ctx.arc(x,y,r*f,0,7);ctx.stroke()}
   else if(k===3){const lv=e.t==='brute'||!!T[e.t].df;ctx.fillStyle=(lv?'rgba(240,100,20,':'rgba(90,200,60,')+(.28+.08*Math.sin(now/120))+')';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle=lv?'rgba(255,220,90,.6)':'rgba(170,255,120,.5)';for(let i=0;i<6;i++){const a=i*1.05+now/700;ctx.beginPath();ctx.arc(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.5,4,0,7);ctx.fill()}}
   else{const c=['','#bfefff','#e8e0f0','','#e8c040','#a060ff','#fff8a0','#ff8030','#d8c8a8'][k],a=Math.max(0,e.zt/.35);ctx.globalAlpha=a;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
    if(k===2){ctx.strokeStyle='#fff';ctx.lineWidth=1;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(i*.785)*r,y+Math.sin(i*.785)*r);ctx.stroke()}}
    ctx.globalAlpha=1}}}
 for(const e of E)if(e.bw>0||e.bf>0){const a=Math.atan2(e.by,e.bx),warn=e.bw>0; /* the breath cone, under everyone */
  ctx.save();ctx.translate(e.x,e.y+T[e.t].r*(T[e.t].mo||0));ctx.rotate(a);const g=ctx.createRadialGradient(0,0,10,0,0,400);
  if(warn){g.addColorStop(0,'rgba(255,60,40,.35)');g.addColorStop(1,'rgba(255,60,40,.08)')}else{g.addColorStop(0,'rgba(255,250,200,.9)');g.addColorStop(.35,'rgba(255,170,40,.75)');g.addColorStop(1,'rgba(200,40,10,.15)')}
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,400,-.61,.61);ctx.closePath();ctx.fill();
  if(warn){ctx.strokeStyle='rgba(255,80,60,'+(.5+.4*Math.sin(performance.now()/50))+')';ctx.lineWidth=2;ctx.stroke()}
  else if(KHI())fxBreath();else for(let k=0;k<18;k++){const r=R(30,390),q=R(-.55,.55);ctx.fillStyle=Math.random()<.5?'#ffd040':'#ff6a1a';ctx.fillRect(Math.cos(q)*r,Math.sin(q)*r,6,6)}
  ctx.restore()}
 if(spOn())spWedge(); /* the spire: the safe gap glows on the floor */
 const all=E.map(e=>({x:e.x,y:e.y,f:()=>{
  const d=T[e.t],m3d=!!MON3[e.t];U3(e.x,e.y);if(d.mir)htMir(e);else if(d.fo===1)foDraw(e);else if(m3d)drawMon3(e);else if(e.t==='dragon')drawDragon(e.x,e.y,d.r,e.flash>0,e.wob,e);else drawChar(e.x,e.y-d.r,d.r,d.c,e.flash>0,e.t,e.wob);
  U1(e.x,e.y);const w=Math.min(60,d.r*2.4),top=d.fixed&&!m3d?e.y+d.r*2.5:e.y-(m3d?(MON3[e.t].ht?MON3[e.t].ht*(MON3[e.t].h||1)*1.62:54*(MON3[e.t].h||1))+4:d.r*4.6); /* bars and labels at normal size, over the head (the dragon's under its jaw) */
  if(e.burn>0){ctx.fillStyle=e.bk===1||e.bk>1&&FOLS[e.bk]&&FOLS[e.bk].fx==='bleed'?'rgba(200,20,20,.9)':e.bk===-1?'rgba(120,230,60,.9)':'rgba(255,130,30,.85)';for(let k=0;k<3;k++)ctx.fillRect(e.x-7+k*6,e.y-d.r*.4-Math.random()*8,3,4)}
  if(e.hp<e.max){ctx.fillStyle='#c00';ctx.fillRect(e.x-w/2,top,w,4);ctx.fillStyle='#0c0';ctx.fillRect(e.x-w/2,top,w*e.hp/e.max,4)}
  if(!d.mir){ctx.fillStyle=COL[WEAK[eSt(e)]];ctx.fillRect(e.x-4,top-9,8,6);ctx.strokeStyle='#000';ctx.lineWidth=1;ctx.strokeRect(e.x-4,top-9,8,6)} /* weakness badge (the Reflection has none) */
  tx('Lv '+mLv(e.t),e.x+7,top-2,d.boss?'#ff9a8a':d.mini?'#ffc070':'#e8e8e8',10); /* combat level */
  if(d.bh&&e.im>0)spShield(e,top);if(d.df)dfArm(e,top);if(d.sv)vtArm(e,top);if(d.ht)htArm(e,top);
  {const bm=BTK.get(e);if(bm){bm.top=top;if(bm.show)sayBub(bm.say,e.x,top-12)}} /* a boss taunt, over its level */
 }}));
 if(EXT>0)all.push({x:EXX,y:EXY+22,f:drawExit3});
 zfx3(all);htEchoes(all);
 for(const fo of F)all.push({x:fo.x,y:fo.y,f:()=>drawFol3(fo)});
 for(const p of PL)if(inF(p)&&!(EXT&&p.ex)&&p.pt){const q=p.pt;all.push({x:q.x,y:q.y,f:()=>{U3(q.x,q.y);ctx.translate(0,-8);drawPet(q.x,q.y,q.i,q.wob,q.sw,q.sa,pcOf(p));petDeco(q.x,q.y,pcOf(p))}})}
 for(const p of PL)if(inF(p)&&!(EXT&&p.ex))all.push({x:p.x,y:p.y,f:()=>drawPlayer3(p,PL.length>1&&p!==P)});
 for(const o of arena3()){const sc=o.k==='prop:tree'||o.k==='prop:dtree'?TSC:1;all.push({x:o.x,y:o.y,f:()=>{U3(o.x,o.y);if(o.sh)sh3(o.x,o.y,o.sh*sc);
  if(P&&(o.k==='kwall'||o.k==='kpost'||o.k==='kdoor')){const [px,py]=w2s(P.x,P.y),[wx,wy]=w2s(o.x,o.y);if(wy>py-4*ZM&&wy-py<55*ZM&&Math.abs(wx-px)<45*ZM)ctx.globalAlpha=.35} /* the keep: a wall right between you and the camera fades (only close by: it2, 2026-12-09) */
  m3(o.k,o.mk,o.x,o.y,o.yw,8,false,{st:1,sc});ctx.globalAlpha=1}})}
 /* nearer the camera = drawn later */
 all.forEach(o=>o.dp=GT[1]*o.x+GT[3]*o.y);all.sort((a,b)=>a.dp-b.dp).forEach(o=>o.f());G3();
 drawShots(PB);
 drawEShots();htShots();if(HTP)htDark();if(HDP)hdHud();if(FOP)foAir();
 const pm=ctx.getTransform();if(KHI())fxParts();else for(const p of PRT){if(p.h&&V3ON)ctx.setTransform(pm.a,pm.b,pm.c,pm.d,pm.e,pm.f-SHOTH*ZM*CP3*SCL);ctx.globalAlpha=Math.max(0,Math.min(1,p.t/p.t0*1.4));ctx.strokeStyle=p.col;ctx.lineWidth=p.sz*.6;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.04,p.y-p.vy*.04);ctx.stroke();ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(p.x-p.sz/2+1,p.y-p.sz/2+1,p.sz,p.sz);ctx.fillStyle=p.col;ctx.fillRect(p.x-p.sz/2,p.y-p.sz/2,p.sz,p.sz);if(p.h)ctx.setTransform(pm)}
 ctx.globalAlpha=1;
 if(KG()){kDark(); /* the labels go over the walls and the dark */
  if(dist(P.x,P.y,kcx(KM.st),kcy(KM.st))<260){U1(kcx(KM.st),kcy(KM.st));tx(KM.f>=KF?'WAY OUT':'STAIRS UP',kcx(KM.st),kcy(KM.st)-50*ZM,'#ffd860',12,'center');G3()}
  if(dist(P.x,P.y,kcx(KM.s0),kcy(KM.s0)+KOY)<260){U1(kcx(KM.s0),kcy(KM.s0)+KOY);tx(KM.et?'Leaving the keep... '+Math.ceil((60-KM.et)/60*10)/10+'s':KM.f===1?'DOOR: LEAVE THE KEEP':'STAIRS DOWN: LEAVE THE KEEP',kcx(KM.s0),kcy(KM.s0)+KOY-46*ZM,KM.et?'#ffd860':'#ffb070',12,'center');G3()}}
 for(const s of S){
  {const [sx,sy]=w2s(s.x,s.y);ctx.setTransform(SCL,0,0,SCL,SCL*sx,SCL*sy);ctx.translate(-s.x,-s.y)}
  ctx.globalAlpha=Math.min(1,s.t*2);
  if(typeof s.n==='number'){splDot(s)}
  else tx(s.n,s.x,s.y,s.col,13,'center');
  ctx.globalAlpha=1;
 }
 ctx.restore();
 hud();
}
function orb(x,y,v,m,col,lab){
 ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.arc(x+2,y+3,26,0,7);ctx.fill();
 ctx.fillStyle='#1a120a';ctx.beginPath();ctx.arc(x,y,25,0,7);ctx.fill();
 ctx.save();ctx.beginPath();ctx.arc(x,y,21,0,7);ctx.clip();
 ctx.fillStyle='#0c0a08';ctx.fillRect(x-21,y-21,42,42);
 const h=42*Math.max(0,v/m),gr=ctx.createLinearGradient(x-21,0,x+21,0);gr.addColorStop(0,shade(col,-40));gr.addColorStop(.4,shade(col,30));gr.addColorStop(1,shade(col,-50));
 ctx.fillStyle=gr;ctx.fillRect(x-21,y+21-h,42,h);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x-21,y+21-h,42,2);
 ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.ellipse(x-7,y-10,9,5,-.5,0,7);ctx.fill();ctx.restore();
 const rg=ctx.createLinearGradient(x-24,y-24,x+24,y+24);rg.addColorStop(0,'#f0d070');rg.addColorStop(.5,'#8a6420');rg.addColorStop(1,'#e0b850');
 ctx.strokeStyle=rg;ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,23,0,7);ctx.stroke();ctx.strokeStyle='#120a04';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,25.5,0,7);ctx.stroke();
 tx(String(Math.ceil(v)),x,y+5,'#fff',14,'center');tx(lab,x,y+38,'#ddd',10,'center');
}
