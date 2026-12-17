/* ===== the Sunken Hoard's treasures and grounds ===== (it2, 2026-12-17: "a dungeon with unique mechanics focused around getting gold ... so this place
   can be a gold farm"). Five floors, like the Deepforge; its bosses drop no gear but cursed treasures that sell for a fortune (they're uniques, so the
   wandering trader pays their full worth), and the last one Redtide's cursed doubloon (an artifact: more coins from drops). 1 in 20 per kill */
Object.assign(CRM,{
 hdt1:{n:'Barnacled goblet',p:60000,d:'Gold under the barnacles. Some of them are still alive'},
 hdt2:{n:'Pearl-crusted chalice',p:90000,d:'Every pearl a drowned sailor\'s tear, or so the story goes'},
 hdt3:{n:'Drowned crown',p:130000,d:'Heavy, wet and cold. Whoever wore it last went down with it'},
 hdt4:{n:'Kraken idol',p:180000,d:'Solid gold, eight arms, and it seems to be holding on to you'},
 hdt5:{n:'Chest of black doubloons',p:260000,d:'The heart of the hoard. You can hear the coins whisper'},
 hdt6:{n:'Sea-glass necklace',p:45000,d:'Green glass and gold wire, pretty and cursed in equal parts'}});
ARTS.push({n:"Redtide's cursed doubloon",cost:150000,d:'+35% coins from drops',k:'coin',v:.35,q:'',hd:1}); /* (hd: from the Hoard's last boss; never in Sid's shop) */
const HDART=ARTS.length-1;
Object.assign(BOSSDROP,{hdb1:['F:hdt1','F:hdt6'],hdb2:['F:hdt2','F:hdt6'],hdb3:['F:hdt3','F:hdt1'],hdb4:['F:hdt4','F:hdt2'],hdb5:['F:hdt5','F:hdt3','r:'+HDART]});
/* the grounds: a sea cave in the cliff by Redtide Stronghold, in plain world coordinates (they belong to zone 0, like the Vault's and the Throne's).
   Placed at load by world/hoard-grounds.js, once the stronghold stands (null till then): the rock over the cave is solid, the rest is a shingle beach */
let HDG=null,HDDX=0,HDDY=0;
const hdIn=(x,y,m)=>!!HDG&&x>HDG.x0-m&&x<HDG.x1+m&&y>HDG.y0-m&&y<HDG.y1+m;
function hdBlk(x,y){if(!hdIn(x,y,10))return false;return x>HDG.sx-HDG.hw&&x<HDG.sx+HDG.hw&&y<HDG.sy+HDG.hd&&y>HDG.y0-10}
