/* ---- buy orders (laforge_gary's idea; it2, 2026-12-24: "allow players to make 2 buy orders where they search items and set a price") ----
   The third page of the auction house and the market board. Search any item players can trade, say how many and what you pay for each; the coins are
   held at once. Anyone can sell you some or all of it from their bag, sack or bank notes, also while you are away: what you get then waits for you.
   Only where the server keeps the market (server-market.js: smWant, smUnwant, smFill); it keeps the orders and does the counting. */
const MWQ=1000; /* (MWMAX, how many orders each: market.js) */
/* how many of an item one order may ask for: 0 = it can't be ordered. The server asks this too (sim.js) */
const mwMax=id=>{if(typeof id!=='string'||!id||id[0]==='N'||!okTrade(id))return 0;return !stk(id)?1:sBase(id)===id?MWQ:0};
/* what you're handed: more than one of a thing that fills your bag comes as a note */
const mwGive=(id,n)=>n>1&&noteOK(id)?mkS(nId(id),n):mkS(id,n);
let mwTy=null,MWS='',MWI=null,MWN=1,MWP=0,MWL=null,MWPG=0,MWOP=0; /* which box you're typing in: 's' search, 'n' how many, 'p' price; the search, item, number and price; everything that can be ordered; the pages */
const mwAll=()=>MWL||(MWL=[...new Set(encAll())].filter(id=>mwMax(id)>0));
const mwFind=()=>{const q=MWS.trim().toLowerCase();return q?mwAll().filter(id=>encName(id).toLowerCase().includes(q)):mwAll()};
function mwKey(e,k){if(state!=='shop'||!mkTab()||MKV!==2){mwTy=null;return false}e.preventDefault();
 if(k==='enter'||k==='escape')mwTy=null;
 else if(mwTy==='s'){if(k==='backspace')MWS=MWS.slice(0,-1);else if(e.key.length===1&&/[A-Za-z0-9 '\-()]/.test(e.key)&&MWS.length<20)MWS+=e.key;MWPG=0}
 else{const old=mwTy==='n'?MWN:MWP,v=k==='backspace'?Math.floor(old/10):/^[0-9]$/.test(e.key)?old*10+(+e.key):old;if(mwTy==='n')MWN=Math.min(MWI?mwMax(MWI):MWQ,v);else MWP=Math.min(MKPMAX,v)}
 return true}
function mwPick(id){MWI=id;MWN=1;MWP=mkSug(id);sfx('click')}
function mwPlace(){if(!MWI||!mwMax(MWI))return note('Pick an item first.',2);if(!isI(MWN,1,mwMax(MWI)))return note('How many do you want?',2);if(!isI(MWP,1,MKPMAX))return note('Set a price first.',2);
 const c=MWN*MWP;if(c>MKPMAX)return note('That is more than an order can hold.',2.5);if(smWMine().length>=MWMAX)return note('You can have '+MWMAX+' buy orders at once.',2.5);if(cash()<c)return note('Not enough coins: that takes '+c.toLocaleString()+'.',2.5);
 if(!smWant(MWI,MWP,MWN))return;note('You want '+(MWN>1?MWN.toLocaleString()+' x ':'')+mkName(MWI)+'. '+c.toLocaleString()+' coins are held until somebody sells.',4);MWI=null;mwTy=null;sfx('coin')}
function mwSell(e){const n=Math.min(e.q,hasC(e.id));if(MKB.has(e.l)||n<1)return;smFill(e,n)}
/* a box you type in */
function mwBox(k,x,y,w,v,hint){const on=mwTy===k;ctx.fillStyle=on?'#1a140c':'#2a1f14';ctx.fillRect(x,y,w,26);ctx.strokeStyle=on?'#ff0':'#8a6a3a';ctx.lineWidth=2;ctx.strokeRect(x,y,w,26);
 txFit(v+(on&&Math.floor(Date.now()/400)%2?'_':''),x+8,y+18,'#e8c020',13,'left',w-14);if(!v&&!on)tx(hint,x+8,y+17,'#887',10);BT.push({x,y,w,h:26,fn:()=>{mwTy=k;if(k==='n')MWN=0;else if(k==='p')MWP=0}})}
function mwView(){
 if(!smOn()||!smWants()){card(W/2-250,170,500,80);tx('The market in this world keeps no buy orders.',W/2,206,'#ffe8a8',14,'center');tx('Buy orders work on servers that run the auction house themselves.',W/2,230,'#ccc',10,'center');return}
 const mine=smWMine(),oth=smW().filter(e=>e.s!==ME);
 /* what you want */
 card(12,118,384,374);tx('WHAT DO YOU WANT?',204,137,'#fd8',12,'center');mwBox('s',24,146,300,MWS,'click and type to search');if(MWS)btn(330,146,54,26,'Clear',()=>{MWS='';MWPG=0});
 const L=mwFind(),per=32,pg=Math.max(1,Math.ceil(L.length/per));MWPG=cl(MWPG,0,pg-1);
 L.slice(MWPG*per,MWPG*per+per).forEach((id,i)=>{const x=24+(i%8)*45,y=180+Math.floor(i/8)*44;slot(x,y,40,id,()=>mwPick(id),undefined,MWI===id)});if(!L.length)tx('Nothing by that name can be bought.',204,250,'#998',11,'center');
 btn(24,358,40,20,'<',()=>{MWPG=(MWPG+pg-1)%pg},null,pg<2);btn(340,358,40,20,'>',()=>{MWPG=(MWPG+1)%pg},null,pg<2);tx((MWPG+1)+' / '+pg+'  ('+L.length+' items)',204,372,'#aaa',10,'center');
 if(!MWI){tx('Pick an item, then set your price.',204,430,'#ccc',12,'center')}
 else{const mx_=mwMax(MWI),c=MWN*MWP,full=mine.length>=MWMAX;drawIcon(MWI,24,384,36);txFit(mkName(MWI),68,402,'#fff',13,'left',316);
  tx(mx_>1?'How many (up to '+mx_.toLocaleString()+')':'One at a time',68,418,'#aaa',9);tx('Coins for each',240,418,'#aaa',9);
  if(mx_>1)mwBox('n',68,422,160,MWN?MWN.toLocaleString():'','');else{ctx.fillStyle='#2a1f14';ctx.fillRect(68,422,160,26);tx('1',76,440,'#887',13)}mwBox('p',240,422,144,MWP?MWP.toLocaleString():'','');
  btn(24,456,360,30,full?'You have '+MWMAX+' buy orders already':c?'Order for '+c.toLocaleString()+' coins':'Set a number and a price',mwPlace,cash()>=c?'#3a6a30':'#5a2a2a',full||!c)}
 /* your orders */
 card(404,118,384,146);tx('YOUR BUY ORDERS ('+mine.length+'/'+MWMAX+')',416,137,'#fd8',12);tx('coins are held for you',776,137,'#aaa',9,'right');if(!mine.length)tx('None yet. Your things wait here if you are away.',596,200,'#888',11,'center');
 mine.slice(0,MWMAX).forEach((e,k)=>{const y=146+k*57,pend=MKB.has(e.l)||!!e.wait;inset(414,y,364,52);drawIcon(e.id,420,y+7,38);txFit((e.q>1?e.q.toLocaleString()+' x ':'')+mkName(e.id),466,y+21,'#fff',12,'left',206);tx(e.p.toLocaleString()+(e.q>1?' coins each':' coins'),466,y+39,'#e8c020',10);
  btn(680,y+13,92,26,e.wait?'Placing...':pend?'Wait...':'Take back',()=>smUnwant(e),'#5a3a20',pend);if(inR(420,y+7,38,38))tip=iTip(e.id)});
 /* what others want */
 card(404,270,384,222);tx('OTHERS WANT ('+oth.length+')',416,289,'#fd8',12);if(!oth.length)tx('Nobody has asked for anything yet.',596,380,'#888',11,'center');
 const op=Math.max(1,Math.ceil(oth.length/4));MWOP=cl(MWOP,0,op-1);if(op>1){btn(660,274,30,20,'<',()=>{MWOP=(MWOP+op-1)%op});btn(748,274,30,20,'>',()=>{MWOP=(MWOP+1)%op});tx((MWOP+1)+' / '+op,719,288,'#ccc',10,'center')}
 oth.slice(MWOP*4,MWOP*4+4).forEach((e,k)=>{const y=297+k*48,have=hasC(e.id),n=Math.min(have,e.q),pend=MKB.has(e.l);inset(414,y,364,44);drawIcon(e.id,419,y+4,36);txFit((e.q>1?e.q.toLocaleString()+' x ':'')+mkName(e.id),462,y+16,'#fff',11,'left',196);
  txFit(e.p.toLocaleString()+(e.q>1?' each':' coins')+', '+(e.n||'?'),462,y+31,'#e8c020',10,'left',196);
  btn(664,y+4,108,24,pend?'Selling...':n?'Sell '+n.toLocaleString():'You have none',()=>mwSell(e),'#3a5a30',pend||!n);if(n)tx('you get '+Math.floor(e.p*n*(1-MKFEE)).toLocaleString(),718,y+39,'#9d9',9,'center');if(inR(419,y+4,36,36))tip=iTip(e.id)})}
