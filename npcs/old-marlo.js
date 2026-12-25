/* Old Marlo (Fisherman), The port. */
NPC({
  id: "mo",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Old Marlo",
  role: "Fisherman",
  colour: "#2a4a6a",  /* their stall / map colour */
  where: { zone: 6, x: 200, y: 190 },  /* behind the counter in his hut (it2, 2026-12-22, item 27) */  /* zone 6 = The port */
  shape: 1,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "OLD MARLO: FISHERMAN",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#2a4a6a',
    bot:'#22384e',
    sk:SKIN[3],
    beard:'#e8e4dc',
    extra:souw,
    boot:'#1a1a1a',
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["scarf #c03030"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Ahoy there, landlubber.",
      "Mornin'. Fish are bitin'.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Sixty years on these piers.",
      "Patience. That's the secret to fishin'.",
      "The big ones always get away.",
      "Smell that salt air.",
      "Swordfish fight like demons.",
      "I once caught a shark this long. Well, longer.",
    ],
    night: [  /* instead of a random line at night */
      "The best fish bite after dark.",
    ],
    levelUp: [  /* after you level up */
      "Ha! You're learnin' fast.",
    ],
    lowHp: [  /* when you are low on health */
      "You look worse than a week-old fish.",
    ],
    taskDone: [  /* when your bounty task is finished */
      "Got your task done? Time for a spot of fishin'.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Sixty years I've fished these piers. Bring me a fine catch and I'll give you a rod worth having.",
    "Salmon off the jetty, swordfish further out, sharks in the deep. Each one earns you a better rod.",
    "A good rod bites faster and wastes less bait. Ask me about my rods.",
    "Tobias makes traps, Pip has pans. Me? Rods. The best in the land.",
  ],
});
