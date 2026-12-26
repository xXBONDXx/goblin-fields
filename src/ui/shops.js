/* ================= shops ================= */
const NAME=Object.assign({mg:'THE MAGMA BEHEMOTH',lb:'LEADERBOARDS',evf:'THE ELVEN FESTIVAL',evs:'THE SMUGGLERS',dev:'DEV MODE',kc:'KEEP CHEST',lc:'BANK CHEST'},npcTable('title')) /* screen headings: the NPCs' come from their files */
const GREET={evf:'Eat, dance, and wear something silly!',evs:'You never saw us.',mg:'It rumbles. It wants metal.',mb:'Dorrin\'s my little brother. He minds the quarry; I mind this old shaft, and the things in it.',cr:'Every bench here is yours to use. Bring flax, wool, hides, gems and logs, and make something fine.',sm:'Smelt your ore at my forge and beat it into shape on my anvil. Or pay me, and I smelt it for you.',lb:'The best players: skills, and Mayhem and Chaos runs.',dev:'Give yourself anything and set any level. Leaving puts you back as you were.',kc:'An iron-bound chest by the keep, linked to the vault of Banker Yosef.',lj:'Axes, logs, and the finest trees in the kingdom right behind me.',mn:'The deeper you go, the richer the rock. Mind your rope.',lc:'A sturdy chest, linked to the vault of Banker Yosef.',mo:'Bring me a fine catch and I will make you a rod worth having.',bk:'Fall in a dungeon and you lose half your pouch. Coins in my vault are safe for ever.',tr:'Traps catch what blades can\'t. Set one, step back, and let the animal come to you.',bu:'Fresh meat? I pay double what Pip does. Hides go to Pip, mind.',w:'Fine blades, bows and staves for every adventurer!',a:'Armour piece by piece. Mix and match to suit you.',s:'Food and prayer potions, right by the dungeon. Pack wisely - space is tight!',q:'The Crown needs brave souls. Slay what we ask and be rewarded.',v:'Psst... found these. Totally legit. Do not ask where.',d:'Pick your battlefield. Beat a boss and you can come back for it any time.',h:'Location, location, location! A house of your very own.',c:'A new you, darling! The first makeover is on the house.',g:'Cooking tools and fishing rods! And I buy whatever you hunt or catch.'};
/* chatting with a merchant (it2, 2026-12-05): the Chat button opens a speech box; Next goes through their lines */
const CHAT=npcTable('chat') /* each NPC's Chat lines, from their file in npcs/ */
let chatI=-1; /* the line shown, or -1 when the chat box is closed */
let chatS=-1; /* the line a chat started on: after every line once, the chat ends (it2: no endless Next) */
function chatBox(){if(chatI<0||!CHAT[tab]){chatS=-1;return}const L=CHAT[tab],n=NPCS.concat(LNPC).find(q=>q.id===tab);if(chatS<0)chatS=chatI;const last=chatI-chatS>=L.length-1;
 for(let i=BT.length-1;i>=0;i--)if(BT[i].x<W)BT.splice(i,1); /* the box covers the shop: its buttons stop working until you close it */
 ctx.fillStyle='rgba(10,6,2,.6)';ctx.fillRect(-VX,0,VWD(),H);const x=150,y=170,w=500,h=190;card(x,y,w,h,true);
 tx(n?n.n:'',x+w/2,y+30,'#ffd860',16,'center');
 wrap(L[chatI%L.length],56).forEach((l,i)=>tx(l,x+w/2,y+68+i*20,'#fff',13,'center'));
 tx((chatI-chatS+1)+' / '+L.length,x+w-16,y+22,'#999',10,'right');
 if(last)btn(x+w/2-60,y+h-46,120,32,'Goodbye',()=>{chatI=-1});else{btn(x+w/2-130,y+h-46,120,32,'Next',()=>{chatI++});btn(x+w/2+10,y+h-46,120,32,'Goodbye',()=>{chatI=-1})}
 tip=null}
/* every screen coded in the game, by NPC id (an NPC without one gets shopData if its file has a shop, else shopVil) */
const SHOPFN={dwp:shopDwp,evf:shopFest,evs:shopSmug,kc:shopKChest,lc:shopLChest,dev:shopDev,lb:shopLB,mo:()=>shopUG('fi'),w:shopW,a:shopArm,s:shopSup,q:()=>qGuide?shopGuide():shopQuest(),v:shopArt,d:shopArea,h:shopLand,c:shopStyle,g:shopGen,bu:shopButcher,tr:shopTrapper,bk:shopBank,lj:shopLumber,mn:shopMiner,mb:shopBrother,sm:shopSmith,cr:shopCraft,el:shopElf,eh:shopHeal,ab1:shopHeal,abp:shopPriest,wt:shopTrader,ap:()=>shopApo(),sw:()=>shopDgn(0),dk:()=>shopDgn(1),svk:()=>shopDgn(2),htk:()=>shopDgn(3),hdk:()=>shopDgn(4),rmb:()=>shopBank(1),rmh:shopHeal,s1:()=>shopArt('s1'),s2:()=>shopArt('s2'),s3:()=>shopArt('s3')};
/* shops made in the NPC Builder: an NPC file's shop: {greet, sells: ['f:trout', 'p:pray 350'] (item id, then a price if not the
   usual one), buys: 'qf' (the first letters of the item ids they buy), pays: {q: 1.5} (more than a third for these), wallet,
   sellText}. Only for NPCs with no screen of their own above. Shops are on your own screen only, so this is safe online */
const SHOPD={};
function shopHook(o){const s=o.shop;if(!s||SHOPFN[o.id])return;if(NAME[o.id]==null)NAME[o.id]=String(o.title||o.name||'Shop').toUpperCase();
 const L=(s.sells||[]).map(e=>{const w=String(e).trim().split(/\s+/);return {id:w[0],p:Math.max(0,Math.round(+w[1])||0)}});
 SHOPD[o.id]={L,txt:s.sellText||''};if(s.buys)BUYS[o.id]=String(s.buys);if(s.pays)SELLX[o.id]=Object.assign({},s.pays);if(s.wallet>0)SLIMX[o.id]=+s.wallet;if(s.greet&&GREET[o.id]==null)GREET[o.id]=String(s.greet)}
for(const o of NPCREG)if(/^cg\d+$/.test(o.id))SHOPFN[o.id]=shopCarto; /* the cartographers (world/cartographers.js) */
for(const o of NPCREG)shopHook(o);
SHOPFN.hs=shopHarrow; /* he only sells to friends (world/quest-stories.js) */
NJOB=o=>!!(SHOPFN[o.id]||SHOPD[o.id]);
const sdPrice=e=>e.p||bPrice(e.id);
function sdBuy(e){const c=sdPrice(e);if(cash()<c)return note('Not enough coins.',3);if(!invAdd(e.id))return note('Your inventory is full!',3);spend(c);G.log[e.id]=1;sfx('coin');save()}
const sdOK=e=>{try{const n=iName(e.id);return !!n&&n!==e.id&&bPrice(e.id)>=0}catch(x){return false}}; /* an id the game doesn't know is left out */
function shopData(){const D=SHOPD[tab];if(!D.ok)D.ok=D.L.filter(sdOK);if(!D.ok.length){shopVil();return}
 D.ok.forEach((e,k)=>{if(k>=24)return;const x=12+(k%4)*196,y=100+Math.floor(k/4)*64,c=sdPrice(e),hov=inR(x,y,188,58);card(x,y,188,58,hov);drawIcon(e.id,x+6,y+7,44);
  wrap(iName(e.id),17).slice(0,2).forEach((l,j)=>tx(l,x+56,y+20+j*13,'#fff',10));btn(x+108,y+30,74,22,c.toLocaleString(),()=>sdBuy(e),cash()>=c?'#3a5a30':'#5a2a2a');if(hov)tip=iTip(e.id)})}
/* a shop's page scrolls when it's taller than the room between the greeting and the bottom buttons (it2, 2026-12-21: Elda's 4th set
   ran under the buttons). Measured from the cards and buttons drawn (SHM, in card / btn), so a page that fits draws exactly as before.
   The mouse wheel or the bar on the right moves it; buttons scrolled out of sight can't be clicked */
let SHS={k:'',y:0,max:0,lim:0},SHON=false,SHM=0;const SHT=82,SHB=()=>H-60;
function shScroll(fn){const k=tab+'|'+sellMode+'|'+T2V+'|'+UGV;if(SHS.k!==k)SHS={k,y:0,max:0,lim:0};
 const over=SHS.max>SHB()+2;SHS.lim=over?SHS.max-SHB()+10:0;SHS.y=cl(SHS.y,0,SHS.lim);const y=SHS.y,n0=BT.length,my0=my;SHM=0;SHON=true;
 if(over){ctx.save();ctx.beginPath();ctx.rect(0,SHT,W,SHB()-SHT);ctx.clip();ctx.translate(0,-y);my=my<SHT||my>SHB()?-9999:my+y}
 try{fn()}finally{SHON=false;if(over){ctx.restore();my=my0;const nb=BT.splice(n0);for(const b of nb){b.y-=y;if(b.y>=SHT-1&&b.y+b.h<=SHB()+1)BT.push(b)}}SHS.max=SHM}
 if(over){const bh=SHB()-SHT,th=Math.max(30,bh*bh/(bh+SHS.lim)),ty=SHT+(bh-th)*(SHS.lim?y/SHS.lim:0);ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(W-9,SHT,6,bh);ctx.fillStyle='#a8843c';ctx.fillRect(W-9,ty,6,th);
  if(inR(W-14,SHT,14,bh))BT.push({x:W-14,y:SHT,w:14,h:bh,fn:()=>{SHS.y=cl((my-SHT-th/2)/(bh-th)*SHS.lim,0,SHS.lim)}});
  if(y<SHS.lim)tx('▼ scroll for more',W-14,SHB()-4,'#ffd860',10,'right')}}
const shWheel=e=>{if(state!=='shop'||!SHS.lim)return false;SHS.y=cl(SHS.y+(e.deltaY>0?60:-60),0,SHS.lim);return true};
function shop(){
 ctx.drawImage(UI.shop,0,0);
 const tw=NAME[tab].length*13.2+40;ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(W/2-tw/2+3,10,tw,30);card(W/2-tw/2,7,tw,30);
 tx(NAME[tab],W/2,30,'#ff0',22,'center');tx('Bank: '+G.bank.toLocaleString()+'  ·  Pouch: '+(G.purse||0).toLocaleString()+' coins',W/2,54,'#e8c020',14,'center');if(tmT<=0&&GREET[tab])tx(GREET[tab],W/2,74,'#bbb',11,'center'); /* a toast takes the greeting's place */
 shScroll(()=>{if(UGV===3&&tab==='mn')shopNuggets();else if(UGV&&UFIX[tab])drawFix(28,84,744,396,UFIX[tab],false);else if(UGV===2&&SACKS[tab])shopSack(SACKS[tab]);else if(UGV&&UGS[tab])shopUG(UGS[tab]);else if(UGV&&tab==='c')(UGV==='dye'?shopDye:UGV==='pet'?shopPetC:shopCapes)();else if(UGV&&tab==='h')shopCraftRoom();else if(T2V&&SHQ[tab]&&!(G.shu&&G.shu[tab]))shopQ2(tab);else if(sellMode&&BUYS[tab])shopSell();else(SHOPFN[tab]||(SHOPD[tab]?shopData:shopVil))();});
  if(UGV&&(UGS[tab]||tab==='mo'||tab==='c'||UFIX[tab]||(UGV===3&&tab==='mn')))btn(12,H-54,200,38,tab==='mo'&&UGV===2?'Back to the rods':'Back to the shop',()=>{UGV=false});
 else if(BUYS[tab])btn(tab==='mo'?508:12,H-54,tab==='mo'?132:200,38,sellMode?(tab==='mo'?'Back':'Back to buying'):(tab==='mo'?'Sell fish':'Sell items'),()=>{sellMode=!sellMode},sellMode?null:'#3a5a30');
 if(tab==='c'&&!UGV&&!MAKING){btn(12,H-54,200,38,'Capes',()=>{UGV=true},'#6a2a5a');btn(222,H-54,200,38,'Armour dyes',()=>{UGV='dye';DYK=null},'#2a4a6a');btn(432,H-54,200,38,'Pet looks',()=>{UGV='pet';FPCK=null},'#2a5a3a')} /* ui/fenwick-extras.js */
 if(tab==='h'&&G.house.own)btn(12,H-54,200,38,UGV?'Back to the house':'Crafting room',()=>{UGV=!UGV},UGV?null:'#5a4a20');
 if(tab==='tr'&&!UGV&&!sellMode)btn(584,40,204,26,BTV?'Traps':'Bait',()=>{BTV=!BTV;T2V=false},BTV?null:'#5a3a2a');
 if(tab==='w'&&!UGV&&!sellMode)btn(584,40,204,26,WTV?'Swords, bows, staves':'More kinds of weapon',()=>{WTV=!WTV;T2V=false},WTV?null:'#5a3a2a');
 if(UFIX[tab]&&!UGV&&!sellMode)btn(508,H-54,132,38,'Repair',()=>{UGV=true},'#6a5a20');
 if(SHQ[tab]&&!sellMode&&!(UFIX[tab]&&UGV))btn(218,H-54,80,38,T2V?'Tier 1':'Tier 2',()=>{T2V=!T2V;WTV=false},T2V?null:'#5a3a6a');
 if(UGS[tab]&&!UGV&&!sellMode)btn(220,H-54,74,38,'Unique',()=>{UGV=true},'#6a5a20');
 if(tab==='mo'&&!UGV&&!sellMode)btn(96,H-54,196,38,'Sail to an island',sailAsk,'#2a4a8a');
 if((UGS[tab]&&SACKS[tab]&&!UGV&&!sellMode)||(tab==='mo'&&!UGV&&!sellMode))btn(tab==='mo'?12:300,H-54,74,38,tab==='tr'?'Sacks':'Sack',()=>{UGV=2},'#2a5a6a');
 btn(UGS[tab]&&!UGV&&!sellMode?384:W/2-100,H-54,200,38,'Back to town',toTown); /* moved right when Unique and Sacks are showing, so they don't hide under it */
 {const mc=CSK.filter(k=>CMASTER[k]===tab&&G.lv[k]>=MAXLV),jb=!!SQM[tab],qm=qlMenu(tab);if((CHAT[tab]||mc.length||jb||qm.length)&&chatI<0)btn(W-152,H-54,140,38,qm.length?(qm.some(q=>q[0][0]==='?')?'? Quest / Chat':qm.some(q=>q[0][0]==='!')?'! Quest / Chat':'Quest / Chat'):mc.length?'Chat / Cape':jb?(G.sq&&G.sq[tab]?'Chat / Job *':'Chat / Job'):'Chat',()=>{const go=()=>{chatI=R(0,CHAT[tab].length-1)};
  if(!mc.length&&!jb&&!qm.length)return go();openMenu(NAME[tab].split(':')[0],qm.concat(CHAT[tab]?[['Chat',go]]:[]).concat(jb?sqMenu(tab):[]).concat(tab==='mb'?oqMenu():[]).concat(mc.map(k=>{const id='d:m:'+k;return [owned(id)?SK[k]+' cape (you have it)':'Buy the '+SK[k]+' cape ('+MCAPEP.toLocaleString()+')',()=>{if(owned(id))return note('You already have it.');buy(id)}]})))},mc.length?'#6a5a20':'#2a4a6a')}
 chatBox();qlBox();
}
/* the sell screen: everything in your bag this merchant buys */
function shopSell(){
 const L=[],seen={};G.inv.forEach((id,i)=>{if(canSell(id)&&id[0]!=='s'&&!seen[sKey(id)]){seen[sKey(id)]=1;L.push([i,null])}}); /* it2 (2026-12-18): one card per kind of item, however many slots it fills */for(const k of SKEYS)if(sackOn(G,k))skL(G,k).forEach((id,i)=>{if(canSell(id))L.push([i,k])}); /* what's in your sacks too */
 tx(tab==='tr'?'SELL: hides and furs, for a bit more than Pip pays, and traps':tab==='bu'?'SELL: raw meat, for twice what Pip pays':tab==='g'?'SELL: anything, for a third of its price (cooked food cheap). Specialists pay more':tab==='mo'?'SELL: raw and cooked fish, for 1.5x what Pip pays':tab==='lj'?'SELL: logs, for 1.5x what Pip pays, and axes':tab==='cr'?'SELL: crafting materials, gems and herbs (1.5x what Pip pays), tools and ammo':tab==='sm'?'SELL: bars, for 1.5x what Pip pays, and hammers':tab==='mn'?'SELL: ore, for 1.5x what Pip pays, and pickaxes':'SELL: '+(({w:'weapons and axes',a:'armour',s:'food and potions',v:'artifacts',g:'raw meat, hides and furs'})[tab]||(SHOPD[tab]&&SHOPD[tab].txt)||'the things I deal in')+' for a third of the shop price',W/2,96,'#ff0',12,'center');
 if(!L.length){tx('You have nothing I would buy.',W/2,220,'#aaa',14,'center');tx('Bring me '+(({w:'weapons',a:'armour',s:'food or prayer potions',v:'artifacts',g:'anything with a price',mo:'raw or cooked fish',s:'food, potions or cooking tools',bu:'raw meat',tr:'hides, furs or traps',lj:'logs or axes',mn:'ore or pickaxes',sm:'bars or hammers',cr:'crafting materials, gems, herbs, tools or ammo'})[tab]||(SHOPD[tab]&&SHOPD[tab].txt)||'the things I deal in')+' from your bag.',W/2,244,'#888',11,'center')}
 {const lf=slLeft(tab);tx(lf>0?'Coins I can still pay you: '+lf.toLocaleString()+(lf<slMax(tab)?'  (full again in '+slWhen(tab)+')':''):'No coins left for now: come back in '+slWhen(tab),W/2,H-88,lf>0?'#e8c020':'#f88',11,'center')}
 L.forEach(([i,sk],k)=>{if(k>=28)return;const id=sk?skL(G,sk)[i]:G.inv[i],x=12+(k%4)*194,y=106+Math.floor(k/4)*54,hov=inR(x,y,188,50);
  card(x,y,188,50,hov);drawIcon(id,x+4,y+4,42);
  tx(iName(id).length>17?iName(id).slice(0,16)+'…':iName(id),x+50,y+20,'#fff',11);const q=kHave(sKey(id),sk),b=sKey(id);tx(q>1?'x'+q+' · '+sellP(id).toLocaleString()+' each':'Sell for '+sellP(id).toLocaleString(),x+50,y+38,'#e8c020',11);if(q>1)tx(String(q),x+6,y+16,'#ffe060',11);
  if(sk){ctx.save();ctx.globalAlpha=.9;drawIcon('s:'+sk,x+164,y+26,22);ctx.restore()}
  BT.push({x,y,w:188,h:50,fn:()=>sellK(b,CLKM?Math.min(CLKM,kHave(b,sk)):0,sk),rc:()=>openMenu(iName(id)+(q>1?' x'+q:''),(q>1?[1,5,10].filter(n=>n<q).map(n=>['Sell '+n,()=>sellK(b,n,sk)]).concat([['Sell X...',()=>sellX(b,sk)],['Sell all ('+q+')',()=>sellK(b,0,sk)]]):[['Sell',()=>sellK(b,0,sk)]]).concat([['Cancel',()=>{}]]))});if(hov)tip=iTip(id).concat([q>1?'Click to sell all '+q+' for '+(sellP(id)*q).toLocaleString()+' coins':'Click to sell for '+sellP(id).toLocaleString()+' coins',q>1?'Shift-click: 5, ctrl-click: 10, right-click: more':'']).filter(Boolean);
 });
 tx('Click an item to sell it all, shift-click to sell 5, ctrl-click to sell 10. Your inventory works too.',W/2,H-72,'#aaa',10,'center');
}
/* a one-item shop card: icon, name, price or "In your bag", Buy */
function itemCard(x,y,w,id){const c=bPrice(id),hov=inR(x,y,w,56),have=!stk(id)&&owned(id);card(x,y,w,56,hov);drawIcon(id,x+6,y+6,44);
 tx(iName(id),x+60,y+22,'#fff',13);tx(have?'In your bag':c.toLocaleString()+' gp'+(stk(id)?' each':''),x+60,y+40,have?'#8a8':'#e8c020',11);
 btn(x+w-86,y+14,76,28,'Buy',()=>buy(id),null,cash()<c||!invFree()&&!G.inv.some(v=>v&&stk(id)&&stk(v)&&sBase(v)===id));rcLast(()=>buyMenu(id));if(hov)tip=iTip(id)}
/* Tobias's contracts (it2, 2026-12-05): bring him a number of one kind of hide or fur; pays like the skill masters' jobs (sqEach).
   One contract at a time (G.hc); three offers from the animals your Hunter level can trap; the pay goes into your pouch */
let HCO=null;
const hcHave=id=>hasC(id);
function genHC(){const L=hAni().filter(k=>ANI[k].lv<=bl('hunt'));HCO=[];
 for(let i=0;i<3&&L.length;i++){const k=L.splice(R(0,L.length-1),1)[0],id='h:'+k+':1',n=R(1,3)*5;HCO.push({id,n,coins:Math.round(n*sqEach(id))})}}
/* skill master jobs (it2, 2026-12-06): chat with Jack, Dorrin, Old Marlo, Tobias or Pip (cooking) and they ask for SQN0 to SQN1 (it2, 2026-12-10: any amount from 9 to 300) of something
   you can gather at your level (one of the 3 best). One job per master, several masters at once (G.sq[shop tab]). Done: sqEach coins
   apiece (into the pouch) and SQXP times the XP of gathering them yourself */
/* what a plain sale of one pays */
const sqMV=id=>Math.floor(iPrice(id)/(RAWS.has(id[0])?6:3)); 
/* it2 (2026-12-22): contracts bring a level 99 with the best tools about SQHR coins an hour, whatever the job. sqSec(id) = the seconds one
   takes them, with walking and waiting (the last number of each line), and the time of everything it's made from. Things that are
   quick and cheap still pay no more than a plain sale, so lower levels earn less an hour */
const SQHR=1e5,sqHit=(b,lv,m)=>Math.min(m,b+(99-lv)*.02),SQSEC={};
function sqSec(id){if(SQSEC[id])return SQSEC[id];const [t,a]=ip(id),need=L=>L.reduce((s,[q,n])=>s+n*sqSec(q),0);let v=3;
 if(t==='l'){const k=Object.values(TREES).find(q=>q.log===+a);v=.8*(k.sl||1)/sqHit(.6,k.lv,.9)/1.2*1.25}
 else if(t==='n'&&ORES[a])v=.8/sqHit(.5,ORES[a].lv,.9)/1.2*1.6;
 else if(t==='q'&&FISH[a])v=1.5/sqHit(.5,FISH[a].lv,.85)/1.2*1.6;
 else if(t==='O')v=12;else if(t==='E')v=4;
 else if(t==='h')v=8;else if(t==='G')v=20;
 else if(t==='B'&&BARS[a])v=1.2+need(BARS[a].ore);
 else if(t==='f'){const r=Object.keys(COOKR).find(q=>COOKR[q].o===id);if(r)v=.8+sqSec(r)}
 else{const r=CRR.find(q=>q.id===id);if(r)v=(1.2+need(r.need))/(r.n||1)}
 return SQSEC[id]=v}
const sqEach=id=>Math.min(sqMV(id),SQHR/3600*sqSec(id));
const SQM={lj:'wc',mn:'mine',mo:'fish',tr:'hunt',g:'cook',sm:'smith',cr:'craft'},SQN0=9,SQN1=300,SQXP=5;
function sqOpts(k){const lv=G.lv[k],L=[];
 if(k==='wc')for(const t in TREES){if(TREES[t].lv<=lv)L.push(['l:'+TREES[t].log,TREES[t].lv,TREES[t].xp])}
 if(k==='mine')for(const o in ORES){if(ORES[o].lv<=lv)L.push(['n:'+o,ORES[o].lv,ORES[o].xp])}
 if(k==='craft')for(const r of CRR){if(r.lv<=lv&&r.job)L.push([r.id,r.lv,r.xp/(r.n||1)])}
 if(k==='smith')for(const b in BARS){if(BARS[b].lv<=lv)L.push(['B:'+b,BARS[b].lv,BARS[b].xp])}
 if(k==='fish')for(const f in FISH){if(FISH[f].lv<=lv)L.push(['q:'+f,FISH[f].lv,FISH[f].xp])}
 if(k==='hunt')for(const a of hAni()){if(ANI[a].lv>lv)continue;L.push(['h:'+a+':1',ANI[a].lv,ANI[a].xp]);if(ANI[a].lv<=KNIFE_MEAT||hasKnife())L.push(['h:'+a+':0',ANI[a].lv,ANI[a].xp])}
 if(k==='cook')for(const r in COOKR){if(COOKR[r].lv<=lv)L.push([COOKR[r].o,COOKR[r].lv,COOKR[r].xp])}
 if(k==='pharm'){for(const r of PHR)if(!r.x&&!r.f&&r.lv<=lv&&G.ph&&G.ph.j[r.k])L.push(['O:'+r.k+':100:300:0',r.lv,6+r.lv]);HERBS.forEach((h,i)=>L.push(['E:'+i,0,2]))} /* potions you know, and herbs (the guild's contracts) */
 return L.sort((a,b)=>b[1]-a[1])}
function sqNew(m){const k=SQM[m],L=sqOpts(k);if(!L.length)return note('Come back when you can do some '+SK[k]+'.');
 const o=L[R(0,Math.min(2,L.length-1))];if(!G.sq)G.sq={};
 const n=R(SQN0,SQN1),q=G.sq[m]={id:o[0],n,xp:Math.round(o[2]*n*SQXP),c:Math.max(1,Math.round(sqEach(o[0])*n))};save();sfx('click');
 note('Bring me '+q.n+' '+iName(q.id).toLowerCase()+'. I pay '+q.c.toLocaleString()+' coins and '+q.xp.toLocaleString()+' '+SK[k]+' XP.',5)}
function sqHand(m){const q=G.sq&&G.sq[m];if(!q)return;const h=hasC(q.id);if(h<q.n)return note('You have '+h+' of the '+q.n+' '+iName(q.id).toLowerCase()+'. Bring me the rest!',3);
 takeC(q.id,q.n);mkpAdd(q.id,q.n);G.purse=(G.purse||0)+q.c;G.xp[SQM[m]]+=q.xp;lvl(SQM[m]);delete G.sq[m];sfx('coin');burst(P.x,P.y-30,30,['#ffd84a','#fff2a0'],180,1,60);
 note('Job done! +'+q.c.toLocaleString()+' coins (into your pouch) and +'+q.xp.toLocaleString()+' '+SK[SQM[m]]+' XP.',4);save()}
/* it2 (2026-12-10): hand a spare skilling-set piece to that skill's master for XP: 50 of the best thing you can do at your level.
   Only a spare: one in your bag while you have another (worn, in your bag, wardrobe, storage, or held by Captain Garrick) */
const sqmN=k=>{const m=Object.keys(SQM).find(m=>SQM[m]===k),s=m&&NAME[m]?NAME[m].split(':')[0]:'Their master';return s[0]+s.slice(1).toLowerCase()};
const SPAREX=75; /* also what a second copy gives you by itself (skDrop) */
function skCopies(id){const [,a,b]=ip(id);return G.inv.filter(v=>v===id).length+(G.wr[+b]===+a?1:0)+(G.ward||[]).filter(v=>v===id).length+G.stor.filter(v=>sid(v)===id).length+G.claim.concat(grAll()).filter(v=>v===id).length}
const spareXp=k=>Math.round(Math.max(0,...sqOpts(k).map(o=>o[2]))*SPAREX);
const spares=k=>[...new Set(G.inv.filter(v=>v&&v.startsWith('a:'+SKSET[k]+':')&&skCopies(v)>1))];
function spareHand(k,id){if(!spares(k).includes(id))return;G.inv[G.inv.indexOf(id)]=null;const x=spareXp(k);G.xp[k]+=x;lvl(k);sfx('coin');burst(P.x,P.y-30,30,['#ffd84a','#fff2a0'],180,1,60);
 note('Thanks! Just what I needed. +'+x.toLocaleString()+' '+SK[k]+' XP.',4);save()}
const spareMenu=m=>{const k=SQM[m];return SKSET[k]==null?[]:spares(k).map(id=>['Hand in your spare '+iName(id).toLowerCase()+' (+'+spareXp(k).toLocaleString()+' XP)',()=>spareHand(k,id)])};
const sqMenu=m=>spareMenu(m).concat(sqMenu0(m));
const sqMenu0=m=>{const q=G.sq&&G.sq[m];if(!q)return [['Ask for a job',()=>sqNew(m)]];const h=Math.min(hasC(q.id),q.n);
 return [['Job: '+q.n+' '+iName(q.id).toLowerCase()+' ('+h+'/'+q.n+')'+(h>=q.n?': hand in':''),()=>sqHand(m)],['Give up the job',()=>{delete G.sq[m];save();note('Fair enough. Ask again any time.',2)}]]};
function shqDrop(e){if(!earn()||!G.shq)return;const ai=e.ai!=null?e.ai:cur,td=T[e.t];if(!SHQA.includes(ai))return;
 for(const m in G.shq){const q=G.shq[m];if(!SHQ[m]||q.k>=SHQK||Math.random()>=(td.boss||td.mini?1:1/12))continue;q.k++;
  splat(e.x,e.y-70,SHQN[m]+' '+q.k+'/'+SHQK,'#e0a0ff');if(q.k>=SHQK)say('All '+SHQK+' '+SHQN[m].toLowerCase()+'s! Take them to '+MJN[m]+'.',3.5);save()}}
function shqHand(m){const q=G.shq[m];if(!q)return;let n=0;
 SHQ[m].forEach(([id,need],i)=>{const t=takeC(id,Math.min(hasC(id),need-q.g[i]));q.g[i]+=t;n+=t});
 const done=SHQ[m].every(([id,need],i)=>q.g[i]>=need)&&q.k>=SHQK;
 if(done){G.shu[m]=1;delete G.shq[m];sfx('win');fireworks(W/2,H/2,W/2,200);note('Order complete! My master stock is yours to buy.',4)}
 else if(n){sfx('coin');note('Handed in '+n+'. Bring me the rest!',2.5)}else note('You have nothing I still need.',2.5);save()}
/* the levels you need to gather an order's line (it2) */
function idReq(id){const [t,a,b]=ip(id),cl_=(k,v)=>[k,v];let L=[];
 if(t==='l'){const k=Object.keys(TREES).find(q=>TREES[q].log===+a);if(k)L.push(cl_('wc',TREES[k].lv))}
 if(t==='n'&&ORES[a])L.push(cl_('mine',ORES[a].lv));
 if(t==='B'&&BARS[a]){L.push(cl_('smith',BARS[a].lv));for(const [q] of BARS[a].ore)L=L.concat(idReq(q))}
 if(t==='q'&&FISH[a])L.push(cl_('fish',FISH[a].lv));
 if(t==='h'&&ANI[a])L.push(cl_('hunt',ANI[a].lv));
 if(t==='f'){const r=Object.keys(COOKR).find(q=>COOKR[q].o===id);if(r){L.push(cl_('cook',COOKR[r].lv));L=L.concat(idReq(r))}}
 return L}
function shopQ2(m){const x=150,y=92,w=500;card(x,y,w,360);
 tx('MASTER STOCK',x+w/2,y+22,'#ffd860',14,'center');
 const what=m==='w'?'two new weapons for every style (Attack, Ranged and Magic levels 30 and 45)':m==='a'?'two new armour sets for every style (levels 28 and 40)':'three stronger artifacts';
 wrap('Fill my big order and I will sell you '+what+'.',62).forEach((l,i)=>tx(l,x+w/2,y+42+i*14,'#ddd',11,'center'));
 const q=G.shq[m];
 SHQ[m].forEach(([id,need],i)=>{const yy=y+74+i*40,g=q?q.g[i]:0,h=hasC(id);inset(x+16,yy,w-32,36);drawIcon(id,x+20,yy+2,32);
  tx(need+' '+iName(id),x+60,yy+15,'#fff',12);
  {const rq=idReq(id),ok=rq.every(([k,v])=>G.lv[k]>=v);tx(rq.map(([k,v])=>SK[k]+' '+v).join(' + '),x+w-24,yy+15,ok?'#9d9':'#f88',10,'right')}tx(q?'handed in '+g+'/'+need+(g<need?'  ·  carrying '+h:''):'carrying '+h,x+60,yy+29,g>=need?'#8f8':'#bbb',10)});
 {const yy=y+74+SHQ[m].length*40;inset(x+16,yy,w-32,36);tx(SHQK+' '+SHQN[m].toLowerCase()+'s',x+24,yy+15,'#e0a0ff',12);
  tx((q?q.k+'/'+SHQK+'  ·  ':'')+'kills in '+SHQA.map(a=>AREAS[a].n+' ('+AREAS[a].adv+')').join(', '),x+24,yy+29,q&&q.k>=SHQK?'#8f8':'#bbb',9);
  tx('while you have the order · (rec. combat lvl)',x+w-24,yy+15,'#999',9,'right')}
 if(!q)btn(x+w/2-90,y+316,180,34,'Take the order',()=>{G.shq[m]={g:SHQ[m].map(()=>0),k:0};save();note('Good. Bring it all here, a bit at a time if you like.',3)},'#3a5a30');
 else btn(x+w/2-90,y+316,180,34,'Hand in what I have',()=>shqHand(m),'#3a5a30')}
function handIn(){const c=G.hc;if(!c||hcHave(c.id)<c.n)return;let need=c.n;
 need-=takeC(c.id,need);mkpAdd(c.id,c.n);
 G.purse=(G.purse||0)+c.coins;sfx('coin');note('Contract done! +'+c.coins.toLocaleString()+' coins (into your pouch)',3);G.hc=null;HCO=null;save()}
function hcPanel(){const x=608,y=96,w=180;card(x,y,w,264);tx('CONTRACTS',x+w/2,y+22,'#ffd860',12,'center');
 const c=G.hc;
 if(c){const k=hcHave(c.id);drawIcon(c.id,x+w/2-22,y+34,44);tx('Bring me '+c.n,x+w/2,y+98,'#fff',12,'center');tx(iName(c.id),x+w/2,y+114,'#fff',11,'center');
  tx('You have '+Math.min(k,c.n)+' / '+c.n,x+w/2,y+136,k>=c.n?'#8f8':'#f8a',11,'center');tx('Reward: '+c.coins.toLocaleString()+' coins',x+w/2,y+156,'#e8c020',11,'center');
  btn(x+20,y+176,w-40,30,'Hand in',handIn,'#3a5a30',k<c.n);btn(x+20,y+214,w-40,26,'Cancel contract',()=>{G.hc=null;save()},'#5a2a2a');return}
 if(!HCO)genHC();
 if(!HCO.length){wrap('Come back when you can trap something.',22).forEach((l,i)=>tx(l,x+w/2,y+60+i*16,'#aaa',11,'center'));return}
 HCO.forEach((o,i)=>{const yy=y+34+i*74;inset(x+8,yy,w-16,68);drawIcon(o.id,x+12,yy+4,30);tx(o.n+' x',x+46,yy+16,'#fff',11);tx(iName(o.id),x+46,yy+30,'#fff',10);
  tx(o.coins.toLocaleString()+' coins',x+12,yy+52,'#e8c020',11);btn(x+w-70,yy+38,56,24,'Take',()=>{G.hc=o;HCO=null;save()})});
 txFit('Pays what Pip pays, and the hunt is yours',x+w/2,y+254,'#aaa',9,'center',w-14)}
let BTV=false; /* Tobias's bait page */
function shopBait(){hcPanel();BAITS.forEach((r,j)=>{const y=96+j*62;itemCard(200,y,400,'F:'+r.k);txFit('Draws '+baitAn(j),344,y+40,'#9d9',10,'left',160)});
 tx('Click bait in your bag beside a trap you have set (or right-click the trap).',W/2,424,'#bbb',10,'center');tx('Only those animals come, and from twice as far. It lasts until something is caught.',W/2,440,'#bbb',10,'center')}
function shopTrapper(){if(BTV)return shopBait();
 hcPanel();
 TRAPS.forEach((r,i)=>{if(r.u)return; /* the unique traps are only under Unique */const id='j:'+i,y=96+i*66;itemCard(200,y,400,id);txFit('Hunter '+r.lv+'  ·  '+r.a.map(k=>ANI[k].n).join(', '),344,y+40,bl('hunt')>=r.lv?'#9d9':'#f88',10,'left',160)});
 tx('Set traps from your bag in the hunting grounds. You can have '+TRAPMAX(bl('hunt'))+' set at once (1 more every 20 Hunter levels).',W/2,372,'#bbb',10,'center');
 tx('The higher your Hunter level, the less often a catch slips free.',W/2,388,'#bbb',10,'center');
 tx('I buy hides and furs for a bit more than Pip: click Sell items.',W/2,412,'#e8c020',11,'center')}
/* Jack the lumberjack and Dorrin the miner, in the quarry (it2, 2026-12-06): tools on the left, what they pay on the right */
function toolList(L,c,sk){L.forEach((r,i)=>{if(i>=5)return;const id=c+':'+i,y=96+i*62;itemCard(12,y,380,id);tx(SK[sk]+' '+r[1],300,y+40,G.lv[sk]>=r[1]?'#9d9':'#f88',10,'right')})}
function shopLumber(){toolList(AXES,'x','wc');
 const L=Object.values(TREES),x=404,y=96,h=H-64-y,rh=Math.min(40,Math.floor((h-46)/L.length));card(x,y,384,h);tx('TREES, AND WHAT I PAY FOR LOGS',x+192,y+24,'#ffd860',12,'center'); /* rows shrink to fit them all (it2, 2026-12-21: they ran under the buttons) */
 L.forEach((t,i)=>{const id='l:'+t.log,ry=y+38+i*rh,k=(rh-4)/36;inset(x+12,ry,360,rh-4);drawIcon(id,x+16,ry+3,Math.round(28*k));
  tx(t.n+' (level '+t.lv+')',x+50,ry+Math.round(13*k)+1,bl('wc')>=t.lv?'#fff':'#f88',11);txFit(TRWH[t.log]?TRWH[t.log]+(t.ax?' ('+AXES[t.ax][0].split(' ')[0].toLowerCase()+' axe+)':''):t.ax?'The Dark Oak Forest (skysteel axe+)':t.lv>=45?'Here in the quarry':t.lv>=30?'The Lakeside':'Town, the Lakeside, the woods',x+50,ry+Math.round(26*k)+1,'#999',9,'left',176);
  stBuy(id,x+232,ry+(rh-4)/2-10);tx('pays '+sellP(id),x+364,ry+(rh-4)/2+4,'#e8c020',10,'right');mkpMark(id,x+374,ry+(rh-4)/2+4)});
 tx('I buy logs and axes: click Sell items.',206,430,'#e8c020',11,'center');tx('I sell logs too. Right-click Buy for more.',206,446,'#bbb',10,'center')}
const TRWH={6:'The Dark Oak Forest',7:'The Elder Woods',8:'The Elven Grove',9:'Seafarer Isle',10:'Frostpeak and the pine woods'}; /* where the far trees grow (the list said the Dark Oak Forest or the quarry for all of them) */
/* laforge_gary (#suggestions, 2026-12-22, it2's list item 9): Jack sells logs and Dorrin sells ore, at the shop price (3x what they pay) */
function stBuy(id,x,y){const c=bPrice(id);btn(x,y,64,20,'Buy '+(c>=1000?Math.round(c/100)/10+'k':c),()=>buy(id),null,cash()<c||!invFree()&&!G.inv.some(v=>v&&sBase(v)===id));rcLast(()=>buyMenu(id));
 if(inR(x,y,64,20))tip=['Buy one '+iName(id).toLowerCase()+' for '+c.toLocaleString()+' coins','Right-click to buy more',mkpTip(id)].filter(Boolean)}
/* Durrik's quest, The old shaft (it2, 2026-12-07; Dorrin's brother, by the shaft): at Mining 30 he asks for OQN support beams (which you can make once you have
   the quest, at Crafting 30), OQL lanterns and OQO lamp oil, to open the boarded-up shaft in the Dark Oak Forest. G.oq: 0 not
   started, 1 started, 2 done (the shaft is open) */
const OQN=10,OQL=8,OQO=300,OQNEED=[['F:beam',OQN],['i:3',OQL],['i:4',OQO]];
function oqMenu(){if(bl('mine')<30)return [];
 if(G.oq>=2)return [['The old shaft (done)',()=>note('Durrik: the old shaft is open for you. Mind the things down there.',4)]];
 if(G.oq===1)return [['The old shaft: hand in ('+OQNEED.map(([id,n])=>Math.min(n,hasN(id))+'/'+n).join(', ')+')',oqHand]];
 return [['Quest: The old shaft',()=>openMenu('The old shaft',[
  ['Durrik: "I boarded up this old shaft years ago."',()=>{}],
  ['"I will open it for you: '+OQN+' support beams, '+OQL+' lanterns and '+OQO+' lamp oil."',()=>{}],
  ['Take the quest',oqTake],
  ['Not now',()=>{}]])]]}
function oqTake(){if(bl('craft')<30)return note('Durrik: you will need Crafting level 30 to make the support beams. Come back then.',4);G.oq=1;save();sfx('drop');
 note('Quest started: The old shaft! Make support beams at the woodworking bench.',5)}
function oqHand(){const miss=OQNEED.filter(([id,n])=>hasN(id)<n);
 if(miss.length)return note('Durrik: I still need '+miss.map(([id,n])=>(n-hasN(id))+' '+iName(id).toLowerCase()+(id==='i:4'?'':'s')).join(', ')+'.',4);
 for(const [id,n] of OQNEED)takeId(id,n);G.oq=2;G.xp.mine+=5000;lvl('mine');save();sfx('win');
 note('Quest complete: The old shaft! Durrik pulls the boards off the shaft for you. +5,000 Mining XP.',7)}
function shopBrother(){const x=12,y=96;card(x,y,380,330);tx('THE OLD SHAFT',x+190,y+26,'#ffd860',13,'center');
 const st=G.oq>=2?'Done: the shaft is open to you.':G.oq===1?'Started.':bl('mine')<30?'Come back at Mining level 30 (you: '+bl('mine')+').':'Take the quest below.';
 ['I boarded this shaft up years ago. To open','it safely I need '+OQN+' support beams,',OQL+' lanterns and '+OQO+' lamp oil.','Beams: a willow log and a steel bar at the','woodworking bench (Crafting 30).'].forEach((l,i)=>tx(l,x+190,y+56+i*18,'#ddd',11,'center'));
 tx(st,x+190,y+160,G.oq>=2?'#9d9':'#ffd860',12,'center');
 if(G.oq===1)OQNEED.forEach(([id,n],i)=>{const h=Math.min(n,hasN(id)),ry=y+176+i*36;inset(x+40,ry,300,32);drawIcon(id,x+44,ry+2,28);tx(iName(id)+(id==='i:4'?'':'s'),x+80,ry+20,'#fff',11);tx(h+' / '+n,x+330,ry+20,h>=n?'#9d9':'#f88',12,'right')});
 if(G.oq===1)btn(x+110,y+290,160,30,'Hand them in',oqHand,'#3a6a30',OQNEED.some(([id,n])=>hasN(id)<n));
 else if(!G.oq&&bl('mine')>=30)btn(x+110,y+250,160,30,'Take the quest',()=>openMenu('The old shaft',oqMenu()[0]?[['Take the quest',oqTake],['Not now',()=>{}]]:[['OK',()=>{}]]),'#3a6a30');
 const x2=404;card(x2,y,384,330);tx('WHAT\'S DOWN THERE',x2+192,y+26,'#ffd860',13,'center');
 ['Big rocks: coal, gold and mithril.','They give twice the ore before they are spent.','A gem rock: any gem your Mining level allows.','Ghouls, wraiths and a cave troll (level 80).','They attack if you come close.','','My unique pickaxes (Unique, above level 50):','Deepdelver (Mining 60), Runebreaker (Mining 80).'].forEach((l,i)=>tx(l,x2+192,y+58+i*22,i===6?'#ffd860':'#ddd',11,'center'))}
function shopMiner(){toolList(PICKS,'y','mine');
 const x=404,y=96;card(x,y,384,340);tx('ORES, AND WHAT I PAY',x+192,y+24,'#ffd860',12,'center');btn(x+82,y+346,220,26,'Gold panning and nuggets',()=>{UGV=3},'#6a5a20'); /* skills/panning.js */
 Object.keys(ORES).filter(k=>!ORES[k].rg).forEach((k,i)=>{const o=ORES[k],id='n:'+k,ry=y+36+i*33;inset(x+12,ry,360,31);drawIcon(id,x+16,ry+2,27);
  tx(o.n+' (level '+o.lv+')',x+50,ry+14,bl('mine')>=o.lv?'#fff':'#f88',11);txFit((o.dk?'Dark Oak mine ':'Mine level ')+o.L+' · '+PKN[o.pk]+' pick or better',x+50,ry+27,'#999',9,'left',172);
  stBuy(id,x+232,ry+6);tx('pays '+sellP(id),x+364,ry+20,'#e8c020',10,'right');mkpMark(id,x+374,ry+20)});
 tx('A rope from Pip takes you down each level.',206,420,'#bbb',10,'center');tx('I buy ore and pickaxes: click Sell items.',206,440,'#e8c020',11,'center');tx('I sell ore too. Right-click Buy for more.',206,456,'#bbb',10,'center')}
function shopButcher(){
 {const x=12,y=96,id='k:0',c=iPrice(id),hov=inR(x,y,380,126);card(x,y,380,126,hov);drawIcon(id,x+8,y+10,52);
  tx('Butchering knife',x+70,y+26,'#fff',14);tx('Needs Hunter level '+KNIFE_LV+' (you: '+bl('hunt')+')',x+70,y+44,bl('hunt')>=KNIFE_LV?'#9d9':'#f88',11);
  tx('Boars and up give meat only with it, and',x+70,y+62,'#bbb',10);tx('animals often give an extra meat and hide.',x+70,y+76,'#bbb',10);
  btn(x+260,y+86,110,30,owned(id)?'Owned':'Buy '+c.toLocaleString(),()=>buy(id),null,cash()<c||!invFree()||owned(id));if(hov)tip=iTip(id)}
 const x=404,y=96;card(x,y,384,320);tx('WHAT I PAY FOR RAW MEAT',x+192,y+24,'#ffd860',12,'center');
 hAni().forEach((k,i)=>{const id='h:'+k+':0',ry=y+40+i*31;inset(x+12,ry,360,29);drawIcon(id,x+16,ry+2,25);
  tx(iName(id),x+48,ry+19,'#fff',11);tx(sellP(id)+' gp',x+300,ry+19,'#e8c020',11,'right');tx('Pip: '+Math.floor(sellP(id)/2),x+366,ry+19,'#888',10,'right')});
 tx('Click Sell items to sell your raw meat.',206,250,'#aaa',11,'center');
}
/* investments (it2, 2026-12-09, from their Investments sheet): pick an amount up to IVMA (100k), 1 hour to IVMH (1 day; it2, 2026-12-18: was any amount, up to 365 days), and a risk from 0 to 100%.
   (2026-12-18) Reward and loss = amount x hours x risk / 2400 (1 day at 50% = 50%); a reward is at most 50%, a loss at most all of it.
   Success chance = 1 - risk. One at a time, real time (also while you're away) */
let ivAm=1000,ivHr=1,ivRk=10;const IVMH=24,IVMA=100000;
/* it2 (2026-12-18): riskier and capped: win and loss both grow with length and risk, 1 day at 50% risk = +50% or -50%; a win is never more than +50%, a loss up to all of it */
const ivCalc=(a,h,rk)=>{const f=h*rk/2400;return{g:Math.round(a*Math.min(.5,f)),l:Math.round(a*Math.min(1,f))}};
const ivHrs=h=>h<24?h+' hour'+(h>1?'s':''):Math.floor(h/24)+' day'+(h>=48?'s':'')+(h%24?' '+h%24+'h':'');
function invest(){const a=Math.min(IVMA,Math.floor(ivAm)),h=cl(ivHr,1,IVMH),rk=ivRk;if(G.iv||a<1||cash()<a)return;const {g,l}=ivCalc(a,h,rk);spend(a);
 G.iv={a,h,p:rk,g,l,t:Date.now(),w:Math.random()<1-rk/100?1:0};save();sfx('coin');note('Marigold invests '+a.toLocaleString()+' coins for '+ivHrs(h)+' at '+rk+'% risk.',3)}
const ivLeft=()=>G.iv?Math.max(0,G.iv.t+G.iv.h*3600000-Date.now()):0;
function ivCollect(){const v=G.iv;if(!v||ivLeft()>0)return;const g=v.g!=null?v.g:Math.round(v.a*v.r),l=v.l!=null?v.l:Math.round(v.a*v.r),back=Math.max(0,v.w?v.a+g:v.a-l);
 G.bank+=back;G.iv=null;save();sfx(v.w?'coin':'hurt');
 note(v.w?'Your investment paid off: '+back.toLocaleString()+' coins (+'+g.toLocaleString()+') into your bank.':'The investment went badly: you get '+back.toLocaleString()+' back (-'+l.toLocaleString()+').',5)}
/* a slider in the investments card: f = 0..1, set(q) when dragged or clicked */
let IVDR=null,mHeld=false;addEventListener('mousedown',e=>{if(e.button===0)mHeld=true});addEventListener('mouseup',()=>{mHeld=false;IVDR=null});
function ivSlider(k,x,y,w,f,set){inset(x,y,w,10);ctx.fillStyle='#c8a028';ctx.fillRect(x+1,y+1,cl(f,0,1)*(w-2),8);ctx.fillStyle='#fff';ctx.fillRect(x+cl(f,0,1)*(w-2)-1,y-3,3,16);
 const go=()=>set(cl((mx-x)/w,0,1));if(mHeld&&IVDR===k)go();BT.push({x:x-6,y:y-6,w:w+12,h:22,fn:()=>{IVDR=k;go()}})} /* click, or hold and drag */
function ivPanel(x,y){const w=230,cx=x+w/2;card(x,y,w,345);tx('INVESTMENTS',cx,y+24,'#ffd860',14,'center');const v=G.iv;
 if(v){tx(v.a.toLocaleString()+' coins',cx,y+64,'#e8c020',16,'center');tx('for '+ivHrs(v.h)+(v.p!=null?' at '+v.p+'% risk':' at '+Math.round(v.r*100)+'%'),cx,y+86,'#ddd',11,'center');
  if(v.g!=null){tx('If it works: '+(v.a+v.g).toLocaleString(),cx,y+108,'#8f8',11,'center');tx('If it fails: '+Math.max(0,v.a-v.l).toLocaleString(),cx,y+124,'#f88',11,'center')}
  const l=ivLeft();if(l>0){const m=Math.ceil(l/60000),d=Math.floor(m/1440);tx('Ready in '+(d?d+'d '+Math.floor(m%1440/60)+'h':m>=60?Math.floor(m/60)+'h '+m%60+'m':m+'m'),cx,y+160,'#bbb',12,'center')}
  else btn(x+25,y+144,w-50,36,'Collect',ivCollect,'#3a6a30');
  tx('It keeps going while you are away.',cx,y+206,'#999',10,'center');return}
 const c=cash();ivAm=cl(Math.floor(ivAm)||0,0,IVMA);ivHr=cl(ivHr,1,IVMH);
 tx('Amount (max 100k)',x+12,y+46,'#bbb',11);btn(x+w-52,y+34,42,18,'Max',()=>{ivAm=Math.min(IVMA,cash())});
 btn(x+6,y+56,38,22,'-10k',()=>{ivAm=Math.max(0,ivAm-10000)});btn(x+46,y+56,30,22,'-1k',()=>{ivAm=Math.max(0,ivAm-1000)});
 tx(ivAm.toLocaleString(),cx,y+72,ivAm>c?'#f88':'#e8c020',ivAm>=1e8?10:12,'center');
 btn(x+w-76,y+56,30,22,'+1k',()=>{ivAm+=1000});btn(x+w-44,y+56,38,22,'+10k',()=>{ivAm+=10000});
 tx('Length',x+12,y+98,'#bbb',11);btn(x+w-74,y+86,30,18,'<',()=>{ivHr=Math.max(1,ivHr-1)});btn(x+w-40,y+86,30,18,'>',()=>{ivHr=Math.min(IVMH,ivHr+1)});
 tx(ivHrs(ivHr),cx,y+120,'#fff',12,'center');
 ivSlider('h',x+14,y+128,w-28,(ivHr-1)/(IVMH-1),q=>{ivHr=cl(Math.round(1+q*(IVMH-1)),1,IVMH)});
 tx('1 hour',x+14,y+152,'#888',9);tx('1 day',x+w-14,y+152,'#888',9,'right');
 tx('Risk: '+ivRk+'%',x+12,y+172,'#bbb',11);btn(x+w-74,y+160,30,18,'<',()=>{ivRk=Math.max(0,ivRk-1)});btn(x+w-40,y+160,30,18,'>',()=>{ivRk=Math.min(100,ivRk+1)});
 ivSlider('r',x+14,y+182,w-28,ivRk/100,q=>{ivRk=Math.round(q*100)});
 const a=ivAm,{g,l}=ivCalc(a,ivHr,ivRk),e=Math.round((1-ivRk/100)*g-ivRk/100*l),row=(n,t,c2,i)=>{tx(n,x+12,y+212+i*15,'#bbb',10);tx(t,x+w-12,y+212+i*15,c2,10,'right')};
 row('Success chance',(100-ivRk)+'%','#8f8',0);row('If it works',(a+g).toLocaleString()+' (+'+g.toLocaleString()+')','#8f8',1);
 row('If it fails',Math.max(0,a-l).toLocaleString()+' (-'+l.toLocaleString()+')','#f88',2);row('On average',(a+e).toLocaleString(),e<0?'#f88':'#ffd860',3);
 btn(x+25,y+274,w-50,32,'Invest',invest,'#3a6a30',a<1||c<a||ivRk>=100);tx('Real time. Paid into your bank.',cx,y+322,'#999',10,'center');tx('One investment at a time.',cx,y+336,'#999',10,'center')}
function shopBank(ch){ /* ch: a bank chest (keep, lakeside): no investments there, only at the bank (it2, 2026-12-09) */
 if(ch!==1)ivPanel(540,100);
 const x=ch===1?W/2-250:20,y=100;card(x,y,500,ch===1?330:346);
 tx('Your coins',x+250,y+30,'#ffd860',16,'center');
 tx('In the bank (safe)',x+130,y+64,'#bbb',11,'center');tx(G.bank.toLocaleString(),x+130,y+90,'#e8c020',22,'center');
 tx('In your pouch (you drop half if you die)',x+370,y+64,'#bbb',11,'center');tx((G.purse||0).toLocaleString(),x+370,y+90,G.purse>0?'#f8a060':'#888',22,'center');
 btn(x+150,y+110,200,36,'Deposit all',depositCoins,'#3a6a30',!(G.purse>0));
 tx('Coins you pick up go in your pouch. Shops use the pouch first.',x+250,y+168,'#aaa',10,'center');
 ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(x+30,y+186,440,1);
 tx('Your storage',x+250,y+214,'#ffd860',16,'center');
 const c=G.house.chest>0;
 tx(c?CHEST[G.house.chest-1].n+': '+G.stor.length+' / '+chestCap()+' slots (the same one as in your house)':G.house.own?ch===1?'Build a storage chest at the bank or with Barnaby Deeds to use it here.':'Build a storage chest to use it here and in your house.':'Buy the house from Barnaby Deeds first: your storage chest stands there.',x+250,y+238,c?'#ddd':'#f88',11,'center');
 btn(x+150,y+256,200,36,'Open storage',()=>{STORB=tab;openStor()},null,!c);
 if(ch!==1&&G.house.own){if(G.house.chest<CHEST.length)chestBtn(x+30,y+302,440,28);else tx('Your chest is the biggest there is.',x+250,y+314,'#8f8',11,'center')}
 if(ch===1)tx('Investments are only made at the bank in town.',x+250,y+316,'#999',10,'center');
}
var STORB=false; /* storage opened at the bank: closing it goes back to the bank, not the house */
function storBack(){if(STORB){tab=STORB===true?'bk':STORB;STORB=false;state='shop'}else state='house'}
/* the Lakeside bank chest: hand in 100 of each (any amount at a time; G.lcp keeps count), then it works as the bank */
const LCNEED=[['h:fox:1',100],['q:trout',100],['f:fox',100]];
/* it2 (2026-12-10): each region camp's bank chest has its own lock: 10 of the region's monster drop and 30 of one of its own resources (the Ruins: 40 relics, which both give) */
const RCNEED={23:[['F:relic',40]],24:[['F:ebark',10],['l:7',30]],25:[['F:fcrys',10],['q:icefish',30]],26:[['F:mdust',10],['F:mstone',30]],27:[['F:mmoss',10],['E:6',30]],
 28:[['F:esilk',10],['l:8',30]],29:[['F:scarab',10],['F:sstone',30]],30:[['F:ecore',10],['F:obsid',30]],31:[['F:pmap',10],['q:marlin',30]],32:[['F:ffang',10],['F:frore',30]]};
let LCZ=1; /* the chest that's open: 1 = the Lakeside's, else a region's zone */
const lcOpen=n=>{if(n&&(n.g||GLK[n.z]))return guDone(n.g||n.z); /* a guild's */if(n&&DHZ(n.z)&&n.z!==DHZ0+3)return true; /* the dwarven towns' chests have no lock; the camp's (hall 3) keeps the Ashen Cliffs' */const z=n&&(n.z===ELZ?28:n.z===DHZ0+3?40:n.z)||1; /* the elven town's chest is up in the trees, its lock is still the grove's (28) */return RCNEED[z]?!!(G.rch||{})[z]:!!G.lch},lcNeed=()=>RCNEED[LCZ]||LCNEED,lcProg=()=>{if(!RCNEED[LCZ])return G.lcp;G.rcp=G.rcp||{};return G.rcp[LCZ]=G.rcp[LCZ]||[]};
function lcHand(){let n=0;const N=lcNeed(),Q=lcProg();N.forEach(([id,need],k)=>{const t=takeId(id,need-(Q[k]||0));n+=t;Q[k]=(Q[k]||0)+t});
 if(!n)return note('You have nothing the chest still needs.');if(N.every(([id,need],k)=>(Q[k]||0)>=need)){if(RCNEED[LCZ]){G.rch=G.rch||{};G.rch[LCZ]=1}else G.lch=1;sfx('drop');burst(W/2,220,30,['#ffd84a','#fff2a0'],200,1,60);note('The bank chest is unlocked! It opens your bank from '+(RCNEED[LCZ]?'this camp':'the Lakeside')+'.',4)}else{sfx('coin');note('Handed in '+n+'.')}save()}
/* the keep chest: Sir Aldric's one-time task unlocks it (slay 5 Web Queens). KCQ: what the task needs */
const KCN=5,kcOK=()=>{const b=BOSSQ.find(q=>q.t==='webq');return G.lv.slay>=b.slay&&G.un>=4},kcWhy=()=>'Bounty '+BOSSQ.find(q=>q.t==='webq').slay+' and Webwood Hollow reached';
function shopKChest(){if(G.kch)return shopBank(1);const x=W/2-250,y=120;card(x,y,500,230);
 tx('A locked chest',W/2,y+34,'#ffd860',16,'center');tx('Unlock it once, and it opens your bank (coins and storage) right by the keep.',W/2,y+58,'#bbb',10,'center');
 const q=G.q&&G.q.kc?G.q:null;
 tx(q?'Your task: slay '+KCN+' Web Queens ('+q.k+' / '+KCN+')':'Sir Aldric holds the key. He will ask you to slay '+KCN+' Web Queens.',W/2,y+104,q?'#8f8':'#fff',12,'center');
 tx(kcOK()?'Ask him for the keep chest task.':'He gives that task at '+kcWhy()+'.',W/2,y+130,kcOK()?'#e8c020':'#f88',11,'center');
 tx('(The 5th dungeon\'s boss. A "Fight boss" rematch counts.)',W/2,y+156,'#999',10,'center')}
function shopLChest(){if(lcOpen({z:LCZ}))return shopBank(1);if(GLK[LCZ])return guChest(LCZ);const LCNEED=lcNeed(),Q=lcProg();const x=W/2-250,y=100;card(x,y,500,330);
 tx('A locked bank chest',W/2,y+30,'#ffd860',16,'center');tx('Unlock it once, and it opens your bank (coins and storage) right here.',W/2,y+52,'#bbb',10,'center');
 tx('Hand in, a few at a time if you like:',W/2,y+84,'#ddd',11,'center');
 LCNEED.forEach(([id,need],k)=>{const yy=y+100+k*56,got=Q[k]||0,bag=ugCount(id);slot(x+60,yy,44,id,()=>{});
  tx(need+' x '+iName(id).replace(/^Raw /,'raw '),x+120,yy+18,got>=need?'#8f8':'#fff',12);tx('Handed in: '+got+' / '+need+(got<need?'   (in your bag: '+bag+')':'   done'),x+120,yy+36,got>=need?'#8f8':'#bbb',10);
  inset(x+330,yy+12,120,10);ctx.fillStyle=got>=need?'#5ac85a':'#e8c020';ctx.fillRect(x+331,yy+13,118*Math.min(1,got/need),8)});
 btn(W/2-100,y+276,200,38,'Hand in',lcHand,'#3a6a30',!LCNEED.some(([id,need],k)=>(Q[k]||0)<need&&ugCount(id)>0))}
function shopGen(){
 const x=40,y=100;card(x,y,400,384);
 itemCard(x+20,y+20,360,'t:0');itemCard(x+20,y+86,360,'o:0');
 itemCard(x+20,y+152,360,'b:0');itemCard(x+20,y+218,360,'u:0');itemCard(x+20,y+284,360,'c:0');
 tx('Pip buys anything with a price: click Sell items.',x+200,y+364,'#e8c020',10,'center');
 itemCard(x+420,y+20,320,'F:tinder');tx('Click a log in your bag to light a fire',x+580,y+96,'#bbb',10,'center');tx('anywhere outdoors, then cook on it with E.',x+580,y+110,'#bbb',10,'center'); /* the fire starter (it2, 2026-12-22) */
}
/* the elven town (it2, 2026-12-10): Faelan's elven weapons, Sylwen's healing, and villagers who just chat */
const ELW={melee:12,ranged:12,magic:14};
function shopElf(){ST.forEach((s,ci)=>{const x=12+ci*262,i=ELW[s],it=ITEMS[s][i],y=120,id='w:'+s+':'+i,eq=G.eq[s]===i,have=owned(id),ok=G.lv[s]>=it[1];
  tx(SK[s].toUpperCase()+' (level '+G.lv[s]+')',x+127,104,COL[s],13,'center');card(x,y,255,110,eq);drawIcon(id,x+6,y+8,44);tx(it[0],x+58,y+26,'#fff',13);tx('+'+it[2]+' max hit · needs '+it[1],x+58,y+46,ok?'#9d9':'#f88',11);
  if(eq)tx('EQUIPPED',x+10,y+100,'#ff0',11);else if(have)tx('owned',x+10,y+100,'#8a8',11);
  btn(x+120,y+70,125,28,!invFree()?'Bag full':'Buy '+it[3].toLocaleString(),()=>buy(id),null,cash()<it[3]||!invFree())});
 tx('Elven weapons: light, sharp and very dear.',W/2,270,'#c8e0b0',12,'center')}
/* where a healer works: the elven town's treetops (Sylwen), Redmesa (Yasmin), Moonshadow Abbey (Sister Maren, and the altar). Comparisons only: the order 'eh' asks it on every computer */
const healAt=p=>p.zn===ELZ?elTnAt(p.x,p.y,60)===ELTN[0]:!p.zn&&(rmIn(WO[0][0]+p.x,WO[0][1]+p.y,40)||abIn(WO[0][0]+p.x,WO[0][1]+p.y,0)||dcIn(WO[0][0]+p.x,WO[0][1]+p.y,0));
function healMe(){if(!P||!healAt(P))return;const who=P.zn===ELZ?'Sylwen lays her hands':tab==='dwp'?'The first flame’s warmth falls':tab==='abp'?'The dawn’s light falls':tab==='ab1'?'Sister Maren lays warm hands':'Yasmin lays cool hands';if(ONLINE){order({k:'eh'});note(who+' on you. You feel whole again.',3);return}P.hp=P.max;P.pr=P.prMax;sfx('cast');note(who+' on you. You feel whole again.',3)}
function shopHeal(){const x=W/2-200,y=110;card(x,y,400,180);tx((tab==='rmh'?'Yasmin':tab==='ab1'?'Sister Maren':'Sylwen')+' mends any wound, free of charge.',W/2,y+34,'#e8f8e8',13,'center');
 tx('HP '+Math.ceil(P.hp)+' / '+P.max+'   ·   Prayer '+Math.floor(P.pr||0)+' / '+(P.prMax||0),W/2,y+70,'#bfe8c8',13,'center');
 btn(W/2-90,y+104,180,40,'Heal me',healMe,'#2a6a4a',P.hp>=P.max&&(P.pr||0)>=(P.prMax||0))}
function shopVil(){const n=NPCS.concat(LNPC).find(q=>q.id===tab);card(W/2-200,120,400,120);tx((n?n.n:'')+(n&&n.r?', '+n.r.toLowerCase():''),W/2,160,'#ffe8a8',14,'center');tx('Click Chat to talk.',W/2,196,'#ccc',12,'center')}
/* the other kinds of weapon (data/weapon-kinds.js): a row a kind, a column a metal */
let WTV=false,WTP='melee';
function shopWt(){ST.forEach((s,i)=>btn(12+i*64,58,61,24,SK[s],()=>{WTP=s},WTP===s?'#6a5a20':'#3a3a4a'));WKN.filter(K=>K.s===WTP).forEach((K,r)=>[0,1,2].forEach(t=>{const x=12+t*262,y=90+r*78,id=WTI[K.k+':'+t],i=+ip(id)[2],it=ITEMS[K.s][i],eq=G.eq[K.s]===i,ok=G.lv[K.s]>=it[1];card(x,y,255,73,eq);drawIcon(id,x+6,y+6,38);tx(it[0],x+50,y+19,'#fff',13);
  tx('+'+it[2]+' max hit · '+SK[K.s]+' '+it[1],x+50,y+36,ok?'#9d9':'#f88',10);if(eq)tx('EQUIPPED',x+10,y+62,'#ff0',11);else if(owned(id))tx('owned',x+10,y+62,'#8a8',11);
  btn(x+130,y+44,115,23,!invFree()?'Bag full':'Buy '+bPrice(id).toLocaleString(),()=>buy(id),null,cash()<bPrice(id)||!invFree());if(inR(x,y,255,42))tip=iTip(id)}))}
function shopW(){if(WTV)return shopWt();
 ST.forEach((s,ci)=>{
  const x=12+ci*262;
  tx(SK[s].toUpperCase()+' (level '+G.lv[s]+')',x+127,98,COL[s],13,'center');
  (T2V?[8,9]:[0,1,2,3]).forEach((i,row)=>{const it=ITEMS[s][i],y=108+row*90,id='w:'+s+':'+i,eq=G.eq[s]===i,have=owned(id),ok=G.lv[s]>=it[1];
   card(x,y,255,84,eq);drawIcon(id,x+6,y+6,40);
   tx(it[0],x+52,y+22,'#fff',13);
   tx('+'+it[2]+' max hit · needs '+it[1],x+52,y+40,ok?'#9d9':'#f88',11);
   if(eq)tx('EQUIPPED',x+10,y+72,'#ff0',11);else if(have)tx('owned',x+10,y+72,'#8a8',11);
   btn(x+130,y+52,115,26,!invFree()?'Bag full':it[3]?'Buy '+it[3].toLocaleString():'Take (free)',()=>buy(id),null,cash()<it[3]||!invFree());
  });
 });
 tx(T2V?'Master stock: unlocked with my big order.':'Axes are sold by Jack the lumberjack now: the quarry, south of the bank square.',W/2,480,'#bbb',11,'center');
}
function shopArm(){let rows=0;
 ST.forEach((s,ci)=>{
  const x=12+ci*262;
  tx(SK[s].toUpperCase()+' ARMOUR (lvl '+G.lv[s]+')',x+127,98,COL[s],12,'center');
  let row=0;ARMS.forEach((a,i)=>{if(a.s!==s||a.boss||a.ore||!!a.t2!==T2V)return;rows=Math.max(rows,row+1);
   const y=106+(row++)*122;
   card(x,y,255,116,full()===a);
   tx(a.n,x+8,y+16,'#fff',13);tx('needs '+a.req,x+247,y+16,G.lv[s]>=a.req?'#9d9':'#f88',10,'right');
   {const t=bonus(a,1);ctx.font='bold 10px "Courier New",monospace';const f=Math.max(7,Math.min(10,Math.floor(10*239/Math.max(1,ctx.measureText(t).width))));tx(t,x+8,y+31,'#9d9',f)} /* shrunk to fit the card */ /* the column already says the style */tx('Set: '+a.d,x+8,y+44,'#fa4',9);
   for(let j=0;j<3;j++){const py=y+52+j*21,id='a:'+i+':'+j,pr=iPrice(id),wn=G.wr[j]===i;
    tx(PN[i][j],x+8,py+14,wn?'#ff0':'#ddd',10);
    if(owned(id))tx(wn?'worn':'owned',x+150,py+14,wn?'#ff0':'#8a8',9,'right');
    btn(x+156,py,90,19,'Buy '+pr.toLocaleString(),()=>buy(id),null,cash()<pr||!invFree())}
  });
 });
 {const y=Math.max(H-72,106+rows*122+10);tx("Pieces give Hat 25% · Body 45% · Legs 30% of a set's bonus. Wear all 3 of one set for its special.",W/2,y,'#aaa',10,'center');if(SHON)SHM=Math.max(SHM,y+6)}
}
function shopSup(){
 /* her food is bread and the fish you can catch yourself */
 OLWS.forEach((id,i)=>{const x=12+(i%4)*196,y=92+Math.floor(i/4)*150;card(x,y,188,140);
  const c=bPrice(id),off=cash()<c||!invFree();
  drawIcon(id,x+8,y+10,40);tx(iName(id),x+54,y+28,'#fff',13);tx(String(iTip(id)[1]).replace(' prayer points',' prayer'),x+54,y+46,'#9d9',10);tx(c+' gp each',x+54,y+64,'#e8c020',11);
  tx('In your bag: '+G.inv.filter(v=>v===id).length,x+54,y+82,'#aaa',10);
  btn(x+8,y+98,84,30,'Buy 1',()=>buy(id,1),null,off);rcLast(()=>buyMenu(id));btn(x+96,y+98,84,30,'Buy 5',()=>buy(id,5),null,off);rcLast(()=>buyMenu(id));
 });
 tx('Food and potions each take an inventory slot. F eats the best-fitting food, E drinks a prayer potion. Right-click Buy to buy more.',W/2,H-72,'#aaa',10,'center');
}
let QK=null; /* the keep task on offer */
/* bounty reputation (it2, 2026-12-10): with Sir Aldric. 5 a task, 10 a boss, mini-boss or keep task (G.srep). It buys longer tasks
   (SREPL: +50% kills and pay, on or off: G.slong / G.slon), block slots (up to 4, G.sbs; G.sblk = the blocked monsters) and the dreadhunter helm */
const SREPL=100,SREPB=100,SREPH=400,SBMAX=4;
let qRep=false;
/* goblins and orcs out in the world count (it2): the goblin task takes any goblin, the orc task orcs and orc archers */
const slayOf=(q,t)=>q===t||(q==='goblin'&&!!(ANI[t]&&ANI[t].gob))||(q==='orc'&&t==='orca');
const qBt=t=>T[t]?!!(T[t].boss||T[t].mini):t==='orcw',qLv=t=>CL[t]||(ANI[t]&&ANI[t].cl)||1;
function qPool(){const pool=['goblin'];if(G.best>=2)pool.push('archer');if(G.best>=3)pool.push('wizard');if(G.un>=1)pool.push('zombie','bonearcher','necro');if(G.un>=2)pool.push('imp','golem','ember');for(let i=3;i<AREAS.length;i++)if(G.un>=i)for(const [t] of AREAS[i].pool)if(!pool.includes(t))pool.push(t);
 if(G.lv.slay>=15)pool.push('orc');return pool}
function qMini(){const mp=AREAS.map((a,i)=>i<=G.un&&(i>0||G.best>=5)&&QT[a.mini]?a.mini:null).filter(Boolean); /* it2: mini-bosses come up as short tasks only, a few at a time */
 if(G.lv.slay>=30)mp.push('orcw');return mp}
function genQ(){const bl=G.sblk||[],lm=G.slong&&G.slon?1.5:1;
 let pool=qPool().filter(t=>!bl.includes(t));if(!pool.length)pool=['goblin'];
 const mp=qMini().filter(t=>!bl.includes(t));
 QO=[0,1,2].map(i=>{const mt=i===0&&mp.length&&R(1,4)===1,t=mt?mp[R(0,mp.length-1)]:pool[R(0,pool.length-1)],d=QT[t],n=mt?R(3,8):Math.round([R(8,12),R(10,20),R(20,60)][i]*5*lm), /* it2: short about 50, standard 50-100, long 100-300 */m=[1,1.2,1.5][i];return{t,n,coins:Math.max(5,Math.round(n*d.c*m/CSLOW/5/(G.sd[t]?3:1))*5),xp:Math.round(n*d.x*m/SLOW)}});
 const bp=BOSSQ.filter(b=>G.lv.slay>=b.slay&&b.ok()&&!bl.includes(b.t));
 {const f=R(1,rlMax());QK={ri:R(RL0,RL0+4),f,coins:rlCo(f),xp:rlXP(f)}}
 if(bp.length){const t=bp[R(0,bp.length-1)].t,d=QT[t],n=R(1,3);QB={t,n,coins:Math.round(n*d.c/CSLOW/(G.sd[t]?3:1)),xp:Math.round(n*d.x*2.25/SLOW)}}else QB=null; /* it2: boss tasks give 1.5x the Bounty XP, then another +50% (2.25x, 2026-12-08) */
}
function claimTask(){const q=G.q;if(q.rl){const j=G.inv.findIndex(v=>v&&sBase(v)==='i:'+q.ri);if(j<0)return note('Sir Aldric: "Where is the '+LANT[q.ri][0].toLowerCase()+'? Bring it to me."',3.5);takeN(G.inv,j,1);note('Sir Aldric takes the '+LANT[q.ri][0].toLowerCase()+'. Well done!',3.5)}if(q.kc){G.kch=1;sfx('drop');note('Sir Aldric hands you the key: the keep chest is yours!',4)}G.bank+=q.coins;if(!q.kc&&!q.rl)G.sd[q.t]=1;G.xp.slay+=q.xp;const rp=q.rl||q.kc||qBt(q.t)?10:5;G.srep=(G.srep||0)+rp;G.q=null;QO=null;lvl('slay');splat(P.x,P.y-90,'+'+rp+' reputation','#b070d0');note('Task done! +'+rp+' bounty reputation with Sir Aldric ('+G.srep+').',3);save()}
/* abandoning a task costs reputation (it2, 2026-12-17): as much as finishing it gives (5, or 10 for a boss, mini-boss or keep task),
   and reputation can go down to SRMIN, no further: then he won't let you give up a task */
const SRMIN=-100,qCost=q=>q.rl||q.kc||qBt(q.t)?10:5,qCanAb=q=>(G.srep||0)-qCost(q)>=SRMIN;
function qAbandon(){const q=G.q;if(!q)return;const c=qCost(q);if(!qCanAb(q))return note('Sir Aldric: "You have given up on me too often. Finish this one first."',3.5);
 G.srep=(G.srep||0)-c;G.q=null;QO=null;splat(P.x,P.y-90,'-'+c+' reputation','#b070d0');note('Task abandoned: -'+c+' bounty reputation with Sir Aldric ('+G.srep+').',3);save()}
function qAbBtn(x,y,w,q){btn(x,y,w,30,'Abandon (-'+qCost(q)+' rep)',qAbandon,null,!qCanAb(q));if(inR(x,y,w,30))tip=['Abandon this task','Costs '+qCost(q)+' bounty reputation (you have '+(G.srep||0)+')','Reputation can drop to '+SRMIN+', no lower: then you must finish your task']}
/* a keep relic you found and then lost (dropped, sold...): Sir Aldric has another put in the keep's chests (it2, 2026-12-17) */
const relHas=id=>G.inv.some(v=>v&&sBase(v)===id)||G.stor.some(v=>v&&sBase(sid(v))===id)||G.claim.concat(grAll()).some(v=>v&&sBase(sid(v))===id)||(G.lbx||[]).some(v=>v&&sBase(sid(v))===id);
function relLost(){const q=G.q;if(!q||!q.rl||!q.k||relHas('i:'+q.ri))return;q.k=0;note('Sir Aldric: "Lost the '+LANT[q.ri][0].toLowerCase()+'? I have had another put in a chest on floor '+q.f+' of the old keep."',5);save()}
/* Sir Aldric's guide: what the dungeons are and how his tasks work, before his task list */
let qGuide=false;
function shopGuide(){const x=60,y=92,w=W-120;card(x,y,w,360);
 const L=[['THE DUNGEONS','#ffd860'],['Captain Garrick, up the north road through the gate behind me, sends you into a dungeon. Survive 10 waves of monsters, then beat the boss on wave 10.','#ddd'],
  ['Win to unlock the next dungeon. Once you clear one, Garrick can send you straight to its boss for rare drops.','#ddd'],
  ['Every monster has a style. Melee foes take extra damage from Magic, Ranged foes from Melee, Magic foes from Ranged. Switch with 1, 2, 3.','#ddd'],
  ['If you fall, you keep everything except the food you ate.','#ddd'],['',''],['MY BOUNTY TASKS','#ffd860'],
  ['I hand out tasks right here: pick one, kill that many of the monster in any dungeon, then come back to me for coins and Bounty XP.','#ddd'],
  ['Higher Bounty levels unlock boss tasks.','#ddd']];
 let ly=y+28;for(const [t,c] of L){if(!t){ly+=8;continue}if(c==='#ffd860'){tx(t,x+24,ly,c,13);ly+=22;continue}for(const l of wrap(t,96)){tx(l,x+24,ly,c,11);ly+=16}ly+=6}
 btn(W/2-90,y+310,180,34,'Show my tasks',()=>{qGuide=false},'#3a5a30')}
function shopRep(){const x=40,y=84,w=W-80,rp=G.srep||0;card(x,y,w,400);
 tx('BOUNTY REPUTATION: '+rp,W/2,y+26,'#b070d0',16,'center');tx('5 per task, 10 for a boss, mini-boss or keep task. Abandoning one takes as much back (down to '+SRMIN+').',W/2,y+46,'#bbb',10,'center');
 let ry=y+56,col=0;const cw=(w-32-16)/3,row=(n,d,lab,fn,off)=>{const cx=x+16+col++*(cw+8);inset(cx,ry,cw,84);tx(n,cx+cw/2,ry+17,'#fff',13,'center');wrap(d,30).forEach((l,i)=>tx(l,cx+cw/2,ry+33+i*12,'#aaa',10,'center'));btn(cx+cw/2-70,ry+52,140,26,lab,fn,null,off)};
 row('Longer tasks','Tasks ask for 50% more kills and pay 50% more',G.slong?(G.slon?'On: turn off':'Off: turn on'):'Buy: '+SREPL,()=>{if(G.slong)G.slon=G.slon?0:1;else{if(rp<SREPL)return;G.srep-=SREPL;G.slong=G.slon=1;sfx('coin')}QO=null;save()},!G.slong&&rp<SREPL);
 const hi=ARTS.findIndex(a=>a.n==='Dreadhunter helm'),hid='r:'+hi,hv=owned(hid);
 row('Dreadhunter helm','+25% damage against your task (worn as an artifact)',hv?'You have it':'Buy: '+SREPH,()=>{if(rp<SREPH||owned(hid))return;if(!invAdd(hid))return note('Your inventory is full!');G.srep-=SREPH;G.log[hid]=1;sfx('drop');note('Sir Aldric hands you a dreadhunter helm. Wear it from your inventory.',3.5);save()},hv||rp<SREPH);
 const bs=G.sbs||0;row('Block slots ('+bs+'/'+SBMAX+')','Each keeps one monster out of your tasks',bs>=SBMAX?'All '+SBMAX+' bought':'Buy: '+SREPB,()=>{if(rp<SREPB||bs>=SBMAX)return;G.srep-=SREPB;G.sbs=bs+1;sfx('coin');save()},bs>=SBMAX||rp<SREPB);
 ry+=92;const bl=G.sblk,L=[...new Set(qPool().concat(qMini(),BOSSQ.filter(b=>G.lv.slay>=b.slay&&b.ok()).map(b=>b.t),bl))];
 tx('Click a monster to block it ('+bl.length+'/'+bs+' used); click a blocked one (red) to let it back in.',W/2,ry+10,'#ddd',11,'center');
 L.forEach((k,i)=>{const cx=x+16+(i%6)*115,cy=ry+18+Math.floor(i/6)*23,b=bl.includes(k);btn(cx,cy,111,21,(b?'x ':'')+QT[k].p,()=>{if(b)G.sblk=bl.filter(v=>v!==k);else{if(bl.length>=bs)return note(bs?'All your block slots are in use.':'Buy a block slot first.',2.5);bl.push(k)}QO=null;save()},b?'#6a2020':null,!b&&bl.length>=bs)});
 btn(W/2-90,y+364,180,28,'Back to my tasks',()=>{qRep=false},'#3a5a30')}
const EARC=40,EARX=15; /* Sir Aldric pays this much, and this Bounty XP, per goblin ear */
function earsIn(){const n=takeId('F:gear',hasN('F:gear'));if(!n)return;G.purse=(G.purse||0)+n*EARC;G.xp.slay+=n*EARX;lvl('slay');sfx('coin');note('Sir Aldric takes '+n+' goblin ear'+(n>1?'s':'')+': +'+(n*EARC).toLocaleString()+' coins and +'+n*EARX+' Bounty XP.',3.5);save()}
function shopQuest(){
 if(!QO)genQ();relLost();
 if(qRep)return shopRep();
 btn(14,80,182,26,'Reputation: '+(G.srep||0),()=>{qRep=true},'#4a2a5a'); /* it2 (2026-12-10) */
 tx('Bounty level '+G.lv.slay+'  ('+Math.floor(G.xp.slay)+'/'+need(G.lv.slay,'slay')+' xp)',W/2,96,'#b070d0',13,'center');
 {const n=hasN('F:gear');if(n)btn(W-196,80,182,26,'Hand in '+n+' goblin ear'+(n>1?'s':''),earsIn)} /* it2: goblin ears for coins and Bounty XP */
 const q=G.q;
 if(q&&q.rl){const x=245,y=112,done=q.k>=1;card(x,y,310,200);
  tx('Current KEEP task',x+155,y+24,'#6ee0d0',14,'center');inset(x+20,y+38,44,44);drawIcon('i:'+q.ri,x+22,y+40,40);tx('Find the '+LANT[q.ri][0].toLowerCase(),x+190,y+56,'#fff',13,'center');tx('in a chest on floor '+q.f+' of the old keep',x+190,y+74,'#ddd',11,'center');
  tx(done?'Found! Hand it over.':'Not found yet',x+155,y+100,done?'#8f8':'#aaa',12,'center');
  tx('Reward: '+q.coins.toLocaleString()+' coins',x+155,y+120,'#e8c020',13,'center');tx('+'+q.xp.toLocaleString()+' Bounty XP',x+155,y+140,'#b070d0',13,'center');
  if(done){btn(x+10,y+156,140,30,'Claim reward',claimTask);qAbBtn(x+156,y+156,144,q)}else qAbBtn(x+80,y+156,150,q); /* it2: a keep task can be abandoned, found or not */
  tx('The old keep is in the Dark Oak Forest, north of the North woods.',W/2,y+226,'#aaa',10,'center');tx('Any chest on that floor might hold it, and the last one always does.',W/2,y+242,'#aaa',10,'center')}
 else if(q){
  const x=245,y=112,done=q.k>=q.n,bt=qBt(q.t);card(x,y,310,200);
  tx(bt?'Current BOSS task':'Current task',x+155,y+24,bt?'#f66':'#ff0',14,'center');tx('Slay '+q.n+' '+QT[q.t].p+' (lv '+qLv(q.t)+')',x+155,y+54,'#fff',16,'center');
  ctx.fillStyle='#111';ctx.fillRect(x+20,y+70,270,18);ctx.fillStyle='#b070d0';ctx.fillRect(x+20,y+70,270*Math.min(1,q.k/q.n),18);tx(q.k+'/'+q.n,x+155,y+84,'#fff',12,'center');
  tx(q.kc?'Reward: the keep chest':'Reward: '+q.coins.toLocaleString()+' coins',x+155,y+116,'#e8c020',13,'center');tx('+'+q.xp+' Bounty XP',x+155,y+136,'#b070d0',13,'center');
  if(done)btn(x+85,y+156,140,30,'Claim reward',claimTask);else qAbBtn(x+80,y+156,150,q);
  {const h=q.t==='orc'?'Orcs and orc archers live in the orc lands.':q.t==='orcw'?'The orc warlord roams the orc lands.':q.t==='goblin'?'Goblins: any dungeon, the woodlands or the goblin camp.':bt?(T[q.t].boss?'Tip: Captain Garrick can send you straight to the boss once you have beaten it.':'Tip: mini bosses show up on wave 5 of their dungeon.'):'';if(h&&!done)tx(h,W/2,y+232,'#aaa',10,'center')}
 }else{
  if(QK){const x=12+2*262,y=108,KC='#6ee0d0';card(x,y,255,168);ctx.strokeStyle=KC;ctx.lineWidth=2;ctx.strokeRect(x+5,y+5,245,158); /* teal, to tell it apart (it2) */
   tx('Keep task (floor '+QK.f+')',x+127,y+24,KC,13,'center');inset(x+12,y+36,36,36);drawIcon('i:'+QK.ri,x+14,y+38,32);
   tx('Find the',x+150,y+48,KC,12,'center');tx(LANT[QK.ri][0].toLowerCase(),x+150,y+64,KC,12,'center');
   tx('Reward: '+QK.coins.toLocaleString()+' coins',x+127,y+86,'#e8c020',12,'center');tx('+'+QK.xp.toLocaleString()+' Bounty XP',x+127,y+106,'#b070d0',12,'center');
   btn(x+65,y+124,125,30,'Accept',()=>{G.q={t:'relic',rl:1,ri:QK.ri,f:QK.f,n:1,k:0,coins:QK.coins,xp:QK.xp};QK=null;QO=null;save();note('Floor '+G.q.f+' of the old keep, in the Dark Oak Forest north of the North woods. Bring it to me.',6)});
   if(inR(x,y,255,120))tip=['Keep task','Find the '+LANT[QK.ri][0].toLowerCase()+' in a chest on floor '+QK.f+' of the old keep','(the Dark Oak Forest, north of the North woods)','Any chest on that floor might hold it; the last one always does','Higher floors pay more (floor 2 at Bounty 15, 3 at 30, 4 at 45, 5 at 60)']}
  QO.slice(0,QK?2:3).forEach((o,i)=>{const x=12+i*262,y=108;card(x,y,255,168);
   tx(['Short','Standard','Long'][i]+' task',x+127,y+24,'#ff0',13,'center');tx('Slay '+o.n+' '+QT[o.t].p,x+127,y+54,'#fff',14,'center');
   tx('Reward: '+o.coins.toLocaleString()+' coins'+(G.sd[o.t]?' (repeat)':' (first time)'),x+127,y+86,'#e8c020',12,'center');tx('+'+o.xp+' Bounty XP',x+127,y+106,'#b070d0',12,'center');
   btn(x+65,y+124,125,30,'Accept',()=>{G.q={t:o.t,n:o.n,k:0,coins:o.coins,xp:o.xp};QO=null;save()})});
  const y=288;card(12,y,776,158);
  tx('BOSS TASKS',212,y+24,'#f66',15,'center');
  if(QB){tx('Slay '+QB.n+' '+QT[QB.t].p,212,y+54,'#fff',15,'center');tx('Reward: '+QB.coins.toLocaleString()+' coins'+(G.sd[QB.t]?' (repeat)':' (first time)'),212,y+78,'#e8c020',12,'center');tx('While on it: better odds of its rare drop and pet',212,y+148,'#f8a',9,'center');tx('+'+QB.xp+' Bounty XP',212,y+96,'#b070d0',12,'center');
   btn(147,y+112,130,30,'Accept',()=>{G.q={t:QB.t,n:QB.n,k:0,coins:QB.coins,xp:QB.xp};QO=null;save()})}
  else{tx('None available yet.',212,y+60,'#aaa',12,'center');tx('Raise your Bounty level and',212,y+86,'#aaa',11,'center');tx('clear dungeons to unlock them.',212,y+102,'#aaa',11,'center')}
  ctx.fillStyle='#5a4630';ctx.fillRect(418,y+12,2,134);
  tx('UNLOCKS',604,y+24,'#ff0',12,'center');
  const BL=BOSSQ.filter(b=>!(G.lv.slay>=b.slay&&b.ok()));tx((BOSSQ.length-BL.length)+' of '+BOSSQ.length+' open',778,y+24,'#aaa',9,'right');
  if(!BL.length)tx('Every boss task is unlocked!',604,y+70,'#8f8',12,'center');
  BL.slice(0,5).forEach((b,i)=>{const ok=false,yy=y+48+i*21;
   tx('Bounty '+(b.slay<10?' ':'')+b.slay+': '+T[b.t].nm,432,yy,ok?'#8f8':G.lv.slay>=b.slay?'#fa4':'#888',11);
   tx(ok?'unlocked':G.lv.slay<b.slay?'locked':'needs: '+b.why,778,yy,ok?'#8f8':'#888',9,'right')});
 }
 if(!G.kch&&!q){const ok=kcOK();btn(W/2-170,452,340,24,ok?'Keep chest: slay '+KCN+' Web Queens':'Keep chest task (locked)',()=>{G.q={t:'webq',n:KCN,k:0,coins:0,xp:QT.webq.x*KCN,kc:1};QO=null;save();note('Slay '+KCN+' Web Queens, then come back to me for the keep chest.',3.5)},ok?'#6a4a20':null,!ok);
  if(inR(W/2-170,452,340,24))tip=['The keep chest task'].concat(ok?[]:['Needs: '+kcWhy()],['Slay '+KCN+' Web Queens (5th dungeon boss)','Reward: the chest by the keep opens your bank','+'+(QT.webq.x*KCN).toLocaleString()+' Bounty XP'])}
 tx('Kills in any run count. Bounty level boosts your damage against your task.',W/2,H-72+(!G.kch&&!q?14:0),'#aaa',10,'center');
}
function shopArt(dl){if(dl)T2V=false;
 tx('Wearing '+G.ae.length+'/2  -  bought artifacts go to your inventory. Click one there to wear it.',W/2,96,'#ff0',11,'center');
 let row=0;ARTS.forEach((a,i)=>{if(!!a.t2!==T2V||a.jw||a.sh||a.bd||a.hd||(a.dl||null)!==(dl||null))return;const j=row++,x=12+(j%3)*262,y=108+Math.floor(j/3)*178,id='r:'+i,wear=G.ae.includes(i);
  card(x,y,255,168,wear);drawIcon(id,x+8,y+8,40);
  wrap(a.n,24).forEach((l,k)=>tx(l,x+56,y+24+k*16,'#fff',12));
  tx(a.d,x+12,y+70,'#9d9',11);wrap('"'+a.q+'"',38).forEach((l,k)=>tx(l,x+12,y+92+k*14,'#aaa',10));
  tx(wear?'WEARING':owned(id)?'owned':'',x+12,y+148,wear?'#ff0':'#8a8',11);
  btn(x+120,y+128,125,30,!invFree()?'Bag full':'Buy '+a.cost.toLocaleString(),()=>buy(id),null,cash()<a.cost||!invFree());
 });
 if(dl){tx('Only here: '+SIDC[dl].n+' sells what Sid never gets.',W/2,470,'#bbb',11,'center');return}
 /* the prayer book: read at once, no bag space */
 {const x=12,y=460,w=480;card(x,y,w,40);ctx.fillStyle='#6a3a8a';ctx.fillRect(x+10,y+6,22,28);ctx.fillStyle='#e8c040';ctx.fillRect(x+20,y+10,3,20);ctx.fillRect(x+14,y+15,15,3);
  tx('Prayer book: +5 max prayer, forever',x+42,y+17,'#fff',12);tx('Read '+G.pp+'/4 · read at once, no bag space',x+42,y+32,'#aaa',10);
  btn(x+w-120,y+6,110,28,G.pp>=4?'Maxed':'Buy 300',()=>{spend(300);G.pp++;fixHp();save();note('Max prayer +5!')},null,G.pp>=4||cash()<300)}
}
/* Captain Garrick shows three dungeons at a time: AP is the page (starts on the newest one you've reached) */
let AP=-1;
/* it2: the dungeon your bounty task's monster lives in */
const taskIn=i=>{const q=G.q,a=AREAS[i];if(!q||q.rl||!a)return false;return a.pool.some(p=>p[0]===q.t)||a.mini===q.t||a.boss===q.t};
function shopArea(){
 if(WKPG)return drawWeek();
 const NPG=Math.ceil(AREAS.length/3);if(AP<0||AP>=NPG){const ti=AREAS.findIndex((a,i)=>taskIn(i)&&i<=G.un);AP=Math.min(NPG-1,Math.floor((ti>=0?ti:G.un)/3))}
 const best=Math.max(G.lv.melee,G.lv.ranged,G.lv.magic);
 tx('Your combat level: '+cmbLv(G)+'   ·   Dungeons '+(AP*3+1)+'-'+Math.min(AREAS.length,AP*3+3)+' of '+AREAS.length,W/2,95,'#ddd',12,'center');
 btn(12,80,70,22,'< Prev',()=>{AP--},null,AP<=0);btn(W-82,80,70,22,'Next >',()=>{AP++},null,AP>=NPG-1);
 {const ti=AREAS.findIndex((a,i)=>taskIn(i));if(ti>=0&&Math.floor(ti/3)!==AP)tx('TASK: '+AREAS[ti].n+(ti<AP*3?' <':' >'),ti<AP*3?88:W-88,96,'#5aff7a',10,ti<AP*3?'left':'right')}
 AREAS.forEach((a,i)=>{
  if(i<AP*3||i>=AP*3+3)return;const x=12+(i-AP*3)*262,y=104,lock=i>G.un;
  const tk=taskIn(i);card(x,y,255,360,tk,lock);if(tk){ctx.strokeStyle='#5aff7a';ctx.lineWidth=3;ctx.strokeRect(x+1.5,y+1.5,252,357);ctx.fillStyle='#1e6a2e';ctx.fillRect(x+195,y-8,56,18);ctx.strokeStyle='#5aff7a';ctx.lineWidth=1;ctx.strokeRect(x+195.5,y-7.5,55,17);tx('TASK',x+223,y+5,'#c8ffd0',12,'center')}
  tx(a.n,x+127,y+24,lock?'#888':'#ff0',16,'center');
  {const rc=recCmb(a.adv);tx('Recommended combat: '+rc+'+',x+127,y+44,cmbLv(G)>=rc?'#9d9':'#f88',11,'center')}
  tx('Enemies:',x+12,y+66,'#ddd',11);
  [...new Set(a.pool.map(p=>p[0]))].forEach((k,j)=>tx('- '+T[k].nm+' ('+T[k].s+(T[k].role?' '+ROLES[T[k].role][0].toLowerCase():'')+', lv '+CL[k]+')',x+12,y+82+j*15,'#bbb',10));
  tx('Mini boss (wave 5): '+T[a.mini].nm+', lv '+CL[a.mini],x+12,y+136,'#e8a040',10);
  tx('Boss: '+T[a.boss].nm+' ('+T[a.boss].s+', lv '+CL[a.boss]+')',x+12,y+152,'#f66',10);
  tx(G.clr[i]?'Clear bonus: already paid':'First clear bonus: '+Math.round(a.bonus*.3/CSLOW).toLocaleString(),x+12,y+168,G.clr[i]?'#aaa':'#e8c020',10);
  tx(lock?'Defeat the previous boss to unlock':G.clr[i]?'CLEARED':'Not yet cleared',x+127,y+190,lock?'#f88':G.clr[i]?'#8f8':'#aaa',11,'center');
  tx('Boss kills: '+G.kc[i]+'   ·   drop chance 1 in '+dryOf(i),x+127,y+208,'#ddd',10,'center');
  tx('Boss drops collected:',x+12,y+228,'#ffd84a',10);
  {const BD=BOSSDROP[a.boss],st=Math.min(60,Math.floor(226/BD.length)),z=Math.min(48,st-3); /* the Dragon's Lair has 7: smaller slots so they fit the card */
  BD.forEach((id,j)=>{const sx=x+12+j*st,sy=y+236+(48-z)/2,got=G.log[id];
   inset(sx,sy,z,z);ctx.strokeStyle=got?'#ffd84a':'#3e2e1c';ctx.lineWidth=1;ctx.strokeRect(sx+.5,sy+.5,z-1,z-1);
   ctx.globalAlpha=got?1:.18;drawIcon(id,sx+2,sy+2,z-4);ctx.globalAlpha=1;if(!got)tx('?',sx+z/2,sy+z/2+6,'#888',16,'center');
   if(inR(sx,sy,z,z))tip=got?iTip(id):id.startsWith('d:b')?['???','Slay the '+T[a.boss].nm+' to claim it.']:['???','Not found yet. '+T[a.boss].nm+' has a 1 in 20 chance','to drop one of these each kill.']})}
  gemDrops(a.boss,x+244,y+214);
  btn(x+8,y+316,G.clr[i]?66:115,32,lock?'Locked':'Enter',()=>goFight(i,'run'),null,lock);
  btn(x+(G.clr[i]?78:130),y+316,G.clr[i]?90:115,32,'Fight boss',()=>goFight(i,'boss'),'#6a2a2a',!G.clr[i]);
  if(G.clr[i]){const hc=(G.hcl||[])[i];btn(x+172,y+316,75,32,'   Hard',()=>goFight(i,'hard'),hc?'#7a5a10':'#3a1a4a');hardSkull(x+185,y+331,.95,hc?'#ffd860':'#e8dcf0');
   if(inR(x+172,y+316,75,32))tip=['Hard mode'+(hc?': cleared!':''),'For combat level '+hardRec(i)+' and up, bring your best','Much tougher monsters, mini-bosses on waves '+HARDW.join(', '),'Better coins, and rare drops twice as often',hc?'You had its first clear bonus':'First hard clear: '+HARDB(i).toLocaleString('en-US')+' coins']}
  if(!lock&&!G.clr[i])tx('Clear the dungeon to unlock boss fights',x+127,y+302,'#aaa',9,'center');
 });
 const bl=beaten().length;
 btn(12,H-54,140,38,bl?'Boss Mayhem':'Mayhem (locked)',()=>reset('mayhem'),'#6a2a4a',!bl);
 if(inR(12,H-54,140,38))tip=['Boss Mayhem','Fight the bosses you have beaten, one after another. They come faster the longer you last.','Tougher bosses score more. How long can you survive?'];
 btn(158,H-54,136,38,bl?'Chaos':'Chaos (locked)',()=>reset('chaos'),'#6a3a1a',!bl);
 if(inR(158,H-54,136,38))tip=['Chaos','Endless waves of monsters from every dungeon you have cleared: no bosses,','a mini-boss every 5th wave. Each wave is bigger and stronger. You keep your pouch.'];
 {const ok=!!(G.clr[0]||G.kc[0]),o=wkMine(),nw=ok&&!o.s;btn(508,H-54,120,38,'This week',()=>{WKPG=true},'#2a5a4a');if(nw){ctx.fillStyle='#ffd860';ctx.beginPath();ctx.arc(624,H-52,6,0,7);ctx.fill();tx('!',624,H-48,'#2a1808',10,'center')}
  if(inR(508,H-54,120,38))tip=['The weekly challenge','One special fight, the same for everyone, new every Monday.',o.s?'Your best this week: '+o.s.toLocaleString('en-US'):'You have not tried this week\'s yet.']}
 tx('Mayhem best: '+(G.mbest||0).toLocaleString()+'  ·  Chaos best: '+(G.cbest||0).toLocaleString(),W-14,H-66,'#f8a',12,'right');
 if(G.claim.length){tx('Unclaimed items: '+G.claim.length,W/2-70,H-66,'#ffd84a',12,'center');btn(W/2+30,H-82,110,24,'Collect',collectClaim,null,!invFree())}
}
const WALLS=[['Plain plaster','#c8b898',0],['Forest green','#4a7a52',300],['Royal blue','#46609a',300],['Crimson','#9a4646',300]];
const FLOORS=[['Oak boards','#8a6a42',0],['Slate tiles','#6a6e78',300],['Checker tiles','#c8c0b0',500],['Mossy stone','#5a7058',300]];
const FURN=[['Bed',400],['Bookshelf',500],['Fireplace',800],['Trophy stand',1000],['Fancy rug',350],['Potted plant',150],['Teleporter',5000],['Forge',15000],['Anvil',5000],['Gilded throne',0],['Crystal lamp',0],['Wardrobe',5000]];
const HOUSEP=100000; /* the house (it2, 2026-12-22, 3a: was 10,000) */
/* the house quest (it2, 2026-12-22, item 17 of the #suggestions list: "quest for house"). G.hq: 0 not asked, 1 the Goblin King has the deed
   (he drops it for sure while you're on this step: hqDrop in rollDrops), 2 bring HQMAT to mend the roof, 3 done: the house is for sale */
CRM.deed={n:'Cottage deed',p:0,d:'Stolen by goblins. Barnaby Deeds wants it back'};
const HQMAT=[['l:1',20],['B:iron',10]];
function hqDrop(q,e){if(e.t!=='gking'||!mine(q)||G.hq!==1||owned('F:deed'))return;if(!invAdd('F:deed'))G.claim.push('F:deed');G.log['F:deed']=1;splat(e.x,e.y-80,'The cottage deed!','#ffe8a0');note('The Goblin King drops a crumpled paper: the cottage deed! Take it back to Barnaby Deeds.',6);save()}
function hqCard(x,y){const q=G.hq|0,L=q===0?['The old cottage has stood empty for years.','Goblins ran off with its deed, and the','roof leaks. Sort that out and it can be','yours for '+HOUSEP.toLocaleString()+' coins.']:
  q===1?['The goblins took the deed to their king,','in Goblin Fields. Beat him and bring it back.','',owned('F:deed')?'You have the deed!':'Captain Garrick sends you there.']:
  ['The roof needs mending. Bring me:',...HQMAT.map(([id,n])=>{const m=iName(id).toLowerCase();return Math.min(hasN(id),n)+' / '+n+'  '+(m.endsWith('s')?m:m+'s')}),'','Then the cottage is yours to buy.'];
 L.forEach((l,i)=>tx(l,x+155,y+70+i*20,'#ddd',12,'center'));
 if(q===0)return btn(x+80,y+180,150,34,'Take the job',()=>{G.hq=1;save();sfx('click');note('Barnaby: find the deed in Goblin Fields. The Goblin King has it.',4)},'#3a5a30');
 if(q===1)return btn(x+80,y+180,150,34,'Hand over the deed',()=>{if(!owned('F:deed'))return;takeId('F:deed',1);G.hq=2;save();sfx('coin');note('Barnaby: splendid! Now, about that roof...',3)},'#3a5a30',hasN('F:deed')<1);
 const ok=HQMAT.every(([id,n])=>hasN(id)>=n);btn(x+80,y+180,150,34,'Hand them over',()=>{if(!HQMAT.every(([id,n])=>hasN(id)>=n))return;HQMAT.forEach(([id,n])=>takeId(id,n));G.hq=3;save();sfx('coin');note('Barnaby: good as new. The cottage is for sale whenever you are ready.',4)},'#3a5a30',!ok)}
/* the crafting room (it2, 2026-12-11): a second room through a doorway in the house's east wall, 250,000 at Barnaby's. It holds the 8 workshop benches
   (FURN 12-19, 40,000 each, they work like the town's), and the forge and anvil can move in (G.house.fr[i] = 1). HRM = the room you're in */
const CBN=['spin','loom','sew','fletch','jewel','potter','kiln','wood'],CRMC=250000,CBNC=40000; /* it2 (2026-12-22, 3a): were 50,000 and 10,000 */CBN.forEach(k=>FURN.push([WST[k].n,CBNC]));let HRM=0;
const fRoom=i=>i>=12?1:(i===7||i===8)&&G.house.cr&&G.house.fr&&G.house.fr[i]?1:0,fIn=i=>G.house.it[i]===1&&fRoom(i)===HRM; /* 9 and 10: only crafted (it2); 11: the wardrobe for skilling sets (it2, 2026-12-09) */
/* the house forge's looks (it2, 2026-12-06): [name, price, stone, dark, flame, glow] */
const FLOOK=[['Roman',0,'#b0603a','#7a3a22','#ff8a20','255,150,60'],['Dwarven',8000,'#7a7a84','#46464e','#ffb030','255,190,90'],['Blackiron',15000,'#3c3c44','#1c1c22','#ff4020','255,80,40'],['Dragonfire',30000,'#5a2a6a','#2a1030','#c060ff','190,90,255']];
function shopCraftRoom(){const h=G.house;
 if(!h.cr){const x=225,y=110;card(x,y,350,270);tx('Crafting Room',x+175,y+34,'#ff0',18,'center');
  ['A workshop built on to your house,','through a doorway in the east wall.','It holds all 9 crafting benches and','the 3 potion stations, sold here.','The forge and anvil can move in too.','','Price: '+CRMC.toLocaleString()+' coins'].forEach((l,i)=>tx(l,x+175,y+68+i*22,i===6?'#e8c020':'#ddd',13,'center'));
  btn(x+95,y+222,160,34,'Build the room',()=>{if(cash()<CRMC)return;spend(CRMC);h.cr=1;crFix();save();note('Your crafting room is built! Walk through the doorway in the east wall.',3.5)},'#3a5a30',cash()<CRMC);return}
 tx('Your crafting room is through the doorway in the east wall. Benches work just like the town\'s.',W/2,94,'#ddd',11,'center');
 tx('BENCHES',W/2,116,'#ff0',13,'center');
 CBN.forEach((k,j)=>{const i=12+j,v=h.it[i],x=40+(j%2)*370,y=124+(j>>1)*32,pr=FURN[i][1];
  btn(x,y,350,28,v===1?FURN[i][0]+' [placed] - store':v===2?FURN[i][0]+' - place':FURN[i][0]+' - '+pr.toLocaleString()+' gp',()=>{if(!v){spend(pr);h.it[i]=1}else h.it[i]=v===1?2:1;if(h.it[i]===1&&!fSpot(i)){h.it[i]=2;note('There is no room for that in your crafting room. Move things round in build mode.',3)}save()},v?null:'#3a5a30',!v&&cash()<pr)});
 tx('FORGE AND ANVIL',W/2,334,'#ff0',13,'center');
 [7,8].forEach((i,j)=>{const x=40+j*370,y=344;if(!h.it[i]){btn(x,y,350,34,'No '+FURN[i][0].toLowerCase()+' yet (buy one on the main page)',()=>{},null,true);return}
  btn(x,y,350,34,fRoom(i)?FURN[i][0]+': in the crafting room - move out':FURN[i][0]+': in the main room - move in',()=>{if(!fMoveTo(i,fRoom(i)?0:1)){h.it[i]=2;note('No room there: it is stored. Place it in build mode.',3)}else note('Your '+FURN[i][0].toLowerCase()+' is now in the '+(fRoom(i)?'crafting':'main')+' room.',2.5);save()})});
}
/* the forge or anvil to the other room: its own spot there (below the benches), or the first free one */
function fMoveTo(i,rm){const h=G.house;h.fr[i]=rm;if(h.it[i]!==1)return true;fSet(i,rm?[i===7?110:250,i===7?452:494,0]:[FBOX[i][0],FBOX[i][1],0]);return fSpot(i)}
/* after building the crafting room: anything standing in the new doorway moves */
function crFix(){const h=G.house,r0=HRM;HRM=0;for(let i=0;i<FURN.length;i++)if(h.it[i]===1&&!fFree(i)&&!fSpot(i))h.it[i]=2;if(!chFree())delete h.cp;if(!phFree())delete h.pp;HRM=r0}
/* the next size of storage chest: at Barnaby's, and at the bank (it2, 2026-12-21: "upgrade your personal chest at the bank as well") */
function chestBtn(x,y,w,h){const c=G.house.chest,q=CHEST[c];if(!q)return;
 btn(x,y,w,h,(c?'Upgrade to ':'Build a ')+q.n+' ('+q.cap+' slots) - '+q.c.toLocaleString()+' gp',()=>{if(!G.house.own||G.house.chest!==c||cash()<q.c)return;spend(q.c);G.house.chest=c+1;save();sfx('coin');note(q.n+' built! Find it in your house.')},'#3a5a30',cash()<q.c)}
function shopLand(){
 const h=G.house;
 if(!h.own){
  const x=245,y=120;card(x,y,310,230);
  tx('Cosy Cottage',x+155,y+34,'#ff0',18,'center');
  if((G.hq|0)<3)return hqCard(x,y);
  ['Your own private house.','Walk around, decorate it, and','build storage for your gear.','','Price: '+HOUSEP.toLocaleString()+' coins'].forEach((l,i)=>tx(l,x+155,y+70+i*22,i===4?'#e8c020':'#ddd',13,'center'));
  btn(x+85,y+180,140,34,'Buy house',()=>{spend(HOUSEP);h.own=1;save()},null,cash()<HOUSEP);
  return;
 }
 tx('Pick a style. Enter your house through the door by my sign.',W/2,94,'#ddd',11,'center');
 [['WALLS',WALLS,h.wo,'wall',12],['FLOORS',FLOORS,h.fo,'floor',274]].forEach(([t,L,O,k,x])=>{
  tx(t,x+127,116,'#ff0',13,'center');
  L.forEach((w,i)=>{const on=h[k]===i,y=126+i*42;ctx.fillStyle=w[1];ctx.fillRect(x,y,30,34);
   btn(x+36,y,219,34,w[0]+(on?' [in use]':O[i]?' [use]':' - '+w[2]+' gp'),()=>{if(!O[i]){spend(w[2]);O[i]=1}h[k]=i;save()},null,!O[i]&&cash()<w[2])});
 });
 tx('FURNITURE',536+127,116,'#ff0',13,'center');
 FURN.forEach((f,i)=>{if(i>=12)return;const y=124+i*31,v=h.it[i];if(!v&&!f[1]){btn(536,y,255,28,f[0]+' - craft it',()=>note('Craft it at Aurelia\'s workshop, east of the forge.',3),'#4a3a5a');return}btn(536,y,255,28,v===1?f[0]+' [placed] - store':v===2?f[0]+' - place':f[0]+' - '+f[1]+' gp',()=>{if(!v){spend(f[1]);h.it[i]=1}else h.it[i]=v===1?2:1;if(h.it[i]===1&&!fSpot(i)){h.it[i]=2;note('There is no room for that in your house. Move things round in build mode.',3)}save()},null,!v&&cash()<f[1])});
 const c=h.chest;
 tx('STORAGE',270,312,'#ff0',13,'center');
 if(c<3)chestBtn(12,322,517,36);
 else tx('Treasure vault built (80 slots). Fully upgraded!',270,346,'#8f8',12,'center');
 tx(c?'You have a '+CHEST[c-1].n+' ('+CHEST[c-1].cap+' slots) by the back wall of your house.':'Keep spare weapons, armour and supplies safe at home.',270,378,'#aaa',10,'center');
 /* the house forge's look (it2) */
 tx('FORGE LOOK',270,402,'#ff0',13,'center');
 FLOOK.forEach((L,i)=>{const on=(h.fl|0)===i,own=h.flo[i],x=12+i*130;ctx.fillStyle=L[2];ctx.fillRect(x,412,12,34);ctx.fillStyle=L[4];ctx.fillRect(x+3,436,6,8);
  btn(x+14,412,112,34,L[0]+(on?' [in use]':own?' [use]':' '+(L[1]/1000)+'k'),()=>{if(!own){spend(L[1]);h.flo[i]=1}h.fl=i;save();note('Your forge is now '+L[0]+'.',2)},on?'#6a5028':null,!own&&cash()<L[1])});
 tx(h.it[7]?'Your forge and anvil work just like Marcus\'s, south of the quarry.':'Build a forge (under Furniture) to smelt at home. An anvil too, to smith.',270,464,'#aaa',10,'center');
}
/* character customisation. LK is the look being edited, applied only when saved */
/* colour swatches (Madame Fenwick): small bevelled tiles, the chosen one ringed in gold */
function swatches(x,y,L,key,st=28){L.forEach((c,i)=>{const sx=x+i*st,sy=y+3,on=LK[key]===i,hv=inR(sx-1,sy-1,26,26);
 ctx.fillStyle='#120a04';ctx.fillRect(sx-1,sy-1,26,26);ctx.fillStyle=c;ctx.fillRect(sx+1,sy+1,22,22);
 ctx.fillStyle='rgba(255,255,255,.24)';ctx.fillRect(sx+1,sy+1,22,2);ctx.fillRect(sx+1,sy+1,2,22);ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(sx+1,sy+21,22,2);ctx.fillRect(sx+21,sy+1,2,22);
 if(on||hv){ctx.strokeStyle=on?'#ffd860':'rgba(255,242,192,.7)';ctx.lineWidth=on?2:1;ctx.strokeRect(sx-2,sy-2,28,28)}
 if(on){ctx.fillStyle='#ffd860';ctx.beginPath();ctx.moveTo(sx+8,sy+29);ctx.lineTo(sx+16,sy+29);ctx.lineTo(sx+12,sy+25);ctx.closePath();ctx.fill()}
 BT.push({x:sx-1,y:sy-1,w:26,h:26,fn:()=>{LK[key]=i}})})}
function picker(x,y,label,step){btn(x,y,30,30,'<',()=>step(-1));tx(label,x+110,y+20,'#fff',13,'center');btn(x+190,y,30,30,'>',()=>step(1))}
function randLook(){LK.sex=R(0,1);LK.skin=R(0,SKIN.length-1);LK.hair=R(0,HAIR.length-1);LK.hc=R(0,HCOL.length-1);LK.shirt=R(0,OCOL.length-1);LK.legs=R(0,OCOL.length-1);LK.body=R(0,BODY.length-1)}
function shopCapes(){tx('Capes, darling! Wear one in your Gear tab. Purely for looks.',W/2,100,'#ddd',11,'center');
 CAPEC.forEach((c,i)=>{const id='d:c:'+i;itemCard(30+(i%2)*380,116+(i>>1)*66,360,id)});
 tx('Reach level '+MAXLV+' in a skill and its master sells you a mastery cape, with a teleport.',W/2,390,'#e8c020',10,'center')}
/* Madame Fenwick's preview (it2, 2026-12-09: fit the 3D style): your own 3D figure, built just as in the world (heroSpec + hum3),
   standing on a round rug that turns slowly. < > turn it by an eighth and hold it there a moment. Drawing only: nothing here
   touches the save or the fight. The figure is drawn from a slightly lower camera than the world's, so the face shows */
const FEN={a:-.45,tg:-.45,t:0,hold:0,k:'',F:null,pk:'',pic:null},FENP=.42,FENL=(()=>{const l=[-.45,.5,.75],m=Math.hypot(...l);return l.map(v=>v/m)})();
function fenTurn(d){FEN.tg+=d*Math.PI/4;FEN.hold=performance.now()+2500}
function fenStage(x,y,w,h,wr,ac){ /* wr: armour to show (Madame Fenwick's dyes); none for the makeover. ac: the number of a costume to try on, over your saved look (ui/costume-shop.js) */const now=performance.now(),dt=FEN.t?Math.min(.1,Math.max(0,(now-FEN.t)/1000)):0;FEN.t=now;
 if(now>FEN.hold)FEN.tg+=dt*.5;FEN.a+=(FEN.tg-FEN.a)*Math.min(1,dt*8);
 if(Math.abs(FEN.a)>Math.PI*8){const o=Math.round(FEN.a/(Math.PI*2))*Math.PI*2;FEN.a-=o;FEN.tg-=o}
 const cx=x+w/2,cy=y+h-42,sp=Math.sin(FENP),a=FEN.a;
 inset(x,y,w,h,'#140a0c');ctx.save();ctx.beginPath();ctx.rect(x+2,y+2,w-3,h-3);ctx.clip();
 /* the backdrop: plum drapes in soft folds, a plank floor, a warm spotlight from above */
 let g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#3a1834');g.addColorStop(.66,'#1e0e1a');g.addColorStop(1,'#120a08');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
 const fw=w/7;for(let i=0;i<7;i++){const fx=x+i*fw;g=ctx.createLinearGradient(fx,0,fx+fw,0);g.addColorStop(0,'rgba(0,0,0,.32)');g.addColorStop(.5,'rgba(255,190,230,.07)');g.addColorStop(1,'rgba(0,0,0,.32)');ctx.fillStyle=g;ctx.fillRect(fx,y,fw,h*.7)}
 const fy=y+h*.7;g=ctx.createLinearGradient(0,fy,0,y+h);g.addColorStop(0,'#2e1c10');g.addColorStop(1,'#1a0f08');ctx.fillStyle=g;ctx.fillRect(x,fy,w,y+h-fy);
 ctx.fillStyle='rgba(0,0,0,.3)';for(let i=1;i<5;i++)ctx.fillRect(x,fy+i*i*4,w,1);ctx.fillStyle='rgba(216,176,96,.35)';ctx.fillRect(x,fy,w,1);
 g=ctx.createRadialGradient(cx,y+h*.42,8,cx,y+h*.42,h*.62);g.addColorStop(0,'rgba(255,226,170,.22)');g.addColorStop(1,'rgba(255,226,170,0)');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
 /* a valance across the top: scallops with a gold trim */
 ctx.fillStyle='#5a1e4a';ctx.fillRect(x,y,w,9);for(let i=0;i<9;i++){ctx.beginPath();ctx.arc(x+(i+.5)*w/9,y+9,w/18,0,Math.PI);ctx.fill()}
 ctx.strokeStyle='#d8b060';ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<9;i++)ctx.arc(x+(i+.5)*w/9,y+9,w/18,0,Math.PI);ctx.stroke();
 /* the turntable: a wooden disc with a rug on top, its pattern turning with you */
 const R=88,ry=R*sp;ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(cx,cy+14,R+8,ry+6,0,0,7);ctx.fill();
 g=ctx.createLinearGradient(cx-R,0,cx+R,0);g.addColorStop(0,'#2a180c');g.addColorStop(.45,'#6a4428');g.addColorStop(1,'#2a180c');ctx.fillStyle=g;
 ctx.beginPath();ctx.ellipse(cx,cy+10,R,ry,0,0,Math.PI);ctx.lineTo(cx-R,cy);ctx.ellipse(cx,cy,R,ry,0,Math.PI,0,true);ctx.closePath();ctx.fill();
 ctx.fillStyle='#5a3a20';ctx.beginPath();ctx.ellipse(cx,cy,R,ry,0,0,7);ctx.fill();ctx.strokeStyle='#a8843c';ctx.lineWidth=1.5;ctx.stroke();
 const ring=(r,c,st)=>{ctx.beginPath();ctx.ellipse(cx,cy,r,r*sp,0,0,7);if(st){ctx.strokeStyle=c;ctx.lineWidth=st;ctx.stroke()}else{ctx.fillStyle=c;ctx.fill()}};
 ring(R-9,'#6e1a2a');ring(R-13,'#d8b060',1.5);ring(R-27,'#8a2a3a');ring(R-27,'#d8b060',1);ring(22,'#5a1424');ring(22,'#d8b060',1.5);
 const at=(r,t)=>[cx+Math.cos(t-a)*r,cy+Math.sin(t-a)*r*sp];
 for(let i=0;i<40;i++){const [px,py]=at(R-9,i*Math.PI/20);ctx.fillStyle='#efe2c0';ctx.fillRect(px-1,py-.5,2,1.5)}
 ctx.fillStyle='#e8c060';for(let i=0;i<12;i++){const [px,py]=at(R-20,i*Math.PI/6);ctx.beginPath();ctx.moveTo(px,py-2.4);ctx.lineTo(px+3,py);ctx.lineTo(px,py+2.4);ctx.lineTo(px-3,py);ctx.closePath();ctx.fill()}
 for(let i=0;i<6;i++){const [px,py]=at(38,i*Math.PI/3+Math.PI/6);ctx.fillStyle='#c8506a';ctx.beginPath();ctx.ellipse(px,py,4,4*sp,0,0,7);ctx.fill()}
 ctx.fillStyle='rgba(0,0,0,.38)';ctx.beginPath();ctx.ellipse(cx,cy,26,26*sp,0,0,7);ctx.fill();
 /* the figure: your look with no armour and no weapon, made once per look and drawn again each time it turns a step */
 const L=ac!=null?G.look:LK,S=ac!=null?csSpec(L,ac):heroSpec(L,wr||[-1,-1,-1],'none',-1);S.wp=null;
 const mk=JSON.stringify([L.sex,L.skin,L.hair,L.hc,L.shirt,L.legs,L.body|0,L.cp||0,wr||0,L.ad||0,L.at||0,ac==null?-1:ac]);
 if(FEN.k!==mk){FEN.k=mk;FEN.F=hum3(S,pose3(8));if(ac!=null)csZ(FEN.F);FEN.pk=''}
 const N=96,st=((Math.round(a/(Math.PI*2)*N)%N)+N)%N,K=5.8*SCL,pk=st+'|'+K;
 if(FEN.pk!==pk){const c0=CP3,s0=SP3,l0=LT3.slice();CP3=Math.cos(FENP);SP3=sp;FENL.forEach((v,i)=>LT3[i]=v); /* her spotlight shines from the front, so your face is lit */
  try{FEN.pic=pic3(FEN.F,st*Math.PI*2/N,K,((L.body|0)===3?3:2)*SCL,false)}finally{CP3=c0;SP3=s0;l0.forEach((v,i)=>LT3[i]=v)}FEN.pk=pk}
 const p=FEN.pic;if(ac!=null)csFx(ac,cx,cy,4.4,true);if(ac!=null)csHalo(p,CSH[ac].su?2:1,cx-p.ax/SCL,cy-p.ay/SCL,SCL,4.4);if(p&&p.cv)ctx.drawImage(p.cv,cx-p.ax/SCL,cy-p.ay/SCL,p.w/SCL,p.h/SCL);if(ac!=null)csFx(ac,cx,cy,4.4,false);
 ctx.restore()}
function shopStyle(){
 if(!LK)LK=Object.assign({},G.look);
 /* left: the preview */
 card(16,88,268,400);
 inset(30,100,240,26,'#1a120a');tx(LK.name||'(no name)',150,118,'#ffd860',14,'center');
 fenStage(30,132,240,300);
 btn(30,442,44,30,'<',()=>fenTurn(-1));btn(226,442,44,30,'>',()=>fenTurn(1));
 tx('turn  ·  armour hidden',150,461,'#a89878',10,'center');
 /* right: the choices, in three groups, then the name */
 card(296,88,488,400);
 const X=312,C=420;let y=100;
 const row=l=>tx(l,X,y+20,'#ff0',12),div=()=>{ctx.fillStyle='rgba(168,132,60,.4)';ctx.fillRect(X,y+2,456,1);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(X,y+3,456,1);y+=12};
 row('Style');picker(C,y,BODY[LK.body|0],d=>{LK.body=((LK.body|0)+d+BODY.length)%BODY.length});y+=34;
 row('Body type');picker(C,y,['Male','Female'][LK.sex],()=>{LK.sex=1-LK.sex});y+=34;
 row('Skin');swatches(C,y,SKINA,'skin',26);y+=34;div();
 row('Hair style');picker(C,y,HAIR[LK.hair],d=>{LK.hair=(LK.hair+d+HAIR.length)%HAIR.length});y+=34;
 row('Hair colour');swatches(C,y,HCOL,'hc');y+=34;div();
 row('Shirt colour');swatches(C,y,OCOL,'shirt');y+=34;
 row('Trousers');swatches(C,y,OCOL,'legs');y+=34;div();
 row('Name');
 ctx.fillStyle=nameEdit?'#1a140c':'#2a1f14';ctx.fillRect(C,y,220,30);ctx.strokeStyle=nameEdit?'#ff0':'#8a6a3a';ctx.lineWidth=2;ctx.strokeRect(C,y,220,30);
 tx(LK.name+(nameEdit&&Math.floor(Date.now()/400)%2?'_':''),C+10,y+20,'#fff',13);
 if(!nameEdit)tx('click to type',C+210,y+20,'#777',9,'right');
 BT.push({x:C,y,w:220,h:30,fn:()=>{nameEdit=true}});
 btn(C+230,y,120,30,'Randomise',randLook);y+=44;
 const free=!G.styled;
 if(MAKING){btn(C,y,220,36,'Create character',createChar,'#3a6a30');btn(C+230,y,120,36,'Undo',()=>{LK=Object.assign({},LOOK0)});return}
 btn(C,y,220,36,free?'Save look (FREE)':'Save look ('+FEE.toLocaleString()+' gp)',()=>{if(!free)spend(FEE);LK.name=(LK.name||'').trim()||'Adventurer';G.look=Object.assign({},LK);G.styled=(G.styled||0)+1;save();note('Looking fabulous, '+G.look.name+'!')},'#3a6a30',!free&&cash()<FEE);
 btn(C+230,y,120,36,'Undo',()=>{LK=Object.assign({},G.look)});
 tx(free?'Your first makeover is free!':'Makeovers cost '+FEE.toLocaleString()+' coins. Leaving without saving is free.',540,y+54,free?'#8f8':'#aaa',10,'center');
}

