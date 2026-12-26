/* hard mode (the 1.0 plan; it2 2026-12-24, "start on 1-5" 2026-12-26): once a dungeon is cleared, Captain Garrick opens it again for players at the top
   of their game. Mode 'hard', dungeon `cur`. The same ten waves, but every monster is lifted to about Storm Peaks strength times HARDS (its health and
   damage, by its part: pool, mini-boss, boss), a mini-boss comes on waves 3, 6 and 9, and special attacks come twice as often. It pays more: coins and
   bones like the deepest dungeon's (coins x HARDC), rare drops and gems twice as often, and a bonus for the first hard clear of each.
   G.hcl[i] = 1 once cleared on hard. Part of the fight on every computer: + - * / and rnd only. mFight(e) is also what the weekly challenge uses */
const HARDS=[1,1.05,1.1,1.15,1.2,1.25,1.3,1.38,1.45,1.5],HARDC=2,HARDW=[3,6,9],HARDB=i=>10000+5000*i,hdOnM=()=>mode==='hard';
/* what a dungeon's monsters are like on average, by part: {p: [health, damage], m: mini-boss, b: boss} */
const DGST=AREAS.map(a=>{const K=[...new Set(a.pool.map(q=>q[0]))],av=f=>K.reduce((s,t)=>s+T[t][f],0)/K.length;return {p:[av('hp'),av('d')],m:[T[a.mini].hp,T[a.mini].d],b:[T[a.boss].hp,T[a.boss].d]}}),
 dPart=t=>T[t].boss?'b':T[t].mini?'m':'p';
/* a monster of dungeon i lifted to the stats w = {p, m, b}: [health x, damage x], never below what it already is times lo */
const mLift=(t,i,w,lo)=>{const k=dPart(t),o=DGST[i][k],z=j=>{const v=w[k][j]/o[j];return v>lo?v:lo};return [z(0),z(1)]};
const HARDM=AREAS.map((a,i)=>{const b=DGST[8],s=HARDS[i],w={p:[b.p[0]*s,b.p[1]*s],m:[b.m[0]*s,b.m[1]*s],b:[b.b[0]*s,b.b[1]*s]},o={};for(const t of [...a.pool.map(q=>q[0]),a.mini,a.boss])o[t]=mLift(t,i,w,1.1);return o});
/* health and damage of a monster in this fight, on top of its own */
const mFight=t=>mode==='hard'?(HARDM[cur]||{})[t]||[1,1]:mode==='week'?wkFight(t):[1,1],
 mHp=(t,v)=>{const k=mFight(t)[0];return k===1?v:Math.ceil(v*k)},mD=(t,v)=>{const k=mFight(t)[1];return k===1?v:Math.round(v*k)};
/* the level shown for a monster, and the combat level Garrick recommends */
const mLv=t=>mode==='hard'?Math.max(CL[t],[90,115,150][['p','m','b'].indexOf(dPart(t))]+cur*4):mode==='week'?Math.max(1,wkLvl()+[-6,12,35][['p','m','b'].indexOf(dPart(t))]):CL[t],hardRec=i=>Math.min(100,93+i);
/* what the first hard clear pays; then nothing more, the drops are the reason to come back */
function hardWon(){if(!Array.isArray(G.hcl))G.hcl=[];const first=!G.hcl[cur];G.hcl[cur]=1;return first?HARDB(cur):0}
/* the skull on Garrick's card: grey, or gold once cleared on hard */
function hardSkull(x,y,s,c){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,-1.5,6,0,7);ctx.fill();ctx.fillRect(-3.5,3,7,4);ctx.fillStyle='#1a0c08';ctx.beginPath();ctx.arc(-2.4,-1,1.7,0,7);ctx.arc(2.4,-1,1.7,0,7);ctx.fill();ctx.fillRect(-1.4,4.4,.8,2.6);ctx.fillRect(.6,4.4,.8,2.6);ctx.restore()}
