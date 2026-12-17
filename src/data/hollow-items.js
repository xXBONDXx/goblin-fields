/* ===== the Hollow Throne's uniques, the Riftstone and the grounds ===== (it2, 2026-12-15: docs/forgotten-realm-plan.md, part 3). Five floors, each
   boss with a weapon of its own and the whole set in that weapon's style, and a cape from the Hollow King; 1 in 20 per kill, the best gear of the three dungeons.
   Weapon flag (WATK, besides the others): ec an echo: a paler shot follows each shot, for ECHD of the damage (a melee weapon uses tw: it strikes twice) */
const HTWX={},HTA0=ARMS.length,ECHD=.4;
[['melee',['Nobody\'s greatsword',98,56,480000,'cleave'],'#b8b4c8',wHv(1.066,{d:'huge, slow sweeps'})],
 ['magic',['Nameless hymnal',98,56,490000],'#b48aff',{sp:.9,dm:.82,rad:70,ec:1,hg:1,v:380,vk:'hymn',d:'a wide burst of song, and its echo'}],
 ['melee',['Mirrorblade',99,57,510000],'#d8e8ff',wCr(.53,.1,{sp:1.1,tw:1,d:'your reflection strikes with you: two hits'})],
 ['ranged',['The Long Wait',99,57,520000],'#8a7ac8',{sp:.95,dm:.72,pc:2,ec:1,hg:1,v:640,vk:'shade',d:'bolts that go through 2 foes, each with an echo'}],
 ['magic',['Sceptre of the Hollow King',99,62,600000],'#e0b0ff',wCr(.84,.1,{sp:.9,pc:3,ec:1,sl:1,v:540,vk:'hollow',d:'a spear of shadow that goes through 3 foes and slows them, and its echo'})]].forEach(([s,w,c,a],f)=>{
 ITEMS[s].push(w);TIERC[s].push(c);const i=ITEMS[s].length-1;HTWX[s+':'+i]=f;WATK[s+':'+i]=a});
const htW=(s,w)=>HTWX[s+':'+w]!=null,htWF=(s,w)=>HTWX[s+':'+w];
ARMS.push(
 {s:'melee',n:'Hollowplate',req:99,cost:420000,dmg:.59,tk:.2,hpb:.25,mv:.07,rg:3.5,fb:.22,df:'ranged',dv:.58,d:'+22% melee damage',boss:'htb1',col:'#5a5668',r0:99},
 {s:'ranged',n:'Duskhide',req:99,cost:420000,dmg:.59,tk:.12,hpb:.17,mv:.12,rg:4,fb:.22,df:'magic',dv:.58,d:'+22% ranged damage',boss:'htb4',col:'#4a3e6a',r0:99},
 {s:'magic',n:'Shroudweave',req:99,cost:420000,dmg:.63,tk:.09,hpb:.14,mv:.12,rg:4.5,fb:.23,df:'melee',dv:.49,d:'+23% magic damage',boss:'htb2',col:'#8a84a8',r0:99});
PN.push(['Hollowplate helm','Hollowplate cuirass','Hollowplate greaves'],['Duskhide hood','Duskhide vest','Duskhide leggings'],['Shroudweave hood','Shroudweave robe top','Shroudweave robe bottom']);
BCAPE.push({n:'Mantle of the Hollow King',boss:'htb5',col:'#6a3ac8',dmg:.14,dv:.1,hpb:.12,mv:.07,rg:3,pr:10,sm:7});
{const w=f=>'w:'+Object.keys(HTWX).find(q=>HTWX[q]===f),a=(s,p)=>'a:'+(HTA0+s)+':'+p,cp='d:b:'+(BCAPE.length-1);
 for(let f=0;f<5;f++){const s=ST.indexOf(Object.keys(HTWX).find(q=>HTWX[q]===f).split(':')[0]);BOSSDROP['htb'+(f+1)]=[w(f),a(s,0),a(s,1),a(s,2)]}BOSSDROP.htb5.push(cp); /* it2 (2026-12-15): the whole set in the style of its weapon */
 BCROLL.htb5=[cp,1/20]}
/* the Riftstone (it2: "a gem 1/10 that you can only get once unless you lose it"): from the Hollow King, for the broken portal by the Ember Volcano
   (part 4). Not while you have one anywhere, nor once your portal is repaired (G.rift) */
CRM.rift={n:'Riftstone',p:0,d:'A cold, humming gem. Part of something far bigger'};
const RIFTN=10,riftHas=()=>G.rift>0||[G.inv,G.stor,G.claim,G.lbx,G.sk,G.ward].some(L=>JSON.stringify(L||0).includes('F:rift'));
function riftRoll(q,e,m){if(rnd()>=m*kdv(q,'drop')/RIFTN||!mine(q)||riftHas())return; /* only this computer's save knows who has one: the roll itself is everyone's */
 FX.push({x:e.x,y:e.y,r:170,t:.5,col:'#a060ff'});burst(e.x,e.y,90,['#a060ff','#e0c0ff','#40204a'],260,1.4,80);runDrops.push('F:rift');splat(e.x,e.y-92,'THE RIFTSTONE!','#c890ff');lootAdd('F:rift',cl(e.x,ab(0)+20,ab(1)-20),e.y+26);rareLog('The Hollow King dropped the Riftstone!','F:rift');save()}
function riftIcon(){ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3('#9040ff'),-20,-22,40,40);ctx.globalCompositeOperation='source-over';
 const P_=(c,L)=>{ctx.fillStyle=c;ctx.beginPath();L.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()};
 P_('#120818',[[0,-17],[11,-5],[8,11],[-2,16],[-11,8],[-9,-8]]);P_('#6a2ac8',[[0,-15],[9,-4],[6,10],[-2,14],[-9,7],[-7,-7]]);P_('#a868ff',[[0,-15],[2,-2],[-9,7],[-7,-7]]);P_('#e0c8ff',[[0,-15],[2,-2],[-4,-1],[-7,-7]]);P_('#3a1478',[[2,-2],[6,10],[-2,14]])}
/* the grounds: open country south of Emberwatch Fort, so plain world coordinates (zone 0). Basalt walls and a broken hall over the stairs down */
const HTG={x0:27216,x1:27696,y0:11780,y1:12160,gw:46,sx:27456,sy:11880,hw:92,hd:60},HTDX=27456,HTDY=11966;
const htIn=(x,y,m)=>x>HTG.x0-m&&x<HTG.x1+m&&y>HTG.y0-m&&y<HTG.y1+m;
function htBlk(x,y){if(!htIn(x,y,10))return false;if(x>HTG.sx-HTG.hw&&x<HTG.sx+HTG.hw&&y<HTG.sy+HTG.hd)return true;
 const t=8;if((x<HTG.x0+t&&x>HTG.x0-t)||(x>HTG.x1-t&&x<HTG.x1+t))return true;if(y<HTG.y0+t&&y>HTG.y0-t)return true;
 return y>HTG.y1-t&&y<HTG.y1+t&&(x<HTG.sx-HTG.gw||x>HTG.sx+HTG.gw)}
