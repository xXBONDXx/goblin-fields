/* ===== the Deepforge's uniques and grounds ===== (it2, 2026-12-15: docs/forgotten-realm-plan.md, part 1). Five floors, each boss with a weapon of
   its own and the whole set in that weapon's style (melee, ranged or magic), and the last one a cape. 1 in 20 per kill, like the spire's, and a
   little better than the spire's: where those make you quick, these are dwarven, so they take the hits (tk, hpb).
   Weapons (WATK): er a chance that a blow makes the ground erupt; tw strikes twice; sl slows; bu sets foes alight (like the fire gem);
   kb shoves foes back; pc goes through foes; rad how wide its shots burst; v the shot's speed; vk its look */
const DFWX={},DFER=78,DFA0=ARMS.length;
[['melee',['Slagbreaker maul',94,44,260000,'cleave'],'#ff8a2a',wHv(.9,{er:.38,d:'heavy, wide blows; more than one in three makes the ground erupt'})],
 ['ranged',['Bellowsbolt crossbow',95,45,270000],'#c8884a',wCr(1.2,.15,{sp:.85,pc:2,kb:26,v:680,vk:'hbolt',d:'heavy bolts that go through 2 foes and shove them back'})],
 ['melee',['Twinforge hammers',96,46,280000],'#ffd060',{sp:1.05,dm:.5,tw:1,sl:1,d:'strikes twice with every swing and slows what it hits'}],
 ['magic',['Crucible staff',97,46,290000],'#ff6a1a',wHv(.935,{rad:74,bu:1,v:300,vk:'glob',d:'globs of molten iron that burst wide and set foes alight'})],
 ['ranged',["Emberking's cannon",99,50,340000,'blast'],'#e83a1a',wHv(.9,{rad:72,bu:1,v:460,vk:'shell',d:'slow shells with a huge blast that set foes alight'})]].forEach(([s,w,c,a],f)=>{
 ITEMS[s].push(w);TIERC[s].push(c);const i=ITEMS[s].length-1;DFWX[s+':'+i]=f;WATK[s+':'+i]=a});
const dfW=(s,w)=>DFWX[s+':'+w]!=null,dfWF=(s,w)=>DFWX[s+':'+w];
ARMS.push(
 {s:'melee',n:'Slagplate',req:95,cost:260000,dmg:.48,tk:.2,hpb:.25,rg:2.5,fb:.18,df:'ranged',dv:.52,d:'+18% melee damage',boss:'dfb1',col:'#5a4e58',r0:95},
 {s:'ranged',n:'Emberhide',req:95,cost:260000,dmg:.48,tk:.1,hpb:.15,rg:3,fb:.18,df:'magic',dv:.52,d:'+18% ranged damage',boss:'dfb2',col:'#8a4426',r0:95},
 {s:'magic',n:'Runeforged',req:95,cost:260000,dmg:.52,tk:.08,hpb:.12,rg:3.5,fb:.19,df:'melee',dv:.42,d:'+19% magic damage',boss:'dfb4',col:'#4a4670',r0:95});
PN.push(['Slagplate helm','Slagplate cuirass','Slagplate greaves'],['Emberhide coif','Emberhide jerkin','Emberhide chaps'],['Runeforged cowl','Runeforged robe top','Runeforged robe bottom']);
BCAPE.push({n:"Emberking's mantle",boss:'dfb5',col:'#a82a14',dmg:.1,dv:.08,hpb:.1,mv:.04,rg:2,pr:6,sm:5});
{const w=f=>'w:'+Object.keys(DFWX).find(q=>DFWX[q]===f),a=(s,p)=>'a:'+(DFA0+s)+':'+p,cp='d:b:'+(BCAPE.length-1);
 for(let f=0;f<5;f++){const s=ST.indexOf(Object.keys(DFWX).find(q=>DFWX[q]===f).split(':')[0]);BOSSDROP['dfb'+(f+1)]=[w(f),a(s,0),a(s,1),a(s,2)]}BOSSDROP.dfb5.push(cp); /* it2 (2026-12-15): the whole set in the style of its weapon */
 BCROLL.dfb5=[cp,1/20]} /* the cape: its own 1 in 20 each kill, until you own it */
/* the grounds (zone 40, the Ashen Cliffs, in its own units): a fenced yard north of the camp with the forge's great gate at its head. The fence (but
   its gate) and the forge are solid; monsters keep out (inElfT) */
const DFG={x0:1200,x1:1680,y0:20,y1:400,gw:44,sx:1440,sy:120,hw:96,hd:62},DFDX=1440,DFDY=208;
const dfIn=(x,y,m)=>x>DFG.x0-m&&x<DFG.x1+m&&y>DFG.y0-m&&y<DFG.y1+m;
function dfBlk(x,y){const o=WO[40];if(!o)return false;const lx=x-o[0],ly=y-o[1];if(!dfIn(lx,ly,10))return false;
 if(lx>DFG.sx-DFG.hw&&lx<DFG.sx+DFG.hw&&ly<DFG.sy+DFG.hd)return true; /* the forge's front, and the rock behind it */
 const t=7;if((lx<DFG.x0+t&&lx>DFG.x0-t)||(lx>DFG.x1-t&&lx<DFG.x1+t))return true;if(ly<DFG.y0+t&&ly>DFG.y0-t)return true;
 if(ly>DFG.y1-t&&ly<DFG.y1+t&&(lx<DFG.sx-DFG.gw||lx>DFG.sx+DFG.gw))return true;return false}
