/* ===== the Silverbough Spire's uniques ===== (it2, 2026-12-14: "1a 2a 3a 4a 5a"). Five floors, each boss with its own set and a
   weapon (styles turn: bow, staff, blade, bow, sceptre), the last boss a cape as well. 1 in 20 per kill, like the dungeon bosses.
   The weapons attack fast; the bows' and staves' shots bounce off the arena's walls until they hit or run out (SPWX: 'style:tier' -> floor).
   The armour gives movement speed and HP regen (rg: HP a second, shared over the pieces like the other bonuses), and its tier's
   normal set bonus, a little less (fb, it2: "just less to compensate for the other buffs") */
const SPWX={},SPA0=ARMS.length;
[['ranged',['Briarstorm bow',45,20,70000],'#6aa83a',wQk(.9,{bn:1.6,d:'quick thorn arrows that bounce off the walls'})],
 ['magic',['Moonrebound staff',55,26,90000],'#c8d8ff',wQk(.91,{bn:1.8,hg:1,d:'quick moon orbs that bounce off the walls and burst'})],
 ['melee',['Galeleaf blade',65,30,120000],'#7ad8a8',wQk(.95,{lw:.68,d:'very fast slashes, each sending out a leaf-blade wave'})],
 ['ranged',['Starshot bow',80,37,160000],'#9ab8ff',wQk(.88,{bn:2.4,pc:1,hg:1,d:'fast star arrows that bounce and pierce a foe'})],
 ['magic',['Starfall sceptre',92,42,240000],'#ffe080',wQk(.88,{bn:2.8,cr:.05,d:'rapid star bolts that bounce off the walls and burst'})]].forEach(([s,w,c,a],f)=>{
 ITEMS[s].push(w);TIERC[s].push(c);const i=ITEMS[s].length-1;SPWX[s+':'+i]=f;WATK[s+':'+i]=a});
const spW=(s,w)=>SPWX[s+':'+w]!=null,spWF=(s,w)=>SPWX[s+':'+w];
ARMS.push(
 {s:'ranged',n:'Thornweave',req:45,cost:60000,dmg:.3,mv:.1,rg:1,fb:.08,df:'magic',dv:.35,d:'+8% ranged damage',boss:'spb1',col:'#4a7a34',spr:1},
 {s:'magic',n:'Moonweave',req:55,cost:80000,dmg:.36,mv:.12,rg:1.5,fb:.1,df:'melee',dv:.25,d:'+10% magic damage',boss:'spb2',col:'#a8b8e8',spr:2},
 {s:'melee',tk:.15,hpb:.15,n:'Duskleaf',req:65,cost:110000,dmg:.38,mv:.14,rg:2,fb:.12,df:'ranged',dv:.45,d:'+12% melee damage',boss:'spb3',col:'#3a6a58',spr:3},
 {s:'ranged',n:'Starweave',req:80,cost:150000,dmg:.42,mv:.16,rg:2.5,fb:.14,df:'magic',dv:.48,d:'+14% ranged damage',boss:'spb4',col:'#34449a',spr:4},
 {s:'magic',n:'Starfall Regalia',req:92,cost:220000,dmg:.46,mv:.18,rg:3,fb:.16,df:'melee',dv:.35,d:'+16% magic damage',boss:'spb5',col:'#ece4c8',spr:5});
for(let i=SPA0;i<ARMS.length;i++)ARMS[i].r0=ARMS[i].req;
PN.push(['Thornweave hood','Thornweave tunic','Thornweave leggings'],['Moonweave circlet','Moonweave robe top','Moonweave robe bottom'],
 ['Duskleaf helm','Duskleaf cuirass','Duskleaf greaves'],['Starweave coif','Starweave body','Starweave chaps'],['Starfall crown','Starfall robe top','Starfall robe bottom']);
{const W_=['w:ranged:'+(ITEMS.ranged.length-2),'w:magic:'+(ITEMS.magic.length-2),'w:melee:'+(ITEMS.melee.length-1),'w:ranged:'+(ITEMS.ranged.length-1),'w:magic:'+(ITEMS.magic.length-1)];
 for(let f=0;f<5;f++){const a=SPA0+f;BOSSDROP['spb'+(f+1)]=['a:'+a+':0','a:'+a+':1','a:'+a+':2',W_[f]]}}
BCAPE.push({n:'Starfall cape',boss:'spb5',col:'#2a3a7a',dmg:.06,dv:.06,hpb:.06,mv:.06,rg:1.5,pr:5,sm:3});
BOSSDROP.spb5.push('d:b:'+(BCAPE.length-1));BCROLL.spb5=['d:b:'+(BCAPE.length-1),1/20]; /* the cape: its own 1 in 20 each kill, until you own it */
/* the Magma set (it2, 2026-12-15): bought with the Magma Behemoth's points. It counts as the mining, smithing AND crafting set, and makes you faster */
const MAGSET=ARMS.length,MAGK=['mine','smith','craft'];
ARMS.push({s:'magma',skill:1,n:'Magma',req:1,cost:3000,mv:.1,d:'+15% Mining, Smithing and Crafting XP, 10% chance of 2x, +10% move speed',col:'#b83a12',r0:1});
PN.push(['Magma visor','Magma forgeplate','Magma greaves']);SKSET.magma=MAGSET;
/* the spire's grounds, north of the elven town (zone 28 units): the fence (but its gate) and the spire are solid; monsters keep out (inElfT) */
const SPG={x0:620,x1:1100,y0:530,y1:920,gw:44,sx:860,sy:660,sr:58},SPDX=860,SPDY=714; /* its door: up in the treetops (ELZ), on the ring round the spire (it2, 2026-12-15) */
const spIn=(x,y,m)=>x>SPG.x0-m&&x<SPG.x1+m&&y>SPG.y0-m&&y<SPG.y1+m;
function spBlk(x,y){const o=WO[28];if(!o)return false;const lx=x-o[0],ly=y-o[1];if(!spIn(lx,ly,10))return false;
 const dx=lx-SPG.sx,dy=ly-SPG.sy;if(dx*dx+dy*dy<SPG.sr*SPG.sr)return true; /* the spire */
 const t=7;if((lx<SPG.x0+t&&lx>SPG.x0-t)||(lx>SPG.x1-t&&lx<SPG.x1+t))return true;if(ly<SPG.y0+t&&ly>SPG.y0-t)return true;
 if(ly>SPG.y1-t&&ly<SPG.y1+t&&(lx<SPG.sx-SPG.gw||lx>SPG.sx+SPG.gw))return true;return false}
const DROP_RATE=1/20; /* chance per boss kill of one rare item */
/* bad luck (it2, 2026-12-06): until your first rare drop from a boss, each kill after the 20th is 1 better: the 21st 1 in 19,
   the 22nd 1 in 18 ... the 39th a sure drop. It rides in the kit (dc: the next kill's 1-in-N per dungeon) so every computer rolls alike */
const dryOf=i=>{const a=AREAS[i],L=(BOSSDROP[a.boss]||[]).filter(id=>!id.startsWith('d:b'));return !L.length||L.some(id=>G.log[id])?20:Math.max(1,Math.min(20,39-(G.kc[i]|0)))};
/* boss pets (item id e:<i>): one per boss and mini-boss. k / v: a small bonus, counted like an artifact's (some have
   none yet, for skills to come). a: the dungeon */
const PETS=[
 {t:'giant',n:'Mini hill giant',a:0,k:'mhp',v:.03,d:'+3% max HP'},
 {t:'gking',n:'Mini Goblin King',a:0,k:'coin',v:.05,d:'+5% coins from drops'},
 {t:'colossus',n:'Mini bone colossus',a:1,k:'mhp',v:.05,d:'+5% max HP'},
 {t:'lich',n:'Mini Lich Lord',a:1,k:'pr',v:.3,d:'+0.3 prayer per second'},
 {t:'brute',n:'Mini magma brute',a:2,k:'dmg',v:.03,d:'+3% damage, all styles'},
 {t:'drake',n:'Mini Drake Lord',a:2,k:'dmg',v:.05,d:'+5% damage, all styles'},
 {t:'frostq',n:'Mini Frost Queen',a:3,k:'pr',v:.4,d:'+0.4 prayer per second'},
 {t:'webq',n:'Mini Web Queen',a:4,k:'coin',v:.08,d:'+8% coins from drops'},
 {t:'serpent',n:'Mini Tide Serpent',a:5,k:'mhp',v:.08,d:'+8% max HP'},
 {t:'pharaoh',n:'Mini Sand Pharaoh',a:6,k:'coin',v:.1,d:'+10% coins from drops'},
 {t:'dknight',n:'Mini Shadow Knight',a:7,k:'dmg',v:.07,d:'+7% damage, all styles'},
 {t:'stormg',n:'Mini Storm Giant',a:8,k:'mhp',v:.1,d:'+10% max HP'},
 {t:'dragon',n:'Baby dragon',a:9,k:'dmg',v:.1,d:'+10% damage, all styles'},
 /* the deeper dungeons' mini-bosses (it2, 2026-12-06) */
 {t:'yeti',n:'Mini yeti',a:3,k:'pr',v:.2,d:'+0.2 prayer per second'},
 {t:'giantspider',n:'Mini giant spider',a:4,k:'coin',v:.04,d:'+4% coins from drops'},
 {t:'crabking',n:'Mini crab colossus',a:5,k:'mhp',v:.04,d:'+4% max HP'},
 {t:'sphinx',n:'Mini stone sphinx',a:6,k:'coin',v:.05,d:'+5% coins from drops'},
 {t:'darkhound',n:'Hellhound pup',a:7,k:'dmg',v:.03,d:'+3% damage, all styles'},
 {t:'rocgiant',n:'Mini cloud giant',a:8,k:'mhp',v:.05,d:'+5% max HP'},
 {t:'wyvern',n:'Baby wyvern',a:9,k:'dmg',v:.05,d:'+5% damage, all styles'},
 /* skill pets (it2, 2026-12-10): a chance (SKPET, skPetCh) on every fish, ore, log, catch, cook, bar and craft (SKPET). sk: their skill, +3% XP in it
    while out. s: how they fight; m: their 3D model (a little animal, SPET3) */
 {t:'@fish',sk:'fish',n:'Otter pup',a:-1,k:'sx',v:.03,d:'+3% Fishing XP',s:'melee',m:'otter'},
 {t:'@mine',sk:'mine',n:'Rock mole',a:-1,k:'sx',v:.03,d:'+3% Mining XP',s:'melee',m:'mole'},
 {t:'@wc',sk:'wc',n:'Beaver kit',a:-1,k:'sx',v:.03,d:'+3% Woodcutting XP',s:'melee',m:'beaver'},
 {t:'@hunt',sk:'hunt',n:'Fox cub',a:-1,k:'sx',v:.03,d:'+3% Hunter XP',s:'ranged',m:'fox'},
 {t:'@cook',sk:'cook',n:'Kitchen cat',a:-1,k:'sx',v:.03,d:'+3% Cooking XP',s:'melee',m:'cat'},
 {t:'@smith',sk:'smith',n:'Ember salamander',a:-1,k:'sx',v:.03,d:'+3% Smithing XP',s:'magic',m:'sala'},
 {t:'@craft',sk:'craft',n:'Thread squirrel',a:-1,k:'sx',v:.03,d:'+3% Crafting XP',s:'ranged',m:'squir'},
 {t:'@magma',sk:'magma',n:'Magma pup',a:-1,k:'sx',v:.03,d:'+3% Mining, Smithing and Crafting XP',s:'magic',m:'mpup'}, /* 1 in 200 each time the Magma Behemoth erupts (it2, 2026-12-15) */
 /* the mining and smithing bosses' pets (it2, 2026-12-22; skills/skill-bosses.js): 1 in 40 a win, sure on the 80th */
 {t:'@stone',sk:'mine',bp:1,n:'Pebble golem',a:-1,k:'sx',v:.05,d:'+5% Mining XP',s:'melee',m:'pgol'},
 {t:'@anvil',sk:'smith',bp:1,n:'Iron hound',a:-1,k:'sx',v:.05,d:'+5% Smithing XP',s:'melee',m:'ihnd'},
 /* the elven festival's prize (it2, 2026-12-24; world/festival.js) */
 {t:'@fest',sk:'fest',bp:1,n:'Festival fawn',a:-1,k:'coin',v:.05,d:'+5% coins from drops',s:'magic',m:'fawn'},
 /* the final boss's (it2, 2026-12-27): himself, small, in irons (fbPetDraw) */
 {t:'fone',n:'Mini Forgotten One',a:-1,k:'dmg',v:.12,d:'+12% damage, all styles'}
];
const petS=i=>PETS[i].s||T[PETS[i].t].s,petC=i=>PETS[i].sk?(SPETC[PETS[i].m]||'#888'):T[PETS[i].t].c;
const SPETC={otter:'#6a4a30',mole:'#3a3438',beaver:'#7a5030',fox:'#d0702a',cat:'#d89040',sala:'#c84a20',squir:'#b8602a',mpup:'#3a2a2e',pgol:'#7a7a74',ihnd:'#6a6e76',fawn:'#c08a50'};
/* skill pets' odds (it2, 2026-12-21): 1 in SKPET[0] at level 1 on the easiest thing, rising to 1 in SKPET[1] at the top level
   on the hardest, half by your level and half by what you work on (skPetCh). One you've had before: SKPXP of a level's XP, or SKPGP coins at the top level */
const SKPET=[1000,250],SKPXP=.25,SKPGP=25000;
const PET_RATE=[1/250,1/150]; /* it2 (2026-12-08): the same in every dungeon: a boss's pet 1 in 250, a mini-boss's 1 in 150 */
const PET_FONE=1/1000; /* it2 (2026-12-27): the Forgotten One's */
const petRate=t=>t==='fone'?PET_FONE:PET_RATE[T[t].boss?0:1];
const ARTS=[
 {n:'Cracked Amulet of Soul',cost:4500,d:'+0.6 prayer per second',k:'pr',v:.6,q:'Found it. Mostly legally.'},
 {n:'Mouldy Ring of Mending',cost:4500,d:'+0.5 HP per second',k:'rg',v:.5,q:'Slightly haunted. Works fine.'},
 {n:'Dented Rune of Fury',cost:9000,d:'+12% damage, all styles',k:'dmg',v:.12,q:'Do not ask where it is from.'},
 {n:'Lucky Coin (probably)',cost:6000,d:'+25% coins from drops',k:'coin',v:.25,q:'Heads I win, tails you lose.'},
 {n:'Idol of Vigour',cost:10500,d:'+20% max HP',k:'mhp',v:.2,q:'Hot. I mean warm. Warm!'},
 {n:'Skull of the Hunter',cost:7500,d:'+20% dmg vs your bounty task',k:'slay',v:.2,q:'Previous owner left in a hurry.'},
 {n:'Dreadhunter helm',cost:12000,d:'+25% dmg vs your bounty task',k:'slay',v:.25,q:'',sh:1}, /* it2 (2026-12-10): Sir Aldric's, for reputation; worn as an artifact */
 /* master stock (it2, 2026-12-06): unlocked with Sid's big order */
 {n:'Greater Rune of Fury',cost:45000,d:'+20% damage, all styles',k:'dmg',v:.2,q:'Not dented. I checked twice.',t2:1},
 {n:'Heart of the Mountain',cost:40000,d:'+35% max HP',k:'mhp',v:.35,q:'Still beating. That is normal.',t2:1},
 {n:"Saint's Reliquary",cost:35000,d:'+1.2 prayer per second',k:'pr',v:1.2,q:'The saint will not miss it.',t2:1},
 /* jewellery (it2, 2026-12-06): crafted from gold bars and cut gems, worn as artifacts; never in Sid's shop (jw: ring 'r' or amulet 'a', and its gem) */
 {n:'Sapphire ring',cost:3000,d:'+0.3 prayer per second',k:'pr',v:.3,jw:'r',g:'sapphire'},{n:'Sapphire amulet',cost:4500,d:'+15% coins from drops',k:'coin',v:.15,jw:'a',g:'sapphire'},
 {n:'Emerald ring',cost:6000,d:'+0.3 HP per second',k:'rg',v:.3,jw:'r',g:'emerald'},{n:'Emerald amulet',cost:8000,d:'+12% dmg vs your bounty task',k:'slay',v:.12,jw:'a',g:'emerald'},
 {n:'Ruby ring',cost:12000,d:'+6% damage, all styles',k:'dmg',v:.06,jw:'r',g:'ruby'},{n:'Ruby amulet',cost:15000,d:'+10% max HP',k:'mhp',v:.1,jw:'a',g:'ruby'},
 {n:'Diamond ring',cost:30000,d:'+10% damage, all styles',k:'dmg',v:.1,jw:'r',g:'diamond'},{n:'Diamond amulet',cost:35000,d:'+18% max HP',k:'mhp',v:.18,jw:'a',g:'diamond'},
 {n:'Wyrmstone ring',cost:70000,d:'+15% damage, all styles',k:'dmg',v:.15,jw:'r',g:'dragonstone'},{n:'Wyrmstone amulet',cost:80000,d:'+1.5 prayer per second',k:'pr',v:1.5,jw:'a',g:'dragonstone'},
 /* the region bosses' own (it2, 2026-12-10): a rare drop (bd), never sold in the shop */
 {n:'Crown of the Forgotten King',cost:60000,d:'+15% damage, all styles',k:'dmg',v:.15,q:'',bd:'rking'},{n:'Heartwood charm',cost:60000,d:'+1 HP per second',k:'rg',v:1,q:'',bd:'eboss'},{n:'Frozen heart',cost:75000,d:'+30% max HP',k:'mhp',v:.3,q:'',bd:'iboss'},
 {n:'Moonshadow veil',cost:70000,d:'+2 prayer per second',k:'pr',v:2,q:'',bd:'mboss'},{n:"Hag's eye",cost:70000,d:'+20% dmg vs your bounty task',k:'slay',v:.2,q:'',bd:'mhag'},{n:"Warden's leaf",cost:90000,d:'+18% damage, all styles',k:'dmg',v:.18,q:'',bd:'gboss'},
 {n:"Pharaoh's ankh",cost:100000,d:'+2 HP per second',k:'rg',v:2,q:'',bd:'dboss'},{n:'Ember heart',cost:120000,d:'+22% damage, all styles',k:'dmg',v:.22,q:'',bd:'vboss'},{n:"Blackbrine's compass",cost:140000,d:'+40% max HP',k:'mhp',v:.4,q:'',bd:'sboss'},
 {n:"Frost Wyrm's fang",cost:180000,d:'+25% damage, all styles',k:'dmg',v:.25,q:'',bd:'fwyrm'},
 /* the new world's region bosses (it2, 2026-12-14, 2b) */
 {n:"Varro's purse",cost:30000,d:'+20% coins from drops',k:'coin',v:.2,q:'',bd:'wboss'},{n:"Tide Queen's pearl",cost:65000,d:'+1.5 prayer per second',k:'pr',v:1.5,q:'',bd:'sqboss'},
 {n:"Admiral's spyglass",cost:95000,d:'+25% max HP',k:'mhp',v:.25,q:'',bd:'tboss'},{n:"Serpent's eye",cost:130000,d:'+20% damage, all styles',k:'dmg',v:.2,q:'',bd:'emboss'},
 {n:'Cinder heart',cost:140000,d:'+2.5 HP per second',k:'rg',v:2.5,q:'',bd:'cboss'},{n:"Gargoyle's wing",cost:170000,d:'+45% max HP',k:'mhp',v:.45,q:'',bd:'aboss'},
 {n:'Storm crown',cost:175000,d:'+24% damage, all styles',k:'dmg',v:.24,q:'',bd:'stboss'},{n:'Gale heart',cost:190000,d:'+3 prayer per second',k:'pr',v:3,q:'',bd:'gwboss'}
];
const CHEST=[{n:'Storage chest',cap:20,c:10000},{n:'Large chest',cap:40,c:40000},{n:'Treasure vault',cap:80,c:120000}]; /* it2 (2026-12-22, 3a): were 2,000 / 6,000 / 15,000 */

