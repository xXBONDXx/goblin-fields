/* ---- shop stock: prices that move (it2, 2026-12-22, item 8 of the #suggestions list) ----
   "Dynamic shop prices based on shop needs: shop inventory drains when players are online, less inventory means they pay more for goods,
   more means they pay less. Drain rate and price effect adjusted for rarity: rare materials drain much slower and have greater price drop
   when there is more, and less price gain for low stock." And: "the rare materials swing should be quicker: you sell and the price drops
   faster, buying increases the price faster."
   Only what you gather and make from it (RAWS: logs, ore, bars, raw fish, food, hides). One stock per kind for all the merchants together, so
   walking to the next one doesn't dodge it. G.mkp[kind] = how many the merchants hold above normal (below 0: short, you bought them out).
   It drifts back to 0 only while you play. On your own computer only, like the rest of the shops */
const MKPF=.15; /* the least a glut lets them pay: 15% of the usual */
/* how rare a kind is, 0 (shrimps, copper) to 1 (rune, the best logs), from its price */
const mkpR=k=>cl(Math.log(Math.max(1,iPrice(k))/40)/Math.log(100),0,1);
/* K: how many above normal halve the price (common 400, rare 30: rare things swing quicker); H: seconds of play to drain half (common 10 min, rare an hour) */
const mkpK=k=>400-370*mkpR(k),mkpH=k=>600+3000*mkpR(k);
const mkpKey=id=>sBase(gB(id));
const mkpOn=id=>!!id&&RAWS.has(gB(id)[0]);
/* the price factor now: a glut lowers it towards MKPF, a shortage raises it up to +50% for common things, +20% for rare ones */
function mkpQ(id){if(!mkpOn(id)||!G||!G.mkp)return 1;const k=mkpKey(id),S=G.mkp[k]||0,K=mkpK(k);
 return S>=0?Math.max(MKPF,K/(K+S)):1+(.5-.3*mkpR(k))*Math.min(1,-S/K)}
function mkpAdd(id,n){if(!mkpOn(id)||!G)return;if(!G.mkp)G.mkp={};const k=mkpKey(id);G.mkp[k]=(G.mkp[k]||0)+n}
/* the drift back to normal, while you play */
function mkpTick(dt){if(!G||!G.mkp)return;for(const k in G.mkp){const v=G.mkp[k]*Math.pow(.5,dt/mkpH(k));if(Math.abs(v)<.5)delete G.mkp[k];else G.mkp[k]=v}}
/* for the price lists: a small arrow when the price is off normal */
function mkpMark(id,x,y){const q=mkpQ(id);if(q<.95)tx('\u25bc',x,y,'#f87060',9,'right');else if(q>1.05)tx('\u25b2',x,y,'#80e080',9,'right')}
const mkpTip=id=>{const q=mkpQ(id);return q<.95?'Merchants have plenty of these: they pay '+Math.round(q*100)+'% of the usual':q>1.05?'Merchants are short of these: '+Math.round(q*100)+'% of the usual':''};
