/* Marcus (Blacksmith), The forge.
   the forge, south of the quarry (it2) */
NPC({
  id: "sm",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Marcus",
  role: "Blacksmith",
  colour: "#8a3a1a",  /* their stall / map colour */
  where: { zone: 14, x: 668, y: 234 },  /* zone 14 = The forge; behind the counter in his smithy (it2, 2026-12-22, item 27) */
  shape: 0,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "MARCUS: BLACKSMITH",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#8a3a1a',
    bot:'#3a2a1a',
    sk:SKIN[3],
    hair:{s:0},
    beard:'#2a1a10',
    wp:'hammer',
    body:apron('#3a2a1e'),
    al:1.05,
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["soot", "tool belt"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Salve, friend!",
      "Ave! The forge is hot.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "This forge was built by the legions.",
      "Bronze, iron, steel. Every bar tells a story.",
      "Keep the fire hot and the hammer steady.",
      "Strike while the iron is hot.",
      "A good smith never wastes metal.",
      "The legions marched on steel I forged.",
    ],
    night: [  /* instead of a random line at night */
      "The forge burns day and night.",
    ],
    levelUp: [  /* after you level up */
      "Optime! You grow stronger.",
    ],
    lowHp: [  /* when you are low on health */
      "You look like you've been through the fire. Rest.",
    ],
    taskDone: [  /* when your bounty task is finished */
      "A task done well. The gods smile on you.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Salve, friend! A forge like this was built by the legions. I keep it burning day and night.",
    "Bronze is copper and tin. Iron needs nothing but heat. Anything finer than iron needs coal, and plenty of it.",
    "A good blade needs a good handle: bring logs for tools and weapons, and hides for armour.",
    "Too busy to smelt? Leave your ore with me. I'll have your bars in about a minute.",
  ],
});
