/* Sir Aldric (Slayer tasks), Town square. */
NPC({
  id: "q",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Sir Aldric",
  role: "Slayer tasks",
  colour: "#3a5ab0",  /* their stall / map colour */
  where: { zone: 0, x: 452, y: 150 },  /* zone 0 = Town square */
  shape: 2,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "SIR ALDRIC: KINGDOM QUESTS",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#3a5ab0',
    bot:'#2a3a70',
    sk:SKIN[2],
    helm:{c:'#b0b4c4'},
    cape:'#2a3a80',
    wp:'sword',
    wc:'#e8ecf8',
    body:(k,L,T0,T1)=>[].concat(box3(-4.6,T0-4,3,4.6,T1-.5,3.4,'#eeeeee'),box3(-.8,T0-2,3.4,.8,T1-2,3.7,'#e8c040'),box3(-3,T1-6,3.4,3,T1-4.6,3.7,'#e8c040')),
    extra:(k,L,T0,T1,HY,HR)=>grp3({y:HY+HR*1.1,z:-1,rx:-.5},lat3(0,0,0,1.2,.4,8,5,'#3a5ab0')),
  },
  move: { type: 'wander', radius: 50 },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: [],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Hail, slayer!",
      "Ah, you again. Ready for another task?",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "A task finished is a kingdom safer.",
      "Know your foe. Then end it.",
      "Reputation is earned one task at a time.",
      "Goblins first. Then the orcs. Then the dragons.",
      "My helm has seen a hundred battles.",
      "Honour lives in a clean finish.",
    ],
    night: [  /* instead of a random line at night */
      "Monsters grow bold at night. So should we.",
    ],
    levelUp: [  /* after you level up */
      "Your skill grows. The monsters will notice.",
    ],
    lowHp: [  /* when you are low on health */
      "A wounded slayer is no slayer at all. Rest!",
    ],
    taskDone: [  /* when your slayer task is finished */
      "Your task is done! Come, collect your reward.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Slayer tasks sharpen your blade. Higher Slayer levels mean more damage against your task.",
    "The first task against each beast pays the most. After that it's just practice.",
    "Hunting a boss on my orders? Fortune favours you: its treasures are a little easier to find.",
    "Report back when you're done, and don't get eaten.",
  ],
});
