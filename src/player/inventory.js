/* ================= inventory ================= */
const ip=id=>id.split(':');
/* golden items (it2, 2026-12-06): 1 in 50 fish, logs, ore and trap catches come golden: v:<the normal id>. Worth 10x, never stack
   or go in a sack (a bag slot each), and still usable: a golden raw fish or meat cooks into golden food that heals 1.5x and gives +0.5 HP and prayer a second for 5 s (it2, 2026-12-07; never
   burns), golden logs make a fire that lasts 3x as long */
const GOLD=1/50,GOLDX=10,GOLDH=1.5,GOLDT=5,gB=id=>id&&id[0]==='v'?id.slice(2):id,isGold=id=>!!id&&id[0]==='v';
function goldGet(g){G.log[g]=1;const inBag=invAdd(g);if(!inBag)G.claim.push(g);
 splat(P.x,P.y-80,'GOLDEN '+iName(gB(g)).replace(/^Raw /,'').toUpperCase()+'!','#ffd84a');burst(P.x,P.y-30,40,['#ffd84a','#fff2a0','#e8a820'],200,1.1,60);sfx('drop');
 note('A golden '+iName(gB(g)).toLowerCase()+'! Worth '+GOLDX+'x.'+(inBag?'':' Your bag is full: Captain Garrick is holding it.'),3.5);if(ONLINE)order({k:'gold',t:g})}
/* a catch: golden 1 time in 50 (or as told by gd), else the normal item. false: the bag had no room for a normal one */
function gotIt(id,gd){if(gd===undefined?Math.random()<GOLD:gd){goldGet('v:'+id);return true}return invAdd(id)}
/* it2: a rune-stone tile (raw essence is a blank one) and the four runes' symbols, drawn round 0,0 */
function runeTile(){const rr=(x,y,w,h,r)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.fill()};
 ctx.fillStyle='rgba(0,0,0,.3)';rr(-11,-13,26,31,6);ctx.fillStyle='#5e5c60';rr(-13,-16,26,31,6);ctx.fillStyle='#9a989e';rr(-12,-15,24,28,5);
 ctx.fillStyle='#b8b6bc';rr(-10,-13,20,22,4);ctx.strokeStyle='rgba(90,88,94,.45)';ctx.lineWidth=1;for(const [y0,d] of [[-9,2],[-4,-2],[1,1.5],[5,-1]]){ctx.beginPath();ctx.moveTo(-9,y0);ctx.quadraticCurveTo(0,y0+d,9,y0-d*.5);ctx.stroke()}
 ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(-9,-12,10,1.5)}
function runeSym(k){ctx.save();ctx.translate(0,-2);ctx.lineCap='round';ctx.lineJoin='round';const S=(c,w)=>{ctx.strokeStyle='rgba(40,30,30,.55)';ctx.lineWidth=w+2;ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()};
 if(k==='fire'){ctx.beginPath();ctx.moveTo(-6,5);ctx.lineTo(-4,-1);ctx.lineTo(-2,2);ctx.lineTo(1,-8);ctx.lineTo(2,0);ctx.lineTo(4,-2);ctx.lineTo(5,6);S('#e8301a',2)}
 else if(k==='earth'){ctx.beginPath();ctx.rect(-6,-5,12,11);S('#8a5a30',2);ctx.beginPath();ctx.moveTo(-5,-4);for(let x=-5;x<=5;x+=2)ctx.lineTo(x,-4-((x+5)%4?1.2:0));S('#3aa03a',1.5)}
 else if(k==='air'){ctx.beginPath();for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2;ctx.arc(Math.cos(a)*4.6,Math.sin(a)*4.6,3.4,a-1.45,a+1.45)}ctx.closePath();S('#3ab0e8',1.6)}
 else if(k==='water'){ctx.beginPath();ctx.moveTo(-6,7);ctx.quadraticCurveTo(-6,-6,6,-6);ctx.moveTo(6,6);ctx.quadraticCurveTo(-2,4,-1,-4);ctx.quadraticCurveTo(0,-6,3,-6);S('#2a8ae8',1.8)}
 ctx.restore()}
function iName(id){if(id[0]==='N'){const n=iName(nOf(id));return n?n+' (note)':n}if(isGG(id))return '(g) '+iName(gB(id));if(isGold(id))return 'Golden '+iName(gB(id)).replace(/^Raw /,'raw ');if(id[0]==='O')return phName(id);if(id[0]==='J')return (GMK[ip(id)[1]]||{n:id}).n;const [t,a,b]=ip(id);return t==='w'?ITEMS[a][+b][0]:t==='a'?PN[+a][+b]:t==='f'?FOOD[a].n:t==='p'?POT[a].n:t==='r'?ARTS[+a].n:t==='e'?PETS[+a].n:t==='m'?MJ[+a][1]:t==='q'?'Raw '+FISH[a].n.toLowerCase():t==='j'?TRAPS[+a].n:t==='b'?'Fishing bait':t==='u'?'Home teleport':t==='s'?(SACK[a]?SACK[a].n:'Sack'):t==='z'?(+a?'Hobo stick (loaded)':'Hobo stick'):t==='g'?'Ironwood branch':t==='i'?LANT[+a][0]:t==='d'?(a==='b'?BCAPE[+b].n:a==='m'?SK[b]+' cape':CAPEC[+b][0]+' cape'):t==='o'?RODN[+a]||RODN[0]:t==='k'?'Butchering knife':t==='t'?TOOLN[+a]||TOOLN[0]:t==='x'?AXES[+a][0]:t==='y'?PICKS[+a][0]:t==='n'?ORES[a].n:t==='B'?BARS[a].n:t==='H'?HAMN[+a]||HAMN[0]:t==='F'?CRM[a].n:t==='G'?'Uncut '+GEMS[a].n.toLowerCase():t==='K'?GEMS[a].n:t==='E'?HERBS[+a].n:t==='A'?AMMO[a].n:t==='C'?CTN[+a]||CTN[0]:t==='c'?'Rope':t==='l'?LOGS[+a].n:t==='h'?(b==='0'?'Raw '+ANI[a].n.toLowerCase()+' meat':ANI[a].n+' '+ANI[a].hide):id}
/* it2 (2026-12-09): prices for things that had none, so Pip can buy them. Starter weapons, sacks, the hobo stick and pets stay unsellable */
const XPR=(()=>{const o={},T=[30000,60000,120000,240000];[['o',1],['x',5],['y',5],['t',1],['H',1],['C',2]].forEach(([k,f])=>T.forEach((v,i)=>o[k+':'+(f+i)]=v));
 [1000,3000,8000,20000].forEach((v,i)=>o['j:'+(4+i)]=v);[300,300,600,2000,150,300,300,300,300,300].forEach((v,i)=>o['i:'+i]=v);o['g:0']=6000;return o})();
function iPrice(id){if(id[0]==='N')return iPrice(nOf(id));if(isGold(id))return iPrice(gB(id))*GOLDX;if(id[0]==='O')return phPrice(id);if(id[0]==='J'){const g=GMK[ip(id)[1]];return g?g.wp?24000:6000:0}const [t,a,b]=ip(id);{const x=XPR[t+':'+a];if(x&&id===t+':'+a)return x}if(t==='m')return 200;if(t==='s'||t==='z'||t==='g'||t==='i')return 0;if(t==='d')return a==='b'?(BCAPE[+b].done?0:b==='0'?600000:150000):a==='m'?MCAPEP:CAPEP;return t==='w'?ITEMS[a][+b][3]:t==='a'?Math.round(ARMS[+a].cost*FR[+b]/5)*5:t==='f'?FOOD[a].c:t==='p'?POT[a].c:t==='r'?ARTS[+a].cost:t==='h'?ANI[a].p*(b==='0'?3/2:3):t==='q'?FISH[a].p*3:t==='j'?TRAPS[+a].c:t==='b'?1:t==='u'?100:t==='o'?(+a?0:100):t==='k'?1500:t==='t'?(+a?0:2000):t==='x'?AXES[+a][3]:t==='y'?PICKS[+a][3]:t==='n'?ORES[a].p*3:t==='B'?BARS[a].p*3:t==='H'?(+a?0:100):t==='F'?CRM[a].p*3:t==='G'?GEMS[a].p*2:t==='K'?GEMS[a].p*3:t==='E'?HERBS[+a].p*3:t==='A'?AMMO[a].p*3:t==='C'?(+a<2?100:0):t==='c'?100:t==='l'?LOGS[+a].p*3:0}
/* it2's economy rework (2026-12-05): Olwen sells only weaker food, and dearly, so catching and cooking your own is the way to heal well */
const OLWP={'f:bread':60,'f:shrimp':75,'f:trout':300,'p:pray':300},OLWS=Object.keys(OLWP),bPrice=id=>Math.round((OLWP[id]||iPrice(id))*mkpQ(id));
/* merchants pay a third of the buy price. Pip buys every resource; the specialist for a resource pays more (it2, 2026-12-06):
   Hilda double for meat, Tobias 1.25x for hides and furs, Jack 1.5x for logs, Dorrin 1.5x for ore */
/* it2: a merchant pays you at most SLIM coins, refilled every 10 minutes (per merchant, on this character) */
const SLIM=10000,SLT=600000,SLIMX={w:100000,a:100000,wt:250000,ap:50000},slMax=t=>SLIMX[t]||SLIM; /* it2 (2026-12-11): Smithy Brom (weapons) and Elda (armour) pay up to 100k */
const slLeft=t=>{const s=G.sl[t];return !s||Date.now()-s.t>=SLT?slMax(t):Math.max(0,slMax(t)-s.n)},slWhen=t=>{const s=G.sl[t];if(!s)return '';const ms=Math.max(0,SLT-(Date.now()-s.t)),m=Math.floor(ms/60000),q=Math.ceil(ms%60000/1000);return m+':'+String(q===60?59:q).padStart(2,'0')};
const SELLX={bu:{h:2},tr:{h:1.25},lj:{l:1.5},mn:{n:1.5},mo:{q:1.5,f:1.5},g:{f:.6},sm:{B:1.5},cr:{F:1.5,K:1.5,G:1.5}}; /* it2: Pip takes cooked food cheap (0.6x); Old Marlo pays 1.5x for raw and cooked fish */
const sellP=id=>state==='shop'&&UNQ(id)&&(tab==='wt'||tab==='w'||tab==='a')?Math.floor(iPrice(id)*(tab==='wt'?1:.8)):Math.floor(iPrice(id)*(state==='shop'&&SELLX[tab]&&SELLX[tab][gB(id)[0]]||1)/(RAWS.has(gB(id)[0])?6:3)*mkpQ(id)); /* mkpQ: the price moves with the merchants' stock (shop-stock.js) */
/* it2 (2026-12-22, the economy check, 2a): what you gather and make from it (logs, ore, bars, raw fish, food, hides) sells for 1/6 of its price, gear still 1/3 */
const RAWS=new Set(['l','n','B','q','f','h']); /* it2 (2026-12-11): uniques sell for 80% to Brom and Elda, 100% to the wandering trader */
/* which merchant (shop tab) buys which item types: weapons, armour, food + potions, artifacts */
const BUYS={w:'w',a:'a',s:'fp',v:'r',s1:'r',s2:'r',s3:'r',g:'warpfqlnBFGKEhioxytjHCAsbkcugzemdOJ' /* it2 (2026-12-09): Pip buys everything that has a price */,bu:'hk',tr:'hj',lj:'lx',mn:'ny',mo:'qf',sm:'BH',cr:'FGKECAJ',ap:'OE',wt:'warpfqlnBFGKEhioxytjHCAsbkcugzemdOJ' /* the wandering trader buys everything with a price */}; /* axes and logs: Jack; pickaxes and ore: Dorrin */
/* merchant jobs (it2, 2026-12-06): each merchant asks for one unique piece at a time (m:<i>), dropped only by its monster
   while you have the job, or for one of a boss's rare drops (never a pet). They pay 1.5x what the piece is worth */
const MJ=[
 ['w',"Goblin war-whetstone",'goblin',0],['w',"Lich's iron nails",'necro',1],['w',"Forge-heart ingot",'golem',2],['w',"Frost-forged rivets",'icearcher',3],['w',"Silksteel wire",'webshooter',4],['w',"Coral-steel ingot",'harpooner',5],['w',"Sunbaked bronze",'scorpio',6],['w',"Voidiron shard",'shade',7],['w',"Stormglass edge",'thunderer',8],['w',"Dragonsteel scale",'firebow',9],
 ['a',"Goblin hide strap",'archer',0],['a',"Gravecloth bolt",'zombie',1],['a',"Ember-tempered buckle",'imp',2],['a',"Yeti fur lining",'yeti',3],['a',"Spider-silk padding",'spiderling',4],['a',"Pearl clasp",'merfolk',5],['a',"Mummy's gilded wrap",'mummy',6],['a',"Shadowweave hood",'voidcaller',7],['a',"Thunderbird plume",'rocgiant',8],['a',"Wyvern hide",'wyvern',9],
 ['s',"Hill giant's cookpot",'giant',0],['s',"Grave-moss",'colossus',1],['s',"Fire salt",'ember',2],['s',"Frost-berry",'frostmage',3],['s',"Spider egg",'giantspider',4],['s',"Sea-witch kelp",'seawitch',5],['s',"Desert lotus",'sandpriest',6],['s',"Nightshade bloom",'darkhound',7],['s',"Storm-honey",'stormimp',8],['s',"Drake pepper",'drakeling',9],
 ['v',"Goblin shaman's charm",'wizard',0],['v',"Bone idol",'bonearcher',1],['v',"Magma pearl",'brute',2],['v',"Frozen tear",'frostling',3],['v',"Brood-witch's eye",'broodwitch',4],['v',"Crab-king's crown",'crabking',5],['v',"Sphinx riddle-stone",'sphinx',6],['v',"Void lantern",'nightbow',7],['v',"Lightning in a jar",'skyarcher',8],['v',"Flamecaller's ember",'flamecaller',9],
 ['g',"Goblin coin purse",'goblin',0],['g',"Old crypt key",'zombie',1],['g',"Brass forge gear",'golem',2],['g',"Ice-fishing hook",'frostling',3],['g',"Spider-silk rope",'spiderling',4],['g',"Sunken bell",'merfolk',5],['g',"Tomb map",'mummy',6],['g',"Shadow compass",'shade',7],['g',"Storm kite",'stormimp',8],['g',"Dragon's tooth",'drakeling',9]];
const MJN={w:'Smithy Brom',a:'Elda',s:'Olwen',v:'Shifty Sid',g:'Pip'};
const mjVal=a=>Math.round(500*Math.pow(1+a,1.5)/50)*50; /* what a dungeon's unique piece is worth */
const mjPay=j=>j.k==='u'?Math.round(mjVal(MJ[j.i][3])*1.5):Math.round(iPrice(j.id)*1.5); /* 1.5x what the piece is worth */
const mjWhat=j=>j.k==='u'?MJ[j.i][1]:iName(j.id);
/* a new job for merchant m: a unique piece from a dungeon you've reached, or now and then a boss drop you've seen */
function mjNew(m){const L=MJ.map((r,i)=>i).filter(i=>MJ[i][0]===m&&MJ[i][3]<=G.un),B=[];
 for(let a=0;a<AREAS.length;a++)if(G.kc[a]||G.clr[a])for(const id of BOSSDROP[AREAS[a].boss]||[])if((m==='w'&&id[0]==='w')||(m==='a'&&id[0]==='a'))B.push(id);
 if(B.length&&Math.random()<.3)return {k:'b',id:B[Math.floor(Math.random()*B.length)]};
 return L.length?{k:'u',i:L[Math.floor(Math.random()*L.length)]}:null}
const mjHave=j=>G.inv.findIndex(v=>v===(j.k==='u'?'m:'+j.i:j.id));
function mjTake(m){if(G.mj[m])return;const j=mjNew(m);if(!j)return note('No work for you yet.',2);G.mj[m]=j;save();
 note(MJN[m]+': "Bring me '+mjWhat(j)+(j.k==='u'?', from the '+((QT[MJ[j.i][2]]&&QT[MJ[j.i][2]].p)||T[MJ[j.i][2]].nm.toLowerCase()+'s')+' of '+AREAS[MJ[j.i][3]].n:'')+'. I\'ll pay '+mjPay(j).toLocaleString()+' coins."',6)}
function mjHand(m){const j=G.mj[m],i=j?mjHave(j):-1;if(i<0)return;G.inv[i]=null;const c=mjPay(j);G.bank+=c;G.xp.slay+=Math.round(c/20);lvl('slay');G.mj[m]=null;save();
 sfx('coin');note(MJN[m]+' pays you '+c.toLocaleString()+' coins (into your bank).',4)}
/* a kill by anyone in your fight may drop the piece your job asks for (only on this computer: only your save changes) */
function mjDrop(e){if(!earn()||!G.mj)return;for(const m in G.mj){const j=G.mj[m];if(!j||j.k!=='u'||MJ[j.i][2]!==e.t||mjHave(j)>=0)continue;
  const td=T[e.t];if(Math.random()>=(td.mini||td.boss?.34:1/30))continue;
  const id='m:'+j.i;if(!giveItem(id))note('Inventory full! Collect it from Captain Garrick.',4);say('JOB DROP: '+MJ[j.i][1]+'! Take it to '+MJN[m]+'.',4);sfx('drop');save()}}
const canSell=id=>{if(!id)return false;const b=gB(id);return !!(state==='shop'&&BUYS[tab]&&BUYS[tab].includes(b[0])&&!(tab==='mo'&&b[0]==='f'&&!FISH[ip(b)[1]])&&!(tab==='bu'&&b[0]==='h'&&ip(b)[2]!=='0')&&!(tab==='tr'&&b[0]==='h'&&ip(b)[2]!=='1')&&sellP(id)>0)};
function iTip(id){const L=iTip0(id);if(!id||!Array.isArray(L))return L;const b=gB(id);if(ugUniq(b))return L.concat(['Common fragments repair it too']);if(!UNQ(b))return L;
 if(foBrk(b)>=0)return L;const gs=gemsOf(b);return L.concat(gs.length?['Gems: '+gs.map(k=>GMK[k].s).join(', ')]:['No gems set (3 slots)'],[FRAGN[URAR(b)]+' unique',dur(b)?'Durability: '+dur(b)+' / '+DURMAX:'Worn out: '+uqLess(b)+' until repaired'])}
function iTip0(id){if(id[0]==='N')return [iName(id),'Any number in one bag slot','Good for contracts, trades and the market','Put it in the chest at a bank to get the real thing'];if(id[0]==='J'){const g=GMK[ip(id)[1]];return g?[g.n+(qty(id)>1?' x'+qty(id):''),g.d,g.wp?'Goes in: '+g.wp:'Goes in any boss unique','Set it at the Gemsetter\'s bench']:[id]}if(isGG(id)){const L=iTip(gB(id))||[];return [iName(id)].concat(L.slice(1),['(g): +'+Math.round(GLDB*100)+'% to its bonuses','A whole (g) set: +'+Math.round(GSETB*100)+'% damage, '+Math.round(GSETB*100)+'% less damage taken','Worth '+GOLDX+'x the normal one'])}
 if(id[0]==='O')return phTip(sBase(id));
 if(isGold(id)){const L=iTip(gB(id))||[];const fd=gB(id).startsWith('f:')&&FOOD[ip(gB(id))[1]];return [iName(id)].concat(fd?['Heals '+Math.floor(fd.h*GOLDH)+' HP','Then +0.5 HP and prayer a second for '+GOLDT+' s']:[],L.slice(fd?2:1),['Golden: worth '+GOLDX+'x the normal one'],gxWho(id)?['Swap it for 10 normal ones at '+gxWho(id)]:[])}const [t,a,b]=ip(id);
 if(t==='w'){const w=ITEMS[a][+b],L=[w[0],'+'+w[2]+' max hit ('+SNAME[a]+')','Needs '+SK[a]+' level '+w[1]];if(w[4])L.push('Boss weapon: '+WSP[w[4]]);if(a==='ranged'&&longB(+b))L.push('Longbow: shoots 25% further');if(WATK[a+':'+b])L.push('Attack: '+WATK[a+':'+b].d,...wTip(WATK[a+':'+b]));if(a==='magic')L.push(MSP[+b]?'Special: '+MSP[+b].n+', '+MSP[+b].d:'Special: an arcane nova');return L}
 if(t==='a'&&ARMS[+a].skill){const A=ARMS[+a];return [PN[+a][+b],A.n+' set ('+['hat','body','legs'][+b]+'), a skilling set',...(A.s==='magma'?['+2.5% Mining, Smithing and','Crafting XP, and move speed','Whole set: +15% XP in all three,','a 10% chance of 2x and','+10% move speed','From Forgekeeper Ignar, for','the Magma Behemoth\'s points']:['+2.5% '+SK[A.s]+' XP','Whole set: +15% '+SK[A.s]+' XP','No combat stats','A rare drop from '+SK[A.s]])]}
 if(t==='a'){const A=ARMS[+a];/* it2: say what this piece gives, not "25% of set bonus" */
  const k=FR[+b],one=A.skill?bonus(A):bonus(Object.assign({},A,{dmg:A.dmg*k,tk:A.tk*k,hpb:A.hpb*k,mv:A.mv*k,rg:(A.rg||0)*k,as:A.as*k,dv:A.dv*k}));
  const nice=t=>t.replace(/(\d+)% (mag|rng|mel) def/,(m,n,q)=>n+'% less '+{mag:'magic',rng:'ranged',mel:'melee'}[q]+' damage taken').replace(' no def',', no defence').replace(/ dmg/g,' damage').replace(/ (\+|-|\d)/g,', $1').replace(/^, /,'');
  return [PN[+a][+b],A.n+' '+['hat','body','legs'][+b],'Needs '+(A.all?'any combat':SK[A.s])+' level '+A.req,'This piece: '+nice(one),'All 3 pieces: '+nice(bonus(A)),'Wear all 3 for: '+A.d]}
 if(t==='f')return [FOOD[a].n,'Heals '+FOOD[a].h+' HP','Takes one inventory slot'].concat(MEALO[id]?['A dish, made on a fire: '+mealSay(MEALO[id])]:FOOD[a].m?['Cooked on a fire']:[]);
 if(t==='p')return [POT[a].n,'Restores '+POT[a].r+' prayer points'];
 if(t==='r')return [ARTS[+a].n,ARTS[+a].d,'You can wear two artifacts'];
 if(t==='m')return [MJ[+a][1],'A job piece for '+MJN[MJ[+a][0]],'Right-click '+MJN[MJ[+a][0]]+' in town to hand it in'];
 if(t==='q'){const f=FISH[a];return ['Raw '+f.n.toLowerCase(),'Cook it on a fire (Cooking '+COOKR[sBase(id)].lv+')','Pip at the General store buys it']}
 if(t==='j'){const r=TRAPS[+a];return [r.n,'Needs Hunter level '+r.lv,'Catches '+r.a.map(k=>ANI[k].n.toLowerCase()+'s').join(' and '),'Click it in your bag out hunting to set it','Press E by it to collect a catch or pick it up']}
 if(t==='b')return ['Fishing bait'+(qty(id)>1?' x'+qty(id):''),'Each fish you catch uses one','Pip sells it'];
 if(t==='u')return ['Home teleport'+(qty(id)>1?' x'+qty(id):''),'Click it to go home: your house','if you own one, or the town square.','Works in a fight: you leave it','and keep everything. One use each.'];
 if(t==='s'){const S=SACK[a],u=sackUse(G,a),lv=G.sb[a]||0;const L=skL(G,a);return [S.n+': '+skN(G,a)+' / '+(skSize(G,a)||sackCap(lv)),S.what+', any mix'].concat(L.slice(0,8).map(v=>'  '+qty(v)+' x '+iName(v)),L.length>8?['  ...and '+(L.length-8)+' more']:[],['Click to see inside and take things out','Works while it\'s in your bag (or on the hobo stick)'])}
 if(t==='z')return ['Hobo stick'+(G.hs.on.length?' (loaded)':''),'Carries '+G.hs.c+' sacks (up to '+HSMAX+')','Tie on sacks at '+sackCap(SACKMAX)+': each holds 100 more','Tied on: '+(G.hs.on.length?G.hs.on.map(k=>SACK[k].n.toLowerCase()).join(', '):'none'),'Click it to tie sacks on or off'];
 if(t==='d'&&a==='b'){const c=BCAPE[+b];return [c.n,c.done?'For doing everything there is to do':'Won by slaying '+(T[c.boss].nm.includes(',')?'':'the ')+T[c.boss].nm,'+'+Math.round(c.dmg*100)+'% damage in every style','-'+Math.round(c.dv*100)+'% damage taken from every style','+'+Math.round(c.hpb*100)+'% max HP, +'+c.pr+' prayer points'].concat(c.mv?['+'+Math.round(c.mv*100)+'% move speed, +'+c.rg+' HP a second']:[],['+'+c.sm+' Summoning levels for followers','Click it to wear it'])}
 if(t==='d')return a==='m'?[iName(id),'For reaching level 100 in '+SK[b],'Wear it, then click it in the Gear tab','to teleport to '+CTP[b][3]]:[iName(id),'From Madame Fenwick','Click it to wear it'];
 if(t==='i')return [LANT[+a][0]+(qty(id)>1?' x'+qty(id):'')].concat(LANT[+a][1]);
 if(t==='g')return ['Ironwood branch','A rare find while chopping trees','(more often from the best trees)','Click it: your hobo stick carries one more sack'];
 if(ugUniq(id))return [iName(id),'Unique ('+ugFrom(id)+')'].concat(ugBuffs(id)).concat([dur(id)?'Uses left: '+dur(id)+' / '+DURMAX:'Worn out: '+(ugFrom(id)==='found'?'repair it at the Gemsetter\'s bench':ugFrom(id)+' can repair it')]).concat(t==='j'?['Needs Hunter level '+TRAPS[+a].lv]:['Keep it in your bag']);
 if(t==='o')return ['Fishing rod','Keep it in your bag and press E','by the ripples at the lake to fish'];
 if(t==='k')return ['Butchering knife','Needs Hunter level '+KNIFE_LV,'Keep it in your bag: boar and tougher animals','only give meat with it, and every animal','often gives an extra meat and an extra hide'];
 if(t==='t')return ['Cooking tools','A pot and a spatula','Keep them in your bag to cook food','that needs Cooking level '+TOOLS_LV+' or more'];
 if(t==='x'){const x=AXES[+a];return [x[0],'Needs Woodcutting level '+x[1],'One swing every '+x[2]+' s','Keep it in your bag to chop trees']}
 if(t==='l')return [LOGS[+a].n+(qty(id)>1?' x'+qty(id):''),'Chopped from '+['a tree','an oak','a willow','a maple','a yew','a starwood tree'][+a],'Jack the lumberjack buys logs'];
 if(t==='y'){const x=PICKS[+a];return [x[0],'Needs Mining level '+x[1],'One swing every '+x[2]+' s','Mines ores that need a '+PKN[pTier(+a)]+' pickaxe or less','Keep it in your bag to mine']}
 if(t==='F'&&foBrk(gB(id))>=0)return [CRM[a].n,CRM[a].d,...foBTip(foBrk(gB(id)))];if(t==='F'){const m=CRM[a];return [m.n+(qty(id)>1?' x'+qty(id):''),m.d,a==='guide'?'Also in your Book tab, any time':a==='rift'?'Somewhere near the Ember Volcano there is a place for it':'Aurelia at the workshop buys it']}
 if(t==='G')return ['Uncut '+GEMS[a].n.toLowerCase()+(qty(id)>1?' x'+qty(id):''),'A rare find while mining','Cut it with a chisel at the jeweller\'s bench (Crafting '+GEMS[a].lv+')'];
 if(t==='K')return [GEMS[a].n+(qty(id)>1?' x'+qty(id):''),'A cut gem, for jewellery and staves'];
 if(t==='E')return [HERBS[+a].n+(qty(id)>1?' x'+qty(id):''),HERBS[+a].sw?'A swamp herb from The Mire':'A tier '+(+a+1)+' herb','Keep it: Herblore is coming'];
 if(t==='A'){const m=AMMO[a];return [m.n+(qty(id)>1?' x'+qty(id):''),'+'+m.b+' max hit with '+(m.s==='ranged'?'a bow':'a staff'),'Click it to put it in your ammo slot (Gear tab)','Each '+(m.s==='ranged'?'arrow you shoot':'spell you cast')+' uses one']}
 if(t==='C'&&+a<2)return [CTN[+a],+a?'Keep it in your bag to sew leather and robes':'Keep it in your bag to cut gems and make jewellery'];
 if(t==='B'){const o=BARS[a];return [o.n+(qty(id)>1?' x'+qty(id):''),'Smelted from '+o.ore.map(([q,n])=>n+' '+iName(q).toLowerCase()).join(' and ')+(o.sm?', at the '+((SMLT.find(s=>s.k===o.sm)||{}).n||'').toLowerCase():''),'Smithing level '+o.lv,'Marcus the blacksmith buys bars']}
 if(t==='H')return ['Hammer','Keep it in your bag to smith','at an anvil (Marcus has one, south of the quarry)'];
 if(t==='n'){const o=ORES[a];return [o.n+(qty(id)>1?' x'+qty(id):''),o.w?'Mined in '+o.w+' (Mining '+o.lv+')':o.dk?'Mined from floor '+o.L+' of the Dark Oak mine down':'Mined from level '+o.L+' of the mine down','Dorrin the miner buys ore']}
 if(t==='c')return ['Rope'+(qty(id)>1?' x'+qty(id):''),'Press E at a hole in the mine to tie it','and climb down to the next level.','Each hole needs one rope, once.'];
 if(t==='h')return [iName(id),b==='0'?'Can\'t be eaten raw':'From a '+ANI[a].n.toLowerCase(),'Pip at the General store buys it'];
 if(t==='e'){const q=PETS[+a];return [q.n,q.d||'No bonus yet','Follows you and fights by your side','One pet at a time (Gear tab)']}
 return [id]}
const useLabel=id=>id[0]==='F'&&BAITK(ip(sBase(id))[1])>=0?'Put in your trap':isGold(id)?(useLabel(gB(id))||'Look'):id[0]==='d'?'Wear':id[0]==='j'?'Set trap':id[0]==='q'?'Cook':id[0]==='h'?(ip(id)[2]==='0'?'Cook':undefined):({f:'Eat',p:'Drink',a:'Wear',r:'Wear',w:'Wield',e:'Take along',l:'Light a fire'})[id[0]];
const invFree=()=>G.inv.filter(v=>!v).length;
const invAdd=id=>invAddTo(G,id);
const invCount=t=>G.inv.filter(v=>v&&v[0]===t).length;
const chestCap=()=>G.house.chest?CHEST[G.house.chest-1].cap:0;
function owned(id){if(G.inv.includes(id)||(G.belt&&G.belt.l.includes(id))||(G.lbx||[]).includes(id)||G.stor.some(v=>sid(v)===id)||(G.ward||[]).includes(id)||G.claim.includes(id)||G.cape===id||grAll().includes(id))return true;const [t,a,b]=ip(id);return t==='w'?G.eq[a]===+b:t==='a'?G.wr[+b]===+a:t==='r'?G.ae.includes(+a):t==='e'?G.pet===+a||G.pets.includes(id):false}
/* dev mode (it2, 2026-12-06): a secret code in Options > Version turns it on for this character. Only the code's SHA-256 is in the page.
   On: a copy of the character is kept (G.dev.bak) and the Dev screen gives any item and sets any level. Off: the character is put back
   exactly as it was (only the online reward guard nt and the id stay as they are now). Works solo and online */
/* dev sliders (it2): kept in G.dev.t, so leaving dev mode resets them. dv: your own value (your own rewards, gathering). What the shared world needs goes in the kit: kdv / wdv (player/dev-fly.js) */
const DVD={drop:1,spawn:1,gold:1,res:1,hunt:1,diff:1,god:0,mspd:1,fly:0};
const dv=k=>G&&G.dev&&G.dev.t&&G.dev.t[k]!=null?G.dev.t[k]:DVD[k];
const DVS=[['drop','Boss drop chance',.25,20],['gold','Coins and rewards',.25,20],['res','Rock, tree, fish respawn',.1,4],['spawn','Chaos / Mayhem spawn timers',.1,4,'the whole team'],['hunt','Trap catch time',.1,4],['diff','Enemy difficulty',.1,5,'their health: the whole team'],['mspd','Your movement speed',.5,12]];
const DEVH='9e1b9c06252216f8c92700203e428448dc8ac0f8d14a6a9dc285adb467cd414e';let devEdit=false,devTxt='',devMsg='',DEVC='w',DEVPG=0;
async function devTry(){const t=devTxt.trim().toUpperCase();devEdit=false;
 try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('gf-dev:'+t)),h=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  if(h!==DEVH){devMsg='That code is not right.';return}}catch(e){devMsg='Dev mode needs a secure page (https).';return}
 devMsg='';devOn()}
function devOn(){if(!G||G.dev)return;const bak=JSON.stringify(G);G.dev={bak};save();OPT=0;sfx('summon');note('Dev mode on. Turn it off in Options to put this character back as it was.',4);devOpen()}
function devOff(){if(!G||!G.dev)return;let o;try{o=JSON.parse(G.dev.bak)}catch(e){return note('The saved copy is broken: dev mode stays on.',4)}
 const nt=G.nt,id=G.id;if(!ONLINE&&devFly())flyLand(P);G=fixG(o);G.nt=nt;G.id=id;G.dev=null;if(typeof fixHp==='function')fixHp();save();OPT=0;if(state==='shop'&&tab==='dev')toTown();sfx('click');note('Dev mode off: your character is back as it was.',4)}
function devOpen(){if(!G.dev)return;DEVP=false;if(state==='play'||state==='dead'||state==='won')return note('Open it in town.',2);if(state!=='town')toTown();open({id:'dev'})}
/* every item the game has, by kind, for the Dev screen */
const DEVK=[['w','Weapon'],['a','Armour'],['r','Artif.'],['f','Food'],['s','Skill'],['t','Tools'],['o','Other']];
function devItems(c){const L=[],ok=id=>{try{const n=iName(id);return !!n&&!/undefined|NaN/.test(n)}catch(e){return false}},add=id=>{if(ok(id))L.push(id)};
 if(c==='w')for(const s of ST)ITEMS[s].forEach((x,i)=>add('w:'+s+':'+i));
 if(c==='a')ARMS.forEach((x,i)=>{for(let j=0;j<3;j++)add('a:'+i+':'+j)});
 if(c==='r')ARTS.forEach((x,i)=>add('r:'+i));
 if(c==='f'){for(const k in FOOD)add('f:'+k);for(const k in POT)add('p:'+k);for(const r of PHR)add('O:'+r.k+':100:300:0');add('O:kit:0:0:0')}
 if(c==='s'){for(const k in FISH)add('q:'+k);LOGS.forEach((x,i)=>add('l:'+i));for(const k in ORES)add('n:'+k);for(const k in BARS)add('B:'+k);for(const k in CRM)add('F:'+k);for(const k in GEMS){add('G:'+k);add('K:'+k)}HERBS.forEach((x,i)=>add('E:'+i));for(const k of hAni())for(const j of [0,1])add('h:'+k+':'+j);LANT.forEach((x,i)=>add('i:'+i))}
 if(c==='t'){RODN.forEach((x,i)=>add('o:'+i));AXES.forEach((x,i)=>add('x:'+i));PICKS.forEach((x,i)=>add('y:'+i));TOOLN.forEach((x,i)=>add('t:'+i));TRAPS.forEach((x,i)=>add('j:'+i));HAMN.forEach((x,i)=>add('H:'+i));CTN.forEach((x,i)=>add('C:'+i));for(const k in AMMO)add('A:'+k);
  for(const k in SACK)add('s:'+k);['b:0','k:0','c:0','u:0','g:0','z:0'].forEach(add)}
 if(c==='o'){PETS.forEach((x,i)=>add('e:'+i));MJ.forEach((x,i)=>add('m:'+i));CAPEC.forEach((x,i)=>add('d:c:'+i));CSK.forEach(k=>add('d:m:'+k));BCAPE.forEach((x,i)=>add('d:b:'+i))}
 return L}
function devGive(id,n){if(stk(id)){for(let i=0;i<n;i++)if(!invAdd(id)){G.claim.push(mkS(id,n-i));break}}else for(let i=0;i<n;i++)giveItem(id);G.log[id]=1;save();sfx('coin');note('Gave '+(n>1?n+'x ':'')+iName(id)+'.',1.5)}
function devLv(k,v){G.lv[k]=Math.max(1,Math.min(MAXLV,v));G.xp[k]=0;if(typeof fixHp==='function')fixHp();save()}
let DEVP=false,DEVDR=null;
function devTune(){if(!G.dev.t)G.dev.t={};const T_=G.dev.t,x=40,w=720;card(24,90,752,374);tx('TUNING (only while dev mode is on)',W/2,112,'#ffd860',13,'center');
 DVS.forEach(([k,l,lo,hi,sub],i)=>{const y=122+i*39,bx=x+250,bw=360,v=dv(k),lg=a=>Math.log(a),f=(lg(v)-lg(lo))/(lg(hi)-lg(lo));
  tx(l,x,y+18,'#fff',12);if(sub)tx(sub,x,y+32,'#999',9);
  inset(bx,y+8,bw,12);ctx.fillStyle='#c8a028';ctx.fillRect(bx+1,y+9,Math.max(0,Math.min(1,f))*(bw-2),10);
  const one=(0-lg(lo))/(lg(hi)-lg(lo));ctx.fillStyle='#fff';ctx.fillRect(bx+one*bw-1,y+4,2,20);
  const set=()=>{const q=cl((mx-bx)/bw,0,1),r=Math.exp(lg(lo)+q*(lg(hi)-lg(lo)));T_[k]=Math.abs(r-1)<.06?1:Math.round(r*100)/100};
  if(down&&my>=y&&my<=y+28&&mx>=bx-6&&mx<=bx+bw+6){set();DEVDR=1}BT.push({x:bx-6,y,w:bw+12,h:28,fn:set});
  tx('x'+v,bx+bw+16,y+19,'#ffd860',12);btn(bx+bw+70,y+4,50,22,'Reset',()=>{T_[k]=1})});
 {const y=124+DVS.length*39;tx('God mode',x,y+18,'#fff',12);tx('you take no damage',x,y+32,'#999',9);
  btn(x+250,y+2,110,28,dv('god')?'On':'Off',()=>{T_.god=dv('god')?0:1;save()},dv('god')?'#3a6a30':null);
  tx('Fly  [V]',x+390,y+18,'#fff',12);tx('over anything',x+390,y+32,'#999',9);btn(x+560,y+2,110,28,dv('fly')?'On':'Off',()=>flySet(!dv('fly')),dv('fly')?'#3a6a30':null)}
 if(!down&&DEVDR){DEVDR=null;save()}
 tx('All of it works online too, as long as you are in dev mode. Dev mode also lets you zoom out much further outside.',W/2,456,'#bbb',10,'center')}
function shopDev(){if(DEVP)return devTune()||btn(12,H-54,200,38,'Leave dev mode',devOff,'#7a2a2a')||btn(218,H-54,80,38,'Items',()=>{DEVP=false},'#5a3a6a');
 /* levels */
 card(12,90,286,374);tx('LEVELS',155,110,'#ffd860',13,'center');
 Object.keys(SK).forEach((k,i)=>{const y=117+i*22.6;tx(SK[k],22,y+15,COL[k]||'#ddd',11);tx(String(G.lv[k]),128,y+15,'#fff',12,'right'); /* 15 skills must end above the bottom buttons, or the page scrolls and hides them */
  [['-10',-10],['-1',-1],['+1',1],['+10',10],['Max',MAXLV]].forEach(([l,d],j)=>btn(136+j*31,y+1,29,20,l,()=>devLv(k,d===MAXLV?MAXLV:G.lv[k]+d)))});
 /* items */
 card(306,90,482,374);DEVK.forEach(([c,l],i)=>btn(312+i*67,96,64,24,l,()=>{DEVC=c;DEVPG=0},DEVC===c?'#6a5028':null));
 const L=devItems(DEVC),per=40,pages=Math.max(1,Math.ceil(L.length/per));DEVPG=Math.min(DEVPG,pages-1);
 L.slice(DEVPG*per,DEVPG*per+per).forEach((id,i)=>{const x=316+(i%10)*46,y=128+Math.floor(i/10)*48;slot(x,y,44,id,()=>devGive(id,1),()=>devGive(id,stk(id)?100:10))});
 tx('Click: give 1 · right-click: 100 (stacks) or 10 · full bag: Garrick',547,336,'#bbb',9,'center');
 if(pages>1){btn(420,346,80,24,'< Prev',()=>{DEVPG=Math.max(0,DEVPG-1)},null,DEVPG===0);tx((DEVPG+1)+' / '+pages,547,363,'#ddd',11,'center');btn(594,346,80,24,'Next >',()=>{DEVPG=Math.min(pages-1,DEVPG+1)},null,DEVPG>=pages-1)}
 btn(330,388,150,30,'+100,000 coins',()=>{G.bank+=100000;save();sfx('coin')},'#6a5a20');btn(490,388,150,30,'+1,000,000 coins',()=>{G.bank+=1e6;save();sfx('coin')},'#6a5a20');
 tx('Dev mode: Leave it to put this character back as it was before.',547,440,'#f8a',10,'center');
 btn(12,H-54,200,38,'Leave dev mode',devOff,'#7a2a2a');btn(218,H-54,80,38,DEVP?'Items':'Tuning',()=>{DEVP=!DEVP},'#5a3a6a');btn(508,H-54,140,38,'Map editor',mapOn,'#2a5a6a');btn(656,H-54,132,38,'Costume shop',csOpen,'#6a2a5a') /* (right of Back to town, which covered it at x 304) */}
/* it2 (2026-12-09, "1a"): the map editor (dev mode). Pick up any piece of scenery (buildings' signs, lamps, stalls, carts, benches,
   barrels, fences, statues, signposts ...), drag it, turn it, take it away, or add any model from the list. Edits show at once on
   this computer only (SET.map). Done downloads goblin-fields-map.json: send it to G in #development and it goes into MAPL below,
   so the layout is the same for everyone from the next release. Moves are for show: walls you bump into (the walk-in buildings,
   the town's buildings) and things you chop, mine or fish stay where they are. MAPV goes up each time a layout is baked in. */
const MAPV=1,MAPL={v:1,mv:{},add:{}};
let MAPED=false,MAPH=[],MSEL=null,MDRG=null,MPAL=false,MPG=0,MUND=[],MW=null;
const mapK=(z,q)=>z+'|'+(q.k==='sign3'?'sign':q.k)+'|'+Math.round(q.x)+'|'+Math.round(q.y); /* a two-line sign turns into sign3 when first drawn: one key for both */
function mapL(){if(MW)return MW;const m=SET.map;return m&&m.v===MAPV&&m.mv?m:MAPL}
const MAPM=k=>k.slice(0,2)==='p:'?(()=>PRM[k.slice(2)]({c:'#e84848'})):T3M[k];
const MAPN={bh:'House',fount:'Fountain',stall:'Market stall',stallG:'Guard stall',stallX:'Striped stall',mstall:'Merchant stall',amph:'Amphora',cyp:'Cypress tree',hall:'Work hall',spin:'Spinning wheel',wbench:'Workbench',sew:'Sewing bench',fletch:'Fletching bench',jewel:'Jeweller bench',wood:'Wood pile',potter:'Potter wheel',eob:'Essence obelisk',mstand:'Market stand',cart2:'Mine cart',sign3:'Tall signpost',crates:'Crate stack',heap:'Scrap heap',block:'Stone block',logs:'Log pile',keep:'Keep',shield:'Shield rack',rack:'Weapon rack',cart:'Covered cart'};
const mapNm=k=>{const b=k.replace('p:','');const n=MAPN[b]||b.charAt(0).toUpperCase()+b.slice(1);return k.slice(0,2)==='p:'?n+' (small)':n};
const MAPKS=()=>Object.keys(T3M).concat(Object.keys(PRM).map(k=>'p:'+k));
function mapQ(z,q){if(q.ai!=null)return q;const L=mapL(),v=L.mv[mapK(z,q)];if(v===undefined)return q;if(v===0)return null;
 const dy=v[1]-q.y;return Object.assign({},q,{x:v[0],y:v[1],r:v[2]|0,ly:q.ly!=null?q.ly+dy:undefined})}
function mapAdds(z){const a=mapL().add[z];if(!a||!a.length)return null;return a.map(([k,x,y,r],i)=>({k,x,y,r,mk:MAPM(k),ai:i,mkey:'+'+z+'|'+i,sh:8}))}
function mapRing(z,key,x,y){if(!MSEL||MSEL.key!==key)return;U3(x,y);const t=performance.now()/1000;ctx.strokeStyle='rgba(255,216,96,'+(.6+.4*Math.sin(t*6))+')';ctx.lineWidth=3;
 ctx.beginPath();ctx.ellipse(x,y,28,28*SP3,0,0,7);ctx.stroke();U1(x,y)}
function mapOn(){if(!G||!G.dev)return;const m=mapL();MW=JSON.parse(JSON.stringify({v:MAPV,mv:m.mv,add:m.add}));MAPED=true;MSEL=null;MPAL=false;MUND=[];toTown();
 note('Map editor: click a piece of scenery to pick it up, drag to move it. Walk with WASD.',5)}
function mapPush(){MUND.push(JSON.stringify(MW));if(MUND.length>60)MUND.shift()}
function mapKeep(){SET.map=MW;saveSettings()}
function mapGet(h){if(h.ai!=null){const a=MW.add[h.z][h.ai];return [a[1],a[2],a[3]|0]}const v=MW.mv[h.key];return v?v.slice():[h.q.x,h.q.y,0]}
function mapSet(h,x,y,r){x=Math.round(x);y=Math.round(y);if(h.ai!=null){const a=MW.add[h.z][h.ai];a[1]=x;a[2]=y;a[3]=r}
 else if(x===Math.round(h.q.x)&&y===Math.round(h.q.y)&&!r)delete MW.mv[h.key];else MW.mv[h.key]=[x,y,r]}
function mapW(){const [x,y]=mwl(),o=WO[P.zn]||[0,0];return [x+o[0],y+o[1]]}
function mapDown(){if(!MAPED||state!=='town'||!P||mx>=W||MPAL)return false;const [wx,wy]=mapW();let b=null,bd=46;
 for(const h of MAPH){const o=WO[h.z],d=Math.hypot(o[0]+h.x-wx,o[1]+h.y-wy);if(d<bd){bd=d;b=h}}
 if(!b){MSEL=null;return true}MSEL=b;mapPush();const o=WO[b.z];MDRG={dx:o[0]+b.x-wx,dy:o[1]+b.y-wy,on:false};return true}
function mapDrag(){if(!MDRG||!MSEL)return;if(!mHeld){MDRG=null;mapKeep();return}const [wx,wy]=mapW(),o=WO[MSEL.z],g=mapGet(MSEL);mapSet(MSEL,wx+MDRG.dx-o[0],wy+MDRG.dy-o[1],g[2])}
function mapTurn(){if(!MSEL)return;mapPush();const g=mapGet(MSEL);mapSet(MSEL,g[0],g[1],(g[2]+1)%4);mapKeep()}
function mapDel(){if(!MSEL)return;mapPush();if(MSEL.ai!=null)MW.add[MSEL.z].splice(MSEL.ai,1);else MW.mv[MSEL.key]=0;MSEL=null;mapKeep();sfx('click')}
function mapBack(){if(!MSEL||MSEL.ai!=null)return;mapPush();delete MW.mv[MSEL.key];MSEL=null;mapKeep()}
function mapUndo(){if(!MUND.length)return;MW=JSON.parse(MUND.pop());MSEL=null;mapKeep()}
function mapAdd(k){mapPush();const z=P.zn,a=MW.add[z]=MW.add[z]||[];a.push([k,Math.round(P.x+40),Math.round(P.y),0]);MPAL=false;mapKeep();
 MSEL={z,ai:a.length-1,key:'+'+z+'|'+(a.length-1),q:{k}};note('Added: drag it where you want it.',2)}
function mapDone(){mapKeep();const txt=JSON.stringify({v:MAPV,mv:MW.mv,add:MW.add});MAPED=false;MSEL=null;MDRG=null;MPAL=false;MW=null;
 try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download='goblin-fields-map.json';document.body.appendChild(a);a.click();a.remove()}catch(e){}
 try{navigator.clipboard&&navigator.clipboard.writeText(txt).catch(()=>{})}catch(e){}
 note('Layout saved (and copied). Send goblin-fields-map.json to G in #development: it goes in the game for everyone in the next release.',7)}
function mapUI(){mapDrag();const n=Object.keys(MW.mv).length+Object.values(MW.add).reduce((s,a)=>s+a.length,0);
 ctx.fillStyle='rgba(20,14,8,.88)';ctx.fillRect(0,H-50,W,50);ctx.fillRect(W/2-330,28,660,24);ctx.fillStyle='#c8a028';ctx.fillRect(0,H-50,W,2);
 tx('MAP EDITOR   ·   '+(MSEL?mapNm(MSEL.q.k)+(MSEL.ai!=null?' (added)':'')+': drag to move, R turn, Del remove':'click scenery to pick it up, WASD to walk   ·   '+n+' change'+(n===1?'':'s')),W/2,44,'#ffd860',11,'center');
 btn(10,H-42,110,34,'Add object',()=>{MPAL=!MPAL;MPG=0},'#3a5a30');btn(126,H-42,90,34,'Turn [R]',mapTurn,null,!MSEL);btn(222,H-42,100,34,'Remove [Del]',mapDel,'#6a2a2a',!MSEL);
 btn(328,H-42,100,34,'Put back',mapBack,null,!MSEL||MSEL.ai!=null);btn(434,H-42,80,34,'Undo',mapUndo,null,!MUND.length);
 btn(520,H-42,130,34,'Clear all',()=>{mapPush();MW.mv={};MW.add={};MSEL=null;mapKeep()},'#5a3a2a',!n);btn(656,H-42,134,34,'Done (save)',mapDone,'#2a6a3a');
 if(MPAL){const K=MAPKS(),per=30,pg=Math.max(1,Math.ceil(K.length/per));MPG=Math.min(MPG,pg-1);card(60,70,680,380);tx('ADD AN OBJECT: it appears next to you',W/2,96,'#ffd860',13,'center');
  K.slice(MPG*per,MPG*per+per).forEach((k,i)=>btn(80+(i%5)*130,110+Math.floor(i/5)*44,122,36,mapNm(k),()=>mapAdd(k)));
  btn(80,400,90,30,'< Prev',()=>{MPG--},null,MPG<=0);tx((MPG+1)+' / '+pg,W/2,420,'#ddd',11,'center');btn(630,400,90,30,'Next >',()=>{MPG++},null,MPG>=pg-1);btn(W/2-50,400,100,30,'Close',()=>{MPAL=false})}}
/* leaderboards (it2, 2026-12-06): Mayhem and Chaos, on the board by Captain Garrick. No arcade server keeps scores yet, so the board
   lists your own characters and everyone you've played online with (their bests travel in their kit, under their server-checked
   name), kept on this device in SET.lb: { name: [Mayhem score, bosses beaten, Chaos score, wave, when seen] } */
function lbBest(){if(mode==='chaos'&&mS>(G.cbest||0)){G.cbest=mS;G.cbw=wave}if(mode==='mayhem'&&mS>(G.mbest||0)){G.mbest=mS;G.mbw=mK}lbMe()}
function lbPut(n,v){if(!n||!v)return false;if(!SET.lb||typeof SET.lb!=='object')SET.lb={};const o=SET.lb[n];
 if(o&&o[0]>=v[0]&&o[2]>=v[2]){o[4]=Date.now();return false}
 const r=o?[...o]:[0,0,0,0,0];if(v[0]>r[0]){r[0]=v[0];r[1]=v[1]}if(v[2]>r[2]){r[2]=v[2];r[3]=v[3]}r[4]=Date.now();SET.lb[n]=r;
 const ks=Object.keys(SET.lb);if(ks.length>300){ks.sort((a,b)=>SET.lb[a][4]-SET.lb[b][4]);for(const k of ks.slice(0,ks.length-300))delete SET.lb[k]}return true}
function lbMe(){if(G&&(G.mbest||G.cbest)&&lbPut((G.look&&G.look.name)||'You',[G.mbest|0,G.mbw|0,G.cbest|0,G.cbw|0]))saveSettings()}
let LBT=0;function lbSeen(){let ch=false;for(const p of PL)if(p&&p!==PL[ME]&&p.kit&&p.kit.lb&&(p.kit.lb[0]||p.kit.lb[2]))ch=lbPut(pn(p),p.kit.lb)||ch;if(ch)saveSettings()}
function lbTop(i){return Object.entries(SET.lb||{}).filter(([n,r])=>r[i]>0).sort((a,b)=>b[1][i]-a[1][i]).slice(0,10)}
function shopLB(){lbMe();if(ONLINE)lbSeen();[['Mayhem & Chaos',0],['Weekly challenge',2],['Skills',1]].forEach(([t,k],i)=>btn(W/2-234+i*158,450,150,30,t,()=>{LBPG=k},LBPG===k?'#6a5a20':null));if(LBPG)return LBPG===2?lbWeek():lbSkills();
 /* on the game's own server: everybody's; elsewhere yours and those you met. Yours always counts, even before it has been saved there */
 let srv=false;[['BOSS MAYHEM',0,'Bosses','mayhem'],['CHAOS',2,'Wave','chaos']].forEach(([t,i,far,k],c)=>{const me=(G.look&&G.look.name)||'You',v=i?[G.cbest,G.cbw]:[G.mbest,G.mbw];let L=lbAll(k);
  if(L){srv=true;if(v[0]>0&&!G.dev&&!L.some(r=>r[0]===me&&r[1]>=v[0])){L=L.filter(r=>r[0]!==me);L.push([me,v[0],v[1]|0]);L.sort((a,b)=>b[1]-a[1]);L=L.slice(0,10)}}else L=lbTop(i).map(([n,r])=>[n,r[i],r[i+1]]);
  lbList(24+c*390,362,t,c?'#f86':'#f8a',far,L,'No scores yet. Be the first!')});
 tx(srv?'Every character kept in an account.':'Your own characters and everyone you have played online with. Play online to meet more rivals!',W/2,440,'#bbb',10,'center')}
function giveItem(id){G.log[id]=1;if(invAdd(id))return true;G.claim.push(id);return false}
function buy(id,n){let k=0;for(let i=0;i<(n||1);i++){const c=bPrice(id);if(cash()<c||!invAdd(id))break;spend(c);mkpAdd(id,-1);G.log[id]=1;k++} /* each one bought makes the next dearer (shop-stock.js) */
 if(k)note('Bought '+(k>1?k+'x ':'')+iName(id)+' - it is in your inventory');else if(!invFree())note('Your inventory is full!');save()}
/* Home teleport (u:0, stacks): your house if you own it, otherwise the town square. In a fight you leave it and keep
   everything, as if you had died but without the death screen. Online, leaving is an order ('tp') so every page agrees */
function homeTp(i){if(state==='town'&&rlIn(P))return note(RLNO,3);if(!['town','play'].includes(state))return note('You can only teleport home from town, the wilds or a fight.');
 if(state==='play'&&OVER)return note('The fight is already over.');
 const solo=!ONLINE;if(!takeOne(i))return;
 sfx('summon');burst(P.x,P.y-14,26,['#9fdcff','#ffffff','#5a7ab0'],140,.8,-40);
 if(solo){if(state==='play'){if(mode==='run')G.best=Math.max(G.best,wave);lbBest();if(wkOn())wkEnd();if(mode==='mayhem'){mayhemPay();note('Mayhem reward: +'+MREW.toLocaleString()+' coins (into your bank)',4)}toTown()}
  P.zn=0;P.x=W/2;P.y=405;CX=CY=0;GOTO=null;save();goHome();return}
 order({k:'tp'});save();HOMEW=true}
var HOMEW=false,LOSTP=0; /* online: open the house once our 'tp' has been played */
function goHome(){if(G.house.own)open({id:'hd'});else note('Home! (Buy the house from Barnaby Deeds to arrive inside it.)',3)}
function takeOne(i){const id=G.inv[i];if(!id)return false;const n=qty(id);G.inv[i]=n>1?mkS(sBase(id),n-1):null;return true}
/* money: coins you pick up go in your pouch (G.purse) and half are lost if you die in a dungeon; the bank (G.bank) is safe. Deposit the
   pouch with Marigold Finch, west of town. Shops take the pouch first, then the bank */
const cash=()=>G.bank+(G.purse||0);
function spend(c){const a=Math.min(G.purse||0,c);G.purse=(G.purse||0)-a;G.bank-=c-a}
function depositCoins(){const c=G.purse||0;if(c<=0)return note('Your coin pouch is empty.');G.bank+=c;G.purse=0;sfx('coin');note('You deposit '+c.toLocaleString()+' coins. They are safe in the bank.',3);save()}
function useItem(i,gg){const id=G.inv[i];if(!id)return;if(isGold(id)&&!gg)return useGold(i);const gd=isGG(id),[t,a,b]=ip(gB(id));if(!G.eg)G.eg={};if(!G.wg)G.wg=[0,0,0];
 if(t==='N')return note('That is only a note. Put it in the chest at a bank to get the real thing.',3);
 if(t==='f')return eatSlot(i);
 if(t==='m')return note('Take it to '+MJN[MJ[+a][0]]+': right-click them in town.',3);
 if(t==='p')return drinkSlot(i);
 if(t==='O')return phDrink(i);
 if(t==='F'&&(a==='belt2'||a==='belt3'))return beltWear(i,a==='belt2'?2:3);
 if(t==='F'&&BAITK(a)>=0)return baitUse(BAITK(a));
 if(t==='F'&&a==='guide')return bookOpen(); /* Sir Tutor Orial's book */
 if(t==='F'&&a==='paydirt')return siftDirt(i); /* gold panning: sift it for ore (skills/panning.js) */
 if(t==='w'){const w=ITEMS[a][+b];if(G.lv[a]<w[1])return note('You need '+SK[a]+' level '+w[1]+' to wield that.');const o=G.eq[a];G.inv[i]=o>=0?(G.eg[a]?'v:':'')+'w:'+a+':'+o:null;G.eq[a]=+b;G.eg[a]=gd?1:0;setStyle(a);note('Wielding '+iName(id))}
 else if(t==='a'){const A=ARMS[+a],j=+b;if(A.all?Math.max(G.lv.melee,G.lv.ranged,G.lv.magic)<A.req:G.lv[A.s]<A.req)return note('You need '+(A.all?'a combat':SK[A.s])+' level of '+A.req+' to wear that.');const o=G.wr[j];G.inv[i]=o>=0?(G.wg[j]?'v:':'')+'a:'+o+':'+j:null;G.wr[j]=+a;G.wg[j]=gd?1:0;if(gSet())note('(g) set complete! +'+Math.round(GSETB*100)+'% damage in every style, and '+Math.round(GSETB*100)+'% less damage taken.',3.5);else if(full())note(full().n+' set complete! '+full().d,3.5)}
 else if(t==='A'){const o=G.ammo;if(o&&sBase(o)===sBase(id)){G.ammo=mkS(sBase(id),qty(o)+qty(id));G.inv[i]=null}else{G.inv[i]=o;G.ammo=id}note(AMMO[a].n+' in your ammo slot.',2)}
 else if(t==='r'){if(G.ae.length>=2)G.inv[i]='r:'+G.ae.shift();else G.inv[i]=null;G.ae.push(+a);fixHp()}
 else if(t==='x')return note('Keep your axe in your bag and press E next to a tree to chop it.');
 else if(t==='y')return note('Keep your pickaxe in your bag and press E next to a rock in the mine.');
 else if(t==='n')return note('Dorrin the miner in the quarry buys ore.');
 else if(t==='c')return note('Press E at a hole in the mine to tie your rope and climb down.',3);
 else if(t==='l')return lightFire(i);
 else if(t==='q')return nearFire()?startCook(sBase(id)):note('Cook raw fish on a fire: the campfire in the town\'s garrison or at the Lakeside, or light one from logs.',3);
 else if(t==='s')return sackMenu(a);
 else if(t==='z')return stickMenu();
 else if(t==='i')return lantUse(i,+a);
 else if(t==='d'){if(a==='m'&&G.lv[b]<MAXLV)return note('Only someone with level '+MAXLV+' '+SK[b]+' can wear that.',3);G.inv[i]=G.cape||null;G.cape=id;fixHp();sfx('drop');note('You put on the '+iName(id).toLowerCase()+'.',2);save();return}
 else if(t==='g'){if(!hasStick(G))return note('You need a hobo stick to strengthen. The sea monster has one.',3);if(G.hs.c>=HSMAX)return note('Your hobo stick already carries all '+HSMAX+' sacks.',3);
  takeN(G.inv,i,1);G.hs.c++;sfx('drop');burst(P.x,P.y-20,20,['#c89a60','#8a6038'],140,1,60);save();return note('You lash the branch on: your hobo stick carries '+G.hs.c+' sacks now.',3.5)}
 else if(t==='o')return note('Keep your rod in your bag and press E by the ripples at the lake.');
 else if(t==='u')return homeTp(i);
 else if(t==='j'){const r=TRAPS[+a];if(!(state==='town'&&HUNTZ(P.zn)&&!rlIn(P)))return note('Set traps out in the hunting grounds.');if(bl('hunt')<r.lv)return note('You need Hunter level '+r.lv+' to set a '+r.n.toLowerCase()+'.');
  const mine=TR.filter(q=>q.o===(P.slot||0));if(mine.length>=TRAPMAX(bl('hunt')))return note('You can only have '+TRAPMAX(bl('hunt'))+' trap'+(TRAPMAX(bl('hunt'))>1?'s':'')+' set at once (more every 20 Hunter levels).');
  if(!works(id))return note('Your '+r.n.toLowerCase()+' is worn out. Tobias can repair it.');
  order({k:'ts',t:+a});G.inv[i]=null;G.tset.push({k:+a,t:Date.now()});save();return note('You set a '+r.n.toLowerCase()+'. Stand back and wait.',2.5)}
 else if(t==='k')return note(bl('hunt')<KNIFE_LV?'You need Hunter level '+KNIFE_LV+' to use the butchering knife.':'Keep the knife in your bag while you hunt.');
 else if(t==='t')return note('Keep your cooking tools in your bag. They let you cook the best food.');
 else if(t==='h')return b==='0'?(nearFire()?startCook(sBase(id)):note('Cook raw meat on a fire: the campfire in the town\'s garrison or at the Lakeside, or light one from logs.',3)):note('Sell hides and furs to Pip at the General store.');
 else if(t==='e'){const o=G.pet;G.inv[i]=o>=0?'e:'+o:null;G.pet=+a;fixHp();note('Your '+PETS[+a].n+' follows you now.')}
 save()}
function useGold(i){const id=G.inv[i],b=gB(id),[t,,c]=ip(b);
 if(t==='f')return eatSlot(i);
 if(t==='w'||t==='a')return useItem(i,1);
 if(t==='l')return lightFire(i);
 if(t==='q'||(t==='h'&&c==='0'))return nearFire()?startCook(id):note('Cook it on a fire: it comes out golden.',3);
 return note('A golden treasure, worth '+GOLDX+'x. Sell it where the normal one sells.',3)}
function unequip(kind,k){let id;
 if(kind==='w'){if(G.eq[k]<0)return;id=(gdW(k)?'v:':'')+'w:'+k+':'+G.eq[k]}
 else if(kind==='a'){if(G.wr[k]<0)return;id=(gdA(k)?'v:':'')+'a:'+G.wr[k]+':'+k}
 else if(kind==='e'){if(G.pet<0)return;id='e:'+G.pet}
 else if(kind==='d'){if(!G.cape)return;id=G.cape}
 else if(kind==='A'){if(!G.ammo)return;id=G.ammo}
 else{if(G.ae[k]==null)return;id='r:'+G.ae[k]}
 if(!invAdd(id))return note('Your inventory is full!');
 if(kind==='A')G.ammo=null;else if(kind==='d'){G.cape=null;fixHp()}else if(kind==='w'){G.eq[k]=-1;if(G.eg)G.eg[k]=0}else if(kind==='a'){G.wr[k]=-1;if(G.wg)G.wg[k]=0}else if(kind==='e'){G.pet=-1;fixHp()}else{G.ae.splice(k,1);fixHp()}
 save()}
const hunting=()=>state==='town'&&!!P&&CBZ(P.zn);
function eatSlot(i){if(qty(G.inv[i])>1)return note('You can\'t eat from your food sack. Right-click it to take one out.',2.5);
 if(state!=='play'&&!hunting())return note('Save your food for the dungeon!');
 if(P.ghost||P.eat>0)return;if(P.hp>=P.max)return note('You are already at full health.',1.2);
 const v=G.inv[i];order(isGold(v)?{k:'eat',f:ip(gB(v))[1],i,g:1}:{k:'eat',f:ip(v)[1],i})}
/* F key: eat the smallest food that fills the missing HP, or the biggest one if none do */
function eat(){if((state!=='play'&&!hunting())||P.ghost||P.eat>0||P.hp>=P.max)return;
 const miss=P.max-P.hp;let bi=-1,bh=0;
 G.inv.forEach((v,i)=>{if(!v||gB(v)[0]!=='f'||qty(v)>1)return;const h=FOOD[ip(gB(v))[1]].h*(isGold(v)?GOLDH:1);if(bi<0||(bh<miss?h>bh:h>=miss&&h<bh)){bi=i;bh=h}});
 if(bi<0)return note('You have no food! Buy some from Olwen.',1.5);eatSlot(bi)}
function drinkSlot(i){
 if(state!=='play'&&!hunting())return note('Save your potions for the dungeon!');
 if(P.ghost)return;if(P.pr>=P.prMax)return note('Your prayer is already full.',1.2);
 order({k:'dr',i})}
function drink(){if(state!=='play'&&!hunting())return;const i=G.inv.findIndex(v=>v&&v[0]==='p');if(i<0){const k=G.belt.p.findIndex(q=>q&&q[0]==='p:pray');if(k>=0)return drinkSlot(100+k);return note('You have no prayer potions.',1.5)}drinkSlot(i)}
function sell(i,n,sk){const id=sk?skL(G,sk)[i]:G.inv[i];if(!id)return; /* sk: sell from that sack instead of the bag */if(!canSell(id))return note(sellP(id)>0?(state==='shop'&&NPCS.concat(LNPC).find(n=>n.id===tab)||{n:'Only a merchant'}).n+' does not buy that.':'Nobody will pay for that. You can drop it instead.');const nm=(NPCS.concat(LNPC).find(q=>q.id===tab)||{n:'The merchant'}).n,left=slLeft(tab),each=sellP(id);n=Math.min(n||qty(id),qty(id),mkpOn(id)?1e9:Math.floor(left/Math.max(1,each))); /* moving prices: the loop below stops at the wallet */
 if(n<1&&left>0&&each>left){OFR={i,sk,id,c:left,nm};menu=null;return} /* it2 (2026-12-18): worth more than the wallet holds: offer all that's left */
 if(n<1)return note(nm+' has no coins left for now. Come back in '+slWhen(tab)+'.',3);
 if(!G.sl[tab]||Date.now()-G.sl[tab].t>=SLT)G.sl[tab]={t:Date.now(),n:0};
 let c=0,m=0;if(mkpOn(id)){const S0=G.mkp&&G.mkp[mkpKey(id)]||0;for(;m<n;m++){const e=sellP(id);if(c+e>left)break;c+=e;mkpAdd(id,1)}if(G.mkp)G.mkp[mkpKey(id)]=S0;n=m;if(n<1&&left>0){OFR={i,sk,id,c:left,nm};menu=null;return}if(n<1)return note(nm+' has no coins left for now. Come back in '+slWhen(tab)+'.',3)} /* one at a time: each sold lowers the next (shop-stock.js) */
 const k=sk?skTake(G,sk,i,n):takeN(G.inv,i,n);if(mkpOn(id))mkpAdd(id,k);else c=sellP(id)*k;G.sl[tab].n+=c;G.purse=(G.purse||0)+c;note('Sold '+(k>1?k+'x ':'')+iName(id)+' for '+c.toLocaleString()+' coins (into your pouch)');save()}
/* it2 (2026-12-18): sell many at once. A kind = one item, however many bag slots it fills (logs, ores and fish take a slot
   each outside their sacks, weapons and armour too); sellK sells n of a kind (0 = all) from the bag, or from sack sk */
const sKey=v=>stk(v)?sBase(v):v,kHave=(b,sk)=>(sk?skL(G,sk):G.inv).reduce((t,v)=>t+(v&&sKey(v)===b?qty(v):0),0);
function sellK(b,n,sk){const L=()=>sk?skL(G,sk):G.inv,want=n||kHave(b,sk),p0=G.purse||0;let k=0,j;
 while(k<want&&(j=L().findIndex(v=>v&&sKey(v)===b))>=0){const q=qty(L()[j]),t=Math.min(q,want-k),before=kHave(b,sk);sell(j,t,sk);const d=before-kHave(b,sk);k+=d;if(d<t)break}
 if(k>1){const nm=(NPCS.concat(LNPC).find(q=>q.id===tab)||{n:'The merchant'}).n;note('Sold '+k+'x '+iName(b)+' for '+((G.purse||0)-p0).toLocaleString()+' coins (into your pouch)'+(k<want&&!OFR?'. '+nm+' has no coins left for the rest.':''),3)}}
/* Sell X: type how many (keys or the buttons) */
let SXB=null,SXBT=[],CLKM=0,OFR=null;
/* the shopkeeper's offer: one item for every coin left in the wallet. Accept sells it, decline keeps it */
function ofrTake(){const o=OFR;OFR=null;if(!o||state!=='shop')return;const L=o.sk?skL(G,o.sk):G.inv;if(L[o.i]!==o.id||!canSell(o.id))return;const c=Math.min(o.c,slLeft(tab));if(c<1)return note(o.nm+' has no coins left for now.',3);
 if(!G.sl[tab]||Date.now()-G.sl[tab].t>=SLT)G.sl[tab]={t:Date.now(),n:0};o.sk?skTake(G,o.sk,o.i,1):takeN(G.inv,o.i,1);mkpAdd(o.id,1);G.sl[tab].n+=c;G.purse=(G.purse||0)+c;sfx('coin');note('Sold '+iName(o.id)+' for '+c.toLocaleString()+' coins (into your pouch)',3);save()}
function sellX(b,sk){SXB={b,sk,s:''};menu=null}
function sxKey(e,k){if(OFR){e.preventDefault();if(k==='escape')OFR=null;else if(k==='enter')ofrTake();return true}if(!SXB)return false;e.preventDefault();if(k==='escape')SXB=null;else if(k==='enter')sxGo();else if(k==='backspace')SXB.s=SXB.s.slice(0,-1);else if(/^[0-9]$/.test(e.key)&&SXB.s.length<7)SXB.s=(SXB.s+e.key).replace(/^0+/,'');return true}
function sxGo(){const o=SXB;SXB=null;if(!o||!+o.s)return;sellK(o.b,Math.min(+o.s,kHave(o.b,o.sk)),o.sk);}
function drawSellX(){SXBT=[];if(OFR){if(state!=='shop'){OFR=null;return}const o=OFR,n0=BT.length,w=380,h=150,x=W/2-w/2,y=180;
  ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(20,14,8,.97)';ctx.fillRect(x,y,w,h);frame(x,y,w,h);
  tx(o.nm+':',x+w/2,y+24,'#ff0',12,'center');tx('"This is worth more than I got,',x+w/2,y+46,'#fff',12,'center');tx('but I\'ll give you all I have for it."',x+w/2,y+64,'#fff',12,'center');
  tx(iName(o.id)+': worth '+sellP(o.id).toLocaleString()+', offered '+o.c.toLocaleString()+' coins',x+w/2,y+86,'#e8c020',11,'center');
  btn(x+24,y+100,156,36,'Accept '+o.c.toLocaleString(),ofrTake,'#3a5a30');btn(x+w-180,y+100,156,36,'Decline',()=>{OFR=null});SXBT=BT.slice(n0);return}
 if(!SXB)return;if(state!=='shop'||!kHave(SXB.b,SXB.sk)){SXB=null;return}const o=SXB,have=kHave(o.b,o.sk),n0=BT.length,w=300,h=262,x=W/2-w/2,y=150;
 ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(20,14,8,.97)';ctx.fillRect(x,y,w,h);frame(x,y,w,h);
 tx('Sell how many?',x+w/2,y+22,'#ff0',13,'center');tx(iName(o.b)+' (you have '+have.toLocaleString()+')',x+w/2,y+40,'#ddd',11,'center');
 inset(x+20,y+50,w-40,30);const v=Math.min(+o.s||0,have);tx((o.s||'')+(Date.now()%1000<500?'_':' '),x+30,y+71,'#fff',16);
 tx(v?'= '+(sellP(o.b)*v).toLocaleString()+' coins':'Type a number',x+w-28,y+70,'#e8c020',10,'right');
 for(let d=0;d<10;d++){const c=d?(d-1)%3:1,r=d?Math.floor((d-1)/3):3;btn(x+20+c*56,y+90+r*34,50,30,String(d),()=>{if(o.s.length<7)o.s=(o.s+d).replace(/^0+/,'')})}
 btn(x+20,y+90+3*34,50,30,'All',()=>{o.s=String(have)});btn(x+132,y+90+3*34,50,30,'<',()=>{o.s=o.s.slice(0,-1)});
 btn(x+196,y+90,84,64,'Sell',sxGo,'#3a5a30',!v);btn(x+196,y+158,84,64,'Cancel',()=>{SXB=null});
 SXBT=BT.slice(n0)}
function sxClick(){for(const b of SXBT)if(inR(b.x,b.y,b.w,b.h)){sfx('click');b.fn();return}}
function deposit(i,n){const id=G.inv[i];if(!id)return;if(id[0]==='N'&&!atBank())return note('Notes can only be turned back at a bank.',2.5);const b=stk(id)?sBase(id):id,q=Math.min(n||qty(id),qty(id));if(!storAdd(mkS(b,q)))return note('Your storage is full! Upgrade it at the land agent.');takeN(G.inv,i,q);save()}
function withdraw(i,n){const id=G.stor[i];if(!id)return;if(NOTEM&&atBank()&&noteOK(stk(id)?sBase(id):sid(id)))return takeNote(i,n);
 if(!stk(id)){const b=sid(id),have=sq(id),c=Math.min(n||1,have);let k=0;while(k<c&&invAdd(b))k++;if(!k)return note('Your inventory is full!');const left=have-k;if(left>1)G.stor[i]=b+'*'+left;else if(left===1)G.stor[i]=b;else G.stor.splice(i,1);save();return}
 const b=sBase(id),want=Math.min(n||qty(id),qty(id)),q=Math.min(want,invRoom(b));if(q<1||!invAdd(mkS(b,q)))return note('Your inventory is full!');takeN(G.stor,i,q);if(q<want)note('You take '+q.toLocaleString()+' of '+want.toLocaleString()+' '+iName(b)+': that is all you have room for.',3);save()}
/* laforge_gary (2026-12-23): how many more of a stacking item you can carry (its sack, then the bag), so taking more than fits takes what does */
function invRoom(id){const b=sBase(id),k=SBK(b);if(!k)return G.inv.some(v=>v===null||isId(v,b))?Infinity:0;const c=sCap(G,b);
 return (SACK[k]?skRoom(G,k):0)+G.inv.reduce((t,v)=>t+(v===null?c:isId(v,b)?Math.max(0,c-qty(v)):0),0)}
/* straight from the chest into its sack: the bag's own slots stay free */
function storToSack(i){const id=G.stor[i],k=skFor(id);if(!k)return;const b=sBase(id),S=SACK[k].n.toLowerCase(),q=Math.min(qty(id),skRoom(G,k));if(q<1)return note('Your '+S+' is full!');
 skPut(G,k,b,q);takeN(G.stor,i,q);sfx('click');note('You put '+q.toLocaleString()+'x '+iName(b)+' in your '+S+'.',2.5);save()}
/* it2: empty every sack into the chest (the sacks stay in your bag) */
function emptySacks(){let n=0,full=false;for(const k of SKEYS){const L=skL(G,k);for(let j=L.length-1;j>=0;j--){const q=qty(L[j]);if(storAdd(L[j])){L.splice(j,1);n+=q}else full=true}}
 note(n?'You empty your sacks: '+n.toLocaleString()+' items into the chest.'+(full?' The chest is full!':''):full?'Your storage is full! Upgrade it at the land agent.':'Your sacks are empty.',2.5);if(n)sfx('drop');save()}
function depositAll(){for(const k of SKEYS){const L=skL(G,k);for(let j=L.length-1;j>=0;j--)if(storAdd(L[j]))L.splice(j,1)} /* it2: empties your sacks too; the sacks stay in your bag */
 for(let i=0;i<INV;i++)if(G.inv[i]&&G.inv[i][0]!=='s'&&storAdd(G.inv[i]))G.inv[i]=null;if(G.inv.some(v=>v&&v[0]!=='s'&&(v[0]!=='N'||atBank()))||SKEYS.some(k=>skL(G,k).length))note('Your storage is full!');save()}
function collectClaim(){let k=0;while(G.claim.length&&invAdd(G.claim[0])){G.claim.shift();k++}note(k?'Collected '+k+' item'+(k>1?'s':''):'Your inventory is full!');save()}
function dropItem(i,n){const id=G.inv[i];if(!id)return;if(id[0]==='s')return note('You can\'t throw your sack away. Put it in storage if you don\'t need it.',3);const k=takeN(G.inv,i,n);note((k>1?k+'x ':'')+iName(id)+' dropped.');save()}
function invClick(i){if(!G.inv[i])return;if(TRD&&state==='town')return trAdd(i);if(state==='stor')deposit(i);else if(state==='ward')wardIn(i);else if(state==='pets')petIn(i);else if(state==='shop'&&mkTab()&&MKV===1&&ONLINE)mkPick(i);else if(state==='shop'&&sellMode){if(CLKM)sellK(sKey(G.inv[i]),Math.min(CLKM,kHave(sKey(G.inv[i]))));else sell(i)}else useItem(i)}
/* it2: a golden item can be swapped for 10 of its normal version at that skill's villager (the one who buys that kind) */
const GXN=['lj','mo','tr','bu','mn','sm','cr','ap'],gxOK=(t,id)=>isGold(id)&&GXN.includes(t)&&BUYS[t].includes(sBase(gB(id))[0]),
 gxWho=id=>{const L=GXN.filter(t=>gxOK(t,id)).map(t=>{const n=NPCS.concat(LNPC).find(n=>n.id===t);return n&&n.n}).filter(Boolean);return L.join(' or ')};
function gxSwap(i){const v=G.inv[i];if(!v||!isGold(v)||state!=='shop'||!gxOK(tab,v))return;const b=sBase(gB(v));takeN(G.inv,i,1);
 if(!invAdd(mkS(b,10))){G.inv[i]=v;return note('You need room in your bag for 10 '+iName(b).toLowerCase()+'.',2.5)}
 G.log[b]=1;sfx('coin');note('Swapped: 10 '+iName(b).toLowerCase()+'.',2.5);save()}
function invMenu(i){const id=G.inv[i];if(!id)return;const o=useLabel(id)?[[useLabel(id),()=>useItem(i)]]:/^F:belt/.test(id)?[['Wear',()=>useItem(i)]]:[];if(beltCan(id)&&state!=='shop')o.push(['Put on belt',()=>beltPut(i)]);
 if(id[0]==='y'&&G.inv.some(v=>v&&v[0]==='y'&&v!==id))o.push(G.pkf===id?['Stop preferring this pickaxe',()=>{G.pkf='';save();note('You mine with your fastest pickaxe again.',2.5)}]:['Mine with this one',()=>{G.pkf=id;save();note('You will mine with the '+iName(id).toLowerCase()+' from now on.',2.5)}]);
 if(state==='shop'&&gxOK(tab,id))o.unshift(['Swap for 10 '+iName(sBase(gB(id))).toLowerCase(),()=>gxSwap(i)]);
 if(id[0]==='s'&&SACK[id.slice(2)]){const k=id.slice(2);o.push(['View inside ('+skN(G,k)+')',()=>sackMenu(k)])} /* it2 */
 {const k=skFor(id);if(k){const b=sBase(id),many=G.inv.reduce((t,v)=>t+(isId(v,b)?qty(v):0),0);o.push(['Put in '+SACK[k].n.toLowerCase(),()=>skIn(i)]);if(many>qty(id))o.push(['Put all ('+many+') in '+SACK[k].n.toLowerCase(),()=>skIn(i,1)])}} /* it2 (2026-12-09) */
 const q=qty(id),amts=q>1?[1,5,10].filter(n=>n<q).concat([0]):[0],al=n=>n?' '+n:q>1?' all ('+q+')':'';
 if(q>1&&SBK(id))o.unshift(['Take one out',()=>{const j=G.inv.indexOf(null);if(j<0)return note('You need a free bag slot.');takeN(G.inv,i,1);G.inv[j]=sBase(id);save()}]);
 if(state==='stor')for(const n of amts)o.push(['Store'+al(n),()=>deposit(i,n)]);
 if(state==='pets'&&id[0]==='e')o.push(['Put in the pet house',()=>petIn(i)]);
 if(state==='ward'&&wardOK(id))o.push(['Store in wardrobe',()=>wardIn(i)]);
 if(canSell(id)){const b=sKey(id),t=kHave(b),e=sellP(id);if(t<2)o.push(['Sell for '+e.toLocaleString()+' gp',()=>sell(i,0)]);else{for(const n of [1,5,10])if(n<t)o.push(['Sell '+n+' for '+(e*n).toLocaleString()+' gp',()=>sellK(b,n)]);o.push(['Sell X...',()=>sellX(b)],['Sell all ('+t+') for '+(e*t).toLocaleString()+' gp',()=>sellK(b,0)])}} /* it2 (2026-12-18): every copy in the bag, not just this slot */
 if(id[0]!=='s')for(const n of amts)o.push(['Drop'+al(n)+(n?'':' (destroy)'),()=>dropItem(i,n)]);if(insL(id).length)o.push(['Inspect',()=>inspect(id)]);o.push(['Cancel',()=>{}]);openMenu(iName(id)+(q>1?' x'+q:''),o)}
/* right-click on a chest item: take some of a stack */
function storMenu(i){const id=G.stor[i];if(!id)return;const q=sq(id),k=skFor(id),r=k?Math.min(q,skRoom(G,k)):0;if(q<2&&!r)return;
 openMenu(iName(sid(id))+' x'+q,[1,5,10].filter(n=>n<q).map(n=>['Take '+n,()=>withdraw(i,n)]).concat([['Take all ('+q+')',()=>withdraw(i,q)]],atBank()&&!NOTEM&&noteOK(stk(id)?sBase(id):sid(id))?[['Take all as a note',()=>takeNote(i)]]:[],r?[['Put '+r+' in '+SACK[k].n.toLowerCase(),()=>storToSack(i)]]:[],[['Cancel',()=>{}]]))}
/* right-click on a Buy button: buy several */
function buyMenu(id){openMenu('Buy '+iName(id),[1,5,10,50].map(n=>['Buy '+n+'  ('+(bPrice(id)*n).toLocaleString()+' gp)',()=>buy(id,n)]).concat([['Cancel',()=>{}]]))}
const rcLast=fn=>{const b=BT[BT.length-1];if(b)b.rc=fn};
function openMenu(title,opts){const w=Math.max(180,Math.max(title.length,...opts.map(o=>o[0].length))*7.4+18),h=26+opts.length*20;menu={x:Math.min(mx,CW-w-2),y:Math.min(my,H-h-2),w,h,title,opts,pn:typeof PTAP!=='undefined'&&PTAP}} /* pn: opened on the phone's big panel, drawn there */
/* it2 (2026-12-09): right-click Inspect: what an item is and does, in a menu that stays until you click */
const insL=id=>{try{return (iTip(id)||[]).slice(1).filter(l=>l&&typeof l==='string')}catch(e){return []}};
function addInsp(id){if(!menu||!menu.opts||menu.opts.some(o=>o[0]==='Inspect'))return;const i=menu.opts.findIndex(o=>o[0]==='Cancel'||o[0]==='Close');menu.opts.splice(i<0?menu.opts.length:i,0,['Inspect',()=>inspect(id)]);menu.h+=20} /* a slot's own right-click menu (sell, store...) also offers Inspect */
function inspect(id){const L=[].concat(...insL(id).map(l=>wrap(l,54)));if(!L.length)L.push('Nothing special about it.');openMenu(iName(id),L.map(l=>[l,()=>{}]).concat([['Close',()=>{}]]))}
function menuClick(){const m=menu;menu=null;if(!inR(m.x,m.y,m.w,m.h))return;const i=Math.floor((my-m.y-22)/20);if(i>=0&&i<m.opts.length)m.opts[i][1]()}

