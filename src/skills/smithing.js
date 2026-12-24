/* ---- smithing (it2, 2026-12-06): the forge zone (zn 14), smelting, the anvil, and Marcus's smelting service ---- */
let SMP=null,SMSEL='bronze'; /* SMP: smelting {k:'f', b} or smithing {k:'a', r: SMR index}, w = seconds into this one */
const hamT=()=>{let b=-1;for(const v of bagT())if(v&&v[0]==='H'&&works(v))b=Math.max(b,+ip(v)[1]||0);return b}; /* your best working hammer, -1 for none */
const smB=()=>HAMB[Math.max(0,hamT())]||{sp:0,nb:0};
function nearForge(){if(!P)return null;if(state==='house'){if(!fIn(7))return null;const r=fRect(7);return Math.hypot(r[0]+r[2]/2-P.x,r[1]+r[3]-P.y-14)<70?{home:1}:null}
 if(state==='town'&&P.zn===14&&(Math.hypot(FORGE.x-P.x,FORGE.y-P.y)<62||Math.hypot(FORGE2.x-P.x,FORGE2.y+40-P.y)<44))return {}; /* FORGE2: the smithy's hearth */const s=smltNear();return s?{sm:s.k}:guForge()} /* sm: a region's own smelter (skills/smelters.js) */
function nearAnvil(){if(!P)return null;if(state==='house'){if(!fIn(8))return null;const r=fRect(8);return Math.hypot(r[0]+r[2]/2-P.x,r[1]+r[3]-P.y-14)<62?{home:1}:null}
 return state==='town'&&P.zn===14&&Math.hypot(ANVIL.x-P.x,ANVIL.y+22-P.y)<56?{}:guAnvil()}
const barCan=b=>Math.min(...BARS[b].ore.map(([id,n])=>Math.floor(hasN(id)/n)));
const smCan=r=>Math.min(...r.need.map(([id,n])=>Math.floor(hasN(id)/n)));
const needTxt=L=>L.map(([q,n])=>n+' '+iName(q).replace(/ ore$/,'').toLowerCase()).join(' + ');
function forgeMenu(){menu=null;CUI={k:'fo',pg:0}} /* the crafting screen (drawCui) */
function startSmelt(b,g,c){const o=BARS[b];{const f=nearForge();if(f&&(f.sm||'')!==(o.sm||''))return note(o.sm?'Only the '+((SMLT.find(s=>s.k===o.sm)||{}).n||'right smelter').toLowerCase()+' can smelt '+o.n.toLowerCase()+'s.':'This smelter is only for its own metal.',3)}if(bl('smith')<o.lv)return note('You need Smithing level '+o.lv+' to smelt '+o.n.toLowerCase()+'s.',3);
 if(g?!gIng(o.ore,'',GOK):barCan(b)<1)return note('You need '+needTxt(o.ore)+(g?', one golden':'')+' for a '+o.n.toLowerCase()+'.',3);SMP={k:'f',b,w:0,g:g?1:0,c:c||0};CHP=FSH=MNP=CKP=null}
/* it2 (2026-12-20): smelt everything in your bag, one metal after the other, the hardest first (so the coal goes to the best bars). SMP.all = on */
function smNext(){const sm=(nearForge()||{}).sm||'';return Object.keys(BARS).filter(b=>(BARS[b].sm||'')===sm&&bl('smith')>=BARS[b].lv&&barCan(b)>0).sort((a,b)=>BARS[b].lv-BARS[a].lv)[0]||null}
function smeltAll(){const b=smNext();if(!b)return note('You have nothing to smelt here.',3);startSmelt(b);if(SMP)SMP.all=1}
function anvilMenu(){if(hamT()<0)return note('You need a hammer in your bag. Marcus sells them, at the forge south of the quarry.',3.5);
 menu=null;CUI={k:'an',g:CUI&&CUI.k==='an'?CUI.g:0,pg:0}} /* the crafting screen (drawCui), with a tab per group */
function startSmith(i,g,c){const r=SMR[i];if(bl('smith')<r.lv)return note('You need Smithing level '+r.lv+' to make that.',3);
 if(g?!gIng(r.need,r.id):smCan(r)<1)return note('You need '+needTxt(r.need)+(g?', one of them golden':'')+'.',3);SMP={k:'a',r:i,w:0,g:g?1:0,c:c||0};CHP=FSH=MNP=CKP=null}
const smT=()=>(SMP&&SMP.k==='f'?1.8:2.4)*(1-smB().sp);
function smithUpdate(dt){if(!SMP)return;const mv=JMV()||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright;
 if(mv||(state!=='town'&&state!=='house')||BUILD||!(SMP.k==='f'?nearForge():nearAnvil())){SMP=null;return}
 if(SMP.k==='a'&&hamT()<0){note('You need a hammer in your bag.',2.5);SMP=null;return}
 SMP.w+=dt;if(SMP.w<smT())return;SMP.w=0;
 const f=SMP.k==='f',o=f?BARS[SMP.b]:null,r=f?null:SMR[SMP.r],id=f?'B:'+SMP.b:r.id,need=f?o.ore:r.need,lv=f?o.lv:r.lv;
 const gq=SMP.g?gIng(need,f?'':id,f?GOK:null):null;if(SMP.g&&!gq){note('You have no golden materials left for that.',3);SMP=null;return}
 if(!SMP.g&&(f?barCan(SMP.b):smCan(r))<1){note(f?'You have smelted all the '+o.n.toLowerCase()+'s you can.':'You have no more materials for that.',3);SMP=null;return}
 const hb=smB(),keep=!gq&&hb.nb&&Math.random()<hb.nb,took=gq?gTake(need,gq):[]; /* a unique hammer sometimes saves the ore (smelting) or the bars (smithing) */
 if(!gq)for(const [q,n] of need){if(keep&&(f||q[0]==='B'))continue;took.push([q,takeId(q,n)])}
 if(!invAdd(gq?'v:'+id:id)){for(const [q,n] of took)for(let i=0;i<n;i++)invAdd(q);note('Your inventory is full!');SMP=null;save();return}
 if(hamT()>=1)wear('H:'+hamT());
 const x=sxp('smith',f?o.xp:smrXp(r));G.log[id]=1;G.xp.smith+=x;lvl('smith');skDrop('smith',lv,x);if(!gq&&id[0]==='B')skDbl('smith',id);
 splat(P.x,P.y-48,'+1 '+iName(gq?'v:'+id:id).toLowerCase(),gq?'#ffd84a':f?o.c:'#d8d8e0');if(keep)splat(P.x,P.y-64,f?'Ore saved!':'Bars saved!','#9fe8ff');sfx('hit',50);
 if(!f){const a=nearAnvil(),ax=state==='house'?fRect(8)[0]+35:a&&a.gu?a.x:ANVIL.x,ay=state==='house'?fRect(8)[1]+8:a&&a.gu?a.y:ANVIL.y;burst(ax,ay,8,['#ffd060','#ff8a20','#fff'],120,.4,-40)}
 if(SMP.all&&barCan(SMP.b)<1){const b=smNext();if(b)SMP.b=b;else{note('Everything is smelted.',3);SMP=null}}
 else if(SMP.c>0&&--SMP.c<=0)SMP=null; /* made as many as asked for (the crafting screen's Make 1 / 5 / 10; 0 = until you run out) */
 save()}
/* the hammer or the glow while you work, and the progress bar */
function smDraw(){if(!SMP||!P)return;const k=Math.min(1,SMP.w/smT());
 if(SMP.k==='a'&&!V3ON){const ax=state==='house'?fRect(8)[0]+35:ANVIL.x,f=ax<P.x?-1:1,k2=(k*2)%1,sw_=k2<.75?-1.6+k2*1.2:-.7+(k2-.75)*6,c=HAMC[Math.max(0,hamT())];
  ctx.save();ctx.translate(P.x+f*8,P.y-12);ctx.scale(f,1);ctx.rotate(sw_+1.6);ctx.fillStyle='#6e4c2c';ctx.fillRect(-2,-20,4,22);ctx.fillStyle=c;ctx.fillRect(-7,-26,14,8);ctx.restore()}
 inset(P.x-20,P.y-64,40,6);ctx.fillStyle=SMP.k==='f'?BARS[SMP.b].c:'#8a9ab8';ctx.fillRect(P.x-19,P.y-63,38*k,4)}
/* Marcus smelts for you (it2): he takes the ore and a fee, and the bars are ready after SMOT; no XP. G.smo = {b, n, t: ready at} */
const SMOT=n=>Math.round((30+.6*n)*1000),SMOF=(b,n)=>Math.max(10,Math.round(n*BARS[b].p*.15));
const smoLeft=()=>G.smo?Math.max(0,Math.ceil((G.smo.t-Date.now())/1000)):0;
function smoStart(b){if(G.smo)return;const o=BARS[b],n=barCan(b);if(n<1)return note('You have no ore for '+o.n.toLowerCase()+'s: '+needTxt(o.ore)+' each.',3);
 const f=SMOF(b,n);if(cash()<f)return note('That costs '+f.toLocaleString()+' coins.',2.5);spend(f);for(const [q,k] of o.ore)takeId(q,k*n);
 G.smo={b,n,t:Date.now()+SMOT(n)};sfx('coin');note('Leave it with me. '+n+' '+o.n.toLowerCase()+(n>1?'s':'')+', ready in about '+Math.round(SMOT(n)/1000)+' seconds.',3.5);save()}
function smoCollect(){const s=G.smo;if(!s||Date.now()<s.t)return;let g=0;while(s.n>0&&invAdd('B:'+s.b)){s.n--;g++}if(g)G.log['B:'+s.b]=1;if(!s.n)G.smo=null;save();
 note(g?'You collect '+g+' '+BARS[s.b].n.toLowerCase()+(g>1?'s':'')+(G.smo?'. Make room for the other '+G.smo.n+'!':'.'):'Your inventory is full!',3);if(g)sfx('drop')}
function shopSmith(){itemCard(12,96,380,'H:0');tx('Needed at an anvil',300,136,'#bbb',10,'right');
 {const x=12,y=160,w=380,h=H-64-y;card(x,y,w,h); /* sized to the room above the buttons, rows to fit (it2, 2026-12-21) */tx('LET ME SMELT IT FOR YOU',x+w/2,y+22,'#ffd860',12,'center');
  const s=G.smo;
  if(s){drawIcon('B:'+s.b,x+w/2-26,y+40,52);tx(s.n+' x '+BARS[s.b].n,x+w/2,y+112,'#fff',13,'center');const l=smoLeft();
   if(l>0){tx('Ready in '+Math.floor(l/60)+':'+String(l%60).padStart(2,'0'),x+w/2,y+134,'#e8c020',12,'center');tx('Come back then, or wait here.',x+w/2,y+152,'#999',10,'center')}
   btn(x+w/2-90,y+170,180,36,l>0?'Not ready yet':'Collect your bars',smoCollect,'#3a6a30',l>0);
   tx('One job at a time.',x+w/2,y+228,'#999',10,'center');return}
  {const L=Object.keys(BARS).filter(b=>!BARS[b].sm),rh=Math.min(34,Math.floor((h-34-86)/L.length));L.forEach((b,i)=>{const o=BARS[b],n=barCan(b),ry=y+34+i*rh,on=SMSEL===b,ih=rh-4;inset(x+10,ry,w-20,ih,on?'#3a3018':null);drawIcon('B:'+b,x+14,ry+2,ih-4);
   tx(o.n,x+46,ry+Math.round(ih*.43),n?'#fff':'#999',11);tx(needTxt(o.ore)+' each',x+46,ry+ih-4,'#999',9);tx(n?'You have ore for '+n:'No ore',x+w-16,ry+ih/2+4,n?'#9d9':'#777',10,'right');
   BT.push({x:x+10,y:ry,w:w-20,h:ih,fn:()=>{SMSEL=b}})})}
  const n=barCan(SMSEL),f=SMOF(SMSEL,Math.max(1,n));
  btn(x+20,y+h-78,w-40,36,n?'Smelt '+n+' for '+f.toLocaleString()+' coins (~'+Math.round(SMOT(n)/1000)+' s)':'Pick a bar you have ore for',()=>smoStart(SMSEL),'#3a5a30',!n||cash()<f);
  tx('No Smithing XP, and any level: I do the work.',x+w/2,y+h-28,'#999',9,'center')}
 const x=404,y=96,h=H-64-y,L=Object.keys(BARS).filter(b=>!BARS[b].sm),rh=Math.min(44,Math.floor((h-38-52)/L.length));card(x,y,384,h);tx('BARS, AND WHAT I PAY',x+192,y+24,'#ffd860',12,'center');
 L.forEach((b,i)=>{const o=BARS[b],id='B:'+b,ry=y+38+i*rh,ih=rh-4;inset(x+12,ry,360,ih);drawIcon(id,x+16,ry+3,Math.min(32,ih-6));
  tx(o.n+' (level '+o.lv+')',x+54,ry+Math.round(ih*.42),bl('smith')>=o.lv?'#fff':'#f88',11);tx(needTxt(o.ore),x+54,ry+ih-5,'#999',9);tx(sellP(id)+' gp',x+364,ry+ih/2+4,'#e8c020',11,'right')});
 tx('My forge and anvil are free to use: press E by them.',x+192,y+h-34,'#bbb',10,'center');tx('I buy bars and hammers: click Sell items.',x+192,y+h-14,'#e8c020',11,'center')}
