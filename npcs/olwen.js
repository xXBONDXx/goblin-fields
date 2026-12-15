/* Olwen (Supplies), The north road. */
NPC({
  id: "s",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Olwen",
  role: "Supplies",
  colour: "#3a8a4a",  /* their stall / map colour */
  where: { zone: 5, x: 190, y: 160 },  /* zone 5 = The north road */
  shape: 4,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "OLWEN: SUPPLIES",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#3a8a4a',
    bot:'#2a5a34',
    sk:SKIN[1],
    fem:1,
    hair:{s:3,c:'#8a5a2a'},
    body:apron('#eeeeee'),
    extra:hatWide('#2a6a3a'),
    off:(k,al)=>grp3({y:-al-2,z:2},sph3(0,0,0,3,'#c8a060',{sx:1.4,n:8,m:5})),
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["flour"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Hungry? I've just the thing.",
      "Hello, dear! Fresh bread today.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Trout keeps you going. Swordfish keeps you alive.",
      "Never go into a dungeon on an empty stomach.",
      "Prayer potions! Don't leave town without one.",
      "The secret's in the butter. Lots of butter.",
      "I can smell a burnt fish from here.",
      "Pack more food than you think you need.",
    ],
    night: [  /* instead of a random line at night */
      "Still open, dear. Dungeons don't keep hours.",
    ],
    levelUp: [  /* after you level up */
      "Growing up so fast! Have a biscuit.",
    ],
    lowHp: [  /* when you are low on health */
      "Oh dear, you look dreadful. Eat, eat!",
    ],
    taskDone: [  /* when your slayer task is finished */
      "Finished your task? That calls for a pie.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Bread and trout keep you going, but the best food you'll have to catch and cook yourself.",
    "Prayer potions! Don't go into a dungeon without a few.",
    "Space in your bag is tight. Pack food first, then everything else.",
    "The fishermen at the lake bring in salmon and swordfish. Sharks come from the deep water at the port.",
  ],
});
