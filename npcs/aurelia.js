/* Aurelia (Crafter), The workshop.
   the workshop, east of the forge (it2) */
NPC({
  id: "cr",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Aurelia",
  role: "Crafter",
  colour: "#7a3a8a",  /* their stall / map colour */
  where: { zone: 15, x: 540, y: 320 },  /* behind the counter in her house (it2, 2026-12-22, item 27) */  /* zone 15 = The workshop */
  shape: 0,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "AURELIA: CRAFTER",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#7a3a8a',
    bot:'#4a2a5a',
    sk:SKIN[1],
    fem:1,
    hair:{s:3,c:'#a0402a'},
    extra:(k,L,T0,T1,HY,HR)=>lat3(0,T1-1,0,5.2,5.6,2,10,'#e8c040'),
    off:(k,al)=>grp3({y:-al-2,z:2,rz:Math.PI/2},lat3(0,-3,0,1.6,1.6,6,8,'#e070b0')),
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["glasses", "necklace #e070b0"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Ave, crafter!",
      "Welcome to my workshop!",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Every bench has its craft.",
      "Spin, weave, sew. Repeat.",
      "Gems shine brightest in gold.",
      "Glass is just sand with ambition.",
      "Fletch your own arrows. Save a fortune.",
      "The Air obelisk hums today.",
    ],
    night: [  /* instead of a random line at night */
      "I craft best by candlelight.",
    ],
    levelUp: [  /* after you level up */
      "Wonderful! Your hands grow skilled.",
    ],
    lowHp: [  /* when you are low on health */
      "Oh dear! Rest before you craft.",
    ],
    taskDone: [  /* when your slayer task is finished */
      "Task done? Craft yourself something nice.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Ave! This workshop has a bench for every craft: spinning, weaving, sewing, fletching, jewellery, pottery and glass.",
    "Flax grows wild in the green places round town. Spin it into bowstrings, or weave it into linen.",
    "Gems turn up while you mine. Cut them with a chisel, then set them in gold.",
    "The Air obelisk hums with old magic. Bring it rune essence from the mine, and it gives you air runes. Earth runes come from the obelisk in the Dark Oak Forest.",
  ],
});
