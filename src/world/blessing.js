/* ===== the blessing of the dawn ===== */
/* The prayer blessing (it2, 2026-12-22: "a quest", "5a but not in the forgotten realm"): once blessed, your prayers work outside the dungeons too, for good,
   everywhere but the Forgotten Realm (that one gets a harder quest of its own later). High Priestess Elowen in Moonshadow Abbey gives it:
   Prayer BLLV, then her reliquary, which every big bone you walk over helps fill (BLN; the bones still give their XP), then the holy flame,
   carried from the altar to the three shrines BLS. Being knocked out puts the flame out (lit shrines stay lit; Elowen lights it again).
   G.bls = {s: 0 not begun, 1 the reliquary, 2 the flame, 3 blessed; n: big bones; f: shrines lit (bits); fl: 1 while you carry the flame}.
   All your own (like a bounty task). Only the kit's `bl` (blessed) is part of the online world, read by blPr */
const BLLV=30,BLN=100,BLS=[{n:'Shrine of Dawn',w:'in the snow of the far north',x:-3762,y:-15942,c:'#ffc890'},{n:'Shrine of Noon',w:'in the desert to the north-east',x:21257,y:-14453,c:'#fff0a0'},{n:'Shrine of Dusk',w:'by the groves in the far west',x:-16016,y:10022,c:'#c8a0ff'}];
/* do p's prayers work where they are, outside a dungeon? */
const blPr=p=>p.kit.bl===2||p.kit.bl===1&&p.zn!==RLM; /* 2: the harder blessing too (world/chapel.js) */
/* prayers outside: they drain as in a dungeon, and points used give Prayer XP (called from huntStep) */
function blStep(p,dt){if(!p.pray)return;if(!blPr(p)||p.ghost){p.pray=false;return}const u=Math.min(p.pr,kPray(p).dr*dt);p.pr-=u;if(p.pr<=0){p.pr=0;p.pray=false}if(mine(p)&&u>0){G.xp.pray+=u*PDXP;lvl('pray')}}
const blLit=()=>[1,2,4].filter(b=>G.bls.f&b).length;
/* you walked over big bones */
function blBone(){const b=G.bls;if(b.s!==1||b.n>=BLN)return;b.n++;if(b.n>=BLN){sfx('drop');note('The reliquary is full! Take it to High Priestess Elowen at Moonshadow Abbey.',4);save()}else splat(P.x,P.y-52,'Reliquary '+b.n+'/'+BLN,'#ffe8a8')}
function blOut(){if(G.bls.s===2&&G.bls.fl){G.bls.fl=0;note('The holy flame went out. Elowen can light it again.',4)}}
const blAt=()=>{if(!P||state!=='town'||rlIn(P)||!WO[P.zn]||P.zn===ELZ)return -1;const x=WO[P.zn][0]+P.x,y=WO[P.zn][1]+P.y;return BLS.findIndex(q=>Math.abs(q.x-x)<56&&Math.abs(q.y-y)<56)};
function blUse(){const i=blAt(),b=G.bls;if(i<0)return;const q=BLS[i];if(b.f>>i&1)return note('The '+q.n+' burns bright. It knows you.',3);if(b.s!==2||!b.fl)return note(b.s===2?'The shrine is cold. You need the holy flame: Elowen can light it again.':b.s===3?'The shrine is warm.':'An old shrine, cold for years. High Priestess Elowen at Moonshadow Abbey may know why.',3.5);
 b.f|=1<<i;if(b.f===7)b.fl=0;sfx('boss');shake=6;burst(P.x,P.y-40,70,[q.c,'#ffffff','#ffb040'],220,1.3,-60);note(q.n+' is lit! '+(b.f===7?'All three burn. Go back to Elowen.':blLit()+' of 3.'),4);save()}
/* ---- Elowen's screen ---- */
function blGo(){const b=G.bls;if(b.s===0){if(G.lv.pray<BLLV)return;b.s=1;b.n=0;note('Elowen hands you the reliquary. Walk over big bones to fill it.',3.5)}
 else if(b.s===1){if(b.n<BLN)return;b.s=2;b.f=0;b.fl=1;burst(P.x,P.y-30,40,['#ffe08a','#ffffff'],160,1,-60);note('You carry the holy flame. The three shrines are marked on your maps (N).',4)}
 else if(b.s===2&&b.f===7){b.s=3;b.fl=0;shake=8;burst(P.x,P.y-30,140,['#ffe08a','#ffffff','#ffc040','#9ac0ff'],280,1.8,-60);FX.push({x:P.x,y:P.y-20,r:170,t:.6,col:'#ffe08a'});sfx('boss');note('You are blessed! Your prayers now work everywhere outside dungeons, except in the Forgotten Realm.',6)}
 else if(b.s===2&&!b.fl){b.fl=1;note('Elowen lights the holy flame again.',3)}else return;sfx('summon');save()} /* (walking.js sends the changed kit) */
function shopPriest(){if(nfPriest())return;const b=G.bls,x=W/2-230,y=124;card(x,y,460,196);tx('The Blessing of the Dawn',W/2,y+28,'#ffe8a8',15,'center');
 const T=b.s===0?'Prayers are only heard inside dungeons. With the dawn\'s blessing they work out in the world too, for good. Only the Forgotten Realm stays deaf.':b.s===1?'Every big bone you walk over helps fill the reliquary. Bosses, mini-bosses and big beasts leave them. You keep the Prayer XP.':b.s===2?(b.f===7?'All three shrines burn again. Kneel, and be blessed.':'Carry the flame to the three shrines and press E at each. If you are knocked out it goes out, but shrines you lit stay lit.'):b.r?'You are blessed, by the dawn and by the first forge. Your prayers work everywhere, even in the Forgotten Realm.':'You are blessed. Your prayers work everywhere outside dungeons, except in the Forgotten Realm. Forgemother Brynja, in the chapel by Hammerhold, thinks she can change that.';
 const L=wrap(T,58);L.forEach((l,i)=>tx(l,W/2,y+50+i*15,'#ddd',12,'center'));const y2=y+50+L.length*15+8;
 if(b.s===0)tx('Needs Prayer level '+BLLV+' (you have '+G.lv.pray+')',W/2,y2,G.lv.pray>=BLLV?'#8fe08f':'#f0a080',12,'center');
 if(b.s===1){ctx.fillStyle='#1a120a';ctx.fillRect(W/2-120,y2-8,240,14);ctx.fillStyle='#e0b83c';ctx.fillRect(W/2-118,y2-6,236*b.n/BLN,10);tx(b.n+' / '+BLN+' big bones',W/2,y2+22,'#ffe8a8',12,'center')}
 if(b.s===2)BLS.forEach((q,i)=>tx((b.f>>i&1?'Lit: ':'Cold: ')+q.n+', '+q.w,W/2,y2+i*15,b.f>>i&1?'#8fe08f':'#e8d0a0',11,'center'));
 const B=b.s===0?['Take the reliquary',G.lv.pray<BLLV]:b.s===1?['Take the holy flame',b.n<BLN]:b.s===2?b.f===7?['Receive the blessing',false]:['Light the flame again',!!b.fl]:null;if(B)btn(W/2-110,y+152,220,34,B[0],blGo,'#8a6414',B[1]);
 card(x,y+206,460,96);tx('The altar: pray here to refill HP and prayer, free',W/2,y+228,'#ffe8a8',12,'center');tx('HP '+Math.ceil(P.hp)+' / '+P.max+'   ·   Prayer '+Math.floor(P.pr||0)+' / '+(P.prMax||0),W/2,y+246,'#bfd8f8',12,'center');btn(W/2-110,y+258,220,34,'Pray at the altar',healMe,'#2e4a86',P.hp>=P.max&&(P.pr||0)>=(P.prMax||0))}
/* the quest's line in the Quests tab */
function blQuest(){const b=G.bls;if(b.s===1)return{h:'The blessing (Elowen, Moonshadow Abbey)',l:['Reliquary: '+b.n+'/'+BLN+' big bones'],d:b.n>=BLN,s:b.n>=BLN?'Done: take it to Elowen':null};
 if(b.s===2)return{h:'The blessing (Elowen, Moonshadow Abbey)',l:b.f===7?['All three shrines are lit']:[blLit()+'/3 shrines lit (marked on your maps)'].concat(b.fl?[]:['The flame went out: Elowen lights it again']),d:b.f===7,s:b.f===7?'Done: go back to Elowen':null};return null}
/* ---- show only: the shrines, the flame you carry, the marks on the maps ---- */
function blFlame(x,y,k,c){const t=performance.now()/1000;for(let i=0;i<14;i++){const h=(t*1.3+i/14)%1,s=(1-h)*6*k+1;ctx.fillStyle=h<.3?'rgba(255,252,220,.95)':h<.65?c:'rgba(255,170,60,'+(1-h)+')';ctx.fillRect(x+Math.sin(t*5+i*2.1)*4*k*(1-h)+((i*37)%9-4)*k*.7-s/2,y-h*26*k-s/2,s,s)}}
const blShr3=()=>{const F=[].concat(lat3(0,0,0,46,46,5,8,ABC.d),lat3(0,5,0,38,38,5,8,ABC.m[0]),lat3(0,10,0,30,30,1.4,8,ABC.g),lat3(0,10,0,11,8,5,8,ABC.d),lat3(0,15,0,6.5,5,24,8,ABC.m[2]),lat3(0,39,0,6,17,8,10,ABC.g),lat3(0,46,0,14,14,1.6,10,'#3a2a1a'));
 for(let i=0;i<4;i++){const x=i%2?30:-30,z=i<2?-24:24,h=[74,74,52,44][i];F.push(...box3(x-6,5,z-6,x+6,10,z+6,ABC.d),...lat3(x,10,z,4.6,4,h,8,ABC.m[i]));if(i<2)F.push(...lat3(x,10+h,z,4,7,4,8,ABC.g))}F.push(...box3(-40,88,-30,40,96,-18,ABC.m[0]),...box3(-41,95,-31,41,98,-17,ABC.g),...abG({y:92,z:-17.8},abSign(.4,12)));return abSun(F)};
function blDraw(px,py){if(rlIn(P)||RLD)return;const near=blAt(),b=G.bls;BLS.forEach((q,i)=>{if(Math.abs(q.x-px)>1100*VFR||Math.abs(q.y-py)>900*VFR)return;const lit=b.f>>i&1;
  UP3.push({wx:q.x,wy:q.y,f:()=>{OX3=OY3=0;U3(q.x,q.y);sh3(q.x,q.y,46);m3('blshr',blShr3,q.x,q.y,CAMYAW,8,false,{st:1});if(lit){litW(q.x,q.y,50,170,'255,220,130');U1(q.x,q.y);blFlame(q.x,q.y-48*ZM*CP3,ZM*1.3,q.c)}U1(q.x,q.y);tx(near===i&&!lit?(b.s===2&&b.fl?'[E] LIGHT THE SHRINE':'[E] LOOK'):q.n.toUpperCase(),q.x,q.y-126*ZM*CP3,'#f8e8b0',11,'center')}})});
 if(b.fl&&WO[P.zn]&&P.zn!==ELZ){const x=WO[P.zn][0]+P.x,y=WO[P.zn][1]+P.y;UP3.push({wx:x,wy:y+2,f:()=>{OX3=OY3=0;litW(x,y,30,110,'255,220,130');U1(x,y);blFlame(x+15*ZM,y-26*ZM,ZM*.6,'#ffe08a')}})}}
/* a flame on the maps for each shrine still cold; gives the hover tips for the big one */
function blMark(x0,y0,k,r){const b=G.bls,L=[];if(b.s!==2)return L;const t=performance.now()/1000;BLS.forEach((q,i)=>{if(b.f>>i&1)return;const x=x0+(q.x-WX0)*k,y=y0+(q.y-WY0)*k,R=r+Math.sin(t*4+i);ctx.fillStyle='rgba(255,224,130,.35)';ctx.beginPath();ctx.arc(x,y,R*1.8,0,7);ctx.fill();
  for(const [m,c] of[[1.25,'#2a1604'],[1,'#ff9a2a'],[.55,'#fff0a0']]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x,y-R*1.5*m);ctx.quadraticCurveTo(x+R*1.2*m,y,x,y+R*m);ctx.quadraticCurveTo(x-R*1.2*m,y,x,y-R*1.5*m);ctx.fill()}L.push({x,y,n:q.n+' (carry the holy flame here)'})});return L}
/* ===== end of the blessing of the dawn ===== */
