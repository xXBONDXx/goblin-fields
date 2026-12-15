/* Barnaby Deeds (Land agent), Town square. */
NPC({
  id: "h",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Barnaby Deeds",
  role: "Land agent",
  colour: "#3a3a48",  /* their stall / map colour */
  where: { zone: 0, x: 710, y: 416 },  /* zone 0 = Town square */
  shape: 3,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "BARNABY DEEDS: LAND AGENT",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#3a3a48',
    bot:'#24242e',
    sk:SKIN[0],
    hair:{s:1,c:'#7a7a7a'},
    extra:hatTop('#1e1e22'),
    body:(k,L,T0,T1)=>[].concat(box3(-.8,T0+2,3,.8,T1-.5,3.4,'#e8c040'),box3(-2.4,T1-2.6,3,2.4,T1-.2,3.3,'#eeeeee')),
    off:(k,al)=>grp3({y:-al-1,z:2},box3(-3,-4,0,3,4,.6,'#eeeeee')),
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["glasses", "moustache #7a7a7a"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Good day! Interested in property?",
      "A fine day for a fine investment.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Location, location, location.",
      "Houses don't build themselves. Well, mine do, for a fee.",
      "A storage chest is a wise investment.",
      "Every adventurer needs a home to come back to.",
      "Prices are fair. Well, fair for me.",
      "Sign here, here and... here.",
    ],
    night: [  /* instead of a random line at night */
      "Property never sleeps. Neither do my contracts.",
    ],
    levelUp: [  /* after you level up */
      "Rising up in the world! Time for a bigger chest?",
    ],
    lowHp: [  /* when you are low on health */
      "You'd heal faster in your own house, you know.",
    ],
    taskDone: [  /* when your slayer task is finished */
      "Task done? Invest that reward wisely.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "A house of your own! Storage, decorations, and somewhere to keep your pets.",
    "Prices are fair. Well, fair for me.",
    "Upgrade that chest and you'll never run out of room again. Probably.",
    "Location, location, location. Yours is right next to the well.",
  ],
});
