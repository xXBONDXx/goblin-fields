/* Smithy Brom (Weapons), Town square. */
NPC({
  id: "w",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Smithy Brom",
  role: "Weapons",
  colour: "#7a4a2a",  /* their stall / map colour */
  where: { zone: 0, x: 150, y: 50 },  /* zone 0 = Town square */
  shape: 3,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "SMITHY BROM: WEAPONS",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#7a4a2a',
    bot:'#4a3020',
    sk:SKIN[2],
    beard:'#3a2414',
    hair:{s:1,c:'#3a2414'},
    wp:'hammer',
    body:apron('#4a3a2a'),
    extra:band3('#c03030'),
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["soot"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Mind the sparks.",
      "Back again? Good steel brings folk back.",
      "Looking for an edge? I sell plenty.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Hmph. That edge could be sharper.",
      "Bronze for beginners. Skysteel for the brave.",
      "My apprentice bent another one. Third this week.",
      "A blade's only as good as the arm swinging it.",
      "Hot iron waits for no one.",
      "Don't touch the anvil. It's still warm.",
    ],
    night: [  /* instead of a random line at night */
      "Forge never sleeps. Neither do I, apparently.",
    ],
    levelUp: [  /* after you level up */
      "Getting stronger! Your sword had better keep up.",
    ],
    lowHp: [  /* when you are low on health */
      "You're bleeding on my floor. Go see Olwen.",
    ],
    taskDone: [  /* when your bounty task is finished */
      "Heard you finished Sir Aldric's job. Not bad.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Every blade on this rack I forged myself. Well, most of them. The bent one was my apprentice.",
    "Steel beats bronze, mithril beats steel. Skysteel beats everything I can make.",
    "The bosses carry weapons I'd give my hammer to study. Bring me news if you find one.",
    "Melee foes fear magic, ranged foes fear a good sword. Pick the right tool!",
  ],
});
