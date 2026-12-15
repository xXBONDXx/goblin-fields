/* Shifty Sid (Artifacts), Town square. */
NPC({
  id: "v",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Shifty Sid",
  role: "Artifacts",
  colour: "#4a3a5a",  /* their stall / map colour */
  where: { zone: 0, x: 150, y: 365 },  /* zone 0 = Town square */
  shape: 1,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "SHIFTY SID: GENUINE ARTIFACTS",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#4a3a5a',
    bot:'#2a2236',
    sk:SKIN[3],
    hood:'#2a1f3a',
    cape:'#2a1f3a',
    wp:'dagger',
    extra:(k,L,T0,T1,HY,HR)=>box3(-HR*.95,HY-.4,HR*.55,HR*.95,HY+1.6,HR*.98,'#0a0a0a'),
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["eyepatch"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Psst. Over here.",
      "Ah, a customer with taste. And coin?",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Genuine artifacts. Mostly.",
      "Don't ask where I got it.",
      "This one glows. That's normal. Probably.",
      "Prices are fixed. Fixed by me.",
      "I never lie. I just remember creatively.",
      "Two artifacts at once. Any more and you'll glow.",
    ],
    night: [  /* instead of a random line at night */
      "Business is best after dark.",
    ],
    levelUp: [  /* after you level up */
      "Stronger, eh? Strong folk need shinier trinkets.",
    ],
    lowHp: [  /* when you are low on health */
      "You look like you need a lucky charm. Or a bandage.",
    ],
    taskDone: [  /* when your slayer task is finished */
      "Finished a job for the knight? Spend some of that coin here.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Everything here is one of a kind. Mostly.",
    "Two artifacts at once is the limit. Any more and things start to glow.",
    "Where do I get them? Here and there. Mostly there.",
    "No refunds. No questions. No, that's not blood.",
  ],
});
