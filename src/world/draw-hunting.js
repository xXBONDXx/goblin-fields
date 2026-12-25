/* the regions' resources (it2, 2026-12-10): elder trees in the Elder Woods, rich rocks and holes in the ice in the Icewind Wilderness,
   dig sites in the Ancient Ruins (a relic now and then) */
CHOPT[24]=[[600,900],[1040,600],[1360,1120],[2100,840],[2400,1300],[2760,660],[900,1560],[2200,1720]].map(([x,y])=>({x,y,k:'elder'}));
/* part 3 (it2, 2026-12-10): elven yews in the Elven Grove, swamp herbs in The Mire */
CHOPT[28]=[[1200,600],[1700,500],[2400,840],[470,700],[2960,1300],[1590,1200],[2900,1900]].map(([x,y])=>({x,y,k:'eyew'}));
CHOPT[31]=[[400,400],[900,300],[1600,300],[2100,1100],[400,1200],[1100,1400]].map(([x,y])=>({x,y,k:'palm'}));
GSP[29]=[[600,800],[1100,500],[1700,1300],[2400,700],[2800,1200],[900,1700]].map(([x,y])=>({k:'relic',tr:1,x,y,t:0,n:1,dt:0})); /* the desert's dig sites: treasure */
CHOPT[29]=[[520,420],[640,460],[1500,600],[1620,560],[2100,1250],[2220,1290],[1200,1500],[2700,900]].map(([x,y])=>({x,y,k:'palm'})); /* date palms in the Blazing Desert (it2, 2026-12-23: the Sand lands had no trees to chop) */
CHOPT[32]=[[1240,1280],[1120,1860],[1520,2720],[1900,2300]].map(([x,y])=>({x,y,k:'spine'}));
GSP[27]=[[800,1200],[1300,1100],[2300,1500],[2700,500],[1180,460],[1700,1900],[3000,1400],[400,1240]].map(([x,y],i)=>({k:'herb',x,y,t:6+i%2,n:1,dt:0}));
GSPN.relic='A dug-over dig site';GSP[23]=[[1120,840],[1760,660],[2360,480],[1480,1520],[2640,1440],[1960,1200]].map(([x,y])=>({k:'relic',x,y,t:0,n:1,dt:0}));
function drawHunt(z){if(z===P.zn)huntMsg-=1/60;
 ctx.drawImage(bgz(HBG[z],z),0,0);if(V3W&&z===18)dof3();if(!V3W&&z===18&&G.oq>=2&&SHAFTO)ctx.drawImage(SHAFTO,SHAFT.x-35,SHAFT.y-62);if(z!==18)drawFelled(z);drawGsp(z);;
 const all=fireList(z);
 if(z===18){const q=WST.eob;stand3(18,[{k:'eob',x:q.x,y:q.y,sh:24,lab:'EARTH OBELISK',lh:128,ly:q.y,fx:(x,y)=>{litW(q.x,q.y,60,110,'150,210,90');const ph=(performance.now()/1000*.5)%1;for(let j=0;j<3;j++){const p=(ph+j/3)%1;ctx.fillStyle='rgba('+(j%2?'150,220,90,':'200,150,80,')+(1-p)+')';ctx.fillRect(x-12+j*12,y-20-p*90,3,3)}}}])}
 if(z===18){const nr=z===P.zn?near():null;for(const n of NPCS)if(n.z===18)all.push({y:n.y,f:()=>drawNpc(n,n===nr)});const ts=performance.now()/1000;for(const t of CHOPT[18])if(V3W&&Math.abs(t.x-P.x)+Math.abs(t.y-P.y)<1400||t.x>CX-60&&t.x<CX+W+60&&t.y>CY-40&&t.y<CY+H+100)all.push({y:t.y+20,f:()=>drawDoak(t,ts)})}
 for(const a of A)if(a.z===z&&!(a.dead>0))all.push({y:a.y,f:()=>drawAnimal(a)});
 for(const q of TR)if(q.z===z)all.push({y:q.y-6,f:()=>drawTrap(q)});
 if(ROCKS[z]&&RGZ(z)&&V3W){const o=WO[z];for(const r of ROCKS[z]){const e=r.dt>0,ro=rockO(r),y=r.y+12;UP3.push({wx:o[0]+r.x,wy:o[1]+y,f:()=>{OX3=o[0];OY3=o[1];U3(r.x,y);sh3(r.x,y,16);m3('ore:'+(e?'x':r.k),()=>orock3(ro.c,e,r.k==='gem',ro.c2),r.x,y,CAMYAW,8,false,{st:1})}})}}
 if(FSZ.has(z)&&z===P.zn)drawSpots();
 if(z===28){const t=performance.now()/1000;ctx.fillStyle='#3a8ac0';ctx.beginPath();ctx.arc(ELT.x,ELT.y,44,0,7);ctx.fill();ctx.fillStyle='rgba(200,240,255,'+(.25+.1*Math.sin(t*2))+')';ctx.beginPath();ctx.arc(ELT.x-10,ELT.y-8,18,0,7);ctx.fill()} /* the fountain's water */
/* Dawnwatch Keep: cobbled courtyard and a road out of the gate, then the castle standing up */
 if(z===33){if(!KPAVE){const c=KPAVE=document.createElement('canvas');c.width=CKW[2]-CKW[0];c.height=CKW[3]-CKW[1]+160;const g=c.getContext('2d');let sd=33;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
   g.fillStyle='#7a7468';g.fillRect(0,0,c.width,CKW[3]-CKW[1]);g.fillRect(CKG[0]-CKW[0]-6,CKW[3]-CKW[1],CKG[1]-CKG[0]+12,160);
   for(let y=0;y<c.height;y+=10)for(let x=(y/10%2)*8;x<c.width;x+=16){if(y>=CKW[3]-CKW[1]&&(x<CKG[0]-CKW[0]-6||x>CKG[1]-CKW[0]+6))continue;const v=Math.floor(108+r()*34);g.fillStyle='rgb('+v+','+(v-6)+','+(v-16)+')';g.fillRect(x+1,y+1,14,8)}}
  ctx.drawImage(KPAVE,CKW[0],CKW[1]);
  const nr=z===P.zn?near():null;for(const n of NPCS)if(n.z===33)all.push({y:n.y,f:()=>drawNpc(n,n===nr)});if(V3W)stand3(33,castle3())}
 if(z===24&&V3W)stand3(24,[{k:'gmine',x:DPE[0],y:DPE[1],lab:'THE GLOAMDEEP',lh:70,mk:()=>[].concat(mine3(),sph3(0,0,-62,66,'#343a4a',{sy:.95,n:10,m:6}),sph3(-46,0,-48,44,'#2e3444',{sy:1.1,n:9,m:5}),sph3(48,0,-50,46,'#3a4152',{sy:1,n:9,m:5}),sph3(-10,52,-70,30,'#2a4a3a',{sy:.4,n:8,m:4}),grp3({x:-38,z:6},ecry3(1)),grp3({x:40,z:4},ecry3(1)))}]);
 if(z===28&&V3W)stand3(28,[{k:'emine',x:EMX,y:EMY,lab:'ESSENCE MINE',lh:70,mk:()=>[].concat(mine3(),sph3(0,0,-62,66,'#5a5670',{sy:.95,n:10,m:6}),sph3(-46,0,-48,44,'#524e68',{sy:1.1,n:9,m:5}),sph3(48,0,-50,46,'#5e5a74',{sy:1,n:9,m:5}),sph3(-10,52,-70,30,'#3a8a6a',{sy:.4,n:8,m:4}),
  ...[[-34,8,0],[36,10,1],[-50,-30,0],[52,-24,1],[0,-10,0]].map(([x,z,c])=>grp3({x,z,k:1.2},ecry3(c))))}].concat([{k:'fount',x:ELT.x,y:ELT.y,sh:0}],ELL.map(([x,y])=>({k:'elfl',x,y,sh:6}))));
 if(z===28){spGround();elGround();spWorld()} /* the Silverbough Spire; the foot of the elven town's trees */
 /* (the Deepforge's grounds moved down into the Ashen Cliffs camp's hall, it2 2026-12-18) */
 if(z===32){const t=performance.now()/1000,[hx,hy,hr]=HSPR; /* the hot spring: drawn on the ground, in the zone's own units like the fishing spots */
  ctx.fillStyle='#7a8088';ctx.beginPath();ctx.arc(hx,hy,hr+9,0,7);ctx.fill();ctx.fillStyle='#3a9ac0';ctx.beginPath();ctx.arc(hx,hy,hr,0,7);ctx.fill();ctx.fillStyle='rgba(200,240,255,.4)';ctx.beginPath();ctx.ellipse(hx-8,hy-8,hr*.55,hr*.3,0,0,7);ctx.fill();
  for(let i=0;i<7;i++){const k=(t*.35+i/7)%1;ctx.fillStyle='rgba(245,250,255,'+(.45*(1-k))+')';ctx.beginPath();ctx.arc(hx+Math.sin(i*2.1+t*.7)*hr*.55,hy-k*30,5+k*8,0,7);ctx.fill()}}
 if(z===31){const b=SFB,t=performance.now()/1000;UP3.push({wx:WO[31][0]+b.x,wy:WO[31][1]+b.y,f:()=>{OX3=WO[31][0];OY3=WO[31][1];U3(b.x,b.y);ctx.translate(0,Math.sin(t*1.4)*1.5);m3('iboat',()=>boat3(54,'#e8e0d0'),b.x,b.y,CAMYAW,8,false,{st:1});U1(b.x,b.y);tx("Marlo's boat",b.x,b.y-44*ZM,nearSfb()?'#ff0':'#e8e0c0',10,'center')}})}
 if(RCAMP[z]){const q=RCAMP[z],nr=z===P.zn?near():null;for(const n of NPCS)if(n.z===z)all.push({y:n.y,f:()=>drawNpc(n,n===nr)});if(V3W)stand3(z,q.t.map(([x,y])=>({k:'tent',x,y,sh:20})));else for(const [x,y] of q.t)all.push({y,f:()=>drawTent({x:x+28,y:y+6})});if(!q.nf)fireW(z,q.f[0],q.f[1],1.3)}
 if(z===22){if(V3W)stand3(22,OCAMP.map(q=>({k:'tent',x:q.x,y:q.y,sh:20})));else for(const q of OCAMP)all.push({y:q.y,f:()=>drawTent({x:q.x+28,y:q.y+6})});fireW(22,OCAMPF.x,OCAMPF.y,1.4)}
 if(z===21){if(V3W)stand3(21,GCAMP.map(q=>({k:'tent',x:q.x,y:q.y,sh:20})));else for(const q of GCAMP)all.push({y:q.y,f:()=>drawTent({x:q.x+28,y:q.y+6})});fireW(21,GFIRE.x,GFIRE.y,1.2)}
 if(z===2){drawPen();const t=performance.now()/1000;if(V3W){const o=WO[2];for(const s of RLD?[]:SHEEP)UP3.push({wx:o[0]+s.x,wy:o[1]+s.y+8,f:()=>{OX3=o[0];OY3=o[1];U3(s.x,s.y+8);sh3(s.x,s.y+8,11);ctx.translate(0,Math.sin(t*3+s.x)*.6);m3('sheep'+(s.w?1:0),()=>sheep3(s.w),s.x,s.y+8,yaw3(s.f,0),8,false)}})}else for(const s of SHEEP)all.push({y:s.y,f:()=>{const {x,y}=s,b=Math.sin(t*3+x)*.6;ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x,y+8,13,4,0,0,7);ctx.fill();
  ctx.fillStyle='#2a2420';ctx.fillRect(x-8,y+2,3,7);ctx.fillRect(x+5,y+2,3,7);ctx.fillStyle=s.w?'#f4f0e8':'#e0c8b8';ctx.beginPath();if(s.w){for(const [dx,dy] of [[-6,-2],[0,-5],[6,-2],[-3,2],[4,2]])ctx.arc(x+dx,y+dy+b,7,0,7)}else ctx.ellipse(x,y+b,10,6,0,0,7);ctx.fill();
  ctx.fillStyle='#3a3028';ctx.beginPath();ctx.ellipse(x+s.f*12,y-4+b,5,4,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x+s.f*13,y-5+b,1,1)}});}
 if(ONLINE){for(const p of PL)if(inTown(p)&&p.zn===z){all.push({y:p.y,f:()=>drawPlayer(p,true)});petFollow(p,all)}}
 else if(P.zn===DZ){all.push({y:P.y,f:()=>drawPlayer(P,true)});petFollow(P,all)}
 all.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 if(z===P.zn)huntFx(); /* hits and numbers: your area's */
 drawChop();
 zt(()=>{tx(ZONES[z].toUpperCase(),W/2,20,'#f8e0a0',14,'center');huntHp();const d=z===18?dofNear():null,nn=z===18&&near();tx(nn?'[E] talk to '+nn.n:d==='shaft'?(G.oq>=2?'[E] climb down into the old shaft':'[E] look at the boarded-up shaft'):d==='keep'?'[E] enter the old keep':z===18?'The fog is thick here. Dark oaks need a skysteel axe.  ·  F eat':z===20?'Goblins! They leave you alone once your combat level is above theirs.  ·  F eat':z===21?'Goblins! The goblin ravager always attacks; the others leave you alone once your combat level is above theirs.':RGZ(z)?(near()?(near().id==='lc'?'[E] open the bank chest':'[E] talk to '+near().n):z===23?'Skeletons and golems guard the ruins. The Forgotten King roams here.':z===24?'Elder wolves, treants and dark elves. The Elder Treant roams here.':z===25?'Ice wolves, frost trolls and yetis. The Frost Troll King roams here.':z===26?'Werewolves, wisps and lake serpents. The Moonshadow Wraith haunts the island.':z===27?'Bog zombies, lurkers and giant leeches. The Bog Hag roams here.':z===28?(nearCave()?'[E] go down into the essence mine':'Elf rangers, mages and grove guardians. The Elven Warden roams here.'):z===29?'Scorpions, mummies and sand priests. The Sand Pharaoh roams here.':z===30?'Fire imps, magma golems and fire drakes. Mind the lava! The Ember Drake roams here.':z===31?(nearSfb()?'[E] sail back to the port':'Pirates, gunners and sea witches. Captain Blackbrine roams here.'):NRG[z]?mbNear()?'[E] sail back to the port':NRG[z].h:z>=43?'Wild country: animals to hunt (set traps from your bag), and now and then something worse.':z===33?'Dawnwatch Keep: elves and men hold these walls together. You are safe here.':'Frost giants, mountain trolls and ice wraiths. The Frost Wyrm roams here. The hot spring by the camp heals you.')+'  ·  F eat':z===22?'Orcs! The orc warlord always attacks; the others leave you alone once your combat level is above 20.':'Set traps from your bag (click one)  ·  F eat  ·  you heal faster at the lake',W/2,H-16,'#ff0',12,'center')});
}
