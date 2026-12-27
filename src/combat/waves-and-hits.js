/* Chaos (it2, 2026-12-06): endless waves of monsters (no bosses) from every dungeon you have cleared; each wave bigger and
   stronger, a mini-boss every 5th. Score per kill (deeper dungeons and later waves score more); coins, bones and XP as usual */
function spawnChaos(){
 revive();wave++;const L=MB.length?MB:[cur],n=Math.min(40,3+wave*2),sc=1+wave*0.08;
 for(let i=0;i<n;i++){const a=L[SR(0,L.length-1)],pl=AREAS[a].pool;addEnemy(pl[SR(0,pl.length-1)][0],sc).ai=a}
 let mn='';if(wave%5===0){const a=L[SR(0,L.length-1)];addEnemy(AREAS[a].mini,sc).ai=a;mn=T[AREAS[a].mini].nm}
 say('Chaos wave '+wave+(mn?': '+mn+'!':''),2.5);if(mn&&!quiet)sfx('boss')}
/* Boss Mayhem: dungeons whose boss you have beaten */
const beaten=()=>AREAS.map((a,i)=>i).filter(i=>G.clr[i]||G.kc[i]);
function spawnMayhem(){
 const L=MB;if(!L.length)return;const i=L[SR(0,L.length-1)],t=AREAS[i].boss;mN++;
 revive();addEnemy(t,1+.05*mN).ai=i;
 say('Boss '+mN+': '+T[t].nm+'!',2.5);sfx('boss');
}
/* the next boss comes sooner each time; an empty arena brings it in 3 s */
function mayhemTick(dt){
 mT-=dt;mE+=dt;
 if(!E.some(e=>T[e.t].boss)&&mT>3)mT=3;
 if(mT<=0){spawnMayhem();mT=Math.max(5,25*pw(.9,mN))*wdv('spawn')}
}
function splat(x,y,n,col,big){if(quiet)return;if(!SET.nums&&typeof n==='number')return; /* quiet: another place's fight (online) */S.push({x,y,n,t:0.9,col,b:big?1:0})}
function lvl(k){phXp(k);xpGot(k);lvl0(k);if(XPL)XPL[k]=G.xp[k];XPS[k]=G.xp[k]}
function lvl0(k){if(!isFinite(G.xp[k]))G.xp[k]=0;
 const past=()=>{if(!G.xpo||typeof G.xpo!=='object')G.xpo={};G.xpo[k]=(+G.xpo[k]||0)+Math.max(0,G.xp[k]);G.xp[k]=0}; /* past level 100 it keeps counting (ui/skill-board.js) */
 if(G.lv[k]>=MAXLV){G.lv[k]=MAXLV;past();return}
 while(G.lv[k]<MAXLV&&G.xp[k]>=need(G.lv[k],k)){
  G.xp[k]-=need(G.lv[k],k);G.lv[k]++;if(G.lv[k]>=MAXLV)past();
  let m;
  if(k==='hp')m='Hitpoints level '+G.lv.hp+'!';
  else if(k==='pray'){const u=PRAY.find(p=>p.lv===G.lv.pray);m='Prayer level '+G.lv.pray+'!'+(u?' Unlocked '+u.n+'!':'')}
  else if(k==='slay'){m='Bounty level '+G.lv.slay+'!';const b=BOSSQ.find(q=>q.slay===G.lv.slay);if(b)m+=' '+T[b.t].nm+' tasks unlocked!'}
  else if(k==='hunt'){m='Hunter level '+G.lv.hunt+'!';const u=Object.values(ANI).find(a=>a.lv===G.lv.hunt);if(u)m+=' You can hunt '+u.n.toLowerCase()+'s now!'}
  else if(k==='wc'){m='Woodcutting level '+G.lv.wc+'!';const u=Object.values(TREES).find(t=>t.lv===G.lv.wc),x=AXES.find(a=>a[1]===G.lv.wc);if(u)m+=' You can chop '+u.n.toLowerCase()+'s now!';if(x)m+=' You can use a '+x[0].toLowerCase()+'!'}
  else if(k==='cook'){m='Cooking level '+G.lv.cook+'!';const u=Object.values(COOKR).find(r=>r.lv===G.lv.cook);if(u)m+=' You can cook '+FOOD[ip(u.o)[1]].n.toLowerCase()+' now!'}
  else if(k==='fish'){m='Fishing level '+G.lv.fish+'!';const u=Object.entries(FISH).find(([,f])=>f.lv===G.lv.fish);if(u)m+=' You can catch '+u[1].n.toLowerCase()+' now!'}
  else if(k==='summ'){m='Summoning level '+G.lv.summ+'!';const u=FOLS.find(f=>f.lv===G.lv.summ);if(u)m+=u.nw?' Elowen has a quest for you!':' Unlocked '+u.n+'!';const c=FOLCAP.indexOf(G.lv.summ);if(c>0)m+=' Up to '+(c+1)+' followers!'}
  else if(k==='pharm'){m='Pharmacology level '+G.lv.pharm+'!';if(PHR.some(r=>r.lv===G.lv.pharm))m+=' A new potion to discover!';if(G.lv.pharm%15===0)m+=' One more dose from each brew!'}
  else m=SK[k]+' level '+G.lv[k]+'!'+(ST.includes(k)?' Max hit '+mh(k):''); /* only the combat skills have a max hit (it2: Mining said one) */
  if(state==='play')say(m,2.6);else note(m,3);sfx('level',300);lvlFw(G.lv[k]);talkEv('levelUp');
  fixHp();save();
 }
}
/* a hit's number in its dot; a critical's is bigger, with a gold rim */
function splDot(s){const r=s.b?15:10;if(s.b){ctx.fillStyle='#ffe070';ctx.beginPath();ctx.arc(s.x,s.y,r+2.5,0,7);ctx.fill()}ctx.fillStyle=s.col;ctx.beginPath();ctx.arc(s.x,s.y,r,0,7);ctx.fill();tx(String(s.n),s.x,s.y+(s.b?6:5),'#fff',s.b?17:13,'center')}
/* a slow unique's blow lands (it2, 2026-12-15: "i want them felling powerfull"), or a critical: the screen shakes, a deep thud, dust.
   For show, and only on the screen of the player who struck; Options > Screen shake turns the shaking off */
let HVHT=0;
function hvHit(p,s,x,y,crit){if(p!==P||quiet)return;const hv=WA(p,s).hv,n=performance.now();if(!hv&&!crit||n-HVHT<90)return;HVHT=n;
 if(hv){shake=Math.max(shake,s==='melee'?9:7);sfx('heavy',80);burst(x,y,16,['#f0e0b8','#b09a70','#7a6848','#ffffff'],210,.42,320);if(state==='play')FX.push({x,y,r:s==='melee'?40:30,t:.22,col:'#fff0c0'});else if(HV.length<80)HV.push({x,y,tx:x,ty:y,t0:n,s,c:'#fff0c0',ring:s==='melee'?40:30})}
 if(crit){sfx('crit',80);burst(x,y-14,12,['#fff0a0','#ffb0f0','#ffffff'],200,.35,60)}}
/* homing (WATK hg): a shot turns a little towards the nearest foe ahead of it, inside a narrow cone, so you still have to aim.
   Part of the fight: only + - * / and sqrt */
const HGD=230,HGC=.9,HGT=4;
const hgOk=e=>e.hp>0&&!(e.dead>0)&&!(e.intro>0)&&!(e.im>0)&&!(T[e.t]&&T[e.t].sv&&!(e.ck>0)); /* not at what can't be hurt now (a Vault boss behind its shield) */
function hgTurn(b,L,dt){const sp=Math.sqrt(b.vx*b.vx+b.vy*b.vy)||1,ux=b.vx/sp,uy=b.vy/sp;let t=null,td=HGD;
 for(const e of L){const dx=e.x-b.x,dy=e.y-b.y,d=Math.sqrt(dx*dx+dy*dy);if(d<td&&d>1&&(dx*ux+dy*uy)/d>HGC&&hgOk(e)&&!b.hit.includes(e.id)){td=d;t=e}}if(!t)return;
 const k=Math.min(1,dt*HGT),vx=ux+((t.x-b.x)/td-ux)*k,vy=uy+((t.y-b.y)/td-uy)*k,l=Math.sqrt(vx*vx+vy*vy)||1;b.vx=vx/l*sp;b.vy=vy/l*sp}
/* hit a foe. p = the player whose hit it is (a follower's owner). nb = burn tick (does not re-ignite).
   fol = hit by a follower: no armour specials, XP goes to Summoning */
function dmgE(e,s,base,p,nb,fol){
 if(e.hp<=0||e.intro>0||e.im>0)return;if(T[e.t].sv&&!(e.ck>0)){if(!nb)splat(e.x+R(-8,8),e.y-22,0,'#c8a050');return} /* a Vault boss's sand shield: nothing gets through */p=p||P;const K=p.kit;
 const weak=WEAK[eSt(e)]===s&&!T[e.t].mir;
 let mu=weak?1.5:1;if(T[e.t].hd)mu*=hdMul();if(e.t==='fone'&&foOpen())mu*=FOOP; /* a cursed keeper only bleeds for the greedy */if(K.slay&&K.slay.t===e.t)mu*=K.slay.m;if(!fol&&kHas(p,s,'exec')&&e.hp<e.max/2)mu*=1.4;const wc=!fol&&!nb&&WA(p,s).cr||0,crit=!fol&&kHas(p,s,'crit')&&rnd()<.2||wc>0&&rnd()<wc;if(crit)mu*=2;if(fol)mu*=FOLDMG;let d=Math.round(base*mu);if(weak&&d<1)d=1;
 if(d>0&&!fol&&kHas(p,s,'slow'))e.slow=2.5;if(d>0&&!nb&&!fol&&s==='ranged'&&kHas(p,'ranged','burn')){e.burn=3;e.bo=p.slot;e.bd=0;e.bk=0}
 if(d>0&&!nb&&!fol&&(kG(p,s,4)||WA(p,s).bu))gemFire(e,p,s);if(d>0&&!nb&&!fol&&WA(p,s).sl)e.slow=2.5;
 if(d>0&&!nb&&!fol&&(p.kit.w[s]==='bleed'||p.kit.w[s]==='dfire'||p.kit.w[s]==='poison')){e.burn=4;e.bo=p.slot;e.bd=Math.max(3,Math.round(p.kit.base[s]*.25));e.bk=p.kit.w[s]==='bleed'?1:p.kit.w[s]==='poison'?-1:0} /* the Elder Dragon's weapons */
 if(d>0&&!nb&&!fol&&!p.ghost&&s==='magic'&&kHas(p,'magic','sun'))p.hp=Math.min(p.max,p.hp+Math.max(1,Math.round(d*.1))); /* Pharaoh's Regalia */
 if(d>0&&!nb&&!fol&&s==='ranged'&&kHas(p,'ranged','storm')){let b=null,bd=120*120;for(const o of E)if(o!==e&&o.hp>0&&!(o.intro>0)){const q=(o.x-e.x)*(o.x-e.x)+(o.y-e.y)*(o.y-e.y);if(q<bd){bd=q;b=o}} /* Stormcaller: half damage to the nearest other foe */
  if(b){FX.push({x:b.x,y:b.y-20,r:22,t:.2,col:'#9ad0ff'});dmgE(b,s,Math.max(1,Math.round(base*.5)),p,true)}}
 const ar=(T[e.t].df||T[e.t].ht)&&!(e.ck>0);if(ar&&d>0)d=Math.max(1,Math.round(d*DFAR)); /* the Deepforge's bosses: rune armour, until the floor cracks it */
 e.hp-=d;e.flash=.1;if(d>0&&!nb)sfx('hit',60);if(d>0&&!nb&&!fol)hvHit(p,s,e.x,e.y,crit);
 splat(e.x+R(-8,8),e.y-22,d,d>0?(ar?'#6a7a8a':nb?'#e86a10':weak?'#e08a10':'#c0201c'):'#2a5fd0',crit);
 if(weak&&d>0&&!nb)splat(e.x,e.y-42,'Weak!','#fd6');if(crit&&d>0)splat(e.x,e.y-56,'Crit!','#f8f');
 if(d>0&&mine(p)){if(fol){G.xp.summ+=d*4/SLOW;lvl('summ');if(fol!==true)nfXp(fol,d)}else{G.xp[s]+=d*4/SLOW;G.xp.hp+=d*1.3/SLOW;lvl(s);lvl('hp');if(!nb)uqHit()}}
 if(d>0&&!nb&&fol&&fol!==true)nfHit(e,fol,d,p); /* what an elemental's hit does */
 if(e.hp<=0){
  const td=T[e.t];kills++;sfx('kill',60);
  if(!fol&&!p.ghost&&kHas(p,s,'blood'))p.hp=Math.min(p.max,p.hp+2);
  if(!fol&&!p.ghost&&kHas(p,s,'soul'))p.pr=Math.min(p.prMax,p.pr+2);
  /* every player's own bounty task counts the team's kills */
  if(earn()&&G.q&&G.q.t===e.t&&G.q.k<G.q.n){G.q.k++;if(G.q.k>=G.q.n){say('Bounty task complete! Report to Sir Aldric',3.5);save()}}
  /* it2: drops land where you can walk (a foe killed off the edge drops just inside it) */
  const dX=x=>cl(x,ab(0)+6,ab(1)-6),dY=y=>cl(y,ab(2)+6,ab(3)-6);
  if(mode!=='mayhem')D.push({id:NID++,x:dX(e.x),y:dY(e.y),k:'coin',life:28}); /* Mayhem pays at the end instead (mayhemPay) */
  if(td.boss||td.mini)D.push({id:NID++,x:dX(e.x+SR(-12,12)),y:dY(e.y+SR(-12,12)),k:'bbone',life:40});
  else if(rnd()<0.5)D.push({id:NID++,x:dX(e.x+SR(-12,12)),y:dY(e.y+SR(-12,12)),k:'bone',life:28});
  /* enemies don't drop food any more (it2, 2026-12-05): bring your own from Olwen, or catch and cook it */
  if(mode==='mayhem'){const ai=e.ai!=null?e.ai:cur;mC+=Math.round((td.boss?320:40)*(1+ai*.35))}
  if(mode==='chaos'){const ai=e.ai!=null?e.ai:cur,pt=Math.round((td.mini?60:10)*(1+ai*.5)*(1+wave*.1));mS+=pt;mK++;if(td.mini)splat(e.x,e.y-60,'+'+pt+' score','#f8a')}
  if(wkOn()){const pt=wkPts(e.t);mS+=pt;mK++;if(td.mini||td.boss)splat(e.x,e.y-60,'+'+pt+' score','#f8a')}
  if(td.boss&&mode==='mayhem'){const pt=Math.round(MPTS[e.t]*(e.sc||1));mK++;mS+=pt;splat(e.x,e.y-80,'+'+pt+' score','#f8a');if(earn())G.kc[e.ai!=null?e.ai:cur]++;rollDrops(e,DROP_RATE/2)}
  else if(e.t==='fone'){foFall(e);rollDrops(e,DROP_RATE)}
  else if(td.boss&&spOn()){if(!E.some(o=>o!==e&&T[o.t].boss&&o.hp>0)){if(earn())G.spk[cur]=(G.spk[cur]|0)+1;rollDrops(Object.assign({},e,{t:SPF[cur].boss}),DROP_RATE)}} /* the spire's bosses, the Deepforge's (two at once: the last one to fall has the drop) */
  else if(td.boss&&!wkOn()&&e.t===AREAS[cur].boss){if(earn())G.kc[cur]++;rollDrops(e,DROP_RATE*(hdOnM()?2:1))}
  if(!wkOn()){if(td.boss||td.mini)rollPet(e);mjDrop(e);shqDrop(e);crDrop(e)} /* the weekly challenge's are fitted to your level: no rare drops */
  bossDie(e); /* its last words: for show only */
  E.splice(E.indexOf(e),1);
 }
}
/* rare boss drop: every player rolls for their own, 1 in 20 per kill, one random piece of the boss's set or its weapon */
/* a player on a bounty task for this boss or mini-boss rolls at 1.25x the chance (it2, 2026-12-05) */
const taskUp=(q,e)=>q.kit.slay&&q.kit.slay.t===e.t&&(T[e.t].boss||T[e.t].mini)?1.25:1;
function capeDrop(q,e,id){FX.push({x:e.x,y:e.y,r:160,t:.5,col:'#ff7a1a'});burst(e.x,e.y,90,['#ff3a10','#ff9a20','#ffd040','#fff2a0'],260,1.4,80);
 if(!mine(q)){splat(e.x,e.y-70,pn(q)+': RARE DROP!','#ff9a20');rareLog(pn(q)+' got a rare drop!',id);return}
 runDrops.push(id);splat(e.x,e.y-70,'RARE DROP!','#ff9a20');lootAdd(id,e.x,e.y);rareLog('You got a rare drop! Open the box to see what it is.',id);save()}
function rollDrops(e,rate){
 for(const q of PL){if(!inF(q)||q.away)continue;
  {const bc=BCDROP[e.t];if(bc&&mine(q)&&!owned(bc))capeDrop(q,e,bc)}
  hqDrop(q,e); /* the house quest's deed (ui/shops.js) */
  {const br=BCROLL[e.t];if(br){const r=rnd();if(r<br[1]&&mine(q)&&!owned(br[0]))capeDrop(q,e,br[0])}} /* guaranteed until you own it (only this computer's save decides: no roll) */
  egRoll(q,e,rate/DROP_RATE);if(e.t==='htb5')riftRoll(q,e,rate/DROP_RATE);
  if(e.t==='fone'){for(const [r,L] of FOROLL)if(rnd()<r*taskUp(q,e)*kdv(q,'drop'))rareDrop(q,e,L[SR(0,L.length-1)]);continue} /* his weapons and his armour have odds of their own */
  if(rnd()>=rate*taskUp(q,e)*20/(spOn()?20:(q.kit.dc||[])[e.ai!=null?e.ai:cur]||20)*kdv(q,'drop'))continue;
  const L=BOSSDROP[e.t].filter(id=>!id.startsWith('d:b')),id=L[SR(0,L.length-1)];rareDrop(q,e,id);
 }
}
function rareDrop(q,e,id){
  FX.push({x:e.x,y:e.y,r:110,t:.3,col:'#ffd84a'});burst(e.x,e.y,40,['#ffd84a','#fff2a0'],200,1,60);
  if(!mine(q)){if(q!==P){splat(e.x,e.y-64,pn(q)+': RARE DROP!','#ffd84a');rareLog(pn(q)+' got a rare drop!',id)}return}
  runDrops.push(id);
  splat(e.x,e.y-64,'RARE DROP!','#ffd84a');lootAdd(id,e.x,e.y);rareLog('You got a rare drop! Open the box to see what it is.',id);
  save();
}
/* the magic specials (it2, 2026-12-14: "fireworks go off when you level up, so change the look of the magic special; each unique should have
   a unique special that does different things"). Every staff's special is an arcane nova: a rune circle at the target pulls in and bursts.
   Each unique staff has its own (MSP, by the staff's tier). mSpec is part of the fight (online too): SR / dsin / dcos and + - * / sqrt only.
   o = {L: the foes, r: a foe's size, hit(foe, n), W: [x0, x1, y0, y1] the bounds}. It returns what mspFx draws */
const MSP={4:{n:'Grave feast',d:'a smaller blast that heals you for 40% of the damage it does'},5:{n:'Glacial burst',d:'a wide blast of ice that slows every foe it hits for 6 s'},
 6:{n:'Solar lance',d:'a sunbeam through every foe in a long line that sets them alight'},7:{n:'Meteor',d:'a huge, heavy blast that sets foes burning'},
 15:{n:'Lunar ward',d:'a smaller blast, and a moon shield that halves the damage you take for 6 s'},16:{n:'Starfall',d:'seven falling stars around where you aim'}};
const mspK=p=>{const k=p.kit.eq.magic;return MSP[k]?k:0};
function mSpec(p,x,y,m,o){const k=mspK(p),R_=e=>o.r(e),pts=[];let dealt=0,hits=0;
 const dm=f=>SR(Math.floor(m*.4*f),Math.ceil(m*1.2*f)),
  area=(cx,cy,r,f,fx)=>{for(const e of o.L.slice()){if(e.dead>0)continue;const dx=e.x-cx,dy=e.y-cy,rr=r+R_(e);if(dx*dx+dy*dy<rr*rr){if(fx)fx(e);const n=dm(f);o.hit(e,n);dealt+=n;hits++}}},
  burn=(s,f)=>e=>{e.burn=s;e.bo=p.slot;e.bd=Math.max(3,Math.round(m*f));e.bk=0};
 if(k===4){area(x,y,110,.6);const h=Math.min(Math.round(dealt*.4),Math.ceil(p.max-p.hp));if(h>0&&!p.ghost){p.hp+=h;splat(p.x,p.y-34,'+'+h,'#4c4')}}
 else if(k===5)area(x,y,130,.8,e=>{e.slow=6});
 else if(k===6){const [ux,uy]=unit(x-p.x,y-p.y),L_=480;for(const e of o.L.slice()){if(e.dead>0)continue;const vx=e.x-p.x,vy=e.y-p.y,t=vx*ux+vy*uy,px=vx-ux*t,py=vy-uy*t,w=26+R_(e);
   if(t>0&&t<L_&&px*px+py*py<w*w){burn(3,.12)(e);const n=dm(1);o.hit(e,n);dealt+=n;hits++}}pts.push([p.x+ux*L_,p.y+uy*L_])}
 else if(k===7)area(x,y,150,1.3,burn(4,.2));
 else if(k===15){area(x,y,100,.6);p.wd=6}
 else if(k===16){for(let i=0;i<7;i++){const a=i*.8976+SR(0,40)/100,r=SR(30,140),cx=cl(x+dcos(a)*r,o.W[0],o.W[1]),cy=cl(y+dsin(a)*r,o.W[2],o.W[3]);pts.push([cx,cy]);area(cx,cy,55,.55)}}
 else area(x,y,100,1);
 if(hits&&!p.ghost&&k!==4&&p.kit.w.magic==='drain'){const h=Math.min(3,hits,Math.ceil(p.max-p.hp));if(h>0){p.hp+=h;splat(p.x,p.y-34,'+'+h,'#4c4')}} /* life drain, as before */
 return {k,pts}}
/* how each special looks and sounds (for show only): particles and rings, in the fight or out in the world */
function mspFx(p,x,y,r){const z=state==='play'?null:p.zn,tag=fn=>{const a=PRT.length,b=FX.length;fn();if(z!=null){for(let i=a;i<PRT.length;i++)PRT[i].wz=z;for(let i=b;i<FX.length;i++)FX[i].wz=z}},
  lt=(d,fn)=>later(d,()=>tag(fn));tag(()=>mspFx0(p,x,y,r,lt))}
/* out in the world they're tagged with the zone (wz) and drawn over the land by mspWorld */
function mspFx0(p,x,y,r,later){const k=r.k,P_=(o)=>PRT.push(Object.assign({vx:0,vy:0,g:0,sz:2.5},o)),ring=(cx,cy,rr,c,d)=>d?later(d,()=>FX.push({x:cx,y:cy,r:rr,t:.3,col:c})):FX.push({x:cx,y:cy,r:rr,t:.3,col:c}),
  streak=(x0,y0,x1,y1,c,n)=>{for(let i=0;i<n;i++){const q=i/n;P_({x:x0+(x1-x0)*q,y:y0+(y1-y0)*q,t:.12+q*.18,t0:.3,col:c})}},
  implode=(cx,cy,rr,cs,n,T_)=>{for(let i=0;i<n;i++){const a=i*Math.PI*2/n,c=Math.cos(a),s=Math.sin(a);P_({x:cx+c*rr,y:cy+s*rr,vx:-c*rr/T_,vy:-s*rr/T_,t:T_,t0:T_,col:cs[i%cs.length],sz:3})}};
 if(k===4){implode(x,y,110,['#7dff9a','#3a8a4a','#c8ffd0'],24,.3);later(.3,()=>{burst(x,y,36,['#7dff9a','#2a6a3a','#e0ffe0'],200,.8);for(let i=0;i<14;i++){const q=Math.random();P_({x:x+(Math.random()-.5)*60,y:y+(Math.random()-.5)*60,vx:(p.x-x)*1.6,vy:(p.y-30-y)*1.6,t:.6,t0:.6,col:q<.5?'#7dff9a':'#ffffff'})}});ring(x,y,110,'#5ce08a',.3);sfx('summon')}
 else if(k===5){implode(x,y,130,['#bfefff','#5cc8ff','#ffffff'],28,.25);later(.25,()=>{burst(x,y,50,['#bfefff','#ffffff','#5cc8ff'],260,1,40);for(let i=0;i<10;i++){const a=i*.628;P_({x,y,vx:Math.cos(a)*300,vy:Math.sin(a)*300,t:.35,t0:.35,col:'#e8faff',sz:4})}});ring(x,y,130,'#9ae0ff',.25);ring(x,y,80,'#ffffff',.35);sfx('frost')}
 else if(k===6){const [ex,ey]=r.pts[0];for(let i=0;i<40;i++){const q=i/40;P_({x:p.x+(ex-p.x)*q+(Math.random()-.5)*8,y:p.y+(ey-p.y)*q+(Math.random()-.5)*8,vx:(Math.random()-.5)*40,vy:(Math.random()-.5)*40,t:.35+Math.random()*.2,t0:.5,col:i%3?'#ffd84a':'#fff6c0',sz:3.5})}
  for(let i=1;i<6;i++)ring(p.x+(ex-p.x)*i/6,p.y+(ey-p.y)*i/6,22,'#ffb030',i*.03);sfx('beam')}
 else if(k===7){streak(x-120,y-240,x,y,'#ffb040',18);later(.3,()=>{burst(x,y,70,['#ff5a1a','#ffb030','#fff0a0','#5a2a1a'],320,1.1,80);shake=Math.max(shake,10)});ring(x,y,150,'#ff7a2a',.3);ring(x,y,90,'#fff0a0',.38);sfx('meteor')}
 else if(k===15){implode(x,y,100,['#c8d8ff','#8aa0e8','#ffffff'],22,.3);later(.3,()=>burst(x,y,32,['#c8d8ff','#ffffff','#8aa0e8'],200,.8));ring(x,y,100,'#b0c8ff',.3);ring(p.x,p.y,40,'#c8d8ff',.1);sfx('summon')}
 else if(k===16){r.pts.forEach(([cx,cy],i)=>later(i*.09,()=>{streak(cx+60,cy-200,cx,cy,'#fff6c0',12);later(.25,()=>{burst(cx,cy,22,['#ffe890','#ffffff','#9ab8ff'],200,.7);FX.push({x:cx,y:cy,r:55,t:.3,col:'#ffe890'});sfx('hit',30)})}));sfx('nova')}
 else{streak(p.x,p.y-14,x,y,'#c0b0ff',14);implode(x,y,100,['#8a7cff','#c0b0ff','#5cf0ff'],28,.3);later(.3,()=>{burst(x,y,44,['#8a7cff','#c0b0ff','#5cf0ff','#ffffff'],240,.9);for(let i=0;i<8;i++){const a=i*.785;P_({x,y,vx:Math.cos(a)*260,vy:Math.sin(a)*260,t:.3,t0:.3,col:'#ffffff',sz:3})}});ring(x,y,100,'#a090ff',.3);ring(x,y,60,'#e0d8ff',.4);sfx('nova')}}
function mspWorld(){if(!PRT.some(q=>q.wz!=null)&&!FX.some(q=>q.wz!=null))return;const ox=OX3,oy=OY3;
 for(const f of FX){if(f.wz==null||!WO[f.wz])continue;OX3=WO[f.wz][0];OY3=WO[f.wz][1];{const [a,b]=hlOff(OX3+f.x,OY3+f.y);OX3+=a;OY3+=b}G3();ctx.globalAlpha=f.t/.3;ctx.strokeStyle=f.col;ctx.fillStyle=f.col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(1-f.t/.3*.6),0,7);ctx.globalAlpha=f.t/.3*.35;ctx.fill();ctx.globalAlpha=f.t/.3;ctx.stroke()}
 for(const q of PRT){if(q.wz==null||!WO[q.wz])continue;OX3=WO[q.wz][0];OY3=WO[q.wz][1];{const [a,b]=hlOff(OX3+q.x,OY3+q.y);OX3+=a;OY3+=b}G3();ctx.globalAlpha=Math.max(0,Math.min(1,q.t/q.t0*1.4));ctx.strokeStyle=q.col;ctx.lineWidth=q.sz*.6;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(q.x-q.vx*.04,q.y-q.vy*.04);ctx.stroke();ctx.fillStyle=q.col;ctx.fillRect(q.x-q.sz/2,q.y-q.sz/2,q.sz,q.sz)}
 ctx.globalAlpha=1;OX3=ox;OY3=oy;G3()}
function boom(x,y,r,m,big,p){
 FX.push({x,y,r,t:.3,col:big?'#8cf':'#59f'});let hits=0;
 for(const e of E.slice())if(dist(e.x,e.y,x,y)<r+T[e.t].r){dmgE(e,'magic',big?SR(Math.floor(m*.4),Math.ceil(m*1.2)):SR(0,m),p);hits++}
 if(hits&&!p.ghost&&p.kit.w.magic==='drain'){const h=Math.min(3,hits,Math.ceil(p.max-p.hp));if(h>0){p.hp+=h;splat(p.x,p.y-34,'+'+h,'#4c4')}}
}
function arrowBlast(x,y,e0,p,r){r=r||42;
 FX.push({x,y,r,t:.3,col:'#f80'});
 for(const o of E.slice())if(o!==e0&&dist(o.x,o.y,x,y)<r+T[o.t].r)dmgE(o,'ranged',SR(0,Math.ceil(kMh(p,'ranged')/2)),p);
}
function fire(p,spec){
 if(p.sh)return;if(HTP)htRec(p); /* it2: with your weapon away (style clicked off) you can't attack: pick a style first */const s=p.style,[ux,uy]=unit(p.tx-p.x,p.ty-p.y),m=kMh(p,s);p.sa=Math.atan2(uy,ux); /* sa is only for drawing */
 if(s!=='melee'&&mine(p))ammoUse(s); /* your own save only: the shot already has its damage from your kit */
 if(s==='melee'){
  const cv_=p.kit.w.melee==='cleave',wk=spec?-1:p.kit.eq.melee,ga=!spec&&kG(p,'melee',2),ca=!spec&&WA(p,'melee').ca!=null?WA(p,'melee').ca-(ga?.3:0):!spec&&WA(p,'melee').ci?-1.01:wk===5?(ga?.4:.75):cv_?(ga?-.5:0):ga?0:.5 /* cosine of the half-arc */,kb=cv_?18:10,range=spec?95:WA(p,'melee').rg?WA(p,'melee').rg:wk===5?120:cv_?70:62,mm=spec?m:wDm(p,'melee',m),hitI=[],wa=spec?{}:WA(p,'melee');
  p.swing=p.swT=spec?.36:.18;p.spec_=spec;p.arc=!spec&&WA(p,'melee').ar?WA(p,'melee').ar+(ga?.3:0):!spec&&WA(p,'melee').ci?Math.PI:ga?(wk===5?1.16:cv_?Math.PI*2/3:Math.PI/2):wk===5?Math.PI/5:cv_?Math.PI/2:Math.PI/3;p.rng=range;sfx(spec?'specm':wa.hv?'heave':'swing');
  if(wk===6)FX.push({x:p.x+ux*34,y:p.y+uy*34,r:24,t:.2,col:'#8a5ad0'});if(wk===7)FX.push({x:p.x+ux*36,y:p.y+uy*36,r:20,t:.25,col:'#e03020'});if(wk===5)FX.push({x:p.x+ux*100,y:p.y+uy*100,r:14,t:.2,col:'#5ac8e8'});
  if(spec){FX.push({x:p.x,y:p.y,r:range,t:.3,col:'#ffd84a'});later(.12,()=>burst(p.x,p.y,26,['#ffd84a','#fff2a0','#ffffff'],260,.45))}
  if(!spec&&kHas(p,'melee','quake')&&(p.qc=(p.qc||0)+1)%4===0){FX.push({x:p.x,y:p.y,r:120,t:.3,col:'#fa4'});for(const e of E.slice())if(dist(e.x,e.y,p.x,p.y)<120+T[e.t].r)dmgE(e,'melee',SR(0,m),p)}
  for(const e of E.slice()){
   const dx=e.x-p.x,dy=e.y-p.y,d=Math.sqrt(dx*dx+dy*dy);
   if(d<range+T[e.t].r&&(spec||d===0||(dx*ux+dy*uy)/d>ca)){
    for(let k=0;k<(spec||wk===7||wa.tw?2:1);k++)dmgE(e,'melee',SR(0,mm),p);hitI.push(e.id);
    if(d>0){e.x+=dx/d*kb;e.y+=dy/d*kb}else e.x+=kb;
   }
  }
  if(wk===4){FX.push({x:p.x,y:p.y,r:82,t:.3,col:'#c8902a'});for(const e of E.slice())if(!hitI.includes(e.id)&&dist(e.x,e.y,p.x,p.y)<82+T[e.t].r)dmgE(e,'melee',SR(0,Math.max(1,Math.round(m*.5))),p)} /* the Cleaver's shockwave */
  if(wa.er&&hitI.length&&rnd()<wa.er){const x=p.x+ux*46,y=p.y+uy*46;dfBurst(x,y,DFER);for(const e of E.slice())if(dist(e.x,e.y,x,y)<DFER+T[e.t].r)dmgE(e,'melee',SR(1,Math.max(1,Math.round(m*.6))),p)} /* the Slagbreaker: the ground erupts */
  if(!spec&&WA(p,'melee').lw)PB.push({id:NID++,x:p.x+ux*20,y:p.y+uy*20,vx:ux*430,vy:uy*430,s:'melee',life:.5,pierce:99,o:p.slot,hit:hitI.slice(),dm:WA(p,'melee').lw,vk:'leaf'}); /* the Galeleaf blade: every slash sends a leaf wave on */
 }else if(s==='ranged'){
  const wk=spec?-1:p.kit.eq.ranged,wa=spec?{}:WA(p,'ranged'),n=spec?5:wa.fan>1?wa.fan:wk===5||wa.fan?3:wk===7?2:(kHas(p,'ranged','multi')?2:1),bl=p.kit.w.ranged==='blast';
  for(let i=0;i<n;i++){const o=spec?(i-2)*.14:wk===5||wa.fan?(i-(n-1)/2)*(wa.fs||.22):wk===7?0:(n===2?(i-.5)*.16:0),c=dcos(o),sn=dsin(o),off=wk===7?(i-.5)*14:0,v=wa.v||(wk===6?640:520);
   PB.push({id:NID++,x:p.x-uy*off,y:p.y+ux*off,vx:(ux*c-uy*sn)*v,vy:(ux*sn+uy*c)*v,s,life:wa.bn||wa.lf||bowLife(p),fr:wa.far?wa.lf:0,bn:wa.bn?1:0,pierce:(kHas(p,'ranged','pierce')?1:0)+(wk===6?1:0)+(wa.pc||0)+(!spec&&kG(p,'ranged',8)?1:0),gb:!spec&&kG(p,'ranged',1)?1:0,blast:bl,sp:spec,o:p.slot,hit:[],dm:wa.dm||1,hg:!!wa.hg,ch:wk===6,rad:wa.rad||0,kb:wa.kb||0,vk:wa.vk?wa.vk:spW('ranged',wk)?(spWF('ranged',wk)?'star':'thorn'):wk===4?'flame':wk===5?'silk':wk===6?'bolt':''})}
  if(wa.ec)PB.push({id:NID++,x:p.x-ux*70,y:p.y-uy*70,vx:ux*(wa.v||520),vy:uy*(wa.v||520),s,life:.95,pierce:wa.pc||0,o:p.slot,hit:[],dm:ECHD,hg:!!wa.hg,vk:wa.vk,gh:1}); /* it comes from behind you, so it lands just after */
  sfx(spec?'specr':'bow');
 }else{
  if(spec){const x=cl(p.tx,ab(0),ab(1)),y=cl(p.ty,ab(2),ab(3)),r=mSpec(p,x,y,m,{L:E,r:e=>T[e.t].r,hit:(e,n)=>dmgE(e,'magic',n,p),W:[ab(0),ab(1),ab(2),ab(3)]});if(!quiet)mspFx(p,x,y,r)} /* ab: the keep is bigger than an arena */
  else if(WA(p,'magic').swp){if(mSweep(p,ux,uy,m,E,e=>T[e.t].r,(e,n)=>dmgE(e,'magic',n,p))&&!quiet)sfx('hit',60);if(!quiet)swShow(p,ux,uy);sfx('heave')}
  else{const wk=p.kit.eq.magic,sw=spW('magic',wk),v=WA(p,'magic').v?WA(p,'magic').v:sw?380:wk===4?260:wk===5?430:wk===6?1000:wk===7?250:340;
   for(const [fx,fy] of mFan(WA(p,'magic'),ux*v,uy*v))for(const [vx,vy] of gemSplit(p,fx,fy))PB.push({id:NID++,x:p.x,y:p.y,vx,vy,gb:(kG(p,'magic',1)?1:0)+(WA(p,'magic').jp||0),s,life:sw?WA(p,'magic').bn:WA(p,'magic').lf?WA(p,'magic').lf:wk===4?1.8:wk===6?.32:wk===7?1.6:1.1,bn:sw?1:0,o:p.slot,hit:[],dm:(WA(p,'magic').dm||1)*(kG(p,'magic',16)?GSPLD:1),hm:wk===4,hg:!!WA(p,'magic').hg,sl:wk===5,bm:wk===6,pierce:wk===6?99:WA(p,'magic').pc||0,rad:wk===7?70:WA(p,'magic').rad||0,vk:WA(p,'magic').vk?WA(p,'magic').vk:sw?(spWF('magic',wk)===1?'moon':'starb'):wk===4?'skull':wk===5?'ice':wk===6?'beam':''});{const wa=WA(p,'magic');if(wa.ec)PB.push({id:NID++,x:p.x-ux*60,y:p.y-uy*60,vx:ux*v,vy:uy*v,s,life:1.25,o:p.slot,hit:[],dm:ECHD,hg:!!wa.hg,pierce:wa.pc||0,rad:wa.rad||0,vk:wa.vk,gh:1})}sfx('cast')}
 }
}
const GODC='#c080ff'; /* a hit god mode took for you */
function hurtPlayer(p,n,kind,src){
 if(!p||p.ghost||p.left||OVER)return;if(HDP&&inF(p)&&n>0)n=Math.round(n*(1+HDGD*HDP.gr)); /* the Hoard: greed makes everything hit harder */
 if(p.kit.full&&p.kit.full.sp==='shade'&&p.style==='melee'&&rnd()<.25){splat(p.x,p.y-30,'Miss','#aab');return} /* Shadowsteel */
 if(kPA(p,'prot'))n=Math.floor(n*0.5);else if(kPA(p,'iron'))n=Math.floor(n*0.3);if(p.wd>0)n=Math.floor(n*.5); /* the Lunar ward */
 n=Math.floor(n*(1-(p.kit.dv[kind]||0)));if(p.kit.tk)n=Math.floor(n*(1-p.kit.tk));if(kDragon(p))n=Math.floor(n*.6);if(src&&kHas(p,'melee','thorn'))dmgE(src,'melee',SR(1,4),p);
 n=Math.round(n*kdv(p,'diff'));let gn=0;if(kdv(p,'god')){gn=n;n=0} /* dev: difficulty, god mode (it2: you still see what it would have done, in GODC) */
 p.hp-=n;p.flash=0.12;if(n>0&&p===P){sfx('hurt',120);TPHIT=performance.now()}
 splat(p.x+R(-6,6),p.y-30,gn>0?gn:n,gn>0?GODC:n>0?'#c0201c':'#2a5fd0');
 if(n>0&&p===P)shake=Math.max(shake,n>6?8:3);
 if(p.hp<=0){p.hp=0;p.ghost=true;p.pray=false;p.swing=0;FX.push({x:p.x,y:p.y,r:40,t:.3,col:'#aaa'});if(NP>1)splat(p.x,p.y-44,pn(p)+' is down!','#ddd')}
}
/* boss pets: each player's pet (p.pt) follows them and fights, like a follower that can't be hurt.
   Its hits give Summoning XP; its max hit grows with Summoning. In the lockstep sim, so seeded and exact maths only */
const petMh=p=>Math.max(1,Math.round(1+p.kit.slv*.3));
function updatePets(dt){
 for(const p of PL){if(!inF(p))continue;const i=p.kit.pet;
  if(!(i>=0&&i<PETS.length)){p.pt=null;continue}
  if(!p.pt||p.pt.i!==i)p.pt={i,x:p.x-24,y:p.y+10,cd:1,sw:0,sa:0,wob:0};
  const q=p.pt,s=petS(i),d=FOLS[ST.indexOf(s)],mh=petMh(p);q.cd-=dt;q.sw-=dt;q.wob+=dt*6;
  let t=null,td=1e9,gx=null,gy=null;
  const kg=KG(); /* it2 (2026-12-09): in the keep a pet stays near you, behind the walls: only foes close to you it can see, and back to you if it gets left behind */
  if(kg&&dist(p.x,p.y,q.x,q.y)>170){[q.x,q.y]=kClamp(p.x,p.y,p.x-18,p.y+8,8)}
  if(!p.ghost&&!p.away)for(const e of E){if(kg&&(dist(e.x,e.y,p.x,p.y)>220||kHit(q.x,q.y,e.x,e.y)))continue;const r=dist(e.x,e.y,q.x,q.y);if(r<td){td=r;t=e}}
  if(t){
   const [ux,uy]=unit(t.x-q.x,t.y-q.y);
   if(s==='melee'){
    if(td>T[t.t].r+12){gx=t.x;gy=t.y}
    else if(q.cd<=0){q.cd=d.cd;q.sw=.18;q.sa=Math.atan2(uy,ux);dmgE(t,'melee',SR(0,mh),p,false,true)}
   }else{
    if(td>d.rng){gx=t.x;gy=t.y}else if(td<d.rng*.55){gx=q.x-ux*50;gy=q.y-uy*50}
    if(q.cd<=0&&td<d.rng+40){q.cd=d.cd;q.sa=Math.atan2(uy,ux);const v=s==='ranged'?450:300;PB.push({id:NID++,x:q.x,y:q.y,vx:ux*v,vy:uy*v,s,life:1,fol:1,fm:mh,o:p.slot,hit:[]})}
   }
  }else if(dist(p.x,p.y,q.x,q.y)>44){gx=p.x-24;gy=p.y+10}
  if(gx!==null){const [ux,uy]=unit(gx-q.x,gy-q.y);if(kg)[q.x,q.y]=kClamp(q.x,q.y,q.x+ux*170*dt,q.y+uy*170*dt,8);else{q.x+=ux*170*dt;q.y+=uy*170*dt}}
  q.x=cl(q.x,ab(0),ab(1));q.y=cl(q.y,ab(2),ab(3));
 }
}
/* a pet drop: every player rolls for their own. A pet you already have goes to the pet house in your home */
function rollPet(e){
 const i=PETS.findIndex(q=>q.t===e.t);if(i<0)return;const rate=petRate(e.t);
 for(const q of PL){if(!inF(q)||q.away)continue;
  if(rnd()>=rate*taskUp(q,e))continue;
  FX.push({x:e.x,y:e.y,r:90,t:.3,col:'#9fe8ff'});burst(e.x,e.y,30,['#9fe8ff','#ffffff'],180,1,60);
  if(!mine(q)){if(q!==P){splat(e.x,e.y-78,pn(q)+': PET DROP!','#9fe8ff');rareLog(pn(q)+' got a pet drop!','e:'+i)}continue}
  const id='e:'+i;runDrops.push(id);
  splat(e.x,e.y-78,'PET DROP!','#9fe8ff');lootAdd(id,e.x,e.y);rareLog('You got a pet drop! Open the box to see who it is.',id);
  save();
 }
}
/* followers (Summoning): f.o is the owner's slot */
function summon(p,i){
 const f=FOLS[i],me=p===P;if(!f||p.ghost||OVER)return;
 const nq=f.nw?nfOf(p,i):null,ns=f.nw?nfSt(i,nq):null,cost=ns?ns.cost:f.cost;
 if(f.nw){if(!nq)return me&&note('High Priestess Elowen at Moonshadow Abbey gives a quest for the '+f.n.toLowerCase()+'.',3)}
 else if(p.kit.slv<f.lv)return me&&note('You need Summoning level '+f.lv+' for a '+f.n+'.');
 const cap=kFolCap(p);if(F.filter(x=>x.o===p.slot).length>=cap)return me&&note('You can only have '+cap+' follower'+(cap>1?'s':'')+' at once. Train Summoning for more.',2.5);
 if(p.pr<cost)return me&&note('You need '+cost+' prayer points to summon a '+f.n+'.',2);
 if(me&&earn()){G.xp.pray+=Math.min(p.pr,cost)*PDXP;lvl('pray')}p.pr-=cost;if(p.pr<=0){p.pr=0;p.pray=false}
 const hp=ns?ns.hp:Math.round(f.hp+f.hpl*p.kit.slv),a=rnd()*7;
 F.push({id:NID++,o:p.slot,k:i,x:cl(p.x+dcos(a)*30,ab(0),ab(1)),y:cl(p.y+dsin(a)*30,ab(2),ab(3)),hp,max:hp,cd:.6,flash:0,wob:R(0,6),sw:0,sa:0,mh:ns?ns.mh:Math.max(1,Math.round(f.mh+f.mhl*p.kit.slv)),sp:ns?ns.sp:1});
 FX.push({x:p.x,y:p.y,r:44,t:.3,col:f.col});splat(p.x,p.y-44,f.n+'!',f.col);sfx('summon');burst(p.x,p.y,18,[f.col,'#ffffff'],120,.5);
 if(me&&earn()){G.xp.summ+=cost/SLOW;lvl('summ');save()}
}
function hurtFol(f,n){
 if(f.hp<=0)return;n=nfHurt(f,n);f.hp-=n;f.flash=.12;splat(f.x+R(-5,5),f.y-24,n,n>0?'#c0201c':'#2a5fd0');
 if(f.hp<=0&&!nfRise(f)){FX.push({x:f.x,y:f.y,r:30,t:.3,col:FOLS[f.k].col});splat(f.x,f.y-34,FOLS[f.k].n+' fades','#aaa')}
}
const CLERR=160; /* the spirit cleric's reach for healing other summons */
function updateFol(dt){
 for(const f of F){
  const d=FOLS[f.k],ow=PL[f.o];f.cd-=dt;f.flash-=dt;f.sw-=dt;f.wob+=dt*6;
  let t=null,td=1e9,gx=null,gy=null;
  if(d.role==='heal'){
   if(ow&&dist(ow.x,ow.y,f.x,f.y)>45){gx=ow.x-30;gy=ow.y+10}
   /* it2: it also heals every other summon (yours or a teammate's) within CLERR, the same amount */
   if(f.cd<=0&&ow){const h=Math.round(d.hl+d.hll*ow.kit.slv),fs=F.filter(g=>g!==f&&g.hp>0&&g.hp<g.max&&dist(g.x,g.y,f.x,f.y)<CLERR),me=inF(ow)&&!ow.ghost&&ow.hp<ow.max;
    if(me||fs.length){f.cd=d.cd;f.sw=.4;
     if(me){ow.hp=Math.min(ow.max,ow.hp+h);splat(ow.x,ow.y-40,'+'+h,'#7fe07f');FX.push({x:ow.x,y:ow.y,r:26,t:.3,col:'#bfffb0'})}
     for(const g of fs){g.hp=Math.min(g.max,g.hp+h);splat(g.x,g.y-30,'+'+h,'#7fe07f');FX.push({x:g.x,y:g.y,r:22,t:.3,col:'#bfffb0'})}}}
   if(gx!==null){const [ux,uy]=unit(gx-f.x,gy-f.y);f.x+=ux*150*dt;f.y+=uy*150*dt}
   f.x=cl(f.x,ab(0),ab(1));f.y=cl(f.y,ab(2),ab(3));continue}
  for(const e of E){const q=dist(e.x,e.y,f.x,f.y);if(q<td){td=q;t=e}}
  if(t){
   const [ux,uy]=unit(t.x-f.x,t.y-f.y);
   if(d.s==='melee'){
    if(td>T[t.t].r+14){gx=t.x;gy=t.y}
    else if(f.cd<=0){f.cd=d.cd/(f.sp||1);f.sw=.18;f.sa=Math.atan2(uy,ux);dmgE(t,'melee',SR(0,f.mh),ow,false,d.nw?f.k:true)}
   }else{
    if(td>d.rng){gx=t.x;gy=t.y}else if(td<d.rng*.55){gx=f.x-ux*50;gy=f.y-uy*50}
    if(f.cd<=0&&td<d.rng+40){f.cd=d.cd/(f.sp||1);if(d.nw)f.sw=.18;f.sa=Math.atan2(uy,ux);const v=d.s==='ranged'?450:300;PB.push({id:NID++,x:f.x,y:f.y,vx:ux*v,vy:uy*v,s:d.s,life:1,fol:1,fm:f.mh,o:f.o,hit:[],...(d.nw?{nk:f.k,vk:d.vk}:{})})}
   }
  }else if(ow&&dist(ow.x,ow.y,f.x,f.y)>50){gx=ow.x;gy=ow.y}
  if(gx!==null){const [ux,uy]=unit(gx-f.x,gy-f.y),v=d.mv||150;f.x+=ux*v*dt;f.y+=uy*v*dt}
  for(const o of F){if(o===f)continue;const ox=f.x-o.x,oy=f.y-o.y,od=Math.sqrt(ox*ox+oy*oy);if(od>0&&od<22){f.x+=ox/od*40*dt;f.y+=oy/od*40*dt}}
  f.x=cl(f.x,ab(0),ab(1));f.y=cl(f.y,ab(2),ab(3));
 }
}
/* coins and bones are shared evenly by the team; food goes to whoever picks it up. Chaos coins are 60x lower (it2, 2026-12-06) */
const CHAOSC=24; /* Chaos coins: was 60x lower, now 24x (it2: 2.5x bigger) */
/* a keep chest: coins for everyone, and maybe a gem, bars or a prayer potion, better the deeper the room (rolled once, the same for all) */
function keepLoot(team,d){const f=KM?KM.f:1,left=KM?KM.cn.filter(c=>c).length:0,c=Math.round(SR(250,450)*f*(1+cur*.35)/CSLOW),gi=Math.min(4,f-1),bar=['steel','mithril','adamant','rune','rune'][f-1];if(KM&&d){const j=KM.ch.indexOf(d.c);if(j>=0)KM.cn[j]=0}
 const L=[];if(rnd()<.3+f*.1)L.push('G:'+GEMK[gi]);if(rnd()<.3+f*.08)L.push(mkS('B:'+bar,1+Math.floor(f/2)));if(rnd()<.3)L.push('p:pray');
 for(const q of team){if(!mine(q))continue;const cc=Math.max(1,Math.round(c*(1+q.kit.coin)*dv('gold')));G.purse=(G.purse||0)+cc;run+=cc;splat(P.x,P.y-34,'+'+cc+' coins','#e8c020');
  for(const id of L){if(!invAdd(id))G.claim.push(sBase(id));G.log[sBase(id)]=1;splat(P.x,P.y-52,iName(id),'#ffd84a')}if(L.length)save();
  const t=G.q;if(t&&t.rl&&!t.k&&f===t.f&&Math.random()*left<1){const id='i:'+t.ri;if(!invAdd(id))G.claim.push(id);G.log[id]=1;t.k=1;say('You found the '+LANT[t.ri][0].toLowerCase()+'! Take it to Sir Aldric.',4);sfx('drop');save()}}}
function pickUp(d,p){
 const team=PL.filter(q=>inF(q)&&!q.away),n=team.length||1;
 if(d.k==='coin'){const raw=SR(8,40)*wave*(1+curI()*.35)/CSLOW/(mode==='chaos'||wkOn()?CHAOSC:1)*(hdOnM()?HARDC:1)*(HDP?HDCX*(1+HDGC*HDP.gr):1); /* the Hoard pays double, more with greed */ /* deeper dungeons pay more, but gently (it2's economy rework, 2026-12-05) */
  for(const q of team){const c=Math.max(1,Math.round(raw*(1+q.kit.coin)/n*(mine(q)?dv('gold'):1)));if(mine(q)){G.purse=(G.purse||0)+c;run+=c;splat(P.x,P.y-34,'+'+c,'#e8c020')}}
  d.life=0;sfx('coin',60)}
 else if(d.k==='chest'){keepLoot(team,d);d.life=0;FX.push({x:d.x,y:d.y,r:50,t:.3,col:'#ffd84a'});sfx('drop',60)}
 else if(d.k==='bone'||d.k==='bbone'){const big=d.k==='bbone',xp=Math.ceil((big?BIGXP:BONEXP)[curI()]/n),pts=Math.ceil((big?15:8)/n);
  for(const q of team){if(!q.ghost)q.pr=Math.min(q.prMax,q.pr+pts);if(mine(q)){G.xp.pray+=xp;splat(P.x,P.y-34,(big?'Big bones':'Bones')+' +'+xp+' xp','#8cf');lvl('pray');if(big)blBone()}}
  d.life=0;sfx('bones',60)}
 else if(p.kit.free>0){p.kit.free--;d.life=0;if(mine(p)){if(invAdd('f:'+d.f))splat(P.x,P.y-34,FOOD[d.f].n,'#4c4');save()}}
 else if(p===P&&fullT<=0){splat(P.x,P.y-34,'Inventory full','#f88');fullT=1.5}
}
/* one fixed step of the fight */
/* boss special attacks (it2, 2026-12-06), from the 4th dungeon's boss on: a red marker on the ground for ZWARN s, then it hits.
   [kind, seconds between specials]. The first three bosses with one wait 15-20 s, the later ones 5-8 s. Kept on the boss (zk...) */
const ZSP={frostq:[1,15,20],webq:[2,15,20],serpent:[3,15,20],pharaoh:[4,5,8],dknight:[5,5,8],stormg:[6,5,8],dragon:[7,5,8],
 /* the mini-bosses from the 2nd dungeon on (it2, 2026-12-07): one special every 20 s, the first 10 s in. [kind, min, max, first wait, its own name] */
 colossus:[4,20,20,10,'Bone call'],brute:[3,20,20,10,'Lava pool'],yeti:[1,20,20,10,'Avalanche'],giantspider:[2,20,20,10,'Web spray'],crabking:[8,20,20,10,'Shell slam'],
 sphinx:[6,20,20,10,'Sandstorm'],darkhound:[5,20,20,10,'Pounce'],rocgiant:[8,20,20,10,'Cloud stomp'],wyvern:[7,20,20,10,'Fire spit']},ZWARN=1;
const ZN=['','Ice ring','Web','Poison pool','Raise the dead','Shadow leap','Lightning','Fire rain','Ground slam'];
/* the spots a special hits: [x, y, radius] */
function zSpots(e){const x=e.zx,y=e.zy;switch(e.zk){case 1:return [[x,y,110]];case 2:return [[x,y,80]];case 3:return [[x,y,90]];case 4:return [[x,y,60]];case 5:return [[x,y,90]];case 8:return [[x,y,T[e.t].stm||120]];
 case 6:return [[x,y,55],[x-110,y+30,55],[x+110,y-30,55]];case 7:return [[x,y,60],[x-100,y-60,60],[x+100,y-60,60],[x-100,y+60,60],[x+100,y+60,60]]}return []}
const inZ=(e,p)=>zSpots(e).some(([x,y,r])=>dist(p.x,p.y,x,y)<r);
function bossSp(e,d,tg,dt){const z=ZSP[e.t],dd0=mD(e.t,d.d);
 if(e.zw>0){e.zw-=dt;if(e.zw<=0){e.zh=0;
   if(e.zk===4){const ai=e.ai!=null?e.ai:cur;for(let k=0;k<3&&E.length<40;k++){const m=AREAS[ai].pool[0][0];E.push({id:NID++,t:m,ai,x:cl(e.zx+SR(-40,40),ab(0),ab(1)),y:cl(e.zy+SR(-40,40),ab(2),ab(3)),hp:mHp(m,T[m].hp),max:mHp(m,T[m].hp),cd:1,flash:0,wob:0,dir:1})}}
   else if(e.zk===3){e.zt=4;e.zq=0}
   else{if(e.zk===5&&!d.fixed){e.x=e.zx;e.y=e.zy}const mul=[0,1,.6,0,0,1.2,1.3,.9,1.1][e.zk];
    for(const p of PL){if(!inF(p)||p.ghost||p.away||!inZ(e,p))continue;hurtPlayer(p,SR(Math.round(dd0*mul*.6),Math.round(dd0*mul)),e.zk===8&&d.stm?'melee':d.s,e);if(e.zk===1)p.sl=3;if(e.zk===2)p.rt=2}
    e.zt=.35}
   if(!quiet)sfx('boss')}
  return}
 if(e.zt>0){e.zt-=dt;
  if(e.zk===3){e.zq-=dt;if(e.zq<=0){e.zq=.5;for(const p of PL)if(inF(p)&&!p.ghost&&!p.away&&inZ(e,p))hurtPlayer(p,SR(1,Math.max(1,Math.round(dd0*.25))),d.s,e)}}
  if(e.zt<=0)e.zk=0;return}
 e.zc=(e.zc==null?(z[3]||6):e.zc)-dt;if(e.zc>0)return;
 e.zc=SR(z[1],z[2])*(hdOnM()?.5:1);e.zk=z[0];e.zw=ZWARN;if(d.stm&&dist(tg.x,tg.y,e.x,e.y)<d.stm&&SR(0,1))e.zk=8; /* the dragon: somebody close by may get the stomp instead */e.zx=cl(tg.x,ab(0)+30,ab(1)-30);e.zy=cl(tg.y,ab(2)+30,ab(3)-30);
 if(e.zk===4){e.zx=cl(e.x,ab(0)+30,ab(1)-30);e.zy=cl(e.y+40,ab(2)+30,ab(3)-30)}
 if(e.zk===8){e.zx=e.x;e.zy=e.y} /* a slam all around itself: get away from it */
 say(T[e.t].nm+': '+(e.zk===8&&d.stm?'Stomp':z[4]||ZN[e.zk])+'!',1.5)}
/* it2 (5a): when a melee foe swings, and at whom (drawing only: the fight never reads it, so it can use the clock) */
const MLG=new WeakMap();
function step(){
 const dt=TK;
 /* everyone still standing is away (a hidden tab, a reload): the fight waits for them, for up to AWMAX steps (12 s).
    in all (being back winds it down step by step). Then the team retreats to town with no rewards, so one hidden tab
    can't hold up a server's next fight */
 if(PL.some(p=>inF(p)&&!p.ghost)&&PL.every(p=>!inF(p)||p.ghost||p.away)){if(++AWS>=AWMAX)retreat();return}
 if(AWS>0)AWS--; /* back: the away time winds down as long as it took, so hiding and showing the tab can't reset it */
 for(const p of PL){if(!inF(p))continue;
  if(p.sl>0)p.sl-=dt;if(p.rt>0)p.rt-=dt; /* slowed (ice) or rooted (web) by a boss special */
  if(DFP&&DFP.gt>0&&!p.ghost){p.x=cl(p.x+DFP.gx*DFGP*dt,ab(0),ab(1));p.y=cl(p.y+DFP.gy*DFGP*dt,ab(2),ab(3))} /* the bellows' wind */
  if(!p.away){const dx=p.ix,dy=p.iy,l=Math.sqrt(dx*dx+dy*dy)||1,ms=kMove(p)*(p.rt>0?0:p.sl>0?.5:1);if(KG()){[p.x,p.y]=kClamp(p.x,p.y,p.x+dx/l*ms*dt,p.y+dy/l*ms*dt,10)}else{p.x=cl(p.x+dx/l*ms*dt,ab(0),ab(1));p.y=cl(p.y+dy/l*ms*dt,ab(2),ab(3));arKeep(p,ARM)}p.mv=!!(dx||dy);if(p.mv)p.wk=(p.wk||0)+dt*11}
  p.swing-=dt;p.flash-=dt;
  if(p.ghost)continue;
  p.cd-=dt;p.eat-=dt;if(p.wd>0)p.wd=Math.max(0,p.wd-dt);
  p.spec=Math.min(100,p.spec+(kPA(p,'fury')?8:4)*dt);p.hp=Math.min(p.max,p.hp+(p.kit.rg+(kPA(p,'heal')?1.5:0))*dt);p.pr=Math.min(p.prMax,p.pr+p.kit.prg*dt);goldB(p,dt);
  if(p.pray){const c=kPray(p).dr*dt*(wkOn()?wkM('p'):1),u=Math.min(p.pr,c);p.pr-=c;if(p.pr<=0){p.pr=0;p.pray=false}if(mine(p)&&u>0){G.xp.pray+=u*PDXP;lvl('pray')}} /* it2: prayer points used give Prayer XP */
  if(p.dn&&!p.away&&p.cd<=0&&p.eat<=0){fire(p,false);p.cd=CD[p.style]/kAtk(p,p.style)}
 }
 if(DFP)dfStep(); /* the Deepforge's floor */
 if(VTP)vtStep(); /* the Vault's light and storm */
 if(HTP)htStep(); /* the Throne's echoes */if(HDP)hdStep(); /* the Hoard's gold */if(FOP)foStep();
 updateFol(dt);updatePets(dt);
 for(const b of PB){
  if(b.hm&&E.length){let t=null,td=1e9;for(const e of E){const d=dist(e.x,e.y,b.x,b.y);if(d<td){td=d;t=e}} /* the Gravecaller's skull turns toward the nearest foe */
   const [ux,uy]=unit(t.x-b.x,t.y-b.y),sp=Math.sqrt(b.vx*b.vx+b.vy*b.vy),k=Math.min(1,dt*6);b.vx+=(ux*sp-b.vx)*k;b.vy+=(uy*sp-b.vy)*k;const s2=Math.sqrt(b.vx*b.vx+b.vy*b.vy)||1;b.vx=b.vx/s2*sp;b.vy=b.vy/s2*sp}
  if(b.hg)hgTurn(b,E,dt);
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(b.bn)spBounce(b);const p=PL[b.o];if(KG()&&kHit(b.x-b.vx*dt,b.y-b.vy*dt,b.x,b.y)){b.life=0;continue} /* the keep's walls stop shots */
  if(b.sp)PRT.push({x:b.x,y:b.y,vx:R(-15,15),vy:R(-15,15),t:.25,t0:.25,col:Math.random()<.5?'#ff5ce0':'#ffffff',g:0,sz:2,h:1}); /* h: at the arrow's height, not on the floor (it2) */
  for(const e of E){
   if(!b.hit.includes(e.id)&&dist(b.x,b.y,e.x,e.y)<T[e.t].r+5){
    if(b.fol){const nk=b.nk||true,nd=b.nk&&FOLS[b.nk]||null,r=nd&&nd.rad||30;if(b.s==='ranged')dmgE(e,'ranged',SR(0,b.fm),p,false,nk);else{FX.push({x:b.x,y:b.y,r,t:.3,col:nd?nd.col:'#8ab0ff'});for(const o of E.slice())if(dist(o.x,o.y,b.x,b.y)<r+T[o.t].r)dmgE(o,'magic',SR(0,b.fm),p,false,nk)}}
    else if(b.s==='ranged'){const mh=Math.max(1,Math.round(kMh(p,'ranged')*(b.dm||1)*farK(b)));dmgE(e,'ranged',SR(0,mh),p);if(b.kb&&!T[e.t].boss&&!T[e.t].fixed){const [kx,ky]=unit(b.vx,b.vy);e.x+=kx*b.kb;e.y+=ky*b.kb}if(b.blast)arrowBlast(b.x,b.y,e,p,b.rad);
     if(b.ch){const L=E.filter(o=>o!==e&&!b.hit.includes(o.id)&&dist(o.x,o.y,e.x,e.y)<130).sort((a,c)=>dist(a.x,a.y,e.x,e.y)-dist(c.x,c.y,e.x,e.y)).slice(0,2); /* the Thunderhead's chain lightning */
      for(const o of L){FX.push({x:o.x,y:o.y,r:18,t:.25,col:'#9ce8ff'});dmgE(o,'ranged',SR(0,Math.max(1,Math.round(mh*.5))),p,true)}}}
    else if(b.s==='melee'){dmgE(e,'melee',SR(0,Math.max(1,Math.round(kMh(p,'melee')*(b.dm||1)))),p)} /* the Galeleaf blade's leaf wave */
    else if(b.bm){dmgE(e,'magic',SR(0,Math.max(1,Math.round(kMh(p,'magic')*(b.dm||1)))),p);if(!p.ghost&&p.kit.w.magic==='drain'&&p.hp<p.max)p.hp=Math.min(p.max,p.hp+1)} /* the Sunscorch beam */
    else{const r=b.rad||(kHas(p,'magic','wide')?64:40);boom(b.x,b.y,r,Math.max(1,Math.round(kMh(p,'magic')*(b.dm||1))),false,p);if(b.sl)for(const o of E)if(dist(o.x,o.y,b.x,b.y)<r+T[o.t].r)o.slow=2.5}
    if(b.pierce>0){b.pierce--;b.hit.push(e.id);continue}if(gemBounce(b,e,E))break;b.life=0;break;
   }
  }
 }
 PB=PB.filter(b=>b.life>0&&b.x>ab(0)-18&&b.x<ab(1)+18&&b.y>ab(2)-44&&b.y<ab(3)+18&&!arOut(b,14));
 const burns=[];
 for(const e of E){
  /* each foe goes for whoever is closest: a player or a follower */
  const d=T[e.t];let tg=null,dd=1e9;if(d.fixed){e.x=FIXX;e.y=FIXY}
  if(e.intro>0){e.intro-=dt;continue}
  for(const p of PL){if(!inF(p)||p.ghost||p.away)continue;const q=dist(p.x,p.y,e.x,e.y);if(q<dd){dd=q;tg=p}}
  for(const f of F){let q=dist(f.x,f.y,e.x,e.y);if(FOLS[f.k].role==='tank'&&q<260)q*=.3; /* a guardian draws foes to it */if(q<dd){dd=q;tg=f}}
  if(tg&&!tg.kit)dd=dist(tg.x,tg.y,e.x,e.y);
  let rm=0,wp=null;const kx=e.kx!=null?e.kx:e.x,ky=e.ky!=null?e.ky:e.y;if(KG()){const a=kAI(e,tg,dd);tg=a[0];wp=a[1];rm=a[2]} /* the keep's maze: roam, chase round corners, guard */
  let bl=false;if(tg&&!d.fixed&&arI()>=0&&arBlk(e,tg)){bl=true;wp=[ARX,ARY];e.cd=Math.max(e.cd,.15);if(dd<230)dd=230} /* round a corner of the dungeon: by way of the middle, and no shots into the wall */
  const [ux,uy]=wp?unit(wp[0]-e.x,wp[1]-e.y):tg?unit(tg.x-e.x,tg.y-e.y):[0,0];
  e.cd-=dt;e.flash-=dt;e.wob+=dt*6;e.slow=(e.slow||0)-dt;let sp=d.sp*(e.slow>0?.5:1);if(wkOn())sp*=wkM('s');
  if(e.burn>0){e.burn-=dt;e.bt=(e.bt||0)-dt;if(e.bt<=0){e.bt=.6;burns.push(e)}}
  if(d.bh){bhStep(e,d,dt);continue} /* a spire boss: its own bullet hell (the silverbough spire) */
  if(d.fo===1){foBoss(e,d,tg,dt);continue} /* the Forgotten One */
  if(d.ht){htBoss(e,d,tg,dt,ux,uy);continue} /* a Throne boss: it goes from mark to mark */
  if(d.sv){vtBoss(e,d,tg,dt,ux,uy);continue} /* a Vault boss: it holds its spot */
  if(d.df){if(e.ck>0)e.ck-=dt;sp*=dfRage(e)?1.22:1}if(HDP)sp*=1+HDGS*HDP.gr; /* the Hoard: greed makes them quicker */
  if(d.boss&&!d.df&&!d.hd){e.sm=(e.sm||5)-dt;if(e.sm<=0){e.sm=9;if(E.length<40)for(let k=0;k<2;k++){const m=AREAS[e.ai!=null?e.ai:cur].pool[0][0];E.push({id:NID++,t:m,ai:e.ai!=null?e.ai:cur,x:e.x+SR(-24,24),y:e.y+SR(-24,24),hp:mHp(m,T[m].hp),max:mHp(m,T[m].hp),cd:1,flash:0,wob:0,dir:1})}}}
  /* the dragon's fire breath: aims at its target, warns for 1.1 s (a red cone), then breathes for 0.7 s. Anyone in the
     cone then is burnt once per breath; step out of it to dodge */
  let brz=false;
  if(d.breath&&tg){const BRR=400; /* how far the breath reaches */
   if(e.bw>0){e.bw-=dt;brz=true;if(e.bw<=0){e.bf=.7;e.bh=0}}
   else if(e.bf>0){e.bf-=dt;brz=true;
    const oy=e.y+d.r*(d.mo||0);
    for(const p of PL){if(!inF(p)||p.ghost||p.away||(e.bh>>p.slot&1))continue;const vx=p.x-e.x,vy=p.y-oy,q=Math.sqrt(vx*vx+vy*vy);
     if(q<BRR&&(q<30||(vx*e.bx+vy*e.by)/q>.82)){e.bh|=1<<p.slot;hurtPlayer(p,SR(Math.round(mD(e.t,d.d)*.7),Math.round(mD(e.t,d.d)*1.4)),'magic',e)}}}
   else{e.bc=(e.bc==null?(d.fb?3:4):e.bc)-dt;const oy=e.y+d.r*(d.mo||0),[ax,ay]=unit(tg.x-e.x,tg.y-oy);if(e.bc<=0&&dist(tg.x,tg.y,e.x,oy)<BRR){e.bc=d.fb?SR(3,5):SR(5,8);e.bw=d.fb?.85:1.1;e.bx=ax;e.by=ay;e.bh=0;if(!quiet)sfx('boss')}}}
  if(ZSP[e.t]&&tg)bossSp(e,d,tg,dt);
  if(brz||d.df&&e.zw>0){sp=0;brz=true;e.cd=Math.max(e.cd,.6)} /* (a Deepforge boss stands still while it winds up: the moment to catch it on a hot plate) */
  if(brz)sp=0;else if(rm){if(!wp)sp=0;else if(rm===2)sp*=.45}
  else if(!tg)sp=0;
  else if(d.s==='melee'){
   if(dd<d.r+16){sp=0;if(e.cd<=0){if(tg.kit)hurtPlayer(tg,SR(0,mD(e.t,d.d)),'melee',e);else hurtFol(tg,SR(0,mD(e.t,d.d)));e.cd=(e.t==='giant'?2:1.4)*(d.rof||1);if(!quiet)MLG.set(e,{t:performance.now(),g:tg})}}
  }else{
   if(dd<150){sp=-d.sp;e.x+=-uy*e.dir*45*dt;e.y+=ux*e.dir*45*dt}
   else if(dd<220)sp=0;
   if(e.cd<=0&&(dd<460||d.fixed)){
    const v=d.s==='ranged'?300:230,by=e.y+d.r*(d.mo||0);
    B.push({x:e.x,y:by,vx:ux*v,vy:uy*v,d:mD(e.t,d.d),s:d.bs||d.s});
    e.cd=(d.s==='ranged'?1.6:2.2)*(d.rof||1);if(d.boss){for(const o of[-.3,.3]){const c=dcos(o),sn=dsin(o);B.push({x:e.x,y:by,vx:(ux*c-uy*sn)*v,vy:(ux*sn+uy*c)*v,d:mD(e.t,d.d),s:d.bs||d.s})}}
   }
  }
  if(sp>0&&dd>320&&!KG()&&mode!=='keep')sp*=1.5; /* it2 ("3b"): the arena is bigger, so foes far from everyone come in faster */
  e.x+=ux*sp*dt;e.y+=uy*sp*dt;
  for(const o of E){if(o===e)continue;const ox=e.x-o.x,oy=e.y-o.y,od=Math.sqrt(ox*ox+oy*oy);
   if(od>0&&od<d.r+T[o.t].r){e.x+=ox/od*40*dt;e.y+=oy/od*40*dt}}
  if(KG()){[e.x,e.y]=kClamp(kx,ky,e.x,e.y,Math.min(22,d.r*.7));e.kx=e.x;e.ky=e.y} /* the maze's walls (knock-backs too: from where it last stood) */
  else if(d.s!=='melee'||e.ia){e.x=cl(e.x,ab(0),ab(1));e.y=cl(e.y,ab(2),ab(3))} /* ranged + magic foes never leave the arena */
  else if(e.x>ab(0)&&e.x<ab(1)&&e.y>ab(2)&&e.y<ab(3))e.ia=1; /* it2 (2026-12-17): nor does a melee one once it's in (a knock-back pushed a boss out past the wall) */
  if(d.fixed){e.x=FIXX;e.y=FIXY} /* the dragon never moves */
 }
 arAll(); /* nobody and nothing outside the dungeon's walls */
 for(const e of burns)if(!OVER){const nk=e.bk>1&&FOLS[e.bk]&&PL[e.bo]?e.bk:0;dmgE(e,nk?'magic':'ranged',SR(1,e.bd>3?e.bd:3),PL[e.bo]||P,true,nk)}
 for(const b of B){
  b.x+=b.vx*dt;b.y+=b.vy*dt;if(KG()&&kHit(b.x-b.vx*dt,b.y-b.vy*dt,b.x,b.y)){b.dead=true;continue}
  for(const p of PL)if(!b.dead&&inF(p)&&!p.ghost&&!p.away&&dist(b.x,b.y,p.x,p.y)<(b.bh?12:16)){hurtPlayer(p,SR(0,b.d),b.s);b.dead=true}
  for(const f of F)if(!b.dead&&f.hp>0&&dist(b.x,b.y,f.x,f.y)<13){hurtFol(f,SR(0,b.d));b.dead=true}
  if(b.x<ab(0)-38||b.x>ab(1)+38||b.y<ab(2)-64||b.y>ab(3)+38||arOut(b,20))b.dead=true;
 }
 B=B.filter(b=>!b.dead);F=F.filter(f=>f.hp>0);
 for(const d of D){
  d.life-=dt;
  if(d.k==='chest'&&d.c!=null&&E.some(e=>e.gd===d.c))continue; /* the guardian still stands */
  for(const p of PL){if(d.life<=0)break;if(inF(p)&&!p.ghost&&!p.away&&!(EXT&&p.ex)&&dist(d.x,d.y,p.x,p.y)<22)pickUp(d,p)}
  if(d.life>0&&d.k!=='chest'){ /* pets and summons pick things up for their owner (it2, 2026-12-07) */
   for(const p of PL){if(d.life<=0)break;if(inF(p)&&!p.away&&p.pt&&dist(d.x,d.y,p.pt.x,p.pt.y)<22)pickUp(d,p)}
   for(const f of F){if(d.life<=0)break;const p=PL[f.o];if(p&&inF(p)&&!p.away&&dist(d.x,d.y,f.x,f.y)<22)pickUp(d,p)}}
 }
 D=D.filter(d=>d.life>0);
 if(OVER)return;
 /* the team is out when nobody is left standing */
 if(PL.every(p=>!inF(p)||p.ghost)){OVER='dead';return}
 if(mode==='mayhem'){mayhemTick(dt);return}
 if(mode==='chaos'||wkOn())mE+=dt;
 if(mode==='keep'){keepStep(dt);return}
 if(mode!=='chaos'&&!wkOn()&&wave>=(spOn()?SPWV+1:FINAL)&&E.length===0){ /* the spire: after its floor's boss */
  if(!EXT){EXT=EXTIME;for(const p of PL)if(p){p.ex=false;p.exo=dist(p.x,p.y,EXX,EXY)<64;if(inF(p)&&!p.ghost)p.pr=p.prMax}say('Exit open in the middle! Grab the loot, then walk in.',4);if(!quiet)sfx('win')}
  EXT-=dt;for(const p of PL)if(inF(p)&&!p.ghost&&!p.away&&!p.ex){const d=dist(p.x,p.y,EXX,EXY); /* exo: standing on it when it opened: step off first, so nobody leaves by accident */
   if(p.exo){if(d>=64)p.exo=false}else if(d<48){p.ex=true;if(p===P)say('You step through the exit.',2)}}
  if(EXT<=0||PL.every(p=>!inF(p)||p.ghost||p.away||p.ex)){OVER='won';EXT=0}
  return}
 if(E.length===0){
  if(!spawning){spawning=true;timer=wkOn()&&wkV('r',0)?1:3;if(wave>0){for(const p of PL)if(inF(p)&&!p.ghost){if(wkOn()&&wkV('r',0))continue;p.hp=Math.min(p.max,p.hp+Math.ceil(p.max*0.2));p.pr=Math.min(p.prMax,p.pr+6)}say('Wave '+wave+' cleared!',2);save()}}
  timer-=dt/(mode==='chaos'?wdv('spawn'):1);if(timer<=0){spawning=false;spawnWave()}
 }
}
/* this computer's input, sent as orders when it changes */
/* walking somewhere by itself (right-click Cook on a fire): {x, y, z, t (time left), fn (run on arrival)}. Any movement key stops it */
let GOTO=null;
function autoWalk(dx,dy,dt){const g=GOTO;if(!g)return null;
 if(!g.end)g.end=pNow()+g.t;if(P&&P.zn!==g.z&&[P.zn,g.z].every(z=>WO[z]&&z!==ELZ&&z!==RLM)){const a=WO[g.z],b=WO[P.zn],u=a[0]-b[0],v=a[1]-b[1];g.x+=u;g.y+=v;if(g.path)g.path=g.path.map(q=>[q[0]+u,q[1]+v]);g.z=P.zn} /* over the edge of an area: the same spot, in the next one's units */if(dx||dy||state!=='town'||!P||P.zn!==g.z||pNow()>g.end){GOTO=null;return null}
 /* online the world's P is a moment behind your keys, so steer by where you'll be (PD), then wait for the world to catch up before acting:
    steering by P overshot, turned back and overshot again (walking in circles, it2 2026-12-07) */
 const q=ONLINE&&PD&&PD.zn===P.zn?PD:P;
 while(g.path&&g.path.length&&Math.abs(g.path[0][0]-q.x)<7&&Math.abs(g.path[0][1]-q.y)<7)g.path.shift(); /* the found way's turns, one by one */
 if(g.path&&g.path.length){const ux=g.path[0][0]-q.x,uy=g.path[0][1]-q.y;return [Math.abs(ux)<4?0:Math.sign(ux),Math.abs(uy)<4?0:Math.sign(uy)]}
 const ux=g.x-q.x,uy=g.y-q.y;
 if(g.at||(Math.abs(ux)<10&&Math.abs(uy)<10)){if(!g.at)g.at=pNow();if(!ONLINE||Math.hypot(g.x-P.x,g.y-P.y)<16||pNow()-g.at>1.5){GOTO=null;g.fn()}return [0,0]}
 return [Math.abs(ux)<6?0:Math.sign(ux),Math.abs(uy)<6?0:Math.sign(uy)]}
