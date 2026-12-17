/* ===== the regions' ores and metals (it2, 2026-12-17: "1a 2a but each are seperate maby the forge has a bellows 3a 4a 5a"; sand ore 2, dwarven 1 and 3) =====
   Every region of the new world gets a metal of its own, mined there (skills/smelters.js puts the rocks down) and smelted only at that region's own
   smelter (SMLT, sm = its key): Icewind's cold forge, the sand people's sun kiln, the elves' moonlit furnace on Veylin's deck, the dwarves' bellows
   forge by the Deepforge, the Forgotten's lava crucible at Emberwatch Fort. Ores: rg = the region it comes from, w = where (tooltips); they are never
   on Dorrin's list, nor in the ore sack's upgrades. Each metal makes a sword and a plate set at any anvil, worn from about the region's starting level,
   always weaker than the uniques of its region. Mining level = the region's level, as it2 asked (5a) */
Object.assign(ORES,{
 cold:{n:'Cold steel ore',lv:40,xp:70,p:180,t:40,pk:2,c:'#9ab8d0',c2:'#e8f6ff',rg:1,w:'Icewind Wilderness'},
 scorch:{n:'Scorchite ore',lv:50,xp:78,p:230,t:50,pk:3,c:'#c8482a',c2:'#ffb040',rg:1,w:'the Blazing Desert and the sand people\'s lands'},
 psilver:{n:'Pure silver ore',lv:58,xp:85,p:300,t:60,pk:3,c:'#dfe6ee',c2:'#a8bccc',rg:1,w:'the Elven Grove and the elven lands'},
 dense:{n:'Dense iron ore',lv:66,xp:92,p:380,t:80,pk:3,c:'#54443e',c2:'#8a6a5a',rg:1,w:'Cinderwood and the dwarven lands'},
 rgold:{n:'Runegold ore',lv:74,xp:100,p:520,t:100,pk:3,c:'#e0b030',c2:'#60d0f0',rg:1,w:'the Ashen Cliffs'},
 thund:{n:'Thunderite ore',lv:80,xp:115,p:700,t:130,pk:4,c:'#3e3e7a',c2:'#a8e0ff',rg:1,w:'the Ashen Cliffs'},
 liqm:{n:'Liquid metal',lv:88,xp:135,p:1000,t:170,pk:4,c:'#b0b8c2',c2:'#ffffff',rg:1,w:'the Forgotten lands'}});
/* bars: the smelting rule still holds (XP 1.4 x the ore's, no bar above its ore's level). sm: the smelter that makes it */
{const X=L=>Math.round(1.4*L.reduce((s,[q,n])=>{const k=q.split(':')[1];return s+(q[0]==='n'?ORES[k].xp:k==='obsid'?140:0)*n},0));
 for(const [k,n,lv,p,ore,c,sm] of [
  ['cold','Cold steel bar',40,520,[['n:cold',1],['n:coal',1]],'#a8c8e0','cold'],
  ['scorch','Scorchite bar',50,680,[['n:scorch',1],['n:coal',1]],'#e0602a','sun'],
  ['emith','Elven mithril bar',55,900,[['n:mithril',1],['n:psilver',1],['n:coal',1]],'#b8c8ff','moon'],
  ['dense','Dense iron bar',62,980,[['n:dense',2]],'#5e504a','bell'],
  ['dsteel','Dense steel bar',66,1250,[['n:dense',2],['n:coal',2]],'#7a8088','bell'],
  ['rgold','Runegold bar',74,1700,[['n:rgold',1],['n:coal',2]],'#e8c040','bell'],
  ['thund','Thunderite bar',78,2100,[['n:thund',1],['n:coal',3]],'#5a5ab0','bell'],
  ['robs','Obsidian ingot',75,2300,[['F:obsid',2]],'#3a2a4a','crucible'],
  ['liqm','Liquid metal ingot',86,2900,[['n:liqm',2]],'#c8d0d8','crucible']])BARS[k]={n,lv,xp:X(ore),p,ore,c,sm}}
/* the gear: a sword (WHL gives some their own look) and a plate set per metal: [bar, sword, its look, worn at, max hit, smithed at, logs; set, worn at,
   damage, defence, full-set bonus, colour, piece names]. Between the craftable tiers around them; under every unique of the region */
const ORW0=ITEMS.melee.length,ORA0=ARMS.length,ORG=[
 ['cold','Cold steel sword',null,35,8,42,'l:3','Cold steel plate',35,.22,.31,.12,'#8aa8c0',['Cold steel helm','Cold steel platebody','Cold steel platelegs']],
 ['scorch','Scorchite scimitar',null,50,13,52,'l:4','Scorchite plate',50,.3,.38,.17,'#a8402a',['Scorchite helm','Scorchite platebody','Scorchite platelegs']],
 ['emith','Elven mithril blade',null,58,17,60,'l:8','Elven mithril plate',58,.35,.42,.21,'#a8b8f0',['Elven mithril helm','Elven mithril platebody','Elven mithril platelegs']],
 ['dense','Dense iron warhammer','maul',62,19,64,'l:6','Dense iron plate',62,.37,.43,.23,'#4e4440',['Dense iron helm','Dense iron platebody','Dense iron platelegs']],
 ['dsteel','Dense steel battleaxe','axe',68,21,68,'l:6','Dense steel plate',68,.41,.46,.26,'#6a7078',['Dense steel helm','Dense steel platebody','Dense steel platelegs']],
 ['rgold','Runegold sword',null,74,24,76,'l:5','Runegold plate',74,.43,.47,.27,'#d0a830',['Runegold helm','Runegold platebody','Runegold platelegs']],
 ['thund','Thunderite sword',null,80,27,82,'l:7','Thunderite plate',80,.44,.48,.28,'#4a4a9a',['Thunderite helm','Thunderite platebody','Thunderite platelegs']],
 ['robs','Obsidian glaive','halberd',84,30,85,'l:7','Riftglass plate',84,.45,.49,.29,'#2e2438',['Riftglass helm','Riftglass platebody','Riftglass platelegs']],
 ['liqm','Quicksilver blade',null,90,34,90,'l:5','Liquid metal plate',90,.46,.5,.3,'#b8c0cc',['Liquid metal helm','Liquid metal platebody','Liquid metal platelegs']]];
ORG.forEach(([b,wn,look,wr,mh,sl,lg,an,ar,dm,dv,fb,col,pn],i)=>{
 ITEMS.melee.push([wn,wr,mh,Math.round(BARS[b].p*9)]);TIERC.melee.push(BARS[b].c);const w=ITEMS.melee.length-1;
 SMR.push({id:'w:melee:'+w,lv:sl,need:[['B:'+b,3],[lg,2]],g:1});
 ARMS.push({s:'melee',tk:.15,hpb:.15,n:an,req:ar,cost:Math.round(BARS[b].p*30),dmg:dm,df:'ranged',dv,fb,d:'+'+Math.round(fb*100)+'% melee damage',col,r0:ar,ore:b});PN.push(pn);
 const a=ARMS.length-1;[0,1,2].forEach(k=>SMR.push({id:'a:'+a+':'+k,lv:sl,need:[['B:'+b,[2,4,3][k]]],g:2}))});
const ORWL=Object.fromEntries(ORG.map((q,i)=>[ORW0+i,q[2]]).filter(q=>q[1])); /* the looks, for WHL (3d/player-and-monsters.js) */
