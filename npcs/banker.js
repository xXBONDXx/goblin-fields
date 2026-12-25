/* Marigold Finch (Bank), The bank square. */
NPC({
  id: "bk",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Marigold Finch",
  role: "Bank",
  colour: "#2f6a4a",  /* their stall / map colour */
  where: { zone: 7, x: 400, y: 82 },  /* zone 7 = The bank square */
  shape: 4,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "THE BANK",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    fem:1,
    top:'#2f6a4a',
    bot:'#4a3428',
    sk:SKIN[1],
    hair:{s:6,c:'#c8642a'},
    body:(k,L,T0,T1)=>[].concat(box3(-3.2,T0+1,3,3.2,T1-1,3.5,'#e8dcc0'),box3(-.5,T1-2.4,3.5,.5,T1-1.4,3.9,'#d8a83a')), /* a cream blouse front and a brass button */
    off:(k,al)=>grp3({y:-al-1,z:2},box3(-3,-4,0,3,4,1.4,'#6a2a1a')), /* her ledger */
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["glasses #8a6a3a"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    every: [8, 14],        /* seconds between random lines (normally 20-40) */
    greet: [  /* when you walk up to them */
      "Welcome to the bank!",
      "Deposits on the left, worries on the right.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Seven, eight, nine... lost it. One, two...",
      "Tea first. Then the ledgers.",
      "Mind the step, it was just polished.",
      "Somebody left a glove here again.",
      "The vault door squeaks. I like it that way.",
      "Lovely day to be indoors.",
    ],
    night: [  /* instead of a random line at night */
      "The vault is locked tight at night. Mostly.",
    ],
    levelUp: [  /* after you level up */
      "Congratulations! You look stronger already.",
    ],
    lowHp: [  /* when you are low on health */
      "You're bleeding on my carpet. Eat something!",
    ],
    taskDone: [  /* when your slayer task is finished */
      "Task done? Well earned!",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Fall in a dungeon and you lose half your pouch. Coins in the vault stay yours.",
    "Deposit before every dungeon, that's my advice.",
    "Your storage chest is linked to my vault, if you own a house.",
    "My grandmother built this vault. Nobody has ever lost a coin in it.",
  ],
});
