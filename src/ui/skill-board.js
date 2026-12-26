/* ---- XP past level 100 and the skill leaderboard (laforge_gary's idea, it2's OK 2026-12-23: "4a") ----
   A skill stops at MAXLV, but what you earn after that keeps counting in G.xpo[skill]. The board is on the leaderboards by Captain Garrick, on
   its Skills page. The game's own server makes it from the characters kept in accounts (it calls lbSkRow for each) and gives it at /skills.json:
   { at, n: how many characters, b: { mayhem, chaos, week: [[name, score, bosses or wave]] }, wk: which week that is, all: [[name, total level, xp]], k: { skill: [[name, level, xp]] } }, ten of each. Only the character's name
   is shown, never the account's. Anywhere else (the arcade, a file) there is no such list, so the page shows your own skills only */
const LBSK=['melee','ranged','magic','hp','pray','slay','summ','hunt','wc','cook','fish','mine','smith','craft','pharm'];
/* all the XP a character ever earned in a skill */
const xpTot=(g,k)=>{const l=Math.max(1,Math.min(MAXLV,g.lv[k]|0||1)),x=q=>q&&isFinite(q[k])&&q[k]>0?+q[k]:0;let t=x(g.xp)+x(g.xpo);for(let i=1;i<l;i++)t+=need(i,k);return Math.min(1e13,Math.floor(t))};
/* for the server: one save's row, or null (dev mode doesn't count) */
function lbSkRow(t){let g;try{g=JSON.parse(t)}catch(e){return null}if(!g||!g.lv||!g.look||g.dev||typeof g.look.name!=='string'||!g.look.name.trim())return null;
 const s={};let lv=0,xp=0;for(const k of LBSK){const l=Math.max(1,Math.min(MAXLV,g.lv[k]|0||1)),x=xpTot(g,k);s[k]=[l,x];lv+=l;xp+=x}const z=v=>Number.isInteger(v)&&v>0&&v<=1e9?v:0,w=g.wk&&typeof g.wk==='object'?g.wk:{};
 return {n:g.look.name.trim().slice(0,16),lv,xp,s,b:[z(g.mbest),z(g.mbw),z(g.cbest),z(g.cbw)],w:[z(w.w),z(w.s),z(w.v)]}} /* b: Boss Mayhem's and Chaos's best, w: the weekly challenge's (combat/weekly.js) */
let LBPG=0,LBK='all',LBD=null,LBQ=0,LBE=false; /* the page, the skill, what the server said, when we asked, no answer */
function lbAsk(){if(!ACC_||Date.now()<LBQ)return;LBQ=Date.now()+60000;fetch('/skills.json').then(r=>r.ok?r.json():Promise.reject()).then(d=>{if(!d||!Array.isArray(d.all)||!d.k)throw 0;LBD=d;LBE=false}).catch(()=>{LBE=true;LBQ=Date.now()+15000})}
const lbRows=k=>{const L=LBD&&(k==='all'?LBD.all:LBD.k[k]);return Array.isArray(L)?L.filter(r=>Array.isArray(r)&&typeof r[0]==='string'&&isFinite(r[1])&&isFinite(r[2])).slice(0,10):[]};
/* the best scores of everybody on the server ('mayhem', 'chaos' or 'week'), or null when this isn't the game's own server or it hasn't said */
const lbAll=k=>{if(!ACC_)return null;lbAsk();const L=LBD&&LBD.b&&LBD.b[k];if(!Array.isArray(L)||k==='week'&&LBD.wk!==wkNow())return null;return L.filter(r=>Array.isArray(r)&&typeof r[0]==='string'&&isFinite(r[1])&&isFinite(r[2])).slice(0,10)};
/* a list of best scores in a box: L = [[name, score, far]] */
function lbList(x,w,t,col,far,L,none){const me=(G.look&&G.look.name)||'You';card(x,92,w,330);tx(t,x+w/2,114,col,15,'center');
 tx('#',x+18,138,'#999',10);tx('Player',x+44,138,'#999',10);tx('Score',x+w-90,138,'#999',10,'right');tx(far,x+w-20,138,'#999',10,'right');if(!L.length)tx(none,x+w/2,200,'#aaa',12,'center');
 L.forEach(([n,s,f],k)=>{const y=150+k*26,mine=n===me;inset(x+10,y,w-20,24,mine?'#3a3018':null);tx(String(k+1),x+18,y+17,k<3?['#ffd860','#d8d8e0','#d89050'][k]:'#ccc',12);
  tx(n.slice(0,18),x+44,y+17,mine?'#ffd860':'#fff',12);tx(s.toLocaleString(),x+w-90,y+17,'#e8c020',12,'right');tx(String(f),x+w-20,y+17,'#9fe8ff',12,'right')})}
/* the weekly challenge's page */
function lbWeek(){const q=wkDef(wkNow()),o=wkMine(),all=lbAll('week'),me=(G.look&&G.look.name)||'You',L=(all||[]).filter(r=>r[0]!==me||r[1]>=o.s);if(o.s&&!G.dev&&!L.some(r=>r[0]===me))L.push([me,o.s,o.v]);L.sort((a,b)=>b[1]-a[1]);
 card(24,92,212,330);tx('THIS WEEK',130,114,'#ffd860',15,'center');tx(AREAS[q.a].n,130,142,'#fff',13,'center');q.mb.slice(3).forEach((i,k)=>{tx(WKTW[i].n,130,174+k*62,'#ff9a60',13,'center');wrap(WKTW[i].d,26).forEach((l,j)=>tx(l,130,191+k*62+j*14,'#ccc',10,'center'))});
 tx('Ends in '+wkEnds(),130,316,'#bbb',11,'center');tx(o.s?'Your best: '+o.s.toLocaleString():'You have no score yet',130,344,o.s?'#e8c020':'#aaa',12,'center');tx('Captain Garrick starts it',130,398,'#999',10,'center');
 lbList(250,526,'WEEKLY CHALLENGE','#ffb060','Wave',L.slice(0,10),'No scores yet this week. Be the first!');tx(all?'Every character kept in an account. A new challenge every Monday.':'The list of all players is on the game\'s own server.',W/2,440,'#bbb',10,'center')}
function lbSkills(){lbAsk();const me=(G.look&&G.look.name)||'You',R=lbSkRow(JSON.stringify(Object.assign({},G,{dev:null})))||{lv:0,xp:0,s:{}},mine=LBK==='all'?[R.lv,R.xp]:R.s[LBK]||[1,0];
 card(24,92,212,330);['all',...LBSK].forEach((k,i)=>btn(32+(i%2)*100,100+Math.floor(i/2)*40,96,34,k==='all'?'Total':k==='pharm'?'Pharma':SK[k],()=>{LBK=k},LBK===k?'#6a5a20':null));
 const x=250,w=526;card(x,92,w,330);tx(LBK==='all'?'TOTAL LEVEL':SK[LBK].toUpperCase(),x+w/2,114,'#ffd860',15,'center');
 tx('#',x+18,134,'#999',10);tx('Player',x+44,134,'#999',10);tx('Level',x+w-170,134,'#999',10,'right');tx('XP',x+w-20,134,'#999',10,'right');
 const L=lbRows(LBK),row=(r,k,y,b)=>{inset(x+10,y,w-20,22,b?'#3a3018':null);tx(k<0?'You':String(k+1),x+18,y+15,k<0?'#9fe8ff':k<3?['#ffd860','#d8d8e0','#d89050'][k]:'#ccc',11);tx(r[0].slice(0,18),x+48,y+15,b?'#ffd860':'#fff',12);
  tx(String(r[1]),x+w-170,y+15,'#9fe8ff',12,'right');tx(Math.floor(r[2]).toLocaleString(),x+w-20,y+15,'#e8c020',12,'right')};
 if(!L.length)tx(!ACC_?'The list of all players is on the game\'s own server.':LBE?'The server didn\'t answer. Trying again in a moment.':LBD?'Nobody on the list yet.':'Asking the server...',x+w/2,220,'#aaa',12,'center');
 L.forEach((r,k)=>row(r,k,140+k*24,r[0]===me));row([me,...mine],-1,392,true);
 tx(ACC_?'Every character kept in an account. XP keeps counting past level '+MAXLV+'.':'XP keeps counting past level '+MAXLV+'.',W/2,440,'#bbb',10,'center')}
