/* Tobias (Trapper), The Lakeside. */
NPC({
  id: "tr",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Tobias",
  role: "Trapper",
  colour: "#5a6a2a",  /* their stall / map colour */
  where: { zone: 1, x: 180, y: 390 },  /* behind the counter in his lodge (it2, 2026-12-22, item 27) */  /* zone 1 = The Lakeside */
  shape: 0,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "TOBIAS: TRAPPER",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#5a6a2a',
    bot:'#4a3a24',
    sk:SKIN[3],
    beard:'#6a4a2a',
    cape:'#6a4a2a',
    wp:'spear',
    extra:(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.3,0,HR*1.1,HR*1,5,10,'#7a5a3a'),lat3(0,HY+HR*.3+5,0,HR*1,HR*1,.8,10,'#5a3a1e')),
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["satchel #6a4a2a"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Quiet. You'll scare the game.",
      "Hunter, eh? Welcome.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Traps catch what blades can't.",
      "Set one, step back, wait.",
      "Furs fetch a fine price.",
      "The fox is clever. I'm cleverer.",
      "Patience fills the trap.",
      "Tracks don't lie.",
    ],
    night: [  /* instead of a random line at night */
      "The best catches come at night.",
    ],
    levelUp: [  /* after you level up */
      "Sharp eyes! You're getting good.",
    ],
    lowHp: [  /* when you are low on health */
      "You're limping. Rest before you hunt.",
    ],
    taskDone: [  /* when your slayer task is finished */
      "Task done? Now try catching something tricky.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Traps catch what blades can't. Set one, step back, and let the animal come to you.",
    "I've got contracts if you want them: bring me hides and furs, and I pay a fair coin for the time.",
    "The bigger the beast, the bigger the trap. Wolves need a net, lions need a pit.",
    "A better hunter loses fewer catches. Practice makes perfect.",
  ],
});
