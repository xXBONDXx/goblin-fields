/* ===== the Sunspire Vault's uniques and grounds ===== (it2, 2026-12-15: docs/forgotten-realm-plan.md, part 2). Five floors, each boss with a weapon
   of its own and the whole set in that weapon's style, and a cape from the last one; 1 in 20 per kill, a little better than the Deepforge's.
   Weapons (WATK, besides the Deepforge's flags): ci a blow goes all the way round you; fan a bow shoots 3 in a fan; pc on a staff goes through foes */
const VTWX={},VTA0=ARMS.length;
[['melee',['Khopesh of Dawn',96,49,360000],'#ffd24a',wQk(1.127,{bu:1,d:'quick, burning cuts'})],
 ['ranged',['Prism bow',97,50,370000],'#9af0ff',{sp:1,dm:.62,fan:1,pc:1,v:640,vk:'prism',d:'splits into 3 rays of light that go through a foe'}],
 ['magic',['Sandweaver staff',97,50,380000],'#e8b860',{sp:.9,dm:1.12,rad:80,sl:1,v:330,vk:'sand',d:'whirls of sand that burst wide and slow foes'}],
 ['melee',['Scythe of Hours',98,52,400000,'cleave'],'#c8a0ff',wHv(.96,{ci:1,sl:1,d:'sweeps all the way round you and slows what it hits'})],
 ['magic',['Sceptre of the Last Sun',99,56,460000],'#ffb01a',wCr(1.12,.1,{sp:.85,pc:4,bu:1,v:560,vk:'sun',d:'a spear of sunlight that goes through 4 foes and burns them'})]].forEach(([s,w,c,a],f)=>{
 ITEMS[s].push(w);TIERC[s].push(c);const i=ITEMS[s].length-1;VTWX[s+':'+i]=f;WATK[s+':'+i]=a});
const vtW=(s,w)=>VTWX[s+':'+w]!=null,vtWF=(s,w)=>VTWX[s+':'+w];
ARMS.push(
 {s:'melee',n:'Sunplate',req:97,cost:340000,dmg:.54,tk:.18,hpb:.22,mv:.06,rg:3,fb:.2,df:'ranged',dv:.55,d:'+20% melee damage',boss:'svb1',col:'#c8962a',r0:97},
 {s:'ranged',n:'Scarabhide',req:97,cost:340000,dmg:.54,tk:.1,hpb:.15,mv:.1,rg:3.5,fb:.2,df:'magic',dv:.55,d:'+20% ranged damage',boss:'svb2',col:'#1e8a7a',r0:97},
 {s:'magic',n:'Sunweave',req:97,cost:340000,dmg:.58,tk:.08,hpb:.12,mv:.1,rg:4,fb:.21,df:'melee',dv:.46,d:'+21% magic damage',boss:'svb3',col:'#e8d8a8',r0:97});
PN.push(['Sunplate helm','Sunplate cuirass','Sunplate greaves'],['Scarabhide hood','Scarabhide vest','Scarabhide leggings'],['Sunweave headdress','Sunweave robe top','Sunweave robe bottom']);
BCAPE.push({n:'Mantle of the Last Sun',boss:'svb5',col:'#f0a820',dmg:.12,dv:.08,hpb:.1,mv:.06,rg:2.5,pr:8,sm:6});
{const w=f=>'w:'+Object.keys(VTWX).find(q=>VTWX[q]===f),a=(s,p)=>'a:'+(VTA0+s)+':'+p,cp='d:b:'+(BCAPE.length-1);
 for(let f=0;f<5;f++){const s=ST.indexOf(Object.keys(VTWX).find(q=>VTWX[q]===f).split(':')[0]);BOSSDROP['svb'+(f+1)]=[w(f),a(s,0),a(s,1),a(s,2)]}BOSSDROP.svb5.push(cp); /* it2 (2026-12-15): the whole set in the style of its weapon */
 BCROLL.svb5=[cp,1/20]}
/* the grounds: open country just south of the Sunspire Ruins, so plain world coordinates (zone 0). A low sandstone wall with obelisks, and a
   stepped gate house over the stairs down. The wall (but its gap in the south) and the gate house are solid */
const VTG={x0:42040,x1:42520,y0:-15230,y1:-14850,gw:46,sx:42280,sy:-15130,hw:92,hd:60},VTDX=42280,VTDY=-15044;
const vtIn=(x,y,m)=>x>VTG.x0-m&&x<VTG.x1+m&&y>VTG.y0-m&&y<VTG.y1+m;
function vtBlk(x,y){if(!vtIn(x,y,10))return false;if(x>VTG.sx-VTG.hw&&x<VTG.sx+VTG.hw&&y<VTG.sy+VTG.hd)return true;
 const t=8;if((x<VTG.x0+t&&x>VTG.x0-t)||(x>VTG.x1-t&&x<VTG.x1+t))return true;if(y<VTG.y0+t&&y>VTG.y0-t)return true;
 return y>VTG.y1-t&&y<VTG.y1+t&&(x<VTG.sx-VTG.gw||x>VTG.sx+VTG.gw)}
