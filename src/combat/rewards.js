/* the fight, solo: steps at a fixed rate, applying this computer's orders before each one */
function fightUpdate(dt){
 localInput();
 acc+=dt;while(acc>=TK){acc-=TK;const q=SQ;SQ=[];for(const [s,o] of q)applyOrder(s,o);step()}
 fightEnd();
}
/* the fight has ended for the team: this computer's rewards */
/* Boss Mayhem's reward (it2, 2026-12-05/06): no coins drop during it; at the end you get coins for every kill (mC: a boss
   is worth 8 of its dungeon's coin drops, any other monster 1, scaled like the dungeons' drops so it fits the economy)
   plus 1 per second survived. It goes straight into the bank, so dying doesn't lose it. Every player gets the whole reward. */
const mayhemReward=()=>Math.round((mC+Math.floor(mE))*(1+(P&&P.kit?P.kit.coin:0))*dv('gold'));
function mayhemPay(){MREW=mayhemReward();G.bank+=MREW}
function fightEnd(){
 if(state!=='play'||!OVER)return;
 down=false;
 if(OVER==='won'){
  state='won';sfx('win');if(!earn())return;
  if(mode==='keep'){wonBonus=0;if(!(KM&&KM.ex))G.kpc=(G.kpc||0)+1}
  else if(spOn()){const first=mode==='spire'&&!G.spc[cur];if(mode==='spire')G.spc[cur]=1;wonBonus=first?Math.round(SPF[cur].bonus*.3/CSLOW):0} /* the spire, the Deepforge: their floors */
  else if(mode==='fone')wonBonus=(G.fok|0)<=1?Math.round(FOBON*.3/CSLOW):0;
  else if(mode==='hard')wonBonus=hardWon();
  else if(mode==='boss')wonBonus=0; /* clear bonus: the first clear only (it2, 2026-12-05) */
  else{const first=!G.clr[cur];G.clr[cur]=1;wonBonus=first?Math.round(AREAS[cur].bonus*.3/CSLOW):0; /* it2: 10x less than before (was 3x the bonus) */if(cur<AREAS.length-1)G.un=Math.max(G.un,cur+1);G.best=Math.max(G.best,wave)}
  G.bank+=wonBonus;
 }else{
  state='dead';sfx('die');if(!earn())return;
  if(G.purse>0&&mode!=='chaos'&&mode!=='mayhem'&&mode!=='week'){LOSTP=G.purse-Math.floor(G.purse/2);G.purse-=LOSTP}else LOSTP=0;dchFall(LOSTP); /* it2 (2026-12-08): you keep half your pouch */ /* Chaos and Mayhem always end in death: you keep your pouch (it2) */
  if(mode==='run')G.best=Math.max(G.best,wave);
  if(mode==='chaos'||mode==='mayhem'){newBest=mS>((mode==='chaos'?G.cbest:G.mbest)||0);lbBest()}
  if(mode==='mayhem')mayhemPay();if(wkOn())wkEnd();
 }
 uqWear();save();
}
/* a short fingerprint of the fight, to check two computers agree */
/* cut(name, h, what): called at each section's end with the hash so far (simParts); the first section whose hash differs between two
   computers is where they went apart (it2, 2026-12-22: "out of step" on the server) */
function simHash(cut){let h=2166136261;const C=(n,w)=>{if(cut)cut(n,h>>>0,w)};const add=v=>{h=Math.imul(h^(Math.round(v*1000)|0),16777619)};
 const word=s=>{s=String(s);for(let i=0;i<s.length;i++)add(s.charCodeAt(i))};
 if(DFP){add(DFP.nt);add(DFP.n);add(DFP.gt);add(DFP.gx);add(DFP.gy);for(const v of DFP.a)add(v)}if(VTP){for(const v of VTP.o)add(v);for(const v of VTP.c)add(v);for(const w of VTP.w){add(w[0]);add(w[1])}add(VTP.st);add(VTP.nt);add(VTP.tx);add(VTP.tg);add(VTP.th);add(VTP.k)}if(HTP)htHash(add);if(HDP)hdHash(add);if(FOP)foHash(add);rzHash(add);add(RS);add(NID);add(wave);add(EXT);add(kills);add(mS);add(E.length);add(F.length);add(PB.length);add(PA.length);add(HD.length);add(B.length);add(D.length);C('fight',[RS,NID,wave,EXT,kills,E.length,F.length,PB.length,PA.length,HD.length,B.length,D.length].join(','));
 /* online: the town, the countdown and each player's choices and kit too */
 if(KM&&KM.g){add(KM.f);add(KM.st);add(KM.ex|0);add(KM.et|0);add(KM.gl);for(const c of KM.cn)add(c);for(const c of KM.ch)add(c);for(let i=0;i<KM.g.length;i++){add(KM.g[i]);add(KM.v[i])}C('keep')}
 word(WP);word(OVER);word(mode);add(cur);add(NP);add(AFT);add(AWS);add(WV);if(GO){add(GO.t);add(GO.a);add(GO.in.length)}C('town',[WP,OVER,mode,cur,NP,AFT,AWS,WV,GO?GO.t+'/'+GO.in.length:''].join(','));
 for(const p of PL)if(p){add(p.x);add(p.y);add(p.hp);add(p.pr);add(p.spec);add(p.ghost?1:0);add(p.max);add(ST.indexOf(p.style));word(p.prayer);add(p.zn||0);add(ptyOf(p));add(p.rd|0);add(p.rw||0);add(isI(p.piv,0,15)?p.piv:-1);if(p.pt){add(p.pt.x);add(p.pt.y)}
  add((p.pray?1:0)+(p.busy?2:0)+(p.away?4:0)+(p.left?8:0)+(p.tw?16:0));const k=p.kit;add(k.hp+k.pm+k.base.melee+k.base.ranged+k.base.magic+k.dm.melee+k.dm.ranged+k.dm.magic);
  if(cut)C('P'+p.slot,[p.zn|0,Math.round(p.x*10)/10,Math.round(p.y*10)/10,p.hp,Math.round(p.pr*10)/10,Math.round(p.spec),p.ghost?1:0,p.max,p.style,p.prayer,ptyOf(p),(p.pray?1:0)+(p.busy?2:0)+(p.away?4:0)+(p.left?8:0)+(p.tw?16:0),k.hp+k.pm].join(','))}
 for(const e of E){add(e.id);add(e.x);add(e.y);add(e.hp);add(e.ck||0);if(cut)C('E'+e.id,[e.t,Math.round(e.x),Math.round(e.y),e.hp].join(','))}for(const f of F){add(f.x);add(f.y);add(f.hp)}C('F')
 for(const a of A){if(a.fz)continue;add(a.id);add(a.x);add(a.y);add(a.hp);add(a.dead);add(a.tg);add(a.slow||0);add(a.lure);if(cut)C('A'+a.id,[a.k,a.z,Math.round(a.x),Math.round(a.y),a.hp,a.dead,a.tg].join(','))}C('A',A.filter(a=>!a.fz).length);for(const q of TR){add(q.id);add(q.x);add(q.y);add(q.t);add(q.a);add(q.c?1:0);add(q.b||0)}C('TR',TR.length)
 return (h>>>0).toString(36)}
const simParts=()=>{const L=[];simHash((n,h,w)=>L.push(w===undefined?[n,h]:[n,h,String(w).slice(0,80)]));return L};
/* panel click on a prayer: picks it (and in a fight switches it on or off) */
function selPrayer(q){
 if(G.lv.pray<q.lv)return note('You need Prayer level '+q.lv+' for '+q.n+'.');
 G.prayer=q.id;save();
 if(state==='play'||hunting())order({k:'pr',id:q.id});else if(ONLINE)order({k:'ps',id:q.id});else if(P)P.prayer=q.id}
function summonKey(i){if(state!=='play')return note('Summon followers in a dungeon fight.');order({k:'sm',i})}
function update(dt){
 if(state!=='title'&&state!=='lobby'&&state!=='intro'&&P&&G){trStep();fogStep(dt);mkSync();grStep(dt);achStep(dt)} /* the wandering trader walks (and says when he arrives) wherever you are */
 if(bannerT>0)bannerT-=dt;if(tmT>0)tmT-=dt;if(fullT>0)fullT-=dt;
 if(shake>0)shake=Math.max(0,shake-dt*30);
 for(const s of S){s.t-=dt;s.y-=18*dt}
 S=S.filter(s=>s.t>0);
 for(const f of FX)f.t-=dt;FX=FX.filter(f=>f.t>0);
 for(const q of QD){q.t-=dt;if(q.t<=0)q.fn()}QD=QD.filter(q=>q.t>0);lfwStep(dt);
 for(const p of PRT){p.t-=dt;p.vy+=p.g*dt;p.vx*=.985;p.vy*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt}PRT=PRT.filter(p=>p.t>0);if(state==='intro'){inUpdate(dt);return} /* the first 10 minutes (intro/training.js) */
 if(state==='town'){chopUpdate(dt);panUpdate(dt);skbUpdate(dt);evUpdate(dt);brushNote();wlStep(dt);tvStep(dt);fishUpdate(dt);tpsTick()}fesUpdate(dt);mkpTick(dt);phUpdate(dt);phTick(dt);doorWalk();mineUpdate(dt);cookUpdate(dt);smithUpdate(dt);craftUpdate(dt);trapSync();SEAT-=dt;SEAFL-=dt;for(const s of SEAFX)s.t+=dt*2.2;SEAFX=SEAFX.filter(s=>s.t<1);
 if(pendLeave!==null&&ROOM){const m=pendLeave;pendLeave=null;leaveOnline(m);return}
 if(ONLINE){LBT-=dt;if(LBT<=0){LBT=5;try{lbSeen()}catch(e){}}netFrame(dt);if(state==='house')houseUpdate(dt);return}
 if(state==='town'){townUpdate(dt);return}if(state==='house'){houseUpdate(dt);return}
 if(state==='play')fightUpdate(dt);
}

