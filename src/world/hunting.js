/* ---- hunting grounds: zn 2 North woods, 3 East plains, 4 South savanna, off the lakeside's north, east and south
   edges. Animals (A) are part of the world online: they wander, run off, fight back or attack, and respawn, all in
   the lockstep sim (seeded random, exact maths). Players hunt with their normal combat styles. ---- */
const ZONES=['Town square','The Lakeside','North woods','East plains','South savanna','The north road','The port','The bank square','Sea monster isle','The quarry','The mine: level 1','The mine: level 2','The mine: level 3','The mine: level 4','The forge','The workshop','The south trail','The coast road','The Dark Oak Forest','The old shaft','The woodlands','Goblin camp','The orc lands','Ancient Ruins','Elder Woods','Icewind Wilderness','Moonshadow Lake','The Mire','Elven Grove','The Blazing Desert','The Ember Volcano','Seafarer Isle','Frostpeak Mountains','Dawnwatch Keep','The essence mine','Windmere Plains','Sapphire Isles','Tidewall Ruins','Emerald Reach','Cinderwood','Ashen Cliffs','Stormreach Isles','Frostgale Isles'];
for(const [i,q] of WLD.entries())ZONES[43+i]=typeof q[2]==='string'?WREGN[+q[2].slice(1)][0]:(CTYN[q[2]||gCt(...PW(q[0],q[1]))]||'The wild country');ZONES[RLM]='The Forgotten Realm';for(let f=0;f<3;f++)ZONES[DKM+f]='The Dark Oak mine: floor '+(f+1);ZONES[MGZ]='The Magma Hollow';ZONES[DPZ]='The Gloamdeep';ZONES[SKZ]='The Stone Hall';ZONES[ELZ]='The elven town'; /* the wild country: its region's or its country's name */
/* b: flee (runs when hit, never attacks), def (fights back when hit), agg (attacks on sight).
   lv: the Hunter level needed to hurt it. xp: Hunter XP for the kill. p: what Pip pays for its hide (meat: half) */
const BIGB=['boar','wolf','bear','lion','rhino','orc','orca','orcw'];
/* it2 (2026-12-08): out on the surface, an enemy leaves you alone once your combat level is above its level (cl, or an animal's level);
   not mini-bosses and bosses, and not down in the mines (bats, vampires, werewolves, the shaft's monsters) */
const UNDER=CVZ,calm=(d,z,p)=>inElfT(z,p.x,p.y)||!d.mb&&!UNDER(z)&&(p.kit.cl||1)>(d.cl||(d.mon?99:d.lv)); /* animals that drop big bones */
const ANI={
 rabbit:{n:'Rabbit',lv:1,xp:20,hp:5,d:0,sp:120,r:7,b:'flee',c:'#a89878',p:30,hide:'fur'},
 fox:{n:'Fox',lv:5,xp:44,hp:12,d:2,sp:110,r:9,b:'def',c:'#d0702a',p:70,hide:'fur'},
 deer:{n:'Deer',lv:10,xp:70,hp:20,d:0,sp:130,r:13,b:'flee',c:'#9a6a3a',p:130,hide:'hide'},
 bat:{n:'Bat',lv:15,xp:90,hp:14,d:2,sp:150,r:8,b:'flee',c:'#4a3a4a',p:180,hide:'wing'}, /* the mine (it2): box traps catch them */
 boar:{n:'Boar',lv:20,xp:110,hp:40,d:5,sp:95,r:13,b:'def',c:'#5a4030',p:240,hide:'hide'},
 wolf:{n:'Wolf',lv:22,xp:170,hp:55,d:7,sp:125,r:12,b:'agg',c:'#8a8a90',p:380,hide:'pelt'},
 bear:{n:'Bear',lv:30,xp:260,hp:120,d:12,sp:85,r:18,b:'agg',c:'#4a3020',p:650,hide:'pelt'},
 lion:{n:'Lion',lv:40,xp:380,hp:170,d:16,sp:120,r:16,b:'agg',c:'#d0a050',p:950,hide:'pelt'},
 rhino:{n:'Rhino',lv:50,xp:600,hp:320,d:24,sp:100,r:22,b:'agg',c:'#8a8a84',p:1500,hide:'hide'}
 /* the mine's monsters (it2): not hunted (no meat or hide, not in traps or contracts); they attack only if you come close (semi).
    lv 1, so anyone can fight them. Every kill may drop a lantern part (1 in 10) or lamp oil */
 ,vampire:{n:'Vampire',lv:1,xp:0,hp:90,d:12,sp:95,r:12,b:'semi',c:'#2a1420',p:0,hide:'fang',mon:1},
 werewolf:{n:'Werewolf',lv:1,xp:0,hp:160,d:18,sp:120,r:16,b:'semi',c:'#5a4a3a',p:0,hide:'claw',mon:1}
 /* the old shaft's (it2, 2026-12-07): level 80 monsters, attacking if you come close; lamp oil and the odd gem */
 ,ghoul:{n:'Ghoul (lvl 80)',lv:1,xp:0,hp:520,d:30,sp:100,r:14,b:'semi',c:'#5a6a58',p:0,hide:'claw',mon:1},
 wraith:{n:'Wraith (lvl 80)',lv:1,xp:0,hp:440,d:34,sp:135,r:13,b:'semi',c:'#4a3a6a',p:0,hide:'fang',mon:1},
 troll:{n:'Cave troll (lvl 80)',lv:1,xp:0,hp:900,d:40,sp:80,r:20,b:'semi',c:'#6a5e4a',p:0,hide:'claw',mon:1},
 /* the Dark Oak Forest's tree ents (it2): level 30, slow, attacking if you come close; now and then a dark oak log */
 ent:{n:'Tree ent (lvl 30)',lv:1,xp:0,hp:320,d:15,sp:55,r:20,b:'semi',c:'#4a3a24',p:0,hide:'claw',mon:1,cl:30},
 /* goblins (it2, 2026-12-08): the woodlands (lvl 5, 10) and the goblin camp (10, 20, 30). They go for you if you come close, unless your
    combat level is above theirs (cl). Combat XP and bones, coins, and a goblin ear 1 in 10 */
 gob5:{n:'Goblin (lvl 5)',lv:1,xp:0,hp:40,d:4,sp:85,r:11,b:'semi',c:'#5aa83a',p:0,hide:'ear',mon:1,gob:1,cl:5},
 gob10:{n:'Goblin warrior (lvl 10)',lv:1,xp:0,hp:80,d:7,sp:85,r:12,b:'semi',c:'#4a9a3a',p:0,hide:'ear',mon:1,gob:1,cl:10},
 gob20:{n:'Goblin raider (lvl 20)',lv:1,xp:0,hp:170,d:11,sp:95,r:12,b:'semi',c:'#3a8a2a',p:0,hide:'ear',mon:1,gob:1,cl:20},
 gob30:{n:'Goblin brute (lvl 30)',lv:1,xp:0,hp:330,d:16,sp:70,r:17,b:'semi',c:'#3a7a2a',p:0,hide:'ear',mon:1,gob:1,cl:30},
 /* it2 (2026-12-08): goblin archers (a vine string 1 in 10) and the goblin ravager, the camp's lvl 20 mini-boss (every goblin drop 1 in 5) */
 goba:{n:'Goblin archer (lvl 10)',lv:1,xp:0,hp:70,d:6,sp:85,r:11,b:'semi',c:'#5aa83a',p:0,hide:'ear',mon:1,gob:1,cl:10,rng:150},
 gobr:{n:'Goblin ravager (lvl 20)',lv:1,xp:0,hp:650,d:15,sp:90,r:20,b:'agg',c:'#3a6a2a',p:0,hide:'ear',mon:1,gob:1,cl:20,mb:1},
 /* orcs (it2, 2026-12-08): the orc lands. Orcs and orc archers (who shoot from range: rng) lvl 20, and the orc warlord, a lvl 45 mini-boss (mb) who
    always attacks and comes back 2 minutes after he falls. Coins and bones; teeth, bowstrings and hearts (orcDrop) */
 orc:{n:'Orc (lvl 20)',lv:1,xp:0,hp:190,d:12,sp:90,r:14,b:'semi',c:'#ecbcb2',p:0,hide:'tooth',mon:1,orc:1,cl:20},
 orca:{n:'Orc archer (lvl 20)',lv:1,xp:0,hp:150,d:10,sp:90,r:13,b:'semi',c:'#f0c4ba',p:0,hide:'tooth',mon:1,orc:1,cl:20,rng:170},
 orcw:{n:'Orc warlord (lvl 45)',lv:1,xp:0,hp:1400,d:28,sp:85,r:20,b:'agg',c:'#e4aea4',p:0,hide:'tooth',mon:1,orc:1,cl:45,mb:1},
 /* the wide world's first regions (it2, 2026-12-10: Ruins 15-30, Elder Woods 25-40, Icewind 35-50; each with a roaming region boss, mb).
    rg: the region, for their drops (coins, bones, the region's material, and the boss's own artifact now and then) */
 rskel:{n:'Skeleton guard (lvl 18)',lv:1,xp:0,hp:170,d:11,sp:90,r:12,b:'semi',c:'#d8d4c0',p:0,hide:'claw',mon:1,cl:18,rg:'ruin'},
 rarch:{n:'Skeleton archer (lvl 22)',lv:1,xp:0,hp:150,d:11,sp:90,r:12,b:'semi',c:'#d8d4c0',p:0,hide:'claw',mon:1,cl:22,rg:'ruin',rng:170},
 rgolem:{n:'Stone golem (lvl 28)',lv:1,xp:0,hp:380,d:16,sp:60,r:18,b:'semi',c:'#7a7a74',p:0,hide:'claw',mon:1,cl:28,rg:'ruin',big:1},
 rking:{n:'The Forgotten King (lvl 35)',lv:1,xp:0,hp:1700,d:24,sp:85,r:20,b:'agg',c:'#c8a040',p:0,hide:'claw',mon:1,cl:35,rg:'ruin',mb:1,big:1},
 ewolf:{n:'Elder wolf (lvl 28)',lv:1,xp:0,hp:260,d:15,sp:125,r:13,b:'semi',c:'#4a4458',p:0,hide:'fang',mon:1,cl:28,rg:'elder'},
 etree:{n:'Treant (lvl 35)',lv:1,xp:0,hp:480,d:19,sp:55,r:20,b:'semi',c:'#3a2c40',p:0,hide:'claw',mon:1,cl:35,rg:'elder',big:1},
 eelf:{n:'Dark elf archer (lvl 38)',lv:1,xp:0,hp:300,d:18,sp:95,r:12,b:'semi',c:'#8a7aa0',p:0,hide:'claw',mon:1,cl:38,rg:'elder',rng:170},
 eboss:{n:'The Elder Treant (lvl 45)',lv:1,xp:0,hp:2300,d:30,sp:60,r:24,b:'agg',c:'#3a2c40',p:0,hide:'claw',mon:1,cl:45,rg:'elder',mb:1,big:1},
 iwolf:{n:'Ice wolf (lvl 38)',lv:1,xp:0,hp:360,d:20,sp:130,r:13,b:'semi',c:'#d8e4ee',p:0,hide:'fang',mon:1,cl:38,rg:'ice'},
 itroll:{n:'Frost troll (lvl 45)',lv:1,xp:0,hp:700,d:26,sp:75,r:19,b:'semi',c:'#8ab0c8',p:0,hide:'claw',mon:1,cl:45,rg:'ice',big:1},
 iyeti:{n:'Yeti (lvl 50)',lv:1,xp:0,hp:820,d:30,sp:90,r:20,b:'semi',c:'#eef2f6',p:0,hide:'claw',mon:1,cl:50,rg:'ice',big:1},
 iboss:{n:'The Frost Troll King (lvl 55)',lv:1,xp:0,hp:3000,d:38,sp:80,r:24,b:'agg',c:'#6a9ac0',p:0,hide:'claw',mon:1,cl:55,rg:'ice',mb:1,big:1},
 /* part 3 (it2, 2026-12-10: Moonshadow Lake 30-45, The Mire 35-50, Elven Grove 45-60). mag: they fight with magic (weak to ranged) */
 mwere:{n:'Werewolf (lvl 32)',lv:1,xp:0,hp:320,d:17,sp:120,r:13,b:'semi',c:'#3a3448',p:0,hide:'fang',mon:1,cl:32,rg:'moon'},
 mwisp:{n:"Will-o'-wisp (lvl 36)",lv:1,xp:0,hp:260,d:18,sp:80,r:11,b:'semi',c:'#a0c0ff',p:0,hide:'claw',mon:1,cl:36,rg:'moon',rng:180,mag:1},
 mserp:{n:'Lake serpent (lvl 42)',lv:1,xp:0,hp:560,d:22,sp:70,r:18,b:'semi',c:'#2a4a7a',p:0,hide:'claw',mon:1,cl:42,rg:'moon',big:1},
 mboss:{n:'The Moonshadow Wraith (lvl 50)',lv:1,xp:0,hp:2600,d:33,sp:85,r:22,b:'agg',c:'#6a7ab0',p:0,hide:'claw',mon:1,cl:50,rg:'moon',mb:1,big:1,mag:1},
 mzomb:{n:'Bog zombie (lvl 36)',lv:1,xp:0,hp:420,d:19,sp:55,r:13,b:'semi',c:'#5a6a3a',p:0,hide:'claw',mon:1,cl:36,rg:'mire'},
 mlurk:{n:'Swamp lurker (lvl 42)',lv:1,xp:0,hp:520,d:23,sp:90,r:14,b:'semi',c:'#4a5a2a',p:0,hide:'claw',mon:1,cl:42,rg:'mire'},
 mleech:{n:'Giant leech (lvl 47)',lv:1,xp:0,hp:620,d:25,sp:60,r:16,b:'semi',c:'#3a2a24',p:0,hide:'claw',mon:1,cl:47,rg:'mire',big:1},
 mhag:{n:'The Bog Hag (lvl 55)',lv:1,xp:0,hp:2900,d:36,sp:75,r:20,b:'agg',c:'#4a6a2a',p:0,hide:'claw',mon:1,cl:55,rg:'mire',mb:1,big:1,mag:1,rng:200},
 gelf:{n:'Elf ranger (lvl 48)',lv:1,xp:0,hp:480,d:25,sp:105,r:12,b:'semi',c:'#3a7a3a',p:0,hide:'claw',mon:1,cl:48,rg:'grove',rng:190},
 gmage:{n:'Elf mage (lvl 52)',lv:1,xp:0,hp:460,d:27,sp:95,r:12,b:'semi',c:'#e8f0e0',p:0,hide:'claw',mon:1,cl:52,rg:'grove',rng:190,mag:1},
 gguard:{n:'Grove guardian (lvl 58)',lv:1,xp:0,hp:980,d:33,sp:60,r:20,b:'semi',c:'#5a7a3a',p:0,hide:'claw',mon:1,cl:58,rg:'grove',big:1},
 gboss:{n:'The Elven Warden (lvl 65)',lv:1,xp:0,hp:3600,d:42,sp:95,r:22,b:'agg',c:'#c8a840',p:0,hide:'claw',mon:1,cl:65,rg:'grove',mb:1,big:1},
 /* part 4 (it2, 2026-12-10: the Blazing Desert 50-65, the Ember Volcano 60-75, Seafarer Isle 70-85) */
 dscorp:{n:'Giant scorpion (lvl 52)',lv:1,xp:0,hp:560,d:27,sp:110,r:14,b:'semi',c:'#c8a040',p:0,hide:'claw',mon:1,cl:52,rg:'sand'},
 dmummy:{n:'Mummy (lvl 58)',lv:1,xp:0,hp:820,d:31,sp:60,r:15,b:'semi',c:'#d8c8a0',p:0,hide:'claw',mon:1,cl:58,rg:'sand'},
 dpriest:{n:'Sand priest (lvl 62)',lv:1,xp:0,hp:600,d:33,sp:85,r:12,b:'semi',c:'#e8e0c8',p:0,hide:'claw',mon:1,cl:62,rg:'sand',rng:190,mag:1},
 dboss:{n:'The Sand Pharaoh (lvl 70)',lv:1,xp:0,hp:4200,d:46,sp:85,r:22,b:'agg',c:'#e8c040',p:0,hide:'claw',mon:1,cl:70,rg:'sand',mb:1,big:1,mag:1},
 vimp:{n:'Fire imp (lvl 62)',lv:1,xp:0,hp:560,d:32,sp:130,r:11,b:'semi',c:'#e8602a',p:0,hide:'claw',mon:1,cl:62,rg:'volc'},
 vgolem:{n:'Magma golem (lvl 68)',lv:1,xp:0,hp:1100,d:38,sp:55,r:20,b:'semi',c:'#4a3028',p:0,hide:'claw',mon:1,cl:68,rg:'volc',big:1},
 vdrake:{n:'Fire drake (lvl 72)',lv:1,xp:0,hp:900,d:40,sp:90,r:16,b:'semi',c:'#c85a20',p:0,hide:'claw',mon:1,cl:72,rg:'volc',rng:190,mag:1,big:1},
 vboss:{n:'The Ember Drake (lvl 80)',lv:1,xp:0,hp:5200,d:52,sp:90,r:26,b:'agg',c:'#c83a1a',p:0,hide:'claw',mon:1,cl:80,rg:'volc',mb:1,big:1,mag:1,rng:210},
 spir:{n:'Pirate (lvl 72)',lv:1,xp:0,hp:950,d:41,sp:105,r:13,b:'semi',c:'#c83030',p:0,hide:'claw',mon:1,cl:72,rg:'isle'},
 sgun:{n:'Pirate gunner (lvl 76)',lv:1,xp:0,hp:820,d:43,sp:95,r:13,b:'semi',c:'#3a5a8a',p:0,hide:'claw',mon:1,cl:76,rg:'isle',rng:200},
 switch:{n:'Sea witch (lvl 80)',lv:1,xp:0,hp:900,d:46,sp:85,r:12,b:'semi',c:'#2a6a6a',p:0,hide:'claw',mon:1,cl:80,rg:'isle',rng:200,mag:1},
 fgiant:{n:'Frost giant (lvl 88)',lv:1,xp:0,hp:1400,d:46,sp:70,r:22,b:'semi',c:'#b8c8d8',p:0,hide:'claw',mon:1,cl:88,rg:'frost',big:1},
 mtroll:{n:'Mountain troll (lvl 92)',lv:1,xp:0,hp:1300,d:50,sp:85,r:20,b:'semi',c:'#7a8a6a',p:0,hide:'claw',mon:1,cl:92,rg:'frost',big:1},
 iwraith:{n:'Ice wraith (lvl 95)',lv:1,xp:0,hp:1000,d:52,sp:95,r:13,b:'semi',c:'#a8d0f0',p:0,hide:'claw',mon:1,cl:95,rg:'frost',rng:210,mag:1},
 fwyrm:{n:'The Frost Wyrm (lvl 99)',lv:1,xp:0,hp:7500,d:64,sp:95,r:28,b:'agg',c:'#8ac0e0',p:0,hide:'claw',mon:1,cl:99,rg:'frost',mb:1,big:1,mag:1,rng:220},
 sboss:{n:'Captain Blackbrine (lvl 88)',lv:1,xp:0,hp:6200,d:58,sp:100,r:22,b:'agg',c:'#2a1a1a',p:0,hide:'claw',mon:1,cl:88,rg:'isle',mb:1,big:1}
 /* the new world's regions (it2, 2026-12-14, 2b): Windmere Plains 8-28, the Sapphire Isles 40-58, the Tidewall Ruins 56-72, the Emerald Reach 60-78,
    Cinderwood 66-84, the Ashen Cliffs 76-92, the Stormreach Isles 80-97, the Frostgale Isles 86-99; a roaming boss each (mb) */
 ,wband:{n:'Bandit (lvl 8)',lv:1,xp:0,hp:70,d:6,sp:95,r:12,b:'semi',c:'#6a4a2a',p:0,hide:'claw',mon:1,cl:8,rg:'farm'},
 wbarch:{n:'Bandit archer (lvl 12)',lv:1,xp:0,hp:80,d:7,sp:90,r:12,b:'semi',c:'#4a5a2a',p:0,hide:'claw',mon:1,cl:12,rg:'farm',rng:160},
 wscare:{n:'Scarecrow (lvl 16)',lv:1,xp:0,hp:160,d:10,sp:70,r:13,b:'semi',c:'#d8c070',p:0,hide:'claw',mon:1,cl:16,rg:'farm'},
 wbull:{n:'Mad bull (lvl 20)',lv:1,xp:0,hp:260,d:14,sp:115,r:18,b:'semi',c:'#3a2a20',p:0,hide:'claw',mon:1,cl:20,rg:'farm',big:1},
 wboss:{n:'Varro the Brigand (lvl 28)',lv:1,xp:0,hp:1300,d:20,sp:95,r:18,b:'agg',c:'#7a1a14',p:0,hide:'claw',mon:1,cl:28,rg:'farm',mb:1,big:1},
 scrab:{n:'Reef crab (lvl 40)',lv:1,xp:0,hp:380,d:20,sp:70,r:15,b:'semi',c:'#c84a2a',p:0,hide:'claw',mon:1,cl:40,rg:'saph'},
 smer:{n:'Deep one (lvl 44)',lv:1,xp:0,hp:420,d:22,sp:95,r:13,b:'semi',c:'#2a6aa8',p:0,hide:'claw',mon:1,cl:44,rg:'saph'},
 ssiren:{n:'Siren (lvl 48)',lv:1,xp:0,hp:380,d:24,sp:85,r:12,b:'semi',c:'#2a4aa8',p:0,hide:'claw',mon:1,cl:48,rg:'saph',rng:190,mag:1},
 sqboss:{n:'The Tide Queen (lvl 58)',lv:1,xp:0,hp:3000,d:36,sp:85,r:22,b:'agg',c:'#1a3a8a',p:0,hide:'claw',mon:1,cl:58,rg:'saph',mb:1,big:1,mag:1,rng:200},
 tknight:{n:'Drowned knight (lvl 56)',lv:1,xp:0,hp:760,d:30,sp:70,r:13,b:'semi',c:'#6a8a84',p:0,hide:'claw',mon:1,cl:56,rg:'tide'},
 tarch:{n:'Drowned archer (lvl 60)',lv:1,xp:0,hp:600,d:31,sp:85,r:12,b:'semi',c:'#9ab8a8',p:0,hide:'claw',mon:1,cl:60,rg:'tide',rng:180},
 tgolem:{n:'Coral golem (lvl 66)',lv:1,xp:0,hp:1050,d:36,sp:55,r:20,b:'semi',c:'#e8806a',p:0,hide:'claw',mon:1,cl:66,rg:'tide',big:1},
 tboss:{n:'The Drowned Admiral (lvl 72)',lv:1,xp:0,hp:4400,d:46,sp:90,r:22,b:'agg',c:'#1a2a4a',p:0,hide:'claw',mon:1,cl:72,rg:'tide',mb:1,big:1},
 elizard:{n:'Lizardman (lvl 60)',lv:1,xp:0,hp:760,d:32,sp:100,r:13,b:'semi',c:'#3a9a4a',p:0,hide:'claw',mon:1,cl:60,rg:'emer'},
 estalk:{n:'Jungle stalker (lvl 64)',lv:1,xp:0,hp:700,d:34,sp:135,r:15,b:'semi',c:'#2a3a2a',p:0,hide:'claw',mon:1,cl:64,rg:'emer'},
 eshaman:{n:'Lizard shaman (lvl 68)',lv:1,xp:0,hp:640,d:35,sp:85,r:12,b:'semi',c:'#6a3a8a',p:0,hide:'claw',mon:1,cl:68,rg:'emer',rng:190,mag:1},
 emboss:{n:'The Emerald Serpent (lvl 78)',lv:1,xp:0,hp:5000,d:50,sp:85,r:26,b:'agg',c:'#1a8a3a',p:0,hide:'claw',mon:1,cl:78,rg:'emer',mb:1,big:1},
 cwolf:{n:'Ash wolf (lvl 66)',lv:1,xp:0,hp:800,d:35,sp:130,r:13,b:'semi',c:'#3a3432',p:0,hide:'claw',mon:1,cl:66,rg:'cinder'},
 cimp:{n:'Cinder sprite (lvl 70)',lv:1,xp:0,hp:700,d:38,sp:120,r:11,b:'semi',c:'#ff9a3a',p:0,hide:'claw',mon:1,cl:70,rg:'cinder',rng:190,mag:1},
 ctree:{n:'Charred treant (lvl 74)',lv:1,xp:0,hp:1250,d:41,sp:55,r:20,b:'semi',c:'#2a2220',p:0,hide:'claw',mon:1,cl:74,rg:'cinder',big:1},
 cboss:{n:'The Cinder Ent (lvl 84)',lv:1,xp:0,hp:5600,d:54,sp:60,r:26,b:'agg',c:'#241c1a',p:0,hide:'claw',mon:1,cl:84,rg:'cinder',mb:1,big:1},
 aharpy:{n:'Harpy (lvl 76)',lv:1,xp:0,hp:900,d:42,sp:125,r:12,b:'semi',c:'#5a4a5a',p:0,hide:'claw',mon:1,cl:76,rg:'ashen'},
 agarg:{n:'Gargoyle (lvl 82)',lv:1,xp:0,hp:1400,d:46,sp:70,r:20,b:'semi',c:'#5a5a60',p:0,hide:'claw',mon:1,cl:82,rg:'ashen',big:1},
 ashade:{n:'Ash wraith (lvl 86)',lv:1,xp:0,hp:1000,d:50,sp:95,r:13,b:'semi',c:'#4a4440',p:0,hide:'claw',mon:1,cl:86,rg:'ashen',rng:200,mag:1},
 aboss:{n:'The Gargoyle Lord (lvl 92)',lv:1,xp:0,hp:6800,d:60,sp:80,r:26,b:'agg',c:'#4a4a52',p:0,hide:'claw',mon:1,cl:92,rg:'ashen',mb:1,big:1},
 stimp:{n:'Storm imp (lvl 80)',lv:1,xp:0,hp:900,d:44,sp:140,r:11,b:'semi',c:'#6a8ad8',p:0,hide:'claw',mon:1,cl:80,rg:'storm'},
 stgiant:{n:'Sea giant (lvl 88)',lv:1,xp:0,hp:1600,d:50,sp:70,r:22,b:'semi',c:'#7ab0b0',p:0,hide:'claw',mon:1,cl:88,rg:'storm',big:1},
 stcall:{n:'Thunder caller (lvl 92)',lv:1,xp:0,hp:1100,d:54,sp:90,r:12,b:'semi',c:'#2a3a6a',p:0,hide:'claw',mon:1,cl:92,rg:'storm',rng:210,mag:1},
 stboss:{n:'The Storm Lord (lvl 97)',lv:1,xp:0,hp:7200,d:62,sp:90,r:24,b:'agg',c:'#2a3a6a',p:0,hide:'claw',mon:1,cl:97,rg:'storm',mb:1,big:1,mag:1,rng:220},
 gwolf:{n:'Gale wolf (lvl 86)',lv:1,xp:0,hp:1100,d:48,sp:140,r:13,b:'semi',c:'#e8f0f8',p:0,hide:'claw',mon:1,cl:86,rg:'gale'},
 gharpy:{n:'Frost harpy (lvl 90)',lv:1,xp:0,hp:1000,d:50,sp:125,r:12,b:'semi',c:'#a8c8e0',p:0,hide:'claw',mon:1,cl:90,rg:'gale'},
 gwalrus:{n:'Ice walrus (lvl 94)',lv:1,xp:0,hp:1900,d:54,sp:60,r:22,b:'semi',c:'#8a7a68',p:0,hide:'claw',mon:1,cl:94,rg:'gale',big:1},
 gwboss:{n:'The Gale Wyrm (lvl 99)',lv:1,xp:0,hp:7800,d:64,sp:95,r:28,b:'agg',c:'#7a9ab8',p:0,hide:'claw',mon:1,cl:99,rg:'gale',mb:1,big:1,mag:1,rng:220}
};
const ZTOP=50;
/* ---- the sea monster isle (it2, 2026-12-06): Old Marlo sails you there. Catch the island's fish (or bring hunted meat), cook
   it on the camp fire and throw it at the monster before time runs out. It never hurts you. A team shares its health
   (+75% per extra player) and has less time (30 s less each, never under 3 minutes). Every win: coins and XP; the Hobo
   stick drops 1 in 20, and for sure on your 35th kill if you haven't had one ---- */
const ISLE={x:400,y:350,rx:300,ry:150,fx:400,fy:352,lx:400,ly:470,bx:400,by:516,mx:400,my:112},SEAHP=800; /* it2: 800 */
const isleOK=(x,y)=>((x-ISLE.x)/ISLE.rx)**2+((y-ISLE.y)/ISLE.ry)**2<=1;
const newSea=()=>({on:0,hp:0,max:0,t:0,cd:3,k:0});
let SEA=newSea(),SEAT=0,SEAFX=[],SEAFL=0; /* SEAT: this computer's throw cooldown; SEAFX: food in flight (for show) */
const seaDmg=f=>FISH[f]&&FISH[f].at==='isle'?FOOD[f].h*3:FOOD[f]&&FOOD[f].m?FOOD[f].h:0;
function seaStep(dt){const ps=PL.filter(p=>inTown(p)&&p.zn===8),n=ps.length,here=!PRED&&P&&P.zn===8&&state==='town';
 if(!SEA.on){if(!n){SEA.cd=Math.max(SEA.cd,3);return}SEA.cd-=dt;if(SEA.cd>0)return;
  SEA.on=1;SEA.k++;SEA.max=Math.round(SEAHP*(1+.75*(n-1)));SEA.hp=SEA.max;SEA.t=Math.max(180,300-30*(n-1));
  if(here){note('The sea monster rises! Throw cooked island fish or meat at it.',5);sfx('boss')}return}
 if(!n){SEA.on=0;SEA.cd=3;return}
 SEA.t-=dt;if(SEA.t<=0){SEA.on=0;SEA.cd=20;if(here)note('Time is up: the sea monster sinks back into the deep. It will rise again soon.',5)}}
/* a throw (an order, so every computer agrees on the monster's health) */
function seaHit(p,o){if(!inTown(p)||p.zn!==8||!SEA.on||!own(FOOD,o.f))return;const d=seaDmg(o.f);if(!d)return;
 SEA.hp-=d;if(!PRED){SEAFL=.15;if(atMe(8)){splat(ISLE.mx+R(-30,30),ISLE.my-10,d,'#ffd860');sfx('hit',60)}}
 if(SEA.hp>0)return;SEA.on=0;SEA.hp=0;SEA.cd=20;
 for(const q of PL)if(inTown(q)&&q.zn===8&&q===P&&earn())seaWin();
 if(!PRED&&P&&P.zn===8){fireworks(ISLE.x,ISLE.y,ISLE.mx,ISLE.my);sfx('win')}}
function seaThrowMe(){if(!P||P.zn!==8||state!=='town')return;if(!SEA.on)return note('The sea monster is down in the deep. Wait for it to rise.',2);if(SEAT>0)return;
 let bi=-1,bd=0;G.inv.forEach((v,i)=>{if(!v||v[0]!=='f'||qty(v)>1)return;const d=seaDmg(ip(v)[1]);if(d>bd){bd=d;bi=i}});
 if(bi<0)return note('You have no food it hates. Cook the island\'s fish (or hunted meat) on the fire. Food in a stack must be taken out first.',3.5);
 const f=ip(G.inv[bi])[1];G.inv[bi]=null;save();order({k:'th',f});SEAT=.45;SEAFX.push({x:P.x,y:P.y-20,t:0,f});sfx('swing')}
function seaWin(){G.seak=(G.seak||0)+1;const c=2500+250*Math.min(20,G.seak);G.bank+=c;G.xp.fish+=1500;G.xp.cook+=1500;lvl('fish');lvl('cook');
 let m='The sea monster is beaten! +'+c.toLocaleString()+' coins (in the bank), +1,500 Fishing and Cooking XP.';
 if(!owned('z:0')&&!owned('z:1')&&(G.seak>=35||Math.random()<.05)){if(!invAdd('z:0'))G.claim.push('z:0');G.log['z:0']=1;m+=' It coughed up a Hobo stick!'}
 note(m,7);save()}
/* the isle's scenery, drawn once: open sea, a sandy island with palms, rocks and a camp ring; the waves, the monster and the boat animate */
const IBG=document.createElement('canvas');IBG.width=W;IBG.height=H;let IBG0=null;
const IPALM=[[180,300],[630,290],[250,420],[560,410],[150,380]];
const palm3=()=>{const F=[];for(let i=0;i<8;i++)F.push(...lat3(i*.9,i*6,0,2.2-i*.1,2.2-i*.1,6.4,6,i%2?'#9a7444':'#7a5a34'));
 for(let k=0;k<7;k++)F.push(...grp3({x:7,y:48,ry:k/7*Math.PI*2},grp3({rz:-.35},box3(0,-.4,-2.6,18,.4,2.6,k%2?'#3a8a3a':'#2e7a30'))));
 for(const [x,z] of [[6,2],[8,-2],[5,-1]])F.push(...sph3(x,45,z,1.6,'#6a4a22',{n:5,m:3}));return F};
(function(){const g=IBG.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)],px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4)px(x,y,4,4,pick(['#1e5a8a','#225e90','#1a5484','#26649a']));
 for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4){const d=((x-ISLE.x)/(ISLE.rx+18))**2+((y-ISLE.y)/(ISLE.ry+14))**2;if(d<=1)px(x,y,4,4,d>.84?pick(['#7ac8d4','#8ad0da']):pick(['#e8d49c','#e0cc90','#d8c488','#ecd8a4']))}
 for(let i=0;i<40;i++){const a=Math.random()*7,r=Math.random()*.8,x=ISLE.x+Math.cos(a)*ISLE.rx*r,y=ISLE.y+Math.sin(a)*ISLE.ry*r;px(x,y,3,2,'#c8b078')}
 const palm=(x,y)=>{px(x-2,y-40,5,40,'#7a5a34');px(x-1,y-40,2,40,'#9a7444');for(let k=0;k<6;k++){const a=k/6*Math.PI*2;g.fillStyle=k%2?'#3a8a3a':'#2e7a30';g.beginPath();g.ellipse(x+Math.cos(a)*14,y-42+Math.sin(a)*5,15,4,a,0,7);g.fill()}px(x-3,y-44,3,3,'#6a4a2a');px(x+1,y-43,3,3,'#6a4a2a')};
 for(const [x,y] of [[300,280],[520,300],[680,390],[110,330]]){px(x,y,14,9,'#8a8a82');px(x+2,y,10,3,'#a8a8a0')}
 for(let k=0;k<10;k++){const a=k/10*Math.PI*2;px(ISLE.fx+Math.cos(a)*20-4,ISLE.fy+2+Math.sin(a)*8-3,8,6,k%2?'#7a7a7a':'#8e8e8e')}
 /* Old Marlo's little jetty on the south shore */
 px(ISLE.bx-14,ISLE.y+ISLE.ry-6,28,40,'#8a6038');for(let yy=ISLE.y+ISLE.ry-6;yy<ISLE.y+ISLE.ry+34;yy+=6)px(ISLE.bx-14,yy,28,1,'#5e3e22');
 IBG0=document.createElement('canvas');IBG0.width=W;IBG0.height=H;IBG0.getContext('2d').drawImage(IBG,0,0); /* 3D: the isle without its palms */
 [[180,300],[630,290],[250,420],[560,410],[150,380]].forEach(([x,y])=>{px(x-8,y,18,4,'rgba(0,0,0,.2)');palm(x,y)});
})();
function drawSerpent(t){const x=ISLE.mx,y=ISLE.my,up=SEA.on?1:0,fl=SEAFL>0;
 for(let k=0;k<3;k++){const r=(t*30+k*24)%70;ctx.strokeStyle='rgba(220,240,255,'+(.4*(1-r/70))+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+40,40+r*2,10+r/2,0,0,7);ctx.stroke()}
 if(!up){ctx.fillStyle='rgba(10,30,50,.45)';ctx.beginPath();ctx.ellipse(x,y+40,90,20,0,0,7);ctx.fill();for(let k=0;k<5;k++){const b=(t*.8+k*.2)%1;ctx.fillStyle='rgba(220,240,255,'+(.6*(1-b))+')';ctx.beginPath();ctx.arc(x-40+k*20,y+40-b*20,2+b*2,0,7);ctx.fill()}return}
 const body=fl?'#fff':'#2a6a6a',dark=fl?'#ddd':'#1a4a4e',belly=fl?'#fff':'#8ac8a8';
 /* humps of its body in the waves, either side */
 for(const [hx,s] of [[-150,.8],[-95,1],[110,1],[165,.8]]){const yy=y+44+Math.sin(t*2+hx)*3;ctx.fillStyle=dark;ctx.beginPath();ctx.ellipse(x+hx,yy,26*s,16*s,0,Math.PI,0);ctx.fill();ctx.fillStyle=body;ctx.beginPath();ctx.ellipse(x+hx,yy-2,22*s,13*s,0,Math.PI,0);ctx.fill();
  ctx.fillStyle='#e8c040';for(let k=-1;k<=1;k++){ctx.beginPath();ctx.moveTo(x+hx+k*9-3,yy-12*s);ctx.lineTo(x+hx+k*9,yy-20*s);ctx.lineTo(x+hx+k*9+3,yy-12*s);ctx.fill()}}
 /* tentacles, waving */
 for(const s of [-1,1])for(let k=0;k<2;k++){const bx=x+s*(52+k*22),w=Math.sin(t*2.4+k+s)*14;ctx.strokeStyle=k?body:dark;ctx.lineWidth=9-k*2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(bx,y+44);ctx.quadraticCurveTo(bx+s*(18+w),y+8,bx+s*(8-w),y-26+k*10);ctx.stroke();ctx.lineCap='butt'}
 /* the neck and head */
 const sway=Math.sin(t*1.3)*6;ctx.fillStyle=dark;ctx.beginPath();ctx.moveTo(x-30,y+46);ctx.quadraticCurveTo(x-26+sway,y-10,x-18+sway,y-38);ctx.lineTo(x+18+sway,y-38);ctx.quadraticCurveTo(x+26+sway,y-10,x+30,y+46);ctx.fill();
 ctx.fillStyle=belly;ctx.beginPath();ctx.moveTo(x-12,y+46);ctx.quadraticCurveTo(x-10+sway,y,x-6+sway,y-30);ctx.lineTo(x+6+sway,y-30);ctx.quadraticCurveTo(x+10+sway,y,x+12,y+46);ctx.fill();
 const hx=x+sway,hy=y-52,jaw=Math.max(0,Math.sin(t*1.7))*6;ctx.fillStyle=dark;ctx.beginPath();ctx.ellipse(hx,hy,38,24,0,0,7);ctx.fill();ctx.fillStyle=body;ctx.beginPath();ctx.ellipse(hx,hy-3,34,20,0,0,7);ctx.fill();
 ctx.fillStyle='#3a0a0a';ctx.beginPath();ctx.ellipse(hx,hy+12+jaw/2,22,4+jaw,0,0,7);ctx.fill();ctx.fillStyle='#f0f0e0';for(let k=-3;k<=3;k++){ctx.beginPath();ctx.moveTo(hx+k*6-2,hy+9);ctx.lineTo(hx+k*6,hy+14);ctx.lineTo(hx+k*6+2,hy+9);ctx.fill()}
 for(const s of [-1,1]){ctx.fillStyle='#ffd840';ctx.beginPath();ctx.ellipse(hx+s*15,hy-6,6,4,0,0,7);ctx.fill();ctx.fillStyle='#111';ctx.fillRect(hx+s*15-1,hy-9,2,6);
  ctx.fillStyle=dark;ctx.beginPath();ctx.moveTo(hx+s*22,hy-14);ctx.lineTo(hx+s*44,hy-34);ctx.lineTo(hx+s*30,hy-10);ctx.fill()}
 ctx.fillStyle='#e8c040';for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(hx+k*8-4,hy-20);ctx.lineTo(hx+k*8,hy-32+Math.abs(k)*3);ctx.lineTo(hx+k*8+4,hy-20);ctx.fill()}}
function drawIsle(){const t=performance.now()/1000;huntMsg-=1/60;V3ON=true;CX=CY=0;
 {const t2=performance.now()/1000;camKeys(Math.min(.05,t2-(drawIsle.t||t2)));drawIsle.t=t2}
 if(!CAM3||Math.abs(CAM3.x-P.x)+Math.abs(CAM3.y-P.y)>300)CAM3={x:P.x,y:P.y};CAM3.x+=(P.x-CAM3.x)*.15;CAM3.y+=(P.y-CAM3.y)*.15;camSet(CAM3.x,CAM3.y);
 OX3=OY3=0;G3();ctx.fillStyle='#1e5a8a';ctx.fillRect(-1200,-1000,3200,2600);ctx.drawImage(IBG0||IBG,0,0);UP3=[];DZ=8;
 for(let i=0;i<30;i++){const x=(i*97+t*12)%W,y=(i*61)%H;if(!isleOK(x,y)&&((x-ISLE.x)/(ISLE.rx+30))**2+((y-ISLE.y)/(ISLE.ry+26))**2>1){ctx.fillStyle='rgba(230,245,255,'+(.25+.25*Math.sin(t*2+i))+')';ctx.fillRect(Math.round(x),Math.round(y),6,1)}}
 drawSpots();UP3.push({wx:ISLE.mx,wy:ISLE.my+44,f:()=>{U3(ISLE.mx,ISLE.my+44);drawSerpent(t)}},{wx:ISLE.fx,wy:ISLE.fy,f:()=>{U3(ISLE.fx,ISLE.fy);drawFire(ISLE.fx,ISLE.fy,1.3)}});
 for(const [x,y] of IPALM)UP3.push({wx:x,wy:y,f:()=>{U3(x,y);sh3(x+8,y,12);m3('palm',palm3,x,y,CAMYAW,8,false,{st:1,sc:1.3})}});
 if(nearBoat()){ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(ISLE.bx,ISLE.by+12,40,14,0,0,7);ctx.stroke()}
 UP3.push({wx:ISLE.bx,wy:ISLE.by+12,f:()=>{const b=Math.sin(t*1.4)*1.5;U3(ISLE.bx,ISLE.by+12);ctx.translate(0,b);m3('iboat',()=>boat3(54,'#e8e0d0'),ISLE.bx,ISLE.by+12,CAMYAW,8,false,{st:1});U1(ISLE.bx,ISLE.by+12);tx("Marlo's boat",ISLE.bx,ISLE.by+12-44*ZM,'#ff0',10,'center')}});
 if(0){const b=Math.sin(t*1.4)*2,x=ISLE.bx,y=ISLE.by+b;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x,y+12,30,7,0,0,7);ctx.fill();ctx.fillStyle='#6a4226';ctx.beginPath();ctx.moveTo(x-30,y);ctx.lineTo(x+30,y);ctx.lineTo(x+20,y+12);ctx.lineTo(x-22,y+12);ctx.fill();ctx.fillStyle='#8a5a32';ctx.fillRect(x-30,y-2,60,4);ctx.fillStyle='#5a3a1e';ctx.fillRect(x-4,y-4,8,3);
  if(nearBoat()){ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+6,36,10,0,0,7);ctx.stroke()}tx("Marlo's boat",x,y-10,'#ff0',10,'center')}
 const all=[];for(const a of A)if(a.z===8&&!(a.dead>0))all.push({y:a.y,f:()=>drawAnimal(a)});for(const q of TR)if(q.z===8)all.push({y:q.y-6,f:()=>drawTrap(q)});
 if(ONLINE){for(const p of PL)if(inTown(p)&&p.zn===8){all.push({y:p.y,f:()=>drawPlayer(p,true)});petFollow(p,all)}}else if(P.zn===DZ){all.push({y:P.y,f:()=>drawPlayer(P,true)});petFollow(P,all)}
 V3W=true;try{all.forEach(o=>o.f())}finally{V3W=false}
 UP3.forEach(o=>o.dp=GT[1]*o.wx+GT[3]*o.wy);UP3.sort((a,b)=>a.dp-b.dp);for(const u of UP3)u.f();UP3=[];OX3=OY3=0;G3();huntBones();drawShots(PA.filter(b=>b.z===8));
 {const now=performance.now();HV=HV.filter(h=>now-h.t0<220);for(const h of HV){const k=(now-h.t0)/220;ctx.fillStyle=h.s==='ranged'?'#e8d8a0':'#59f';ctx.beginPath();ctx.arc(h.x+(h.tx-h.x)*k,h.y+(h.ty-h.y)*k,3,0,7);ctx.fill()}}
 for(const s of S){U1(s.x,s.y);ctx.globalAlpha=Math.min(1,s.t*2);if(typeof s.n==='number'){ctx.fillStyle=s.col;ctx.beginPath();splDot(s)}else tx(s.n,s.x,s.y,s.col,13,'center');ctx.globalAlpha=1}
 ctx.setTransform(SCL,0,0,SCL,0,0);headBar();V3ON=false;
 /* HP: the orbs (hudOrbs) */
 for(const s of SEAFX){const x=s.x+(ISLE.mx-s.x)*s.t,y=s.y+(ISLE.my-s.y)*s.t;U1(x,y);drawIcon('f:'+s.f,x-10,y-10-Math.sin(s.t*Math.PI)*60*ZM,20)}ctx.setTransform(SCL,0,0,SCL,0,0);
 /* the monster's health and the time left */
 if(SEA.on){skbHp('THE TIDEMAW',SEA.hp,SEA.max,SEA.t,46)}
 else tx('SEA MONSTER ISLE   ·   something stirs below'+(SEA.cd>0?' (rises in '+Math.ceil(SEA.cd)+' s)':''),W/2,20,'#f8e0a0',12,'center');
 const sp=nearSpot(),tq=nearTrap();tx(FSH?'Fishing... (move to stop)':tq?(tq.c?'[E] collect your catch':'[E] pick up your '+TRAPS[tq.k].n.toLowerCase()):nearBoat()?'[E] sail back to the port':sp?'[E] fish here':nearFire()?'[E] cook your raw food':SEA.on?'Click the monster or press E to throw cooked island fish or hunted meat at it':'Catch and cook the island\'s fish while you wait. The boat (south) goes back.',W/2,H-16,'#ff0',12,'center')}
const nearBoat=()=>!!P&&P.zn===8&&Math.hypot(ISLE.bx-P.x,ISLE.by-30-P.y)<60;
const SFB=(()=>{const c=PW(978,800),o=WO[31];let y=c[1];while(y>c[1]-8000&&gSm(c[0],y,1)<.5)y-=4;return {x:c[0]-o[0],y:y-o[1]-25}})(),SFL={x:SFB.x,y:SFB.y+95}; /* Seafarer Isle: Marlo's boat on its north shore, and where you step off (it2, 2026-12-10) */
const nearSfb=()=>!!P&&P.zn===31&&Math.hypot(SFB.x-P.x,SFB.y+40-P.y)<70;
/* Old Marlo's advice before he rows you out (it2): level 50 Hunter, Cooking and Fishing */
function sailAsk(){const low=['hunt','cook','fish'].filter(k=>G.lv[k]<50);
 note(low.length?'Marlo recommends level 50 Hunter, Cooking and Fishing (you: '+['hunt','cook','fish'].map(k=>G.lv[k]).join(' / ')+').':'Marlo: level 50 in all three? You are ready for the Tidemaw.',6);
 openMenu('Where to?',[['The sea monster isle',()=>sail(8)],...MBT.slice(0,2).map(b=>['T'+b.n.slice(1)+' (levels '+b.lv+')',()=>sail(b.z)]),['Seafarer Isle (pirates, levels 70-85)',()=>sail(31)],...MBT.slice(2).map(b=>['T'+b.n.slice(1)+' (levels '+b.lv+')',()=>sail(b.z)]),['Not yet',()=>{}]])}
function capeTp(k){if(G.cape!=='d:m:'+k)return;if(rlIn(P))return note(RLNO,3);if(state==='play'||state==='dead'||state==='won')return note('Not in the middle of a fight!',2);if(state!=='town')toTown();MNP=CHP=null;
 if(ONLINE){order({k:'tp',c:k});return}const d=CTP[k];state='town';P.zn=d[0];P.x=d[1];P.y=d[2];CX=CY=0;GOTO=null;save();sfx('cast');note('Whoosh! '+d[3][0].toUpperCase()+d[3].slice(1)+'.',2)}
function sail(z){if(ONLINE){toTown();order({k:'tp',z});return}
 const mb=MBT.find(b=>b.z===z);state='town';if(mb)mbPut(P,mb,0);else P.zn=z;if(mb){}else if(z===8){P.x=ISLE.lx;P.y=ISLE.ly}else if(z===31){P.x=SFL.x;P.y=SFL.y}else{P.x=440;P.y=250}CX=CY=0;GOTO=null;save();note(mb?'Marlo sails you out to '+mb.n+'. His boat waits by the shore to take you back.':z===8?'Marlo rows you out. The boat takes you back.':z===31?'Marlo sails you out to Seafarer Isle. His boat waits on the north shore.':'Back at the port.',3)}
/* where each animal lives: [zone, kind, x, y] */
const HUNT=[[2,'rabbit',420,420],[2,'rabbit',600,470],[2,'rabbit',560,200],[2,'fox',660,330],[2,'fox',300,190],[2,'deer',470,300],[2,'deer',700,170],
 [3,'rabbit',200,300],[3,'boar',320,240],[3,'boar',620,460],[3,'wolf',560,170],[3,'wolf',700,300],[3,'bear',660,520],
 [4,'lion',250,450],[4,'lion',520,480],[4,'rhino',180,210],[4,'rhino',690,360]]
 .flatMap(([z,t,x,y])=>[[z,t,x,y],[z,t,x+800,y+140],[z,t,HW-x,Math.min(y+280,z===4?HH-90:HH-50)]])
 .concat([[18,'wolf',600,300],[18,'wolf',1200,560],[18,'wolf',300,220],[18,'bear',700,740],[18,'bear',1380,620],[18,'ent',420,300],[18,'ent',1120,620],[18,'ent',660,460],[18,'ent',1320,420],[18,'ent',220,700],[18,'ent',960,170]]) /* the Dark Oak Forest's wolves, bears and ents */.concat([[8,'lion',210,330],[8,'rhino',600,330]]) /* one each on the sea monster isle, not tripled */
 .concat([[10,'bat',330,230],[10,'bat',560,380],[10,'bat',200,330],[11,'bat',300,220],[11,'bat',620,250],[11,'vampire',440,360],[11,'vampire',250,470],
  [12,'vampire',330,230],[12,'vampire',600,240],[12,'werewolf',450,380],[12,'bat',250,470],[13,'werewolf',330,250],[13,'werewolf',560,360],[13,'vampire',260,460],[13,'bat',480,200],
  [19,'ghoul',340,250],[19,'ghoul',600,420],[19,'wraith',480,200],[19,'wraith',240,460],[19,'troll',660,280],[19,'ghoul',1000,300],[19,'ghoul',1300,600],[19,'wraith',900,650],
  [19,'wraith',1450,250],[19,'troll',1150,480],[19,'ghoul',500,720],[19,'ghoul',1500,760],[19,'wraith',720,120],[19,'troll',300,620],[19,'ghoul',1250,140]])
 .concat([[20,'gob5',300,200],[20,'gob5',540,150],[20,'gob5',700,430],[20,'gob5',200,430],[20,'gob5',980,200],[20,'gob5',1150,460],[20,'gob10',800,520],[20,'gob10',1020,410],[20,'gob10',450,530],[20,'gob10',1200,170],[20,'goba',380,330],[20,'goba',880,220],[20,'goba',1080,560],
  [22,'orc',300,260],[22,'orc',560,180],[22,'orc',820,300],[22,'orc',260,620],[22,'orc',700,640],[22,'orc',1000,560],[22,'orc',940,150],[22,'orc',420,460],
  [22,'orca',180,420],[22,'orca',640,320],[22,'orca',880,720],[22,'orca',1080,360],[22,'orca',460,700],[22,'orcw',840,520],
  [21,'gob10',150,150],[21,'gob10',660,130],[21,'gob10',120,580],[21,'gob20',290,440],[21,'gob20',580,440],[21,'gob20',230,250],[21,'gob20',620,620],[21,'gob30',430,200],[21,'gob30',470,580],[21,'goba',700,300],[21,'goba',120,300],[21,'goba',330,640],[21,'gobr',600,400]])
 .concat([[23,'rskel',1200,600],[23,'rskel',1800,440],[23,'rskel',2400,700],[23,'rskel',1400,1200],[23,'rskel',2100,1400],[23,'rskel',2800,1200],[23,'rarch',1600,840],[23,'rarch',2600,400],[23,'rarch',2300,1760],
  [23,'rgolem',1000,300],[23,'rgolem',2000,900],[23,'rgolem',2900,1600],[23,'rgolem',1300,1700],[23,'rking',2500,1040],
  [24,'ewolf',600,500],[24,'ewolf',1100,300],[24,'ewolf',2200,600],[24,'ewolf',2700,1200],[24,'ewolf',500,1200],[24,'ewolf',2900,360],[24,'etree',1400,800],[24,'etree',2000,1100],[24,'etree',800,840],[24,'etree',2500,1600],[24,'etree',2600,840],
  [24,'eelf',1700,400],[24,'eelf',1200,1240],[24,'eelf',2300,300],[24,'eelf',400,1640],[24,'eboss',1900,600],
  [25,'iwolf',600,400],[25,'iwolf',1100,700],[25,'iwolf',2200,500],[25,'iwolf',2600,1000],[25,'iwolf',500,1100],[25,'iwolf',2900,1700],[25,'itroll',1200,300],[25,'itroll',2000,900],[25,'itroll',600,1700],[25,'itroll',2800,400],
  [25,'iyeti',1600,600],[25,'iyeti',2300,1400],[25,'iyeti',900,1400],[25,'iboss',2000,300],
  [26,'mwere',3000,300],[26,'mwere',4000,360],[26,'mwere',4800,860],[26,'mwere',4700,2000],[26,'mwere',2200,2500],[26,'mwere',3200,2500],
  [26,'mwisp',3600,240],[26,'mwisp',4760,800],[26,'mwisp',2700,2360],[26,'mwisp',4200,2500],[26,'mwisp',4760,2500],
  [26,'mserp',4660,1600],[26,'mserp',1700,2400],[26,'mserp',3800,2300],[26,'mserp',2600,400],[26,'mboss',1820,1240],
  [27,'mzomb',600,1000],[27,'mzomb',1400,900],[27,'mzomb',2400,600],[27,'mzomb',2800,1000],[27,'mzomb',1000,1600],[27,'mzomb',2200,2000],
  [27,'mlurk',500,1500],[27,'mlurk',1400,300],[27,'mlurk',2000,900],[27,'mlurk',3000,600],[27,'mlurk',800,2000],
  [27,'mleech',1600,2000],[27,'mleech',2600,1200],[27,'mleech',400,600],[27,'mleech',2300,300],[27,'mhag',1200,2000],
  [28,'gelf',420,480],[28,'gelf',1400,400],[28,'gelf',2200,600],[28,'gelf',2900,1000],[28,'gelf',1600,1000],
  [28,'gmage',1300,860],[28,'gmage',2600,400],[28,'gmage',2900,1700],[28,'gmage',1300,1960],
  [28,'gguard',1900,800],[28,'gguard',400,900],[28,'gguard',2500,1100],[28,'gguard',3000,500],[28,'gboss',2000,360],
  [29,'dscorp',600,500],[29,'dscorp',1300,300],[29,'dscorp',2200,500],[29,'dscorp',2900,900],[29,'dscorp',800,1100],[29,'dscorp',2500,1600],
  [29,'dmummy',1800,800],[29,'dmummy',2600,300],[29,'dmummy',500,1600],[29,'dmummy',3000,1500],[29,'dpriest',1200,700],[29,'dpriest',2300,1100],[29,'dpriest',2900,300],[29,'dboss',2000,300],
  [30,'vimp',500,500],[30,'vimp',1000,300],[30,'vimp',1400,900],[30,'vimp',600,1200],[30,'vimp',1600,1700],[30,'vgolem',1200,600],[30,'vgolem',900,1700],[30,'vgolem',2400,1900],
  [30,'vdrake',1700,400],[30,'vdrake',1400,1300],[30,'vdrake',2500,1500],[30,'vboss',1700,900],
  [31,'spir',600,600],[31,'spir',1200,500],[31,'spir',1800,600],[31,'spir',800,1000],[31,'spir',1500,1100],[31,'sgun',500,900],[31,'sgun',2000,900],[31,'sgun',1300,1300],
  [31,'switch',1000,760],[31,'switch',1700,840],[31,'switch',700,1240],[31,'sboss',1400,800],
  [32,'fgiant',2600,1580],[32,'fgiant',1000,1180],[32,'fgiant',1700,2480],[32,'fgiant',2300,2880],[32,'mtroll',2000,1880],[32,'mtroll',1600,2300],[32,'mtroll',900,900],[32,'mtroll',2900,2960],
  [32,'iwraith',1040,1200],[32,'iwraith',1900,2600],[32,'iwraith',2400,1660],[32,'iwraith',600,600],[32,'fwyrm',760,720]]); /* the first wide-world regions (it2, 2026-12-10) */ /* goblins (it2) */ /* 3x (it2) */ /* the mine (it2) */
/* the new world (2026-12-13): the regions' areas now lie on it2's map, so a spot (a monster's home, a rock, a tree, a dig site, a camp)
   that fell in water or on rock moves to the nearest open ground in its area: a square spiral out, 40 px a step (+ - only: the same in
   every browser, as walking is). ok(x, y): is the spot open; all the points of a thing move together */
function fixSpot(z,pts,ok){const o=WO[z],free=(dx,dy)=>pts.every(([x,y])=>{const X=x+dx,Y=y+dy;return X>40&&Y>40&&X<zW(z)-40&&Y<zH(z)-40&&!wildBlk(o[0]+X,o[1]+Y)&&(!ok||ok(X,Y))});
 if(free(0,0))return [0,0];for(let r=40;r<=4000;r+=40)for(let k=-r;k<=r;k+=40){for(const [dx,dy] of [[k,-r],[k,r],[-r,k],[r,k]])if(free(dx,dy))return [dx,dy]}return [0,0]}
/* the new world's regions (it2, 2026-12-14, 2b): {z, camp, monsters [type, how many per 3200 x 2000], boss, rocks, trees, props, fishing}.
   Spots are picked once at load from a seeded list (the same in every browser) on open ground; the doubling below adds a second of each */
const NRG={35:{h:'Bandits, bandit archers, scarecrows and mad bulls. Varro the Brigand roams here.',m:[['wband',6],['wbarch',4],['wscare',4],['wbull',3]],b:'wboss',rk:[['iron',3],['coal',2],['gold',1]],tr:[['oak',4],['maple',2]],pr:[[22,'bush',{b:'#e8d060'}],[26,'flower',{c:'#f0e070'}],[10,'log'],[12,'rock',{c:'#9a9488',c2:'#7a7468'}]],need:[['F:btoken',10],['n:coal',30]],tp:['farm','Windmere Plains camp',10]},
 36:{h:'Reef crabs, deep ones and sirens. The Tide Queen roams here.',m:[['scrab',6],['smer',5],['ssiren',4]],b:'sqboss',rk:[['gem',2],['mithril',2]],tr:[['palm',5]],pr:[[20,'fern',{c:'#3a9a4a'}],[12,'rock',{c:'#8aa0b8',c2:'#6a8098'}],[8,'bones']],fs:'deepsea',need:[['F:spearl',10],['n:mithril',30]],tp:['saph','Sapphire Isles camp',40]},
 37:{h:'Drowned knights, drowned archers and coral golems. The Drowned Admiral roams here.',m:[['tknight',6],['tarch',4],['tgolem',4]],b:'tboss',rk:[['mithril',2],['gold',2]],dig:5,pr:[[26,'pil'],[14,'tomb'],[16,'rock',{c:'#6a8a84',c2:'#4a6a64'}],[10,'bones']],need:[['F:coral',10],['F:relic',30]],tp:['tide','Tidewall Ruins camp',55]},
 38:{h:'Lizardmen, jungle stalkers and lizard shamans. The Emerald Serpent roams here.',m:[['elizard',6],['estalk',4],['eshaman',4]],b:'emboss',rk:[['gem',2],['mithril',2]],tr:[['yew',4],['maple',3]],pr:[[34,'fern',{c:'#2a8a3a'}],[22,'bush',{b:'#e84a8a'}],[16,'flower',{c:'#f04a6a'}],[10,'log']],need:[['F:escale',10],['l:4',30]],tp:['emer','Emerald Reach camp',60]},
 39:{h:'Ash wolves, cinder sprites and charred treants. The Cinder Ent roams here.',m:[['cwolf',6],['cimp',4],['ctree',4]],b:'cboss',rk:[['coal',2],['obs',2]],tr:[['doak',5]],pr:[[30,'rock',{c:'#3a302c',c2:'#2a2220'}],[16,'log'],[10,'bones']],need:[['F:charw',10],['l:6',30]],tp:['cinder','Cinderwood camp',65]},
 40:{h:'Harpies, gargoyles and ash wraiths. The Gargoyle Lord roams here.',m:[['aharpy',6],['agarg',4],['ashade',4]],b:'aboss',rk:[['gold',2],['mithril',2],['opal',1]],dig:4,pr:[[30,'srock'],[14,'bones'],[10,'rock',{c:'#6a6470',c2:'#4a4450'}]],need:[['F:ashf',10],['n:rune',20]],tp:['ashen','Ashen Cliffs camp',75]},
 41:{h:'Storm imps, sea giants and thunder callers. The Storm Lord roams here.',m:[['stimp',6],['stgiant',4],['stcall',4]],b:'stboss',rk:[['mithril',2],['gem',1]],tr:[['palm',3]],pr:[[20,'srock'],[16,'fern',{c:'#3a7a5a'}],[10,'bones']],fs:'deepsea',need:[['F:sglass',10],['n:rune',30]],tp:['storm','Stormreach Isles camp',80]},
 42:{h:'Gale wolves, frost harpies and ice walruses. The Gale Wyrm roams here.',m:[['gwolf',6],['gharpy',4],['gwalrus',4]],b:'gwboss',rk:[['frost',2],['mithril',1]],pr:[[30,'srock'],[16,'crys'],[10,'bones']],fs:'deepsea',need:[['F:galec',10],['F:frore',30]],tp:['gale','Frostgale Isles camp',85]}};
{let sd=4242;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(const zs in NRG){const z=+zs,R=NRG[z],o=WO[z],w=zW(z),h=zH(z),k=w*h/6400000,open=(x,y)=>x>120&&y>120&&x<w-120&&y<h-120&&!wildBlk(o[0]+x,o[1]+y)&&!(z===40&&dfIn(x,y,130))&&!STL.some(S=>Math.abs(S.x-o[0]-x)+Math.abs(S.y-o[1]-y)<1300)&&!VSTOP.some(v=>Math.abs(v.wx-o[0]-x)+Math.abs(v.wy-o[1]-y)<900); /* not by a town, a lighthouse, a pad or a boat */
  const c0=[Math.round(w/2),Math.round(h/2)],[dx,dy]=fixSpot(z,[c0,[c0[0]-200,c0[1]-160],[c0[0]+200,c0[1]+160],[c0[0]-200,c0[1]+160],[c0[0]+200,c0[1]-160]]),f=[c0[0]+dx,c0[1]+dy];
  R.camp={f,t:[[f[0]-120,f[1]-60],[f[0]+120,f[1]-60],[f[0]-100,f[1]+100]],c:[f[0]+70,f[1]+70]};
  const used=[],spot=(gap,away)=>{for(let i=0;i<400;i++){const x=Math.round(120+r()*(w-240)),y=Math.round(120+r()*(h-240));if(!open(x,y)||Math.abs(x-f[0])+Math.abs(y-f[1])<away)continue;
    if(used.some(q=>Math.abs(q[0]-x)+Math.abs(q[1]-y)<gap))continue;used.push([x,y]);return [x,y]}return null};
  const b=spot(300,Math.min(w,h)*.45)||spot(200,500);if(b)HUNT.push([z,R.b,b[0],b[1]]);
  for(const [t,n] of R.m)for(let i=0;i<Math.max(2,Math.round(n*k));i++){const q=spot(200,420);if(q)HUNT.push([z,t,q[0],q[1]])}
  R.rocks=[];for(const [t,n] of R.rk||[])for(let i=0;i<Math.max(1,Math.round(n*Math.sqrt(k)));i++){const q=spot(160,320);if(q)R.rocks.push([t,q[0],q[1]])}
  R.trees=[];for(const [t,n] of R.tr||[])for(let i=0;i<Math.max(1,Math.round(n*Math.sqrt(k)));i++){const q=spot(160,320);if(q)R.trees.push([t,q[0],q[1]])}
  R.digs=[];for(let i=0;i<(R.dig||0);i++){const q=spot(160,320);if(q)R.digs.push(q)}}}
/* the wild country: animals to hunt, and now and then something worse (fewer than in a hunting ground, and no camp). By country, or a region's own monsters */
const WFAU={1:[['rabbit',4],['deer',3],['fox',3],['boar',3],['wolf',2],['wband',2],['wbarch',1]],3:[['rabbit',3],['deer',4],['fox',3],['wolf',3],['bear',2],['ewolf',2]],
 5:[['lion',3],['rhino',2],['rabbit',2],['dscorp',3]],6:[['boar',3],['wolf',3],['bear',3],['rgolem',2],['deer',2]],0:[['wolf',3],['bear',3],['deer',3],['boar',2],['rabbit',2]]};
WFAU[2]=WFAU[1];WFAU[4]=WFAU[3];WFAU[7]=WFAU[0];
const WROCK={1:['copper','tin','iron'],2:['copper','tin','iron'],6:['iron','coal','mithril','gold'],5:['sand','sand'],0:['iron','coal']};
const WRK={}; /* the wild country's rocks, set into ROCKS below */
const RGOF={peak:'frost',plateau:'frost',snow:'ice',elder:'elder',desert:'sand',lake:'moon',mire:'mire',grove:'grove',ruins:'ruin',volc:'volc',cinder:'cinder',ashen:'ashen',farm:'farm',emerald:'emer',storm:'storm',frost:'gale',tidewall:'tide'};
{let sd=4343;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(const [i,q] of WLD.entries()){const z=43+i,o=WO[z],w=zW(z),h=zH(z),used=[],town=(x,y)=>STL.some(S=>Math.abs(S.x-o[0]-x)+Math.abs(S.y-o[1]-y)<1300);
  const open=(x,y)=>x>150&&y>150&&x<w-150&&y<h-150&&!wildBlk(o[0]+x,o[1]+y)&&!town(x,y)&&!VSTOP.some(v=>Math.abs(v.wx-o[0]-x)+Math.abs(v.wy-o[1]-y)<900)&&roadD(o[0]+x,o[1]+y)>90;
  const spot=gap=>{for(let t=0;t<400;t++){const x=Math.round(150+r()*(w-300)),y=Math.round(150+r()*(h-300));if(!open(x,y)||used.some(u=>Math.abs(u[0]-x)+Math.abs(u[1]-y)<gap))continue;used.push([x,y]);return [x,y]}return null};
  let fa;if(typeof q[2]==='string'){const b=WREGN[+q[2].slice(1)],rg=b[0]==='Seafarer Isle'?'isle':b[0]==='Sapphire Isles'?'saph':RGOF[b[1]];fa=Object.keys(ANI).filter(t=>ANI[t].rg===rg&&!ANI[t].mb).map(t=>[t,3])}else fa=WFAU[q[2]]||WFAU[0];
  for(const [t,n] of fa)for(let k=0;k<n*(ANI[t].mon?1:2);k++){const p=spot(220);if(p)HUNT.push([z,t,p[0],p[1]])} /* animals twice over (it2's list item 22, 2026-12-22: "better hunting spots") */
  const rk=typeof q[2]==='string'?[]:WROCK[q[2]]||[];if(rk.length)WRK[z]=rk.map(k=>{const p=spot(200);return p&&{z,k,x:p[0],y:p[1],dt:0,big:0}}).filter(Boolean)}}
for(const z in NRG)RCNEED[z]=NRG[z].need; /* their chests' locks */
for(const h of HUNT)if(RGZ(h[0])&&h[1]!=='mboss'){const [dx,dy]=fixSpot(h[0],[[h[2],h[3]]]);h[2]+=dx;h[3]+=dy}
for(const q of [[0,'ghoul',330,230],[0,'ghoul',560,380],[0,'wraith',480,200],[1,'ghoul',600,240],[1,'wraith',330,250],[1,'wraith',260,460],[1,'troll',480,380],[2,'troll',560,360],[2,'troll',330,230],[2,'wraith',480,200],[2,'wraith',250,470]])HUNT.push([DKM+q[0],q[1],q[2],q[3]]); /* the Dark Oak mine's: the old shaft's kinds */
/* ---- deep caves (bond, it2, 2026-12-22, item 20 of the #suggestions list: "in the front of the cave its safe but the further you go back ... harder and
   harder enemys"; it2: "all caves should be like that"). Every cave's mouth, CVSAFE px round its ladder up (CVUP, the same in every cave), is safe:
   monsters stop chasing you there (inElfT). Monsters that live further in are tougher: aDk = 1 out to CVD0 px from the ladder, rising to 2 at CVD1:
   their health and bite are multiplied by it, and a deep one may drop twice. Part of the online world (+ - * / sqrt), worked out from where the
   creature lives (hx, hy), so nothing new is saved or sent */
const CVUP=[120,110],CVSAFE=190,CVD0=260,CVD1=900;
function cvSafe(z,x,y){if(!CVZ(z))return false;const dx=x-CVUP[0],dy=y-CVUP[1];return dx*dx+dy*dy<CVSAFE*CVSAFE}
function aDk(a){if(!CVZ(a.z)||a.z===DPZ /* (its creatures have their own levels) */)return 1;const dx=a.hx-CVUP[0],dy=a.hy-CVUP[1],d=Math.sqrt(dx*dx+dy*dy);return 1+Math.min(1,Math.max(0,(d-CVD0)/(CVD1-CVD0)))}
function aMax(a){return Math.round(ANI[a.t].hp*aDk(a))}
const mkAni=([z,t,x,y],i)=>{const a={id:i,t,z,x,y,hx:x,hy:y,hp:0,cd:0,fl:0,fx:x,fy:y,tg:-1,wt:0,wx:x,wy:y,dead:0,f:1,flash:0,slow:0,lure:-1,lc:0,fz:1};a.hp=aMax(a);if(ANI[t].ev)a.dead=30; /* a world event's creature sleeps until its event (world/world-events.js) */return a},mkAnimals=()=>HUNT.map(mkAni); /* fz: nobody is near, so it stands still at home (rlRest) and costs nothing: everywhere since 2026-12-15 (it2: online lag, 3,000 creatures) */
let PA=[],HD=[]; /* it2: out hunting, shots fly (PA) and animals drop bones (HD), as in a dungeon */
let TR=[],TRN=1,TCP=new Set(); /* TCP: catches that came in a private room's repair copy pay nothing */
 /* set traps: {id, o (owner slot), z, x, y, k (kind), t (age), c (caught animal kind or ''), a (animal walking to it, -1)} */
let A=mkAnimals(),HV=[],ACP=new Set(); /* ACP: animals that came from a private room's repair copy pay nothing until they respawn */ /* HV: arrows and spells in flight (only for show) */
/* a player who is out and about: not in a fight, a shop, their house, or away */
const inTown=p=>!!p&&!p.left&&!p.away&&!p.busy&&(WP!=='fight'||!!p.tw);
/* it2 (2026-12-09): out in the world, not in a dungeon fight. Solo, WP stays 'town' and your zone stays set during a fight, so inTown alone
   said "outside" in every solo dungeon: prayers never came on and the special went at the woods' animals */
const outFight=p=>inTown(p)&&(ONLINE||state!=='play');
let huntMsg=0;
/* it2: hits, numbers and sounds from the wilds only where you are (another zone's fights stay there) */
const atMe=z=>!!P&&!PRED&&inTown(P)&&state==='town'&&P.zn===z;
/* an attack out in the wilds or the mine, as in a dungeon (it2, 2026-12-06): melee arcs, arrows and spells along your aim (they hit at
   once; the shot you see is for show), blasts, every boss weapon's own attack and the special (Space). Shared: SR only */
const SCR=240;
function scareNear(p){if(!HZ(p.zn))return;for(const a of A){if(a.fz||a.z!==p.zn||a.dead>0||a.tg>=0||ANI[a.t].mon||ANI[a.t].b==='agg'||dist(a.x,a.y,p.x,p.y)>=SCR)continue;
 if(a.lure>=0){const l=TR.find(r=>r.id===a.lure);if(l)l.a=-1;a.lure=-1}a.lc=3;a.fl=1.5;a.fx=p.x;a.fy=p.y}}
function fireA(p,spec){if(p.sh)return;scareNear(p);if(p.style!=='melee'&&mine(p))ammoUse(p.style);const s=p.style,[ux,uy]=unit(p.tx-p.x,p.ty-p.y),m=kMh(p,s),L=A.filter(a=>!a.fz&&!(a.dead>0)&&a.z===p.zn),here=atMe(p.zn),ar=a=>ANI[a.t].r,now=performance.now();
 p.sa=Math.atan2(uy,ux); /* sa is only for drawing */
 const vis=(x,y,tx,ty,c,w,ln)=>{if(here&&HV.length<80)HV.push({x,y,tx,ty,t0:now,s,c,w,ln})},ring=(x,y,r,c)=>{if(here&&HV.length<80)HV.push({x,y,tx:x,ty:y,t0:now,s,c,ring:r})};
 const ray=(ox,oy,dx,dy,len)=>L.map(a=>{const vx=a.x-ox,vy=a.y-oy,t=vx*dx+vy*dy,px=vx-dx*t,py=vy-dy*t;return [a,t,Math.sqrt(px*px+py*py)]}).filter(([a,t,d])=>t>0&&t<len&&d<ar(a)+6).sort((a,b)=>a[1]-b[1]).map(r=>r[0]);
 const hit=(a,n)=>{if(!(a.dead>0))hitAnimal(a,p,n,s)};
 if(s==='melee'){
  const cv_=p.kit.w.melee==='cleave',wk=spec?-1:p.kit.eq.melee,ga=!spec&&kG(p,'melee',2),ca=!spec&&WA(p,'melee').ca!=null?WA(p,'melee').ca-(ga?.3:0):!spec&&WA(p,'melee').ci?-1.01:wk===5?(ga?.4:.75):cv_?(ga?-.5:0):ga?0:.5,range=spec?95:WA(p,'melee').rg?WA(p,'melee').rg:wk===5?120:cv_?70:62,mm=spec?m:wDm(p,'melee',m),hitI=[];
  p.swing=p.swT=spec?.36:.18;p.spec_=spec;p.arc=!spec&&WA(p,'melee').ar?WA(p,'melee').ar+(ga?.3:0):!spec&&WA(p,'melee').ci?Math.PI:ga?(wk===5?1.16:cv_?Math.PI*2/3:Math.PI/2):wk===5?Math.PI/5:cv_?Math.PI/2:Math.PI/3;p.rng=range;if(here)sfx(spec?'specm':WA(p,'melee').hv?'heave':'swing',60);
  if(wk===6)ring(p.x+ux*34,p.y+uy*34,24,'#8a5ad0');if(wk===7)ring(p.x+ux*36,p.y+uy*36,20,'#e03020');if(wk===5)ring(p.x+ux*100,p.y+uy*100,14,'#5ac8e8'); /* as in a dungeon (it2, 2026-12-09) */
  if(spec&&here)later(.12,()=>burst(p.x,p.y,26,['#ffd84a','#fff2a0','#ffffff'],260,.45));
  if(!spec&&kHas(p,'melee','quake')&&(p.qc=(p.qc||0)+1)%4===0){ring(p.x,p.y,120,'#fa4');for(const a of L)if(!(a.dead>0)&&dist(a.x,a.y,p.x,p.y)<120+ar(a))hit(a,SR(0,m))}
  for(const a of L){const dx=a.x-p.x,dy=a.y-p.y,d=Math.sqrt(dx*dx+dy*dy);
   if(d<range+ar(a)&&(spec||d===0||(dx*ux+dy*uy)/d>ca)){for(let k=0;k<(spec||wk===7||!spec&&WA(p,'melee').tw?2:1);k++)hit(a,SR(0,mm));hitI.push(a.id);const kb=ANI[a.t].rb||ANI[a.t].np?0:cv_?18:10; /* the realm's bosses can't be pushed: you'd shove one so far from home that it went back and healed */if(d>0){const kx=a.x,ky=a.y;a.x=cl(a.x+dx/d*kb,0,zW(a.z));a.y=cl(a.y+dy/d*kb,0,zH(a.z));if(RGZ(a.z)&&vhBlk(WO[a.z][0]+a.x,WO[a.z][1]+a.y)||CVZ(a.z)&&!cvOK(a.z,a.x,a.y)){a.x=kx;a.y=ky}}}} /* (nobody is knocked into the castle's walls, or a cave's) */
  if(wk===4){ring(p.x,p.y,82,'#c8902a');for(const a of L)if(!hitI.includes(a.id)&&dist(a.x,a.y,p.x,p.y)<82+ar(a))hit(a,SR(0,Math.max(1,Math.round(m*.5))))}
  {const er=spec?0:WA(p,'melee').er||0;if(er&&hitI.length&&rnd()<er){const x=p.x+ux*46,y=p.y+uy*46;ring(x,y,DFER,'#ff7a1a');for(const a of L)if(!(a.dead>0)&&dist(a.x,a.y,x,y)<DFER+ar(a))hit(a,SR(1,Math.max(1,Math.round(m*.6))))}} /* the Slagbreaker */
  if(RZ.length&&p.zn===RLM)rbBat(p,p.x+(spec?0:ux*42),p.y+(spec?0:uy*42),spec?range:48);
  if(spec)ring(p.x,p.y,range,'#ffd84a');return}
 if(s==='ranged'){const wk=spec?-1:p.kit.eq.ranged,wa=spec?{}:WA(p,'ranged'),n=spec?5:wa.fan>1?wa.fan:wk===5||wa.fan?3:wk===7?2:(kHas(p,'ranged','multi')?2:1),bl=p.kit.w.ranged==='blast';
  for(let i=0;i<n;i++){const o=spec?(i-2)*.14:wk===5||wa.fan?(i-(n-1)/2)*(wa.fs||.22):wk===7?0:(n===2?(i-.5)*.16:0),c=dcos(o),sn=dsin(o),off=wk===7?(i-.5)*14:0,v=wa.v||(wk===6?640:520);
   PA.push({id:NID++,z:p.zn,x:p.x-uy*off,y:p.y+ux*off,vx:(ux*c-uy*sn)*v,vy:(ux*sn+uy*c)*v,s,life:wa.lf||bowLife(p),fr:wa.far?wa.lf:0,rad:wa.rad||0,pierce:(kHas(p,'ranged','pierce')?1:0)+(wk===6?1:0)+(wa.pc&&(wa.kb||wa.vk||wa.xb)?wa.pc:0)+(!spec&&kG(p,'ranged',8)?1:0),gb:!spec&&kG(p,'ranged',1)?1:0,blast:bl,sp:spec,o:p.slot,hit:[],dm:wa.dm||1,hg:!!wa.hg,ch:wk===6,vk:wa.vk?wa.vk:wk===4?'flame':wk===5?'silk':wk===6?'bolt':''})}
  if(wa.ec)PA.push({id:NID++,z:p.zn,x:p.x-ux*70,y:p.y-uy*70,vx:ux*(wa.v||520),vy:uy*(wa.v||520),s,life:.95,pierce:wa.pc||0,o:p.slot,hit:[],dm:ECHD,hg:!!wa.hg,vk:wa.vk,gh:1}); /* the Hollow Throne's weapons: an echo behind the shot */
  if(here)sfx(spec?'specr':'bow',60);return}
 /* magic */
 if(spec){const Z=WO[p.zn]?[-1e5,1e5,-1e5,1e5]:[0,zW(p.zn),0,zH(p.zn)],x=cl(p.tx,Z[0],Z[1]),y=cl(p.ty,Z[2],Z[3]),r=mSpec(p,x,y,m,{L,r:ar,hit,W:Z}); /* Z: in the one world an area has no edge */if(RZ.length&&p.zn===RLM)rbBat(p,x,y,60); /* as in a dungeon: anywhere you aim */
  if(here)mspFx(p,x,y,r);return}
 if(WA(p,'magic').swp){mSweep(p,ux,uy,m,L,ar,hit);if(RZ.length&&p.zn===RLM)rbBat(p,p.x+ux*60,p.y+uy*60,70);if(here){swShow(p,ux,uy);sfx('heave',60)}return} /* a scythe staff */
 const wk=p.kit.eq.magic,wa=WA(p,'magic'),v=wa.v?wa.v:wk===4?260:wk===5?430:wk===6?1000:wk===7?250:340;
 for(const [fx,fy] of mFan(wa,ux*v,uy*v))for(const [vx,vy] of gemSplit(p,fx,fy))PA.push({id:NID++,z:p.zn,x:p.x,y:p.y,vx,vy,gb:(kG(p,'magic',1)?1:0)+(wa.jp||0),s,life:wa.lf?wa.lf:wk===4?1.8:wk===6?.32:wk===7?1.6:1.1,o:p.slot,hit:[],dm:(WA(p,'magic').dm||1)*(kG(p,'magic',16)?GSPLD:1),hm:wk===4,hg:!!wa.hg,sl:wk===5,bm:wk===6,pierce:wk===6?99:wa.pc||0,rad:wk===7?70:wa.rad||0,vk:wa.vk?wa.vk:wk===4?'skull':wk===5?'ice':wk===6?'beam':''});
 if(wa.ec)PA.push({id:NID++,z:p.zn,x:p.x-ux*60,y:p.y-uy*60,vx:ux*v,vy:uy*v,s,life:1.25,o:p.slot,hit:[],dm:ECHD,hg:!!wa.hg,pierce:wa.pc||0,rad:wa.rad||0,vk:wa.vk,gh:1});
 if(here)sfx('cast',60)}
/* the hunting grounds' shots and bones, stepped like the dungeon's */
function shotStep(dt){const now=performance.now();
 for(const b of PA){const p=PL[b.o],L=A.filter(a=>a.z===b.z&&!(a.dead>0)),here=atMe(b.z),ring=(x,y,r,c)=>{if(here&&HV.length<80)HV.push({x,y,tx:x,ty:y,t0:now,s:b.s,c,ring:r})};
  if(!p||p.left||!inTown(p)||p.zn!==(b.oz!=null?b.oz:b.z)){b.life=0;continue}
  if(b.hm&&L.length){let t=null,td=1e9;for(const a of L){const d=dist(a.x,a.y,b.x,b.y);if(d<td){td=d;t=a}}
   const [ux,uy]=unit(t.x-b.x,t.y-b.y),sp=Math.sqrt(b.vx*b.vx+b.vy*b.vy),k=Math.min(1,dt*6);b.vx+=(ux*sp-b.vx)*k;b.vy+=(uy*sp-b.vy)*k;const s2=Math.sqrt(b.vx*b.vx+b.vy*b.vy)||1;b.vx=b.vx/s2*sp;b.vy=b.vy/s2*sp}
  if(b.hg)hgTurn(b,L,dt);
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(RZ.length&&b.z===RLM&&rbBat(p,b.x,b.y,12)){b.life=0;continue}
  if(CVZ(b.z)&&cvF(b.z,b.x,b.y)<-4){b.life=0;continue} /* it hits the cave's stone */
  for(const a of L){const r=ANI[a.t].r;if(b.hit.includes(a.id)||dist(b.x,b.y,a.x,a.y)>=r+5)continue;
   const mm=Math.max(1,Math.round(kMh(p,b.s)*(b.dm||1)*farK(b)));
   if(b.s==='ranged'){hitAnimal(a,p,SR(0,mm),'ranged');
    if(b.blast){const br=b.rad||42;ring(a.x,a.y,br,'#f80');for(const o of L)if(o!==a&&dist(o.x,o.y,a.x,a.y)<br+ANI[o.t].r)hitAnimal(o,p,SR(0,Math.ceil(kMh(p,'ranged')/2)),'ranged')}
    if(b.ch)for(const o of L.filter(o=>o!==a&&!b.hit.includes(o.id)&&dist(o.x,o.y,a.x,a.y)<130).sort((u,v)=>dist(u.x,u.y,a.x,a.y)-dist(v.x,v.y,a.x,a.y)).slice(0,2)){ring(o.x,o.y,18,'#9ce8ff');hitAnimal(o,p,SR(0,Math.max(1,Math.round(mm*.5))),'ranged',true)}}
   else if(b.bm){hitAnimal(a,p,SR(0,mm),'magic');if(!p.ghost&&p.kit.w.magic==='drain'&&p.hp<p.max)p.hp=Math.min(p.max,p.hp+1)}
   else{const rr=b.rad||(kHas(p,'magic','wide')?64:40);ring(b.x,b.y,rr,'#59f');let n=0;for(const o of L)if(dist(o.x,o.y,b.x,b.y)<rr+ANI[o.t].r){hitAnimal(o,p,SR(0,mm),'magic');n++;if(b.sl)o.slow=2.5}
    if(n&&!p.ghost&&p.kit.w.magic==='drain')p.hp=Math.min(p.max,p.hp+Math.min(3,n))}
   if(b.pierce>0){b.pierce--;b.hit.push(a.id);continue}if(gemBounce(b,a,L))break;b.life=0;break}}
 /* it2 (2026-12-09): a shot that leaves its area flies on into the next one (shots stopped dead at the North woods' edge) */
 for(const b of PA){if(b.life<=0||b.z===ELZ||(b.x>=0&&b.x<zW(b.z)&&b.y>=0&&b.y<zH(b.z)))continue;const q=WO[b.z];if(!q)continue;const wx=q[0]+b.x,wy=q[1]+b.y;
  for(const z in WO){const r=WO[z];if(+z!==b.z&&wx>=r[0]&&wx<r[0]+zW(+z)&&wy>=r[1]&&wy<r[1]+zH(+z)){if(b.oz==null)b.oz=b.z;b.z=+z;b.x=wx-r[0];b.y=wy-r[1];break}}}
 PA=PA.filter(b=>b.life>0&&(WO[b.z]||(b.x>-20&&b.x<zW(b.z)+20&&b.y>-20&&b.y<zH(b.z)+20))); /* out in the one world a shot flies on over the land between areas (it2, the world 2x) until it runs out */
 for(const d of HD){d.life-=dt;if(d.life<=0)continue;
  for(const p of PL){if(!inTown(p)||p.zn!==d.z||p.ghost||dist(p.x,p.y,d.x,d.y)>24)continue;const big=d.k==='bbone',i=Math.min(9,Math.floor(d.lv/10)),xp=(big?BIGXP:BONEXP)[i];
   p.pr=Math.min(p.prMax,p.pr+(big?15:8));if(mine(p)){G.xp.pray+=xp;splat(P.x,P.y-34,(big?'Big bones':'Bones')+' +'+xp+' xp','#8cf');lvl('pray');if(big)blBone()}if(atMe(d.z))sfx('bones',60);d.life=0;break}}
 HD=HD.filter(d=>d.life>0)}
const LEASH=1200,RTSP=2.4; /* it2 (2026-12-11): monsters chase further (was 750), then hurry home at RTSP x their speed (was 1.1) */
const HSPR=[1580,1500,46]; /* Frostpeak's hot spring by the camp: [x, y, radius] in the zone */
let LAVAN=0; /* (for show: how soon the lava warning may show again) */
/* things that hurt out in the world (it2, 2026-12-14: "like they would in real life, slowly but constantly until you leave"): standing at the
   lava's edge takes 5% of your max HP a second (and you don't heal while something hurts you) and sets you on fire, which goes on for 5 s after you leave (2% a second); brushing a cactus
   takes 1% a second. Only on the land (HZW: the world's zones, not the caves). Part of the online world: + - * / only, and the trees come from
   their buckets, which every computer makes the same way */
const HZW=new Set(WZ),HZF=5;
function cactNear(x,y){let hit=false;forNear(x,y,50,t=>{if(!hit&&t[2]==='cactus'){const dx=x-t[0],dy=y-t[1]-20;if(dx*dx+dy*dy<22*22)hit=true}});return hit}
function hazStep(p,dt){if(devFly(p)||kdv(p,'god'))return false;const o=WO[p.zn],x=o[0]+p.x,y=o[1]+p.y;let f=0,k='';
 if(p.zn!==RLM&&lavaNear(x,y)){ /* (in the Forgotten Realm it's long cold: in the grey it looked like a road) */f=.05;k='lava';p.onf=HZF}
 else{if(cactNear(x,y)){f=.01;k='cactus'}if(p.onf>0){p.onf=Math.max(0,p.onf-dt);f+=.02;k=k||'fire'}}
 if(!f)return false;p.hp-=p.max*f*dt;
 if(p===P&&!(LAVAN>0)){LAVAN=3;note(k==='lava'?'The lava burns! Step away from it.':k==='cactus'?'Ouch! The cactus spines prick you.':'You are on fire!',2)}
 if(p.hp<=0)knockOut(p,k==='lava'?'The lava was too hot.':k==='cactus'?'The cactus spines wore you down.':'You burned.');return true}
/* on fire (show only): flames licking up you */
function onFire(p){const b=state==='play'?0:brLift(p.x+OX3,p.y+OY3)*CP3,t=performance.now()/1000;for(let k=0;k<12;k++){const ph=(t*1.6+k/12)%1,x=p.x-9+((k*37)%18)+Math.sin(t*7+k)*2,y=p.y-b-4-ph*40-(k%3)*4,s=4*(1-ph)+1.5;
 ctx.fillStyle=ph<.35?'rgba(255,240,150,.95)':ph<.7?'rgba(255,150,30,.9)':'rgba(220,60,20,'+(1-ph)*1.6+')';ctx.fillRect(x-s/2,y-s/2,s,s)}litW(p.x,p.y-b,20,60,'255,140,50')}
/* knocked out anywhere out in the world: you wake up in town and drop half your coin pouch (it2, 2026-12-14; it was nothing lost) */
function knockOut(p,why){const rl=p.zn===RLM,fz=p.zn,fx=p.x,fy=p.y;p.hp=p.max;p.onf=0;p.rd=0;p.rw=0;const I=innOf(p);if(I&&I.dh!=null){p.zn=DHZ0+I.dh;p.x=I.sx;p.y=I.sy}else if(I&&I.up){const q=WO[ELZ];p.zn=ELZ;p.x=I.sx-q[0];p.y=I.sy-q[1]}else if(I){const z=zAt(I.sx,I.sy),q=WO[z>=0?z:0];p.zn=z>=0?z:0;p.x=I.sx-q[0];p.y=I.sy-q[1]}else{p.zn=0;p.x=400;p.y=396}for(const o of A)if(o.tg===p.slot)o.tg=-1; /* at your inn, or in the town square */
 if(p===P&&earn())blOut(); /* the holy flame goes out */
 if(p===P&&earn()&&rl)rlLose(why+' You woke up '+(innOf(p)?'at '+innOf(p).n:'in town')+'.');else if(p===P&&earn()){const c=(G.purse||0)-Math.floor((G.purse||0)/2);G.purse=(G.purse||0)-c;note(why+' You woke up '+(innOf(p)?'at '+innOf(p).n:'in town')+'.'+grFall(fz,fx,fy,c),7);save()}} /* what you dropped lies at a gravestone (world/graves.js) */
const lavaNear=(x,y)=>{const dx=x-CRATER[0],dy=y-CRATER[1];return dx*dx+dy*dy<(CRATER[2]+45)*(CRATER[2]+45)||polyD(x,y,LAVA)<60||gK(x,y)===WKI.lava||gK(x+40,y)===WKI.lava||gK(x-40,y)===WKI.lava||gK(x,y+40)===WKI.lava||gK(x,y-40)===WKI.lava};
function huntStep(dt){LAVAN-=dt;
 trapStep(dt);seaStep(dt);skbStep(dt);evStep(dt);shotStep(dt);rzStep(dt);
 for(const p of PL){if(!inTown(p))continue;
  p.swing-=dt;p.cd=(p.cd||0)-dt;p.eat=(p.eat||0)-dt;p.flash-=dt;if(p.wd>0)p.wd=Math.max(0,p.wd-dt);
  if(!(HZW.has(p.zn)&&hazStep(p,dt)))p.hp=Math.min(p.max,p.hp+(HUNTZ(p.zn)?p.kit.rg+.2:3)*dt);goldB(p,dt); /* lava and cactus hurt, and you don't heal while they do (it2, 2026-12-14) */ /* slow healing out hunting, quick in town and at the lake */
  if(p.zn===32){const dx=p.x-HSPR[0],dy=p.y-HSPR[1];if(dx*dx+dy*dy<HSPR[2]*HSPR[2])p.hp=Math.min(p.max,p.hp+12*dt)} /* Frostpeak's hot spring (it2, 2026-12-10) */
  if(CBZ(p.zn))p.spec=Math.min(100,(p.spec||0)+(kPA(p,'fury')?8:4)*dt); /* the special refills out here too */
  if(CBZ(p.zn)){p.pr=Math.min(p.prMax,p.pr+p.kit.prg*dt);if(kPA(p,'heal'))p.hp=Math.min(p.max,p.hp+1.5*dt); /* prayer points refill out here; prayers need the blessing (world/blessing.js) */
   blStep(p,dt)}
  rideStep(p,dt); /* the horse (world/stable.js) */
  if(!(CBZ(p.zn))||!p.dn||p.cd>0||p.eat>0)continue;
  if(p.rd){if(p===P&&!PRED&&!quiet)rideNo();continue} /* no fighting from the saddle (it2's 1a) */
  p.cd=CD[p.style]/kAtk(p,p.style);fireA(p,false); /* it2: attacks work as in a dungeon */
  if(p===P&&(CHP||FSH||MNP||GTH)){CHP=FSH=MNP=GTH=null} /* it2 (2026-12-09): shooting stops woodcutting, fishing, mining and gathering (only this computer's own) */
 }
 if(!PRED)nearSet();
 for(const a of A){if(a.fz){if(PRED||!rlNearP(a))continue;a.fz=0}const d=ANI[a.t];a.flash-=dt;
  if(a.dead>0){if(d.ev){a.dead=30;continue} /* events' creatures never come back by themselves */a.dead-=dt;if(a.dead<=0){a.dead=0;a.x=a.hx;a.y=a.hy;a.hp=aMax(a);a.tg=-1;a.fl=0;a.ff=0;a.burn=0;a.slow=0;a.rt=0;ACP.delete(a.id)}continue}
  if(!PRED&&!rlNearP(a)&&!d.ev){rlRest(a);continue}
  a.cd-=dt;a.fl-=dt;a.wt-=dt;
  if(a.burn>0){a.burn-=dt;a.bt=(a.bt||0)-dt;if(a.bt<=0){a.bt=.6;const q=PL[a.bo];if(q&&!q.left&&inTown(q)&&q.zn===a.z)hitAnimal(a,q,SR(1,a.bd>3?a.bd:3),'ranged',true);else a.burn=0}if(a.dead>0)continue} /* burning, bleeding: as in a dungeon */
  let tp=a.tg>=0?PL[a.tg]:null;
  /* it2 (2026-12-09): a monster chases you a long way (LEASH from where it lives), then gives up and walks all the way home, ignoring everyone */
  if(a.rt){if(dist(a.x,a.y,a.hx,a.hy)<10){a.rt=0;if(a.hl){a.hp=aMax(a);a.hl=0}}else{tp=null;a.tg=-1}} /* back home after giving up: healed (it2, 2026-12-12) */
  if(tp&&(!inTown(tp)||tp.zn!==a.z||dist(a.x,a.y,a.hx,a.hy)>(a.z===RLM?RLLS:LEASH)||inElfT(a.z,tp.x,tp.y))){tp=null;a.tg=-1;a.rt=1;a.hl=1} /* (the elven town: they stop at its edge) */
  if(!tp&&!a.rt&&!(a.fl>0&&a.ff)&&(d.b==='agg'||d.b==='semi')){let bd=d.rb?RBSEE:a.z===RLM?RLSE:d.b==='semi'?70:150;for(const p of PL)if(inTown(p)&&p.zn===a.z&&!calm(d,a.z,p)){const q=dist(p.x,p.y,a.x,a.y);if(q<bd){bd=q;tp=p;a.tg=p.slot}}}
  if(d.rb&&rbStep(a,d,tp,dt))continue; /* the Forgotten Realm's bosses: their own attacks */if(d.vb&&vhStep(a,d,tp,dt))continue; /* the Count */if(d.np)gmStep(a,tp,dt); /* the Gloam Mother */
  let gx=null,gy=null,sp=d.sp;if(a.slow>0){a.slow-=dt;sp*=.5}if(d.np&&tp&&dist(tp.x,tp.y,a.x,a.y)>GMFAR)sp*=GMRUN; /* the Gloam Mother runs after whoever keeps away */
  const lq=a.lure>=0?TR.find(q=>q.id===a.lure):null;
  if(a.rt){gx=a.hx;gy=a.hy;sp*=RTSP}
  else if(lq&&!tp&&!(a.fl>0)){gx=lq.x;gy=lq.y;sp*=.45}
  else if(a.fl>0&&(d.b==='flee'||a.ff)){const [ux,uy]=unit(a.x-a.fx,a.y-a.fy);gx=a.x+ux*60;gy=a.y+uy*60;sp*=1.15}
  else if(tp){const q=dist(tp.x,tp.y,a.x,a.y);if(q>(d.rng||d.r+16)){gx=tp.x;gy=tp.y;
    /* it2 (2026-12-12): you could pull a monster to where it couldn't get at you (behind water, rocks, the edge of its area) and it just stood there.
       Now a monster that stops getting closer steps round to one side, then the other; after 3 s it gives up, walks home and heals */
    if(a.sk>.6){const [ux,uy]=unit(tp.x-a.x,tp.y-a.y),sd=a.sk>1.8?-(a.sd||1):(a.sd||1);gx=a.x-uy*sd*60+ux*20;gy=a.y+ux*sd*60+uy*20}}else if(a.cd<=0){a.cd=d.rng?2:1.6;biteP(tp,SR(0,Math.max(Math.round(d.d*aDk(a)*evBite(d)),2)),a);if(d.rng&&atMe(a.z)&&HV.length<80)HV.push({x:a.x,y:a.y-14,tx:tp.x,ty:tp.y-14,t0:performance.now(),s:aniS(d),c:d.mag?'#b0a0ff':'#c8a060',en:1})}} /* archers shoot from range */
  else{if(a.wt<=0){a.wt=SR(2,6);a.wx=a.hx+SR(-90,90);a.wy=a.hy+SR(-60,60)}if(dist(a.wx,a.wy,a.x,a.y)>6){gx=a.wx;gy=a.wy;sp*=.35}}
  const ch=!!tp&&gx!==null&&!a.rt&&!(a.fl>0),sx0=a.x,sy0=a.y,tu=tp?unit(tp.x-a.x,tp.y-a.y):null;
  if(gx!==null){const [ux,uy]=unit(gx-a.x,gy-a.y),x0=a.x,y0=a.y;a.x+=ux*sp*dt;a.y+=uy*sp*dt;if(ux>0)a.f=1;else if(ux<0)a.f=-1;
   if(RGZ(a.z)||a.z===RLM){const o=WO[a.z],ok=(x,y)=>(a.z===RLM?rlFree(o[0]+x,o[1]+y,o[0]+x0,o[1]+y0):!wildBlk(o[0]+x,o[1]+y))&&!inElfT(a.z,x,y)&&!ibBoxW(o[0]+x,o[1]+y,6); /* out in the regions, monsters keep to the land (Moonshadow Lake's water, it2 2026-12-10) */
    if(!ok(a.x,a.y)){if(ok(a.x,y0))a.y=y0;else if(ok(x0,a.y))a.x=x0;else if(a.rt){a.x=a.hx;a.y=a.hy}else{a.x=x0;a.y=y0}}}}
  a.x=cl(a.x,BX0+10,zW(a.z)-28);a.y=cl(a.y,ZTOP,a.z===4?zH(4)-74:zH(a.z)-24);
  if(CVZ(a.z)&&!cvOK(a.z,a.x,a.y)){const q=cvStep(a.z,sx0,sy0,a.x,a.y);a.x=q[0];a.y=q[1];if(a.rt&&dist(a.x,a.y,a.hx,a.hy)>dist(sx0,sy0,a.hx,a.hy)-sp*dt*.2){a.x=a.hx;a.y=a.hy}} /* the caverns' stone; one that can't find its way home is simply back there */
  if(a.z===8&&!isleOK(a.x,a.y)){a.x=ISLE.x+(a.x-ISLE.x)*.97;a.y=ISLE.y+(a.y-ISLE.y)*.97} /* the isle's animals stay on the sand */
  if(ch){if((a.x-sx0)*tu[0]+(a.y-sy0)*tu[1]<sp*dt*.35){ /* its own step toward you was too small (you running away doesn't count) */if(!(a.sk>0))a.sd=(a.id&1)?1:-1;a.sk=(a.sk||0)+dt}else a.sk=Math.max(0,(a.sk||0)-dt*.5);
   if(a.sk>3&&d.rb){a.sk=.7;a.sd=-(a.sd||1)} /* a realm boss never gives up over a tree in its way: its attacks reach you anyway */
   if(a.sk>3&&d.np&&dist(tp.x,tp.y,a.x,a.y)<260){a.sk=.7;a.sd=-(a.sd||1)} /* nor does the Gloam Mother (np: can't be pushed either) while you're near: shoved against the rock, she went home and healed */
   if(a.sk>3){a.tg=-1;a.rt=1;a.hl=1;a.sk=0}}else a.sk=0 /* stuck: see above */
 }
}
/* a hit on an animal: combat XP as in a fight; the one who brings it down gets Hunter XP and its meat and hide.
   Below the animal's Hunter level your hits do nothing (but it still notices you) */
/* it2: while any player stands within SCARE of a trap, animals won't come to it, and any animal inside that ring runs off */
const SCARE=160,scared=q=>PL.some(p=>p&&!p.left&&inTown(p)&&p.zn===q.z&&dist(p.x,p.y,q.x,q.y)<SCARE);
/* it2 (2026-12-07): a trap waits 6 s (was 4) before it can draw prey in, and a spot tires: every catch there, and every 3
   minutes it has stood there, makes each try less likely (1 / (1 + .3 x tiredness)). Pick the trap up and set it somewhere new to start fresh */
const TRW=6,trapTire=q=>(q.n||0)+(q.ag||0)/180;
function trapStep(dt){
 TR=TR.filter(q=>{const p=PL[q.o];if(!p||p.left){for(const a of A)if(a.lure===q.id)a.lure=-1;return false}return true});
 for(const q of TR){q.t+=dt;q.ag=(q.ag||0)+dt;const r=TRAPS[q.k];if(q.c||q.a>=0||q.t<TRW*(1-(r.sp||0))*kdv(PL[q.o],'hunt')||scared(q))continue;
  const bt=BAITS[(q.b||0)-1];if(SR(0,999)>=1000/(1+(bt?.15:.3)*trapTire(q))){q.t=0;continue} /* a worn-out spot: wait another round */const p=PL[q.o];let b=null,bd=320*(1+(r.sp||0))*(bt?BAITX:1);
  for(const a of A){if(a.fz||a.z!==q.z||a.dead>0||a.lure>=0||a.lc>0||a.tg>=0||!r.a.includes(a.t)||bt&&!bt.a.includes(a.t)||ANI[a.t].lv>(p.kit.hlv||1))continue;const d=dist(a.x,a.y,q.x,q.y);if(d<bd){bd=d;b=a}}
  if(b){b.lure=q.id;q.a=b.id}}
 for(const q of TR){if(q.c||!scared(q))continue;for(const a of A)if(!a.fz&&a.z===q.z&&!(a.dead>0)&&!(a.lc>0)&&!(a.tg>=0)&&!ANI[a.t].mon&&dist(a.x,a.y,q.x,q.y)<SCARE){if(a.lure>=0){const l=TR.find(r=>r.id===a.lure);if(l)l.a=-1;a.lure=-1}a.lc=3;a.fl=1.5;a.fx=q.x;a.fy=q.y}} /* in the ring with a player: run */
 for(const a of A){if(a.fz)continue;if(a.lc>0)a.lc-=dt;if(a.lure<0)continue;const q=TR.find(q=>q.id===a.lure);if(!q||a.dead>0||a.tg>=0){a.lure=-1;if(q)q.a=-1;continue}
  if(scared(q)){a.lure=-1;q.a=-1;a.lc=3;a.fl=1.5;a.fx=q.x;a.fy=q.y;if(PL[q.o]===P)note('You scared the '+ANI[a.t].n.toLowerCase()+' off! Stand back from your trap.',2.5);continue}
  if(dist(a.x,a.y,q.x,q.y)<8){const p=PL[q.o];a.lure=-1;q.a=-1;
   if(!TRAPS[q.k].u&&SR(0,999)<trapFail(p.kit.hlv||1,ANI[a.t].lv)*1000){a.lc=8;a.fl=2;a.fx=q.x;a.fy=q.y;
    if(SR(0,999)<TBRK[0]){TR=TR.filter(r=>r!==q);if(p===P&&RWD)trapGone(q.k,ANI[a.t].n)}else if(p===P)note('The '+ANI[a.t].n.toLowerCase()+' slipped free of your trap!',2.5)}
   else{q.c=a.t;q.b=0;q.n=(q.n||0)+1;a.dead=a.z===8?SR(5,8):SR(20,35);a.tg=-1;if(p===P){sfx('squeal');}if(p===P)note('Your '+TRAPS[q.k].n.toLowerCase()+' caught a '+ANI[a.t].n.toLowerCase()+'! Press E by it to collect.',3)}}}}
/* a catch collected: Hunter XP, meat (past deer only with the knife) and the hide, on the trap owner's computer */
function trapLoot(p,t,extra){if(!(p===P&&RWD))return;const d=ANI[t];if(!extra){qlKill({t,z:p.zn});G.xp.hunt+=sxp('hunt',d.xp);lvl('hunt');skDrop('hunt',d.lv,d.xp);if(t==='bat')batLoot()}
 const meat=d.lv<=KNIFE_MEAT||hasKnife(),L=meat?['h:'+t+':0','h:'+t+':1']:['h:'+t+':1'],gd=!extra&&Math.random()<GOLD;let k=0;for(const id of L)if(gotIt(id,gd)){G.log[id]=1;k++;if(!extra&&!gd)skDbl('hunt',id)}
 if(!meat)splat(P.x,P.y-60,'No knife: no meat','#ccc');
 if(k===2&&hasKnife()){let x=0;for(const id of ['h:'+t+':0','h:'+t+':1'])if(Math.random()<.5&&invAdd(id))x++;if(x)splat(P.x,P.y-60,'Knife: +'+x,'#f0d8c8')}
 sfx('coin',60);note(!meat&&k?'A '+d.n.toLowerCase()+' '+d.hide+' is in your bag. You need a butchering knife (Hilda) to get its meat.':k===2?'Raw '+d.n.toLowerCase()+' meat and a '+d.n.toLowerCase()+' '+d.hide+' are in your bag.':k?'Your bag filled up: some loot was left behind.':'Your inventory is full! Sell some loot to Pip.',2.5);save()}
/* a set trap back into your bag (G.tset lists the traps you have out); trapSync gives back any that are no longer in the world
   (refused, or gone because you reloaded or left) */
function trapBack(k){const i=G.tset.findIndex(e=>e.k===k);if(i<0)return;G.tset.splice(i,1);const id='j:'+k;if(!invAdd(id)){G.claim.push(id);note('Your bag is full: Captain Garrick is holding your '+TRAPS[k].n.toLowerCase()+'.',3)}save()}
let RODBRK=.01; /* the plain fishing rod snaps on 1 in 100 catches (the tests turn it off) */
let TBRK=[30,15]; /* shop traps break: in 1000 when an animal slips free, and when you empty a catch (the tests turn it off) */
function trapGone(k,an){const i=G.tset.findIndex(e=>e.k===k);if(i>=0)G.tset.splice(i,1);note((an?'The '+an.toLowerCase()+' broke free and wrecked your ':'Your ')+TRAPS[k].n.toLowerCase()+(an?'!':' broke as you emptied it.'),3.5);splat(P.x,P.y-60,'Trap broken!','#f88');sfx('hurt',60);save()}
function trapSync(){if(!G||!G.tset||!G.tset.length)return;const now=Date.now(),me=P?(P.slot||0):-1;
 for(let k=0;k<TRAPS.length;k++){const out=G.tset.filter(e=>e.k===k);if(!out.length)continue;const n=P&&state!=='title'&&state!=='lobby'?TR.filter(q=>q.o===me&&q.k===k).length:0;
  let extra=out.length-n;for(const e of out)if(extra>0&&now-e.t>3000){extra--;trapBack(k)}}}
/* bait beside your trap (a click on it in your bag, or the trap's own menu) */
function baitUse(j,q){q=q||nearTrap();if(!q)return note('Stand by a trap you have set, then click the bait to put it in.',3);if(q.c)return note('Collect your catch first.');if(q.b)return note('This trap already has bait: '+BAITS[q.b-1].n.toLowerCase()+'.');
 if(!baitFor(j,q.k))return note(BAITS[j].n+' draws '+baitAn(j)+', and a '+TRAPS[q.k].n.toLowerCase()+' can\'t catch those.',3);order({k:'bt',id:q.id,b:j+1});note(BAITS[j].n+' in the trap: only '+baitAn(j)+' will come, from twice as far.',3)}
const nearTrap=()=>state==='town'&&P&&HUNTZ(P.zn)?TR.find(q=>q.o===(P.slot||0)&&q.z===P.zn&&dist(q.x,q.y,P.x,P.y)<50)||null:null;
/* it2 (2026-12-09): hits outside follow the dungeon's rules (dmgE): the combat triangle (archers are ranged foes, the rest melee), the
   Bounty task bonus, execute, crits, slow, burning arrows, bleed and dragonfire, the Pharaoh's heal and the Stormcaller's jump. nb: a
   burn tick or a jump (no new effects) */
const aniS=d=>d.mag?'magic':d.rng?'ranged':'melee'; /* mag: the regions' wisps, mages, the Bog Hag and the Moonshadow Wraith (it2, 2026-12-10) */
function hitAnimal(a,p,n,s,nb){
 if(p===P)MUSF=performance.now(); /* for the music: you're in a fight (sound only) */
 const d=ANI[a.t],was=a.hp,K=p.kit,base=n,weak=WEAK[aniS(d)]===s,here0=atMe(a.z);let crit=false;
 {let mu=weak?1.5:1;if(K.slay&&slayOf(K.slay.t,a.t))mu*=K.slay.m;if(kHas(p,s,'exec')&&a.hp<aMax(a)/2)mu*=1.4;const wc=!nb&&WA(p,s).cr||0;crit=kHas(p,s,'crit')&&rnd()<.2||wc>0&&rnd()<wc;if(crit)mu*=2;n=Math.round(n*mu);if(weak&&n<1)n=1;
  if(n>0&&kHas(p,s,'slow'))a.slow=2.5;if(n>0&&!nb&&s==='ranged'&&kHas(p,'ranged','burn')){a.burn=3;a.bo=p.slot;a.bd=0;a.bk=0}
  if(n>0&&!nb&&(kG(p,s,4)||WA(p,s).bu))gemFire(a,p,s);if(n>0&&!nb&&WA(p,s).sl)a.slow=2.5;
  if(n>0&&!nb&&(K.w[s]==='bleed'||K.w[s]==='dfire'||K.w[s]==='poison')){a.burn=4;a.bo=p.slot;a.bd=Math.max(3,Math.round(K.base[s]*.25));a.bk=K.w[s]==='bleed'?1:K.w[s]==='poison'?-1:0}
  if(n>0&&!nb&&!p.ghost&&s==='magic'&&kHas(p,'magic','sun'))p.hp=Math.min(p.max,p.hp+Math.max(1,Math.round(n*.1)));
  if(n>0&&!nb&&s==='ranged'&&kHas(p,'ranged','storm')){let b=null,bd=120*120;for(const o of A)if(o!==a&&!o.fz&&o.z===a.z&&!(o.dead>0)){const q=(o.x-a.x)*(o.x-a.x)+(o.y-a.y)*(o.y-a.y);if(q<bd){bd=q;b=o}}
   if(b){if(here0&&HV.length<80)HV.push({x:b.x,y:b.y,tx:b.x,ty:b.y,t0:performance.now(),s,c:'#9ad0ff',ring:22});hitAnimal(b,p,Math.max(1,Math.round(base*.5)),s,true)}}
  if(here0&&n>0&&!nb&&weak)splat(a.x,a.y-d.r*2-20,'Weak!','#fd6');if(here0&&crit&&n>0)splat(a.x,a.y-d.r*2-34,'Crit!','#f8f')}
 if((p.kit.hlv||1)<d.lv){const gap=d.lv-(p.kit.hlv||1);n=Math.floor(n*Math.max(10,100-5*gap)/100); /* it2: the further below its Hunter level, the weaker your hits (5% a level, at least 10%) */
  if(p===P&&huntMsg<=0){huntMsg=6;note('A '+d.n.toLowerCase()+' needs Hunter level '+d.lv+': your hits on it are weaker.',2.5)}}
 if(d.rb)n=rbGuard(a,p,n);
 a.hp-=n;a.flash=.1;const here=atMe(a.z);if(here){if(n>0&&!nb)hvHit(p,s,a.x,a.y,crit);splat(a.x+R(-6,6),a.y-d.r*2,n,n>0?'#c0201c':'#2a5fd0',crit);if(n>0)sfx('hit',60)}
 /* it2 (2026-12-09, "5a"): hit an animal you have the Hunter level for and it runs off; monsters, and animals above your level, fight back */
 if(!d.mon&&(p.kit.hlv||1)>=d.lv){a.fl=3;a.ff=1;a.fx=p.x;a.fy=p.y;a.tg=-1}else{a.tg=p.slot;a.fl=0;a.ff=0}
 const me=p===P&&RWD&&!ACP.has(a.id);
 if(n>0&&me){G.xp[s]+=n*4/SLOW;G.xp.hp+=n*1.3/SLOW;lvl(s);lvl('hp');if(!nb)uqHit()}
 if(n>0&&a.hp<=0){a.dead=d.rb||dpGuard(a)?SR(170,190):d.mb?SR(110,125):a.z===8?SR(5,8):SR(20,35);a.tg=-1;if(here)sfx('kill',60);if(d.rb)rbFall(a,d);
  if(d.ev)evKill(a,p,me);
  if(me){caveDrop(a.t);if(aDk(a)>1&&Math.random()<aDk(a)-1)caveDrop(a.t); /* a deep one may drop twice */if(evBlood()&&d.mon)caveDrop(a.t); /* the blood moon */cgKill(a);if(G.q&&!G.q.rl&&G.q.k<G.q.n&&slayOf(G.q.t,a.t)){G.q.k++;if(G.q.k>=G.q.n)note('Bounty task complete! Report to Sir Aldric.',3.5);save()}} /* it2: goblins and orcs out in the world count for your task */
  if(!d.mon||d.gob||d.orc||d.rg)HD.push({id:NID++,z:a.z,x:a.x,y:a.y,k:BIGB.includes(a.t)||a.t==='gob30'||a.t==='gobr'||d.big?'bbone':'bone',life:28,lv:d.cl||d.lv}); /* it2: animals drop only bones (hides and meat come from traps) */
  if(me&&!d.mon&&huntMsg<=0){huntMsg=3;note('Animals only drop bones: use traps for hides and meat (Tobias at the Lakeside sells them).',3)}}
}
/* an animal bites: armour against melee helps. Knocked out = wake up in town, nothing lost */
function biteP(p,n,a){const kind=aniS(ANI[a.t]); /* it2 (2026-12-09): as hurtPlayer in a dungeon (prayers need the blessing out here: world/blessing.js) */
 if(p.kit.full&&p.kit.full.sp==='shade'&&p.style==='melee'&&rnd()<.25){if(atMe(p.zn))splat(p.x,p.y-30,'Miss','#aab');return} /* Shadowsteel */
 if(CBZ(p.zn)){if(kPA(p,'prot'))n=Math.floor(n*.5);else if(kPA(p,'iron'))n=Math.floor(n*.3)}
 n=Math.floor(n*(1-(p.kit.dv[kind]||0)));if(p.kit.tk)n=Math.floor(n*(1-p.kit.tk));if(kDragon(p))n=Math.floor(n*.6);if(p.wd>0)n=Math.floor(n*.5);if(kHas(p,'melee','thorn')&&!(a.dead>0))hitAnimal(a,p,SR(1,4),'melee');
 n=Math.round(n*kdv(p,'diff'));let gn=0;if(kdv(p,'god')){gn=n;n=0} /* dev: difficulty, god mode (it2: you still see what it would have done, in GODC) */
 if(n>0&&p===P)shake=Math.max(shake,n>6?8:3);
 p.hp-=n;p.flash=.12;if(n>0&&p.rd)horseOff(p,'You fall off your horse!');if(atMe(p.zn))splat(p.x+R(-6,6),p.y-30,gn>0?gn:n,gn>0?GODC:n>0?'#c0201c':'#2a5fd0');if(n>0&&p===P)sfx('hurt',120);
 if(p.hp<=0)knockOut(p,'You were knocked out by '+(ANI[a.t].rb?ANI[a.t].n.replace(/ \(.*/,'').replace(/^The /,'the '):(/^The /.test(ANI[a.t].n)?'':'a ')+ANI[a.t].n.toLowerCase())+'.');
}
/* ---- drawing the hunting grounds ---- */
const GSPN={flax:'Flax',herb:'A picked herb patch',clay:'Clay',sand:'Sand'},GSP=[];
{const S=(z,k,L,t)=>{GSP[z]=(GSP[z]||[]).concat(L.map(([x,y])=>({k,x,y,t:t||0,n:k==='flax'?3:1,dt:0})))};
 S(0,'flax',[[96,508],[560,500],[522,552],[652,534]]);S(0,'herb',[[584,300]],0);S(1,'flax',[[248,332],[664,452],[296,484]]);S(1,'herb',[[328,180],[740,305]],1);
 S(5,'flax',[[136,340],[688,284]]);S(5,'herb',[[624,436]],1);S(2,'herb',[[320,340],[1248,500]],2);S(2,'flax',[[712,476]]);
 S(3,'herb',[[504,404],[1296,292]],3);S(3,'flax',[[896,500]]);S(4,'herb',[[408,500],[1248,596]],4);S(9,'clay',[[262,478]]);S(6,'sand',[[620,80],[170,84]])}
