/* ================= the first 10 minutes: the hero's training yard (it2, 2026-12-27) =================
   Everyone sees it once per character, before town (openChar and createChar go through inAsk): Halden Brightward, the town's hero, teaches the
   controls as you try them, the combat triangle on three dummies, then every skill with one quick job. A messenger runs in, it fades to black,
   and intro/last-stand.js plays his last battle. A state of its own ('intro'), only on this computer: it is never online and never in the
   lockstep fight, so it may use anything (Math.random, sin, the clock).
   IN = {s: the step (INST), t: seconds in it, k: how far its job is 0-1, w: working at it, nw: a new character (keeps the tools and the XP),
     then: 'online' or not, h: the hero {x, y, a, wk, mv}, sh: shots in the air, fl: numbers that float up, d: the dummies, cut: the cutscene}
   G.intro: 0 not seen, 1 seen, 2 and up: a new character is at step G.intro - 2 (a reload carries on there). */
const INON=()=>!navigator.webdriver||location.hash.includes('intro'); /* not under the tests, unless they ask for it */
const HERO='Halden Brightward',HERO1='Halden',INW=900,INH=640;
/* the hero: tall, plate in blue and gold, a grey beard and a sword with a pale light in it. LSW: his sword's name for weapon-moves */
const HERO3={hum:1,h:1.16,th:1.08,shw:1.08,lg:1.12,sk:SKIN[1],top:'#4a6aa0',arm:'#c4ccd8',bot:'#3a4a68',boot:'#4a3020',belt:'#3a2414',glove:'#8a94a4',hair:{s:3,c:'#8a7a68'},beard:'#9a8a76',eye:'#2a4a7a',cape:'#2a4a9a',wp:'sword',wc:'#e8f4ff',gc:'#e8c040',
 body:(k,L,T0,T1)=>{const z=3*k;return [].concat(box3(-5*k,T0+3,z,5*k,T1-.4,z+.9,'#c4ccd8'),box3(-.7,T0+3.4,z+.9,.7,T1-1,z+1.2,'#e8c040'),box3(-2.6,T1-4,z+.9,2.6,T1-2.8,z+1.2,'#e8c040'),box3(-1.3,T0-.2,z,1.3,T0+2,z+.8,'#e8c040'),
  ...[-1,1].map(d=>grp3({x:d*6.6*k,y:T1-.4,rz:-d*.25},sph3(0,0,0,3.2*k,'#c4ccd8',{sy:.6,n:10,m:6}),lat3(0,-1.2,0,3.4*k,3.3*k,.7,10,'#e8c040'))))}};
const inTxt=(pc,ph)=>()=>TOUCH?ph:pc;
/* where things stand in the yard */
const IY={mid:[450,330],dum:[[250,170],[340,150],[430,170]],tree:[110,250],pond:[130,450],fire:[250,500],rock:[640,140],anvil:[770,190],bench:[790,300],bed:[700,420],pot:[560,520],snare:[420,540],call:[450,360],gate:[450,620],str:[[560,250],[600,330],[540,400]]};
const inNew=()=>Object.values(G.lv).every(v=>v===1)&&Object.values(G.xp).every(v=>!v);
const inKeep=(id)=>{if(IN.nw)giveItem(id)},inXp=(k,n)=>{if(!IN.nw)return;G.xp[k]+=n;lvl(k)};
/* a skill's job: go to it, press E, the work goes by itself. at: which place; wp: the tool in your hands; tl: what a new character is given */
const inJob=(sk,at,secs,o)=>Object.assign({sk,at,secs,go:IY[at],xp:12},o);
const INST=[
 {say:['Easy, easy! That was quite a knock you took yesterday.','I\'m '+HERO+'. I keep this town safe, and today I teach you how it\'s done.']},
 {say:['First, your feet. Walk over to the glowing ring.'],hint:inTxt('Walk with W A S D or the arrow keys','Drag with your left thumb to walk'),go:[450,430],ok:()=>inNear(450,430,30)},
 {say:['Good. Now look around you. A hero sees trouble coming.'],hint:inTxt('Turn the view: Z and X, or hold the middle mouse button and drag','Turn the view: drag two fingers sideways'),init:()=>{IN.c0=CAMT},ok:()=>{IN.k=Math.min(1,Math.abs(Math.atan2(Math.sin(CAMT-IN.c0),Math.cos(CAMT-IN.c0)))/.6);return IN.k>=1}},
 {say:['Look closer, or take a step back.'],hint:inTxt('Zoom with the mouse wheel','Pinch with two fingers to zoom'),init:()=>{IN.z0=ZMT},ok:()=>Math.abs(ZMT-IN.z0)>.2},
 {say:['Everything you carry is in your bag. Open it.'],hint:inTxt('Click the Inv tab in the panel on the right','Tap PANEL, then the Inv tab'),init:()=>{ptab='stats'},ok:()=>ptab==='inv'},
 {say:['You still look pale. Eat something! Food brings your health back.'],hint:inTxt('Press F to eat','Tap EAT'),init:()=>{P.hp=Math.max(1,Math.ceil(P.max*.35))},key:'f',on:()=>{P.hp=P.max;P.eat=.5;sfx('eat');inFloat(P.x,P.y,'+'+P.max,'#6aff6a');inXp('hp',10);return true}},
 {say:['Most people in town have something to say, to sell or to ask. Come and talk to me.'],hint:inTxt('Walk up to '+HERO1+' and press E','Walk up to '+HERO1+' and tap USE'),h:[400,250],key:'e',on:()=>inNear(IN.h.x,IN.h.y,60)||(inNote('Walk a little closer to him.',1.5),false)},
 {h:[340,250],say:['Now, steel. There are three ways to fight, and each one beats another:','MAGIC beats MELEE. MELEE beats RANGED. RANGED beats MAGIC.','Pick the right one and you hit half again as hard. See for yourself.']},
 inHit(0,'melee',2,'The red dummy fights with a sword: melee. Hit it with your own sword first.'),
 inHit(0,'magic',2,'Not much, is it? Now take the staff. Magic beats melee!'),
 inHit(1,'ranged',2,'The green one is an archer. Try your bow on it.'),
 inHit(1,'melee',2,'A scratch. Now rush it with the sword. Melee beats ranged!'),
 inHit(2,'magic',2,'The blue one is a mage. Throw some magic at it.'),
 inHit(2,'ranged',2,'It hardly noticed. Now the bow. Ranged beats magic!'),
 {h:[340,250],say:['You\'ve got it! When you fight, your special attack charges up. Let it loose.'],hint:inTxt('Press Space for a special attack','Tap SPEC'),init:()=>{P.spec=100},key:' ',on:()=>inSpec()},
 {say:['And when it gets ugly, pray. A prayer protects you as long as you have prayer points.'],hint:inTxt('Press Q to turn your prayer on','Tap PRAY'),key:'q',on:()=>{P.pray=true;sfx('bones');inXp('pray',10);return true}},
 {say:['That\'s the fighting. But nobody lives on fighting alone. Come, I\'ll show you a trade or two.'],init:()=>{P.pray=false},h:[200,290]},
 inJob('wc','tree',2.4,{h:[190,270],wp:'axe',hd:()=>AXEC[0],tl:['x:0'],say:['WOODCUTTING. Here, take this bronze axe. Chop that tree.'],verb:'chop',fx:['#c8a070','#8a6038','#e8d0a0']}),
 inJob('fish','pond',3,{h:[210,400],wp:'rod',hd:()=>RODC[0],tl:['o:0'],say:['FISHING. A rod, a bit of patience and a pond. See what bites.'],verb:'fish'}),
 inJob('cook','fire',2,{h:[320,470],tl:['t:0','f:trout'],say:['COOKING. Raw fish is no use to you. Roast it on the fire, and you have a meal that heals.'],verb:'cook',fx:['#ffb040','#8a8a8a']}),
 inJob('mine','rock',2.4,{h:[590,190],wp:'pick',hd:()=>PICKC[0],tl:['y:0'],say:['MINING. Swing the pickaxe at that rock and take the ore.'],verb:'mine',fx:['#9a9a9a','#6a6a6a','#d08a4a']}),
 inJob('smith','anvil',2.4,{h:[700,230],wp:'hammer',tl:['H:0'],say:['SMITHING. Ore melts into bars, and bars become blades. Hammer it into shape!'],verb:'hammer',fx:['#ffd060','#ff8020','#fff0a0']}),
 inJob('craft','bench',2,{h:[720,320],tl:['C:0'],say:['CRAFTING. Leather, gems, cloth, bows: made at a bench like this one.'],verb:'craft',fx:['#e8d0a0','#c8a070']}),
 inJob('farm','bed',2,{h:[630,430],xk:'craft',xp:4,say:['On the farms you can grow your own food and herbs. Put a seed in the soil.'],verb:'plant',fx:['#7a5a34','#5aa83a']}),
 inJob('pharm','pot',2.4,{h:[620,540],say:['PHARMACOLOGY. Herbs, water and a slow fire make potions. Give it a stir.'],verb:'brew',fx:['#8ae0a0','#c08aff']}),
 inJob('hunt','snare',2,{h:[360,510],tl:['j:0'],say:['HUNTING. Lay a snare, and dinner walks into it by itself.'],verb:'set it',fx:['#7a5a34','#8a8a90']}),
 {sk:'summ',h:[380,330],say:['SUMMONING. You don\'t have to fight alone. Call a spirit to your side.'],hint:inTxt('Press 4 to call a follower','Tap here: call a follower'),key:'4',tap:1,on:()=>{IN.fo={x:P.x+34,y:P.y+8,t:0};sfx('summon');burst(P.x+34,P.y,24,['#40d0a0','#e8fff4','#c8d0e0'],110,.7,0);inXp('summ',10);return true}},
 {sk:'slay',h:[450,300],say:['BOUNTIES. Sir Aldric in town pays for these. Your first one: three straw goblins!'],hint:inTxt('Defeat the 3 straw goblins (hold the left mouse button)','Defeat the 3 straw goblins (hold ATTACK)'),init:()=>{IN.g=IY.str.map(([x,y])=>({x,y,hp:3,s:0}))},ok:()=>{IN.k=IN.g.filter(g=>g.hp<=0).length/3;return IN.k>=1},end:()=>inXp('slay',10)},
 {h:[450,330],say:['Ha! Look at you. That\'s everything I can teach you in a yard. The rest is out there.','One more thing. When people need you, don\'t think about whether you\'ll win. You...']},
 {msg:1,say:['MESSENGER|Halden! HALDEN! It\'s coming! The sky over the north road has turned red!','MESSENGER|There\'s a thing in black at the head of them. The watch... the watch is gone.','So. It has found us after all. Ring the bells, get everyone to the south gate.','You. Stay behind me, and remember what I taught you.']},
];
function inHit(i,s,n,say){return {dum:i,st:s,n,h:[340,250],say:[say],hint:inTxt('Press '+(ST.indexOf(s)+1)+' for '+SNAME[s].toLowerCase()+', aim with the mouse and hold the left button','Pick '+SNAME[s].toLowerCase()+' below, then hold ATTACK'),init:()=>{IN.n=0},ok:()=>{IN.k=Math.min(1,IN.n/n);return IN.k>=1},end:()=>inXp(s,6)}}
const inNear=(x,y,r)=>Math.hypot(P.x-x,P.y-y)<r;
const inNote=(s,t)=>{IN.nt=s;IN.ntT=t||2;sfx('click')}; /* a word of help, over his box */
const inFloat=(x,y,s,c,big)=>IN.fl.push({x,y,s,c,t:1.1,big});
/* before town: true when the intro starts instead (then: what the title asked for) */
function inAsk(then){if(!G||ONLINE||G.intro===1||!INON())return false;inStart(then);return true}
function inStart(then,again){const nw=!again&&(G.intro>1||inNew());G.style=G.style||'melee';reset();state='intro';menu=null;OPT=0;bannerT=0;
 IN={s:0,t:0,k:0,w:0,line:0,nw,again:!!again,st0:G.style,then:then||'',h:{x:400,y:300,a:Math.PI/2,wk:0,mv:false},sh:[],fl:[],d:[0,1,2].map(()=>({t:9})),g:[],fo:null,m:null,fade:1,cut:null,out:0};
 P.zn=0;P.x=470;P.y=330;P.spec=100;P.pray=false;P.sh=0;CAM3=null;CAMT=CAMYAW=0;ZMT=ZM=2;setPit(36);GOTO=null;
 inStep(nw&&G.intro>1?Math.min(INST.length-1,G.intro-2):0)}
function inStep(i){IN.s=i;IN.t=0;IN.k=0;IN.w=0;IN.line=0;INJ=null;const q=INST[i];if(!q)return;if(IN.nw&&G.intro!==i+2){G.intro=i+2;save()}
 if(q.tl&&IN.nw)for(const id of q.tl)if(!hasN(id)||id[0]==='f')inKeep(id);if(q.init)q.init();if(q.msg)IN.m={x:IY.gate[0],y:IY.gate[1]+40,wk:0,mv:true}}
function inNext(){const q=INST[IN.s];if(q.end)q.end();if(q.sk&&q.verb)inXp(q.xk||q.sk,q.xp);sfx(q.sk||q.dum!=null?'coin':'click');
 if(IN.s+1>=INST.length){IN.out=.01;return}inStep(IN.s+1)}
/* the end, or Skip: into town (or on to the online lobby). Someone who skips gets the tools they missed */
function inEnd(){const I=IN;if(!I)return;if(I.nw)for(const q of INST)if(q.tl)for(const id of q.tl)if(id[0]!=='f'&&!hasN(id))giveItem(id);
 IN=null;INJ=null;G.intro=1;down=false;if(!I.nw)G.style=I.st0;PRT=[];FX=[];CAM3=null;CAMT=CAMYAW=0;setPit(36);if(P)P.pray=false;
 if(I.then==='online'){save();openLobby();return}
 toTown();if(!I.nw)atBack();save();if(I.nw){P.x=STATUE[0]+46;P.y=STATUE[1]+8;note('Many years later, the town stands again. '+HERO1+'\'s statue watches over it. Your story starts here, '+G.look.name+'.',9)}}
const inSkip=()=>{if(IN)inEnd()};
/* what E (or a tap on the box) does: the next line, or the step's job */
function inUse(){const q=INST[IN.s];if(IN.out||IN.cut)return;
 if(IN.line<q.say.length-1){IN.line++;sfx('click');return}
 if(q.verb){if(IN.w)return;if(!inNear(q.go[0],q.go[1],q.at==='pond'?95:62))return inNote('Walk up to the glowing ring first.',1.5);IN.w=.0001;return}
 if(q.key){if(q.key==='e'||q.tap)inDo();return}
 if(!q.ok&&(!q.msg||IN.m&&!IN.m.mv))inNext()}
function inDo(){const q=INST[IN.s];if(q.on&&q.on())inNext()}
function inKey(k,e){if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();if(!IN||e.repeat)return;
 if(k==='escape'){OPT=1;return}if(k==='m'){SET.mute=SET.mute?0:1;saveSettings();return}if(k==='c'){camReset();return}
 if(IN.cut)return;const q=INST[IN.s];
 if('123'.includes(k)&&k!==''){setStyle(ST[+k-1]);return}
 if(q.key===k&&k!=='e'){if(IN.line<q.say.length-1)IN.line=q.say.length-1;inDo();return}
 if(k==='e'||k==='enter')inUse()}
/* ---- fighting in the yard: only show, no sums from the real fight. A hit counts for a step when it's the style that was asked for ---- */
const INDS=['melee','ranged','magic'];
function inFoes(){const L=IY.dum.map(([x,y],i)=>({x,y,i,s:INDS[i]}));for(const g of IN.g)if(g.hp>0)L.push({x:g.x,y:g.y,g,s:'melee'});return L}
function inLand(f,s,sp){const q=INST[IN.s],weak=WEAK[f.s]===s,n=(sp?4:0)+(weak?3:2);sfx('hit',30);burst(f.x,f.y-16,6,['#d8b860','#b89040','#f0e0a0'],80,.4,160);
 inFloat(f.x,f.y-4,String(n)+(weak?' !':''),weak?'#ffd840':'#fff',weak);
 if(f.g){f.g.hp-=weak?1.5:1;f.g.s=.25;if(f.g.hp<=0){sfx('kill');burst(f.x,f.y-12,22,['#d8b860','#b89040','#7a9a40'],130,.7,160)}return}
 IN.d[f.i].t=0;if(q.dum===f.i){if(q.st===s)IN.n++;else if(!IN.hn||IN.hn<performance.now()){IN.hn=performance.now()+3000;inNote('Use '+SNAME[q.st].toLowerCase()+' for this one: '+(TOUCH?'pick it below':'press '+(ST.indexOf(q.st)+1))+'.',2.5)}}}
function inFire(a,sp){const s=P.style,ux=Math.cos(a),uy=Math.sin(a);P.swing=P.swT=sp&&s==='melee'?.4:.18;P.sa=a;P.arc=Math.PI/3;P.spec_=sp&&s==='melee';P.rng=62;P.tx=P.x+ux*99;P.ty=P.y+uy*99;
 if(s==='melee'){sfx(sp?'specm':'swing');for(const f of inFoes()){const dx=f.x-P.x,dy=f.y-P.y,d=Math.hypot(dx,dy);if(d<(sp?90:74)&&(sp||d<26||(dx*ux+dy*uy)/d>.4))inLand(f,s,sp)}return}
 sfx(sp?s==='magic'?'firework':'specr':s==='magic'?'cast':'bow');for(const da of sp?[-.2,-.1,0,.1,.2]:[0])IN.sh.push({x:P.x+ux*16,y:P.y+uy*16,vx:Math.cos(a+da)*(s==='magic'?300:430),vy:Math.sin(a+da)*(s==='magic'?300:430),s,sp,t:1.6})}
function inAim(){if(!TOUCH)return s2w(mx,my+16*CP3*ZM);if(TAJ&&(TAJ.x||TAJ.y)){const [a,b]=s2w(W/2+TAJ.x*200,H*.56+TAJ.y*200),[c,d]=s2w(W/2,H*.56);return [P.x+a-c,P.y+b-d]}
 let b=null,bd=1e9;const q=INST[IN.s];for(const f of inFoes()){const d=Math.hypot(f.x-P.x,f.y-P.y)-(q.dum===f.i&&!f.g?500:0);if(d<bd){bd=d;b=f}}return b?[b.x,b.y]:[P.x,P.y+50]}
function inSpec(){if(P.spec<50)P.spec=100;P.spec-=50;let b=null,bd=1e9;for(const f of inFoes()){const d=Math.hypot(f.x-P.x,f.y-P.y);if(d<bd){bd=d;b=f}}
 inFire(b?Math.atan2(b.y-P.y,b.x-P.x):0,1);shake=6;FX.push({x:P.x,y:P.y,r:70,t:.3,col:COL[P.style]});return true}
/* what you can't walk through */
const INSOL=()=>[[IY.tree[0],IY.tree[1]+4,16],[IY.pond[0],IY.pond[1],62],[IY.fire[0],IY.fire[1],16],[IY.rock[0],IY.rock[1],22],[IY.anvil[0],IY.anvil[1],28],[IY.bench[0],IY.bench[1],30],[IY.pot[0],IY.pot[1],22],...IY.dum.map(([x,y])=>[x,y,16]),...IN.g.filter(g=>g.hp>0).map(g=>[g.x,g.y,12]),[IN.h.x,IN.h.y,14]];
function inWalk(o,tx_,ty_,sp,dt){const dx=tx_-o.x,dy=ty_-o.y,d=Math.hypot(dx,dy);o.mv=d>3;if(!o.mv)return true;const m=Math.min(d,sp*dt);o.x+=dx/d*m;o.y+=dy/d*m;o.a=Math.atan2(dy,dx);o.wk+=dt*11;return false}
function inUpdate(dt){if(!IN)return;const I=IN;I.t+=dt;for(const f of I.fl)f.t-=dt;I.fl=I.fl.filter(f=>f.t>0);
 if(I.cut){lsUpdate(dt);return}
 if(I.out){I.out+=dt;if(I.out>2.2){I.cut=lsNew();I.out=0;I.fade=1}return}
 I.fade=Math.max(0,I.fade-dt*.8);if(OPT)return;const q=INST[I.s];
 for(const k of ['swing','cd','eat'])if(P[k]>0)P[k]=Math.max(0,P[k]-dt);for(const d of I.d)d.t+=dt;for(const g of I.g)if(g.s>0)g.s-=dt;if(!P.swing)P.spec_=false;
 /* your feet: the screen's way, in the yard */
 let [dx,dy]=I.w?[0,0]:kAx();if(dx||dy){const [a,b,c,d]=GT,det=a*d-b*c||1,wx=(d*dx-c*dy)/det,wy=(-b*dx+a*dy)/det,l=Math.hypot(wx,wy)||1;dx=wx/l;dy=wy/l}
 walk(dx,dy,dt);if(P.mv){let x=cl(P.x+dx*150*dt,34,INW-34),y=cl(P.y+dy*150*dt,54,INH-34);for(const [cx,cy,r] of INSOL()){const ex=x-cx,ey=y-cy,d=Math.hypot(ex,ey)||.01;if(d<r+9){x=cx+ex/d*(r+9);y=cy+ey/d*(r+9)}}P.x=cl(x,34,INW-34);P.y=cl(y,54,INH-34)}
 if(I.ntT>0)I.ntT-=dt;P.sh=q.dum!=null||q.sk==='slay'||q.key===' '||down||P.swing>0?0:1; /* the weapon is out only for fighting */
 /* attacks */
 P.dn=down&&!I.w&&!(mx>=W&&!TOUCH);if(P.dn){const [ax,ay]=inAim();P.tx=ax;P.ty=ay;if(!(P.cd>0)){P.cd=CD[P.style]/kAtk(P,P.style);inFire(Math.atan2(ay-P.y,ax-P.x))}}
 for(const b of I.sh){b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;for(const f of inFoes())if(b.t>0&&Math.hypot(f.x-b.x,f.y-b.y)<20){b.t=0;inLand(f,b.s,b.sp)}if(b.x<14||b.x>INW-14||b.y<20||b.y>INH)b.t=0}I.sh=I.sh.filter(b=>b.t>0);
 /* the hero goes to where he is needed, then looks at you */
 const h=q.h||[I.h.x,I.h.y];if(inWalk(I.h,h[0],h[1],170,dt))I.h.a=Math.atan2(P.y-I.h.y,P.x-I.h.x);
 if(I.fo){const f=I.fo,d=Math.hypot(P.x-f.x,P.y-f.y);f.t+=dt;if(d>46){f.x+=(P.x-f.x)/d*150*dt;f.y+=(P.y-f.y)/d*150*dt}}
 if(I.m&&I.m.mv)inWalk(I.m,I.h.x+4,I.h.y+66,210,dt);
 /* the job in hand */
 if(I.w&&q.verb){const was=I.k;I.k=Math.min(1,I.k+dt/q.secs);INJ={t:{x:q.go[0],y:q.go[1]},k:I.k*q.secs/2.2,wp:q.wp||null,hd:q.hd?q.hd():null};
  const beat=Math.floor(I.k*q.secs/1.1+.25)>Math.floor(was*q.secs/1.1+.25);if(beat&&q.at!=='pond'){sfx(q.at==='pot'||q.at==='fire'?'bones':'hit',60);if(q.fx)burst(q.go[0]+(P.x-q.go[0])*.3,q.go[1]+(P.y-q.go[1])*.3-6,7,q.fx,80,.5,200)}
  if(q.at==='pond'&&Math.random()<dt*2)burst(q.go[0]+10,q.go[1],3,['#bfe8ff','#ffffff'],40,.4,120);
  if(I.k>=1){inFloat(q.go[0],q.go[1]-20,q.sk==='farm'?'Planted!':SK[q.sk]+' +'+q.xp+' xp','#8aff8a',1);inNext()}return}
 INJ=null;if(q.ok&&I.t>.4&&q.ok())inNext()}
/* ---- the yard's picture ---- */
let INBG=null;
function inBg(){if(INBG)return INBG;const c=document.createElement('canvas');c.width=INW+400;c.height=INH+400;const g=c.getContext('2d');let sd=77;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;g.translate(200,200);
 const pal=['#5f8a3a','#64903e','#5a8436','#6a9642'],dirt=['#a08256','#987a50','#a88a5e','#90744a'],blob=(L,x,y)=>L.some(([cx,cy,rx,ry])=>((x-cx)/rx)**2+((y-cy)/ry)**2<1+.16*Math.sin(x*.11+cy)+.13*Math.cos(y*.13+cx));
 const D=[[340,190,170,75],[450,345,120,75],[250,490,64,52],[735,235,130,130],[560,515,85,60],[110,255,52,38],[640,150,60,48],[420,540,64,44],[450,480,46,190]],S_=[[...IY.pond,86,66]],Wt=[[...IY.pond,70,52]];
 for(let y=-200;y<INH+200;y+=4)for(let x=-200;x<INW+200;x+=4){const n=Math.floor(rr()*4),w=blob(Wt,x,y),s=!w&&blob(S_,x,y),d=blob(D,x,y);g.fillStyle=w?['#3a78a8','#3f80b0','#3672a0','#4488b8'][n]:s?['#c8b07a','#c0a872','#d0b884','#b8a06a'][n]:d?dirt[n]:pal[n];g.fillRect(x,y,4,4)}
 for(let i=0;i<900;i++){const x=rr()*(INW+380)-190,y=rr()*(INH+380)-190;if(blob(D,x,y)||blob(S_,x,y))continue;g.fillStyle=['#7aa84a','#4e7630','#86b454'][i%3];g.fillRect(x,y,2,5);g.fillRect(x+3,y+1,2,4);if(i%23===0){g.fillStyle=['#f0e060','#e8e8f8','#e08ab0'][i%3|0];g.fillRect(x,y-2,3,3)}}
 {const [bx,by]=IY.bed;g.fillStyle='#4a3420';g.fillRect(bx-44,by-26,88,52);for(let r=0;r<4;r++){g.fillStyle='#6a4a2c';g.fillRect(bx-40,by-22+r*12,80,7);g.fillStyle='#7a5836';g.fillRect(bx-40,by-22+r*12,80,2)}}
 return INBG=c}
const inDum=i=>{const c=COL[INDS[i]];return [].concat(lat3(0,0,0,7,6,2,8,'#5a3d22'),lat3(0,0,0,1.6,1.6,30,6,'#6a4a2a'),box3(-12,22,-1,12,24.5,1,'#6a4a2a'),sph3(0,20,0,7,'#d0b070',{sy:1.4,n:9,m:7}),sph3(0,34,0,5,'#dcc080',{n:9,m:6}),box3(-7.4,17,-7.2,7.4,20,7.2,c),
 grp3({y:21,z:7.4,rx:Math.PI/2},lat3(0,0,0,4.6,4.6,.5,12,'#f0ead8'),lat3(0,.4,0,3,3,.4,12,c),lat3(0,.8,0,1.3,1.3,.4,10,'#f0ead8')),
 i===0?grp3({x:12,y:23,z:2},box3(-.8,-3,-.8,.8,2,.8,'#5a3a1e'),box3(-2.6,2,-1,2.6,3,1,'#b89040'),box3(-1,3,-.4,1,15,.4,'#c8ccd4')):i===1?grp3({x:12,y:24,z:2},bow3(1,'#7a5030')):grp3({x:12,y:10,z:2},lat3(0,0,0,.8,.8,26,6,'#6a4a2a'),sph3(0,28,0,2.6,'#5ab0ff',{e:1,n:8,m:6})))};
const STRAWG={h:.78,sk:'#c8a858',top:'#a88040',bot:'#c8a858',boot:'#8a6a3a',belt:'#5a3a1e',head:'gob',eye:'#2a1a10',wp:null,hs:1.05,lg:.75};
/* a figure from its look at a spot: J = a pose from weapon-moves (beat, u), or walking */
function inFig(key,S,x,y,a,mv,wk,pose,o){if(o&&o.lie)key+=':l'+o.lie;const J=pose&&wpPose(pose[0],pose[1],pose[2],mv?fr3(true,wk):null),S2=J?Object.assign({},S,{J}):S,K=pose?':'+pose[0]+pose[1]+'u'+Math.round(pose[2]*32)+(mv?'w'+fr3(true,wk):''):'';
 m3(key+K,po=>{const F=hum3(S2,po);return o&&o.lie?grp3({y:4,rx:-Math.PI/2*o.lie},F):F},x,y,yaw3(Math.cos(a),Math.sin(a)),J?8:fr3(mv,wk),false,o&&o.gl?{gl:o.gl}:undefined)}
const inPut=(x,y,f)=>UP3.push({wx:x,wy:y,f});
function inProp(k,mk,x,y,sh,r){inPut(x,y,()=>{U3(x,y);if(sh)sh3(x,y,sh);m3('in:'+k,mk,x,y,CAMYAW+(r||0)*Math.PI/2,8,false,{st:1})})}
function inSort(){UP3.forEach(o=>o.dp=GT[1]*o.wx+GT[3]*o.wy);UP3.sort((a,b)=>a.dp-b.dp);for(const u of UP3){ctx.globalAlpha=1;u.f()}UP3=[];ctx.globalAlpha=1}
const inName=(s,x,y,h,c)=>{U1(x,y);tx(s,x,y-h*ZM/2,c||'#ffe8a0',11,'center')};
function inRing(x,y,r){const t=performance.now()/1000,b=.5+.5*Math.sin(t*4);G3();ctx.strokeStyle='rgba(255,226,110,'+(.55+.4*b)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r+b*3,0,7);ctx.stroke();ctx.fillStyle='rgba(255,226,110,'+(.10+.08*b)+')';ctx.beginPath();ctx.arc(x,y,r+b*3,0,7);ctx.fill()}
function inDraw(){if(!IN)return;if(IN.cut){lsDraw();return}
 const I=IN,q=INST[I.s],t=performance.now()/1000;{camKeys(Math.min(.05,t-(inDraw.t||t)));inDraw.t=t}
 V3ON=true;const cx=P.x*.75+I.h.x*.25,cy=P.y*.75+I.h.y*.25;if(!CAM3)CAM3={x:cx,y:cy};CAM3.x+=(cx-CAM3.x)*.1;CAM3.y+=(cy-CAM3.y)*.1;const k=shake>0&&SET.shake?shake:0;camSet(CAM3.x,CAM3.y,(Math.random()-.5)*k,(Math.random()-.5)*k-24);
 S3S();ctx.fillStyle='#3f6428';ctx.fillRect(-VX,0,VWD(),H);OX3=OY3=0;G3();ctx.drawImage(inBg(),-200,-200);
 if(q.go&&!I.w)inRing(q.go[0],q.go[1]+(q.verb?q.at==='pond'?0:4:0),q.at==='pond'?82:q.verb?34:24);
 if(q.dum!=null)inRing(IY.dum[q.dum][0],IY.dum[q.dum][1]+4,24);
 UP3=[];DZ=-1;const wl=()=>wall3('stone','#7a766c');
 for(let x=20;x<INW;x+=40){inProp('wall',wl,x,30,0);if(Math.abs(x-IY.gate[0])>50)inProp('wall',wl,x,INH-6,0)}for(let y=50;y<INH-10;y+=40){inProp('wallv',()=>grp3({ry:Math.PI/2},wl()),14,y,0);inProp('wallv',()=>grp3({ry:Math.PI/2},wl()),INW-14,y,0)}
 for(const x of [IY.gate[0]-46,IY.gate[0]+46]){inProp('lamp',T3M.lamp,x,INH-14,5)}
 IY.dum.forEach(([x,y],i)=>inPut(x,y,()=>{const d=I.d[i],w=d.t<.5?Math.sin(d.t*26)*.22*(1-d.t*2):0,m=Math.round(w*20);U3(x,y);sh3(x,y,11);m3('in:dum'+i+':'+m,()=>grp3({rz:m/20},inDum(i)),x,y,CAMYAW,8,false,{st:1});inName(SNAME[INDS[i]],x,y,88,COL[INDS[i]])}));
 inPut(...IY.tree,()=>{const [x,y]=IY.tree;U3(x,y);sh3(x,y,22);mTree('tr3:oak',TREE3.oak,x,y,2,0)});
 inProp('rock',()=>[].concat(rock3('#7a766e',2.2),...[[-5,8,8],[6,9,6],[1,13,3]].map(([a,b,c])=>sph3(a,b,c,2.4,'#d0803a',{n:6,m:4}))),...IY.rock,18);
 inPut(...IY.fire,()=>{const [x,y]=IY.fire;U3(x,y);sh3(x,y,14);m3('in:fire',()=>[0,1,2].map(i=>grp3({y:2,ry:i*1.05},grp3({rz:Math.PI/2},lat3(0,-9,0,2,2,18,6,'#5a3a20')))).flat(),x,y,CAMYAW,8,false,{st:1});fxFire(x,y-3,.9)});
 inProp('anvil',T3M.anvil,...IY.anvil,20);inProp('wood',T3M.wood,...IY.bench,22,3);inProp('cauldron',T3M.cauldron,...IY.pot,18);
 for(const [x,y] of [[60,90],[84,78],[850,80]])inProp('barrel',T3M.barrel,x,y,8);inProp('crates',T3M.crates,840,560,10);inProp('sack',T3M.sack,770,440,6);for(const [x,y] of [[60,560],[840,400],[540,70],[200,80]])inProp('bush',T3M.bush,x,y,9);inProp('bench',T3M.bench,600,60,10);
 const past=k=>INST.findIndex(s=>s.at===k)<I.s;
 if(past('bed')||q.at==='bed'&&I.w)[[-26,-14],[0,-14],[26,-14],[-26,10],[0,10],[26,10]].forEach(([a,b],i)=>inProp('crop'+(past('bed')?2:0),()=>[].concat(lat3(0,0,0,.7,.4,past('bed')?6:2,5,'#4a9a3a'),sph3(0,past('bed')?7:2.6,0,past('bed')?3.4:1.4,'#6ac04a',{sy:.7,n:7,m:5})),IY.bed[0]+a,IY.bed[1]+b,0));
 if(past('snare')||q.at==='snare'&&I.k>.5)inProp('snare',()=>trap3(0),...IY.snare,10);
 for(const g of I.g)if(g.hp>0)inPut(g.x,g.y,()=>{U3(g.x,g.y);sh3(g.x,g.y,9);inFig('instraw'+(g.s>0?'h':''),g.s>0?Object.assign({},STRAWG,{sk:'#fff0c0',top:'#fff0c0'}):STRAWG,g.x,g.y,Math.atan2(P.y-g.y,P.x-g.x),false,0);inName('Straw goblin',g.x,g.y,64,'#e8c878')});
 inPut(I.h.x,I.h.y,()=>{U3(I.h.x,I.h.y);sh3(I.h.x,I.h.y,10);inFig('inhero',HERO3,I.h.x,I.h.y,I.h.a,I.h.mv,I.h.wk);inName(HERO,I.h.x,I.h.y,96)});
 if(I.m)inPut(I.m.x,I.m.y,()=>{U3(I.m.x,I.m.y);sh3(I.m.x,I.m.y,8);inFig('inmsg',LSMSG,I.m.x,I.m.y,I.m.a||-Math.PI/2,I.m.mv,I.m.wk);inName('Messenger',I.m.x,I.m.y,78,'#ffb0a0')});
 if(I.fo)inPut(I.fo.x,I.fo.y,()=>{const f=I.fo,mv=Math.hypot(P.x-f.x,P.y-f.y)>47;U3(f.x,f.y);sh3(f.x,f.y,7);ctx.globalAlpha=.9;inFig('infol',FOL3[0],f.x,f.y,Math.atan2(P.y-f.y,P.x-f.x),mv,f.t*11);ctx.globalAlpha=1});
 V3W=true;try{drawPlayer(P,true)}finally{V3W=false}
 if(I.w&&q.at==='pond'){const a=Math.atan2(q.go[1]-P.y,q.go[0]-P.x);inPut(P.x,P.y+1,()=>npcLine(P.x,P.y,{x:q.go[0],y:q.go[1]},I.k>.8))}
 inSort();G3();
 for(const b of I.sh){const c=COL[b.s],s=b.s==='magic'?1.5:1;G3();const m=ctx.getTransform();ctx.setTransform(m.a,m.b,m.c,m.d,m.e,m.f-14*ZM*CP3*SCL);ctx.strokeStyle=c;ctx.lineWidth=3*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.045,b.y-b.vy*.045);ctx.stroke();ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3(c),b.x-14*s,b.y-14*s,28*s,28*s);ctx.globalCompositeOperation='source-over'}
 G3();fxRings();fxParts();
 for(const f of I.fl){U1(f.x,f.y);ctx.globalAlpha=Math.min(1,f.t*2);tx(f.s,f.x,f.y-52-(1.1-f.t)*34,f.c,f.big?18:14,'center')}ctx.globalAlpha=1;
 S3S();V3ON=false;OX3=OY3=0;LIT.length=0;
 /* health, prayer and special, as in town, then what he says */
 hudOrbs();inTalk(q);
 const f=I.out?Math.min(1,I.out/1.6):I.fade;if(f>0){ctx.fillStyle='rgba(0,0,0,'+f+')';ctx.fillRect(-VX,0,VWD(),H)}}
/* the box at the bottom: who speaks, the line, and what to do */
function inTalk(q){const I=IN,x=W/2-330,w=660,h=104,y=H-h-(TOUCH?6:10),wait=q.msg&&I.m&&I.m.mv;tx('TRAINING  '+(I.s+1)+' / '+INST.length,W/2,22,'#ffe8a0',12,'center');ctx.fillStyle='#1a120a';ctx.fillRect(W/2-90,28,180,6);ctx.fillStyle='#e8c040';ctx.fillRect(W/2-90,28,180*I.s/INST.length,6);
 btn(W-112,10,100,26,'Skip intro',()=>{IN.ask=1},'#4a2a20');
 let [who,s]=[HERO,q.say[I.line]];if(s.includes('|'))[who,s]=s.split('|');if(wait){who='';s='Someone is running through the gate...'}
 if(I.ntT>0){const nw=I.nt.length*8+24;ctx.fillStyle='rgba(20,12,6,.85)';ctx.fillRect(W/2-nw/2,y-32,nw,24);tx(I.nt,W/2,y-15,'#ffb070',12,'center')}
 card(x,y,w,h);tx(who.toUpperCase(),x+18,y+22,'#ffd860',12);wrap(s,82).forEach((l,i)=>tx(l,x+18,y+42+i*16,'#f4ead0',12));
 const last=I.line>=q.say.length-1,hint=!last?'':q.verb?(TOUCH?'Walk to the ring and tap USE to ':'Walk to the ring and press E to ')+q.verb:q.hint?q.hint():'';
 if(hint)txFit(hint,x+18,y+h-14,'#8fe8ff',12,'left',w-(q.key==='e'||q.verb||q.tap?150:200));
 if(q.dum!=null||q.sk==='slay')ST.forEach((s,i)=>{const on=P.style===s;btn(x+w-186+i*60,y+h-30,56,22,SNAME[s],()=>setStyle(s),on?'#6a7a30':q.st===s?'#8a5a20':null)});
 else if(I.k>0&&(I.w||q.ok)){ctx.fillStyle='#120a04';ctx.fillRect(x+w-150,y+h-24,132,10);ctx.fillStyle='#7ad050';ctx.fillRect(x+w-149,y+h-23,130*I.k,8)}
 else if(!wait&&(!last||!q.hint&&!q.verb))btn(x+w-138,y+h-32,120,24,TOUCH?'Next':'Next  [E]',inUse,'#3a5a30');
 else if(q.verb&&!I.w)btn(x+w-138,y+h-32,120,24,(TOUCH?'':'[E]  ')+q.verb[0].toUpperCase()+q.verb.slice(1),inUse,inNear(q.go[0],q.go[1],q.at==='pond'?95:62)?'#3a5a30':null);
 else if(q.tap)btn(x+w-138,y+h-32,120,24,TOUCH?'Call':'[4]  Call',inUse,'#3a5a30');
 if(I.ask){BT=[];ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(-VX,0,VWD(),H);card(W/2-190,H/2-70,380,130,1);tx(I.again?'Leave the intro?':'Skip the training and the battle?',W/2,H/2-34,'#ffe8a0',14,'center');tx(I.again?'Back to town.':I.nw?'You still get the tools. Replay it in Options.':'You can replay it in Options.',W/2,H/2-12,'#ddd',11,'center');btn(W/2-160,H/2+10,150,34,'Skip it',inSkip,'#5a2a20');btn(W/2+10,H/2+10,150,34,'Keep going',()=>{IN.ask=0},'#3a5a30')}}
/* the side panel in the yard: only its styles, its tabs and Options work */
function inPanel(n0){const ok=b=>b.x<W||b.x>=W+170&&b.y<20||b.y>=21&&b.y<72&&b.x<W+6+3*47||b.y>=77&&b.y<99,f=b=>{if(b.x>=W&&b.y>=21&&b.y<72){const s=ST[Math.round((b.x-W-6)/47)];b.fn=()=>setStyle(s)}return b};BT=BT.filter(ok).map(f);PBT=PBT.filter(ok).map(f)}
