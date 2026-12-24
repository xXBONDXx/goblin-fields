/* ===== more kinds of weapon (it2, 2026-12-23: "rapiers, falchions, spears, crossbows, axes as weapons") =====
   Five kinds, each in the main metal tiers with the sword's (or bow's) level, max hit and price, so none is simply better: over time a kind does about
   what the sword of its metal does, but fights its own way (WATK). rg: how far a melee blow reaches, ca: how wide (the cosine of half its arc), ar: that
   arc for the drawing. xb: a crossbow, whose bolts go through a foe. Smithed at the anvil or made at the fletching bench; Smithy Brom sells the first three metals.
   Added last of all the weapon lists, so no saved weapon's number changes: a new one goes after these. Looks: wpn3 (3d/people.js), moves: WPK, icons: wtIcon */
const WTT=[['Iron',11,7,'iron','l:1'],['Mithril',2,30,'mithril','l:3'],['Rune',3,45,'rune','l:4'],['Obsidian',9,60,'rune','B:adamant'],['Dragon',8,70,'rune','F:dhide']]; /* the metal, its sword (which the level, max hit, price and colour come from), made at, the bar, what else */
const WKN=[
 {k:'rapier',n:'rapier',s:'melee',a:wQk(1,{rg:74,ca:.82,ar:.6,d:'quick thrusts at one foe in front of you'})},
 {k:'falchion',n:'falchion',s:'melee',a:wCr(1,.12,{rg:64,ca:0,ar:Math.PI/2,d:'wide cuts that catch everyone in front of you'})},
 {k:'spear',n:'spear',s:'melee',a:{dm:.95,rg:100,ca:.88,ar:.48,d:'a long thrust that reaches much further'}},
 {k:'waraxe',n:'battleaxe',s:'melee',a:wHv(1,{rg:66,d:'slow, heavy chops'})},
 {k:'xbow',n:'crossbow',s:'ranged',a:wHv(.94,{v:680,pc:1,xb:1,d:'slow, heavy bolts that go through one foe'})}];
const WTI={},WKO={}; /* WTI: 'rapier:0' (kind, metal) -> its item id; WKO: 'melee:40' -> its kind */
WKN.forEach(K=>WTT.forEach(([m,i,lv,b,x],t)=>{ const q=ITEMS.melee[i],p=[0,3000,18000,60000,150000][t]||300;ITEMS[K.s].push([m+' '+K.n,q[1],q[2],p]);TIERC[K.s].push(TIERC.melee[i]);
 const n=ITEMS[K.s].length-1,id='w:'+K.s+':'+n;WTI[K.k+':'+t]=id;WKO[K.s+':'+n]=K.k;WATK[K.s+':'+n]=K.a;
 if(K.s==='melee')SMR.push({id,lv,need:t<3?[['B:'+b,2],[x,2]]:[['B:'+b,3],[x,2]],g:3})}));
/* the Count's own rapier (Castle Draymoor): rare, 1 in 25 like his signet (RGWD in rgDrop, skills/mining.js) */
ITEMS.melee.push(["Vesper's rapier",75,26,160000,'bleed']);TIERC.melee.push('#c02038');
const VSR='w:melee:'+(ITEMS.melee.length-1),RGWD={vcount:VSR};WKO[VSR.slice(2)]='rapier';WATK[VSR.slice(2)]={sp:1.4,dm:.6,qk:1,q:.6/.7,rg:78,ca:.82,ar:.6,d:'very fast thrusts that make a foe bleed'};
WKO['ranged:6']=WKO['ranged:9']='xbow'; /* the Thunderhead and Dragonhunter crossbows look like what they are; their attacks stay their own (a worn-out ranged unique counts as the Dragonhunter: efW) */
const WTL=Object.fromEntries(Object.entries(WKO).filter(([k])=>k.startsWith('melee')).map(([k,v])=>[k.slice(6),v])); /* the melee looks, for WHL */
/* where to get one (whereItem, ui/title-and-overlays.js) */
function wtWhere(id){if(id===VSR)return 'A rare drop from Count Vesper Draymoor, in Castle Draymoor (the Mire)';const e=Object.entries(WTI).find(q=>q[1]===id);if(!e)return '';const [k,t]=e[0].split(':');return (+t<3?'Smithy Brom sells it, in town. Or make':'Make')+' it at '+(k==='xbow'?'the fletching bench (the workshop, east of the forge)':'the anvil (the forge, south of the quarry)')}
/* their icons, in drawIcon's space (the weapon up along -y after the turn) */
function wtIcon(k,c,ctx){const box=(x0,y0,x1,y1,q)=>iFill(ctx,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],q),dk=shade(c,-45),lt=shade(c,60);
 if(k==='rapier'){iFill(ctx,[[-1.6,4],[-1.1,-20],[0,-24],[1.1,-20],[1.6,4]],c);ctx.fillStyle=lt;ctx.fillRect(-.9,-18,.8,21);ctx.strokeStyle=IOL;ctx.lineWidth=3.6;ctx.beginPath();ctx.arc(0,8,7,Math.PI*1.05,Math.PI*1.95);ctx.moveTo(6.5,6);ctx.quadraticCurveTo(8,14,1,16);ctx.stroke();ctx.strokeStyle='#e8c040';ctx.lineWidth=1.9;ctx.stroke();box(-1.6,5,1.6,14,'#4a2a20');ctx.fillStyle='#e8c040';ctx.beginPath();ctx.arc(0,16.5,2.4,0,7);ctx.fill()}
 else if(k==='falchion'){iFill(ctx,[[-2.5,4],[-3,-10],[-2,-21],[4,-18],[7,-10],[3.5,4]],c);ctx.fillStyle=dk;iPath(ctx,[[1,4],[3,-19],[4,-18],[7,-10],[3.5,4]]);ctx.fill();ctx.fillStyle=lt;ctx.fillRect(-2.2,-15,1.2,17);box(-6,4,7,7,'#c8a040');box(-2,7,2,15,'#6b4423');ctx.fillStyle='#e8c040';ctx.beginPath();ctx.arc(0,16.5,2.8,0,7);ctx.fill()}
 else if(k==='spear'){box(-1.4,-11,1.4,20,'#7a5230');iFill(ctx,[[0,-25],[4.2,-15],[1.6,-9],[-1.6,-9],[-4.2,-15]],c);ctx.fillStyle=dk;iPath(ctx,[[0,-25],[4.2,-15],[1.6,-9],[0,-9]]);ctx.fill();box(-2.2,-9.5,2.2,-7,'#c8a040')}
 else if(k==='waraxe'){box(-1.5,-20,1.5,19,'#6b4423');for(const s of[-1,1]){iFill(ctx,[[s*1.5,-18],[s*7,-22],[s*11,-14],[s*7,-5],[s*1.5,-9]],s<0?c:shade(c,-25));ctx.strokeStyle=lt;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(s*7.4,-20.5);ctx.quadraticCurveTo(s*11.6,-14,s*7.4,-6.5);ctx.stroke()}box(-2.2,15,2.2,19,'#c8a040')}
 else{box(-2.2,-14,2.2,18,'#6b4423');ctx.lineCap='round';for(const [w,q] of[[6,IOL],[3.4,c]]){ctx.strokeStyle=q;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(-15,-5);ctx.quadraticCurveTo(-8,-15,0,-14);ctx.quadraticCurveTo(8,-15,15,-5);ctx.stroke()}ctx.lineCap='butt';ctx.strokeStyle='#eee';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-15,-5);ctx.lineTo(0,1);ctx.lineTo(15,-5);ctx.stroke();ctx.fillStyle='#c8c8d0';ctx.fillRect(-.7,-21,1.4,21);iFill(ctx,[[0,-25],[2.6,-19],[-2.6,-19]],'#d8dce4');box(-1,6,3.4,8,'#c8a040')}}
