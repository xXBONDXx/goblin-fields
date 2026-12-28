/* ================= overlays ================= */
/* the title screen: your characters (up to 3), to play solo or take online */
/* the Suggest button: opens the arcade's Talk board (players post there under their account, with the arcade's
   moderation). The game never sends anything a player types anywhere. */
const TALK='https://sidequestarcade.games/talk/?game=goblin-fields'; /* it2: straight to this game's page */
function suggestBtn(x,y){btn(x,y,124,24,'Suggest',()=>{try{const a=document.createElement('a');a.href=TALK;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}catch(e){}},'#2a4a6a'); /* not window.open: the game's own open() (talk to a villager) replaces it, which opened an empty shop */
 if(inR(x,y,124,24))tip=['Got an idea for the game?','Post it on the Side Quest Talk board','(opens in a new tab)']}
/* it2 (2026-12-09, "5a"): each character on the title screen stands in 3D, in their look, armour and weapon, turning slowly on a little rug.
   Made once per character (TFIG) and drawn again each time it turns a step; lit from the front like Madame Fenwick's stage */
const TFIG={};
/* the Gear tab's figure: you in 3D with your armour and weapon, turning slowly (made once per look and gear, drawn again each step it turns) */
const GFIG={k:'',F:null,pk:'',pic:null};
function gearFig(cx,cy){const L=myLook(),st0=ST.includes(G.style)?G.style:'melee',w=G.eq[st0],gl=gemLk(G,st0),S=gemDress(heroSpec(L,G.wr,st0,w),gl);
 const k=JSON.stringify([L,G.wr,st0,w,gl]);if(GFIG.k!==k){GFIG.k=k;GFIG.F=hum3(S,pose3(8));GFIG.pk=''}
 const sp=Math.sin(FENP);ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(cx,cy,20,20*sp,0,0,7);ctx.fill();
 const N=72,a=-.45+performance.now()/1000*.4,st=((Math.round(a/(Math.PI*2)*N)%N)+N)%N,KK=1.75*SCL,pk=st+'|'+KK;
 if(GFIG.pk!==pk){const c0=CP3,s0=SP3,l0=LT3.slice();CP3=Math.cos(FENP);SP3=sp;FENL.forEach((v,i)=>LT3[i]=v);
  try{GFIG.pic=pic3(GFIG.F,st*Math.PI*2/N,KK,2*SCL,false)}finally{CP3=c0;SP3=s0;l0.forEach((v,i)=>LT3[i]=v)}GFIG.pk=pk}
 const p=GFIG.pic;if(p&&p.cv)ctx.drawImage(p.cv,cx-p.ax/SCL,cy-p.ay/SCL,p.w/SCL,p.h/SCL)}
function charFig(c,cx,cy,K,ph){const g=c.g,L=g.look||LOOK0,st0=ST.includes(g.style)?g.style:'melee',gl=gemLk(g,st0),S=gemDress(heroSpec(L,g.wr||[-1,-1,-1],st0,(g.eq||{})[st0]),gl);
 const k=JSON.stringify([L,g.wr,st0,(g.eq||{})[st0],gl]);let f=TFIG[c.id];if(!f||f.k!==k){f=TFIG[c.id]={k,F:hum3(S,pose3(8)),pk:'',pic:null}}
 const sp=Math.sin(FENP);ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(cx,cy+3,30,30*sp+2,0,0,7);ctx.fill();
 ctx.fillStyle='#6e1a2a';ctx.beginPath();ctx.ellipse(cx,cy,28,28*sp,0,0,7);ctx.fill();ctx.strokeStyle='#d8b060';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(cx,cy,23,23*sp,0,0,7);ctx.stroke();
 const N=72,a=-.45+performance.now()/1000*.5+ph,st=((Math.round(a/(Math.PI*2)*N)%N)+N)%N,KK=K*SCL,pk=st+'|'+KK;
 if(f.pk!==pk){const c0=CP3,s0=SP3,l0=LT3.slice();CP3=Math.cos(FENP);SP3=sp;FENL.forEach((v,i)=>LT3[i]=v);
  try{f.pic=pic3(f.F,st*Math.PI*2/N,KK,2*SCL,false)}finally{CP3=c0;SP3=s0;l0.forEach((v,i)=>LT3[i]=v)}f.pk=pk}
 const p=f.pic;if(p&&p.cv)ctx.drawImage(p.cv,cx-p.ax/SCL,cy-p.ay/SCL,p.w/SCL,p.h/SCL)}
let TPG=0;
function drawTitle(){
 ctx.drawImage(townBg,0,0);ctx.fillStyle='rgba(20,12,6,.82)';ctx.fillRect(-VX,0,VWD(),H);
 tx('GOBLIN FIELDS',W/2,60,'#ff0',36,'center');
 suggestBtn(W-134,8);acTitle(busyT());
 const acct=!!SV&&SV.where()==='account',dis=busyT();
 tx(TSYNC?'Checking your saves…':ACC_?acLine():acct?'Your characters are kept with your Side Quest account.':'Your characters are saved in this browser.',W/2,88,TSYNC?'#fc8':'#bbb',12,'center');
 const pgs=Math.ceil(TLIST.length/4),pg=TPG<pgs?TPG:0,SH=TLIST.slice(pg*4,pg*4+4),n=SH.length,rh=TLIST.length>3?80:96; /* more than four (an account's and this browser's together): four at a time */
 SH.forEach((c,i)=>{const g=c.g,y=104+i*(rh+8),x=130;
  card(x,y,540,rh);
  charFig(c,x+46,y+rh-14,rh<96?1.45:1.75,i*2.1);
  tx(g.look.name||'Adventurer',x+90,y+30,'#fff',17);
  tx('Total level '+totLv(g)+'  ·  '+SNAME[ST.includes(g.style)?g.style:'melee']+' style',x+90,y+52,'#ddd',12);
  tx(fmt(g.bank)+' coins  ·  best wave '+(g.best||0),x+90,y+70,'#e8c020',12);
  btn(x+330,y+12,96,32,'Play',()=>openChar(c.id),'#3a5a30',dis);
  if(NET)btn(x+432,y+12,96,32,'Online',()=>openChar(c.id,'online'),'#2a4a6a',dis);
  btn(x+330,y+rh-32,96,22,'Move',()=>moveChar(c),'#4a3a5a',dis);if(!TDEL&&inR(x+330,y+rh-32,96,22))tip=['Move this character','This saves a copy of your character to a file, so you can carry on at another web address, or just keep a spare, without losing progress.'];
  btn(x+432,y+rh-32,96,22,'Delete',()=>{TDEL=c},'#5a2a2a',dis)});
 const my=104+n*(rh+8)+6;
 const all=TLIST.length;if(pgs>1)btn(W/2+215,my+6,104,24,'More ('+(pg+1)+'/'+pgs+')',()=>{TPG=(pg+1)%pgs},'#4a3a5a',dis);
 if(all<MAXCH)btn(W/2-110,my,220,40,n?'Make a character':'Make your first character',makeChar,'#5a4a20',dis);
 if(all<MAXCH){btn(W/2-110,my+46,220,28,'Load a character',loadChar,'#4a3a5a',dis);if(!TDEL&&inR(W/2-110,my+46,220,28))tip=['Load a character','Played at another address or on another computer? Press Move there, then pick that file here to keep all your levels, items and coins.']}
 else tx(MAXCH+' characters is the most: delete one to make another.',W/2,my+22,'#aaa',12,'center');
 if(OPENING)tx('Opening…',W/2,H-62,'#fc8',13,'center');
 if(TMSG)wrap(TMSG,84).forEach((l,i)=>tx(l,W/2,H-44+i*15,'#fc8',12,'center'));
 if(TDEL){BT.length=0; /* only the question's buttons take clicks */
  const g=TDEL.g;ctx.fillStyle='rgba(20,12,6,.7)';ctx.fillRect(-VX,0,VWD(),H);card(W/2-230,H/2-90,460,180);
  tx('Delete '+(g.look.name||'Adventurer')+"? This can't be undone here.",W/2,H/2-50,'#ff0',14,'center');
  if(acct&&!ACC_)wrap('Your account keeps a deleted character for 90 days on your account page, where you can restore it.',62).forEach((l,i)=>tx(l,W/2,H/2-24+i*15,'#ddd',11,'center'));
  btn(W/2-150,H/2+30,130,36,'Delete',()=>delChar(TDEL.id),'#5a2a2a',dis);btn(W/2+20,H/2+30,130,36,'Keep',()=>{TDEL=null},'#3a5a30')}
}
/* the side panel on the title screen: the controls */
function titlePanel(){const x=W;ctx.drawImage(UI.panel,x,0);frame(x,0,200,H);studs(x,0,200,H);
 tx('HOW TO PLAY',x+100,36,'#ffd860',14,'center');
 ['WASD     move','Hold click  attack','1 2 3    combat style','Space    special attack','F        eat food','E        prayer potion','Q        prayer on/off','4 5 6    summon a follower','T        emotes','M        sound on/off','Right-click an item','for more options','','Melee beats Ranged foes,','Ranged beats Magic foes,','Magic beats Melee foes','(x1.5 damage).'].forEach((l,i)=>tx(l,x+16,66+i*20,i>11?'#9fe8ff':'#ddd',11))}
/* making a character: Madame Fenwick's screen, for a new character */
function drawMake(){ctx.drawImage(UI.shop,0,0);
 card(W/2-170,7,340,30);tx('MAKE YOUR CHARACTER',W/2,30,'#ff0',20,'center');
 tx('Choose how you look and your name. Madame Fenwick can change them later.',W/2,62,'#bbb',11,'center');
 shopStyle();btn(W/2-100,H-54,200,38,'Back',()=>toTitle())}
function overlay(){
 ctx.fillStyle='rgba(20,12,6,.82)';ctx.fillRect(-VX,0,VWD(),H);
 card(120,70,560,410);frame(124,74,552,402);
 {
  tx('Oh dear, you are dead!',W/2,130,'#e03030',32,'center');
  tx(wkOn()?'Weekly score '+mS.toLocaleString()+(newBest?'   YOUR BEST!':'   (best '+wkMine().s.toLocaleString()+')')+'  ·  wave '+wave:mode==='chaos'?'Chaos score '+mS.toLocaleString()+(newBest?'   NEW BEST!':'   (best '+(G.cbest||0).toLocaleString()+')')+'  ·  wave '+wave:mode==='mayhem'?'Mayhem score '+mS.toLocaleString()+(newBest?'   NEW BEST!':'   (best '+G.mbest.toLocaleString()+')'):mode==='boss'||mode==='sboss'||mode==='fone'?'Boss fight lost':mode==='spire'?dgN().s+' floor '+(cur%SPFN+1)+': '+(wave>SPWV?'beaten by its boss':'reached wave '+wave+' of '+SPWV):'Reached wave '+wave+'   (best '+G.best+')',W/2,190,mode==='mayhem'&&newBest?'#8f8':'#fff',18,'center');
  tx(mode==='mayhem'?mK+' bosses slain  ·  '+kills+' kills  ·  '+Math.floor(mE/60)+'m '+(Math.floor(mE)%60)+'s':kills+' kills',W/2,224,'#fff',16,'center');
  tx(mode==='mayhem'?'Mayhem reward: +'+MREW.toLocaleString()+' coins (into your bank; you keep your pouch)':'+'+run.toLocaleString()+' coins this run'+(wkOn()&&WKGOT?'  ·  weekly reward: +'+WKGOT.toLocaleString()+' into your bank':mode==='chaos'||wkOn()?' (you keep your pouch)':''),W/2,254,'#e8c020',16,'center');
  tx(DCHT?DCHT:'Bank: '+G.bank.toLocaleString(),W/2,284,DCHT?'#f0b060':'#e8c020',DCHT?14:16,'center');
  tx('You keep what you wear and your banked coins. Food you ate is gone.',W/2,320,'#aaa',12,'center');
  if(!ONLINE){btn(W/2-170,380,150,44,'Return to town',toTown);btn(W/2+20,380,150,44,'Fight again',()=>reset(mode))}
  else if(OVER)btn(W/2-75,380,150,44,'OK',()=>order({k:'out'}),'#3a5a30')
 }
}
function winScr(){
 ctx.fillStyle='rgba(20,12,6,.82)';ctx.fillRect(-VX,0,VWD(),H);
 card(130,80,540,390);frame(134,84,532,382);
 const A=curA(),sp=spOn();
 tx(mode==='keep'?(KM&&KM.ex?'OUT OF THE OLD KEEP':'THE OLD KEEP IS CLEARED!'):mode==='boss'||mode==='sboss'||mode==='fone'?'BOSS DEFEATED!':mode==='hard'?'HARD MODE CLEARED!':sp?'FLOOR '+(cur%SPFN+1)+' CLEARED!':'AREA CLEARED!',W/2,132,'#8f8',30,'center');
 tx(mode==='keep'?(KM&&KM.ex?'You left on floor '+KM.f+' of '+KF:'All '+KF+' floors climbed  (clear #'+(G.kpc||0)+')')+'  ·  +'+run.toLocaleString()+' coins this run':(A.bn?A.bn+' have':T[A.boss].nm+' has')+' been defeated  (kill #'+(sp?G.spk[cur]:mode==='fone'?G.fok|0:G.kc[cur])+')',W/2,166,'#fff',14,'center');
 if(mode!=='keep')tx(wonBonus?'First clear bonus: +'+wonBonus.toLocaleString()+' coins':'No clear bonus (it is paid for the first clear only)',W/2,194,wonBonus?'#e8c020':'#bbb',wonBonus?15:12,'center');
 if(runDrops.length){
  tx('RARE DROP!',W/2,228,'#ffd84a',20,'center');
  {const sh=G.lbx.slice(),op=runDrops.map(id=>{const k=sh.indexOf(id);if(k<0)return true;sh.splice(k,1);return false}); /* unopened boxes keep their secret */
  runDrops.forEach((id,i)=>{const sx=W/2-26-(runDrops.length-1)*30+i*60;inset(sx,240,52,52);ctx.strokeStyle='#ffd84a';ctx.lineWidth=2;ctx.strokeRect(sx,240,52,52);if(op[i]){drawIcon(id,sx+4,244,44);if(inR(sx,240,52,52))tip=iTip(id)}else{tx('?',sx+26,276,rareCol(id),30,'center');if(inR(sx,240,52,52))tip=['A loot box','Open it to see what is inside']}});
  tx(runDrops.map((id,i)=>op[i]?iName(id):'an unopened box').join(', '),W/2,312,'#ffd84a',12,'center')}
  tx(G.claim.length?'Your bag was full: collect it from Captain Garrick.':'It is in your inventory.',W/2,330,'#ddd',11,'center');
 }else if(mode!=='keep')tx(mode==='fone'?'No rare drop this time (1 in 100 for his armour, 1 in 150 for a weapon).':'No rare drop this time (1 in 20 chance per kill).',W/2,240,'#aaa',12,'center');
 if(mode==='hard')tx(AREAS.every((a,i)=>(G.hcl||[])[i])?'Every dungeon cleared on hard. Nobody can teach you anything!':(G.hcl||[]).filter(Boolean).length+' of '+AREAS.length+' dungeons cleared on hard.',W/2,358,'#ff9a60',12,'center');
 if(mode==='run')tx(cur<AREAS.length-1?'Unlocked: '+AREAS[cur+1].n+'. You can now fight this boss again any time.':'You have conquered every dungeon!',W/2,358,'#b070d0',12,'center');
 if(mode==='spire')tx(cur%SPFN<SPFN-1?'Unlocked: floor '+(cur%SPFN+2)+', '+SPF[cur+1].n+'. You can fight this boss again any time.':dgN().end,W/2,358,'#b070d0',12,'center');
 if(ONLINE){btn(W/2-75,392,150,44,'OK',()=>order({k:'out'}),'#3a5a30');return} /* it2: out at once, not after the others */
 btn(W/2-170,392,150,44,'Leave the dungeon',()=>toTown(true));
 if(mode==='keep')btn(W/2+20,392,150,44,'Clear it again',()=>goFight(4,'keep'));
 else if(mode==='boss'||mode==='sboss'||mode==='fone'||mode==='hard'){const m=mode;btn(W/2+20,392,150,44,'Fight again',()=>reset(m))}
 else if(mode==='spire'){if(cur%SPFN<SPFN-1)btn(W/2+20,392,150,44,'Next floor',()=>goFight(cur+1,'spire'))}
 else if(cur<AREAS.length-1)btn(W/2+20,392,150,44,'Next area',()=>goFight(cur+1,'run'));
}
/* ---- the skill page: click a skill on the Stats tab for how to train it and what every level unlocks ---- */
let skInfo=null;
/* it2: hover an unlock on a skill's page to see where to find it */
function whereItem(id){{const w=wtWhere(id)||hgWhere(id);if(w)return w;if(foBrk(id)>=0)return 'A rare drop from the Forgotten One, in the Last Fortress';if(foIsG(id))return 'Repair a broken piece from the Forgotten One with one from the Hollow Throne'}const bs=Object.keys(BOSSDROP).filter(q=>BOSSDROP[q].includes(id)),b=bs[0];let w='';
 if(b&&b.startsWith('rb')){w=id[0]==='w'?'A rare drop from '+ANI[b].n+', in the Forgotten Realm':'A rare drop from '+(bs.length-1?bs.length+' bosses of the Forgotten Realm: the ones with a '+ARMS[ip(id)[1]].s+' weapon':ANI[b].n+', in the Forgotten Realm')}
 else if(b){const a=AREAS.find(q=>q.boss===b);w='A rare drop from '+bs.map(q=>{const f=SPF.find(v=>v.boss===q);return f?(f.bn||T[q].nm).replace(/^The /,'the '):'the '+T[q].nm}).join(' or ')+(a?' ('+a.n+')':'')}
 else{const [t,x,y]=ip(id);if(t==='w'){let sr;const i=+y,cr={'magic:10':'an ent limb (tree ents), willow logs and earth runes','magic:11':'goblin ears (wild goblins) and oak logs','magic:12':'orc hearts (the orc lands), maple logs and a ruby','melee:10':'orc teeth (the orc lands) and steel bars','ranged:10':'orc bowstrings (orc archers), maple logs and an orc tooth','ranged:11':'vine strings (goblin archers) and oak logs','magic:13':'full bladders (wild goblins), willow logs and a goblin ear'}[x+':'+i];sr=x==='melee'&&SMR.find(r=>r.id==='w:melee:'+i);const mk=!sr&&CRR.some(r=>r.id==='w:'+x+':'+i)?', or craft it at the fletching bench':'';w=i===0?'You start with it'+mk:i<=3?'Smithy Brom sells it, in town'+mk:cr?'Crafted: '+cr:i>=8&&i<=9?"Smithy Brom's master stock (finish his big order)"+mk:sr?'':'A dungeon boss drop' /* the anvil is added below */}
  else if(t==='a'){const A=ARMS[+x];w=A.s==='magma'?'Forgekeeper Ignar sells it for Magma Behemoth points, in the Magma Hollow below the mine':A.skill?'A rare drop while '+{fish:'fishing',hunt:'trapping',cook:'cooking',mine:'mining'}[A.s]:A.t2?"Elda's master stock (finish her big order)":'Elda sells it, in town'}}
 if(SMR.some(r=>r.id===id))w+=(w?'. Or make':'Make')+' it at the anvil (the forge, south of the quarry)';return w}
const TREEW={tree:'All over the woods and the Lakeside',oak:'The Lakeside, the town and the woods',willow:'Around the Lakeside lake',maple:'The quarry, south of the bank square',yew:'The quarry, south of the bank square',magic:'The quarry, south of the bank square',doak:'The Dark Oak Forest, north of the North woods'};
const FISHW={shore:'The Lakeside shore',jetty:'The end of the Lakeside jetty, or the port\'s piers',deep:'The port\'s far pier (deep water)',isle:'Sea Monster Isle (sail there with Old Marlo at the port)'};
function skillUnlocks(k){let L=[];if(k==='pharm')L=phUnlocks();
 if(ST.includes(k)){ITEMS[k].forEach(([n,lv,mh,c,sp],i)=>L.push([lv,n+' (+'+mh+' max hit)'+(sp?', boss drop':''),whereItem('w:'+k+':'+i)]));
  ARMS.forEach((A,i)=>{if(A.s===k||A.s==='magma'&&MAGK.includes(k))L.push([A.req,A.n+(A.s==='magma'?' set (for Magma Behemoth points)':A.skill?' skilling set (a rare drop, more often from harder catches)':' armour'+(A.boss?', boss drop':'')),whereItem('a:'+i+':0')])})}
 else if(k==='hp')[1,5,10,15,20,30,40,50].forEach(l=>L.push([l,(7+3*l)+' max HP','Comes with the level: deal damage to train Hitpoints']));
 else if(k==='pray')PRAY.forEach(q=>L.push([q.lv,q.n+': '+q.d,'Pick it in the Pray tab; Q turns it on and off. Bones from dungeons and animals train Prayer']));
 else if(k==='slay'){L.push([1,'Tasks from Sir Aldric; +1% damage against your task per level','Sir Aldric, in town']);BOSSQ.forEach(b=>L.push([b.slay,T[b.t].nm+' boss tasks (once you '+b.why+')','Ask Sir Aldric, in town']))}
 else if(k==='summ'){FOLS.forEach(f=>L.push(f.nw?[f.lv,f.n+': it has its own level and points','A quest from High Priestess Elowen, at Moonshadow Abbey']:[f.lv,f.n,'Summon it in a dungeon fight from the Summ tab (keys 4, 5, 6)']));FOLCAP.forEach((l,i)=>{if(i)L.push([l,(i+1)+' followers at once','Comes with the level'])})}
 else if(k==='hunt'){TRAPS.forEach(r=>L.push([r.lv,r.n+' (catches '+r.a.map(k=>(ANI[k].n.toLowerCase()+'s').replace('foxs','foxes').replace('wolfs','wolves').replace('deers','deer')).join(', ').replace(/, ([^,]*)$/,' and $1')+')',r.u?'Tobias makes it (his Unique page), at the Lakeside':'Tobias sells it, at the Lakeside']));[20,40,60,80].forEach(l=>L.push([l,'Set '+TRAPMAX(l)+' traps at once','Comes with the level']))}
 if(k==='hunt')hAni().forEach(t=>{const h=HUNT.find(q=>q[1]===t),z=[...new Set(HUNT.filter(q=>q[1]===t).map(q=>ZONES[q[0]]))].join(', ');L.push([ANI[t].lv,ANI[t].n+' ('+z+')','Found in: '+z])});
 else if(k==='wc'){AXES.forEach((a,i)=>L.push([a[1],a[0]+(i>=5?' (unique, from Jack)':' (Jack the lumberjack)'),(i>=5?'Jack makes it (his Unique page)':'Jack the lumberjack sells it')+', in the quarry']));Object.entries(TREES).forEach(([q,t])=>L.push([t.lv,t.n+'s: '+LOGS[t.log].n.toLowerCase()+(['maple','yew','magic'].includes(q)?' (the quarry)':''),TREEW[q]||'']));[10,20,30,40,50,60,70,80].forEach((l,i)=>L.push([l,'Log sack: holds '+sackCap(i+2)+' (from Jack)','Jack the lumberjack, in the quarry']))}
 else if(k==='mine'){PICKS.forEach((a,i)=>L.push([a[1],a[0]+(a[5]?' (found)':i>=6?' (Durrik unique)':i>=5?' (Dorrin unique)':' (Dorrin)'),a[5]?PKX[a[5]]+'. Dropped by '+pkSrc(i):i>=6?'Durrik, by the old shaft in the Dark Oak Forest':i>=5?'Dorrin makes it (his Unique page), by the mine in the quarry':'Dorrin sells it, by the mine in the quarry']));for(const o in ORES)L.push([ORES[o].lv,ORES[o].n+(ORES[o].dk?': Dark Oak mine ':': mine ')+ORES[o].L+', '+PKN[ORES[o].pk]+' pick',ORES[o].dk?'Floor '+ORES[o].L+' of the Dark Oak mine, in the east of the Dark Oak Forest'+(ORES[o].L>1?': climb down with a rope':'')+'. Rocks last longer on each floor down':'Level '+ORES[o].L+' of the mine: go down at the mine in the quarry'+(ORES[o].L>1?', and climb down with a rope':'')])}
 else if(k==='craft'){const sn=new Set();CRR.forEach(r=>{if(sn.has(r.gl))return;sn.add(r.gl);L.push([r.lv,r.gl,'The workshop, east of the forge'])});UGEAR.cr.L.forEach(s=>L.push([s.lv,iName(s.id)+' (unique)','Aurelia the crafter makes it (her Unique page), at the workshop']))}
 else if(k==='smith'){for(const b in BARS){const o=BARS[b];L.push([o.lv,o.n+'s: '+o.ore.map(([q,n])=>n+' '+iName(q).toLowerCase()).join(' + '),'Smelt it at the forge, south of the quarry'])}
  const sn=new Set();SMR.forEach(r=>{const [t,a]=ip(r.id),k=t==='a'?'a'+a:r.g===3?'wt'+r.lv:t==='w'?r.id:'t'+a;if(sn.has(k))return;sn.add(k); /* one line per tool tier and armour set */
   L.push([r.lv,(r.g===3?iName(r.id)+', falchion, spear, battleaxe':t==='a'?ARMS[+a].n.replace(/ armour$/,'').replace('drakeskin','skin'):t==='w'?iName(r.id):AXES[+a][0].replace(' axe','')+' axe, pickaxe')+' ('+r.need.map(([q])=>iName(q).toLowerCase().replace(/ (bar|hide|fur|pelt)$/,' $1s')).join(', ')+')','The anvil at the forge, south of the quarry (keep a hammer in your bag)'])});UGEAR.sm.L.forEach(s=>L.push([s.lv,iName(s.id)+' (unique, from Marcus)','Marcus the blacksmith makes it (his Unique page), at the forge']))}
 else if(k==='cook'){for(const r of MEALR)L.push([r.lv,r.n+' (heals '+r.h+')','A fire, with '+mealSay(r)]);for(const c of CROPK)L.push([CROP[c].lv,'Pick and grow '+cropPl(c),'The farms: south-west of the town, and by Fernford']);Object.values(COOKR).forEach(r=>{const f=FOOD[ip(r.o)[1]];L.push([r.lv,f.n+' (heals '+f.h+')'+(r.lv>=TOOLS_LV?', needs cooking tools':''),'Any fire: the garrison\'s or the Lakeside\'s campfire, or one you light from logs'+(r.lv>=TOOLS_LV?'. Pip sells cooking tools':'')])});}
 else if(k==='fish')Object.values(FISH).forEach(f=>L.push([f.lv,f.n+(f.at==='jetty'?' (end of the jetty)':f.at==='deep'?' (deep water)':f.at==='isle'?' (the isle)':' (lake shore)'),FISHW[f.at]||'']));
 return L.sort((a,b)=>a[0]-b[0])}
const SKHOW={melee:'Hit foes with a melee weapon. Melee is strong against Ranged foes.',ranged:'Hit foes with a bow. Ranged is strong against Magic foes.',
 magic:'Hit foes with a staff. Magic is strong against Melee foes.',hp:'Any damage you deal trains Hitpoints. More HP, more room for mistakes.',
 pray:'Pick up bones in dungeons and from animals you kill; big bones (mini-bosses, bosses, big animals) give more. Each level also adds prayer points.',
 slay:'Take a task from Sir Aldric and kill those monsters. Finish it for coins and Bounty XP.',
 summ:'Summon spirit followers in a fight (4, 5, 6) and let them hit things. Hits by your pet train it too.',
 hunt:'Set traps (from Tobias at the Lakeside) in the hunting grounds north, east and south of the lake. Animals come to them; collect a catch for Hunter XP, meat and a hide. Bait (Tobias sells it) draws just the animals you want, from twice as far. Fighting animals gives combat XP and bones only.',
 wc:'Keep an axe in your bag (Jack the lumberjack sells them) and press E by a tree. Maples, yews and starwoods grow in the quarry, south of the bank square.',
 mine:'Keep a pickaxe in your bag (Dorrin sells them) and press E by a rock in the mine, under the quarry south of the bank square. Rocks empty and come back. Tie a rope (Pip sells them) at a hole to climb down to richer ore. Verdite and skysteel are only in the Dark Oak mine, in the Dark Oak Forest.',
 cook:'Press E by a fire with raw meat or fish in your bag: the campfire in the town\'s garrison or at the Lakeside, or one you light from logs. Low levels sometimes burn food.',
 smith:'Take ore to the forge south of the quarry and press E to smelt bars (above iron they need coal). One click smelts all you can of that bar, and Smelt everything does every metal in your bag. With a hammer in your bag, press E at the anvil to make tools (bars and logs), weapons and armour (bars and hides). Or pay Marcus to smelt for you.',
 craft:'Pick flax and herbs in green places, dig clay (quarry) and sand (port), shear sheep, find gems while mining. At the workshop, east of the forge: spin, weave, sew, fletch, cut gems, make jewellery, pots, glass, traps and furniture, and runes at the obelisk.',
 fish:'Keep a fishing rod and some bait in your bag (Pip sells both), and press E by the ripples at the Lakeside or the port (south of the savanna). Each catch uses one bait.'};
let SKPG={k:'',p:0}; /* the skill page's list: which page, and of which skill. 32 lines a page; it opens at your level */
function drawSkillInfo(){const k=skInfo,x=30,y=30,w=W-60,h=H-60,L=skillUnlocks(k),nd=need(G.lv[k],k);
 BT=BT.filter(b=>b.x>=W);
 ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(-VX,0,VWD(),H);card(x,y,w,h);
 ctx.fillStyle=COL[k];ctx.fillRect(x+20,y+18,14,14);tx(SK[k].toUpperCase(),x+42,y+31,'#ffd860',18);
 tx(G.lv[k]>=MAXLV?'Level '+MAXLV+'   ·   '+xpTot(G,k).toLocaleString()+' xp in all':'Level '+G.lv[k]+'   ·   '+Math.floor(G.xp[k]).toLocaleString()+' / '+nd.toLocaleString()+' xp to level '+(G.lv[k]+1),x+w-20,y+31,'#ddd',11,'right');
 const W0=wrap(SKHOW[k],98);W0.forEach((l,i)=>tx(l,x+20,y+54+i*14,'#bbb',11));const yh=Math.max(98,58+W0.length*14+8);
 tx('WHAT EACH LEVEL UNLOCKS',x+20,y+yh,'#ffd860',12);
 const per=Math.floor((h-58-yh-14)/22),cols=L.length>14?2:1,pp=per*cols,np=Math.max(1,Math.ceil(L.length/pp)),cw=(w-40)/cols;
 if(SKPG.k!==k)SKPG={k,p:np<2?0:Math.floor(Math.max(0,L.filter(q=>q[0]<=G.lv[k]).length-1)/pp)};SKPG.p=cl(SKPG.p,0,np-1);
 let hv=null;L.slice(SKPG.p*pp,SKPG.p*pp+pp).forEach(([lv,t,wh],i)=>{const c=Math.floor(i/per),r=i%per,rx=x+20+c*cw,ry=y+yh+14+r*22,ok=G.lv[k]>=lv;
  if(wh&&mx>=rx&&mx<rx+cw-10&&my>=ry&&my<ry+20)hv=[t,'Where: '+wh];
  inset(rx,ry,cw-10,20);tx('Lv '+lv,rx+6,ry+14,ok?'#9d9':'#888',11);const mc=cols>1?37:88;tx(t.length>mc?t.slice(0,mc-1)+'…':t,rx+56,ry+14,ok?'#fff':'#999',11);if(ok)tx('✓',rx+cw-26,ry+14,'#9d9',11)});
 if(np>1){btn(x+w-400,y+h-48,46,34,'<',()=>{SKPG.p--},null,SKPG.p<1);tx('Page '+(SKPG.p+1)+' of '+np,x+w-290,y+h-26,'#ddd',12,'center');btn(x+w-226,y+h-48,46,34,'>',()=>{SKPG.p++},null,SKPG.p>=np-1)}
 btn(x+w-160,y+h-48,140,34,'Close [Esc]',()=>{skInfo=null;SKPG.k=''});
 tx('Hover an unlock to see where to find it',x+w-20,y+yh,'#9a8a6a',10,'right');if(hv&&!menu){const o=tip;tip=hv;drawTip();tip=o}
 BT.push({x:0,y:0,w:W,h:H,fn:()=>{}}); /* nothing under the page can be clicked */
}
/* the canvas fills the window (CSS); its backing store matches the shown size so text and pixels stay sharp.
   All drawing still uses the 1000 x 560 game coordinates: draw() scales by SCL. */
let SCL=1;
/* detail (it2, 2026-12-08: 4a): SET.dq 0 = Auto, 1 = High, 2 = Low. Auto lowers the picture's sharpness by itself, a step at a time,
   when the game runs under about 40 frames a second for a few seconds in town or a fight (it never goes back up on its own: no flicker) */
let DQA=0;const DQCAP=[4,1.5,1],dqCap=()=>SET.dq===1?4:SET.dq===2?1:DQCAP[DQA];
const DQM={n:0,s:0,t0:0};
function dqWatch(dt){if(SET.dq||DQA>=2||document.hidden||!(state==='town'||state==='play')){DQM.n=DQM.s=0;return}
 if(!DQM.t0)DQM.t0=performance.now()+6000;if(performance.now()<DQM.t0)return; /* not while it's starting up */
 DQM.n++;DQM.s+=dt;if(DQM.s<4)return;const fps=DQM.n/DQM.s;DQM.n=DQM.s=0;if(fps<40&&SCL>DQCAP[DQA+1]+.01){DQA++;DQM.t0=performance.now()+3000;note('Lower detail, to keep the game smooth (Options to change).',3)}}
function fitCanvas(){if(typeof TNP!=='undefined'&&TNP){FW=Math.max(CW,Math.min(1400,Math.round(H*innerWidth/Math.max(1,innerHeight))));VX=(FW-W)/2}else{FW=CW;VX=0}
 const k=Math.max(1,Math.min(dqCap(),(cv.clientWidth||FW)*(window.devicePixelRatio||1)/FW));
 if(Math.abs(k-SCL)>.01||cv.width!==Math.round(FW*k)){SCL=k;cv.width=Math.round(FW*k);cv.height=Math.round(H*k)}}
function drawCatch(){
 ctx.fillStyle='#1a120a';ctx.fillRect(-VX,0,VWD(),H);card(W/2-200,H/2-70,400,140);
 tx('Catching up with the game...',W/2,H/2-26,'#ffd860',16,'center');
 const f=CATCH.max>0?Math.max(0,Math.min(1,1-NQ.length/CATCH.max)):0;inset(W/2-150,H/2-6,300,16);ctx.fillStyle='#4ab04a';ctx.fillRect(W/2-148,H/2-4,Math.round(296*f),12);
 tx('About '+Math.max(1,Math.ceil(NQ.length*TPT*TK))+' s of play to catch up',W/2,H/2+34,'#bbb',11,'center');panel()}
function draw(){if(ONLINE&&CATCH&&['town','play','won','dead'].includes(state)){drawCatch();drawNet();return}
 if(rollOK()){PD=null;LMV.length=0;rollDraw();return}
 predPos(Math.min(.05,pNow()-(draw.t||pNow())));draw.t=pNow();
 smoothOn(Math.min(.05,pNow()-(draw.s||pNow())));draw.s=pNow();
 try{if(!PD){draw0();return}const sx=P.x,sy=P.y;P.x=PD.x;P.y=PD.y;try{draw0()}finally{P.x=sx;P.y=sy}}finally{smoothOff()}}
function draw0(){
 fitCanvas();if(VX){ctx.rawST(1,0,0,1,0,0);ctx.fillStyle='#0e0a07';ctx.fillRect(0,0,cv.width,cv.height)} /* phones: nothing left over at the sides */
 ctx.setTransform(SCL,0,0,SCL,0,0);ctx.imageSmoothingEnabled=false;
 if(!(state==='town'&&P&&w3z(P.zn)))CX=CY=0;
 BT=[];ICN=[];tip=null;if(state!=='house')BUILD=null;
 if(state==='title'){drawTitle();titlePanel()}
 else if(state==='make'){drawMake();titlePanel()}
 else if(state==='shop'){shop();panel();if(tab==='d')boxOverlay()}
 else if(state==='town'){MAPH=[];PSX=null;drawTown();lfwDraw();if(P&&!MAPBIG)hudOrbs();panel();if(MAPED)mapUI();if(VED||VPICK)vilUI();if(ONLINE){if(TRD)drawTrade();else drawTradeAsk()}}
 else if(state==='intro'){inDraw();if(IN&&!IN.cut){const ask=IN.ask,b=BT;panel();if(ask){BT=b.filter(q=>q.x<W);PBT=[]}else inPanel()}}
 else if(state==='house'){drawHouseScene();panel()}
 else if(state==='stor'){drawStorage();panel()}
 else if(state==='pets'){drawPetStor();panel()}
 else if(state==='ward'){drawWard();panel()}
 else if(state==='lobby'){drawLobby();panel()}
 else{PSX=null;drawGame();lfwDraw();panel();if(state==='dead')overlay();if(state==='won')winScr()}
 if(RIDE)drawRide(); /* an eagle's or a cart's ride (world/travel.js) */
 if(CUI)drawCui(); /* the crafting screen, over the play area */
 if(BRW)drawBrw();if(GSU)drawGsu();if(PHJ)drawPhJ();if(BOOK)drawBook();if(ENC)drawEnc();if(ACHV)drawAch();if(CLV)drawCl(); /* the encyclopedia */ /* the Beginner's Guide */ /* pharmacology: brewing, the journal */
 if(skInfo&&!['title','make','lobby'].includes(state))drawSkillInfo();
 if(OPT&&!['title','make'].includes(state)){drawOpts();panel();if(state==='intro')inPanel()}
 drawNet();drawLog();drawRare();drawPList();drawEmoWheel();drawXpp();drawToast();if(DRAG&&DRAG.on&&G.inv[DRAG.i]){tip=null;ctx.globalAlpha=.85;drawIcon(G.inv[DRAG.i],mx-22,my-22,44);ctx.globalAlpha=1}drawSellX();drawTip();drawMenu();drawCross();
}

