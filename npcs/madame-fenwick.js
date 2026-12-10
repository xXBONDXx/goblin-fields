/* Madame Fenwick (Makeovers), Town square. */
NPC({
  id: "c",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Madame Fenwick",
  role: "Makeovers",
  colour: "#9a3a7a",  /* their stall / map colour */
  where: { zone: 0, x: 215, y: 282 },  /* zone 0 = Town square */
  shape: 0,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "MADAME FENWICK: MAKEOVERS",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#9a3a7a',
    sk:SKIN[0],
    fem:1,
    robe:'#b04a8a',
    trim:'#e070b0',
    hair:{s:6,c:'#e070b0'},
    off:(k,al)=>grp3({y:-al-1.5},box3(-.3,-3,-.3,.3,3,.3,'#dddddd'),grp3({rz:.8},box3(-.3,-3,-.3,.3,3,.3,'#dddddd'))),
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Darling, you look marvellous. But you could look MORE marvellous.",
    "Hair, skin, outfit, even your shape. I can change it all.",
    "The first makeover is free. After that, beauty has a price.",
    "Is that... mud? Sit down, we're starting from scratch.",
  ],
});
