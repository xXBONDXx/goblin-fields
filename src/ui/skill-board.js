/* ---- XP past level 100 and the skill leaderboard (laforge_gary's idea, it2's OK 2026-12-23: "4a") ----
   A skill stops at MAXLV, but what you earn after that keeps counting in G.xpo[skill]. The board is on the leaderboards by Captain Garrick, on
   its Skills page. The game's own server makes it from the characters kept in accounts (it calls lbSkRow for each) and gives it at /skills.json:
   { at, n: how many characters, all: [[name, total level, xp]], k: { skill: [[name, level, xp]] } }, ten of each. Only the character's name
   is shown, never the account's. Anywhere else (the arcade, a file) there is no such list, so the page shows your own skills only */
const LBSK=['melee','ranged','magic','hp','pray','slay','summ','hunt','wc','cook','fish','mine','smith','craft','pharm'];
/* all the XP a character ever earned in a skill */
const xpTot=(g,k)=>{const l=Math.max(1,Math.min(MAXLV,g.lv[k]|0||1)),x=q=>q&&isFinite(q[k])&&q[k]>0?+q[k]:0;let t=x(g.xp)+x(g.xpo);for(let i=1;i<l;i++)t+=need(i,k);return Math.min(1e13,Math.floor(t))};
/* for the server: one save's row, or null (dev mode doesn't count) */
function lbSkRow(t){let g;try{g=JSON.parse(t)}catch(e){return null}if(!g||!g.lv||!g.look||g.dev||typeof g.look.name!=='string'||!g.look.name.trim())return null;
 const s={};let lv=0,xp=0;for(const k of LBSK){const l=Math.max(1,Math.min(MAXLV,g.lv[k]|0||1)),x=xpTot(g,k);s[k]=[l,x];lv+=l;xp+=x}return {n:g.look.name.trim().slice(0,16),lv,xp,s}}
let LBPG=0,LBK='all',LBD=null,LBQ=0,LBE=false; /* the page, the skill, what the server said, when we asked, no answer */
function lbAsk(){if(!ACC_||Date.now()<LBQ)return;LBQ=Date.now()+60000;fetch('/skills.json').then(r=>r.ok?r.json():Promise.reject()).then(d=>{if(!d||!Array.isArray(d.all)||!d.k)throw 0;LBD=d;LBE=false}).catch(()=>{LBE=true;LBQ=Date.now()+15000})}
const lbRows=k=>{const L=LBD&&(k==='all'?LBD.all:LBD.k[k]);return Array.isArray(L)?L.filter(r=>Array.isArray(r)&&typeof r[0]==='string'&&isFinite(r[1])&&isFinite(r[2])).slice(0,10):[]};
function lbSkills(){lbAsk();const me=(G.look&&G.look.name)||'You',R=lbSkRow(JSON.stringify(Object.assign({},G,{dev:null})))||{lv:0,xp:0,s:{}},mine=LBK==='all'?[R.lv,R.xp]:R.s[LBK]||[1,0];
 card(24,92,212,330);['all',...LBSK].forEach((k,i)=>btn(32+(i%2)*100,100+Math.floor(i/2)*40,96,34,k==='all'?'Total':k==='pharm'?'Pharma':SK[k],()=>{LBK=k},LBK===k?'#6a5a20':null));
 const x=250,w=526;card(x,92,w,330);tx(LBK==='all'?'TOTAL LEVEL':SK[LBK].toUpperCase(),x+w/2,114,'#ffd860',15,'center');
 tx('#',x+18,134,'#999',10);tx('Player',x+44,134,'#999',10);tx('Level',x+w-170,134,'#999',10,'right');tx('XP',x+w-20,134,'#999',10,'right');
 const L=lbRows(LBK),row=(r,k,y,b)=>{inset(x+10,y,w-20,22,b?'#3a3018':null);tx(k<0?'You':String(k+1),x+18,y+15,k<0?'#9fe8ff':k<3?['#ffd860','#d8d8e0','#d89050'][k]:'#ccc',11);tx(r[0].slice(0,18),x+48,y+15,b?'#ffd860':'#fff',12);
  tx(String(r[1]),x+w-170,y+15,'#9fe8ff',12,'right');tx(Math.floor(r[2]).toLocaleString(),x+w-20,y+15,'#e8c020',12,'right')};
 if(!L.length)tx(!ACC_?'The list of all players is on the game\'s own server.':LBE?'The server didn\'t answer. Trying again in a moment.':LBD?'Nobody on the list yet.':'Asking the server...',x+w/2,220,'#aaa',12,'center');
 L.forEach((r,k)=>row(r,k,140+k*24,r[0]===me));row([me,...mine],-1,392,true);
 tx(ACC_?'Every character kept in an account. XP keeps counting past level '+MAXLV+'.':'XP keeps counting past level '+MAXLV+'.',W/2,440,'#bbb',10,'center')}
