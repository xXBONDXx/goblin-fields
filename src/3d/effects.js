/* ---- effects (list 17; it2, 2026-12-21) ----
   What flies, burns, bursts, glows and flows. The solid things are Godot models (tools/godot-models/effects.gd, fx_*); the light round them
   is made of a few soft pictures (fxDot, fxStreak, fxRingP...), each painted once per colour and then only stamped, so a full screen of shots
   stays cheap. Drawing only: the fight never reads any of this. With low detail, or no graphics card, everything looks as it did (KHI).
   A new shot: a line in FXV (weapons) or FXE (monsters). */
/* ---- models ---- cols: its slots' colours, gl: which slots shine ('13'), mono: all of it in shades of this colour, turn: rx/ry/rz/k */
const FXQ=new Map();
function fxP(n,o){if(!KHI())return null;o=o||{};const F=mdl('fx_'+n);if(!F)return null;const K=n+'|'+(o.cols||'')+'|'+(o.gl||'')+'|'+(o.mono||'')+'|'+(o.turn?JSON.stringify(o.turn):'');let R=FXQ.get(K);if(R)return R;
 const gl=o.gl||'';R=F.map(f=>{const q={p:f.p,c:f.c,e:f.e};if(f.s){q.c=kTint((o.cols||[])[f.s-1]||'#8a8a8a',parseInt(f.c.slice(1,3),16)/191);if(gl.includes(f.s))q.e=1}if(o.mono){const v=rgb3(q.c);q.c=kTint(o.mono,Math.min(1.35,.25+(v[0]*.3+v[1]*.55+v[2]*.15)/190))}return q});
 if(o.turn)R=grp3(o.turn,R);if(R.length>420)R[0]={...R[0],o:v3c(R[0].p)}; /* (the big ones with real depth: engine.js) */if(FXQ.size>220)FXQ.clear();FXQ.set(K,R);return R}
/* ---- soft pictures ---- */
const FXS=new Map(),fxS=(k,w,h,f)=>{let c=FXS.get(k);if(c)return c;c=flCv(w,h);f(c.getContext('2d'));if(FXS.size>260)FXS.clear();FXS.set(k,c);return c};
/* a spark: white-hot in the middle */
const fxDot=c=>fxS('d'+c,32,32,g=>{const q=g.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.16,'rgba(255,255,255,.95)');q.addColorStop(.32,rgba3(c,.9));q.addColorStop(.55,rgba3(c,.28));q.addColorStop(1,rgba3(c,0));g.fillStyle=q;g.fillRect(0,0,32,32)});
/* a trail, its head on the right: hot along the middle, thinning out behind */
const fxStreakP=c=>fxS('s'+c,96,24,g=>{for(const [w,a,k] of [[12,.10,c],[9,.14,c],[6.5,.22,c],[4,.4,c],[2,.9,'#ffffff']]){const q=g.createLinearGradient(0,0,96,0);q.addColorStop(0,rgba3(k,0));q.addColorStop(.55,rgba3(k,a*.45));q.addColorStop(.93,rgba3(k,a));q.addColorStop(1,rgba3(k,0));g.fillStyle=q;g.beginPath();g.moveTo(0,12);g.quadraticCurveTo(60,12-w,90,12-w);g.quadraticCurveTo(97,12,90,12+w);g.quadraticCurveTo(60,12+w,0,12);g.fill()}});
/* a puff of smoke or dust */
const fxPuff=c=>fxS('p'+c,48,48,g=>{for(const [x,y,r] of [[24,26,17],[16,21,11],[33,20,12],[25,14,10]]){const q=g.createRadialGradient(x-r*.2,y-r*.3,0,x,y,r);q.addColorStop(0,rgba3(shade(c,22),.62));q.addColorStop(.6,rgba3(c,.34));q.addColorStop(1,rgba3(c,0));g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}});
/* a shock ring: bright at its edge, faint inside */
const fxRingP=c=>fxS('r'+c,160,160,g=>{const q=g.createRadialGradient(80,80,0,80,80,80);q.addColorStop(0,rgba3(c,.05));q.addColorStop(.55,rgba3(c,.10));q.addColorStop(.8,rgba3(c,.34));q.addColorStop(.9,rgba3(c,.85));q.addColorStop(.925,'rgba(255,255,255,.95)');q.addColorStop(.95,rgba3(c,.7));q.addColorStop(1,rgba3(c,0));g.fillStyle=q;g.fillRect(0,0,160,160)});
/* fire blown along: a ragged tongue, its foot on the left */
const fxFlameP=i=>fxS('f'+i,48,32,g=>{const C_=[['#ff5a10','#ff9a28','#ffe890'],['#e83c08','#ff7a1a','#ffc850'],['#ff8a20','#ffc040','#fff6c8']][i%3];g.filter='blur(1.4px)';C_.forEach((c,k)=>{const s=1-k*.27;g.fillStyle=c;g.globalAlpha=.75+k*.1;g.beginPath();g.moveTo(5+k*2,16);g.quadraticCurveTo(10,16-13*s,26,16-10*s);g.quadraticCurveTo(36,16-3*s,45-k*9,16-(i%2?6:-5)*s);g.quadraticCurveTo(36,16+5*s,27,16+10*s);g.quadraticCurveTo(10,16+13*s,5+k*2,16);g.fill()})});
const fxAdd=()=>{ctx.globalCompositeOperation='lighter'},fxOver=()=>{ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1};
const fxStamp=(c,x,y,r,ry)=>ctx.drawImage(c,x-r,y-(ry||r),2*r,2*(ry||r));
/* a streak from (x, y) back along (dx, dy), w wide */
function fxStreak(x,y,dx,dy,w,c){const L=Math.hypot(dx,dy)*1.45;if(L<1)return;w*=1.3;const m=ctx.getTransform(); /* (the picture fades out behind, so it is longer than the trail looks) */ctx.translate(x,y);ctx.rotate(Math.atan2(dy,dx)+Math.PI);ctx.drawImage(fxStreakP(c),-L*.94,-w,L,w*2);ctx.setTransform(m)}
/* a fixed random number */
const fxH=(i,j)=>{const v=Math.sin(i*127.1+(j||0)*311.7)*43758.5453;return v-Math.floor(v)};
/* standing upright at a spot on the ground, whatever the transform: the same as U3, but where the picture is moved (zones, tree-tops) too */
function fxUp(m,x,y){const q=m.transformPoint({x,y}),z=SCL*ZM;ctx.setTransform(z,0,0,z,q.x-z*x,q.y-z*y)}
/* ---- what a shot looks like ---- m: model [name, options], sc its size, gl/gr its glow and how wide, st: streaks [colour, width, seconds], sp: sparks it sheds
   [kind, colours, how many, seconds, spread], spin, sh its shadow */
const fxAr=(a,b,c)=>['arrow',{cols:[a,b,c]}],fxOb=(a,b,c)=>['orb',{cols:[a,b,c||'#ffffff'],gl:'123'}];
const FXV={
 /* the kinds of weapon of 2026-12-23 (data/weapon-kinds.js) */
 kwand:{m:fxOb('#8a5ae0','#e8d8ff'),sc:.6,gl:'#a880ff',gr:12,st:[['#a880ff',4,.05]]},
 ktome:{m:['star',{cols:['#ffe8a0'],gl:'1'}],sc:.75,gl:'#ffd070',gr:13,st:[['#ffd070',5,.045]],sp:['dot',['#fff0c0'],2,.08,5],spin:7},
 kpois:{m:fxOb('#4a9a20','#d0ff90','#e8ffc0'),sc:.8,gl:'#80e040',gr:15,st:[['#80e040',6,.05]],sp:['smoke',['#4a7a2a'],3,.12,5]},
 korb:{m:fxOb('#3a6ae0','#c8e0ff'),sc:1.6,gl:'#6aa0ff',gr:29,st:[['#5a90ff',11,.06]],sp:['dot',['#c8e0ff','#6aa0ff'],6,.12,11],wv:'#a8c8ff'},
 keye:{m:fxOb('#e08a10','#fff0a0','#fff8d0'),sc:1.7,gl:'#ffb030',gr:32,sp:['fire',0,7,.12,10],wv:'#ffd870'},
 kscep:{m:['star',{cols:['#d8f0ff'],gl:'1'}],sc:.9,gl:'#80d0ff',gr:17,st:[['#80d0ff',6,.06]],sp:['dot',['#ffffff','#80d0ff'],3,.09,6],spin:9},
 kknife:{m:1,k:'kknife',mk:()=>[].concat(box3(-.6,-.6,-6,.6,.6,-1,'#4a2a20'),box3(-1.8,-.7,-1,1.8,.7,0,'#c8a040'),box3(-1.3,-.35,0,1.3,.35,6,'#d8dce4'),box3(-.7,-.3,6,.7,.3,8.4,'#eef2f8')),sc:1.1,st:[['#e8ecf4',2.6,.035]]},
 flame:{m:fxAr('#6a3418','#ffb040','#e8501a'),sc:1.25,gl:'#ff8a28',gr:13,st:[['#ff6a1a',7,.055]],sp:['fire',0,5,.09,5]},
 silk:{m:fxAr('#e8e4f4','#ffffff','#d8d0f0'),sc:1.05,st:[['#e8e0ff',3,.06]],sp:['dot',['#f4f0ff'],2,.08,3]},
 bolt:{m:['zap',{}],sc:1.05,gl:'#8adcff',gr:22,st:[['#7ad0ff',8,.06]],arc:'#d8f4ff'},
 skull:{m:['skull',{}],sc:1.35,gl:'#50ff70',gr:19,st:[['#50e078',9,.07]],sp:['dot',['#60ff80','#c8ffd0'],4,.11,9],fc:1},
 ice:{m:['shard',{}],sc:1.05,gl:'#a8e4ff',gr:16,st:[['#a8e4ff',6,.05]],sp:['dot',['#e8faff','#8ad0f8'],4,.09,7]},
 beam:{m:['star',{cols:['#fff2b0'],gl:'1'}],sc:1.1,gl:'#ffd860',gr:26,st:[['#ffb830',15,.13],['#fff0a0',8,.13]],sp:['dot',['#fff0a0','#ffd860'],5,.12,8],spin:6},
 thorn:{m:fxAr('#4a7a24','#b8f070','#8ac840'),sc:1.15,gl:'#8ae050',gr:9,st:[['#8adc50',5,.045]],sp:['dot',['#b8f070'],2,.06,4]},
 star:{m:['star',{cols:['#e8f0ff'],gl:'1'}],sc:.95,gl:'#9ab8ff',gr:17,st:[['#96b4ff',7,.05]],sp:['dot',['#c8d8ff','#ffffff'],3,.09,6],spin:8},
 starb:{m:['star',{cols:['#fff0b0'],gl:'1'}],sc:1.15,gl:'#ffe080',gr:20,st:[['#ffd860',7,.045]],sp:['dot',['#ffe890','#ffffff'],4,.09,7],spin:9},
 moon:{m:['moon',{cols:['#eef4ff','#8aa0e8'],gl:'12'}],sc:1.15,gl:'#c8d8ff',gr:20,st:[['#b0c4ff',7,.05]],sp:['dot',['#e8f0ff'],3,.09,7],spin:3},
 leaf:{m:['leaf',{cols:['#7ae8b0','#eafff4'],gl:'1'}],sc:1.25,gl:'#6affb0',gr:15,st:[['#7affc0',9,.05]],sp:['dot',['#a0ffd0'],3,.07,9]},
 hbolt:{m:['bolt',{cols:['#5a3a20','#d8d8e0','#c8884a']}],sc:1.1,st:[['#ffdca8',6,.045]],sh:5},
 glob:{m:['meteor',{}],sc:.72,gl:'#ff7a20',gr:22,sp:['fire',0,6,.09,7],spin:2,sh:7},
 shell:{m:['ball',{cols:['#3a3236']}],sc:.85,gl:'#ff4a1a',gr:15,st:[['#ff7a30',6,.035]],sp:['smoke',['#5a524e'],5,.13,4],spin:7,sh:6},
 prism:{m:['shard',{mono:'#f4f8ff'}],sc:.8,gl:'#a0f8ff',gr:13,rb:1},
 sun:{m:fxAr('#c88a20','#fff6c0','#ffd860'),sc:1.4,gl:'#ffc040',gr:19,st:[['#ffa820',9,.05],['#fff0a0',4,.05]],sp:['dot',['#ffe890'],3,.08,5]},
 sand:{sp:['whirl',['#f0d898','#c89a4a','#e0bc70'],14,.1,9],st:[['#e0bc70',7,.04]]},
 /* the Hollow Throne's own shots are gold since its gear is (it2, 2026-12-28); your echoes there (htem, htea) stay violet, like their marks */
 htem:{m:fxOb('#7a3ae0','#e8d0ff'),sc:.9,gl:'#9a50ff',gr:22,wv:'#e0c0ff'},htea:{m:fxAr('#2a1448','#b8a0ff','#6a3ac8'),sc:1.2,gl:'#7a40e0',gr:13,st:[['#8a50f0',6,.05]],sp:['smoke',['#3a2060'],4,.1,4]},
 hymn:{m:fxOb('#e0a020','#fff3c4'),sc:.9,gl:'#ffc840',gr:22,wv:'#fff0b0'},
 shade:{m:fxAr('#b8860b','#fff8e0','#ffd45a'),sc:1.2,gl:'#ffc040',gr:13,st:[['#ffd060',6,.05]],sp:['smoke',['#e8d8a8'],4,.1,4]},
 hollow:{m:fxAr('#c8941c','#ffffff','#ffd45a'),sc:1.6,gl:'#ffc840',gr:18,st:[['#ffe080',9,.06]],sp:['smoke',['#f0e2b8'],5,.12,6]},
 rroot:{m:['arrow',{cols:['#3a2c16','#a8d070','#7aa040']}],sc:1.7,gl:'#78c840',gr:11,st:[['#90d050',7,.045]],sp:['dot',['#b8f070'],2,.07,5]},
 rbomb:{m:['bomb',{turn:{y:-9}}],sc:.95,gl:'#ff9a30',gr:12,sp:['fire',0,3,.05,4],spin:5,sh:6},
 rcrown:{m:['crown',{}],sc:1.15,gl:'#ffd880',gr:20,sp:['dot',['#ffe8a0'],3,.09,9],spin:6,sh:6},
 rmoon:{m:['moon',{cols:['#f4faff','#8aa0d0'],gl:'12'}],sc:1.5,gl:'#c8dcff',gr:24,st:[['#b8ccff',9,.05]],sp:['dot',['#e8f0ff'],4,.1,9],spin:3},
 rtide:{m:fxOb('#2a7ab0','#d8f4ff'),sc:1.35,gl:'#50b0e0',gr:21,st:[['#60c0f0',9,.05]],sp:['dot',['#d8f4ff','#60c0f0'],5,.09,8]},
 rsand:{m:fxOb('#3a2e22','#ffd880','#ffe8a8'),sc:1.35,gl:'#e0b860',gr:20,sp:['whirl',['#ffe0a0','#d0a050'],8,.09,10]},
 rwidow:{m:fxOb('#3a1c20','#ff8a40','#ffc070'),sc:1.3,gl:'#ff7a30',gr:21,sp:['fire',0,4,.08,6]},
 rwyrm:{m:fxOb('#5a90b8','#ffffff','#e8faff'),sc:1.35,gl:'#b0e8ff',gr:22,st:[['#a8e4ff',9,.05]],sp:['dot',['#ffffff','#b0e8ff'],6,.1,9]},
 rball:{m:['ball',{cols:['#4e5864']}],sc:1.2,st:[['#a0bec8',6,.03]],sp:['smoke',['#7a8a94'],4,.1,5],spin:6,sh:7},
 rember:{m:fxAr('#2a1c18','#ffc060','#ff6a20'),sc:1.55,gl:'#ff7a20',gr:17,st:[['#ff6a1a',8,.05]],sp:['fire',0,5,.09,5]},
 rice:{m:['shard',{}],sc:1.15,gl:'#90e0ff',gr:17,st:[['#a0e4ff',7,.05]],sp:['dot',['#ffffff'],4,.09,7]},
 rleaf:{m:['leaf',{cols:['#e0b850','#6a4a18']}],sc:1.15,gl:'#e8c060',gr:11,st:[['#e8c878',6,.04]],sp:['dot',['#ffe0a0'],2,.08,7]},
 rbolt:{m:['zap',{}],sc:1.35,gl:'#70b0ff',gr:26,st:[['#70b0ff',10,.05]],arc:'#ffffff'},
 rgale:{m:fxAr('#3a3e54','#ffffff','#e8eefc'),sc:1.45,gl:'#c8d8ff',gr:11,st:[['#d8e8ff',7,.06]],gu:1}};
const FXN={ /* the plain ones */
 ranged:{m:fxAr('#8a6638','#c8ccd4','#e8dcc0'),sc:1.05,st:[['#e8dcb0',2.6,.04]]},
 blast:{m:fxAr('#6a3a1c','#ffb040','#ff7a28'),sc:1.15,gl:'#ff9a30',gr:11,st:[['#ff9030',5,.045]],sp:['fire',0,3,.07,3]},
 spec:{m:fxAr('#c858b8','#ffffff','#ff9cf0'),sc:1.3,gl:'#ff5ce0',gr:17,st:[['#ff5ce0',8,.055],['#ffc8f8',4,.05]],sp:['dot',['#ff9cf0','#ffffff'],4,.09,6]},
 folr:{m:fxAr('#4a7a40','#c8f0c0','#8ae080'),sc:.85,st:[['#8ae080',2.4,.035]]},
 magic:{m:fxOb('#2a5ae0','#a8d0ff'),sc:.95,gl:'#5599ff',gr:19,st:[['#4a8aff',7,.05]],sp:['dot',['#a8ccff','#5c9aff'],4,.08,6]},
 folm:{m:fxOb('#4a70c8','#c8d8ff'),sc:.65,gl:'#8ab0ff',gr:12,st:[['#8ab0ff',4,.04]]},
 dfr:{m:fxAr('#7a2c14','#fff0b0','#ff7a20'),sc:1.35,gl:'#ff7020',gr:16,st:[['#ff5a14',9,.06],['#ffc050',4,.05]],sp:['fire',0,6,.1,6]},
 dfm:{m:['fbolt',{}],sc:1.35,gl:'#ff6a18',gr:23,st:[['#ff5a14',10,.05]],sp:['fire',0,7,.1,8]}};
/* the monsters' shots: the look's key (shotLook) -> [model, how much bigger than the plain shape] */
const FXE={lich:['skull',1],drake:['lance',1],frostq:['shard',1],webq:['sting',1],pharaoh:['scarab',1],stormg:['jav',1],dragon:['meteor',1]};
for(const k in FXE){const l=BSHOT[k],mk=l.mk;l.mk=()=>fxP(FXE[k][0])||mk()}
for(const k of ['ice','rock']){const mk=ZSPK[k];ZSPK[k]=()=>(k==='ice'?fxP('ispk',{mono:'#8cb0ff'}):fxP('rspk'))||mk()}
const fxLook=b=>{if(b.vk)return FXV[b.vk]||null;const sh=PL[b.o];if(!b.fol&&!b.sp&&sh&&sh.kit&&sh.kit.w[b.s]==='dfire')return b.s==='ranged'?FXN.dfr:FXN.dfm;return b.s==='ranged'?b.sp?FXN.spec:b.fol?FXN.folr:b.blast?FXN.blast:FXN.ranged:b.fol?FXN.folm:FXN.magic};
const fxMk=l=>l.mk||(l.k=l.m[0]+':'+(l.m[1]?JSON.stringify(l.m[1]):''),l.mk=()=>fxP(l.m[0],l.m[1])||[]);
/* sparks shed behind a shot, on the lifted ground: each has its own beat, so nothing has to be kept */
function fxShed(b,l,now){const [kd,cs,n,T_,sp]=l.sp,s0=(b.id||0)*7+(b.o||0)*3;
 for(let i=0;i<n;i++){const u=(now/(T_*3200)+fxH(i,s0%97))%1,f=u*T_,a=fxH(i,5)*6.283+now/300,w=sp*(.25+u*.75),x=b.x-b.vx*f+Math.cos(a)*w*.6,y=b.y-b.vy*f+Math.sin(a)*w*.6;
  if(kd==='fire'){fxAdd();ctx.globalAlpha=1-u;const r=(5.5-3*u)*(l.sc||1);fxStamp(fxDot(u<.35?'#ffc040':'#ff6a1a'),x,y,r)}
  else if(kd==='smoke'){fxOver();ctx.globalAlpha=.55*(1-u);fxStamp(fxPuff(cs[0]),x,y,4+9*u)}
  else if(kd==='whirl'){fxOver();const g=now/80+i*2.4,r=2+(i/n)*sp;ctx.globalAlpha=.9;ctx.fillStyle=cs[i%cs.length];ctx.beginPath();ctx.ellipse(b.x-b.vx*.02*(i/n)+Math.cos(g)*r,b.y-b.vy*.02*(i/n)+Math.sin(g)*r,3-i/n*1.4,1.5,g,0,7);ctx.fill()}
  else{fxAdd();ctx.globalAlpha=(1-u)*.95;fxStamp(fxDot(cs[i%cs.length]),x,y,3.4-1.8*u)}}fxOver()}
function fxShots(L){const m=ctx.getTransform(),lift=SHOTH*CP3,now=performance.now(),Q=[];for(const b of L){const l=fxLook(b);if(l)Q.push([b,l])}
 ctx.fillStyle='rgba(0,0,0,.24)';for(const [b,l] of Q){ctx.beginPath();ctx.arc(b.x,b.y,l.sh||(b.s==='ranged'?3:5),0,7);ctx.fill()}
 ctx.setTransform(m.a,m.b,m.c,m.d,m.e,m.f-SHOTH*ZM*CP3*SCL);
 for(const [b,l] of Q){const gh=b.gh?.5:1;if(l.st){fxAdd();for(const [c,w,k] of l.st){ctx.globalAlpha=.85*gh;fxStreak(b.x,b.y,-b.vx*k,-b.vy*k,w,c)}fxOver()}
  if(l.rb){fxAdd();['#ff7ac0','#ffe070','#70ffb0','#70c8ff'].forEach((c,i)=>{const h=Math.hypot(b.vx,b.vy)||1,o=(i-1.5)*2.4;ctx.globalAlpha=.8*gh;fxStreak(b.x-b.vy/h*o,b.y+b.vx/h*o,-b.vx*.05,-b.vy*.05,3.4,c)});fxOver()}
  if(l.gu){const h=Math.hypot(b.vx,b.vy)||1;ctx.strokeStyle='rgba(230,242,255,.65)';ctx.lineWidth=1.6;for(const s of [-1,1]){ctx.beginPath();for(let i=0;i<=10;i++){const f=i*4,q=s*(3+Math.sin(i*.9+now/60)*3.4);ctx.lineTo(b.x-b.vx/h*f-b.vy/h*q,b.y-b.vy/h*f+b.vx/h*q)}ctx.stroke()}}
  if(l.sp)fxShed(b,l,now)}
 for(const [b,l] of Q){fxUp(m,b.x,b.y);const y=b.y-lift,gh=b.gh?.5:1,ph=now/90+b.x*.05+b.y*.03;
  if(l.gl){const r=l.gr*(1+.1*Math.sin(ph));fxAdd();ctx.globalAlpha=.75*gh;fxStamp(halo3(l.gl),b.x,y,r);fxOver()}
  if(l.m){let yw=l.spin?now/1000*l.spin:yaw3(b.vx,b.vy);if(l.fc){yw=Math.atan2(Math.sin(yw),Math.cos(yw));yw=Math.max(-.7,Math.min(.7,yw))}ctx.globalAlpha=gh;const mk=fxMk(l);m3('fx:'+l.k,mk,b.x,b.y,yw,8,false,{dy:-lift,sc:l.sc})}
  if(l.wv){fxAdd();for(let i=0;i<2;i++){const u=(now/420+i*.5)%1;ctx.globalAlpha=.7*(1-u)*gh;fxStamp(fxRingP(l.wv),b.x,y,6+15*u)}}
  if(l.gl){fxAdd();ctx.globalAlpha=.22*gh;fxStamp(halo3(l.gl),b.x,y,l.gr*.55*(1+.25*Math.sin(ph*1.3)))}
  if(l.arc){fxAdd();fxArc(b.x,y,l.gr*.9,l.arc,gh)}fxOver()}
 ctx.setTransform(m)}
/* little lightnings jumping round something */
function fxArc(x,y,r,c,a){ctx.strokeStyle=c;ctx.lineWidth=1;ctx.globalAlpha=.8*(a||1);for(let k=0;k<2;k++){let g=Math.random()*6.28,q=r*.2;ctx.beginPath();for(let i=0;i<5;i++){ctx.lineTo(x+Math.cos(g)*q,y+Math.sin(g)*q);g+=(Math.random()-.5)*1.1;q+=r*.2}ctx.stroke()}}
{const old=drawShots;drawShots=function(L){if(!L.length)return;if(!KHI())return old(L);const N=L.filter(b=>!fxLook(b));if(N.length)old(N);fxShots(L)}}
/* the monsters' trails */
{const old=trail3,T_={arrow:[['#fff8e0',2.2,.035]],orb:l=>[[l.tc,7,.05]],fire:[['#ff5a14',10,.075],['#ffc050',5,.05]],ice:[['#a8e4ff',8,.06]],wisp:l=>[[l.tc,11,.075]],venom:[['#78e040',8,.055]],gold:[['#ffd060',9,.055]],zap:[['#a0c8ff',10,.08]]},
  S_={orb:l=>['dot',[l.tc],4,.08,6],fire:['fire',0,8,.1,8],ice:['dot',['#ffffff','#a8e4ff'],5,.09,9],wisp:l=>['dot',[l.tc],5,.11,10],venom:['dot',['#a0f060'],4,.08,6],gold:['dot',['#fff0a0'],5,.09,10]};
 trail3=function(b,l){if(!KHI())return old(b,l);const s=l.sc*.9,tl=l.tl||1,ev=v=>typeof v==='function'?v(l):v;ctx.globalAlpha=.85;for(const [c,w,k] of ev(T_[l.tr])||[])fxStreak(b.x,b.y,-b.vx*k*tl,-b.vy*k*tl,w*s,c);ctx.globalAlpha=1;const sp=ev(S_[l.tr]);if(sp)fxShed(b,{sp:[sp[0],sp[1],sp[2],sp[3]*tl,sp[4]*s],sc:l.sc},performance.now());fxAdd()}}
/* the spire bosses' shots, hundreds at once: one picture each */
const fxOrbP=(c,c2)=>fxS('o'+c,64,64,g=>{const h=g.createRadialGradient(32,32,0,32,32,32);h.addColorStop(0,rgba3(c,.9));h.addColorStop(.42,rgba3(c,.5));h.addColorStop(1,rgba3(c,0));g.fillStyle=h;g.fillRect(0,0,64,64);
 g.fillStyle='rgba(20,10,40,.85)';g.beginPath();g.arc(32,32,14.6,0,7);g.fill();const q=g.createRadialGradient(28,27,1,32,32,13);q.addColorStop(0,'#ffffff');q.addColorStop(.25,c2);q.addColorStop(.7,c);q.addColorStop(1,shade(c,-60));g.fillStyle=q;g.beginPath();g.arc(32,32,12.4,0,7);g.fill();
 g.strokeStyle=rgba3(c2,.8);g.lineWidth=1.6;for(const a of [0,2.1,4.2]){g.beginPath();g.arc(32,32,9,a,a+1.2);g.stroke()}g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(27.4,26.4,3.4,2.3,-.7,0,7);g.fill()});
{const old=spOrbs;spOrbs=function(L){if(!L.length)return;if(!KHI())return old(L);const lift=SHOTH*CP3,now=performance.now();G3();ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();for(const b of L){ctx.moveTo(b.x+5,b.y);ctx.arc(b.x,b.y,5,0,7)}ctx.fill();
  const m=ctx.getTransform();for(const b of L){fxUp(m,b.x,b.y);fxStamp(fxOrbP(SPCOL[b.bh-1],SPCOL2[b.bh-1]),b.x,b.y-lift,15.5+1.2*Math.sin(now/110+b.x*.1))}G3()}}
/* ---- bursts ---- sparks glow and fly up from where they burst (whichever way the camera looks), chips tumble, dust swells and thins */
const FXK={},fxKind=p=>{const k=p.col+(p.g>=180?'g':'');if(FXK[k])return FXK[k];const [r,g,b]=rgb3(p.col),hi=Math.max(r,g,b),lo=Math.min(r,g,b);return FXK[k]=p.g>=180&&hi<250?'chip':hi>=186&&(hi>=236||(hi-lo)/hi>.3)?'spark':'puff'};
function fxPart(p,m){const a=Math.max(0,Math.min(1,p.t/p.t0*1.4));let x=p.x,y=p.y;if(p.x0!=null){fxUp(m,p.x0,p.y0);y-=6}else if(p.h&&V3ON)ctx.setTransform(m.a,m.b,m.c,m.d,m.e,m.f-SHOTH*ZM*CP3*SCL);else ctx.setTransform(m);
 const k=fxKind(p),s=p.sz||3;
 if(k==='spark'){fxAdd();ctx.globalAlpha=a;const v=Math.hypot(p.vx,p.vy);if(v>30)fxStreak(x,y,-p.vx*.07,-p.vy*.07,s*1.1,p.col);fxStamp(fxDot(p.col),x,y,s*1.5*(.55+.45*a));fxOver()}
 else if(k==='chip'){const g=(p.x+p.y)*.09+s,c=Math.cos(g)*s,d=Math.sin(g)*s;ctx.globalAlpha=Math.min(1,a*1.6);ctx.fillStyle=shade(p.col,-46);ctx.beginPath();ctx.moveTo(x+c,y+d);ctx.lineTo(x-d*.6,y+c*.6);ctx.lineTo(x-c,y-d*.8);ctx.fill();ctx.fillStyle=shade(p.col,20);ctx.beginPath();ctx.moveTo(x+c,y+d);ctx.lineTo(x+d*.7,y-c*.6);ctx.lineTo(x-c,y-d*.8);ctx.fill();ctx.globalAlpha=1}
 else{ctx.globalAlpha=a*.85;fxStamp(fxPuff(p.col[0]==='#'?p.col:'#787878'),x,y,s*(1.3+2.6*(1-p.t/p.t0)));ctx.globalAlpha=1}}
/* where it burst is kept with each bit; out in the world also which area it was in (they were never drawn there before, except the staffs' specials) */
{const old=burst;burst=function(x,y,n,cols,spd,life,g){const a=PRT.length;old(x,y,n,cols,spd,life,g);const z=state==='town'&&P?P.zn:null;for(let i=a;i<PRT.length;i++){PRT[i].x0=x;PRT[i].y0=y;if(z!=null)PRT[i].wz=z}}}
/* a blast: a shock ring over the ground and a flash */
function fxBlast(x,y,r,t,c){const u=1-Math.min(1,t/.3),R_=r*(.4+.6*Math.min(1,u*1.5));fxAdd();ctx.globalAlpha=Math.min(1,t/.3*1.3);fxStamp(fxRingP(c),x,y,R_*1.08);if(u<.5){ctx.globalAlpha=(1-u*2)*.8;fxStamp(halo3(c),x,y,r*1.1)}fxOver()}
/* called by the fight's drawing and by the world's: they say how the ground lies */
function fxRings(){for(const f of FX)fxBlast(f.x,f.y,f.r,f.t,f.col)}
function fxParts(){const m=ctx.getTransform();for(const p of PRT)fxPart(p,m);ctx.setTransform(m)}
{const old=mspWorld;mspWorld=function(){if(!KHI())return old();if(!PRT.some(q=>q.wz!=null)&&!FX.some(q=>q.wz!=null))return;const go=()=>{const ox=OX3,oy=OY3,at=q=>{OX3=WO[q.wz][0];OY3=WO[q.wz][1];const [a,b]=hlOff(OX3+(q.x0==null?q.x:q.x0),OY3+(q.y0==null?q.y:q.y0));OX3+=a;OY3+=b;G3()};
  for(const f of FX)if(f.wz!=null&&WO[f.wz]){at(f);fxBlast(f.x,f.y,f.r,f.t,f.col)}const RL=P&&P.zn===RLM;for(const q of PRT)if(q.wz!=null&&WO[q.wz]&&(q.wz===RLM)===RL&&(q.wz===ELZ)===(P.zn===ELZ)){at(q);fxPart(q,ctx.getTransform())}OX3=ox;OY3=oy;G3()};
  if(P&&elUp(P))atH(cnH(P.x,P.y),go);else go()}}
/* blows and shots out in the world (HV) */
function fxHV(h,k,x,y,m,lift){if(h.ring){ctx.setTransform(m);fxBlast(h.x,h.y,h.ring,.3*(1-k),h.c||'#ffe8b0');return}
 lift();const c=h.c&&h.c[0]==='#'?h.c:'#e8d8a0';if(h.ln){fxAdd();ctx.globalAlpha=1-k;fxStreak(h.tx,h.ty,h.x-h.tx,h.y-h.ty,(h.w||3)*2.2,c);ctx.globalAlpha=(1-k)*.7;fxStamp(fxDot(c),h.tx,h.ty,9);fxOver();return}
 const dx=h.tx-h.x,dy=h.ty-h.y,rg=h.s==='ranged',l=rg?{...FXN.ranged}:{...FXN.magic};fxAdd();ctx.globalAlpha=.85;fxStreak(x,y,-dx*.14,-dy*.14,rg?3.4:7,rg?c:h.c||'#5599ff');fxOver();
 const lf=SHOTH*CP3,q=h.c||(rg?null:'#5599ff');if(rg){l.m=['arrow',{cols:['#8a6638','#c8ccd4',h.c||'#e8dcc0']}]}else l.m=fxOb(shade(q,-60),shade(q,60));fxUp(m,x,y);if(!rg){fxAdd();ctx.globalAlpha=.75;fxStamp(halo3(q),x,y-lf,18);fxOver()}
 l.mk=null;const mk=fxMk(l);m3('fx:'+l.k,mk,x,y,yaw3(dx,dy),8,false,{dy:-lf,sc:rg?1.05:.95*Math.max(.8,(h.w||5)/5)})}
/* level-up fireworks */
{const old=lfwDraw;lfwDraw=function(){if(!KHI())return old();if(!LFW.length||PSX==null)return;ctx.save();ctx.setTransform(SCL,0,0,SCL,SCL*PSX,SCL*PSY);const z=Math.min(1.6,Math.max(.8,ZM*.7));ctx.scale(z,z);
  for(const p of LFW){const a=Math.max(0,Math.min(1,p.t/p.t0*1.4));fxAdd();if(p.ring){ctx.globalAlpha=a;fxStamp(halo3(p.col),p.x,p.y,p.ring*1.5*a);fxStamp(fxRingP(p.col),p.x,p.y,p.ring*(1.1-p.t/p.t0*.7));continue}
   ctx.globalAlpha=a*(.7+.3*Math.sin(p.t*60+p.x));if(p.vx||p.vy)fxStreak(p.x,p.y,-p.vx*.09,-p.vy*.09,p.sz*1.2,p.col);fxStamp(fxDot(p.col),p.x,p.y,p.sz*1.7)}ctx.restore()}}
/* hit numbers: a splat that pops up, instead of a plain dot */
const fxSplP=(c,b)=>fxS('h'+c+b,72,72,g=>{g.translate(36,36);const n=b?14:11,sh=k=>{g.beginPath();for(let i=0;i<=n*2;i++){const a=i/n*Math.PI,r=(i%2?20:24+4*fxH(i%(n*2),b?3:1))*k;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r*.96)}g.closePath()};
 g.lineJoin='round';g.fillStyle='rgba(12,6,4,.9)';sh(1.16);g.fill();if(b){g.fillStyle='#ffe070';sh(1.08);g.fill()}const q=g.createLinearGradient(0,-24,0,24);q.addColorStop(0,shade(c,46));q.addColorStop(.45,c);q.addColorStop(1,shade(c,-52));g.fillStyle=q;sh(.93);g.fill();g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(-4,-12,11,4.6,-.25,0,7);g.fill()});
const fxHex=c=>c[0]!=='#'?null:c.length===4?'#'+[...c.slice(1)].map(q=>q+q).join(''):c.slice(0,7);
{const old=splDot;splDot=function(s){const c=fxHex(s.col||'');if(!KHI()||!c)return old(s);const u=.9-s.t,k=u<.14?.6+.75*Math.min(1,u/.07)-(u>.07?.35*(u-.07)/.07:0):1,r=(s.b?21:15)*k;fxStamp(fxSplP(c,s.b?1:0),s.x,s.y,r);tx(String(s.n),s.x,s.y+(s.b?6:5),'#fff',s.b?17:13,'center')}}
/* ---- fires ---- */
const FXSP=[0,1,2,3,4,5,6,7].map(i=>()=>{const F=fxP('spit');if(!F)return spit3(i%3);const c=Math.cos(i*Math.PI/4),s=Math.sin(i*Math.PI/4);return F.map(f=>f.p.every(p=>Math.abs(p[0])<16.5&&Math.hypot(p[1]-36,p[2])<7.4)?{...f,p:f.p.map(([x,y,z])=>[x,36+(y-36)*c-z*s,(y-36)*s+z*c])}:f)});
function fxFire(x,y,sz,left,spit){const t=performance.now()/1000,big=sz>1,fade=left===undefined?1:Math.min(1,left/8),h=big?1.1:.85;litHere(x,y,12,big?150:110,'255,140,50');
 fxAdd();ctx.globalAlpha=(.42+.08*Math.sin(t*9+x)+.05*Math.sin(t*23))*fade;fxStamp(halo3('#ff8a30'),x,y,58*sz,58*sz*SP3);fxOver();
 if(big)m3('fx:camp',()=>fxP('camp')||[],x,y,CAMYAW,8,false,{st:1});m3('fx:logs',()=>fxP('logs')||[],x,y,CAMYAW,8,false,{st:1,sc:big?1:.8});
 if(fade>.04){const q=Math.max(.25,Math.ceil(fade*4)/4),f=Math.floor(t*10+x*.37)%6;m3('fx:flame'+f,()=>fxP('flame'+f)||[],x,y-2,CAMYAW,8,false,{st:1,sc:(spit?.78:h)*q,ow:0});
  fxAdd();ctx.globalAlpha=.5*fade;fxStamp(halo3('#ffb050'),x,y-13*h*CP3,19*h,24*h);for(let i=0;i<7;i++){const u=(t*(.55+fxH(i,2)*.4)+fxH(i,x|0))%1,a=fxH(i,9)*6.3;ctx.globalAlpha=(1-u)*fade;fxStamp(fxDot(u<.4?'#ffd060':'#ff7a20'),x+Math.cos(a)*7*sz+Math.sin(t*3+i*2)*4*u,y-(14+58*u)*h,2.6-1.4*u)}fxOver();
  for(let i=0;i<3;i++){const u=(t*.32+i/3)%1;ctx.globalAlpha=.2*Math.sin(u*Math.PI)*fade;fxStamp(fxPuff('#5a5654'),x+Math.sin(t*.8+i*2)*5+u*9,y-(38+46*u)*h,7+12*u)}ctx.globalAlpha=1}
 if(spit){const g=Math.floor(t*2)%8;m3('fx:spit'+g,FXSP[g],x,y,CAMYAW,8,false,{st:1})}}
/* a dragon's breath: tongues of fire rolling out along the cone, smoke at its end (drawn along +x) */
function fxBreath(){const t=performance.now()/1000;for(let i=0;i<12;i++){const u=(t*1.1+fxH(i,4))%1,q=(fxH(i,6)-.5)*1.1;ctx.globalAlpha=.4*Math.sin(u*Math.PI);fxStamp(fxPuff('#4a3a34'),Math.cos(q)*(200+210*u),Math.sin(q)*(200+210*u),26+26*u)}
 fxAdd();for(let i=0;i<64;i++){const u=(t*(1.5+fxH(i,2)*.7)+fxH(i,1))%1,q=(fxH(i,3)-.5)*1.16+Math.sin(t*7+i)*.03,r=14+385*u,s=11+30*u;ctx.globalAlpha=Math.min(1,(1-u)*1.5)*.8;const m=ctx.getTransform();ctx.rotate(q);ctx.translate(r,0);ctx.drawImage(fxFlameP(u<.35?2:i%2),-s,-s*.62,s*2.2,s*1.24);ctx.setTransform(m)}
 for(let i=0;i<20;i++){const u=(t*2+fxH(i,8))%1,q=(fxH(i,7)-.5)*1.1;ctx.globalAlpha=1-u;fxStamp(fxDot('#ffc040'),Math.cos(q)*400*u,Math.sin(q)*400*u,4)}fxOver()}
/* Fire rain's burst */
{const old=zFire;zFire=function(x,y,r,f,sd){if(!KHI())return old(x,y,r,f,sd);U3(x,y);const a=Math.max(0,1-f);for(let i=0;i<8;i++){const g=zr(sd,i+7)*6.283,d=r*(.3+.7*zr(sd,i+31))*Math.min(1,f*2.4);ctx.globalAlpha=.55*a*Math.min(1,f*4);fxStamp(fxPuff('#4a3c38'),x+Math.cos(g)*d,y+Math.sin(g)*d*SP3-70*f*zr(sd,i),12+30*f)}
  fxAdd();ctx.globalAlpha=a*.85;fxStamp(halo3('#ff7020'),x,y,r*1.4,r*1.4*SP3);ctx.globalAlpha=a;fxStamp(fxRingP('#ff9a40'),x,y,r*(.3+.9*Math.min(1,f*2)),r*(.3+.9*Math.min(1,f*2))*SP3);
  for(let i=0;i<20;i++){const g=zr(sd,i)*6.283,d=r*(.15+.85*zr(sd,i+30))*Math.min(1,f*3),h=(20+75*zr(sd,i+60))*f,s=(13+15*zr(sd,i+90))*(1-f*.7),m=ctx.getTransform();ctx.globalAlpha=a;ctx.translate(x+Math.cos(g)*d,y+Math.sin(g)*d*SP3-h);ctx.rotate(-Math.PI/2+Math.cos(g)*.4);ctx.drawImage(fxFlameP(i),-s*.5,-s*.6,s*1.8,s*1.2);ctx.setTransform(m)}fxOver()}}
/* a red warning on the ground: its edge shines, notches turn round it, and the inner ring meets it when it hits. f: 0 to 1 */
const fxWarnP=fxC=>fxS('w'+fxC,256,256,g=>{const q=g.createRadialGradient(128,128,0,128,128,127);q.addColorStop(0,rgba3(fxC,.26));q.addColorStop(.7,rgba3(fxC,.34));q.addColorStop(.93,rgba3(fxC,.55));q.addColorStop(.97,rgba3(fxC,.95));q.addColorStop(1,rgba3(fxC,0));g.fillStyle=q;g.beginPath();g.arc(128,128,127,0,7);g.fill();
 g.translate(128,128);g.fillStyle='rgba(255,214,190,.9)';for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(104,-7);g.lineTo(118,0);g.lineTo(104,7);g.lineTo(108,0);g.fill()}});
function fxWarn(x,y,r,f,c){const now=performance.now(),m=ctx.getTransform();ctx.globalAlpha=.62+.34*f+.12*Math.sin(now/60);ctx.translate(x,y);ctx.rotate(now/2600);fxStamp(fxWarnP(c||'#ff4632'),0,0,r*1.01);ctx.setTransform(m);ctx.globalAlpha=1;ctx.strokeStyle='rgba(255,214,190,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,Math.max(.1,r*f),0,7);ctx.stroke()}
/* ---- the Deepforge's hot plates: the iron itself heats up, dull red to white, then fire comes through ---- */
const FXHP=[],fxHot=i=>{if(FXHP[i])return FXHP[i];const c=[['#8a2a14','#ff7a20','#c8501c'],['#e85a18','#ffe070','#ffa030'],['#ffb850','#fffbe0','#fff0a0']][i],L=flFaces('flr_plate',c),o=flCv(194,194),g=o.getContext('2d');if(!L.length)return null;g.scale(2,2);g.fillStyle=c[1];g.fillRect(0,0,97,97);flDraw(g,L,0,0);return FXHP[i]=o};
{const old=dfPlates;dfPlates=function(){if(!KHI()||!fxHot(0))return old();const q=DFP,now=performance.now(),t=now/1000,put=(i,x,y,a)=>{ctx.globalAlpha=Math.max(0,Math.min(1,a));ctx.drawImage(fxHot(i),x,y,DFPW-1.6,DFPH-1.6)};
  for(let i=0;i<q.a.length;i++){const v=q.a[i];if(!v)continue;const [mx,my]=dfMid(i),x=mx-DFPW/2+.8,y=my-DFPH/2+.8,w=DFPW-6,h=DFPH-6;
   if(v>0){if(v>DFWN+20){put(0,x,y,.3);continue} /* (a sweep's later lines: only a faint warmth yet) */
    const k=1-Math.min(1,v/DFWN),pu=.1*Math.sin(now/70)*k;put(0,x,y,.35+k*1.6);if(k>.45)put(1,x,y,(k-.45)*.9+pu);fxAdd();ctx.globalAlpha=.08+.2*k+pu; /* (kept well darker than a plate that burns) */fxStamp(halo3('#ff6a20'),mx,my,DFPW*.72,DFPH*.72);
    for(let j=0;j<4;j++){const u=(t*(.9+k)+fxH(j,i))%1;ctx.globalAlpha=(1-u)*k;fxStamp(fxDot('#ff9a30'),mx+(fxH(j,i+9)-.5)*w,my+(fxH(j,i+19)-.5)*h-u*26,3)}fxOver();
    ctx.strokeStyle='rgba(255,'+Math.round(170+60*k)+',90,'+(.55+.4*k)+')';ctx.lineWidth=3;ctx.strokeRect(mx-w/2+1.5,my-h/2+1.5,w-3,h-3);const s=1-k;ctx.strokeStyle='rgba(255,240,170,.85)';ctx.lineWidth=2;ctx.strokeRect(mx-w/2*s,my-h/2*s,w*s,h*s)}
   else{const k=Math.min(1,-v/DFLV);put(1,x,y,1);put(2,x,y,k*.9);fxAdd();ctx.globalAlpha=.5+.35*k;fxStamp(halo3('#ff7a20'),mx,my,DFPW*.95,DFPH*.95);
    const m=ctx.getTransform();for(let j=0;j<9;j++){const u=(t*2.1+fxH(j,i))%1,px=mx+(fxH(j,i+3)-.5)*w*.85,py=my+(fxH(j,i+7)-.5)*h*.85,s=(12+13*fxH(j,2))*(.5+.5*k);fxUp(m,px,py);ctx.translate(px,py-u*20);ctx.rotate(-Math.PI/2+Math.sin(t*6+j)*.2);ctx.globalAlpha=Math.sin(u*Math.PI)*(.4+.6*k);ctx.drawImage(fxFlameP(j),-s*.4,-s*.6,s*2,s*1.2)}ctx.setTransform(m);fxOver()}}
  if(q.gt>0){fxAdd();for(let j=0;j<46;j++){const s=(j*197%1000)/1000,u0=(now/900+(j*71%100)/100)%1,u=q.gx?AX0+(q.gx>0?u0:1-u0)*(AX1-AX0):AX0+s*(AX1-AX0),r=q.gy?AY0+(q.gy>0?u0:1-u0)*(AY1-AY0):AY0+s*(AY1-AY0);ctx.globalAlpha=.55;fxStreak(u,r,-q.gx*64,-q.gy*64,3.4,'#e8dcc8')}fxOver()}}} /* the wind */
/* ---- the Vault's light: a beam with dust drifting in it, a flare where it comes in and at every mirror ---- */
const fxBeamP=fxS_=>fxS('beam',8,64,g=>{const q=g.createLinearGradient(0,0,0,64);for(const [k,c] of [[0,'rgba(255,170,40,0)'],[.22,'rgba(255,180,50,.16)'],[.38,'rgba(255,206,90,.5)'],[.46,'rgba(255,246,200,.95)'],[.5,'#ffffff'],[.54,'rgba(255,246,200,.95)'],[.62,'rgba(255,206,90,.5)'],[.78,'rgba(255,180,50,.16)'],[1,'rgba(255,170,40,0)']])q.addColorStop(k,c);g.fillStyle=q;g.fillRect(0,0,8,64)});
{const old=vtFloor;vtFloor=function(){if(!KHI())return old();const q=VTP,now=performance.now(),t=now/1000,R_=vtRays(q.w,q.o,cur%SPFN),m=ctx.getTransform();ctx.save();fxAdd();
  for(const [x0,y0,x1,y1] of R_){const L=Math.hypot(x1-x0,y1-y0);if(L<1)continue;ctx.setTransform(m);ctx.translate(x0,y0);ctx.rotate(Math.atan2(y1-y0,x1-x0));for(const [w,a] of [[40+3*Math.sin(now/170),.5],[21+2*Math.sin(now/110),1]]){ctx.globalAlpha=a;ctx.drawImage(fxBeamP(),0,-w,L,w*2)}
   for(let i=0;i<L/26;i++){const u=(t*.32+fxH(i,3))%1,y=(fxH(i,5)-.5)*30+Math.sin(t*1.6+i)*4;ctx.globalAlpha=.85*Math.sin(u*Math.PI);fxStamp(fxDot('#ffe080'),u*L,y,2.4+1.6*fxH(i,8))}}
  ctx.setTransform(m);for(const [x0,y0,x1,y1] of R_){ctx.globalAlpha=.75+.1*Math.sin(now/90);fxStamp(halo3('#ffe890'),x1,y1,34);ctx.save();ctx.translate(x1,y1);ctx.rotate(t*.5);ctx.globalAlpha=.6;for(let i=0;i<4;i++){ctx.rotate(Math.PI/4);ctx.drawImage(fxBeamP(),-30,-3,60,6)}ctx.restore()}
  for(const [w,at] of q.w){const x=w===0?AX0:w===2?AX1:at,y=w===1?AY0:w===3?AY1:at;ctx.globalAlpha=.95;fxStamp(halo3('#ffd060'),x,y,82)}ctx.restore()}}
/* the sandstorm: rolling dust and flying sand, over everyone's feet; the tide of sand is a wall of the same */
{const old=vtStorm;vtStorm=function(){if(!KHI())return old();const q=VTP,now=performance.now(),t=now/1000;if(q.st>.04){const [x0,x1,y0,y1]=vtSafe(),X0=AX0-30,X1=AX1+30,Y0=AY0-40,Y1=AY1+30,B_=[[X0,Y0,X1-X0,y0-Y0],[X0,y1,X1-X0,Y1-y1],[X0,y0,x0-X0,y1-y0],[x1,y0,X1-x1,y1-y0]];ctx.save();ctx.globalAlpha=1;
   ctx.beginPath();for(const [a,b,c,d] of B_)if(c>0&&d>0)ctx.rect(a,b,c,d);ctx.fillStyle='rgba(188,138,66,.5)';ctx.fill();ctx.clip();for(let i=0;i<150;i++){const u=(fxH(i,1)+t*(.1+.08*fxH(i,2)))%1,x=X0+u*(X1-X0),y=Y0+fxH(i,3)*(Y1-Y0)+Math.sin(t*1.3+i)*12;ctx.globalAlpha=.8;fxStamp(fxPuff(i%3?'#d8a85a':'#a87c3e'),x,y,34+26*fxH(i,4))}
   fxAdd();for(let i=0;i<70;i++){const u=(i*.618+t*(.5+i%3*.16))%1,x=X0+u*(X1-X0),y=Y0+((i*.377)%1)*(Y1-Y0)+Math.sin(t*3+i)*8;ctx.globalAlpha=.6;fxStreak(x,y,-54-i%4*12,4,2.6,'#ffe8b0')}ctx.restore();fxOver();
   ctx.strokeStyle='rgba(255,232,170,.8)';ctx.lineWidth=3;ctx.setLineDash([14,8]);ctx.lineDashOffset=-now/30;ctx.strokeRect(x0,y0,x1-x0,y1-y0);ctx.setLineDash([])}
  if(q.tx>0)for(const [a,b] of [[AY0,q.tg-82],[q.tg+82,AY1]]){if(b<=a)continue;ctx.fillStyle='rgba(176,126,56,.8)';ctx.fillRect(q.tx-26,a,52,b-a);for(let y=a+4,i=0;y<b;y+=11,i++)for(let j=0;j<3;j++){const u=(t*1.3+fxH(i,j))%1;ctx.globalAlpha=.9*(1-u*.6);fxStamp(fxPuff(j===2?'#f0d8a0':j?'#d8b06a':'#a87c3e'),q.tx-20+j*18+u*10,y+Math.sin(t*5+i)*2-j*u*10,15+7*u)}ctx.globalAlpha=1}}}
/* ---- a boss's armour, shield or ward ---- */
const fxBubP=c=>fxS('b'+c,128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,63);q.addColorStop(0,rgba3(c,.03));q.addColorStop(.6,rgba3(c,.1));q.addColorStop(.86,rgba3(c,.42));q.addColorStop(.95,rgba3(c,.95));q.addColorStop(1,rgba3(c,0));g.fillStyle=q;g.fillRect(0,0,128,128);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(64,64,50,3.5,4.5);g.stroke();g.lineWidth=2.4;g.beginPath();g.arc(64,64,50,4.68,4.86);g.stroke();
 g.globalCompositeOperation='source-atop';g.strokeStyle=rgba3(c,.35);g.lineWidth=1.2;for(let j=-1;j<9;j++)for(let i=-1;i<9;i++){const x=i*18+(j%2)*9,y=j*15.6;g.beginPath();for(let k=0;k<6;k++)g.lineTo(x+Math.cos(k*Math.PI/3+Math.PI/6)*10.4,y+Math.sin(k*Math.PI/3+Math.PI/6)*10.4);g.closePath();g.stroke()}});
/* the bar over a boss that can be hurt now */
const fxDown=(e,top,rx,ry,cy,c,bar,bg,k,w0,tc)=>{const t=performance.now()/1000;fxAdd();ctx.globalAlpha=.45+.2*Math.sin(t*13);fxStamp(halo3(c),e.x,cy,rx*1.6,ry*1.3);for(let i=0;i<9;i++){const u=(t*.9+fxH(i,2))%1,a=fxH(i,4)*6.3;ctx.globalAlpha=1-u;fxStamp(fxDot(c),e.x+Math.cos(a)*rx*(.4+.9*u),cy+Math.sin(a)*ry*.6-u*30,3.4)}fxOver();const w=56;ctx.fillStyle='#120a08';ctx.fillRect(e.x-w/2-1.5,top-25.5,w+3,8);ctx.fillStyle=bg;ctx.fillRect(e.x-w/2,top-24,w,5);ctx.fillStyle=bar;ctx.fillRect(e.x-w/2,top-24,w*Math.min(1,k),5);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(e.x-w/2,top-24,w*Math.min(1,k),2);tx(w0,e.x,top-29,tc,12,'center')};
/* models going round it: those behind are fainter */
const fxOrbit=(n,e,cy,rx,ry,sp,key,mk,sc,f)=>{const t=performance.now()/1000;ctx.save();for(let i=0;i<n;i++){const a=t*sp+i*6.2832/n,b=Math.sin(a),x=e.x+Math.cos(a)*rx,y=cy+b*ry;ctx.globalAlpha=b>-.15?1:.45;if(f)f(x,y,b);m3(key,mk,x,y,-a+Math.PI/2,8,false,{sc})}ctx.restore()};
{const old=spShield;spShield=function(e,top){if(!KHI())return old(e,top);const d=T[e.t],t=performance.now()/1000,c=SPCOL[d.bh-1],cy=(e.y+top)/2+4,ry=(e.y-top)/2+12,rx=ry*.76;fxAdd();ctx.globalAlpha=.4+.12*Math.sin(t*6);fxStamp(halo3(c),e.x,cy,rx*1.5,ry*1.5);fxOver();ctx.globalAlpha=.95;fxStamp(fxBubP(c),e.x,cy,rx*(1+.015*Math.sin(t*5)),ry);fxAdd();const u=(t*.7)%1;ctx.globalAlpha=.5*Math.sin(u*Math.PI);fxStamp(fxRingP(c),e.x,cy+ry*(1-2*u)*.8,rx*Math.sqrt(1-Math.pow((1-2*u)*.8,2)),rx*.24);fxOver();tx('IMMUNE',e.x,top-34,'#e8f4ff',12,'center')}}
{const old=dfArm;dfArm=function(e,top){if(!KHI())return old(e,top);if(e.intro>0)return;const cy=(e.y+top)/2+6,ry=(e.y-top)/2+8,rx=ry*.6;if(e.ck>0)return fxDown(e,top,rx,ry,cy,'#ff7a1a','#ffb030','#2a1408',e.ck/DFBS[T[e.t].df-1].ck,'CRACKED','#ffd860');
  fxOrbit(7,e,cy,rx*1.3,ry*.34,.9,'fx:runeb',()=>fxP('rune',{cols:['#8ad0ff'],gl:'1'})||[],1.15,(x,y,b)=>{const a=ctx.globalAlpha;fxAdd();ctx.globalAlpha=a*.6;fxStamp(halo3('#5ab0ff'),x,y,13);fxOver();ctx.globalAlpha=a});tx('RUNE ARMOUR',e.x,top-22,'#9ac8e8',9,'center')}}
{const old=vtArm;vtArm=function(e,top){if(!KHI())return old(e,top);if(e.intro>0)return;const t=performance.now()/1000,cy=(e.y+top)/2+6,ry=(e.y-top)/2+10,rx=ry*.72;if(e.ck>0)return fxDown(e,top,rx,ry,cy,'#ffe060','#ffe060','#2a2008',e.ck/VTEX[T[e.t].sv-1],'SHIELD DOWN','#fff0a0');
  for(let i=0;i<34;i++){const a=t*(2.4+i%3*.5)+i*2.1,h=((i*.618+t*.35)%1)*2-1,k=Math.sqrt(1-h*h),b=Math.sin(a);ctx.globalAlpha=(b>0?.62:.3);fxStamp(fxPuff(i%3?'#e8c884':'#b88c4a'),e.x+Math.cos(a)*rx*1.15*k,cy+h*ry+b*7,9+4*k,6)}fxAdd();for(let i=0;i<12;i++){const a=t*3.4+i*1.9,h=((i*.37+t*.5)%1)*2-1,k=Math.sqrt(1-h*h);ctx.globalAlpha=Math.sin(a)>0?.7:.25;fxStreak(e.x+Math.cos(a)*rx*1.2*k,cy+h*ry+Math.sin(a)*6,Math.sin(a)*26,-2,2.6,'#ffe8b0')}fxOver();tx('SAND SHIELD',e.x,top-22,'#f0d890',9,'center')}}
{const old=htArm;htArm=function(e,top){if(!KHI())return old(e,top);if(e.intro>0)return;const cy=(e.y+top)/2+6,ry=(e.y-top)/2+8,rx=ry*.75;if(e.ck>0)return fxDown(e,top,rx,ry,cy,'#b060ff','#d8a0ff','#180a28',e.ck/HTCK[T[e.t].ht-1],'WARD BROKEN','#e8c8ff');
  ctx.globalAlpha=.55;fxStamp(fxBubP('#8a50e0'),e.x,cy,rx*1.15,ry*1.05);ctx.globalAlpha=1;const n=Math.max(0,e.hw|0);if(n)fxOrbit(n,e,cy,rx*1.4,ry*.5,1.3,'fx:ward',()=>fxP('shard',{mono:'#b478ff',turn:{rx:-Math.PI/2}})||[],1,(x,y)=>{const a=ctx.globalAlpha;fxAdd();ctx.globalAlpha=a*.6;fxStamp(halo3('#a050ff'),x,y,16);fxOver();ctx.globalAlpha=a});tx('WARD '+n,e.x,top-22,'#d8b8ff',10,'center')}}
/* the echoes' shots */
{const old=htShots;htShots=function(){if(!KHI())return old();if(!HTP)return;const m=ctx.getTransform(),now=performance.now();for(const b of HTP.s){const a=PL[b[5]]===P?.95:.35,ar=b[4]===1,x=b[0],y=b[1];ctx.setTransform(m.a,m.b,m.c,m.d,m.e,m.f-SHOTH*ZM*CP3*SCL);fxAdd();ctx.globalAlpha=a*.8;fxStreak(x,y,-b[2]*.05,-b[3]*.05,ar?5:7,'#9a50ff');fxUp(m,x,y);const yy=y-SHOTH*CP3;ctx.globalAlpha=a*.7;fxStamp(halo3('#9040ff'),x,yy,ar?13:20);fxOver();ctx.globalAlpha=a;const l=ar?FXV.htea:FXV.htem,mk=fxMk(l);m3('fx:'+l.k,mk,x,y,yaw3(b[2],b[3]),8,false,{dy:-SHOTH*CP3,sc:l.sc})}ctx.globalAlpha=1;ctx.setTransform(m)}}
/* the Throne's mark: runes turning in a violet well */
{const old=htFloor;htFloor=function(){if(!KHI())return old();const q=HTP,b=E.find(e=>T[e.t].ht&&!T[e.t].mir);if(!b||b.intro>0)return;const t=performance.now()/1000,k=b.ck>0?1:q.tm/HTDW,x=q.nx,y=q.ny;ctx.save();fxAdd();ctx.globalAlpha=.7+.15*Math.sin(t*5);fxStamp(halo3('#8a40e0'),x,y,62);ctx.globalAlpha=.6;fxStamp(fxRingP('#a060ff'),x,y,47);for(let i=0;i<2;i++){const u=1-(t*.6+i*.5)%1;ctx.globalAlpha=.5*(1-u);fxStamp(fxRingP('#c890ff'),x,y,46*u+3)}fxOver();
  ctx.translate(x,y);ctx.save();ctx.rotate(-t*.7);ctx.strokeStyle='#e0c0ff';ctx.lineWidth=2;ctx.lineCap='round';for(let i=0;i<8;i++){ctx.rotate(Math.PI/4);ctx.beginPath();ctx.moveTo(49,-4);ctx.lineTo(49,4);ctx.lineTo(54,i%2?0:4);if(i%3)ctx.lineTo(49,i%2?-1:0);ctx.stroke()}ctx.restore();ctx.strokeStyle='#ecd4ff';ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(0,0,40,-Math.PI/2,-Math.PI/2+6.2832*k);ctx.stroke();ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-12,0);ctx.lineTo(12,0);ctx.moveTo(0,-12);ctx.lineTo(0,12);ctx.stroke();ctx.restore()}}
/* the Hoard's gold: heaps of coins, the big ones with a cup and a crown in them */
{const old=hdFloor;hdFloor=function(){if(!KHI())return old();const t=performance.now()/1000;ctx.save();for(const g of HDP.g){const [x,y,v,l]=g,r=10+v*6,a=l<120?.4+.6*Math.abs(Math.sin(t*8)):1,k=v>=2?2:1;fxAdd();ctx.globalAlpha=a*(.3+.06*Math.sin(t*3+x));fxStamp(halo3('#ffc840'),x,y,r*1.9);fxOver();U3(x,y);ctx.globalAlpha=a;sh3(x,y,r+2);m3('fx:gold'+k,()=>fxP('gold'+k)||[],x,y,CAMYAW+(k===2?.3:.8),8,false,{st:1});
  fxAdd();for(let i=0;i<3;i++){const u=(t*.8+i/3+x*.013)%1,s=Math.sin(u*Math.PI)*a,p=x+(fxH(i,Math.floor(t*.8+i/3+x*.013))-.5)*r*1.3,q=y-3-fxH(i+5,Math.floor(t*.8+i/3+x*.013))*r*.6;ctx.globalAlpha=s;fxStamp(fxDot('#fff0a0'),p,q,5);ctx.drawImage(fxBeamP(),p-7*s,q-1,14*s,2);const m=ctx.getTransform();ctx.translate(p,q);ctx.rotate(Math.PI/2);ctx.drawImage(fxBeamP(),-7*s,-1,14*s,2);ctx.setTransform(m)}fxOver();G3()}ctx.restore();G3()}}
/* a dropped coin is a small heap of the same */
{const old=DROP3.coin;DROP3.coin=()=>{const F=fxP('gold1');return F?grp3({k:.52},F):old()}}
/* ---- moving water ---- glints that come and go on the open water, foam that laps along the shore, lava that breathes. Each tile's spots are found once,
   from its kinds of ground (ground-art.js) */
function fxTile(t){if(t.fx)return t.fx;if(!t.k||!t.raw)return null;const N=TLPX+t.M*2,K=t.k,D=t.raw.data,wt=q=>K[q]===GD.water&&D[q*4+2]>D[q*4]+15&&D[q*4+2]>=D[q*4+1]-6 /* (some grass by the shore is down as water too) */,X0=WX0+(t.i*TLPX-t.M)*4,Y0=WY0+(t.j*TLPX-t.M)*4,G_=[],S_=[],L_=[];
 for(let j=t.M;j<N-t.M;j+=3)for(let i=t.M;i<N-t.M;i+=3){const k=K[j*N+i];if(k!==GD.lava&&!wt(j*N+i))continue;const h=ART.hash(i+t.i*TLPX,j+t.j*TLPX,71),x=X0+i*4+2,y=Y0+j*4+2;if(k===GD.lava){if(h<.05)L_.push([x,y,h*20]);continue}
  let nx=0,ny=0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const q=(j+b*3)*N+i+a*3;if(!wt(q)&&K[q]!==GD.keep){nx+=a;ny+=b}}
  if(nx||ny){const d=Math.hypot(nx,ny);S_.push([x,y,nx/d,ny/d,h*6.3])}else if(h<.065)G_.push([x,y,h*15.4])}
 return t.fx={g:G_,s:S_,l:L_}}
const fxWave=()=>fxS('wave',40,14,g=>{g.strokeStyle='rgba(236,250,255,.95)';g.lineWidth=1.8;g.lineCap='round';g.beginPath();g.moveTo(3,9);g.quadraticCurveTo(11,2,20,7);g.quadraticCurveTo(28,11,37,5);g.stroke();g.strokeStyle='rgba(20,60,90,.3)';g.beginPath();g.moveTo(5,12);g.quadraticCurveTo(12,5,20,10);g.quadraticCurveTo(28,14,36,8.5);g.stroke()});
function fxWater(px,py,RL){if(!KHI()||VFR>1.6)return;const t=performance.now()/1000,rx=Math.min(1000,640/ZM*1.25+60),ry=Math.min(1100,430/ZM/SP3+80),R=Math.max(rx,ry),L=[];for(const T_ of tileNear(px,py,R))if(T_.h){const q=fxTile(T_);if(q&&(q.g.length||q.s.length||q.l.length))L.push(q)}if(!L.length)return;
 const seen=(x,y)=>Math.abs(x-px)<R&&Math.abs(y-py)<R;ctx.save();const w=fxWave();
 for(const q of L)for(const [x,y,h] of q.g){const u=(t*.23+h)%1,a=Math.sin(u*Math.PI);if(a<.12||!seen(x,y))continue;ctx.globalAlpha=a*.6;const s=.75+(h%.35);ctx.drawImage(w,x-20*s+u*15,y-7*s+Math.sin(h*9)*4,40*s,14*s)}
 ctx.lineCap='round';ctx.strokeStyle='#eefaff'; /* the shore, in six beats, so each beat is one stroke */
 for(let b=0;b<6;b++){const u=(t*.3+b/6)%1,o=7*(1-u)-1;ctx.globalAlpha=.55*Math.sin(u*Math.PI);ctx.lineWidth=1.5+1.6*u;ctx.beginPath();for(const q of L)for(const [x,y,nx,ny,h] of q.s){if((h*2.9|0)%6!==b||!seen(x,y))continue;const X=x-nx*o+nx*4,Y=y-ny*o+ny*4;ctx.moveTo(X-ny*7,Y+nx*7);ctx.quadraticCurveTo(X+nx*2.5,Y+ny*2.5,X+ny*7,Y-nx*7)}ctx.stroke()}
 if(!RL){fxAdd();for(const q of L)for(const [x,y,h] of q.l){if(!seen(x,y))continue;const u=(t*.35+h)%1;ctx.globalAlpha=.4*Math.sin(u*Math.PI);fxStamp(halo3('#ff8a20'),x,y,30+16*(h%1));if(u>.55&&u<.75){ctx.globalAlpha=(.75-u)*4;fxStamp(fxRingP('#ffd060'),x+9*(h%1),y,3+50*(u-.55))}}}ctx.restore()}
/* ---- the waterfall ---- two sheets of water sliding down its bed: the slow river above and below, white threads where it falls */
const fxFallP=s=>fxS('fall'+s,128,1024,g=>{let sd=s?91:47;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;g.fillStyle=s?'#8cc8e4':'#66aed4';g.fillRect(0,0,128,1024);
 const n=s?420:260,col=s?['#ffffff','#e4f5fc','#c0e2f2','#6eb2d6','#5aa0c8']:['#a8d8ec','#86c4e2','#56a0c8','#4a94be'];for(let i=0;i<n;i++){const x=r()*128,y=r()*512,l=s?60+r()*190:18+r()*46,w=s?.8+r()*2.6:5+r()*13,c=col[Math.floor(r()*col.length)],a=.35+r()*.5;g.fillStyle=c;g.globalAlpha=a;for(const dx of [-128,0,128])for(const dy of [-512,0,512,1024]){if(x+dx<-20||x+dx>148||y+dy+l<0||y+dy>1024)continue;g.beginPath();if(s){g.moveTo(x+dx,y+dy);g.quadraticCurveTo(x+dx+w,y+dy+l*.4,x+dx+w*.4,y+dy+l);g.quadraticCurveTo(x+dx-w*.6,y+dy+l*.5,x+dx,y+dy)}else g.ellipse(x+dx,y+dy+l/2,w,l*.16,0,0,7);g.fill()}}g.globalAlpha=1});
{const old=wfDraw;wfDraw=function(px,py){if(!KHI())return old(px,py);if(Math.abs(WFC[0]-px)>1500*VFR||Math.abs(WFC[1]-py)>1500*VFR)return;const L=WFS||wfMake(),t=performance.now()/1000,hz=ZM*CP3,S=(p,u)=>{const q=w2s0(p.x+p.nx*p.w*u,p.y+p.ny*p.w*u);return [q[0],q[1]-p.z*hz]},R=L.map(p=>[S(p,-1),S(p,1)]),X0=-VX,X1=VWD()-VX,on=[];
  ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);ctx.fillStyle='#8cc8e4';ctx.beginPath();for(let i=1;i<L.length;i++){const [a,b]=R[i-1],[d,c]=R[i],Y=[a[1],b[1],c[1],d[1]],X=[a[0],b[0],c[0],d[0]];if(Math.max(...Y)<0||Math.min(...Y)>H||Math.max(...X)<X0||Math.min(...X)>X1||(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])>0)continue;on.push(i);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath()}ctx.fill();
  if(on.length){const A=fxFallP(0),B_=fxFallP(1);for(const i of on){const [a,b]=R[i-1],[d,c]=R[i],l=L[i].d-L[i-1].d||1,st=Math.max(0,Math.min(1,((L[i-1].z-L[i].z)/l-.3)/.35)),e=.6/Math.max(1,Math.hypot(d[0]-a[0],d[1]-a[1])),ux=(b[0]-a[0]+c[0]-d[0])/2/128,uy=(b[1]-a[1]+c[1]-d[1])/2/128,vx=(d[0]-a[0]+c[0]-b[0])/2,vy=(d[1]-a[1]+c[1]-b[1])/2,ox=(a[0]+b[0]+c[0]+d[0])/4-ux*64-vx/2,oy=(a[1]+b[1]+c[1]+d[1])/4-uy*64-vy/2;
    ctx.setTransform(SCL*ux,SCL*uy,SCL*vx,SCL*vy,SCL*ox,SCL*oy);for(const [I_,sp,k,al] of [[A,85,1.6,1],[B_,330,1.15,st]]){if(al<=.01)continue;const s=(((L[i-1].d-t*sp)*k)%512+512)%512;ctx.globalAlpha=al;ctx.drawImage(I_,0,s,128,Math.max(1,l*k),0,-e,128,1+2*e)}}
   ctx.setTransform(SCL,0,0,SCL,0,0);ctx.globalAlpha=1;
   /* the rock's edge in shadow, and foam creeping along both sides */
   for(const s of [0,1]){ctx.beginPath();for(const i of on){const p=R[i-1][s],q=R[i][s];ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1])}ctx.strokeStyle='rgba(20,50,70,.35)';ctx.lineWidth=5*ZM;ctx.stroke();for(const i of on){const p=R[i-1][s],q=R[i][s],l=L[i].d-L[i-1].d||1,n=Math.max(1,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/(7*ZM)));for(let k=0;k<n;k++){const h=fxH(i*7+k,s+3),u=(k/n+h*.6/n+t*(120+90*fxH(k,i))/l)%1,r=(3+6.5*h*h)*ZM;ctx.globalAlpha=(.4+.35*h)*Math.min(1,u*5,(1-u)*5);fxStamp(fxDot('#dff2fb'),p[0]+(q[0]-p[0])*u+(s?-1:1)*(2+h*9)*ZM,p[1]+(q[1]-p[1])*u,r,r*2.2)}}ctx.globalAlpha=1}}
  /* where it lands: rings, boiling foam, drops thrown up, and mist drifting off */
  const e=L[L.length-1],z=ZM;for(let k=0;k<4;k++){const u=(t*.35+k/4)%1,q=w2s0(e.x,e.y+18);ctx.globalAlpha=.4*(1-u);ctx.strokeStyle='#eefaff';ctx.lineWidth=2.4*z;ctx.beginPath();ctx.ellipse(q[0],q[1],(e.w*.5+90*u)*z,(e.w*.5+90*u)*z*SP3*.7,0,0,7);ctx.stroke()}
  for(let k=0;k<34;k++){const u=(t*.7+fxH(k,1))%1,a=k*2.4,r=8+44*u,q=w2s0(e.x+(k/33*2-1)*e.w*1.05+Math.cos(a)*r*.4,e.y+6+Math.abs(Math.sin(a))*r*.8);ctx.globalAlpha=.85*(1-u);fxStamp(fxPuff('#f6fcff'),q[0],q[1],(10+13*u)*z,(6+8*u)*z)}
  fxAdd();for(let k=0;k<26;k++){const u=(t*1.15+fxH(k,3))%1,q=w2s0(e.x+(fxH(k,5)*2-1)*e.w,e.y+8);ctx.globalAlpha=1-u;fxStamp(fxDot('#c8ecff'),q[0]+(fxH(k,7)-.5)*50*u*z,q[1]-(u*(1-u)*4)*(18+30*fxH(k,9))*hz,2.4*z)}fxOver();
  for(let k=0;k<16;k++){const u=(t*.22+fxH(k,11))%1,q=w2s0(e.x+Math.sin(k*5.1)*e.w,e.y);ctx.globalAlpha=.42*Math.sin(u*Math.PI);fxStamp(fxPuff('#dcf0f8'),q[0]+(Math.sin(t*.7+k)*9+u*16)*z,q[1]-u*95*hz,(17+26*u)*z)}ctx.restore()}}
