/* ================= prayer ================= */
const PRAY=[
 {id:'prot',n:'Protect',lv:1,dr:2.2,d:'Take 50% less damage'},
 {id:'swift',n:'Swift Feet',lv:5,dr:1.2,d:'+25% movement speed'},
 {id:'heal',n:'Rapid Heal',lv:10,dr:1.6,d:'Regenerate 1.5 HP a second'},
 {id:'focus',n:'Battle Focus',lv:20,dr:2,d:'+20% damage, all styles'},
 {id:'fury',n:'Fury Surge',lv:25,dr:2.4,d:'Special attack refills 2x as fast'}, /* it2, 2026-12-06 */
 {id:'iron',n:'Iron Skin',lv:30,dr:3.2,d:'Take 70% less damage'},
 {id:'wrath',n:'Wrath',lv:40,dr:3.4,d:'+30% dmg, +20% attack speed'}
];
const PDXP=1; /* Prayer XP per prayer point used (a prayer on, or summoning), it2 2026-12-06 */
const BONEXP=[8,16,30,48,70,96,126,160,200,250],BIGXP=[40,80,150,240,350,480,630,800,1000,1250]; /* prayer xp per bone, by dungeon (dungeons 4-9 added 2026-12-06: they gave NaN) */

/* ================= summoning ================= */
/* followers cost prayer points once and fight until they die or the run ends.
   hp / max hit = base + per-level x Summoning level. cd = seconds between attacks, rng = preferred distance */
const FOLDMG=1.1; /* it2, 2026-12-06: every follower hits 10% harder */
const FOLS=[
 {s:'melee',n:'Spirit warrior',lv:1,cost:10,hp:12,hpl:2,mh:2,mhl:.35,cd:1,rng:0,col:'#c8d0e0'},
 {s:'ranged',n:'Spirit archer',lv:15,cost:15,hp:9,hpl:1.5,mh:2,mhl:.3,cd:1.3,rng:170,col:'#8ae080'},
 {s:'magic',n:'Spirit mage',lv:30,cost:20,hp:8,hpl:1.3,mh:2,mhl:.3,cd:1.8,rng:190,col:'#8ab0ff'},
 /* it2, 2026-12-06. role tank: foes go for it first; heal: stays by you and heals you (hl + hll per level) every cd seconds; beast: big hits */
 {s:'melee',n:'Spirit guardian',lv:45,cost:25,hp:40,hpl:4,mh:1,mhl:.2,cd:1.2,rng:0,col:'#e0c060',role:'tank'},
 {s:'magic',n:'Spirit cleric',lv:60,cost:30,hp:14,hpl:1.6,mh:0,mhl:0,cd:3,rng:0,col:'#f4f0c0',role:'heal',hl:3,hll:.12},
 {s:'melee',n:'Spirit beast',lv:75,cost:40,hp:24,hpl:2.4,mh:6,mhl:.8,cd:1.4,rng:0,col:'#c06030',role:'beast'}
];
const FOLCAP=[1,10,25,40]; /* Summoning levels that allow 1, 2, 3, 4 followers at once */

/* ================= character looks ================= */
const SKIN=['#fde4d0','#f6d3b3','#eec39a','#e8c090','#d9a874'];
/* the player's choices: those five, then the made-up colours (it2, 2026-12-24), none darker than the tan. New ones go at the end: saves keep the number.
   People in the world and random looks only use SKIN */
const SKINA=SKIN.concat(['#a8d0f0','#9ae0dc','#a4e0a8','#c8e07c','#ccb8f0','#f4b0c8','#d4dae0','#f4d470']);
const HAIR=['Bald','Short','Spiky','Long','Ponytail','Mohawk','Bun','Braids'];
const HCOL=['#1e1a18','#4a3020','#6b4423','#8a3a1a','#c8641e','#e0c068','#eee2b0','#9a9a9a','#f2f2f2','#3a5ad0','#3a9a40','#e070b0'];
const OCOL=['#2c5fa8','#a83a3a','#3a8a4a','#7a4ab0','#c8a030','#3a3a48','#8a5a2b','#e0e0e0','#202024','#2a8a8a','#d06a20','#c05090'];
const LOOK0={name:'Adventurer',sex:0,skin:3,hair:1,hc:2,shirt:0,legs:5,body:0};
const FEE=1000; /* makeover price after the free first one */

