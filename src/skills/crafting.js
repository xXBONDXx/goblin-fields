/* ---- crafting: ammo, gems, herb drops, gathering, the benches ---- */
const ammoB=s=>{const a=G&&G.ammo;if(!a)return 0;const m=AMMO[a.split(':')[1]];return m&&m.s===s?m.b:0};
function ammoUse(s){if(!ammoB(s))return;const b=sBase(G.ammo),n=qty(G.ammo)-1;G.ammo=n>0?mkS(b,n):null;if(!G.ammo)note('Out of '+AMMO[b.split(':')[1]].n.toLowerCase()+'!',2.5)}
/* a gem while mining (it2): more often at higher Mining levels and with the Prospector set; better gems from better rocks */
function gemRoll(o){const ch=(.01+.0004*bl('mine'))*(1+.25*mSetN());if(Math.random()>=ch)return;const mx_=o.lv<15?1:o.lv<40?2:o.lv<70?3:4,id='G:'+GEMK[Math.floor(Math.random()*Math.random()*(mx_+1))];
 if(!invAdd(id))return;G.log[id]=1;splat(P.x,P.y-64,'A gem!',GEMS[id.slice(2)].c);note('You find an '+iName(id).toLowerCase()+'!',2.5);sfx('drop')}
/* herbs from common monsters (better herbs deeper down), dragonhide from the big ones in dungeons 5+: on your own computer */
function crDrop(e){if(!earn())return;const td=T[e.t],ai=e.ai!=null?e.ai:cur;
 if(!td.boss&&!td.mini&&Math.random()<1/20){const id='E:'+Math.min(5,Math.floor(ai*.6));if(invAdd(id)){G.log[id]=1;splat(e.x,e.y-60,HERBS[+id.slice(2)].n,'#9d9')}}
 if((td.boss||td.mini)&&ai>=4&&Math.random()<.25&&invAdd('F:dhide')){G.log['F:dhide']=1;splat(e.x,e.y-76,'Dragonhide!','#e05030')}}
/* gathering spots (local to you): flax and herbs regrow, clay and sand never run out. GSP[zone] = [{k, x, y, t: herb tier, n: picks left, dt: regrow}] */
/* it2: the sheep pen and its sheep in 3D */
const fence3=(L,gap)=>{const F=[],c='#6a4424',pc='#5a3a1e';for(let i=-L/2;i<=L/2+.1;i+=17){if(gap&&Math.abs(i)<gap/2-2)continue;F.push(...box3(i-1.6,0,-1.6,i+1.6,14,1.6,pc))}
 const seg=(a,b)=>{if(b-a<1)return;F.push(...box3(a,5,-.7,b,6.6,.7,c),...box3(a,10,-.7,b,11.6,.7,c))};if(gap){seg(-L/2,-gap/2);seg(gap/2,L/2);F.push(...box3(-gap/2-2.4,0,-2.4,-gap/2+2.4,18,2.4,pc),...box3(gap/2-2.4,0,-2.4,gap/2+2.4,18,2.4,pc),
  ...grp3({x:gap/2,ry:-1.4},box3(-gap+8,1,-.6,0,12,.6,'#8a5e34')))}else seg(-L/2,L/2);return F};
const sheep3=w=>[].concat(...[[-1,1],[1,1],[-1,-1],[1,-1]].map(([a,b])=>box3(a*4-.9,0,b*5-.9,a*4+.9,6,b*5+.9,'#2a2420')),
 w?[[0,10,0,6.5],[-3,9,4,5],[3,9,4,5],[-3,9,-4,5],[3,9,-4,5],[0,12,-2,5]].map(([x,y,z,r])=>sph3(x,y,z,r,'#f4f0e8',{n:7,m:5})).flat():sph3(0,9,0,5.5,'#e0c8b8',{sy:.8,sz:1.4,n:8,m:5}),
 sph3(0,12,9,3.4,'#3a3028',{sz:1.2,n:7,m:5}),box3(-3.6,13,7.5,-2.4,14,9.5,'#3a3028'),box3(2.4,13,7.5,3.6,14,9.5,'#3a3028'),sph3(-1.3,13,12,.6,'#ffffff',{e:1,n:4,m:3}),sph3(1.3,13,12,.6,'#ffffff',{e:1,n:4,m:3}));
function pen3(){const [x,y,w,h]=PEN,o=WO[2],put=(k,px,py,mk,yw)=>UP3.push({wx:o[0]+px,wy:o[1]+py,f:()=>{OX3=o[0];OY3=o[1];U3(px,py);m3(k,mk,px,py,yw,8,false,{st:1})}});
 put('penB',x+w/2,y,()=>fence3(w),CAMYAW);put('penF',x+w/2,y+h,()=>fence3(w,PGW),CAMYAW);put('penS',x,y+h/2,()=>fence3(h),CAMYAW+Math.PI/2);put('penS',x+w,y+h/2,()=>fence3(h),CAMYAW+Math.PI/2);
 put('hay',x+w-21,y+h-10,()=>[].concat(box3(-13,0,-8,13,12,8,'#c8b878'),box3(-13.2,4,-8.2,13.2,5,8.2,'#8a7a48'),box3(-13.2,8,-8.2,13.2,9,8.2,'#8a7a48')),CAMYAW);
} /* it2 (2026-12-09): no 'SHEEP' sign: drawn here without the woods' offset it floated over the town */
function drawPen(){const [x,y,w,h]=PEN;ctx.fillStyle='#5e8a32';ctx.fillRect(x,y,w,h);ctx.fillStyle='#6e9a3a';for(let i=0;i<w;i+=16)for(let j=(i/16%2)*8;j<h;j+=16)ctx.fillRect(x+i+4,y+j+3,4,4);if(V3W){pen3();return}
 ctx.fillStyle='#c8b878';ctx.fillRect(x+w-34,y+h-26,26,18);ctx.fillStyle='#a89858';ctx.fillRect(x+w-34,y+h-26,26,3); /* hay */
 const g0=x+w/2-PGW/2,g1=x+w/2+PGW/2;ctx.strokeStyle='#6a4424';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(g0,y+h);ctx.lineTo(x,y+h);ctx.lineTo(x,y);ctx.lineTo(x+w,y);ctx.lineTo(x+w,y+h);ctx.lineTo(g1,y+h);ctx.stroke();
 ctx.fillStyle='#5a3a1e';for(let i=0;i<=w;i+=17){ctx.fillRect(x+i-2,y-5,4,10);if(x+i<g0-4||x+i>g1+4)ctx.fillRect(x+i-2,y+h-5,4,10)}
 ctx.fillRect(g0-3,y+h-8,6,14);ctx.fillRect(g1-3,y+h-8,6,14); /* gate posts, and the gate swung open inside */
 ctx.fillStyle='#8a5e34';ctx.fillRect(g1-5,y+h-PGW+4,4,PGW-8);ctx.fillRect(g1-9,y+h-PGW+6,4,PGW-12);ctx.fillStyle='#6a4424';ctx.fillRect(g1-9,y+h-PGW+10,8,2);ctx.fillRect(g1-9,y+h-14,8,2);for(let j=17;j<h;j+=17){ctx.fillRect(x-2,y+j-5,4,10);ctx.fillRect(x+w-2,y+j-5,4,10)}
}
function nearGsp(){if(state!=='town'||!P)return null;let b=null,bd=40;for(const g of flxNear(40)){const d=Math.hypot(g.x-WO[P.zn][0]-P.x,g.y+6-WO[P.zn][1]-P.y);if(d<bd){bd=d;b=g}} /* a field out in the world (flax.js) */for(const g of frmNear(40)){const d=Math.hypot(g.x-WO[P.zn][0]-P.x,g.y+6-WO[P.zn][1]-P.y);if(d<bd){bd=d;b=g}} /* a farm's bed */for(const g of (GSP[P.zn]||[]).concat(guGs())){const d=Math.hypot(g.x-P.x,g.y+6-P.y);if(d<bd){bd=d;b=g}}return b}
let GTH=null,CRP=null; /* gathering {g: spot or 'pen'}, crafting {r: CRR index}; w = seconds into this one */
function startGather(g){if(g.k==='crop')return frmUse(g);if(g.gu&&!guOK(g.k==='herb'?'pharm':'hunt'))return guNo(g.k==='herb'?'pharm':'hunt');if(g.k==='gtrap'&&g.dt>0)return note('Nothing in this trap yet.',2);if(g.dt>0)return note('Nothing left here: it will grow back soon.',2);GTH={g,w:0};CHP=FSH=MNP=CKP=SMP=CRP=null}
const crB=()=>{let b=-1;for(const v of bagT())if(v&&v[0]==='C'&&works(v))b=Math.max(b,+ip(v)[1]||0);return b>=2?CTB[b]:{sp:0,nb:0}};
const hasTool=c=>bagT().some(v=>v&&v[0]==='C'&&works(v)&&(+ip(v)[1]>=2||+ip(v)[1]===(c==='c'?0:1)));
const nearPen=()=>state==='town'&&P&&P.zn===2&&P.x>PEN[0]-30&&P.x<PEN[0]+PEN[2]+30&&P.y>PEN[1]-20&&P.y<PEN[1]+PEN[3]+44; /* inside the pen or round it */
function startShear(){if(!SHEEP.some(s=>s.w))return note('The sheep need time to grow their wool back.',2.5);GTH={g:'pen',w:0};CHP=FSH=MNP=CKP=SMP=CRP=null}
function nearStation(){if(state==='house'&&P){if(HRM!==1)return null;for(let j=0;j<CBN.length;j++){const i=12+j;if(!fIn(i))continue;const [x,y]=fAt(i);if(Math.hypot(x-P.x,y+20-P.y)<52)return CBN[j]}return null}if(state!=='town'||!P)return null;{const g=guBench();if(g)return g}for(const k in WST){const s=WST[k];if((s.z||15)!==P.zn)continue;if(Math.hypot(s.x-P.x,s.y+18-P.y)<46)return k}return null}
const workOK=(x,y)=>{if(y<140)return false;for(let i=0;i<5;i++){const cx=80+i*160-72;if(Math.abs(x-cx)<9&&y>188&&y<212)return false} /* it2: walk under the halls' roofs, round their columns */for(const k in WST){const s=WST[k],w=k==='obelisk'?18:32;if(s.z)continue;if(x>s.x-w&&x<s.x+w&&y>s.y-30&&y<s.y+6)return false}return true};
const crCan=r=>Math.min(...r.need.map(([id,n])=>Math.floor(hasN(id)/n)));
/* (g) crafting and smithing (it2, 2026-12-08): weapons and armour (never consumables) from a recipe that takes logs, furs or bars can use one
   golden one of them in place of a normal one, and come out (g). Smelting takes golden ore the same way and gives a golden bar */
const GGK=/^(l|h|B):/,GOK=/^n:/;
function gIng(need,out,rx){if(!rx&&!/^[wa]:/.test(out))return null;for(const [q,n] of need){if(!(rx||GGK).test(q)||hasN('v:'+q)<1||hasN(q)<n-1)continue;if(need.every(([q2,n2])=>q2===q||hasN(q2)>=n2))return q}return null}
function gTake(need,q){const T=[['v:'+q,takeId('v:'+q,1)]];for(const [q2,n2] of need){const k=q2===q?n2-1:n2;if(k>0)T.push([q2,takeId(q2,k)])}return T}
const crName=r=>r.f!=null?FURN[r.f][0]+' (furniture)':(r.n>1?r.n+' ':'')+iName(r.id);
function stationMenu(k){if(PHST.includes(k))return phOpen(k);if(k==='gem')return gsOpen();menu=null;CUI={k:'cr',s:k,pg:0}} /* without its tool you can still look (it2, 2026-12-21), but not make (startCraft, cuiNoTool) */
const cuiNoTool=c=>c.k==='cr'&&WST[c.s].tool&&!hasTool(WST[c.s].tool)?(WST[c.s].tool==='c'?'chisel':'needle'):''; /* the crafting screen (drawCui) */
/* the crafting screen (it2, 2026-12-09, '3a'): every bench, the forge and the anvil show a grid of what you can make, with the cost
   under each as pictures and have / need (red when short). Click a tile: make one (at a forge: smelt all you can, it2 2026-12-20). Right-click: make 1, 5, 10 or all, (g), or inspect.
   Only the menu is new: making things is still startCraft / startSmelt / startSmith (c = how many, 0 = until you run out).
   CUI (with the globals at the top) = {k: 'cr' a bench | 'fo' the forge | 'an' the anvil, s: the bench, g: the anvil's group (SMG), pg: page}. Your own screen only */
const CUIR=[12,56,776,436],CUIP=18; /* the card (x, y, w, h: clear of the arcade's back tab and the toasts), tiles per page (6 x 3) */
function cuiNear(){const c=CUI;if(!c||!P||(state!=='town'&&state!=='house'))return false;return c.k==='cr'?nearStation()===c.s:c.k==='fo'?!!nearForge():!!nearAnvil()}
/* what the open screen offers: {id, nm, n made at a time, lv, low: level too low, need, can: how many you can make, gq: a golden one to use, f: furniture, go(n, g)} */
function cuiList(){const c=CUI,L=[];
 if(c.k==='cr')CRR.forEach((r,i)=>{if(r.st!==c.s||(r.lock&&!r.lock()))return;const low=bl('craft')<r.lv,f=r.f;
  L.push({id:r.id,nm:f!=null?FURN[f][0]:iName(r.id),n:r.n||1,lv:r.lv,low,need:r.need,f,has:f!=null&&!!G.house.it[f],
   can:f!=null?(G.house.it[f]||!G.house.own?0:Math.min(1,crCan(r))):crCan(r),gq:!low&&gIng(r.need,r.id),go:(n,g)=>startCraft(i,g,n)})});
 else if(c.k==='fo'){const sm=(nearForge()||{}).sm||'';Object.keys(BARS).filter(b=>(BARS[b].sm||'')===sm).forEach(b=>{const o=BARS[b],low=bl('smith')<o.lv;L.push({id:'B:'+b,nm:o.n,n:1,lv:o.lv,low,need:o.ore,can:barCan(b),gq:!low&&gIng(o.ore,'',GOK),go:(n,g)=>startSmelt(b,g,n)})})}
 else SMR.forEach((r,i)=>{if(r.g!==c.g)return;const low=bl('smith')<r.lv;L.push({id:r.id,nm:iName(r.id),n:1,lv:r.lv,low,need:r.need,can:smCan(r),gq:!low&&gIng(r.need,r.id),go:(n,g)=>startSmith(i,g,n)})});
 return L}
/* start it; the screen closes once you're working (a refusal leaves it open, with the reason in a toast) */
function cuiGo(e,n,g){const a=CRP,b=SMP;e.go(n,g);if(CRP!==a||SMP!==b)CUI=null}
function cuiMenu(e){const o=[],no=()=>{};
 if(e.low)o.push(['You need '+(CUI.k==='cr'?'Crafting':'Smithing')+' level '+e.lv,no]);else if(e.has)o.push(['You already have one',no]);
 else if(e.f!=null&&!G.house.own)o.push(['You need a house first',no]);else if(e.can<1)o.push(['Not enough materials',no]);
 else{o.push(['Make 1',()=>cuiGo(e,1)]);if(e.f==null){for(const n of [5,10])if(e.can>=n)o.push(['Make '+n,()=>cuiGo(e,n)]);if(e.can>1)o.push(['Make all ('+e.can+')',()=>cuiGo(e,0)])}}
 if(e.gq){const v='v:'+e.gq;o.push(['(g) Make 1, using 1 '+iName(v).toLowerCase(),()=>cuiGo(e,1,1)]);if(hasN(v)>1)o.push(['(g) Make all',()=>cuiGo(e,0,1)])}
 if(e.f==null&&insL(e.id).length)o.push(['Inspect',()=>inspect(e.id)]);
 o.push(['Cancel',no]);openMenu(e.nm+(e.n>1?' ('+e.n+' at a time)':''),o)}
const cuiFit=(s,w,sz)=>{ctx.font='bold '+sz+'px "Courier New",monospace';if(ctx.measureText(s).width<=w)return s;while(s.length>1&&ctx.measureText(s+'..').width>w)s=s.slice(0,-1);return s+'..'};
/* furniture has no item picture: a little wooden chair */
function furnIcon(x,y,s){const u=s/36;ctx.fillStyle='#4a2e16';ctx.fillRect(x+9*u,y+4*u,4*u,28*u);ctx.fillRect(x+25*u,y+19*u,4*u,13*u);
 ctx.fillStyle='#8a5a30';ctx.fillRect(x+9*u,y+4*u,4*u,15*u);ctx.fillRect(x+9*u,y+17*u,20*u,4*u);ctx.fillStyle='#b07a44';ctx.fillRect(x+9*u,y+17*u,20*u,1.5*u);ctx.fillRect(x+9*u,y+4*u,4*u,1.5*u)}
function drawCui(){const c=CUI;if(!cuiNear()){CUI=null;return}
 const [x,y,w,h]=CUIR,L=cuiList(),pgs=Math.max(1,Math.ceil(L.length/CUIP)),sk=c.k==='cr'?'craft':'smith';c.pgs=pgs;c.pg=Math.max(0,Math.min(c.pg|0,pgs-1));
 BT=BT.filter(b=>b.x>=W);if(inR(x,y,w,h))tip=null; /* the world's buttons under the card don't take clicks */
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,0,W,H);card(x,y,w,h);
 tx((c.k==='cr'?WST[c.s].n:c.k==='fo'?(((nearForge()||{}).sm&&SMLT.find(s=>s.k===nearForge().sm))||{n:'Forge'}).n:'Anvil').toUpperCase(),x+16,y+26,'#ffd860',14);
 const nt=cuiNoTool(c);if(nt)tx('You need a '+nt+' in your bag to make these. Aurelia sells them.',x+16,y+44,'#ff8a6a',10);else
 tx((c.k==='fo'?'Smelt ore into bars.  ':'')+(sk==='craft'?'Crafting':'Smithing')+' level '+G.lv[sk]+(c.k==='fo'?'   ·   Click: smelt all   ·   Right-click: smelt 1, 5, 10, inspect':'   ·   Click: make one   ·   Right-click: make 5, 10, all, inspect'),x+16,y+44,'#c8b890',9);
 if(c.k==='fo')btn(x+w-330,y+10,160,22,'Smelt everything',()=>{const b=SMP;smeltAll();if(SMP!==b)CUI=null},'#3a5a30',!smNext());
 if(c.k==='an'){let bx=x+150;SMG.forEach((g,i)=>{const bw=g.length*8+20;btn(bx,y+10,bw,22,g,()=>{c.g=i;c.pg=0},i===c.g?'#8a6a24':'#3a2a18');bx+=bw+6})}
 if(pgs>1){const px=x+w-160;btn(px,y+10,28,22,'<',()=>{c.pg--},null,c.pg<1);tx('Page '+(c.pg+1)+'/'+pgs,px+64,y+25,'#e8d8b0',10,'center');btn(px+100,y+10,28,22,'>',()=>{c.pg++},null,c.pg>=pgs-1)}
 btn(x+w-34,y+10,24,22,'X',()=>{CUI=null},'#6a2a1a');
 if(!L.length)tx('Nothing to make here yet.',x+w/2,y+h/2,'#bbb',12,'center');
 const tw=118,th=120,x0=x+14,y0=y+54;c.T=[];
 L.slice(c.pg*CUIP,(c.pg+1)*CUIP).forEach((e,j)=>{const X=x0+(j%6)*(tw+8),Y=y0+Math.floor(j/6)*(th+6),hov=inR(X,Y,tw,th),ok=!e.low&&e.can>0&&!nt;
  inset(X,Y,tw,th,hov?'#3a2c1a':e.low?'#141010':'#1c140c');ctx.strokeStyle=hov?'#ffd860':ok?'#5a7a32':'#3e2e1c';ctx.lineWidth=1;ctx.strokeRect(X+.5,Y+.5,tw-1,th-1);
  if(e.low)ctx.globalAlpha=.35;if(e.f!=null)furnIcon(X+tw/2-18,Y+4,36);else drawIcon(e.id,X+tw/2-18,Y+4,36);ctx.globalAlpha=1;
  if(e.n>1)tx('x'+e.n,X+tw-6,Y+16,'#ffe060',10,'right');if(e.gq)tx('(g)',X+5,Y+14,'#ffd84a',9);
  tx(cuiFit(e.nm,tw-8,10),X+tw/2,Y+53,e.low?'#8a8070':'#fff',10,'center');
  tx(e.low?'Needs level '+e.lv:e.has?'In your house':e.f!=null&&!G.house.own?'Needs a house':'Level '+e.lv+(e.can>0?' · make '+e.can:''),X+tw/2,Y+65,e.low?'#f07060':e.can>0?'#9d9':'#a09888',9,'center');
  const st=e.need.length>3?12:16;e.need.forEach(([q,n],k)=>{const ry=Y+70+k*st,hv=hasN(q),sh=hv<n,t=hv+'/'+n;
   drawIcon(q,X+5,ry,st-2);ctx.font='bold 9px "Courier New",monospace';const cw=ctx.measureText(t).width;tx(t,X+st+6,ry+st-5,sh?'#ff6a5a':'#bfe8a0',9);
   tx(cuiFit(iName(q).toLowerCase(),tw-st-14-cw,8),X+st+10+cw,ry+st-5,'#a8a090',8);
   if(inR(X,ry,tw,st))tip=[iName(q),'You have '+hv+', it takes '+n+(sh?' (short by '+(n-hv)+')':'')]});
  if(hov&&!tip)tip=e.f!=null?[FURN[e.f][0],'Furniture for your house: place it in build mode']:(iTip(e.id)||[e.nm]);
  c.T.push({x:X,y:Y,w:tw,h:th,id:e.id});BT.push({x:X,y:Y,w:tw,h:th,fn:()=>cuiGo(e,c.k==='fo'?0:1),rc:()=>cuiMenu(e)})})}
function startCraft(i,g,c){const r=CRR[i];if(r.lock&&!r.lock())return;{const t=WST[r.st]&&WST[r.st].tool;if(t&&!hasTool(t))return note('You need a '+(t==='c'?'chisel':'needle')+' in your bag to make that. Aurelia sells them.',3)}if(bl('craft')<r.lv)return note('You need Crafting level '+r.lv+' to make that.',3);
 if(r.f!=null){if(!G.house.own)return note('You need a house for furniture. Barnaby Deeds sells one.',3);if(G.house.it[r.f])return note('You already have a '+FURN[r.f][0].toLowerCase()+'.',2.5)}
 if(g?!gIng(r.need,r.id):crCan(r)<1)return note('You need '+r.need.map(([q,n])=>n+' '+iName(q).toLowerCase()).join(' + ')+(g?', one of them golden':'')+'.',3);CRP={r:i,w:0,g:g?1:0,c:c||0};CHP=FSH=MNP=CKP=SMP=GTH=null}
const crT=()=>1.8*(1-crB().sp);
function craftUpdate(dt){flxTick(dt);frmTick(dt);for(const L of GSP)if(L)for(const g of L)if(g.dt>0){g.dt=Math.max(0,g.dt-dt);if(!g.dt)g.n=g.k==='flax'?3:1}
 for(const s of SHEEP){if(s.rt>0){s.rt-=dt;if(s.rt<=0)s.w=1}if(!s.tx||Math.hypot(s.tx-s.x,s.ty-s.y)<3){if(Math.random()<dt*.3){s.tx=PEN[0]+20+Math.random()*(PEN[2]-40);s.ty=PEN[1]+24+Math.random()*(PEN[3]-40)}}else{const d=Math.hypot(s.tx-s.x,s.ty-s.y);s.f=s.tx<s.x?-1:1;s.x+=(s.tx-s.x)/d*14*dt;s.y+=(s.ty-s.y)/d*14*dt}}
 if(!GTH&&!CRP)return;const mv=JMV()||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright;
 if(GTH){if(mv||state!=='town'||(GTH.g==='pen'?!nearPen():nearGsp()!==GTH.g)){GTH=null;return}GTH.w+=dt*gSpd();if(GTH.w<1.4)return;GTH.w=0;
  if(GTH.g==='pen'){const s=SHEEP.find(q=>q.w);if(!s){note('All the sheep are shorn. Their wool grows back in a bit.',2.5);GTH=null;return}if(!invAdd('F:wool')){note('Your inventory is full!');GTH=null;return}
   s.w=0;s.rt=30;G.log['F:wool']=1;G.xp.craft+=sxp('craft',3);lvl('craft');splat(P.x,P.y-48,'+1 wool','#fff');sfx('click');save();return}
  if(GTH.g.k==='crop')return frmPick(GTH.g); /* farming.js */if(GTH.g.k==='gtrap')return guTrap(GTH.g); /* guild.js */
  if(GTH.g.k==='relic'){const g=GTH.g,id=g.tr===2?'F:fidol':g.tr?'F:scarab':'F:relic',nm=g.tr===2?'Forgotten idol':g.tr?'golden scarab':'ancient relic'; /* tr 2: the Forgotten's ruins (it2, 2026-12-17) */if(g.dt>0){GTH=null;return}if(Math.random()<.2){if(!invAdd(id)){note('Your inventory is full!');GTH=null;return}G.log[id]=1;splat(P.x,P.y-48,'+1 '+nm,'#e8d090');sfx('drop');note('You dig up '+(g.tr?'a ':'an ')+nm+'!',2.5);g.dt=45*dv('res');GTH=null}
   else{const c=Math.round((g.tr===2?30+Math.random()*70:g.tr?15+Math.random()*40:5+Math.random()*20)*dv('gold'));G.purse=(G.purse||0)+c;splat(P.x,P.y-48,'+'+c+' old coins','#e8c020');sfx('coin',60)}G.xp.craft+=sxp('craft',4);lvl('craft');save();return}
  const g=GTH.g,id=g.k==='herb'?'E:'+g.t:'F:'+g.k;if(g.dt>0){GTH=null;return}if(!(g.k==='herb'?gotIt(id):invAdd(id))){note('Your inventory is full!');GTH=null;return}
  if((g.k==='flax'||g.k==='herb')&&evHarv()&&invAdd(id))splat(P.x,P.y-62,'Harvest! +1','#ffe080'); /* a bountiful harvest (world/more-events.js) */
  G.log[id]=1;if(g.k!=='herb'){G.xp.craft+=sxp('craft',2);lvl('craft')}splat(P.x,P.y-48,'+1 '+iName(id).toLowerCase(),g.k==='herb'?HERBS[g.t].c:'#d8c890');sfx('click');
  if(g.k==='flax'||g.k==='herb'){g.n--;if(g.n<=0){g.dt=(g.k==='flax'?20:40)*dv('res');if(g.w)FLXR.add(g);GTH=null}}save();return}
 const r=CRR[CRP.r],S=WST[r.st];if(mv||nearStation()!==r.st){CRP=null;return}if(S.tool&&!hasTool(S.tool)){note('You need a '+(S.tool==='c'?'chisel':'needle')+' in your bag.',2.5);CRP=null;return}
 CRP.w+=dt;if(CRP.w<crT())return;CRP.w=0;
 const gq=CRP.g?gIng(r.need,r.id):null;if(CRP.g?!gq:crCan(r)<1){note(CRP.g?'You have no golden materials left for that.':'You have run out of materials.',2.5);CRP=null;return}
 if(r.f!=null&&(!G.house.own||G.house.it[r.f])){CRP=null;return}
 const cb=crB(),keep=!gq&&cb.nb&&Math.random()<cb.nb,took=gq?gTake(r.need,gq):[];if(!gq)for(const [q,n] of r.need){if(keep)continue;took.push([q,takeId(q,n)])}
 if(r.f!=null){G.house.it[r.f]=2;CRP=null;note('Your '+FURN[r.f][0].toLowerCase()+' is waiting in your house: place it in build mode.',3.5)}
 else if(!invAdd(gq?'v:'+r.id:stk(r.id)?mkS(r.id,r.n||1):r.id)){for(const [q,n] of took)for(let i=0;i<n;i++)invAdd(q);note('Your inventory is full!');CRP=null;save();return}
 {const b=crB();for(const v of bagT())if(v&&v[0]==='C'&&+ip(v)[1]>=2&&CTB[+ip(v)[1]]===b){wear(v);break}}
 const x=sxp('craft',r.xp);if(r.f==null)G.log[r.id]=1;G.xp.craft+=x;lvl('craft');skDrop('craft',r.lv,x);if(r.f==null&&!gq&&stk(r.id))skDbl('craft',r.id,mkS(r.id,r.n||1));
 splat(P.x,P.y-48,'+'+(gq?'(g) ':'')+crName(r).toLowerCase(),gq?'#ffd84a':'#e0c0f0');if(keep)splat(P.x,P.y-64,'Materials saved!','#9fe8ff');sfx(r.st==='obelisk'?'cast':'click');if(CRP&&CRP.c>0&&--CRP.c<=0)CRP=null;save()}
/* it2: every action's progress bar floats over your head (3D) */
function barK(){if(!P)return null;const k=FSH?FSH.w/(2.5*(1-(RODB[bestOf('o')]||{sp:0}).sp)):CKP?CKP.w/(1.4*(1-(TOOLB[bestOf('t')]||{sp:0}).sp)):SMP?SMP.w/smT():CHP?CHP.w/AXES[CHP.a][2]:MNP?MNP.w/PICKS[MNP.a][2]:GTH?GTH.w/1.4:CRP?CRP.w/crT():-1;
 if(k<0)return null;return [Math.min(1,k),FSH?'#4ab0d0':CKP?'#e07a30':SMP?(SMP.k==='f'?BARS[SMP.b].c:'#8a9ab8'):CHP?'#7aa83a':MNP?'#a0a0b0':COL.craft]}
function headBar(){const b=barK();if(!b)return;const o=WO[DZ]||[0,0],[sx,sy]=w2s(o[0]+P.x,o[1]+P.y),y=Math.round(sy-26*ZM-22),x=Math.round(sx);inset(x-20,y,40,6);ctx.fillStyle=b[1];ctx.fillRect(x-19,y+1,38*b[0],4)}
function crDraw(){if(!P)return;const k=GTH?Math.min(1,GTH.w/1.4):Math.min(1,CRP.w/crT());inset(P.x-20,P.y-64,40,6);ctx.fillStyle=COL.craft;ctx.fillRect(P.x-19,P.y-63,38*k,4)}
/* gathering spots on a zone's scenery (in its own coordinates; the hunting grounds' camera is already applied) */
/* it2: herb and flax patches stand up in 3D (picked ones are small and dull) */
const herb3=(t,dn)=>{const k=dn?.5:1,lf=dn?'#5a6a3a':'#3a7a2a',F=[];for(const [x,z,r] of [[-6,1,7],[6,1,7],[0,-5,8],[0,5,6]])F.push(...sph3(x,r*.55*k,z,r*k,lf,{n:7,m:4,sy:.7}));
 if(!dn)for(const [x,y,z] of [[-5,8,-2],[4,10,-4],[7,7,2],[-1,9,4]])F.push(...sph3(x,y,z,2.4,HERBS[t].c,{n:6,m:3}));return F};
/* it2 (2026-12-09): the sand pits on the beach (and the clay pit in the quarry) in 3D: a mound of sand round a sunken pit, its floor
   below the ground, a little heap beside it (with a spade stuck in, for sand) */
function pit3(sd){const [mo,rt,wl,fl,hp]=sd?['#d6bc86','#e6d4a2','#a8885a','#b89a68','#dcc690']:['#7a5236','#8e6242','#4e301e','#6e4228','#865a3a'],F=[],N=14,sx=1.25,
  P=(r,h,i)=>{const a=2*Math.PI*i/N;return [Math.cos(a)*r*sx,h,Math.sin(a)*r]},ori=(f,d)=>v3d(v3x(v3s(f[1],f[0]),v3s(f[2],f[0])),d)<0?f.slice().reverse():f;
 for(let i=0;i<N;i++){const a=2*Math.PI*(i+.5)/N,c=Math.cos(a),s=Math.sin(a);
  F.push({p:ori([P(25,0,i),P(25,0,i+1),P(19,3.2,i+1),P(19,3.2,i)],[c,1.2,s]),c:mo}); /* the mound's outer slope */
  F.push({p:ori([P(19,3.2,i),P(19,3.2,i+1),P(15.5,3.4,i+1),P(15.5,3.4,i)],[0,1,0]),c:rt}); /* its top */
  F.push({p:ori([P(15.5,3.4,i),P(15.5,3.4,i+1),P(10.5,-6,i+1),P(10.5,-6,i)],[-c,.8,-s]),c:wl})} /* the inside wall, down into the ground */
 F.push({p:ori(Array.from({length:N},(_,i)=>P(10.5,-6,i)),[0,1,0]),c:fl}); /* the floor */
 F.push(...lat3(30,0,-12,8,4.6,3.6,9,hp),...lat3(30,3.6,-12,4.6,0,2.6,9,hp)); /* the heap dug out */
 if(sd)F.push(...grp3({x:31,y:2,z:-12,rz:-.4},box3(-.6,0,-.6,.6,15,.6,'#6a4a2a'),box3(-2.2,15,-.7,2.2,16.4,.7,'#5a3a1e'),box3(-2.6,-5,-.35,2.6,1,.35,'#9a9aa8'))); /* a spade stuck in it */
 else F.push(...sph3(-6,-5.2,3,2.4,'#a87050',{n:6,m:4,sy:.5}),...sph3(4,-5.3,-2,1.8,'#a87050',{n:6,m:4,sy:.5})); /* wet lumps of clay */
 return grp3({k:.82},F)}
function drawGsp(z){const L=GSP[z];if(!L)return;const t=performance.now()/1000;for(const g of L){const {x,y}=g;
 if(g.k==='relic'){const o=WO[z]||[0,0],dn=g.dt>0;if(V3W)UP3.push({wx:o[0]+x,wy:o[1]+y+2,f:()=>{OX3=o[0];OY3=o[1];U3(x,y+2);m3('pit3clay',()=>pit3(false),x,y+2,CAMYAW,8,false,{st:1});U1(x,y+2);tx(dn?'DUG OVER':'DIG SITE',x,y+2-24*ZM,dn?'#a89878':'#f0d8a0',10,'center')}});continue} /* the ruins' dig sites */
 if(V3W&&(g.k==='sand'||g.k==='clay')){const o=WO[z]||[0,0],sd=g.k==='sand';
  UP3.push({wx:o[0]+x,wy:o[1]+y+2,f:()=>{OX3=o[0];OY3=o[1];U3(x,y+2);m3('pit3'+g.k,()=>pit3(sd),x,y+2,CAMYAW,8,false,{st:1});U1(x,y+2);tx(sd?'SAND':'CLAY',x,y+2-24*ZM,sd?'#fff0c0':'#f0d8b0',10,'center')}});continue}
 if(V3W&&(g.k==='flax'||g.k==='herb')){const o=WO[z]||[0,0],dn=g.dt>0?1:0;if(g.k==='flax'){UP3.push({wx:o[0]+x,wy:o[1]+y+4,f:()=>{OX3=o[0];OY3=o[1];flxOne(x,y+4,dn,1)}});continue}ctx.fillStyle='rgba(120,90,50,.45)';ctx.beginPath();ctx.ellipse(x,y+4,22,9,0,0,7);ctx.fill();
  UP3.push({wx:o[0]+x,wy:o[1]+y+4,f:()=>{OX3=o[0];OY3=o[1];U3(x,y+4);m3('herb'+g.t+dn,()=>herb3(g.t,dn),x,y+4,CAMYAW,8,false,{st:1})}});continue}
 if(g.k==='flax'||g.k==='herb'){ctx.fillStyle='rgba(120,90,50,.45)';ctx.beginPath();ctx.ellipse(x,y+4,22,9,0,0,7);ctx.fill();if(!(g.dt>0)){const sp=(t*1.3+x*.01)%3;if(sp<.5){ctx.fillStyle='rgba(255,255,220,'+(1-sp*2)+')';ctx.fillRect(x-1+((x*7)%13)-6,y-22+sp*6,2,2)}}}
 if(g.k==='flax'){ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x,y+8,16,4,0,0,7);ctx.fill();
  for(let i=0;i<9;i++){const sx=x-16+i*4,h=g.dt>0?4:22+(i%3)*5,sw=Math.sin(t*1.5+i)*1.5;ctx.strokeStyle='#5a8a2a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(sx,y+8);ctx.lineTo(sx+sw,y+8-h);ctx.stroke();if(!(g.dt>0)){ctx.fillStyle='#6a8ae8';ctx.fillRect(sx+sw-1.5,y+6-h,3,3)}}}
 else if(g.k==='herb'){const c=HERBS[g.t].c;ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x,y+8,14,4,0,0,7);ctx.fill();ctx.fillStyle=g.dt>0?'#5a6a3a':'#3a7a2a';
  for(const [dx,dy,r] of [[-6,0,7],[6,0,7],[0,-6,8]]){ctx.beginPath();ctx.arc(x+dx,y+dy+(g.dt>0?6:0),g.dt>0?r*.5:r,0,7);ctx.fill()}
  if(!(g.dt>0))for(const [dx,dy] of [[-5,-5],[4,-9],[7,-1]]){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x+dx,y+dy,2.6,0,7);ctx.fill()}}
 else if(g.k==='clay'){ctx.fillStyle='#5a3a24';ctx.beginPath();ctx.ellipse(x,y+2,22,10,0,0,7);ctx.fill();ctx.fillStyle='#8a5a3a';ctx.beginPath();ctx.ellipse(x,y,18,7,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.15)';ctx.fillRect(x-8,y-3,8,2);tx('CLAY',x,y-14,'#f0d8b0',8,'center')}
 else{ctx.fillStyle='#c8b080';ctx.beginPath();ctx.ellipse(x,y+2,20,9,0,0,7);ctx.fill();ctx.fillStyle='#e8d8a8';ctx.beginPath();ctx.ellipse(x-2,y-1,14,6,0,0,7);ctx.fill();
  ctx.fillStyle='#6a4a2a';ctx.fillRect(x+10,y-18,2,16);ctx.fillStyle='#9a9aa8';ctx.fillRect(x+7,y-4,8,5);tx('SAND',x,y-22,'#fff0c0',8,'center')}}}
/* a ring or an amulet, with its gem */
function jwIcon(A){const c=GEMS[A.g].c;ctx.strokeStyle='#e8c040';
 if(A.jw==='r'){ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,4,10,0,7);ctx.stroke();ctx.strokeStyle='#a8801e';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,4,12,0,7);ctx.stroke();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(6,-8);ctx.lineTo(0,-2);ctx.lineTo(-6,-8);ctx.fill()}
 else{ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-8,13,.15,Math.PI-.15);ctx.stroke();ctx.fillStyle='#e8c040';ctx.beginPath();ctx.arc(0,8,9,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,8,6,0,7);ctx.fill()}
 ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(A.jw==='r'?-2:-3,A.jw==='r'?-11:5,2,2)}
/* Aurelia's shop: tools, and what each bench makes */
function shopCraft(){itemCard(12,96,380,'C:0');itemCard(12,158,380,'C:1');
 {const x=12,y=222,w=380;card(x,y,w,240);tx('MY BENCHES',x+w/2,y+20,'#ffd860',12,'center');
  [['Spinning wheel','flax into bowstrings'],['Loom','linen, woollen cloth, runecloth, starweave'],['Sewing bench (needle)','leather and dragonhide armour, robes'],['Fletching bench','bows, staves, arrows'],["Jeweller's bench (chisel)",'cut gems, rings, amulets'],["Potter's wheel and kiln",'pots, jugs, glass, vials, lantern glass'],['Woodworking bench','traps, a knife, furniture'],['Air obelisk','air runes from rune essence']].forEach(([a,b],i)=>{tx(a,x+12,y+42+i*24,'#fff',10);tx(b,x+w-12,y+42+i*24,'#aaa',9,'right')})}
 const x=404,y=96,w=384;card(x,y,w,366);tx('WHERE TO FIND THINGS',x+w/2,y+22,'#ffd860',12,'center');
 [['F:flax','Flax (tall blue flowers): in town, and in fields all over the meadows'],['F:wool','Wool: shear the sheep in the pen in the North woods'],['F:clay','Clay: the pit in the quarry'],['F:sand','Sand: the beach at the port'],
  ['G:ruby','Gems: a rare find while mining (more at higher levels)'],['n:ess','Rune essence: the first level of the mine'],['E:2','Herbs: wild patches, and common dungeon monsters'],['F:dhide','Dragonhide: big monsters in the deeper dungeons']]
  .forEach(([id,l],i)=>{const ry=y+36+i*40;inset(x+10,ry,w-20,36);drawIcon(id,x+14,ry+3,30);wrap(l,44).forEach((q,j,A)=>tx(q,x+50,ry+16+j*12-(A.length>1?5:0),'#ddd',10))})}
