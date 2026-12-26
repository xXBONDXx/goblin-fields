/* ================= helpers ================= */
const R=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const pc=n=>Math.round(n*100)+'%';
/* progression speed: SLOW = how much slower skills level (each level needs SLOW x the xp and hits give 1/SLOW, so about SLOW*SLOW overall; Prayer is left as it was); CSLOW = coin income divided by this */
const SLOW=1.75,CSLOW=3;
const need=(l,k)=>Math.round((20+l*l*3)*(k==='pray'?1:SLOW));
const inR=(x,y,w,h)=>mx>=x&&mx<x+w&&my>=y&&my<y+h;
function say(t,s){if(quiet)return;bannerTxt=t;bannerT=s}
/* the message box (bottom left): recent messages; a level you don't have yet shows there in red, not as a pop-up */
const LOGM=[];
function note(t,s){t=String(t);const red=/\blevel \d/i.test(t)&&/need|unlock/i.test(t);tmsg=t;tmT=s||2.5;
 const L=LOGM[LOGM.length-1],now=performance.now();if(L&&L.t===t&&now-L.at<1500)L.at=now;else{LOGM.push({t,c:red?'#ff6a5a':'#e8dcc0',at:now});if(LOGM.length>40)LOGM.shift()}
 if(red&&state!=='shop'&&state!=='stor'&&state!=='pets'&&state!=='ward')tmT=0}
/* it2 (2026-12-08): a rare drop says RARE, big and bold with a black outline, for 3 s; the colour says how rare:
   1 in 20 white, 1 in 80 green, 1 in 120 purple, pets dark blue (capes stay orange). Everyone in the world gets a line in the log */
let RAREP=null;
const GEMC='#ff4fa8'; /* enhanced gems: hot pink, which nothing else uses (it2, 2026-12-15) */
function rareCol(id){if(id[0]==='e')return '#2850e0';if(id[0]==='J')return GEMC;if(id.startsWith('d:b'))return '#ff9a20';for(const t in BOSSDROP){const L=BOSSDROP[t].filter(x=>!x.startsWith('d:b'));if(L.includes(id)){const n=20*L.length;return n<=20?'#ffffff':n<=80?'#3ee05a':'#b04cff'}}return '#ffffff'}
function rarePop(id){if(quiet)return;RAREP={c:rareCol(id),at:performance.now()};sfx('rare')}
/* it2 (2026-12-09, "4b"): a unique drop comes in a loot box where it fell: it floats, turns slowly and pulses in its rarity colour
   (rareCol), with a beam of light and the item's name over it. The item is yours only once you open the box: walk up and press E.
   It shakes, bursts open and the item rises in a beam of its colour, with that colour's own sound. Boxes not opened when the fight
   ends stay in the save (G.lbx), and Captain Garrick hands them over next time you talk to him. Only this computer's save changes. */
let LBX=[],BOXO=null;const LBXSZ=1.2,LBXBIG=4,LBXIN=1.2; /* the box: 1.2x its old size; it lands LBXBIG x bigger and shrinks over LBXIN s */
const LBXS={'#ffffff':0,'#3ee05a':1,'#b04cff':2,'#ff9a20':3,'#2850e0':4,'#ff4fa8':5}; /* each colour's sound: box0..box4 */
function lootAdd(id,x,y){G.lbx.push(id);rarePop(id);if(!quiet)LBX.push({x,y,z:null,id,c:rareCol(id),at:performance.now()})}
function lootGive(id){const k=G.lbx.indexOf(id);if(k<0)return false;G.lbx.splice(k,1);if(!owned(id))delete G.dur[id]; /* a new one is as good as new */rareLog('Inside the box: '+(id[0]==='e'?'a pet, '+PETS[+id.slice(2)].n:id[0]==='J'?'an '+iName(id).toLowerCase():iName(id))+'!',id);
 if(id[0]==='e'){const i=+id.slice(2),dup=owned(id);G.log[id]=1;if(dup){G.pets.push(id);note('Another '+PETS[i].n+'! It went to the pet house in your home.',4.5)}else if(!giveItem(id))note('Inventory full! Collect your pet from Captain Garrick.',5)}
 else if(!giveItem(id))note('Inventory full! Collect your drop from Captain Garrick.',5);save();return true}
function boxSnd(c){sfx('box'+(LBXS[c]|0))}
const nearBox=()=>P&&!P.ghost?LBX.find(b=>!b.op&&(b.z==null?state==='play':state==='town'&&b.z===P.zn)&&Math.hypot(P.x-b.x,P.y-b.y)<46):null;
function openBox(b){if(!lootGive(b.id))return;b.op=performance.now();boxSnd(b.c);shake=Math.max(shake||0,2)}
const lbox3=c=>()=>{const d=shade(c,-40),g='#f0c840';return [].concat(box3(-4.5,0,-4.5,4.5,7.5,4.5,c),box3(-5,7,-5,5,9.6,5,d),
 box3(-1,-.1,-4.8,1,7.6,4.8,g),box3(-4.8,-.1,-1,4.8,7.6,1,g),box3(-1,7,-5.2,1,9.8,5.2,g),box3(-5.2,7,-1,5.2,9.8,1,g),box3(-1.3,9.6,-1.3,1.3,10.9,1.3,g))};
const lboxB3=c=>()=>{const g='#f0c840';return [].concat(box3(-4.5,0,-4.5,4.5,7.5,4.5,c),box3(-1,-.1,-4.8,1,7.6,4.8,g),box3(-4.8,-.1,-1,4.8,7.6,1,g))}; /* opened: no lid */
function drawLoot(){if(!LBX.length)return;const now=performance.now(),nb=nearBox();LBX=LBX.filter(b=>!b.op||now-b.op<2600);for(const b of LBX)if(b.z==null)box1(b,now,nb)}
/* the boxes in area z of the world (or a cave, o=[0,0]): stood up with everything else */
function lootW(z,o){if(!LBX.length)return;const now=performance.now(),nb=nearBox();LBX=LBX.filter(b=>b.op?now-b.op<2600:b.z==null||G.lbx.includes(b.id)); /* gone once Captain Garrick has handed it over */
 for(const b of LBX)if(b.z===z)UP3.push({wx:o[0]+b.x,wy:o[1]+b.y,f:()=>{OX3=o[0];OY3=o[1];box1(b,now,nb)}})}
function box1(b,now,nb){{const t=(now-b.at)/1000,o=b.op?(now-b.op)/1000:-1,p=.5+.5*Math.sin(t*3.2),x=b.x,y=b.y;let h=18+4*Math.sin(t*2),jx=0,yw=t*.9,big=1;
  if(o>=0){if(o<.6){const k=o/.6;jx=Math.sin(o*70)*3*k;yw=b.yw0==null?(b.yw0=yw):b.yw0;h+=k*6}else{yw=b.yw0||0;h=24}big=o<.6?1+.15*o/.6:1}
  const bst=o>=.6,fade=o>1.6?Math.max(0,1-(o-1.6)/1):1;U3(x,y);ctx.globalAlpha=(.35+.35*p)*fade;let g=ctx.createRadialGradient(x,y,0,x,y,40*(bst?1.5:1));g.addColorStop(0,b.c);g.addColorStop(1,b.c+'00');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,40*(bst?1.5:1),40*(bst?1.5:1)*SP3,0,0,7);ctx.fill(); /* glow on the ground */
  const bh=bst?260:170,bw=bst?10+8*Math.max(0,1-(o-.6)*2):6;g=ctx.createLinearGradient(0,y-bh,0,y);g.addColorStop(0,b.c+'00');g.addColorStop(1,b.c);ctx.globalAlpha=(.3+.3*p)*fade+(bst&&o<1?.3:0);ctx.fillStyle=g;ctx.fillRect(x-bw,y-bh,bw*2,bh);ctx.fillRect(x-2,y-bh,4,bh); /* a beam of light */
  const ent=o<0&&t<LBXIN?1+(LBXBIG-1)*(1-t/LBXIN)*(1-t/LBXIN):1; /* it2 (2026-12-11): lands huge, shrinks to its size */ctx.globalAlpha=fade;sh3(x,y,(12-1.5*Math.sin(t*2))*LBXSZ*ent);if(ent>1){ctx.save();ctx.translate(x,y);ctx.scale(ent,ent);ctx.translate(-x,-y)}m3((bst?'lootboxo:':'lootbox:')+b.c,(bst?lboxB3:lbox3)(b.c),x+jx,y,yw,8,false,{dy:-h,sc:1.7*LBXSZ*big});if(ent>1)ctx.restore();ctx.globalAlpha=1;
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(.2+.35*p)*fade+(o>=.55&&o<.9?(1-(o-.55)/.35):0);const cy=y-h-10*CP3,R0=bst&&o<.9?40+120*(o-.6):24+8*p;g=ctx.createRadialGradient(x,cy,0,x,cy,R0);g.addColorStop(0,b.c);g.addColorStop(1,b.c+'00');ctx.fillStyle=g;ctx.fillRect(x-R0,cy-R0,R0*2,R0*2); /* the pulse, and the flash as it bursts */
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;U1(x,y);
  if(bst){const k=Math.min(1,(o-.6)/.7),iy=y-(h+14*CP3)*ZM-k*20*ZM;ctx.globalAlpha=fade;drawIcon(b.id,x-20,iy-20,40);tx(iName(b.id),x,iy-28,b.c,13,'center');ctx.globalAlpha=1} /* the item rises out of it */
  else{if(ent===1)tx('RARE DROP',x,y-(h+23*CP3+12)*ZM,b.c,12,'center');if(b===nb)tx('[E] open',x,y+18*ZM,'#fff',11,'center')} /* it2: what's inside stays a secret till you open it */
  G3();if(o>=.6&&!b.bu){b.bu=1;FX.push({x,y,r:90,t:.3,col:b.c});burst(x,y-h,70,[b.c,'#ffffff',b.c,'#ffd84a'],260,1.3,60)}}}
/* Captain Garrick: boxes left behind in a dungeon. A box opens the same way on his screen, drawn flat */
function boxOverlay(){if(!BOXO&&!(G.lbx&&G.lbx.length))return;const now=performance.now();
 ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(-VX,0,W+VX,H);const x=W/2-200,y=110,w=400,h=330;card(x,y,w,h);BT.length=0;
 if(!BOXO){const id=G.lbx[0],c=rareCol(id);tx('CAPTAIN GARRICK',W/2,y+30,'#ffd860',16,'center');tx('"Hey, I found this. I think you left it."',W/2,y+56,'#e8dcc0',12,'center');
  if(G.lbx.length>1)tx(G.lbx.length+' boxes are waiting for you.',W/2,y+76,'#bbb',11,'center');fBox(W/2,y+200,c,0,(now/1000));btn(W/2-80,y+h-56,160,36,'Open the box',()=>{const c2=rareCol(id);if(lootGive(id)){BOXO={id,c:c2,at:performance.now()};boxSnd(c2)}});return}
 const o=(now-BOXO.at)/1000;fBox(W/2,y+200,BOXO.c,o,0);if(o>=.6){const k=Math.min(1,(o-.6)/.7);ctx.globalAlpha=Math.min(1,k*2);drawIcon(BOXO.id,W/2-24,y+150-k*60,48);tx(iName(BOXO.id),W/2,y+60,BOXO.c,16,'center');ctx.globalAlpha=1}
 if(o>1.5)btn(W/2-80,y+h-56,160,36,G.lbx.length?'Next box':'Thank you',()=>{BOXO=null})}
/* a flat loot box at (x, y) in colour c, o seconds into opening (-ish: shake, then burst and beam) */
function fBox(x,y,c,o,t){const bst=o>=.6,jx=o>0&&o<.6?Math.sin(o*70)*4*(o/.6):0,bob=o>0?0:Math.sin(t*2)*4,d=shade(c,-40);
 const g=ctx.createLinearGradient(0,y-200,0,y+30);g.addColorStop(0,c+'00');g.addColorStop(1,c);ctx.globalAlpha=bst?.7:.35+.2*Math.sin(t*3.2);ctx.fillStyle=g;ctx.fillRect(x-(bst?16:7),y-200,bst?32:14,230);ctx.globalAlpha=1;
 if(bst&&o<1){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-(o-.6)/.4;const r=30+200*(o-.6),rg=ctx.createRadialGradient(x,y-20,0,x,y-20,r);rg.addColorStop(0,c);rg.addColorStop(1,c+'00');ctx.fillStyle=rg;ctx.fillRect(x-r,y-20-r,r*2,r*2);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
 const bx=x-30+jx,by=y-40+bob;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+26,40,9,0,0,7);ctx.fill();
 ctx.fillStyle=c;ctx.fillRect(bx,by,60,52);ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(bx+40,by,20,52);ctx.fillStyle='#f0c840';ctx.fillRect(bx+26,by,8,52);
 if(!bst){ctx.fillStyle=d;ctx.fillRect(bx-4,by-14,68,16);ctx.fillStyle='#f0c840';ctx.fillRect(bx+26,by-14,8,16);ctx.fillRect(bx+22,by-20,16,6)}
 else{const k=Math.min(1,(o-.6)/.4);ctx.save();ctx.translate(bx+30-k*50,by-14-k*60);ctx.rotate(-k*1.2);ctx.globalAlpha=Math.max(0,1-k);ctx.fillStyle=d;ctx.fillRect(-34,0,68,16);ctx.fillStyle='#f0c840';ctx.fillRect(-4,0,8,16);ctx.restore();ctx.globalAlpha=1}}
function rareLog(t,id){if(quiet)return;LOGM.push({t,c:rareCol(id)==='#2850e0'?'#7a9cff':rareCol(id),at:performance.now()});if(LOGM.length>40)LOGM.shift()}
/* it2 (2026-12-09): hold Tab to see who is online in this world: name, combat level, and where they are */
let PLIST=false;
function plWhere(p){if(p.away)return ['Away','#999'];if(WP==='fight'&&inF(p)){const w=mode==='keep'?'The old keep'+(KM?', floor '+KM.f:''):mode==='mayhem'?'Boss Mayhem':mode==='chaos'?'Chaos':mode==='week'?'Weekly challenge':spName(mode,cur)||(mode==='boss'?'Boss fight: ':mode==='hard'?'Hard ':'')+AREAS[cur].n;return [(p.ghost?'Down in ':'Fighting in ')+w,p.ghost?'#f88':'#ff9a60']}
 if(p.busy)return ['In a shop or their house','#bbb'];return [ZONES[p.zn]||'Town','#9fe8ff']}
function drawPList(){if(!PLIST||!['town','play','house','won','dead','stor','ward','shop'].includes(state))return;
 const L=ONLINE?PL.filter(p=>p&&!p.left):P?[P]:[],w=440,h=64+Math.max(1,L.length)*24,x=W/2-w/2,y=Math.max(60,H/2-h/2);
 ctx.fillStyle='rgba(10,6,2,.82)';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#c8a050';ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,w-2,h-2);
 tx(ONLINE&&ROOM?(SRV?svName(SRV):'Private server')+'  ·  '+L.length+' online':'Playing solo',W/2,y+24,'#ffd860',14,'center');
 tx('Name',x+16,y+46,'#998',10);tx('Combat',x+190,y+46,'#998',10);tx('Where',x+250,y+46,'#998',10);
 L.forEach((p,i)=>{const yy=y+68+i*24,me=p===P,[wh,c]=plWhere(p);if(me){ctx.fillStyle='rgba(255,220,120,.08)';ctx.fillRect(x+6,yy-15,w-12,22)}
  tx((me?(G.look&&G.look.name)||'You':pn(p)).slice(0,18),x+16,yy,me?'#fff':'#e8dcc0',12);tx(String(me&&G?cmbLv(G):p.kit&&p.kit.cl||1),x+190,yy,'#fff',12);tx(wh.length>26?wh.slice(0,25)+'…':wh,x+250,yy,c,11)})}
function drawRare(){if(!RAREP||!['play','town','house'].includes(state))return;const a=(performance.now()-RAREP.at)/1000;if(a>3){RAREP=null;return}
 const sc=a<.18?.6+a/.18*.55:a<.3?1.15-(a-.18)/.12*.15:1,al=a>2.6?(3-a)/.4:1;ctx.save();ctx.globalAlpha=Math.max(0,al);ctx.translate(W/2,H*.3);ctx.scale(sc,sc);
 ctx.font='bold 76px "Courier New", monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=12;ctx.strokeStyle='#000';ctx.strokeText('RARE',0,0);ctx.fillStyle=RAREP.c;ctx.fillText('RARE',0,0);ctx.restore()}
function drawLog(){if(!['town','play','house'].includes(state)||CUI||BRW||GSU||PHJ||OPT)return; /* nor over Options' Close button */ /* not over the crafting screen's tiles */const now=performance.now(),L=LOGM.filter(m=>now-m.at<12000).slice(-5);if(!L.length)return;
 const Q=L.flatMap(m=>wrap(m.t,42).map((t,j)=>({t:j?'  '+t:t,c:m.c,at:m.at}))).slice(-8); /* it2: long lines carry on below (they used to be cut off) */
 const x=8,lh=15,y0=H-58-Q.length*lh-(tmT>0&&state==='town'?wrap(tmsg,94).length-1:0)*17; /* above a long message at the bottom */ctx.fillStyle='rgba(16,10,4,.62)';ctx.fillRect(x,y0-4,316,Q.length*lh+8);ctx.strokeStyle='rgba(200,160,80,.5)';ctx.lineWidth=1;ctx.strokeRect(x+.5,y0-3.5,315,Q.length*lh+7);
 Q.forEach((m,i)=>{ctx.globalAlpha=Math.min(1,(12000-(now-m.at))/1500);tx(m.t,x+7,y0+11+i*lh,m.c,11);ctx.globalAlpha=1})}
function wrap(t,n){const out=[];let l='';for(const w of String(t).split(' ')){if(l&&(l+' '+w).length>n){out.push(l);l=w}else l=l?l+' '+w:w}if(l)out.push(l);return out}
const full=()=>{const a=G.wr[0];return a>=0&&G.wr[1]===a&&G.wr[2]===a&&efA(0)===a&&efA(1)===a&&efA(2)===a?ARMS[a]:null}; /* a worn-out piece: no set bonus */
/* (g) gear (it2, 2026-12-08): weapons and armour crafted or smithed with a golden log, fur or bar. +10% to their bonuses (GLDB);
   a whole (g) set adds a set bonus on top (GSETB: more damage in every style, less damage taken). G.eg[style] / G.wg[slot]: the worn one is golden */
const GLDB=.1,GSETB=.05,gdW=s=>!!(G.eg&&G.eg[s]&&G.eq[s]>=0),gdA=j=>!!(G.wg&&G.wg[j]&&G.wr[j]>=0),gSet=()=>!!full()&&[0,1,2].every(gdA);
const isGG=id=>isGold(id)&&/^[wa]$/.test(gB(id)[0]); /* a (g) weapon or armour piece */
const gwDm=s=>wpn(s)?Math.round(ITEMS[s][efW(s)][2]*(gdW(s)?1+GLDB:1)):0;
const sum=(k,f)=>{let t=0;for(let j=0;j<3;j++){const a=G.wr[j]>=0?ARMS[efA(j)]:null;if(a&&(!f||f(a)))t+=Math.min(a[k]||0,ARMS[G.wr[j]][k]||0)*FR[j]*(gdA(j)?1+GLDB:1)}return t};
function abonus(s){const d=sum('dmg',a=>a.s===s),m=sum('mv'),as=sum('as',a=>a.s===s),r=sum('dv',a=>a.df==='ranged'),g=sum('dv',a=>a.df==='magic'),me=sum('dv',a=>a.df==='melee');
 return [d&&'+'+pc(d)+' dmg',m&&'+'+pc(m)+' move',as&&'+'+pc(as)+' atk',me&&pc(me)+' mel def',r&&pc(r)+' rng def',g&&pc(g)+' mag def'].filter(Boolean).join(' ')||'no bonuses'}
const skNm=s=>s==='magma'?'Mining, Smithing and Crafting':SK[s];
function bonus(a,sh){if(a.skill)return '+2.5% '+skNm(a.s)+' XP, 2.5% chance of 2x, per piece';return '+'+Math.round(a.dmg*100)+'% '+(sh?'':(a.all?'all-style':a.s)+' ')+'dmg'+(a.tk?' -'+Math.round(a.tk*100)+(sh?'% hurt +':'% dmg taken +')+Math.round(a.hpb*100)+'% HP':'')+(a.mv?' +'+Math.round(a.mv*100)+'% move':'')+(a.rg?' +'+Math.round(a.rg*10)/10+' HP/s':'')+(a.as?' +'+Math.round(a.as*100)+'% atk spd':'')+(a.dv?' '+Math.round(a.dv*100)+'% '+({magic:'mag',ranged:'rng',melee:'mel'})[a.df]+' def':' no def')}
const fbB=s=>{const a=full();return a&&a.fb&&a.s===s?a.fb:0}; /* a craftable full set's extra damage */
const has=(s,id)=>{const a=full();return !!(a&&a.s===s&&a.sp===id)};
const aSum=k=>G.ae.reduce((t,i)=>t+(ARTS[i].k===k&&works('r:'+i)?ARTS[i].v:0),0)+(G.pet>=0&&PETS[G.pet]&&PETS[G.pet].k===k?PETS[G.pet].v:0); /* artifacts + pet */
const maxHp=()=>Math.round((7+3*G.lv.hp)*(1+aSum('mhp')+sum('hpb')+bcB('hpb')+phEff('hp')));
const prMaxF=()=>15+3*G.lv.pray+5*G.pp+bcB('pr');
const pA=id=>!!(P&&P.pray&&P.prayer===id);
const curPray=()=>PRAY.find(p=>p.id===G.prayer)||PRAY[0];
const curStyle=()=>P?P.style:G.style;
const wpn=s=>G.eq[s]>=0?ITEMS[s][G.eq[s]]:null;
const wName=s=>wpn(s)?wpn(s)[0]:UNARMED[s];
const wsp=s=>{const w=wpn(s);return w?ITEMS[s][efW(s)][4]:null};
const low=()=>!!(P&&P.hp<P.max/2);
function dmgMul(s){let m=1+sum('dmg',a=>a.s===s)+fbB(s)+aSum('dmg')+bcB('dmg')+(gSet()?GSETB:0)+phDm(s)+gemSt(GEMST[s],s);if(pA('focus'))m+=.2;if(pA('wrath'))m+=.3;if(has(s,'rage')&&low())m+=.3;return m}
const mh=s=>Math.max(1,Math.round((3+Math.floor(G.lv[s]*0.6)+gwDm(s))*dmgMul(s)));
function atkSpd(s){let a=sum('as',x=>x.s===s)+phAs(s)+gemSt('as',s);if(pA('wrath'))a+=.2;if(has(s,'rage')&&low())a+=.3;return 1+a}
const moveSpd=()=>155*dv('mspd')*(1+sum('mv')+phEff('mv')+bcB('mv')+gemSt('mv')+(pA('swift')?.25:0));
const maxFol=()=>FOLCAP.filter(l=>sLv()>=l).length;
const folHp=f=>Math.round(f.hp+f.hpl*G.lv.summ);
const folMh=f=>Math.max(1,Math.round(f.mh+f.mhl*G.lv.summ));
/* walk cycle: phase advances while moving */
function walk(dx,dy,dt){P.mv=!!(dx||dy);if(P.mv)P.wk=(P.wk||0)+dt*11}
function setStyle(s,tog){G.style=s;save();if(state==='play'||ONLINE)order(tog?{k:'st',s,t:1}:{k:'st',s});else if(P)styleTo(P,s,tog)}
const styleTo=(p,s,tog)=>{if(tog&&p.style===s)p.sh=p.sh?0:1;else{p.style=s;p.sh=0}};
function fixHp(){if(!P||state==='play'||ONLINE)return; /* in a fight a new kit does this */
 P.max=maxHp();P.hp=Math.min(P.hp,P.max);P.prMax=prMaxF();P.pr=Math.min(P.pr,P.prMax)}

