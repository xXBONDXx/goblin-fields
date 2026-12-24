/* ===== farms (it2, 2026-12-23: "farms: grow your own crops or pick from NPC farms, for better cooking") =====
   Two farms, by the town and by Fernford, laid out alike: 8 of the farmer's beds, where anyone may help themselves, and 6 plots of your own to plant. All on your
   own computer, like every gathering spot (GSP, flax.js). What you've planted is in G.farm['<farm>:<plot>'] = {k: crop, at: when (Date.now), n: how many are left},
   so it grows while you're away. Crops, seeds and meals: data/farm-items.js. The ground stays clear and flat because treeOK says no (frmIn). Nothing is solid */
const FRMB=['potato','carrot','onion','cabbage','tomato','corn','pumpkin','potato']; /* the farmer's beds */
/* a bed: {k:'crop', c: what grows in it, own: 'farm:plot' for one of yours, x, y in world coordinates, n: picks left, dt: regrow} */
const FRMS=FRM.map((f,i)=>FRMB.map((c,j)=>({k:'crop',c,x:f.x+75+(j%4)*112,y:f.y+75+(j>>2)*88,n:4,dt:0})).concat([0,1,2,3,4,5].map(j=>({k:'crop',own:i+':'+j,x:f.x+75+(j%3)*112,y:f.y+265+Math.floor(j/3)*78,n:0,dt:0}))));
/* how much each dish heals: a third more than the food in it, and always at least 2 more than the best plain food you can cook at its level */
const mealBest=lv=>Math.max(...Object.values(COOKR).filter(r=>r.lv<=lv).map(r=>FOOD[r.o.slice(2)].h));
for(const r of MEALR){if(r.b)r.h=Math.max(Math.round(FOOD[r.b].h*1.33),mealBest(r.lv)+2+Math.floor(Math.max(0,r.lv-50)/8));r.xp=20+Math.round(r.lv*3.5);FOOD[r.k].h=r.h;FOOD[r.k].c=Math.round(1.2*r.need.reduce((s,[q,n])=>s+n*(q[0]==='f'?FOOD[q.slice(2)].c:iPrice(q)),0))}
function frmNear(R){if(!flxOut())return [];const x=WO[P.zn][0]+P.x,y=WO[P.zn][1]+P.y;for(let i=0;i<FRM.length;i++){const f=FRM[i];if(x>f.x-R&&x<f.x+FRMW+R&&y>f.y-R&&y<f.y+FRMH+R)return FRMS[i].filter(g=>Math.abs(g.x-x)<R&&Math.abs(g.y-y)<R)}return []}
/* your plot: what's in it, or null; and how far it has grown (0 to 1) */
const frmPl=g=>{const q=G.farm&&G.farm[g.own];return q&&CROP[q.k]&&q.n>0?q:null},frmGr=q=>Math.max(0,Math.min(1,(Date.now()-q.at)/(CROP[q.k].t*6e4)));
const frmLeft=q=>{const s=Math.max(0,Math.ceil(CROP[q.k].t*60*(1-frmGr(q))));return s>=60?Math.ceil(s/60)+' min':s+' s'};
const frmC=g=>g.own?(frmPl(g)||{}).k||'':g.c;
/* what [E] does here, and what it says */
function frmHint(g){if(!g.own)return g.dt>0?'Picked clean: it will grow back soon':bl('cook')<CROP[g.c].lv?CROP[g.c].n+': needs Cooking '+CROP[g.c].lv:'[E] pick '+cropPl(g.c);
 const q=frmPl(g);return !q?'[E] plant something in your plot':frmGr(q)<1?'Your '+cropPl(q.k)+': ready in '+frmLeft(q):'[E] pick your '+cropPl(q.k)}
const cropPl=k=>({potato:'potatoes',tomato:'tomatoes',corn:'sweetcorn'})[k]||(CROP[k].herb!=null?CROP[k].n.toLowerCase():k+'s');
function frmUse(g){const q=g.own&&frmPl(g);if(g.own&&!q){const L=CROPK.concat(HERK).filter(k=>hasN('F:sd_'+k)>0);if(!L.length)return note('This plot is yours to plant. The farmer here sells seeds.',3);
  return openMenu('Plant what?',L.map(k=>[CROP[k].n+' ('+hasN('F:sd_'+k)+') - '+CROP[k].t+' min'+(bl(crSk(k))<CROP[k].lv?' - '+SK[crSk(k)]+' '+CROP[k].lv:''),()=>frmPlant(g,k)]).concat([['Cancel',()=>{}]]))}
 if(q&&frmGr(q)<1)return note('Your '+cropPl(q.k)+' will be ready in '+frmLeft(q)+'.',2.5);if(!g.own&&g.dt>0)return note('Picked clean: it will grow back soon.',2);
 const k=frmC(g);if(bl(crSk(k))<CROP[k].lv)return note('You need '+SK[crSk(k)]+' level '+CROP[k].lv+' to pick '+cropPl(k)+'.',3);
 GTH={g,w:0};CHP=FSH=MNP=CKP=SMP=CRP=null}
function frmPlant(g,k){if(nearGsp()!==g||frmPl(g))return;if(bl(crSk(k))<CROP[k].lv)return note('You need '+SK[crSk(k)]+' level '+CROP[k].lv+' to grow '+cropPl(k)+'.',3);if(takeId('F:sd_'+k,1)<1)return;
 if(!G.farm)G.farm={};G.farm[g.own]={k,at:Date.now(),n:frmN(k)};sfx('click');burst(P.x,P.y+6,8,['#6a4a2a','#8a6a3a'],50,.4,120);note('Planted! Your '+cropPl(k)+' will be ready in '+CROP[k].t+' minutes, even while you\'re away.',3.5);save()}
/* one picked (craftUpdate, crafting.js) */
function frmPick(g){const q=g.own&&frmPl(g),k=frmC(g),id=k&&crId(k),sk=k&&crSk(k);if(!k||g.dt>0||g.own&&(!q||frmGr(q)<1)){GTH=null;return}
 if(!(sk==='pharm'?gotIt(id):invAdd(id))){note('Your inventory is full!');GTH=null;return}if(evHarv()&&invAdd(id))splat(P.x,P.y-62,'Harvest! +1','#ffe080');
 G.log[id]=1;G.xp[sk]+=sxp(sk,4+Math.round(CROP[k].lv*.5));lvl(sk);splat(P.x,P.y-48,'+1 '+CROP[k].n.toLowerCase(),CROP[k].c);sfx('click');
 if(q){if(--q.n<=0){delete G.farm[g.own];GTH=null}}else if(--g.n<=0){g.dt=60*dv('res');GTH=null}save()}
function frmTick(dt){for(const L of FRMS)for(const g of L)if(g.dt>0){g.dt=Math.max(0,g.dt-dt);if(!g.dt)g.n=4}}
/* the meals you have everything for: [[meal, how many]] (cookMenu) */
const mealN=r=>Math.min(...r.need.map(([q,n])=>Math.floor(hasN(q)/n))),mealList=()=>MEALR.map(r=>[r.o,mealN(r)]).filter(q=>q[1]>0).reverse();
const mealSay=r=>r.need.map(([q,n])=>(n>1?n+' ':'')+iName(q).toLowerCase()).join(' + ');
/* the dishes, 10 to a page; it opens at the ones around your own level */
function mealBook(pg){const N=Math.ceil(MEALR.length/10);if(pg==null)pg=Math.floor(Math.max(0,MEALR.filter(r=>r.lv<=bl('cook')).length-1)/10);
 openMenu('Dishes, page '+(pg+1)+' of '+N,MEALR.slice(pg*10,pg*10+10).map(r=>[r.n+' (heals '+r.h+', Cooking '+r.lv+'): '+mealSay(r),()=>mealBook(pg)]).concat(pg<N-1?[['Next page',()=>mealBook(pg+1)]]:[],pg?[['Page before',()=>mealBook(pg-1)]]:[],[['Close',()=>{}]]))}
function mealWhy(r){return bl('cook')<r.lv?'You need Cooking level '+r.lv+' to cook that.':r.lv>=TOOLS_LV&&!hasTools()?'You need cooking tools in your bag for that. Pip sells them.':mealN(r)<1?'You have cooked everything you can.':''}
/* one meal cooked; false = stop */
function mealCook(r){const to=bestOf('t'),tb=TOOLB[to];if(!invFree()&&skRoom(G,'cook')<1&&!r.need.some(([q,n])=>G.inv.some(v=>isId(v,q)&&qty(v)<=n))){note('Your inventory is full!');return false}
 for(const [q,n] of r.need)takeId(q,n);if(Math.random()<(tb?0:Math.max(0,.25-(bl('cook')-r.lv)*.02))){splat(P.x,P.y-48,'Burnt!','#888');sfx('hurt',60);return true}
 if(!invAdd(r.o))G.claim.push(r.o);skDbl('cook',r.o);if(tb)wear('t:'+to);G.log[r.o]=1;G.xp.cook+=sxp('cook',r.xp);lvl('cook');skDrop('cook',r.lv,r.xp);splat(P.x,P.y-48,r.n,'#f0a050');sfx('eat',60);return true}
/* ---- looks: a bed of earth, and its plants in 3 rows (st 1 sprouts, 2 half grown, 3 ripe) ---- */
const bed3=own=>{const F=[...box3(-46,0,-29,46,2.4,29,'#5a4028')];for(const z of[-17,0,17])F.push(...lat3(0,0,0,1,1,.1,4,'#5a4028'),...box3(-43,2.4,z-5,43,4.6,z+5,'#6a4c30'));
 if(own)for(const [a,b,c,d] of[[-49,-32,49,-28],[-49,28,49,32],[-49,-28,-45,28],[45,-28,49,28]])F.push(...box3(a,0,b,c,6,d,'#8a6236'));return F};
function crop3(k,st,row){const F=[],hb=CROP[k].herb!=null,n=k==='pumpkin'?3:k==='cabbage'||k==='corn'||hb?4:5,c=CROP[k].c,b=(x,y,z,r,q,o)=>F.push(...sph3(x,y,z,r,q,Object.assign({n:6,m:4},o||{})));
 for(let i=0;i<n;i++){const x=-38+76*(i+.5)/n+((i+row)%2?2:-2),z=(i*7+row*5)%5-2,y=4.4,s=st/3,g=['#4a9a30','#5aa838','#3f8a2c'][(i+row)%3];
  if(st===1){for(const d of[-1,1])F.push(...grp3({x,y,z,rz:d*.5},box3(-.5,0,-.5,.5,4.5,.5,g),box3(-1.3,3.6,-.4,1.3,5,.4,'#7ac850')));continue}
  if(hb){for(let j=0;j<5;j++){const a=j*1.256+i;F.push(...grp3({x,y,z,rz:Math.cos(a)*.6,rx:Math.sin(a)*.6},box3(-1.5,2*s,-.3,1.5,(9+j%2*2)*s,.3,g)))}if(st===3)for(const [u,v,w] of[[0,12.5,0],[3.4,10,1.6],[-3.2,10.4,1.8]]){F.push(...box3(x+u-.3,y+3,z+w-.3,x+u+.3,y+v,z+w+.3,'#4a8a3a'));b(x+u,y+v,z+w,2.1,c)}}
  else if(k==='potato'){b(x,y+3*s,z,5.6*s+.6,g,{sy:.8});if(st===3){b(x+3,y+6,z+1,1.3,'#f4f0ff');b(x-3,y+5.4,z+2,1.1,'#f4f0ff');b(x+4.5,y,z+4,2.3,c,{sx:1.3})}}
  else if(k==='carrot'){for(let j=0;j<5;j++){const a=j*1.256+i;F.push(...grp3({x,y,z,rz:Math.cos(a)*.42,rx:Math.sin(a)*.42},box3(-.55,0,-.35,.55,11*s,.35,g),box3(-1.5,7*s,-.3,1.5,8.2*s,.3,'#6ac040')))}if(st===3)b(x,y+.4,z,2.3,c,{sy:.7})}
  else if(k==='onion'){for(let j=0;j<4;j++){const a=j*1.57+i;F.push(...grp3({x,y,z,rz:Math.cos(a)*.25,rx:Math.sin(a)*.25},lat3(0,0,0,.75,.2,13*s,4,'#5ab050')))}if(st===3)b(x,y+.8,z,3,c,{sy:.8})}
  else if(k==='cabbage'){b(x,y+2.6*s,z,5*s,c);for(let j=0;j<5;j++){const a=j*1.256+i;b(x+Math.cos(a)*5*s,y+1.6*s,z+Math.sin(a)*4*s,3.4*s,'#5a9a3a',{sy:.55})}}
  else if(k==='tomato'){F.push(...box3(x-.5,y,z-.5,x+.5,y+20*s,z+.5,'#9a7040'));b(x,y+7*s,z,4.6*s,g);b(x,y+13*s,z,3.8*s,g);if(st===3)for(const [u,v,w] of[[3.6,7,2.4],[-3.4,9.5,2.6],[1.4,13.5,3],[-2,5,3.6]])b(x+u,y+v,z+w,1.9,c)}
  else if(k==='corn'){F.push(...lat3(x,y,z,1.1,.7,28*s,5,'#7ab040'));for(let j=0;j<4;j++)F.push(...grp3({x,y:y+(5+j*5)*s,z,rz:j%2?.9:-.9,ry:j*.8},box3(-.9,0,-.25,.9,11*s,.25,g)));if(st===3){F.push(...grp3({x:x+1.8,y:y+13,z:z+1.4,rz:-.3},lat3(0,0,0,1.7,1,7,6,c)));b(x,y+29,z,1.5,'#d8b860',{sy:2})}}
  else{for(let j=0;j<4;j++){const a=j*1.57+i;b(x+Math.cos(a)*7*s,y+2*s,z+Math.sin(a)*5*s,3.8*s,g,{sy:.35})}if(st===3)for(let j=0;j<5;j++){const a=j*1.256;b(x+Math.cos(a)*2.6,y+4.6,z+Math.sin(a)*2.6,4.6,j%2?c:shade(c,-14),{sy:.95})}if(st===3)F.push(...box3(x-.7,y+8.4,z-.7,x+.7,y+11.6,z+.7,'#5a7a2a'));else b(x+2,y+2,z+3,2.2,'#b8c850')}}
 return F}
const scare3=()=>[].concat(lat3(0,0,0,1,1,40,6,'#7a5230'),grp3({y:27,rz:Math.PI/2},lat3(0,-17,0,.9,.9,34,6,'#7a5230')),box3(-7,14,-3.4,7,29,3.4,'#a84a3a'),box3(-15,24.6,-2.6,-7,29.4,2.6,'#a84a3a'),box3(7,24.6,-2.6,15,29.4,2.6,'#a84a3a'),box3(-2.6,18,3.4,2.4,22,3.8,'#e8c060'),...[-17,17].map(x=>sph3(x,27,0,2.6,'#e8d070',{n:6,m:4})),sph3(0,35,0,5.6,'#e8cc88',{n:9,m:6}),box3(-2.8,35.6,4.7,-1.4,37,5.5,'#2a1a10'),box3(1.4,35.6,4.7,2.8,37,5.5,'#2a1a10'),box3(-2.2,32.8,4.8,2.2,33.4,5.5,'#2a1a10'),lat3(0,38.4,0,9.6,9.6,1,12,'#c8a040'),lat3(0,39.4,0,5.4,3.4,6,10,'#d0aa4a'));
const crate3=k=>{const F=[...box3(-13,0,-9,13,2,9,'#8a6236')];for(const [a,b,c,d] of[[-13,-9,13,-7.4],[-13,7.4,13,9],[-13,-7.4,-11.4,7.4],[11.4,-7.4,13,7.4]])F.push(...box3(a,2,b,c,11,d,'#a07844'));for(let i=0;i<8;i++)F.push(...sph3(-8+(i%4)*5.3,10.6,i<4?-3.6:3.4,3,CROP[k].c,{n:7,m:5}));return F};
function frmDraw(){if(!flxOut()||RLD)return;const wx=WO[P.zn][0]+P.x,wy=WO[P.zn][1]+P.y,R=900*VFR;
 FRM.forEach((f,i)=>{if(wx<f.x-R||wx>f.x+FRMW+R||wy<f.y-R||wy>f.y+FRMH+R)return;const o3=OX3,p3=OY3,put=(x,y,k,F,sh)=>UP3.push({wx:x,wy:y,f:()=>{OX3=OY3=0;U3(x,y);if(sh)sh3(x,y,sh);m3(k,F,x,y,CAMYAW,8,false,{st:1})}});
  for(const g of FRMS[i]){OX3=OY3=0;U3(g.x,g.y);m3('bed'+(g.own?1:0),()=>bed3(g.own),g.x,g.y,CAMYAW,8,false,{st:1}); /* the earth lies under everything */
   const q=g.own&&frmPl(g),k=frmC(g),gr=q?frmGr(q):1,st=!k?0:g.own?gr>=1?3:gr>.4?2:1:g.dt>0?1:3;if(st)for(const r of[-1,0,1])put(g.x,g.y+r*17,'crop'+k+st+r,()=>crop3(k,st,r+1));
   if(Math.abs(g.x-wx)<150&&Math.abs(g.y-wy)<130)UP3.push({wx:g.x,wy:g.y+30,f:()=>{OX3=OY3=0;U1(g.x,g.y);const t=g.own?!q?'Your plot':gr<1?CROP[k].n+' '+frmLeft(q):CROP[k].n+' x'+q.n:CROP[g.c].n;tx(t,g.x,g.y-34*ZM*CP3,g.own?'#ffe8a0':'#d8f0b0',10,'center')}})}
  put(f.x+430,f.y+300,'scare',scare3,12);[['pumpkin',545,60],['tomato',580,95],['cabbage',545,235]].forEach(([k,x,y])=>put(f.x+x,f.y+y,'crate'+k,()=>crate3(k),14));OX3=o3;OY3=p3})}
/* ---- icons ---- */
function cropIco(id,g){const sd=id.startsWith('sd_'),k=sd?id.slice(3):id,c=CROP[k].c;
 if(sd){iFill(g,[[-12,-14],[12,-14],[13,16],[-13,16]],'#d8c090');g.fillStyle='#b89a64';g.fillRect(-12,-14,24,5);g.save();g.translate(0,4);g.scale(.5,.5);cropIco(k,g);g.restore();return}
 const o=(x,y,rx,ry,q,a)=>{g.fillStyle=IOL;g.beginPath();g.ellipse(x,y,rx+1.4,ry+1.4,a||0,0,7);g.fill();g.fillStyle=q;g.beginPath();g.ellipse(x,y,rx,ry,a||0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(x-rx*.35,y-ry*.4,rx*.3,ry*.24,a||0,0,7);g.fill()},leaf=(L,q)=>iFill(g,L,q||'#4a9a30');
 if(CROP[k].herb!=null){leaf([[-2,16],[-15,-2],[-5,2],[0,16]]);leaf([[2,16],[15,-2],[5,2],[0,16]],'#5aa838');o(0,-8,6,6,c);o(-9,-3,4,4,c);o(9,-3,4,4,c)}
 else if(k==='potato'){o(0,0,15,11,c,-.35);g.fillStyle=shade(c,-45);for(const [x,y] of[[-6,2],[3,-4],[6,5],[-1,7]])g.fillRect(x,y,2.4,1.6)}
 else if(k==='carrot'){leaf([[-2,-8],[-10,-20],[-3,-15],[0,-23],[3,-15],[10,-20],[2,-8]]);iFill(g,[[-7,-7],[0,-10],[7,-7],[5,4],[0,20],[-5,4]],c);g.fillStyle=shade(c,-40);g.fillRect(-5,-1,6,1.4);g.fillRect(0,5,4,1.4)}
 else if(k==='onion'){leaf([[-3,-8],[-5,-22],[0,-13],[5,-22],[3,-8]]);o(0,4,12.5,11.5,c);g.strokeStyle=shade(c,-40);g.lineWidth=1.3;for(const s of[-1,1]){g.beginPath();g.moveTo(0,-8);g.quadraticCurveTo(s*9,4,0,15);g.stroke()}}
 else if(k==='cabbage'){o(-9,4,8,11,'#5a9a3a',.4);o(9,4,8,11,'#5a9a3a',-.4);o(0,1,11.5,12.5,c);g.strokeStyle='#d8f0a8';g.lineWidth=1.6;g.beginPath();g.moveTo(0,12);g.lineTo(0,-6);g.moveTo(0,4);g.lineTo(-6,-3);g.moveTo(0,4);g.lineTo(6,-3);g.stroke()}
 else if(k==='tomato'){o(0,3,14,12.5,c);leaf([[-9,-10],[-2,-9],[0,-17],[2,-9],[9,-10],[3,-5],[-3,-5]])}
 else if(k==='corn'){o(0,-2,7.5,17,c);g.fillStyle=shade(c,-45);for(let y=-15;y<13;y+=4)for(const x of[-4,0,4])g.fillRect(x-.7,y,1.4,2.4);leaf([[-3,19],[-13,-3],[-5,3],[0,19]]);leaf([[3,19],[13,-3],[5,3],[0,19]],'#5aa838')}
 else{o(-8,3,8.5,12,shade(c,-14));o(8,3,8.5,12,shade(c,-14));o(0,3,8.5,13,c);iFill(g,[[-2,-9],[-3,-18],[3,-19],[2,-9]],'#5a7a2a')}}
function mealIco(k,g){const r=MEALO['f:'+k],c=r.col;if(k==='bpot'){cropIco('potato',g);iFill(g,[[-7,-5],[4,-9],[8,-4],[-3,1]],'#fff0b0');return}
 if(r.pie){iFill(g,[[-18,2],[18,2],[13,14],[-13,14]],'#b8b8c0');g.fillStyle=IOL;g.beginPath();g.ellipse(0,1,19.4,10.4,0,0,7);g.fill();g.fillStyle='#d8a860';g.beginPath();g.ellipse(0,0,18,9,0,0,7);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(0,0,14,6.4,0,0,7);g.fill();g.strokeStyle='#e8c080';g.lineWidth=2.4;for(let x=-8;x<=8;x+=8){g.beginPath();g.moveTo(x-3,-5);g.lineTo(x+3,5);g.moveTo(x+3,-5);g.lineTo(x-3,5);g.stroke()}}
 else{iFill(g,[[-18,0],[18,0],[12,14],[-12,14]],'#8a5230');g.fillStyle=IOL;g.beginPath();g.ellipse(0,0,19.4,9.4,0,0,7);g.fill();g.fillStyle='#a86a40';g.beginPath();g.ellipse(0,-.6,18,8,0,0,7);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(0,0,14.6,6,0,0,7);g.fill();r.need.forEach(([q],i)=>{const u=cropOf(q);g.fillStyle=u?CROP[u].c:'#8a4a2a';g.beginPath();g.arc(-7+i*7,(i%2?1.6:-1.4),2.8,0,7);g.fill()})}
 g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.6;for(const x of[-6,1,8]){g.beginPath();g.moveTo(x,-9);g.quadraticCurveTo(x-4,-14,x,-17);g.quadraticCurveTo(x+3,-20,x,-23);g.stroke()}}
