/* ---- the wardrobe (2026-12-12, the owner: "a shitload of accessories, outfits from the time period, religious ones, kits for
   farms and shopkeepers"). Grouped for the NPC Builder (ACCGRP). Same rules as ACC above: head and face things get
   (k,L,T0,T1,HY,HR), body things (k,L,T0,T1) and follow the body's shape, free-hand things (k,al) in the hand's space ---- */
const WGOLD='#e8c040',WSTEEL='#9aa0aa',WWOOD='#7a5230',WLIN='#f0ece0';
const wRing=(y,r,c,n)=>lat3(0,y,0,r,r,.9,n||12,c); /* a thin band */
const WARD=[
 ['Hats & hoods','head',{
  'straw hat':(c='#d8b860')=>hatWide(c,shade(c,-12),'#8a5a2a'),
  'hood':(c='#5a4a3a')=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+.6,-.9,HR*1.1,c,{m:6}),grp3({y:HY+HR*.6,z:-HR*.9,rx:-1.1},lat3(0,0,0,2,0,5,6,c)),lat3(0,T1-1.5,0,6.2*k,HR*.8,3,10,c)),
  'pointed hood':(c='#8a3a2a')=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+.6,-.9,HR*1.1,c,{m:6}),grp3({y:HY+HR*.7,z:-HR*.6,rx:-.5},lat3(0,0,0,2.6,0,10,6,c)),lat3(0,T1-1.5,0,6.6*k,HR*.8,3.4,10,c),lat3(0,T1-2.3,0,6.8*k,6.6*k,.9,10,shade(c,-25))),
  'coif':(c=WLIN)=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+.9,-.5,HR*1.05,c,{sy:.92,m:5}),box3(-HR*.9,HY-HR*.95,-.2,HR*.9,HY-HR*.8,1.8,c)),
  'flat cap':(c='#4a4a3a')=>(k,L,T0,T1,HY,HR)=>grp3({y:HY+HR*.72,rz:.14},lat3(0,0,0,HR*1.1,HR*1.18,1.6,12,c),sph3(0,1.6,0,.7,shade(c,-20),{n:6,m:4})),
  'feathered cap':(c='#3a6a2a')=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+HR*.45,0,HR*1.02,c,{sy:.7,n:10,m:5}),grp3({y:HY+HR*.45,z:HR*.6,rx:-.6},box3(-HR*.9,0,-.4,HR*.9,2.2,.4,shade(c,-15))),grp3({x:HR*.7,y:HY+HR*.7,z:-1,rx:-.9,rz:-.3},lat3(0,0,0,.9,0,9,4,'#c03030',{sz:.3}))),
  'jester hat':(c='#c03030')=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+HR*.4,0,HR*1.04,c,{sy:.7,m:5}),...[-1,0,1].map(i=>{const cc=i?c:WGOLD;return grp3({y:HY+HR*.6,rz:i*1.1,rx:i?0:-.9},lat3(0,0,0,1.8,0,8,6,i?WGOLD:c),sph3(0,8,0,.9,cc,{n:6,m:4}))})),
  'hennin':(c='#a03060')=>(k,L,T0,T1,HY,HR)=>[].concat(grp3({y:HY+HR*.4,rx:-.55},lat3(0,0,0,HR*.9,0,16,10,c)),grp3({y:HY+HR*.4+12,z:-9,rx:.4},box3(-1.6,-12,-.2,1.6,0,.2,'#f4f0ff'))),
  'circlet':(c=WGOLD)=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+1.4,0,HR*1.02,HR*1.02,.9,12,c),sph3(0,HY+1.8,HR*1.02,.8,'#40a0e0',{e:1,n:6,m:4})),
  'tiara':(c='#d8dce8')=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.5,0,HR*.98,HR*.96,.9,12,c),grp3({y:HY+HR*.5+.9,z:HR*.75},lat3(0,0,0,1.4,0,2.6,4,c,{sz:.4})),sph3(0,HY+HR*.5+1.4,HR*.82,.6,'#e04080',{e:1,n:6,m:4})),
  'kettle helm':(c=WSTEEL)=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.35,0,HR*1.7,HR*1.05,1.4,14,c),sph3(0,HY+HR*.45,0,HR*1.05,c,{sy:.8,n:12,m:5})),
  'nasal helm':(c=WSTEEL)=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.25,0,HR*1.08,0,HR*1.5,10,c),lat3(0,HY+HR*.25,0,HR*1.1,HR*1.1,1,10,shade(c,-25)),box3(-.6,HY-2.2,HR*1.02,.6,HY+HR*.3,HR*1.02+.6,c)),
  'horned helm':(c=WSTEEL)=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+HR*.3,0,HR*1.08,c,{sy:.85,n:12,m:5}),...[-1,1].map(d=>grp3({x:d*HR*.9,y:HY+HR*.6,rz:-d*.9},lat3(0,0,0,1.3,0,6,6,'#efe6c8')))),
  'mail coif':(c=WSTEEL)=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+.6,-.9,HR*1.1,c,{m:6}),lat3(0,T1-1.5,0,6.4*k,HR*.85,3.2,10,c)),
  'fur hat':(c='#6a4a2a')=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.4,0,HR*1.12,HR*1.08,4,12,c),sph3(0,HY+HR*.4+4,0,HR*1.02,shade(c,-15),{sy:.35,n:12,m:4})),
  'nightcap':(c='#b8c8e8')=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.5,0,HR*1.02,HR*1.02,1.2,12,'#f4f0e8'),grp3({y:HY+HR*.55,rz:-.9},lat3(0,0,0,HR*.95,0,12,10,c),sph3(0,12,0,1.2,'#f4f0e8',{n:6,m:4}))),
  "baker's hat":(c='#f4f0e8')=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.5,0,HR*1,HR*1.05,3,12,c),sph3(0,HY+HR*.5+4.4,0,HR*1.3,c,{sy:.6,n:10,m:5})),
  "miner's helmet":(c='#c8a040')=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.4,0,HR*1.3,HR*1.3,.8,12,c),sph3(0,HY+HR*.45,0,HR*1.04,c,{sy:.85,n:10,m:5}),box3(-1,HY+HR*.6,HR*.9,1,HY+HR*.6+2.4,HR*.9+1.4,'#5a5a62'),box3(-.6,HY+HR*.6+.5,HR*.9+1.4,.6,HY+HR*.6+1.9,HR*.9+1.7,'#fff0a0',1)),
  'tricorn':(c='#2a2a2a')=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+HR*.5,0,HR*1.02,c,{sy:.6,n:10,m:5}),...[0,1,2].map(i=>grp3({y:HY+HR*.5,ry:i*2.094},box3(-HR*1.05,0,HR*.75,HR*1.05,3,HR*1.05,c),box3(-HR*1.05,2.6,HR*.95,HR*1.05,3,HR*1.1,WGOLD)))),
  'witch hat':(c='#2a2030')=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.5,0,HR*1.9,HR*1.8,.6,14,c),lat3(0,HY+HR*.55,0,HR,HR*.6,6,12,c),grp3({y:HY+HR*.55+6,rx:-.5},lat3(0,0,0,HR*.6,0,8,10,c)),lat3(0,HY+HR*.55,0,HR*1.02,HR*1,1.2,12,'#7a40b0')),
  'kerchief':(c='#c05040')=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+.9,-.4,HR*1.05,c,{sy:.85,m:5}),grp3({y:HY-.5,z:-HR-.2,rx:.3},lat3(0,0,0,1.6,0,-3.5,4,c,{sz:.4}))),
  'feather plume':(c='#e8e8f0')=>(k,L,T0,T1,HY,HR)=>grp3({x:HR*.55,y:HY+HR*.8,z:-.6,rx:-.5,rz:-.25},lat3(0,0,0,1.1,0,10,5,c,{sz:.35}),lat3(0,0,0,.25,.25,9,4,'#c8c0a0')),
  'flower crown':(c='#ff80c0')=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.5,0,HR*.98,HR*.98,.6,12,'#4a8a3a'),...[0,1,2,3,4,5,6,7].map(i=>sph3(Math.sin(i*.785)*HR*.98,HY+HR*.5+.4,Math.cos(i*.785)*HR*.98,.9,i%2?c:'#f8f0a0',{n:6,m:4}))),
  'earrings':(c=WGOLD)=>(k,L,T0,T1,HY,HR)=>[].concat(...[-1,1].map(d=>lat3(d*HR*.98,HY-2.6,0,.7,.7,.5,8,c))),
 }],
 ['Religious','head',{
  'monk cowl':(c='#6a5a40')=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+.5,-1,HR*1.14,c,{m:6}),lat3(0,T1-4,0,7*k,HR*.85,5,12,c),lat3(0,T1-4.6,0,7.1*k,7*k,.7,12,shade(c,-25))),
  "nun's veil":(c='#1a1a22')=>(k,L,T0,T1,HY,HR)=>[].concat(box3(-HR*.98,HY-HR*.9,HR*.55,HR*.98,HY+HR*.55,HR*.75,WLIN),lat3(0,T1-1.4,0,5.6*k,HR*.9,2.6,12,WLIN),sph3(0,HY+.8,-1,HR*1.12,c,{m:6}),box3(-HR*1.1,T1-5,-HR*1.1,HR*1.1,HY+HR*.4,-HR*.2,c)),
  'wimple':(c=WLIN)=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+.7,-.8,HR*1.08,c,{m:6}),lat3(0,T1-1.4,0,5.4*k,HR*.92,3,12,c)),
  'mitre':(c=WLIN)=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.5,0,HR*1,HR*1.02,1.6,12,WGOLD),...[-1,1].map(d=>grp3({y:HY+HR*.5,z:d*.9,ry:Math.PI/2},pri3(-.7,0,-HR*.95,.7,HR*.95,11,c))),box3(-.4,HY+HR*.5+2,1.6,.4,HY+HR*.5+6,2,WGOLD),box3(-1.4,HY+HR*.5+4,1.6,1.4,HY+HR*.5+4.8,2,WGOLD)),
  'cardinal hat':(c='#b02020')=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.45,0,HR*2.1,HR*2,.6,16,c),lat3(0,HY+HR*.5,0,HR*1,HR*.8,2.6,12,c),...[-1,1].map(d=>lat3(d*HR*1.6,HY-4,0,.6,.6,HR*.9+4,4,c))),
  'skullcap':(c='#6a2060')=>(k,L,T0,T1,HY,HR)=>sph3(0,HY+HR*.78,-.3,HR*1.02,c,{sy:.5,n:10,m:4}),
  'kippah':(c='#1a2a5a')=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+HR*1.12,-.9,HR*.62,c,{sy:.35,n:10,m:4}),lat3(0,HY+HR*1.1,-.9,HR*.64,HR*.62,.3,10,WGOLD)),
  'turban':(c='#e8e0d0')=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+HR*.55,-.2,HR*1.12,c,{sy:.62,n:12,m:6}),grp3({y:HY+HR*.6,rx:.35},lat3(0,0,0,HR*1.12,HR*1.1,1.6,12,shade(c,-12))),sph3(0,HY+HR*.6,HR*1.05,.9,'#c03030',{e:1,n:6,m:4})),
  'headscarf':(c='#3a5a7a')=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+.8,-.9,HR*1.12,c,{m:6}),lat3(0,T1-2,0,6*k,HR*.92,3.4,12,c),box3(-HR*1.05,HY-HR*.95,HR*.5,HR*1.05,HY-HR*.65,HR*.9,c)),
  'pilgrim hat':(c='#5a4a3a')=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.45,0,HR*2,HR*1.9,.7,14,c),lat3(0,HY+HR*.5,0,HR,HR*.8,4,12,c),grp3({y:HY+HR*.5,z:HR*1.35,rx:-1.2},box3(-HR*1.2,-.4,-.3,HR*1.2,2.6,.3,c)),sph3(0,HY+HR*.5+2.5,HR*1.6,1.2,'#f4e8d0',{sz:.4,n:8,m:4})),
  'antler crown':(c='#c8b090')=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.5,0,HR*1,HR*1,.8,12,'#4a7a3a'),...[-1,1].map(d=>grp3({x:d*HR*.6,y:HY+HR*.6,rz:-d*.4},lat3(0,0,0,.6,.4,7,5,c),grp3({y:3,rz:-d*.8},lat3(0,0,0,.4,0,3.4,4,c)),grp3({y:5.4,rz:d*.6},lat3(0,0,0,.4,0,3,4,c))))),
  'halo':(c='#f8e070')=>(k,L,T0,T1,HY,HR)=>grp3({y:HY+HR*.9,rx:-.25},lat3(0,0,0,HR*.95,HR*.95,.5,16,c,{e:1})),
  'sun disc':(c=WGOLD)=>(k,L,T0,T1,HY,HR)=>[].concat(grp3({y:HY+1,z:-HR*1.1,rx:Math.PI/2},lat3(0,0,0,HR*1.5,HR*1.5,.6,16,c)),...[0,1,2,3,4,5,6,7].map(i=>grp3({y:HY+1,z:-HR*1.1,rz:i*.785},box3(-.4,HR*1.5,-.3,.4,HR*2.1,.3,c)))),
 }],
 ['Religious','body',{
  'holy symbol':(c=WGOLD)=>(k,L,T0,T1)=>[].concat(lat3(0,T1-.8,0,4.3,4.1,.5,12,'#5a3a1e'),grp3({y:T1-5,z:3.3*k+.2,rx:Math.PI/2},lat3(0,0,0,1.6,1.6,.5,10,c)),box3(-.4,T1-6.4,3.3*k+.6,.4,T1-3.6,3.3*k+.9,shade(c,-30))),
  'cross pendant':(c=WGOLD)=>(k,L,T0,T1)=>[].concat(lat3(0,T1-.8,0,4.3,4.1,.5,12,c),box3(-.4,T1-7,3.3*k,.4,T1-3.4,3.3*k+.6,c),box3(-1.4,T1-4.8,3.3*k,1.4,T1-4.1,3.3*k+.6,c)),
  'prayer beads':(c='#6a3a2a')=>(k,L,T0,T1)=>[].concat(...[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*.5236;return sph3(Math.sin(a)*4.4,T1-1-Math.max(0,Math.cos(a))*4,Math.cos(a)*(Math.cos(a)>0?3.4*k:3.1*k),.55,c,{n:5,m:3})}),lat3(0,T1-9.4,3.5*k,.6,.2,2.6,4,'#c03030')),
  'stole':(c=WLIN)=>(k,L,T0,T1)=>[].concat(lat3(0,T1-1.2,0,4.8,4.4,1.4,12,c),...[-1,1].map(d=>[box3(d*2.2-.9,T0-6,3.1*k,d*2.2+.9,T1-1,3.1*k+.5,c),box3(d*2.2-.9,T0-6,3.1*k+.1,d*2.2+.9,T0-4.6,3.1*k+.6,WGOLD),box3(d*2.2-.5,T0-3,3.1*k+.5,d*2.2+.5,T0-1.6,3.1*k+.7,WGOLD)]).flat()),
  'rope belt':(c='#d8c8a0')=>(k,L,T0,T1)=>[].concat(lat3(0,T0+1,0,5.8*k,5.8*k,1,12,c),lat3(1.6,T0-7,3.3*k,.5,.5,8,5,c),sph3(1.6,T0-2.4,3.3*k,.8,c,{n:5,m:3}),sph3(1.6,T0-7,3.3*k,.8,c,{n:5,m:3})),
  'templar tabard':(c=WLIN)=>(k,L,T0,T1)=>[].concat(box3(-4.8*k,T0-7,3.05*k,4.8*k,T1-.4,3.3*k,c),box3(-4.8*k,T0-7,-3.3*k,4.8*k,T1-.4,-3.05*k,c),box3(-.8,T0-4,3.3*k,.8,T1-3,3.4*k,'#c02020'),box3(-3.4*k,T1-7.6,3.3*k,3.4*k,T1-6,3.4*k,'#c02020')),
  'prayer shawl':(c=WLIN)=>(k,L,T0,T1)=>[].concat(lat3(0,T1-3.4,0,6.4*k,5,3.6,12,c),...[-1,1].map(d=>[box3(d*3.6-1.2,T0-3,3.2*k,d*3.6+1.2,T1-2,3.2*k+.4,c),box3(d*3.6-1.2,T0-1.6,3.2*k+.05,d*3.6+1.2,T0-.8,3.2*k+.45,'#2a4a8a'),box3(d*3.6-1.2,T0-3.8,3.2*k,d*3.6+1.2,T0-3,3.2*k+.4,'#f8f8f8')]).flat(),lat3(0,T1-2.6,0,6.45*k,5.3,.8,12,'#2a4a8a')),
 }],
 ['Clothes','body',{
  'tabard':(c='#2a4a8a')=>(k,L,T0,T1)=>[].concat(box3(-4.6*k,T0-6,3.05*k,4.6*k,T1-.4,3.3*k,c),box3(-4.6*k,T0-6,-3.3*k,4.6*k,T1-.4,-3.05*k,c),box3(-4.6*k,T0-6.6,3.1*k,4.6*k,T0-6,3.35*k,WGOLD)),
  'heraldic tabard':(c='#a02020')=>(k,L,T0,T1)=>[].concat(box3(-4.6*k,T0-6,3.05*k,4.6*k,T1-.4,3.3*k,c),box3(-4.6*k,T0-6,-3.3*k,4.6*k,T1-.4,-3.05*k,c),grp3({y:(T0+T1)/2-2,z:3.3*k,rz:.7},box3(-1,-9,0,1,9,.15,WGOLD)),sph3(0,T1-6,3.3*k+.3,1.6,'#f0f0f0',{sz:.3,n:8,m:4})),
  'vest':(c='#6a4424')=>(k,L,T0,T1)=>[].concat(...[-1,1].map(d=>box3(d>0?1:-5.85*k,T0-.6,3.05*k,d>0?5.85*k:-1,T1-.3,3.35*k,c)),box3(-5.85*k,T0-.6,-3.35*k,5.85*k,T1-.3,-3.05*k,c),...[-1,1].map(d=>box3(d*5.85*k-(d>0?.3:0),T0-.6,-3.35*k,d*5.85*k+(d<0?.3:0),T1-.3,3.35*k,c))),
  'bodice':(c='#5a2a3a')=>(k,L,T0,T1)=>[].concat(box3(-5.8*k,T0-.4,-3.25*k,5.8*k,T1-4,3.25*k,c),...[0,1,2,3].map(i=>box3(-1.2,T0+.6+i*1.6,3.25*k,1.2,T0+1+i*1.6,3.45*k,'#e8d8b0'))),
  'fur mantle':(c='#8a6a4a')=>(k,L,T0,T1)=>[].concat(lat3(0,T1-3,0,6.8*k,4.6,3.6,12,c),sph3(0,T1-1.2,0,6.2*k,shade(c,15),{sy:.35,n:12,m:4})),
  'ermine collar':(c='#f4f4f0')=>(k,L,T0,T1)=>[].concat(lat3(0,T1-2.6,0,6.6*k,4.6,3,12,c),...[0,1,2,3,4,5].map(i=>box3(Math.sin(i*1.05)*6.2*k-.3,T1-2.2,Math.cos(i*1.05)*4.5*k-.3,Math.sin(i*1.05)*6.2*k+.3,T1-1.2,Math.cos(i*1.05)*4.5*k+.3,'#101010'))),
  'ruff':(c='#f8f6f0')=>(k,L,T0,T1)=>[].concat(...[0,1,2,3,4,5,6,7,8,9].map(i=>grp3({y:T1+.2,ry:i*.628},box3(-1.2,-1,2.6,1.2,1,5,c)))),
  'collar':(c='#f4f0e8')=>(k,L,T0,T1)=>[].concat(lat3(0,T1-1.2,0,4.6,4.2,1.4,12,c),...[-1,1].map(d=>grp3({x:d*1.6,y:T1-1.6,z:3.2*k,rz:d*.5},box3(-1,-1.6,0,1,0,.3,c)))),
  'sash':(c='#c03030')=>(k,L,T0,T1)=>[].concat(grp3({y:(T0+T1)/2,rz:.75},box3(-1.2,-9,3.05*k,1.2,9,3.35*k,c),box3(-1.2,-9,-3.35*k,1.2,9,-3.05*k,c)),box3(3.2,T0-3,3.2*k,4.6,T0+1,3.6*k,shade(c,-20))),
  'shawl':(c='#8a5a7a')=>(k,L,T0,T1)=>[].concat(lat3(0,T1-4,0,6.6*k,4.8,4.2,12,c),grp3({y:T1-3,z:3.3*k,rx:-.1},lat3(0,0,0,1.6,0,-7,4,c,{sz:.4}))),
  'smock':(c='#c8c0a8')=>(k,L,T0,T1)=>[].concat(tap3(6.6*k,5.9*k,T0-6,T1-.2,3.4*k,c),lat3(0,T0-6,0,6.4*k,6.4*k,.8,10,shade(c,-15))),
  'skirt':(c='#5a3a5a')=>(k,L,T0,T1)=>[].concat(lat3(0,L*.2,0,7.4*k,5.8*k,T0+1.4-L*.2,12,c),lat3(0,L*.2,0,7.5*k,7.5*k,1,12,shade(c,-25))),
  'kilt':(c='#3a5a3a')=>(k,L,T0,T1)=>[].concat(lat3(0,L*.45,0,6.8*k,5.9*k,T0+1-L*.45,12,c),...[0,1,2].map(i=>lat3(0,L*.45+1+i*2.4,0,6.9*k-i*.3,6.9*k-i*.3,.5,12,'#c03030')),box3(1.6,L*.45+2,6.6*k*.7,3,T0,6.6*k*.7+.6,'#e8e0d0')),
  'gambeson':(c='#c8b890')=>(k,L,T0,T1)=>[].concat(tap3(6.2*k,6.2*k,T0-3,T1,3.4*k,c),...[0,1,2,3,4].map(i=>box3(-6.25*k,T0-2+i*3.4,-3.45*k,6.25*k,T0-1.6+i*3.4,3.45*k,shade(c,-25)))),
  'chainmail':(c=WSTEEL)=>(k,L,T0,T1)=>[].concat(tap3(6.1*k,6.1*k,T0-4,T1,3.35*k,c),...[0,1,2,3,4,5].map(i=>box3(-6.15*k,T0-3.4+i*2.9,-3.4*k,6.15*k,T0-3+i*2.9,3.4*k,shade(c,-30)))),
  'breastplate':(c='#b8c0cc')=>(k,L,T0,T1)=>[].concat(tap3(5.9*k,6.1*k,T0+.4,T1-.4,3.5*k,c),box3(-.4,T0+1,3.5*k,.4,T1-1,3.7*k,shade(c,20))),
  'pauldrons':(c='#b8c0cc')=>(k,L,T0,T1)=>[].concat(...[-1,1].map(d=>[sph3(d*6.4*k,T1-.6,0,2.8*k,c,{sy:.7,n:8,m:4}),lat3(d*6.4*k,T1-2.6,0,3*k,2.6*k,.8,8,shade(c,-25))]).flat()),
  'leather apron':(c='#5a3a1e')=>(k,L,T0,T1)=>[].concat(box3(-4.6,T0-8,3,4.6,T1-1.5,3.6,c),...[-1,1].map(d=>box3(d*3.6-.5,T1-2,-3.4*k,d*3.6+.5,T1+.1,3.6,shade(c,-20)))),
  "butcher's apron":(c='#f0ece0')=>(k,L,T0,T1)=>[].concat(box3(-4.6,T0-7,3,4.6,T1-1.5,3.5,c),box3(-2.6,T0-3,3.5,-1,T0-1.4,3.6,'#a02020'),box3(1.2,T0+3,3.5,2.6,T0+4,3.6,'#a02020'),box3(-.6,T0-5.4,3.5,.6,T0-4.6,3.6,'#a02020')),
  'half apron':(c='#e8e0d0')=>(k,L,T0,T1)=>[].concat(lat3(0,T0,0,5.9*k,5.9*k,1,12,shade(c,-25)),box3(-4.4,T0-7,3.1*k,4.4,T0+.8,3.1*k+.4,c),box3(-2.6,T0-4,3.1*k+.4,2.6,T0-1.6,3.1*k+.7,shade(c,-12))),
  'braces':(c='#4a3a2a')=>(k,L,T0,T1)=>[].concat(...[-1,1].map(d=>[box3(d*2.6-.5,T0,3.05*k,d*2.6+.5,T1,3.3*k,c),box3(d*2.6-.5,T0,-3.3*k,d*2.6+.5,T1,-3.05*k,c),box3(d*2.6-.5,T1-.1,-3.3*k,d*2.6+.5,T1+.2,3.3*k,c)]).flat()),
  'buttons':(c=WGOLD)=>(k,L,T0,T1)=>[].concat(...[0,1,2,3,4].map(i=>box3(-.5,T0+1.4+i*1.9,3*k,.5,T0+2.2+i*1.9,3*k+.4,c))),
  'patches':(c='#8a6a4a')=>(k,L,T0,T1)=>[].concat(box3(-4.4,T0+5,3*k,-1.8,T0+7.4,3*k+.2,c),box3(1.6,T0+1,3*k,3.8,T0+3,3*k+.2,'#5a6a3a'),box3(2,T1-5,-3*k-.2,4.4,T1-2.6,-3*k,'#7a4a3a')),
  'belt pouch':(c='#6a4a2a')=>(k,L,T0,T1)=>[].concat(lat3(0,T0+.2,0,5.9*k,5.9*k,1.4,12,'#3a2614'),box3(2.4,T0-2.4,3*k,4.6,T0+.4,3*k+1.6,c),box3(2.3,T0-.4,3*k,4.7,T0+.6,3*k+1.8,shade(c,-20))),
  'coin purse':(c='#8a6a3a')=>(k,L,T0,T1)=>[].concat(sph3(-3.6,T0-1.6,3*k+1,1.6,c,{sy:1.1,n:7,m:5}),lat3(-3.6,T0-.4,3*k+1,.6,.9,1.2,6,WGOLD)),
  'keyring':(c='#b8a060')=>(k,L,T0,T1)=>[].concat(lat3(4.6,T0-.6,2.4*k,1.2,1.2,.3,10,c),...[-1,0,1].map(i=>grp3({x:4.6+i*.8,y:T0-1.6,z:2.4*k+.6,rz:i*.3},box3(-.2,-2.8,-.2,.2,0,.2,c),box3(-.2,-2.8,-.2,.8,-2.2,.2,c)))),
  'bandolier':(c='#5a3a1e')=>(k,L,T0,T1)=>[].concat(grp3({y:(T0+T1)/2,rz:-.75},box3(-.8,-9,3.05*k,.8,9,3.4*k,c),box3(-.8,-9,-3.4*k,.8,9,-3.05*k,c)),...[0,1,2].map(i=>grp3({y:(T0+T1)/2,rz:-.75},lat3(0,-4+i*3.4,3.4*k+.8,.7,.7,2,6,['#c03030','#3a8ae0','#40b040'][i],{e:1})))),
  'long scarf':(c='#3a6a8a')=>(k,L,T0,T1)=>[].concat(lat3(0,T1-1.8,0,4.8,4.6,2.6,12,c),box3(-2.6,T1-9,3.3*k,-.8,T1-1.4,3.3*k+.8,c),box3(-2.6,T1-9.6,3.3*k,-.8,T1-9,3.3*k+.8,'#f0f0f0')),
 }],
 ['On the back','body',{
  'quiver':(c='#6a4424')=>(k,L,T0,T1)=>grp3({x:2,y:T0+4,z:-3.6*k,rz:-.4},lat3(0,0,0,1.6,1.8,10,8,c),...[-1,0,1].map(i=>grp3({x:i*.7,y:10},lat3(0,0,0,.2,.2,3,4,'#c8b080'),lat3(0,3,0,.8,0,2,4,'#e0e0e0',{sz:.2})))),
  'backpack':(c='#7a5a3a')=>(k,L,T0,T1)=>[].concat(box3(-4,T0+1,-3*k-4,4,T1-1,-3*k,c),box3(-4.2,T1-3,-3*k-4.3,4.2,T1-1,-3*k,shade(c,-20)),grp3({y:T0,z:-3*k-2,rz:Math.PI/2},lat3(0,-4.6,0,1.6,1.6,9.2,8,'#5a7a3a'))),
  'sword on back':(c='#c8ccd4')=>(k,L,T0,T1)=>grp3({y:(T0+T1)/2,z:-3.5*k,rz:.6},box3(-1,-10,-.5,1,8,.5,'#3a2614'),box3(-2.6,8,-.7,2.6,9,.7,WGOLD),box3(-.6,9,-.6,.6,12,.6,'#5a3a1a')),
  'shield on back':(c='#a02020')=>(k,L,T0,T1)=>grp3({y:(T0+T1)/2+1,z:-3.4*k,rx:Math.PI/2},lat3(0,-1,0,6,6,1,12,c),lat3(0,-1.2,0,6.2,6.2,.4,12,WSTEEL),sph3(0,-1.6,0,1.4,WSTEEL,{n:6,m:4})),
  'lute':(c='#a06a30')=>(k,L,T0,T1)=>grp3({y:(T0+T1)/2,z:-3.8*k,rz:-.7},sph3(0,-3,0,3.6,c,{sz:.4,n:10,m:5}),box3(-.6,0,-.4,.6,10,.4,'#5a3a1a'),box3(-.9,10,-.5,.9,12.5,.5,'#3a2614')),
  'firewood':(c='#8a6040')=>(k,L,T0,T1)=>[].concat(...[0,1,2,3,4].map(i=>grp3({x:(i-2)*1.4,y:T0+3+(i%2)*1.6,z:-3*k-1.6-(i%2)*1.4,rz:Math.PI/2},lat3(0,-5,0,.8,.8,10,6,i%2?c:shade(c,-18))))),
  'sack':(c='#c8b080')=>(k,L,T0,T1)=>[].concat(grp3({x:2.6,y:T1+.6,z:-2.6,rz:-.5},sph3(0,0,-2,3.6,c,{sy:.8,n:8,m:5}),lat3(0,2.2,-2,1,.6,1.4,6,'#8a6a3a'))),
  'fishing net':(c='#a89870')=>(k,L,T0,T1)=>[].concat(grp3({y:(T0+T1)/2,rz:.5},...[0,1,2,3,4].map(i=>box3(-6+i*3,-6,3.2*k,-5.6+i*3,6,3.4*k,c)),...[0,1,2,3].map(i=>box3(-6,-6+i*4,3.2*k,6,-5.6+i*4,3.4*k,c))),sph3(-4,T0-1,3.4*k,.8,'#e8c040',{n:5,m:3})),
  'hunting horn':(c='#e8dcc0')=>(k,L,T0,T1)=>grp3({x:-5.4*k,y:T0-1,z:1,rz:-1.2},lat3(0,0,0,.4,1.4,6,8,c),lat3(0,6,0,1.4,1.4,.6,8,WGOLD)),
  'scabbard':(c='#3a2614')=>(k,L,T0,T1)=>[].concat(lat3(0,T0+.2,0,5.9*k,5.9*k,1.2,12,'#3a2614'),grp3({x:-5.6*k,y:T0,z:1.6,rx:.5},box3(-.7,-12,-.4,.7,0,.4,c),box3(-1.8,0,-.6,1.8,.8,.6,WGOLD),box3(-.5,.8,-.5,.5,3.6,.5,'#5a3a1a'))),
 }],
 ['Face','head',{
  'spectacles':(c='#8a8a94')=>(k,L,T0,T1,HY,HR)=>[].concat(...[-1,1].map(d=>[grp3({x:d*1.85,y:HY+.2,z:HR*.95,rx:Math.PI/2},lat3(0,0,0,1.2,1.2,.3,10,c)),box3(d*HR*.7,HY+.4,0,d*HR*.7+d*.3,HY+.7,HR*.95,c)]).flat(),box3(-.7,HY+.5,HR*.98,.7,HY+.8,HR*.98+.3,c)),
  'monocle':(c=WGOLD)=>(k,L,T0,T1,HY,HR)=>[].concat(grp3({x:1.85,y:HY+.2,z:HR*.96,rx:Math.PI/2},lat3(0,0,0,1.3,1.3,.3,10,c)),box3(2.9,HY-6,HR*.9,3.1,HY-.8,HR*.95,c)),
  'freckles':(c='#b07050')=>(k,L,T0,T1,HY,HR)=>[].concat(...[[-2.4,-1.4],[-1.6,-1.9],[-2.8,-2.2],[1.6,-1.5],[2.4,-2],[2.8,-1.3],[.9,-1.2],[-.9,-1.2]].map(([x,y])=>box3(x-.22,HY+y-.22,HR*.86,x+.22,HY+y+.22,HR*.86+.35,c))),
  'scar':(c='#a05050')=>(k,L,T0,T1,HY,HR)=>grp3({x:-1.9,y:HY,z:HR*.9,rz:.35},box3(-.25,-2.6,0,.25,2.6,.5,c),...[-1.4,0,1.4].map(y=>box3(-.7,y-.15,0,.7,y+.15,.55,c))),
  'war paint':(c='#2a4aa0')=>(k,L,T0,T1,HY,HR)=>[].concat(...[-1,1].map(d=>[box3(d*1.2,HY-2.8,HR*.84,d*3.6,HY-2.3,HR*.84+.4,c),box3(d*1.4,HY-1.9,HR*.86,d*3.8,HY-1.4,HR*.86+.4,c)]).flat(),box3(-.4,HY+1.8,HR*.9,.4,HY+HR*.5,HR*.9+.3,c)),
  'tattoo':(c='#2a3a5a')=>(k,L,T0,T1,HY,HR)=>[].concat(box3(2.6,HY-2.8,HR*.82,3.1,HY+1.6,HR*.82+.3,c),box3(2.2,HY+1.4,HR*.84,3.6,HY+1.9,HR*.84+.3,c),box3(2.2,HY-3.2,HR*.8,3.6,HY-2.7,HR*.8+.3,c)),
  'beauty mark':(c='#3a2010')=>(k,L,T0,T1,HY,HR)=>box3(1.6,HY-3,HR*.86,2.1,HY-2.5,HR*.86+.4,c),
  'nose ring':(c=WGOLD)=>(k,L,T0,T1,HY,HR)=>grp3({x:.5,y:HY-2.3,z:HR*.86+1.2,rz:Math.PI/2},lat3(0,-.2,0,.5,.5,.4,8,c)),
  'face veil':(c='#d8c8e8')=>(k,L,T0,T1,HY,HR)=>[].concat(box3(-HR*.9,HY-HR*.95,HR*.78,HR*.9,HY-1.4,HR*.98,c),...[-1,1].map(d=>box3(d*HR*.98-.3,HY-1.6,-1,d*HR*.98+.3,HY-1.1,HR*.8,c))),
  'bandit mask':(c='#2a2a30')=>(k,L,T0,T1,HY,HR)=>[].concat(box3(-HR*.95,HY-HR*.98,HR*.72,HR*.95,HY-1.3,HR*1.02,c),lat3(0,HY-2.2,0,HR*1,HR*1,.9,12,c)),
  'plague mask':(c='#2a2a2a')=>(k,L,T0,T1,HY,HR)=>[].concat(grp3({y:HY-1.3,z:HR*.85,rx:Math.PI/2-.35},lat3(0,0,0,1.7,0,7,6,'#e8dcc0')),...[-1,1].map(d=>grp3({x:d*1.85,y:HY+.2,z:HR*.95,rx:Math.PI/2},lat3(0,0,0,1.1,1.1,.4,8,c),lat3(0,.3,0,.8,.8,.2,8,'#c04030',{e:1})))),
  'eye mask':(c='#2a2a30')=>(k,L,T0,T1,HY,HR)=>[].concat(box3(-HR*.82,HY-.6,HR*.84,HR*.82,HY+1.6,HR*1,c),lat3(0,HY-.2,0,HR*1.02,HR*1.02,1.2,12,c)),
 }],
 ['Farm','hand',{
  'bucket':(c='#8a6a40')=>(k,al)=>grp3({y:-al-1},lat3(0,-7,0,1.9,2.4,5,10,c),lat3(0,-6,0,2.1,2.1,.4,10,'#5a5a62'),lat3(0,-3,0,2.4,2.4,.4,10,'#5a5a62'),grp3({rx:Math.PI/2},lat3(0,-.15,0,2.4,2.4,.3,8,'#5a5a62',{sx:1,sz:.25}))),
  'egg basket':(c='#b08850')=>(k,al)=>grp3({y:-al-1,z:1},lat3(0,-6,0,2.2,3,3.6,10,c),...[0,1,2,3].map(i=>sph3(Math.cos(i*1.6)*1.4,-2.1,Math.sin(i*1.6)*1.4,.9,'#f4ecd8',{sy:1.3,n:6,m:4})),grp3({rx:Math.PI/2},lat3(0,-.2,0,2.8,2.8,.4,10,c,{sz:.2}))),
  'chicken':(c='#f0ece0')=>(k,al)=>grp3({y:-al-2,z:2},sph3(0,0,0,2.4,c,{sy:.85,n:8,m:5}),sph3(0,2,1.8,1.4,c,{n:7,m:5}),lat3(0,2,3.1,.5,0,1,4,'#e8a020',{sz:.6}),box3(-.3,3,1.4,.3,4,2.6,'#d02020'),grp3({z:-2,rx:-.6},lat3(0,0,0,1.4,0,3,4,c,{sx:.3}))),
  'wheat sheaf':(c='#d8b860')=>(k,al)=>grp3({y:-al-1,rx:.5},lat3(0,-4,0,1,1.4,12,8,c),lat3(0,8,0,1.4,2,4,8,shade(c,-10)),lat3(0,1,0,1.1,1.1,1,8,'#8a6a3a')),
  'milk pail':(c='#c8ccd4')=>(k,al)=>grp3({y:-al-1},lat3(0,-6.6,0,2,1.6,5,10,c),lat3(0,-1.8,0,1.7,1.7,.2,10,'#f8f8f0')),
  'apple basket':(c='#a07040')=>(k,al)=>grp3({y:-al-1,z:1},lat3(0,-6,0,2.2,3,3.4,10,c),...[0,1,2,3,4].map(i=>sph3(Math.cos(i*1.25)*1.6,-2.2,Math.sin(i*1.25)*1.6,.9,i%2?'#d02a2a':'#6ab030',{n:6,m:4}))),
  'piglet':(c='#f0a8a8')=>(k,al)=>grp3({y:-al-2,z:2},sph3(0,0,0,2.4,c,{sz:1.3,n:8,m:5}),grp3({z:3,rx:Math.PI/2},lat3(0,0,0,1,.9,1,8,shade(c,-12))),...[-1,1].map(d=>grp3({x:d*1.2,y:1.6,z:2},lat3(0,0,0,.6,0,1.2,4,c)))),
  'carrots':(c='#e87020')=>(k,al)=>grp3({y:-al-1,rx:2.6},...[-1,0,1].map(i=>grp3({x:i*.8,rz:i*.2},lat3(0,0,0,.6,0,5,6,c),lat3(0,-2,0,.2,.6,2,4,'#4a9a3a')))),
 }],
 ['Shop & trade','hand',{
  'scales':(c=WGOLD)=>(k,al)=>grp3({y:-al-1},box3(-.2,-4,-.2,.2,0,.2,c),box3(-4,-4.3,-.2,4,-3.9,.2,c),...[-1,1].map(d=>grp3({x:d*3.8,y:-7},lat3(0,0,0,1.6,1.4,.4,8,c),box3(-.05,0,-.05,.05,3,.05,c)))),
  'ledger':(c='#3a5a3a')=>(k,al)=>grp3({y:-al-1,z:2},box3(-2.8,-3.8,0,2.8,3.8,1.8,c),box3(-2.6,-3.6,1.8,2.6,3.6,2,'#f4ecd8'),box3(-2.8,2.6,1.8,2.8,3.2,2.05,WGOLD)),
  'quill':(c='#f4f0e8')=>(k,al)=>grp3({y:-al-1,rx:-.4},lat3(0,-1,0,.15,0,-1.6,4,'#2a2a2a'),lat3(0,0,0,.9,0,8,4,c,{sz:.25})),
  'scroll':(c='#f0e4c0')=>(k,al)=>grp3({y:-al-1,z:1.2,rz:Math.PI/2},lat3(0,-3.4,0,1,1,6.8,8,c),lat3(0,-.4,0,1.1,1.1,.8,8,'#a02020')),
  'coin bag':(c='#8a6a3a')=>(k,al)=>grp3({y:-al-2},sph3(0,-2,0,2.2,c,{n:8,m:5}),lat3(0,0,0,.8,1.2,1.2,6,shade(c,-20)),sph3(0,-2,2.1,.6,WGOLD,{n:5,m:3})),
  'bread loaf':(c='#c88a40')=>(k,al)=>grp3({y:-al-1,z:1.4},sph3(0,0,0,2.2,c,{sx:1.6,sy:.8,n:8,m:5}),...[-1,0,1].map(i=>box3(i*1.2-.15,.9,-.8,i*1.2+.15,1.6,.8,'#e8c080'))),
  'cheese wheel':(c='#f0c840')=>(k,al)=>grp3({y:-al-1,z:2,rx:Math.PI/2},lat3(0,-1,0,2.8,2.8,2,10,c)),
  'fish':(c='#8aa0b8')=>(k,al)=>grp3({y:-al-1.5},sph3(0,-3,0,1.4,c,{sy:2.6,sx:.5,n:6,m:5}),grp3({y:-7},lat3(0,0,0,.2,1.6,-1.8,4,c,{sx:.3}))),
  'potion':(c='#c03050')=>(k,al)=>grp3({y:-al-1,z:1.4},sph3(0,0,0,1.5,c,{e:1,n:8,m:5}),lat3(0,1.2,0,.5,.5,1.6,6,'#d8e8f0'),lat3(0,2.8,0,.6,.6,.6,6,'#8a6a3a')),
  'goblet':(c=WGOLD)=>(k,al)=>grp3({y:-al-1,z:1.4},lat3(0,-1.5,0,1.1,.2,1,8,c),lat3(0,-.5,0,.2,.2,1.4,6,c),lat3(0,.9,0,.5,1.3,1.8,8,c)),
  'tray of mugs':(c='#7a5a3a')=>(k,al)=>grp3({y:-al+.5,z:3},box3(-4,-.3,-3,4,.3,3,c),...[[-2,-1],[1.6,-1.4],[0,1.6]].map(([x,z])=>lat3(x,.3,z,1,1,2.6,8,'#c8a070'))),
  'key':(c='#b8a060')=>(k,al)=>grp3({y:-al-1.5,z:1},lat3(0,0,0,.9,.9,.3,8,c,{sz:.3}),box3(-.2,-4,-.15,.2,-.8,.15,c),box3(-.2,-4,-.15,.9,-3.4,.15,c)),
  'candle':(c='#f4ecd8')=>(k,al)=>grp3({y:-al-1,z:1},lat3(0,-1,0,1.4,1.4,.4,8,'#b8a060'),lat3(0,-.6,0,.55,.55,3.6,6,c),sph3(0,3.6,0,.5,'#ffd040',{e:1,sy:1.6,n:5,m:4})),
  'hand bell':(c=WGOLD)=>(k,al)=>grp3({y:-al-1},box3(-.3,-1,-.3,.3,1.4,.3,'#5a3a1a'),lat3(0,-4.4,0,2,.7,3.4,8,c)),
  'flowers':(c='#e05090')=>(k,al)=>grp3({y:-al-1,rx:.4},...[-1,0,1].map(i=>grp3({x:i*.8,rz:i*.3},lat3(0,0,0,.15,.15,5,4,'#3a8a3a'),sph3(0,5.4,0,.9,i?c:'#f8e060',{n:6,m:4})))),
  'scripture':(c='#5a1a1a')=>(k,al)=>grp3({y:-al-1,z:2},box3(-2.4,-3.2,0,2.4,3.2,1.6,c),box3(-2.2,-3,1.6,2.2,3,1.8,'#f4ecd8'),box3(-.3,-1.6,-.1,.3,1.6,-.05,WGOLD),box3(-1.1,.1,-.1,1.1,.6,-.05,WGOLD),box3(2.3,-.6,-.1,2.6,.6,1.8,WGOLD)),
  'censer':(c=WGOLD)=>(k,al)=>grp3({y:-al-1},box3(-.08,-6,-.08,.08,0,.08,'#8a8a8a'),sph3(0,-7.4,0,1.5,c,{n:8,m:5}),lat3(0,-6.2,0,.5,0,1,6,c),sph3(0,-5.4,0,.7,'#d8d8e0',{n:5,m:3}),sph3(.4,-4.2,.2,.5,'#e0e0e8',{n:5,m:3})),
 }],
];
const ACCGRP={};
for(const n of['wide hat','top hat','cap',"sou'wester",'headband','wizard hat','crown','bandana','flower'])ACCGRP[n]='Hats & hoods';
for(const n of['glasses','eyepatch','moustache','soot','flour'])ACCGRP[n]='Face';
for(const n of ACCBODY)ACCGRP[n]='Clothes';
for(const n of ACCOFF)ACCGRP[n]='Shop & trade';
for(const [g,sl,L] of WARD)for(const n in L){if(ACC[n])throw new Error('wardrobe: '+n+' twice');ACC[n]=L[n];ACCGRP[n]=g;if(sl==='hand')ACCOFF.push(n);else if(sl==='body')ACCBODY.push(n)}
for(const a of ACCREG){if(ACC[a.name])throw new Error('accessories/: '+a.name+' is already in the library');ACC[a.name]=c=>a.make(c||a.colour);if(a.slot==='hand')ACCOFF.push(a.name);else if(a.slot==='body')ACCBODY.push(a.name)}
function accLook(o){const S=Object.assign({},o.look||{});const L=o.accessories||[];if(!L.length)return S;
 const worn=[],body=[];let off=null;
 for(const a of L){const w=String(a).trim().split(/\s+/),c=w[w.length-1][0]==='#'?w.pop():undefined,nm=w.join(' '),f=ACC[nm];
  if(!f)throw new Error(o.name+': no accessory called '+nm+' (see ACC in src/game.html)');
  if(ACCOFF.includes(nm))off=f(c);else if(ACCBODY.includes(nm))body.push(f(c));else worn.push(f(c))}
 const ex=S.extra,bd=S.body;
 if(worn.length)S.extra=(...a)=>[].concat(ex?ex(...a):[],...worn.map(f=>f(...a)));
 if(body.length)S.body=(...a)=>[].concat(bd?bd(...a):[],...body.map(f=>f(...a)));
 if(off&&!S.off)S.off=off;return S}
const NPC3={};for(const o of NPCREG)if(o.look)NPC3[o.id]=accLook(o);
function npcSpec(n){return shapeSpec(npcBody(n),Object.assign({},NPC3[n.id]))}
/* a body shape scales the file's own sizes (NPC Builder: a Chibi with long legs keeps them longer than other Chibis) */
function shapeSpec(b,S){const m=(k,v)=>{S[k]=(S[k]||1)*v};if(b===1){m('hs',1.35);m('lg',.75);m('tl',.8)}else if(b===2){m('h',1.12);m('lg',1.12)}else if(b===4)m('h',.82);return S}
const BOARD3=()=>[].concat(box3(-20,0,-1.5,-16,30,1.5,'#4a2e18'),box3(16,0,-1.5,20,30,1.5,'#4a2e18'),box3(-22,12,-1,22,38,1,'#7a4e2a'),box3(-18,16,1,-2,34,1.4,'#efe6cc'),box3(2,16,1,18,34,1.4,'#efe6cc'),pri3(-26,38,-6,26,6,10,'#6a2a1a'));
const CHEST3=op=>mdl('furn_chest'+(op?'U':''))||[].concat(box3(-17,0,-11,17,14,11,'#7a4e2a'),box3(-17.4,14,-11.4,17.4,21,11.4,'#8e5e34'),box3(-13,0,-11.6,-9,21.4,11.6,'#4a4a52'),box3(9,0,-11.6,13,21.4,11.6,'#4a4a52'),box3(-3,9,11.4,3,16,12.4,op?'#e8c040':'#888888'));
/* a villager in 3D: faces you when you're close, otherwise looks south */
function npc3(n,hl){const x=n.x,y=n.y;
 if(hl||n.id===VED){G3();ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+10,18,18,0,0,7);ctx.stroke();if(n.id===VED)vilPath3()}
 U3(x,y+10);
 if((n.id==='lb'||n.id==='mk')||n.id==='lc'||n.id==='kc'){const op=(n.id==='lb'||n.id==='mk')||(n.id==='lc'?lcOpen(n):G.kch);sh3(x,y+10,20);m3((n.id==='lb'||n.id==='mk')?'npc:board':'npc:chest'+(op?1:0),(n.id==='lb'||n.id==='mk')?BOARD3:()=>CHEST3(op),x,y+10,CAMYAW,8,false,{st:1});
  U1(x,y+10);tx(n.n,x,y+10-((n.id==='lb'||n.id==='mk')?50:30)*ZM/2-16,'#ff0',11,'center');tx((n.id==='lb'||n.id==='mk')?n.r:op?n.r:'Locked',x,y+10-((n.id==='lb'||n.id==='mk')?50:30)*ZM/2-4,!op?'#f88':'#fff',9,'center');return}
 const pz=P&&WO[P.zn]&&WO[DZ]?[WO[P.zn][0]+P.x-WO[DZ][0],WO[P.zn][1]+P.y-WO[DZ][1]]:[x,y+60],dx=pz[0]-x,dy=pz[1]-y,near_=dx*dx+dy*dy<140*140,w=n.bw,a=w?Math.atan2(w.fy,w.fx):near_?Math.atan2(dy,dx):Math.PI/2;
 sh3(x,y+10,8);const S=npcSpec(n),jk=w?null:npcJob(n),jp=jk?jobPose(n,jk):null;let S2=S,key='npc:'+n.id+':'+npcBody(n)+(n.uv?':'+n.mv:''),fr=w?w.pk?10:fr3(1,w.wk):8,ya=a; /* a job: their tool and pose (the owner) */
 if(jp){ya=jp.a;fr=jp.fr;if(jp.tr){const w=wpFig(S.wp?S:Object.assign({},S,{wp:'fist'}),jp.tr);if(w){S2=w.S;key+=w.k}}else if(jp.wp){S2=Object.assign({},S,{wp:jp.wp,hd:null,rax:jp.ra,lax:-.5,tr:1.9});if(jp.jq!=null)S2.J=tlPose(jp.wp,jp.jq/TLN);key+=':j'+jp.wp+(jp.jq!=null?'q'+jp.jq:jp.ra)}}
 m3(key,po=>hum3(S2,po),x,y+10,yaw3(Math.cos(ya),Math.sin(ya)),fr,false,fr===10?{dy:1.5}:undefined);if(jp&&jp.line)npcLine(x,y+10,jp.line,jp.bite);
 const top=(S.h||1)*(S.hs?34:30)*ZM+(n.id==='c'&&!G.styled?14:0);U1(x,y+10);
 {const s=qlSign(n.id);if(s)tx(s,x,y+10-top-(n.say?44:22)+Math.sin(Date.now()/180)*3,s==='?'?'#8f8':'#ffd83a',20,'center')} /* a quest (world/quest-lines.js) */
 if(n.id==='c'&&!G.styled)tx('!',x,y+10-top+8+Math.sin(Date.now()/180)*3,'#ff0',20,'center');
 tx(n.n,x,y+10-top-12,'#ff0',11,'center');tx(n.r,x,y+10-top,'#fff',9,'center');if(n.say)sayBub(n.say,x,y+10-top-24)}
