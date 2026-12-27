/* ===== settlements ===== */
/* it2's map (2026-12-13): every village, fort, outpost, cove, lighthouse, ruin and pier on the picture stands where it is drawn, built in its
   country's style: the Humans grey stone and timber under blue slate, the Elves pale walls, green roofs and tree houses, the Sand People adobe
   with domes and striped awnings, the Dwarves squat granite halls with bronze and forges, the Forgotten black basalt, spikes and red fire.
   Each town has a teleport pad like the house's (TPS, pad:1), a carriage (VSTOP, kind 'cart') and on the coast a boat (kind 'boat'): pay
   and ride to any other carriage on the same land, or sail to any other boat (vLand; order tp with v). Buildings are solid (stlBlk, in wildBlk: comparisons and + - * / only); piers can be walked
   on (stlWalk). Laid out once at load from a seed per place; the drawing is for show */
var STLB=null,STLW=null,STLG=null; /* solid boxes and walkable piers by 512 px bucket; plazas by 1024 px bucket */
const STY={
 humans:{w:'#8a867c',w2:'#a09c92',rf:'#3e5a7c',tr:'#5a3a22',bn:'#3a7ac8',gr:['#7a7468','#86806e','#706a5e','#8e887a'],lamp:'lamp',cart:'#2a4a7a'},
 elves:{w:'#e8e2cc',w2:'#f6f0de',rf:'#3a8a6a',tr:'#c8a840',bn:'#e8d040',gr:['#8a9a6a','#9aa87a','#7e8e60','#a8b488'],lamp:'elfl',cart:'#2a6a4a'},
 sand:{w:'#d8b07a',w2:'#e8c690',rf:'#c86a3a',tr:'#9a5a30',bn:'#e05a9a',gr:['#e0c48a','#d8ba7e','#e8cc94','#d2b276'],lamp:'brazier',cart:'#9a3a5a'},
 mesa:{w:'#c9683a',w2:'#d47a48',rf:'#e0a070',tr:'#8a4a2a',bn:'#2f7a8a',gr:['#c88452','#be7a4a','#d08e5c','#b87244'],lamp:'brazier',cart:'#9a3a5a'}, /* Redmesa's red mud brick (its inn) */
 dwarves:{w:'#6e6a74',w2:'#827e88',rf:'#4a4058',tr:'#b8863a',bn:'#8a5ac8',gr:['#5e5a62','#686470','#54505a','#726e78'],lamp:'brazier',cart:'#4a2a6a'},
 ice:{w:'#eef4f8',w2:'#ffffff',rf:'#c8dce8',tr:'#6a4a30',bn:'#3a8ac8',gr:['#e6ecf0','#dde5ea','#eef2f4','#d4dee4'],lamp:'brazier',cart:'#3a5a7a'}, /* the Icewind folk (it2, 2026-12-17) */
 pirate:{w:'#6a4a2c',w2:'#7a5634',rf:'#3a2a1e',tr:'#2a1a10',bn:'#1a1a1a',gr:['#8a7a5a','#82724e','#927e60','#7a6a4a'],lamp:'brazier',cart:'#2a1a10'}, /* the pirates' stronghold: a log palisade (it2, 2026-12-17) */
 forgotten:{w:'#3a3236',w2:'#4c4246',rf:'#2a2226',tr:'#7a2a1e',bn:'#c83a2a',gr:['#3a3432','#44403c','#2e2a28','#4a4440'],lamp:'brazier',cart:'#3a1a16'},
 none:{w:'#8a8478',w2:'#a09a8e',rf:'#5a4a3a',tr:'#5a3a22',bn:'#8a8478',gr:['#7a7468','#86806e','#706a5e'],lamp:'lamp',cart:'#4a3018'}};
const STLV=[['Pinebrook Village',5],['Northwatch Fort',10],['Stonefield Fort',25],['Mosswater Village',20],['Riversend Village',20],['Driftwood Cove',25],
 ['Starfall Cove',50],['Redmesa Outpost',50],['Emberwatch Fort',60],['Southshore Village',70],['Snowhollow Camp',35],['Emerald Watch',60],['Stormreach Lighthouse',30],['The lighthouse',15],['Gullhaven',15],['Crossway',5],['Fernford',10]]; /* the pads' Magic level */
/* ---- the models: ground at y 0, the front (doors) towards +z ---- */
const SM3={};
function stlWall(s,ln){if(s==='pirate'){const F=[];for(let x=-ln/2+4;x<ln/2;x+=8)F.push(...lat3(x,0,0,4.2,4,40+(x*13&7),6,(x&8)?'#6a4a2c':'#5e4226'),...lat3(x,40+(x*13&7),0,4,0,9,6,'#7a5634'));F.push(...box3(-ln/2,26,-4.6,ln/2,29,-3.6,'#3a2a1e'));return F} /* logs, sharpened */
 const S=STY[s],F=[].concat(box3(-ln/2,0,-7,ln/2,44,7,S.w),box3(-ln/2-.5,0,-8,ln/2+.5,6,8,shade(S.w,-14)));
 for(let x=-ln/2+3;x<ln/2-6;x+=16)F.push(...box3(x,44,-7,x+9,s==='forgotten'?50:53,7,S.w2));
 if(s==='forgotten')for(let x=-ln/2+8;x<ln/2;x+=16)F.push(...lat3(x,50,0,2.6,0,14,4,'#1e1a1c'));
 if(s==='elves')F.push(...box3(-ln/2,40,-7.6,ln/2,42,7.6,S.tr));if(s==='dwarves')F.push(...box3(-ln/2,20,-7.8,ln/2,24,7.8,S.tr));
 if(s==='sand')F.push(...box3(-ln/2,38,-7.4,ln/2,40,7.4,shade(S.w,-20)));
 for(let x=-ln/2+6;x<ln/2-4;x+=12)F.push(...box3(x,8+(x*7&7),7,x+7,12+(x*7&7),7.6,shade(S.w,(x&8)?-10:8))); /* stones */
 return F}
function stlTower(s){const S=STY[s],F=[];
 if(s==='pirate'){for(const [x,z] of [[-18,-18],[18,-18],[-18,18],[18,18]])F.push(...lat3(x,0,z,3.6,3,76,6,S.w));F.push(...box3(-24,70,-24,24,74,24,S.w2),...box3(-24,74,-24.6,24,86,-23.4,S.w),...box3(-24,74,23.4,24,86,24.6,S.w),...box3(-24.6,74,-24,-23.4,86,24,S.w),...box3(23.4,74,-24,24.6,86,24,S.w),...pri3(-27,96,-27,27,27,22,S.rf),...lat3(0,118,0,1.2,1.2,30,4,'#2a1a10'),...box3(.5,136,-.4,22,148,.4,'#141414'),...box3(8,140,-.6,12,144,.6,'#e8e0d0'));return F} /* a watchtower with the black flag */
 if(s==='humans'){F.push(...lat3(0,0,0,24,21,74,12,S.w),...lat3(0,74,0,25,25,6,12,S.w2),...lat3(0,80,0,27,0,40,12,S.rf),...lat3(0,118,0,1.2,1.2,16,4,'#4a3018'),...box3(.5,126,-.4,14,134,.4,S.bn));
  for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;F.push(...box3(Math.cos(a)*23-3,34+i*8,Math.sin(a)*23-3,Math.cos(a)*23+3,44+i*8,Math.sin(a)*23+3,'#2a1c10'))}}
 else if(s==='elves'){F.push(...lat3(0,0,0,18,14,96,10,S.w),...lat3(0,94,0,17,17,4,10,S.tr),...lat3(0,98,0,19,0,52,10,S.rf),...sph3(0,152,0,3,S.tr,{n:6,m:4}));
  for(let i=0;i<3;i++)F.push(...box3(-4,30+i*22,15.5,4,42+i*22,16.5,'#f0c860',1))}
 else if(s==='sand'){F.push(...box3(-22,0,-22,22,66,22,S.w),...box3(-24,66,-24,24,70,24,S.w2));for(const [x,z] of [[-24,-24],[16,-24],[-24,16],[16,16]])F.push(...box3(x,70,z,x+8,78,z+8,S.w2));F.push(...sph3(0,70,0,14,S.rf,{n:10,m:6}),...lat3(0,84,0,1,0,10,4,S.tr));
  F.push(...box3(-6,30,22,6,44,23,'#3a2414'),...box3(-26,20,-26,26,22,26,S.bn))}
 else if(s==='dwarves'){F.push(...lat3(0,0,0,30,27,58,8,S.w),...lat3(0,58,0,31,31,5,8,S.tr));for(let i=0;i<8;i++){const a=i*Math.PI/4;F.push(...box3(Math.cos(a)*27-4,63,Math.sin(a)*27-4,Math.cos(a)*27+4,72,Math.sin(a)*27+4,S.w2))}
  F.push(...box3(-6,24,27,6,36,28,'#ffb050',1))}
 else{F.push(...lat3(0,0,0,24,16,86,4,S.w,{a0:Math.PI/4}),...lat3(0,86,0,18,0,30,4,'#1e1a1c',{a0:Math.PI/4}));for(const [x,z] of [[-14,-14],[14,-14],[-14,14],[14,14]])F.push(...lat3(x,82,z,3,0,20,4,'#1e1a1c'));
  F.push(...box3(-5,44,18,5,60,19,'#ff5a2a',1))}
 return F}
function stlGate(s){if(s==='pirate'){const S=STY[s],F=[];for(const x of [-38,38])F.push(...lat3(x,0,0,9,8,74,8,S.w),...lat3(x,74,0,9,0,12,8,S.w2));F.push(...box3(-30,58,-6,30,66,6,S.w2),...box3(-28,0,-3,-1,52,3,'#4a3420'),...box3(1,0,-3,28,52,3,'#4a3420'),...box3(-6,66,-1,6,80,1,'#e8e0d0'));return F}
 const S=STY[s],F=[].concat(box3(-48,0,-12,-26,66,12,S.w),box3(26,0,-12,48,66,12,S.w),box3(-48,54,-12,48,74,12,S.w),box3(-48,0,-13,48,4,13,shade(S.w,-14)));
 for(let x=-46;x<44;x+=14)F.push(...box3(x,74,-12,x+8,82,12,S.w2));F.push(...box3(-40,30,12.4,-34,64,13.4,S.bn),...box3(34,30,12.4,40,64,13.4,S.bn),...box3(-26,50,-10,26,54,10,'#2a1c10'));
 if(s==='elves')F.push(...box3(-48,72,-12.6,48,74,12.6,S.tr),...lat3(-37,82,0,10,0,30,8,S.rf),...lat3(37,82,0,10,0,30,8,S.rf));
 if(s==='sand')F.push(...sph3(0,74,0,16,S.rf,{n:10,m:6}));if(s==='forgotten')for(const x of [-37,37])F.push(...lat3(x,82,0,4,0,22,4,'#1e1a1c'));
 if(s==='dwarves')F.push(...box3(-26,44,12.2,26,48,13,S.tr),...box3(-6,58,12.2,6,70,13,S.tr));return F}
function stlKeep(s){if(s==='pirate'){const S=STY[s],F=[].concat(box3(-60,0,-46,60,6,46,'#4a3420'),box3(-56,6,-42,56,58,42,S.w),pri3(-62,58,-48,62,48,40,S.rf),box3(-14,6,42,14,40,43.5,'#2a1a10'));
  for(const x of [-36,36])F.push(...box3(x-7,24,42,x+7,36,43,'#ffb050',1));F.push(...lat3(0,98,0,1.4,1.4,34,4,'#2a1a10'),...box3(.6,118,-.4,30,132,.4,'#141414'),...box3(12,122,-.6,18,128,.6,'#e8e0d0'));return F} /* the captain's hall */
 const S=STY[s],F=[].concat(box3(-62,0,-50,62,92,50,S.w),box3(-64,0,-52,64,8,52,shade(S.w,-14)));
 for(let x=-60;x<58;x+=14)F.push(...box3(x,92,-50,x+8,101,-44,S.w2),...box3(x,92,44,x+8,101,50,S.w2));for(let z=-44;z<44;z+=14)F.push(...box3(-62,92,z,-56,101,z+8,S.w2),...box3(56,92,z,62,101,z+8,S.w2));
 for(const [x,z] of [[-62,-50],[62,-50],[-62,50],[62,50]]){if(s==='sand'||s==='dwarves'||s==='forgotten')F.push(...box3(x-12,0,z-12,x+12,112,z+12,S.w2));else F.push(...lat3(x,0,z,14,12,116,10,S.w2),...lat3(x,116,z,15,0,s==='elves'?44:28,10,S.rf))}
 for(const x of [-36,0,36])F.push(...box3(x-6,44,50,x+6,62,51,s==='forgotten'?'#ff5a2a':'#f0c860',1),...box3(x-6,70,50,x+6,82,51,s==='forgotten'?'#ff5a2a':'#f0c860',1));
 F.push(...kp('doorA',{z:50,sx:1.05,cols:['#5a3a22',S.w2]},box3(-14,0,50,14,34,51.5,'#2e1c10'),box3(-12,0,50.5,12,32,52,'#5a3a22')),...box3(-32,40,50.6,-24,86,51.4,S.bn),...box3(24,40,50.6,32,86,51.4,S.bn));
 if(s==='humans')F.push(...pri3(-54,92,-42,54,42,46,S.rf));if(s==='elves')F.push(...lat3(0,92,0,34,0,90,12,S.rf),...sph3(0,184,0,4,S.tr,{n:6,m:4}));if(s==='sand')F.push(...sph3(0,92,0,40,S.rf,{n:14,m:8}),...lat3(0,130,0,2,0,18,4,S.tr));
 if(s==='dwarves')F.push(...box3(-40,101,-30,40,118,30,S.w2),...box3(-42,118,-32,42,122,32,S.tr),...box3(-8,122,-8,8,140,8,S.w),...box3(-9,140,-9,9,143,9,'#ff8a3a',1));if(s==='forgotten')for(const [x,z] of [[-30,-20],[20,10],[0,-30],[34,24]])F.push(...lat3(x,92,z,5,0,34,4,'#1e1a1c'));
 return F}
function stlHouse(s,i){const S=STY[s],F=[],a=(...q)=>{for(const L of q)F.push(...L)},r=k=>ART.hash(i,k,331);
 if(s==='humans')return house3(i);if(s==='ice')return iglooM(i);
 if(s==='elves'){const w=78+r(1)*18,d=56+r(2)*10,h=34+r(3)*10;a(box3(-w/2,0,-d/2,w/2,6,d/2,'#c8c2ae'),box3(-w/2+2,6,-d/2+2,w/2-2,h,d/2-2,S.w),grp3({ry:0},pri3(-w/2-8,h,-d/2-10,w/2+8,d/2+10,30+r(4)*12,S.rf)),box3(-w/2-8,h-1,d/2+8,w/2+8,h+1,d/2+11,S.tr));
  a(kp('doorA',{y:6,z:d/2-2,sx:.62,sy:.66,cols:['#3a6a4a',S.tr]},box3(-10,6,d/2-2,10,30,d/2-.8,'#5a3a22'),box3(-12,30,d/2-2,12,33,d/2-.6,S.tr)));for(const x of [-w/4-6,w/4+6])a(kp('winA',{x,y:12.5,z:d/2-2,sx:1,sy:.85,cols:[S.tr]},lat3(x,22,d/2-1,7,7,1.5,10,'#f0e090',{}),box3(x-7,13,d/2-1.6,x+7,15,d/2-.4,S.tr)));
  a(lat3(w/2-12,h,-6,5,4,26,8,S.w2),lat3(w/2-12,h+26,-6,7,0,14,8,S.rf));return F}
 if(s==='sand'){const w=72+r(1)*26,d=56+r(2)*16,h=30+r(3)*16,dome=r(4)<.45;a(box3(-w/2,0,-d/2,w/2,h,d/2,S.w),box3(-w/2-1,h,-d/2-1,w/2+1,h+4,d/2+1,S.w2));
  for(let x=-w/2;x<w/2-4;x+=12)a(box3(x,h+4,-d/2-1,x+6,h+9,-d/2+5,S.w2),box3(x,h+4,d/2-5,x+6,h+9,d/2+1,S.w2));
  if(dome)a(sph3(-w/6,h+4,0,Math.min(w,d)*.3,r(5)<.5?S.rf:'#f0e6d0',{n:12,m:7}));else a(box3(w/2-26,h+4,-d/2+6,w/2-6,h+20,-d/2+24,S.w));
  a(kp('doorA',{z:d/2,sx:.66,sy:.66,cols:['#6a4426',S.w2]},box3(-10,0,d/2,10,24,d/2+1,'#3a2414'),lat3(0,24,d/2+.5,10,0,1,10,'#3a2414')));for(const x of [-w/2+14,w/2-14])a(kp('winA',{x,y:h*.5-2,z:d/2,k:.68,cols:[S.w2]},box3(x-5,h*.5,d/2,x+5,h*.5+9,d/2+1,'#2a1a10')));
  /* a striped awning on poles */
  if(r(6)<.7){const z1=d/2+22;a(box3(-30,0,z1-1,-28,24,z1+1,'#6a4426'),box3(28,0,z1-1,30,24,z1+1,'#6a4426'));for(let k=0;k<6;k++)a(box3(-32+k*64/6,22+k*0,d/2,-32+(k+1)*64/6,24,z1+2,k%2?S.bn:'#f4ead8'))}
  for(let k=0;k<3;k++)a(lat3(-w/2+8+k*9,0,d/2+8,4,2.4,10,8,['#b8623a','#c8844a','#a85a34'][k]));return F}
 if(s==='dwarves'){const w=92+r(1)*20,d=64+r(2)*10,h=30+r(3)*6;a(box3(-w/2-4,0,-d/2-4,w/2+4,8,d/2+4,shade(S.w,-16)),box3(-w/2,8,-d/2,w/2,h,d/2,S.w));
  for(const x of [-w/2,w/2])for(const z of [-d/2,d/2])a(box3(x-6,0,z-6,x+6,h+4,z+6,S.w2));a(pri3(-w/2-6,h,-d/2-8,w/2+6,d/2+8,22,S.rf),box3(-w/2-6,h-2,d/2+6,w/2+6,h+1,d/2+9,S.tr));
  a(kp('door',{y:8,z:d/2,sx:1.15,cols:['#5a4030',S.w2]},box3(-14,8,d/2,14,32,d/2+1,'#3a2a1e'),box3(-12,8,d/2+.4,12,30,d/2+1.6,'#5a4030'),box3(-12,16,d/2+1.6,12,18,d/2+2,S.tr),box3(-12,24,d/2+1.6,12,26,d/2+2,S.tr)),box3(-16,KHI()?35:32,d/2,16,KHI()?38:36,d/2+2,S.tr));
  for(const x of [-w/3,w/3])a(box3(x-7,16,d/2,x+7,26,d/2+1,'#ffb050',1));const cx=r(4)<.5?-w/3:w/3;a(box3(cx-10,h,-10,cx+10,h+34,10,S.w2),box3(cx-12,h+34,-12,cx+12,h+38,12,S.tr),box3(cx-6,h+37,-6,cx+6,h+38.5,6,'#ff7a2a',1));return F}
 if(s==='forgotten'){const w=80+r(1)*20,d=56+r(2)*10,h=28+r(3)*18;a(box3(-w/2,0,-d/2,w/2,h,d/2,S.w));for(let x=-w/2;x<w/2-6;x+=10)a(box3(x,h,-d/2,x+10,h+4+r(10+x)*14,-d/2+6,S.w2),box3(x,h,d/2-6,x+10,h+2+r(30+x)*10,d/2,S.w2));
  if(r(4)<.5)a(grp3({rz:.25,x:0,y:h+4},pri3(-w/2,0,-d/2-4,w/2-20,d/2+4,18,'#1e1a1c')));a(box3(-9,0,d/2,9,22,d/2+1,'#ff6a2a',1),box3(-8,0,d/2+1,8,21,d/2+1.6,'#2a0e08'));for(const x of [-w/3,w/3])a(box3(x-5,h*.5,d/2,x+5,h*.5+8,d/2+1,'#ff5a2a',1));return F}
 return house3(i)}
function stlHearth(){const F=[],S=STY.dwarves;for(let i=0;i<8;i++){const a=i*Math.PI/4;F.push(...box3(Math.cos(a)*24-7,0,Math.sin(a)*24-7,Math.cos(a)*24+7,12,Math.sin(a)*24+7,i%2?S.w:S.w2))}
 F.push(...lat3(0,0,0,22,22,10,8,shade(S.w,-20)),...lat3(0,12,0,20,14,8,10,S.tr),...lat3(0,20,0,14,14,1,10,'#ff7a2a',{e:1}),...lat3(0,20,0,9,2,14,6,'#ffb050',{e:1}),...lat3(0,20,0,5,0,22,5,'#ffe890',{e:1}));
 for(const a of [0,Math.PI/2,Math.PI,3*Math.PI/2])F.push(...box3(Math.cos(a)*34-3,0,Math.sin(a)*34-3,Math.cos(a)*34+3,36,Math.sin(a)*34+3,S.w2),...box3(Math.cos(a)*34-4,36,Math.sin(a)*34-4,Math.cos(a)*34+4,40,Math.sin(a)*34+4,S.tr));return F}
function stlPad(){const F=[],B='#8a4a32',M='#5a2e1e';for(const [x0,z0,x1,z1] of [[-36,-36,36,-28],[-36,28,36,36],[-36,-28,-28,28],[28,-28,36,28]])F.push(...box3(x0,0,z0,x1,7,z1,B),...box3(x0,7,z0,x1,8,z1,M));
 F.push(...box3(-28,0,-28,28,1.2,28,'#2a1a4a'),...lat3(0,1.2,0,22,22,.6,16,'#7a4ad0',{}),...lat3(0,1.8,0,16,16,.6,16,'#2a1a4a'),...lat3(0,2.4,0,8,8,.6,12,'#c89aff'));
 for(const [x,z] of [[-32,-32],[32,-32],[-32,32],[32,32]])F.push(...box3(x-5,0,z-5,x+5,26,z+5,'#9a5a3e'),...box3(x-6,26,z-6,x+6,29,z+6,M),...sph3(x,34,z,4.5,'#c89aff',{n:6,m:4,e:1}));return F}
function stlCart(c){const F=[],W_=(x,z)=>grp3({x,y:10,z,rz:Math.PI/2},lat3(0,-2,0,10,10,4,12,'#3a2414'),lat3(0,-2.4,0,3,3,4.8,6,'#8a6a3a'));
 F.push(...box3(-15,12,-26,15,40,20,c),...box3(-17,40,-28,17,44,22,'#2a1a10'),...box3(-16,26,-18,16,36,-6,'#f0d890',1),...box3(-16,26,4,16,36,14,'#f0d890',1),...box3(-15.5,12,-26,15.5,15,20,'#c8a840'),...box3(-12,44,-22,12,50,16,'#3a2a1a'));
 for(const [x,z] of [[-17,-18],[17,-18],[-17,12],[17,12]])F.push(...W_(x,z));F.push(...box3(-8,22,20,8,24,30,'#5a3a22'),...box3(-12,20,20,-10,22,62,'#4a3018'),...box3(10,20,20,12,22,62,'#4a3018'));
 const hb='#6a4426';F.push(...box3(-7,24,34,7,38,62,hb),...box3(-6,30,60,6,52,70,hb),...box3(-5,44,66,5,54,80,hb),...box3(-1.5,44,46,1.5,56,66,'#2a1a10'));for(const [x,z] of [[-5,36],[5,36],[-5,58],[5,58]])F.push(...box3(x-2,0,z-2,x+2,25,z+2,shade(hb,-18)));return F}
function stlPier(L){const F=[].concat(box3(-16,6,0,16,9,L,'#8a6a3a'));for(let z=6;z<L;z+=10)F.push(...box3(-16.4,8.2,z,16.4,9.2,z+1.2,'#6a4a28'));for(let z=10;z<L;z+=48)for(const x of [-15,15])F.push(...lat3(x,-14,z,2.6,2.6,24,6,'#4a3018'));
 F.push(...box3(-16,9,L-2,-13,18,L,'#4a3018'),...box3(13,9,L-2,16,18,L,'#4a3018'));return F}
function stlLight(){const F=[];for(let i=0;i<6;i++)F.push(...lat3(0,i*20,0,22-i*1.4,22-(i+1)*1.4,20,12,i%2?'#c83a2a':'#f4f0e6'));
 F.push(...lat3(0,120,0,18,18,4,12,'#3a3a3a'),...lat3(0,124,0,11,11,18,10,'#ffe890',{e:1}),...lat3(0,142,0,14,0,16,10,'#c83a2a'),...box3(-6,0,21,6,22,22,'#3a2414'));return F}
function stlRuin(i,fg){const F=[],r=k=>ART.hash(i,k,337),c=fg?['#3a3236','#2e282a','#4a4044'][i%3]:['#9a948a','#aaa498','#8a8478'][i%3]; /* fg: the Forgotten's black basalt, with spikes */
 if(fg)for(let k=0;k<3;k++){const x=(r(50+k)-.5)*60,z=(r(60+k)-.5)*30;F.push(...lat3(x,0,z,2.4,0,18+r(70+k)*22,4,'#1e1a1c'))}
 if(r(1)<.45){for(let x=-40;x<40;x+=10){const h=8+r(10+x)*44*(1-Math.abs(x)/60);F.push(...box3(x,0,-7,x+10,h,7,c))}}
 else if(r(1)<.8){const h=20+r(2)*50;F.push(...lat3(0,0,0,8,7,h,8,c),...box3(-10,0,-10,10,4,10,shade(c,-14)));if(r(3)<.5)F.push(...box3(-11,h,-11,11,h+5,11,shade(c,10)))}
 else F.push(...box3(-36,0,-8,-24,58,8,c),...box3(24,0,-8,36,58,8,c),...box3(-36,52,-8,r(4)<.5?10:36,64,8,shade(c,8)));
 for(let k=0;k<4;k++){const x=(r(20+k)-.5)*70,z=(r(30+k)-.5)*40,s_=3+r(40+k)*5;F.push(...box3(x-s_,0,z-s_,x+s_,s_*1.2,z+s_,shade(c,-10+k*6)))}return F}
/* ---- laying them out ---- */
function stlRng(s){let a=s>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
const stlHash=s=>{let h=2166136261;for(const ch of s)h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0};
const STL=[],VSTOP=[];let LANDW=false; /* LANDW: the place being laid out may stand inside the wild country's areas (the Forgotten's ruins, with their guards: it2 2026-12-17) */
{const land=(x,y,m)=>gSm(x,y,1)<(m||.3)&&gSm(x,y,2)<.3&&!cityBlk(x,y)&&!keepBlk(x,y)&&!elfBlk(x,y)&&!inZ_(x,y),inZ_=(x,y)=>{for(const z in WO){if(LANDW&&+z>=43&&+z<43+WLD.length)continue;const o=WO[z];if(x>=o[0]-40&&x<o[0]+zW(+z)+40&&y>=o[1]-40&&y<o[1]+zH(+z)+40)return true}return false},
  boxes=[],free=(x0,y0,x1,y1,rd)=>{for(const b of boxes)if(x0<b[2]+14&&x1>b[0]-14&&y0<b[3]+14&&y1>b[1]-14)return false;for(let i=0;i<=2;i++)for(let j=0;j<=2;j++){const x=x0+(x1-x0)*i/2,y=y0+(y1-y0)*j/2;if(!land(x,y)||roadD(x,y)<(rd==null?34:rd))return false}return true},
  spot=(x,y,R)=>{const ok=(cx,cy)=>{for(let k=0;k<12;k++){const a=k*Math.PI/6;if(!land(cx+Math.cos(a)*R,cy+Math.sin(a)*R,.35))return false}return land(cx,cy)};if(ok(x,y))return [x,y];
   for(let r=64;r<=2400;r+=64)for(let k=0;k<Math.max(8,r/32);k++){const a=k*2*Math.PI/Math.max(8,r/32),cx=x+Math.cos(a)*r,cy=y+Math.sin(a)*r;if(ok(cx,cy))return [cx,cy]}return [x,y]},
  near=(x,y,R)=>{let b=null,bd=R;for(const W_ of WROADS){if(RDOLD&&W_.nw||x<W_.x0-R||x>W_.x1+R||y<W_.y0-R||y>W_.y1+R)continue;const L=W_.L;for(let i=0;i+1<L.length;i++){const [ax,ay]=L[i],[bx,by]=L[i+1],dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/l2)),qx=ax+dx*t,qy=ay+dy*t,d=Math.hypot(x-qx,y-qy);if(d<bd){bd=d;b=[qx,qy,dx,dy,W_]}}}return b},
  rot=(dx,dy)=>Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?0:2), /* which way a door faces: 0 south (+y), 1 east, 2 north, 3 west */
  put=(S,k,x,y,o)=>{S.P.push(Object.assign({k,x,y},o||{}));if(!/^(h|wH|wV|pier|boat|keep|tw|gate|rw|dh|dg)$/.test(k))boxes.push([x-10,y-10,x+10,y+10])},solid=(S,x0,y0,x1,y1)=>{S.B.push([x0,y0,x1,y1]);boxes.push([x0,y0,x1,y1])};
 for(const [n,k,c,at,pier,nw] of WPLACE){RDOLD=!nw&&!RDNEW.has(n);LANDW=k==='ruins'&&c==='forgotten'||c==='pirate'||k==='dgate'||k==='dcamp';if(n==='Town'||n==='The port'||n==='Dawnwatch Keep'&&!pier)continue; /* Dawnwatch Keep (its own area): only its pier and boat (it2: every pier is a boat stop) */const s=STY[c]?c:'none',R_=stlRng(stlHash(n)),
   R0=k==='fort'||k==='rfort'?380:k==='rkeep'?240:k==='dgate'?260:k==='dcamp'?160:k==='village'?300:k==='outpost'?280:k==='ruins'?260:k==='camp'?200:k==='pass'?120:k==='pier'||k==='keep'?60:160,c0=PW(at[0],at[1]),[cx,cy]=k==='dcamp'?[WO[40][0]+1400,WO[40][1]+534] /* (the camp's gate: set into the crag just south of where its fire was, RCAMP[40]) */:k==='pass'||k==='pier'||k==='keep'?c0:spot(c0[0],c0[1],R0),
   S={n:n===RMN?'Redmesa':n,k,c:s,x:cx,y:cy,r:R0,P:[],B:[],pl:k==='ruins'||k==='pier'||k==='pass'||k==='keep'||k==='rkeep'||k==='rfort'||k==='dcamp'?0:k==='dgate'?200:k==='fort'?(s==='pirate'?0:260):k==='lighthouse'?90:150}; /* (a pirate stronghold is no safe ground) */STL.push(S);if(nw)S.nw=1;if(n===RMN){rmTown(S,put,solid);continue} /* the sand people's town (world/redmesa.js) */
  const tree=S.tree=elTown(n,cx,cy); /* an elven village: up in the trees (world/treetops.js), only its square on the ground */
  if(tree){tree.S=S;const o=WO[28],bx=(x,y,m)=>boxes.push([o[0]+x-m,o[1]+y-m,o[0]+x+m,o[1]+y+m]);for(let i=tree.d0;i<tree.d1;i++)bx(ELD[i][0],ELD[i][1],ELD[i][2]);for(let i=tree.t0;i<tree.t1;i++)bx(ELT_[i][0],ELT_[i][1],30);bx(tree.st.x+20,tree.st.y,90)}
  const rd=near(cx,cy,1400),fx=rd?rd[0]-cx:0,fy=rd?rd[1]-cy:R0;const fr=rot(fx,fy); /* the side facing the road */
  const ox=[0,1,0,-1][fr],oy=[1,0,-1,0][fr],ox_=ox,oy_=oy,fr_=fr,hx_=s==='forgotten'?320:290,hy_=230,e0=k==='fort'?[cx+ox*hx_,cy+oy*hy_]:[cx+ox*(S.pl-30),cy+oy*(S.pl-30)];
  if(rd&&s!=='pirate'&&k!=='ruins'&&k!=='rkeep'&&k!=='rfort'&&k!=='dcamp'&&k!=='pier'&&k!=='pass'&&k!=='lighthouse'&&k!=='keep'&&Math.hypot(rd[0]-e0[0],rd[1]-e0[1])>40){const e1=[e0[0]+ox*80,e0[1]+oy*80],L=k==='fort'?[[e0[0]-ox*120,e0[1]-oy*120],e0,e1,[rd[0],rd[1]]]:[[cx,cy],e0,e1,[rd[0],rd[1]]];
   WROADS.push({L,gone:rd[4].gone,x0:Math.min(...L.map(q=>q[0]))-40,x1:Math.max(...L.map(q=>q[0]))+40,y0:Math.min(...L.map(q=>q[1]))-40,y1:Math.max(...L.map(q=>q[1]))+40});S.spur=L} /* gone when the road it joins is */ /* a road in (it2: towns as on the map) */
  const house=(hx,hy,i)=>{if(s==='elves'&&i%2){const e=[0,1,3,4,5][i%5],k_=ELV[e].k,R2=ELV[e].r*k_+30;if(!free(hx-R2,hy-R2,hx+R2,hy+R2))return false;solid(S,hx-20*k_,hy-20*k_,hx+20*k_,hy+20*k_);boxes.push([hx-R2+20,hy-R2+20,hx+R2-20,hy+R2-20]);put(S,'eh',hx,hy,{e});return true}
   const r=rot(cx-hx,cy-hy),wd=s==='humans'?HSPEC[i%HSPEC.length][0]:s==='dwarves'?112:s==='ice'?80:96,dp=s==='humans'?HSPEC[i%HSPEC.length][1]:s==='dwarves'?80:s==='ice'?80:72,[w,d]=r%2?[dp,wd]:[wd,dp];
   if(!free(hx-w/2-26,hy-d/2-30,hx+w/2+26,hy+d/2+30))return false;solid(S,hx-w/2,hy-d/2,hx+w/2,hy+d/2);put(S,'h',hx,hy,{r,i,sy:hy-d/2});return true};
  if(k==='village'||k==='cove'||k==='outpost'||k==='lighthouse'||k==='camp'){
   if(k==='lighthouse'){const lx=cx+(R_()-.5)*60,ly=cy;solid(S,lx-24,ly-24,lx+24,ly+24);put(S,'light',lx,ly,{lit:[0,130,140,'255,230,140']})}
   else if(s==='dwarves'||s==='ice'){solid(S,cx-30,cy-30,cx+30,cy+30);put(S,'hearth',cx,cy);if(s!=='ice')put(S,'t3:anvil',cx+58,cy+36,{m:'anvil'})}
   else if(s==='sand'||s==='elves'){solid(S,cx-30,cy-30,cx+30,cy+30);put(S,'t3:fount',cx,cy,{m:'fount'})}else{solid(S,cx-22,cy-22,cx+22,cy+22);put(S,'cm:well',cx,cy,{cm:'well'})}
   const want=tree?0:k==='camp'?5:k==='village'?9:k==='outpost'?6:k==='lighthouse'?1:4;let got=0;
   for(const rr of k==='camp'?[170,240,310]:[230,340,450,560])for(let q=0;q<10&&got<want;q++){const a=q*Math.PI*2/10+rr/170+R_()*.3,hx=cx+Math.cos(a)*rr,hy=cy+Math.sin(a)*rr*.85;if(house(hx,hy,(stlHash(n)+got*5)%(s==='humans'?HSPEC.length:997)))got++}
   for(let q=0;q<6;q++){const a=q*Math.PI/3+.5,lx=cx+Math.cos(a)*(S.pl-20),ly=cy+Math.sin(a)*(S.pl-20);if(free(lx-6,ly-6,lx+6,ly+6,20))put(S,STY[s].lamp==='lamp'?'t3:lamp':'t3:'+STY[s].lamp,lx,ly,{m:STY[s].lamp,lamp:1})}
   if(!tree)for(let q=0;q<5;q++){const a=R_()*Math.PI*2,rr=60+R_()*70,px_=cx+Math.cos(a)*rr,py_=cy+Math.sin(a)*rr,m=s==='ice'?['dryrack','barrel','dryrack','crates','dryrack'][q]:['barrel','crate','crates','sack',s==='sand'?'amph':'bench'][q];if(free(px_-8,py_-8,px_+8,py_+8,20))put(S,'t3:'+m,px_,py_,{m})}
   if(k!=='lighthouse'&&!tree)for(let q=0;q<2;q++){const a=R_()*Math.PI*2,px_=cx+Math.cos(a)*115,py_=cy+Math.sin(a)*115;if(free(px_-30,py_-20,px_+30,py_+20,20)){solid(S,px_-24,py_-14,px_+24,py_+14);put(S,'t3:'+(s==='sand'?'tent':s==='ice'?'dryrack':'stall'),px_,py_,{m:s==='sand'?'tent':s==='ice'?'dryrack':'stall'})}}
  }else if(k==='fort'){const gd=fr; /* the gate faces the road */
   const hx=hx_,hy=hy_,W_=(x0,y0,x1,y1,v,gap)=>{const L=Math.abs(x1-x0+y1-y0),nseg=Math.round(L/48);for(let i=0;i<nseg;i++){const t=(i+.5)/nseg,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;if(gap&&Math.abs(v?y-cy:x-cx)<56)continue;put(S,v?'wV':'wH',x,y)}};
   const sides=[[cx-hx,cy+hy,cx+hx,cy+hy,0,gd===0],[cx-hx,cy-hy,cx+hx,cy-hy,0,gd===2],[cx-hx,cy-hy,cx-hx,cy+hy,1,gd===3],[cx+hx,cy-hy,cx+hx,cy+hy,1,gd===1]];
   for(const [x0,y0,x1,y1,v,gap] of sides){W_(x0,y0,x1,y1,v,gap);const th=9;if(gap){if(v){solid(S,x0-th,y0,x0+th,cy-50);solid(S,x0-th,cy+50,x0+th,y1)}else{solid(S,x0,y0-th,cx-50,y0+th);solid(S,cx+50,y0-th,x1,y0+th)}}else if(v)solid(S,x0-th,y0,x0+th,y1);else solid(S,x0,y0-th,x1,y0+th)}
   for(const [x,y] of [[cx-hx,cy-hy],[cx+hx,cy-hy],[cx-hx,cy+hy],[cx+hx,cy+hy]]){solid(S,x-24,y-24,x+24,y+24);put(S,'tw',x,y)}
   {const gx=gd===1?cx+hx:gd===3?cx-hx:cx,gy=gd===0?cy+hy:gd===2?cy-hy:cy;put(S,'gate',gx,gy,{r:gd%2});
    if(gd%2){solid(S,gx-12,gy-50,gx+12,gy-26);solid(S,gx-12,gy+26,gx+12,gy+50)}else{solid(S,gx-50,gy-12,gx-26,gy+12);solid(S,gx+26,gy-12,gx+50,gy+12)}S.gate=[gx,gy]}
   {const kx=cx-(gd===1?110:gd===3?-110:0),ky=cy-(gd===0?70:gd===2?-70:0);solid(S,kx-64,ky-52,kx+64,ky+52);put(S,'keep',kx,ky,{r:gd,lit:[0,60,120,s==='forgotten'?'255,90,40':'255,200,110']})}
   for(const [dx,dy,m] of [[-200,-150,'tent'],[200,-150,'tent'],[-200,150,'rack'],[200,150,'brazier'],[-140,170,'brazier'],[140,-170,'flag']]){const x=cx+dx,y=cy+dy;if(free(x-20,y-20,x+20,y+20,0))put(S,m==='flag'||m==='rack'?'cm:'+m:'t3:'+m,x,y,m==='flag'||m==='rack'?{cm:m}:{m,lamp:m==='brazier'?1:0})}
  }else if(k==='ruins'){for(let q=0;q<22;q++){const a=R_()*Math.PI*2,rr=40+R_()*R0,x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;if(free(x-40,y-10,x+40,y+10,26)){put(S,'ruin',x,y,{i:q+stlHash(n)%97,r:R_()<.5?0:1,fg:s==='forgotten'?1:0});if(R_()<.5)solid(S,x-8,y-8,x+8,y+8)}}
   if(s==='forgotten')for(let q=0;q<5;q++){const a=q*Math.PI*2/5+.3,x=cx+Math.cos(a)*(R0*.55),y=cy+Math.sin(a)*(R0*.55);if(free(x-6,y-6,x+6,y+6,20))put(S,'t3:brazier',x,y,{m:'brazier',lamp:1,lc:'255,60,30'})}} /* red fire among the Forgotten's ruins */
  else if(k==='rkeep'||k==='rfort')rwLay(S,cx,cy,fr,R_,put,solid,free);
  else if(k==='dgate'||k==='dcamp'){const sm=k==='dcamp',[ox,oy,fr]=sm?[0,-1,2]:[ox_,oy_,fr_], /* (the camp's faces north, its hill south of it: the Deepforge's way out is just north) */hx=cx-ox*(sm?120:200),hy=cy-oy*(sm?120:200),gx=cx-ox*50,gy=cy-oy*50,px=oy,py=ox; /* (the camp's is a smaller hill: the Deepforge's fence is just behind it) */ /* the hill behind, the gate in its face towards the road (world/dwarf-halls.js) */
   S.dh=DHNM.indexOf(n);put(S,'dh',hx,hy,{i:stlHash(n)%97,sm});solid(S,hx-(sm?70:130),hy-(sm?70:130),hx+(sm?70:130),hy+(sm?70:130));put(S,'dg',gx,gy,{r:fr});
   for(const sg of [-1,1])solid(S,Math.min(gx+px*sg*34,gx+px*sg*64)-(px?0:24),Math.min(gy+py*sg*34,gy+py*sg*64)-(py?0:24),Math.max(gx+px*sg*34,gx+px*sg*64)+(px?0:24),Math.max(gy+py*sg*34,gy+py*sg*64)+(py?0:24));
   solid(S,gx-ox*10-Math.abs(px)*34-Math.abs(ox)*20,gy-oy*10-Math.abs(py)*34-Math.abs(oy)*20,gx-ox*10+Math.abs(px)*34+Math.abs(ox)*20,gy-oy*10+Math.abs(py)*34+Math.abs(oy)*20); /* the doors themselves */
   S.door=[gx+ox*44,gy+oy*44,ox,oy];for(const sg of [-1,1]){const x=gx+ox*60+px*sg*90,y=gy+oy*60+py*sg*90;put(S,'t3:brazier',x,y,{m:'brazier',lamp:1})}if(k==='dcamp')S.safe=1} /* ruined keeps and fort (places-bb.js) */
  else if(k==='pass'){const d=rd?[rd[2],rd[3]]:[1,0],l=Math.hypot(d[0],d[1])||1,nx=-d[1]/l,ny=d[0]/l;for(const sg of [-1,1]){const x=cx+nx*70*sg,y=cy+ny*70*sg;solid(S,x-24,y-24,x+24,y+24);put(S,'tw',x,y)}S.c='elves'}
  /* the teleport pad, the carriage and the pier with its boat */
  if(k!=='ruins'&&k!=='rkeep'&&k!=='rfort'&&k!=='dcamp'&&k!=='pier'&&k!=='pass'&&k!=='keep'&&s!=='pirate'){let pd=null; /* (no pad or carriage at the pirates') */const ox=[0,1,0,-1][fr],oy=[1,0,-1,0][fr],pf=k==='fort'&&S.gate?[[S.gate[0]-ox*110+oy*100-cx,S.gate[1]-oy*110+ox*100-cy],[S.gate[0]-ox*110-oy*100-cx,S.gate[1]-oy*110-ox*100-cy]]:[];
   const ring=[];for(const rr of [110,150,190,240,300,360])for(let q=0;q<12;q++)ring.push([Math.round(Math.cos(q*Math.PI/6+.26)*rr),Math.round(Math.sin(q*Math.PI/6+.26)*rr)]);
   const MV_=STLMV[n];if(MV_&&MV_.pad){pd=[cx+MV_.pad[0],cy+MV_.pad[1]];STLMVB.push([pd[0]-100,pd[1]-70,pd[0]+130,pd[1]+210])}else for(const [dx,dy] of pf.concat(ring)){const x=cx+dx,y=cy+dy;if(free(x-40,y-40,x+40,y+40,26)){pd=[x,y];break}}
   if(pd){boxes.push([pd[0]-40,pd[1]-40,pd[0]+40,pd[1]+40]);put(S,'pad',pd[0],pd[1],{lit:[0,10,120,'190,140,255']});const lv=(STLV.find(q=>q[0]===n)||[0,10])[1],o=WO[0];S.padT={id:'st'+stlHash(n).toString(36),n,z:0,x:pd[0]-o[0],y:pd[1]-o[1]-44,lv,pad:1} /* into TPS once it's made */}
   if((rd||BBPL.some(q=>q[0]===n))&&k!=='lighthouse')cart:{ /* (BB's new places get one even with no road near: Emerald Watch) */if(MV_&&MV_.cart){const x=cx+MV_.cart[0],y=cy+MV_.cart[1];STLMVB.push([x-100,y-70,x+130,y+210]);solid(S,x-16,y-30,x+16,y+30);put(S,'cart',x,y,{r:0});VSTOP.push({id:'c'+stlHash(n).toString(36),n,kind:'cart',wx:x+36,wy:y,c:s});break cart}for(const ex of [0,60,130])for(const sg of [1,-1])for(const off of [70,100,130,170,220]){const b0=k==='fort'?[cx+ox*(hx_+130+ex),cy+oy*(hy_+130+ex)]:[cx+ox*(S.pl+70+ex),cy+oy*(S.pl+70+ex)],x=b0[0]+oy*off*sg,y=b0[1]+ox*off*sg;if(free(x-22,y-40,x+22,y+40,40)){solid(S,x-16,y-30,x+16,y+30);put(S,'cart',x,y,{r:0});VSTOP.push({id:'c'+stlHash(n).toString(36),n,kind:'cart',wx:x+36,wy:y,c:s});break cart}}}}
  if(pier){let best=null;const p0=PW(pier[0],pier[1]);for(const [dx,dy,r] of [[0,1,0],[1,0,1],[0,-1,2],[-1,0,3]]){let x=p0[0],y=p0[1],t=0;while(t<3000&&gSm(x,y,1)>.45){x-=dx*32;y-=dy*32;t+=32} /* back up onto land first */
     let L=0;while(L<1600&&gSm(x+dx*L,y+dy*L,1)<.6)L+=24;if(L>=1600)continue;let m=0;while(m<600&&gSm(x+dx*(L+m),y+dy*(L+m),1)>.6)m+=24;if(m<240)continue;if(!best||L<best.L)best={x,y,dx,dy,r,L}}
   if(best){const {dx,dy,r}=best,s0=Math.max(0,best.L-90),x=best.x+dx*s0,y=best.y+dy*s0,L=best.L-s0+220, /* the pier starts at the shore */ex=x+dx*L,ey=y+dy*L;S.pier=[x,y,ex,ey];
    if(k!=='pier'&&Math.hypot(x-cx,y-cy)>S.pl+400){const dry=(ax,ay,bx,by)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)/48);for(let i=0;i<=n;i++){const qx=ax+(bx-ax)*i/n,qy=ay+(by-ay)*i/n;if(i<n-1&&(gSm(qx,qy,1)>.3||gSm(qx,qy,2)>.3))return false}return true},
      b0=[x-dx*60,y-dy*60],o0=k==='keep'&&WO[33]?[WO[33][0]+(CKG[0]+CKG[1])/2,WO[33][1]+CKW[3]+150]:[cx,cy],tries=[[o0,b0],[o0,[b0[0],o0[1]],b0],[o0,[o0[0],b0[1]],b0]], /* (the keep's: from the end of the road out of its gate) */PL_=tries.find(T=>T.every((q,i)=>!i||dry(T[i-1][0],T[i-1][1],q[0],q[1]))); /* a path from the place down to its pier, if the pier is out of sight (it2's map draws some far off) */
     if(PL_)WROADS.push({L:PL_,x0:Math.min(...PL_.map(q=>q[0]))-40,x1:Math.max(...PL_.map(q=>q[0]))+40,y0:Math.min(...PL_.map(q=>q[1]))-40,y1:Math.max(...PL_.map(q=>q[1]))+40,path:1})}put(S,'pier',x,y,{r,L,sy:Math.min(y,ey)});
    const w=[Math.min(x,ex)-16,Math.min(y,ey)-16,Math.max(x,ex)+16,Math.max(y,ey)+16];S.W=[w];const bx=ex+dy*40,by=ey-dx*40;put(S,'boat',bx,by,{r});
    if(k!=='pier'&&s!=='pirate')VSTOP.push({id:'b'+stlHash(n).toString(36),n,kind:'boat',wx:ex-dx*30,wy:ey-dy*30,c:s,bx,by})}}}
  LANDW=false;
 {const S={n:ABN,k:'abbey',c:'humans',P:[],B:[]};STL.push(S);abTown(S,put,solid,near)} /* the grand church and its convent (world/abbey.js) */
 /* the old places get theirs too: a carriage in Brightward, at the port and at Dawnwatch Keep and the elven town; boats at the port and the keep */
 const old=(n,z,x,y,kind,c)=>{const o=WO[z];if(!o)return;VSTOP.push({id:(kind==='cart'?'c':'b')+stlHash(n==='Brightward'?'The '+'town square':n).toString(36),n,kind,wx:o[0]+x,wy:o[1]+y,c,old:1})} /* (saves keep the id made from its old name) */;
 old('Brightward',0,1384,282,'cart','humans') /* outside the east gate, just past the garrison (it2, 2026-12-21; it stood south-east of the fountain) */;old('The port',6,520,-60,'cart','humans') /* on the road in, not on the boards (it2, 2026-12-15) */;old('Dawnwatch Keep',33,676,815,'cart','elves') /* beside the road, just outside the gate (it2, 2026-12-15) */;old('The elven town',28,ELT.x+200,ELT.y+120,'cart','elves');
 old('The port',6,440,330,'boat','humans');
 /* a pier on an island whose town has a carriage needs one too, or you couldn't get from the boat to the town (it2, 2026-12-15): the lighthouse's, beside its path, by the shore end of the pier */
 {const S=STL.find(q=>q.n==='The lighthouse'),o=WO[0];if(S&&S.pier){const [x,y,ex,ey]=S.pier,l=Math.hypot(ex-x,ey-y)||1,dx=(ex-x)/l,dy=(ey-y)/l;
  go:for(const b of [110,160,220,300])for(const a of [70,100,140,-70,-100,-140]){const cx=Math.round(x-dx*b-dy*a),cy=Math.round(y-dy*b+dx*a);if(!free(cx-30,cy-40,cx+90,cy+40,34))continue;boxes.push([cx-30,cy-40,cx+90,cy+40]);old(S.n,0,cx+36-o[0],cy-o[1],'cart','humans');break go}}}
 RDOLD=false;
 /* it2's new roads (2026-12-17) stop at the edge of a town that was there before, so its houses stay where they were */
 {const old=STL.filter(S=>!S.nw&&!RDNEW.has(S.n)),inS=(x,y)=>old.some(S=>S.rm?rmIn(x,y,150):RDGATE.has(S.n)&&S.B?(S.wb=S.wb||(B_=>[Math.min(...B_.map(b=>b[0])),Math.min(...B_.map(b=>b[1])),Math.max(...B_.map(b=>b[2])),Math.max(...B_.map(b=>b[3]))])(S.B.filter(b=>b[1]<S.gate[1]+30)) /* the walls, not the carriage outside */,x>S.wb[0]-20&&x<S.wb[2]+20&&y>S.wb[1]-20&&y<S.wb[3]+20):(x-S.x)*(x-S.x)+(y-S.y)*(y-S.y)<(S.r+120)*(S.r+120)||S.tree&&S.tree.bb&&x>WO[28][0]+S.tree.bb[0]-90&&x<WO[28][0]+S.tree.bb[2]+90&&y>WO[28][1]+S.tree.bb[1]-90&&y<WO[28][1]+S.tree.bb[3]+90) /* (a village up in the trees: its whole wood) */,add=[];
  for(let i=WROADS.length-1;i>=0;i--){const R_=WROADS[i];if(!R_.nw)continue;const L=R_.L,D=[];
   for(let k=0;k<L.length;k++){if(k){const [ax,ay]=L[k-1],[bx,by]=L[k],n=Math.max(1,Math.ceil(Math.sqrt((bx-ax)*(bx-ax)+(by-ay)*(by-ay))/40));for(let j=1;j<n;j++){const q=[ax+(bx-ax)*j/n,ay+(by-ay)*j/n];q.m=1;D.push(q)}}D.push(L[k])}
   const parts=[];let cur=[];for(let k=0;k<D.length;k++){if(inS(D[k][0],D[k][1])){if(cur.length>1)parts.push(cur);cur=[]}else cur.push(D[k])}if(cur.length>1)parts.push(cur);
   if(parts.length===1&&parts[0].length===D.length)continue;WROADS.splice(i,1);
   for(const P_ of parts){const Q=P_.filter((q,k)=>!q.m||!k||k===P_.length-1);add.push(Object.assign({},R_,{L:Q,x0:Math.min(...Q.map(q=>q[0]))-40,x1:Math.max(...Q.map(q=>q[0]))+40,y0:Math.min(...Q.map(q=>q[1]))-40,y1:Math.max(...Q.map(q=>q[1]))+40}))}}
  for(const R_ of add)WROADS.push(R_)}
 /* where everything is, by bucket */
 STLB=new Map();STLW=new Map();STLG=new Map();const add=(M,b,v,sz)=>{for(let i=Math.floor(b[0]/sz);i<=Math.floor(b[2]/sz);i++)for(let j=Math.floor(b[1]/sz);j<=Math.floor(b[3]/sz);j++){const kk=i*65536+j;if(!M.has(kk))M.set(kk,[]);M.get(kk).push(v)}};
 for(const S of STL){for(const b of S.B)add(STLB,b,b,512);for(const w of S.W||[])add(STLW,w,w,512);add(STLG,[S.x-S.r-200,S.y-S.r-200,S.x+S.r+200,S.y+S.r+200],S,1024);for(const w of S.W||[])add(STLG,[w[0]-300,w[1]-300,w[2]+300,w[3]+300],S,1024)}} /* (a pier far from its place is drawn where it stands) */
function stlBlk(x,y){if(!STLB)return false;const L=STLB.get(Math.floor(x/512)*65536+Math.floor(y/512));if(!L)return false;for(const b of L)if(x>b[0]&&x<b[2]&&y>b[1]&&y<b[3])return true;return false}
function stlWalk(x,y){if(!STLW)return false;const L=STLW.get(Math.floor(x/512)*65536+Math.floor(y/512));if(!L)return false;for(const b of L)if(x>b[0]&&x<b[2]&&y>b[1]&&y<b[3])return true;return false}
const stlAt=(x,y)=>{if(!STLG)return null;const L=STLG.get(Math.floor(x/1024)*65536+Math.floor(y/1024));if(!L)return null;for(const S of L){const dx=x-S.x,dy=y-S.y;if(dx*dx+dy*dy<(S.r+120)*(S.r+120))return S}return null};
/* the plaza's ground: the country's paving round the middle, thinning out at the edge */
function stlGround(x,y,r){const S=stlAt(x,y);if(!S||!S.pl)return null;if(S.rm)return rmGround(x,y,r);if(S.ab)return abGround(x,y,r);const dx=x-S.x,dy=y-S.y,d=Math.sqrt(dx*dx+dy*dy)+(ART.vn(x/50,y/50,91)-.5)*60;if(d>S.pl)return null;
 const by=Math.floor(y/14),bx=Math.floor((x+(by&1)*9)/18),G_=STY[S.c].gr;if(d>S.pl-50&&ART.hash(bx,by,93)<(d-S.pl+50)/50)return null;if(y-by*14<2&&r<.7)return C3(shade(G_[0],-18));return C3(G_[Math.floor(ART.hash(bx,by,95)*G_.length)])}
/* drawing: every piece near you, standing in the 3D world */
const SLAMP={lamp:'255,200,110',elfl:'200,240,160',brazier:'255,150,60'};
function stlDraw(px,py){if(!STLG)return;const seen=new Set();for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const L=STLG.get((Math.floor(px/1024)+i)*65536+Math.floor(py/1024)+j);if(L)for(const S of L)seen.add(S)}
 blDraw(px,py); /* the three shrines (world/blessing.js) */flxDraw(px,py); /* flax fields (skills/flax.js) */frmDraw(); /* the farms (skills/farming.js) */guDraw(); /* the Skilling Guild (skills/guild.js) */mbDraw(px,py); /* Marlo's boats (world/marlo-boats.js) */eglDraw(px,py); /* the eagles' roosts (world/travel.js) */
 for(const S of seen)if(S.ab&&Math.abs(S.x-px)<1700*VFR&&Math.abs(S.y-py)<1500*VFR)abLines();
 for(const S of seen)for(const q of S.P){if(Math.abs(q.x-px)>1000*VFR||Math.abs(q.y-py)>820*VFR)continue;if(q.rm){rmPush(q);continue}if(q.ab){abPush(q);continue}const {x,y,k}=q,s=S.c;
  UP3.push({wx:x,wy:q.sy!=null?q.sy:y,f:()=>{OX3=OY3=0;U3(x,y);const yw=CAMYAW+(q.r||0)*Math.PI/2;
   if(k==='h'){if(s==='humans')m3('hs3:'+q.i,()=>house3(q.i),x,y,yw,8,false,{st:1});else m3('sh:'+s+':'+q.i,()=>stlHouse(s,q.i),x,y,yw,8,false,{st:1});if(s!=='forgotten'&&q.i%2)litW(x,y+20,26,60,'255,190,90');return}
   if(k==='eh'){sh3(x,y,30);m3('elft3:'+q.e,()=>elft3(q.e),x,y,CAMYAW,8,false,{st:1});litW(x,y,ELTH+30,90,'200,240,160');return}
   if(k==='wH'||k==='wV'){m3('sw:'+s,SM3['sw:'+s]||(SM3['sw:'+s]=()=>stlWall(s,48)),x,y,CAMYAW+(k==='wV'?Math.PI/2:0),8,false,{st:1});return}
   if(k==='tw'){sh3(x,y,26);m3('stw:'+s,()=>stlTower(s),x,y,CAMYAW,8,false,{st:1});if(s==='forgotten')litW(x,y,50,80,'255,90,40');return}
   if(k==='gate'){m3('sg:'+s,()=>stlGate(s),x,y,yw,8,false,{st:1});return}
   if(k==='keep'){m3('sk:'+s,()=>stlKeep(s),x,y,yw,8,false,{st:1});litW(x,y+52,50,110,q.lit[3]);return}
   if(k==='pad'){m3('spad',stlPad,x,y,CAMYAW,8,false,{st:1});litW(x,y,10,120,'190,140,255');const ph=(performance.now()/1000*.5)%1;for(let j=0;j<4;j++){const p=(ph+j/4)%1;ctx.fillStyle='rgba('+(j%2?'200,160,255,':'255,255,255,')+(1-p)+')';ctx.fillRect(x-16+j*10,y-6-p*80,3,3)}
    if(rlIn(P))return;const t=TPS.find(t_=>t_.pad&&t_.n===S.n),nr=t&&nearTps()===t;U1(x,y);tx(nr?'[E] TELEPORT':'TELEPORT PAD',x,y-52*ZM,'#f8e0a0',10,'center');if(t&&!nr&&!tpsHas(t.id))tx('walk on to attune',x,y-52*ZM+12,'#f8e0a0',10,'center');return}
   if(rlIn(P)&&(k==='cart'||k==='boat'||k==='hearth'))return;if(k==='cart'){sh3(x,y+10,30);m3('scart:'+s,()=>stlCart(STY[s].cart),x,y,CAMYAW+Math.PI/2,8,false,{st:1});const v=VSTOP.find(v_=>v_.kind==='cart'&&v_.n===S.n),nr=v&&vNear()===v;U1(x,y);tx(nr?'[E] CARRIAGE':'CARRIAGE',x,y-60*ZM,'#f8e0a0',10,'center');return}
   if(k==='pier'){m3('spier:'+q.L,()=>stlPier(q.L),x,y,yw,8,false,{st:1});return}
   if(k==='boat'){m3('sboat:'+s,()=>grp3({ry:Math.PI/2},boat3(70,STY[s].bn)),x,y,yw,8,false,{st:1});const v=VSTOP.find(v_=>v_.kind==='boat'&&v_.n===S.n),nr=v&&vNear()===v;if(v){U1(x,y);tx(nr?'[E] BOAT':'BOAT',x,y-70*ZM,'#f8e0a0',10,'center')}return}
   if(k==='hearth'){sh3(x,y,34);m3('shearth',stlHearth,x,y,CAMYAW,8,false,{st:1});litW(x,y,40,150,'255,150,60');const t=performance.now()/1000;for(let j=0;j<5;j++){const p=(t*.7+j/5)%1;ctx.fillStyle='rgba(255,'+(160+j*15)+',60,'+(1-p)+')';ctx.fillRect(x-8+j*4+Math.sin(t*3+j)*3,y-40-p*50,3,3)}return}
   if(k==='light'){m3('slight',stlLight,x,y,CAMYAW,8,false,{st:1});litW(x,y,130,220,'255,230,140');return}
   if(k==='dh'){const w=P&&WO[P.zn]?[WO[P.zn][0]+P.x,WO[P.zn][1]+P.y]:null,R=q.sm?110:200,see=w&&Math.abs(w[0]-x)<R&&w[1]<y-20&&w[1]>y-R-160; /* you behind it (a gate facing north): see through the hill */
    if(see)ctx.globalAlpha=.35;m3('dhill:'+q.i+(q.sm?'s':''),()=>q.sm?grp3({k:.55},dhHill3(q.i)):dhHill3(q.i),x,y,CAMYAW,8,false,{st:1});ctx.globalAlpha=1;return}
   if(k==='dg'){m3('dgate',dhGate3,x,y,yw,8,false,{st:1});const d=S.door,nr=d&&dhNear()===S.dh;U1(x,y);tx(nr?'[E] GO DOWN':S.k==='dcamp'?'THE CAMP, UNDERGROUND':S.n.toUpperCase(),x,y-130*ZM,'#f8e0a0',11,'center');return}
   if(k==='rw'){m3('rw:'+q.rw+':'+q.i,()=>RWM[q.rw](q.i),x,y,yw,8,false,{st:1});return}
   if(k==='ruin'){m3('sru:'+(q.fg?'f':'')+q.i,()=>stlRuin(q.i,q.fg),x,y,yw,8,false,{st:1});return}
   if(q.cm){m3('cm:'+q.cm,CM3[q.cm],x,y,CAMYAW,8,false,{st:1});return}
   if(q.m&&T3M[q.m]){m3('t3:'+q.m,T3M[q.m],x,y,CAMYAW,8,false,{st:1});if(q.lamp)litW(x,y,36,90,q.lc||SLAMP[q.m]||'255,200,110')}}})}
 for(const S of seen)if(Math.abs(S.x-px)<1100*VFR&&Math.abs(S.y-py)<900*VFR)stlFolk(S); /* the townsfolk */
 /* the carriages and boats at the old places */
 if(!RLD)for(const v of VSTOP)if(v.old&&Math.abs(v.wx-px)<1000*VFR&&Math.abs(v.wy-py)<820*VFR){const x=v.wx-36,y=v.wy;UP3.push({wx:x,wy:y,f:()=>{OX3=OY3=0;U3(x,y);if(v.kind==='cart'){sh3(x,y+10,30);m3('scart:'+v.c,()=>stlCart(STY[v.c].cart),x,y,CAMYAW+Math.PI/2,8,false,{st:1})}const nr=vNear()===v;U1(x,y);tx(nr?(v.kind==='cart'?'[E] CARRIAGE':'[E] BOAT'):v.kind==='cart'?'CARRIAGE':'BOAT',x,y-60*ZM,'#f8e0a0',10,'center')}})}}
/* the townsfolk (it2's plan: towns with people): a few in each place, dressed in their country's style, strolling round the square and
   stopping now and then. For show only: on your own screen, Math.random and the clock, never the online world */
const FOLKN={village:5,fort:4,outpost:3,cove:3,lighthouse:1};
function folkSpec(c,i){const r=stlRng(i*7919+c.length*31),pk=L=>L[Math.floor(r()*L.length)],hair={s:Math.floor(r()*4),c:pk(HCOL.slice(0,8))},fem=r()<.5?1:0;
 if(c==='elves')return {hum:1,h:1.05,sk:'#f4e0c4',top:pk(['#3a7a3a','#e8f0e0','#5a8a4a','#c8d8a0']),bot:pk(['#2a4a2a','#4a5a3a','#6a5a3a']),arm:'#f4e0c4',boot:'#4a3a1a',hair:{s:3,c:pk(['#f0e0a0','#e8e8e8','#c89a50','#3a2a1a'])},fem,eye:'#3a8a3a',wp:'fist'};
 if(c==='sand')return {hum:1,h:1,sk:pk(['#d9a874','#e8c090']),top:pk(['#e8d8b0','#f0e8d0','#c8a868','#a85a3a']),bot:pk(['#c8b088','#8a6a4a']),arm:'#d9a874',boot:'#6a4a2a',hood:pk(['#e8d8b0','#c83a2a','#2a5a8a']),eye:'#2a1a10',wp:'fist'};
 if(c==='dwarves')return {hum:1,h:.8,th:1.3,sk:pk(['#eec39a','#e8c090']),top:pk(['#6a4a2a','#4a5a6a','#7a2a1a']),bot:'#3a2a1a',arm:pk(['#eec39a','#e8c090']),boot:'#2a1a10',hair:{s:2,c:pk(['#8a3a1a','#c8641e','#4a3020','#9a9a9a'])},helm:r()<.4?{c:'#8a8a92'}:undefined,belly:'#5a3a1a',eye:'#2a1a10',wp:'fist'};
 if(c==='forgotten')return {hum:1,h:1.05,sk:'#c8b8a8',top:'#2a2224',bot:'#1a1416',arm:'#3a3034',boot:'#0e0a0a',helm:{c:'#3a3034'},eye:'#ff5020',eg:1,wp:r()<.5?'sword':'fist',wc:'#8a8a92'};
 return {hum:1,h:1,sk:pk(SKIN),top:pk(['#8a3a2a','#3a5a8a','#5a7a3a','#c8a868','#e8e0d0','#6a4a7a']),bot:pk(['#4a3a2a','#3a3a4a','#5a4a3a']),arm:pk(SKIN),boot:'#2a1a10',hair,fem,eye:'#2a1a10',wp:'fist'}}
function stlFolk(S){if(RLD||S.tree||S.c==='pirate')return; /* (an elven village's are up in its trees: elFolk) */const n=S.rm?9:FOLKN[S.k],[Cx,Cy]=S.m||[S.x,S.y],in_=S.rm?42:75;if(!n||!V3W)return;const now=performance.now()/1000,R=Math.max(90,(S.pl||150)-20);
 const ok=(x,y)=>!stlBlk(x,y)&&!stlBlk(x,y+10)&&!ibBoxW(x,y,8)&&!ibBoxW(x,y+10,8)&&gSm(x,y,3)<.3&&Math.hypot(x-Cx,y-Cy)<R&&Math.hypot(x-Cx,y-Cy)>in_&&!S.P.some(q=>/^(hearth|light|cart|pad)$/.test(q.k)&&Math.abs(q.x-x)<48&&Math.abs(q.y-y)<48); /* not in the well, fountain or hearth in the middle, nor on the pad or the carriage */
 const pick=f=>{for(let t=0;t<20;t++){const a=Math.random()*Math.PI*2,d=Math.random()*R,x=Cx+Math.cos(a)*d,y=Cy+Math.sin(a)*d;if(ok(x,y)){f.tx=x;f.ty=y;return}}f.tx=f.x;f.ty=f.y};
 if(!S.F){S.F=[];for(let i=0;i<n;i++){const f={i,x:Cx,y:Cy,sp:folkSpec(S.c,stlHash(S.n)+i),w:0,wk:0,a:Math.PI/2};pick(f);f.x=f.tx;f.y=f.ty;pick(f);S.F.push(f)}S.ft=now}
 const dt=Math.min(.1,now-S.ft);S.ft=now;
 for(const f of S.F){let mv=false;if(f.w>0)f.w-=dt;else{const dx=f.tx-f.x,dy=f.ty-f.y,d=Math.hypot(dx,dy);if(d<4){f.w=2+Math.random()*6;pick(f)}else{const st=Math.min(d,38*dt),nx=f.x+dx/d*st,ny=f.y+dy/d*st;if(ok(nx,ny)){f.x=nx;f.y=ny;f.a=Math.atan2(dy,dx);f.wk+=st*.18;mv=true}else{f.w=1;pick(f)}}}
  const x=f.x,y=f.y,K='folk:'+S.c+':'+stlHash(S.n)+':'+f.i,fr=fr3(mv,f.wk);UP3.push({wx:x,wy:y+10,f:()=>{OX3=OY3=0;U3(x,y+10);sh3(x,y+10,8);m3(K,po=>hum3(f.sp,po),x,y+10,yaw3(Math.cos(f.a),Math.sin(f.a)),fr,false)}})}}
