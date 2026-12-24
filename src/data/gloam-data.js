/* ===== the Gloamdeep: its ground plan ===== (.bond567's idea, 2026-12-22, item 21 of the list: "like a cave entrance and in the front of the cave
   it's safe but the further you go back in or go into special rooms there would be good stuff but harder and harder enemies"). One big cave, zone DPZ
   (106), in from the Elder Woods (zone 24) at DPE. One way winds from the mouth to the Gloam Mother; four side rooms open off it, each with guards a
   step tougher than the way past it and a treasure chest (world/gloamdeep.js). Loaded early: the woods and walls ask for the hill while the world is made */
ZSZ[DPZ]=[2800,1600];
const DPE=[1160,1720],GMHILL=()=>[WO[24][0]+DPE[0],WO[24][1]+DPE[1]-58,60]; /* the mouth (zone 24's units), and the solid hill it's dug into */
/* pockets [x, y, how wide], in order from the mouth; the last is the Gloam Mother's */
const DPP=[[132,128,64],[176,150,54],[420,330,130],[760,260,120],[1180,330,130],[1520,240,112],[1960,330,130],[2420,420,140],[2480,860,130],[2060,980,130],[1600,1120,130],[1160,1000,120],[520,1190,235]];
/* side rooms: name, middle, how wide, which pocket it opens from, its chest, how good (0-4). The last is the boss's own hoard */
const DPR=[{n:'The Crystal Grotto',x:560,y:720,r:122,f:2,c:[560,650],q:0},{n:'The Web Pit',x:1180,y:690,r:112,f:4,c:[1180,740],q:1},
 {n:'The Drowned Cellar',x:1900,y:690,r:112,f:6,c:[1880,740],q:2},{n:'The Delvers\' Tomb',x:2470,y:1350,r:128,f:8,c:[2470,1420],q:3},{n:'The Gloam Mother\'s hoard',x:520,y:1190,r:235,f:11,c:[360,1190],q:4}];
const DPRK=[['gem',500,690],['gem',630,700],['gem',610,790],['gem',490,770],['gold',820,200],['mithril',1560,180],['mithril',2030,260],['gem',2540,340],['mithril',2560,900],['gold',2110,1060],['gem',1650,1190],['mithril',1110,930]];
