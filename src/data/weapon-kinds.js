/* ===== more kinds of weapon (it2, 2026-12-23: "rapiers, falchions, spears, crossbows, axes as weapons") =====
   Five kinds, each in the main metal tiers with the sword's (or bow's) level, max hit and price, so none is simply better: over time a kind does about
   what the sword of its metal does, but fights its own way (WATK). rg: how far a melee blow reaches, ca: how wide (the cosine of half its arc), ar: that
   arc for the drawing. xb: a crossbow, whose bolts go through a foe. Smithed at the anvil or made at the fletching bench; Smithy Brom sells the first three metals.
   Added last of all the weapon lists, so no saved weapon's number changes: a new one goes after these. Looks: wpn3 (3d/people.js), moves: WPK, icons: wtIcon */
const WTT=[['Iron',11,7,'iron','l:1'],['Mithril',2,30,'mithril','l:3'],['Skysteel',3,45,'rune','l:4'],['Obsidian',9,60,'rune','B:adamant'],['Wyrmforged',8,70,'rune','F:dhide']]; /* the metal, its sword (which the level, max hit, price and colour come from), made at, the bar, what else */
const WKN=[
 {k:'rapier',n:'rapier',s:'melee',a:wQk(1,{rg:74,ca:.82,ar:.6,d:'quick thrusts at one foe in front of you'})},
 {k:'falchion',n:'falchion',s:'melee',a:wCr(1,.12,{rg:64,ca:0,ar:Math.PI/2,d:'wide cuts that catch everyone in front of you'})},
 {k:'spear',n:'spear',s:'melee',a:{dm:.95,rg:100,ca:.88,ar:.48,d:'a long thrust that reaches much further'}},
 {k:'waraxe',n:'battleaxe',s:'melee',a:wHv(1,{rg:66,d:'slow, heavy chops'})},
 {k:'xbow',n:'crossbow',s:'ranged',a:wHv(.94,{v:680,pc:1,xb:1,d:'slow, heavy bolts that go through one foe'})}];
const WTI={},WKO={}; /* WTI: 'rapier:0' (kind, metal) -> its item id; WKO: 'melee:40' -> its kind */
const wkAdd=K=>WTT.forEach(([m,i,lv,b,x],t)=>{ const q=ITEMS.melee[i],p=[0,3000,18000,60000,150000][t]||300;ITEMS[K.s].push([m+' '+K.n,q[1],q[2],p]);TIERC[K.s].push(TIERC.melee[i]);
 const n=ITEMS[K.s].length-1,id='w:'+K.s+':'+n;WTI[K.k+':'+t]=id;WKO[K.s+':'+n]=K.k;WATK[K.s+':'+n]=K.a;
 if(K.s==='melee'||K.k==='knife')SMR.push({id,lv,need:t<3?[['B:'+b,2],[x,2]]:[['B:'+b,3],[x,2]],g:3})});WKN.forEach(wkAdd);
/* the Count's own rapier (Castle Draymoor): rare, 1 in 25 like his signet (RGWD in rgDrop, skills/mining.js) */
ITEMS.melee.push(["Vesper's rapier",75,26,160000,'bleed']);TIERC.melee.push('#c02038');
const VSR='w:melee:'+(ITEMS.melee.length-1),RGWD={vcount:VSR};WKO[VSR.slice(2)]='rapier';WATK[VSR.slice(2)]={sp:1.4,dm:.6,qk:1,q:.6/.7,rg:78,ca:.82,ar:.6,d:'very fast thrusts that make a foe bleed'};
WKO['ranged:6']=WKO['ranged:9']='xbow'; /* the Thunderhead and Wyrmhunter crossbows look like what they are; their attacks stay their own (a worn-out ranged unique counts as the Wyrmhunter: efW) */
/* ---- eight more kinds, for bows and magic, and a unique of each (it2, 2026-12-23: "all 1-8", "this can all extend to uniques aswell") ----
   After everything above, so no number moves. Their own fields in WATK, used by both fights (fire, fireA): lf how long a shot flies, fan / fs how many shots at once and the
   angle between them, far (longbows) the further it has flown the harder it hits (farK), jp how many more foes it jumps to (gemBounce), swp / ca a staff that
   sweeps (mSweep) instead of shooting: its reach, and the cosine of half its arc (ar: that arc, for the drawing) */
const WKM=[
 {k:'wand',n:'wand',s:'magic',a:wQk(1.08,{rad:10,v:480,lf:.8,vk:'kwand',d:'quick little bolts at one foe'})},
 {k:'tome',n:'tome',s:'magic',a:{dm:.42,fan:3,fs:.2,rad:26,v:330,lf:.75,vk:'ktome',d:'3 bolts in a fan: best up close or on a group'}},
 {k:'globe',n:'orb',s:'magic',a:wHv(.92,{rad:78,v:240,lf:1.9,vk:'korb',d:'a slow, heavy ball of magic that bursts wide'})},
 {k:'scystaff',n:'scythe staff',s:'magic',a:{dm:1.02,swp:104,ca:.2,ar:1.37,d:'a sweep of magic that hits everyone close in front of you'}},
 {k:'sceptre',n:'sceptre',s:'magic',a:{dm:.88,hg:1,jp:1,rad:22,v:400,lf:1.2,vk:'kscep',d:'bolts that curve towards foes and jump to a second one'}},
 {k:'lbow',n:'longbow',s:'ranged',a:wHv(1.02,{far:1,v:640,lf:1.05,d:'arrows that fly further, and hit harder the further they have flown'})},
 {k:'sbow',n:'shortbow',s:'ranged',a:wQk(1.1,{v:560,lf:.5,d:'very quick arrows with a short range'})},
 {k:'knife',n:'throwing knives',s:'ranged',a:{sp:1.1,dm:.4,fan:3,fs:.16,v:560,lf:.42,vk:'kknife',d:'3 knives at once, thrown a short way'}}];
WKM.forEach(wkAdd);WKN.push(...WKM);
/* each unique: its kind, item, colour, attack, the boss that drops it (1 in 25, RGWD) and where that is */
const WUQ=[
 ['wand',['Moonwhisper',50,21,60000,'drain'],'#c8d8ff',wQk(.95,{rad:10,v:500,lf:.8,vk:'moon',d:'quick slivers of moonlight'}),'mboss','the Moonshadow Wraith, by Moonshadow Lake'],
 ['tome',["The Hag's Grimoire",55,22,70000,'poison'],'#8ae050',{dm:.36,fan:3,fs:.2,rad:26,v:340,lf:.78,vk:'kpois',d:'3 hexes in a fan'},'mhag','the Bog Hag, in the Mire'],
 ['globe',['Eye of the Pharaoh',70,25,120000],'#ffc040',wHv(.9,{rad:94,bu:1,v:250,lf:1.9,vk:'keye',d:'a small sun that bursts very wide and sets foes alight'}),'dboss','the Sand Pharaoh, in the Blazing Desert'],
 ['scystaff',['Gravewing Scythe',80,29,190000],'#a8b0d0',{dm:.95,swp:116,ca:-1.01,ar:Math.PI,ci:1,sl:1,d:'a sweep all the way round you that slows everyone it hits'},'aboss','the Gargoyle Lord, in the Ashen lands'],
 ['sceptre',["The Storm Lord's Sceptre",90,32,250000],'#8ab8ff',{dm:.95,hg:1,jp:3,rad:22,v:480,lf:1.2,vk:'bolt',d:'lightning that curves towards foes and jumps to 3 more'},'stboss','the Storm Lord, in the storm lands'],
 ['lbow',["The Warden's Longbow",65,24,100000],'#e8c860',wHv(.98,{far:1,cr:.1,pc:1,v:700,lf:1.05,vk:'thorn',d:'arrows that hit harder the further they have flown, and go through a foe'}),'gboss','the Elven Warden, in the Elven Grove'],
 ['sbow',["Varro's Shortbow",25,12,16000],'#a83a2a',wQk(.62,{fan:2,fs:.07,v:580,lf:.52,d:'very quick pairs of arrows with a short range'}),'wboss','Varro the Brigand, in the farmlands'],
 ['knife',["Blackbrine's Knives",80,29,190000,'bleed'],'#d0d8e0',{sp:1.1,dm:.21,fan:5,fs:.13,v:600,lf:.45,vk:'kknife',d:'5 knives at once, thrown a short way'},'sboss','Captain Blackbrine, on Seafarer Isle']];
const WUI={}; /* a unique's id -> where it drops */
WUQ.forEach(([k,it,c,a,b,wh])=>{const s=WKM.find(K=>K.k===k).s;ITEMS[s].push(it);TIERC[s].push(c);const n=s+':'+(ITEMS[s].length-1);WKO[n]=k;WATK[n]=a;RGWD[b]='w:'+n;WUI['w:'+n]=wh});
/* a longbow's arrow: from 70% as it leaves the bow to 135% at the end of its flight (fr: the flight it started with) */
const farK=b=>b.fr>0?.7+.65*Math.max(0,Math.min(1,1-b.life/b.fr)):1;
/* the ways a spell goes: one, or a fan */
const mFan=(wa,vx,vy)=>{const n=wa.fan||1,L=[];for(let i=0;i<n;i++){const o=(i-(n-1)/2)*(wa.fs||.22),c=dcos(o),s=dsin(o);L.push(n>1?[vx*c-vy*s,vx*s+vy*c]:[vx,vy])}return L};
/* a scythe staff's sweep. L: who could be hit, r: how big they are, hit: the fight's own; what it returns is how many it caught */
function mSweep(p,ux,uy,m,L,r,hit){const wa=WA(p,'magic'),two=kG(p,'magic',16),mm=Math.max(1,Math.round(m*(wa.dm||1)*(two?GSPLD:1)));let n=0;
 for(const e of L.slice()){const dx=e.x-p.x,dy=e.y-p.y,d=Math.sqrt(dx*dx+dy*dy);if(d<wa.swp+r(e)&&(d===0||(dx*ux+dy*uy)/d>wa.ca)){hit(e,SR(0,mm));if(two)hit(e,SR(0,mm));n++}}
 if(n&&!p.ghost&&p.kit.w.magic==='drain')p.hp=Math.min(p.max,p.hp+Math.min(3,n));return n}
/* its sparks (show only) */
function swShow(p,ux,uy){const wa=WA(p,'magic'),c=TIERC.magic[p.kit.eq.magic]||'#8ab0ff',a0=Math.atan2(uy,ux),n=wa.ci?12:7;for(let i=0;i<n;i++){const a=a0+(i/(n-1)*2-1)*wa.ar;burst(p.x+Math.cos(a)*wa.swp*.8,p.y+Math.sin(a)*wa.swp*.8,2,[shade(c,30),'#ffffff'],50,.35)}}
const WTL=Object.fromEntries(Object.entries(WKO).filter(([k])=>k.startsWith('melee')).map(([k,v])=>[k.slice(6),v])); /* the melee looks, for WHL */
/* where to get one (whereItem, ui/title-and-overlays.js) */
function wtWhere(id){if(id===VSR)return 'A rare drop from Count Vesper Draymoor, in Castle Draymoor (the Mire)';if(WUI[id])return 'A rare drop from '+WUI[id];const e=Object.entries(WTI).find(q=>q[1]===id);if(!e)return '';const [k,t]=e[0].split(':');return (+t<3?'Smithy Brom sells it, in town. Or make':'Make')+' it at '+(k!=='knife'&&WKN.find(K=>K.k===k).s!=='melee'?'the fletching bench (the workshop, east of the forge)':'the anvil (the forge, south of the quarry)')}
const iOrb=(ctx,x,y,r,c)=>{ctx.fillStyle=IOL;ctx.beginPath();ctx.arc(x,y,r+1.3,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle=shade(c,45);ctx.beginPath();ctx.arc(x-r*.15,y-r*.2,r*.62,0,7);ctx.fill();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(x-r*.35,y-r*.4,r*.26,0,7);ctx.fill()};
/* their icons, in drawIcon's space (the weapon up along -y after the turn) */
function wtIcon(k,c,ctx){const box=(x0,y0,x1,y1,q)=>iFill(ctx,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],q),dk=shade(c,-45),lt=shade(c,60);
 if(k==='fsword'){iFill(ctx,[[-2.6,5],[-3.4,-8],[-2.2,-17],[0,-25],[2.2,-17],[3.4,-8],[2.6,5]],'#16131a');ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-2.6,5);ctx.lineTo(-3.4,-8);ctx.lineTo(-2.2,-17);ctx.lineTo(0,-25);ctx.lineTo(2.2,-17);ctx.lineTo(3.4,-8);ctx.lineTo(2.6,5);ctx.stroke();ctx.fillStyle='#ff8a60';for(const y of[-15,-9,-3])ctx.fillRect(-.9,y,1.8,3);for(const s of[-1,1])iFill(ctx,[[0,4],[s*8,2],[s*10,-4],[s*6,6],[0,8]],'#3a3742');iOrb(ctx,0,6,2.6,c);box(-1.5,8,1.5,16,'#5a1414');iOrb(ctx,0,17.5,2.2,c)}
 else if(k==='fxbow'){box(-2.4,-15,2.4,18,'#16131a');ctx.fillStyle=c;ctx.fillRect(-.7,-10,1.4,24);for(const [w,q] of[[6.4,IOL],[4,'#2c2832'],[1.3,c]]){ctx.strokeStyle=q;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(-17,-3);ctx.quadraticCurveTo(-11,-15,0,-15);ctx.quadraticCurveTo(11,-15,17,-3);ctx.stroke()}ctx.strokeStyle='#ffd0b0';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(-17,-3);ctx.lineTo(0,3);ctx.lineTo(17,-3);ctx.stroke();for(const s of[-1,1])iFill(ctx,[[s*15,-4],[s*21,-9],[s*18.5,0]],c);iFill(ctx,[[-2,-16],[0,-25],[2,-16]],'#ff8a60')}
 else if(k==='rapier'){iFill(ctx,[[-1.6,4],[-1.1,-20],[0,-24],[1.1,-20],[1.6,4]],c);ctx.fillStyle=lt;ctx.fillRect(-.9,-18,.8,21);ctx.strokeStyle=IOL;ctx.lineWidth=3.6;ctx.beginPath();ctx.arc(0,8,7,Math.PI*1.05,Math.PI*1.95);ctx.moveTo(6.5,6);ctx.quadraticCurveTo(8,14,1,16);ctx.stroke();ctx.strokeStyle='#e8c040';ctx.lineWidth=1.9;ctx.stroke();box(-1.6,5,1.6,14,'#4a2a20');ctx.fillStyle='#e8c040';ctx.beginPath();ctx.arc(0,16.5,2.4,0,7);ctx.fill()}
 else if(k==='falchion'){iFill(ctx,[[-2.5,4],[-3,-10],[-2,-21],[4,-18],[7,-10],[3.5,4]],c);ctx.fillStyle=dk;iPath(ctx,[[1,4],[3,-19],[4,-18],[7,-10],[3.5,4]]);ctx.fill();ctx.fillStyle=lt;ctx.fillRect(-2.2,-15,1.2,17);box(-6,4,7,7,'#c8a040');box(-2,7,2,15,'#6b4423');ctx.fillStyle='#e8c040';ctx.beginPath();ctx.arc(0,16.5,2.8,0,7);ctx.fill()}
 else if(k==='spear'){box(-1.4,-11,1.4,20,'#7a5230');iFill(ctx,[[0,-25],[4.2,-15],[1.6,-9],[-1.6,-9],[-4.2,-15]],c);ctx.fillStyle=dk;iPath(ctx,[[0,-25],[4.2,-15],[1.6,-9],[0,-9]]);ctx.fill();box(-2.2,-9.5,2.2,-7,'#c8a040')}
 else if(k==='waraxe'){box(-1.5,-20,1.5,19,'#6b4423');for(const s of[-1,1]){iFill(ctx,[[s*1.5,-18],[s*7,-22],[s*11,-14],[s*7,-5],[s*1.5,-9]],s<0?c:shade(c,-25));ctx.strokeStyle=lt;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(s*7.4,-20.5);ctx.quadraticCurveTo(s*11.6,-14,s*7.4,-6.5);ctx.stroke()}box(-2.2,15,2.2,19,'#c8a040')}
 else if(k==='wand'){box(-1.5,-8,1.5,17,'#5a3a1a');box(-2.4,-10,2.4,-7,'#e8c040');box(-2.1,9,2.1,11,'#e8c040');iOrb(ctx,0,-15,5.2,c)}
 else if(k==='tome'){ctx.rotate(-Math.PI/4);iFill(ctx,[[-15,-15],[13,-15],[13,16],[-15,16]],dk);iFill(ctx,[[-11,-12],[15,-12],[15,18],[-11,18]],'#f0e6cc');iFill(ctx,[[-15,-17],[11,-17],[11,14],[-15,14]],c);box(-15,-17,-11,14,dk);ctx.fillStyle='#e8c040';for(const [x,y] of[[7,-17],[7,10]])ctx.fillRect(x,y,4,4);ctx.strokeStyle='#ffe890';ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(0,-1.5,6.5,0,7);ctx.moveTo(0,-8);ctx.lineTo(5.6,2);ctx.lineTo(-5.6,2);ctx.closePath();ctx.stroke()}
 else if(k==='globe'){ctx.rotate(-Math.PI/4);iFill(ctx,[[-7,10],[7,10],[10,18],[-10,18]],'#c8a040');iOrb(ctx,0,-4,14,c);ctx.strokeStyle='#e8c040';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-8,11);ctx.quadraticCurveTo(-17,2,-13,-9);ctx.moveTo(8,11);ctx.quadraticCurveTo(17,2,13,-9);ctx.stroke()}
 else if(k==='scystaff'){box(-1.5,-19,1.5,21,'#5a3a1a');iFill(ctx,[[-2,-21],[8,-23],[16,-17],[20,-7],[13,-13],[6,-15],[-2,-14]],c);ctx.strokeStyle=lt;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(0,-14.6);ctx.quadraticCurveTo(12,-15,19,-8);ctx.stroke();iOrb(ctx,0,-18,3.6,c)}
 else if(k==='sceptre'){box(-1.7,-8,1.7,18,'#e0b840');box(-2.8,14,2.8,18,'#c89a30');box(-3,-2,3,.5,'#c89a30');for(const s of[-1,1])iFill(ctx,[[s*1.5,-7],[s*8,-13],[s*6.5,-23],[s*4.5,-14],[s*1.5,-10]],'#e8c040');iOrb(ctx,0,-15,5,c)}
 else if(k==='lbow'||k==='sbow'){const h=k==='lbow'?26:17,b=k==='lbow'?11:13;ctx.lineCap='round';ctx.strokeStyle='#eee';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(5,-h);ctx.lineTo(5,h);ctx.stroke();for(const [w,q] of[[6.4,IOL],[3.8,c]]){ctx.strokeStyle=q;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(5,-h);ctx.quadraticCurveTo(-b,-h*.5,-b*.45,0);ctx.quadraticCurveTo(-b,h*.5,5,h);ctx.stroke()}ctx.lineCap='butt';box(-b*.45-2.6,-4,-b*.45+2.6,4,'#5a3a20');if(k==='sbow'){box(-13,-.7,12,.7,'#c8a070');iFill(ctx,[[-19,0],[-12,-3],[-12,3]],'#d8dce4')}}
 else if(k==='knife'){for(const a of[-.5,.5,0]){ctx.save();ctx.translate(0,15);ctx.rotate(a);iFill(ctx,[[-3,-14],[0,-34],[3,-14]],c);ctx.fillStyle=lt;ctx.fillRect(-1.6,-24,1.2,10);box(-3.6,-14.5,3.6,-12.5,'#c8a040');box(-1.6,-12.5,1.6,-3,'#4a2a20');ctx.restore()}}
 else{box(-2.2,-14,2.2,18,'#6b4423');ctx.lineCap='round';for(const [w,q] of[[6,IOL],[3.4,c]]){ctx.strokeStyle=q;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(-15,-5);ctx.quadraticCurveTo(-8,-15,0,-14);ctx.quadraticCurveTo(8,-15,15,-5);ctx.stroke()}ctx.lineCap='butt';ctx.strokeStyle='#eee';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-15,-5);ctx.lineTo(0,1);ctx.lineTo(15,-5);ctx.stroke();ctx.fillStyle='#c8c8d0';ctx.fillRect(-.7,-21,1.4,21);iFill(ctx,[[0,-25],[2.6,-19],[-2.6,-19]],'#d8dce4');box(-1,6,3.4,8,'#c8a040')}}
