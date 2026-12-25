/* Durrik (Old miner), The Dark Oak Forest.
   by the old shaft in the Dark Oak Forest (it2)
   the quarry (it2, 2026-12-06) */
NPC({
  id: "mb",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Durrik",
  role: "Old miner",
  colour: "#4a4a40",  /* their stall / map colour */
  where: { zone: 18, x: 480, y: 600 },  /* zone 18 = The Dark Oak Forest */
  shape: 1,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "DURRIK: OLD MINER",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#4a4a40',
    bot:'#34342c',
    sk:SKIN[2],
    beard:'#c8c8c0',
    helm:{c:'#8a7a40'},
    wp:'pick',
    extra:(k,L,T0,T1,HY,HR)=>box3(-1.4,HY+1.6,HR*1.05,1.4,HY+4,HR*1.05+1.2,'#ffd060',1),
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["lantern", "soot"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Who's there? Oh, an adventurer.",
      "Careful round the shaft.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Sixty years I worked this shaft.",
      "Something lives down there now.",
      "We boarded it up and walked away.",
      "My brother Dorrin's too soft.",
      "I still hear the picks at night.",
      "Skysteel ore. Deep down. I saw it once.",
    ],
    night: [  /* instead of a random line at night */
      "The shaft whispers at night.",
    ],
    levelUp: [  /* after you level up */
      "You're getting strong. You might survive the deep.",
    ],
    lowHp: [  /* when you are low on health */
      "Turn back. The shaft will eat you like that.",
    ],
    taskDone: [  /* when your bounty task is finished */
      "Task done? Then you're ready for the deep.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Sixty years I worked this shaft, before the things came up out of the deep. We boarded it and walked away.",
    "Big rocks down there. Twice the ore before they're spent. And a gem rock, if you know how to read it.",
    "Ghouls, wraiths, and a cave troll the size of a cart. Bring food. Bring a lantern.",
    "My brother Dorrin sells the small picks. The good ones, past level 50, I keep for those who've earned them.",
  ],
});
