/* the encyclopedia (it2's list, item 32, 2026-12-22; .bond567: "crafting recipes of an encyclopedia of items and mats in game"). Every item, by kind
   (devItems' lists), with what it is (iTip), what it's made from and where, what it's used to make, and which boss drops it (never how often).
   Opened with the key in KACT 'ency' (I) or the book-and-lens icon left of Options; type to search, Esc closes. Show only: it changes nothing. */
let ENC=null,ENCL=null,ENCR=null; /* ENC = {c: kind, pg: page, sel: item, q: search}; ENCL: the items per kind; ENCR: recipes and drops by item */
const ENCK=[['w','Weapons'],['a','Armour'],['r','Artifacts'],['f','Food & potions'],['s','Materials'],['t','Tools'],['o','Other']],ENCC=10,ENCRW=7;
function encList(c){if(!ENCL)ENCL={};if(!ENCL[c])ENCL[c]=devItems(c);return ENCL[c]}
function encAll(){const L=[];for(const [c] of ENCK)L.push(...encList(c));return L}
/* every way the game makes something: the anvil (SMR), the benches (CRR), the furnace (BARS), cooking (COOKR) and brewing (PHR) */
function encRec(){if(ENCR)return ENCR;const R={},at=id=>R[id]||(R[id]={mk:[],use:[],drop:[]}),add=(out,n,where,sk,lv,need)=>{const r={out,n:n||1,where,sk,lv,need};at(out).mk.push(r);for(const [q] of need)if(!at(q).use.includes(r))at(q).use.push(r)};
 for(const r of SMR)add(r.id,r.n,'the anvil',SK.smith,r.lv,r.need);
 for(const r of CRR)if(r.f==null)add(r.id,r.n,WST[r.st]?WST[r.st].n.toLowerCase():r.st,SK[r.sk]||SK.craft,r.lv,r.need);
 for(const k in BARS)add('B:'+k,1,'a furnace',SK.smith,BARS[k].lv,BARS[k].ore);
 for(const k in COOKR)add(COOKR[k].o,1,'a fire',SK.cook,COOKR[k].lv,[[k,1]]);
 for(const r of MEALR)add(r.o,1,'a fire',SK.cook,r.lv,r.need);
 for(const r of PHR)add('O:'+r.k+':100:300:0',1,'a cauldron',SK.pharm,r.lv,[['E:'+r.h,1],[r.r,1]]);
 for(const t in BOSSDROP)for(const id of BOSSDROP[t])at(id).drop.push(T[t]?T[t].nm:t);
 for(const t in BCROLL)if(!at(BCROLL[t][0]).drop.includes(T[t]&&T[t].nm))at(BCROLL[t][0]).drop.push(T[t]?T[t].nm:t);
 for(const t in BCDROP)if(!at(BCDROP[t]).drop.includes(T[t]&&T[t].nm))at(BCDROP[t]).drop.push(T[t]?T[t].nm:t);
 ARTS.forEach((a,i)=>{if(a.bd)at('r:'+i).drop.push(ANI[a.bd]?ANI[a.bd].n:T[a.bd]?T[a.bd].nm:a.bd)});
 return ENCR=R}
const encName=id=>{try{return iName(id)||id}catch(e){return id}};
function encOpen(id){ENC={c:0,pg:0,sel:null,q:''};if(id)encGo(id);sfx('click')}
function encGo(id){const c=ENCK.findIndex(([k])=>encList(k).includes(id));if(c>=0){ENC.c=c;ENC.q='';ENC.pg=Math.floor(encList(ENCK[c][0]).indexOf(id)/(ENCC*ENCRW))}ENC.sel=id}
function encShown(){const q=ENC.q.trim().toLowerCase();return q?encAll().filter(id=>encName(id).toLowerCase().includes(q)):encList(ENCK[ENC.c][0])}
function encKey(e,k){if(k==='escape'){ENC=null;return true}if(k==='backspace'){ENC.q=ENC.q.slice(0,-1);ENC.pg=0;return true}
 if(k==='arrowleft'||k==='arrowright'){ENC.pg+=k==='arrowleft'?-1:1;return true}if(e.key.length===1&&/[A-Za-z0-9 '\-]/.test(e.key)&&ENC.q.length<20){ENC.q+=e.key;ENC.pg=0;return true}return false}
function drawEnc(){const [x,y,w,h]=CUIR;BT=BT.filter(b=>b.x>=W);if(inR(x,y,w,h))tip=null;
 ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(0,0,W,H);card(x,y,w,h);
 tx('ENCYCLOPEDIA',x+16,y+24,'#ffd860',14);tx('every item: what it is, how it is made, what it makes',x+150,y+24,'#bba',10);
 btn(x+w-34,y+8,24,22,'X',()=>{ENC=null},'#6a2a1a');
 /* kinds, and the search line */
 const q=ENC.q.trim();ENCK.forEach(([k,n],i)=>{const bw=62,bx=x+14+i*(bw+3);btn(bx,y+36,bw,20,n.split(' ')[0],()=>{ENC.c=i;ENC.pg=0;ENC.q=''},!q&&ENC.c===i?'#7a5a2a':null)});
 inset(x+14,y+62,455,20);tx('Search: '+(ENC.q||'')+((performance.now()/500|0)%2?'_':''),x+20,y+76,ENC.q?'#fff':'#998',11);if(!ENC.q)tx('type a name',x+130,y+76,'#776',10);
 /* the grid */
 const L=encShown(),per=ENCC*ENCRW,np=Math.max(1,Math.ceil(L.length/per));ENC.pg=cl(ENC.pg,0,np-1);const S=40,gx=x+20,gy=y+90;
 L.slice(ENC.pg*per,ENC.pg*per+per).forEach((id,i)=>{const cx=gx+(i%ENCC)*(S+2),cy=gy+Math.floor(i/ENCC)*(S+2),on=ENC.sel===id,hv=inR(cx,cy,S,S);
  ctx.fillStyle=on?'#6a5028':hv?'#3a2c1a':'#1a120a';ctx.fillRect(cx,cy,S,S);ctx.strokeStyle=on?'#ffd860':'#5a4428';ctx.strokeRect(cx+.5,cy+.5,S-1,S-1);
  try{drawIcon(id,cx+3,cy+3,S-6)}catch(e){}if(G&&G.log&&G.log[id]){ctx.fillStyle='#7c7';ctx.fillRect(cx+S-7,cy+3,4,4)}
  if(hv)tip=[encName(id)];BT.push({x:cx,y:cy,w:S,h:S,fn:()=>{ENC.sel=id}})});
 if(!L.length)tx('Nothing by that name.',gx+200,gy+60,'#998',11,'center');
 tx('Page '+(ENC.pg+1)+' of '+np+' ('+L.length+' items)',x+20,y+h-20,'#998',10);ctx.fillStyle='#7c7';ctx.fillRect(x+200,y+h-27,4,4);tx('= in your collection log',x+208,y+h-20,'#998',10);
 btn(x+390,y+h-36,36,22,'<',()=>{ENC.pg--},null,ENC.pg<1);btn(x+430,y+h-36,36,22,'>',()=>{ENC.pg++},null,ENC.pg>=np-1);
 /* the page about the chosen one */
 const px=x+478,pw=w-492;inset(px,y+36,pw,h-48);const id=ENC.sel;
 if(!id){wrap('Pick an item to read about it. Click anything it is made from or used in to jump to it.',44).forEach((l,i)=>tx(l,px+pw/2,y+90+i*15,'#bba',11,'center'));return}
 try{drawIcon(id,px+8,y+44,48)}catch(e){}let ly=y+60;wrap(encName(id),30).forEach((l,i)=>tx(l,px+64,ly+i*15,'#ffd860',13));ly=y+104;
 const R=encRec()[id]||{mk:[],use:[],drop:[]},line=(s,c,sz)=>{if(ly>y+h-24)return;tx(s,px+10,ly,c||'#ddd',sz||10);ly+=13};
 let T0=[];try{T0=(iTip(id)||[]).slice(1)}catch(e){}for(const l of T0.slice(0,8))for(const s of wrap(String(l),46))line(s,'#ccc');
 try{const v=iPrice(id);if(v>0)line('Worth about '+v.toLocaleString()+' coins','#dc8')}catch(e){}
 const chip=(q,n)=>{if(ly>y+h-24)return;const hv=inR(px+14,ly-11,pw-28,15);if(hv){ctx.fillStyle='rgba(255,220,120,.12)';ctx.fillRect(px+14,ly-11,pw-28,15)}try{drawIcon(q,px+16,ly-11,14)}catch(e){}
  tx((n>1?n+' x ':'')+encName(q),px+34,ly,hv?'#fff':'#bcd',10);BT.push({x:px+14,y:ly-11,w:pw-28,h:15,fn:()=>encGo(q)});ly+=15};
 if(R.mk.length){ly+=4;for(const r of R.mk.slice(0,2)){line('Made at '+r.where+' ('+r.sk+' '+r.lv+')'+(r.n>1?', makes '+r.n:'')+':','#ffd860');for(const [q,n] of r.need)chip(q,n)}}
 if(R.drop.length){ly+=4;line('Dropped by:','#ffd860');for(const s of wrap(R.drop.join(', '),46))line(s,'#ccc')}
 if(R.use.length){ly+=4;line('Used to make ('+R.use.length+'):','#ffd860');const room=Math.max(0,Math.floor((y+h-24-ly)/15));
  R.use.slice(0,room).forEach(r=>chip(r.out,r.n));if(R.use.length>room)line('...and '+(R.use.length-room)+' more','#998')}}
