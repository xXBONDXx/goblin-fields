/* ---- the skill masters' own buildings (it2, 2026-12-22, item 27 of the #suggestions list: "the respective skill masters should be in their own
   building near their current areas with some of their stations"; it2's answers 1a 2a 3a 4a). The buildings themselves are in IB (3d/buildings.js,
   the small shops' sm lines): Jack's lumberjack lodge and Dorrin's miner's hut in the quarry, Old Marlo's fisherman's hut at the port, Tobias's
   hunter's lodge at the Lakeside. Here: their colours (IBS), back walls (IBDEC), counters and furniture (IBM) */
Object.assign(IBS,{
 hs:{wall:'#6a5e50',beam:'#2a2018',door:'#3a2a1c',frame:'#16100c',base:'#4a463e',trim:'#2a2018',roof:'#3a4a30',pl:['#5a4a3a','#524434','#625040','#5c4c3c'],rug:['#5a2a1a','#a87a3a']}, /* Harrow's, in the Dark Oak Forest (world/quest-stories.js) */
 lj:{wall:'#b08a5a',beam:'#4a2e14',door:'#5a3a1e',frame:'#2a1a0c',base:'#6a645a',trim:'#4a2e14',roof:'#5a6a2e',pl:['#8a6038','#7e5632','#94683e','#83592f'],rug:['#7a2a1a','#d8b878']},
 mn:{wall:'#9a948a',beam:'#3a342e',door:'#4a3a2a',frame:'#1e1a16',base:'#5a564e',trim:'#3a342e',roof:'#5a5048',pl:['#6a6258','#625a50','#726a60','#665e54'],rug:['#5a4a3a','#c8a050']},
 mo:{wall:'#c8bca0',beam:'#3a5a6a',door:'#3a5a7a',frame:'#1e2a34',base:'#7d776b',trim:'#3a5a6a',roof:'#3a5a7a',pl:['#9a8460','#8e7a58','#a48c68','#94805c'],rug:['#2a4a6a','#e0d8c0']},
 tr:{wall:'#a8865a',beam:'#3a2a18',door:'#4a3018',frame:'#24180c',base:'#6a645a',trim:'#3a2a18',roof:'#4a5a2a',pl:['#7a5634','#70502e','#825c38','#76532f'],rug:['#5a3a1e','#c8a878']}});
/* back walls: crossed axes and a saw; pickaxes and a lantern; a net and a mounted fish; antlers and pelts */
Object.assign(IBDEC,{
 hs(q){q.i('n',-16,0,q.zi,16,30,q.zi+7,'#4a463e');q.i('n',-10,4,q.zi+7,10,20,q.zi+7.6,'#1a100c');q.i('n',-8,4,q.zi+7.6,8,12,q.zi+8.2,'#ff8a30',1);q.i('n',-5,12,q.zi+7.6,5,16,q.zi+8.2,'#ffd060',1);q.i('n',-9,30,q.zi,9,40,q.zi+6,'#3e3a34');for(const x of [-52,-42,-32,32,42,52]){q.i('n',x-.8,12,q.zi,x+.8,28,q.zi+1.2,'#5a3a1e');q.i('n',x-3.4,26,q.zi+1.2,x+3.4,31,q.zi+3.4,'#7a7a84')}},
 lj(q){const t=q.st.trim;for(const s of [-1,1]){const x=s*36;q.i('n',x-1,10,q.zi,x+1,34,q.zi+1.6,'#6a4424');q.i('n',x-6,28,q.zi+1.6,x+6,34,q.zi+2.4,'#9a9aa4');q.i('n',x-1.4,10,q.zi+1.6,x+1.4,12,q.zi+2.2,'#4a2e1a')}
  q.i('n',-14,18,q.zi,14,22,q.zi+1,'#b8b8c0');for(let k=0;k<7;k++)q.i('n',-13+k*4,16,q.zi+1,-11+k*4,18,q.zi+1.4,'#9a9aa4');q.i('n',14,17,q.zi,22,23,q.zi+2,'#6a4424');
  for(const x of [-62,48])for(let k=0;k<3;k++)q.pt('n',x+7,lat3(x+7,4+k*7,q.zi+4,3.4,3.4,12,8,'#8a6038'))},
 mn(q){for(const x of [-46,-34,34,46]){q.i('n',x-1,8,q.zi,x+1,30,q.zi+1.4,'#5a3a1e');q.i('n',x-7,28,q.zi+1.4,x+7,31,q.zi+2.4,'#8a8a92')}
  q.i('n',-4,24,q.zi,4,34,q.zi+5,'#3a3a40');q.i('n',-2.6,25,q.zi+5,2.6,32,q.zi+5.4,'#ffd060',1);
  for(const [x,c] of [[-14,'#b87333'],[-6,'#8a8a8a'],[6,'#c8a030'],[14,'#6a7a9a']])q.i('n',x-3,10,q.zi,x+3,15,q.zi+4,c)},
 mo(q){for(let k=0;k<6;k++){q.i('n',-60+k*8,8,q.zi,-59+k*8,36,q.zi+.8,'#c8b890')}for(let k=0;k<4;k++)q.i('n',-62,12+k*7,q.zi,-18,13+k*7,q.zi+.8,'#c8b890');
  q.i('n',16,20,q.zi,52,26,q.zi+1,'#6a4424');q.pt('n',34,sph3(34,30,q.zi+3,9,'#6a8aa8',{sx:1.9,sy:.7,n:10,m:5}));q.i('n',50,26,q.zi+1,56,34,q.zi+3,'#6a8aa8')},
 tr(q){for(const s of [-1,1]){const x=s*40;q.i('n',x-10,10,q.zi,x+10,34,q.zi+1,s<0?'#8a6a4a':'#a8805a');q.i('n',x-7,12,q.zi+1,x+7,32,q.zi+1.4,s<0?'#a8865a':'#c8a070')}
  q.i('n',-8,24,q.zi,8,28,q.zi+3,'#5a3a1e');for(const s of [-1,1]){q.i('n',s*4-1,28,q.zi+2,s*4+1,38,q.zi+3,'#e8dcc0');q.i('n',s*8-1,32,q.zi+2,s*4,34,q.zi+3,'#e8dcc0')}}});
/* counters, and props from the town's models */
Object.assign(IBM,{
 cntJ:()=>[].concat(IBM.cnt(),grp3({x:-30,y:16.5,ry:.3},box3(-1,0,-1,1,3,1,'#6a4424'),box3(-12,1,-.8,12,2.6,.8,'#6a4424'),box3(10,0,-3,16,4,3,'#9a9aa4')),lat3(14,16.5,0,4,4,7,8,'#8a6038'),lat3(24,16.5,2,3.4,3.4,6,8,'#94683e')),
 cntD:()=>[].concat(IBM.cnt(),sph3(-30,19,0,4,'#b87333',{n:7,m:5}),sph3(-20,18.6,2,3.4,'#8a8a8a',{n:7,m:5}),sph3(-10,19,-1,3.6,'#c8a030',{n:7,m:5}),grp3({x:20,y:17,rz:.2},box3(-1,0,-1,1,16,1,'#5a3a1e'),box3(-7,14,-1.2,7,17,1.2,'#8a8a92'))),
 cntM:()=>[].concat(IBM.cnt(),sph3(-28,18.4,0,4,'#7a9ab8',{sx:2.2,sy:.55,n:10,m:5}),sph3(-12,18.4,2,3.4,'#c88060',{sx:2.1,sy:.55,n:10,m:5}),lat3(20,16.5,0,6,5,4,10,'#a8865a'),sph3(20,21,0,4.6,'#c8b890',{sy:.5,n:9,m:5})),
 cntT:()=>[].concat(IBM.cnt(),box3(-40,16.5,-5,-18,18,5,'#8a6a4a'),box3(-36,18,-4,-22,19.4,4,'#a8865a'),box3(6,16.5,-4,26,19,4,'#5a5a62'),box3(8,19,-3,24,20,3,'#7a7a82')),
 logsI:()=>T3M.logs(),stumpI:()=>T3M.stump(),oreI:()=>T3M.ore(),heapI:()=>T3M.heap(),qbarrelI:()=>T3M.qbarrel(),stavesI:()=>T3M.staves()});
/* the stations that moved out of the workshop to their masters (3a): the woodworking bench by Jack's lodge, the potter's wheel and kiln by the
   quarry's clay pit, the fletching bench by Tobias's lodge. WST[k].z = the area they're in; they work through nearStation as before */
Object.assign(WST.wood,{z:9,x:710,y:350});Object.assign(WST.potter,{z:9,x:180,y:470});Object.assign(WST.kiln,{z:9,x:90,y:480});Object.assign(WST.fletch,{z:1,x:360,y:420});
const WSTO=new Set([9,1,6]); /* the areas that draw and wall off the stations standing in them (the workshop, the Dark Oak Forest and the treetops do their own) */
/* Old Marlo's cooking range by his hut: cook your catch on it (nearFire) */
const RANGE=[{z:6,x:330,y:240}];
function wstBlk(z,x,y){for(const k in WST){const s=WST[k];if(s.z!==z)continue;if(x>s.x-32&&x<s.x+32&&y>s.y-30&&y<s.y+6)return true}for(const r of RANGE)if(r.z===z&&x>r.x-26&&x<r.x+26&&y>r.y-22&&y<r.y+6)return true;return false}
function wstDraw(z){if(!WSTO.has(z))return;const L=[];for(const k in WST){const q=WST[k];if(q.z!==z)continue;L.push({k:T3M[k]?k:'wbench',x:q.x,y:q.y,sh:22,lab:q.n.toUpperCase(),lh:k==='kiln'?50:40,ly:q.y,
  fx:k==='kiln'?(x,y)=>{U3(x,y+17);fireFx(x,y+17,5,.7,false);litW(x,y+17,8,110,'255,140,60');smoke3(x,y-8,52,.7)}:0})}
 for(const r of RANGE)if(r.z===z)L.push({k:'brazier',x:r.x,y:r.y,sh:20,lab:'COOKING RANGE',lh:44,ly:r.y,fx:(x,y)=>{U3(x,y);fireFx(x,y-14,6,.8,false);litW(x,y-14,14,120,'255,140,60')}});
 if(L.length)stand3(z,L)}
/* Aurelia's house (IB 'cr'): the sewing and gemsetting benches stand inside it (z 15 set: the workshop's own drawing leaves them to the house) */
Object.assign(WST.sew,{z:15,x:470,y:380});Object.assign(WST.gem,{z:15,x:610,y:380});
IBS.cr={wall:'#e0d4c0',beam:'#5a3a6a',door:'#6a3a7a',frame:'#2a1830',base:'#8a8478',trim:'#5a3a6a',roof:'#6a3a7a',pl:['#a07a5a','#946e50','#aa8462','#9a7456'],rug:['#6a3a7a','#e8d8b0']};
IBDEC.cr=q=>{const C=['#c83a3a','#3a6ac8','#e8c040','#3a9a5a','#9a4ac8','#e8e0d0'];for(const s of [-1,1]){const a=s<0?-96:52,b=a+44;q.i('n',a,12,q.zi,b,13.4,q.zi+6,q.st.trim);q.i('n',a,26,q.zi,b,27.4,q.zi+6,q.st.trim);
  for(let k=0;k<5;k++){const x=a+3+k*8.4;q.i('n',x,13.4,q.zi+.6,x+6.6,19,q.zi+5,C[(k+(s>0?2:0))%6]);q.i('n',x,27.4,q.zi+.6,x+6.6,32,q.zi+5,C[(k+3)%6])}}
 q.i('n',-30,16,q.zi,30,36,q.zi+1.2,'#4a2e3a');q.i('n',-28,18,q.zi+1.2,28,34,q.zi+1.6,'#2a1a24');for(let k=0;k<6;k++){const x=-22+k*8.6;q.pt('n',x,sph3(x,24+(k%2)*4,q.zi+2.4,2,['#e83a5a','#3ac8e8','#e8d040','#5ae87a','#c86aff','#ffffff'][k],{n:6,m:4}))}};
Object.assign(IBM,{cntC:()=>[].concat(IBM.cnt(),box3(-40,16.5,-5,-14,18,5,'#9a4ac8'),box3(-38,18,-4,-16,19.2,4,'#c88ae8'),lat3(14,16.5,0,3,3,5,8,'#8a8a96'),sph3(26,19,0,3,'#3ac8e8',{n:7,m:5})),sewI:()=>T3M.sew(),gemI:()=>T3M.gem()});
/* Marcus's smithy in the forge (it2, 2026-12-22, item 27, 4a): a timber shop on the east side with a big open front, a stone hearth and chimney at the back
   (a second furnace: FORGE2, nearForge), the anvil by the hearth, the trough and grindstone inside, weapon racks on the back wall, Marcus at a counter.
   Shown by forge3 (3d/town.js) through smithy3(); solid through smBlk (forgeOK). Its box: x 470..730, y 150..300, open towards +y */
const FORGE2={x:600,y:178},SMTH=[[470,150,730,166],[470,150,482,300],[718,150,730,300],[566,150,634,196],[517,214,573,242],[478,258,522,284],[688,292,716,312],[626,244,708,264],[472,166,560,194],[650,166,720,194]];
const smBlk=(x,y)=>SMTH.some(([a,b,c,d])=>x>a&&x<c&&y>b&&y<d);
function smithy3(){const tim='#6a4424',dk='#4a2e18',st='#8a8478',st2='#6e6a62',rf='#5a3a24';
 const back=()=>{const F=[],a=(...L)=>{for(const q of L)F.push(...q)};
  for(let i=0;i<13;i++)a(box3(-130+i*20,0,-10,-110+i*20,60,-2,i%2?tim:'#744c2a'));a(box3(-132,0,-11,-126,64,-1,dk),box3(126,0,-11,132,64,-1,dk),box3(-132,26,-11,132,30,-1,dk));
  for(const s of [-1,1]){const x0=s<0?-130:122;a(box3(x0,0,-10,x0+8,60,60,tim),box3(x0-1,0,58,x0+9,62,64,dk),box3(x0,0,60,x0+8,22,140,'#744c2a'),box3(x0-1,20,60,x0+9,24,140,dk),box3(x0-1,0,136,x0+9,24,142,dk))}
  for(let k=0;k<4;k++)a(grp3({y:66-k*4.6,z:k*18-2,rx:.24},box3(-140,0,-12,140,3,12,k%2?rf:shade(rf,-12))));
  a(box3(-32,0,0,32,26,34,st),box3(-34,0,32,34,6,38,st2),box3(-20,4,33.6,20,20,34.8,'#1a1010'),box3(-15,4,34,15,8,35.2,'#ff7a20'),box3(-10,8,34.2,10,11,35.4,'#ffc860'),
   box3(-38,26,-4,38,34,38,st2),box3(-30,34,-4,30,46,30,st),box3(-20,46,-8,20,128,20,st),box3(-24,126,-12,24,134,24,st2));
  for(let k=0;k<8;k++){const y=50+k*10;a(box3(-20.4,y,-8,20.4,y+1,20.4,st2))}
  [[-96,'#3a3a40'],[-84,'#5a5a62'],[-72,'#3a3a40'],[86,'#5a5a62'],[98,'#3a3a40']].forEach(([x,c])=>a(box3(x-1,30,-2,x+1,50,0,c),box3(x-4,30,-2,x+4,34,0,c)));
  a(box3(30,0,86,106,15,102,tim),box3(28,15,84,108,18,104,'#8a5e34'));['#c08040','#8a8a92','#f0c828','#6070e0'].forEach((c,i)=>{const x=44+i*16;a(box3(x-5,18,90,x+5,20.4,97,shade(c,-22)),box3(x-4,20.4,91,x+4,22.4,96,c))});
  return F};
 const front=()=>{const F=[],a=(...L)=>{for(const q of L)F.push(...q)};for(const x of [-131,125])a(box3(x,0,-4,x+7,50,2,dk),box3(x-2,0,-6,x+9,4,4,st2),grp3({x:x+3.5,y:40,z:-1,rz:x<0?-.7:.7},box3(-1.6,0,-1.6,1.6,22,1.6,dk)));
  a(box3(-134,44,-6,134,54,2,tim),box3(-134,43,-6.4,134,45,2.4,dk));return F};
 const hot=()=>!!(SMP&&SMP.k==='f'&&P&&P.zn===14);
 return [{k:'smithyB',x:600,y:160,mk:back,sh:40,lab:'SMITHY',lh:140},{k:'smithyF',x:600,y:226,mk:front,sh:0},
  {k:'none',x:600,y:195,mk:()=>[],fx:(x,y)=>{const h=hot();fireFx(x,y,6,h?1.3:1,h);litW(x,y,10,h?190:140,'255,140,60')}},
  {k:'none',x:600,y:160,mk:()=>[],fx:()=>smoke3(600,146,134,.9)},
  {k:'rack',x:516,y:182},{k:'shield',x:686,y:184},{k:'fanvil',x:ANVIL.x,y:ANVIL.y-14,sh:22},{k:'trough',x:500,y:272},{k:'fgrind',x:702,y:304,sh:10}]}
