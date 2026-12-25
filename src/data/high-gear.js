/* ===== ranged and magic gear for levels 74 to 90 (it2, 2026-12-25: "a": melee had new metals up to 90, ranged and magic stopped at 65) =====
   The four top metals of ores-bb.js each make a bow and a staff at the fletching bench and a drakeskin and a robe set at the sewing table, worn at the same
   levels as that metal's sword and plate and as strong (the last staff is a little weaker: no unique of its level may be weaker than it, it2's rule).
   After every other weapon and armour list, so no saved item's number changes: a new one goes after these.
   [bar, level, made at, damage, defence, full-set bonus, bow, its max hit, staff, its max hit, drakeskin, its colour, robes, their colour, logs] */
const HGR=[
 ['rgold',74,76,.43,.47,.27,'Runegold longbow',24,'Runegold staff',24,'Runegilt drakeskin','#a8842a','Runegilt robes','#d8b850','l:5'],
 ['thund',80,82,.44,.48,.28,'Thunderite crossbow',27,'Thunderite staff',27,'Thunderhide','#3e3e8a','Thunderweave robes','#5a5ac0','l:7'],
 ['robs',84,85,.45,.49,.29,'Riftglass longbow',30,'Riftglass staff',30,'Riftglass drakeskin','#3a2a50','Riftweave robes','#4a2a6a','l:7'],
 ['liqm',90,90,.46,.5,.3,'Quicksilver longbow',34,'Quicksilver staff',32,'Quicksilver drakeskin','#8a96a4','Quicksilver robes','#c0c8d4','l:7']];
const HGA0=ARMS.length,HGW={}; /* HGW: weapon id -> its row in HGR */
HGR.forEach(([b,lv,,dm,dv,fb,bn,bh,sn,sh,rn,rc,mn,mc],i)=>{const P9=Math.round(BARS[b].p*9),P30=Math.round(BARS[b].p*30);
 for(const [s,n,h] of [['ranged',bn,bh],['magic',sn,sh]]){ITEMS[s].push([n,lv,h,P9]);TIERC[s].push(BARS[b].c);const k=s+':'+(ITEMS[s].length-1);HGW['w:'+k]=i;if(/crossbow/.test(n))WKO[k]='xbow'}
 const pc=Math.round(fb*100),nm=(n,L)=>L.map(q=>n.replace(/ (drakeskin|robes)$/,'')+' '+q);
 ARMS.push({s:'ranged',n:rn,req:lv,r0:lv,cost:P30,dmg:dm,df:'magic',dv,fb,d:'+'+pc+'% ranged damage',col:rc,ore:b},
  {s:'magic',n:mn,req:lv,r0:lv,cost:P30,dmg:+(dm+.05).toFixed(2),df:'melee',dv:+(dv-.2).toFixed(2),fb,d:'+'+pc+'% magic damage',col:mc,ore:b});
 PN.push(nm(rn,['coif','body','chaps']),nm(mn,['hood','robe top','robe bottom']))});
/* the recipes (crrBuild, data/items.js) */
function hgRecipes(R){HGR.forEach(([b,,ml,,,,bn,,sn,,rn,,mn,,lg],i)=>{const id=s=>Object.keys(HGW).find(k=>k.startsWith('w:'+s)&&HGW[k]===i);
 R({id:id('ranged'),lv:ml,need:[['B:'+b,2],[lg,2],['F:string',2]],st:'fletch',gl:'Bows of the top metals',m:2});
 R({id:id('magic'),lv:ml,need:[['B:'+b,2],[lg,2],['K:dragonstone',1]],st:'fletch',gl:'Staffs of the top metals',m:2});
 [0,1,2].forEach(k=>{R({id:'a:'+(HGA0+i*2)+':'+k,lv:ml,need:[['B:'+b,1],['F:dhide',[1,3,2][k]],['F:string',[1,2,1][k]]],st:'sew',gl:rn,m:[1,2.5,1.8][k]});
  R({id:'a:'+(HGA0+i*2+1)+':'+k,lv:ml,need:[['B:'+b,1],['F:star',[1,3,2][k]]],st:'sew',gl:mn,m:[1,2.5,1.8][k]})})})}
/* where to get one (whereItem, ui/title-and-overlays.js) */
function hgWhere(id){const [t,a]=ip(id);return HGW[id]!=null?'Make it at the fletching bench (the workshop, east of the forge)':t==='a'&&+a>=HGA0&&+a<HGA0+HGR.length*2?'Make it at the sewing table (the workshop, east of the forge)':''}
