/* ================= pharmacology (it2, 2026-12-13) =================
   A brewing skill. Nothing is known at the start: you find recipes by mixing. Every brew is hands-on (it2: "3b"): light the fire with a
   log (each wood has its own heat), add a herb and its partner at the right heat and the right moment of the boil (step 1: that's
   already a potion you can bottle), then up to 1 more step for basic potions or 3 more for complex ones to make it stronger or longer.
   Stirring makes a smooth potion (weaker, lasts longer); leave it lumpy for a strong, short one. One brew fills up to 8 vials.
   The distiller splits a two-effect potion into two stronger single ones (losing some doses) or concentrates a single one; the
   fermenting barrel finishes the mead-like potions in real time, even while you're away. Where you brew changes it (PHA), and so
   will the weather once the game has weather (PHWX: rain, snow, drought, storms, earthquakes; WEATHER stays 'clear' for now).
   Stations: Veylin's workshop by his tree house east of the elven town, your house's crafting room (Barnaby sells them), and the
   travelling cauldron at any fire. One potion of each kind at a time (combat, skilling, travel, elixir); it2: 1a 2a 3b 4a 5a 6a 7a 8a 9a 10.
   Item ids: O:<recipe>:<potency %>:<seconds>:<m> (m: 0 as brewed, 1/2 one effect distilled out, 3 concentrated, 9 not fermented yet),
   stacked like other items ('...:<count>'). O:kit:0:0:0 is the travelling cauldron. G.ph = {j: journal, bf: active potions, bar: casks, hk: heats you know} */
const PHHN=['Cold','Warm','Hot','Very hot','Scalding'];                 /* heat bands; ingredients want 1-4 */
const PHWOOD=[1,2,1,2,3,4,3,4,2,1,3];                                   /* each log's heat (LOGS order): it2 "different wood, different heat" */
const PHHERB=[1,2,2,1,4,3,2,1];                                         /* each herb's heat (HERBS order) */
const PHFLAME=[null,null,null,null,null,['#a0b0ff','#6a7ae8','#e0e8ff'],null,['#c890ff','#7a4ab0','#f0e0ff'],['#ffe080','#e8a830','#fff8d0'],null,['#bfe8ff','#7ab0e0','#ffffff']]; /* magic, elder, elven yew and snow pine burn in their own colours */
/* what each effect is: name, kind (c combat, s skilling, v travel, x elixir), family (for places and weather), and its size by tier 1-4 */
const PHFX={dm_melee:['Melee damage','c','melee','dm'],dm_ranged:['Ranged damage','c','ranged','dm'],dm_magic:['Magic damage','c','magic','dm'],dm_all:['Damage (all styles)','c','fury','dm'],
 as_melee:['Melee attack speed','c','melee','as'],as_ranged:['Ranged attack speed','c','ranged','as'],as_magic:['Magic attack speed','c','magic','as'],as_all:['Attack speed (all styles)','c','fury','as'],
 tk:['Less damage taken','c','guard','tk'],rg:['Healing','c','heal','rg'],hp:['Max HP','c','heal','hp'],mv:['Movement speed','v','move','mv'],
 lv_wc:['Woodcutting','s','wc','lv'],lv_fish:['Fishing','s','fish','lv'],lv_mine:['Mining','s','mine','lv'],lv_smith:['Smithing','s','smith','lv'],lv_craft:['Crafting','s','craft','lv'],lv_hunt:['Hunter','s','hunt','lv'],
 lv_all:['Every gathering skill','x','skill','lv'],xp:['XP (every skill)','x','xp','xp']};
const PHV={dm:[0,.06,.09,.12,.15],as:[0,.06,.09,.12,.15],mv:[0,.08,.11,.14,.17],tk:[0,.05,.08,.11,.14],rg:[0,.3,.5,.8,1.1],hp:[0,.05,.08,.11,.14],lv:[0,1,2,3,5],xp:[0,.05,.08,.1,.12]};
const PHCAP={dm:.2,as:.2,mv:.25,tk:.2,rg:1.6,hp:.2,lv:8,xp:.15}; /* it2 "8a": up to +20%, skills up to +8 */
/* the recipes (it2: names and looks match their ingredients and what they do). h herb, r partner, lv Pharmacology level, t tier,
   fx effects, c colour, b bottle (0 round flask, 1 tall vial, 2 square bottle, 3 long-necked flask, 4 stone jug), d what floats in it,
   f fermented (finished in a barrel), x an elixir (a rare kind of its own) */
const PHR=[
 {k:'hare',n:'Harefoot Tonic',h:0,r:'h:rabbit:0',lv:1,t:1,fx:['mv'],c:'#9ad8f0',b:1,d:'mote'},
 {k:'foxb',n:'Foxbite Brew',h:1,r:'h:fox:1',lv:3,t:1,fx:['dm_melee'],c:'#d0602a',b:0,d:'leaf'},
 {k:'sunsi',n:'Sunsight Draught',h:2,r:'F:vine',lv:5,t:1,fx:['dm_ranged'],c:'#f0c828',b:3,d:'spark'},
 {k:'runel',n:'Runeleaf Draught',h:0,r:'A:air',lv:7,t:1,fx:['dm_magic'],c:'#7a9aff',b:0,d:'swirl'},
 {k:'frsk',n:'Frostskin Draught',h:3,r:'h:deer:1',lv:10,t:1,fx:['tk'],c:'#9ae8f0',b:2,d:'frost'},
 {k:'brook',n:'Brookmend Tonic',h:1,r:'q:trout',lv:12,t:1,fx:['rg'],c:'#6ac890',b:1,d:'bubble'},
 {k:'thorn',n:'Thornflurry Tonic',h:1,r:'h:bat:1',lv:15,t:2,fx:['as_melee'],c:'#b04a8a',b:1,d:'leaf'},
 {k:'qdraw',n:'Quickdraw Tonic',h:2,r:'h:bat:1',lv:18,t:2,fx:['as_ranged'],c:'#e8a83a',b:1,d:'spark'},
 {k:'qcast',n:'Quickcast Tonic',h:0,r:'h:bat:1',lv:21,t:2,fx:['as_magic'],c:'#8a6aff',b:1,d:'swirl'},
 {k:'woods',n:"Woodsman's Tonic",h:1,r:'F:entl',lv:20,t:2,fx:['lv_wc'],c:'#7aa83a',b:4,d:'leaf'},
 {k:'angl',n:"Angler's Brew",h:0,r:'q:salmon',lv:22,t:2,fx:['lv_fish'],c:'#4ab0d0',b:4,d:'bubble'},
 {k:'prosp',n:"Prospector's Draught",h:3,r:'G:sapphire',lv:25,t:2,fx:['lv_mine'],c:'#6a8ae8',b:4,d:'frost'},
 {k:'forge',n:'Forgefire Tonic',h:4,r:'n:coal',lv:28,t:2,fx:['lv_smith'],c:'#e8602a',b:4,d:'ember'},
 {k:'boarf',n:'Boarblood Fury',h:4,r:'h:boar:0',lv:30,t:2,fx:['dm_all'],c:'#c02a2a',b:0,d:'ember'},
 {k:'artis',n:"Artisan's Clarity",h:2,r:'F:glass',lv:32,t:2,fx:['lv_craft'],c:'#e8d8ff',b:3,d:'spark'},
 {k:'track',n:"Tracker's Draught",h:2,r:'h:wolf:1',lv:35,t:2,fx:['lv_hunt'],c:'#c08a4a',b:4,d:'leaf'},
 {k:'heart',n:'Heartswell Brew',h:6,r:'F:oheart',lv:38,t:3,fx:['hp'],c:'#e0305a',b:0,d:'bubble'},
 {k:'marsh',n:'Marshmend Tonic',h:6,r:'q:salmon',lv:40,t:3,fx:['rg'],c:'#7a9a3a',b:2,d:'bubble'},
 {k:'windr',n:'Windrunner Draught',h:2,r:'F:esilk',lv:42,t:3,fx:['dm_ranged','mv'],c:'#c8f0a0',b:3,d:'mote'},
 {k:'barks',n:'Barkskin Brew',h:1,r:'F:ebark',lv:45,t:3,fx:['dm_melee','tk'],c:'#8a6a4a',b:2,d:'leaf'},
 {k:'wisp',n:'Wispstep Draught',h:0,r:'F:mdust',lv:48,t:3,fx:['dm_magic','mv'],c:'#d0d8ff',b:3,d:'star'},
 {k:'frwd',n:'Frostward Draught',h:3,r:'F:fcrys',lv:50,t:3,fx:['tk'],c:'#bfeaff',b:2,d:'frost'},
 {k:'mead',n:'Boarblood Mead',h:7,r:'h:boar:0',lv:52,t:3,fx:['dm_melee','hp'],c:'#c8902a',b:4,d:'bubble',f:1},
 {k:'elwd',n:"Elderwood Tonic",h:1,r:'l:7',lv:54,t:3,fx:['lv_wc'],c:'#5a4a6a',b:4,d:'leaf'},
 {k:'moons',n:'Moonshine',h:7,r:'q:moonfish',lv:55,t:3,fx:['dm_magic','as_magic'],c:'#e8ecff',b:4,d:'star',f:1},
 {k:'deepv',n:'Deepvein Draught',h:3,r:'F:scarab',lv:56,t:3,fx:['lv_mine'],c:'#e8c040',b:4,d:'spark'},
 {k:'lionh',n:'Lionheart Ale',h:7,r:'h:lion:0',lv:58,t:3,fx:['dm_ranged','as_ranged'],c:'#d8a040',b:4,d:'bubble',f:1},
 {k:'emhrt',n:'Emberheart Elixir',h:4,r:'F:ecore',lv:60,t:4,fx:['dm_all'],c:'#ff6a20',b:0,d:'ember'},
 {k:'cryst',n:'Crystal Clarity',h:2,r:'F:crysh',lv:62,t:3,fx:['lv_craft'],c:'#c8f8ff',b:3,d:'star'},
 {k:'obfor',n:'Obsidian Forgefire',h:4,r:'F:obsid',lv:64,t:3,fx:['lv_smith'],c:'#4a2a3a',b:4,d:'ember'},
 {k:'ages',n:'Elixir of Ages',h:5,r:'F:relic',lv:65,t:3,fx:['xp'],c:'#f8f0c0',b:3,d:'star',x:1},
 {k:'trail',n:"Trailblazer's Draught",h:2,r:'h:lion:1',lv:66,t:3,fx:['lv_hunt'],c:'#d8a860',b:4,d:'leaf'},
 {k:'frfng',n:'Frostfang Frenzy',h:4,r:'F:ffang',lv:70,t:4,fx:['as_all'],c:'#a8e8ff',b:1,d:'frost'},
 {k:'phnx',n:'Phoenix Elixir',h:5,r:'F:fopal',lv:75,t:4,fx:['dm_all','rg'],c:'#ffa040',b:3,d:'ember',x:1},
 {k:'moonel',n:'Elixir of the Moon',h:5,r:'F:mstone',lv:80,t:3,fx:['lv_all'],c:'#dcdcff',b:3,d:'star',x:1}];
const PHK={};PHR.forEach(r=>PHK[r.k]=r);
/* what's in the game but fits nothing yet (it2: "show me where the gaps are"): no ingredient for Cooking, Prayer, Summoning or Bounty potions */
const PHGAP=[['Cooking','no spice, salt or honey in the game'],['Prayer','nothing holy to brew with (bones already train Prayer)'],['Summoning','no spirit ingredient'],['Bounty','nothing fits'],['Starbloom','no patch anywhere: only a rare drop from tough monsters']];
/* later steps: what each ingredient does when added after step 1 (pot +strength, dur +length), and the heat it wants */
const PHENH={'E:0':{d:.12,h:1,n:'calms it: a little longer'},'E:1':{p:.08,d:.08,h:2,n:'toughens it: a bit stronger and longer'},'E:2':{p:.1,h:2,n:'brightens it: a bit stronger'},'E:3':{d:.25,p:-.08,h:1,n:'cools and steadies it: longer, a touch weaker'},
 'E:4':{p:.15,d:-.2,h:4,n:'burns hot in it: stronger, shorter'},'E:5':{p:.35,h:3,n:'fills it with starlight: much stronger'},'E:6':{d:.2,h:2,n:'thickens it: longer'},'E:7':{d:.1,h:1,n:'mellows it: a little longer'},'F:mmoss':{d:.45,h:1,n:'thickens it a lot: much longer'}};
const PHIC={'h:rabbit:0':'#d89a8a','h:fox:1':'#d0702a','F:vine':'#5a8a2a','A:air':'#e8f0f8','h:deer:1':'#9a6a3a','q:trout':'#8aa868','h:bat:1':'#4a3a4a','F:entl':'#6a5030','q:salmon':'#c88a70',
 'G:sapphire':'#3a6ae8','n:coal':'#262626','h:boar:0':'#c06a6a','F:glass':'#e8f0ff','h:wolf:1':'#8a8a90','F:oheart':'#a01a2a','F:esilk':'#f0f8e8','F:ebark':'#5a4a3a','F:mdust':'#d8e0ff',
 'F:fcrys':'#bfeaff','l:7':'#5a4a6a','q:moonfish':'#d0d8ff','F:scarab':'#f0c828','h:lion:0':'#c87a5a','F:ecore':'#ff6a20','F:crysh':'#c8f8ff','F:obsid':'#2a1a2a','F:relic':'#b8a070','h:lion:1':'#d0a050',
 'F:ffang':'#d8f0ff','F:fopal':'#ff7a3a','F:mstone':'#c8d8ff','F:mmoss':'#5a7a3a'};
const PHING=(()=>{const s=new Set();HERBS.forEach((h,i)=>s.add('E:'+i));PHR.forEach(r=>s.add(r.r));s.add('F:mmoss');return [...s]})();
/* where you brew (it2: "being in the elven area gives magic buff to potions and so on"): zone -> family -> strength */
const PHA={[ELZ]:{magic:1.15,n:'Elven Grove: magic potions +15%'},28:{magic:1.15,n:'Elven Grove: magic potions +15%'},24:{wc:1.15,heal:1.1,n:'Elder Woods: woodcutting +15%, healing +10%'},25:{guard:1.15,n:'Icewind: guard potions +15%'},
 26:{magic:1.1,fish:1.15,n:'Moonshadow Lake: magic +10%, fishing +15%'},27:{heal:1.15,ferm:.6,n:'The Mire: healing +15%, ferments faster'},23:{xp:1.15,n:'Ancient Ruins: elixirs of ages +15%'},
 29:{ranged:1.15,n:'Blazing Desert: ranged potions +15%'},30:{fury:1.15,smith:1.15,n:'Ember Volcano: fury and smithing +15%'},31:{move:1.15,fish:1.1,n:'Seafarer Isle: speed +15%, fishing +10%'},
 32:{guard:1.15,n:'Frostpeak: guard potions +15%'},33:{melee:1.15,n:'Dawnwatch Keep: melee potions +15%'},18:{hunt:1.1,n:'Dark Oak Forest: hunter +10%'}};
/* weather (it2: "6a, but add effects for rain, snow, droughts, lightning, earthquakes"): ready for when the game has weather */
const PHWX={clear:{n:'Clear'},rain:{n:'Rain',heal:1.1,stir:1.5,d:'stirring is easier, healing +10%'},snow:{n:'Snow',guard:1.1,fire:-.35,d:'the fire runs cooler, guard +10%'},
 drought:{n:'Drought',fury:1.1,fire:.35,d:'the fire runs hotter, fury +10%'},storm:{n:'Lightning',move:1.15,as:1.15,zap:1,d:'heat jumps now and then, speed +15%'},quake:{n:'Earthquake',mine:1.15,shake:.06,d:'the ground stirs it for you, mining +15%'}};
let WEATHER='clear';const phWeather=()=>(G&&G.dev&&G.dev.wx)||WEATHER||'clear';
Object.assign(SFX,{plop:()=>{tone(320,140,.12,'sine',.16);noise(.06,700,.05,.04)},bubble:()=>{tone(220+Math.random()*120,520,.06,'sine',.05)},
 fizz:()=>{noise(.5,2400,.12,0,.5);tone(300,90,.4,'sawtooth',.04)},brew:()=>{[660,880,1320].forEach((f,i)=>tone(f,f*1.01,.18,'triangle',.12,i*.09))},pour:()=>{noise(.35,1400,.08,0,1.5);tone(900,500,.3,'sine',.04)},
 drink:()=>{for(let i=0;i<3;i++)tone(300,180,.08,'sine',.12,i*.12)}});
/* ---- the potions you carry ---- */
const phRec=id=>PHK[ip(id)[1]],phIsPot=id=>!!id&&id[0]==='O'&&!!phRec(id);
const phM=id=>+ip(id)[4]||0,phP=id=>+ip(id)[2]||100,phD=id=>+ip(id)[3]||300;
const phMk=(k,p,d,m)=>'O:'+k+':'+Math.round(cl(p,30,300))+':'+Math.round(cl(d,60,1200))+':'+(m|0);
const phFxOf=id=>{const r=phRec(id),m=phM(id);return m===1?[r.fx[0]]:m===2?[r.fx[1]]:r.fx};
/* an effect's size in a potion: [effect, value] */
function phVals(id){const r=phRec(id);if(!r)return [];const m=phM(id),p=phP(id)/100,two=r.fx.length>1;
 return phFxOf(id).map(f=>{const g=PHFX[f][3];let v=PHV[g][r.t]*p*(two&&(m===0||m===9)?.8:1); /* it2: "combo potions less effective" */
  if(g==='lv')v=Math.max(1,Math.round(v));return [f,Math.min(PHCAP[g],v)]})}
const phKinds=id=>{const r=phRec(id);if(r&&r.x)return ['x'];return [...new Set(phFxOf(id).map(f=>PHFX[f][1]))]};
const PHKN={c:'combat',s:'skilling',v:'travel',x:'elixir'};
const phVal=(f,v)=>{const g=PHFX[f][3];return g==='lv'?'+'+v+' level'+(v>1?'s':''):g==='rg'?'+'+(Math.round(v*10)/10)+' HP a second':g==='tk'?Math.round(v*100)+'% less damage taken':'+'+Math.round(v*100)+'%'};
function phName(id){if(id.startsWith('O:kit'))return 'Travelling cauldron';const r=phRec(id);if(!r)return 'Potion';const m=phM(id);
 return m===9?'Unfermented '+r.n.toLowerCase():m===3?'Concentrated '+r.n.toLowerCase():m===1||m===2?r.n+' (pure '+PHFX[r.fx[m-1]][0].toLowerCase()+')':r.n}
function phTip(id){if(id.startsWith('O:kit'))return ['Travelling cauldron','Use it at any fire to brew potions there','Where you brew changes the potion','From Veylin, the elven apothecary'];
 const r=phRec(id);if(!r)return null;const m=phM(id),L=[phName(id)];
 if(m===9)return L.concat(['Not ready: put it in a fermenting barrel','('+r.fx.map(f=>PHFX[f][0]).join(' + ')+', once it has fermented)']);
 phVals(id).forEach(([f,v])=>L.push(PHFX[f][0]+': '+phVal(f,v)));
 L.push('Lasts '+fmtT(phD(id))+'  ·  strength '+phP(id)+'%');L.push(r.x?'An elixir: one at a time, beside your other potions':'Kind: '+phKinds(id).map(k=>PHKN[k]).join(' + ')+' (one of each kind at a time)');
 L.push('Click to drink');return L}
const fmtT=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
/* the bottle (it2: "semblance to their ingredients and the buff they give"): its shape, its colour and what floats in it */
function phIcon(id,x,y,s){const u=s/36;if(id.startsWith('O:kit')){phKitIcon(x,y,s);return}const r=phRec(id);if(!r){return}const m=phM(id),c=m===9?shade(r.c,-35):m===3?shade(r.c,-15):r.c,t=performance.now()/1000;
 ctx.save();ctx.translate(x,y);ctx.scale(u,u);const glass='rgba(220,240,255,.35)',dk=shade(c,-45);
 const shape=()=>{ctx.beginPath();if(r.b===0){ctx.moveTo(15,5);ctx.lineTo(21,5);ctx.lineTo(21,12);ctx.arc(18,23,11,-1.25,4.39);ctx.closePath()}
  else if(r.b===1){ctx.moveTo(14,3);ctx.lineTo(22,3);ctx.lineTo(22,30);ctx.quadraticCurveTo(22,34,18,34);ctx.quadraticCurveTo(14,34,14,30);ctx.closePath()}
  else if(r.b===2){ctx.moveTo(15,4);ctx.lineTo(21,4);ctx.lineTo(21,9);ctx.lineTo(28,12);ctx.lineTo(28,33);ctx.lineTo(8,33);ctx.lineTo(8,12);ctx.lineTo(15,9);ctx.closePath()}
  else if(r.b===3){ctx.moveTo(16,2);ctx.lineTo(20,2);ctx.lineTo(20,16);ctx.lineTo(29,31);ctx.quadraticCurveTo(30,34,26,34);ctx.lineTo(10,34);ctx.quadraticCurveTo(6,34,7,31);ctx.lineTo(16,16);ctx.closePath()}
  else{ctx.moveTo(14,5);ctx.lineTo(22,5);ctx.lineTo(22,9);ctx.quadraticCurveTo(30,11,30,20);ctx.lineTo(29,31);ctx.quadraticCurveTo(28,34,24,34);ctx.lineTo(12,34);ctx.quadraticCurveTo(8,34,7,31);ctx.lineTo(6,20);ctx.quadraticCurveTo(6,11,14,9);ctx.closePath()}};
 const lvl=r.b===3?17:r.b===1?10:14; /* the liquid's top */
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(18,34.5,10,2,0,0,7);ctx.fill();
 shape();ctx.fillStyle=r.b===4?'#8a7a6a':glass;ctx.fill();
 ctx.save();shape();ctx.clip();if(r.b===4){ctx.fillStyle='#a89480';ctx.fillRect(0,0,36,36);ctx.fillStyle='#7a6a5a';ctx.fillRect(0,22,36,3);ctx.fillStyle=c;ctx.fillRect(9,13,18,8); /* the jug's label shows its colour */
  ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(11,15,14,1.5)}
 else{const g=ctx.createLinearGradient(0,lvl,0,35);g.addColorStop(0,c);g.addColorStop(1,dk);ctx.fillStyle=g;ctx.fillRect(0,lvl,36,24);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(0,lvl,36,1.4);
  ctx.globalAlpha=.9;const D=r.d;for(let i=0;i<4;i++){const px=11+((i*7.3)%14),py=lvl+4+((i*5.1+t*(D==='bubble'?6:1.5))%(33-lvl-5));
   if(D==='bubble'||D==='mote'){ctx.fillStyle=D==='bubble'?'rgba(255,255,255,.6)':'#ffffff';ctx.beginPath();ctx.arc(px,35-(py-lvl),D==='bubble'?1.3:.9,0,7);ctx.fill()}
   else if(D==='spark'||D==='star'){ctx.fillStyle=D==='star'?'#ffffff':'#fff6b0';ctx.fillRect(px-.4,py-1.6,.8,3.2);ctx.fillRect(px-1.6,py-.4,3.2,.8)}
   else if(D==='ember'){ctx.fillStyle=i%2?'#ffd040':'#ff3a10';ctx.fillRect(px-.8,py-.8,1.6,1.6)}
   else if(D==='frost'){ctx.strokeStyle='#ffffff';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(px-1.6,py);ctx.lineTo(px+1.6,py);ctx.moveTo(px,py-1.6);ctx.lineTo(px,py+1.6);ctx.stroke()}
   else if(D==='leaf'){ctx.fillStyle=i%2?'#5aa040':'#8ac850';ctx.beginPath();ctx.ellipse(px,py,1.8,.9,i,0,7);ctx.fill()}
   else if(D==='swirl'){ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(18,lvl+9,3+i*1.6,t*2+i,t*2+i+2);ctx.stroke()}}ctx.globalAlpha=1}
 ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(10,lvl-2,2,14);ctx.restore();
 shape();ctx.strokeStyle='rgba(20,20,30,.8)';ctx.lineWidth=1.4;ctx.stroke();
 ctx.fillStyle='#8a6038';ctx.fillRect(r.b===3?15.5:14.5,r.b===3?0:r.b===1?0:2,r.b===3?5:7,4);ctx.fillStyle='#b08050';ctx.fillRect(r.b===3?15.5:14.5,r.b===3?0:r.b===1?0:2,r.b===3?5:7,1.2); /* the cork */
 if(r.x){ctx.fillStyle='#e8c040';ctx.fillRect(13,r.b===3?4:6,10,1.6)} /* elixirs: a gold band */
 if(m===1||m===2||m===3){ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(30,4);ctx.lineTo(33,9);ctx.lineTo(27,9);ctx.closePath();ctx.fill();ctx.fillStyle=c;ctx.fillRect(29,6,2,2)} /* distilled: a little drop */
 if(m===9){ctx.fillStyle='#e8dcc0';ctx.font='bold 7px "Courier New",monospace';ctx.textAlign='center';ctx.fillText('...',18,30)}
 ctx.restore()}
function phKitIcon(x,y,s){const u=s/36;ctx.save();ctx.translate(x,y);ctx.scale(u,u);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(18,33,13,3,0,0,7);ctx.fill();
 ctx.fillStyle='#2a2a30';ctx.beginPath();ctx.ellipse(18,21,13,11,0,0,7);ctx.fill();ctx.fillStyle='#3e3e48';ctx.beginPath();ctx.ellipse(15,18,6,5,0,0,7);ctx.fill();
 ctx.fillStyle='#1a1a20';ctx.beginPath();ctx.ellipse(18,11,12,3.6,0,0,7);ctx.fill();ctx.fillStyle='#6ac890';ctx.beginPath();ctx.ellipse(18,11.5,10,2.6,0,0,7);ctx.fill();
 ctx.strokeStyle='#8a6038';ctx.lineWidth=2;ctx.beginPath();ctx.arc(18,10,13,Math.PI*1.08,Math.PI*1.92);ctx.stroke();ctx.fillStyle='#2a2a30';ctx.fillRect(9,29,3,5);ctx.fillRect(24,29,3,5);ctx.restore()}
/* ---- drinking, and the potions working ---- */
function phDrink(i,bs){const id=bs!=null?G.belt.p[bs]&&G.belt.p[bs][0]:G.inv[i]; /* bs: from that slot of the belt */if(!id)return;if(id.startsWith('O:kit')){if(!nearFire())return note('Set it over a fire to brew: any campfire, or one you light from logs.',3);return phOpen('field')}
 const b=sBase(id);if(phM(b)===9)return note('It needs to ferment first: put it in a fermenting barrel.',3);if(state==='dead'||(P&&P.ghost))return;
 const ks=phKinds(b),old=G.ph.bf.filter(q=>q.ks.some(k=>ks.includes(k)));G.ph.bf=G.ph.bf.filter(q=>!old.includes(q));
 G.ph.bf.push({id:b,t:phD(b),T:phD(b),ks});if(bs!=null)beltTake(bs);else takeN(G.inv,i,1);sfx('drink');G.log[b]=1;
 if(P){splat(P.x,P.y-52,phName(b),phRec(b).c);burst(P.x,P.y-30,18,[phRec(b).c,'#ffffff'],70,.8,-40)}
 note('You drink the '+phName(b).toLowerCase()+'.'+(old.length?' It takes the place of your '+old.map(q=>phName(q.id).toLowerCase()).join(' and ')+'.':''),3);fixHp();save()}
var PHVC={};function phEff(f){let t=0;if(!PHREADY||!G||!G.ph)return 0;t=fesV(f);for(const q of G.ph.bf){const L=PHVC[q.id]||(PHVC[q.id]=phVals(q.id));for(const [k,v] of L)if(k===f)t+=v}return t}
function phDm(s){return phEff('dm_'+s)+phEff('dm_all')}
function phAs(s){return phEff('as_'+s)+phEff('as_all')}
const PHLVK=['wc','fish','mine','smith','craft','hunt','cook'];
function bl(k){return (G.lv[k]||1)+(PHREADY&&PHLVK.includes(k)?phEff('lv_'+k)+phEff('lv_all'):0)} /* your level with potions: what you can chop, mine, fish ... */
function phTick(dt){if(!G||!G.ph||state==='title'||state==='make'||state==='lobby')return;let ch=false;
 for(const q of G.ph.bf){q.t-=dt;if(q.t<=0){ch=true;note('Your '+phName(q.id).toLowerCase()+' has worn off.',3)}}
 if(ch){G.ph.bf=G.ph.bf.filter(q=>q.t>0);fixHp();save()}
 PHSV-=dt;if(PHSV<=0){PHSV=20;if(G.ph.bf.length)save()} /* the time left is kept now and then */
 for(const c of G.ph.bar)if(!c.rd&&Date.now()>=c.end){c.rd=1;note('A cask of '+phName(c.id).replace(/^Unfermented /,'').toLowerCase()+' has finished fermenting.',4);save()}}
let PHSV=20;
/* XP elixirs (it2: rare combinations make new kinds of potion): any XP you earn while one works comes out bigger */
var XPL={},XPG=null;function phXp(k){if(!PHREADY)return;if(XPG!==G){XPG=G;XPL={}}const b=phEff('xp');if(b>0&&XPL[k]!=null&&G.xp[k]>XPL[k])G.xp[k]+=(G.xp[k]-XPL[k])*b}
/* the potions working, on the screen: top left, next to the special bar */
function phHud(){if(!G||!G.ph||!G.ph.bf.length||!P)return;G.ph.bf.forEach((q,j)=>{const x=258+j*30,y=56,k=q.t/q.T;inset(x,y,26,26);phIcon(q.id,x+1,y+1,24);
 ctx.strokeStyle=q.t<30&&Math.floor(performance.now()/300)%2?'#ff6a5a':'#ffd860';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+1,y+27);ctx.lineTo(x+1+24*k,y+27);ctx.stroke();
 tx(q.t>=60?Math.ceil(q.t/60)+'m':Math.ceil(q.t)+'s',x+13,y+38,'#e8dcc0',8,'center');if(inR(x,y,26,30))tip=[phName(q.id)].concat(phVals(q.id).map(([f,v])=>PHFX[f][0]+': '+phVal(f,v)),[fmtT(q.t)+' left'])})}
/* ---- the stations ---- */
/* Veylin's workshop: on a deck of its own in the elven treetops (ELZ, ELD[4]; it2, 2026-12-15) */
Object.assign(WST,{cauldron:{n:'Cauldron',x:1330,y:1412,z:ELZ},distill:{n:'Distiller',x:1445,y:1412,z:ELZ},barrel:{n:'Fermenting barrel',x:1496,y:1338,z:ELZ}});
const PHST=['cauldron','distill','barrel'],PHSC=60000; /* it2 (2026-12-22, 3a): was 15,000 */PHST.forEach(k=>{CBN.push(k);FURN.push([WST[k].n,PHSC])});
CBN.push('gem');FURN.push([WST.gem.n,PHSC]); /* FURN 23: the Gemsetter's bench */
[[250,60],[400,60],[550,60],[700,60]].forEach(([x,y])=>FBOX.push([x-40,y,80,80]));
let BRW=null,PHJ=null; /* the open brewing screen; the journal (page) */
function phOpen(k){if(!G.ph)G.ph={j:{},bf:[],bar:[],hk:{}};CUI=null;menu=null;
 const z=state==='town'&&P?(guBench()?28:P.zn):-1; /* the Apothecaries' Guild stands in the grove */BRW={k,z,ph:k==='barrel'?'bar':k==='distill'?'dpick':'fuel',t:0,heat:0,fire:0,wood:-1,h:1,steps:[],rec:null,pot:null,msg:'',drops:[],ang:0,boil:0,cols:[],fail:0,dist:null,stirT:0};
 if(k==='barrel')BRW.msg='Put an unfermented brew in a cask. It ferments while you play or are away.';else if(k==='distill')BRW.msg='Pick a potion to distill.';else BRW.msg='Light the fire: pick a log. Each wood burns at its own heat.'}
function phClose(){BRW=null}
const phNear=()=>{if(!BRW||!P)return false;if(BRW.k==='field')return !!nearFire()&&G.inv.some(v=>v&&v.startsWith('O:kit'));return nearStation()===BRW.k};
const phLv=()=>G.lv.pharm||1;
const phT=()=>Math.max(1.6,2.6-phLv()*.01); /* one boil: quicker as you level (it2: "faster") */
const phDoses=q=>cl(3+Math.floor(phLv()/15)-(q<.6?1:0),1,8);  /* it2: up to 8 doses; fewer lost as you level */
const phArea=()=>BRW&&BRW.k!=='field'&&state==='house'?null:PHA[BRW&&BRW.z];
function phMult(rec){const A=phArea()||{},X=PHWX[phWeather()]||{},m=o=>rec.fx.reduce((t,f)=>t+(PHFX[f][3]==='as'&&o.as?o.as:o[PHFX[f][2]]||1),0)/rec.fx.length;return m(A)*m(X)}
/* heat you know an ingredient likes (from a good step, or a hint) */
const phKnow=(id,b)=>{if(!G.ph.hk)G.ph.hk={};G.ph.hk[id]=b};
const phHeatOf=(id,rec)=>id[0]==='E'?PHHERB[+ip(id)[1]]:PHENH[id]?PHENH[id].h:rec?PHHERB[rec.h]:2;
function phUpdate(dt){if(!BRW)return;if(!phNear()){BRW=null;return}const B=BRW,X=PHWX[phWeather()]||{};B.t+=dt;
 if(B.ph==='brew'||B.ph==='fuel'||B.ph==='done'){const f=B.wood<0?0:cl(B.fire+(X.fire||0),0,4.6);B.heat+=(f-B.heat)*dt*(.7+phLv()/120);if(X.zap&&Math.random()<dt*.15)B.heat=cl(B.heat+(Math.random()<.5?-1:1)*.8,0,4.6);
  B.boil=(B.boil+dt/phT())%1;const stir=B.ph==='brew'&&(keys[' ']||(mHeld&&B.sb&&inR(...B.sb)));B.stir=stir;
  if(stir){B.h=Math.min(1,B.h+dt*.42*(X.stir||1));B.ang+=dt*5;B.stirT+=dt}else B.h=Math.max(0,B.h-dt*.02);if(X.shake)B.h=Math.min(1,B.h+X.shake*dt);
  if(B.heat>.8&&Math.random()<dt*B.heat*.6)sfx('bubble')}
 if(B.ph==='drun'){const d=B.dist;d.t+=dt;d.n+=(Math.random()-.5)*dt*3.2+(d.f-d.n)*dt*.9;d.n=cl(d.n,0,4.6);if(Math.abs(d.n-d.b)<=.5)d.ok+=dt;if(d.t>=7)phDistEnd()}
 B.drops=B.drops.filter(d=>B.t-d.at<1.2)}
/* the boil's moment: the bubbles roll hardest near the end of each boil */
const phTiming=b=>{const d=b>=.8&&b<=.98?0:Math.min(Math.abs(b-.89),Math.abs(b+1-.89),Math.abs(b-1-.89));return cl(1-d*2.4,.45,1)};
const phHeatS=(heat,band)=>{const d=Math.abs(heat-band);return d<=.5?1:d<=1?.65:0};
function phLight(li){const B=BRW;if(B.wood>=0)return;if(takeId('l:'+li,1)<1)return note('You have no '+LOGS[li].n.toLowerCase()+'.',2);
 B.wood=li;B.fire=PHWOOD[li];B.ph='brew';sfx('cast');B.msg='The fire catches. '+LOGS[li].n+' burn '+PHHN[PHWOOD[li]].toLowerCase()+'. Add a herb and its partner when the brew is right.';save()}
function phAdd(id){const B=BRW;if(B.ph!=='brew')return;if(hasN(id)<1)return;const rec=B.rec,step=B.steps.length,max=rec?phMax(rec):2;
 if(rec&&step>=max)return note('This potion can\'t take any more. Bottle it.',2);
 if(!rec&&step===1){const a=B.steps[0].id,h=a[0]==='E'?a:id,o=h===id?a:id,r=PHR.find(q=>'E:'+q.h===h&&q.r===o);
  if(r&&phLv()<r.lv)return note('You don\'t know how to work with this yet (Pharmacology '+r.lv+').',3)}
 const ts=phTiming(B.boil);takeId(id,1);B.drops.push({id,at:B.t});sfx('plop');B.h*=.55;B.cols.push(PHIC[id]||(id[0]==='E'?HERBS[+ip(id)[1]].c:'#a08060'));
 B.steps.push({id,heat:B.heat,ts});
 if(!rec&&B.steps.length===2){const [a,b]=B.steps,h=a.id[0]==='E'?a:b.id[0]==='E'?b:null;if(!h)return phFail('Sludge. A potion needs a herb in it.');
  const o=h===a?b:a,band=PHHERB[+ip(h.id)[1]],r=PHR.find(q=>'E:'+q.h===h.id&&q.r===o.id);for(const s_ of [a,b]){s_.hs=phHeatS(s_.heat,band);s_.q=s_.hs*s_.ts;s_.band=band}
  if(h.hs===0||o.hs===0){const bad=h.hs===0?h:o,hot=bad.heat>band;phKnow(h.id,band);return phFail(hot?'It scorched: the '+iName(bad.id).toLowerCase()+' burned. The '+iName(h.id).toLowerCase()+' wants it '+PHHN[band].toLowerCase()+'.':'It never took: the '+iName(h.id).toLowerCase()+' needs more heat ('+PHHN[band].toLowerCase()+').')}
  if(!r)return phFail(phHint(h.id,o.id));
  phKnow(h.id,band);B.rec=r;const isNew=!G.ph.j[r.k];B.q1=(h.q+o.q)/2;sfx('brew');
  B.msg=(isNew?'NEW POTION! ':'')+r.n+'. You can bottle it now, or add more to it ('+(phMax(r)-2)+' more step'+(phMax(r)-2>1?'s':'')+').'+(B.q1<.75?' It could have gone in better: '+(h.ts<.8||o.ts<.8?'add things as the boil rolls hardest.':'mind the heat.'):'');
  if(isNew){G.ph.j[r.k]={n:0,b:0};B.disc=B.t;G.xp.pharm+=sxp('pharm',(20+r.lv*3)*phX(r.lv));lvl('pharm');note('A new potion for your journal: '+r.n+'!',4)}
  save();return}
 if(rec&&step>=2){const band=phHeatOf(id,rec),hs=phHeatS(B.heat,band),q=hs*ts,st=B.steps[B.steps.length-1];st.q=q;st.hs=hs;
  const e=id===('E:'+rec.h)?{p:.18,n:'makes it stronger'}:id===rec.r?{p:.12,n:'makes it stronger'}:PHENH[id];
  if(!e||q===0){B.wasted=(B.wasted||0)+1;B.msg=!e?'The '+iName(id).toLowerCase()+' does nothing for it.':'The '+iName(id).toLowerCase()+' '+(B.heat>band?'burned':'never took')+': wasted. It wants it '+PHHN[band].toLowerCase()+'.';if(e)phKnow(id,band);sfx('fizz');return}
  phKnow(id,band);B.ep=(B.ep||0)+(e.p||0)*q;B.ed=(B.ed||0)+(e.d||0)*q;B.msg='Step '+(B.steps.length-1)+': the '+iName(id).toLowerCase()+' '+e.n+(q<.8?' (it could have gone in better)':'')+'.';sfx('brew')}
 else B.msg='In it goes. Now its partner.'}
const phMax=r=>r.t<=2&&r.fx.length<2&&!r.f&&!r.x?3:5; /* steps counted with step 1's two ingredients: basic 2 steps, complex 4 (it2) */
function phHint(a,b){const L=PHR.filter(r=>'E:'+r.h===a&&!G.ph.j[r.k]&&r.lv<=phLv()+5);
 const nm=iName(a).toLowerCase();if(!L.length)return 'Sludge. The '+nm+' and the '+iName(b).toLowerCase()+' fight each other. Nothing new for '+nm+' at your level.';
 const r=L[Math.floor(Math.random()*L.length)],H={'h':'something from a hunt','q':'a fish','F':'something rare from the wide world','A':'a rune','G':'a gem','n':'something from the mine','l':'a log'};
 return 'Sludge. But it nearly took: the '+nm+' wants '+(H[r.r[0]]||'something else')+' ('+PHFX[r.fx[0]][0].toLowerCase()+'?).'}
const phX=lv=>1+lv/15; /* how much more XP a recipe of this level gives (see crUp, data/items.js) */
function phFail(m){const B=BRW;B.ph='fail';B.fail=B.t;B.msg=m;sfx('fizz');G.xp.pharm+=sxp('pharm',2);lvl('pharm');save()}
function phBottle(){const B=BRW,r=B.rec;if(!r)return;const v=hasN('F:vial');if(v<1)return note('You need empty vials to bottle it. Veylin sells them, or blow them from molten glass.',3.5);
 const stirK=1.25-.4*B.h,dur=300*(1+(B.ed||0))*(.6+.9*B.h),pot=100*(1+(B.ep||0))*(.75+.35*B.q1)*stirK*phMult(r),n=Math.min(v,phDoses(B.q1)),id=phMk(r.k,pot,dur,r.f?9:0);
 takeId('F:vial',n);if(!invAdd(mkS(id,n))){for(let i=0;i<n;i++)invAdd('F:vial');return note('Your inventory is full!',2)}
 const j=G.ph.j[r.k];j.n++;j.b=Math.max(j.b,Math.round(pot));const st=B.steps.length-1,x=Math.round((10+r.lv*1.6)*phX(r.lv)*(1+.25*(st-1))*(.5+.5*B.q1));G.xp.pharm+=sxp('pharm',x);lvl('pharm');G.log[id]=1;
 B.ph='done';B.out=mkS(id,n);B.msg='You fill '+n+' vial'+(n>1?'s':'')+(n<phDoses(B.q1)?' (you had no more empty vials)':'')+'. +'+Math.round(sxp('pharm',x))+' Pharmacology XP.'+(r.f?' Now let it ferment in a barrel.':'');sfx('pour');save()}
function phAgain(){const B=BRW;Object.assign(B,{ph:'brew',steps:[],rec:null,ep:0,ed:0,q1:0,cols:[],h:1,out:null,disc:0,wasted:0,msg:'Fresh water in the pot. Add a herb and its partner.'})}
/* the distiller (it2: "separates useful properties from mixtures ... lose some in the process but more potent") */
function phDistGo(i){const id=G.inv[i];if(!id||!phIsPot(id))return;const b=sBase(id),m=phM(b);if(m!==0)return note(m===9?'Ferment it first.':'It has been distilled already.',2.5);
 BRW.dist={id:b,cnt:qty(id),t:0,ok:0,b:2+Math.floor(Math.random()*2),f:1.5,n:1.5};BRW.ph='drun';BRW.msg='Keep the heat in the gold band while it runs (Stoke / Damp).';G.inv[i]=null}
function phDistEnd(){const B=BRW,d=B.dist,r=phRec(d.id),s=d.ok/7,keep=cl(.45+phLv()/250+.2*s,.4,.9),n=Math.max(1,Math.floor(d.cnt*keep)),p=phP(d.id),dd=phD(d.id),out=[];
 if(r.fx.length>1){out.push(phMk(r.k,p*1.25,dd,1),phMk(r.k,p*1.25,dd,2))}else out.push(phMk(r.k,p*1.3,dd*.85,3));
 const got=out.map(id=>mkS(id,n));for(const g of got)if(!invAdd(g))G.claim.push(g);G.xp.pharm+=sxp('pharm',(8+r.lv*.8)*phX(r.lv));lvl('pharm');sfx('pour');
 B.ph='ddone';B.out=got;B.msg='Done: '+(out.length>1?'two pure potions':'a stronger potion')+', '+n+' dose'+(n>1?'s':'')+(out.length>1?' each':'')+' from '+d.cnt+(s>.7?'. A clean run!':s<.35?'. The heat wandered: you lost more.':'.');save()}
/* the fermenting barrel: casks finish in real time (it2: "7a", even while you're away) */
const PHCASK=4,phFerm=()=>Math.round(15*60000*(1-phLv()/200)*((PHA[BRW&&BRW.z]||{}).ferm||1));
function phCask(i){const id=G.inv[i];if(!id||!phIsPot(id)||phM(sBase(id))!==9)return;if(G.ph.bar.length>=PHCASK)return note('Every cask is full.',2);
 const b=sBase(id),n=qty(id);G.inv[i]=null;G.ph.bar.push({id:b,n,end:Date.now()+phFerm()});sfx('plop');save();note('Sealed in a cask. It will be ready in about '+Math.round(phFerm()/60000)+' minutes.',3)}
function phUncask(j){const c=G.ph.bar[j];if(!c||Date.now()<c.end)return;const id=phMk(phRec(c.id).k,phP(c.id)*1.15,phD(c.id)*1.2,0);if(!invAdd(mkS(id,c.n)))return note('Your inventory is full!',2);
 G.ph.bar.splice(j,1);G.xp.pharm+=sxp('pharm',(10+phRec(c.id).lv)*phX(phRec(c.id).lv));lvl('pharm');G.log[id]=1;sfx('pour');save();note('You draw off '+c.n+' dose'+(c.n>1?'s':'')+' of '+phRec(c.id).n+'.',3)}
/* ---- the screen ---- */
function drawBrw(){const B=BRW;if(!phNear()){BRW=null;return}const [x,y,w,h]=CUIR;BT=BT.filter(b=>b.x>=W);if(inR(x,y,w,h))tip=null;
 ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(0,0,W,H);card(x,y,w,h);
 const nm=B.k==='field'?'TRAVELLING CAULDRON':WST[B.k].n.toUpperCase(),A=phArea(),X=PHWX[phWeather()];
 tx(nm,x+16,y+26,'#ffd860',14);tx('Pharmacology level '+phLv()+(A?'   ·   '+A.n:'')+(phWeather()!=='clear'?'   ·   '+X.n+': '+X.d:''),x+16,y+44,'#c8b890',9);
 btn(x+w-34,y+10,24,22,'X',phClose,'#6a2a1a');btn(x+w-120,y+10,80,22,'Journal',()=>{PHJ={pg:0}},'#3a2a48');
 if(G.dev)btn(x+w-226,y+10,100,22,'Weather: '+X.n,()=>{const K=Object.keys(PHWX);G.dev.wx=K[(K.indexOf(phWeather())+1)%K.length]},'#2a3a4a');
 if(B.k==='barrel')return phBarrelUI(x,y,w,h);if(B.k==='distill')return phDistUI(x,y,w,h);
 phScene(x+12,y+54,412,h-66);phPanel(x+432,y+54,w-444,h-66)}
/* the cauldron, big: fire under it (its height is the heat, its colour the wood), the brew in it (lumpy streaks until stirred), steam */
function phScene(x,y,w,h){const B=BRW,t=performance.now()/1000,cx=x+w/2,cy=y+h*.56,heat=B.heat,fail=B.ph==='fail';ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 const bg=ctx.createLinearGradient(0,y,0,y+h);bg.addColorStop(0,'#2a1e16');bg.addColorStop(1,'#120c08');ctx.fillStyle=bg;ctx.fillRect(x,y,w,h);
 for(let r=0;r*22<h;r++)for(let c=-1;c*44<w;c++){ctx.fillStyle=(r+c)%3?'#33261c':'#2d2118';ctx.fillRect(x+c*44+(r%2)*22+1,y+r*22+1,42,20)} /* stone wall */
 ctx.fillStyle='#4a3020';ctx.fillRect(x+14,y+40,w-28,7);[0,1,2,3,4,5,6].forEach(i=>{const bx=x+30+i*52,c=PHR[(i*5)%PHR.length];phIcon('O:'+c.k+':100:300:0',bx,y+12,28)}); /* a shelf of bottles */
 const gl=ctx.createRadialGradient(cx,cy+90,10,cx,cy+90,90+heat*45);gl.addColorStop(0,'rgba(255,150,60,'+(.12+heat*.08)+')');gl.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=gl;ctx.fillRect(x,y,w,h);
 /* the fire pit, the logs and the flames */
 const fy=cy+108;ctx.fillStyle='#3a3530';for(let i=0;i<9;i++){const a=Math.PI*(.05+i*.1125);ctx.beginPath();ctx.ellipse(cx+Math.cos(a)*92,fy+8-Math.sin(a)*14,16,9,0,0,7);ctx.fill()}
 if(B.wood>=0){const lc=LOGS[B.wood].c;ctx.save();ctx.translate(cx,fy);for(const r of [-.35,.35,0]){ctx.save();ctx.rotate(r);ctx.fillStyle=shade(lc,-30);ctx.fillRect(-56,-6,112,12);ctx.fillStyle=lc;ctx.fillRect(-56,-6,112,4);ctx.restore()}ctx.restore();
  const FC=PHFLAME[B.wood]||['#ffb030','#ff5a10','#fff0a0'];for(let i=0;i<11;i++){const fx=cx-60+i*12,fh=(18+heat*16)*(.7+.3*Math.sin(t*9+i*1.7)+.15*Math.sin(t*23+i));
   ctx.fillStyle=FC[1];ctx.beginPath();ctx.moveTo(fx-9,fy);ctx.quadraticCurveTo(fx-6,fy-fh*.6,fx+Math.sin(t*7+i)*3,fy-fh);ctx.quadraticCurveTo(fx+6,fy-fh*.6,fx+9,fy);ctx.fill();
   ctx.fillStyle=FC[0];ctx.beginPath();ctx.moveTo(fx-5,fy);ctx.quadraticCurveTo(fx-3,fy-fh*.4,fx,fy-fh*.7);ctx.quadraticCurveTo(fx+3,fy-fh*.4,fx+5,fy);ctx.fill();
   ctx.fillStyle=FC[2];ctx.beginPath();ctx.ellipse(fx,fy-3,2.5,fh*.18,0,0,7);ctx.fill()}}
 /* the pot */
 const pw=170,ph=124,ry=cy-ph*.42;ctx.fillStyle='#16161a';for(const s of [-1,1]){ctx.fillRect(cx+s*118-5,cy+40,10,70)} /* legs */
 const pg=ctx.createRadialGradient(cx-50,cy-20,10,cx,cy,pw*1.1);pg.addColorStop(0,'#55555f');pg.addColorStop(.5,'#2a2a32');pg.addColorStop(1,'#0e0e12');ctx.fillStyle=pg;ctx.beginPath();ctx.ellipse(cx,cy+8,pw*.78,ph*.62,0,0,7);ctx.fill();
 ctx.fillStyle='#1e1e24';ctx.beginPath();ctx.ellipse(cx,ry,pw*.72,24,0,0,7);ctx.fill();ctx.strokeStyle='#5a5a66';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(cx,ry,pw*.72,24,0,0,7);ctx.stroke();
 for(const s of [-1,1]){ctx.strokeStyle='#3a3a44';ctx.lineWidth=5;ctx.beginPath();ctx.arc(cx+s*pw*.78,ry+18,12,s<0?Math.PI*.5:-Math.PI*.5,s<0?Math.PI*1.5:Math.PI*.5);ctx.stroke()} /* handles */
 /* the brew */
 const base=B.rec?B.rec.c:fail?'#5a5a2a':B.cols.length?B.cols[B.cols.length-1]:'#3a5a7a',lc=fail?'#4a4a20':B.cols.length&&!B.rec?mixC(B.cols.concat(['#3a5a7a'])):base,sx=pw*.66,sy=19;
 ctx.save();ctx.beginPath();ctx.ellipse(cx,ry+2,sx,sy,0,0,7);ctx.clip();const lg=ctx.createRadialGradient(cx-20,ry-4,2,cx,ry,sx);lg.addColorStop(0,shade(lc,30));lg.addColorStop(1,shade(lc,-30));ctx.fillStyle=lg;ctx.fillRect(cx-sx,ry-sy,sx*2,sy*2+4);
 if(B.cols.length&&B.h<.95&&!fail){ctx.globalAlpha=(1-B.h)*.9;B.cols.forEach((c,i)=>{ctx.strokeStyle=c;ctx.lineWidth=5;ctx.beginPath();const a0=B.ang*.6+i*2.1;ctx.ellipse(cx+Math.cos(a0)*18,ry+2+Math.sin(a0)*4,30+i*14,6+i*3,0,a0,a0+2.4);ctx.stroke()});ctx.globalAlpha=1} /* lumps and streaks until it's stirred */
 const nb=Math.round(2+heat*3+(B.boil>.75?8*(B.boil-.75)*4:0));for(let i=0;i<nb;i++){const k=(t*(.6+heat*.3)+i*.37)%1,bx=cx+Math.sin(i*12.9)*sx*.8,by=ry+2+Math.cos(i*7.3)*sy*.6,r=(2+heat*1.6)*(B.boil>.8?1.6:1)*(1-Math.abs(k-.5)*1.2);
  ctx.fillStyle=fail?'rgba(20,20,10,.8)':'rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(bx,by,Math.max(.5,r),0,7);ctx.fill()}
 ctx.restore();
 if(B.boil>=.8&&B.boil<=.98&&B.ph==='brew'){ctx.strokeStyle='rgba(255,220,120,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,ry+2,sx*(1+(B.boil-.8)*.3),sy*(1+(B.boil-.8)*.3),0,0,7);ctx.stroke()} /* the rolling boil */
 /* steam */
 for(let i=0;i<Math.round(3+heat*3);i++){const k=(t*.25+i/7)%1;ctx.fillStyle=fail?'rgba(130,160,60,'+(.35*(1-k))+')':'rgba(230,230,240,'+(.22*(1-k))+')';ctx.beginPath();ctx.arc(cx+Math.sin(i*2.3+t*.8)*sx*.6,ry-10-k*110,8+k*20,0,7);ctx.fill()}
 /* the ladle: still, or going round */
 {const a=B.ang,lx=cx+Math.cos(a)*sx*.55,ly=ry+Math.sin(a)*sy*.55;ctx.strokeStyle='#8a5a30';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(lx+40+Math.cos(a)*16,ly-110);ctx.stroke();ctx.strokeStyle='#b07a44';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(lx+2,ly-4);ctx.lineTo(lx+40+Math.cos(a)*16,ly-110);ctx.stroke();ctx.lineCap='butt'}
 /* ingredients going in */
 for(const d of B.drops){const k=(B.t-d.at)/.5;if(k<1){drawIcon(d.id,cx-14+Math.sin(d.at*7)*30,y+20+k*(ry-y-30),28)}else{const s=(k-1)/1.4;ctx.strokeStyle='rgba(255,255,255,'+(.6*(1-s))+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx+Math.sin(d.at*7)*30,ry+2,10+s*40,3+s*10,0,0,7);ctx.stroke()}}
 if(B.disc&&B.t-B.disc<2.5){const k=(B.t-B.disc)/2.5;ctx.globalAlpha=1-k;for(let i=0;i<16;i++){const a=i*.39+k*2,R=20+k*120;ctx.fillStyle=i%2?B.rec.c:'#fff8d0';ctx.fillRect(cx+Math.cos(a)*R-2,ry-Math.sin(a)*R*.6-2,4,4)}ctx.globalAlpha=1}
 if(B.ph==='done'&&B.out){phIcon(sBase(B.out),cx-30,y+60,60);tx('x'+qty(B.out),cx+36,y+110,'#ffe060',14)}
 /* what's happening */
 ctx.fillStyle='rgba(10,6,2,.75)';const L=wrap(B.msg,58);ctx.fillRect(x,y+h-12-L.length*14,w,L.length*14+12);L.forEach((l,i)=>tx(l,x+w/2,y+h-L.length*14+i*14,B.ph==='fail'?'#ffb070':'#f4e8c8',11,'center'));
 ctx.restore()}
function mixC(L){let r=0,g=0,b=0;for(const c of L){const n=parseInt(c.slice(1),16);r+=n>>16;g+=(n>>8)&255;b+=n&255}const k=L.length;return '#'+[r,g,b].map(v=>Math.round(v/k).toString(16).padStart(2,'0')).join('')}
/* the controls: heat, the boil, stirring, the ingredients in your bag, bottle */
function phPanel(x,y,w,h){const B=BRW,r=B.rec;inset(x,y,w,h,'#1a120c');let yy=y+16;
 if(B.ph==='fuel'){tx('LIGHT THE FIRE',x+w/2,yy,'#ffd860',12,'center');yy+=10;const L=LOGS.map((l,i)=>i).filter(i=>hasN('l:'+i)>0);
  if(!L.length)tx('You have no logs. Chop some first.',x+w/2,yy+30,'#f88',11,'center');
  L.forEach((i,j)=>{const X=x+8+(j%2)*(w/2-4),Y=yy+(j>>1)*46;btn(X,Y,w/2-12,40,'',()=>phLight(i));drawIcon('l:'+i,X+4,Y+4,32);tx(LOGS[i].n,X+40,Y+17,'#fff',10);tx(PHHN[PHWOOD[i]]+' ('+hasN('l:'+i)+')',X+40,Y+31,['#9ad','#fd8','#fa6','#f74','#f4a'][PHWOOD[i]],9)});return}
 /* heat */
 tx('HEAT',x+10,yy,'#ffd860',10);yy+=6;const gx=x+10,gw=w-20;for(let b=0;b<5;b++){const X=gx+b*gw/5;ctx.fillStyle=['#2a4a6a','#6a6a2a','#8a5a1a','#9a3a1a','#7a1a3a'][b];ctx.fillRect(X+1,yy,gw/5-2,14);tx(PHHN[b],X+gw/10,yy+27,'#bbb',8,'center')}
 const hx=gx+cl(B.heat+.5,0,5)/5*gw;ctx.fillStyle='#fff';ctx.fillRect(hx-1.5,yy-4,3,22);const fx=gx+cl((B.wood<0?0:B.fire)+.5,0,5)/5*gw;ctx.fillStyle='rgba(255,200,80,.8)';ctx.beginPath();ctx.moveTo(fx-5,yy+18);ctx.lineTo(fx+5,yy+18);ctx.lineTo(fx,yy+12);ctx.fill();
 yy+=34;btn(x+10,yy,(w-30)/2,22,'- Damp',()=>{B.fire=Math.max(.5,B.fire-.5)},'#2a3a5a');btn(x+20+(w-30)/2,yy,(w-30)/2,22,'Stoke +',()=>{if(B.fire+.5>PHWOOD[B.wood]+.5)return note(LOGS[B.wood].n+' burn no hotter. Use a hotter wood.',2.5);B.fire+=.5},'#6a3a1a');
 if(B.ph==='brew'||B.ph==='fail'){yy+=34;
  /* the boil */
  tx('THE BOIL',x+10,yy,'#ffd860',10);const bw=w-20;inset(x+10,yy+5,bw,10);ctx.fillStyle='rgba(255,200,80,.35)';ctx.fillRect(x+10+bw*.8,yy+5,bw*.18,10);ctx.fillStyle=B.boil>=.8&&B.boil<=.98?'#ffe060':'#c8a870';ctx.fillRect(x+10+bw*B.boil-2,yy+3,4,14);
  if(B.boil>=.8&&B.boil<=.98)tx('NOW',x+10+bw*.89,yy-1,'#ffe060',9,'center');yy+=30;
  /* stirring */
  tx('STIRRED',x+10,yy,'#ffd860',10);tx(Math.round(B.h*100)+'%',x+w-10,yy,'#fff',10,'right');inset(x+10,yy+5,w-20,8);ctx.fillStyle='#6ac0e0';ctx.fillRect(x+11,yy+6,(w-22)*B.h,6);yy+=18;
  B.sb=[x+10,yy,w-20,22];btn(...B.sb,B.stir?'Stirring...':'Hold to stir (or Space)',()=>{},B.stir?'#3a6a8a':'#2a4a5a');yy+=26;
  tx(B.h>.7?'Smooth: weaker, but lasts longer':B.h<.3?'Lumpy: stronger, but short':'Half mixed',x+w/2,yy+6,'#9ab',8,'center');yy+=14}
 if(B.ph==='done'&&B.out){yy+=40;const id=sBase(B.out),L=phTip(id).slice(0,-1);inset(x+8,yy,w-16,L.length*15+56,'#241a10');phIcon(id,x+14,yy+6,40);tx(L[0],x+60,yy+22,'#fff',11);tx('x'+qty(B.out)+' in your bag',x+60,yy+38,'#ffe060',10);
  L.slice(1).forEach((l,i)=>tx(l,x+16,yy+64+i*15,i<L.length-3?'#bfe8a0':'#c8b890',9))}
 if(B.ph==='fail'){yy+=30;tx('Ingredients lost. Try another partner,',x+w/2,yy,'#c8b890',10,'center');tx('or the heat the herb likes.',x+w/2,yy+15,'#c8b890',10,'center')}
 /* steps */
 if(B.ph==='brew'){const max=r?phMax(r)-1:1,done=r?B.steps.length-1:0;tx('STEP '+Math.min(max,done+1)+' / '+(r?max:'?'),x+10,yy+8,'#ffd860',10);
 for(let i=0;i<(r?max:2);i++){ctx.fillStyle=i<done?'#9d9':i===done?'#ffd860':'#3a2e20';ctx.beginPath();ctx.arc(x+90+i*14,yy+5,4,0,7);ctx.fill()}
 tx(!r?(B.steps.length?'Now its partner':'A herb, then its partner'):done<max?'Add more to make it better':'Ready',x+w-10,yy+8,'#c8b890',8,'right');yy+=16}
 /* the tray: what in your bag can go in */
 if(B.ph==='brew'){const L=PHING.filter(id=>hasN(id)>0),per=7,s=(w-16)/per;if(!L.length)tx('Nothing in your bag can go in.',x+w/2,yy+20,'#f88',10,'center');
  L.slice(0,per*3).forEach((id,j)=>{const X=x+8+(j%per)*s,Y=yy+Math.floor(j/per)*(s+2),hv=inR(X,Y,s-2,s-2);inset(X,Y,s-2,s-2,hv?'#3a2c1a':'#1c140c');drawIcon(id,X+2,Y+2,s-6);tx(String(hasN(id)),X+s-4,Y+s-4,'#ffe060',8,'right');
   BT.push({x:X,y:Y,w:s-2,h:s-2,fn:()=>phAdd(id)});if(hv){const k=G.ph.hk&&G.ph.hk[id];tip=[iName(id),k?'Likes it '+PHHN[k].toLowerCase():'You don\'t know what heat it likes yet','Click to add it now']}});
  yy+=Math.ceil(Math.min(L.length,per*3)/per)*(s+2)+4}
 /* bottom buttons */
 const by=y+h-30;if(B.ph==='brew'&&r)btn(x+8,by,w-16,24,'Bottle it ('+Math.min(hasN('F:vial'),phDoses(B.q1))+' dose'+(phDoses(B.q1)>1?'s':'')+(hasN('F:vial')<1?': no vials!':'')+')',phBottle,'#3a6a30',hasN('F:vial')<1);
 if(B.ph==='fail'||B.ph==='done')btn(x+8,by,w-16,24,B.ph==='fail'?'Tip out the sludge and start again':'Brew again',phAgain,'#5a4a20');
 if(B.ph==='brew'&&!r&&B.steps.length)btn(x+8,by,w-16,24,'Tip it out',phAgain,'#5a2a1a')}
/* the distiller's screen: an alembic, its swan neck and the drips */
function phDistUI(x,y,w,h){const B=BRW,t=performance.now()/1000,sx=x+12,sy=y+54,sw=412,sh=h-66;ctx.save();ctx.beginPath();ctx.rect(sx,sy,sw,sh);ctx.clip();
 const bg=ctx.createLinearGradient(0,sy,0,sy+sh);bg.addColorStop(0,'#2a2018');bg.addColorStop(1,'#140e08');ctx.fillStyle=bg;ctx.fillRect(sx,sy,sw,sh);
 for(let r=0;r*22<sh;r++)for(let c=-1;c*44<sw;c++){ctx.fillStyle=(r+c)%3?'#33261c':'#2d2118';ctx.fillRect(sx+c*44+(r%2)*22+1,sy+r*22+1,42,20)}
 ctx.fillStyle='#5a3a20';ctx.fillRect(sx,sy+sh*.58+100,sw,14);ctx.fillStyle='#7a5030';ctx.fillRect(sx,sy+sh*.58+100,sw,4);ctx.fillStyle='#3a2414';ctx.fillRect(sx+20,sy+sh*.58+114,10,80);ctx.fillRect(sx+sw-30,sy+sh*.58+114,10,80); /* the bench */
 const run=B.ph==='drun',d=B.dist,c=d?phRec(d.id).c:'#8ac8e8',cx=sx+120,cy=sy+sh*.58;
 ctx.fillStyle='#6a3a2a';ctx.fillRect(cx-60,cy+30,120,70);ctx.fillStyle='#1a0a04';ctx.fillRect(cx-26,cy+52,52,30);if(run){ctx.fillStyle='rgba(255,140,40,'+(.5+.3*Math.sin(t*12))+')';ctx.fillRect(cx-22,cy+60,44,20)} /* the stove */
 const cg=ctx.createRadialGradient(cx-20,cy-10,4,cx,cy,70);cg.addColorStop(0,'#e8a060');cg.addColorStop(1,'#8a4a20');ctx.fillStyle=cg;ctx.beginPath();ctx.ellipse(cx,cy,58,44,0,0,7);ctx.fill(); /* the copper pot */
 ctx.fillStyle='#b8703a';ctx.beginPath();ctx.ellipse(cx,cy-50,22,26,0,0,7);ctx.fill();ctx.strokeStyle='#c8803a';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(cx+14,cy-66);ctx.quadraticCurveTo(cx+120,cy-120,cx+190,cy-40);ctx.stroke(); /* the swan neck */
 ctx.strokeStyle='#a8602a';ctx.lineWidth=4;for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(cx+200,cy-30+i*14,18,6,0,0,7);ctx.stroke()} /* the cooling coil */
 ctx.fillStyle='rgba(200,230,255,.3)';ctx.beginPath();ctx.ellipse(cx+200,cy+80,28,30,0,0,7);ctx.fill();ctx.strokeStyle='rgba(220,240,255,.6)';ctx.lineWidth=1.5;ctx.stroke();
 if(d){const lv=run?d.t/7:1;ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(cx+200,cy+100-lv*20,24*Math.min(1,.4+lv),Math.max(2,lv*14),0,0,7);ctx.fill()}
 if(run&&Math.abs(d.n-d.b)<=.5)for(let i=0;i<3;i++){const k=(t*1.6+i/3)%1;ctx.fillStyle=c;ctx.beginPath();ctx.arc(cx+200,cy+40+k*36,2.5,0,7);ctx.fill()}
 if(run)for(let i=0;i<5;i++){const k=(t*.4+i/5)%1;ctx.fillStyle='rgba(230,230,240,'+(.2*(1-k))+')';ctx.beginPath();ctx.arc(cx+Math.sin(i*2+t)*20,cy-80-k*60,6+k*12,0,7);ctx.fill()}
 ctx.fillStyle='rgba(10,6,2,.75)';const L=wrap(B.msg,58);ctx.fillRect(sx,sy+sh-12-L.length*14,sw,L.length*14+12);L.forEach((l,i)=>tx(l,sx+sw/2,sy+sh-L.length*14+i*14,'#f4e8c8',11,'center'));ctx.restore();
 const px=x+432,py=y+54,pw=w-444,ph=h-66;inset(px,py,pw,ph,'#1a120c');
 if(B.ph==='dpick'||B.ph==='ddone'){tx(B.ph==='ddone'?'DONE':'PICK A POTION',px+pw/2,py+18,'#ffd860',12,'center');
  tx('Two-effect potions split into two pure ones.',px+pw/2,py+36,'#c8b890',9,'center');tx('Single ones come out stronger. Both lose doses.',px+pw/2,py+50,'#c8b890',9,'center');
  const L=G.inv.map((v,i)=>[v,i]).filter(([v])=>phIsPot(v)&&phM(sBase(v))===0);if(!L.length)tx('No potions in your bag to distill.',px+pw/2,py+90,'#f88',10,'center');
  L.slice(0,12).forEach(([v,i],j)=>{const X=px+8+(j%2)*(pw/2-4),Y=py+64+(j>>1)*44;btn(X,Y,pw/2-12,40,'',()=>phDistGo(i));drawIcon(v,X+4,Y+4,32);tx(cuiFit(phName(sBase(v)),pw/2-58,9),X+40,Y+17,'#fff',9);tx('x'+qty(v),X+40,Y+31,'#ffe060',9);if(inR(X,Y,pw/2-12,40))tip=phTip(sBase(v))});
  if(B.ph==='ddone'&&B.out){const Y=py+ph-40-B.out.length*46;tx('YOU GOT',px+pw/2,Y-8,'#ffd860',11,'center');B.out.forEach((o,j)=>{const X=px+8,Yj=Y+j*46;inset(X,Yj,pw-16,42,'#241a10');drawIcon(o,X+4,Yj+3,36);tx(cuiFit(phName(sBase(o)),pw-70,10),X+46,Yj+17,'#fff',10);tx('x'+qty(o)+'  ·  '+phVals(sBase(o)).map(([f,v])=>phVal(f,v)).join(', '),X+46,Yj+32,'#bfe8a0',9);if(inR(X,Yj,pw-16,42))tip=phTip(sBase(o))})}return}
 tx('HEAT',px+10,py+18,'#ffd860',10);const gx=px+10,gw=pw-20,gy=py+26;for(let b=0;b<5;b++){const X=gx+b*gw/5;ctx.fillStyle=b===d.b?'#a8862a':'#2a2418';ctx.fillRect(X+1,gy,gw/5-2,16);tx(PHHN[b],X+gw/10,gy+30,b===d.b?'#ffd860':'#999',8,'center')}
 ctx.fillStyle='#fff';const hx=gx+cl(d.n+.5,0,5)/5*gw;ctx.fillRect(hx-1.5,gy-4,3,24);
 btn(px+10,gy+42,(pw-30)/2,26,'- Damp',()=>{d.f=Math.max(0,d.f-.6)},'#2a3a5a');btn(px+20+(pw-30)/2,gy+42,(pw-30)/2,26,'Stoke +',()=>{d.f=Math.min(4.5,d.f+.6)},'#6a3a1a');
 tx('In the band: '+Math.round(d.ok/Math.max(.1,d.t)*100)+'%',px+pw/2,gy+92,'#e8dcc0',11,'center');inset(px+10,gy+102,pw-20,10);ctx.fillStyle='#c8a028';ctx.fillRect(px+11,gy+103,(pw-22)*d.t/7,8)}
/* the barrel's screen: four casks */
function phBarrelUI(x,y,w,h){const now=Date.now();tx('Your casks (shared between every barrel you use). Mead-like potions finish here, even while you are away.',x+w/2,y+70,'#c8b890',10,'center');
 for(let j=0;j<PHCASK;j++){const X=x+24+j*186,Y=y+86,c=G.ph.bar[j];inset(X,Y,170,200,'#1c140c');
  ctx.fillStyle='#6a4424';ctx.beginPath();ctx.ellipse(X+85,Y+80,52,62,0,0,7);ctx.fill();ctx.fillStyle='#4a2e16';for(const yy of [-34,0,34]){ctx.fillRect(X+33,Y+80+yy-3,104,6)}ctx.fillStyle='#8a5e34';ctx.beginPath();ctx.ellipse(X+85,Y+80,30,58,0,0,7);ctx.fill(); /* the cask */
  if(!c){tx('Empty',X+85,Y+170,'#998',11,'center');continue}const r=phRec(c.id),left=c.end-now;drawIcon(c.id,X+67,Y+60,36);tx(r.n,X+85,Y+160,'#fff',10,'center');
  if(left>0){tx('Ready in '+fmtT(left/1000),X+85,Y+178,'#e8dcc0',10,'center')}else btn(X+20,Y+168,130,24,'Draw it off ('+c.n+')',()=>phUncask(j),'#3a6a30')}
 const L=G.inv.map((v,i)=>[v,i]).filter(([v])=>phIsPot(v)&&phM(sBase(v))===9);tx(L.length?'Click a brew to seal it in a cask:':'No unfermented brews in your bag (brew a mead-like potion at a cauldron first).',x+w/2,y+312,'#e8dcc0',11,'center');
 L.slice(0,8).forEach(([v,i],j)=>{const X=x+40+j*90,Y=y+326;btn(X,Y,80,70,'',()=>phCask(i));drawIcon(v,X+22,Y+6,36);tx('x'+qty(v),X+40,Y+60,'#ffe060',9,'center');if(inR(X,Y,80,70))tip=phTip(sBase(v))});
 ctx.fillStyle='rgba(10,6,2,.75)';ctx.fillRect(x+12,y+h-34,w-24,24);tx(BRW.msg,x+w/2,y+h-17,'#f4e8c8',11,'center')}
/* the journal: every potion you've found (and blank pages for the rest) */
function drawPhJ(){const [x,y,w,h]=CUIR,pp=8,pgs=Math.ceil(PHR.length/pp);PHJ.pg=cl(PHJ.pg,0,pgs-1);BT=BT.filter(b=>b.x>=W);if(inR(x,y,w,h))tip=null;
 ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#d8c8a0';ctx.fillRect(x,y,w,h);ctx.fillStyle='#c0ae84';ctx.fillRect(x+w/2-3,y,6,h);ctx.strokeStyle='#5a3a1e';ctx.lineWidth=6;ctx.strokeRect(x+3,y+3,w-6,h-6);TXF=1;try{
 const found=PHR.filter(r=>G.ph.j[r.k]).length;tx("BREWER'S JOURNAL",x+w/2,y+28,'#3a2410',16,'center');tx(found+' of '+PHR.length+' potions found  ·  Pharmacology '+phLv(),x+w/2,y+46,'#5a4428',10,'center');
 btn(x+w-34,y+10,24,22,'X',()=>{PHJ=null},'#6a2a1a');btn(x+16,y+10,28,22,'<',()=>{PHJ.pg--},null,PHJ.pg<1);btn(x+50,y+10,28,22,'>',()=>{PHJ.pg++},null,PHJ.pg>=pgs-1);tx((PHJ.pg+1)+'/'+pgs,x+96,y+26,'#3a2410',10);
 PHR.slice(PHJ.pg*pp,PHJ.pg*pp+pp).forEach((r,j)=>{const X=x+20+(j%2)*(w/2),Y=y+62+(j>>1)*92,k=G.ph.j[r.k],cw=w/2-40;
  if(!k){ctx.globalAlpha=.25;phIcon('O:'+r.k+':100:300:0',X,Y,44);ctx.globalAlpha=1;ctx.fillStyle='rgba(58,36,16,.5)';ctx.fillRect(X+52,Y+10,120,10);
   tx(phLv()>=r.lv?'Not found yet':'Pharmacology '+r.lv,X+52,Y+38,'#6a5030',10);tx(phLv()>=r.lv?'Starts with '+HERBS[r.h].n.toLowerCase()+'...':'',X+52,Y+54,'#7a6040',9);return}
  phIcon('O:'+r.k+':100:300:0',X,Y,44);tx(r.n,X+52,Y+14,'#3a2410',12);tx(HERBS[r.h].n+' + '+iName(r.r).toLowerCase()+'  ('+PHHN[PHHERB[r.h]].toLowerCase()+')',X+52,Y+30,'#5a4428',9);
  tx(r.fx.map(f=>PHFX[f][0]).join(' + ')+(r.f?'  ·  ferment':'')+(r.x?'  ·  elixir':''),X+52,Y+44,'#2a5a2a',9);tx('Brewed '+k.n+'x  ·  best '+k.b+'%  ·  level '+r.lv,X+52,Y+58,'#6a5030',9);
  if(inR(X,Y,cw,80))tip=[r.n,'Recipe: '+HERBS[r.h].n+' + '+iName(r.r),'Step 1 wants it '+PHHN[PHHERB[r.h]].toLowerCase(),phMax(r)>3?'Complex: up to 4 steps':'Basic: 2 steps']})}finally{TXF=0}}
/* the skill guide's list */
function phUnlocks(){const L=PHR.map(r=>[r.lv,G.ph&&G.ph.j[r.k]?r.n+' ('+r.fx.map(f=>PHFX[f][0].toLowerCase()).join(' + ')+')':'A potion to discover (it starts with '+HERBS[r.h].n.toLowerCase()+')',r.f?'Brew it, then ferment it in a barrel':r.x?'An elixir: a rare kind of its own':'Brew it at a cauldron']);
 [15,30,45,60,75].forEach(l=>L.push([l,(3+Math.floor(l/15))+' doses from one brew; brews go quicker','Comes with the level']));L.push([1,'Veylin the apothecary, up in the elven town','His workshop: a cauldron, a distiller and a fermenting barrel. Barnaby sells them for your crafting room']);return L}
/* ---- in the world: Veylin's workshop ---- */
T3M.cauldron=()=>{const F=J3(lat3(0,0,0,26,24,4,12,'#5a5450'));for(let i=0;i<10;i++){const a=i*.63;F.push(...sph3(Math.cos(a)*22,3,Math.sin(a)*22,5,'#6a6460',{n:5,m:3}))}
 for(const r of [-.5,.5,0])F.push(...grp3({y:5,ry:r,rz:Math.PI/2},lat3(0,-16,0,2.6,2.6,32,6,'#6a4424')));
 for(let i=0;i<3;i++){const a=i*2.09;F.push(...grp3({x:Math.cos(a)*14,z:Math.sin(a)*14,rz:Math.cos(a)*.25,rx:-Math.sin(a)*.25},box3(-1.2,0,-1.2,1.2,16,1.2,'#26262c')))}
 F.push(...lat3(0,14,0,12,19,8,14,'#2a2a32'),...lat3(0,22,0,19,17,6,14,'#30303a'),...lat3(0,28,0,17,16,3,14,'#3a3a44'),...lat3(0,30.5,0,15.5,15.5,.6,14,'#5ac890',{e:1}));
 F.push(...grp3({x:6,y:30,z:-4,rz:-.5},lat3(0,0,0,.9,.9,24,5,'#8a5a30')));return F};
T3M.distill=()=>J3(box3(-28,0,-12,28,14,12,'#6a4430'),box3(-30,14,-14,30,16,14,'#8a5e34'),lat3(-12,16,0,10,10,2,10,'#5a3a2a'),sph3(-12,26,0,10,'#c8803a',{n:10,m:6}),lat3(-12,34,0,4,2,8,8,'#b8703a'),
 grp3({x:-8,y:40,rz:-1},lat3(0,0,0,1.4,1.4,24,6,'#c8803a')),...[0,1,2,3].map(i=>grp3({x:16,y:22+i*4},lat3(0,0,0,6,6,1.4,10,'#a8602a'))),lat3(16,16,0,1,1,6,6,'#a8602a'),
 lat3(20,16,6,5,3,8,10,'#c8e8f8'),lat3(20,16.2,6,4.2,2.6,3,10,'#8ae0b0',{e:1}));
T3M.phbarrel=()=>{const F=[];for(const [x,z] of [[-14,0],[14,0]]){F.push(...grp3({x,y:11,z,rx:Math.PI/2},lat3(0,-14,0,10,10,28,12,'#8a5e34')),...grp3({x,y:11,z,rx:Math.PI/2},lat3(0,-12,0,10.6,10.6,2,12,'#4a3a2a'),lat3(0,10,0,10.6,10.6,2,12,'#4a3a2a')),
 ...box3(x-1,4,z+14,x+1,6,z+17,'#a8a8b0'))}F.push(...grp3({y:30,ry:0},grp3({x:0,y:0,rx:Math.PI/2},lat3(0,-14,0,9,9,28,12,'#7a5030'))),...box3(-26,0,-12,26,2,12,'#5a3a1e'));return F};
const phBed3=c=>()=>{const F=J3(box3(-30,0,-12,30,6,12,'#6a4424'),box3(-28,5.5,-10,28,6.5,10,'#4a3020'));for(let i=0;i<8;i++){const x=-24+(i%4)*16,z=i<4?-5:5;F.push(...lat3(x,6,z,.6,.6,6,4,'#3a6a2a'),...sph3(x,13,z,3.4,i%2?c:'#4a8a3a',{n:6,m:4}))}return F};
const phRack3=()=>{const F=J3(grp3({x:-24,rz:.18},box3(-1.4,0,-1.4,1.4,34,1.4,'#6a4424')),grp3({x:24,rz:-.18},box3(-1.4,0,-1.4,1.4,34,1.4,'#6a4424')),box3(-24,32,-1,24,34,1,'#7a5030'));
 HERBS.slice(0,6).forEach((hb,i)=>F.push(...lat3(-18+i*7.2,22,0,.4,.4,10,4,'#c8b080'),...sph3(-18+i*7.2,20,0,2.6,hb.c,{sy:1.6,n:6,m:4})));return F};
const phRing=(x,y)=>{G3();ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,44,44*SP3,0,0,7);ctx.stroke()};
function phWorld(){if(!V3W)return;const o=WO[28],t=performance.now()/1000;
 const L=[{k:'phcaul',x:WST.cauldron.x,y:WST.cauldron.y,sh:22,mk:T3M.cauldron,lab:'CAULDRON',lh:46},{k:'phdist',x:WST.distill.x,y:WST.distill.y,sh:22,mk:T3M.distill,lab:'DISTILLER',lh:56},
  {k:'phbar',x:WST.barrel.x,y:WST.barrel.y,sh:24,mk:T3M.phbarrel,lab:'FERMENTING BARREL',lh:50},{k:'phrack',x:1284,y:1268,sh:10,mk:phRack3}];
 stand3(ELZ,L);
 const c=WST.cauldron;UP3.push({wx:o[0]+c.x,wy:o[1]+c.y+1,f:()=>{OX3=o[0];OY3=o[1];U3(c.x,c.y);const g=ctx.createRadialGradient(c.x,c.y,4,c.x,c.y,60);g.addColorStop(0,'rgba(255,150,60,'+(.25+.06*Math.sin(t*9))+')');g.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=g;ctx.fillRect(c.x-60,c.y-60,120,120);
  for(let i=0;i<4;i++){const k=(t*.3+i/4)%1;ctx.fillStyle='rgba(160,240,190,'+(.3*(1-k))+')';ctx.beginPath();ctx.arc(c.x+Math.sin(i*2+t)*8,c.y-32*ZM-k*60*ZM,(4+k*10)*ZM,0,7);ctx.fill()}
  if(nearStation()==='cauldron')phRing(c.x,c.y)}});
 for(const k of ['distill','barrel']){const s=WST[k];if(nearStation()===k)UP3.push({wx:o[0]+s.x,wy:o[1]+s.y,f:()=>{OX3=o[0];OY3=o[1];phRing(s.x,s.y)}})}}

/* Veylin's shop: vials and the travelling cauldron; he buys potions and herbs (BUYS.ap) */
function phPrice(id){if(id.startsWith('O:kit'))return 25000;const r=phRec(id);if(!r)return 0;return Math.max(5,Math.round((40+r.lv*15)*(r.x?3:1)*phP(id)/100*(phM(id)===9?.6:1)/5)*5)}
const APOS=[['F:vial',20,'Empty vials: one for each dose you bottle'],['O:kit:0:0:0',25000,'Brew at any fire, anywhere: where you brew changes the potion']];
function apoBuy(id,c,n){for(let i=0;i<n;i++){if(cash()<c)return note('Not enough coins.',2);if(!invAdd(id))return note('Your inventory is full!',2);spend(c);G.log[id]=1}sfx('coin');save()}
function shopApo(){APOS.forEach(([id,c,d],k)=>{const x=40+k*370,y=96;card(x,y,350,96);drawIcon(id,x+10,y+12,48);tx(iName(id),x+70,y+26,'#fff',13);wrap(d,36).forEach((l,j)=>tx(l,x+70,y+44+j*13,'#c8b890',10));
  btn(x+70,y+64,110,24,'Buy 1: '+c.toLocaleString(),()=>apoBuy(id,c,1),'#3a5a30',cash()<c);if(id==='F:vial')btn(x+188,y+64,140,24,'Buy 10: '+(c*10).toLocaleString(),()=>apoBuy(id,c,10),'#3a5a30',cash()<c*10)});
 const x=40,y=210;card(x,y,720,250);tx('BREWING',x+360,y+24,'#ffd860',13,'center');
 ['My workshop is yours: the cauldron, the distiller and the barrel stand right outside. Nothing is written down for you:','mix a herb with a partner and see what happens. Every potion you find goes in your journal for good.','',
  '1. Light the fire with a log. Each wood burns at its own heat; magic and elder logs burn hottest.','2. Add a herb and its partner at the heat the herb likes, just as the boil rolls hardest.',
  '3. That is a potion already. Add more for strength or length, stir it smooth (longer, weaker) or leave it lumpy.','4. Bottle it: one vial for each dose, up to 8 as you learn.','',
  'Where you brew matters. Here in the grove, magic potions come out stronger.'].forEach((l,i)=>tx(l,x+20,y+48+i*17,i>2&&i<7?'#e8dcc0':'#c8b890',10));
 btn(x+250,y+206,220,30,"Open your journal",()=>{if(!G.ph)G.ph={j:{},bf:[],bar:[],hk:{}};PHJ={pg:0}},'#3a2a48')}
var PHREADY=true;
