/* Faelan (Elven trader), the elven town in the Elven Grove.
   it2 (2026-12-10): a small elven town with a shopkeeper, a healer and villagers */
NPC({
  id: "el",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Faelan",
  role: "Elven trader",
  colour: "#3a8a4a",  /* their stall / map colour */
  where: { zone: 100, x: 600, y: 1396 },  /* zone 100 = the elven town's treetops (ELZ in src/data/items.js) */
  shape: 2,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "FAELAN: ELVEN TRADER",  /* the heading of their screen */
  look: {  /* how they look in 3D */
    top:'#3a7a3a',
    bot:'#5a4a2a',
    sk:SKIN[0],
    hair:{s:3,c:'#f0e0a0'},
    cape:'#c8a840',
    wp:'bow',
    bowc:'#c8a840',
  },
  move: { type: 'stand' },
  accessories: ["necklace #e8d060"],
  says: {
    greet: [
      "Well met, traveller.",
      "Elven work, for those who can afford it.",
    ],
    idle: [
      "Our bows are strung with spider silk.",
      "A crystal staff sings when you cast.",
      "Humans rush so. Elves wait.",
      "The Warden watches the grove for us.",
    ],
    night: [
      "The lanterns keep the grove's shadows away.",
    ],
    levelUp: [
      "You grow stronger. Good.",
    ],
    lowHp: [
      "Sylwen can mend those wounds.",
    ],
    taskDone: [
      "A task well done.",
    ],
  },
  chat: [
    "Welcome to our town in the trees. No monster of the grove may cross into it: the old trees will not let them.",
    "I sell elven weapons: a blade, a longbow and a crystal staff. Each needs level 60 in its style, and none comes cheap.",
    "If you are hurt, Sylwen the healer is across the long bridge. She mends anyone who asks.",
  ],
});
