/* ===== places BB added to it2's map (it2, 2026-12-17) =====
   WPLACE is made from it2's map picture by tools/worldmap (don't edit it by hand); these are added to it at load, before settlements.js
   lays the places out. [name, kind, country (its style), at (picture px), pier]. Ruins of the Forgotten: black basalt, spikes and red fire,
   with guards (FGRD) and dig sites (FGDIG) added in inns-and-teleport-stones.js */
const BBPL=[['Ashfall Ruins','ruins','forgotten',[110,272],null],['The Basalt Hall','ruins','forgotten',[430,358],null],
 ['Cinderspire Ruins','ruins','forgotten',[1035,568],null],['Blackthorn Ruins','ruins','forgotten',[1180,622],null]];
for(const p of BBPL)WPLACE.push(p);
/* the Icewind Wilderness's igloo camp (it2 3a, 2026-12-17): kind 'camp', style 'ice': igloos round a fire, drying racks of fish */
BBPL.push(['Snowhollow Camp','camp','ice',[640,200],null]);WPLACE.push(BBPL[BBPL.length-1]);
function iglooM(i){const F=[],r=k=>ART.hash(i,k,341),R=34+r(1)*8,sn='#eef4f8',bl='#c8dce8';
 F.push(...dome3(0,R,R*.82,sn,14,5)); /* the dome */
 for(let j=1;j<4;j++){const y=R*.82*Math.sin(j/4*Math.PI/2),rr=R*Math.cos(j/4*Math.PI/2)+.4;F.push(...lat3(0,y-.5,0,rr,rr,1,14,bl))} /* the courses of blocks */
 F.push(...grp3({z:R-4},box3(-11,0,0,11,16,18,sn),box3(-12,15,0,12,18,19,bl),box3(-7,0,18.2,7,12,18.6,'#2a3a48'))); /* the way in */
 return grp3({k:1},F)}
T3M.dryrack=()=>{const F=[],w='#6a4a30';for(const x of [-26,26])F.push(...box3(x-1.5,0,-1.5,x+1.5,34,1.5,w));F.push(...box3(-30,32,-1.2,30,34.4,1.2,w),...box3(-30,22,-1,30,23.6,1,w));
 for(let i=0;i<7;i++){const x=-22+i*7.3;F.push(...box3(x-1.6,(i%2?20:30)-12,-.8,x+1.6,i%2?20:30,.8,i%3?'#c8a07a':'#b88a6a'))}return F}; /* fish hung up to dry */
/* Emerald Reach (it2 4a, 2026-12-17): Emerald Watch, a friendly fort town, and the pirates' stronghold on the south-east coast (hostile:
   no safe ground, pad, carriage, inn or trader; its pirates and Captain Redtide are in HUNT, inns-and-teleport-stones.js) */
BBPL.push(['Emerald Watch','fort','humans',[1272,985],[1254,985]],['Redtide Stronghold','fort','pirate',[1340,998],[1345,996]]);WPLACE.push(...BBPL.slice(-2));
/* ruined keeps and a ruined fort (it2's second drawing, 2026-12-17; 5a): broken walls and towers, overgrown, safe ground, nobody there.
   Kinds 'rkeep' / 'rfort', laid out by rwLay (settlements.js calls it); pieces carry rw = which model in RWM (drawn by settlements.js) */
BBPL.push(['Greywater Keep','rkeep','none',[161,174],null],['Gullrock Keep','rkeep','none',[200,158],null],['Fort Thornmoor','rfort','none',[203,198],null]);WPLACE.push(...BBPL.slice(-3));
const RWC=['#8e8a80','#9a968c','#847e74'],RWMS='#5e7e3a',RWIV='#3e6a2e';
function rwIvy(F,x0,x1,z,top,k,i){for(let x=x0;x<x1;x+=5){const r=ART.hash(i,k+x,353);if(r<.45)continue;const h=top(x)*(.3+r*.6);F.push(...box3(x,top(x)-h,z,x+3+r*3,top(x)-1,z+.6,r<.7?RWIV:RWMS))}}
const RWM={
 wall:i=>{const F=[],r=k=>ART.hash(i,k,349),c=RWC[i%3],top=x=>14+r(10+Math.floor((x+24)/8))*36;
  for(let x=-24;x<24;x+=8){const h=top(x);F.push(...box3(x,0,-7,x+8,h,7,shade(c,(x&8)?-6:4)));if(r(30+x)<.5)F.push(...box3(x,h,-7,x+8,h+2,7,RWMS))}
  F.push(...box3(-24.5,0,-8,24.5,5,8,shade(c,-14)));rwIvy(F,-24,24,7,top,40,i);
  for(let k=0;k<4;k++){const x=(r(60+k)-.5)*50,z=8+r(70+k)*10,s=3+r(80+k)*4;F.push(...box3(x-s,0,z-s,x+s,s*1.1,z+s,shade(c,-8+k*4)))}return F},
 tower:i=>{const F=[],r=k=>ART.hash(i,k,351),c=RWC[i%3],h=26+r(1)*46;F.push(...lat3(0,0,0,24,21,h,12,c),...lat3(0,h,0,21,15,2,12,'#3a3630'));
  for(let k=0;k<12;k++){if(r(10+k)<.35)continue;const a=k*Math.PI/6,hh=4+r(20+k)*16;F.push(...box3(Math.cos(a)*20-4,h,Math.sin(a)*20-4,Math.cos(a)*20+4,h+hh,Math.sin(a)*20+4,shade(c,(k&1)?6:-6)))}
  for(let k=0;k<5;k++){const a=r(40+k)*Math.PI*2,hh=h*(.3+r(50+k)*.6);F.push(...box3(Math.cos(a)*23.5-3,h-hh,Math.sin(a)*23.5-3,Math.cos(a)*23.5+3,h,Math.sin(a)*23.5+3,k&1?RWIV:RWMS))}
  for(let k=0;k<6;k++){const a=r(60+k)*Math.PI*2,d=28+r(70+k)*18,s=3+r(80+k)*5;F.push(...box3(Math.cos(a)*d-s,0,Math.sin(a)*d-s,Math.cos(a)*d+s,s*1.1,Math.sin(a)*d+s,shade(c,-10+k*3)))}return F},
 keep:i=>{const F=[],r=k=>ART.hash(i,k,355),c=RWC[i%3],T=8;F.push(...box3(-64,0,-52,64,3,52,shade(c,-22)));
  const run=(ax,az,bx,bz,h0,h1,gap,k0)=>{const L=Math.hypot(bx-ax,bz-az),n=Math.round(L/8);for(let j=0;j<n;j++){const t=(j+.5)/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t;if(gap&&Math.abs(x)<16&&z>0)continue;
    const h=Math.max(6,(h0+(h1-h0)*t)*(.55+r(k0+j)*.45)),sx=ax===bx?T/2:L/n/2,sz=ax===bx?L/n/2:T/2;F.push(...box3(x-sx,0,z-sz,x+sx,h,z+sz,shade(c,(j&1)?-6:4)));
    if(r(k0+j+300)<.4)F.push(...box3(x-sx-.6,h*(.4+r(k0+j+400)*.4),z-sz-.6,x+sx+.6,h,z+sz+.6,r(k0+j+500)<.5?RWIV:RWMS))}};
  run(-60,-48,60,-48,96,70,0,0);run(-60,-48,-60,48,90,26,0,100);run(60,-48,60,48,60,36,0,200);run(-60,48,60,48,40,58,1,300); /* the back stands tallest; one side has mostly fallen */
  F.push(...box3(-16,30,46,16,36,50,shade(c,-4)));
  for(const [x,z,h] of [[-62,-50,110],[62,-50,70],[-62,50,52],[62,50,24]])F.push(...lat3(x,0,z,13,11,h*(.7+r(x+z)*.3),8,shade(c,6)));
  for(let k=0;k<12;k++){const x=(r(600+k)-.5)*100,z=(r(700+k)-.5)*80,s=4+r(800+k)*7;F.push(...box3(x-s,0,z-s,x+s,s*1.2,z+s,shade(c,-12+k*2)))} /* fallen stone inside */
  F.push(...sph3(-24,10,-20,16,'#4e7a34',{n:8,m:5}),...sph3(20,8,12,12,'#5a8a3c',{n:8,m:5}),...lat3(30,0,-26,3,2,40,5,'#5a3e26'),...sph3(30,46,-26,20,'#467a30',{n:8,m:5})); /* a tree grows inside */
  return F}};
function rwLay(S,cx,cy,fr,R_,put,solid,free){const fort=S.k==='rfort',hx=fort?290:170,hy=fort?230:140,gd=fr,th=9;
 const seg=(x0,y0,x1,y1,v,gap)=>{const L=Math.abs(x1-x0+y1-y0),n=Math.round(L/48);for(let i=0;i<n;i++){const t=(i+.5)/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;if(gap&&Math.abs(v?y-cy:x-cx)<56)continue;const q=R_();
   if(q<.22){if(q<.12)put(S,'ruin',x,y,{i:Math.floor(R_()*97),r:v});continue} /* fallen: a heap of stone, or nothing */
   put(S,'rw',x,y,{rw:'wall',i:Math.floor(R_()*999),r:v});if(v)solid(S,x-th,y-24,x+th,y+24);else solid(S,x-24,y-th,x+24,y+th)}};
 const sides=[[cx-hx,cy+hy,cx+hx,cy+hy,0,gd===0],[cx-hx,cy-hy,cx+hx,cy-hy,0,gd===2],[cx-hx,cy-hy,cx-hx,cy+hy,1,gd===3],[cx+hx,cy-hy,cx+hx,cy+hy,1,gd===1]];
 for(const [x0,y0,x1,y1,v,gap] of sides)seg(x0,y0,x1,y1,v,gap);
 for(const [x,y] of [[cx-hx,cy-hy],[cx+hx,cy-hy],[cx-hx,cy+hy],[cx+hx,cy+hy]]){if(R_()<.2){put(S,'ruin',x,y,{i:Math.floor(R_()*97)});continue}solid(S,x-24,y-24,x+24,y+24);put(S,'rw',x,y,{rw:'tower',i:Math.floor(R_()*999)})}
 const kx=fort?cx-(gd===1?110:gd===3?-110:0):cx,ky=fort?cy-(gd===0?70:gd===2?-70:0):cy-10; /* the keep's shell: its door is to the south, and you can walk in */
 put(S,'rw',kx,ky,{rw:'keep',i:stlHash(S.n)%999});for(const b of [[-64,-52,64,-44],[-64,-52,-56,52],[56,-52,64,52],[-64,44,-16,52],[16,44,64,52]])solid(S,kx+b[0],ky+b[1],kx+b[2],ky+b[3]);
 for(let q=0;q<(fort?26:12);q++){const a=R_()*Math.PI*2,rr=60+R_()*(Math.max(hx,hy)+60),x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr*.85,m=['bush','bush','stump','rock','bush','logs'][q%6];if(free(x-14,y-14,x+14,y+14,20))put(S,'t3:'+m,x,y,{m})} /* overgrown */
 for(let q=0;q<(fort?6:3);q++){const a=R_()*Math.PI*2,rr=hx*.5+R_()*hx*.4,x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr*.8;if(free(x-40,y-10,x+40,y+10,20))put(S,'ruin',x,y,{i:Math.floor(R_()*97),r:R_()<.5?0:1})}
 S.safe=1}
/* three new human towns (it2's second drawing, 2026-12-17; 2a): Gullhaven, the port in the north bay (its pier and boat), Crossway where the
   middle roads meet, and Fernford east of the elven grove. Villages like Pinebrook: an inn, a pad, a carriage, a trader stop (trader.js) and
   their folk and shops in npcs/ (gullhaven-*, crossway-*, fernford-*). nw = laid out with the new roads (settlements.js) */
/* the dwarven towns' gates (it2's second drawing; 3a): each town is a hall under the ground (world/dwarf-halls.js), its gate in a hillside where the
   road ends. The Ashen Cliffs camp went down too: its gate stands where the camp was. DHNM = the halls in order (S.dh) */
const DHNM=['Stonedeep','Hammerhold','Emberdelve','Ashen Cliffs camp'];
BBPL.push(['Stonedeep','dgate','dwarves',[1055,462],null,1],['Hammerhold','dgate','dwarves',[1298,516],null,1],['Emberdelve','dgate','dwarves',[1303,758],null,1],['Ashen Cliffs camp','dcamp','dwarves',[1353,454],null]);WPLACE.push(...BBPL.slice(-4));
BBPL.push(['Gullhaven','village','humans',[512,80],[526,76],1],['Crossway','village','humans',[669,315],null,1],['Fernford','village','humans',[565,670],null,1]);WPLACE.push(...BBPL.slice(-3));
