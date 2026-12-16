/* ---- the town square in 3D (phase 2): shops, the house, the wall and gate, Pip's stall, Sid's cart, lamps, trees ---- */
function stall3(c){return T3M.stallX().map(f=>f.c==='#3a7ab0'?{p:f.p,c,e:f.e}:f)}
function bld3(w,d,o){const x0=-w/2,x1=w/2,z0=-d/2,z1=d/2,Hh=40,bm=o.beam,F=[],a=(...q)=>{for(const L of q)F.push(...L)},rh=d*.42;
 a(box3(x0-2,0,z0-2,x1+2,7,z1+2,'#7d776b'),box3(x0,7,z0,x1,Hh,z1,o.wall));
 for(const bx of [x0+2.5,x0+w*.3,x0+w*.7,x1-2.5])a(box3(bx-2.5,7,z1-.2,bx+2.5,Hh,z1+1,bm),box3(bx-2.5,7,z0-1,bx+2.5,Hh,z0+.2,bm));
 for(const bz of [z0,z1])a(box3(x0-.5,Hh-3,bz-1,x1+.5,Hh,bz+1,bm),box3(x0-.5,7,bz-1,x1+.5,10,bz+1,bm));
 a(box3(-13,7,z1,13,33,z1+1.2,'#2e1c10'),box3(-11,7,z1+.2,11,31,z1+1.6,o.door),box3(6,18,z1+1.6,8,20,z1+2.2,'#e8c040'));
 for(const wx of [x0+w*.15,x1-w*.15])a(box3(wx-13,17,z1,wx+13,35,z1+1,'#2e1c10'),box3(wx-11,19,z1+.3,wx+11,33,z1+1.3,'#f0c860',1),box3(wx-13,13,z1,wx+13,16,z1+5,'#6a4426'),
  box3(wx-11,16,z1+1,wx-7,19,z1+4,'#e04848'),box3(wx-3,16,z1+1,wx+1,19,z1+4,'#f0d040'),box3(wx+5,16,z1+1,wx+9,19,z1+4,'#e070c0'));
 a(pri3(x0-9,Hh,z0-10,x1+9,z1+10,rh,o.roof));
 if(o.chim!=null)a(box3(o.chim-8,Hh,-6,o.chim+8,Hh+rh+12,6,'#7a4a3a'),box3(o.chim-9.5,Hh+rh+12,-7.5,o.chim+9.5,Hh+rh+15,7.5,'#4a2c22'));
 return F}
const T3M={
 /* your house (it2, 2026-12-11: clearer where the door is): a porch over the door on two posts with a lantern each, a step and a mat,
    a stone path out to the road, flower beds either side */
 bh:()=>{const F=bld3(180,72,{wall:'#e4d6b8',beam:'#5a3a22',roof:'#7a4a3a',door:'#8a3226',chim:40}),a=(...q)=>{for(const L of q)F.push(...L)},bm='#5a3a22';
  a(box3(-20,0,37,20,7,47,'#8a847a'),box3(-24,0,47,24,3.5,55,'#9a948a'),box3(-11,7,38,11,7.6,45,'#a8402a'),box3(-8,7.6,40,8,7.8,43,'#e8c040'));
  for(const x of[-22,19])a(box3(x,7,44,x+3,42,47,bm));a(box3(-25,40,34,25,43,48,bm),pri3(-27,43,32,27,52,9,'#8a5444'));
  for(const x of[-27,24])a(box3(x-.5,28,44.5,x+3.5,34,48.5,'#2a2a30'),sph3(x+1.5,31,46.5,1.8,'#ffd860',{e:1,n:6,m:4}),box3(x,34,45,x+3,35,48,'#2a2a30'));
  a(box3(-15,34.5,36.4,15,38.5,37.6,'#3a2412'),box3(-13,35,37.4,13,38,38,'#e8c040'));
  [[0,62],[-6,74],[5,86],[-3,98],[4,110]].forEach(([x,z],i)=>a(box3(x-9,0,z-4.5,x+9,1.2,z+4.5,i%2?'#a8a298':'#b4aea4')));
  for(const s of[-1,1]){const x0=s<0?-62:30,x1=s<0?-30:62;a(box3(x0,0,40,x1,2.5,54,'#5a3a22'),box3(x0+1.5,2.5,41.5,x1-1.5,3.4,52.5,'#4a6a2a'));
   for(let k=0;k<6;k++){const fx=x0+4+k*5,fz=k%2?45:49;a(box3(fx-.5,3.4,fz-.5,fx+.5,7,fz+.5,'#3a7a2a'),sph3(fx,7.6,fz,1.6,['#e04848','#f0d040','#e070c0','#7a8af0'][(k+(s>0?1:0))%4],{n:5,m:3}))}}
  return F},
 tower:()=>{const F=box3(-13,0,-13,13,56,13,'#5c5c66');for(const x of[-13,7])for(const z of[-13,7])F.push(...box3(x,56,z,x+6,62,z+6,'#6e6e78'));F.push(...box3(-14,52,-14,14,56,14,'#4a4a54'));return F},
 barrel:()=>[].concat(lat3(0,0,0,6,6.6,7,10,'#7a4e2a'),lat3(0,7,0,6.6,6,7,10,'#7a4e2a'),lat3(0,2.5,0,6.4,6.4,1.4,10,'#3a3a3a'),lat3(0,11,0,6.4,6.4,1.4,10,'#3a3a3a')),
 crate:()=>[].concat(box3(-7,0,-7,7,13,7,'#a07840'),box3(-7.4,6,-7.4,7.4,7,7.4,'#6e5028')),
 crates:()=>[].concat(box3(-7,0,-7,7,13,7,'#a07840'),box3(-6,13,-5,7,25,8,'#b08850'),box3(-7.4,6,-7.4,7.4,7,7.4,'#6e5028')),
 sack:()=>[].concat(sph3(0,5,0,6,'#c8b080',{sy:.9,n:8,m:5}),lat3(0,9.5,0,2,1.4,3,6,'#a89060')),
 bench:()=>[].concat(box3(-18,6,-4,18,8,4,'#8a6038'),box3(-16,0,-3,-13,6,3,'#5e3e22'),box3(13,0,-3,16,6,3,'#5e3e22'),box3(-18,8,-4.5,18,16,-3,'#7a5030')),
 lamp:()=>[].concat(box3(-4,0,-4,4,4,4,'#3a3a40'),box3(-1.5,4,-1.5,1.5,32,1.5,'#2a2a30'),box3(-5,32,-5,5,34,5,'#2a2a30'),box3(-4,34,-4,4,43,4,'#f0c860',1),box3(-6,43,-6,6,46,6,'#3a3a40'),lat3(0,46,0,4,0,4,4,'#3a3a40',{a0:Math.PI/4})),
 bush:()=>[].concat(sph3(0,6,0,9,'#3f7a2e',{n:8,m:5,sy:.75}),sph3(-6,5,3,6,'#4a8a34',{n:7,m:4}),sph3(6,5,-2,6.5,'#376a28',{n:7,m:4})),
 stump:()=>[].concat(lat3(0,0,0,3.6,3.2,4,7,'#5a3d22'),lat3(0,4,0,3.2,3.2,.3,7,'#c8a070')),
 sign:()=>[].concat(box3(-1.5,0,-1.5,1.5,24,1.5,'#5e3e22'),box3(-22,15,-1,22,27,1,'#7a5634'),box3(-23,26,-1.3,23,27.5,1.3,'#3a2414')),
 sign3:()=>[].concat(box3(-1.5,0,-1.5,1.5,30,1.5,'#5e3e22'),box3(-24,6,-1,24,33,1,'#7a5634'),box3(-25,32,-1.3,25,33.5,1.3,'#3a2414')),
 elfh:()=>bld3(110,64,{wall:'#ece6d4',beam:'#c8a840',roof:'#4a8a4a',door:'#3a6a3a'}), /* the elven town's houses: pale stone, gold beams, green roofs */
 elfl:()=>[].concat(box3(-2,0,-2,2,30,2,'#c8a840'),sph3(0,34,0,5,'#c8ffb0',{e:1,n:7,m:5}),lat3(0,38,0,5,0,4,6,'#c8a840')),
 fount:()=>{const F=[];for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;F.push(...grp3({x:Math.cos(a)*45,z:Math.sin(a)*45,ry:-a-Math.PI/2},box3(-19,0,-3.5,19,8,3.5,i%2?'#a4a4ae':'#9a9aa4')))}
  return F.concat(lat3(0,0,0,5,4,20,8,'#8a8a94'),lat3(0,20,0,4,13,4,8,'#9a9aa4'),lat3(0,24,0,2,1.5,6,6,'#a8a8b2'))},
 stall:()=>stall3('#3a7ab0'),stallG:()=>stall3('#3a8a4a'),
 anvil:()=>[].concat(box3(-24,0,-10,24,11,10,'#8a8478'),box3(-10,11,-4,10,17,4,'#26262c'),box3(-26,17,-5.5,22,23,5.5,'#3a3a42'),grp3({x:22,y:20,rz:-Math.PI/2},lat3(0,0,0,3,0,12,6,'#3a3a42')),box3(-26,22.6,-5.5,22,23.4,5.5,'#6a6a74')),
 amph:()=>[].concat(lat3(0,0,0,3,9,11,8,'#a85a32'),lat3(0,11,0,9,3,11,8,'#a85a32'),lat3(0,22,0,3,3.4,5,8,'#8a4a2a'),lat3(0,27,0,4.4,4.4,1.4,8,'#8a4a2a')),
 cyp:()=>[].concat(lat3(0,0,0,2.4,2,8,6,'#4a3018'),sph3(0,26,0,10,'#1e3a22',{sy:2.4,n:9,m:7}),sph3(-2,30,2,6,'#2a4e2c',{sy:3,n:8,m:6})),
 eob:()=>T3M.obl('#a8e060','#5a5248'), /* the earth obelisk: brown-grey stone, green runes */
 tps:()=>T3M.obl('#c89aff','#4a4458','#6a5a80','#7a7088'), /* the teleport stones (it2, 2026-12-12): dark stone, violet runes */
 tent:()=>[].concat(grp3({ry:Math.PI/2},pri3(-24,0,-30,24,30,34,'#8e7c48')),box3(-6,0,24.2,6,22,24.8,'#2a1e10'),box3(-1,34,-1,1,42,1,'#5e3e22'),box3(-50,0,4,-38,16,16,'#a87a48'),box3(38,0,-4,48,12,6,'#8a8a90')),
 mstand:()=>{const F=[].concat(box3(-34,0,-9,34,16,9,'#6e4c2c'),box3(-35,16,-10,35,18,10,'#8a6038'),box3(-8,18,-4,8,20,4,'#e8e0d0'),box3(-32,0,-12,-28,46,-8,'#5a3d22'),box3(28,0,-12,32,46,-8,'#5a3d22'),box3(-32,44,-12,32,48,-8,'#5a3d22'));
  ['#b04a4a','#a03a3a','#c05a50','#983838'].forEach((c,k)=>F.push(...box3(-20+k*13-.3,38,-10.3,-20+k*13+.3,44,-9.7,'#dddddd'),...sph3(-20+k*13,32,-10,5,c,{sy:1.4,n:7,m:5})));return F},
 cart2:()=>[].concat(box3(-26,6,-12,26,20,12,'#4a3a2a'),box3(-27,18,-13,27,20,13,'#6a5a4a'),[0,1,2,3].map(i=>sph3(-14+i*9,22,-2+(i%2)*4,4,['#d07a3a','#a85a40','#c8c8c0','#262626'][i],{n:6,m:4})).flat(),
  ...[-16,16].map(x=>[-13,13].map(z=>grp3({x,y:6,z,rx:Math.PI/2},lat3(0,-1,0,6,6,2,8,'#222222'))).flat())),
 block:()=>[].concat(lat3(0,0,0,11,11,12,10,'#6a4424'),lat3(0,12,0,11,11,.5,10,'#c89a60'),grp3({y:13,rz:.6},box3(-.6,0,-.6,.6,12,.6,'#7a5230'),box3(-.5,9,-.3,3.8,12.5,.3,'#c8c8d0'))),
 logs:()=>[[0,0],[16,0],[32,0],[8,10],[24,10]].map(([x,y])=>grp3({x:x-16,y:y+5,rx:Math.PI/2},lat3(0,-14,0,5,5,28,8,'#7a5634'),lat3(0,14,0,5,5,.4,8,'#e8d0a0'))).flat(),
 rock:()=>[].concat(sph3(0,4,0,12,'#5e5a56',{sy:.6,n:8,m:5}),sph3(-4,7,-3,7,'#7a7670',{sy:.6,n:7,m:4})),
 keep:()=>{const c='#5c5c66',F=[].concat(box3(-74,0,-50,74,70,50,c),box3(-75,66,-51,75,70,51,'#4a4a54'));
  for(let x=-74;x<74;x+=20)F.push(...box3(x,70,42,x+12,79,50,'#6a6a74'),...box3(x,70,-50,x+12,79,-42,'#6a6a74'));for(let z=-30;z<42;z+=20)F.push(...box3(-74,70,z,-66,79,z+12,'#6a6a74'),...box3(66,70,z,74,79,z+12,'#6a6a74'));
  F.push(...box3(-31,0,50,31,58,50.6,'#0c0a0e'),...box3(-40,0,50,-31,64,53,'#7a7a84'),...box3(31,0,50,40,64,53,'#7a7a84'),...box3(-40,58,50,40,68,53,'#7a7a84'));
  for(let i=0;i<8;i++)F.push(...box3(-27+i*7.6,14,50.8,-26+i*7.6,58,51.6,'#3a3a40'));F.push(...box3(-31,40,50.8,31,41.5,51.6,'#3a3a40'));
  for(const x of[-66,48])F.push(...box3(x,16,50,x+18,60,51.4,'#8a1a2a'),...box3(x+6,40,51.4,x+12,46,51.8,'#e8c040'));
  for(const x of[-56,56])F.push(...box3(x-1.5,44,50,x+1.5,50,56,'#2a2a2a'));
  F.push(...box3(-48,-.2,50,48,3,62,'#8a8a92'),...box3(-54,-.2,62,54,1.5,70,'#76767e'));return F},
 stallX:()=>{const F=[].concat(box3(-48,0,-7,48,14,7,'#8a6038'),box3(-49,14,-8,49,15.5,8,'#a87a4a'));
  for(const x of[-46,46])for(const z of[-9,9])F.push(...box3(x-1.8,0,z-1.8,x+1.8,36,z+1.8,'#5e3e22'));
  for(let i=0;i<7;i++)F.push(...box3(-56+i*16,36,-15,-40+i*16,38,15,i%2?'#ece4cc':'#3a7ab0'),...box3(-56+i*16,31,14,-40+i*16,38,15.5,i%2?'#ece4cc':'#3a7ab0'));
  return F.concat(sph3(-34,19,0,4,'#d04030',{n:7,m:4}),sph3(-26,19,2,4,'#e05040',{n:7,m:4}),box3(-14,15.5,-4,0,22,4,'#c8964a'),box3(8,15.5,-2,13,27,2,'#b8d8f0'),box3(18,15.5,-2,23,25,2,'#f0b878'),box3(30,15.5,-4,42,21,4,'#8a6a3a'))},
 cart:()=>[].concat(box3(-44,9,-14,44,22,14,'#6a4226'),box3(-44,20,-14.4,44,22,14.4,'#8a5a32'),box3(44,12,-2,62,14,2,'#5a3d22'),
  grp3({y:22,rz:Math.PI/2},lat3(0,-46,0,14.5,14.5,92,10,'#4a3a5a')),
  ...[-28,28].map(x=>grp3({x,y:9,z:15,rx:Math.PI/2},lat3(0,-1.5,0,9,9,3,10,'#3a2414'))),...[-28,28].map(x=>grp3({x,y:9,z:-15,rx:Math.PI/2},lat3(0,-1.5,0,9,9,3,10,'#3a2414'))))};
/* ---- the workshop (zn 15) and the forge (zn 14) in 3D (it2, 2026-12-09: "make the crafting area and forge look better").
   Drawing only: where you stand, what blocks you (workOK, forgeOK) and the benches' places (WST) are as they were.
   Big surfaces are built from smaller pieces (slabs, brick courses, strips of roof tiles) so the faces draw in the right order */
const J3=(...a)=>[].concat(...a);
/* a Roman tiled roof, its ridge along x: n strips of tiles in two shades, each with its own ridge tile */
function troof3(x0,x1,z0,z1,y0,h,c,n){const F=[],w=(x1-x0)/n,m=(z0+z1)/2;for(let i=0;i<n;i++){const a=x0+i*w,b=a+w;F.push(...pri3(a,y0,z0,b,z1,h,i%2?c:shade(c,-16)),...box3(a,y0+h-1.2,m-2.6,b,y0+h+1.6,m+2.6,shade(c,-36)))}return F}
/* a brick wall along x: courses in a running bond, in three shades */
function brk3(x0,x1,z0,z1,y0,y1,c,bw,ch){const F=[],C=[c,shade(c,-12),shade(c,9)];let r=0;
 for(let y=y0;y<y1-.01;y+=ch,r++){const yt=Math.min(y1,y+ch);let j=0;for(let x=x0-(r%2?bw/2:0);x<x1-.01;x+=bw,j++){const a=Math.max(x0,x),b=Math.min(x1,x+bw);if(b-a<1)continue;F.push(...box3(a+.15,y,z0,b-.15,yt-.3,z1,C[(r*2+j*5)%3]))}}return F}
/* a wooden bin on the forge's platform (open at the front), heaped with lumps of c / c2 */
function bin3(c,c2){const F=J3(box3(-18,4,-10,18,5,10,'#5a3a1e'),box3(-18,5,-10,18,13,-8,'#6a4424'),box3(-18,5,-8,-16,13,10,'#6a4424'),box3(16,5,-8,18,13,10,'#6a4424'),box3(-16,5,8,16,8,10,'#74502c'));
 for(let i=0;i<16;i++){const x=((i*37)%29)-14,z=((i*23)%15)-7,h=12-Math.hypot(x*.5,z*.8)*.6;F.push(...sph3(x,5+Math.max(1.6,h*.7),z,2.6+(i%3)*.5,i%2?c:c2,{n:5,m:3,sy:.8}))}return F}
/* the halls' back part (stands at y 84): a plastered wall on a stone plinth, two shelves of goods (v: which), the tiled roof */
function hall3(v){const F=[],a=(...L)=>{for(const q of L)F.push(...q)},GC=['#a85a32','#c8a060','#6a8ae8','#e8e0c0','#7a4a8a','#2ab05a','#e0283a','#d8d8f0','#c87a48','#4a7a8a'];
 a(box3(-80,0,-15,80,6,-1,'#8e8476'));for(let x=-80;x<80;x+=40)a(box3(x,6,-14,x+40,56,-2,'#e6d6b4'),box3(x,53,-2.2,x+40,57,-.6,'#5a3a1e'));a(box3(-80,6,-2.4,-76,56,-.4,'#6a4424'));
 for(const [si,y] of [[0,24],[1,40]]){a(box3(-68,y,-2,68,y+2,6,'#6a4424'));for(const bx of[-62,0,62])a(box3(bx-1,y-4,-2,bx+1,y,4,'#5a3a1e'));
  for(let k=0;k<9;k++){const x=-60+k*15,c=GC[(k*3+si*5+v*2)%GC.length],t=(k+si*2+v)%4;
   if(t===0)a(box3(x-4.5,y+2,-.5,x+4.5,y+10,5,c),box3(x-4.8,y+5.5,-.8,x+4.8,y+6.5,5.3,shade(c,-25)));
   else if(t===1)a(lat3(x,y+2,2.5,2.4,3.6,4.5,7,c),lat3(x,y+6.5,2.5,3.6,1.8,3.5,7,c),lat3(x,y+10,2.5,1.6,2.1,1.6,7,shade(c,-22)));
   else if(t===2)a(grp3({x,y:y+5.2,z:2.4,rz:Math.PI/2},lat3(0,-5.5,0,3,3,11,8,c),lat3(0,-5.6,0,1,1,11.2,6,'#e8d8b0')));
   else a(lat3(x,y+2,2.5,3.8,4.6,5,8,'#a8844a'),sph3(x,y+7,2.5,3.6,c,{sy:.5,n:7,m:3}))}}
 a(troof3(-82,82,-34,22,57,23,'#b84a2a',10));for(let x=-82;x<82;x+=41)a(box3(x,54,18,x+41,57,22,'#5a3a1e'));
 return F}
/* smoke rising from a chimney top at world (x, y), h up; it drifts with time */
function smoke3(x,y,h,s){const t=performance.now()/1000;U3(x,y);const by=y-h*CP3;
 for(let k=0;k<8;k++){const ph=(t*.18+k/8)%1;ctx.fillStyle='rgba(78,74,72,'+(.55*Math.pow(1-ph,.8)*Math.min(1,ph*12)).toFixed(3)+')';ctx.beginPath();ctx.arc(x+Math.sin(ph*5+k*1.7)*2.5*s+ph*12*s,by-2-ph*40*s,(3.5+ph*11)*s,0,7);ctx.fill()}}
/* a fire at h up (inside U3 at its spot): the flame, and sparks drifting up (more when hot) */
function fireFx(x,y,h,s,hot){const t=performance.now()/1000,n=hot?7:3,by=y-h*CP3;flame(x,by,t,s);
 for(let k=0;k<n;k++){const ph=(t*.75+k/n+x*.013)%1;ctx.fillStyle='rgba(255,'+(150+(k*47)%100)+',60,'+(1-ph).toFixed(3)+')';ctx.fillRect(x+(((k*7)%11)-5)*s+Math.sin(ph*8+k)*3*s,by-4*s-ph*38*s,1.4,1.4)}}
Object.assign(T3M,{
 /* -- the workshop -- */
 hall:()=>hall3(0),hall2:()=>hall3(1),
 /* a hall's front (stands at y 201): a marble column and the beam it carries, rafters back to the roof, and a hanging lantern */
 hallf:()=>J3(box3(-80,57,-5,0,64,5,'#efe6d4'),box3(0,57,-5,80,64,5,'#efe6d4'),box3(-81,64,-6.5,0,66,6.5,'#f8f2e4'),box3(0,64,-6.5,81,66,6.5,'#f8f2e4'),
  box3(-79,0,-7,-65,3,7,'#ddd4c2'),lat3(-72,3,0,6.4,5.6,2,10,'#e8e0d0'),lat3(-72,5,0,5,4.4,47,10,'#f0e8d8'),lat3(-72,52,0,4.4,6.6,2.6,10,'#e8e0d0'),box3(-79,54.6,-7,-65,57,7,'#f8f2e4'),
  ...[-48,-16,16,48].map(x=>box3(x-1.3,58,-99,x+1.3,60.6,-5,'#7a5030')),
  box3(7.6,46,-.4,8.4,57,.4,'#2a2a30'),box3(4,37,-4,12,38.6,4,'#3a3a40'),box3(4.8,38.6,-3.2,11.2,46,3.2,'#f4cc68',1),
  ...[[4.2,-3.8],[10.6,-3.8],[4.2,2.6],[10.6,2.6]].map(([x,z])=>box3(x,38.4,z,x+1.2,46.2,z+1.2,'#2a2a30')),lat3(8,46,0,5.4,0,4,4,'#3a3a40',{a0:Math.PI/4})),
 hallend:()=>J3(box3(-4,0,-21,4,6,17,'#8e8476'),box3(-3,6,-20,3,56,16,'#e6d6b4'),box3(-3.4,6,12,3.4,57,16.4,'#6a4424'),box3(-3.4,53,-20,3.4,57,16,'#5a3a1e')),
 /* things inside the halls (behind where you walk) */
 dyev:c=>{c=typeof c==='string'?c:'#3a4ab0';return J3(lat3(0,0,0,9,10,11,12,'#6a4424'),lat3(0,2,0,9.4,9.4,1.2,12,'#3a3a40'),lat3(0,8,0,9.9,9.9,1.2,12,'#3a3a40'),lat3(0,10.6,0,9.2,9.2,.6,12,c),
  grp3({x:2,y:10,z:-2,rz:.5,rx:-.2},box3(-.6,0,-.6,.6,16,.6,'#8a6a44')),sph3(-4,11.3,3,2.2,shade(c,30),{sy:.3,n:6,m:3}))},
 dyevB:()=>T3M.dyev('#3a4ab0'),dyevR:()=>T3M.dyev('#b0302a'),
 wbask:()=>J3(lat3(0,0,0,6,7.6,8,10,'#a8844a'),lat3(0,3.6,0,7,7,1,10,'#8a6a3a'),sph3(0,8.4,0,7,'#f2eee4',{sy:.55,n:8,m:4}),sph3(-2,10.6,1.5,3.6,'#ffffff',{n:6,m:4}),sph3(3,10,-1,3,'#ece6d8',{n:6,m:4})),
 skein:()=>{const F=J3(box3(-17,0,-1.5,-14,27,1.5,'#5a3a1e'),box3(14,0,-1.5,17,27,1.5,'#5a3a1e'),box3(-18,0,-5,-13,2,5,'#5a3a1e'),box3(13,0,-5,18,2,5,'#5a3a1e'),box3(-18,25,-1.2,18,27.4,1.2,'#6a4424'));
  ['#c84a3a','#e8c040','#3a6ab0','#2ab05a','#f2eee4','#8a4ab0'].forEach((c,i)=>{const x=-11+i*4.4;F.push(...box3(x-1.7,11,-1,x+1.7,25,1,c),...box3(x-1.2,9,-.7,x+1.2,11,.7,shade(c,-18)))});return F},
 bolts:()=>{const F=J3(box3(-19,0,-7,-16,9,7,'#5a3a1e'),box3(16,0,-7,19,9,7,'#5a3a1e'),box3(-19,7,-7,19,9,7,'#6a4424'));
  [['#c84a3a',-3.6,12.2],['#3a6ab0',3.6,12.2],['#e8d8b0',0,18.2]].forEach(([c,z,y])=>F.push(...grp3({y,z,rz:Math.PI/2},lat3(0,-16,0,3.1,3.1,32,8,c),lat3(0,-16.2,0,1,1,32.4,6,'#d8c8a0'))));return F},
 tbl:()=>J3(box3(-22,12,-8,22,14.6,8,'#8a5e34'),...[[-20,-6],[17,-6],[-20,3],[17,3]].map(([x,z])=>box3(x,0,z,x+3,12,z+3,'#5a3a1e')),box3(-19,3,-6,19,4.4,6,'#7a5030'),
  box3(-16,14.6,-5,0,15.1,-1,'#b8b8c0'),box3(0,14.6,-4.6,5,16.6,-1.4,'#6a4424'),grp3({x:10,y:16.6,z:2,rz:Math.PI/2},lat3(0,-3,0,2,2,6,8,'#8a6038')),box3(9.4,14.6,4,10.6,15.8,7.6,'#6a4424'),
  box3(-10,14.6,3,-2,15.4,3.8,'#6a4424'),box3(-14,14.6,3.1,-10,15,3.7,'#b8b8c0'),box3(-11,14.6,5.4,-3,15.4,6.2,'#6a4424'),box3(-14,14.6,5.5,-11,15,6.1,'#b8b8c0')),
 staves:()=>{const F=J3(box3(-18,0,-3,-15,26,0,'#5a3a1e'),box3(15,0,-3,18,26,0,'#5a3a1e'),box3(-18,23,-3,18,25.4,0,'#6a4424'));
  for(let k=0;k<8;k++)F.push(...grp3({x:-13+k*3.7,y:0,z:5,rx:-.2},box3(-.7,0,-.7,.7,30,.7,k%3?'#c8a070':'#a87a48')));
  F.push(...grp3({x:0,y:2.2,z:9,rz:Math.PI/2},lat3(0,-12,0,2.2,2.2,24,6,'#c8a070')));return F},
 qbarrel:()=>{const F=T3M.barrel();for(let k=0;k<9;k++){const a=k*.7,r=k%3*1.6+1;F.push(...grp3({x:Math.cos(a)*r,z:Math.sin(a)*r,rz:k%2?.1:-.1},box3(-.4,12,-.4,.4,25,.4,'#c8a070'),box3(-.9,22,-.15,.9,26,.15,k%3?'#f0ece0':'#c83a2a')))}return F},
 jars:()=>J3(...[[-7,0,1.2,'#a85a32'],[5,-3,1,'#c87a48'],[1,6,.8,'#8a4a2a'],[11,5,.6,'#d8b080']].map(([x,z,s,c])=>J3(lat3(x,0,z,2.4*s,6*s,7*s,8,c),lat3(x,7*s,z,6*s,2.6*s,7*s,8,c),lat3(x,14*s,z,2.2*s,2.8*s,3*s,8,shade(c,-15))))),
 planter:()=>J3(lat3(0,0,0,5,6.6,9,10,'#a85a32'),lat3(0,9,0,6.8,6.8,1.2,10,'#8a4a2a'),sph3(0,15,0,7,'#3f7a2e',{n:8,m:5}),sph3(-3,19,2,4.6,'#4a8a34',{n:7,m:4}),sph3(3,18,-2,4.4,'#376a28',{n:7,m:4}),
  sph3(1,21.4,1,1.3,'#e070a0',{n:5,m:3}),sph3(-4,16.4,5,1.3,'#f0d040',{n:5,m:3})),
 /* the benches */
 spin:()=>{const F=[],a=(...L)=>{for(const q of L)F.push(...q)},cx=-3,cy=30;
  a(box3(-18,9,-5,12,13,4,'#7a5030'));for(const [x,z,r] of [[-16,-3,.15],[-16,2,.15],[10,-.5,-.15]])a(grp3({x,y:0,z,rz:r},box3(-1.2,0,-1.2,1.2,10,1.2,'#5a3a1e')));
  a(box3(cx-1.2,13,-3.8,cx+1.2,31,-2.6,'#6a4424'),box3(cx-1.2,13,2.6,cx+1.2,31,3.8,'#6a4424'));
  for(let i=0;i<16;i++){const t=i*Math.PI/8;a(grp3({x:cx+Math.cos(t)*13,y:cy+Math.sin(t)*13,rz:t},box3(-.9,-2.7,-1,.9,2.7,1,'#6a4424')))}
  for(let i=0;i<8;i++)a(grp3({x:cx,y:cy,rz:i*Math.PI/4},box3(-.35,0,-.35,.35,12.5,.35,'#8a6038')));a(grp3({x:cx,y:cy,rx:Math.PI/2},lat3(0,-2.4,0,1.8,1.8,4.8,8,'#4a2e1a')));
  a(box3(9,13,-1,11,25,1,'#6a4424'),grp3({x:10,y:27,rz:Math.PI/2},lat3(0,-4.5,0,1.8,1.8,9,6,'#e8e0c0')));         /* the flyer and its bobbin of thread */
  a(box3(15.4,0,-6.6,16.6,40,-5.4,'#7a5430'),sph3(16,38,-6,4.6,'#f4f0e6',{sy:1.4,n:7,m:5}));                        /* the distaff, with its wool */
  a(box3(-10,0,4,5,1.4,9,'#5a3a1e'),box3(-3.6,1.4,6,-2.4,17,7,'#4a2e1a'));                                          /* the treadle */
  a(lat3(-26,0,-12,1.4,1.4,9,6,'#5a3a1e'),lat3(-26,9,-12,5,5,2,10,'#8a5e34'),lat3(24,0,-17,5,6.2,6,10,'#a8844a'),sph3(24,6.6,-17,5.4,'#f2eee4',{sy:.6,n:7,m:4})); /* a stool, a basket of fleece */
  return F},
 loom:()=>J3(box3(-31,0,-3,-26,58,3,'#6a4424'),box3(26,0,-3,31,58,3,'#6a4424'),box3(-33,0,-12,-24,3,9,'#5a3a1e'),box3(24,0,-12,33,3,9,'#5a3a1e'),
  grp3({x:-28.5,y:3,z:-11,rx:.6},box3(-1,0,-1,1,16,1,'#5a3a1e')),grp3({x:28.5,y:3,z:-11,rx:.6},box3(-1,0,-1,1,16,1,'#5a3a1e')),
  grp3({y:55,rz:Math.PI/2},lat3(0,-31,0,2.8,2.8,62,8,'#8a5e34')),grp3({y:14,z:1,rz:Math.PI/2},lat3(0,-29,0,3.4,3.4,58,8,'#8a5e34')),grp3({y:14,z:1,rz:Math.PI/2},lat3(0,-23,0,4.6,4.6,46,10,'#c84a3a')),
  ...Array.from({length:13},(_,i)=>box3(-22.25+i*3.7,34,-.3,-21.75+i*3.7,53,.3,'#e8e0c8')),
  box3(-23,18,-.6,23,24,.6,'#c84a3a'),box3(-23,24,-.6,23,27,.6,'#e8d8b0'),box3(-23,27,-.6,23,32,.6,'#3a6ab0'),box3(-23,32,-.6,23,34.6,.6,'#e8d8b0'),
  box3(-27,37,-1.4,27,39,1.4,'#7a5030'),box3(-27,34.6,1.2,27,36,2.6,'#6a4424'),box3(-6,18.8,4,6,20.4,6.2,'#a8844a')),
 wbench:c=>{const w=typeof c==='string'?c:'#9a6a3e',F=[];for(let i=0;i<4;i++)F.push(...box3(-32,15,-11+i*5,32,18.5,-6+i*5,i%2?w:shade(w,-9)));
  for(const x of[-30,26])for(const z of[-10,4])F.push(...box3(x,0,z,x+4,15,z+4,'#5a3a1e'));F.push(...box3(-28,4,-9,28,5.4,7,'#7a5030'));return F},
 sew:()=>J3(T3M.wbench(),box3(-27,18.5,-9,-7,21,1,'#8a2a1e'),box3(-26,21,-8,-8,23,0,'#c84a3a'),box3(-25,23,-7,-10,24.4,-1,'#e8d8b0'),
  box3(-3,18.5,-6,22,19.1,7,'#e8e0c8'),sph3(18,20.6,-8.5,2.2,'#c83a8a',{n:7,m:4}),
  ...[['#3a6ab0',2],['#e8c040',6],['#2ab05a',10]].map(([c,x])=>J3(lat3(x,18.5,-9,1.4,1.4,.6,6,'#8a6038'),lat3(x,19.1,-9,1.1,1.1,2.6,6,c),lat3(x,21.7,-9,1.4,1.4,.6,6,'#8a6038'))),
  grp3({x:8,y:19.2,z:2,ry:.45},box3(-4.5,0,-.4,4.5,.5,.4,'#b8b8c0')),grp3({x:8,y:19.2,z:2,ry:-.45},box3(-4.5,0,-.4,4.5,.5,.4,'#a8a8b0')),box3(-30,18.5,5,-6,19.2,6.6,'#c8a060'),
  lat3(23,0,-21,4.4,4.4,1.4,8,'#5a3a1e'),box3(22.4,1.4,-21.6,23.6,14,-20.4,'#5a3a1e'),lat3(23,14,-21,3.4,5.2,10,8,'#3a7a6a'),lat3(23,24,-21,5.2,2,3.4,8,'#3a7a6a'),sph3(23,28.6,-21,1.6,'#5a3a1e',{n:6,m:4})),
 fletch:()=>{const F=J3(T3M.wbench()),b=(...L)=>{for(const q of L)F.push(...q)};
  for(let i=0;i<9;i++){const t=-.8+i*.2;b(grp3({x:-10+Math.sin(t)*18,y:19.4,z:9-Math.cos(t)*18,ry:-t},box3(-1.2,-.6,-.6,1.2,.6,.6,'#7a5430')))}b(box3(-22.9,18.5,-3.7,2.9,19.1,-3.3,'#f0ead8'));
  b(lat3(20,18.5,-6,3,3.8,7,8,'#a85a32'));for(let k=0;k<6;k++){const x=18.6+(k%3)*1.4,z=-7+(k>2?2:0);b(box3(x-.3,24,z-.3,x+.3,36,z+.3,'#c8a070'),box3(x-.15,32,z-1,x+.15,36,z+1,k%2?'#f0ece0':'#c83a2a'))}
  for(let k=0;k<4;k++)b(box3(-6,18.5,2.6+k*1.2,12,19.1,3.2+k*1.2,'#c8a070'),box3(12,18.5,2.5+k*1.2,14.4,19.3,3.3+k*1.2,'#8a8a92'));
  for(let k=0;k<3;k++)b(box3(-29+k*4,18.5,3+k,-26+k*4,18.9,4.6+k,k%2?'#c83a2a':'#f0ece0'));return F},
 gem:()=>J3(T3M.wbench('#4a3a52'),box3(-24,18.5,-8,24,19.3,7,'#2a2036'),lat3(-12,19.3,-1,7,5.5,3,8,'#6a6474'),lat3(-12,22.3,-1,0,3.4,4.5,6,'#ff4fa8',{e:1}),lat3(-12,26.8,-1,3.4,0,3.4,6,'#ff8ac8',{e:1}),
  box3(14,19,-8,16,34,-6,'#8a8a92'),box3(2,32,-8,16,34,-6,'#8a8a92'),grp3({x:2,y:31,z:-3,rx:.5},lat3(0,0,0,4.4,4.4,1,12,'#c8a040'),lat3(0,.2,0,3.4,3.4,1.1,12,'#c8e8f0')),
  ...['#c8c8c0','#4aa0ff','#ffb020'].map((c,i)=>lat3(8+i*6,19.3,3,2,0,4,5,c,{e:1})),box3(-28,18.5,2,-22,20.4,6,'#8a5a3a'),grp3({x:-25,y:21,z:4,rz:1.2},box3(-.7,-5,-.7,.7,5,.7,'#7a5430'),box3(-2,4,-1.4,2,7,1.4,'#8a8a92'))),
 jewel:()=>J3(T3M.wbench('#6a4430'),box3(-22,18.5,-8,12,19.4,4,'#3a2050'),...['#3a6ae8','#2ab05a','#e0283a','#e8f4ff','#b040e0'].map((c,i)=>sph3(-17+i*6,20.6,-2,1.3,c,{e:1,n:6,m:4})),
  box3(15,18.5,-7,20,21,-3,'#4a4a52'),box3(13,21,-6.4,22,22.4,-3.6,'#5a5a64'),lat3(-27,18.5,-6,1.5,1.5,6,6,'#f0ead8'),sph3(-27,25.8,-6,.9,'#ffd860',{e:1,sy:1.7,n:5,m:3}),
  box3(24,18.5,1,25.2,26,2.2,'#8a8a92'),grp3({x:24.6,y:28,z:2.4,rx:Math.PI/2},lat3(0,-.3,0,2.6,2.6,.6,10,'#c8e8f0')),
  box3(3,18.5,-9.6,4.2,26,-8.4,'#c8a040'),box3(-1,26,-9.4,8.2,26.6,-8.6,'#c8a040'),lat3(-1,23.6,-9,2,2,.5,8,'#c8a040'),lat3(8.2,23.6,-9,2,2,.5,8,'#c8a040'),
  ...[0,1,2].map(i=>J3(box3(-30,i*4.6,-26,-18,i*4.6+4.2,-16,'#5a3a2a'),box3(-24.6,i*4.6+1.6,-16,-23.4,i*4.6+2.6,-15.4,'#c8a040')))),
 wood:()=>J3(T3M.wbench(),...[0,1,2].map(k=>box3(-28,18.5+k*3.2,-9,6,21.5+k*3.2,-1,['#c89a60','#b88a50','#d8aa70'][k])),
  box3(26,10,-3,33,22,4,'#5a5a62'),box3(24,18,-2,26,21,3,'#4a4a52'),grp3({x:33,y:16,z:.5,rz:-Math.PI/2},lat3(0,0,0,.7,.7,6,6,'#8a8a92')),
  box3(9,18.5,1,24,19,5.5,'#b8b8c0'),box3(4,18.5,1.6,9,20.6,5,'#6a4424'),grp3({x:-12,y:20.6,z:5,rz:Math.PI/2},lat3(0,-3,0,2,2,6,8,'#8a6038')),
  ...[[-4,3],[0,6],[-8,7],[-20,4]].map(([x,z])=>sph3(x,19,z,1.4,'#f0dca8',{sy:.4,n:5,m:3})),
  lat3(-20,0,-22,6.4,6,10,10,'#6a4424'),lat3(-20,10,-22,6,6,.3,10,'#c8a070'),grp3({x:-20,y:10.3,z:-22,rz:-.6},box3(-.6,0,-.6,.6,13,.6,'#7a5230'),box3(.6,-2,-.3,4.6,2,.3,'#a8a8b0'))),
 potter:()=>J3(lat3(0,0,0,15,15,3.4,16,'#6a5a4a'),lat3(0,3.4,0,1.4,1.4,10,6,'#4a3a2a'),lat3(0,13.4,0,9,9,2,14,'#8a7a6a'),
  lat3(0,15.4,0,4.4,7,6,10,'#9a6a4a'),lat3(0,21.4,0,7,3.4,5,10,'#9a6a4a'),lat3(0,26.4,0,3.4,4.2,2,10,'#a87858'),
  box3(-10,9,-22,10,11.5,-15,'#8a5e34'),box3(-9,0,-21,-7,9,-16,'#5a3a1e'),box3(7,0,-21,9,9,-16,'#5a3a1e'),
  lat3(23,0,3,4,4.8,7,10,'#7a5030'),lat3(23,2.4,3,4.4,4.4,.8,10,'#3a3a40'),lat3(23,6.8,3,4.6,4.6,.5,10,'#4a7aa0'),
  box3(-31,0,-12,-16,1.6,4,'#7a5030'),lat3(-27,1.6,-7,2,3,4,8,'#b06a44'),lat3(-27,5.6,-7,3,1.6,3,8,'#b06a44'),lat3(-20,1.6,0,1.8,2.6,3,8,'#c07a50'),lat3(-20,4.6,0,2.6,2.6,1.6,8,'#c07a50'),
  sph3(20,2.2,-12,4,'#8a5a3a',{sy:.6,n:7,m:4})),
 /* the kiln: a beehive dome of brick courses on a stone footing, a stoking tunnel with an arched, glowing mouth, a vent, firewood and fired pots */
 kiln:()=>{const F=[],a=(...L)=>{for(const q of L)F.push(...q)},R=22,H=38,cz=-8,C=['#9a4a32','#8a4028','#a8543a'],r=y=>R*Math.sqrt(Math.max(0,1-((y-4)/H)**2));
  a(lat3(0,0,cz,R+3,R+2,4,14,'#7e7068'));for(let i=0;i<8;i++){const y0=4+i*H/8,y1=y0+H/8;a(lat3(0,y0,cz,r(y0),Math.max(3.6,r(y1)),H/8,14,C[i%3]))}
  a(lat3(0,4+H,cz,4,3.6,6,8,'#7a3a22'),lat3(0,10+H,cz,4.6,4.6,1.4,8,'#5a2a18'),box3(-10,0,cz+12,10,16,cz+24,'#8a4028'),box3(-11,16,cz+11,11,18.4,cz+25,'#6a2a18'));
  const z1=cz+24,ar=[7,0,7,8];for(let i=1;i<8;i++){const t=Math.PI*i/8;ar.push(7*Math.cos(t),8+7*Math.sin(t))}ar.push(-7,8,-7,0);
  a(ibB(ext3(ar,z1-.4,z1+.5,'#140a06'),4),ibB(ext3([5.6,0,5.6,4.6,-5.6,4.6,-5.6,0],z1-.2,z1+.7,'#ff7a20',1),6),ibB(box3(-4,.4,z1+.2,4,2.6,z1+.9,'#ffd060',1),7));
  for(const [x,y] of [[24,2.4],[28.6,2.4],[26.3,6.6]])a(grp3({x,y,z:-12,rx:Math.PI/2},lat3(0,-8,0,2.3,2.3,16,7,'#7a5634'),lat3(0,-8.1,0,1.9,1.9,16.2,7,'#c8a070')));
  a(lat3(-24,0,0,2.2,3.2,4,8,'#b06a44'),lat3(-24,4,0,3.2,1.8,3,8,'#b06a44'),lat3(-28,0,-6,1.8,2.6,3.4,8,'#c07a50'));return F},
 /* the obelisks: three steps, the shaft, a collar and its cap; glowing runes (gc) on all four faces. st: its stone */
 obelisk:()=>T3M.obl('#8ad4f8','#c8d8e6','#eef6fc','#dde8f0'),obl:(gc,st,cap,base)=>{gc=typeof gc==='string'?gc:'#aae6ff';st=typeof st==='string'?st:'#5a5a6a';cap=cap||'#7a7a8a';const bs=base||'#8e887c';
  const F=J3(box3(-24,0,-24,24,5,24,shade(bs,-10)),box3(-20,5,-20,20,9,20,bs),box3(-16,9,-16,16,12,16,shade(bs,18)),lat3(0,12,0,13,9.4,88,4,st,{a0:Math.PI/4}),
   lat3(0,100,0,10.2,10.2,2.4,4,shade(st,16),{a0:Math.PI/4}),lat3(0,102.4,0,9.6,0,16,4,cap,{a0:Math.PI/4}));
  const GL=[[[-.6,0,.6,6],[.6,3.6,3.4,4.6],[.6,1.4,3,2.4]],[[-3,0,-2,6],[2,0,3,6],[-2,2.6,2,3.6]],[[-.5,0,.5,6],[-3,4.4,-2,6],[2,4.4,3,6],[-2,3.8,2,4.6]],[[-3,2.5,3,3.5],[-.5,0,.5,6],[-2,5,2,6]],[[-.5,0,.5,6],[-3,5,3,6],[-3,0,-2,2]]];
  for(let f=0;f<4;f++)[20,36,52,68,84].forEach((y,i)=>{const d=(13-(y+3-12)*3.6/88)*.7071+.3;for(const [x0,y0,x1,y1] of GL[(i+f*2)%5])F.push(...ibB(grp3({ry:f*Math.PI/2},[{p:[[x0,y+y0,d],[x1,y+y0,d],[x1,y+y1,d],[x0,y+y1,d]],c:gc,e:1}]),30))});
  return F},
 /* -- the forge -- */
 /* the portico: a platform of slabs, a brick back wall, a tiled roof, marble columns joined by beams; the furnace, its flue and chimney; bellows, tools, a barrel and a bench */
 forge:()=>{const F=[],a=(...L)=>{for(const q of L)F.push(...q)};
  for(let i=0;i<6;i++)for(let j=0;j<4;j++)a(box3(-150+i*50,0,-50+j*31,-100+i*50,4,-19+j*31,['#d8ccb4','#d0c4aa','#dcd2bc','#cfc3a8'][(i*3+j*5)%4]));
  a(box3(-148,0,74,-49,2.2,80,'#b8ac94'),box3(-49,0,74,49,2.2,80,'#b4a890'),box3(49,0,74,148,2.2,80,'#b8ac94'));
  a(brk3(-140,140,-50,-38,4,74,'#a8543a',20,7),brk3(-140,-130,-38,-10,4,60,'#a8543a',28,7),brk3(130,140,-38,-10,4,60,'#a8543a',28,7));
  a(box3(-146,60,-56,-49,66,-6,'#f0e8d8'),box3(-49,60,-56,49,66,-6,'#ece4d2'),box3(49,60,-56,146,66,-6,'#f0e8d8'),troof3(-152,152,-62,0,66,26,'#b84a2a',16));
  for(const cx of[-126,124])a(box3(cx-9,4,39,cx+9,7,57,'#e8e0d0'),lat3(cx,7,48,6.6,6,52,12,'#f0e8d8'),lat3(cx,59,48,6,8.4,3,12,'#e8e0d0'),box3(cx-9.5,62,38.5,cx+9.5,65,57.5,'#f6f0e2'),
   box3(cx-1,36,54.6,cx+1,44,58.6,'#2a2a30'),lat3(cx,40,57.6,1.4,1.9,8,6,'#5a3a1e'));
  a(box3(-136,65,42,-45,71,54,'#f0e8d8'),box3(-45,65,42,45,71,54,'#ece4d2'),box3(45,65,42,136,71,54,'#f0e8d8'),box3(-137,71,40.6,0,73,55.4,'#f8f2e4'),box3(0,71,40.6,137,73,55.4,'#f8f2e4'),
   box3(-131,65,-6,-121,70,42,'#f0e8d8'),box3(119,65,-6,129,70,42,'#f0e8d8'));for(const x of[-86,-44,44,86])a(box3(x-1.6,66,-6,x+1.6,69,42,'#6a4424'));
  const R=34,H=46,cz=8,r=y=>R*Math.sqrt(Math.max(0,1-((y-8)/H)**2));
  a(lat3(0,4,cz,R+4,R+3,4,18,'#7e786c',{sz:.8}));for(let i=0;i<9;i++){const y0=8+i*H/9,y1=y0+H/9;a(lat3(0,y0,cz,r(y0),Math.max(4,r(y1)),H/9,18,['#8a3a22','#7a3220','#963f26'][i%3],{sz:.8}))}
  a(lat3(0,8+H,cz,4.6,4,4,8,'#6a2a18',{sz:.8}),box3(-20,4,24,20,34,42,'#8a3a22'),box3(-22,34,23,22,37.4,43.4,'#6a2a18'));
  const ar=[12,4,12,17];for(let i=1;i<10;i++){const t=Math.PI*i/10;ar.push(12*Math.cos(t),17+12*Math.sin(t))}ar.push(-12,17,-12,4);
  a(ibB(ext3(ar,41.4,42.5,'#140a06'),4),ibB(ext3([10,4,10,10,-10,10,-10,4],41.8,42.8,'#ff7a20',1),6),ibB(box3(-7,4.6,42.4,7,8,43,'#ffd060',1),7));
  for(let i=0;i<9;i++){const t=Math.PI*(i+.5)/9;a(ibB(grp3({x:13.6*Math.cos(t),y:17+13.6*Math.sin(t),z:42.4,rz:t},box3(-1.6,-2.3,-.5,1.6,2.3,.5,i%2?'#c8a070':'#b8905e')),5))}
  a(ibB(box3(-15.2,4,41.9,-12,17,42.9,'#c8a070'),5),ibB(box3(12,4,41.9,15.2,17,42.9,'#c8a070'),5));
  a(grp3({x:17.5,y:44,z:-17,ry:.96},box3(-30.5,0,-6,30.5,10,6,'#8a3a22')),brk3(26,44,-50,-34,40,112,'#9a4a32',18,7),box3(24,112,-52,46,116,-32,'#5a2a18'),box3(27,116,-49,43,116.8,-35,'#1e1410'));
  a(grp3({x:-58,y:4,z:16},ext3([-14,4,8,8,8,12,-14,16],-7,7,'#5a3a24'),box3(-15,3,-7.6,9,4.4,7.6,'#8a5e34'),ext3([-15,16,9,12,9,13.4,-15,17.6],-7.8,7.8,'#8a5e34'),
   grp3({x:8,y:10,rz:-Math.PI/2},lat3(0,0,0,2,1,16,6,'#3a3a40')),box3(-23,15,-1,-14,17,1,'#6a4424'),...[[-12,-6],[-12,4.4],[4,-6],[4,4.4]].map(([x,z])=>box3(x,-4,z,x+1.6,3,z+1.6,'#4a2e1a'))));
  a(box3(-124,30,-37.8,-76,33,-35.4,'#6a4424'));for(let i=0;i<5;i++){const x=-118+i*10;a(ibB(J3(box3(x-.5,31,-35.6,x+.5,33,-33.6,'#2a2a30'),i%2?J3(box3(x-.6,12,-35.2,x+.6,31,-34,'#5a3a1e'),box3(x-3,10,-35.6,x+3,14,-33.6,'#4a4a52')):
   J3(grp3({x,y:31,z:-34.6,rz:.08},box3(-.5,-18,-.4,.5,0,.4,'#2a2a30')),grp3({x,y:31,z:-34.6,rz:-.08},box3(-.5,-18,-.4,.5,0,.4,'#2a2a30')))),8))}
  a(lat3(72,4,26,7,7.6,13,10,'#7a4e2a'),lat3(72,6,26,7.5,7.5,1.2,10,'#3a3a40'),lat3(72,14,26,7.7,7.7,1.2,10,'#3a3a40'),lat3(72,16.6,26,7,7,.6,10,'#3a5a7a'));
  a(box3(84,18,-32,128,21,-14,'#7a5030'),...[[86,-30],[124,-30],[86,-18],[124,-18]].map(([x,z])=>box3(x,4,z,x+3,18,z+3,'#5a3a1e')),box3(90,21,-28,98,23,-24,'#a8a8b0'),box3(91,23,-27.4,97,24.6,-24.6,'#b8b8c0'),
   box3(102,21,-28,110,23,-24,'#c87a48'),grp3({x:116,y:21.4,z:-20,ry:.3},box3(-8,0,-.5,8,.8,.5,'#2a2a30')),box3(100,21,-20,108,22.4,-17,'#5a3a1e'),box3(106,21,-21,110,24,-16,'#4a4a52'));
  a(box3(28,4,36,40,10,46,'#3a3a40'),sph3(31,10.4,40,2.4,'#1e1e1e',{n:5,m:3}),sph3(36,10.6,42.4,2.2,'#2a2a2a',{n:5,m:3}),sph3(34,11.2,38.6,1.8,'#262626',{n:5,m:3}));
  return F},
 heap:()=>bin3('#262626','#3a3a3a'),ore:()=>bin3('#a85a40','#c87a58'),
 csack:()=>grp3({y:4},T3M.sack().map(f=>({p:f.p,c:f.c==='#c8b080'?'#6a5a46':'#4a3e30',e:f.e})),sph3(0,10.6,0,2.2,'#1a1a1a',{n:5,m:3}),sph3(1.6,10.4,1,1.6,'#262626',{n:5,m:3})),
 /* the anvil on a block of oak, a hammer on its face, tongs leaning, a slack tub of water */
 fanvil:()=>J3(lat3(0,0,9,10,9,12,10,'#6a4424'),lat3(0,12,9,9,9,.4,10,'#a07a4c'),
  grp3({y:12.4,z:9},box3(-8,0,-4,8,3,4,'#2a2a30'),box3(-5,3,-2.6,5,8,2.6,'#26262c'),box3(-12,8,-4,10,12.6,4,'#3a3a42'),box3(-12,12.6,-4,10,13.4,4,'#6a6a74'),
   grp3({x:10,y:10.5,rz:-Math.PI/2},lat3(0,0,0,2.6,0,10,6,'#3a3a42')),box3(-15,9,-3,-12,13,3,'#3a3a42'),grp3({x:-2,y:13.4,ry:.5},box3(-9,0,-.7,5,1.4,.7,'#6a4424'),box3(5,-.2,-2,9,3.2,2,'#5a5a62'))),
  grp3({x:-12,y:0,z:17,rz:.25},box3(-.4,0,-.4,.4,18,.4,'#2a2a30'),box3(.6,0,-.4,1.4,18,.4,'#2a2a30')),
  lat3(20,0,18,5.4,6,9,10,'#7a4e2a'),lat3(20,3,18,6,6,1,10,'#3a3a40'),lat3(20,8.6,18,5.6,5.6,.6,10,'#2e5a78')),
 trough:()=>J3(box3(-27,0,-13,27,3,13,'#5e5244'),box3(-27,3,-13,27,12,-9,'#6e6050'),box3(-27,3,9,27,12,13,'#6e6050'),box3(-27,3,-9,-23,12,9,'#6e6050'),box3(23,3,-9,27,12,9,'#6e6050'),
  box3(-28,12,-14,28,13.4,-8.6,'#7e7060'),box3(-28,12,8.6,28,13.4,14,'#7e7060'),box3(-28,12,-8.6,-22.6,13.4,8.6,'#7e7060'),box3(22.6,12,-8.6,28,13.4,8.6,'#7e7060'),
  box3(-23,3,-9,23,10.6,9,'#2e5a78'),grp3({x:6,y:13.4,z:-11,ry:.2},box3(-10,0,-.5,10,.8,.5,'#2a2a30'),box3(-10,0,.7,10,.8,1.5,'#2a2a30'))),
 /* a weapon rack (swords, axes, spears) and a stand of shields */
 rack:()=>{const F=J3(box3(-40,33,-1.6,40,36,1.6,'#6a4424'),box3(-38,6,2,38,8,5,'#6a4424'));
  for(const x of[-38,38])F.push(...grp3({x,y:0,z:-7,rx:.2},box3(-1.5,0,-1.5,1.5,36,1.5,'#5a3a1e')),...grp3({x,y:0,z:7,rx:-.2},box3(-1.5,0,-1.5,1.5,36,1.5,'#5a3a1e')));
  for(let k=0;k<6;k++){const x=-30+k*12,t=k%3;
   if(t===0)F.push(...grp3({x,y:7,z:3.4,rx:-.1},box3(-1,0,-.35,1,21,.35,'#c8ccd4'),box3(-3.2,21,-1,3.2,22.4,1,'#a88a30'),box3(-.7,22.4,-.7,.7,28,.7,'#5a3a1e'),sph3(0,28.8,0,1.2,'#a88a30',{n:6,m:4})));
   else if(t===1)F.push(...grp3({x,y:7,z:3.4,rx:-.1},box3(-.7,0,-.7,.7,30,.7,'#7a5230'),box3(.7,22,-.4,5.4,29,.4,'#a8a8b0'),box3(5,21.4,-.45,6,29.6,.45,'#d8d8e0')));
   else F.push(...grp3({x,y:7,z:3.4,rx:-.1},lat3(0,0,0,.6,.6,40,6,'#7a5a3a'),lat3(0,40,0,1.6,0,6,4,'#c8c8d0',{sz:.4})))}
  return F},
 shield:()=>J3(box3(-24,0,-5,24,3,5,'#5a3a1e'),box3(-24,3,-1.5,-21,26,1.5,'#5a3a1e'),box3(21,3,-1.5,24,26,1.5,'#5a3a1e'),box3(-24,24,-2,24,26.5,2,'#6a4424'),
  grp3({x:-10,y:4,z:2.4,rx:-.12},box3(-8,0,-.8,8,24,.8,'#b02820'),box3(-1.5,2,.8,1.5,22,1.3,'#e8c040'),box3(-6,11,.8,6,13,1.3,'#e8c040'),sph3(0,12,1.3,2.4,'#d8b030',{n:7,m:4})),
  grp3({x:11,y:14,z:2.6,rx:Math.PI/2-.15},lat3(0,-.4,0,9.8,9.8,1.2,14,'#8a8a92'),lat3(0,0,0,9,9,1.4,14,'#3a5ab0'),lat3(0,1.4,0,2.6,1.6,1.6,8,'#c8c8d0'))),
 /* Marcus's stall: a plank counter with stacks of bars, a back shelf of tools, a striped awning sloping to the front (as wide as the stall you bump into) */
 mstall:()=>{const F=[],a=(...L)=>{for(const q of L)F.push(...q)};
  for(let i=0;i<5;i++)a(box3(-60+i*24,0,-6,-36+i*24,15,8,i%2?'#6a4424':'#744c2a'));a(box3(-62,15,-8,0,17,9,'#8a5e34'),box3(0,15,-8,62,17,9,'#8a5e34'));
  ['#c08040','#8a8a92','#f0c828','#6070e0','#3aa060','#45d0e8'].forEach((c,i)=>{const x=-48+i*19;a(box3(x-6,17,-3.4,x+6,19.4,3.4,shade(c,-22)),box3(x-4.6,19.4,-2.6,x+4.6,21.6,2.6,c),box3(x-3,21.6,-1.8,x+3,23.4,1.8,shade(c,14)))});
  for(const x of[-61,58])a(box3(x,0,-17,x+3,56,-14,'#5a3a1e'),box3(x,0,13,x+3,48,16,'#5a3a1e'));a(box3(-58,26,-17,58,28,-12,'#6a4424'),box3(-58,38,-17,58,40,-12,'#6a4424'));
  for(let i=0;i<7;i++){const x=-50+i*16;a(i%2?J3(box3(x-.6,28,-15,x+.6,36,-14,'#6a4424'),box3(x-3,28,-15.4,x+3,30.4,-13.4,'#5a5a62')):J3(grp3({x,y:40,z:-14.6,rz:.1},box3(-.4,-11,-.4,.4,0,.4,'#2a2a30')),grp3({x,y:40,z:-14.6,rz:-.1},box3(-.4,-11,-.4,.4,0,.4,'#2a2a30'))))}
  for(let k=0;k<10;k++){const x0=-66+k*13.2,c=k%2?'#f0e8d8':'#a8281e';a(grp3({x:x0+6.6,y:52,z:-1,rx:.218},box3(-6.6,0,-17.4,6.6,1,17.4,c)),box3(x0,43.6,16.4,x0+13.2,48.4,17.2,k%2?'#e8e0d0':'#9a2018'))}
  return F},
 /* a grindstone over a little trough, a brazier of coals on an iron stand */
 fgrind:()=>J3(...[[-12,-6],[9,-6],[-12,3],[9,3]].map(([x,z])=>box3(x,0,z,x+3,14,z+3,'#5a3a1e')),box3(-13,12,-6,13,14,-3.6,'#6a4424'),box3(-13,12,3.6,13,14,6,'#6a4424'),
  box3(-8,0,-3.4,8,7,3.4,'#5a3a1e'),box3(-7,6.4,-2.6,7,7.2,2.6,'#3a6a8a'),grp3({y:16,rx:Math.PI/2},lat3(0,-2.4,0,10,10,4.8,16,'#8a8478')),grp3({y:16,rx:Math.PI/2},lat3(0,-3.4,0,2,2,6.8,6,'#4a4a52')),
  box3(-1,15,3.4,1,17,8,'#3a3a40'),box3(-1,8,7,1,17,9,'#3a3a40')),
 brazier:()=>J3(lat3(0,0,0,6.4,6,1.4,8,'#2a2a30'),lat3(0,1.4,0,1.4,1.1,20,6,'#2a2a30'),lat3(0,21,0,2.6,8,6,10,'#3a3a44'),lat3(0,27,0,8.6,8.6,1.2,10,'#4a4a54'),
  ...[[0,0],[3,1.6],[-3,.8],[.8,-3],[-1.8,-2.4]].map(([x,z],i)=>sph3(x,28.4,z,2.2,i%2?'#ff7a20':'#ffb040',{e:1,n:5,m:3})))});
let TOWN3=null;
function mkTown3(){const L=[],put=(k,x,y,o)=>L.push(Object.assign({k,x,y},o||{}));
 put('bh',400,490,{house:1,lh:62,ly:526});
 put('tower',360,26);put('tower',440,26);
 for(let x=20;x<=340;x+=40)L.push({k:'wall',x,y:14,mk:()=>wall3('stone','#6e6a60')});for(let x=460;x<=780;x+=40)L.push({k:'wall',x,y:14,mk:()=>wall3('stone','#6e6a60')});
 put('cart',114,380,{mk:()=>grp3({ry:Math.PI/2},T3M.cart())}); /* it2 (2026-12-09): Sid's cart turned 90 degrees anticlockwise */
 for(const [x,y] of [[67,182],[83,190],[43,536]])put('barrel',x,y);for(const [x,y] of [[240,180],[264,502]])put('crate',x,y);put('crates',738,180);put('sack',268,480);put('sack',278,490);
 for(const [x,y] of [[336,398],[466,398],[348,242]])put('bench',x,y);
 for(const [x,y] of TLAMP)put('lamp',x,y+2,{sh:5});
 for(const [x,y] of [[40,172],[262,176],[536,176],[762,176],[30,412],[22,470],[520,446],[480,540],[180,540],[766,524],[600,290]])put('bush',x,y+4,{sh:9});
 put('sign',298,130,{lab:'^ DUNGEON',lh:20});put('sign',31,256,{lab:'< BANK',lab2:'TOWN >',lh:26});put('sign',578,318,{lab:'LAKE >',lab2:'< TOWN',lh:26});
 put('fount',400,322);
 return L}
/* it2: the signposts that were painted on the ground, standing up in 3D */
const SG3={0:[{x:470,y:-200,lab:'^ DUNGEON',lab2:'CAPT. GARRICK'}] /* it2 (2026-12-16): out of the north gate, where the paved road to the keep begins */,1:[{x:266,y:182,lab:'^ WOODS'},{x:668,y:550,lab:'PLAINS >',lab2:'v SAVANNA',lab3:'< LAKE'}],16:[],17:[{x:348,y:282,lab:'SAVANNA ^',lab2:'PORT v'}],
 6:[{x:332,y:144,lab:'^ SAVANNA'}],2:[{x:254,y:532,lab:'v LAKE'}],3:[],4:[{x:694,y:72,lab:'^ LAKE'},{x:326,y:496,lab:'v PORT'}]};
for(const z in SG3)SG3[z].forEach(q=>{q.k=q.lab3?'sign3':'sign';q.lh=q.lab3?32:q.lab2?26:20}); /* it2: one signpost at the fork east of the lake */
const BWIN={bh:[63,36],elfh:[36,28]};
const ELTH=64,ELBR=[[0,2],[2,1],[1,4],[4,3],[3,0],[1,5]];
/* each tree house its own (it2, 2026-12-11): deck height h, deck radius r and sides n, size k, roof and canopy colours, hut turn; house 2 (north) is the chieftain's */
const ELV=[{h:60,r:44,n:14,k:1,roof:'#3a8a7a',wall:'#ece6d4',cn:['#7a2cff','#9e4cff','#5a1ee0'],ry:0},
 {h:72,r:42,n:6,k:1,roof:'#2a6a8a',wall:'#e4eaf0',cn:['#2a8ae8','#4ab0ff','#1a6ac8'],ry:.35},
 {h:92,r:64,n:16,k:1.4,roof:'#c8a030',wall:'#f4eedc',cn:['#7a2cff','#c8a030','#9e4cff'],ry:0,chief:1},
 {h:54,r:40,n:8,k:.9,roof:'#4a7a3a',wall:'#e8e2cc',cn:['#d4dcea','#e8eef8','#b8c4d8'],ry:-.3,low:1},
 {h:66,r:44,n:12,k:1,roof:'#3a6a4a',wall:'#efe4dc',cn:['#c040a0','#e070c0','#9a2a8a'],ry:.6},
 {h:70,r:46,n:10,k:1.05,roof:'#7a4a8a',wall:'#f2ead8',cn:['#5aa860','#8ac860','#d0608a'],ry:-.4}]; /* 5: Veylin the apothecary's (pharmacology, 2026-12-13) */
const elDk=i=>[ELV[i].h,ELV[i].r]; /* a bridge meets each deck at its height and edge */
function elft3(i){const V=ELV[i],H=V.h,k=V.k,R_=V.r,gold='#c8a840',F=[].concat(lat3(0,0,0,17*k,11*k,H+50*k,9,'#6a5038'),lat3(0,0,0,26*k,17*k,8,9,'#5a4230'),
  ...[0,1,2,3,4].map(j=>{const a=j*1.26+i;return grp3({x:Math.cos(a)*18*k,z:Math.sin(a)*18*k,ry:-a,rz:-.9},lat3(0,0,0,5*k,2*k,16*k,5,'#5a4230'))}),
  lat3(0,H-3,0,R_,R_,4,V.n,'#8a6a40',{a0:V.ry}),lat3(0,H-6,0,R_-6,20*k,3,V.n,'#6a5030',{a0:V.ry}));
 for(let j=0;j<V.n;j++){const a=V.ry+j*2*Math.PI/V.n,x=Math.cos(a)*(R_-2),z=Math.sin(a)*(R_-2);F.push(...box3(x-1,H,z-1,x+1,H+11,z+1,gold))}
 for(let j=0;j<4*V.n;j++){const a=V.ry+j*Math.PI/(2*V.n),x=Math.cos(a)*(R_-2),z=Math.sin(a)*(R_-2);F.push(...box3(x-1.6,H+10,z-1.6,x+1.6,H+12,z+1.6,gold))}
 {const st=Math.round(H/4.6);for(let j=0;j<st;j++){const a=j*.62+.4+i,y=j*(H-4)/st,x=Math.cos(a)*21*k,z=Math.sin(a)*21*k;F.push(...box3(x-5,y,z-5,x+5,y+2,z+5,'#9a7848'))}} /* the stair */
 const hut=o=>bld3(110,64,{wall:V.wall,beam:gold,roof:V.roof,door:'#3a6a3a',...o});
 if(V.chief){F.push(...grp3({y:H+1,k:.9},hut({})),...grp3({y:H+1+40*.9,k:.55},hut({})));
  F.push(...box3(-1,H+1,-R_+6,1,H+60,-R_+8,gold),...box3(1,H+44,-R_+6.5,18,H+58,-R_+7.5,'#2a6a3a'),...box3(4,H+48,-R_+6.2,14,H+54,-R_+7.8,'#e8c040'), /* the chieftain's banner */
   ...box3(R_-10,H+1,-1,R_-8,H+60,1,gold),...box3(R_-8,H+44,-.5,R_+8,H+58,.5,'#2a6a3a'))}
 else F.push(...grp3({y:H+1,ry:V.ry,k:.58},hut({})));
 if(V.low){const L=H*.45;F.push(...grp3({x:-24,z:14},[].concat(lat3(0,L-2,0,18,18,3,8,'#8a6a40'),...[0,1,2,3,4,5,6,7].map(j=>{const a=j*Math.PI/4;return box3(Math.cos(a)*16-1,L,Math.sin(a)*16-1,Math.cos(a)*16+1,L+9,Math.sin(a)*16+1,gold)}),sph3(0,L+14,0,3,'#c8ffb0',{e:1,n:6,m:4}))))} /* a little balcony lower down */
 const C=V.cn,ch=H+60*k;F.push(...sph3(0,ch+10*k,0,40*k,C[0],{sy:.55,n:10,m:6}),...sph3(-26*k,ch,12*k,22*k,C[1],{sy:.6,n:8,m:5}),...sph3(26*k,ch+2,-10*k,24*k,C[2],{sy:.6,n:8,m:5}));
 for(const [x,y,z] of [[-20,-4,20],[22,-2,16],[0,4,-30],[-30,6,-8]])F.push(...sph3(x*k,ch+y,z*k,1.8,'#ffffff',{e:1,n:5,m:3}));
 for(const [x,z] of [[-.7,.7],[.7,.7]])F.push(...sph3(x*R_,H+22,z*R_,3,'#c8ffb0',{e:1,n:6,m:4}));
 return F} /* the tree houses' deck height, and which decks the rope bridges join (it2, 2026-12-11) */
function bridge3(dx,dz,h0,r0,h1,r1){const L=Math.sqrt(dx*dx+dz*dz),ux=dx/L,uz=dz/L,vx=-uz,vz=ux,n=Math.round((L-r0-r1)/4),F=[];
 for(let i=0;i<=n;i++){const t=i/n,d=-L/2+r0+t*(L-r0-r1),y=h0-1+(h1-h0)*t-14*4*t*(1-t),cx=ux*d,cz=uz*d;
  for(let j=-2;j<=2;j++){const x=cx+vx*j*3,z=cz+vz*j*3;F.push(...box3(x-2.4,y-1,z-2.4,x+2.4,y+.6,z+2.4,i%3?'#9a7848':'#8a6838'))} /* planks */
  for(const sd of [-1,1]){const x=cx+vx*sd*9,z=cz+vz*sd*9;F.push(...box3(x-.7,y+9,z-.7,x+.7,y+10.4,z+.7,'#d8c088'));if(i%4===0)F.push(...box3(x-.5,y,z-.5,x+.5,y+9,z+.5,'#c8b078'))}} /* rope rails and their ties */
 return F} /* bld3 buildings: their two front windows (x either side, y in front) */
/* sign text sits on the board, centred, sized with the zoom (it2, 2026-12-08). The board turns to face the camera, so the text is flat to the screen.
   sign: board 15-27 high (centre 21); sign3: 6-33 (centre 19.5). Returns false for anything that isn't a signpost */
function signText(q,x,y){if(q.k!=='sign'&&q.k!=='sign3')return false;if(q.k==='sign'&&q.lab2){q.k='sign3';return true} /* two lines need the tall board: from the next frame */const L=[q.lab,q.lab2,q.lab3].filter(Boolean);if(!L.length)return true;
 const big=q.k==='sign3',n=L.length,w=Math.max(...L.map(t=>t.length)),fs=Math.max(7,Math.min((big?Math.min(8.4,24/(n*1.15)):8.4)*ZM*CP3,40*ZM/(.62*w))),gap=fs*1.15, /* as big as the board allows */c=y-(big?19.5:21)*ZM*CP3+fs*.35;U1(x,y);
 L.forEach((t,i)=>tx(t,x,c+(i-(L.length-1)/2)*gap,'#f8e0a0',fs,'center'));return true}
let KPAVE=null,KCAS=null;
function castle3(){if(KCAS)return KCAS;const L=KCAS=[],st='#6e6c74',st2='#7e7c86',H_=()=>{const F=box3(-20,0,-8,20,40,8,st);for(const x of[-20,-8,4])F.push(...box3(x,40,-8,x+8,48,8,st2));return F};
 for(let x=CKW[0]+20;x<CKW[2];x+=40){L.push({k:'cwallh',x,y:CKW[1],mk:H_});if(x+20<=CKG[0]||x-20>=CKG[1])L.push({k:'cwallh',x,y:CKW[3],mk:H_})}
 for(let y=CKW[1]+20;y<CKW[3];y+=40)for(const x of[CKW[0],CKW[2]])L.push({k:'cwallv',x,y,mk:()=>grp3({ry:Math.PI/2},H_())});
 for(const [x,y] of CKT)L.push({k:'ctower',x,y,sh:30,mk:()=>grp3({k:1.6},T3M.tower())});
 L.push({k:'cgate',x:(CKG[0]+CKG[1])/2,y:CKW[3],mk:()=>[].concat(box3(-60,56,-10,60,70,10,st),box3(-60,70,-10,60,76,10,st2)),lab:'DAWNWATCH KEEP',lh:96,ly:CKW[3]});
 L.push({k:'ckeep',x:CKK[0],y:CKK[1],sh:0,mk:()=>grp3({k:1.5},T3M.keep())});
 for(const [x,y] of [[CKG[0]-40,CKW[3]-40],[CKG[1]+40,CKW[3]-40],[CKK[0]-150,CKK[1]+100],[CKK[0]+150,CKK[1]+100]])L.push({k:'lamp',x,y,sh:6});
 for(const [x,y] of [[300,260],[322,262],[800,640],[780,650]])L.push({k:'barrel',x,y,sh:8});for(const [x,y] of [[790,260],[812,268]])L.push({k:'crates',x,y,sh:10});
 return L}
function stand3(z,L){const o=WO[z];for(const q0 of L){const q=mapQ(z,q0);if(!q)continue;const {x,y}=q,mk_=q.mk||T3M[q.k];if(MAPED)MAPH.push({z,q:q0,x,y,key:q.mkey||mapK(z,q0),ai:q.ai});UP3.push({wx:o[0]+x,wy:o[1]+y,f:()=>{OX3=o[0];OY3=o[1];if(MAPED)mapRing(z,q.mkey||mapK(z,q0),x,y);if(q.k==='lamp')litW(x,y,40,90,'255,200,110');else if(BWIN[q.k]){const [a,b]=BWIN[q.k];litW(x-a,y+b,26,70,'255,190,90');litW(x+a,y+b,26,70,'255,190,90')}U3(x,y);if(q.sh)sh3(x,y,q.sh);m3('t3:'+q.k,mk_,x,y,CAMYAW+(q.r||0)*Math.PI/2,8,false,{st:1});
 if(signText(q,x,y)){}
 else if(q.lab){U1(x,q.ly||y);tx(q.lab,x,(q.ly||y)-q.lh*ZM,'#f8e0a0',q.lh>30&&!q.lab3?13:10,'center');if(q.lab2)tx(q.lab2,x,(q.ly||y)-q.lh*ZM+12,'#f8e0a0',10,'center');if(q.lab3)tx(q.lab3,x,(q.ly||y)-q.lh*ZM+24,'#f8e0a0',10,'center')}if(q.fx){U3(x,y);q.fx(x,y)}}})}}
const boat3=(L,sc)=>{const h=L/2,w=L*.1;return [].concat(ext3([-h,7,h+6,7,h-8,-2,-h+6,-2],-w,w,'#6a4226'),box3(-h+2,6,-w+1.5,h+2,7.4,w-1.5,'#8a5a32'),box3(-h,6.6,-w-.4,h+5,8.4,-w+1,'#4a3018'),box3(-h,6.6,w-1,h+5,8.4,w+.4,'#4a3018'),
 lat3(0,7,0,1.2,.9,L*.62,6,'#4a3018'),ext3([3,L*.6,3,15,L*.34,15],-.3,.3,sc),box3(-h+4,7.4,-3,-h+12,11,3,'#7a5230'))};
/* it2: the port in 3D: the dock and piers stand on posts over the water, with crates, barrels, a coil of rope and a net */
const PORT3=[[90,130,'crate'],[110,130,'crate'],[98,116,'crate'],[690,140,'crate'],[620,360,'crate'],[640,360,'crate'],[700,170,'barrel'],[716,176,'barrel'],[90,360,'barrel'],[106,366,'barrel']];
const rope3=()=>{const F=[];for(let i=0;i<3;i++)F.push(...grp3({y:i*1.6},sph3(0,.8,0,9-i*1.2,'#d8c8a0',{sy:.12,n:12,m:3})));F.push(...sph3(0,4.4,0,2.4,'#6a5a3a',{sy:.3,n:8,m:3}));return F};
function dock3(){const o=WO[6],R=[[PDOCK[0],PDOCK[1],PDOCK[2],PDOCK[3]]].concat(PIERS.map(r=>[r[0],r[1],r[2],r[3]+12])),D=10,dh=D*ZM*CP3,P_=(x,y)=>w2s(o[0]+x,o[1]+y);
 ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);
 const face=(x0,y0,x1,y1,nx,ny)=>{const a=P_(x0,y0),b=P_(x1,y1),m=P_((x0+x1)/2+nx,(y0+y1)/2+ny),c=P_((x0+x1)/2,(y0+y1)/2);if(m[1]-c[1]<=0)return;
  ctx.fillStyle='#4a3018';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(b[0],b[1]+dh);ctx.lineTo(a[0],a[1]+dh);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#2a1a0c';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a[0],a[1]+dh*.45);ctx.lineTo(b[0],b[1]+dh*.45);ctx.stroke()};
 const [dx,dy,dw,dhh]=PDOCK,gaps=[[dx,dx+dw]];for(const r of PIERS){const g=gaps.pop();gaps.push([g[0],r[0]],[r[0]+r[2],g[1]])}
 for(const [a,b] of gaps)if(b>a)face(a,dy+dhh,b,dy+dhh,0,1);face(dx,dy,dx,dy+dhh,-1,0);face(dx+dw,dy,dx+dw,dy+dhh,1,0);
 for(const r of PIERS){const [x,y,w,h]=[r[0],r[1],r[2],r[3]+12];face(x,y+h,x+w,y+h,0,1);face(x,dy+dhh,x,y+h,-1,0);face(x+w,dy+dhh,x+w,y+h,1,0)}
 ctx.restore()}
function port3(t){const o=WO[6];dock3();
 const posts=[];for(const r of PIERS){const [x,y,w,h]=[r[0],r[1],r[2],r[3]+12];for(let yy=y+20;yy<=y+h;yy+=40){posts.push([x-2,yy],[x+w+2,yy])}}for(let xx=PDOCK[0];xx<=PDOCK[0]+PDOCK[2];xx+=60)posts.push([xx,PDOCK[1]+PDOCK[3]]);
 stand3(6,posts.map(([x,y])=>({k:'post',x,y,mk:()=>[].concat(lat3(0,-10,0,2.6,2.6,18,6,'#4a3018'),sph3(0,8,0,2.8,'#5a3a1e',{sy:.4,n:6,m:3}))})));
 stand3(6,PORT3.map(([x,y,k])=>({k,x:x+(k==='crate'?9:7),y:y+16,sh:9})).concat([{k:'rope',x:560,y:146,mk:rope3}]));
 ctx.strokeStyle='rgba(40,30,20,.6)';ctx.lineWidth=1;for(let k=0;k<6;k++){ctx.beginPath();ctx.moveTo(200+k*6,370);ctx.lineTo(200+k*6,400);ctx.moveTo(200,370+k*6);ctx.lineTo(230,370+k*6);ctx.stroke()}
for(const [bx,by,L,sc] of BOATS){const y=by+14,b=Math.sin(t*1.2+bx)*2;UP3.push({wx:o[0]+bx,wy:o[1]+y,f:()=>{OX3=o[0];OY3=o[1];U3(bx,y);m3('boat'+L+sc,()=>boat3(L,sc),bx,y,CAMYAW,8,false,{st:1,dy:b})}})}}
let FORGE3=null;
/* the forge (it2, 2026-12-09): the furnace's fire and sparks (bigger while you smelt), its chimney's smoke, torches on the columns, braziers by the road in;
   coal and ore in bins and sacks of coal up on the platform; a grindstone, an ore cart, wood, crates and barrels round the edges, out of the way */
function forge3(t){if(!FORGE3){const hot=()=>!!(SMP&&SMP.k==='f'&&P&&P.zn===14);FORGE3=[{k:'forge',x:206,y:170,lab:'FABRICA',lh:96,ly:130},
  {k:'none',x:206,y:213,mk:()=>[],fx:(x,y)=>{const h=hot();fireFx(x,y,9,h?1.9:1.5,h);litW(x,y,12,h?230:170,'255,140,60')}},
  {k:'none',x:241,y:174,mk:()=>[],fx:()=>smoke3(241,128,117,1.1)},
  ...[80,330].map(x=>({k:'none',x,y:229,mk:()=>[],fx:(x,y)=>{fireFx(x,y,50,.55,false);litW(x,y,50,90,'255,180,90')}})),
  {k:'heap',x:120,y:228},{k:'ore',x:292,y:228},{k:'csack',x:152,y:236},{k:'csack',x:165,y:241},
  {k:'fanvil',x:480,y:304,sh:22},{k:'trough',x:549,y:327},{k:'rack',x:470,y:238},{k:'shield',x:540,y:236},{k:'mstall',x:668,y:212},{k:'fgrind',x:590,y:252,sh:10},
  {k:'sign',x:486,y:44,lab:'QUARRY ^',lab2:'FORGE v',lh:26},...[[770,300],[760,340],[776,372]].map(([x,y])=>({k:'amph',x,y:y+14,sh:8})),
  ...[[40,330],[44,450],[760,470],[640,520],[150,520]].map(([x,y])=>({k:'cyp',x,y:y+28,sh:9})),
  ...[358,442].map(x=>({k:'brazier',x,y:136,sh:6,fx:(x,y)=>{fireFx(x,y,30,.75,false);litW(x,y,32,110,'255,170,80')}})),
  {k:'cart2',x:492,y:110,sh:14},{k:'logs',x:566,y:92,sh:12},{k:'crates',x:744,y:150,sh:9},{k:'barrel',x:770,y:170,sh:7},{k:'barrel',x:756,y:186,sh:7},{k:'logs',x:26,y:168,r:1,sh:12},{k:'crate',x:26,y:228,sh:9}]}
 stand3(14,FORGE3)}
let WORK3=null;
/* the air obelisk's wind (it2, 2026-12-09): pale wisps swirling round the stone, and a few motes carried up (livelier while you make runes there) */
function windFx(x,y,on){const t=performance.now()/1000,n=on?6:4;ctx.lineCap='round';
 for(let k=0;k<n;k++){const h=18+k*(84/n)+Math.sin(t*.9+k)*4,a0=t*(1.3+k*.17)+k*2.1,r=17+5*Math.sin(t*.7+k*1.3)+(k%2)*3,cy=y-h*CP3;
  ctx.strokeStyle='rgba(236,248,255,'+(on?.7:.5)+')';ctx.lineWidth=k%2?1.1:1.6;ctx.beginPath();ctx.ellipse(x,cy,r,r*SP3,0,a0,a0+1.5+.4*Math.sin(t+k));ctx.stroke();
  ctx.strokeStyle='rgba(170,220,250,.35)';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x,cy-3,r+4,(r+4)*SP3,0,a0+2.6,a0+3.5);ctx.stroke()}
 for(let j=0;j<(on?6:3);j++){const p=(t*.4+j/(on?6:3))%1,a=p*9+j*2;ctx.fillStyle='rgba(230,246,255,'+(1-p).toFixed(3)+')';ctx.fillRect(x+Math.cos(a)*(10+p*10),y-(16+p*96)*CP3+Math.sin(a)*4,1.6,1.6)}
 ctx.lineCap='butt'}
/* the workshop (it2, 2026-12-09): each hall is its back (wall, shelves, roof) and its front (column, beam, rafters, lantern), with things in between
   that you can't walk to; the benches restyled; lamps and planters in the yard where nobody walks */
function work3(t){if(!WORK3){const L=WORK3=[];
  for(let i=0;i<5;i++){const x=80+i*160;L.push({k:i%2?'hall2':'hall',x,y:84},{k:'hallf',x,y:201,lab:i===2?'WORKSHOP':0,lh:70,ly:200,fx:(x,y)=>litW(x+8,y,42,80,'255,200,110')})}
  L.push({k:'hallend',x:3,y:90},{k:'hallend',x:797,y:90},{k:'sign',x:22,y:372,lab:'< FORGE',lh:20});
  for(const k in WST){const q=WST[k];if(q.z)continue;L.push({k:T3M[k]?k:'wbench',x:q.x,y:q.y,lab:k==='obelisk'?'AIR OBELISK':q.n.toUpperCase(),lh:k==='obelisk'?128:k==='loom'?64:k==='kiln'?50:40,ly:q.y,
   fx:k==='kiln'?(x,y)=>{U3(x,y+17);fireFx(x,y+17,5,.7,false);litW(x,y+17,8,110,'255,140,60');smoke3(x,y-8,52,.7)}:k==='jewel'?(x,y)=>litW(x-27,y-6,26,50,'255,210,120'):
    k==='obelisk'?(x,y)=>{litW(x,y,60,100,'190,230,255');windFx(x,y,!!(CRP&&CRR[CRP.r]&&CRR[CRP.r].st==='obelisk'))}:0})}
  for(const [k,x,y] of [['dyevB',30,102],['wbask',62,106],['skein',118,98],['bolts',196,102],['dyevR',246,102],['wbask',284,106],['barrel',338,100],['tbl',386,108],['crates',444,100],
   ['staves',514,98],['qbarrel',560,104],['tbl',608,108],['jars',672,102],['crate',714,100],['jars',752,104]])L.push({k,x,y,sh:k==='tbl'?0:7});
  L.push({k:'lamp',x:34,y:362,sh:5},{k:'lamp',x:520,y:432,sh:5},{k:'lamp',x:772,y:252,sh:5},{k:'planter',x:16,y:226,sh:7},{k:'planter',x:784,y:226,sh:7})}
 stand3(15,WORK3)}
let QUARRY3=null;
/* it2: the quarry's mine mouth in 3D: a rocky face, a timber frame round a dark opening, rails running out (front = +z) */
const mine3=()=>{const F=[].concat(sph3(0,0,-34,40,'#3e3a35',{sy:1.1,n:9,m:6}),sph3(-30,0,-26,26,'#4a4640',{sy:1.3,n:8,m:5}),sph3(30,0,-28,28,'#45413b',{sy:1.2,n:8,m:5}),
 box3(-26,0,-14,26,44,0,'#5a544c'),box3(-15,0,.2,15,32,1.2,'#120c08'),box3(-20,0,0,-15,36,5,'#5a3a1e'),box3(15,0,0,20,36,5,'#5a3a1e'),box3(-24,34,-1,24,41,6,'#6a4426'),box3(-24,40.5,-1,24,41.5,6,'#8a5e34'),
 box3(-9,0,1,-7,1.2,44,'#8a8a90'),box3(7,0,1,9,1.2,44,'#8a8a90'));for(let z=6;z<44;z+=8)F.push(...box3(-12,0,z,12,.8,z+3,'#5a3a1e'));return F};
function quarry3(){if(!QUARRY3)QUARRY3=[{k:'cart2',x:640,y:310},{k:'mine9',x:MINEX+10,y:MINEY-6,mk:()=>grp3({ry:Math.PI/2},[].concat(mine3(),sph3(0,0,-62,66,'#55504a',{sy:.95,n:10,m:6}),sph3(-46,0,-48,44,'#4e4a44',{sy:1.1,n:9,m:5}),sph3(48,0,-50,46,'#5a554e',{sy:1,n:9,m:5}),sph3(-10,52,-70,30,'#4a6a34',{sy:.4,n:8,m:4}))),lab:'MINE',lh:62},{k:'block',x:271,y:338},{k:'logs',x:252,y:358},{k:'sign',x:486,y:44,lab:'BANK ^',lab2:'QUARRY v',lh:26},
  ...[[720,260,14],[760,420,18],[540,470,12],[330,500,16],[620,520,10],[470,420,9]].map(([x,y,s])=>({k:'rock',x,y:y+4,mk:()=>grp3({k:s/12},T3M.rock()),sz:s}))];
 stand3(9,QUARRY3.map(q=>q.sz?Object.assign({},q,{k:'rock'+q.sz}):q))}
/* the Dark Oak Forest in 3D (it2): the old shaft's rocky mouth, the ruined keep, its worn outer wall, rubble, fallen logs and signposts */
const shaft3=open=>{const F=[].concat(sph3(0,0,-50,50,'#3a3834',{sy:1.05,n:9,m:6}),sph3(-36,0,-40,30,'#4e4c46',{sy:1.2,n:8,m:5}),sph3(36,0,-46,32,'#45433e',{sy:1.3,n:8,m:5}),
  sph3(-14,40,-30,9,'#2a4a24',{sy:.4,n:6,m:4}),sph3(22,30,-24,7,'#335a2c',{sy:.4,n:6,m:4}),
  box3(-24,0,-10,24,44,4,'#0e0a08'),box3(-30,0,-8,-22,48,6,'#5a3a1e'),box3(22,0,-8,30,48,6,'#5a3a1e'),box3(-32,46,-9,32,54,7,'#6a4626'));
 if(!open)for(const [y,a] of [[34,.12],[22,-.08],[10,.1]])F.push(...grp3({y,z:4.5,rz:a},box3(-30,-4,0,30,4,1.6,'#7a5a34')));return F};
const keepR3=()=>{const S='#5e5e62',D='#4e4e52',L='#6e6e72',F=[];const wall=(x0,z0,x1,z1,h)=>F.push(...box3(x0,0,z0,x1,h,z1,S),...box3(x0-.5,h,z0-.5,x1+.5,h+3,z1+.5,L));
 F.push(...box3(-134,0,-208,146,.6,0,'#3a3a3e'));wall(-134,-208,146,-198,52);wall(-134,-198,-124,-10,40);wall(136,-198,146,-10,30);wall(-134,-10,-26,0,48);wall(26,-10,146,0,48);
 F.push(...box3(-26,40,-10,26,56,0,S),...box3(-27,56,-10.5,27,59,.5,L));
 for(let k=0;k<14;k++){const x=-134+k*20;if(x>-40&&x<30)continue;F.push(...box3(x,51,-10,x+12,51+[10,6,2][k%3],0,D))}
 F.push(...lat3(-117,0,-12,28,28,84,8,S),...lat3(-117,84,-12,30,30,4,8,L),...lat3(129,0,-14,26,26,64,8,S),...lat3(129,64,-14,28,28,4,8,L));
 for(let k=-22;k<=22;k+=8)F.push(...box3(k-1,28,-6,k+1,40,-4,'#5a4630'));F.push(...box3(-24,27,-6,24,29,-4,'#5a4630'));
 for(const [x,y,w,h] of [[-100,8,14,24],[60,18,10,20],[100,4,12,30],[-64,22,16,14],[-118,40,8,30]])F.push(...box3(x,y,.1,x+w,y+h,.9,'#2a4a24'));
 for(const [x,z,r] of [[160,-4,6],[176,6,5],[190,-10,7],[204,4,5],[170,14,4]])F.push(...sph3(x,0,z,r,'#5a5a5e',{sy:.7,n:6,m:4}));return F};
const dwall3=(c,w,d)=>{const h=c?14:30,F=[].concat(box3(-w/2,0,-d,w/2,h,0,'#5a5a5e'),box3(-w/2-.4,h,-d-.4,w/2+.4,h+3,.4,'#6e6e72'),box3(-w/4,2,.05,-w/4+5,10,.6,'#2a4a24'));
 if(c)F.push(...sph3(w/4,0,4,4,'#5a5a5e',{sy:.7,n:6,m:4}),...sph3(-2,0,7,3,'#626266',{sy:.7,n:6,m:4}));return F};
const rubble3=()=>[[-12,0,5],[0,6,6],[12,-2,4],[6,10,3],[-6,-8,4]].map(([x,z,r],i)=>sph3(x,0,z,r,['#5a5a5e','#626266','#525256'][i%3],{sy:.7,n:6,m:4})).flat();
let DOF3=null;
function dof3(){if(!DOF3){const L=[];
 for(const [x,y,w,h,c] of DWALL){const hz=w>h;L.push({k:'dw'+c+(hz?'h':'v'),x:x+w/2,y:y+h,mk:()=>hz?dwall3(c,40,18):dwall3(c,18,40)})}
 for(const [x,y,w,h] of DWGAP)L.push({k:'dwr',x:x+w/2,y:y+h/2+4,mk:rubble3});
 for(const [x,y,a] of [[790,52,.2],[810,34,-.15]])L.push({k:'flog'+a,x,y:y+6,mk:()=>grp3({ry:-a},box3(-60,0,-6,60,11,6,'#2e2016'),box3(-60,8,-6,60,11,6,'#4a3626'),box3(54,0,-8,62,14,8,'#3a2a1c'))});
 for(const [x,y,a,b] of [[1040,600,'< SHAFT','KEEP ^'],[820,410,'KEEP >','WOODS v'],[1020,470,'MINE >','DARK OAK']])L.push({k:'sign',x:x+28,y:y+32,lab:a,lab2:b});
 L.push({k:'sign',x:SHAFT.x+58,y:SHAFT.y-6,lab:'KEEP OUT',lh:20});
 L.push({k:'dkmine',x:DKE[0],y:DKE[1],lab:'DARK OAK MINE',lh:70,mk:()=>[].concat(mine3(),sph3(0,0,-62,66,'#3a4038',{sy:.95,n:10,m:6}),sph3(-46,0,-48,44,'#343a34',{sy:1.1,n:9,m:5}),sph3(48,0,-50,46,'#424840',{sy:1,n:9,m:5}),sph3(-10,52,-70,30,'#2a4a24',{sy:.4,n:8,m:4}),
  ...[[-36,12,4,'#3aa060'],[-30,6,6,'#45d0e8'],[38,10,2,'#45d0e8'],[44,18,-2,'#3aa060'],[33,4,7,'#3aa060']].map(([x,y,z,c])=>sph3(x,y,z,3.4,c,{e:1,n:5,m:3})))}); /* veins of both ores by its mouth */
 L.push({k:'keepR',x:KEEPG.x,y:238,mk:keepR3,lab:'THE OLD KEEP',lh:-6,ly:250});DOF3=L}
 const op=G.oq>=2;stand3(18,DOF3.concat([{k:op?'shaft1':'shaft0',x:SHAFT.x,y:SHAFT.y-6,mk:()=>shaft3(op),sh:0}]))}
let BANK3=null;
function bank3(){if(!BANK3)BANK3=[{k:'none',x:0,y:0,mk:()=>[]},
  ...KLAMP.map(([x,y])=>({k:'lamp',x,y:y+2,sh:5})),{k:'bench',x:226,y:322},{k:'bench',x:574,y:322}];stand3(7,BANK3)}
