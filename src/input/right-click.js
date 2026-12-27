/* ---- right-click anything you can use (it2, 2026-12-23: "anything you can interact with should have right click options for the same
   interactions, so right click, pick flax") ----
   Everything the E key does out in the world, as a menu that walks you there first. People, benches, trees, rocks, fishing spots, fires, traps and other
   players had theirs already (input.js, gatherMenu in skills/mining.js, npcMenu in online/online.js); the rest is here.
   A new thing with an [E]: add a line to rcThings: {x, y: where it is in your zone's coordinates, w, up: how wide and tall it is on the screen at normal zoom,
   n: its name, o: [[what the option says, near: are you there?, use]], gx, gy: where to stand (or r: how far from it, on your side)} */
function rcThings(){const L=[],z=P.zn,O=WO[z]||[0,0],has=!!WO[z],up=elUp(P),rl=rlIn(P),out=has&&!up&&!rl,add=(x,y,w,h,n,o,g)=>L.push(Object.assign({x,y,w,up:h,n,o,gx:x,gy:y+20},g||{})),W1=(wx,wy)=>[wx-O[0],wy-O[1]],cap=s=>s[0].toUpperCase()+s.slice(1);
 for(const b of LBX)if(!b.op&&b.z===z)add(b.x,b.y,24,40,'Loot box',[['Open',()=>nearBox()===b,()=>openBox(b)]],{gy:b.y+14});
 for(const q of G.grv||[])if(q.z===z)add(q.x,q.y,26,50,'Your gravestone',[['Take your things',()=>grNear()===q,grTake]],{gy:q.y+34});
 /* what you gather */
 for(const g of (GSP[z]||[]).concat(flxNear(700).map(g=>({g,x:g.x-O[0],y:g.y-O[1],k:'flax',dt:g.dt})))){const q=g.g||g,nm=g.k==='herb'?HERBS[g.t].n:g.k==='relic'?'Dig site':cap(g.k);
  add(g.x,g.y+4,24,g.k==='flax'?56:34,nm+(g.dt>0?' (growing back)':''),[[g.k==='relic'?(g.tr?'Dig for treasure':'Dig for relics'):(g.k==='clay'||g.k==='sand'?'Dig ':'Pick ')+nm.toLowerCase(),()=>Math.hypot(g.x-P.x,g.y+6-P.y)<38&&nearGsp()===q,()=>startGather(q)]],{gy:g.y+10})}
 for(const g of guGs()){if(Math.abs(g.x-P.x)>700||Math.abs(g.y-P.y)>700)continue;const h=g.k==='herb',nm=h?HERBS[g.t].n:'Trap';add(g.x,g.y+4,24,34,nm+(g.dt>0?h?' (growing back)':' (set)':''),[[h?'Pick '+nm.toLowerCase():'Empty the trap',()=>nearGsp()===g,()=>startGather(g)]],{gy:g.y+10})} /* the guilds */
 for(const g of frmNear(700)){const k=frmC(g),q=g.own&&frmPl(g),n=k?CROP[k].n:'Your plot';add(g.x-O[0],g.y-O[1],44,40,n+(g.dt>0||q&&frmGr(q)<1?' (growing)':''),[[g.own&&!q?'Plant...':q&&frmGr(q)<1?'Look at it':'Pick '+cropPl(k),()=>nearGsp()===g,()=>startGather(g)]],{gy:g.y-O[1]+4})} /* the farms */
 if(z===2)for(const s of SHEEP)add(s.x,s.y,20,34,'Sheep',[['Shear the sheep',nearPen,startShear]],{gx:PEN[0]+PEN[2]/2,gy:PEN[1]+PEN[3]+20});
 /* ways in and out */
 if(rl)add(FOX+FODR[0]-O[0],FOY+FODR[1]-O[1],52,120,'The Last Fortress',[['The gate',foDoor,()=>open({id:'fo'})]],{gy:FOY+FODR[1]+12-O[1]});
 for(const d of DGN)if(d.z===z)add(d.x,d.y,52,120,d.n,[[cap(d.door.toLowerCase()),()=>dgDoor()===d,()=>open(NPCS.find(n=>n.id===d.id))]],{gy:d.y+12});
 if(z===30&&!rl)add(RPT[0],RPT[1],48,120,G.rift===1?'The portal':'A broken ring',[[G.rift===1?'Step through':'Look at it',rlNear,rlUse]],{gy:RPT[1]+48});
 if(rl)add(RPE[0]-WX0,RPE[1]-WY0,48,120,'The way home',[['Go home',rlNear,rlUse]],{r:88});
 if(out)dhGates().forEach((d,i)=>{if(!d)return;const [x,y]=W1(d[0],d[1]);add(x,y,60,130,DH[i].camp?'The Ashen Cliffs camp':DH[i].n,[['Go down',()=>dhNear()===i,dhUse]],{gx:x+d[2]*50,gy:y+d[3]*50})});
 for(const s of TRS)if(s.k==='c'?s.z===z:out){const [x,y]=s.k==='c'?[s.x,s.y]:W1(s.x,s.y);add(x,y,70,s.k==='c'?50:90,s.k==='c'?'Mine cart':'Giant eagle',[['Travel...',()=>trNear()===s,trUse]],{gx:x,gy:y+(s.k==='c'?44:62)})}
 if(DHZ(z)){const h=DH[z-DHZ0];add(h.st[0],h.st[1]+20,44,80,'The stairs',[['Climb back up',()=>dhNear()>=0,dhUse]],{gy:h.st[1]+70});const I=dhInn(h.i);if(I&&h.ik)add(h.ik[0],h.ik[1],22,56,'Innkeeper '+I.k,[['Talk',()=>innNear()===I,()=>innOpen(I)]],{gy:h.ik[1]+36})}
 if(z===DPZ)DPR.forEach((r,i)=>add(r.c[0],r.c[1],34,50,r.n,[['Open the chest',()=>dpNear()===i,dpUse]],{gy:r.c[1]+30}));
 if(CAVE[z])for(const c of ['up','dn'])if(CAVE[z][c]){const [x,y]=CAVE[z][c];add(x,y,46,80,c==='up'?'The way up':'The way down',[[cap(caveSay(c)),()=>nearCave()===c,()=>caveUse(c)]],{gy:y+30})}
 if(z===18){add(SHAFT.x,SHAFT.y+10,40,80,'The old shaft',[[G.oq>=2?'Climb down':'Look at it',()=>dofNear()==='shaft',()=>dofUse('shaft')]],{gy:SHAFT.y+40});add(KEEPG.x,KEEPG.y+10,60,120,'The keep',[['Go to the gate',()=>dofNear()==='keep',()=>dofUse('keep')]],{gy:KEEPG.y+44})}
 (HOOKS[z]||[]).forEach(([x,y],i)=>{if(!hung(z,i)&&G.inv.some(v=>v&&sBase(v)==='i:3'))add(x,y,26,60,'Lantern hook',[['Hang your lantern here',()=>nearHook()===i,()=>hangLamp(i)]],{gy:y+34})});
 /* travel, inns, shrines */
 if(!rl)for(const t of TPS)if(t.z===z||out&&WO[t.z]&&t.z!==ELZ&&!DHZ(t.z)){const [x,y]=t.z===z?[t.x,t.y]:W1(WO[t.z][0]+t.x,WO[t.z][1]+t.y);add(x,y,30,70,'Teleport stone',[['Teleport...',()=>nearTps()===t,tpsMenu]],{gy:y+38})}
 if(out)for(const v of VSTOP){const [x,y]=W1(v.wx,v.wy);add(x-(v.kind==='cart'?36:0),y,52,64,v.kind==='cart'?'Carriage':'Boat',[['Travel...',()=>vNear()===v,()=>vMenu(v)]],{gx:x,gy:y+16})}
 if(has&&!rl&&INNS)for(const I of INNS){if(I.gone||I.dh!=null||!!I.up!==up)continue;const [x,y]=W1(I.kx,I.ky);if(Math.abs(x-P.x)<900&&Math.abs(y-P.y)<900&&ibSee(z,x,y))add(x,y,22,56,'Innkeeper '+I.k,[['Talk',()=>innNear()===I,()=>innOpen(I)]],{gy:y+44})}
 if(out)BLS.forEach((q,i)=>{const [x,y]=W1(q.x,q.y);add(x,y,34,80,q.n,[[G.bls.s===2&&G.bls.fl&&!(G.bls.f>>i&1)?'Light it with the holy flame':'Look at the shrine',()=>blAt()===i,blUse]],{gy:y+48})});
 /* the boats and the sea monster */
 if(z===8){add(ISLE.bx,ISLE.by+10,46,50,'Marlo\'s boat',[['Sail back to the port',nearBoat,()=>sail(6)]],{gy:ISLE.by-30});if(SEA.on)add(ISLE.mx,ISLE.my+40,130,130,'The sea monster',[['Attack it from the shore',()=>true,seaThrowMe]])}
 if(out)for(const b of MBT){const [x,y]=W1(b.x,b.y);add(x,y,46,56,'Marlo\'s boat',[['Sail back to the port',()=>mbNear()===b,()=>sail(6)]],{gx:x,gy:y+80})}
 if(z===31)add(SFB.x,SFB.y,46,56,'Marlo\'s boat',[['Sail back to the port',nearSfb,()=>sail(6)]],{gy:SFB.y+60});
 /* skilling bosses and world events */
 SKBD.forEach((D,i)=>{if(D.z===z)add(D.x,D.y+20,70,130,D.nm,[[cap(D.hint),()=>skbNear()===i,()=>skbStart(i)]],{r:84})});
 if(out&&WEV.k>=0&&evSite()){const K=EVK[WEV.k],[a,b]=K.pool||K.talk||K.lost&&!WEV.hp?evWhat():[];if(a)for(const [u,v] of evAt(evSite())){const [x,y]=W1(u,v);add(x,y,60,80,a,[[b,evNear,evStart]],{r:70})}}
 return L}
/* where to stand for t: its own spot, or the nearest free one round it where its [E] works (P is only moved for the moment of the question) */
function rcSpot(t){const o=WO[P.zn],x0=P.x,y0=P.y,near_=t.o[0][1];let gx=t.gx,gy=t.gy;if(t.r){const d=Math.hypot(x0-t.x,y0-t.y)||1;gx=t.x+(x0-t.x)/d*t.r;gy=t.y+(y0-t.y)/d*t.r}
 if(!o)return [gx,gy];const f=P.zn===RLM?rlFree:P.zn===ELZ?elFree:freeAt,ok=(x,y)=>{if(!f(o[0]+x,o[1]+y,o[0]+x,o[1]+y))return false;P.x=x;P.y=y;let r=false;try{r=near_()}finally{P.x=x0;P.y=y0}return !!r};if(ok(gx,gy))return [gx,gy];
 let b=null,bd=1e9;for(const r of [16,30,44,56,70,84])for(let k=0;k<16;k++){const x=t.x+Math.cos(k*.3927)*r,y=t.y+Math.sin(k*.3927)*r,d=Math.hypot(x-x0,y-y0);if(d<bd&&ok(x,y)){b=[x,y];bd=d}}return b||[gx,gy]}
function rcMenu(){const T=rcThings(),k=Math.max(.7,ZM/1.8);let t=null,bd=1e9;for(const q of T){const s=gsc(q.x,q.y),w=q.w*k,u=q.up*k;if(Math.abs(mx-s[0])>w||my<s[1]-u||my>s[1]+14*k)continue;const d=Math.hypot((mx-s[0])/w,(my-s[1]+u/2)/u);if(d<bd){bd=d;t=q}}
 if(!t)return false;
 openMenu(t.n,t.o.map(([n,near_,use])=>[n,()=>{if(near_())return use();const [gx,gy]=rcSpot(t);goWay(gx,gy,()=>near_()?use():note('You could not get there from here.',2))}]).concat([['Cancel',()=>{}]]));return true}
/* a river, wherever you click on its water: walk to the bank on your side and pan */
function rcPan(){if(!P||!WO[P.zn]||elUp(P)||rlIn(P)||CVZ(P.zn))return false;const o=WO[P.zn],[a,b]=mwl(),R=WKIND.indexOf('river');if(gK(o[0]+a,o[1]+b)!==R)return false;
 openMenu('The river',[['Pan for gold'+(hasPan()?'':' (needs a gold pan)'),()=>{if(panNear())return panStart();const d=Math.hypot(P.x-a,P.y-b)||1;let x=a,y=b;for(let s=0;s<d&&gK(o[0]+x,o[1]+y)===R;s+=8){x=a+(P.x-a)/d*s;y=b+(P.y-b)/d*s}goWay(x+(P.x-a)/d*18,y+(P.y-b)/d*18,()=>panNear()?panStart():note('You could not reach the water there.',2))}],['Cancel',()=>{}]]);return true}
/* the people (and boards and chests) you can right-click: whoever E would talk to */
function rcNpc(){if(HZ(P.zn)&&P.zn!==18&&!RGZ(P.zn))return null;const [wx,wy]=mwl();return (P.zn===1?LNPC:NPCS.filter(n=>(n.id==='wt'?n.tz:(n.z||0))===P.zn&&n.id!=='hd'&&ibSee(P.zn,n.x,n.y))).find(n=>Math.hypot(n.x-wx,n.y-10-wy)<30)||null}
/* inside your house */
function rcHouse(hx,hy){const L=[],add=(ok,n,o,near_,use)=>{if(ok)L.push([n,o,near_,use])},[cx,cy]=CHB(),[kx,ky]=PHB(),w=fIn(11)&&fRect(11);
 add(!HRM&&G.house.chest&&inR2(hx,hy,cx,cy-30,100,92),'Storage chest','Open it',nearChest,openStor);add(!HRM&&inR2(hx,hy,kx+4,ky-10,112,87),'Pet house','Open it',nearPets,openPets);
 add(w&&hx>w[0]-14&&hx<w[0]+w[2]+14&&hy>w[1]-90&&hy<w[1]+w[3]+40,'Wardrobe','Open it',nearWard,openWard);
 add(!HRM&&Math.abs(hx-400)<60&&hy>490,'The front door','Go outside',()=>P.y>480&&Math.abs(P.x-400)<70,()=>{if(ONLINE)toTown();else{state='town';P.x=400;P.y=530}});
 add(G.house.cr&&Math.abs(hy-SDY)<70&&(HRM?hx<50:hx>W-50),'The doorway',HRM?'To the main room':'To the crafting room',atSide,sideGo);
 const t=L[0];if(!t)return false;openMenu(t[0],[[t[1],()=>t[2]()?t[3]():note('Walk up to it first.',2)],['Cancel',()=>{}]]);return true}
const inR2=(x,y,a,b,w,h)=>x>=a&&x<=a+w&&y>=b&&y<=b+h;
