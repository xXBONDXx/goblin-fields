/* ===== places BB added to it2's map (it2, 2026-12-17) =====
   WPLACE is made from it2's map picture by tools/worldmap (don't edit it by hand); these are added to it at load, before settlements.js
   lays the places out. [name, kind, country (its style), at (picture px), pier]. Ruins of the Forgotten: black basalt, spikes and red fire,
   with guards (FGRD) and dig sites (FGDIG) added in inns-and-teleport-stones.js */
const BBPL=[['Ashfall Ruins','ruins','forgotten',[110,272],null],['The Basalt Hall','ruins','forgotten',[430,358],null],
 ['Cinderspire Ruins','ruins','forgotten',[1035,568],null],['Blackthorn Ruins','ruins','forgotten',[1180,622],null]];
for(const p of BBPL)WPLACE.push(p);
