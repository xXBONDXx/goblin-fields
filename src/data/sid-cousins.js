/* ---- Shifty Sid's cousins (it2, 2026-12-22, item 11 of the #suggestions list: "more artifacts, not available in the starter town,
   have other versions of Shifty Sid in other towns"). Three dealers, three artifacts each, only in their own town (dl = which dealer;
   Sid's own shop leaves them out). Appended after every other artifact so no saved number moves.
   k 'sx' is new: s = a skill, v = extra XP in it (skB, on your own computer only); the rest are the usual kinds, read through the kit */
const SIDC={s1:{n:'Sly Silas',t:'Redmesa'},s2:{n:'Shady Sadie',t:'Northwatch Fort'},s3:{n:'Crooked Cormac',t:'Starfall Cove'}};
ARTS.push(
 {n:'Scarab of Plenty',cost:120000,d:'+30% coins from drops',k:'coin',v:.3,q:'Dug up honest. Mostly.',dl:'s1'},
 {n:'Sun-baked idol',cost:90000,d:'+28% max HP',k:'mhp',v:.28,q:'It was in the sun a long time. So was I.',dl:'s1'},
 {n:"Prospector's lodestone",cost:60000,d:'+10% Mining XP',k:'sx',s:'mine',v:.1,q:'Points at ore. Or north. One of those.',dl:'s1'},
 {n:'Frostbitten rune',cost:80000,d:'+14% damage, all styles',k:'dmg',v:.14,q:'Cold to the touch. Do not lick it.',dl:'s2'},
 {n:'Hearthstone',cost:70000,d:'+1.2 HP per second',k:'rg',v:1.2,q:'Warm as a fireside. Smells like one too.',dl:'s2'},
 {n:"Woodsman's token",cost:60000,d:'+10% Woodcutting XP',k:'sx',s:'wc',v:.1,q:'Belonged to a lumberjack. He has another.',dl:'s2'},
 {n:"Mermaid's comb",cost:60000,d:'+1 prayer per second',k:'pr',v:1,q:'She did not want it back. I asked.',dl:'s3'},
 {n:"Drowned captain's charm",cost:85000,d:'+20% dmg vs your slayer task',k:'slay',v:.2,q:'The captain is still looking for it.',dl:'s3'},
 {n:"Fisher's luck",cost:60000,d:'+10% Fishing XP',k:'sx',s:'fish',v:.1,q:'Every fish you catch is a little bigger. In the story.',dl:'s3'});
/* the extra XP from a worn 'sx' artifact */
const sxArt=k=>(G&&G.ae||[]).reduce((t,i)=>t+(ARTS[i]&&ARTS[i].k==='sx'&&ARTS[i].s===k?ARTS[i].v:0),0);
