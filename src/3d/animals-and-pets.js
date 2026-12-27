/* ---- the hunting animals in 3D ---- */
/* the way down to the next mine floor (it2, 2026-12-10, from a photo of a cave mouth): a rock archway shored up with timbers, dark
   inside, sloping down into the ground, in a mound of rock. Faces where the camera starts (TUNYAW) */
const TUNYAW=-.05;
function tunnel3(c){const d=shade(c,-22),l=shade(c,14),wd='#5a3c1e',dk='#070504',F=[];const add=a=>{for(const f of a)F.push(f)};
 add(sph3(0,12,-14,22,d,{sx:1.15,sy:.8,sz:.75,n:12,m:7})); /* the mound */
 for(const [x,y,z,r,k] of [[-19,8,-2,9,c],[19,8,-2,9,c],[-14,26,-4,8,l],[14,26,-4,8,l],[0,33,-5,10,c],[-24,3,4,5,d],[23,3,5,6,d],[-8,36,-9,7,d],[9,35,-8,7,l]])add(sph3(x,y,z,r,k,{n:9,m:6}));
 add(box3(-16,0,-7,-9,27,5,c));add(box3(9,0,-7,16,27,5,c));add(box3(-16,23,-7,16,31,5,c)); /* the archway */
 add(box3(-9,-.2,-12,9,23,-6,dk));add(box3(-9.2,0,-12,-8.8,23,4.6,'#120c08'));add(box3(8.8,0,-12,9.2,23,4.6,'#120c08')); /* dark inside */
 for(let i=0;i<4;i++)add(box3(-8.6,-.3-i*1.2,4-i*4,8.6,.2-i*1.2,4.4-i*4,i?shade(dk,6):'#1a120a')); /* steps going down */
 for(const x of[-8,8])add(box3(x-1.2,0,3.4,x+1.2,23,5.6,wd));add(box3(-10,22,3.4,10,24.6,5.8,wd)); /* the timbers */
 add(box3(-10.5,24.6,5,10.5,25.4,6,shade(wd,-20)));
 return F}
/* the skill pets' little animals (it2, 2026-12-10), built like the hunted animals (qd3) */
const SPET3={};
function spetInit(){const B=SPETC;
 SPET3.otter={h:.75,c:B.otter,leg:3,tail:9,hd:ahd(B.otter,{hr:2.8,ears:1,ew:.9,round:1,ml:3.4,mw:1.4,sn:'#d8c0a0'}),ex:L=>sph3(0,L+2.4,2,4,'#a88a68',{sx:.6,sy:.6,sz:1.2,n:8,m:5})};
 SPET3.mole={h:.6,c:B.mole,leg:2.4,tail:2,paw:'#e8a0a0',hd:ahd(B.mole,{hr:3,ml:5,mw:1.1,sn:'#e89090'}),ex:L=>[-1,1].map(d=>grp3({x:d*4,y:L-1,z:7,rx:.4},box3(-1.6,-.4,-.4,1.6,.4,2.4,'#f0d0c0'))).flat()};
 SPET3.beaver={h:.8,c:B.beaver,leg:3,tail:1,hd:ahd(B.beaver,{hr:3,ears:.9,ew:.9,round:1,ml:3.4,mw:1.6,sn:'#3a2a20',x:(y,z)=>box3(-.9,y-3.4,z+3.6,.9,y-2,z+4.4,'#f4f0e0')}),ex:L=>grp3({y:L+1,z:-8,rx:.25},box3(-2.6,-.6,-8,2.6,.6,0,'#4a3a2a'))};
 SPET3.fox={h:.7,c:B.fox,lc:'#3a2a1e',leg:5,tail:10,hd:ahd(B.fox,{ears:3.4,ew:1.2,ml:6,mw:1.2,sn:'#f4eee4'}),ex:L=>grp3({y:L+3.5,z:-8,rx:-2.1},sph3(0,9,0,1.5,'#f4eee4',{n:6,m:4}))};
 SPET3.cat={h:.7,c:B.cat,leg:5,tail:10,hd:ahd(B.cat,{hr:3.2,ears:2.4,ew:1.3,ml:2.6,mw:1.3,sn:'#f0d0b0',x:(y,z)=>[].concat(box3(-2.2,y+3,z-1.6,2.2,y+5.4,z+1.6,'#ffffff'),sph3(0,y+6.2,z,2.4,'#ffffff',{sy:.6,n:8,m:5}))}),ex:L=>[0,1,2].map(i=>box3(-3.8,L+6.4,-4+i*3,3.8,L+7.7,-3.2+i*3,'#a86020')).flat()}; /* a chef's hat */
 SPET3.sala={h:.6,c:B.sala,leg:2,tail:12,paw:'#3a1a10',hd:ahd(B.sala,{hr:2.8,ml:4,mw:1.8,sn:'#e0603a'}),ex:L=>[0,1,2,3].map(i=>sph3(i%2?1.8:-1.8,L+6.6,-5+i*3.2,1,'#ffb030',{e:1,n:6,m:4})).flat()}; /* glowing spots */
 SPET3.squir={h:.7,c:B.squir,leg:3.6,tail:2,hd:ahd(B.squir,{hr:2.8,ears:2.2,ew:1,ml:2.6,sn:'#f0dcc0'}),ex:L=>grp3({y:L+4,z:-7,rx:-.5},sph3(0,5,-1,3.4,B.squir,{sy:1.8,n:8,m:6}))};
 SPET3.pgol={h:.8,c:B.pgol,lc:'#5a5a54',leg:3.4,tail:1,hd:ahd(B.pgol,{hr:3.4,ml:2.4,mw:1.8,sn:'#8a8a84',ec:'#60d0ff'}),ex:L=>[0,1,2].map(i=>sph3(i%2?1.6:-1.6,L+5.6,-4+i*3,1.6,'#62625c',{n:5,m:3})).flat()}; /* the Stoneheart's pet */
 SPET3.ihnd={h:.75,c:B.ihnd,lc:'#3a3c42',leg:5,tail:9,hd:ahd(B.ihnd,{ears:2.6,ew:1.2,ec:'#ff9a30',ml:5,mw:1.4,sn:'#3a3c42'}),ex:L=>grp3({y:L+3.5,z:-8,rx:-2.1},sph3(0,9,0,1.6,'#ffb030',{e:1,n:6,m:4}))}; /* the Iron Colossus's pet: an ember on its tail */
 SPET3.fawn={h:.8,c:B.fawn,lc:'#8a5e34',leg:7,tail:2,hd:ahd(B.fawn,{hy:7,hr:2.9,ears:3,ew:1.2,ex:2.2,ml:3.8,mw:1.2,sn:'#f0dcc0',x:(y,z)=>[0,1,2,3,4,5].map(i=>sph3(Math.sin(i*1.047)*2.8,y+2.2,z+Math.cos(i*1.047)*2.8,1,['#ff80c0','#ffd860','#ffffff'][i%3],{n:5,m:3})).flat()}),ex:L=>[0,1,2,3,4,5].map(i=>sph3(i%2?1.8:-1.8,L+6.8,-5+i*1.9,.7,'#f8ecd8',{n:5,m:3})).flat()}; /* spots, and a ring of flowers between its ears */
 SPET3.mpup={h:.8,c:B.mpup,lc:'#5a3a30',leg:3.4,tail:4,paw:'#ff7a20',hd:ahd(B.mpup,{hr:3.6,ears:2.6,ew:1.3,ec:'#ff7a20',ml:4,mw:1.9,sn:'#5a3a30',x:(y,z)=>[].concat(sph3(-1.4,y+1,z+2.9,.9,'#ffd060',{e:1,n:5,m:3}),sph3(1.4,y+1,z+2.9,.9,'#ffd060',{e:1,n:5,m:3}))}),ex:L=>[].concat([0,1,2,3,4].map(i=>sph3(i%2?2.2:-2.2,L+5.8,-6+i*2.8,1.3,i%2?'#ff7a20':'#ffc040',{e:1,n:6,m:4})).flat(),grp3({y:L+4,z:-8,rx:-.9},lat3(0,0,0,1.8,0,7,6,'#ff7a20',{e:1})))}} /* a big bushy tail */
/* a flat picture of a skill pet: body, head, ear and tail in its colour (inventory, pet house) */
function petIcon(i,k){if(PETS[i].t==='fone')return fbPetIcon(44*k);const c=petC(i),d=shade(c,-35);ctx.save();ctx.scale(k,k);ctx.lineWidth=1.5;ctx.strokeStyle='#1a120a';
 ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(-12,-2,6,3,-.6,0,7);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.ellipse(-1,4,10,7,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=d;ctx.fillRect(-8,9,3,5);ctx.fillRect(4,9,3,5);
 ctx.fillStyle=c;ctx.beginPath();ctx.arc(9,-3,6,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(6,-7);ctx.lineTo(8,-13);ctx.lineTo(11,-8);ctx.fill();ctx.stroke();
 ctx.fillStyle='#111';ctx.fillRect(10,-5,2,2);ctx.fillStyle=shade(c,40);ctx.beginPath();ctx.arc(13,-1,2,0,7);ctx.fill();if(PETS[i].m==='mpup'){ctx.fillStyle='#ff7a20';ctx.fillRect(-7,1,4,2);ctx.fillRect(-1,4,5,2);ctx.fillRect(3,0,2,4);ctx.fillStyle='#ffd060';ctx.fillRect(10,-5,2,2);ctx.fillRect(-17,-4,3,2)}ctx.restore()}
const ahd=(c,o)=>L=>{o=o||{};const sn=o.sn||shade(c,-15),y=L+(o.hy||5),z=o.hz||8.4,F=[sph3(0,y,z,o.hr||3.2,c,{n:9,m:6}),box3(-(o.mw||1.6),y-(o.md||2.2),z+1.6,o.mw||1.6,y+.4,z+(o.ml||5.6),sn),sph3(-1.3,y+.9,z+2.4,.55,'#111',{n:5,m:3}),sph3(1.3,y+.9,z+2.4,.55,'#111',{n:5,m:3})];
 if(o.ears)for(const d of[-1,1])F.push(...grp3({x:d*(o.ex||1.8),y:y+2,z:z-.6,rz:-d*.2},lat3(0,0,0,o.ew||1.1,o.round?o.ew||1.1:0,o.ears,5,o.ec||c,{sz:.6})));
 if(o.x)F.push(...o.x(y,z));return [].concat(...F)};
const ANI3={
 rabbit:{h:.75,c:'#a89878',leg:3.5,tail:1,hd:ahd('#a89878',{ears:7,ew:.9,ml:3.6,sn:'#b8a888'}),ex:L=>sph3(0,L+4,-9,1.8,'#f0e8e0',{n:6,m:4})},
 fox:{h:1,c:'#d0702a',lc:'#3a2a1e',leg:6,tail:11,hd:ahd('#d0702a',{ears:3.4,ew:1.2,ml:7,mw:1.2,sn:'#f4eee4'}),ex:L=>grp3({y:L+3.5,z:-8,rx:-2.1},sph3(0,10,0,1.5,'#f4eee4',{n:6,m:4}))},
 deer:{h:1.45,c:'#9a6a3a',lc:'#7a5230',leg:12,tail:2,hd:ahd('#9a6a3a',{hy:8,hz:9.4,ears:2.6,ex:2.4,ml:6,x:(y,z)=>[-1,1].map(d=>grp3({x:d*1.4,y:y+2.4,z:z-.4,rz:-d*.45},box3(-.4,0,-.4,.4,7,.4,'#d8c8a0'),grp3({y:4.6,rz:d*1.1},box3(-.35,0,-.35,.35,3,.35,'#d8c8a0')))).flat()}),ex:L=>[0,1,2].map(i=>sph3(-1.5+i*1.5,L+7.3,-2+i*2,.6,'#f4eee4',{n:5,m:3})).flat()},
 boar:{h:1.4,c:'#5a4030',leg:5,tail:3,hd:ahd('#5a4030',{hy:4,ears:2.2,ml:5,mw:1.9,sn:'#c89090',x:(y,z)=>[-1,1].map(d=>grp3({x:d*1.9,y:y-1.4,z:z+4.4,rx:-.6},lat3(0,0,0,.45,0,2.6,4,'#f4f0e0'))).flat()}),ex:L=>[0,1,2,3,4].map(i=>box3(-.4,L+7,-5+i*2.4,.4,L+8.6,-4+i*2.4,'#3a2a20')).flat()},
 wolf:{h:1.35,c:'#8a8a90',lc:'#7a7a80',leg:8,tail:10,hd:ahd('#8a8a90',{ears:3.2,ew:1.2,ml:6.6,mw:1.3,sn:'#b8b8c0'})},
 bear:{h:2,c:'#4a3020',leg:6,tail:2,hd:ahd('#4a3020',{hr:3.8,ears:1.6,ew:1.3,round:1,ex:2.6,ml:5,mw:1.8,sn:'#8a6a4a'})},
 lion:{h:1.8,c:'#d0a050',lc:'#c09040',leg:8,tail:12,hd:ahd('#d0a050',{ml:4.6,mw:1.7,sn:'#e8c880',x:(y,z)=>sph3(0,y,z-1.2,5,'#8a5a28',{n:9,m:6})}),ex:L=>grp3({y:L+3.5,z:-8,rx:-2.1},sph3(0,12,0,1.4,'#8a5a28',{n:6,m:4}))},
 rhino:{h:2.4,c:'#8a8a84',leg:5.5,tail:2,hd:ahd('#8a8a84',{hy:4,hr:3.8,ml:6.6,mw:2.2,ears:2,ew:1,x:(y,z)=>[].concat(grp3({y:y,z:z+5.4,rx:-.35},lat3(0,0,0,1.3,0,5,6,'#e8e0c8')),grp3({y:y+.6,z:z+2.6,rx:-.3},lat3(0,0,0,.9,0,2.6,6,'#e8e0c8')))})}};
const CAVE3={
 ent:{hum:1,h:2.1,th:1.3,sk:'#4a3a24',top:'#4a3a24',bot:'#3a2c1a',arm:'#5a4a2e',boot:'#2a1e10',head:'block',eye:'#90ff60',eg:1,wp:'fist',
  extra:(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+HR+3,0,8,'#2e5a22',{n:9,m:6}),sph3(-5,HY+HR+1,3,5,'#3a6a2a',{n:7,m:5}),sph3(5,HY+HR+2,-2,5.5,'#2a5020',{n:7,m:5}))},
 vampire:{hum:1,h:1.12,sk:'#e4dcdc',top:'#1c1018',bot:'#141014',arm:'#1c1018',boot:'#0c0a0a',hair:{s:1,c:'#0e0c0e'},eye:'#ff2a2a',eg:1,cape:'#7a0a16',trim:'#b08a3a',belt:'#3a0a10',wp:'fist'}, /* it2 (2026-12-11): the mine's vampires in 3D: pale, black hair, red eyes, a blood-red cape */
 ghoul:{...MON3.zombie,hum:1,h:1.3,th:1.1,sk:'#6a7a66',top:'#2e2e26',bot:'#24241e',arm:'#6a7a66',boot:'#1e1e18',eye:'#c8ff60',eg:1,wp:'fist'}, /* and the ghouls */
 werewolf:{hum:1,h:1.55,th:1.2,sk:'#5a4a3a',top:'#5a4a3a',bot:'#3a2e22',arm:'#5a4a3a',boot:'#2a2018',head:'jackal',eye:'#ffd030',eg:1,wp:'fist',belly:'#7a6a58'},
 wraith:{hum:1,h:1.3,sk:'#1a1028',top:'#4a3a6a',robe:'#3a2a5a',hood:'#2a1f44',head:'void',eye:'#c8a0ff',wp:'fist',noLegs:0},
 troll:{hum:1,h:2.1,th:1.45,sk:'#6a5e4a',top:'#5a4a34',bot:'#4a3a2a',arm:'#6a5e4a',boot:'#3a2e20',head:'gob',earc:'#6a5e4a',eye:'#ffe060',wp:'club',belly:'#7a6e5a'},
 bat:{bat:1,h:1},
 gob5:{...MON3.goblin,hum:1},goba:{...MON3.goblin,hum:1,wp:'bow',hood:'#3e5a24',top:'#4a5a2a'},gobr:{...MON3.goblin,hum:1,h:1.75,th:1.45,sk:'#3a6a2a',bot:'#3a6a2a',top:'#6a1a14',wp:'club',belly:'#4a7a34'},gob10:{...MON3.goblin,hum:1,h:.86,top:'#7a7a84',belt:'#4a4a50'},gob20:{...MON3.goblin,hum:1,h:.92,top:'#8a2a1a',sk:'#4a9a3a',bot:'#4a3020'},
 orc:{hum:1,h:1.3,th:1.25,sk:'#ecbcb2',top:'#5a4a3a',bot:'#4a3a2a',arm:'#ecbcb2',boot:'#2a2018',head:'pig',eye:'#2a1010',wp:'club',belly:'#e0aca2'},
 orca:{hum:1,h:1.2,th:1.1,sk:'#f0c4ba',top:'#4a5a2a',bot:'#3a3020',arm:'#f0c4ba',boot:'#2a2018',head:'pig',eye:'#2a1010',wp:'bow'},
 orcw:{hum:1,h:1.75,th:1.45,sk:'#e4aea4',top:'#5a5a62',bot:'#3a2a1a',arm:'#e4aea4',boot:'#1a1410',head:'pig',eye:'#c01010',eg:1,wp:'club',belly:'#7a7a84'},
rskel:{...MON3.bonearcher,hum:1,wp:'gsword',wc:'#b8bcc4',helm:{c:'#6a6a72'}},rarch:{...MON3.bonearcher,hum:1},rgolem:{...MON3.golem,hum:1,sk:'#7a7a74',top:'#7a7a74',bot:'#62625c',arm:'#7a7a74',boot:'#56564f',eye:'#60d0ff'},
 rking:{...MON3.lich,hum:1,h:1.95,robe:'#4a3a12',trim:'#e8c040',top:'#5a4614',arm:'#4a3a12',eye:'#ffd040',orb:'#ffd040',cape:'#3a2a08'},
 ewolf:{...ANI3.wolf,c:'#4a4458',lc:'#3a3448',hd:ahd('#4a4458',{ears:3.2,ew:1.2,ml:6.6,mw:1.3,sn:'#6a6478'})},
 etree:{hum:1,h:2.2,th:1.35,sk:'#3a2c40',top:'#3a2c40',bot:'#2c2030',arm:'#4a3a4e',boot:'#1e1424',head:'block',eye:'#d070ff',eg:1,wp:'fist',extra:(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+HR+3,0,8,'#3a2a5a',{n:9,m:6}),sph3(-5,HY+HR+1,3,5,'#4a3070',{n:7,m:5}),sph3(5,HY+HR+2,-2,5.5,'#2c2048',{n:7,m:5}))},
 eelf:{hum:1,h:1.05,sk:'#8a7aa0',top:'#2a1a3a',bot:'#1a1028',arm:'#2a1a3a',boot:'#140a1c',hood:'#3a1a4a',eye:'#ff60c0',eg:1,wp:'bow',bowc:'#3a2a4a'},
 eboss:{hum:1,h:2.8,th:1.5,sk:'#2c2034',top:'#2c2034',bot:'#22182a',arm:'#3a2c40',boot:'#140c1a',head:'block',eye:'#ff70ff',eg:1,wp:'fist',extra:(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+HR+4,0,10,'#4a2a6a',{n:9,m:6}),sph3(-6,HY+HR+1,4,6,'#5a3480',{n:7,m:5}),sph3(6,HY+HR+3,-3,6.5,'#3a2458',{n:7,m:5}),sph3(0,HY+HR+9,2,2,'#e0a0ff',{e:1,n:5,m:3}))},
 iwolf:{...ANI3.wolf,c:'#d8e4ee',lc:'#b8c8d8',hd:ahd('#d8e4ee',{ears:3.2,ew:1.2,ml:6.6,mw:1.3,sn:'#9ab0c8'})},
 itroll:{hum:1,h:2.1,th:1.45,sk:'#8ab0c8',top:'#4a6a7a',bot:'#3a5060',arm:'#8ab0c8',boot:'#2a3a48',head:'gob',earc:'#8ab0c8',eye:'#80e0ff',wp:'club',belly:'#a8c8d8'},
 iyeti:{...MON3.yeti,hum:1},
 iboss:{hum:1,h:2.6,th:1.55,sk:'#6a9ac0',top:'#2a4a6a',bot:'#22384e',arm:'#6a9ac0',boot:'#1a2a3a',head:'gob',earc:'#6a9ac0',eye:'#a0f0ff',eg:1,crown:1,wp:'club',belly:'#8ab8d8'},
 gob30:{...MON3.goblin,hum:1,h:1.45,th:1.35,sk:'#3a7a2a',bot:'#3a7a2a',top:'#5a3a1a',wp:'club',belly:'#4a8a34'},
 mwere:{hum:1,h:1.6,th:1.25,sk:'#3a3448',top:'#3a3448',bot:'#2a2434',arm:'#3a3448',boot:'#1a1424',head:'jackal',eye:'#c8e0ff',eg:1,wp:'fist',belly:'#5a5468'},
 mwisp:{...MON3.shade,hum:1,h:.8,robe:'#7a9ae0',top:'#7a9ae0',eye:'#f0f8ff',eg:1},
 mserp:{...MON3.serpent,hum:1,serp:1,h:1.4,c:'#2a4a7a'},
 mboss:{hum:1,h:2.3,sk:'#101828',top:'#6a7ab0',robe:'#4a5a90',hood:'#2a3060',head:'void',eye:'#e0f0ff',eg:1,wp:'fist'},
 mzomb:{...MON3.zombie,hum:1,sk:'#5a6a3a',top:'#3a3a24',bot:'#2a2a1a'},
 mlurk:{...MON3.merfolk,hum:1,h:1.1,sk:'#4a5a2a'},
 mleech:{...MON3.serpent,hum:1,serp:1,h:.8,c:'#3a2a24'},
 mhag:{...MON3.broodwitch,hum:1,h:1.6,th:1.2},
 gelf:{hum:1,h:1.05,sk:'#f0d8b8',top:'#3a7a3a',bot:'#2a4a2a',arm:'#3a7a3a',boot:'#3a2a1a',hood:'#2a6a2a',eye:'#3a8a3a',wp:'bow',bowc:'#c8a040'},
 gmage:{...MON3.wizard,hum:1,robe:'#e8f0e0',trim:'#40a060',sk:'#f0d8b8'},
 gguard:{hum:1,h:2.1,th:1.4,sk:'#5a7a3a',top:'#5a7a3a',bot:'#3a5a2a',arm:'#6a8a42',boot:'#2a3a1a',head:'block',eye:'#e0ff80',eg:1,wp:'fist',extra:(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+HR+3,0,8,'#5aa83a',{n:9,m:6}),sph3(-5,HY+HR+1,3,5,'#6ab84a',{n:7,m:5}),sph3(5,HY+HR+2,-2,5.5,'#f0d060',{n:7,m:5}))},
 gboss:{hum:1,h:2.3,th:1.3,sk:'#f0d8b8',top:'#c8a840',bot:'#3a6a3a',arm:'#c8a840',boot:'#4a3a1a',helm:{c:'#d8b850'},eye:'#60ff90',eg:1,wp:'gsword',wc:'#e8f0c0'},
 dscorp:{...MON3.scorpio,hum:1,scorp:1,h:1.1},dmummy:{...MON3.mummy,hum:1,h:1.15},dpriest:{...MON3.sandpriest,hum:1},dboss:{...MON3.pharaoh,hum:1,h:2.2},
 vimp:{...MON3.imp,hum:1,h:.9},vgolem:{...MON3.golem,hum:1,h:1.7,sk:'#3a2a24',top:'#3a2a24',bot:'#2a1e1a',arm:'#4a3028',boot:'#2a1a14',eye:'#ff8020',eg:1},vdrake:{...MON3.drakeling,hum:1,h:1.3},vboss:{...MON3.drake,hum:1,h:2.6},
 spir:{hum:1,h:1.05,sk:'#e8c0a0',top:'#c83030',bot:'#2a2a4a',arm:'#e8c0a0',boot:'#2a1a10',hood:'#a02020',eye:'#2a1a10',wp:'gsword',wc:'#c8c8d0'},
 sgun:{hum:1,h:1.05,sk:'#e0b898',top:'#3a5a8a',bot:'#2a2a3a',arm:'#e0b898',boot:'#2a1a10',hood:'#2a3a6a',eye:'#2a1a10',wp:'bow',bowc:'#5a3a1a'},
 switch:{...MON3.seawitch,hum:1},
 fgiant:{hum:1,h:2.4,th:1.5,sk:'#b8c8d8',top:'#5a6a7a',bot:'#3a4a5a',arm:'#b8c8d8',boot:'#2a3440',hair:{s:2,c:'#f0f4f8'},eye:'#60c0ff',eg:1,wp:'club',belly:'#c8d8e8'},
 mtroll:{hum:1,th:1.45,head:'gob',boot:'#2a3a48',wp:'club',h:2.2,sk:'#7a8a6a',arm:'#7a8a6a',earc:'#7a8a6a',top:'#4a4a3a',bot:'#3a3a2a',belly:'#9aa888',eye:'#ffd060'},
 iwraith:{hum:1,h:1.5,robe:'#a8d0f0',trim:'#e8f8ff',top:'#c0e0f8',arm:'#c0e0f8',sk:'#e8f4ff',hood:'#88b0d8',eye:'#80f0ff',eg:1,wp:'staff',orb:'#e0f8ff',wc:'#c8e8ff'},
 fwyrm:{...MON3.drake,hum:1,h:2.9,sk:'#8ac0e0',top:'#2a5a8a',bot:'#1e4a72',arm:'#8ac0e0',boot:'#0e2236',horn:'#e8f4ff',eye:'#a0f8ff',bowc:'#c0f0ff',extra:(k,L,T0,T1)=>[].concat(wing3('#2a5a8a',T1+1,18,.3),tail3('#8ac0e0',L,15))},sboss:{hum:1,h:2.1,th:1.35,sk:'#e8c0a0',top:'#2a1a1a',bot:'#1a1a2a',arm:'#2a1a1a',boot:'#1a1008',helm:{c:'#1a1a1a'},eye:'#2a1a10',wp:'gsword',wc:'#e8e8f0'}};
/* the new world's region monsters (it2, 2026-12-14, 2b) */
Object.assign(CAVE3,{
 wband:{hum:1,h:1.02,sk:'#e8c0a0',top:'#6a4a2a',bot:'#3a3020',arm:'#e8c0a0',boot:'#2a1a10',hood:'#3a2a1a',eye:'#2a1a10',wp:'sword',wc:'#b8bcc4'},
 wbarch:{hum:1,h:1,sk:'#e0b898',top:'#4a5a2a',bot:'#3a3020',arm:'#e0b898',boot:'#2a1a10',hood:'#2a3a1a',eye:'#2a1a10',wp:'bow',bowc:'#5a3a1a'},
 wscare:{...MON3.zombie,hum:1,h:1.15,sk:'#d8c070',top:'#8a3a2a',bot:'#5a4a2a',arm:'#d8c070',boot:'#4a3a1a',eye:'#ff9a20',eg:1,hair:{s:2,c:'#e8d080'}},
 wbull:{...ANI3.boar,h:1.9,c:'#3a2a20',hd:ahd('#3a2a20',{hy:4,ears:2.2,ml:5,mw:1.9,sn:'#8a6a5a',x:(y,z)=>[-1,1].map(d=>grp3({x:d*2.4,y:y+2,z:z+1,rz:-d*1.1},lat3(0,0,0,.6,.2,4.4,5,'#e8e0c8'))).flat()})},
 wboss:{hum:1,h:1.6,th:1.3,sk:'#e8c0a0',top:'#7a1a14',bot:'#2a2018',arm:'#e8c0a0',boot:'#1a1410',helm:{c:'#8a8a92'},eye:'#2a1a10',wp:'gsword',wc:'#c8ccd4',cape:'#5a1010'},
 scrab:{...MON3.scorpio,hum:1,scorp:1,h:1,c:'#c84a2a'},
 smer:{...MON3.merfolk,hum:1,h:1.05,sk:'#2a6aa8',top:'#1a4a8a',bot:'#1a3a6a',earc:'#6aa8e8',nose:'#2a5a9a'},
 ssiren:{...MON3.seawitch,hum:1,robe:'#2a4aa8',top:'#2a4aa8',arm:'#2a4aa8',hair:{s:3,c:'#6ac8f0'},orb:'#a0e8ff',wc:'#a0e8ff'},
 sqboss:{...MON3.seawitch,hum:1,h:1.9,robe:'#1a3a8a',trim:'#e8f0ff',top:'#1a3a8a',arm:'#1a3a8a',hair:{s:3,c:'#e8f0ff'},orb:'#60c0ff',wc:'#c8e0ff',crown:1},
 tknight:{...MON3.bonearcher,hum:1,wp:'gsword',wc:'#6a8a84',helm:{c:'#3a5a5a'},eye:'#60ffd0',eg:1},
 tarch:{...MON3.bonearcher,hum:1,eye:'#60ffd0',eg:1},
 tgolem:{...MON3.golem,hum:1,h:1.6,sk:'#e8806a',top:'#e8806a',bot:'#c8604a',arm:'#f09a80',boot:'#a84a3a',eye:'#60f0ff',eg:1},
 tboss:{hum:1,h:2.2,th:1.3,sk:'#8ab0a0',top:'#1a2a4a',bot:'#1a2a3a',arm:'#8ab0a0',boot:'#0a1018',helm:{c:'#c8a040'},eye:'#60ffd0',eg:1,wp:'gsword',wc:'#a8c8c0',cape:'#2a4a5a'},
 elizard:{...MON3.drakeling,hum:1,sk:'#3a9a4a',top:'#2a6a2a',bot:'#1a4a1a',arm:'#3a9a4a',boot:'#1a3a1a',eye:'#ffe040'},
 estalk:{...ANI3.lion,c:'#2a3a2a',lc:'#1a2a1a',hd:ahd('#2a3a2a',{ml:4.6,mw:1.7,sn:'#4a5a3a'})},
 eshaman:{...MON3.drakeling,hum:1,sk:'#4aaa5a',top:'#6a3a8a',bot:'#4a2a6a',arm:'#4aaa5a',boot:'#2a1a3a',eye:'#ffe040',wp:'staff',orb:'#60ff80',wc:'#5a3a1a'},
 emboss:{...MON3.serpent,hum:1,serp:1,h:2.6,c:'#1a8a3a',fin:'#a0f060'},
 cwolf:{...ANI3.wolf,c:'#3a3432',lc:'#2a2422',hd:ahd('#3a3432',{ears:3.2,ew:1.2,ml:6.6,mw:1.3,sn:'#ff6a2a'})},
 ctree:{...CAVE3.ent,h:2.2,sk:'#2a2220',top:'#2a2220',bot:'#1a1412',arm:'#3a2e2a',boot:'#120c0a',eye:'#ff7020',
  extra:(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+HR+3,0,7,'#3a2a24',{n:9,m:6}),sph3(-5,HY+HR+1,3,3,'#ff6a20',{e:1,n:6,m:4}),sph3(5,HY+HR+2,-2,3,'#ffa030',{e:1,n:6,m:4}))},
 cimp:{...MON3.imp,hum:1,h:.85,sk:'#ff9a3a',top:'#ff9a3a',arm:'#ff9a3a',eye:'#fff0a0'},
 cboss:{...CAVE3.ent,h:2.9,th:1.5,sk:'#241c1a',top:'#241c1a',bot:'#18120f',arm:'#30261f',boot:'#0e0a08',eye:'#ffb020',
  extra:(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+HR+4,0,9,'#2e221e',{n:9,m:6}),sph3(-6,HY+HR+2,4,4,'#ff5a10',{e:1,n:7,m:5}),sph3(6,HY+HR+3,-3,4,'#ff9a20',{e:1,n:7,m:5}),sph3(0,HY+HR+10,1,3,'#ffd040',{e:1,n:6,m:4}))},
 aharpy:{hum:1,h:1,sk:'#c8b8a0',top:'#5a4a5a',bot:'#4a3a4a',arm:'#6a5a6a',boot:'#3a2a1a',fem:1,hair:{s:3,c:'#3a2a3a'},eye:'#ffd040',eg:1,wp:'fist',cape:'#6a5a6a'},
 agarg:{...MON3.golem,hum:1,h:1.7,sk:'#5a5a60',top:'#5a5a60',bot:'#48484e',arm:'#5a5a60',boot:'#3a3a40',eye:'#ff4040',eg:1,cape:'#3a3a40'},
 ashade:{...MON3.shade,hum:1,robe:'#4a4440',top:'#4a4440',arm:'#4a4440',hood:'#2a2624',eye:'#ff8a3a'},
 aboss:{...MON3.golem,hum:1,h:2.5,th:1.6,sk:'#4a4a52',top:'#4a4a52',bot:'#3a3a40',arm:'#4a4a52',boot:'#2a2a30',eye:'#ff2020',eg:1,cape:'#2a2a30',crown:1},
 stimp:{...MON3.stormimp,hum:1,h:.8},
 stgiant:{hum:1,h:2.4,th:1.5,sk:'#7ab0b0',top:'#2a4a5a',bot:'#1a3a4a',arm:'#7ab0b0',boot:'#1a2a30',hair:{s:2,c:'#2a5a5a'},eye:'#ffffff',eg:1,wp:'club',belly:'#9ac8c8'},
 stcall:{...MON3.thunderer,hum:1},
 stboss:{...MON3.thunderer,hum:1,h:2.3,crown:1},
 gwolf:{...ANI3.wolf,c:'#e8f0f8',lc:'#c8d8e8',hd:ahd('#e8f0f8',{ears:3.2,ew:1.2,ml:6.6,mw:1.3,sn:'#8ab0d8'})},
 gharpy:{hum:1,h:1,sk:'#e0ecf4',top:'#a8c8e0',bot:'#88a8c8',arm:'#c8dcec',boot:'#5a7a9a',fem:1,hair:{s:3,c:'#f0f8ff'},eye:'#60e0ff',eg:1,wp:'fist',cape:'#c8dcec'},
 gwalrus:{...ANI3.boar,h:2.3,c:'#8a7a68',leg:4},
 gwboss:{...CAVE3.fwyrm,sk:'#e8f0f8',top:'#7a9ab8',bot:'#5a7a9a',arm:'#e8f0f8',eye:'#ffffff'}});
const bat3=po=>{const w=Math.sin((po.w||0)*2)*.6;return [].concat(sph3(0,14,0,3,'#4a3a4a',{n:8,m:5}),sph3(0,17,1.6,2,'#4a3a4a',{n:7,m:4}),[-1,1].map(d=>grp3({x:d*2,y:15,rz:d*w},ext3([0,0,d*10,3,d*12,-1,d*8,-2,d*5,0,d*3,-2],-.3,.3,'#3a2a3a'))).flat(),sph3(-.8,17.6,3.4,.5,'#ff4040',{e:1,n:4,m:3}),sph3(.8,17.6,3.4,.5,'#ff4040',{e:1,n:4,m:3}))};
function drawAnimal3(a){if(ANI[a.t].rb===20&&rbHid(a))return;const d=ANI[a.t],x=a.x,y=a.y+d.r*.6,S=ANI3[a.t]||CAVE3[a.t],K='an'+a.z+':'+a.id,now=performance.now()/1000;
 let tr=TR3[K];if(!tr||Math.abs(tr.x-a.x)+Math.abs(tr.y-a.y)>60)tr=TR3[K]={x:a.x,y:a.y,a:(a.f||1)>0?0:Math.PI,m:0};const dx=a.x-tr.x,dy=a.y-tr.y,mv=Math.abs(dx)+Math.abs(dy)>.15;if(mv){tr.a=Math.atan2(dy,dx);tr.m=now}if(d.rb===18){const z=rbFind(16,a.id);if(z)tr.a=Math.atan2(z.v,z.u)}tr.x=a.x;tr.y=a.y;
 /* human-shaped: they face who they fight, and use their weapon's own move */
 const tp=S.hum&&a.tg>=0?PL[a.tg]:null,wf=S.hum?wpFig(S,wpM(K,monSince(tr,a.cd||0),a.cd||0,!!tp&&tp.zn===a.z&&Math.hypot(tp.x-a.x,tp.y-a.y)<(d.rng||d.r+16)+14),now-tr.m<.15?Math.floor(now*12+a.id)%8:8):null;if(wf&&tp)tr.a=Math.atan2(tp.y-a.y,tp.x-a.x);
 const fr=S.bat?Math.floor(now*14+a.id)%8:now-tr.m<.15?Math.floor(now*12+a.id)%8:8;U3(x,y);sh3(x,y,d.r*.9);m3('ani:'+(d.lk||a.t)+(wf?wf.k:''),wf?po=>hum3(wf.S,po):S.bat?bat3:S.spider?po=>spd3(S,po):S.serp?po=>srp3(S,po):S.scorp?po=>scp3(S,po):S.hum?po=>hum3(S,po):po=>qd3(S,po),x,y,yaw3(Math.cos(tr.a),Math.sin(tr.a)),wf?8:fr,a.flash>0);
 const top=y-(S.bat?24:S.hum?S.h*32:S.h*(S.leg+(S.up&&mpt(S.gp,'head')?S.up:S===ANI3.deer?11:9)))*ZM-8;U1(x,y);
 if(a.burn>0){ctx.fillStyle=a.bk?'rgba(200,20,20,.9)':'rgba(255,130,30,.85)';for(let k=0;k<3;k++)ctx.fillRect(x-7+k*6,y-d.r*.8-Math.random()*8,3,4)} /* burning or bleeding, as in a dungeon */
 if(d.lk)return UIQ.push(()=>rlName(a,d,x,top-y)); /* the Forgotten Realm: over the grey, so you can read it */
 if(a.hp<aMax(a)){ctx.fillStyle='#c00';ctx.fillRect(x-d.r,top+4,d.r*2,3);ctx.fillStyle='#0c0';ctx.fillRect(x-d.r,top+4,d.r*2*Math.max(0,a.hp)/aMax(a),3)}
 const nm=aDk(a)>1.15?d.n+' (deep)':d.n; /* tougher, further into a cave */tx(nm,x+1,top+1,'rgba(0,0,0,.8)',9,'center');tx(nm,x,top,d.b==='agg'?'#ff8a7a':d.b==='semi'?'#ffb070':d.b==='def'?'#ffe080':'#e8f0e0',9,'center')}
