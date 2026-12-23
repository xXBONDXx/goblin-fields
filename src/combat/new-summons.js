/* ===== the new summons ===== */
/* The new summons (it2, 2026-12-23: "1a but only for the new summons 2b 3a 4d but the quests come from the new priest in the new church area"):
   summons with a level of their own. They earn XP from the damage they do, each level gives one point, and points go into health, damage,
   attack speed or a cheaper prayer cost (NFST). Coins take the points back (nfFee: more the higher the summon's level).
   High Priestess Elowen in Moonshadow Abbey gives them, one quest after the other (NFQ, in FOLS order from NF0 on): beat creatures in the
   summon's homeland, then a dungeon's boss. First line: the elementals. The undead and the wild beasts come next: **a new one** is an entry in
   FOLS, FOL3 (both pushed here) and NFQ, always at the end (saves and kits know them by number).
   G.nf = {q: the quest you're on, s: 0 not taken / 1 the creatures / 2 the boss, n: beaten so far, k: that boss's kills when you began,
   L: one per summon, null or {l: level, x: XP, p: [health, damage, speed, cost]}}. All your own; the kit's `nf` ([level, ...points] or 0 per
   summon, checked by nfKit) is what the shared fight reads, through nfSt. */
const NF0=FOLS.length,NFMAX=50,NFCAP=20;
/* hp / mh = base + per-level x its own level; rad: how wide its blast is; fx: what its hits do (nfHit) */
FOLS.push(
 {nw:1,s:'melee',n:'Frost elemental',lv:25,cost:30,hp:30,hpl:4.5,mh:2,mhl:.55,cd:1.3,rng:0,col:'#9adcff',role:'tank',fx:'frost',w:'Draws foes, slows what it hits'},
 {nw:1,s:'magic',n:'Fire elemental',lv:45,cost:35,hp:16,hpl:2.4,mh:4,mhl:.8,cd:1.9,rng:180,col:'#ff8a30',rad:46,vk:'flame',fx:'fire',w:'Wide blasts, sets foes alight'},
 {nw:1,s:'ranged',n:'Storm elemental',lv:65,cost:35,hp:14,hpl:2,mh:3,mhl:.6,cd:1.1,rng:190,col:'#a8b8ff',vk:'bolt',fx:'storm',w:'Bolts jump to 2 more foes'});
/* z: where its creatures live, n: how many, a: the dungeon whose boss comes last */
const NFQ=[
 {z:25,n:15,a:3,t:'Cold has a spirit, and it sleeps in the Icewind Wilderness. Free it from the creatures that feed on it, then break the throne that holds it.'},
 {z:30,n:20,a:2,t:'Under the Ember Volcano a fire burns that was never lit by hand. Thin out what guards it, then show it you are stronger than a drake.'},
 {z:41,n:25,a:8,t:'The storm answers to no one. Fight through the Stormreach Isles until it notices you, then strike down the giant that chained it.'}];
/* each point: +5% health, +4% damage, 3% faster, 2% cheaper */
const NFST=[['Health','+5% health'],['Damage','+4% damage'],['Speed','attacks 3% faster'],['Cost','2% fewer prayer points']];
const nfNeed=l=>200*l,nfFee=l=>500*l,nfUsed=o=>o.p[0]+o.p[1]+o.p[2]+o.p[3],nfFree=o=>o.l-nfUsed(o);
/* a summon's numbers, from its level and points q = [level, health, damage, speed, cost] (the shared fight: + - * / only) */
function nfSt(i,q){const f=FOLS[i];q=q||[1,0,0,0,0];return {hp:Math.round((f.hp+f.hpl*q[0])*(1+.05*q[1])),mh:Math.max(1,Math.round((f.mh+f.mhl*q[0])*(1+.04*q[2]))),sp:1+.03*q[3],cost:Math.max(1,Math.round(f.cost*(1-.02*q[4])))}}
/* the kit's part, made and checked */
const nfKitOf=()=>FOLS.slice(NF0).map((f,i)=>{const o=G.nf.L[i];return o?[o.l].concat(o.p):0});
const nfOk=q=>Array.isArray(q)&&q.length===5&&isI(q[0],1,NFMAX)&&q.slice(1).every(v=>isI(v,0,NFCAP))&&q[1]+q[2]+q[3]+q[4]<=q[0];
const nfKit=k=>FOLS.slice(NF0).map((f,i)=>Array.isArray(k)&&nfOk(k[i])?k[i].slice():0);
const nfOf=(p,i)=>p&&p.kit&&p.kit.nf&&p.kit.nf[i-NF0]||null;
/* ---- in the fight ---- */
/* a new summon's own hit landed (from dmgE) */
function nfHit(e,i,d,p){const f=FOLS[i];if(!f)return;
 if(f.fx==='frost')e.slow=2.5;
 else if(f.fx==='fire'){e.burn=3;e.bo=p.slot;e.bd=Math.max(3,Math.round(nfSt(i,nfOf(p,i)).mh*.15));e.bk=i} /* bk: whose fire it is, so its burning is the summon's own too */
 else if(f.fx==='storm'){const L=E.filter(o=>o!==e&&o.hp>0&&!(o.intro>0)&&dist(o.x,o.y,e.x,e.y)<130).sort((a,c)=>dist(a.x,a.y,e.x,e.y)-dist(c.x,c.y,e.x,e.y)||a.id-c.id).slice(0,2);
  for(const o of L){FX.push({x:o.x,y:o.y,r:18,t:.25,col:'#b8c8ff'});dmgE(o,'ranged',Math.max(1,Math.round(d*.5)),p,true,i)}}}
/* its XP (only on its owner's computer) */
function nfXp(i,d){const o=G.nf.L[i-NF0];if(!o||o.l>=NFMAX)return;o.x+=d;let up=false;while(o.l<NFMAX&&o.x>=nfNeed(o.l)){o.x-=nfNeed(o.l);o.l++;up=true}if(o.l>=NFMAX)o.x=0;
 if(up){say('Your '+FOLS[i].n.toLowerCase()+' is level '+o.l+'! A point to spend (Summ tab)',2.8);sfx('level',300);save()}}
function nfAdd(i,j){const o=G.nf.L[i-NF0];if(!o||nfFree(o)<1||o.p[j]>=NFCAP)return;o.p[j]++;sfx('click');save()}
function nfReset(i){const o=G.nf.L[i-NF0];if(!o||!nfUsed(o))return;const c=nfFee(o.l);if(cash()<c)return note('You need '+c.toLocaleString()+' coins.');spend(c);o.p=[0,0,0,0];sfx('coin');note('Your '+FOLS[i].n.toLowerCase()+' has all its points back.',3);save()}
/* ---- Elowen's quests ---- */
const nfThe=n=>'the '+n.replace(/^The /,''),nfBoss=q=>T[AREAS[q.a].boss].nm;
function nfKill(a){if(!G||!G.nf||rlIn(P))return;const b=G.nf,q=NFQ[b.q];if(b.s!==1||!q||a.z!==q.z||b.n>=q.n)return;b.n++;if(b.n>=q.n){sfx('drop');note('Its homeland is quiet. Go back to High Priestess Elowen at Moonshadow Abbey.',4);save()}else splat(P.x,P.y-52,b.n+'/'+q.n,FOLS[NF0+b.q].col)}
const nfDone=()=>{const b=G.nf,q=NFQ[b.q];return !!q&&(b.s===1?b.n>=q.n:b.s===2?(G.kc[q.a]||0)>b.k:false)};
function nfGo(){const b=G.nf,q=NFQ[b.q],f=FOLS[NF0+b.q];if(!q)return;
 if(b.s===0){if(G.lv.summ<f.lv)return;b.s=1;b.n=0;note('Beat '+q.n+' creatures in '+nfThe(ZONES[q.z])+'.',4)}
 else if(!nfDone())return;
 else if(b.s===1){b.s=2;b.k=G.kc[q.a]||0;note('Now beat the '+nfBoss(q).replace(/^The /,'')+' in '+nfThe(AREAS[q.a].n)+'.',4)}
 else{G.nf.L[b.q]={l:1,x:0,p:[0,0,0,0]};G.fsel=NF0+b.q;b.q++;b.s=0;b.n=0;shake=6;burst(W/2,220,90,[f.col,'#ffffff'],240,1.4,-60);sfx('boss');note('The '+f.n.toLowerCase()+' will answer you now! It\'s in your Summ tab.',5)}
 sfx('summon');save()}
let PRTAB=0,PSPG=0;
/* the tabs on Elowen's screen, and her page of summons; returns true when that page is the one shown */
function nfPriest(){for(const [i,n] of [[0,'The blessing'],[1,'Summons']])btn(W/2-155+i*160,84,150,30,(PRTAB===i?'► ':'')+n,()=>{PRTAB=i},PRTAB===i?'#6a4a2a':null);if(PRTAB!==1)return false;
 const b=G.nf,q=NFQ[b.q],x=W/2-230,y=124;card(x,y,460,212);
 if(!q){tx('Every spirit I know of answers you now.',W/2,y+40,'#ffe8a8',14,'center');tx('Level them in dungeon fights and spend their points in the Summ tab.',W/2,y+64,'#ddd',11,'center')}
 else{const f=FOLS[NF0+b.q],ok=nfDone();tx('The '+f.n.toLowerCase(),W/2,y+28,f.col,15,'center');const L=wrap(q.t,58);L.forEach((l,i)=>tx(l,W/2,y+50+i*15,'#ddd',12,'center'));const y2=y+50+L.length*15+10;
  if(b.s===0)tx('Needs Summoning level '+f.lv+' (you have '+G.lv.summ+')',W/2,y2,G.lv.summ>=f.lv?'#8fe08f':'#f0a080',12,'center');
  else{txFit((b.s>1?'Done: ':'')+'Beat '+q.n+' creatures in '+nfThe(ZONES[q.z])+(b.s===1?': '+b.n+' / '+q.n:''),W/2,y2,b.s>1||ok?'#8fe08f':'#e8d0a0',12,'center',440);
   txFit((b.s===2&&ok?'Done: ':b.s===1?'Then: ':'')+'Beat the '+nfBoss(q).replace(/^The /,'')+' in '+nfThe(AREAS[q.a].n),W/2,y2+17,b.s===1?'#888':ok?'#8fe08f':'#e8d0a0',12,'center',440)}
  btn(W/2-110,y+166,220,34,b.s===0?'I\'ll do it':b.s===1?'Its homeland is quiet':'Receive the '+f.n.split(' ')[0].toLowerCase()+' spirit',nfGo,'#8a6414',b.s===0?G.lv.summ<f.lv:!ok)}
 NFQ.forEach((Q,i)=>{const f=FOLS[NF0+i],o=b.L[i],yy=y+222+i*26;inset(x,yy,460,22,o?'#16220e':null);ctx.fillStyle=o?f.col:'#555';ctx.beginPath();ctx.arc(x+16,yy+11,6,0,7);ctx.fill();txFit(o||i<=b.q?f.n:'???',x+30,yy+15,o?'#fff':'#999',11,'left',150);txFit(o?'Level '+o.l+(nfFree(o)?', '+nfFree(o)+' point'+(nfFree(o)>1?'s':'')+' to spend':''):i===b.q?f.w:'After the one before it',x+450,yy+15,o?'#8f8':'#999',10,'right',270)});
 return true}
/* for the Quests tab */
function nfQuest(){const b=G&&G.nf,q=b&&b.s?NFQ[b.q]:null;if(!q)return null;const f=FOLS[NF0+b.q],ok=nfDone();return {h:'The '+f.n.toLowerCase()+' (Elowen, Moonshadow Abbey)',l:[b.s===1?'Beat creatures in '+nfThe(ZONES[q.z])+': '+b.n+'/'+q.n:'Beat the '+nfBoss(q).replace(/^The /,'')+' in '+nfThe(AREAS[q.a].n)],d:ok,s:ok?'Done: go back to Elowen':null}}
/* ---- the Summ tab's second page: the new summons, and the chosen one's level and points ---- */
function nfPage(x){const n=FOLS.length-NF0,s=Math.max(NF0,Math.min(FOLS.length-1,G.fsel|0)),y0=145;
 for(let i=NF0;i<FOLS.length;i++){const f=FOLS[i],o=G.nf.L[i-NF0],y=y0+(i-NF0)*46,sel=G.fsel===i,hov=inR(x+7,y,186,43),st=nfSt(i,o?[o.l].concat(o.p):null);
  inset(x+7,y,186,43,sel?'#4a3620':hov&&o?'#33261a':'#1c140c');ctx.fillStyle=o?f.col:'#555';ctx.fillRect(x+7,y,4,43);if(sel){ctx.strokeStyle='#ffd860';ctx.lineWidth=2;ctx.strokeRect(x+8,y+1,184,41)}
  tx((sel?'► ':'')+f.n,x+16,y+13,o?sel?'#ffd860':'#fff':'#777',11);tx(o?'Lv '+o.l:'locked',x+188,y+13,o?'#9d9':'#f88',10,'right');
  tx(o?'HP '+st.hp+' · max hit '+st.mh+' · '+st.cost+' pp':'A quest from Elowen, at',x+16,y+26,o?'#ddd':'#777',9);tx(o?wrap(f.w,30)[0]:'Moonshadow Abbey',x+16,y+38,o?'#aaa':'#777',9);
  BT.push({x:x+7,y,w:186,h:43,fn:()=>{if(!o)return note('High Priestess Elowen at Moonshadow Abbey gives a quest for the '+f.n.toLowerCase()+'.',3);G.fsel=i;save()}});
  if(hov)tip=[f.n,f.w,o?(sel?'Chosen: press 4 in a fight to summon it':'Click to choose it, then press 4 in a fight'):'Quest: Elowen, Moonshadow Abbey (Summoning '+f.lv+')']}
 const o=G.nf.L[s-NF0],y=y0+n*46+4;if(!o||G.fsel<NF0){['Unlock and choose one to see','its level and spend its points.'].forEach((l,i)=>tx(l,x+100,y+18+i*13,'#aaa',9,'center'));return}
 const f=FOLS[s],fr=nfFree(o),mx_=o.l>=NFMAX;inset(x+7,y,186,30,'#1c140c');ctx.fillStyle='#2e6a5a';ctx.fillRect(x+9,y+18,182*(mx_?1:Math.min(1,o.x/nfNeed(o.l))),10);
 tx('Level '+o.l+' of '+NFMAX,x+13,y+13,'#fff',10);tx(fr+' point'+(fr===1?'':'s'),x+188,y+13,fr?'#ffd860':'#999',10,'right');tx(mx_?'Top level':Math.floor(o.x)+' / '+nfNeed(o.l)+' XP',x+100,y+27,'#fff',9,'center');
 NFST.forEach(([nm,d],j)=>{const yy=y+34+j*25,on=fr>0&&o.p[j]<NFCAP;inset(x+7,yy,186,23,'#1c140c');tx(nm,x+13,yy+15,'#ddd',10);tx(o.p[j]+'/'+NFCAP,x+128,yy+15,o.p[j]?'#8f8':'#999',10,'right');btn(x+146,yy+2,42,19,'+1',()=>nfAdd(s,j),'#3a6a30',!on);if(inR(x+7,yy,186,23))tip=[nm,'Each point: '+d,'At most '+NFCAP+' points in each']});
 btn(x+7,y+138,186,24,'Reset: '+nfFee(o.l).toLocaleString()+' coins',()=>nfReset(s),'#6a3a2a',!nfUsed(o)||cash()<nfFee(o.l));if(inR(x+7,y+138,186,24))tip=['Take the points back','All of its points come back to spend again.','It costs more the higher its level.'];
 ['It levels up by hitting foes.','One point for every level.'].forEach((l,i)=>tx(l,x+100,y+178+i*12,'#aaa',9,'center'))}
/* ---- their looks: mk(a) = the shape, a 0-3 a slow drift, 4 a blow ---- */
{const eye=(x,y,z,r,c)=>[].concat(sph3(-x,y,z,r,c,{e:1,n:6,m:4}),sph3(x,y,z,r,c,{e:1,n:6,m:4}));
 /* a hulk of ice: a hunched body of slabs, shards down its back, great fists */
 const frost=a=>{const b=[0,.5,.8,.4,.3][a],up=a===4,c1='#8accf0',c2='#b8e8ff',c3='#5a9ccc',c4='#e4f8ff',F=[];const add=(...q)=>{for(const p of q)for(const f of p)F.push(f)};
  for(const d of[-1,1])add(lat3(d*4,0,0,4.2,2.8,8,6,c3),lat3(d*4,0,.6,4.8,4.4,1.6,6,c1));
  add(lat3(0,7+b,0,5,9.4,10,7,c1,{sz:.75}),lat3(0,17+b,0,9.4,5,4.4,7,c2,{sz:.75}),grp3({y:12+b,z:5.4,rx:.2},lat3(0,-3,0,2.6,0,7.6,4,c4)));
  add(sph3(0,22+b,3,3.8,c2,{n:7,m:5}),box3(-3,22.4+b,5.4,3,23.6+b,6.8,c3),eye(1.4,21.4+b,6.2,.75,'#ffffff'),grp3({y:23+b,z:3,x:-2,rz:.4},lat3(0,0,0,1.3,0,5,4,c4)),grp3({y:23+b,z:3,x:2,rz:-.4},lat3(0,0,0,1.3,0,5,4,c4)),grp3({y:24+b,z:2},lat3(0,0,0,1.5,0,6.4,4,c4)));
  for(const [x,y,r,h,s] of[[-4.6,18,.5,11,2.1],[0,19,0,14,2.6],[4.6,18,-.5,11,2.1],[-7.8,16,.9,8,1.7],[7.8,16,-.9,8,1.7]])add(grp3({x,y:y+b,z:-3.4,rx:-.5,rz:r},lat3(0,0,0,s,0,h,5,c4)));
  for(const d of[-1,1]){const r=up&&d>0?-2.1:-.25;add(grp3({x:d*10.6,y:18+b,z:.4,rx:r,rz:d*.18},lat3(0,-7,0,2.6,3.4,8,6,c3),lat3(0,-14,.6,4.4,3.2,7.4,6,c1),lat3(0,-15.6,.6,3.2,4.4,1.6,6,c2),grp3({y:-9,z:3.2,rx:.9},lat3(0,0,0,1.4,0,4.6,4,c4))))}
  return F};
 /* a body of flame: no legs, a tail of fire, a crown of tongues */
 const fire=a=>{const w=[0,.22,0,-.22,0][a],b=[0,.8,1.4,.8,.6][a],up=a===4,F=[],add=(...q)=>{for(const p of q)for(const f of p)F.push(f)},e={e:1};
  add(lat3(0,2+b,0,1,5,7,8,'#c83a10',e),lat3(0,9+b,0,5,3.8,5,8,'#e8601a',e),lat3(0,14+b,0,3.8,6.4,5,8,'#ff8a28',e),lat3(0,19+b,0,6.4,2.4,2.6,8,'#ffa840',e),box3(-2,14.6+b,4.2,2,19+b,5.6,'#fff0a0',e));
  for(let i=0;i<5;i++){const q=i*1.257+a*.5;add(grp3({x:Math.cos(q)*3.6,y:5+b,z:Math.sin(q)*3.6,rx:Math.sin(q)*.6,rz:-Math.cos(q)*.6},lat3(0,0,0,1.8,0,6.4,5,i%2?'#ff7a20':'#ffb040',e)))}
  add(sph3(0,24.4+b,.6,3.7,'#ffb040',{e:1,n:8,m:6}),eye(1.5,24.8+b,3.8,.8,'#5a1000'),box3(-1.5,22.6+b,3.7,1.5,23.2+b,4.4,'#5a1000'));
  for(const [x,z,h,r,c] of[[0,-.4,9,0,'#ffe070'],[-2.2,0,6.6,.4,'#ff8a28'],[2.2,0,6.6,-.4,'#ff8a28'],[0,-2.4,7,0,'#ff6a1a']])add(grp3({x,y:26+b,z,rz:r+w,rx:-.18},lat3(0,0,0,2.1,0,h,5,c,e)));
  for(const d of[-1,1])add(grp3({x:d*6.4,y:19+b,rx:up?-1.9:-.5,rz:d*(up?.15:.5)},lat3(0,-8,0,1.5,2.3,8.6,6,'#ff7a20',e),sph3(0,-9,0,2.5,'#ffd060',{e:1,n:7,m:5}),lat3(0,-13.4,0,0,1.9,4,5,'#ffb040',e)));
  return F};
 /* a thunderhead: cloud over cloud, a bright core, lightning for arms */
 const storm=a=>{const b=[0,.8,1.4,.8,.8][a],up=a===4,F=[],add=(...q)=>{for(const p of q)for(const f of p)F.push(f)},e={e:1},s=[0,.5,0,-.5,0][a];
  const zig=(L,w,c)=>{const o=[];for(let i=0;i<L.length-1;i++){const [x0,y0]=L[i],[x1,y1]=L[i+1],l=Math.hypot(x1-x0,y1-y0);o.push(...grp3({x:x0,y:y0,rz:Math.atan2(-(x1-x0),y1-y0)},box3(-w,0,-w,w,l+w,w,c,e)))}return o};
  for(const [x,y,z,r,c] of[[0,16,0,6.4,'#5a6496'],[-5.6,17.6,-.6,4.6,'#6a76ac'],[5.6,17.6,-.6,4.6,'#6a76ac'],[-3,20.6,.4,4.4,'#7e8cc4'],[3.2,20.4,.2,4.4,'#7e8cc4'],[0,12,0,4.6,'#4a5282'],[s,8,0,3.2,'#3e4570'],[-s,4.8,0,2,'#343a60']])add(sph3(x,y+b,z,r,c,{n:9,m:6}));
  add(sph3(0,16+b,3.8,3.2,'#d8e4ff',{e:1,n:8,m:5}));
  add(sph3(0,26+b,1,4,'#98a6dc',{n:9,m:6}),sph3(-2.6,28.4+b,-.4,2.5,'#aab6e6',{n:7,m:5}),sph3(2.4,28.8+b,-.6,2.7,'#aab6e6',{n:7,m:5}),eye(1.6,26.2+b,4.3,.95,'#fff8a0'));
  for(const d of[-1,1])add(grp3({x:d*9,y:19+b,z:1,rx:up?-1.7:-.4},zig([[0,0],[d*2.6,-3.6],[d*.6,-5.4],[d*3.6,-10.4],[d*2,-11.4],[d*4,-15]],.75,'#fff4a0')));
  add(zig([[-1,5+b],[1.6,3+b],[-.4,2+b],[1,0]],.5,'#d8e4ff'));
  return F};
 FOL3.push({mk:frost,h:1.05},{mk:fire,h:1},{mk:storm,h:1.05})}
/* sparks round them (show only) */
function nfAura(f,d){if(quiet||Math.random()>.09)return;if(PRT.length>400)return;const c=d.fx==='fire'?['#ffd060','#ff7a20']:d.fx==='frost'?['#ffffff','#b8e8ff']:['#fff4a0','#a8b8ff'];PRT.push({x:f.x+R(-16,16),y:f.y+R(-9,-3),vx:R(-10,10),vy:d.fx==='frost'?R(4,14):R(-34,-14),t:.6,t0:.6,col:c[Math.random()<.5?0:1],g:0,sz:2,h:1})}
/* ===== end of the new summons ===== */
