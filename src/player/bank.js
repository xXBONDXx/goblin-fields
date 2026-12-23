/* ---- the bank and your storage chest: tabs, sorting and notes (laforge_gary's ideas, it2's OK 2026-12-23) ----
   Notes: at a bank (or a bank chest out in the world) you can take things out as notes. A note is N:<the item, dots for colons>:<how many>,
   one bag slot for any number of one thing. Contracts, trades and the market take notes; crafting, cooking, wearing, eating and the shops don't.
   Put one back in the chest at a bank and it is the real thing again (storAdd). In your own house the chest neither makes nor takes notes. */
const nId=b=>'N:'+b.replace(/:/g,'.'),nOf=id=>sBase(id).slice(2).replace(/\./g,':');
const atBank=()=>!!STORB; /* the storage was opened at a bank, not in the house */
let NOTEM=false,STAB=0; /* taking out as notes; the tab */
const NONOTE=/^F:(rift|guide|deed|belt)/;
/* what can be a note: tradeable things that don't already share one bag slot */
const noteOK=b=>!!b&&!'eszmN'.includes(b[0])&&!NONOTE.test(b)&&!b.includes('.')&&!noTrade(b)&&(!stk(b)||sCap(G,b)<Infinity);
/* a contract takes the thing itself or a note of it */
const hasC=id=>hasN(id)+hasN(nId(id)),takeC=(id,n)=>{const t=takeId(id,n);return t+(n>t?takeId(nId(id),n-t):0)};
function takeNote(i,n){const v=G.stor[i];if(!v)return;const b=stk(v)?sBase(v):sid(v),q=Math.min(n||sq(v),sq(v));if(!noteOK(b)||!atBank())return;
 if(!invAdd(mkS(nId(b),q)))return note('Your inventory is full!');
 if(stk(v))takeN(G.stor,i,q);else{const l=sq(v)-q;if(l>0)G.stor[i]=l>1?b+'*'+l:b;else G.stor.splice(i,1)}save()}
/* tabs: what kind of thing it is, by the first letter of its id, in the order Sort puts them */
const STABS=[['All',''],['Gear','wardA'],['Tools','xyotHCckjigsz'],['Food','fpOub'],['Materials','lnBGKJqhFE'],['Other','']],STORD=STABS.map(t=>t[1]).join('');
const stKind=v=>gB(sid(v))[0],stTab=v=>{const i=STABS.findIndex(t=>t[1].includes(stKind(v))&&t[1]);return i<0?STABS.length-1:i};
/* sort: by kind, weapons by style, then the dearest first, then by name */
function storSort(){const K=G.stor.map(v=>{const b=gB(sid(v)),b0=stk(b)?sBase(b):b,k=STORD.indexOf(b[0]);return {v,k:k<0?99:k,s:b[0]==='w'?['melee','ranged','magic'].indexOf(ip(b)[1]):0,p:iPrice(b0)||0,n:String(iName(b0))}});
 K.sort((a,b)=>a.k-b.k||a.s-b.s||b.p-a.p||(a.n<b.n?-1:a.n>b.n?1:0));G.stor=K.map(o=>o.v);sfx('click');save()}
/* a note's picture: a slip of paper with the thing on it */
function noteIcon(id,x,y,s){const k=s/44;ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle='#4a3a20';ctx.fillRect(6,4,32,37);ctx.fillStyle='#ecdfb8';ctx.fillRect(7,5,30,35);
 ctx.fillStyle='#fff6d8';ctx.fillRect(7,5,30,2);ctx.fillStyle='#c8b484';ctx.beginPath();ctx.moveTo(37,31);ctx.lineTo(37,40);ctx.lineTo(28,40);ctx.fill();ctx.fillStyle='#b09a68';for(const y2 of [34,37])ctx.fillRect(10,y2,15,1);ctx.restore();
 const n=ICN.length;drawIcon(nOf(id),x+s*.2,y+s*.14,s*.6);ICN.length=n}
