/* ===== the stable (it2, 2026-12-22) =====
   "a stable near the carrage just outside town and a npc their that looks like he takes care of horses he has a quest that requires about level 40
   materials including dungeon materials. The quest is for making a saddle. Upon completing the quest the npc now sells you horses ... about 30k"
   Answers: 1a ride in the open world, 60% faster, off by yourself in towns, buildings and dungeons or when hit, no fighting from the saddle;
   2a whistle for it (a changeable key, KACT 'horse'); 3a the saddle's materials (STBQ); 4a a coat to pick, no black (HRSN); 5a this stable.
   Everything here is in plain world coordinates (zone 0), outside the east gate beside the town's carriage (1384, 282).
   The stable, paddock fence, hay and trough are solid (stbBlk, in wildBlk), and no trees grow there (stbNear, in treeOK).
   Save: G.stb = the saddle quest (0 not asked, 1 gathering, 2 the saddle is made), G.horse = your horse's coat (HRSN), -1 for none.
   Riding is in the online world: see "riding" below. */
const STB={x:1560,y:176,w:120,d:56},STPD=[1650,132,1800,262],STHAY=[1632,246],STTR=[1632,172];
const HRSN=['Bay','Chestnut','White','Grey'],HRSK=['b','c','w','g'],HRSC=['#8a5228','#b0602a','#ece6dc','#a8a8aa'],HRSP=150000; /* it2 asked about 30k; the economy check (2026-12-22, 3a) made it 150,000 */
/* the saddle quest: what Hollis needs (it2's 3a) */
const STBQ=[['h:lion:1',3,'lion hides'],['B:mithril',2,'mithril bars'],['F:dhide',2,'dragonhide'],['l:3',4,'maple logs'],['F:string',5,'bowstrings']];
/* each coat's figure: the Godot horse (tools/godot-models/animals.gd, keep in step) drawn like the hunted animals (qd3) */
const HRS=HRSK.map((k,i)=>({h:1.25,c:HRSC[i],lc:shade(HRSC[i],-25),leg:15,tail:6,hd:ahd(HRSC[i],{hy:10,hz:9,ears:2.6,ml:7,mw:1.4}),gp:'mon_horse'+k,gs:.38,gh:[12.4,13.6],gl:[2.6,7,-8,-11.6],gty:6.2}));
const stbNear=(x,y,m)=>x>STB.x-STB.w/2-m&&x<STPD[2]+m&&y>Math.min(STB.y-STB.d/2,STPD[1])-m&&y<STPD[3]+m;
/* solid: the stable, the paddock's fence (a thin wall all round), the hay and the trough. + - * / only: it's part of walking */
function stbBlk(x,y){if(!stbNear(x,y,12))return false;
 if(x>STB.x-STB.w/2&&x<STB.x+STB.w/2&&y>STB.y-STB.d/2&&y<STB.y+STB.d/2)return true;
 const [a,b,c,d]=STPD,t=6;if(x>a-t&&x<c+t&&y>b-t&&y<d+t&&!(x>a+t&&x<c-t&&y>b+t&&y<d-t))return true;
 if(Math.abs(x-STHAY[0])<20&&Math.abs(y-STHAY[1])<10)return true;if(Math.abs(x-STTR[0])<14&&Math.abs(y-STTR[1])<7)return true;return false}
/* the horses in the paddock: show only, they wander on your own screen */
const STPH=[{x:1700,y:180,c:0,tx:1700,ty:180,t:0},{x:1760,y:230,c:3,tx:1760,ty:230,t:3}];
function stbHorses(dt){for(const h of STPH){h.t-=dt;if(h.t<=0){h.t=4+Math.random()*8;h.tx=STPD[0]+24+Math.random()*(STPD[2]-STPD[0]-48);h.ty=STPD[1]+20+Math.random()*(STPD[3]-STPD[1]-40)}
 const dx=h.tx-h.x,dy=h.ty-h.y,d=Math.hypot(dx,dy);if(d>2){const v=Math.min(d,dt*22);h.x+=dx/d*v;h.y+=dy/d*v}}}
function stbDraw(px,py){if(Math.abs(px-STB.x)>1400*VFR||Math.abs(py-STB.y)>1100*VFR)return;stbHorses(Math.min(.05,1/60));
 const put=(key,mk,x,y,r,sh)=>UP3.push({wx:x,wy:y,f:()=>{OX3=OY3=0;U3(x,y);if(sh)sh3(x,y,sh);m3(key,mk,x,y,CAMYAW+(r||0),8,false,{st:1})}});
 const M=k=>()=>mdl('stb_'+k)||box3(-4,0,-4,4,8,4,'#8a6440');
 put('stb:stable',M('stable'),STB.x,STB.y+STB.d/2-2);
 /* the fence: rails along each side, a post at every corner and every 40 px */
 const [a,b,c,d]=STPD;for(let x=a;x<c;x+=40){put('stb:fence',M('fence'),x+20,b);put('stb:fence',M('fence'),x+20,d)}
 for(let y=b;y<d;y+=40){const L=Math.min(40,d-y);put('stb:fenceV',()=>grp3({ry:Math.PI/2},M('fence')()),a,y+L/2);put('stb:fenceV',()=>grp3({ry:Math.PI/2},M('fence')()),c,y+L/2)}
 for(let x=a;x<=c;x+=Math.min(40,c-x)||40){put('stb:post',M('post'),x,b);put('stb:post',M('post'),x,d);if(x>=c)break}
 for(let y=b+40;y<d;y+=40){put('stb:post',M('post'),a,y);put('stb:post',M('post'),c,y)}
 put('stb:hay',M('hay'),STHAY[0],STHAY[1],0,14);put('t3:trough',T3M.trough,STTR[0],STTR[1],0,10);
 for(const h of STPH){const S=HRS[h.c],K='stbh'+h.c;let tr=TR3[K];if(!tr)tr=TR3[K]={a:0,m:0,x:h.x,y:h.y};const now=performance.now()/1000,dx=h.x-tr.x,dy=h.y-tr.y;if(Math.abs(dx)+Math.abs(dy)>.15){tr.a=Math.atan2(dy,dx);tr.m=now}tr.x=h.x;tr.y=h.y;
  const fr=now-tr.m<.15?Math.floor(now*10+h.c)%8:8;UP3.push({wx:h.x,wy:h.y,f:()=>{OX3=OY3=0;U3(h.x,h.y);sh3(h.x,h.y,16);m3('horse:'+h.c,po=>qd3(S,po),h.x,h.y,yaw3(Math.cos(tr.a),Math.sin(tr.a)),fr,false)}})}}

/* ---- Hollis the stablemaster's screen (npcs/stablemaster.js, id 'sb') ---- */
const stbHave=()=>STBQ.every(([id,n])=>hasN(id)>=n);
function stbHand(){if(G.stb!==1||!stbHave())return;for(const [id,n] of STBQ)takeId(id,n);G.stb=2;sfx('level');note('Hollis stitches you a fine saddle. Now you can buy a horse!',4);save()}
function stbBuy(c){if(G.stb!==2||G.horse>=0||cash()<HRSP)return;spend(HRSP);G.horse=c;sfx('level');note('Your '+HRSN[c].toLowerCase()+' horse is yours! Press '+kName(kOf('horse'))+' outdoors to whistle for it.',5);save()}
function shopStable(){const s=G.stb|0,x=W/2-300,w=600;card(x,96,w,330);
 if(s===0){tx('"A horse? Not without a saddle, friend."',W/2,126,'#ffe8a8',13,'center');
  ['I keep the finest horses this side of the river, but I won\'t sell one to anybody','who can\'t sit it properly. Bring me what I need and I\'ll make you a saddle:',''].forEach((l,i)=>tx(l,W/2,152+i*16,'#ddd',11,'center'));
  STBQ.forEach(([id,n,nm],i)=>{drawIcon(id,x+150,200+i*30,24);tx(n+' '+nm,x+182,216+i*30,'#ddd',12)});
  tx('Lions roam the plains; dragonhide comes from the big monsters of the deeper dungeons.',W/2,364,'#aaa',10,'center');
  btn(W/2-110,378,220,36,'I\'ll get them',()=>{G.stb=1;note('Hollis needs: '+STBQ.map(([,n,nm])=>n+' '+nm).join(', ')+'.',5);save()},'#3a6a30')}
 else if(s===1){tx('"Got my materials?"',W/2,126,'#ffe8a8',13,'center');
  STBQ.forEach(([id,n,nm],i)=>{const h=hasN(id);drawIcon(id,x+150,150+i*34,28);tx(Math.min(h,n)+' / '+n+' '+nm,x+188,170+i*34,h>=n?'#9d9':'#ddd',12);if(h>=n)tx('[x]',x+120,170+i*34,'#9d9',12)});
  tx('Lions roam the plains; dragonhide comes from the big monsters of the deeper dungeons.',W/2,334,'#aaa',10,'center');
  btn(W/2-120,360,240,38,stbHave()?'Hand them over':'Not yet',stbHand,'#3a6a30',!stbHave())}
 else if(G.horse<0){tx('"There\'s your saddle. Now pick your horse."',W/2,126,'#ffe8a8',13,'center');tx(HRSP.toLocaleString()+' coins, saddle and stabling included. You have '+cash().toLocaleString()+'.',W/2,148,'#ddd',11,'center');
  HRSN.forEach((n,i)=>{const cx=x+20+i*142;card(cx,164,132,200);stbPic(i,cx+66,310);tx(n,cx+66,330,'#fff',12,'center');btn(cx+16,336,100,24,'Buy',()=>stbBuy(i),'#3a6a30',cash()<HRSP)})}
 else{tx('"How\'s your '+HRSN[G.horse].toLowerCase()+' doing?"',W/2,126,'#ffe8a8',13,'center');stbPic(G.horse,W/2,300);
  ['Press '+kName(kOf('horse'))+' anywhere outdoors to whistle for your horse, and again to get off.','You ride 60% faster. You get off by yourself in towns, buildings and dungeons, or','if something hits you. You can change the key in Options > Controls.','More horses and quests some day. Look after that one.'].forEach((l,i)=>tx(l,W/2,330+i*16,'#ddd',11,'center'))}}
/* a horse's picture for the screen, seen from the side */
const STBPIC=new Map();
function stbPic(c,x,y){let p=STBPIC.get(c);if(p===undefined){const c0=CP3,s0=SP3;CP3=Math.cos(.3);SP3=Math.sin(.3);try{p=pic3(qd3(HRS[c],pose3(8)),Math.PI/2+.4,3,1.4,false)}catch(e){p=null}finally{CP3=c0;SP3=s0}STBPIC.set(c,p)}
 if(p&&p.cv)ctx.drawImage(p.cv,x-p.ax,y-p.ay)}
SHOPFN.sb=shopStable;

/* ---- riding (it2's 1a and 2a; GF_SIM 143). Part of the online world: the order 'hr', p.rd (on horseback) and p.rw (seconds till the
   whistled horse arrives) are in PSCH and simHash; + - * / only. The horse is show only: it's drawn under you (rideDraw). */
const HRSPD=1.6,HRW=1.4;
/* outdoors: the open world, not a town (the city, a settlement, Redmesa, the elven treetops, Dawnwatch Keep), a building, a cave or the realm */
function rideOK(p){const z=p.zn;if(z==null||z===ELZ||z===RLM||z===33||CVZ(z)||!WO[z]||p.ghost)return false;const o=WO[z],x=o[0]+p.x,y=o[1]+p.y;
 if(x>CITY[0]&&x<CITY[2]&&y>CITY[1]&&y<CITY[3])return false;return !(stlAt(x,y)||rmIn(x,y,0)||ibBoxW(x,y,10))}
function horseOff(p,why){if(!p.rd&&!(p.rw>0))return;p.rd=0;p.rw=0;if(p===P&&!PRED&&!quiet&&why)note(why,1.8)}
function horseOrder(p){if(p.rd||p.rw>0)return horseOff(p,'You get off your horse.');if(!(p.kit.hr>=0)||!rideOK(p))return;p.rw=HRW}
function rideStep(p,dt){if(p.rw>0){p.rw-=dt;if(p.rw<=0){p.rw=0;if(rideOK(p)){p.rd=1;if(p===P&&!PRED)sfx('hooves')}}}
 if(p.rd&&!rideOK(p))horseOff(p,'You get off your horse and lead it away.')}
let RIDEN=0;function rideNo(){const t=performance.now();if(t<RIDEN)return;RIDEN=t+4000;note('Get off your horse to fight ['+kName(kOf('horse'))+'].',2)}
/* the key: checks on this computer only, so the reason is said; the order itself checks again */
function horseKey(){const p=P;if(!p)return;if(p.rd||p.rw>0)return order({k:'hr'});
 if(!(G.horse>=0))return note(G.stb===2?'Buy a horse from Hollis at the stable first.':'You have no horse. Hollis keeps a stable outside the east gate.',2.5);
 if(!rideOK(p))return note(p.zn===RLM?'Your horse won\'t come into this grey place.':'Your horse won\'t come here. Try outside, away from towns and buildings.',2.5);
 sfx('whistle');order({k:'hr'})}
/* drawing: the horse under you, and how high you sit (hero3 adds rideH to its lift) */
const rideH=p=>p.rd&&state!=='play'?15:0;
function rideDraw(p,face){const c=p.kit&&p.kit.hr>=0?p.kit.hr:-1;if(c<0||state==='play')return;let x=p.x,y=p.y,a=face,fr=8;
 if(p.rw>0){const t=p.rw/HRW,d=300*t;const s=(p.slot||0)%2?1:-1;x=p.x+s*d*.8;y=p.y-d*.6;a=Math.atan2(p.y-y,p.x-x);fr=Math.floor(performance.now()/60)%8}
 else if(!p.rd)return;else if(p.mv)fr=Math.floor(p.wk*.7)%8;
 const S=HRS[c],sd=mdl('stb_saddle');U3(x,y);sh3(x,y,18);m3('ride:'+c,po=>grp3({},qd3(S,po),sd?grp3({k:S.h,y:S.leg+7.4,z:-.6},sd):[]),x,y,yaw3(Math.cos(a),Math.sin(a)),fr,false)}
