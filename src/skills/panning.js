/* ---- gold panning (it2, 2026-12-22, item 12 of the #suggestions list: "Gold panning ... by a river pan for gold or collect pay dirt,
   trade nuggets for cosmetic, get misc ores"; "gives mining XP"). On your own computer only, like the other gathering skills.
   A gold pan (F:pan, Dorrin sells it) and a river bank: press E. Each pan gives Mining XP, sometimes pay dirt (F:paydirt: click it to sift out
   an ore your Mining level allows) and now and then a gold nugget (F:nugget). Dorrin trades nuggets for cosmetics (PCOS, worn in your look) */
CRM.pan={n:'Gold pan',p:300,d:'Stand by a river and press E to pan for gold'};
CRM.paydirt={n:'Pay dirt',p:30,d:'Click it to sift it for ore'};
CRM.nugget={n:'Gold nugget',p:0,d:'Dorrin the miner trades them for fine things to wear'};
const PANT=3,PANORE=['copper','tin','iron','coal','gold','mithril','adamant'];
let PNP=null;
/* the unbroken bonus (bond, 2026-12-22, item 16 of the #suggestions list: "a bonus for finishing a rock or tree without stopping"): chop a fresh tree
   till it falls, or mine a fresh rock till it's empty, without stopping, and get UNBR more of the XP it gave you. Stopping (moving, a full bag) ends it */
const UNBR=.25;
function unbroken(k,J,m){if(!J||!J.one||!(J.x>0))return;const b=Math.round(J.x*UNBR);if(b<1)return;G.xp[k]+=b;lvl(k);splat(P.x,P.y-64,'+'+b+' bonus XP','#9fe8ff');note(m+' +'+b+' bonus '+SK[k]+' XP.',2.5)}
const hasPan=()=>bagT().some(v=>v&&sBase(v)==='F:pan');
/* by a river: not in it, but river water within 50 px. Not in towns' streets, caves or up in the trees */
function panNear(){if(state!=='town'||!P||!WO[P.zn]||P.zn===ELZ||rlIn(P)||CVZ(P.zn))return false;const o=WO[P.zn],x=o[0]+P.x,y=o[1]+P.y,R=WKIND.indexOf('river');
 if(gK(x,y)===R)return false;for(let a=0;a<8;a++){const d=[[1,0],[.7,.7],[0,1],[-.7,.7],[-1,0],[-.7,-.7],[0,-1],[.7,-.7]][a];for(const r of [24,40,52])if(gK(x+d[0]*r,y+d[1]*r)===R)return true}return false}
function panStart(){CHP=MNP=FSH=CKP=null;if(!hasPan())return note('You need a gold pan. Dorrin the miner sells them, in the quarry.',3);
 if(!invFree()&&skRoom(G,'F:paydirt')<1)return note('Your inventory is full!');PNP={w:0};note('You crouch by the water and swirl your pan.',1.5)}
function panUpdate(dt){if(!PNP)return;const mv=JMV()||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright;
 if(mv||state!=='town'||!P||!panNear()){PNP=null;return}PNP.w+=dt*gSpd();if(PNP.w<PANT)return;PNP.w=0;
 burst(P.x,P.y-6,8,['#8ac8e8','#c8e8f8','#e8d8a0'],60,.5,120);sfx('splash',40);
 const L=bl('mine'),xp=6+L*.3;G.xp.mine+=sxp('mine',xp);lvl('mine');
 if(Math.random()<(.04+L*.0004)*evGold()){ /* x3 in a gold rush (world/world-events.js) */if(gotIt('F:nugget')){G.log['F:nugget']=1;sfx('drop');splat(P.x,P.y-48,'+1 gold nugget','#ffd84a');note('A gold nugget glints in your pan!',2.5)}}
 else if(Math.random()<.35){if(gotIt('F:paydirt')){G.log['F:paydirt']=1;splat(P.x,P.y-48,'+1 pay dirt','#c8a878')}else{note('Your inventory is full!');PNP=null}}
 else splat(P.x,P.y-48,'just sand','#999');save()}
/* sift pay dirt (click it in your bag): an ore your Mining level allows, the lower ones more often */
function siftDirt(i){const L=bl('mine'),ok=PANORE.filter(k=>ORES[k]&&ORES[k].lv<=L);let w=0;const ws=ok.map((k,j)=>w+=1/(j+1));const r=Math.random()*w,k=ok[ws.findIndex(v=>v>=r)]||'copper',id='n:'+k;
 takeN(G.inv,i,1);if(!gotIt(id)){giveItem('F:paydirt');return note('Your inventory is full!')}G.xp.mine+=sxp('mine',4);lvl('mine');G.log[id]=1;sfx('click');note('You sift the dirt: '+iName(id).toLowerCase()+'!',2);save()}
/* the cosmetics nuggets buy (worn as part of your look: look.ac, at most PCOSMAX at once; everyone online sees them). a = an accessory from ACC */
const PCOS=[{n:"Prospector's hat",a:'wide hat #8a6a3a',c:15},{n:'Gold earrings',a:'earrings',c:25},{n:'Gold chain',a:'necklace #e8c020',c:40},{n:'Golden crown',a:'crown #e8c020',c:150}],PCOSMAX=3;
const cosOwn=i=>(G.cos||[]).includes(i),cosOn=i=>(G.look.ac||[]).includes(i);
function cosBuy(i){const c=PCOS[i];if(!c||cosOwn(i))return;if(hasN('F:nugget')<c.c)return note('Dorrin: that one is '+c.c+' nuggets.',2.5);takeId('F:nugget',c.c);(G.cos=G.cos||[]).push(i);cosWear(i);sfx('coin');note(c.n+' is yours! Wear it or take it off here any time.',3)}
function cosWear(i){if(!cosOwn(i))return;const L=G.look.ac=(G.look.ac||[]).filter(j=>j!==i);if(L.length+1>PCOSMAX)L.shift();L.push(i);save()} /* online, the kit (with the look) is sent again by itself */
function cosOff(i){G.look.ac=(G.look.ac||[]).filter(j=>j!==i);save()}
/* Dorrin's nugget trade: his Nuggets button (UGV 3) */
function shopNuggets(){const x=12,y=96;card(x,y,776,330);tx('GOLD NUGGETS: '+hasN('F:nugget')+' in your bag',x+388,y+26,'#ffd860',13,'center');
 tx('Pan by any river with a gold pan. Nuggets buy these; you can wear up to '+PCOSMAX+' at once.',x+388,y+46,'#bbb',10,'center');
 PCOS.forEach((c,i)=>{if(c.fest||c.sh)return;const cx=x+14+i*190,cy=y+62;card(cx,cy,180,170,cosOn(i));tx(c.n,cx+90,cy+24,'#fff',12,'center');tx(cosOwn(i)?(cosOn(i)?'Wearing':'Yours'):c.c+' nuggets',cx+90,cy+46,cosOwn(i)?'#9d9':'#e8c020',11,'center');
  if(!cosOwn(i))btn(cx+30,cy+120,120,30,'Trade',()=>cosBuy(i),'#6a5a20',hasN('F:nugget')<c.c);else btn(cx+30,cy+120,120,30,cosOn(i)?'Take off':'Wear',()=>cosOn(i)?cosOff(i):cosWear(i))});
 cosFest().filter(cosOwn).forEach((i,k)=>btn(x+8+(k%4)*192,y+340+(k>>2)*32,184,28,(cosOn(i)?'Take off: ':'Wear: ')+PCOS[i].n,()=>cosOn(i)?cosOff(i):cosWear(i))); /* what you bought at the elven festival */
 itemCard(x+14,y+250,380,'F:pan');tx('A gold pan: '+bPrice('F:pan')+' coins',x+560,y+284,'#bbb',11,'center')}
