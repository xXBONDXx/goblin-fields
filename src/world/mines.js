/* 3D mines (it2): the same camera as the world. The cave floor lies flat, its walls, rocks, torches, monsters and people stand up */
const ecry3=c=>{const C=c?['#6ac8ff','#9ae0ff','#c8f0ff']:['#8a5cff','#b08cff','#dcc8ff'],F=[];[[0,0,0,16,0],[5,0,3,11,.4],[-5,0,2,12,-.4],[2,0,-5,9,.2],[-3,0,-4,8,-.25]].forEach(([x,y,z,h,r],i)=>F.push(...grp3({x,y,z,rz:r,rx:r*.5},lat3(0,0,0,2.2,0,h,6,C[i%3],{e:1}))));return F};
/* it2: the essence rock glows like the magic trees and cries: pale glowing streams run down it and pool at its foot */
const ess3=e=>{if(e)return orock3('',e,false);const F=[].concat(sph3(0,6,0,15,'#8e8a9c',{sy:.75,n:8,m:5}),sph3(-5,10,3,9,'#aaa6ba',{sy:.7,n:7,m:4}),sph3(6,9,-4,7,'#9c98ae',{sy:.7,n:6,m:4}));const rad=y=>15*Math.sqrt(Math.max(0,1-((y-6)/11.25)**2))+.35;
 for(const [a,top] of [[-.9,14],[-.35,16],[.2,15],[.75,15.5],[1.3,13],[2.6,12]]){for(let y=1.5;y<top;y+=1.5){const r=rad(y+.75),x=Math.sin(a)*r,z=Math.cos(a)*r;F.push(...box3(x-.32,y,z-.22,x+.32,y+1.6,z+.22,'#e0c8ff',{e:1}))}
  F.push(...sph3(Math.sin(a)*14.6,.4,Math.cos(a)*14.6,1.6,'#b89cff',{sy:.3,n:6,m:3,e:1}))}return F};
const orock3=(c,e,gem,c2)=>[].concat(sph3(0,6,0,15,e?'#3e3a38':'#56524e',{sy:.75,n:8,m:5}),sph3(-5,10,3,9,e?'#4c4846':'#6e6a64',{sy:.7,n:7,m:4}),
 e?[]:[[-9,7,9],[4,14,5],[10,8,6],[-2,4,12],[7,11,-7],[-10,10,-3]].map(([x,y,z],i)=>sph3(x,y,z,3.2,gem?['#3a6ae8','#2ab05a','#e0283a','#e8f4ff','#b040e0','#3a6ae8'][i]:c2&&i%2?c2:c,{e:1,n:5,m:3})).flat());
function drawCave(z){if(z===DPZ&&!CBG[z])mkCBG(z); /* the big one, only when you go there */if(!CBG[z])return;const t=performance.now()/1000,TC=ctor(z),C=CPAL[z],w=zW(z),h=zH(z);V3ON=true;
 {const t2=performance.now()/1000;camKeys(Math.min(.05,t2-(drawCave.t||t2)));drawCave.t=t2}
 if(!CAM3||Math.abs(CAM3.x-P.x)+Math.abs(CAM3.y-P.y)>300)CAM3={x:P.x,y:P.y};CAM3.x+=(P.x-CAM3.x)*.15;CAM3.y+=(P.y-CAM3.y)*.15;camSet(CAM3.x,CAM3.y);
 CX=Math.round(cl(P.x-W/2,0,w-W));CY=Math.round(cl(P.y-H/2,0,h-H));
 ctx.setTransform(SCL,0,0,SCL,0,0);ctx.fillStyle='#050403';ctx.fillRect(-VX,0,VWD(),H);OX3=OY3=0;G3();ctx.drawImage(grCave(z,CBG[z]),0,0);
 const lv=z===DPZ?2:z===19?4:z===34?-3:DKZ(z)?z-DKM+2:z===MGZ?-4:z===SKZ?-2:z-9,dn=CAVE[z].dn;
 UIQ=[];UP3=[];DZ=z;const nearP=(x,y)=>Math.abs(x-P.x)<760&&Math.abs(y-P.y)<640;
 for(const q of TR)if(q.z===z)drawTrap(q);
 cvDraw(z,C,nearP); /* the stone round it (caverns.js) */
 for(const [x,y] of TC)if(nearP(x,y))UP3.push({wx:x,wy:y+30,f:()=>{U3(x,y+30);m3('ctorch',()=>[].concat(box3(-1.2,0,-1.2,1.2,26,1.2,'#4a3018'),box3(-2.4,24,-2.4,2.4,28,2.4,'#2a1e10')),x,y+30,CAMYAW,8,false,{st:1});ctx.translate(0,-2);flame(x,y+2,t,.55)}});
 if(z===34)for(const [x,y,c] of ECRY)UP3.push({wx:x,wy:y,f:()=>{U3(x,y);m3('ecry'+c,()=>ecry3(c),x,y,CAMYAW,8,false,{st:1});const b=.5+.5*Math.sin(t*1.3+x*.07),g=ctx.createRadialGradient(x,y-10,2,x,y-10,40);g.addColorStop(0,c?'rgba(140,220,255,'+(.2+.15*b)+')':'rgba(200,160,255,'+(.2+.15*b)+')');g.addColorStop(1,'rgba(0,0,0,0)');const oc=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(x-40,y-50,80,80);ctx.globalCompositeOperation=oc}}); /* glowing crystal clusters (it2) */
 if(caveOut(z))UP3.push({wx:122,wy:118,f:()=>{U3(122,118);m3('cladder',()=>grp3({rx:-.25},[].concat(box3(-12,0,-1,-10,48,1,'#7a5430'),box3(10,0,-1,12,48,1,'#7a5430'),...[6,14,22,30,38,46].map(y=>box3(-10,y,-.6,10,y+1.6,.6,'#9a7040')))),122,118,-.55+Math.PI/2 /* it2: turned 90 degrees counter-clockwise, against the wall */,8,false,{st:1})}});
 else if(CAVE[z].up)UP3.push({wx:120,wy:118,f:()=>{U3(120,118);m3('crope',()=>[].concat(lat3(0,0,0,.8,.8,60,5,'#c8a060'),...[10,24,38,52].map(y=>box3(-2.5,y,-.6,2.5,y+1.4,.6,'#a88040'))),120,118,CAMYAW,8,false,{st:1})}});
 if(z===MGZ)magDraw(t);if(z===13)magGap(t);if(dn&&z!==13)UP3.push({wx:dn[0],wy:dn[1]-12,f:()=>{U3(dn[0],dn[1]-12);m3('ctun:'+z,()=>tunnel3(shade(C[0],22)),dn[0],dn[1]-12,TUNYAW,8,false,{st:1})}}); /* it2: a tunnel mouth down to the next floor */
 if(dn&&z!==13&&G.rope[ropeK(z)])UP3.push({wx:dn[0]-37,wy:dn[1]-4,f:()=>{U3(dn[0]-37,dn[1]-4);m3('cpost',()=>[].concat(box3(-1.5,0,-1.5,1.5,14,1.5,'#5a3a1a'),grp3({x:1,y:12,rz:-1.1},lat3(0,0,0,.6,.6,26,5,'#c8a060'))),dn[0]-37,dn[1]-4,CAMYAW,8,false,{st:1})}});
 for(const r of ROCKS[z])if(nearP(r.x,r.y)){const e=r.dt>0,o=rockO(r),y=r.y+12;UP3.push({wx:r.x,wy:y,f:()=>{U3(r.x,y);sh3(r.x,y,(r.big?24:16));
  m3('ore:'+(e?'x':r.k),()=>r.k==='ess'?ess3(e):orock3(o.c,e,r.k==='gem',o.c2),r.x,y,CAMYAW,8,false,{st:1,sc:r.big?1.5:1});
  if(!e&&r.k==='ess'){const b=.5+.5*Math.sin(t*1.4+r.x*.05),R=26+4*b,g=ctx.createRadialGradient(r.x,y-14,2,r.x,y-14,R);g.addColorStop(0,'rgba(245,240,255,'+(.16+.14*b)+')');g.addColorStop(.55,'rgba(190,170,255,'+(.07+.08*b)+')');/* it2: a softer glow */g.addColorStop(1,'rgba(160,140,255,0)');
   const oc=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(r.x-R,y-14-R,R*2,R*2);ctx.globalCompositeOperation=oc}
  if(!e&&(r.k==='rune'||r.k==='adamant'||r.k==='mithril'||r.k==='gem')){const a=.2+.15*Math.sin(t*3.3+r.x),g=ctx.createRadialGradient(r.x,y-12,2,r.x,y-12,30);g.addColorStop(0,o.c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(r.x-30,y-42,60,60);ctx.globalAlpha=1}}})}
 (HOOKS[z]||[]).forEach(([x,y],i)=>UP3.push({wx:x,wy:y+30,f:()=>{U3(x,y+30);ctx.translate(0,-30);drawHooks(z,i)}}));lootW(z,[0,0]);graveW(z,[0,0]);gmDraw(z,t);skHall(z,t);skbDraw(z,P.x,P.y);
 const all=[];for(const a of A)if(a.z===z&&a.dead<=0)all.push({f:()=>drawAnimal(a)});
 {const nr=near();for(const n of NPCS)if(n.z===z&&n.id!=='mg')all.push({y:n.y,f:()=>drawNpc(n,n===nr)})}
 if(ONLINE){for(const p of PL)if(inTown(p)&&p.zn===z){all.push({f:()=>drawPlayer(p,true)});if(!p.busy)petFollow(p,all)}}
 else if(P.zn===DZ){all.push({f:()=>drawPlayer(P,true)});petFollow(P,all)}
 V3W=true;try{all.forEach(o=>o.f())}finally{V3W=false}
 UP3.forEach(o=>o.dp=GT[1]*o.wx+GT[3]*o.wy);UP3.sort((a,b)=>a.dp-b.dp);for(const u of UP3)u.f();UP3=[];
 OX3=OY3=0;G3();huntFx();drawShots(PA.filter(b=>b.z===P.zn));drawChop();
 ctx.setTransform(SCL,0,0,SCL,0,0);V3ON=false;
 /* it's dark down here, darker on each level: your own light (more with a lit lantern), the lanterns you've hung and the torches */
 const hn=hungN(z),al=(.5+lv*.1)*(1-hn/3);if(al>.01){const L_=lit(),k=ZM*.75;DKX.globalCompositeOperation='source-over';DKX.clearRect(0,0,W,H);DKX.fillStyle='rgba(0,0,0,'+al+')';DKX.fillRect(-VX,0,VWD(),H);DKX.globalCompositeOperation='destination-out';
  const hole=(wx,wy,r0,r1)=>{const [x,y]=w2s(wx,wy);r0*=k;r1*=k;const g=DKX.createRadialGradient(x,y,r0,x,y,r1);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');DKX.fillStyle=g;DKX.fillRect(x-r1,y-r1,r1*2,r1*2)};
  hole(P.x,P.y,L_?150:40,L_?380:190);HOOKS[z].forEach(([x,y],i)=>{if(hung(z,i))hole(x,y,60,300)});for(const [x,y] of TC)hole(x,y+30,10,90);if(z===MGZ)for(const [x,y,r] of MGPOOL)hole(x,y,r,r*2.6);SKBD.forEach((D,i)=>{if(D.z===z)hole(D.x,D.y-50,SKB[i].on?60:10,SKB[i].on?230:130)});if(z===10||z===SKZ)hole(z===10?20:w-20,SKDY,40,190);if(z===SKZ)for(const [x,y] of SKCRY)hole(x,y,10,90); /* the Stoneheart's own glow */if(z===DPZ){for(const [x,y] of GMCRY)hole(x,y,20,130);for(const r of DPR)hole(r.c[0],r.c[1],30,150)}if(z===13)hole(680,460,30,130);ctx.drawImage(DKC,0,0)}
 if(z===DPZ&&RZ.length){V3ON=true;rzDraw(z);ctx.setTransform(SCL,0,0,SCL,0,0);V3ON=false} /* the Gloam Mother's webs, over the dark so the warnings show */
 for(const f of UIQ)f();
 if(bagT().some(v=>v&&sBase(v)==='i:3'))tx(G.lamp>0?'Lantern: '+Math.floor(G.lamp/60)+':'+String(Math.floor(G.lamp%60)).padStart(2,'0'):'Lantern: no oil',W-12,20,G.lamp>0?'#ffd860':'#aaa',11,'right');
 huntHp(W-172,30);tx(ZONES[z].toUpperCase(),W/2,20,'#f8e0a0',14,'center');
 if(z===MGZ){const nr=near();tx(nr?'[E] '+(nr.id==='mg'?'feed the Magma Behemoth':'talk to '+nr.n):'Walk up to the Magma Behemoth to feed it ore, bars or smithed gear.',W/2,H-16,'#ff0',13,'center');return}
 if(z===SKZ){tx('Mine the Stoneheart with your pickaxe (E). The way out is through the doors, east.',W/2,H-16,'#ff0',13,'center');return}
 if(z===DPZ){tx('The deeper, the harder. Clear a side room of its guards to open its chest.',W/2,H-16,'#ff0',13,'center');return}
 tx('Ores here: '+[...new Set(ROCKS[z].map(r=>rockO(r).n.replace(/ ore$/,'').toLowerCase()))].join(', ')+(z===19?'  ·  big rocks last twice as long':z===DKM+1?'  ·  rocks last longer down here':z===DKM+2?'  ·  rocks last the longest here':z===10?'  ·  the open doors west: the Stoneheart':''),W/2,H-16,'#ff0',13,'center')}
