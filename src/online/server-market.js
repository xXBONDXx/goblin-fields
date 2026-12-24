/* ---- the market kept by a server (it2, 2026-12-21: "move the auction house to my server"). Where the server keeps the
   market itself, the room has a `market` function; the arcade's hasn't, and its market stays the one in market.js. Listings
   then stay up while you are away, until they sell or you take them back, and your coins wait for you on the server.
   Nothing here is part of the shared world: it is a conversation between this page and the server, about your own save.
   G.mo = {k: this character's secret key on the market, n: the last parcel taken in, p: what we asked for and haven't heard back about}
   So nothing is lost or paid twice, whatever drops out in between:
   - asking (list, buy): the item or the coins leave the save first, into G.mo.p, with a random number r. It is asked again
     after every reconnect until the server answers, and the server answers the same r the same way, doing it only once;
   Buy orders (it2, 2026-12-24): you say what you want and what you pay for each, and the coins wait on the server until
   somebody sells it to you or you take the order back (W, orders 'want', 'unwant', 'fill'; their screen is buy-orders.js).
   - parcels (coins of a sale, a bought or returned item) have rising numbers. They go into the save first and are signed
     for after, so one that comes twice is known by its number. ---- */
let SM=null; /* {room, hi: 0 not asked, 1 asked, 2 in, me: our mark on listings, L: the listings, Q: news to take in, sent, ack, off, V, t} */
const smOn=()=>!!(ONLINE&&SM&&SM.room===ROOM&&ROOM.market);
const smRnd=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');
const smSaved=()=>{const e=CH&&chEntry(CH);return !!e&&e.data===JSON.stringify(G)};
const smPend=k=>G.mo?G.mo.p.filter(o=>o.k===k):[];
function smEnter(room){SM=null;if(typeof room.market!=='function')return;
 const m=SM={room,hi:0,me:'',L:new Map(),W:null,Q:[],sent:new Set(),ack:0,off:'',V:null,t:0};
 room.on('market',o=>guard('market',()=>{if(SM===m)smHear(o)}));room.on('connection',()=>{m.hi=0})}
function smHear(o){const m=SM;m.V=null;
 if(o.k==='all'){m.hi=2;m.off='';m.me=o.me;m.L=new Map(o.L.map(e=>[e.l,e]));m.W=Array.isArray(o.W)?new Map(o.W.map(e=>[e.l,e])):null; /* null: a server that keeps no buy orders */m.Q=o.M.map(q=>({k:'mail',m:q}));m.sent.clear();MKB.clear()}
 else if(o.k==='add')m.L.set(o.e.l,o.e);
 else if(o.k==='del'){m.L.delete(o.l);MKB.delete(o.l)}
 else if(o.k==='wadd'&&m.W)m.W.set(o.e.l,o.e);
 else if(o.k==='wset'&&m.W){const e=m.W.get(o.l);if(e)e.q=o.q}
 else if(o.k==='wdel'&&m.W){m.W.delete(o.l);MKB.delete(o.l)}
 else if(o.k==='off'){m.hi=1;m.off=String(o.msg||'The auction house is closed for now.');m.L.clear();if(m.W)m.W.clear()}
 else if(o.k==='mail'||o.k==='res')m.Q.push(o)}
/* the listings as market.js draws them: s = ME for ours; the newest first */
function smL(){const m=SM;if(!m.V)m.V=[...m.L.values()].map(e=>({l:e.l,s:e.o===m.me?ME:-1,id:e.id,p:e.p,n:e.n})).sort((a,b)=>b.l-a.l);return m.V}
const smMine=()=>smL().filter(e=>e.s===ME).reverse().concat(smPend('list').map(o=>({l:o.r,s:ME,id:o.id,p:o.p,wait:1})));
/* every frame while we are in the world (from mkSync) */
function smSync(){if(!smOn()||!CH||!PL[ME]||PL[ME].left||PRED)return;const m=SM;
 if(!G.mo){G.mo={k:smRnd(),n:0,p:[]};save()}
 if(!m.hi&&ROOM.market({k:'hi',key:G.mo.k}))m.hi=1;
 if(m.Q.length)smTakeIn();
 if(m.hi!==2||!(m.ack||G.mo.p.some(o=>!m.sent.has(o.r)))||Date.now()<m.t)return;
 if(!smSaved()){save();if(!smSaved()){m.t=Date.now()+3000;return}} /* never tell the server what this browser hasn't kept */
 if(m.ack&&ROOM.market({k:'got',n:m.ack}))m.ack=0;
 for(const o of G.mo.p)if(!m.sent.has(o.r)&&ROOM.market(o))m.sent.add(o.r)}
const SMWHY={gone:'Too late: someone else bought it.',max:'You can have '+MKMAX+' things on the market at once.',full:'The auction house is full right now.',own:'That is your own.',bad:'The auctioneer can\'t take that.',wmax:'You can have '+MWMAX+' buy orders at once.',less:'They don\'t want that many any more.'};
function smTakeIn(){const m=SM,Q=m.Q,sold=[],got=[],back=[];let held=0,ch=false;
 const give=id=>{if(!invAdd(id)){G.claim.push(id);held++}};
 while(Q.length){const o=Q[0];
  if(o.k==='mail'){const q=o.m;
   if(q.n>G.mo.n){if(q.id!==undefined&&!okTrade(q.id)){Q.length=0;break} /* made by a newer version: it waits on the server */
    G.mo.n=q.n;ch=true;if(q.c){G.bank+=q.c;(q.w==='unwant'?back:sold).push(q)}else{give(q.q>1?mwGive(q.id,q.q):q.id);got.push(q)}}
   m.ack=Math.max(m.ack,q.n)}
  else{const k=G.mo.p.findIndex(w=>w.r===o.r);
   if(k>=0){const w=G.mo.p.splice(k,1)[0];ch=true;if(w.l)MKB.delete(w.l);
    if(!o.ok){const pay=w.k==='buy'||w.k==='want';if(pay)G.bank+=w.k==='want'?w.p*w.q:w.p;else give(w.k==='fill'?mwGive(w.id,w.n):w.id);note((w.k==='fill'&&o.why==='gone'?'Too late: that buy order is gone.':SMWHY[o.why]||SMWHY.bad)+(pay?' Your coins are back in your bank.':' '+mkName(w.id)+' is back in your bag.'),3.5)}}}
  Q.shift()}
 if(!ch)return;save();
 if(sold.length){const c=sold.reduce((a,q)=>a+q.c,0).toLocaleString();sfx('coin');
  note(sold.length>1?sold.length+' of your things sold at the auction house: '+c+' coins went to your bank.':(sold[0].by||'Someone')+' bought your '+(sold[0].q>1?sold[0].q.toLocaleString()+' x ':'')+mkName(sold[0].s)+': '+c+' coins went to your bank.',5)}
 else if(got.length){const q=got[0];if(q.w!=='back')sfx('coin');note(got.length>1?got.length+' things arrived from the auction house.':q.w==='want'?(q.by||'Someone')+' sold you '+(q.q>1?q.q.toLocaleString()+' x ':'')+mkName(q.id)+' for your buy order.':q.w==='buy'?'You bought '+mkName(q.id)+' for '+q.p.toLocaleString()+' coins.':mkName(q.id)+' is back in your bag.',3)}
 else if(back.length)note('Your buy order is taken back: '+back.reduce((a,q)=>a+q.c,0).toLocaleString()+' coins are back in your bank.',3);
 if(held)note('Your bag is full: Captain Garrick holds '+(held>1?held+' things':'it')+' for you.',4)}
function smReady(){if(SM.hi===2)return true;note(SM.off||'Waiting for the auction house...',2.5);return false}
function smList(i,id,p){if(!smReady())return false;G.inv[i]=null;G.mo.p.push({r:smRnd(),k:'list',id,p});save();return true}
function smBuy(e){if(!smReady())return;if(invFree()<=smPend('buy').length)return note('Your inventory is full!',2.5);
 spend(e.p);MKB.add(e.l);G.mo.p.push({r:smRnd(),k:'buy',l:e.l,id:e.id,p:e.p});save();sfx('click')}
function smUnlist(e){if(smReady()&&ROOM.market({k:'take',l:e.l})){MKB.add(e.l);sfx('click')}}
/* ---- buy orders: ours and everyone's, newest first ---- */
const smWants=()=>!!(SM&&SM.W),smW=()=>smWants()?[...SM.W.values()].map(e=>({l:e.l,s:e.o===SM.me?ME:-1,id:e.id,p:e.p,q:e.q,n:e.n})).sort((a,b)=>b.l-a.l):[];
const smWMine=()=>smW().filter(e=>e.s===ME).reverse().concat(smPend('want').map(o=>({l:o.r,s:ME,id:o.id,p:o.p,q:o.q,wait:1})));
function smWant(id,p,q){if(!smReady())return false;spend(p*q);G.mo.p.push({r:smRnd(),k:'want',id,p,q});save();return true}
function smUnwant(e){if(smReady()&&ROOM.market({k:'unwant',l:e.l})){MKB.add(e.l);sfx('click')}}
function smFill(e,n){if(!smReady())return;const t=takeC(e.id,n);if(t<1)return;MKB.add(e.l);G.mo.p.push({r:smRnd(),k:'fill',l:e.l,id:e.id,p:e.p,n:t});save();sfx('click')}
