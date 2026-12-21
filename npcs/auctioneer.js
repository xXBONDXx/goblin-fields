/* Ambrose Quill (Auctioneer), the auction house by the bank: the market, where players sell to each other (src/online/market.js). */
NPC({
  id: "au",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Ambrose Quill",
  role: "Auctioneer",
  colour: "#8a2a24",  /* their stall / map colour */
  where: { zone: 7, x: 170, y: 120 },  /* zone 7 = The bank square: the auction house, west of the bank */
  shape: 0,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "AMBROSE QUILL: AUCTION HOUSE",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#8a2a24',
    bot:'#2e2a30',
    sk:SKIN[1],
    hair:{s:2,c:'#9a9a9a'},
    beard:'#9a9a9a',
    wp:'hammer',
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["monocle", "satchel #5a3a1e"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Buying or selling today?",
      "Welcome to the auction house!",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Everything here was put up by adventurers like you.",
      "Name your price. Somebody may pay it.",
      "Going once... going twice...",
      "A fair cut for a fair market. Five in the hundred.",
      "Rare finds fetch rare prices.",
    ],
    night: [  /* instead of a random line at night */
      "The market never sleeps. Neither do I, it seems.",
    ],
    levelUp: [  /* after you level up */
      "Stronger already! Your old gear might sell well.",
    ],
    lowHp: [  /* when you are low on health */
      "You look worn out. Food first, bargains after.",
    ],
    taskDone: [  /* when your slayer task is finished */
      "Task done? Anything good to sell from it?",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Put up to four things on the market at your own price. Anyone in this world can buy them, here or at the board in the town square.",
    "When something sells, the coins go straight to your bank. I keep five coins in every hundred.",
    "Stay in the world while your goods are up. If you leave, whatever hasn't sold comes back to your bag.",
    "Pets and the Elder Dragon's gear can't be sold here. Everything else, name your price.",
  ],
});
