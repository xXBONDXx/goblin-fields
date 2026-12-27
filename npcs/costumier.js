/* Odette Plume (Costumier), the bank square: shows the costume packs and the Supporter Pack (src/ui/costume-shop.js; it2, 2026-12-27). */
NPC({
  id: "csh",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Odette Plume",
  role: "Costumes",
  colour: "#7a2a5a",  /* their stall / map colour */
  where: { zone: 7, x: 563, y: 272 },  /* zone 7 = The bank square: its east side, between her two stands (CSPOD) */
  shape: 0,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "COSTUME SHOP",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    fem:1,
    top:'#7a2a5a',
    robe:'#7a2a5a',
    trim:'#e8c040',
    bot:'#3a1a34',
    sk:SKIN[1],
    hair:{s:6,c:'#3a2a24'},
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["feathered cap #7a2a5a", "scarf #e8c040"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Come closer! Have a look at my costumes.",
      "Darling, you'd look splendid in a plume.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Feathers, fur and a little stardust.",
      "Every costume here has a glow of its own.",
      "It won't make you stronger. It will make you unforgettable.",
      "The parrot is very well behaved. Mostly.",
      "A jewelled hat never hurt anyone. Except that once.",
    ],
    night: [  /* instead of a random line at night */
      "Everything glows better after dark.",
    ],
    levelUp: [  /* after you level up */
      "Bravo! Now you should look the part.",
    ],
    lowHp: [  /* when you are low on health */
      "Oh dear. Eat something, then we'll talk hats.",
    ],
    taskDone: [  /* when your bounty task is finished */
      "Job done? Treat yourself to a good look.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "I make costumes. They're worn over your armour, and your armour still protects you.",
    "They're for looks only. Nothing I make will win a fight for you, and the whole game stays free.",
    "Any pack gives you a soft glow. The Supporter Pack's glow is golden.",
    "Tired of the glow or the costume? Turn either one off in My packs, and back on whenever you like.",
  ],
});
