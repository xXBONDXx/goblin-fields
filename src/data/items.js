/* ================= items ================= */
/* weapons: [name, level needed, max-hit bonus, price, special]. Slot 4 of each style is a boss drop and is never sold in shops. */
const ITEMS={
 melee:[['Bronze sword',1,0,0],['Steel scimitar',12,4,300],['Mithril sword',10,5,3000],['Skysteel scimitar',18,9,18000],["Warlord's Cleaver",10,6,7500,'cleave'],['Tidebreaker Trident',50,23,60000,'cleave'],['Duskblade',70,31,110000,'cleave'],['Dragonfang',85,40,200000,'bleed'],['Wyrmfang scimitar',45,20,150000],['Obsidian greatsword',30,14,60000] /* swapped: dragon beats obsidian, like the plate (it2, 2026-12-08) */,['Razor tooth',45,12,24000],['Iron sword',3,1,120],['Elven blade',60,17,250000,'bleed'] /* it2 (2026-12-22): +17 like any level 60 weapon, but fast, light and bleeding (WATK) */] /* 11: smithed only (it2, 2026-12-08) */,
 ranged:[['Shortbow',1,0,0],['Oak shortbow',5,2,300],['Maple shortbow',10,5,3000],['Starwood shortbow',18,9,18000],['Dragonbreath Longbow',25,13,20000,'blast'],['Silkstring Bow',40,19,40000,'blast'],['Thunderhead Crossbow',80,35,150000,'blast'],['Dragonspine Bow',85,40,200000,'dfire'],['Yew longbow',30,14,60000],['Wyrmhunter crossbow',45,20,150000],['Composite bow',45,12,24000],['Vine bow',20,5,1200],['Elven longbow',60,17,250000]],
 magic:[['Staff of air',1,0,0],['Staff of water',5,2,300],['Staff of earth',10,5,3000],['Staff of fire',14,7,9000],['Gravecaller Staff',18,10,12000,'drain'],['Frostfang Staff',30,16,30000,'drain'],['Sunscorch Sceptre',60,27,80000,'drain'],['Dragonheart Staff',85,40,200000,'dfire'],['Stonewhisper staff',30,14,60000],['Voidglass staff',45,20,150000],
  ['Entwood staff',50,13,18000],['Goblin staff',20,5,1200],['Orc staff',45,12,24000],['Goblin shaman staff',30,7,6000],['Elven crystal staff',60,17,250000]] /* 10 (melee, ranged), 12 (magic): crafted from orc drops (it2, 2026-12-08) */ /* 10: it2 (2026-12-08): crafted only (an ent limb, willow logs, earth runes); it took the Staff of fire's place, and fire its.
  11: the Goblin staff (it2, 2026-12-08): crafted only, between water and earth, with goblin ears */
};
/* the main weapon tiers (it2, 2026-12-08, "1a 2a 4b 5b"): one per armour tier in each style, made at the armour's levels (7/30/45/60/70),
   used 5 under (1/25/40/55/65), max hits +2/+6/+10/+15/+20. Bows: the yew longbow comes before the starwood shortbow (and takes its price) */
{const ML={melee:[11,2,3,9,8],ranged:[1,2,8,3,9],magic:[1,2,3,8,9]},U=[1,25,40,55,65],M=[2,6,10,15,20];
 for(const s in ML)ML[s].forEach((i,t)=>{ITEMS[s][i][1]=U[t];ITEMS[s][i][2]=M[t]});const y=ITEMS.ranged[8][3];ITEMS.ranged[8][3]=ITEMS.ranged[3][3];ITEMS.ranged[3][3]=y}
/* each boss weapon's own attack (it2, 2026-12-06), on top of its bonus (WSP). sp: attacks faster (or slower under 1),
   dm: damage per hit, so the weapon stays about as strong as before overall */
/* it2 (2026-12-15): every unique's speed, criticals and homing are its own and never change. q = what it would do per hit at a plain speed.
   wHv slow: 30% slower, 40% more per hit, and its blows shake the screen (hv); wQk fast: 40% faster, 30% less per hit (qk);
   wCr: a chance (cr) of double damage, half paid for with the damage per hit; hg: shots curve gently towards a foe near their path (hgTurn).
   The shops' weapons have none of these. A worn-out unique counts as a plain one (efW), so it loses them */
const wR3=x=>Math.round(x*1000)/1000,wHv=(q,o)=>Object.assign({sp:.7,dm:wR3(q*1.4),hv:1,q},o),wQk=(q,o)=>Object.assign({sp:1.4,dm:wR3(q*.7),qk:1,q},o),wCr=(q,c,o)=>Object.assign({dm:wR3(q/(1+c/2)),cr:c},o);
const WATK={'melee:4':wHv(.8,{d:'slow, heavy swings that also send out a shockwave'}),'melee:5':wCr(1,.1,{d:'a long thrust that reaches much further'}),
 'melee:6':wQk(1.04,{d:'very fast, lighter slashes'}),'melee:7':{dm:.55,d:'strikes twice with every swing'},
 'ranged:4':wHv(1,{d:'slow, heavy flaming arrows'}),'ranged:5':{dm:.45,d:'3 silk arrows in a fan'},
 'ranged:6':wHv(.91,{d:'slow bolts that pierce and chain lightning to 2 more foes'}),'ranged:7':wCr(.6,.1,{d:'2 arrows side by side'}),
 'magic:4':{hm:1,d:'a skull that hunts down the nearest foe'},'magic:5':{d:'an ice shard that slows what it hits'},
 'magic:6':{dm:.6,d:'a sunbeam that hits every foe in a line'},'magic:7':wHv(.8,{d:'a big, slow fireball with a wide blast'}),
 /* the elven weapons (it2, 2026-12-22): the same damage per second as any level 60 weapon, applied differently. The blade: 40% faster, .6 a hit,
    and its bleed (ITEMS) makes up the rest; the bow and staff: shots 30% faster, so they reach 30% further, and curve gently to a foe (hg) */
 'melee:12':{sp:1.4,dm:.6,qk:1,q:.6/.7,d:'very fast, lighter slashes that make foes bleed'},'ranged:12':{v:680,hg:1,d:'arrows fly further and curve gently towards a foe'},
 'magic:14':{v:440,hg:1,d:'spells fly further and curve gently towards a foe'}};
const WA=(p,s)=>p&&p.kit&&p.kit.eq?WATK[s+':'+p.kit.eq[s]]||{}:{},wDm=(p,s,m)=>Math.max(1,Math.round(m*(WA(p,s).dm||1)));
/* what a weapon's tooltip says about all that */
/* it2 (2026-12-22): plain longbows shoot 25% further than other bows (seconds a shot flies). The elven longbow has its own faster, further shot */
const longB=i=>/longbow/i.test(ITEMS.ranged[i][0])&&!(WATK['ranged:'+i]||{}).v,bowLife=p=>longB(p.kit.eq.ranged)?1:.8;
const wTip=a=>!a?[]:[].concat(a.hv?['Slow: 30% slower, hits 40% harder']:a.qk?['Fast: 40% faster, hits 30% lighter']:[],a.cr?['Critical: '+Math.round(a.cr*100)+'% chance of double damage']:[],a.hg?['Homing: shots curve towards foes']:a.hm?['Homing: it hunts down the nearest foe']:[]);
const WSP={bleed:'hits make foes bleed for heavy damage over time',dfire:'hits set foes ablaze for heavy damage over time',cleave:'swings hit a wider arc and knock foes back',blast:'arrows explode in a burst of flame',drain:'heal 1 HP per foe your spells hit',poison:'hits poison foes for heavy damage over time'};
/* woodcutting: axes [name, Woodcutting level, seconds per swing, price], trees and their logs */
const AXES=[['Bronze axe',1,3,50],['Iron axe',6,2.6,250],['Steel axe',15,2.2,1500],['Mithril axe',25,1.8,6000],['Skysteel axe',35,1.4,18000],
 /* Jack's unique axes (it2, 2026-12-06): from his tasks, never sold. The last number is the chance of a second log */
 ['Timberwolf axe',45,1.1,0,.1],['Ironbark axe',60,.95,0,.15],['Worldroot axe',75,.8,0,.2],
 /* the four Worldwalker tools (it2, 2026-12-23): made by the skill masters from five parts, one from each land (world/skill-quests.js) */
 ['Worldwalker axe',85,.65,0,.3]];
const AXEC=['#b87333','#8a8a90','#c8c8d0','#6a7ae0','#45d0e8','#c8a040','#6a8a3a','#a060e0','#f0f4ff'];
/* v: logs a tree always gives before each log may fell it (it2, 2026-12-07) */
const TREES={tree:{n:'Tree',lv:1,xp:25,log:0,v:1},oak:{n:'Oak',lv:15,xp:37.5,log:1,v:5},willow:{n:'Willow',lv:30,xp:67.5,log:2,v:30},
 /* the quarry's high-tier trees (it2) */
 maple:{n:'Maple',lv:40,xp:100,log:3,v:15},yew:{n:'Yew',lv:60,xp:175,log:4,v:45},magic:{n:'Starwood tree',lv:80,xp:250,log:5,v:10},
 /* the Dark Oak Forest's trees (it2, 2026-12-07): very hard wood, twice as long to cut (sl), 2.5x a yew's XP, a skysteel axe or better (ax) */
 doak:{n:'Dark oak',lv:70,xp:437.5,log:6,sl:2,ax:4,v:100},
 /* the Elder Woods' own (it2, 2026-12-10): the hardest wood yet */
 elder:{n:'Elder tree',lv:80,xp:560,log:7,sl:2.2,ax:4,v:120},
 /* the Elven Grove's (it2, 2026-12-10) */
 eyew:{n:'Elven yew',lv:70,xp:320,log:8,sl:1.6,ax:3,v:80},
 /* Seafarer Isle's (it2, 2026-12-10) */
 palm:{n:'Palm tree',lv:50,xp:140,log:9,v:40},
 /* Frostpeak's (it2, 2026-12-10) */
 spine:{n:'Snow pine',lv:85,xp:620,log:10,sl:2.3,ax:4,v:130}};
const LOGS=[{n:'Logs',p:20,c:'#a07848'},{n:'Oak logs',p:60,c:'#c89a60'},{n:'Willow logs',p:150,c:'#9aa860'},{n:'Maple logs',p:300,c:'#c86a3a'},{n:'Yew logs',p:600,c:'#7a5a2a'},{n:'Starwood logs',p:1200,c:'#7a8ae8'},{n:'Dark oak logs',p:900,c:'#4a3424'},{n:'Elder logs',p:1400,c:'#5a4a6a'},{n:'Elven yew logs',p:1000,c:'#c8a850'},{n:'Palm logs',p:450,c:'#b08a58'},{n:'Snow pine logs',p:1400,c:'#d8dce0'}];
/* mining (it2, 2026-12-06): pickaxes [name, Mining level, seconds per swing, price, (unique: chance of a second ore)] from Dorrin in the quarry */
const PICKS=[['Bronze pickaxe',1,3,50],['Iron pickaxe',6,2.6,250],['Steel pickaxe',15,2.2,1500],['Mithril pickaxe',30,1.8,6000],['Skysteel pickaxe',50,1.4,18000],
 ['Goldvein pickaxe',40,1.1,0,.1],['Deepdelver pickaxe',60,.95,0,.15],['Runebreaker pickaxe',80,.8,0,.2],['Worldwalker pickaxe',85,.65,0,.3],
 /* found, not made (it2, 2026-12-23: "more unique pickaxes"): each has a trick of its own (the last word; PKX) and drops from one kind of monster */
 ['Magpie pickaxe',30,1.3,0,.05,'coin'],['Gemseeker pickaxe',50,1.05,0,.1,'gem'],['Emberheart pickaxe',65,.95,0,.12,'smelt'],['Stonesong pickaxe',75,.9,0,.12,'vein'],['Rimebite pickaxe',85,.75,0,.2,'xp']];
/* the tricks: what the tooltip says; who drops it: [pickaxe, chance, where] (pkDrop, skills/mining.js) */
const PKX={coin:'Every ore shakes loose some coins',gem:'Finds gems in the rock twice as often',smelt:'1 in 7 ores comes out as a bar, no coal needed',vein:'Veins last half as long again',xp:'+10% Mining XP'},
 PKDROP={wboss:[9,1/20,'Varro the Brigand, on the Windmere Plains'],rgolem:[10,1/60,'stone golems, in the Ancient Ruins'],vgolem:[11,1/60,'magma golems, at the Ember Volcano'],tgolem:[12,1/60,'coral golems, at the Tidewall Ruins'],fgiant:[13,1/60,'frost giants, on Frostpeak']},
 pkT=i=>(PICKS[i]||[])[5],pkSrc=i=>{const q=Object.values(PKDROP).find(v=>v[0]===i);return q?q[2]:''},
 pkQ=i=>i<9?i:[4,5,6,6,7][i-9]||8; /* how good a pickaxe counts where its number did (the Stoneheart, world events) */
const PICKC=['#b87333','#8a8a90','#c8c8d0','#6a7ae0','#45d0e8','#e8c020','#3aa060','#e04060','#f0f4ff','#5a5a72','#c060e8','#ff7a20','#50c8b0','#a8e4ff'],PKN=['bronze','iron','steel','mithril','skysteel'];
const pTier=i=>Math.min(4,i); /* Dorrin's unique picks count as rune */
/* ores: Mining level, XP, what Dorrin pays, seconds until the rock is back, the pickaxe needed (0 bronze .. 4 rune), colour, the mine level it starts on */
const ORES={ess:{n:'Raw essence',lv:1,xp:5,p:4,t:2,pk:0,c:'#d8d8f0',L:1},copper:{n:'Copper ore',lv:1,xp:17.5,p:15,t:3,pk:0,c:'#e0843a',c2:'#3fb48c',L:1},tin:{n:'Tin ore',lv:1,xp:17.5,p:15,t:3,pk:0,c:'#c8c8c0',L:1},iron:{n:'Iron ore',lv:15,xp:35,p:40,t:6,pk:0,c:'#a85a40',L:1},
 coal:{n:'Coal',lv:30,xp:50,p:70,t:15,pk:1,c:'#262626',L:2},gold:{n:'Gold ore',lv:40,xp:65,p:150,t:30,pk:2,c:'#f0c828',L:2},
 mithril:{n:'Mithril ore',lv:55,xp:80,p:250,t:60,pk:3,c:'#5a6ae0',L:3},adamant:{n:'Verdite ore',lv:70,xp:95,p:500,t:120,pk:3,c:'#3aa060',L:1,dk:1},
 rune:{n:'Skysteel ore',lv:85,xp:125,p:1200,t:180,pk:4,c:'#45d0e8',L:2,dk:1}};
/* smithing (it2, 2026-12-06): smelt ores into bars at a forge (Marcus's, south of the quarry, or your own at home); bars above
   iron need coal. Smith tools, weapons and armour from bars at an anvil, with a hammer in your bag; tools need logs, armour hides */
/* it2: smelting XP is 1.4x the Mining XP of the bar's ore and coal (more than the best Mining boosts, 1.15 x 1.1), and every bar
   needs the same level as its ore: smelt all you mine and Smithing stays ahead of Mining (checked by the smoke test) */
const BARS={bronze:{n:'Bronze bar',lv:1,xp:50,p:40,ore:[['n:copper',1],['n:tin',1]],c:'#c08040'},iron:{n:'Iron bar',lv:10,xp:50,p:55,ore:[['n:iron',1]],c:'#8a8a92'},steel:{n:'Steel bar',lv:20,xp:119,p:110,ore:[['n:iron',1],['n:coal',1]],c:'#b8c4cc'},
 gold:{n:'Gold bar',lv:25,xp:165,p:260,ore:[['n:gold',1],['n:coal',1]],c:'#f0c828'},mithril:{n:'Mithril bar',lv:30,xp:255,p:440,ore:[['n:mithril',1],['n:coal',2]],c:'#6070e0'},
 adamant:{n:'Verdite bar',lv:38,xp:345,p:800,ore:[['n:adamant',1],['n:coal',3]],c:'#3aa060'},rune:{n:'Skysteel bar',lv:45,xp:460,p:1650,ore:[['n:rune',1],['n:coal',4]],c:'#45d0e8'}};
/* hammers (H:<i>): a plain one from Marcus; 1-3 are his unique ones (faster, and sometimes save your bars or ore) */
const HAMN=['Hammer','Tempered hammer','Stormforged hammer','Runic hammer'],HAMB=[null,{sp:.2,nb:.1},{sp:.3,nb:.15},{sp:.4,nb:.2}],HAMC=['#8a8a92','#e8c020','#6070e0','#45d0e8'];
/* the anvil's recipes: what it makes, the Smithing level, what it takes, its group in the anvil's menu (SMG) */
function iNm(id){const [t,a,b]=id.split(':');return t==='F'?CRM[a].n.toLowerCase():t==='h'?a+' '+(b==='1'?'hide':'meat'):id}
const SMG=['Tools','Weapons','Plate armour','More weapons'];
const SMR=[];
[[0,1,'bronze',1,'l:0',2],[1,10,'iron',2,'l:0',3],[2,20,'iron',2,'l:1',3],[3,35,'mithril',2,'l:2',3],[4,50,'rune',2,'l:4',3]].forEach(([i,lv,b,n,l,k])=>{
 for(const c of ['x','y'])SMR.push({id:c+':'+i,lv,need:[['B:'+b,n]].concat(i===2?[['n:coal',2]]:[],[[l,k]]),g:0})});
/* the top two (it2, 2026-12-08): obsidian greatsword and wyrmfang scimitar, from skysteel bars with verdite bars or drakeskin */
[[9,60,'B:adamant'],[8,70,'F:dhide']].forEach(([i,lv,x])=>SMR.push({id:'w:melee:'+i,lv,need:[['B:rune',3],[x,2]],g:1}));
/* swords (it2, 2026-12-08): every metal from its own bars and the matching wood: bronze-plain, iron-oak, steel-willow, mithril-maple, rune-yew */
[[0,1,'bronze','l:0'],[11,7,'iron','l:1'],[1,20,'steel','l:2'],[2,30,'mithril','l:3'],[3,45,'rune','l:4']] /* levels squeezed: rune at 50 (it2) */.forEach(([i,lv,b,l])=>SMR.push({id:'w:melee:'+i,lv,need:[['B:'+b,2],[l,2]],g:1}));
[[0,7,'iron','deer'],[1,30,'mithril','bear'],[2,45,'rune','rhino']] /* squeezed to match the other armours (it2, 2026-12-08) */.forEach(([s,lv,b,h])=>[0,1,2].forEach(k=>SMR.push({id:'a:'+s+':'+k,lv,need:[['B:'+b,[1,3,2][k]],['h:'+h+':1',[1,2,1][k]]],g:2})));
/* obsidian (60) and dragon (70) plate (it2, 2026-12-08): skysteel bars with verdite bars, or with drakeskin */
[[18,60,['B:adamant',[1,2,1]]],[17,70,['F:dhide',[1,3,2]]]].forEach(([s,lv,[x,n]])=>[0,1,2].forEach(k=>SMR.push({id:'a:'+s+':'+k,lv,need:[['B:rune',[2,4,3][k]],[x,n[k]]],g:2})));
/* crafting (it2, 2026-12-06): materials (F:<k>), gems (G uncut, in the ore sack; K cut), herbs (E:<tier>, kept for Herblore),
   ammo (A:<k>, worn in the ammo slot) and tools (C: 0 chisel, 1 needle, 2-4 Aurelia's unique artisan kits) */
/* bait for traps (it2, 2026-12-23: "bait to lure certain animals"): a baited trap draws only these animals, from twice as far, and a tired spot
   puts them off half as much. One lasts until something is caught. In a trap (TR) b is its number here + 1, 0 = none */
const BAITS=[{k:'bclover',n:'Clover bundle',a:['rabbit','deer'],p:4,c:'#6ab84a'},{k:'bfish',n:'Fish heads',a:['fox','bear'],p:10,c:'#8ab0c0'},{k:'bgrub',n:'Buzzing grubs',a:['bat','boar'],p:18,c:'#e8d8a0'},
 {k:'bmeat',n:'Meat scraps',a:['wolf','lion'],p:35,c:'#c8483a'},{k:'bsalt',n:'Salt lick',a:['rhino'],p:70,c:'#f0c8c8'}],BAITX=2;
const BAITK=a=>BAITS.findIndex(q=>q.k===a),baitFor=(j,k)=>!!BAITS[j]&&BAITS[j].a.some(t=>TRAPS[k].a.includes(t)),baitAn=j=>BAITS[j].a.map(t=>({fox:'foxes',wolf:'wolves'})[t]||t+(t==='deer'?'':'s')).join(' and ');
const CRM={frag0:{n:'Common fragment',p:60,d:'From breaking down a common unique: it repairs them'},frag1:{n:'Rare fragment',p:250,d:'From breaking down a rare unique: it repairs them'},frag2:{n:'Legendary fragment',p:900,d:'From breaking down a legendary unique: it repairs them'},
 ...Object.fromEntries(BAITS.map((q,i)=>[q.k,{n:q.n,p:q.p,d:'Trap bait for '+baitAn(i)+'. Click it beside a trap you have set'}])),
 flax:{n:'Flax',p:5,d:'Picked in the green places'},wool:{n:'Wool',p:8,d:'Shorn from the sheep in the North woods'},string:{n:'Bowstring',p:20,d:'Spun from flax: for bows, amulets and traps'},
 linen:{n:'Linen',p:25,d:'Woven from flax: for wizard robes'},wcloth:{n:'Woollen cloth',p:60,d:'Woven from wool: for spellwoven robes'},rcloth:{n:'Runecloth',p:200,d:'Woollen cloth woven with air runes: for everweave robes'},
 star:{n:'Starweave',p:900,d:'Runecloth set with a diamond: for archmage robes'},paper:{n:'Paper',p:12,d:'Made from logs at the woodworking bench'},guide:{n:'Beginner\'s Guide',p:0,d:'Sir Tutor Orial\'s book, glowing faintly. Click to read'},clay:{n:'Clay',p:4,d:'Dug at the quarry'},sand:{n:'Sand',p:4,d:'Dug on the beach at the port'},
 upot:{n:'Unfired pot',p:8,d:'Fire it in the kiln'},ujug:{n:'Unfired jug',p:16,d:'Fire it in the kiln'},pot:{n:'Pot',p:30,d:'Fired clay: for plants, and soon for cooking'},jug:{n:'Jug',p:60,d:'Fired clay: soon for cooking'},
 glass:{n:'Molten glass',p:30,d:'Sand melted in the kiln: blow it into vials'},vial:{n:'Vial',p:50,d:'For potions: Pharmacology fills it'},
 otooth:{n:'Orc tooth',p:150,d:'A sharp orc tooth: for the Razor tooth and the Composite bow'},cstring:{n:'Composite bowstring',p:150,d:'From an orc archer: for the Composite bow'},
 oheart:{n:'Orc heart',p:200,d:'Still warm: for the Orc staff'},
 fidol:{n:'Forgotten idol',p:2500,d:'Dug up in the Forgotten\'s black ruins: it is warm, and it seems to watch you'},relic:{n:'Ancient relic',p:400,d:'From the Ancient Ruins. Old, odd, and worth a fair bit'},ebark:{n:'Elder bark',p:600,d:'From the Elder Woods: it still hums faintly'},fcrys:{n:'Frost crystal',p:800,d:'From the Icewind Wilderness: cold to the touch, always'},
 mdust:{n:'Moon dust',p:700,d:'From Moonshadow Lake: it glows faintly at night'},mmoss:{n:'Mire moss',p:750,d:'From The Mire: damp, and it smells'},bvial:{n:'Vial of old blood',p:1300,d:'From Castle Draymoor: older than the castle, and still warm'},gshard:{n:'Gloamshard',p:2400,d:'From the Gloamdeep: it glows brighter the darker it gets'},esilk:{n:'Elven silk',p:1000,d:'From the Elven Grove: light as air'},
 mstone:{n:'Moonstone',p:900,d:'Mined by Moonshadow Lake: a pale, shining stone'},crysh:{n:'Crystal shard',p:1300,d:'Mined in the Elven Grove: it rings when you tap it'},
 scarab:{n:'Golden scarab',p:1200,d:'From the Blazing Desert: old, gold, and very shiny'},ecore:{n:'Ember core',p:1500,d:'From the Ember Volcano: still too hot to hold for long'},ffang:{n:'Frozen fang',p:2000,d:'From the Frostpeak Mountains: cold enough to burn'},frore:{n:'Frost ore',p:3000,d:'Mined in the Frostpeak Mountains: blue and freezing'},pmap:{n:'Torn treasure map',p:1800,d:'From Seafarer Isle: X marks... somewhere'},
 sstone:{n:'Sandstone',p:120,d:'Mined in the Blazing Desert'},obsid:{n:'Obsidian',p:1400,d:'Mined at the Ember Volcano: black volcanic glass'},fopal:{n:'Fire opal',p:2500,d:'Mined at the Ember Volcano: it glows from inside'},
 vine:{n:'Vine string',p:120,d:'Twisted vine from a goblin archer: for the Vine bow'},bladder:{n:'Full bladder',p:120,d:'From a goblin: for the Goblin shaman staff'},
 gear:{n:'Goblin ear',p:75,d:'Cut from a wild goblin: for the Goblin staff. Sir Aldric pays for them'},
 entl:{n:'Ent limb',p:300,d:'A living branch from a tree ent: for the Entwood staff'},
 beam:{n:'Support beam',p:300,d:'Willow and steel: Dorrin needs them to shore up the old shaft'},
 btoken:{n:'Brigand token',p:250,d:'From the Windmere Plains: a bandit\'s brass token'},spearl:{n:'Sapphire pearl',p:900,d:'From the Sapphire Isles: deep blue and perfectly round'},
 coral:{n:'Living coral',p:1300,d:'From the Tidewall Ruins: it still moves, a little'},escale:{n:'Emerald scale',p:1500,d:'From the Emerald Reach: hard as stone, green as leaves'},
 charw:{n:'Charwood heart',p:1700,d:'From Cinderwood: it smoulders and never goes out'},ashf:{n:'Ashen feather',p:2200,d:'From the Ashen Cliffs: grey, and warm to the touch'},
 sglass:{n:'Storm glass',p:2600,d:'From the Stormreach Isles: lightning caught in glass'},galec:{n:'Gale crystal',p:3000,d:'From the Frostgale Isles: the wind howls inside it'},
 dhide:{n:'Drakeskin',p:1500,d:'From the big monsters of the deeper dungeons: for red and royal drakeskin'}};
const GEMS={sapphire:{n:'Sapphire',lv:10,c:'#3a6ae8',p:150},emerald:{n:'Emerald',lv:25,c:'#2ab05a',p:300},ruby:{n:'Ruby',lv:40,c:'#e0283a',p:600},
 diamond:{n:'Diamond',lv:60,c:'#e8f4ff',p:1500},dragonstone:{n:'Wyrmstone',lv:80,c:'#b040e0',p:4000}},GEMK=Object.keys(GEMS);
const HERBS=[['Moonleaf','#a8c8e8'],['Bramblewort','#9a5aaa'],['Sunpetal','#f0c828'],['Frostfern','#9ae8f0'],['Emberroot','#e8602a'],['Starbloom','#f8f8ff']].map(([n,c],i)=>({n,c,p:20*(i+1)*(i+1)}));
HERBS.push({n:'Marshwort',c:'#7a9a3a',p:90,sw:1},{n:'Bogbean',c:'#b08a4a',p:140,sw:1}); /* The Mire's swamp herbs (it2, 2026-12-10) */
const AMMO={a0:{n:'Bronze arrows',s:'ranged',b:1,c:'#c08040',p:2},a1:{n:'Iron arrows',s:'ranged',b:2,c:'#8a8a92',p:4},a2:{n:'Mithril arrows',s:'ranged',b:3,c:'#6070e0',p:10},
 a3:{n:'Verdite arrows',s:'ranged',b:4,c:'#3aa060',p:20},a4:{n:'Skysteel arrows',s:'ranged',b:5,c:'#45d0e8',p:45},
 air:{n:'Air rune',s:'magic',b:1,c:'#e8f0f8',p:2},water:{n:'Water rune',s:'magic',b:2,c:'#3a7ae8',p:4},earth:{n:'Earth rune',s:'magic',b:3,c:'#9a7a4a',p:8},fire:{n:'Fire rune',s:'magic',b:4,c:'#e8502a',p:14}};
const CTN=['Chisel','Needle',"Artisan's kit","Master artisan's kit","Grand artisan's kit"],CTB=[null,null,{sp:.2,nb:.1},{sp:.3,nb:.15},{sp:.4,nb:.2}];
/* the workshop's benches: where you stand (x, y), and what needs a tool there (n: a needle, c: a chisel) */
const WST={spin:{n:'Spinning wheel',x:90,y:250},loom:{n:'Loom',x:200,y:250},sew:{n:'Sewing bench',x:310,y:250,tool:'n'},fletch:{n:'Fletching bench',x:420,y:250},
 jewel:{n:"Jeweller's bench",x:110,y:490,tool:'c'},potter:{n:"Potter's wheel",x:230,y:490},kiln:{n:'Kiln',x:350,y:490},wood:{n:'Woodworking bench',x:470,y:490},obelisk:{n:'Air obelisk',x:690,y:450},
 eob:{n:'Earth obelisk',x:1170,y:740,z:18},gem:{n:"Gemsetter's bench",x:590,y:490}}; /* gem: uniques broken down and repaired (it2, 2026-12-15) */ /* it2 (2026-12-08): in the Dark Oak Forest (z), by the way in: blank runes into earth runes */
/* the recipes: what you get (id, n of them), the Crafting level, what it takes, the bench (st), its line in the skill guide (gl);
   job: Aurelia may ask for it; f: a piece of house furniture (FURN index) instead of an item */
const CRR=[],crx=(lv,m)=>Math.round((6+lv*1.4)*(m||1));
/* levelling speed (it2, 2026-12-27, "go with ur pick"): harder recipes give more XP, so 40 to 99 no longer drags. Crafting from level 30 on; Pharmacology from the start (phX in skills/pharmacology.js) */
const crUp=lv=>1+Math.max(0,lv-30)/15;
function crrBuild(){const R=(o)=>{o.xp=Math.round((o.xp||crx(o.lv,o.m))*crUp(o.lv));CRR.push(o)};
 R({id:'F:paper',n:2,lv:1,need:[['l:0',1]],st:'wood',gl:'Paper (2 from a log)',xp:8}); /* Sir Tutor Orial's quest (it2, 2026-12-14) */
 R({id:'F:string',lv:1,need:[['F:flax',1]],st:'spin',gl:'Bowstrings',job:1,xp:6});
 R({id:'F:linen',lv:8,need:[['F:flax',2]],st:'loom',gl:'Linen',job:1,xp:12});R({id:'F:wcloth',lv:18,need:[['F:wool',2]],st:'loom',gl:'Woollen cloth',job:1,xp:30});
 R({id:'F:rcloth',lv:38,need:[['F:wcloth',1],['A:air',5]],st:'loom',gl:'Runecloth',job:1,xp:70});R({id:'F:star',lv:55,need:[['F:rcloth',1],['K:diamond',1]],st:'loom',gl:'Starweave',xp:160});
 [[3,7,'h:fox:1'],[4,30,'h:wolf:1'],[5,45,'h:lion:1'],[19,60,'F:dhide'],[20,70,'F:dhide']].forEach(([s,lv,h])=>[0,1,2].forEach(k=>R({id:'a:'+s+':'+k,lv,need:[[h,[1,3,2][k]],['F:string',[1,2,1][k]]],st:'sew',gl:ARMS[s].n.replace(/ armour$/,'')+(h[0]==='h'?' ('+h.split(':')[1]+')':''),m:[1,2.5,1.8][k]})));
 [[6,6,'F:linen'],[7,25,'F:wcloth'],[8,42,'F:rcloth'],[21,60,'F:star'],[22,70,'F:star']] /* squeezed: red d'hide and ancestral at 60 (it2, 2026-12-08) */.forEach(([s,lv,c])=>[0,1,2].forEach(k=>R({id:'a:'+s+':'+k,lv,need:[[c,[1,3,2][k]]],st:'sew',gl:ARMS[s].n,m:[1,2.5,1.8][k]})));
 [[1,7,[['l:1',2],['F:string',1]]],[2,30,[['l:3',2],['F:string',1],['h:fox:1',1]]],[8,45,[['l:4',3],['F:string',2],['h:wolf:1',1]]],[3,60,[['l:5',2],['F:string',2],['h:bear:1',1]]]].forEach(([i,lv,need])=>R({id:'w:ranged:'+i,lv,need,st:'fletch',gl:need.length>2?'Bows (with furs)':'Bows',m:2}));
 [[1,7,'l:1','sapphire'],[2,30,'l:2','emerald'],[3,45,'l:3','ruby'],[8,60,'l:4','diamond']].forEach(([i,lv,l,g])=>R({id:'w:magic:'+i,lv,need:[[l,2],['K:'+g,1]],st:'fletch',gl:'Staves (logs, gems)',m:2}));
 R({id:'w:melee:10',lv:50,need:[['F:otooth',5],['B:steel',2]],st:'wood',gl:'Razor tooth (orc teeth)',m:2});R({id:'w:ranged:10',lv:50,need:[['F:cstring',5],['l:3',2],['F:otooth',1]],st:'fletch',gl:'Composite bow (orc bowstrings)',m:2});
 /* the top bow and staff (it2, 2026-12-08): starwood logs with drakeskin, or with a wyrmstone */
R({id:'w:ranged:9',lv:70,need:[['l:5',2],['F:dhide',2],['F:string',2]],st:'fletch',gl:'Wyrmhunter crossbow (drakeskin)',m:2});R({id:'w:magic:9',lv:70,need:[['l:5',2],['K:dragonstone',1]],st:'fletch',gl:'Staves (logs, gems)',m:2});
R({id:'w:magic:12',lv:50,need:[['F:oheart',5],['l:3',2],['K:ruby',1]],st:'fletch',gl:'Orc staff (orc hearts)',m:2});
 R({id:'w:ranged:11',lv:25,need:[['F:vine',5],['l:1',2]],st:'fletch',gl:'Vine bow (vine strings)',m:2});R({id:'w:magic:13',lv:35,need:[['F:bladder',5],['l:2',2],['F:gear',1]],st:'fletch',gl:'Goblin shaman staff (full bladders)',m:2});
 R({id:'w:magic:11',lv:25,need:[['F:gear',5],['l:1',2]],st:'fletch',gl:'Goblin staff (goblin ears)',m:2});
 /* it2 (2026-12-22): the four newer extras (data/extra-weapons.js) */
 R({id:XWI['Antler bow'],lv:15,need:[['F:antler',5],['l:1',2],['F:string',1]],st:'fletch',gl:'Antler bow (deer antlers)',m:2});R({id:XWI['Batwing staff'],lv:15,need:[['F:bwing',5],['l:1',2]],st:'fletch',gl:'Batwing staff (bat wings)',m:2});
 R({id:XWI['Golemfist mace'],lv:35,need:[['F:gcore',5],['B:iron',2]],st:'wood',gl:'Golemfist mace (golem cores)',m:2});R({id:XWI['Bone longbow'],lv:35,need:[['F:obone',5],['l:2',2],['F:string',1]],st:'fletch',gl:'Bone longbow (old bones)',m:2});
 WTT.forEach(([m,,lv,b,x],t)=>R({id:WTI['xbow:'+t],lv,need:[['B:'+b,t<3?1:2],[['l:1','l:3','l:4','l:4','l:5'][t],2],['F:string',1]].concat(t>2?[[x,t-2]]:[]),st:'fletch',gl:'Crossbows',m:2})); /* data/weapon-kinds.js */
 WTT.forEach(([m,,lv,b],t)=>{const g='K:'+['sapphire','emerald','ruby','diamond','dragonstone'][t],l=['l:1','l:3','l:4','l:4','l:5'][t],B=['B:'+b,1]; /* the kinds of 2026-12-23 */
  [['wand',[B,[l,1],[g,1]],'Wands'],['tome',[B,['F:paper',5],[g,1]],'Tomes'],['globe',[B,[g,2]],'Orbs'],['scystaff',[['B:'+b,2],[l,2],[g,1]],'Scythe staffs'],['sceptre',[['B:'+b,2],[g,1]],'Sceptres'],['lbow',[B,[l,3],['F:string',2]],'Longbows'],['sbow',[B,[l,2],['F:string',1]],'Shortbows']].forEach(([k,need,gl])=>R({id:WTI[k+':'+t],lv,need,st:'fletch',gl,m:2}))});
 hgRecipes(R); /* data/high-gear.js */
 R({id:'w:magic:10',lv:55,need:[['F:entl',1],['l:2',2],['A:earth',25]],st:'fletch',gl:'Entwood staff (an ent limb)',m:2});
 [['a0',5,'bronze','l:0'],['a1',20,'iron','l:0'],['a2',45,'mithril','l:2'],['a3',65,'adamant','l:3'],['a4',85,'rune','l:4']].forEach(([a,lv,b,l])=>R({id:'A:'+a,n:15,lv,need:[['B:'+b,1],[l,1]],st:'fletch',gl:'Arrows, 15 at a time',m:1.2}));
 GEMK.forEach(g=>R({id:'K:'+g,lv:GEMS[g].lv,need:[['G:'+g,1]],st:'jewel',gl:'Cut gems',job:1}));
 ARTS.forEach((A,i)=>{if(!A.jw)return;const lv={sapphire:15,emerald:30,ruby:45,diamond:65,dragonstone:85}[A.g]+(A.jw==='a'?5:0);
  R({id:'r:'+i,lv,need:A.jw==='r'?[['B:gold',1],['K:'+A.g,1]]:[['B:gold',2],['K:'+A.g,1],['F:string',1]],st:'jewel',gl:'Rings and amulets',m:2.5})});
 R({id:'F:upot',lv:1,need:[['F:clay',1]],st:'potter',gl:'Pots',job:1,xp:6});R({id:'F:ujug',lv:8,need:[['F:clay',2]],st:'potter',gl:'Jugs',xp:12});
 R({id:'F:pot',lv:1,need:[['F:upot',1]],st:'kiln',gl:'Pots',job:1,xp:8});R({id:'F:jug',lv:8,need:[['F:ujug',1]],st:'kiln',gl:'Jugs',job:1,xp:14});
 R({id:'F:glass',lv:15,need:[['F:sand',1]],st:'kiln',gl:'Molten glass',job:1,xp:16});R({id:'F:vial',lv:20,need:[['F:glass',1]],st:'kiln',gl:'Vials',job:1,xp:22});
 R({id:'i:1',lv:30,need:[['F:glass',2]],st:'kiln',gl:'Lantern glass',xp:50});
 [[0,5,[['l:0',1],['F:string',1]]],[1,20,[['l:1',3],['B:iron',1]]],[2,35,[['F:string',4],['l:2',2]]],[3,50,[['l:3',4],['c:0',2]]]].forEach(([i,lv,need])=>R({id:'j:'+i,lv,need,st:'wood',gl:TRAPS[i].n+'s',m:1.5}));
 R({id:'F:beam',lv:30,need:[['l:2',1],['B:steel',1]],st:'wood',gl:'Support beams',m:1.5,lock:()=>G.oq>=1}); /* unlocked by Dorrin's quest (it2) */
 R({id:'F:belt2',lv:45,need:[['h:bear:1',6],['F:string',6],['B:steel',3]],st:'sew',gl:'Belts',m:3,lock:()=>G.belt.t===1});R({id:'F:belt3',lv:75,need:[['F:dhide',6],['F:string',10],['B:rune',2],['K:diamond',1]],st:'sew',gl:'Belts',m:3,lock:()=>G.belt.t===2}); /* player/belt.js */
 R({id:'k:0',lv:25,need:[['B:iron',1],['l:1',1]],st:'wood',gl:'Butchering knife',m:1.5});
 [[0,20,[['l:1',4],['F:wcloth',2]]],[1,30,[['l:2',6]]],[3,50,[['B:gold',2],['l:3',2]]],[4,35,[['F:wcloth',4]]],[5,15,[['F:pot',1],['E:0',2]]],[9,70,[['l:4',4],['B:gold',4],['K:ruby',1]]],[10,80,[['F:glass',3],['K:diamond',1],['B:mithril',1]]]]
  .forEach(([f,lv,need])=>R({id:'f'+f,f,lv,need,st:'wood',gl:f>=9?FURN[f][0]:'Furniture',m:4}));
 R({id:'A:air',n:5,lv:1,need:[['n:ess',1]],st:'obelisk',gl:'Air runes',xp:5}); /* it2 (2026-12-09, "2a"): the workshop's obelisk is the Air obelisk; water and fire obelisks come later, somewhere else */
 R({id:'A:earth',n:5,lv:30,need:[['n:ess',1]],st:'eob',gl:'Earth runes',xp:9})}
const smrXp=r=>Math.round(r.need.reduce((s,[id,n])=>s+(id[0]==='B'?BARS[id.split(':')[1]].xp*n:0),0)*.5); /* the anvil: half the bars' smelting XP, on top */
const CHOPT=[]; /* choppable trees per zone: {x, y, k} (trunk at x, base at y+26) */
/* trees fall (it2, 2026-12-06), like ore veins: 5 logs, then each log may fell it (TVEIN, veinChT); it grows back after TREG[log tier] s.
   The scenery has the trees baked in, so tcap keeps the ground under each one (copied before the trees are drawn) to paint over it */
const TCAP={},TBG={},TVEIN=5,TREG=[8,15,25,40,60,90,75],TFT=.9;
const CITYC=['#a8a090','#9c9484','#b2aa98','#948c7c','#aaa292','#a09888','#b4aa96','#8e8678']; /* the town's cobbles, used all over the city */
const TGRZ={},bgz=(c,z)=>V3W&&TGRZ[z]?gFade(grArea(TGRZ[z],z),z):c; /* TGRZ: each area's ground before its trees were painted on (3D stands them up) */
/* it2 (2026-12-11): no squares in the world. Out in the world each area's ground fades into the land round it over a ragged band,
   except on a side where it meets another area. (Drawing only; the fade is made once per area.) */
const zSides=z=>{const o=WO[z],w=zW(z),h=zH(z),at=(x,y)=>{for(const q in WO){if(+q===z||RGZ(+q))continue;const r=WO[q];if(x>=r[0]&&x<r[0]+zW(+q)&&y>=r[1]&&y<r[1]+zH(+q))return true}return false};
 return [at(o[0]+w/2,o[1]-30),at(o[0]+w/2,o[1]+h+30),at(o[0]-30,o[1]+h/2),at(o[0]+w+30,o[1]+h/2)]}; /* top, bottom, left, right: is another area there? */
const TGF={};
function gFade(c,z){const f=TGF[z];if(f&&f.src===c)return f.c;if(!WO[z]||RGZ(z))return c;const w=c.width,h=c.height,o=WO[z],sd=zSides(z),K=8,mw=Math.ceil(w/K)+1,mh=Math.ceil(h/K)+1,B=150;
 const m=document.createElement('canvas');m.width=mw;m.height=mh;const g=m.getContext('2d'),I=g.createImageData(mw,mh);
 for(let j=0;j<mh;j++)for(let i=0;i<mw;i++){const x=i*K,y=j*K;let e=1e9;if(!sd[0])e=Math.min(e,y);if(!sd[1])e=Math.min(e,h-y);if(!sd[2])e=Math.min(e,x);if(!sd[3])e=Math.min(e,w-x);
  const a0=Math.max(0,Math.min(1,e/B+(ART.vn((o[0]+x)/140,(o[1]+y)/140,29)-.5)*1.3-.15)),a=a0*a0*(3-2*a0),p=(j*mw+i)*4;I.data[p]=I.data[p+1]=I.data[p+2]=255;I.data[p+3]=Math.round(a*255)}
 g.putImageData(I,0,0);const out=document.createElement('canvas');out.width=w;out.height=h;const q=out.getContext('2d');q.drawImage(c,0,0);q.globalCompositeOperation='destination-in';q.imageSmoothingEnabled=true;q.drawImage(m,0,0,mw*K,mh*K);
 TGF[z]={src:c,c:out};return out}
function tcap(g,z,L,dy){TBG[z]=g.canvas;if(!TGRZ[z]){const c=document.createElement('canvas');c.width=g.canvas.width;c.height=g.canvas.height;c.getContext('2d').drawImage(g.canvas,0,0);TGRZ[z]=c}for(const q of L){const x=Math.round(q[0]),y=Math.round(q[1]+(dy||0)),c=document.createElement('canvas');c.width=110;c.height=150;
 c.getContext('2d').drawImage(g.canvas,x-55,y-110,110,150,0,0,110,150);TCAP[z+':'+x+':'+y]=c}}
const veinChT=k=>.25-.17*Math.min(50,Math.max(0,bl('wc')-k.lv))/50;
function drawFelled(z){const L=CHOPT[z];if(!L)return;if(V3W){trees3(z);return}for(const t of L){if(!(t.dt>0))continue;const c=TCAP[z+':'+Math.round(t.x)+':'+Math.round(t.y)];if(!c)continue;
 ctx.save();ctx.beginPath();ctx.ellipse(t.x,t.y-22,46,72,0,0,7);ctx.clip();ctx.drawImage(c,t.x-55,t.y-110);ctx.restore(); /* the ground where it stood */
 if(t.ft>0&&TBG[z]){const k=1-t.ft/TFT,a=k*k*1.5*(t.x%2?1:-1); /* falling over */
  ctx.save();ctx.globalAlpha=Math.min(1,t.ft*3);ctx.translate(t.x,t.y+26);ctx.rotate(a);ctx.beginPath();ctx.ellipse(0,-48,46,72,0,0,7);ctx.clip();ctx.drawImage(TBG[z],t.x-55,t.y-110,110,150,-55,-136,110,150);ctx.restore()}
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(t.x,t.y+28,14,4,0,0,7);ctx.fill(); /* the stump */
 ctx.fillStyle='#5a3d22';ctx.fillRect(t.x-7,t.y+16,14,12);ctx.fillStyle='#c8a070';ctx.beginPath();ctx.ellipse(t.x,t.y+16,7,3,0,0,7);ctx.fill();ctx.strokeStyle='#8a6038';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(t.x,t.y+16,4,1.6,0,0,7);ctx.stroke()}}
/* cooking: what each raw item becomes, the Cooking level, XP, and whether it needs cooking tools in your bag */
const COOKR={};
const TOOLS_LV=22; /* recipes from this level up need cooking tools */
const CAMP={x:212,y:300}; /* the campfire at the Lakeside, with a spit (it2, 2026-12-07: south of Tobias, west of Hilda, by the lake) */
const HZ=z=>(z>=2&&z<=4)||z===18||z===20||z===21||z===22||RGZ(z);/* the wild country (it2, 2026-12-14, 2b): 5600 x 3600 stretches of open land between and inside the regions, zones 43 on, picture px of their
   middles and what lives there (a country's number in WCTY, or 'r' + a region's index in WREGN). Picked once with a tool: away from the towns and the other areas (number 32 moved east from 663,322 to make room for Crossway, it2's new town: 2026-12-17) */
const WLD=[[863,109,2],[1000,159,5],[550,334,2],[663,409,1],[1225,459,6],[138,484,3],[513,497,1],[900,547,1],[175,572,3],[538,584,1],[650,609,1],[800,634,1],[438,784,3],[75,397,0],[138,709,3],[613,697,1],[550,109,2],[275,984,4],[1113,147,5],[1300,609,6],[738,97,2],[1175,809,6],[1250,159,5],[250,722,3],[200,872,4],[325,459,0],[775,422,1],[438,359,0],[1338,359,5],[1188,547,6],[1363,222,5],[100,284,0],[738,322,2],[288,622,3],[1013,572,0],[975,372,5],[1113,722,6],[750,184,2],[888,197,2],[1225,372,"r5"],[75,984,"r13"],[1113,384,"r5"],[950,459,"r9"],[500,247,"r3"],[988,659,"r10"],[1188,634,"r10"],[925,284,"r4"],[475,672,"r8"],[1088,959,"r15"],[1300,697,"r11"],[1325,984,"r15"],[1200,284,"r5"]],WZL=WLD.map((q,i)=>43+i);
const RGZ=z=>(z>=23&&z<=33)||(z>=35&&z<=42)||(z>=43&&z<43+WLD.length),RZL=[23,24,25,26,27,28,29,30,31,32,33,35,36,37,38,39,40,41,42]; /* 35-42: the new world's regions (it2, 2026-12-14, 2b) */ /* 33: Dawnwatch Keep on the south-west peninsula (it2, 2026-12-11) */ /* 32: Frostpeak's valleys (it2, 2026-12-10) */ /* 29-31: the Blazing Desert, the Ember Volcano and Seafarer Isle (it2, 2026-12-10, part 4) */ /* 23-25: the Ancient Ruins, Elder Woods and Icewind Wilderness; 26-28: Moonshadow Lake, The Mire and the Elven Grove (it2, 2026-12-10): out in the wide world, their ground is the region's */ /* + the Dark Oak Forest (it2), the woodlands and the goblin camp (it2, 2026-12-08) */
/* the Dark Oak mine (it2, 2026-12-15: 4a): 3 floors, the only place with verdite and skysteel; its rocks last longer on each floor down
   (VEINZ). DKM is its first floor's zone, after the wild country's; DKE its mouth in the Dark Oak Forest (zone 18's units) */
const DKM=43+WLD.length,DKE=[1200,480],DKZ=z=>z>=DKM&&z<DKM+3,MGZ=DKM+3,RLM=DKM+4,ELZ=DKM+5,SKZ=DKM+10,DPZ=DKM+11 /* DPZ: the Gloamdeep, 106 (data/gloam-data.js); SKZ: the Stoneheart's hall, 105 (world/stone-hall.js) */,RPT=[220,1940],RPE=[400,320],CVZ=z=>(z>=10&&z<=13)||z===19||z===34||DKZ(z)||z===MGZ||z===SKZ||z===DPZ; /* ELZ: the elven town's treetops (world/treetops.js). MGZ: the Magma Hollow, through a fiery gap on the mine's last level (zone 13). RLM: the Forgotten Realm (world/realm.js); RPT its portal by the Ember Volcano (zone 30's units), RPE the far end, in the middle of town */
const HUNTZ=z=>HZ(z)||z===8||CVZ(z)||z===RLM; /* + the mine's levels: bats, vampires, werewolves */
const CBZ=z=>z!=null; /* it2: you fight as in a dungeon everywhere outside the dungeons (town too); HUNTZ is still where traps go and healing is slow */
const hAni=()=>Object.keys(ANI).filter(k=>!ANI[k].mon&&!ANI[k].ev); /* (not a world event's golden stag) */ /* the animals you hunt (not the mine's monsters) */ /* where you can hunt and set traps: the hunting grounds, and the sea monster isle's lion and rhino (it2) */
const HW=1600,HH=840,ZSZ={'20':[1320,620],'21':[800,760],'22':[1200,840],'23':[3200,2000],'24':[3200,2000],'25':[3200,2000],'26':[4900,2700],'27':[3200,2200],'28':[3200,2000],'29':[3200,2000],'30':[2700,2200],'31':[2800,2000],'32':[3100,3160],'33':[1100,900],'35':[4800,3000],'36':[3200,2000],'37':[2800,1800],'38':[6400,3600],'39':[4800,3000],'40':[3200,2400],'41':[3200,2000],'42':[3200,2000],...Object.fromEntries(WLD.map((q,i)=>[43+i,[5600,3600]]))},zW=z=>ZSZ[z]?ZSZ[z][0]:HZ(z)||z===19?HW:W,zH=z=>ZSZ[z]?ZSZ[z][1]:HZ(z)||z===19?HH:z===16?280:H; /* map size per zone: the hunting grounds scroll */
let CX=0,CY=0; /* the camera's top-left in a scrolling zone (0 elsewhere) */ /* the hunting grounds (a player's zn: 0 town, 1 lakeside, 2-4 hunting, 5 the north road, 6 the port) */
/* LNPC (the Lakeside people and the bank chest) is made further down, from the files in npcs/ */
/* traps (j:<kind>): Hunter XP, meat and hides only come from traps. Set one from your bag out hunting; after a short wait a
   nearby animal it can hold walks over to it, and is caught unless the trap fails (less often at higher Hunter levels) */
const TRAPS=[{n:'Snare',lv:1,c:50,a:['rabbit','fox']},{n:'Box trap',lv:15,c:400,a:['deer','bat','boar']},{n:'Net trap',lv:22,c:1500,a:['wolf','bear']},{n:'Pit trap',lv:40,c:5000,a:['lion','rhino']},
 /* Tobias's unique traps (it2, 2026-12-06): lure sooner and from further away, catches never slip free, sometimes two catches */
 {n:'Swiftsnare',lv:1,c:0,a:['fox'], /* it2: foxes only */u:1,sp:.1,dbl:.1},{n:'Ironjaw box',lv:15,c:0,a:['deer','bat','boar'],u:2,sp:.2,dbl:.15},
 {n:'Stormnet',lv:22,c:0,a:['wolf','bear'],u:3,sp:.3,dbl:.2},{n:'Titan pit',lv:40,c:0,a:['lion','rhino'],u:4,sp:.4,dbl:.25},
 {n:'Worldwalker trap',lv:75,c:0,a:['rabbit','fox','deer','bat','boar','wolf','bear','lion','rhino'],u:5,sp:.5,dbl:.35}];
/* unique skilling gear: rods (o:1-3) from Old Marlo, cookware (t:1-3) from Pip, traps (j:4-7) from Tobias. Each is a task:
   bring high-tier items, pay coins, and have the level. No XP buffs: those are saved for skilling armour sets later (it2) */
const RODN=['Fishing rod','Seaglass rod','Stormcaller rod','Leviathan rod','Worldwalker rod'],RODB=[null,{sp:.2,dbl:.1,nb:.2},{sp:.3,dbl:.15,nb:.3},{sp:.4,dbl:.2,nb:.4},{sp:.5,dbl:.3,nb:.5}];
const TOOLN=['Cooking tools','Copper cookware','Mithril cookware','Dragonfire cookware'],TOOLB=[null,{sp:.25},{sp:.4},{sp:.5}];
/* the 20 parts, F:pt<skill w m f h><land 1-5>: from the lands' hard quests, or now and then from Corwin */
const PTN={w:['Dark oak haft','Elven yew grip','Palm-fibre binding','First-forge axe head','Frostpine wedge'],m:['Moonstone pin','Singing crystal tip','Scorchite collar','Thunderite pick head','Frost-iron spike'],
 f:['Harbour brass reel','Silverfish line','Oasis cork float','Ashcod bone hook','Eel-oil rod tip'],h:['Lion-spring','Bearclaw teeth','Rhino-horn trigger','Cinder chain','Grey bait']},PTL=['Human','Elven','Sand','Dwarven','Forgotten'],PTT={w:'axe',m:'pickaxe',f:'rod',h:'trap'},PTW={w:'Jack',m:'Durrik',f:'Old Marlo',h:'Tobias'};
const ptN=s=>[1,2,3,4,5].map(l=>['F:pt'+s+l,1]);for(const s in PTN)PTN[s].forEach((n,i)=>{CRM['pt'+s+(i+1)]={n,p:90000,d:'One of five parts of the Worldwalker '+PTT[s]+' ('+PTW[s]+' makes it). From a hard quest in the '+PTL[i]+' lands'}});
const UGEAR={
 tr:{n:'Tobias',sk:'hunt',L:[{id:'j:4',lv:10,need:[['h:fox:1',25]],c:2000},{id:'j:5',lv:25,need:[['h:boar:1',25]],c:8000},{id:'j:6',lv:35,need:[['h:bear:1',25]],c:25000},{id:'j:7',lv:50,need:[['h:rhino:1',25]],c:60000},{id:'j:8',lv:75,need:ptN('h'),c:250000,rp:[['h:lion:1',12]]}]},
 fi:{n:'Old Marlo',sk:'fish',L:[{id:'o:1',lv:30,need:[['q:salmon',30]],c:5000},{id:'o:2',lv:45,need:[['q:sword',40]],c:20000},{id:'o:3',lv:55,need:[['q:shark',50]],c:50000},{id:'o:4',lv:80,need:ptN('f'),c:250000,rp:[['q:ashcod',25]]}]},
 ck:{n:'Pip',sk:'cook',L:[{id:'t:1',lv:30,need:[['f:salmon',15]],c:5000},{id:'t:2',lv:45,need:[['f:sword',15]],c:20000},{id:'t:3',lv:55,need:[['f:shark',15]],c:50000}]},
 lj:{n:'Jack',sk:'wc',L:[{id:'x:5',lv:45,need:[['l:3',30]],c:10000},{id:'x:6',lv:60,need:[['l:4',40]],c:30000},{id:'x:7',lv:75,need:[['l:5',50]],c:75000},{id:'x:8',lv:85,need:ptN('w'),c:250000,rp:[['l:7',25]]}]},
 mn:{n:'Dorrin',sk:'mine',L:[{id:'y:5',lv:40,need:[['n:gold',30]],c:10000}]},
 mb:{n:'Durrik',sk:'mine',L:[{id:'y:6',lv:60,need:[['n:mithril',40]],c:30000},{id:'y:7',lv:80,need:[['n:adamant',50]],c:75000},{id:'y:8',lv:85,need:ptN('m'),c:250000,rp:[['n:thund',25]]}]}, /* it2: the mining gear above level 50 moved to Dorrin's brother */
 cr:{n:'Aurelia',sk:'craft',L:[{id:'C:2',lv:40,need:[['K:ruby',20]],c:10000},{id:'C:3',lv:60,need:[['K:diamond',25]],c:30000},{id:'C:4',lv:80,need:[['K:dragonstone',15]],c:75000}]},
 sm:{n:'Marcus',sk:'smith',L:[{id:'H:1',lv:40,need:[['B:gold',30]],c:10000},{id:'H:2',lv:60,need:[['B:mithril',40]],c:30000},{id:'H:3',lv:80,need:[['B:adamant',50]],c:75000}]}};
const UGS={tr:'tr',g:'ck',lj:'lj',mn:'mn',mb:'mb',sm:'sm',cr:'cr'}; /* shops with a Unique button, and their UGEAR */
const ugUniq=id=>!!id&&((id[0]==='j'&&+ip(id)[1]>=4)||((id[0]==='o'||id[0]==='t')&&+ip(id)[1]>=1)||((id[0]==='x'||id[0]==='y')&&+ip(id)[1]>=5)||(id[0]==='H'&&+ip(id)[1]>=1)||(id[0]==='C'&&+ip(id)[1]>=2));
/* unique gear wears down (it2): DURMAX uses, then it stops working until its maker repairs it (G.dur: uses left, by item) */
const DURMAX=500,dur=id=>G.dur[id]!=null?G.dur[id]:DURMAX,works=id=>!(ugUniq(id)||UNQ(id))||dur(id)>0;
const ugFrom=id=>id[0]==='y'&&pkT(+ip(id)[1])?'found':UGEAR[ugMaker(id).g].n;
const ugMaker=id=>{for(const g in UGEAR){const i=UGEAR[g].L.findIndex(s=>s.id===id);if(i>=0)return {g,i,s:UGEAR[g].L[i]}}return null};
/* combat uniques wear down too (it2, 2026-12-15; section 'unique durability'). A worn-out one works like the plain tier below it: efW = the
   weapon tier that counts for a style, efA = the armour set that counts for a slot. Only the kit and these numbers know; G.eq / G.wr stay */
const PLWL={melee:[11,2,3,9,8],ranged:[1,2,8,3,9],magic:[1,2,3,8,9]},PLAL={melee:[0,1,2,18,17],ranged:[3,4,5,19,20],magic:[6,7,8,21,22]};
const plW=(s,w)=>PLWL[s].filter(i=>ITEMS[s][i][1]<=ITEMS[s][w][1]&&ITEMS[s][i][2]<ITEMS[s][w][2]).pop()??0,plA=a=>{const L=PLAL[ARMS[a].s]||PLAL.melee;return L.filter(i=>ARMS[i].req<=ARMS[a].req).pop()??L[0]};
const efW=s=>{const w=G.eq[s];return w>=0&&!works('w:'+s+':'+w)?plW(s,w):w},efA=j=>{const a=G.wr[j];return a>=0&&!works('a:'+a+':'+j)?plA(a):a};
function wear(id){if(!ugUniq(id))return;G.dur[id]=Math.max(0,dur(id)-1);if(!G.dur[id])note('Your '+iName(id)+' is worn out! '+(ugFrom(id)==='found'?'Repair it with common fragments at the Gemsetter\'s bench.':'Take it to '+ugFrom(id)+' to repair it.'),4)}
const bestOf=c=>bagT().reduce((m,v)=>v&&v[0]===c&&works(v)?Math.max(m,+ip(v)[1]||0):m,0); /* the best working rod (o) or cookware (t) in your bag */
function ugFixCost(id){const m=ugMaker(id);return {c:Math.round(m.s.c/10),need:m.s.rp||m.s.need.map(([i,n])=>[i,Math.ceil(n/2)])}}
function ugRepair(id,items){const f=ugFixCost(id);if(dur(id)>=DURMAX)return;
 if(items){if(!f.need.every(([i,n])=>ugCount(i)>=n))return note('You need '+f.need.map(([i,n])=>n+' x '+iName(i)).join(' and ')+'.');
  for(const [i,n] of f.need)takeId(i,n)}
 else{if(cash()<f.c)return note('You need '+f.c.toLocaleString()+' coins.');spend(f.c)}
 G.dur[id]=DURMAX;sfx('coin');note('Your '+iName(id)+' is as good as new.',3);save()}
const ugCount=id=>hasN(id);
function ugBuffs(id){const [t,a]=ip(id);if(t==='C'){const b=CTB[+a];return ['Crafts '+pc(b.sp)+' faster',pc(b.nb)+' chance to save your materials','Counts as a chisel and a needle']}if(t==='H'){const b=HAMB[+a];return ['Smelts and smiths '+pc(b.sp)+' faster',pc(b.nb)+' chance to save your ore or bars','Counts as a hammer']}if(t==='x'||t==='y'){const r=(t==='x'?AXES:PICKS)[+a];return [(t==='x'?'Chops':'Mines')+' every '+r[2]+' s',pc(r[4])+' chance of a second '+(t==='x'?'log':'ore')].concat(t==='y'?['Mines every ore, skysteel too']:[],t==='y'&&r[5]?[PKX[r[5]],'Dropped by '+pkSrc(+a)]:[])}if(t==='j'){const r=TRAPS[+a];return ['Lures '+pc(r.sp)+' sooner and further','Catches never slip free',pc(r.dbl)+' chance of a double catch']}
 if(t==='o'){const b=RODB[+a];return ['Fish bite '+pc(b.sp)+' faster',pc(b.dbl)+' chance of 2 fish',pc(b.nb)+' chance to keep your bait']}
 const b=TOOLB[+a];return ['Never burns food','Cooks '+pc(b.sp)+' faster','Counts as cooking tools']}
const ugIn=(g,k)=>(G.ugp[g]||[])[k]||0; /* items already handed in for g's next piece */
function ugReq(g,s){const L=[[SK[UGEAR[g].sk]+' level '+s.lv,G.lv[UGEAR[g].sk]>=s.lv]];s.need.forEach(([id,n],k)=>L.push(s.rp?[iName(id)+(ugIn(g,k)?' (in)':ugCount(id)?' (have)':''),ugIn(g,k)+ugCount(id)>=n]:[n+' x '+iName(id).replace(/^Raw /,'raw ')+' ('+ugIn(g,k)+' in, '+ugCount(id)+' in bag)',ugIn(g,k)+ugCount(id)>=n]));L.push([s.c.toLocaleString()+' coins',cash()>=s.c]);return L}
function ugTrade(g,i){const s=UGEAR[g].L[i];if(i!==(G.ug[g]||0)||G.lv[UGEAR[g].sk]<s.lv)return;const P_=G.ugp[g]=G.ugp[g]||[];let put=0;
 s.need.forEach(([id,n],k)=>{const t=takeId(id,n-(P_[k]||0));put+=t;P_[k]=(P_[k]||0)+t});
 if(!s.need.every(([id,n],k)=>(P_[k]||0)>=n)){save();return note(put?'Handed in '+put+'. Bring the rest when you can.':'You have nothing '+UGEAR[g].n+' still needs.',3)}
 if(cash()<s.c){save();return note('All handed in! Now you need '+s.c.toLocaleString()+' coins.',3)}
 spend(s.c);G.ugp[g]=[];G.ug[g]=i+1;if(!invAdd(s.id))G.claim.push(s.id);G.log[s.id]=1;save();sfx('drop');burst(W/2,200,30,['#ffd84a','#fff2a0'],200,1,60);note(UGEAR[g].n+' hands you the '+iName(s.id)+'!',4)}
let UGV=false;
/* each fighting shop's master stock (it2, 2026-12-06): Brom, Elda and Sid show a Tier 2 page, unlocked with one big order (5x a skill
   master's job): SHQ's things from every skill, handed in bit by bit, plus SHQK kill components that drop in dungeons 5-7 (SHQA) while
   the order is taken (1 in 12 kills there; mini-bosses and bosses always). G.shu[m]: unlocked. G.shq[m]={g:[handed in per line],k} */
let T2V=false;
const SHQ={w:[['l:3',50],['n:iron',60],['n:coal',50],['h:wolf:1',40],['f:salmon',50]],a:[['l:2',50],['n:gold',50],['h:bear:1',60],['h:boar:1',40],['f:trout',50]],
 v:[['l:4',40],['n:mithril',40],['q:shark',50],['h:lion:1',50],['f:shark',70]]},SHQK=10,SHQA=[4,5,6],SHQN={w:'Cursed forge-ember',a:'Ghost-silk thread',v:'Whispering shard'};
/* the four sacks (it2): raw fish (Old Marlo), raw meat and furs / hides (Tobias), cooked food (Pip). Cooked food in a stack can't be eaten: take one out first */
const SACK={fish:{n:'Fish sack',who:'Old Marlo',sk:'fish',need:'q:shrimp',what:'Raw fish'},meat:{n:'Meat sack',who:'Tobias',sk:'hunt',need:'h:rabbit:0',what:'Raw meat'},
 fur:{n:'Fur sack',who:'Tobias',sk:'hunt',need:'h:rabbit:1',what:'Furs, hides and pelts'},cook:{n:'Food sack',who:'Pip',sk:'cook',need:'f:shrimp',what:'Cooked food'},
 ore:{n:'Ore sack',who:'Dorrin',sk:'mine',need:'n:copper',what:'Ores'},log:{n:'Log sack',who:'Jack',sk:'wc',need:'l:0',what:'Logs'},bar:{n:'Bar sack',who:'Marcus',sk:'smith',need:'B:bronze',what:'Bars'},craft:{n:'Crafting sack',who:'Aurelia',sk:'craft',need:'F:flax',what:'Crafting materials, cut gems and herbs'}},SACKN=26;
const SACKS={tr:['meat','fur'],mo:['fish'],g:['cook'],mn:['ore'],lj:['log'],sm:['bar'],cr:['craft']};
function sackGive(k){const S=SACK[k],t=G.sb[k]||0;if(t>=SACKMAX)return;const need=t?sackItem(k,t+1):S.need,N=t?sackCap(t):SACKN;if(t&&G.lv[S.sk]<sackLv(t+1))return note('You need '+SK[S.sk]+' level '+sackLv(t+1)+' for that upgrade.');
 G.sbp[k]=(G.sbp[k]||0)+takeId(need,N-(G.sbp[k]||0));const left=N-G.sbp[k];
 if(left>0){save();return note('Handed in '+(G.sbp[k]||0)+' / '+N+'.',3)}
 G.sbp[k]=0;G.sb[k]=t+1;
 if(!t){const id='s:'+k;if(!invAdd(id))G.claim.push(id);G.log[id]=1;skPack(G,k)}
 sfx('drop');burst(W/2,220,30,['#ffd84a','#fff2a0'],200,1,60);note(t?'Your '+S.n.toLowerCase()+' now holds '+sackCap(t+1)+'!':S.who+' hands you the '+S.n.toLowerCase()+'! It holds '+SCAP+' '+S.what.toLowerCase()+', any mix. Click it to see inside.',5);save()}
/* a skill's little mark, about 12 px, drawn at 0,0 (used on the sacks) */
function skIcon(sk,k){const c=ctx;
 if(sk==='fish'){c.fillStyle='#3a7ab0';c.beginPath();c.ellipse(-1,0,5,3,0,0,7);c.fill();c.beginPath();c.moveTo(3,0);c.lineTo(7,-3);c.lineTo(7,3);c.fill();c.fillStyle='#fff';c.fillRect(-4,-1,1,1)}
 else if(sk==='hunt'){c.fillStyle=k==='meat'?'#a83030':'#6a4a2a';c.beginPath();c.ellipse(0,2,3,2.5,0,0,7);c.fill();for(const [x,y] of [[-4,-2],[-1.5,-4],[1.5,-4],[4,-2]]){c.beginPath();c.arc(x,y,1.3,0,7);c.fill()}}
 else if(sk==='cook'){c.fillStyle='#4a4a52';c.fillRect(-5,-1,10,5);c.fillRect(-6,-2,12,2);c.fillStyle='#ff8a20';c.beginPath();c.moveTo(-3,5);c.lineTo(-1,9);c.lineTo(1,5);c.fill();c.fillStyle='#e8e8f0';c.fillRect(-2,-5,1,3);c.fillRect(1,-6,1,4)}
 else if(sk==='mine'){c.strokeStyle='#6a4a2a';c.lineWidth=1.6;c.beginPath();c.moveTo(-4,5);c.lineTo(3,-3);c.stroke();c.strokeStyle='#8a8a98';c.lineWidth=2;c.beginPath();c.moveTo(-1,-5);c.quadraticCurveTo(3,-5,6,-1);c.stroke()}
 else if(sk==='craft'){c.fillStyle='#e8e0d0';c.beginPath();c.moveTo(-6,5);c.lineTo(4,-6);c.lineTo(6,-4);c.lineTo(-4,7);c.fill();c.fillStyle='#b880c8';c.beginPath();c.arc(4,4,3,0,7);c.fill()}
 else if(sk==='smith'){c.fillStyle='#5a5a62';c.fillRect(-6,1,12,4);c.fillRect(-3,-1,6,3);c.fillRect(-8,1,3,2);c.fillStyle='#6a4a2a';c.fillRect(-1,-7,2,6);c.fillStyle='#9a9aa8';c.fillRect(-4,-9,8,3)}
 else if(sk==='wc'){c.strokeStyle='#6a4a2a';c.lineWidth=1.6;c.beginPath();c.moveTo(-4,5);c.lineTo(3,-4);c.stroke();c.fillStyle='#9a9aa8';c.beginPath();c.moveTo(1,-6);c.lineTo(6,-3);c.lineTo(3,1);c.lineTo(0,-3);c.fill()}}
function stickMenu(){const on=G.hs.on,L=[];
 for(const k of SKEYS){const S=SACK[k],max=(G.sb[k]||0)>=SACKMAX;if(on.includes(k))L.push(['Take off the '+S.n.toLowerCase(),()=>stickSet(k,0)]);else if(max&&G.inv.includes('s:'+k))L.push(['Tie on the '+S.n.toLowerCase()+(on.length>=G.hs.c?' (full)':''),()=>stickSet(k,1)])}
 if(!L.length)return note('Max out a sack (to '+sackCap(SACKMAX)+') first, then tie it on your hobo stick. It carries '+G.hs.c+'.',4);
 openMenu('Hobo stick: '+on.length+' / '+G.hs.c+' sacks',L)}
function stickSet(k,v){const on=G.hs.on;if(v){if(on.length>=G.hs.c)return note('Your stick carries '+G.hs.c+' sacks. Take one off, or find an ironwood branch.',3.5);if((G.sb[k]||0)<SACKMAX)return;const j=G.inv.indexOf('s:'+k);if(j<0)return note('Put the '+SACK[k].n.toLowerCase()+' in your bag first.',2.5);G.inv[j]=null;on.push(k)}else{G.hs.on=on.filter(q=>q!==k);if(!invAdd('s:'+k))G.claim.push('s:'+k)}
 const i=G.inv.findIndex(v_=>v_&&v_[0]==='z');if(i>=0)G.inv[i]=G.hs.on.length?'z:1':'z:0';sfx('drop');note(v?SACK[k].n+' tied on: it holds 100 more.':SACK[k].n+' taken off.',2.5);save()}
function sackCard(k,x,y,w){const S=SACK[k],got=G.sb[k],n=G.sbp[k]||0,c=x+w/2;card(x,y,w,300);
 tx(S.n,c,y+30,got?'#8f8':'#ffd860',17,'center');tx(S.what+', any mix, in one bag slot',c,y+52,'#9fe8ff',10,'center');
 tx(k==='cook'?'Take food out of the sack to eat it.':'Without it, each one takes a slot.',c,y+68,'#aaa',9,'center');slot(c-24,y+80,48,S.need,()=>{});
 const L=[];let can=false,what=null;
 if(!got){what=S.need;L.push(['Bring me '+SACKN+' x '+iName(what).replace(/^Raw /,'raw '),'#ddd']);can=true}
 else{const t=G.sb[k],u=sackUse(G,k);L.push(['Yours: holds '+sackCap(t)+' in all'+(u&&u<t?' (your level: '+sackCap(u)+')':''),'#8f8']);
  if(t>=SACKMAX)L.push(['Fully upgraded!','#ffd860']);
  else{what=sackItem(k,t+1);can=G.lv[S.sk]>=sackLv(t+1);L.push(['Upgrade to '+sackCap(t+1)+' (needs '+SK[S.sk]+' '+sackLv(t+1)+')',can?'#ddd':'#f88']);L.push(['Bring a full sack: '+sackCap(t)+' x '+iName(what).replace(/^Raw /,'raw '),'#ddd'])}}
 if(what)L.push([n+' handed in, '+ugCount(what)+' in your bag','#bbb']);
 L.forEach(([l,col],i)=>wrap(l,w/6.6|0).forEach((ll,j,A)=>tx(ll,c,y+150+i*22+j*11-(A.length>1?5:0),col,10,'center')));
 if(what)btn(c-90,y+244,180,38,'Hand in',()=>sackGive(k),'#3a6a30',!can||!ugCount(what))}
function shopSack(L){const w=L.length>1?360:440,g=16,x0=W/2-(L.length*w+(L.length-1)*g)/2;L.forEach((k,i)=>sackCard(k,x0+i*(w+g),106,w))}
/* skilling sets: the XP bonus from the pieces you wear, and the rare drop (1 in 1000 for the skill's first activity, 1 in 100 for its top one) */
const SKSET={fish:13,hunt:14,cook:15,mine:16,smith:23,craft:24};
/* capes (it2, 2026-12-06): d:c:<i> colour capes from Madame Fenwick (looks only), d:m:<skill> a mastery cape for level 100 in a skill,
   bought from its master. A worn mastery cape teleports you to its skill's place (click it in the Gear tab). Worn: G.cape */
const CSK=['melee','ranged','magic','hp','pray','slay','summ','hunt','wc','cook','fish','mine','smith','craft'];
const CAPEC=[['Red','#a82a2a'],['Blue','#2a4aa8'],['Green','#2a7a3a'],['Purple','#6a2a8a'],['Black','#26262c'],['White','#e8e4d8'],['Gold','#c8a028'],['Orange','#c8641e']],CAPEP=5000,MCAPEP=100000;
const CMASTER={melee:'w',ranged:'w',magic:'w',hp:'s',pray:'s',slay:'q',summ:'q',hunt:'tr',wc:'lj',cook:'g',fish:'mo',mine:'mn',smith:'sm',craft:'cr'};
/* where each mastery cape takes you: [zone, x, y, the place's name] */
const CTP={melee:[5,400,250,'the dungeon keep'],ranged:[5,400,250,'the dungeon keep'],magic:[5,400,250,'the dungeon keep'],hp:[5,190,262,'Olwen on the north road'],pray:[5,190,262,'Olwen on the north road'],
 slay:[0,452,205,'Sir Aldric'],summ:[0,452,205,'Sir Aldric'],hunt:[1,170,300,'Tobias at the Lakeside'],wc:[9,150,340,'the quarry\'s trees'],cook:[1,170,455,'the Lakeside campfire'],fish:[6,440,250,'the port'],mine:[9,640,236,'the mine'],smith:[14,205,290,'the forge'],craft:[15,400,340,'the workshop']};
const capeCode=id=>{if(!id)return 0;const [,k,a]=ip(id);return k==='b'?200+(+a):k==='m'?100+CSK.indexOf(a):1+(+a)}; /* for the kit, so others see it */
/* boss capes (it2, 2026-12-06): d:b:<i>, a rare boss drop worn in the cape slot with bonuses to every combat stat.
   dmg: +damage in every style, dv: less damage taken from every style, hpb: +max HP, pr: +prayer points, sm: + Summoning levels for followers */
const BCAPE=[{n:"Elder Dragon's mantle",boss:'dragon',col:'#d8501a',dmg:.12,dv:.1,hpb:.1,pr:10,sm:10},
 {n:"Silkweaver's cape",boss:'webq',col:'#b8b4d0',dmg:.05,dv:.04,hpb:.05,pr:5,sm:4}]; /* it2 (2026-12-08): the Web Queen's cape, 1 in 10 (BCROLL) */
const bcB=k=>G&&G.cape&&G.cape[2]==='b'&&works(G.cape)?(BCAPE[+G.cape.split(':')[2]]||{})[k]||0:0,sLv=()=>G.lv.summ+bcB('sm');
const cpCol=cp=>cp>=200?(BCAPE[cp-200]||{col:'#888'}).col:cp>=100?COL[CSK[cp-100]]||'#888':(CAPEC[cp-1]||[0,'#888'])[1]; /* their places in ARMS (checked by the smoke test) */
const SKLV=k=>Object.values(k==='fish'?FISH:k==='hunt'?ANI:k==='mine'?ORES:k==='smith'?BARS:k==='craft'?Object.fromEntries(CRR.map((r,i)=>[i,r])):COOKR).filter(r=>!r.mon).map(r=>r.lv); /* read when used: ANI and COOKR are made further down */
const skPc=k=>G.wr.filter(w=>w>=0&&(ARMS[w].s===k||ARMS[w].s==='magma'&&MAGK.includes(k))).length; /* skilling-set pieces worn for a skill (the Magma set counts for three) */
function skB(k){const n=skPc(k);return (n===3?.15:n*.025)+sxArt(k)} /* + a cousin's skilling artifact (data/sid-cousins.js) */
/* it2 (2026-12-10): skilling-set pieces also give a chance of twice the resource: 2.5% a piece, 10% for the whole set */
const sk2x=k=>{const n=skPc(k);return n===3?.1:n*.025};
function skDbl(k,id,v){if(!(Math.random()<sk2x(k))||!invAdd(v||id))return false;splat(P.x,P.y-76,'Set bonus: 2x!','#ffd860');return true}
const sxp=(k,n)=>n*(1+skB(k)+guXp(k)+(G.pet>=0&&PETS[G.pet]&&(PETS[G.pet].sk===k||PETS[G.pet].sk==='magma'&&MAGK.includes(k))?PETS[G.pet].v:0)); /* + a skill pet's 3% (the Magma pup: in three skills) */
const SKTOP={mine:1/125}; /* it2 (2026-12-10): the best you can mine gives the mining set 1 in 125 (the other sets 1 in 100) */
function skPetCh(k,lv){const L=k==='wc'?Object.values(TREES).map(t=>t.lv):SKLV(k),a=Math.min(...L),b=Math.max(...L),t=b>a&&isFinite(lv)?cl((lv-a)/(b-a),0,1):0,
 l=cl(((G.lv[k]||1)-1)/(MAXLV-1),0,1),f=(t+l)/2;return 1/(SKPET[0]-(SKPET[0]-SKPET[1])*f)} /* lv: the level the log, ore, fish ... needs */
function skPet(k,lv){if(Math.random()>=skPetCh(k,lv))return false;const i=PETS.findIndex(q=>q.sk===k);if(i<0)return false;const id='e:'+i;
 if(G.log[id]){if((G.lv[k]||1)<MAXLV){const x=Math.round(need(G.lv[k],k)*SKPXP);G.xp[k]+=x;lvl(k);splat(P.x,P.y-96,'+'+x.toLocaleString()+' XP','#9fe8ff');note('You have a feeling you would have gotten a pet... '+x.toLocaleString()+' '+SK[k]+' XP instead.',6)}
  else{G.bank+=SKPGP;splat(P.x,P.y-96,'+'+SKPGP.toLocaleString()+' coins','#ffd860');note('You have a feeling you would have gotten a pet... '+SKPGP.toLocaleString()+' coins went to your bank instead.',6)}
  sfx('drop');save();return true} /* it2: no second copy of a pet you've had */
 G.log[id]=1;wLoot(id);
 note('A pet! A '+PETS[i].n.toLowerCase()+' wants to follow you. Press E to open the box.',6);splat(P.x,P.y-96,'PET DROP!','#9fe8ff');rareLog('You got a pet: '+PETS[i].n+'!',id);save();return true}
function skDrop(k,lv,xp){skPet(k,lv);const a=Math.min(...SKLV(k)),b=Math.max(...SKLV(k)),ch=.001+cl((lv-a)/(b-a),0,1)*((SKTOP[k]||.01)-.001);if(Math.random()>=ch)return false;
 const id='a:'+SKSET[k]+':'+Math.floor(Math.random()*3);
 if(owned(id)||G.inv.some(v=>isId(v,nId(id)))){const x=spareXp(k);G.xp[k]+=x;lvl(k);splat(P.x,P.y-80,'+'+x.toLocaleString()+' XP','#ffd860');sfx('drop');note('You would have found another '+iName(id).toLowerCase()+'. You get '+x.toLocaleString()+' '+SK[k]+' XP instead!',6);save();return true} /* it2 (2026-12-23): no second copy of a piece you have */
 G.log[id]=1;wLoot(id); /* it2: in a loot box at your feet, like a dungeon drop */
 note('A rare find: '+iName(id)+'! Press E to open the box.',5);
 splat(P.x,P.y-80,'Rare drop!','#ffd860');save();return true}
/* a loot box out in the world or in the mine: where you stand, in your area (only drawn there) */
function wLoot(id){const x=P.x+30,y=P.y+4;G.lbx.push(id);rarePop(id);if(!quiet)LBX.push({x,y,z:state==='play'?null:P.zn,id,c:rareCol(id),at:performance.now()})} /* Tobias's or Pip's shop showing their unique gear */
function shopUG(g){const G_=UGEAR[g],n=G_.L.length,cw=n>4?150:n>3?182:230,gap=8,x0=W/2-(n*cw+(n-1)*gap)/2,y=96;
 tx(G_.n+"'s unique "+({hunt:'traps',fish:'fishing rods',cook:'cookware',wc:'axes',mine:'pickaxes',smith:'hammers',craft:'artisan kits'})[G_.sk]+': bring what I ask for, and one is yours',W/2,y+2,'#ddd',11,'center');
 G_.L.forEach((s,i)=>{const x=x0+i*(cw+gap),got=i<(G.ug[g]||0),next=i===(G.ug[g]||0);card(x,y+12,cw,342,false,!got&&!next);
  slot(x+cw/2-24,y+24,48,s.id,()=>{});tx(iName(s.id),x+cw/2,y+92,got?'#8f8':next?'#ffd860':'#888',12,'center');
  ugBuffs(s.id).forEach((l,j)=>txFit(l,x+cw/2,y+114+j*14,'#9fe8ff',9,'center',cw-10));
  tx('Bring me:',x+10,y+170,'#ddd',10);ugReq(g,s).forEach(([l,ok],j)=>txFit((ok?'+ ':'- ')+l,x+10,y+188+j*(s.rp?14:15),got?'#888':ok?'#8f8':'#f88',9,'left',cw-16));
  if(got&&owned(s.id)&&dur(s.id)<DURMAX){const f=ugFixCost(s.id);tx('Uses left: '+dur(s.id)+' / '+DURMAX,x+cw/2,y+266,dur(s.id)?'#e8c020':'#f88',10,'center');
   btn(x+8,y+278,cw-16,26,'Repair: '+f.c.toLocaleString()+' coins',()=>ugRepair(s.id,false),'#3a5a30',cash()<f.c);
   btn(x+8,y+308,cw-16,26,'Repair: '+f.need.map(([i,n])=>n+' '+iName(i).replace(/^Raw /,'raw ').toLowerCase()).join(', '),()=>ugRepair(s.id,true),'#3a5a30',!f.need.every(([i,n])=>ugCount(i)>=n))}
  else if(got)tx('YOURS',x+cw/2,y+318,'#8f8',13,'center');else if(next){const done=s.need.every(([id,n],k)=>ugIn(g,k)>=n);btn(x+14,y+296,cw-28,36,done||ugReq(g,s).every(r=>r[1])?'Trade':'Hand in',()=>ugTrade(g,i),'#3a6a30',G.lv[UGEAR[g].sk]<s.lv||(!done&&!s.need.some(([id])=>ugCount(id)>0))||(done&&cash()<s.c))}else tx('Get the one before first',x+cw/2,y+318,'#888',10,'center')})}
const TRAPMAX=lv=>1+Math.floor(lv/20); /* traps you can have set at once */
const trapFail=(hlv,alv)=>Math.max(.05,Math.min(.6,.35-(hlv-alv)*.02)); /* chance a catch slips free */ /* people at the Lakeside */
const KNIFE_LV=20; /* Hunter level to use the butchering knife */
const KNIFE_MEAT=10; /* animals above this Hunter level (boar and up) only give meat if you carry the knife */
const hasKnife=()=>bagT().includes('k:0')&&bl('hunt')>=KNIFE_LV;
/* fishing: raw fish (q:<kind>), the Fishing level and XP, where they bite (shore or the jetty's end) and what Pip pays */
const FISH={shrimp:{n:'Shrimp',lv:1,xp:40,at:'shore',p:12,col:'#d89080'},trout:{n:'Trout',lv:15,xp:80,at:'shore',p:35,col:'#8aa868'},
 salmon:{n:'Salmon',lv:30,xp:140,at:'jetty',p:70,col:'#c88a70'},sword:{n:'Swordfish',lv:45,xp:200,at:'jetty',p:120,col:'#5b9ac8'},
 shark:{n:'Shark',lv:55,xp:260,at:'deep',p:200,col:'#7a8a9a'},
 /* only on the sea monster's island (it2): its cooked fish are what hurt the monster */
 snapper:{n:'Reef snapper',lv:10,xp:90,at:'isle',p:40,col:'#e06a5a'},glowfin:{n:'Glowfin',lv:30,xp:170,at:'isle',p:90,col:'#5ae0c8'},eel:{n:'Abyssal eel',lv:50,xp:250,at:'isle',p:160,col:'#4a5a8a'},
 /* through the ice in the Icewind Wilderness (it2, 2026-12-10) */
 icefish:{n:'Icefish',lv:40,xp:185,at:'ice',p:110,col:'#a8d8f0'},
 /* from the shores of Moonshadow Lake (it2, 2026-12-10) */
 moonfish:{n:'Moonfish',lv:55,xp:240,at:'moon',p:180,col:'#d0d8ff'},
 /* off Seafarer Isle (it2, 2026-12-10) */
 marlin:{n:'Marlin',lv:70,xp:300,at:'deepsea',p:260,col:'#3a5a9a'},
 /* each region's own (it2, 2026-12-17): at 'r<zone>', the region's water (FSREG in skills/cooking-and-fishing.js) */
 ruincarp:{n:'Ruin carp',lv:15,xp:111,at:'r23',p:30,col:'#a8986a'},
 bass:{n:'Sea bass',lv:20,xp:128,at:'r33',p:38,col:'#7a8a9a'},
 pike:{n:'Elderwood pike',lv:25,xp:145,at:'r24',p:48,col:'#6a8a4a'},
 bogeel:{n:'Bog eel',lv:35,xp:179,at:'r27',p:75,col:'#5a5a3a'},
 sray:{n:'Sapphire ray',lv:40,xp:196,at:'r36',p:92,col:'#3a6ad8'},
 silver:{n:'Silverscale',lv:45,xp:213,at:'r28',p:111,col:'#d8e0e8'},
 sandfin:{n:'Sandfin',lv:50,xp:230,at:'r29',p:132,col:'#d8b878'},
 grouper:{n:'Tidewall grouper',lv:55,xp:247,at:'r37',p:156,col:'#6a7a5a'},
 ejack:{n:'Emerald jack',lv:60,xp:264,at:'r38',p:182,col:'#3ab86a'},
 magmaeel:{n:'Magma eel',lv:62,xp:271,at:'r30',p:193,col:'#e8501a'},
 etrout:{n:'Ember trout',lv:66,xp:284,at:'r39',p:216,col:'#d86a3a'},
 ashcod:{n:'Ashfin cod',lv:75,xp:315,at:'r40',p:273,col:'#8a8a8a'},
 stuna:{n:'Storm tuna',lv:80,xp:332,at:'r41',p:308,col:'#4a5a8a'},
 char:{n:'Spring char',lv:85,xp:349,at:'r32',p:345,col:'#e89a8a'},
 halibut:{n:'Frostgale halibut',lv:88,xp:359,at:'r42',p:368,col:'#c8d8e8'}};
const UNARMED={melee:'Fists',ranged:'Thrown rocks',magic:'Bare hands'};
const TIERC={melee:['#b87333','#c8c8d0','#6a7ae0','#45d0e8','#8ac040','#3ab0c8','#5a3a8a','#c02020','#d02a2a','#2a2a3a','#e8e0c0','#8a8a92','#d8e8a0'],ranged:['#d8c090','#b08050','#e0a040','#9a5ad0','#e04020','#e8e8f0','#f0e040','#e86a10','#7a5a2a','#c83030','#8a5a30','#4a8a2a','#c8e070'],magic:['#e8f0ff','#4a8cff','#a07a40','#ff6020','#b050ff','#a8e8ff','#ffb020','#ff4010','#3ac0a0','#6a2ac8','#8ae84a','#c8ff3a','#d03020','#e8d050','#b8f0e0']};
const bossW=w=>w>=4&&w<=7; /* tiers 4-7 are boss weapons; 8 and 9 are the shops' master stock */
const FOOD={bread:{n:'Bread',h:5,c:8,col:'#c8964a'},trout:{n:'Trout',h:9,c:160,col:'#8aa868'},sword:{n:'Swordfish',h:14,c:540,col:'#5b9ac8'},catfish:{n:'Giant catfish',h:20,c:90,col:'#8a7aa8'},
 /* cooked on a fire from raw meat (m: cooked meat, never sold by Olwen) */
 rabbit:{n:'Cooked rabbit',h:3,c:75,col:'#b07040',m:1},fox:{n:'Cooked fox',h:5,c:165,col:'#a86838',m:1},deer:{n:'Venison',h:8,c:300,col:'#8a4a2a',m:1},bat:{n:'Cooked bat',h:10,c:540,col:'#6a4a4a',m:1},
 boar:{n:'Roast boar',h:11,c:540,col:'#a0583a',m:1},wolf:{n:'Wolf steak',h:13,c:855,col:'#7a4a30',m:1},bear:{n:'Bear steak',h:17,c:1470,col:'#6a3a24',m:1},
 shrimp:{n:'Shrimps',h:3,c:54,col:'#f08a70'},salmon:{n:'Salmon',h:12,c:315,col:'#e8906a'},shark:{n:'Shark',h:20,c:900,col:'#a8b4c0'},
 icefish:{n:'Icefish',h:15,c:480,col:'#c8e8f8'},moonfish:{n:'Moonfish',h:18,c:720,col:'#e0e6ff'},marlin:{n:'Marlin',h:22,c:1100,col:'#6a8ac8'},
 lion:{n:'Lion steak',h:21,c:2130,col:'#a8603a',m:1},rhino:{n:'Rhino steak',h:25,c:3375,col:'#7a5040',m:1},
 snapper:{n:'Reef snapper',h:8,c:120,col:'#e06a5a'},glowfin:{n:'Glowfin',h:13,c:270,col:'#5ae0c8'},eel:{n:'Abyssal eel',h:19,c:480,col:'#4a5a8a'},
 /* the regions' own fish (it2, 2026-12-17) */
 ruincarp:{n:'Ruin carp',h:10,c:240,col:'#a8986a'},
 bass:{n:'Sea bass',h:11,c:290,col:'#7a8a9a'},
 pike:{n:'Elderwood pike',h:12,c:346,col:'#6a8a4a'},
 bogeel:{n:'Bog eel',h:14,c:470,col:'#5a5a3a'},
 sray:{n:'Sapphire ray',h:15,c:540,col:'#3a6ad8'},
 silver:{n:'Silverscale',h:16,c:614,col:'#d8e0e8'},
 sandfin:{n:'Sandfin',h:17,c:694,col:'#d8b878'},
 grouper:{n:'Tidewall grouper',h:18,c:778,col:'#6a7a5a'},
 ejack:{n:'Emerald jack',h:19,c:866,col:'#3ab86a'},
 magmaeel:{n:'Magma eel',h:20,c:960,col:'#e8501a'},
 etrout:{n:'Ember trout',h:21,c:1058,col:'#d86a3a'},
 ashcod:{n:'Ashfin cod',h:23,c:1270,col:'#8a8a8a'},
 stuna:{n:'Storm tuna',h:24,c:1382,col:'#4a5a8a'},
 char:{n:'Spring char',h:25,c:1500,col:'#e89a8a'},
 halibut:{n:'Frostgale halibut',h:26,c:1622,col:'#c8d8e8'}};
const POT={pray:{n:'Prayer potion',r:15,c:60,col:'#5ac8e8'}};
const FOODDROP=['trout','sword','catfish']; /* food that drops in each dungeon */
const ARMS=[
 {s:'melee',tk:.15,hpb:.15,n:'Iron plate',req:1,cost:500,dmg:.1,mv:.1,df:'ranged',dv:.15,sp:'blood',d:'Kills heal 2 HP'},
 {s:'melee',tk:.15,hpb:.15,n:'Mithril plate',req:10,cost:5000,dmg:.18,as:.15,df:'ranged',dv:.25,sp:'thorn',d:'Reflects damage to attackers'},
 {s:'melee',tk:.15,hpb:.15,n:'Skysteel plate',req:18,cost:27000,dmg:.25,mv:.12,df:'ranged',dv:.35,sp:'quake',d:'Every 4th swing: shockwave'},
 {s:'ranged',n:'Leather armour',req:1,cost:500,dmg:.1,df:'magic',dv:.15,sp:'pierce',d:'Arrows pierce one extra foe'},
 {s:'ranged',n:'Green drakeskin',req:10,cost:5000,dmg:.18,df:'magic',dv:.25,sp:'multi',d:'Shots fire 2 arrows'},
 {s:'ranged',n:'Black drakeskin',req:18,cost:27000,dmg:.25,df:'magic',dv:.35,sp:'crit',d:'20% chance of 2x damage'},
 {s:'magic',n:'Wizard robes',req:1,cost:500,dmg:.12,sp:'wide',d:'Spell splash +60% radius'},
 {s:'magic',n:'Spellwoven robes',req:10,cost:5000,dmg:.2,sp:'slow',d:'Spells slow foes 50%'},
 {s:'magic',n:'Everweave robes',req:18,cost:27000,dmg:.3,sp:'exec',d:'+40% dmg vs foes under half HP'},
 /* boss sets: only drop from bosses */
 {s:'melee',tk:.15,hpb:.15,n:'Goblin Warlord',req:10,cost:7500,dmg:.22,mv:.08,as:.1,df:'ranged',dv:.3,sp:'rage',d:'Below half HP: +30% dmg & attack speed',boss:'gking',col:'#5a8a3a'},
 {s:'magic',n:'Gravewoven',req:18,cost:15000,dmg:.32,df:'melee',dv:.2,sp:'soul',d:'Kills restore 2 prayer points',boss:'lich',col:'#3a2a5a'},
 {s:'ranged',n:'Drakescale',req:25,cost:25000,dmg:.34,df:'magic',dv:.4,sp:'burn',d:'Arrows set foes on fire',boss:'drake',col:'#b02a1a'},
 /* the dragon's set: counts for every combat style (all), worn at level 85 in any of them */
 {s:'melee',all:1,n:'Dragonbane',req:85,cost:500000,dmg:.45,df:'all',dv:.3,sp:'dragon',d:'Every style: +50% damage, and you take 40% less damage',boss:'dragon',col:'#5a1010'},
 /* skilling sets (it2, 2026-12-06): a rare drop while fishing, trapping or cooking. +2.5% XP in the skill per piece, +15% for the whole set; no combat stats */
 {s:'fish',skill:1,n:'Tidewalker',req:1,cost:3000,d:'+15% Fishing XP, 10% chance of 2x',col:'#e8c020'},
 {s:'hunt',skill:1,n:'Wildstalker',req:1,cost:3000,d:'+15% Hunter XP, 10% chance of 2x',col:'#5a6a3a'},
 {s:'cook',skill:1,n:'Master chef',req:1,cost:3000,d:'+15% Cooking XP, 10% chance of 2x',col:'#f0f0ea'},
 {s:'mine',skill:1,n:'Oreseeker',req:1,cost:3000,d:'+15% Mining XP, 10% chance of 2x',col:'#c89a3a'},
 /* master stock (it2, 2026-12-06): unlocked with Elda's big order */
 {s:'melee',t2:1,tk:.15,hpb:.15,n:'Wyrmforged plate',req:40,cost:200000,dmg:.4,as:.12,df:'ranged',dv:.45,sp:'rage',d:'Below half HP: +30% dmg & attack speed',col:'#a82a2a'}, /* stats swapped with obsidian: dragon is the better one (it2, 2026-12-08) */
 {s:'melee',t2:1,tk:.15,hpb:.15,n:'Obsidian plate',req:28,cost:80000,dmg:.32,mv:.1,df:'ranged',dv:.4,sp:'quake',d:'Every 4th swing: shockwave',col:'#2a2a34'},
 {s:'ranged',t2:1,n:'Red drakeskin',req:28,cost:80000,dmg:.32,df:'magic',dv:.4,sp:'crit',d:'20% chance of 2x damage',col:'#9a2a2a'},
 {s:'ranged',t2:1,n:'Royal drakeskin',req:40,cost:200000,dmg:.4,df:'magic',dv:.45,sp:'burn',d:'Arrows set foes on fire',col:'#3a2a6a'},
 {s:'magic',t2:1,n:'Archmage robes',req:28,cost:80000,dmg:.36,df:'melee',dv:.2,sp:'exec',d:'+40% dmg vs foes under half HP',col:'#4a3a2a'},
 {s:'magic',t2:1,n:'Elder robes',req:40,cost:200000,dmg:.45,df:'melee',dv:.25,sp:'soul',d:'Kills restore 2 prayer points',col:'#2a6a5a'},
 /* the smithing set (it2, 2026-12-06): like the other skilling sets */
 {s:'smith',skill:1,n:'Blacksmith',req:1,cost:3000,d:'+15% Smithing XP, 10% chance of 2x',col:'#6a4428'},
 {s:'craft',skill:1,n:'Artisan',req:1,cost:3000,d:'+15% Crafting XP, 10% chance of 2x',col:'#7a4a8a'},
 /* boss sets for dungeons 7-9 (it2, 2026-12-08: 1a 2a 3a 4a 5a): each matches its boss's weapon style, a step stronger each, all below Dragonbane */
 {s:'magic',n:"Pharaoh's Regalia",req:60,cost:100000,dmg:.4,df:'melee',dv:.3,sp:'sun',d:'Spells heal you for 10% of their damage',boss:'pharaoh',col:'#d8b040'},
 {s:'melee',tk:.15,hpb:.15,n:'Shadowsteel',req:70,cost:130000,dmg:.42,mv:.1,df:'ranged',dv:.5,sp:'shade',d:'1 in 4 hits on you miss',boss:'dknight',col:'#2a2a3a'},
 {s:'ranged',n:'Stormcaller',req:80,cost:160000,dmg:.44,df:'magic',dv:.5,sp:'storm',d:'Arrows chain lightning to a nearby foe',boss:'stormg',col:'#4a6ab8'}
];
const FR=[.25,.45,.3]; /* share of a set's bonus from hat / body / legs */
/* melee is the close-up style (it2, 2026-12-06): +25% damage, and every melee armour set (not the all-style Dragonbane)
   gives tk = less damage taken and hpb = more max HP, both shared out over the pieces like the set's other bonuses */
const MELEE_UP=.25;
/* wear levels close to the making level (it2, 2026-12-08): 5 under the Crafting or Smithing level; dragon and obsidian plate
   follow their red/royal d'hide peers. r0 keeps the old level, which picks the set's colours */
ARMS.forEach(A=>A.r0=A.req);
/* craftable sets (it2, 2026-12-08, "1a"): the full-set special becomes extra damage for the set's style, +5% a tier up to +25%.
   The specials are kept for unique drops and unique crafts */
[[0,1,2,18,17],[3,4,5,19,20],[6,7,8,21,22]].forEach(L=>L.forEach((i,t)=>{const A=ARMS[i];A.fb=(t+1)*.05;delete A.sp;A.d='+'+(t+1)*5+'% '+SK[A.s]+' damage'}));
{const WL={'Mithril plate':25,'Skysteel plate':40,'Green drakeskin':25,'Black drakeskin':40,'Spellwoven robes':20,'Everweave robes':37,
 'Red drakeskin':55,'Royal drakeskin':65,'Archmage robes':55,'Elder robes':65,'Obsidian plate':55,'Wyrmforged plate':65};ARMS.forEach(A=>{if(WL[A.n])A.req=WL[A.n]})}
const PN=[['Iron full helm','Iron platebody','Iron platelegs'],['Mithril full helm','Mithril platebody','Mithril platelegs'],['Skysteel full helm','Skysteel platebody','Skysteel platelegs'],['Leather coif','Leather body','Leather chaps'],['Green drakeskin coif','Green drakeskin body','Green drakeskin chaps'],['Black drakeskin coif','Black drakeskin body','Black drakeskin chaps'],['Wizard hat','Wizard robe top','Wizard robe skirt'],['Spellwoven hat','Spellwoven robe top','Spellwoven robe legs'],['Everweave hat','Everweave top','Everweave bottoms'],
 ['Warlord helm','Warlord chestplate','Warlord greaves'],['Gravewoven hood','Gravewoven robe top','Gravewoven robe bottoms'],['Drakescale coif','Drakescale body','Drakescale chaps'],['Dragonbane helm','Dragonbane platebody','Dragonbane platelegs'],
 ["Tidewalker's sou'wester","Tidewalker's oilskin","Tidewalker's waders"],["Wildstalker fur hood","Wildstalker camo top","Wildstalker camo legs"],["Chef's hat","Chef's jacket","Chef's checked trousers"],["Oreseeker's helmet","Oreseeker's jerkin","Oreseeker's trousers"],
 ['Wyrmforged full helm','Wyrmforged platebody','Wyrmforged platelegs'],['Obsidian helm','Obsidian platebody','Obsidian platelegs'],['Red drakeskin coif','Red drakeskin body','Red drakeskin chaps'],
 ['Royal drakeskin coif','Royal drakeskin body','Royal drakeskin chaps'],['Archmage hat','Archmage robe top','Archmage robe bottom'],['Elder hood','Elder robe top','Elder robe bottom'],["Smith's goggles","Smith's leather apron","Smith's work trousers"],["Artisan's beret","Artisan's smock","Artisan's breeches"],
 ["Pharaoh's headdress","Pharaoh's robe top","Pharaoh's robe bottom"],['Shadowsteel helm','Shadowsteel platebody','Shadowsteel platelegs'],['Stormcaller coif','Stormcaller body','Stormcaller chaps']];
const BOSSDROP={gking:['a:9:0','a:9:1','a:9:2','w:melee:4'],lich:['a:10:0','a:10:1','a:10:2','w:magic:4'],drake:['a:11:0','a:11:1','a:11:2','w:ranged:4'],
 frostq:['w:magic:5'],webq:['w:ranged:5','d:b:1'],serpent:['w:melee:5'],pharaoh:['a:25:0','a:25:1','a:25:2','w:magic:6'],dknight:['a:26:0','a:26:1','a:26:2','w:melee:6'],stormg:['a:27:0','a:27:1','a:27:2','w:ranged:6'],dragon:['a:12:0','a:12:1','a:12:2','w:melee:7','w:ranged:7','w:magic:7','d:b:0']};
/* boss capes (it2): guaranteed from their boss until you own one, never from the normal drop roll. The Elder Dragon was made much harder for it */
const BCDROP={dragon:'d:b:0'},BCROLL={webq:['d:b:1',.1]}; /* BCROLL: a cape rolled each kill (every player rolls, so the worlds stay the same), given if you don't own one */
/* the Dark Oak Forest's wider woods (it2, 2026-12-18, the red outline on the map): its dark ground and dark oaks reach out to here. Show only (ground and trees). Here, not in world/land.js: the ground (town/town.js) asks while the page loads */
const DOFX=(L=>{L.push(L[0]);L.x0=Math.min(...L.map(p=>p[0]));L.x1=Math.max(...L.map(p=>p[0]));L.y0=Math.min(...L.map(p=>p[1]));L.y1=Math.max(...L.map(p=>p[1]));return L})([[6310,-8963],[7121,-9089],[8472,-9396],[9643,-9179],[10724,-8603],[11986,-8459],[13787,-8819],[15769,-8963],[17751,-9450],[19193,-9450],[20184,-9936],[20130,-8639],[19914,-6837],[19823,-4855],[20274,-2333],[20995,-747],[20454,-711],[18472,-891],[17391,-1612],[16760,-2837],[13877,-2963],[13067,-3504],[12076,-3558],[11625,-3143],[10544,-2873],[9373,-2657],[8832,-3774],[8652,-4675],[8022,-6333],[7445,-7197],[6544,-8729]]);
function dofD(x,y){const L=DOFX;if(x<L.x0-1500||x>L.x1+1500||y<L.y0-1500||y>L.y1+1500)return 1e9;let ins=false;for(let i=1;i<L.length;i++){const [ax,ay]=L[i-1],[bx,by]=L[i];if((ay>y)!==(by>y)&&x<ax+(bx-ax)*(y-ay)/(by-ay))ins=!ins}if(ins)return 0;let b=1e18;for(let i=1;i<L.length;i++){const [ax,ay]=L[i-1],[bx,by]=L[i],vx=bx-ax,vy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*vx+(y-ay)*vy)/(vx*vx+vy*vy||1))),ex=ax+vx*t-x,ey=ay+vy*t-y,d=ex*ex+ey*ey;if(d<b)b=d}return Math.sqrt(b)} /* 0 inside, else how far out */
