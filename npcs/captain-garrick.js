/* Captain Garrick (Dungeons & bosses), The north road. */
NPC({
  id: "d",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Captain Garrick",
  role: "Dungeons & bosses",
  colour: "#a03030",  /* their stall / map colour */
  where: { zone: 5, x: 400, y: 185 },  /* zone 5 = The north road */
  shape: 2,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "CAPTAIN GARRICK: DUNGEONS",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#a03030',
    bot:'#5a2020',
    sk:SKIN[3],
    helm:{c:'#9aa0b0'},
    cape:'#7a2020',
    belt:'#3a2614',
    wp:'sword',
    wc:'#d8dce8',
  },
  move: { type: 'route', path: [[400, 185], [470, 200], [400, 215], [330, 200]], wait: 3 },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["moustache #3a2414"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Adventurer! Ready for the depths?",
      "Report, soldier. Where are we heading?",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Ten dungeons. Each one harder than the last.",
      "Beat the boss and the next gate opens.",
      "I've lost good soldiers down there. Be careful.",
      "A rematch pays less, but the drops are worth it.",
      "Courage is not the absence of fear.",
      "Every boss has a weakness. Find it.",
    ],
    night: [  /* instead of a random line at night */
      "The dungeons are darker at night. So are the bosses' moods.",
    ],
    levelUp: [  /* after you level up */
      "Excellent! The bosses should fear you now.",
    ],
    lowHp: [  /* when you are low on health */
      "You're in no shape to fight. Heal up first!",
    ],
    taskDone: [  /* when your bounty task is finished */
      "Task complete. The kingdom thanks you.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Ten dungeons, each harder than the last. Beat the boss to open the next.",
    "The first time you clear a dungeon, the Crown pays you well. After that, you fight for the loot.",
    "They say the Elder Dragon's breath can melt a castle wall. Watch for the red glow and get out of the way!",
    "Boss Mayhem? Madness. Glorious madness. The longer you last, the more you earn.",
  ],
});
