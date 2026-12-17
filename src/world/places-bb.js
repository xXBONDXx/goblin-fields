/* ===== places BB added to it2's map (it2, 2026-12-17) =====
   WPLACE is made from it2's map picture by tools/worldmap (don't edit it by hand); these are added to it at load, before settlements.js
   lays the places out. [name, kind, country (its style), at (picture px), pier]. Ruins of the Forgotten: black basalt, spikes and red fire,
   with guards (FGRD) and dig sites (FGDIG) added in inns-and-teleport-stones.js */
const BBPL=[['Ashfall Ruins','ruins','forgotten',[110,272],null],['The Basalt Hall','ruins','forgotten',[430,358],null],
 ['Cinderspire Ruins','ruins','forgotten',[1035,568],null],['Blackthorn Ruins','ruins','forgotten',[1180,622],null]];
for(const p of BBPL)WPLACE.push(p);
/* the Icewind Wilderness's igloo camp (it2 3a, 2026-12-17): kind 'camp', style 'ice': igloos round a fire, drying racks of fish */
BBPL.push(['Snowhollow Camp','camp','ice',[640,200],null]);WPLACE.push(BBPL[BBPL.length-1]);
function iglooM(i){const F=[],r=k=>ART.hash(i,k,341),R=34+r(1)*8,sn='#eef4f8',bl='#c8dce8';
 F.push(...dome3(0,R,R*.82,sn,14,5)); /* the dome */
 for(let j=1;j<4;j++){const y=R*.82*Math.sin(j/4*Math.PI/2),rr=R*Math.cos(j/4*Math.PI/2)+.4;F.push(...lat3(0,y-.5,0,rr,rr,1,14,bl))} /* the courses of blocks */
 F.push(...grp3({z:R-4},box3(-11,0,0,11,16,18,sn),box3(-12,15,0,12,18,19,bl),box3(-7,0,18.2,7,12,18.6,'#2a3a48'))); /* the way in */
 return grp3({k:1},F)}
T3M.dryrack=()=>{const F=[],w='#6a4a30';for(const x of [-26,26])F.push(...box3(x-1.5,0,-1.5,x+1.5,34,1.5,w));F.push(...box3(-30,32,-1.2,30,34.4,1.2,w),...box3(-30,22,-1,30,23.6,1,w));
 for(let i=0;i<7;i++){const x=-22+i*7.3;F.push(...box3(x-1.6,(i%2?20:30)-12,-.8,x+1.6,i%2?20:30,.8,i%3?'#c8a07a':'#b88a6a'))}return F}; /* fish hung up to dry */
/* Emerald Reach (it2 4a, 2026-12-17): Emerald Watch, a friendly fort town, and the pirates' stronghold on the south-east coast (hostile:
   no safe ground, pad, carriage, inn or trader; its pirates and Captain Redtide are in HUNT, inns-and-teleport-stones.js) */
BBPL.push(['Emerald Watch','fort','humans',[1272,985],[1254,985]],['Redtide Stronghold','fort','pirate',[1340,998],[1345,996]]);WPLACE.push(...BBPL.slice(-2));
