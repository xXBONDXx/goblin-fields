/* ---- quest lines (it2, 2026-12-23): longer jobs from villagers, one step after another ----
   QLS[k] = {n: name, g: who gives it (npc id), lv: {skill: level needed} , rq: another line that must be done first, a: 1 can be done again,
    st: [steps], c: coins, x: {skill: xp}, r: [[item, how many]..], fx(): anything else, end: the last words}
   A step: {t: what to do (quest tab), s: what they say when it begins, w: who to go to (npc id; none = it goes on by itself),
    gath: {id: [item ids], n, m, ct: [lands, gCt]}: gather them yourself, ct on kill too, go.hx/hy: the map only shows this spot near it,
    need: [[id, n]..] handed over there, kill: {t: [ANI keys] or a test, n, m: what they are}, go: {x, y, r, z?, m: the place}, drop: {t, id, p}: its needed item drops from those, p = the chance}.
   G.ql[k] = {s: step (st.length = done), n: kills, or 1 once you've been there}. Your own save only, like a slayer task.
   Your part: qlAdd('key', {...}) below or in another file after this one. Marks over heads, on both maps and in the Quests tab come by themselves */
const QLS={},QLO=[];function qlAdd(k,o){QLS[k]=o;QLO.push(k)}
const qlQ=k=>G&&G.ql&&G.ql[k]||null,qlOn=k=>{const q=qlQ(k);return !!q&&q.s<QLS[k].st.length},qlDone=k=>{const q=qlQ(k);return !!q&&q.s>=QLS[k].st.length},
 qlSt=k=>qlOn(k)?QLS[k].st[qlQ(k).s]:null,qlNpc=id=>NPCS.concat(LNPC).find(n=>n.id===id),qlNm=id=>(qlNpc(id)||{n:'them'}).n;
const qlLow=k=>{const L=QLS[k].lv||{};for(const s in L)if((G.lv[s]||1)<L[s])return SK[s]+' level '+L[s];return ''},
 qlOpen=k=>{const o=QLS[k];return !qlQ(k)&&(!o.rq||qlDone(o.rq))&&(!o.if||o.if())};
/* is everything for this step there (except walking to whoever it's for)? */
const qlReady=k=>{const s=qlSt(k),q=qlQ(k);return !!s&&(!s.need||s.need.every(([id,n])=>hasN(id)>=n))&&(!s.kill||q.n>=s.kill.n)&&(!s.gath||q.n>=s.gath.n)&&(!s.go||q.n>=1)&&(!s.ok||s.ok())};
/* what npc id has for you: 'turn' ready to hand in, 'new', 'wait' under way */
function qlAt(id){const L=[];if(!G||!G.ql)return L;for(const k of QLO){const o=QLS[k],s=qlSt(k);if(s){if(s.w===id)L.push([k,qlReady(k)?'turn':'wait']);else if(o.g===id)L.push([k,'wait'])}else if(o.g===id&&qlOpen(k))L.push([k,'new'])}return L}
let QLC={t:0,m:{}};function qlSign(id){const n=performance.now();if(n-QLC.t>500){QLC={t:n,m:{}};if(G&&G.ql)for(const k of QLO){const s=qlSt(k),o=QLS[k];if(s){if(s.w&&qlReady(k))QLC.m[s.w]='?'}else if(qlOpen(k)&&!qlLow(k)&&!QLC.m[o.g])QLC.m[o.g]='!'}}return QLC.m[id]||''}
function qlStart(k){if(!qlOpen(k)||qlLow(k))return;G.ql[k]={s:0,n:0};QLC.t=0;sfx('drop');note('Quest: '+QLS[k].n+'. '+QLS[k].st[0].t,5);save()}
function qlNext(k){const o=QLS[k],q=qlQ(k),s=qlSt(k);if(!s||!qlReady(k))return false;if(s.need)for(const [id,n] of s.need)takeId(id,n);
 if(s.give)for(const [id,n] of s.give)for(let i=0;i<n;i++)giveItem(id);if(s.fx)s.fx();
 q.s++;q.n=0;QLC.t=0;
 if(q.s>=o.st.length){if(o.c)G.bank+=o.c;for(const x in o.x||{}){G.xp[x]+=o.x[x];lvl(x)}for(const [id,n] of o.r||[])for(let i=0;i<n;i++)giveItem(id);if(o.fx)o.fx();sfx('win');if(P)burst(P.x,P.y-30,60,['#ffe08a','#ffffff','#80c0ff'],220,1.2,-40);note(o.n+': done!'+(o.c?' +'+o.c.toLocaleString()+' coins (in the bank).':''),6);if(o.a)delete G.ql[k]}
 else{sfx('drop');note(o.n+': '+o.st[q.s].t,5)}save();return true}
const qlHit=(t,a)=>typeof t==='function'?t(a):t.includes(a.t);
/* are you in one of these lands (gCt)? */
const qlLand=c=>!c||!!P&&!!WO[P.zn]&&P.zn!==RLM&&c.includes(gCt(WO[P.zn][0]+P.x,WO[P.zn][1]+P.y));
function qlAdv(k,s,q,g,n){q.n=Math.min(g.n,q.n+n);QLC.t=0;if(q.n>=g.n){sfx('drop');if(!s.w)qlNext(k);else{note(QLS[k].n+': that\'s enough. Go back to '+qlNm(s.w)+'.',4);save()}}else splat(P.x,P.y-74,q.n+'/'+g.n+' '+g.m,'#ffe08a')}
/* you chopped, mined or caught n of item id yourself (the skills call it) */
function qlGet(id,n){if(!G||!G.ql)return;for(const k of QLO){const s=qlSt(k),q=qlQ(k);if(s&&s.gath&&q.n<s.gath.n&&s.gath.id.includes(id)&&qlLand(s.gath.ct))qlAdv(k,s,q,s.gath,n||1)}}
function qlKill(a){if(!G||!G.ql)return;for(const k of QLO){const s=qlSt(k),q=qlQ(k);if(s&&s.drop&&qlHit(s.drop.t,a)&&Math.random()<s.drop.p){const d=s.drop,n=(s.need.find(v=>v[0]===d.id)||[0,1])[1];if(hasN(d.id)<n){if(invAdd(d.id)){splat(P.x,P.y-60,iName(d.id)+' '+hasN(d.id)+'/'+n,'#ffe08a');if(hasN(d.id)>=n){sfx('drop');note(QLS[k].n+': that\'s all of it. Go back to '+qlNm(s.w)+'.',4)}}else note('Your inventory is full!',2)}}if(!s||!s.kill||q.n>=s.kill.n||!qlHit(s.kill.t,a)||!qlLand(s.kill.ct))continue;qlAdv(k,s,q,s.kill,1)}}
/* a few times a second (fogStep): have you reached the place? */
function qlTick(){if(!G||!G.ql||!P||!WO[P.zn])return;const o=WO[P.zn];for(const k of QLO){const s=qlSt(k),q=qlQ(k);if(!s||!s.go&&!s.auto||q.n>=1&&s.go)continue;if(s.go){const g=s.go;if(g.z!=null&&g.z!==P.zn||P.zn===RLM&&g.z!==RLM)continue;const x=g.z!=null?P.x:o[0]+P.x,y=g.z!=null?P.y:o[1]+P.y;if(Math.hypot(x-g.x,y-g.y)>(g.r||160))continue;q.n=1;QLC.t=0}
  if(!s.w)qlNext(k);else{sfx('drop');note(s.go.s||'You found '+s.go.m+'. Tell '+qlNm(s.w)+'.',5);save()}}}
/* where the step is, in plain world px, or null */
function qlWhere(k){const s=qlSt(k),q=qlQ(k);if(!s)return null;if(s.go&&q.n<1){if(s.go.z!=null){if(s.go.wx!=null)return[s.go.wx,s.go.wy,s.go.m];return null}return[s.go.hx||s.go.x,s.go.hy||s.go.y,s.go.m]}if(s.at&&!qlReady(k))return s.at;if(!s.w||!qlReady(k))return null;const n=qlNpc(s.w),o=n&&WO[n.z||0];if(!o)return s.wm||n&&qlDoor(n)||null;return[o[0]+n.x,o[1]+n.y,n.n]}
/* someone down in a dwarven hall: the way in is the gate on the surface */
function qlDoor(n){const h=DHZ(n.z)&&STL.find(q=>q.n===['Stonedeep','Hammerhold','Emberdelve'][n.z-DHZ0]);return h?[h.x,h.y,n.n+', in '+h.n]:null}
function qlMark(x0,y0,k,r){const L=[];if(!G||!G.ql)return L;for(const q of QLO){if(!qlOn(q))continue;const w=qlWhere(q);if(!w)continue;const x=x0+(w[0]-WX0)*k,y=y0+(w[1]-WY0)*k,R=r+Math.sin(performance.now()/300)*.6;ctx.fillStyle='#2a1604';ctx.beginPath();ctx.arc(x,y,R+1.6,0,7);ctx.fill();ctx.fillStyle='#ffd83a';ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();tx('!',x,y+R*.62,'#4a2a00',Math.round(R*1.9),'center');L.push({x,y,n:QLS[q].n+': '+w[2]})}return L}
const qlProg=k=>{const s=qlSt(k),q=qlQ(k),L=[];if(!s)return L;for(const [id,n] of s.need||[])L.push([Math.min(n,hasN(id))+'/'+n+' '+iName(id).toLowerCase(),hasN(id)>=n]);if(s.kill)L.push([Math.min(q.n,s.kill.n)+'/'+s.kill.n+' '+s.kill.m,q.n>=s.kill.n]);if(s.gath)L.push([Math.min(q.n,s.gath.n)+'/'+s.gath.n+' '+s.gath.m,q.n>=s.gath.n]);if(s.go)L.push([(q.n?'Found: ':'Find ')+s.go.m,q.n>=1]);return L};
function qlQuests(){const L=[];if(!G||!G.ql)return L;for(const k of QLO){const s=qlSt(k);if(!s)continue;const r=qlReady(k);L.push({h:QLS[k].n+' ('+(qlQ(k).s+1)+'/'+QLS[k].st.length+')',l:[s.t].concat(qlProg(k).map(p=>p[0])),d:r,s:r&&s.w?'Go to '+qlNm(s.w):null})}return L}
/* ---- talking about it: QLV = the line open on the villager's screen ---- */
let QLV=null;
const qlMenu=id=>qlAt(id).map(([k,m])=>[(m==='new'?'! Quest: ':m==='turn'?'? Finish: ':'Quest: ')+QLS[k].n,()=>{QLV=k}]);
const qlRw=o=>[].concat(o.rt||[],o.c?[o.c.toLocaleString()+' coins']:[],Object.entries(o.x||{}).map(([s,n])=>n.toLocaleString()+' '+SK[s]+' XP'),(o.r||[]).map(([id,n])=>(n>1?n+' x ':'')+iName(id))).join(', ');
function qlBox(){if(!QLV||state!=='shop'){QLV=null;return}const k=QLV,o=QLS[k],m=qlAt(tab).find(q=>q[0]===k);if(!m){QLV=null;return}
 for(let i=BT.length-1;i>=0;i--)if(BT[i].x<W)BT.splice(i,1);ctx.fillStyle='rgba(10,6,2,.6)';ctx.fillRect(-VX,0,VWD(),H);const x=120,w=560,s=qlSt(k)||o.st[0],nw=m[1]==='new',low=nw?qlLow(k):'',T=wrap(nw?o.s||s.s||s.t:s.s||s.t,62),R_=wrap('Reward: '+qlRw(o),66),pr=nw?[]:qlProg(k),h=150+T.length*18+pr.length*18+R_.length*14+(low?18:0)+(nw?0:18),y=Math.max(60,(H-h)/2-20);card(x,y,w,h,true);
 tx(o.n,x+w/2,y+30,'#ffd860',16,'center');tx(nw?'A quest from '+qlNm(o.g):'Step '+(qlQ(k).s+1)+' of '+o.st.length,x+w/2,y+48,'#b8a888',10,'center');let Y=y+74;T.forEach(l=>{tx(l,x+w/2,Y,'#fff',12,'center');Y+=18});Y+=4;
 if(!nw){tx(s.t,x+w/2,Y,'#ffe8a8',11,'center');Y+=18}pr.forEach(([t,ok])=>{tx((ok?'✓ ':'· ')+t,x+w/2,Y,ok?'#8fe08f':'#e8c890',12,'center');Y+=18});if(low){tx('Needs '+low,x+w/2,Y,'#ff9a7a',12,'center');Y+=18}R_.forEach(l=>{tx(l,x+w/2,Y,'#9fd0ff',11,'center');Y+=14});
 const by=y+h-44;if(nw){btn(x+w/2-150,by,140,32,'Take the quest',()=>{qlStart(k);if(!qlOn(k))return},'#3a6a30',!!low);btn(x+w/2+10,by,140,32,'Not now',()=>{QLV=null})}
 else{if(s.w===tab)btn(x+w/2-150,by,140,32,s.need?'Hand it over':'Tell them',()=>{if(qlNext(k)&&!qlOn(k))QLV=null},'#3a6a30',!qlReady(k));btn(x+w/2+(s.w===tab?10:-70),by,140,32,'Goodbye',()=>{QLV=null})}}
/* ---- the utility belt: Tobias by the lake ---- */
qlAdd('belt',{n:'The utility belt',g:'tr',lv:{hunt:10},x:{hunt:400,craft:400},rt:['a utility belt (2 potion slots, 3 tools)'],
 s:'You carry your potions loose in a bag? And your axe? Lad or lass, you need a belt! Bring me good hide and something to stitch it with.',
 fx(){if(!G.belt.t){G.belt.t=1;G.belt.p=[null,null]}},
 st:[{t:'Bring Tobias boar hides and bowstrings',s:'Boar hide, that\'s the stuff. Traps catch them best, but a blade will do.',w:'tr',need:[['h:boar:1',6],['F:string',4]]},
  {t:'Take the strap to Marcus for a buckle',s:'That Tobias sends everyone to me for buckles. Give me three iron bars and I\'ll beat you one that never opens by itself.',w:'sm',need:[['B:iron',3]]},
  {t:'Bring the buckled strap back to Tobias',s:'Ha! Look at that buckle. Hold still... there. Potions in front, tools on the side.',w:'tr'}]});
dcQuest(); /* the harder blessing (world/chapel.js) */
/* ---- end of quest-lines.js: more lines are in the files after it ---- */
