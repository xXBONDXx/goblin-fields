/* ===== the change log in the game (it2's suggestions list, 23, 2026-12-23) =====
   Options > What's new. tools/build.mjs puts the newest entries of CHANGELOG.md in here when the game is built, as [[day, [entry, ...]], ...]; an entry's title is between two **.
   (An entry added after the last build shows from the next one: the build check doesn't mind.) */
const NEWS=[];/* @@NEWS@@ */
let NWL=null,NWY=0;const NWN=20; /* the lines, the first one on the page, lines a page */
function nwLines(){if(NWL)return NWL;NWL=[];const dt=d=>{const t=new Date(d+'T12:00:00');return isNaN(t)?d:t.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})};
 for(const [d,L] of NEWS){if(NWL.length)NWL.push(['','']);NWL.push(['d',dt(d)]);
  for(const e of L){const m=/^\*\*(.+?)\*\*\s*(.*)$/.exec(e),t=m?m[1]:'',b=(m?m[2]:e).replace(/\*\*/g,'').replace(/^[.:,]\s*/,'').replace(/^[a-z]/,c=>c.toUpperCase());NWL.push(['','']);if(t)wrap(t,68).forEach(l=>NWL.push(['t',l]));if(b)wrap(b,84).forEach(l=>NWL.push(['b',l]))}}
 return NWL}
const nwGo=n=>{NWY=Math.max(0,Math.min(Math.max(0,nwLines().length-NWN),NWY+n))};
function drawNews(x,y,w){const L=nwLines(),x0=x+24,h=NWN*14+12;inset(x+16,y,w-32,h);if(!L.length)return tx('Nothing here yet.',x+w/2,y+40,'#bbb',12,'center');
 for(let i=0;i<NWN;i++){const l=L[NWY+i];if(!l||!l[0])continue;const yy=y+18+i*14;if(l[0]==='d')tx(l[1],x0+4,yy,'#ffd860',14);else tx(l[1],x0+4,yy,l[0]==='t'?'#f0c890':'#d8d4cc',l[0]==='t'?12:10)}
 /* how far down you are */ const mxy=Math.max(1,L.length-NWN),bh=Math.max(20,h*NWN/L.length);ctx.fillStyle='#8a6a3a';ctx.fillRect(x+w-24,y+4+(h-8-bh)*Math.min(1,NWY/mxy),4,bh);
 btn(x+w/2-150,y+h+6,90,26,'Newest',()=>{NWY=0},null,NWY<=0);btn(x+w/2-50,y+h+6,90,26,'Up',()=>nwGo(3-NWN),null,NWY<=0);btn(x+w/2+50,y+h+6,90,26,'Down',()=>nwGo(NWN-3),null,NWY>=mxy)}
