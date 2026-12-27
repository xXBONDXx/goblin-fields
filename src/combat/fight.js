/* ================= combat =================
   The fight runs in fixed steps of TK seconds, with its own seeded random numbers and only maths that gives the
   same answer in every browser (no Math.random, sin, cos, atan2 or hypot here). So a list of orders played from the
   same seed gives the same fight on every computer, which is what online co-op needs.
   Players are PL[slot]; P is this computer's player. Anything a player does is an order (order()); solo applies it
   at the next step. The save (G) only ever changes for P, on this computer. Splats, particles and sounds are
   only for show and may use anything. */
const TK=1/60;
/* the dungeon's exit (.bond567, 2026-12-06): after the last boss an exit opens, so the team can pick up the loot first.
   EXT: seconds before it closes by itself (0 = shut); p.ex: that player has stepped through */
let EXT=0;const EXX=AW/2,EXY=AH/2,EXTIME=60; /* it2 (2026-12-10): in the middle of the arena (it was by the west wall) */
let PL=[],ME=0,RS=1,NID=1,OVER='',NP=1,MB=[],SQ=[],acc=0,lastIn='',lastKit='',newBest=false,RWD=true,LIVE=true,AWS=0;const AWMAX=12*60;
/* earn(): rewards count here. RWD: the first time this part of the match is played on this computer (a reload replays
   it). LIVE: this computer ran this fight from its start, from the players' orders; a fight that was loaded from
   another computer's copy of the world (a snapshot or a repair) pays nothing, so nobody's data can change your save */
const earn=()=>RWD&&LIVE;
/* mine(p): p is this computer's player, and rewards count */
const mine=p=>p===P&&earn();
/* inF(p): p is in the fight (online, players who didn't go stay in town: tw) */
const inF=p=>!!p&&!p.left&&!p.tw;
/* seeded random numbers (mulberry32) */
function rnd(){RS=(RS+0x6D2B79F5)|0;let t=Math.imul(RS^(RS>>>15),1|RS);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}
const SR=(a,b)=>Math.floor(a+rnd()*(b-a+1));
/* sine and cosine from a fixed polynomial: Math.sin can differ in the last bit between browsers */
function dsin(x){const PI=Math.PI;if(x>PI||x<-PI)x-=2*PI*Math.floor((x+PI)/(2*PI));if(x>PI/2)x=PI-x;else if(x<-PI/2)x=-PI-x;
 const z=x*x;return x*(1+z*(-1/6+z*(1/120+z*(-1/5040+z*(1/362880+z*(-1/39916800+z*(1/6227020800-z/1307674368000)))))))}
const dcos=x=>dsin(x+Math.PI/2);
const dist=(ax,ay,bx,by)=>{const dx=ax-bx,dy=ay-by;return Math.sqrt(dx*dx+dy*dy)};
function unit(dx,dy){const d=Math.sqrt(dx*dx+dy*dy);return d>0?[dx/d,dy/d]:[1,0]}
const pw=(b,n)=>{let r=1;for(let i=0;i<n;i++)r*=b;return r};

/* a player's kit: the numbers the fight needs about their character, worked out from their own save.
   It goes to every other player online, so it never holds anything the player typed (no name: names come from the
   server). un / cb: dungeons unlocked and bosses beaten, so everyone can check a request to go into a dungeon. */
function mkKit(){
 const f=full(),L=G.look,k={look:{sex:L.sex,skin:L.skin,hair:L.hair,hc:L.hc,shirt:L.shirt,legs:L.legs,body:L.body|0,cp:capeCode(G.cape),ac:(L.ac||[]).slice(0,PCOSMAX),ad:Array.isArray(L.ad)?L.ad.slice(0,3):[-1,-1,-1],at:L.at|0,su:L.su===1?1:0,gl:csGlow()},eq:{melee:efW('melee'),ranged:efW('ranged'),magic:efW('magic')},wr:G.wr.slice(),st:G.style,pid:G.prayer,
  base:{},dm:{},as:{},dv:{},w:{},wg:{},gl:{},mv:sum('mv')+phEff('mv')+bcB('mv')+gemSt('mv'),inn:isI(G.inn,0,INNS.length-1)?G.inn:-1,rf:G.rift===1?1:0,fo:foKnow()?1:0,bl:G.bls.s===3?G.bls.r===1?2:1:0,nf:nfKitOf(),hr:isI(G.horse,0,3)?G.horse:-1,sc:(G.spc||[]).reduce((b,v,i)=>b|(v?1<<i:0),0),tk:Math.min(.5,sum('tk')+(gSet()?GSETB:0)+phEff('tk')),full:f?{s:f.s,sp:f.sp}:null,rg:aSum('rg')+phEff('rg')+sum('rg')+bcB('rg'),prg:aSum('pr'),coin:aSum('coin'),
  slay:G.q&&!G.q.rl&&G.q.k<G.q.n?{t:G.q.t,m:1+G.lv.slay*.01+aSum('slay')}:null,hp:maxHp(),cl:cmbLv(G),pm:prMaxF(),plv:G.lv.pray,slv:sLv(),hlv:bl('hunt'),free:invFree(),pet:G.pet,pc:petClean((G.pcos||{})[G.pet]),
  dc:AREAS.map((a,i)=>dryOf(i)),lb:[G.mbest|0,G.mbw|0,G.cbest|0,G.cbw|0],un:G.un,cb:AREAS.reduce((b,a,i)=>b|(G.clr[i]?1<<i:0),0),kb:AREAS.reduce((b,a,i)=>b|(G.kc[i]?1<<i:0),0)};
 {const d=G.dev&&devKit(G.dev.t);if(d)k.dev=d} /* dev mode's tools, only while in it */
 for(const s of ST){k.base[s]=3+Math.floor(G.lv[s]*0.6)+gwDm(s)+ammoB(s);k.dm[s]=1+sum('dmg',a=>a.s===s||a.all)+fbB(s)+aSum('dmg')+bcB('dmg')+(gSet()?GSETB:0)+(s==='melee'?MELEE_UP:0)+phDm(s)+gemSt(GEMST[s],s);k.as[s]=sum('as',a=>a.s===s)+phAs(s)+gemSt('as',s);k.dv[s]=Math.min(.9,sum('dv',a=>a.df===s||a.df==='all')+bcB('dv')+gemSt('def'));k.wg[s]=gemW(s);k.gl[s]=gemLk(G,s);k.w[s]=wsp(s)||0}
 return k}
/* checks for data from other computers: a finite number in a range, a whole number in a range, an own key */
const fin=(v,a,b)=>typeof v==='number'&&isFinite(v)&&v>=a&&v<=b;
const isI=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
const own=(o,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(o,k);
/* a kit from another computer, rebuilt from the fields we know with their types and ranges; null = refused (the same
   way on every computer, so the worlds stay the same) */
function cleanKit(k){
 if(!k||typeof k!=='object'||Array.isArray(k))return null;
 for(const f of ['eq','base','dm','as','dv','w'])if(!k[f]||typeof k[f]!=='object')return null;
 const L=k.look&&typeof k.look==='object'?k.look:{},ix=(v,n,d)=>isI(v,0,n-1)?v:d;
 const o={look:{sex:L.sex===1?1:0,skin:ix(L.skin,SKINA.length,3),hair:ix(L.hair,HAIR.length,1),hc:ix(L.hc,HCOL.length,2),shirt:ix(L.shirt,OCOL.length,0),legs:ix(L.legs,OCOL.length,5),body:ix(L.body,BODY.length,0),ac:Array.isArray(L.ac)?L.ac.filter((v,i,A)=>isI(v,0,PCOS.length-1)&&A.indexOf(v)===i).slice(0,PCOSMAX):[],ad:[0,1,2].map(j=>Array.isArray(L.ad)&&isI(L.ad[j],0,DYEC.length-1)?L.ad[j]:-1),at:ix(L.at,TRIMC.length,0),su:L.su===1?1:0,gl:ix(L.gl,CSGL.length,0),cp:(isI(L.cp,1,CAPEC.length)||isI(L.cp,100,99+CSK.length)||isI(L.cp,200,199+BCAPE.length))?L.cp:0},
  eq:{},wr:[-1,-1,-1],st:ST.includes(k.st)?k.st:'melee',pid:PRAY.some(q=>q.id===k.pid)?k.pid:'prot',base:{},dm:{},as:{},dv:{},w:{},wg:{},gl:{},full:null,slay:null};
 for(const s of ST){
  if(!fin(k.base[s],0,1000)||!fin(k.dm[s],0,20)||!fin(k.as[s],0,5)||!fin(k.dv[s],0,.95))return null;
  o.base[s]=k.base[s];o.dm[s]=k.dm[s];o.as[s]=k.as[s];o.dv[s]=k.dv[s];o.eq[s]=isI(k.eq[s],-1,ITEMS[s].length-1)?k.eq[s]:0;o.w[s]=own(WSP,k.w[s])?k.w[s]:0;o.wg[s]=k.wg&&isI(k.wg[s],0,31)?k.wg[s]:0;o.gl[s]=glClean(k.gl&&k.gl[s])} /* gl: the gems on show (3d/gem-looks.js) */
 if(Array.isArray(k.wr))for(let j=0;j<3;j++)if(isI(k.wr[j],-1,ARMS.length-1))o.wr[j]=k.wr[j];
 o.tk=fin(k.tk,0,.5)?k.tk:0;
 for(const [f,a,b] of [['mv',0,3],['rg',0,50],['prg',0,50],['coin',0,10]]){if(!fin(k[f],a,b))return null;o[f]=k[f]}
 for(const [f,a,b] of [['hp',1,1e5],['pm',0,1e5],['plv',1,1000],['slv',1,1000],['free',0,INV]]){if(!isI(k[f],a,b))return null;o[f]=k[f]}
 o.lb=Array.isArray(k.lb)&&k.lb.length===4&&k.lb.every(v=>isI(v,0,1e9))?k.lb.slice():[0,0,0,0]; /* best Mayhem and Chaos: score, how far */
 o.dc=Array.isArray(k.dc)&&k.dc.length===AREAS.length&&k.dc.every(v=>isI(v,1,20))?k.dc.slice():AREAS.map(()=>20);
 o.inn=isI(k.inn,0,INNS.length-1)?k.inn:-1;o.hr=isI(k.hr,0,3)?k.hr:-1; /* hr: your horse's coat (world/stable.js), -1 none */o.rf=k.rf===1?1:0;o.fo=k.fo===1?1:0;o.bl=isI(k.bl,0,2)?k.bl:0;o.nf=nfKit(k.nf); /* the new summons' levels and points */ /* bl: blessed (world/blessing.js) */o.sc=isI(k.sc,0,(1<<SPF.length)-1)?k.sc:0; /* sc: the floors cleared in the spire, the Deepforge...; rf: the portal to the Forgotten Realm repaired */
 o.cl=isI(k.cl,1,99)?k.cl:1;o.un=isI(k.un,0,AREAS.length-1)?k.un:0;o.cb=isI(k.cb,0,(1<<AREAS.length)-1)?k.cb:0;o.kb=isI(k.kb,0,(1<<AREAS.length)-1)?k.kb:0;o.pet=isI(k.pet,-1,PETS.length-1)?k.pet:-1;o.pc=petClean(k.pc);o.hlv=isI(k.hlv,1,1000)?k.hlv:1;
 {const d=devKit(k.dev);if(d)o.dev=d}
 if(k.full&&ST.includes(k.full.s)&&ARMS.some(a=>a.sp===k.full.sp))o.full={s:k.full.s,sp:k.full.sp};
 if(k.slay&&own(T,k.slay.t)&&fin(k.slay.m,0,10))o.slay={t:k.slay.t,m:k.slay.m};
 return o}
const kHas=(p,s,id)=>!!(p.kit.full&&p.kit.full.s===s&&p.kit.full.sp===id);
const kG=(p,s,b)=>!!(p.kit.wg&&p.kit.wg[s]&b); /* a weapon gem (GBIT) in the weapon for style s */
const kPA=(p,id)=>p.pray&&p.prayer===id;
const kLow=p=>p.hp<p.max/2;
const kDragon=p=>!!(p.kit.full&&p.kit.full.sp==='dragon');
function kMul(p,s){let m=p.kit.dm[s];if(kDragon(p))m+=.5;if(kPA(p,'focus'))m+=.2;if(kPA(p,'wrath'))m+=.3;if(kHas(p,s,'rage')&&kLow(p))m+=.3;return m}
const kMh=(p,s)=>Math.max(1,Math.round(p.kit.base[s]*kMul(p,s)));
function kAtk(p,s){let a=p.kit.as[s];if(kPA(p,'wrath'))a+=.2;if(kHas(p,s,'rage')&&kLow(p))a+=.3;return (1+a)*(WA(p,s).sp||1)}
const kMove=p=>155*kdv(p,'mspd')*(1+p.kit.mv+(kPA(p,'swift')?.25:0))*(p.iv||100)/100*(p.rd?HRSPD:1); /* rd: on horseback (world/stable.js) */ /* iv: it2 (2026-12-09), up and down the screen look as fast as left and right (the camera's tilt) */
const IVS=Array.from({length:71},(v,i)=>100+i);
const kFolCap=p=>FOLCAP.filter(l=>p.kit.slv>=l).length;
const kPray=p=>PRAY.find(q=>q.id===p.prayer)||PRAY[0];
function mkPlayer(slot,kit){return{slot,kit,pty:-1,piv:-1,x:W/2,y:H/2,hp:kit.hp,max:kit.hp,pr:kit.pm,prMax:kit.pm,spec:100,cd:0,swing:0,sa:0,eat:0,gr:0,
 pray:false,prayer:kit.pid||'prot',flash:0,style:ST.includes(kit.st)?kit.st:'melee',ghost:false,away:false,left:false,ix:0,iy:0,dn:0,tx:W/2,ty:H/2,qc:0,zn:0}}
/* a new kit: more max HP or prayer (a level up, an artifact) also tops those up by the same amount */
function setKit(p,k){k=cleanKit(k);if(!k)return;const up=devFly(p);p.kit=k;if(up&&ONLINE&&!devFly(p))flyLand(p); /* dev mode: done flying */
 /* the first real kit online also brings the player's chosen style and prayer */
 if(p.k0){p.k0=false;if(ST.includes(k.st))p.style=k.st;if(PRAY.some(q=>q.id===k.pid))p.prayer=k.pid}
 const dh=k.hp-p.max;p.max=k.hp;p.hp=Math.min(p.max,p.hp+Math.max(0,dh));
 const dp=k.pm-p.prMax;p.prMax=k.pm;p.pr=Math.min(p.prMax,p.pr+Math.max(0,dp))}

/* orders: everything a player does in a fight */
const EMOS=['Wave','Thumbs up','Follow me','Help!','Laugh','Heart'],EMO={};let EMW=false;
function emote(i){EMW=false;if(!P)return;if(ONLINE)order({k:'em',e:i});else EMO[P.slot||0]={e:i,t:performance.now()}}
function emoIcon(i,x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 if(i===0){ctx.fillStyle='#f0c890';ctx.fillRect(-6,-2,12,10);for(let k=0;k<4;k++)ctx.fillRect(-6+k*3,-10+Math.abs(k-1.5),2,9);ctx.fillRect(6,-1,4,3);ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(-9,-8,4,3.6,4.8);ctx.stroke()}
 else if(i===1){ctx.fillStyle='#f0c890';ctx.fillRect(-6,-2,11,10);ctx.fillRect(-3,-11,5,10);ctx.fillStyle='#4a7ac0';ctx.fillRect(-10,-1,4,10)}
 else if(i===2){ctx.fillStyle='#ffd040';ctx.beginPath();ctx.moveTo(-9,-3);ctx.lineTo(2,-3);ctx.lineTo(2,-9);ctx.lineTo(11,0);ctx.lineTo(2,9);ctx.lineTo(2,3);ctx.lineTo(-9,3);ctx.fill()}
 else if(i===3){ctx.fillStyle='#e03a2a';ctx.beginPath();ctx.arc(0,0,10,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-1.5,-7,3,9);ctx.fillRect(-1.5,4,3,3)}
 else if(i===4){ctx.fillStyle='#ffd040';ctx.beginPath();ctx.arc(0,0,10,0,7);ctx.fill();ctx.fillStyle='#3a2a10';ctx.fillRect(-5,-4,3,2);ctx.fillRect(2,-4,3,2);ctx.beginPath();ctx.arc(0,2,5,0,Math.PI);ctx.fill()}
 else{ctx.fillStyle='#e8486a';ctx.beginPath();ctx.arc(-4,-3,5,0,7);ctx.arc(4,-3,5,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-9,-1);ctx.lineTo(0,9);ctx.lineTo(9,-1);ctx.fill()}
 ctx.restore()}
function drawEmo(p){const e=EMO[p.slot||0];if(!e)return;const a=(performance.now()-e.t)/1000;if(a>3)return;
 const y=p.y-74-Math.min(1,a*4)*6;ctx.globalAlpha=a>2.5?(3-a)*2:1;ctx.fillStyle='#f4ecd8';ctx.beginPath();ctx.arc(p.x,y,15,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(p.x-5,y+12);ctx.lineTo(p.x,y+21);ctx.lineTo(p.x+5,y+12);ctx.fill();
 ctx.strokeStyle='#3a2a14';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(p.x,y,15,0,7);ctx.stroke();emoIcon(e.e,p.x,y,1);ctx.globalAlpha=1}
function drawEmoWheel(){if(!EMW)return;if(!P||!['town','play'].includes(state)){EMW=false;return}const ox=P.x-CX,oy=P.y-CY;
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.arc(ox,oy-20,92,0,7);ctx.fill();
 EMOS.forEach((n,i)=>{const a=-Math.PI/2+i*Math.PI/3,x=Math.round(ox+Math.cos(a)*64),y=Math.round(oy-20+Math.sin(a)*64),hov=Math.hypot(mx-x,my-y)<22;
  ctx.fillStyle=hov?'#5a4020':'#2e2014';ctx.beginPath();ctx.arc(x,y,22,0,7);ctx.fill();ctx.strokeStyle=hov?'#ffd860':'#a07a40';ctx.lineWidth=2;ctx.stroke();emoIcon(i,x,y-3,1);
  tx(String(i+1),x+15,y+18,'#ffd860',10,'center');BT.push({x:x-22,y:y-22,w:44,h:44,fn:()=>emote(i)});if(hov)tip=[n,'Click or press '+(i+1)]});
 {const ty=Math.min(H-30,oy+70);ctx.fillStyle='rgba(16,10,4,.8)';ctx.fillRect(ox-170,ty-13,340,19);tx('Emotes: click one or press 1-6  ·  T or Esc to close',ox,ty,'#fff',11,'center')}}
/* MYGO: this page itself asked to lead or join the team in the countdown (a repair copy can't add us to it) */
let MYGO=false;
function order(o){if(PRED)return;
 if(o&&o.k==='go')MYGO=true;else if(o&&o.k==='gj')MYGO=!(GO&&GO.in.includes(ME));
 if(typeof netSend==='function'&&netSend(o))return;SQ.push([ME,o])}
function applyOrder(slot,o){const p=PL[slot];if(!p||p.left||!o||typeof o!=='object')return;
 if(slot===ME&&ONLINE&&!PRED&&PEND.length){const s=JSON.stringify(o),i=PEND.findIndex(e=>e.s===s);if(i>=0)PEND.splice(0,i+1)}
 switch(o.k){
  case 'in':if(slot===ME&&ONLINE&&SENT.length&&!PRED){const i=SENT.findIndex(e=>e.s===JSON.stringify(o));if(i>=0){LAT=LAT*.8+cl(pNow()-SENT[i].t,.03,1)*.2;SENT.splice(0,i+1)}}
   p.ix=cl(o.x|0,-8,8);p.iy=cl(o.y|0,-8,8);p.iv=cl(o.v|0||100,100,170);p.dn=o.d?1:0;p.tx=cl(o.tx|0,-1e5,1e5);p.ty=cl(o.ty|0,-1e5,1e5); /* it2: outside and in the keep the ground is bigger than a dungeon's arena; north and west of town it's below 0 (GF_SIM 146: it stopped at -200, so shots there flew towards the town) */break;
  case 'st':if(ST.includes(o.s))styleTo(p,o.s,o.t===1);break;
  case 'th':seaHit(p,o);break;
  case 'sb':skbHit(p,o);break;case 'ev':evHit(p,o);break; /* a blow on a fallen star or a search of a wreck (world/world-events.js) */ /* a blow on the mining or smithing boss (skills/skill-bosses.js) */
  case 'ts':{if(!inTown(p)||!HUNTZ(p.zn)||p.zn===RLM||!isI(o.t,0,TRAPS.length-1)||(p.kit.hlv||1)<TRAPS[o.t].lv||TR.filter(q=>q.o===slot).length>=TRAPMAX(p.kit.hlv||1))break;
   TR.push({id:TRN++,o:slot,z:p.zn,x:Math.round(cl(p.x,BX0+10,zW(p.zn)-28)),y:Math.round(cl(p.y+14,ZTOP,zH(p.zn)-24)),k:o.t,t:0,c:'',a:-1,b:0});break}
  case 'bt':{const q=TR.find(q=>q.id===o.id);if(!q||q.o!==slot||q.z!==p.zn||q.c||q.b||!isI(o.b,1,BAITS.length)||!baitFor(o.b-1,q.k)||dist(q.x,q.y,p.x,p.y)>60)break; /* bait in your trap */
   if(p===P&&RWD){const id='F:'+BAITS[o.b-1].k;if(hasN(id)<1)break;takeId(id,1);save()}q.b=o.b;if(q.a>=0){for(const a of A)if(a.lure===q.id)a.lure=-1;q.a=-1}break}
  case 'tc':{const q=TR.find(q=>q.id===o.id);if(!q||q.o!==slot||q.z!==p.zn||dist(q.x,q.y,p.x,p.y)>60)break;
   if(q.c){if(!TCP.has(q.id)){trapLoot(p,q.c);if(TRAPS[q.k].u&&p===P&&RWD)wear('j:'+q.k);if(TRAPS[q.k].dbl&&p===P&&RWD&&Math.random()<TRAPS[q.k].dbl){trapLoot(p,q.c,true);splat(P.x,P.y-74,'Double catch!','#ffd860')}}
    if(!TRAPS[q.k].u&&SR(0,999)<TBRK[1]){TCP.delete(q.id);TR=TR.filter(r=>r!==q);for(const a of A)if(a.lure===q.id)a.lure=-1;if(p===P&&RWD)trapGone(q.k);break}TCP.delete(q.id);q.c='';q.t=0}else{TR=TR.filter(r=>r!==q);for(const a of A)if(a.lure===q.id)a.lure=-1;if(p===P&&RWD)trapBack(q.k)}break}
  case 'em':if(isI(o.e,0,EMOS.length-1))EMO[slot]={e:o.e,t:performance.now()};break;
  case 'pr':prayOrder(p,o.id);break;
  case 'sp':if(p.sh||p.rd)break;if(HTP&&HTP.sl>0&&inF(p)){if(p===P&&!quiet)note('You have no name to call it with: no specials for a moment.',1.5);break}if(outFight(p)&&CBZ(p.zn)){if(!p.ghost&&p.spec>=50){p.spec-=50;fireA(p,true);p.cd=Math.max(p.cd||0,.4)}}else if(!OVER&&!p.ghost&&p.spec>=50){p.spec-=50;fire(p,true);p.cd=Math.max(p.cd,.4)}break; /* works mid-swing too (it2): the special doesn't wait for your normal attack */
  case 'eat':eatOrder(p,o);break;
  case 'dr':drinkOrder(p,o);break;
  case 'sm':summon(p,o.i|0);break;
  case 'kit':setKit(p,o.v);break;
  case 'hr':horseOrder(p);break; /* whistle for your horse, or get off (world/stable.js) */
 }}
function prayOrder(p,id){const q=PRAY.find(x=>x.id===id);if(!q||p.kit.plv<q.lv||p.ghost)return;
 if(outFight(p)&&!blPr(p)){p.prayer=id;p.pray=false;if(p===P&&!PRED)note(p.kit.bl===1?'No prayer is heard in the Forgotten Realm.':'Prayers only work in dungeons until you are blessed: see Elowen at Moonshadow Abbey.',2.5);return} /* it2 (2026-12-08): no prayers out in the world without the blessing (world/blessing.js) */
 if(p.prayer===id)p.pray=!p.pray&&p.pr>0;else{p.prayer=id;p.pray=p.pr>0}}
function goldB(p,dt){if(!(p.gr>0))return;const d=Math.min(dt,p.gr);p.gr-=d;p.hp=Math.min(p.max,p.hp+.5*d);p.pr=Math.min(p.prMax,p.pr+.5*d)}
function eatOrder(p,o){if(!Object.prototype.hasOwnProperty.call(FOOD,o.f))return;const f=FOOD[o.f];if(p.ghost||p.eat>0||p.hp>=p.max)return;
 const h=Math.min(Math.floor(f.h*(o.g?GOLDH:1)),p.max-p.hp);p.hp+=h;if(o.g)p.gr=GOLDT; /* golden: a boost for 5 s */p.eat=.6;p.cd=Math.max(p.cd,.6);splat(p.x,p.y-34,'+'+h,'#4c4');
 if(p===P&&RWD){const id=(o.g?'v:':'')+'f:'+o.f,j=G.inv[o.i]===id?o.i:G.inv.indexOf(id);if(j>=0)G.inv[j]=null;sfx('eat');save()}}
function drinkOrder(p,o){if(p.ghost||p.pr>=p.prMax)return;const r=POT.pray.r;p.pr=Math.min(p.prMax,p.pr+r);splat(p.x,p.y-34,'+'+r+' prayer','#5ac8e8');
 if(mine(p)&&o.i>=100){beltTake(o.i-100);save();return} /* from the belt */
 if(mine(p)){const j=G.inv[o.i]==='p:pray'?o.i:G.inv.indexOf('p:pray');if(j>=0)G.inv[j]=null;save()}}

/* go into dungeon (or floor) a. `cur` is part of the shared world online (it's in simHash), so it is only sent with the order there, never set
   here: setting it put the page out of step in every countdown, and it reloaded itself just as the fight began (it2, 2026-12-23) */
function goFight(a,m){if(ONLINE)return netGo(m,a);cur=a;reset(m)}
/* solo: start a fight with this computer's character */
function reset(m){
 if(ONLINE)return netGo(m||'run',cur);
 RWD=LIVE=true;mode=m||'run';if(!spOn()&&cur>=AREAS.length)cur=0; /* out of a dungeon with more floors than there are areas */MB=mode==='mayhem'||mode==='chaos'?beaten():[];if(mode==='mayhem'||mode==='chaos')cur=MB[MB.length-1]||0;if(mode==='week'){const q=wkDef(wkNow());cur=q.a;MB=q.mb}
 PL=[mkPlayer(0,mkKit())];ME=0;SQ=[];
 startFight(mode,cur,MB,(Math.random()*4294967296)>>>0);
}
/* the same on every computer: the players in PL, the dungeon, Mayhem's bosses and the seed */
function startFight(m,area,mb,seed){
 mode=m;cur=area;MB=mb;RS=seed|0;NID=1;OVER='';AWS=0;EXT=0;
 const live=PL.filter(inF);NP=Math.max(1,live.filter(p=>!p.away).length);LIVE=true;
 live.forEach((p,i)=>{const k=p.kit;Object.assign(p,{x:(mode==='keep'?W:AW)/2+(i-(live.length-1)/2)*34,y:(mode==='keep'?H:AH)/2+(spOn()?140:mode==='fone'?200:0),hp:k.hp,max:k.hp,pr:k.pm,prMax:k.pm,spec:100,cd:0,swing:0,eat:0,gr:0,pray:false,flash:0,ghost:false,dn:0,qc:0,pt:null,rd:0,rw:0})});
 mS=mN=mK=0;mE=0;mC=0;MREW=0;KM=null;mT=2.5;wave=mode==='mayhem'?FINAL:0;kills=0;timer=2;spawning=false;E=[];D=[];B=[];PB=[];F=[];acc=0;DFP=dfOn()?dfNew():null;VTP=vtOn()?vtNew():null;HTP=htOn()?htNew():null;HDP=hdOn()?hdNew():null;FOP=foOn()?foNew():null;
 if(!spOn()&&AREAS[area]){const a=AREAS[area];setTimeout(()=>{if(state==='play')mWarm([...new Set((wkOn()?mb.slice(0,3).map(i=>AREAS[i]):[a]).flatMap(a=>a.pool.map(q=>q[0]).concat(a.mini,a.boss)))])},0)} /* show only */
 /* online, this computer's player may not be in the world yet (catching up on a server before our own `join`), or may have stayed in town */
 if(!inF(PL[ME]))return;
 S=[];FX=[];PRT=[];QD=[];LBX=[];run=0;down=false;runDrops=[];menu=null;newBest=false;lastIn='';
 P=PL[ME];state='play';dchSet();lastKit=JSON.stringify(P.kit);
 say(mode==='fone'?'THE LAST FORTRESS: something is waiting on the throne...':mode==='keep'?'THE OLD KEEP: find your way up, room by room!':mode==='mayhem'?'BOSS MAYHEM: survive as long as you can!':mode==='week'?'WEEKLY CHALLENGE: '+WKTW[mb[3]].n+' and '+WKTW[mb[4]].n+'!':mode==='chaos'?'CHAOS: endless monsters from every dungeon you have cleared!':spOn()?dgN().n.toUpperCase()+', floor '+(cur%SPFN+1)+': '+SPF[cur].n+(mode==='sboss'?': '+(SPF[cur].bn||T[SPF[cur].boss].nm)+' awaits!':': 3 waves, then its boss!'):mode==='boss'?'Boss fight: '+T[AREAS[cur].boss].nm+' awaits!':(hdOnM()?'HARD MODE  ':'')+AREAS[cur].n+': survive '+FINAL+' waves and defeat the boss!',3);
}
const pick=A=>{const u=A.pool.filter(p=>p[1]<=wave);return u[SR(0,u.length-1)][0]};
/* players who died come back at the start of the next wave (or the next Mayhem boss) with half their HP */
function revive(){for(const p of PL)if(inF(p)&&p.ghost){p.ghost=false;p.hp=Math.ceil(p.max/2);FX.push({x:p.x,y:p.y,r:40,t:.3,col:'#fff2a0'});splat(p.x,p.y-40,pn(p)+' is back!','#fff2a0')}}
