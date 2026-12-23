/* ===== the chapel of the first forge ===== */
/* A dwarven church on the surface, east of Hammerhold's gate (it2, 2026-12-23: "you get the quest from another church in the dwarven lands").
   Forgemother Brynja in it (npcs/forgemother.js, id dwp) gives the harder blessing: prayers that work in the Forgotten Realm too (QLS.grey, below).
   It is a building you walk into, like the abbey's church (IB 'dw'), in plain world coordinates: its middle is (DC.x, DC.y), its door south.
   dcIn runs in the online world: comparisons only */
const DC={x:44056,y:-1690},DCH=[220,190],DCD=40,DCC={m:['#74747e','#6a6a74','#7e7e88','#62626c'],d:'#4c4c56',g:'#d08a48',g2:'#a8662e',r:'#3c4a56',f:'#6ad8ff'};
const dcIn=(x,y,m)=>x>DC.x-190-m&&x<DC.x+190+m&&y>DC.y-170-m&&y<DC.y+230+m;
function dcWal(F,...a){const L=[];abWal(L,...a);for(const f of L){const i=ABC.m.indexOf(f.c);if(i>=0)f.c=DCC.m[i];else if(f.c===ABC.d)f.c=DCC.d}F.push(...L)}
const dcFire=(x,y,z,k)=>[].concat(lat3(x,y,z,4.4*k,2.6*k,7*k,7,DCC.f,{e:1}),lat3(x,y+7*k,z,2.6*k,0,8*k,7,'#d8f6ff',{e:1}));
/* its sign: an anvil under a flame, facing +z */
const dcSign=(k,b)=>[{p:[[-13,2],[9,2],[15,6],[9,9],[-13,9]],c:DCC.g},{p:[[-4,-5],[4,-5],[3,2],[-3,2]],c:DCC.g},{p:[[-8,-9],[8,-9],[8,-5],[-8,-5]],c:DCC.g},{p:[[-5,11],[5,11],[6,17],[0,27],[-6,17]],c:DCC.f,e:1}].map((f,i)=>({p:f.p.map(([x,y])=>[x*k,y*k,.8]),c:f.c,e:f.e,b:(b||0)+6+i}));
function dcChapel3(){const F=[],a=(...Q)=>{for(const l of Q)for(const f of l)F.push(f)},X=DCH[0]/2,Z=DCH[1]/2;
 dcWal(F,-X-6,-Z-6,X+6,Z+6,0,7,1,{});F.forEach(f=>{if(f.p.every(p=>p[1]<=7))f.c=DCC.d});dcWal(F,-X,-Z,X,Z,7,56,2);abBand(F,-X,-Z,X,Z,50,6,DCC.d,3);abBand(F,-X,-Z,X,Z,47,3,DCC.g,2);
 dcWal(F,-X+26,-Z+24,X-26,Z-24,56,84,3);abBand(F,-X+26,-Z+24,X-26,Z-24,78,6,DCC.d,3);abBand(F,-X+26,-Z+24,X-26,Z-24,75,3,DCC.g,2);dcWal(F,-46,-40,46,40,84,108,4);abBand(F,-46,-40,46,40,103,5,DCC.d,3);
 /* the great brazier on top */
 a(lat3(0,108,0,14,10,8,8,DCC.d),lat3(0,116,0,12,30,14,10,DCC.g2),lat3(0,130,0,32,32,3,10,DCC.g),lat3(0,133,0,24,16,16,8,DCC.f,{e:1}),lat3(0,149,0,16,0,26,8,'#d8f6ff',{e:1}));
 /* buttresses, and narrow windows lit from inside */
 for(const s of[-1,1])for(const z of[-62,0,62])a(box3(s*X-(s<0?9:0),0,z-9,s*X+(s<0?0:9),40,z+9,DCC.d),box3(s*X-(s<0?9.6:0),40,z-9.6,s*X+(s<0?0:9.6),43,z+9.6,DCC.g));
 const wn=(w,h)=>[{p:[[-w/2-2,-2,.5],[w/2+2,-2,.5],[w/2+2,h+2,.5],[-w/2-2,h+2,.5]],c:DCC.g2,b:8},{p:[[-w/2,0,.9],[w/2,0,.9],[w/2,h,.9],[-w/2,h,.9]],c:'#8ae0ff',e:1,b:14}];
 for(const x of[-78,-50,50,78])a(abG({x,y:18,z:Z},wn(8,24)));for(const s of[-1,1])for(const z of[-31,31])a(abG({x:s*X,y:18,z,ry:s*Math.PI/2},wn(8,24)));for(const x of[-44,0,44])a(abG({x,y:62,z:Z-24},wn(10,11)));
 /* the doorway: square posts, a heavy lintel with the sign on it, steps, and two braziers */
 a([{p:[[-22,7,Z+.6],[22,7,Z+.6],[22,44,Z+.6],[-22,44,Z+.6]],c:'#1a1418',b:10}],box3(-32,0,Z,-21,46,Z+9,DCC.m[2]),box3(21,0,Z,32,46,Z+9,DCC.m[2]),box3(-37,46,Z,37,72,Z+11,DCC.d),box3(-38,70,Z,38,74,Z+12,DCC.g),box3(-38,45,Z,38,48,Z+12,DCC.g),abG({y:57,z:Z+12},dcSign(.62,14)));
 a(box3(-34,0,Z+9,34,5,Z+18,DCC.m[1]),box3(-40,0,Z+18,40,2.6,Z+27,DCC.d));for(const s of[-1,1])a(box3(s*56-9,0,Z+10,s*56+9,5,Z+28,DCC.d),lat3(s*56,5,Z+19,5,4,20,6,DCC.m[2]),lat3(s*56,25,Z+19,5,10,6,8,DCC.g2),dcFire(s*56,30,Z+19,1));return abSun(F)}
function dcWalls(b){const L=[],[w,d]=DCH,X=w/2,Z=d/2,T=b.T,H_=b.h,D=DCD/2,bx=(s,x0,y0,z0,x1,y1,z1,c,m,e)=>L.push({s,b:[x0,y0,z0,x1,y1,z1],c,m,e}),pt=(s,a,f,m)=>L.push({s,a,f,m:m||'i'}),M=DCC.m[1],G_=DCC.g;
 bx('n',-X,0,-Z,X,H_,-Z+T,M);bx('w',-X,0,-Z+T,-X+T,H_,Z-T,M);bx('e',X-T,0,-Z+T,X,H_,Z-T,M);bx('s',-X,0,Z-T,-D,H_,Z,M);bx('s',D,0,Z-T,X,H_,Z,M);bx('s',-D,44,Z-T,D,H_,Z,M);
 for(const [y,h,t,c] of[[0,9,2.4,DCC.d],[9,1.6,2.8,G_],[H_-8,8,3,DCC.d],[H_-10,2,3.4,G_]]){bx('n',-X+T,y,-Z+T,X-T,y+h,-Z+T+t,c,'i');bx('w',-X+T,y,-Z+T,-X+T+t,y+h,Z-T,c,'i');bx('e',X-T-t,y,-Z+T,X-T,y+h,Z-T,c,'i')}
 for(const [x0,z0,x1,z1] of[[-X,-Z,X,-Z+T],[-X,-Z+T,-X+T,Z-T],[X-T,-Z+T,X,Z-T],[-X,Z-T,-D,Z],[D,Z-T,X,Z]])bx(z0===-Z&&z1===-Z+T?'n':z0===Z-T?'s':x0<0?'w':'e',x0-.4,IBLOW,z0-.4,x1+.4,IBLOW+2,z1+.4,G_,'L');
 for(const s of[-1,1]){bx('s',s<0?-D-4:D,0,Z-T-.8,s<0?-D:D+4,48,Z+1.2,G_,'f');for(const z of[-56,0,56])pt(s<0?'w':'e',z,[].concat(box3(s<0?-X+T:X-T-4,0,z-7,s<0?-X+T+4:X-T,H_-8,z+7,DCC.m[2])));
  for(const x of[52,84])pt('n',s*x,[].concat(box3(s*x-8,12,-Z+T,s*x+8,44,-Z+T+1,'#7a2a22'),box3(s*x-8,12,-Z+T+1,s*x+8,14.6,-Z+T+1.6,G_),box3(s*x-8,41.4,-Z+T+1,s*x+8,44,-Z+T+1.6,G_),abG({x:s*x,y:24,z:-Z+T+1},dcSign(.36,8))))}bx('s',-D-4,44,Z-T-.8,D+4,48,Z+1.2,G_,'f');
 /* the hearth in the back wall, where the first flame burns */
 pt('n',0,[].concat(box3(-34,0,-Z+T,-22,52,-Z+T+10,DCC.d),box3(22,0,-Z+T,34,52,-Z+T+10,DCC.d),box3(-38,44,-Z+T,38,54,-Z+T+12,DCC.m[2]),box3(-39,42,-Z+T,39,45,-Z+T+13,G_),box3(-22,0,-Z+T,22,44,-Z+T+.6,'#1a1014'),box3(-22,0,-Z+T,22,5,-Z+T+9,DCC.d),dcFire(-9,5,-Z+T+5,1),dcFire(9,5,-Z+T+5,1),dcFire(0,5,-Z+T+5,1.5)));return L}
function dcFloor(b){const [w,d]=DCH,c=document.createElement('canvas');c.width=w;c.height=d;const g=c.getContext('2d'),px=(x,y,ww,hh,col)=>{g.fillStyle=col;g.fillRect(x,y,ww,hh)},m=w/2;px(0,0,w,d,'#3e3e48');
 for(let y=0,r=0;y<d;y+=18,r++)for(let x=r%2?-14:0;x<w;x+=28){px(x+1,y+1,26,16,['#585862','#50505a','#5e5e68','#4a4a54'][Math.floor(ART.hash(x,y,641)*4)]);px(x+1,y+1,26,1,'rgba(255,255,255,.12)')}
 px(m-19,48,38,d-48,DCC.g2);px(m-17,48,34,d-48,'#6e2620');for(let y=52;y<d;y+=12){px(m-14,y,2,6,'#c87a3a');px(m+12,y,2,6,'#c87a3a')}
 g.fillStyle='rgba(90,190,240,.16)';for(const r of[70,48,28]){g.beginPath();g.ellipse(m,18,r,r*.8,0,0,7);g.fill()}return c}
IBS.dw={wall:DCC.m[1],beam:DCC.g,door:'#4a3428',frame:DCC.g,base:DCC.d,trim:DCC.g,roof:DCC.r,pl:DCC.m,rug:['#6e2620',DCC.g]};
Object.assign(IBM,{
 dcAnv:()=>abSun([].concat(box3(-20,0,-12,20,6,12,DCC.d),box3(-10,6,-7,10,12,7,'#3a3a44'),box3(-6,12,-5,6,17,5,'#44444e'),box3(-17,17,-7,13,24,7,'#565662'),box3(13,18.5,-4,21,23,4,'#565662'),box3(-17,23.4,-7.4,13,24.6,7.4,DCC.g),dcFire(-2,24.6,0,.8))),
 dcPil:()=>abSun([].concat(box3(-8,0,-8,8,6,8,DCC.d),box3(-6,6,-6,6,46,6,DCC.m[2]),box3(-6.6,20,-6.6,6.6,22,6.6,DCC.g),box3(-8,46,-8,8,52,8,DCC.d))),
 dcBen:()=>[].concat(box3(-24,0,-5,-18,7,5,DCC.d),box3(18,0,-5,24,7,5,DCC.d),box3(-26,7,-6,26,10,6,DCC.m[2]),box3(-22,10,-4,22,11,4,'#6e2620')),
 dcBra:()=>[].concat(lat3(0,0,0,6,3,4,7,DCC.d),lat3(0,4,0,2,2,16,6,DCC.g2),lat3(0,20,0,3,7,5,8,DCC.g),dcFire(0,24,0,.7)),
 dcHam:()=>abG({rx:-.2},[].concat(box3(-1.4,0,-1.4,1.4,30,1.4,'#6a4424'),box3(-9,28,-5,9,40,5,'#565662'),box3(-9.6,32,-5.6,9.6,35,5.6,DCC.g))),
});
{const [w,d]=DCH,cx=DC.x,cy=DC.y,x0=cx-w/2,y0=cy-d/2,S=[[x0,y0,cx+w/2,y0+22]],P_=IBP.dw=[['dcAnv',cx,y0+44]],s=(x,y,a,b)=>S.push([x-a,y-b,x+a,y+b]);s(cx,y0+44,21,10);
 for(const q of[-1,1]){for(const y of[78,138]){P_.push(['dcPil',cx+q*44,y0+y-8]);s(cx+q*44,y0+y-8,8,8)}for(const y of[96,122,156]){P_.push(['dcBen',cx+q*70,y0+y]);s(cx+q*70,y0+y,25,6)}P_.push(['dcBra',cx+q*44,y0+40],['dcHam',cx+q*88,y0+34]);s(cx+q*44,y0+40,7,5);s(cx+q*88,y0+34,10,6)}
 IBL.dw=[[cx,y0+20,30],[cx,y0+44,34],[cx-44,y0+40,26],[cx+44,y0+40,26],[cx,y0+110,40],[cx-70,y0+110,20],[cx+70,y0+110,20]];
 const b={id:'dw',z:0,x0,y0,x1:cx+w/2,y1:cy+d/2,dx:cx,dw:DCD,h:56,T:8,lab:'THE CHAPEL OF THE FIRST FORGE',lh:78,so:S,A:{walls:dcWalls,closed:dcChapel3,floor:dcFloor},blk:[x0-14,y0-10,cx+w/2+14,cy+d/2+6]};IB.push(b);IBI.dw=b}
/* ---- the harder blessing ---- G.bls.r = 1 once you have it (the kit's bl is then 2: blPr, world/blessing.js) */
CRM.gash={n:'Grey ash',p:20,d:'What is left when a thing of the Forgotten Realm falls. Forgemother Brynja wants it. If you fall in the realm, you lose what is in your bag'};
const DCRB=t=>ANI[t.t]&&ANI[t.t].rb>0;
/* (added once the quest lines exist: world/quest-lines.js calls it) */
function dcQuest(){qlAdd('grey',{n:'The blessing of the grey',g:'dwp',lv:{pray:60},if:()=>G.bls.s===3,x:{pray:15000},rt:['your prayers work in the Forgotten Realm'],
 s:'So the dawn hears you. But there is a place it never reaches. Prayer is not dead there, child, only cold, and cold things can be forged. Bring me what the grey leaves behind.',
 fx(){G.bls.r=1;shake=8;if(P){burst(P.x,P.y-30,140,['#6ad8ff','#ffffff','#b080ff'],280,1.8,-60);FX.push({x:P.x,y:P.y-20,r:170,t:.6,col:'#6ad8ff'})}},
 st:[{t:'Bring Forgemother Brynja 40 grey ash from the monsters of the Forgotten Realm',s:'Every grey thing that falls leaves a little ash. Take care: fall there, and you lose what you carry.',w:'dwp',need:[['F:gash',40]],drop:{t:a=>ANI[a.t]&&ANI[a.t].rg==='realm',id:'F:gash',p:.8}},
  {t:'Beat three bosses of the Forgotten Realm, without prayer',s:'Good ash. Now it wants tempering. Go back in, with no prayer to lean on, and put down three of the great ones. Then the grey will know your name.',w:'dwp',kill:{t:DCRB,n:3,m:'realm bosses beaten'}},
  {t:'Bring gems for the setting: a dragonstone and 3 runite bars',s:'I felt each of them fall from here. One thing more: a stone and good metal to hold the flame.',w:'dwp',need:[['K:dragonstone',1],['B:rune',3]]}]})}
function shopDwp(){const r=G.bls.r===1,x=W/2-230,y=120;card(x,y,460,130);tx('The First Flame',W/2,y+28,'#8ae0ff',15,'center');
 wrap(r?'The flame burns in you. Your prayers work everywhere now, even in the Forgotten Realm.':G.bls.s!==3?'I can forge a prayer that works in the grey realm, but only out of one that already works under the sky. See High Priestess Elowen at Moonshadow Abbey first.':qlOn('grey')?'You know what I need. Click Quest below when you have it.':'You carry the dawn\'s blessing. I can temper it, so it holds even in the Forgotten Realm. Click Quest below.',58).forEach((l,i)=>tx(l,W/2,y+54+i*16,'#ddd',12,'center'));
 card(x,y+142,460,96);tx('The anvil altar: pray here to refill HP and prayer, free',W/2,y+164,'#ffe8a8',12,'center');tx('HP '+Math.ceil(P.hp)+' / '+P.max+'   ·   Prayer '+Math.floor(P.pr||0)+' / '+(P.prMax||0),W/2,y+182,'#bfd8f8',12,'center');btn(W/2-110,y+194,220,34,'Pray at the altar',healMe,'#2a5a7a',P.hp>=P.max&&(P.pr||0)>=(P.prMax||0))}
/* ===== end of the chapel ===== */
