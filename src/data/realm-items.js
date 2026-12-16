/* ===== the Forgotten Realm's uniques ===== (it2, 2026-12-15: docs/forgotten-realm-plan.md, parts 5-8). Every boss out there (world/realm-bosses.js)
   has a weapon of its own, 1 in 20; and 1 in 20 for a piece of one of the three Forgotten sets: the easier bosses have the helms, the middle ones the
   legs, the hardest the bodies. The best gear there is. A new boss: a line in RBW, and its pieces in RBPC */
const RBWX={},RBA0=ARMS.length,RBPC=[];
const RBW=[ /* in the bosses' order (rb1, rb2 ..): style, the item, its colour, how it attacks, the model in your hand */
 ['melee',["The Captain's Vigil",99,60,640000],'#c8ccf0',{sp:1.05,dm:.57,tw:1,d:'two cuts with every swing'},'halberd'],
 ['ranged',['Rollback',99,60,650000,'blast'],'#e8a04a',wHv(.978,{rad:84,v:430,vk:'rbomb',d:'heavy bombs that burst wide'})],
 ['melee',['Last Harvest',99,61,660000,'cleave'],'#e0e8d8',wCr(1.28,.1,{sp:.86,ci:1,d:'mows down everything round you'}),'scythe'],
 ['magic',['Sceptre Without a Name',99,61,670000],'#e8d8a0',wHv(1.062,{rad:92,v:360,vk:'rcrown',d:'a heavy burst of falling stone'})],
 ['melee',['Third Beat',99,62,680000],'#e07a4a',wHv(1.025,{er:.45,kb:1,d:'almost half the blows make the ground erupt in front of you'}),'maul'],
 ['magic',['The Rootless Branch',99,62,690000],'#a8d070',{sp:.92,dm:1.06,pc:4,sl:1,hg:1,v:540,vk:'rroot',d:'a thorn that goes through 4 foes and slows them'}],
 ['magic',['Moonless Tide',99,63,700000],'#c8dcff',{sp:.92,dm:1.12,rad:96,sl:1,v:380,vk:'rmoon',d:'a cold moon that bursts wide and slows'}],
 ['ranged',['Breath of the Scream',99,63,710000],'#a8e4ff',{sp:1,dm:.64,fan:1,pc:1,sl:1,v:640,vk:'rice',d:'3 splinters of ice that go through a foe and slow it'}],
 ['melee',["Mother's Ladle",99,64,720000,'cleave'],'#a8d048',{sp:1,dm:1.2,bu:1,d:'wide swings of something that burns'},'mace'],
 ['magic',['Trident of No Sea',99,64,730000],'#70c8f0',{sp:.95,dm:1.1,pc:3,rad:60,v:500,vk:'rtide',d:'a whirl of water that bursts in 4 foes one after the other'}],
 ['ranged',['The Last Leaf',99,65,740000],'#d8b860',wQk(1.225,{pc:3,hg:1,v:700,vk:'rleaf',d:'quick shots that go through 3 foes'})],
 ['magic',['Crook of the Sunless',99,66,750000],'#e0b860',{sp:.94,dm:1.16,rad:92,sl:1,v:400,vk:'rsand',d:'a ball of black sand that bursts and slows'}],
 ['ranged',['Last Broadside',99,66,760000],'#9ab0b8',{sp:.9,dm:.62,fan:1,rad:58,v:470,vk:'rball',d:'3 cannonballs at once, and each one bursts'}],
 ['melee',['Fang of the Coil',99,67,770000],'#c8e0b0',wQk(1.274,{bu:1,d:'quick stabs, and the venom burns on'}),'spear'],
 ['ranged',['The Burnt Wing',99,67,780000],'#ff9a50',{sp:1.05,dm:1.14,pc:2,bu:1,hg:1,v:680,vk:'rember',d:'burning shots that go through 2 foes'}],
 ['magic',['Mourning Light',99,68,790000],'#ff9a60',{sp:1,dm:1.14,bu:1,hg:1,rad:78,v:430,vk:'rwidow',d:'a slow black flame that bursts and burns'}],
 ['melee',["No-One's Cutlass",99,68,800000,'cleave'],'#d8c8f0',wQk(1.438,{d:'fast, wide cuts'}),'gsword'],
 ['melee',['The Blank Verdict',99,69,810000],'#b8b8c8',wHv(1.23,{er:.41,kb:1,d:'4 in 10 blows make the ground erupt in front of you'}),'maul'],
 ['magic',['Unspoken Thunder',99,70,820000],'#a8d8ff',wCr(1.2,.15,{sp:1.1,pc:4,v:900,vk:'rbolt',d:'a bolt that goes straight through 4 foes'})],
 ['magic',['The Last Breath',99,71,830000],'#d0f0ff',{sp:.96,dm:1.3,rad:104,sl:1,v:460,vk:'rwyrm',d:'a breath of cold that bursts very wide and slows'}],
 ['ranged',['The Unbound',99,72,840000],'#d0d8f0',wQk(1.484,{pc:3,v:780,vk:'rgale',d:'very quick shots on the wind, through 3 foes'})]];
RBW.forEach(([s,w,c,a],f)=>{ITEMS[s].push(w);TIERC[s].push(c);const k=s+':'+(ITEMS[s].length-1);RBWX[k]=f;WATK[k]=a});
const rbW=(s,w)=>RBWX[s+':'+w]!=null,rbWF=(s,w)=>RBWX[s+':'+w],rbWid=f=>'w:'+Object.keys(RBWX).find(q=>RBWX[q]===f);
ARMS.push(
 {s:'melee',n:'Forgotten plate',req:99,cost:520000,dmg:.63,tk:.22,hpb:.27,mv:.08,rg:4,fb:.24,df:'ranged',dv:.61,d:'+24% melee damage',boss:'rb1',col:'#6e6a84',r0:99},
 {s:'ranged',n:'Forgotten hide',req:99,cost:520000,dmg:.63,tk:.14,hpb:.19,mv:.13,rg:4.5,fb:.24,df:'magic',dv:.61,d:'+24% ranged damage',boss:'rb2',col:'#5a6a5e',r0:99},
 {s:'magic',n:'Forgotten weave',req:99,cost:520000,dmg:.67,tk:.1,hpb:.16,mv:.13,rg:5,fb:.25,df:'melee',dv:.52,d:'+25% magic damage',boss:'rb3',col:'#a49ac0',r0:99});
PN.push(['Forgotten plate helm','Forgotten plate cuirass','Forgotten plate greaves'],['Forgotten hide hood','Forgotten hide vest','Forgotten hide leggings'],['Forgotten weave hood','Forgotten weave robe top','Forgotten weave robe bottom']);
/* which pieces a boss has: 0 helms, 1 bodies, 2 legs */
RBW.forEach((w,f)=>{const p=f<7?0:f<14?2:1;RBPC[f]=[0,1,2].map(s=>'a:'+(RBA0+s)+':'+p);BOSSDROP['rb'+(f+1)]=[rbWid(f),...RBPC[f]]});
