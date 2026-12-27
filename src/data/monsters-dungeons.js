/* ================= enemies, areas, tasks ================= */
const T={
 goblin:{nm:'Goblin',s:'melee',hp:6,sp:80,d:3,r:11,c:'#4a9a3a'},
 archer:{nm:'Skeleton archer',s:'ranged',hp:8,sp:70,d:4,r:11,c:'#8a6a3a'},
 wizard:{nm:'Dark wizard',s:'magic',hp:9,sp:66,d:4,r:11,c:'#7a3fb5'},
 giant:{nm:'Hill giant',s:'melee',hp:75,sp:42,d:11,r:25,c:'#b58a5a',mini:1},
 gking:{nm:'Goblin King',s:'melee',hp:240,sp:52,d:13,r:26,c:'#3a8a2a',boss:1},
 zombie:{nm:'Zombie',s:'melee',hp:20,sp:55,d:6,r:12,c:'#6a8a5a'},
 bonearcher:{nm:'Bone archer',s:'ranged',hp:14,sp:72,d:7,r:11,c:'#d8d4c0'},
 necro:{nm:'Necromancer',s:'magic',hp:16,sp:66,d:7,r:11,c:'#3a2a5a'},
 colossus:{nm:'Bone colossus',s:'melee',hp:160,sp:46,d:16,r:26,c:'#c8c4b0',mini:1},
 lich:{nm:'Lich Lord',s:'magic',hp:380,sp:55,d:12,r:22,c:'#5a2a8a',boss:1},
 imp:{nm:'Fire imp',s:'magic',hp:22,sp:80,d:9,r:10,c:'#e8602a'},
 golem:{nm:'Lava golem',s:'melee',hp:70,sp:50,d:16,r:20,c:'#8a3a1a'},
 ember:{nm:'Ember archer',s:'ranged',hp:24,sp:76,d:11,r:11,c:'#c8803a'},
 brute:{nm:'Magma brute',s:'melee',hp:260,sp:48,d:22,r:28,c:'#a0401a',mini:1},
 drake:{nm:'Drake Lord',s:'ranged',hp:650,sp:58,d:20,r:28,c:'#b02a1a',boss:1},
 /* the deeper dungeons (a: which of the four body shapes drawChar uses) */
 frostling:{nm:'Frostling',s:'melee',hp:60,sp:74,d:13,r:12,c:'#8ac8e8',a:'goblin'},icearcher:{nm:'Ice archer',s:'ranged',hp:48,sp:72,d:14,r:11,c:'#c8e8f8',a:'archer'},frostmage:{nm:'Frost mage',s:'magic',hp:50,sp:66,d:14,r:11,c:'#3a6ab8',a:'wizard'},
 yeti:{nm:'Yeti',s:'melee',hp:520,sp:46,d:26,r:27,c:'#e8f0f4',mini:1,a:'giant'},frostq:{nm:'Frost Queen',s:'magic',hp:1400,sp:56,d:26,r:24,c:'#6ab0e8',boss:1,a:'wizard'},
 spiderling:{nm:'Spiderling',s:'melee',hp:80,sp:84,d:17,r:11,c:'#3a2a2a',a:'goblin'},webshooter:{nm:'Web shooter',s:'ranged',hp:64,sp:74,d:18,r:11,c:'#6a5a4a',a:'archer'},broodwitch:{nm:'Brood witch',s:'magic',hp:66,sp:66,d:18,r:11,c:'#4a6a2a',a:'wizard'},
 giantspider:{nm:'Giant spider',s:'melee',hp:700,sp:56,d:30,r:27,c:'#2a1a1a',mini:1,a:'giant'},webq:{nm:'Web Queen',s:'ranged',hp:1750,sp:60,d:32,r:26,c:'#5a1a3a',boss:1,a:'archer'},
 merfolk:{nm:'Deep one',s:'melee',hp:105,sp:72,d:21,r:12,c:'#2a8a7a',a:'goblin'},harpooner:{nm:'Harpooner',s:'ranged',hp:84,sp:72,d:22,r:11,c:'#4a7a9a',a:'archer'},seawitch:{nm:'Sea witch',s:'magic',hp:88,sp:66,d:22,r:11,c:'#1a5a6a',a:'wizard'},
 crabking:{nm:'Crab colossus',s:'melee',hp:900,sp:44,d:34,r:28,c:'#c84a2a',mini:1,a:'giant'},serpent:{nm:'Tide Serpent',s:'melee',hp:2100,sp:58,d:38,r:28,c:'#1a7a6a',boss:1,a:'giant'},
 mummy:{nm:'Mummy',s:'melee',hp:130,sp:60,d:25,r:12,c:'#d8c8a0',a:'goblin'},scorpio:{nm:'Sand stinger',s:'ranged',hp:105,sp:76,d:26,r:11,c:'#c8a040',a:'archer'},sandpriest:{nm:'Sand priest',s:'magic',hp:110,sp:66,d:26,r:11,c:'#a8803a',a:'wizard'},
 sphinx:{nm:'Stone sphinx',s:'melee',hp:1150,sp:46,d:38,r:28,c:'#c8a868',mini:1,a:'giant'},pharaoh:{nm:'Sand Pharaoh',s:'magic',hp:2500,sp:56,d:44,r:26,c:'#e8c040',boss:1,a:'wizard'},
 shade:{nm:'Shade',s:'melee',hp:160,sp:82,d:29,r:12,c:'#3a3a4a',a:'goblin'},nightbow:{nm:'Night archer',s:'ranged',hp:128,sp:74,d:30,r:11,c:'#2a2a3a',a:'archer'},voidcaller:{nm:'Void caller',s:'magic',hp:134,sp:66,d:30,r:11,c:'#4a1a6a',a:'wizard'},
 darkhound:{nm:'Hellhound',s:'melee',hp:1400,sp:60,d:42,r:26,c:'#4a1a1a',mini:1,a:'giant'},dknight:{nm:'Shadow Knight',s:'melee',hp:2900,sp:58,d:50,r:28,c:'#1a1a2a',boss:1,a:'giant'},
 stormimp:{nm:'Storm imp',s:'melee',hp:195,sp:86,d:33,r:11,c:'#6a8ad8',a:'goblin'},skyarcher:{nm:'Sky archer',s:'ranged',hp:156,sp:76,d:34,r:11,c:'#a8b8d8',a:'archer'},thunderer:{nm:'Thunder caller',s:'magic',hp:162,sp:66,d:34,r:11,c:'#e8d840',a:'wizard'},
 rocgiant:{nm:'Cloud giant',s:'melee',hp:1700,sp:46,d:46,r:30,c:'#b8c0d0',mini:1,a:'giant'},stormg:{nm:'Storm Giant',s:'ranged',hp:3300,sp:54,d:56,r:30,c:'#4a5a9a',boss:1,a:'giant'},
 drakeling:{nm:'Drakeling',s:'melee',hp:235,sp:78,d:37,r:12,c:'#8a2a1a',a:'goblin'},firebow:{nm:'Dragonkin archer',s:'ranged',hp:188,sp:76,d:38,r:11,c:'#a84a1a',a:'archer'},flamecaller:{nm:'Flame caller',s:'magic',hp:195,sp:66,d:38,r:11,c:'#e86a1a',a:'wizard'},
 wyvern:{nm:'Wyvern',s:'melee',hp:2100,sp:58,d:50,r:30,c:'#5a7a2a',mini:1,a:'giant'},
 /* the last boss: over five times the Storm Giant's health, over three times its damage, and fire breath (a cone: step out of it).
    fixed: it stays put at the top of the arena (FIXX, FIXY); mo: its mouth, this many radii below its middle.
    bs: its shots do this kind of damage instead of its own; stm: it also stomps (melee damage) at whoever is this near (it2, 2026-12-23) */
 dragon:{nm:'Elder Dragon',s:'magic',hp:16500,sp:50,d:168,r:56,c:'#8a1010',boss:1,breath:1,fixed:1,mo:.86,rof:.6,fb:1,bs:'ranged',stm:160} /* it2 (2026-12-06): it guards the Elder Dragon's mantle, so 1.5x the damage, attacks and breath much faster (rof, fb); its health was 99000, a 20 minute fight without a miss, until it2 found it too much (2026-12-23) */
};
const FINAL=10;
/* the Silverbough Spire's foes (it2, 2026-12-14): elves of the spire turned by its starlight, three on each floor, and each floor's
   boss. bh: a bullet-hell boss (which floor's pattern, SPBH); it stands in the middle and never walks (the section "the silverbough spire") */
Object.assign(T,{
 sp1m:{nm:'Rootbound sentry',s:'melee',hp:95,sp:86,d:18,r:12,c:'#5a7a3a',a:'goblin'},sp1r:{nm:'Thornbow',s:'ranged',hp:74,sp:74,d:18,r:11,c:'#6a8a3a',a:'archer'},sp1g:{nm:'Sap mystic',s:'magic',hp:78,sp:66,d:19,r:11,c:'#8aa040',a:'wizard'},
 sp2m:{nm:'Moonblade',s:'melee',hp:125,sp:80,d:22,r:12,c:'#8a9ac8',a:'goblin'},sp2r:{nm:'Moonbow',s:'ranged',hp:96,sp:74,d:23,r:11,c:'#a8b8e8',a:'archer'},sp2g:{nm:'Moon oracle',s:'magic',hp:100,sp:66,d:23,r:11,c:'#c8d0f0',a:'wizard'},
 sp3m:{nm:'Duskguard',s:'melee',hp:165,sp:82,d:27,r:12,c:'#3a5a4a',a:'goblin'},sp3r:{nm:'Gloam archer',s:'ranged',hp:130,sp:76,d:28,r:11,c:'#4a6a5a',a:'archer'},sp3g:{nm:'Shade druid',s:'magic',hp:136,sp:66,d:28,r:11,c:'#5a4a7a',a:'wizard'},
 sp4m:{nm:'Star sentinel',s:'melee',hp:215,sp:86,d:33,r:12,c:'#3a4a8a',a:'goblin'},sp4r:{nm:'Comet archer',s:'ranged',hp:170,sp:76,d:34,r:11,c:'#5a6ab8',a:'archer'},sp4g:{nm:'Astral seer',s:'magic',hp:176,sp:66,d:34,r:11,c:'#7a6ad0',a:'wizard'},
 sp5m:{nm:"Sovereign's guard",s:'melee',hp:265,sp:84,d:38,r:12,c:'#c8b070',a:'goblin'},sp5r:{nm:'Starfall ranger',s:'ranged',hp:210,sp:76,d:39,r:11,c:'#d8c080',a:'archer'},sp5g:{nm:'Celestial mage',s:'magic',hp:216,sp:66,d:39,r:11,c:'#e8d8a0',a:'wizard'},
 spb1:{nm:'Sylvara, the Thorn Warden',s:'ranged',hp:2400,sp:0,d:44,r:24,c:'#4a8a34',boss:1,bh:1,a:'wizard'},
 spb2:{nm:'Ithiel the Moonweaver',s:'magic',hp:3300,sp:0,d:54,r:24,c:'#a8b8f0',boss:1,bh:2,a:'wizard'},
 spb3:{nm:'Kaelen, Blade of Dusk',s:'melee',hp:4400,sp:0,d:64,r:25,c:'#2a5a48',boss:1,bh:3,a:'wizard'},
 spb4:{nm:'Astraea the Star Seer',s:'ranged',hp:5800,sp:0,d:78,r:25,c:'#3a4aa8',boss:1,bh:4,a:'wizard'},
 spb5:{nm:'Elendra, the Starfall Sovereign',s:'magic',hp:8200,sp:0,d:96,r:27,c:'#e8d8a0',boss:1,bh:5,a:'wizard'}});
const MPTS={gking:100,lich:250,drake:500,frostq:800,webq:1100,serpent:1500,pharaoh:2000,dknight:2700,stormg:3500,dragon:15000}; /* Boss Mayhem score per boss kill, before the toughness bonus */
const AREAS=[
 {n:'Goblin Fields',rec:1,pool:[['goblin',1],['goblin',1],['archer',2],['wizard',3]],mini:'giant',boss:'gking',bonus:1500},
 {n:'Haunted Crypt',rec:12,pool:[['zombie',1],['zombie',1],['bonearcher',2],['necro',3]],mini:'colossus',boss:'lich',bonus:4000},
 {n:'Ashen Forge',rec:22,pool:[['golem',1],['imp',1],['ember',2],['imp',3]],mini:'brute',boss:'drake',bonus:9000},
 {n:'Frozen Caverns',rec:32,pool:[['frostling',1],['frostling',1],['icearcher',2],['frostmage',3]],mini:'yeti',boss:'frostq',bonus:15000},
 {n:'Webwood Hollow',rec:42,pool:[['spiderling',1],['spiderling',1],['webshooter',2],['broodwitch',3]],mini:'giantspider',boss:'webq',bonus:22000},
 {n:'Sunken Temple',rec:52,pool:[['merfolk',1],['merfolk',1],['harpooner',2],['seawitch',3]],mini:'crabking',boss:'serpent',bonus:32000},
 {n:'Desert Tomb',rec:62,pool:[['mummy',1],['mummy',1],['scorpio',2],['sandpriest',3]],mini:'sphinx',boss:'pharaoh',bonus:45000},
 {n:'Shadow Keep',rec:72,pool:[['shade',1],['shade',1],['nightbow',2],['voidcaller',3]],mini:'darkhound',boss:'dknight',bonus:62000},
 {n:'Storm Peaks',rec:82,pool:[['stormimp',1],['stormimp',1],['skyarcher',2],['thunderer',3]],mini:'rocgiant',boss:'stormg',bonus:85000},
 {n:"The Dragon's Lair",rec:92,pool:[['drakeling',1],['drakeling',1],['firebow',2],['flamecaller',3]],mini:'wyvern',boss:'dragon',bonus:250000}
];
/* fighting roles for the regular monsters (it2, 2026-12-07): melee ones are slow tanks (more health, slower) or fast strikers (less
   health, quicker on their feet and with their hits); ranged and magic ones are heavy (slower shots that hit harder) or quick (faster,
   weaker shots). Each dungeon has a mix; overall they are about as dangerous as before. [health, speed, damage, time between attacks] */
const ROLES={tank:['Tank',1.6,.72,1,1.1],fast:['Fast',.65,1.3,1,.8],heavy:['Heavy',1.15,.85,1.5,1.5],quick:['Quick',.85,1.15,.7,.65]};
const ROLEOF={goblin:'fast',archer:'quick',wizard:'heavy',zombie:'tank',bonearcher:'heavy',necro:'quick',imp:'quick',ember:'heavy',
 frostling:'fast',icearcher:'heavy',frostmage:'quick',spiderling:'fast',webshooter:'quick',broodwitch:'heavy',merfolk:'tank',harpooner:'heavy',seawitch:'quick',
 mummy:'tank',scorpio:'quick',sandpriest:'heavy',shade:'fast',nightbow:'heavy',voidcaller:'quick',stormimp:'fast',skyarcher:'quick',thunderer:'heavy',
 drakeling:'tank',firebow:'heavy',flamecaller:'quick'}; /* the Lava golem is already the Ashen Forge's slow heavy-hitter */
for(const t in ROLEOF){const d=T[t],[,h,v,m,c]=ROLES[ROLEOF[t]];d.role=ROLEOF[t];d.hp=Math.max(1,Math.round(d.hp*h));d.sp=Math.round(d.sp*v);d.d=Math.max(1,Math.round(d.d*m));d.rof=(d.rof||1)*c}
/* the level Captain Garrick recommends (it2, 2026-12-25: "c"): where a scripted player in gear made or bought, with followers, prayers and food, won about half its runs.
   rec is still each dungeon's own level (its monsters' levels follow it); raise or lower these after a balance change */
AREAS.forEach((a,i)=>a.adv=[5,22,42,45,58,66,82,90,99,99][i]);
/* every monster's level, on the players' combat level scale (it2, 2026-12-07): a dungeon's regular monsters sit around its recommended
   combat level + 5 (a little higher or lower by how strong each is), mini-bosses 1.5x that, bosses 2x (the Elder Dragon 2.5x) */
const CL={};{const reg=t=>Math.round(1.15*Math.sqrt(T[t].hp*T[t].d))+1,rc=r=>Math.max(1,Math.floor(r/2+(r+Math.round(r*.45))/4));
 AREAS.forEach(a=>{const K=[...new Set(a.pool.map(p=>p[0]))];let top=0;for(const t of K)top+=reg(t)/K.length;const base=rc(a.rec)+5;
  for(const t of K)CL[t]=Math.max(1,Math.round(base*Math.sqrt(reg(t)/top)));CL[a.mini]=Math.round(base*1.5);CL[a.boss]=Math.round(base*(a.boss==='dragon'?2.5:2))});
 for(const t in T)if(!CL[t])CL[t]=Math.max(1,Math.round(reg(t)*.86))}
const QT={orc:{p:'orcs',c:120,x:50,tiers:[4,8,14]},orcw:{p:'orc warlords',c:900,x:300},goblin:{p:'goblins',c:25,x:12,tiers:[5,10,20]},archer:{p:'skeleton archers',c:40,x:18,tiers:[4,8,16]},wizard:{p:'dark wizards',c:45,x:20,tiers:[4,8,15]},giant:{p:'hill giants',c:400,x:120,tiers:[1,2,3]},zombie:{p:'zombies',c:70,x:30,tiers:[5,10,18]},bonearcher:{p:'bone archers',c:80,x:34,tiers:[4,8,14]},necro:{p:'necromancers',c:85,x:36,tiers:[4,8,14]},imp:{p:'fire imps',c:140,x:55,tiers:[4,8,14]},golem:{p:'lava golems',c:160,x:62,tiers:[3,6,10]},ember:{p:'ember archers',c:150,x:58,tiers:[4,8,12]},
 colossus:{p:'bone colossi',c:600,x:200},brute:{p:'magma brutes',c:1000,x:340},gking:{p:'Goblin Kings',c:1200,x:400},lich:{p:'Lich Lords',c:2600,x:800},drake:{p:'Drake Lords',c:5200,x:1500}};
/* boss bounty tasks unlock at these bounty levels */
const BOSSQ=[ /* it2: only the dungeons' bosses, no mini-bosses */
 {t:'gking',slay:8,ok:()=>G.clr[0],why:'clear Goblin Fields'},
 {t:'lich',slay:15,ok:()=>G.clr[1],why:'clear Haunted Crypt'},
 {t:'drake',slay:25,ok:()=>G.clr[2],why:'clear Ashen Forge'}
];
/* the deeper dungeons' bounty tasks: what each kill pays follows the foe's health; mini-boss and boss tasks unlock
   with the dungeon (reached / cleared) and a Bounty level */
{const PLU={frostling:'frostlings',icearcher:'ice archers',frostmage:'frost mages',spiderling:'spiderlings',webshooter:'web shooters',broodwitch:'brood witches',
  merfolk:'deep ones',harpooner:'harpooners',seawitch:'sea witches',mummy:'mummies',scorpio:'sand stingers',sandpriest:'sand priests',shade:'shades',nightbow:'night archers',
  voidcaller:'void callers',stormimp:'storm imps',skyarcher:'sky archers',thunderer:'thunder callers',drakeling:'drakelings',firebow:'dragonkin archers',flamecaller:'flame callers',
  yeti:'yetis',giantspider:'giant spiders',crabking:'crab colossi',sphinx:'stone sphinxes',darkhound:'hellhounds',rocgiant:'cloud giants',wyvern:'wyverns',
  frostq:'Frost Queens',webq:'Web Queens',serpent:'Tide Serpents',pharaoh:'Sand Pharaohs',dknight:'Shadow Knights',stormg:'Storm Giants',dragon:'Elder Dragons'};
 AREAS.forEach((a,i)=>{if(i<3)return;
  for(const [t] of a.pool)if(!QT[t])QT[t]={p:PLU[t],c:Math.round(60+T[t].hp*1.2),x:Math.round(20+T[t].hp*.45),tiers:[4,8,14]};
  QT[a.mini]={p:PLU[a.mini],c:Math.round(T[a.mini].hp*3.5),x:Math.round(T[a.mini].hp*1.2)};
  QT[a.boss]={p:PLU[a.boss],c:Math.min(60000,Math.round(T[a.boss].hp*7)),x:Math.min(20000,Math.round(T[a.boss].hp*2))};
  BOSSQ.push({t:a.boss,slay:a.rec+3,ok:()=>G.clr[i],why:'clear '+a.n})})}
/* it2 (2026-12-25): the Desert Tomb was harder than the Shadow Keep after it, and a level 99 in crafted gear almost never won Storm Peaks. All their monsters have
   less health and do less damage: 80% and 90% of what the table above says. Down here so bounty pay and monster levels stay the same. The Dragon's Lair stays as it is (it2) */
for(const [i,k] of [[6,.8],[8,.9]])for(const t of new Set([...AREAS[i].pool.map(q=>q[0]),AREAS[i].mini,AREAS[i].boss])){T[t].hp=Math.round(T[t].hp*k);T[t].d=Math.round(T[t].d*k)}

/* the Forgotten One, the final boss, and the three ash spirits he calls (combat/forgotten-one.js). fo: 1 = him, 2 = a spirit */
Object.assign(T,{fone:{nm:'The Forgotten One',s:'melee',hp:90000,sp:66,d:52,r:30,c:'#24222a',boss:1,fo:1,a:'giant'},
 foa1:{nm:'Ash swordsman',s:'melee',hp:700,sp:92,d:30,r:12,c:'#34313b',fo:2,a:'goblin'},foa2:{nm:'Ash archer',s:'ranged',hp:600,sp:74,d:30,r:11,c:'#34313b',fo:2,a:'archer'},foa3:{nm:'Ash caller',s:'magic',hp:600,sp:66,d:30,r:11,c:'#34313b',fo:2,a:'wizard'}});
Object.assign(CL,{fone:350,foa1:240,foa2:240,foa3:240});
