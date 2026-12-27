/* ================= input ================= */
function pos(e){const r=cv.getBoundingClientRect();mx=(e.clientX-r.left-cv.clientLeft)*FW/(cv.clientWidth||FW)-VX;my=(e.clientY-r.top-cv.clientTop)*H/(cv.clientHeight||H)}
cv.addEventListener('mouseleave',()=>{MIN=false});
cv.addEventListener('wheel',e=>{if(OPT&&OPTT==='news'){e.preventDefault();nwGo(e.deltaY>0?3:-3);return}if(shWheel(e)){e.preventDefault();return}if(CUI){e.preventDefault();if(CUI.pgs>1)CUI.pg=Math.max(0,Math.min(CUI.pgs-1,CUI.pg+(e.deltaY>0?1:-1)));return}if(MAPBIG&&state==='town'){e.preventDefault();mapWheel(e);return}if(state!=='play'&&!(state==='town'&&P&&w3z(P.zn))&&!(state==='house'&&!BUILD)&&!(state==='intro'&&IN&&!IN.cut))return;e.preventDefault();ZMT=Math.max(ZMINP(),Math.min(ZMAX,ZMT*(e.deltaY>0?.88:1.14)))},{passive:false});
cv.addEventListener('mousemove',e=>{if(MMDR){const d=e.clientX-MMDR.x;MMDR.x=e.clientX;MMDR.p=(MMDR.p==null?PITD:MMDR.p)+(e.clientY-MMDR.y)*.25;MMDR.y=e.clientY;setPit(MMDR.p);CAMT=((CAMT+d*.008+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI}MIN=true;pos(e);if(BMDG)mapDragTo();if(BUILD&&BUILD.drag)buildMove();if(DRAG&&!DRAG.on&&Math.abs(mx-DRAG.x)+Math.abs(my-DRAG.y)>6)DRAG.on=true});
/* dragging a bag item: hold left click on it and move; let go over another slot to swap them */
let DRAG=null;
function dragEnd(){const d=DRAG;DRAG=null;if(!d)return;
 if(!d.on){sfx('click');d.fn();return}
 const b=BT.find(b=>b.iv!=null&&inR(b.x,b.y,b.w,b.h));if(!b||b.iv===d.i)return;
 const j=b.iv,to=G.inv[j],k=skFor(G.inv[d.i]); /* it2 (2026-12-09): dropped on its own sack (or the stick it's tied on): it goes in */
 if(k&&to&&(to==='s:'+k||(to[0]==='z'&&onStick(G,k))))return skIn(d.i);
 [G.inv[d.i],G.inv[j]]=[G.inv[j],G.inv[d.i]];sfx('click');save()}
let MMDR=null; /* it2: hold the middle mouse button and drag to turn the camera */
/* paste (Ctrl+V) into the dev code box and the room code box (it2, 2026-12-08) */
addEventListener('paste',e=>{if(!devEdit&&!codeEdit)return;const t=((e.clipboardData||window.clipboardData).getData('text')||'');e.preventDefault();
 if(devEdit)devTxt=(devTxt+t.replace(/[^A-Za-z0-9-]/g,'')).toUpperCase().slice(0,20);else codeTxt=(codeTxt+t.replace(/[^A-Za-z0-9]/g,'')).toUpperCase().slice(0,6)});
cv.addEventListener('mousedown',e=>{
 if(e.button===1){e.preventDefault();MMDR={x:e.clientX,y:e.clientY};return}
 pos(e);nameEdit=false;codeEdit=false;netNameEdit=false;mkEdit=false;mwTy=null;audioOn();CLKM=e.shiftKey?5:e.ctrlKey||e.metaKey?10:0; /* it2 (2026-12-18): in shops shift-click sells 5, ctrl-click 10 */
 if(menu){menuClick();return}
 if(SXB||OFR){sxClick();return} /* the Sell X box or a shopkeeper's offer is open */
 if(e.button===2&&TRD)return;
 if(e.button===2){if(state==='intro')return;for(const b of (PTAP?PBT:BT))if(b.rc&&inR(b.x,b.y,b.w,b.h)){b.rc();if(b.iid)addInsp(b.iid);return}if(PTAP)return;
  {let ic=null;for(const c of ICN)if(mx>=c.x&&mx<c.x+c.s&&my>=c.y&&my<c.y+c.s)ic=c;if(ic){const id=sid(ic.id);if(insL(id).length){inspect(id);return}}}
  if(CUI||BRW||GSU||PHJ||BOOK)return;
  if(state==='house'&&mx<W){if(BUILD){buildMenu();return}const [hx,hy]=mwl();if(houseStationRC(hx,hy)||rcHouse(hx,hy))return;if(nearTele()){const r=fRect(6);if(hx>r[0]-10&&hx<r[0]+r[2]+10&&hy>r[1]&&hy<r[1]+r[3]+20){teleMenu();return}}const f=homeFire();if(f&&Math.hypot(f.x-hx,f.y-30-hy)<70)openMenu('Fireplace',[['Cook...',()=>nearFire()?cookMenu('Cook what?',b=>startCook(b)):note('Walk up to the fire first.',2)],['Cancel',()=>{}]]);return}
  if(state==='town'&&P&&P.zn===0&&mx<W&&Math.hypot(400-mwl()[0],515-mwl()[1])<40){const go=b=>{const d=NPCS.find(n=>n.id==='hd');goWay(400,532,()=>{open(d);if(b&&state==='house')BUILD={}})}; /* it2: round the house (it's solid) to its door */
   if(!G.house.own)openMenu('The house',[['For sale: ask Barnaby Deeds',()=>{}],['Cancel',()=>{}]]);else openMenu('Your house',[['Enter',()=>go(0)],['Enter in build mode',()=>go(1)],['Cancel',()=>{}]]);return}
  if(state==='town'&&P&&mx<W){const n=rcNpc();
   if(n){npcMenu(n);return}}
  if(state==='town'&&P&&mx<W&&(rcMenu()||gatherMenu()))return; /* rcMenu: everything else E does (right-click.js) */
  if(state==='town'&&P&&mx<W){const [wx,wy]=mwl(),L=(P.zn===1?[{x:CAMP.x,y:CAMP.y,n:'Campfire'}]:P.zn===8?[{x:ISLE.fx,y:ISLE.fy,n:'Campfire'}]:RCAMP[P.zn]&&!RCAMP[P.zn].nf?[{x:RCAMP[P.zn].f[0],y:RCAMP[P.zn].f[1],n:'Campfire'}]:[]).concat(garFire()?[{...garFire(),n:'Campfire'}]:[], /* it2 (2026-12-11): the isles' and the camps' fires take a right-click too */FIRES.filter(f=>f.z===P.zn).map(f=>({x:f.x,y:f.y,n:'Fire'})));
   const f=L.find(f=>Math.hypot(f.x-wx,f.y-6-wy)<30);if(f)cookMenu(f.n+': cook what?',b=>walkCook(f,b));
   else if(ONLINE&&PL.find(q=>q&&q!==P&&!q.left&&q.zn===P.zn&&inTown(q)&&Math.hypot(q.x-wx,q.y-wy)<22)){const q=PL.find(q=>q&&q!==P&&!q.left&&q.zn===P.zn&&inTown(q)&&Math.hypot(q.x-wx,q.y-wy)<22);
    openMenu(pn(q),ptyOf(P)>=0&&ptyOf(q)===ptyOf(P)?[['Trade',()=>tradeAsk(q)],['In your party',()=>{}],['Leave party',()=>order({k:'pl'})],['Cancel',()=>{}]]:[['Trade',()=>tradeAsk(q)],['Invite to party',()=>{order({k:'pi',s:q.slot});note('You invite '+pn(q)+' to your party.',2.5)}],['Cancel',()=>{}]])}
   else{const q=TR.find(q=>q.o===(P.slot||0)&&q.z===P.zn&&Math.hypot(q.x-wx,q.y-wy)<26);if(q)openMenu('Your '+TRAPS[q.k].n.toLowerCase()+(q.c?' (a '+ANI[q.c].n.toLowerCase()+')':''),(q.c?[['Collect the '+ANI[q.c].n.toLowerCase(),()=>walkTrap(q,true)]]:[]).concat(q.c||q.b?[]:BAITS.map((r,j)=>j).filter(j=>baitFor(j,q.k)&&hasN('F:'+BAITS[j].k)).map(j=>['Bait it: '+BAITS[j].n.toLowerCase(),()=>goWay(q.x+(P.x<q.x?-24:24),q.y+4,()=>{const r=TR.find(r=>r.id===q.id);if(r&&dist(r.x,r.y,P.x,P.y)<60)baitUse(j,r)})]),[['Pick up'+(q.c?' (and collect)':''),()=>walkTrap(q)],['Cancel',()=>{}]]));else rcPan()}}
  return}
 if(e.button!==0)return;
 for(const b of (PTAP?PBT:BT))if(inR(b.x,b.y,b.w,b.h)){if(b.iv!=null&&G.inv[b.iv]&&!TRD){DRAG={i:b.iv,x:mx,y:my,on:false,fn:b.fn};return}sfx('click');b.fn();return}
 if(CUI){if(mx<W&&!inR(...CUIR))CUI=null;return}
 if(BOOK){if(mx<W&&!inR(...CUIR))BOOK=null;return}
 if(ENC){if(mx<W&&!inR(...CUIR))ENC=null;return}if(ACHV||CLV){if(mx<W&&!inR(...CUIR))ACHV=CLV=null;return}
 if(PHJ){if(mx<W&&!inR(...CUIR))PHJ=null;return}if(BRW){if(mx<W&&!inR(...CUIR))BRW=null;return}if(GSU){if(mx<W&&!inR(...CUIR))GSU=null;return}
 if(leaveAsk||TRD||OPT||RESC&&state==='town')return;
 if(MAPED&&mapDown())return;
 if(VED&&vilDown())return;
 if(state==='town'&&P&&P.zn===8&&mx<W){const [wx,wy]=mwl();if(SEA.on&&Math.abs(wx-ISLE.mx)<180&&wy<ISLE.my+60)return seaThrowMe();if(nearBoat()&&Math.hypot(wx-ISLE.bx,wy-ISLE.by-10)<44)return sail(6)}
 if(state==='town'&&P&&P.zn===CPZ&&mx<W){const [wx,wy]=mwl();if(CPILE.some(([x,y])=>Math.hypot(x-wx,y-3-wy)<10)){note('The bank\'s coins: only its people may count them.',2.5);return}}
 if(state==='town'&&P&&mx<W){const n=near(),[wx,wy]=mwl();if(n&&Math.hypot(n.x-wx,n.y-10-wy)<30){open(n);return}} /* a click on a villager still talks to them */
 if((state==='play'||state==='intro'&&IN&&!IN.cut||hunting())&&mx<W){down=true;return}
 if(state==='town')return;
 if(state==='house'&&BUILD){if(my<H-44)buildDown();return}
 if(state==='house'&&nearChest()&&inR(CHB()[0],CHB()[1]+2,100,62))openStor();
 else if(state==='house'&&nearPets()&&inR(PHB()[0]+4,PHB()[1]+7,112,70))openPets();
 else if(state==='house'&&nearWard()){const [hx,hy]=mwl(),r=fRect(11);if(hx>r[0]-14&&hx<r[0]+r[2]+14&&hy>r[1]-90&&hy<r[1]+r[3]+40)openWard()}
});
addEventListener('mouseup',e=>{if(e.button===1){MMDR=null;return}down=false;if(e.button===0&&BMDG)mapDragEnd();if(e.button===0&&BUILD&&BUILD.drag){pos(e);buildUp()}if(e.button===0&&DRAG){pos(e);dragEnd()}});
cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{
 let k=e.key.toLowerCase();
 if(RIDE&&!e.repeat){rideEnd();if(!/^([wasd]|arrow.*)$/.test(k)){e.preventDefault();return}} /* a key ends an eagle's or a cart's ride (world/travel.js) */
 if(sxKey(e,k))return;
 if(MAPED&&state==='town'&&!nameEdit&&!devEdit){if(k==='r'){mapTurn();return}if(k==='delete'||k==='backspace'){e.preventDefault();mapDel();return}if(k==='escape'){if(MPAL)MPAL=false;else MSEL=null;return}if((e.ctrlKey||e.metaKey)&&k==='z'){mapUndo();return}if(k==='e')return}
 if(nameEdit){e.preventDefault();if(k==='enter'||k==='escape')nameEdit=false;else if(k==='backspace')LK.name=LK.name.slice(0,-1);else if(e.key.length===1&&/[A-Za-z0-9 '\-]/.test(e.key)&&LK.name.length<12)LK.name+=e.key;return}
 if(petEdit){if(state!=='shop'||tab!=='c'||UGV!=='pet'||!FPCK)petEdit=false;else{e.preventDefault();if(k==='enter'||k==='escape')petEdit=false;else if(k==='backspace')FPCK.n=FPCK.n.slice(0,-1);else if(e.key.length===1&&/[A-Za-z0-9 '\-.]/.test(e.key)&&FPCK.n.length<12)FPCK.n+=e.key;return}} /* a pet's name (ui/fenwick-extras.js) */
 if(mkEdit){if(state!=='shop'||!mkTab()||MKV!==1)mkEdit=false;else{e.preventDefault();if(k==='enter'||k==='escape')mkEdit=false;else if(k==='backspace')MKP=Math.floor(MKP/10);else if(/^[0-9]$/.test(e.key))MKP=Math.min(MKPMAX,MKP*10+(+e.key));return}} /* the market's price */
 if(mwTy&&mwKey(e,k))return; /* a buy order's search, amount and price (online/buy-orders.js) */
 if(codeEdit){if((e.ctrlKey||e.metaKey)&&k==='v')return;e.preventDefault();if(k==='enter'){codeEdit=false;netJoin()}else if(k==='escape')codeEdit=false;else if(k==='backspace')codeTxt=codeTxt.slice(0,-1);else if(/^[a-z0-9]$/i.test(e.key)&&codeTxt.length<6)codeTxt+=e.key.toUpperCase();return}
 if(netNameEdit){e.preventDefault();if(k==='enter'||k==='escape')netNameEdit=false;else if(k==='backspace')netName=netName.slice(0,-1);else if(e.key.length===1&&/[A-Za-z0-9 '\-]/.test(e.key)&&netName.length<16)netName+=e.key;return}
 if(devEdit){if((e.ctrlKey||e.metaKey)&&k==='v')return; /* let the paste through (below) */e.preventDefault();if(k==='enter')devTry();else if(k==='escape')devEdit=false;else if(k==='backspace')devTxt=devTxt.slice(0,-1);else if(/^[A-Za-z0-9-]$/.test(e.key)&&devTxt.length<20)devTxt+=e.key.toUpperCase();return}
 if((ACHV||CLV)&&k==='escape'){ACHV=CLV=null;return} /* achievements (ui/achievements.js) */
 if(ENC&&encKey(e,k)){e.preventDefault();return} /* the encyclopedia's search (ui/encyclopedia.js) */
 if(KWAIT){e.preventDefault();if(k!=='escape'&&k!=='tab'&&!k.startsWith('arrow')&&k.length<12)kSet(KWAIT,k);KWAIT=null;return}
 if(k==='tab'){e.preventDefault();PLIST=true;return} /* it2: hold Tab for the player list */
 if(!(EMW&&/^[1-6]$/.test(k)))k=kMap(k); /* changeable keys */
 keys[k]=true;audioOn();
 if(BOOK){if(k==='escape'){BOOK=null;return}if(k==='arrowleft'||k==='arrowright'){e.preventDefault();bookTurn(k==='arrowleft'?-1:1);return}}
 if(PHJ&&k==='escape'){PHJ=null;return}if(GSU&&k==='escape'){GSU=null;return}if(BRW){if(k==='escape'){BRW=null;return}if(k===' ')e.preventDefault();else keys[k]=false;return} /* brewing: Space stirs, nothing else moves you */
 if(e.repeat&&[' ','f','e','q','j','4'].includes(k))return; /* holding a key does it once */
 if(leaveAsk){if(k==='escape')leaveAsk=false;return}
 if(OPT&&k==='escape'){OPT=0;KWAIT=null;return}
 if(RESC&&state==='town'&&(k==='escape'||k==='enter')){RESC=null;return}
 if(state==='intro'){inKey(k,e);return} /* the first 10 minutes (intro/training.js) */
 if(EMW){if(k==='escape'||k==='t'){EMW=false;return}if(/^[1-6]$/.test(k)){emote(+k-1);return}}
 if(k==='t'&&(state==='town'||state==='play')&&!e.repeat){EMW=true;return}
 if(k==='c'&&(state==='town'||state==='play'||state==='house')){camReset();return}
 if(k==='n'&&state==='town'&&!e.repeat){MAPBIG=!MAPBIG;return}
 if(k==='i'&&!e.repeat&&G&&P&&state!=='title'&&state!=='lobby'){encOpen();return} /* the encyclopedia (it2, 2026-12-22) */
 if(k==='h'&&state==='town'&&!e.repeat&&G){horseKey();return} /* whistle for your horse (world/stable.js) */ /* the world map (out in the world only) */
 if(k==='v'&&G&&G.dev&&state==='town'&&!e.repeat){flySet(!dv('fly'));return} /* dev mode: fly */
 if(k==='m'){SET.mute=SET.mute?0:1;saveSettings();if(!SET.mute)MUSK='';note(SET.mute?'Sound off  [M]':'Sound on  [M]',1.5);return}
 if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();
 if(menu&&k==='escape'){menu=null;return}
 if(CUI&&(k==='escape'||k==='e')){CUI=null;return}
 if(skInfo&&k==='escape'){skInfo=null;return}
 if(MAPBIG&&k==='escape'){MAPBIG=false;return}
 if(state==='shop'&&chatI>=0&&k==='escape'){chatI=-1;return}if(state==='shop'&&QLV&&k==='escape'){QLV=null;return}
 if(state==='title'){if(k==='escape')TDEL=null;return}
 if(state==='make'){if(k==='escape')toTitle();return}
 if(/^[05-9]$/.test(k)&&!e.repeat&&(state==='town'||state==='play')&&G&&G.belt&&G.belt.t)return beltDrink((+k+5)%10);
 if(k==='1'||k==='2'||k==='3')setStyle(ST[+k-1],1);
 if(state==='town'&&TRD){if(k==='escape'){order({k:'xx'});trClose()}return}
 if(k==='escape'&&!menu&&['town','play','house','lobby','dead','won'].includes(state)&&!(state==='house'&&BUILD)){OPT=1;return}
 if(state==='town'&&k===' '&&P&&CBZ(P.zn)){if(P.spec>=50&&!P.ghost)order({k:'sp'});else note('Your special needs 50% (it refills as you go).',1.5);return}
 if(state==='town'){if(k==='e'&&P){const b=nearBox();if(b)return openBox(b);if(grNear())return grTake()}if(k==='e'&&dgDoor()){const d=dgDoor();return open(NPCS.find(n=>n.id===d.id))}if(k==='e'&&foDoor())return open({id:'fo'});if(k==='e'&&rlNear())return rlUse();if(k==='e'&&blAt()>=0)return blUse();if(k==='e'&&dhNear()>=0)return dhUse();if(k==='e'&&trNear()&&!e.repeat)return trUse();if(k==='e'&&nearTps())return tpsMenu();if(k==='e'&&innNear())return innOpen(innNear());if(k==='e'&&vNear())return vMenu(vNear());if(k==='e'&&P&&P.zn===18){const d=dofNear();if(d)return dofUse(d)}if(k==='e'&&dpNear()>=0)return dpUse();if(k==='e'&&P&&P.zn>=9){const c=nearCave();if(c)return caveUse(c);{const h=nearHook();if(h>=0&&G.inv.some(v=>v&&sBase(v)==='i:3'))return hangLamp(h)}const r=nearRock();if(r&&!near())return startMine(r)}if(k==='e'&&(nearSfb()||mbNear()))return sail(6);if(k==='e'&&P&&P.zn===8){if(nearBoat())return sail(6);if(!nearFire()&&!nearSpot()&&!nearTrap()&&SEA.on)return seaThrowMe()}if(k==='e'){const n=near(),tq=nearTrap();if(tq)order({k:'tc',id:tq.id});else if(n)open(n);else if(nearForge())forgeMenu();else if(nearAnvil())anvilMenu();else if(nearStation())stationMenu(nearStation());else if(nearPen())startShear();else if(nearGsp())startGather(nearGsp());else if(nearFire()&&G.inv.some(v=>ckR(v)))startCook();else if(nearSpot())startFish(nearSpot());else{const t=nearTree();if(t)startChop(t);else if(evNear())evStart();else if(skbNear()>=0)skbStart(skbNear());else if(panNear())panStart();else if(hunting())drink()}}if(k==='j'&&ONLINE&&GO&&WP==='town')order({k:'gj'});if(k==='f'&&hunting())eat();
  if(k==='q'&&hunting()&&(P.pr>0||P.pray))order({k:'pr',id:P.prayer}); /* it2: prayers and prayer potions work outside the dungeons too */
  return}
 if(state==='house'&&BUILD){if(k==='escape'){BUILD=null;return}if(k==='r'&&BUILD.drag&&BUILD.drag.i!=='c'){const p=fPos(BUILD.drag.i);fSet(BUILD.drag.i,[p[0],p[1],p[2]?0:1]);return}}
 if(state==='house'){if(k==='e'){if(!HRM&&P.y>480&&Math.abs(P.x-400)<70){if(ONLINE)toTown();else{state='town';P.x=400;P.y=530}}else if(BUILD)return;else if(atSide())sideGo();else if(nearStation())stationMenu(nearStation());else if(nearTele())teleMenu();else if(nearChest())openStor();else if(nearWard())openWard();else if(nearForge())forgeMenu();else if(nearAnvil())anvilMenu();else if(nearPets())openPets();else if(nearFire())startCook()}return}
 if(state==='stor'||state==='pets'||state==='ward'){if(k==='e'||k==='escape')storBack();return}
 if(state==='shop'){if(k==='escape')toTown();return}
 if(state!=='play'){if(k==='r'&&state==='dead'&&!ONLINE)reset(mode);return}
 if(k===' '&&P.spec>=50&&!P.ghost)order({k:'sp'});
 if(k==='f')eat();
 if(k==='e'){const b=nearBox();if(b)openBox(b);else drink()}
 if(k==='q'&&(P.pr>0||P.pray))order({k:'pr',id:P.prayer});
 if(k==='4')summonKey(G.fsel|0);
});
addEventListener('blur',()=>{PLIST=false});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(k==='tab')PLIST=false;keys[k]=false;keys[kMap(k)]=false});
addEventListener('blur',()=>{keys={};down=false});
reset();toTitle();
/* a reload while playing online comes back into the same game, as the same character */
(async()=>{if(!NET)return;const o=lsGet('gf.online');
 if(o&&typeof o.ch==='string'&&chEntry(o.ch)){while(TSYNC)await new Promise(r=>setTimeout(r,100));
  if(await openChar(o.ch,'quiet')){const r=await NET.rejoin().catch(()=>null);if(r&&CH===o.ch){state='lobby';enterRoom(r);return}
   lsDel('gf.online');await leaveChar('');return}}
 if(NET.linkCode())TMSG='Pick a character and press Online to join your friends.'})();
/* the game loop: an error in one frame is logged once and never stops the game */
