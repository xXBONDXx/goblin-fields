/* Madame Fenwick (Makeovers), on the road from the town square to the bank. */
NPC({
  id: "c",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Madame Fenwick",
  role: "Makeovers",
  colour: "#9a3a7a",  /* their stall / map colour */
  where: { zone: 7, x: 710, y: 110 },  /* zone 7 = The bank square: her shop on the road to the bank */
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
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["necklace", "flower #ff80c0"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Darling! You've come back!",
      "Oh my, look who it is!",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Darling, that hair. We need to talk.",
      "Style is a weapon too.",
      "Pink is always in fashion.",
      "A new look, a new you!",
      "Your armour is lovely. Your eyebrows less so.",
      "Beauty is pain, darling. Mostly for me.",
    ],
    night: [  /* instead of a random line at night */
      "Moonlight is SO flattering, darling.",
    ],
    levelUp: [  /* after you level up */
      "A new level deserves a new look!",
    ],
    lowHp: [  /* when you are low on health */
      "Darling, you're a MESS. Heal first, then hair.",
    ],
    taskDone: [  /* when your bounty task is finished */
      "A hero's job done! Now, about that fringe...",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Darling, you look marvellous. But you could look MORE marvellous.",
    "Hair, skin, outfit, even your shape. I can change it all.",
    "The first makeover is free. After that, beauty has a price.",
    "Is that... mud? Sit down, we're starting from scratch.",
  ],
});
