/* ---- the market (it2, 2026-12-18): sell to other players. In an online world you put up to MKMAX things from your bag on
   the market at your own price, and anyone in the same world can buy them: at the auction house by the bank (Ambrose Quill,
   npcs/auctioneer.js, id au) or at the market board in the town square (id mk). Both open shopMarket.
   The seller has to stay in the world: their listings go when they leave, and what they listed comes back to their bag.
   A server that keeps the market itself (it2's own, 2026-12-21) uses server-market.js instead: same screens, other listings.
   MKT = the listings {l: number, s: the seller's slot, id: the item, p: the price}. They are part of the online world, made
   only by the orders ml (list), mu (take back) and mb (buy), so every computer has the same list; saveWorld / loadWorld
   carry it to a newcomer. Never while PRED (the run-ahead).
   G.mk = what this save has on the market, [{l, id, w: the match (MSID)}]: out of the bag, waiting. mkSync gives back
   anything whose listing is gone (the seller left, reloaded, or is playing solo). Coins and items only change hands when
   the turn's rewards count (RWD), so a reload never pays or trades twice. The auctioneer keeps MKFEE of every sale.
   Saves live on each player's computer, so the market trusts the seller's item, like trading does (it2 OK'd that). ---- */
const MKMAX=4,MWMAX=2,MKFEE=.05,MKPMAX=1e8,MKK=['ml','mu','mb'];
let MKT=[],MKN=0; /* the listings; the last listing number */
let MKV=0,MKSEL=-1,MKID=null,MKP=0,mkEdit=false,MKPG=0;const MKB=new Set(); /* this screen only: buy / sell view, the picked bag slot, the price, typing it, the page, listings we've asked to buy or take back */
const mkMine=s=>MKT.filter(e=>e.s===s);
const mkName=id=>{try{return iName(id)}catch(e){return String(id)}};
const mkTab=()=>tab==='au'||tab==='mk';
function mkGone(slot){fesGone(slot);MKT=MKT.filter(e=>e.s!==slot)} /* a seller left (or a new player took the slot): their listings go */
function mkClean(a){if(!Array.isArray(a)||a.length>16*MKMAX)return null;const out=[];
 for(const e of a){if(!e||typeof e!=='object'||!isI(e.l,1,1e9)||!isI(e.s,0,15)||!isI(e.p,1,MKPMAX)||!okTrade(e.id))return null;out.push({l:e.l,s:e.s,id:e.id,p:e.p})}
 return out}
function mkOrder(slot,o){const me=slot===ME;
 if(o.k==='ml'){if(!isI(o.p,1,MKPMAX)||!isI(o.i,0,INV-1)||!okTrade(o.id)||mkMine(slot).length>=MKMAX)return;
  const l=++MKN;MKT.push({l,s:slot,id:o.id,p:o.p});if(me&&RWD)mkTake(o.i,o.id,l);return}
 const e=MKT.find(q=>q.l===o.l);
 if(!e){if(me&&o.k==='mb'&&RWD&&!quiet)note('Too late: someone else bought it.',2.5);return}
 if(o.k==='mu'){if(e.s!==slot)return;MKT=MKT.filter(q=>q!==e);if(me&&RWD)mkBack(e.l,true);return}
 if(o.k==='mb'){if(e.s===slot||o.p!==e.p||o.id!==e.id)return;MKT=MKT.filter(q=>q!==e);
  if(me&&RWD){spend(Math.min(e.p,cash()));if(!invAdd(e.id))G.claim.push(e.id);save();if(!quiet){note('You bought '+mkName(e.id)+' for '+e.p.toLocaleString()+' coins.',3);sfx('coin')}}
  if(e.s===ME&&RWD)mkSold(e,slot)}}
/* our own listing came round: the item leaves the bag and waits in G.mk. If it has left the bag already, the listing comes down */
function mkTake(i,id,l){const j=G.inv[i]===id?i:G.inv.indexOf(id);if(j<0){order({k:'mu',l});return}
 G.inv[j]=null;G.mk.push({l,id,w:MSID});save()}
function mkBack(l,say){const k=G.mk.findIndex(m=>m.l===l&&m.w===MSID);if(k<0)return;const m=G.mk.splice(k,1)[0];
 if(!invAdd(m.id)){G.claim.push(m.id);if(!quiet)note('Your bag is full: Captain Garrick holds '+mkName(m.id)+' for you.',3.5)}else if(say&&!quiet)note(mkName(m.id)+' is back in your bag.',2.5);save()}
function mkSold(e,b){const k=G.mk.findIndex(m=>m.l===e.l&&m.w===MSID);
 if(k>=0)G.mk.splice(k,1);else{const j=G.inv.indexOf(e.id);if(j<0)return;G.inv[j]=null} /* never paid for something we no longer had */
 const c=Math.floor(e.p*(1-MKFEE));G.bank+=c;save();if(!quiet){note((PL[b]?pn(PL[b]):'Someone')+' bought your '+mkName(e.id)+': '+c.toLocaleString()+' coins went to your bank.',4);sfx('coin')}}
/* every frame: anything we listed whose listing is gone comes back (solo, a new world, a reload into a new slot). Not while catching up */
function mkSync(){if(!G||state==='title'||state==='lobby'||state==='make')return;smSync();if(!Array.isArray(G.mk)||!G.mk.length)return;
 if(ONLINE&&(!ROOM||CATCH||NQ.length>2||!PL[ME]||PL[ME].left||PRED))return;
 const keep=m=>ONLINE&&m.w===MSID&&MKT.some(e=>e.l===m.l&&e.s===ME&&e.id===m.id),back=G.mk.filter(m=>!keep(m));if(!back.length)return;
 G.mk=G.mk.filter(keep);let held=0;for(const m of back)if(!invAdd(m.id)){G.claim.push(m.id);held++}save();
 note((back.length>1?'Your '+back.length+' unsold market things are':mkName(back[0].id)+' (unsold on the market) is')+' back'+(held?': Captain Garrick holds what didn\'t fit in your bag.':' in your bag.'),4)}
const mkSug=id=>{try{return Math.max(1,Math.round(bPrice(id))||1)}catch(e){return 100}};
function mkPick(i){const id=G.inv[i];if(!id)return;if(!okTrade(id))return note(noTrade(id)?'That can\'t be traded.':'That can\'t go on the market.',2.5);MKSEL=i;MKID=id;MKP=mkSug(id);mkEdit=false;sfx('click')}
function mkList(){const id=G.inv[MKSEL];if(MKSEL<0||!id||id!==MKID){MKSEL=-1;return note('Pick something from your bag first.',2)}
 if(mkOurs().length>=MKMAX)return note('You can have '+MKMAX+' things on the market at once.',2.5);if(!isI(MKP,1,MKPMAX))return note('Set a price first.',2);
 if(smOn()){if(!smList(MKSEL,id,MKP))return}else order({k:'ml',i:MKSEL,id,p:MKP});note(mkName(id)+' is on the market for '+MKP.toLocaleString()+' coins.',3);MKSEL=-1;MKID=null;mkEdit=false;sfx('coin')}
function mkBuy(e){if(MKB.has(e.l))return;if(cash()<e.p)return note('Not enough coins.',2.5);if(!invFree())return note('Your inventory is full!',2.5);if(smOn())return smBuy(e);MKB.add(e.l);order({k:'mb',l:e.l,id:e.id,p:e.p});sfx('click')}
function mkUnlist(e){if(MKB.has(e.l)||e.wait)return;if(smOn())return smUnlist(e);MKB.add(e.l);order({k:'mu',l:e.l});sfx('click')}
/* what's for sale, and what of it is ours: from the server where it keeps the market */
const mkAll=()=>smOn()?smL():MKT,mkOurs=()=>smOn()?smMine():mkMine(ME);
/* the screen: Buy (everything for sale in this world) and Sell (your bag, a price, your listings) */
function shopMarket(){
 if(!ONLINE){card(W/2-260,130,520,150);['The market works in online worlds.','Play Online and everyone in your world can buy what you put up here,','or at the market board in the town square, and you can buy theirs.'].forEach((l,i)=>tx(l,W/2,170+i*24,i?'#ddd':'#ffe8a8',i?12:15,'center'));return}
 if(smOn()&&SM.hi!==2){card(W/2-260,150,520,70);tx(SM.off||'Asking the auction house what is for sale...',W/2,190,'#ffe8a8',13,'center');return}
 const all=mkAll(),wants=smOn()?smW():[];for(const l of MKB)if(!all.some(e=>e.l===l)&&!wants.some(e=>e.l===l))MKB.delete(l);
 const mine=mkOurs();
 btn(W/2-222,84,140,26,'Buy ('+all.filter(e=>e.s!==ME).length+')',()=>{MKV=0;mkEdit=false},MKV===0?'#3a5a30':null);
 btn(W/2-74,84,140,26,'Sell ('+mine.length+'/'+MKMAX+')',()=>{MKV=1},MKV===1?'#3a5a30':null);
 btn(W/2+74,84,148,26,'Buy orders ('+wants.length+')',()=>{MKV=2;mkEdit=false},MKV===2?'#3a5a30':null);
 if(MKV===0)mkBuyView();else if(MKV===2)mwView();else mkSellView(mine)}
function mkBuyView(){const L=mkAll().slice().sort((a,b)=>(a.s===ME)-(b.s===ME)||(smOn()?b.l-a.l:a.l-b.l)),pg=Math.max(1,Math.ceil(L.length/16));MKPG=Math.min(MKPG,pg-1);
 if(!L.length){card(W/2-240,170,480,90);tx('Nothing for sale yet.',W/2,206,'#ffe8a8',14,'center');tx('Anyone in this world can put things up: click Sell.',W/2,232,'#ccc',11,'center');return}
 if(pg>1){btn(12,84,60,26,'<',()=>{MKPG=(MKPG+pg-1)%pg});btn(W-72,84,60,26,'>',()=>{MKPG=(MKPG+1)%pg});tx((MKPG+1)+' / '+pg,W-98,102,'#ccc',11,'center')}
 L.slice(MKPG*16,MKPG*16+16).forEach((e,k)=>{const x=12+(k%4)*196,y=118+Math.floor(k/4)*92,hov=inR(x,y,188,86),own=e.s===ME,q=PL[e.s],pend=MKB.has(e.l);card(x,y,188,86,hov);drawIcon(e.id,x+6,y+8,44);
  wrap(mkName(e.id),17).slice(0,2).forEach((l,j)=>tx(l,x+56,y+20+j*13,'#fff',10));tx(own?'yours':('from '+(e.n||(q?pn(q):'?'))).slice(0,22),x+56,y+50,own?'#9d9':'#aaa',9);
  if(own)btn(x+8,y+58,172,22,pend?'Taking back...':'Take back ('+e.p.toLocaleString()+')',()=>mkUnlist(e),'#5a3a20',pend);
  else btn(x+8,y+58,172,22,pend?'Buying...':'Buy '+e.p.toLocaleString(),()=>mkBuy(e),cash()>=e.p?'#3a5a30':'#5a2a2a',pend);
  if(hov)tip=iTip(e.id)})}
function mkSellView(mine){
 if(MKSEL>=0&&G.inv[MKSEL]!==MKID){MKSEL=-1;MKID=null;mkEdit=false}
 card(12,118,372,268);tx('YOUR BAG: click what to sell',198,138,'#fd8',12,'center');
 for(let i=0;i<INV;i++){const id=G.inv[i],x=24+(i%7)*50,y=148+Math.floor(i/7)*56;slot(x,y,44,id,id?()=>mkPick(i):()=>{},undefined,i===MKSEL);
  if(id&&!okTrade(id)){ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(x,y,44,44)}}
 card(396,118,392,268);const id=MKSEL>=0?G.inv[MKSEL]:null;
 if(!id){tx('Pick something from your bag,',592,220,'#ccc',12,'center');tx('then set your price.',592,240,'#ccc',12,'center')}
 else{drawIcon(id,408,128,44);wrap(mkName(id),30).slice(0,2).forEach((l,j)=>tx(l,462,146+j*15,'#fff',12));if(stk(id)&&qty(id)>1)tx('The price is for all '+qty(id).toLocaleString(),462,176,'#aaa',10);
  tx('PRICE',408,200,'#fd8',11);ctx.fillStyle=mkEdit?'#1a140c':'#2a1f14';ctx.fillRect(408,206,240,30);ctx.strokeStyle=mkEdit?'#ff0':'#8a6a3a';ctx.lineWidth=2;ctx.strokeRect(408,206,240,30);
  tx(MKP.toLocaleString()+(mkEdit&&Math.floor(Date.now()/400)%2?'_':''),418,226,'#e8c020',14);if(!mkEdit)tx('click to type',640,226,'#777',9,'right');BT.push({x:408,y:206,w:240,h:30,fn:()=>{mkEdit=true;MKP=0}});
  btn(656,206,60,30,'x2',()=>{MKP=Math.min(MKPMAX,MKP*2)});btn(722,206,60,30,'/2',()=>{MKP=Math.max(1,Math.floor(MKP/2))});
  [[-10000,'-10k'],[-1000,'-1k'],[-100,'-100'],[100,'+100'],[1000,'+1k'],[10000,'+10k']].forEach(([n,l],k)=>btn(408+k*62,244,58,24,l,()=>{MKP=Math.max(1,Math.min(MKPMAX,MKP+n));mkEdit=false}));
  tx('When it sells you get '+Math.floor(MKP*(1-MKFEE)).toLocaleString()+' coins in your bank',592,290,'#9d9',11,'center');tx('('+Math.round(MKFEE*100)+'% goes to the auctioneer).',592,305,'#9d9',11,'center');
  btn(408,320,368,36,mine.length>=MKMAX?'You have '+MKMAX+' things up already':'Put it on the market',mkList,'#3a6a30',mine.length>=MKMAX||MKP<1)}
 card(12,392,776,106);tx('ON THE MARKET ('+mine.length+'/'+MKMAX+')',24,410,'#fd8',12);tx(smOn()?'They stay for sale while you are away. Your coins wait for you here.':'Unsold things come back to your bag when you leave this world.',776,410,'#aaa',10,'right');
 if(!mine.length)tx('Nothing yet.',24,452,'#888',11);
 mine.forEach((e,k)=>{const x=20+k*192,y=418,pend=MKB.has(e.l)||!!e.wait;drawIcon(e.id,x,y,34);tx(wrap(mkName(e.id),20)[0],x+40,y+12,'#fff',10);tx(e.p.toLocaleString()+' coins',x+40,y+28,'#e8c020',10);
  btn(x,y+44,180,22,e.wait?'Putting it up...':pend?'Taking back...':'Take back',()=>mkUnlist(e),'#5a3a20',pend);if(inR(x,y,34,34))tip=iTip(e.id)})}
SHOPFN.au=SHOPFN.mk=shopMarket;
NAME.mk='MARKET BOARD';
GREET.mk='Everything players in this world have put up for sale. Buy it here, or at the auction house by the bank.';
GREET.au='Put your goods before every adventurer in this world. I take a small cut of each sale, nothing more.';
