/* Sir Tutor Orial (Tutor), Town square, by the fountain.
   it2 (2026-12-14): a very easy first quest. Chop 3 logs, make 5 sheets of paper at the workshop's woodworking bench, bring them
   to him; he casts a spell on his Beginner's Guide, gives it to you, and the side panel gets a Book tab for good. His screen is
   shopTutor in src/ui/guide.js (the quest is G.tut). */
NPC({
  id: "tu",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Sir Tutor Orial",
  role: "Tutor",
  colour: "#3a4a9a",  /* their stall / map colour */
  where: { zone: 0, x: 482, y: 300 },  /* zone 0 = Town square */
  shape: 2,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "SIR TUTOR ORIAL: THE BEGINNER'S GUIDE",  /* the heading of their screen */
  look: {  /* an old knight-scholar: grey beard, spectacles, a blue robe over his mail, a quill behind his ear */
    top:'#3a4a9a',
    bot:'#2a3466',
    sk:SKIN[1],
    hair:{s:1,c:'#c8c8c8'},
    beard:'#d8d8d8',
    body:(k,L,T0,T1)=>[].concat(box3(-4.8,T0-1.5,2.9,4.8,T0+.5,3.3,'#a8acb8'),box3(-.7,T0,3.2,.7,T1-1,3.6,'#e8c040'),box3(-4.6,T1-5,3.3,4.6,T1-3.8,3.6,'#5a3a22')),
    extra:(k,L,T0,T1,HY,HR)=>grp3({x:HR*.95,y:HY+HR*.55,z:-.5,rz:-.5},lat3(0,0,0,.35,.1,6,4,'#f4f0e8'),lat3(0,-.6,0,.12,0,-1,4,'#2a2a2a')),
  },
  move: { type: 'wander', radius: 30 },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["spectacles #c8a040", "book #2a3a7a"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    greet: [  /* when you walk up to them */
      "Ah! A new face! Come, come!",
      "Every hero starts somewhere.",
      "Questions? I have answers. Mostly.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Now where did I put my quill...",
      "Chapter one: do not poke goblins.",
      "Paper! I need paper!",
      "Knowledge is the sharpest sword.",
      "Hmm. 'Hitpoints' has one T. Or two?",
    ],
    night: [  /* instead of a random line at night */
      "Writing by lamplight again...",
    ],
    levelUp: [  /* after you level up */
      "Splendid! Another level!",
    ],
    lowHp: [  /* when you are low on health */
      "You're hurt! Eat something, press F!",
    ],
    taskDone: [  /* when your bounty task is finished */
      "Task done? Sir Aldric will be pleased.",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "I was a knight once. Then I found out books don't bite back. Mostly.",
    "Every skill in this land is in my guide: how it works, how to train it, and where.",
    "The combat triangle in one line: magic beats melee, melee beats ranged, ranged beats magic.",
    "Lost my guide? No you didn't, it's in your Book tab. Magic, you see.",
  ],
});
