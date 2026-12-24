/* ===== crops, seeds and meals (it2, 2026-12-23: farms, "for better cooking") =====
   A crop: n its name, lv the Cooking level to pick or plant it, p what it sells for, sd what a packet of seed costs (÷ 3 in CRM), t minutes to grow in your own
   plot, c its colour. Items 'F:<crop>' and 'F:sd_<crop>'. Farms, picking and planting: skills/farming.js */
const CROP={potato:{n:'Potato',lv:1,p:3,sd:6,t:4,c:'#c8985a'},carrot:{n:'Carrot',lv:10,p:5,sd:10,t:6,c:'#f08a2a'},onion:{n:'Onion',lv:20,p:8,sd:16,t:8,c:'#d8a860'},cabbage:{n:'Cabbage',lv:30,p:12,sd:24,t:10,c:'#8ac850'},
 tomato:{n:'Tomato',lv:40,p:16,sd:32,t:12,c:'#e03a2a'},corn:{n:'Sweetcorn',lv:55,p:21,sd:42,t:15,c:'#f0d040'},pumpkin:{n:'Pumpkin',lv:70,p:28,sd:56,t:20,c:'#f08020'}};
const CROPK=Object.keys(CROP),cropOf=id=>{const a=String(id||'').split(':');return a[0]==='F'?CROP[a[1]]?a[1]:a[1]&&a[1].startsWith('sd_')&&CROP[a[1].slice(3)]?a[1].slice(3):'':''};
for(const k of CROPK){const c=CROP[k];CRM[k]={n:c.n,p:c.p,d:'From a farm: cook it into a meal on a fire'};CRM['sd_'+k]={n:c.n+' seeds',p:c.sd,d:'Plant them in your own plot at a farm (Cooking '+c.lv+'): 8 to pick after '+c.t+' minutes'}}
/* meals: several things cooked together on a fire, and better than any of them alone. need: what goes in, lv: Cooking level (never under what its meat or fish
   needs: farming.js), h: how much it heals. Added after all other food */
const MEALR=[
 {k:'bpot',n:'Baked potato',lv:1,h:5,xp:20,col:'#c8985a',need:[['F:potato',1]]},
 {k:'rstew',n:'Rabbit stew',lv:10,h:11,xp:130,col:'#a86a3a',need:[['h:rabbit:0',1],['F:carrot',1],['F:potato',1]]},
 {k:'chowd',n:'Trout chowder',lv:22,h:14,xp:240,col:'#f0e0b8',need:[['q:trout',1],['F:potato',1],['F:onion',1]]},
 {k:'vpie',n:'Venison pie',lv:32,h:16,xp:330,col:'#d8a050',pie:1,need:[['h:deer:0',1],['F:onion',1],['f:bread',1]]},
 {k:'bcab',n:'Boar and cabbage',lv:42,h:19,xp:420,col:'#8ab050',need:[['h:boar:0',1],['F:cabbage',1],['F:potato',1]]},
 {k:'sbake',n:'Salmon and tomato bake',lv:52,h:21,xp:510,col:'#e0603a',pie:1,need:[['q:salmon',1],['F:tomato',2],['F:onion',1]]},
 {k:'bhot',n:'Bear hotpot',lv:62,h:24,xp:600,col:'#7a4a2a',need:[['h:bear:0',1],['F:carrot',2],['F:cabbage',1]]},
 {k:'scorn',n:'Shark with sweetcorn',lv:72,h:26,xp:690,col:'#f0d060',need:[['q:shark',1],['F:corn',2],['F:tomato',1]]},
 {k:'feast',n:'Pumpkin feast',lv:85,h:30,xp:820,col:'#f08a20',pie:1,need:[['F:pumpkin',1],['h:lion:0',1],['F:corn',1],['F:carrot',1]]}];
const MEALO={};for(const r of MEALR){r.o='f:'+r.k;MEALO[r.o]=r;FOOD[r.k]={n:r.n,h:r.h,c:20,col:r.col,m:1}}
/* the farms: where they are (their top left corner), how big, and FRMN = how many you pick from a plot. Here so the ground can ask (treeOK) while it's being made */
const FRM=[{x:-840,y:1820,n:'The town farm'},{x:-3780,y:8660,n:'Fernford farm'}],FRMW=620,FRMH=380,FRMN=8; /* FRMN: how many you pick from a plot */
const frmIn=(x,y,m)=>{for(const f of FRM)if(x>f.x-m&&x<f.x+FRMW+m&&y>f.y-m&&y<f.y+FRMH+m)return true;return false};
