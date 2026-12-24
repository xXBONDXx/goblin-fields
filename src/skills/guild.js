/* ===== the Skilling Guild (it2's suggestions list, 2026-12-23): 11, "skilling guilds which give players access to easy training / money making using said skill
   once requirements are met", and 15, "different kinds of contracts, so they aren't useless after level 100" =====
   A yard for each skill (GUY, data/guild-data.js) asks for level GUL in it, has what you need close together beside a banker, and gives GUXP more XP. Trees, rocks and
   the pond are your own, like all gathering. Guildmaster Aldous (id gdm) gives out guild contracts of four kinds (GUK), one at a time in G.gc =
   {k, L:[[item, how many]], c: coins, m: marks, end: a rush order's time (Date.now)}, and sells things for guild marks (G.gm, GUM) */
const GUXP=.1,GUO=()=>[GUG.x-WO[0][0],GUG.y-WO[0][1]]; /* the grounds in zone 0's units */
const [guT,guR]=(()=>{const [ox,oy]=GUO(),T=[],R_=[];['willow','maple','maple','yew','magic','maple','yew','yew','magic','magic'].forEach((k,i)=>T.push({k,x:ox+48+(i%5)*62,y:oy+58+(i>=5?105:0),gu:1}));
 ['coal','iron','gold','mithril','gem','coal','coal','gold','mithril','mithril'].forEach((k,i)=>R_.push({z:0,k,x:ox+385+(i%5)*58,y:oy+80+(i>=5?95:0),dt:0,big:0,gu:1}));
 for(const [a,b] of[[-108,30],[0,64],[108,30]])FSPOT.push({z:0,x:ox+GUP[0]+a,y:oy+GUP[1]+b,at:'guild',gu:1,r:62});return [T,R_]})();
const guTr=()=>P&&P.zn===0?guT:[],guRk=()=>P&&P.zn===0?guR:[],GUF=['salmon','sword','shark'];
const guYard=()=>{if(state!=='town'||!P||P.zn!==0||rlIn(P))return null;const [ox,oy]=GUO(),x=P.x-ox,y=P.y-oy;if(x<0||y<0||x>GUG.w||y>GUG.h)return null;return GUY.find(q=>x>q[2]&&x<q[4]&&y>q[3]&&y<q[5])||null};
const guOK=k=>G.lv[k]>=GUL,guXp=k=>{const y=guYard();return y&&y[0]===k&&guOK(k)?GUXP:0};
const guNo=k=>note('This yard is for guild members: '+SK[k]+' '+GUL+' or higher.',3);
/* the station you're at: a bench of the workshop, or 'range', 'forge', 'anvil' */
function guAt(){const y=guYard();if(!y||!guOK(y[0]))return null;const [ox,oy]=GUO();for(const s of GUS)if(Math.hypot(ox+s.x-P.x,oy+s.y+18-P.y)<(s.k==='forge'?56:46))return s;return null}
const guBench=()=>{const s=guAt();return s&&WST[s.k]?s.k:null},guFire=()=>{const s=guAt();return s&&s.k==='range'?{x:GUO()[0]+s.x,y:GUO()[1]+s.y,camp:1}:null},guForge=()=>{const s=guAt();return s&&s.k==='forge'?{gu:1}:null},guAnvil=()=>{const s=guAt();return s&&s.k==='anvil'?{gu:1,x:GUO()[0]+s.x,y:GUO()[1]+s.y}:null};
/* what a yard says when you're not a member yet */
const guHint=()=>{const y=guYard();return y&&!guOK(y[0])?y[1][0]+y[1].slice(1).toLowerCase()+' opens at '+SK[y[0]]+' '+GUL:''};
function guTick(dt){for(const t of guT){if(t.ft>0)t.ft-=dt;if(t.dt>0)t.dt=Math.max(0,t.dt-dt)}for(const r of guR)if(r.dt>0)r.dt=Math.max(0,r.dt-dt);
 const c=G&&G.gc;if(c&&c.end&&!c.late&&Date.now()>c.end){c.late=1;note('Your rush order is late. The guild will still pay half for it, but no marks.',5);save()}}
/* ---- guild contracts ---- */
const GUK={rush:{n:'Rush order',d:'Bring it in time. Late: half the coins, no marks'},mix:{n:'Mixed order',d:'Goods from three skills'},gold:{n:'Golden order',d:'Two golden finds, any way you get them'},fine:{n:'Fine work',d:'Good gear, made by you or not'}},GURT=25,GUWT=15; /* GURT: minutes for a rush; GUWT: minutes before Aldous wants gold or fine work again (shops sell some gear, so it can't be done over and over) */
const guSk=()=>Object.values(SQM).filter(k=>guOK(k)),guPick=k=>{const L=sqOpts(k).filter(o=>sqMV(o[0])>0);return L.length?L[R(0,Math.min(3,L.length-1))][0]:null};
const guN=(id,min,hi)=>cl(Math.round(min*60/sqSec(id)/5)*5,5,hi);
function guNew(k){const S=guSk().sort(()=>Math.random()-.5);if(!S.length)return null;let L=[],c=0,m=0;
 if(k==='rush'){const id=guPick(S[0]);if(!id)return null;L=[[id,guN(id,14,200)]];c=1.5;m=4}
 else if(k==='mix'){if(S.length<3)return null;for(const s of S.slice(0,3)){const id=guPick(s);if(id&&!L.some(q=>q[0]===id))L.push([id,guN(id,7,100)])}if(L.length<3)return null;c=1.35;m=6}
 else if(k==='gold'){const id=guPick(S.filter(s=>!['smith','craft','cook'].includes(s))[0]);if(!id)return null;const g='v:'+id;return {k,L:[[g,2]],c:Math.round(sqMV(g)*2*1.5),m:7}}
 else{const F=[];if(guOK('smith'))for(const r of SMR)if(r.g&&r.lv>=30&&r.lv<=G.lv.smith)F.push(r.id);if(guOK('craft'))for(const r of CRR)if(/^[aw]:/.test(r.id)&&r.lv>=30&&r.lv<=G.lv.craft)F.push(r.id);const Q=F.filter(q=>iPrice(q)>=6000),id=Q[R(0,Q.length-1)];if(!id)return null;
  const n=iPrice(id)>60000?1:2;return {k,L:[[id,n]],c:Math.round(sqMV(id)*n*1.5),m:5}}
 return {k,L,c:Math.max(1,Math.round(L.reduce((s,[id,n])=>s+sqEach(id)*n,0)*c)),m}}
let GUOF=null; /* the offers on the board now */
const guWait=k=>!!(G.gct&&Date.now()-(G.gct[k]||0)<GUWT*6e4),guOffers=()=>GUOF||(GUOF=['rush','mix','gold','fine'].filter(k=>!guWait(k)).map(guNew).filter(Boolean));
/* gear counts by the piece in your bag; everything else notes too */
const guHave=c=>c.L.every(([id,n])=>hasC(id)>=n);
function guTake(o){if(G.gc)return;G.gc=JSON.parse(JSON.stringify(o));if(o.k==='rush')G.gc.end=Date.now()+GURT*6e4;GUOF=null;sfx('click');note(GUK[o.k].n+' taken. It shows in your Quests tab.',3);save()}
function guGive(){const c=G.gc;if(!c||!guHave(c))return note('You don\'t have everything yet.',2);for(const [id,n] of c.L){takeC(id,n);if(!isGold(id))mkpAdd(id,n)}
 const late=c.late||c.end&&Date.now()>c.end,p=late?Math.round(c.c/2):c.c,m=late?0:c.m;G.purse=(G.purse||0)+p;G.gm=(G.gm||0)+m;if(c.k==='gold'||c.k==='fine')(G.gct=G.gct||{})[c.k]=Date.now();G.gc=null;GUOF=null;sfx('coin');burst(P.x,P.y-30,30,['#ffd84a','#fff2a0'],180,1,60);
 note('Contract done! +'+p.toLocaleString()+' coins (into your pouch)'+(m?' and '+m+' guild marks':'')+'.',4);save()}
const guLeft=c=>{const s=Math.max(0,Math.ceil((c.end-Date.now())/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
/* ---- what marks buy: [name, marks, what it does, go(): false = not bought] ---- */
const guSkMenu=(t,go)=>openMenu(t,go.concat([['Cancel',()=>{}]]));
const guPay=(n,f)=>{if((G.gm||0)<n)return note('You need '+n+' guild marks for that. You have '+(G.gm||0)+'.',3);if(f()===false)return;G.gm-=n;sfx('coin');save()},guGet=id=>{if(!invAdd(id))G.claim.push(id);G.log[id]=1;note('You get: '+iName(id)+'.',3)};
const GUM=[['A lesson',8,'XP in a skill you pick',()=>guSkMenu('A lesson in what? (8 marks)',Object.values(SQM).map(k=>[SK[k]+' (+'+spareXp(k).toLocaleString()+' XP)',()=>guPay(8,()=>{const x=spareXp(k);G.xp[k]+=x;lvl(k);note('+'+x.toLocaleString()+' '+SK[k]+' XP!',3)})]))],
 ['Rare fragment',4,'Repairs a rare unique',()=>guPay(4,()=>guGet('F:frag1'))],['Legendary fragment',12,'Repairs a legendary unique',()=>guPay(12,()=>guGet('F:frag2'))],
 ['Enhanced gem',45,'A stat gem of your choice',()=>guSkMenu('Which gem? (45 marks)',Object.keys(GMK).filter(k=>!GMK[k].wp).map(k=>[GMK[k].n+': '+GMK[k].d,()=>guPay(45,()=>guGet('J:'+k))]))],
 ['Skilling set piece',60,'One you don\'t have yet',()=>{const L=Object.keys(SKSET).filter(k=>[0,1,2].some(j=>!skCopies('a:'+SKSET[k]+':'+j)));if(!L.length)return note('You already have every piece!',3);
  guSkMenu('Which set? (60 marks)',L.map(k=>[SK[k],()=>guPay(60,()=>{const j=[0,1,2].find(j=>!skCopies('a:'+SKSET[k]+':'+j));guGet('a:'+SKSET[k]+':'+j)})]))}]];
function shopGuild(){const x=14,y=92,w=452;card(x,y,w,380);tx('GUILD CONTRACTS',x+w/2,y+22,'#ffd860',14,'center');const c=G.gc,S=guSk();
 if(c){tx(GUK[c.k].n,x+w/2,y+48,'#fff',14,'center');tx(c.end?c.late?'Late: half the coins, no marks':'Time left: '+guLeft(c):GUK[c.k].d,x+w/2,y+66,c.late?'#f88':'#ccc',11,'center');
  c.L.forEach(([id,n],i)=>{const yy=y+82+i*54,h=hasC(id);inset(x+16,yy,w-32,48);drawIcon(id,x+22,yy+4,40);tx(n+' x '+iName(id),x+74,yy+20,'#fff',12);tx('You have '+Math.min(h,n)+' / '+n,x+74,yy+37,h>=n?'#8f8':'#f8a',11);if(inR(x+16,yy,w-32,48))tip=iTip(id)});
  tx('Reward: '+c.c.toLocaleString()+' coins and '+c.m+' guild marks',x+w/2,y+272,'#e8c020',12,'center');btn(x+60,y+296,160,34,'Hand in',guGive,'#3a5a30',!guHave(c));btn(x+232,y+296,160,34,'Give it up',()=>{G.gc=null;GUOF=null;save()},'#5a2a2a')}
 else if(!S.length)wrap('Reach level '+GUL+' in Woodcutting, Mining, Fishing, Hunter, Cooking, Smithing or Crafting, and I will have work for you.',48).forEach((l,i)=>tx(l,x+w/2,y+80+i*18,'#ccc',12,'center'));
 else{guOffers().forEach((o,i)=>{const yy=y+36+i*76;inset(x+10,yy,w-20,70);tx(GUK[o.k].n,x+20,yy+17,'#ffe8a0',12);tx(o.c.toLocaleString()+' coins  +'+o.m+' marks',x+w-20,yy+17,'#e8c020',11,'right');
   o.L.forEach(([id,n],j)=>{const xx=x+18+j*112;drawIcon(id,xx,yy+24,30);tx('x'+n,xx+34,yy+44,'#fff',11);if(inR(xx,yy+22,66,34))tip=iTip(id)});tx(o.k==='rush'?GURT+' minutes. '+GUK.rush.d.split('. ')[1]:GUK[o.k].d,x+20,yy+64,'#aaa',9);btn(x+w-84,yy+30,66,24,'Take',()=>guTake(o))});
  {const w2=['gold','fine'].filter(guWait).map(k=>GUK[k].n.toLowerCase());if(w2.length)tx('More '+w2.join(' and ')+' later (every '+GUWT+' min)',x+w/2,y+334,'#aaa',9,'center')}
  btn(x+w/2-70,y+344,140,26,'Other offers',()=>{GUOF=null;sfx('click')})}
 const X=476,W_=312;card(X,y,W_,380);tx('GUILD MARKS: '+(G.gm||0).toLocaleString(),X+W_/2,y+22,'#ffd860',14,'center');
 GUM.forEach(([n,m,d,go],i)=>{const yy=y+36+i*66;inset(X+10,yy,W_-20,60);tx(n,X+20,yy+20,'#fff',12);tx(d,X+20,yy+38,'#bbb',10);btn(X+W_-98,yy+16,80,28,m+' marks',go,(G.gm||0)>=m?'#3a5a30':'#5a2a2a')})}
/* ---- looks ---- */
const guPond3=()=>{const F=[],n=26;for(let i=0;i<n;i++){const a=i*6.2832/n,b=(i*7)%5;F.push(...sph3(Math.cos(a)*(GUP[2]+5),1,Math.sin(a)*(GUP[3]+5),8+b,['#7a766c','#8a867a','#6e6a62'][i%3],{sy:.6,n:7,m:4}))}return F};
const guWat3=()=>{const o={sz:GUP[3]/GUP[2]},r=GUP[2]+2;return [].concat(lat3(0,.2,0,r,r,.6,28,'#3a7aa8',o),lat3(0,.9,0,r-20,r-20,.5,28,'#2e6a9a',o),lat3(0,1.5,0,r-48,r-48,.4,28,'#275c88',o))};
const guPost3=()=>[].concat(box3(-2,0,-2,2,34,2,'#5a3a1e'),box3(-22,20,-1.2,22,33,1.2,'#7a5230'),box3(-20,21.5,1.2,20,31.5,1.8,'#94683e'),sph3(0,36,0,2.6,'#e8c050',{n:7,m:5}));
const guFl3=c=>[].concat(lat3(0,0,0,1.6,1.2,62,7,'#6a4a2a'),box3(0,40,-.6,24,60,.6,c),box3(4,46,-.9,20,54,.9,'#ffe8a0'),sph3(0,63,0,2.8,'#e8c050',{n:7,m:5}));
const guDesk3=()=>[].concat(box3(-34,0,-10,34,18,10,'#6a4426'),box3(-37,18,-13,37,21,13,'#8a5e34'),box3(-24,21,-6,-8,22,6,'#f0e8d0'),box3(6,21,-4,14,26,4,'#8a2a24'),lat3(24,21,0,2,2,5,7,'#2a2a3a'));
function guDraw(){if(state!=='town'||!P||!WO[P.zn]||rlIn(P)||RLD||!V3ON)return;const wx=WO[P.zn][0]+P.x,wy=WO[P.zn][1]+P.y,Q=900*VFR;if(!guIn(wx,wy,Q))return;const o3=OX3,p3=OY3,gx=GUG.x,gy=GUG.y;
 const put=(u,v,k,F,o)=>{o=o||{};UP3.push({wx:gx+u,wy:gy+v,f:()=>{const x=gx+u,y=gy+v;OX3=OY3=0;U3(x,y);if(o.sh)sh3(x,y,o.sh);m3('gu:'+k,F,x,y,CAMYAW+(o.r||0),8,false,{st:1});if(o.lab){U1(x,y);tx(o.lab,x,y-(o.lh||44)*ZM,o.c||'#f8e0a0',11,'center');if(o.lab2)tx(o.lab2,x,y-(o.lh||44)*ZM+12,'#ff9a80',9,'center')}if(o.fx){U3(x,y);o.fx(x,y)}}})};
 OX3=OY3=0;U3(gx+GUP[0],gy+GUP[1]);m3('gu:water',guWat3,gx+GUP[0],gy+GUP[1],CAMYAW,8,false,{st:1});m3('gu:pond',guPond3,gx+GUP[0],gy+GUP[1],CAMYAW,8,false,{st:1});
 /* low fences round the grounds, open to the south and between the yards */
 for(let u=20;u<GUG.w;u+=40)put(u,4,'fn',()=>wall3('fence','#8a6440'));for(let v=24;v<GUG.h;v+=40)for(const u of[2,GUG.w-2])put(u,v,'fn',()=>wall3('fence','#8a6440'),{r:Math.PI/2});
 for(const u of[380,620])put(u,GUG.h-10,'fl',()=>guFl3('#2a4a8a'),{sh:6});
 for(const [k,n,a,b,c,d] of GUY)put((a+c)/2,k==='fish'?d-8:d-4,'post',guPost3,{sh:7,lab:n,lab2:guOK(k)?'':SK[k]+' '+GUL,lh:50});
 put(510,430,'desk',guDesk3,{sh:16,lab:'THE SKILLING GUILD',lh:92});
 const fO=[WO[0][0],WO[0][1]];
 for(const t of guT){const x=fO[0]+t.x,y=fO[1]+t.y+26;UP3.push({wx:x,wy:y,f:()=>{OX3=OY3=0;U3(x,y);if(t.dt>0){m3('tr3:stump',T3M.stump,x,y,CAMYAW,8,false,{st:1,sc:1.3});return}const v=tvOf(t.x,t.y);sh3(x,y,12*TSC*TVAR[v].s*.75);tfade(x,y,30);mTree('tr3:'+t.k,TREE3[t.k],x,y,TSC*.75,v);if(t.k==='magic')mglow(x,y,t.x);ctx.globalAlpha=1}})}
 for(const r of guR){const x=fO[0]+r.x,y=fO[1]+r.y+12,e=r.dt>0,ro=rockO(r);UP3.push({wx:x,wy:y,f:()=>{OX3=OY3=0;U3(x,y);sh3(x,y,16);m3('ore:'+(e?'x':r.k),()=>orock3(ro.c,e,r.k==='gem',ro.c2),x,y,CAMYAW,8,false,{st:1})}})}
 for(const s of GUS){const b=WST[s.k];put(s.x,s.y,s.k,s.k==='range'?T3M.brazier:s.k==='forge'?()=>smFurn('#7a6a5a','#4a4038','#ff7a20'):T3M[s.k]||T3M.wbench,{sh:s.k==='forge'?20:0,lab:b?b.n.toUpperCase().replace(/ BENCH$/,''):s.k==='range'?'COOKING RANGE':s.k==='forge'?'FURNACE':'ANVIL',lh:s.k==='loom'||s.k==='forge'?72:s.k==='kiln'?54:42,
   fx:s.k==='range'?(x,y)=>{fireFx(x,y-14,6,.8,false);litW(x,y-14,14,120,'255,140,60')}:s.k==='forge'?(x,y)=>litW(x,y+16,14,110,'255,140,60'):s.k==='kiln'?(x,y)=>litW(x,y+17,8,110,'255,140,60'):0})}
 OX3=o3;OY3=p3}
