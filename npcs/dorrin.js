/* Dorrin (Miner), The quarry.
   it2: by the mine's mouth */
NPC({
  id: "mn",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Dorrin",
  role: "Miner",
  colour: "#5a5a6a",  /* their stall / map colour */
  where: { zone: 9, x: 560, y: 50 },  /* behind the counter in his hut (it2, 2026-12-22, item 27) */  /* zone 9 = The quarry */
  shape: 3,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "DORRIN: MINER",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#5a5a6a',
    bot:'#3a3a44',
    sk:SKIN[2],
    beard:'#4a3020',
    helm:{c:'#d8b030'},
    wp:'pick',
    extra:(k,L,T0,T1,HY,HR)=>box3(-1.4,HY+1.6,HR*1.05,1.4,HY+4,HR*1.05+1.2,'#fff0a0',1),
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["soot", "tool belt"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Hello there, miner!",
      "Ah, a fellow digger.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Copper and tin make bronze.",
      "Watch your head in the tunnels.",
      "Deeper ore, better metal.",
      "My brother Durrik lives by the old shaft.",
      "Gems turn up when you least expect them.",
      "Good pick, good luck.",
    ],
    night: [  /* instead of a random line at night */
      "Day or night, it's dark in the mine.",
    ],
    levelUp: [  /* after you level up */
      "Strong arms! The deep ore awaits.",
    ],
    lowHp: [  /* when you are low on health */
      "Don't go down the mine like that.",
    ],
    taskDone: [  /* when your slayer task is finished */
      "Task done? Time to dig.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "My brother Durrik lives by the old shaft in the Dark Oak Forest, north of the North woods. He has work for a good miner (Mining 30).",
    "Copper, tin and iron up top. Coal and gold below. Mithril below that. For adamantite and runite, try the mine in the Dark Oak Forest.",
    "Each hole down needs a rope. Pip sells them. Tie it once and it stays tied for you.",
    "A rock gives up its ore and needs a rest. Come back to it in a bit.",
    "Bring me gold, mithril or adamant and I'll make you a pickaxe worth swinging.",
  ],
});
