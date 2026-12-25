/* Elda (Armour), Town square. */
NPC({
  id: "a",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Elda",
  role: "Armour",
  colour: "#6a6a88",  /* their stall / map colour */
  where: { zone: 0, x: 650, y: 50 },  /* zone 0 = Town square */
  shape: 1,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "ELDA THE ARMOURER",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#6a6a88',
    bot:'#4a4a60',
    sk:SKIN[1],
    fem:1,
    helm:{c:'#aab0c0'},
    wp:'sword',
    wc:'#c8ccd8',
    off:(k,al)=>grp3({y:-al-1,z:2.5},box3(-4,-5,0,4,5,1.4,'#4a6ad0'),box3(-.8,-4,1.4,.8,4,1.8,'#e8c040')),
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["scarf #6a6a88"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Welcome! Mind the helmets, they bite.",
      "Armour fitting? Step right up.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "A matching set is worth more than its pieces.",
      "Polished every plate this morning.",
      "Helm, body, legs. Never leave home without all three.",
      "Dragons hate a well-made shield.",
      "I measure twice and hammer once.",
      "Rust is my sworn enemy.",
    ],
    night: [  /* instead of a random line at night */
      "Late shoppers get the shiniest picks.",
    ],
    levelUp: [  /* after you level up */
      "Look at you! Time for heavier armour?",
    ],
    lowHp: [  /* when you are low on health */
      "Those dents need more than polish. Eat something!",
    ],
    taskDone: [  /* when your bounty task is finished */
      "Task done? Your armour earned its keep.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Armour comes in three pieces, and the full set gives its special power.",
    "Mix and match if you like, but a matching set is where the magic is.",
    "I hear the Elder Dragon's scales make the finest armour in the land. Nobody's come back with any yet.",
    "Hold still, I'm measuring you. Hmm. Medium.",
  ],
});
