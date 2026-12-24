/* Dolgrim Slabhand (Gravedigger) in Stonedeep. Keeps what fallen adventurers didn't fetch from their gravestones in time (src/world/graves.js) */
NPC({
  id: "gd15",
  name: "Dolgrim Slabhand",
  role: "Gravedigger",
  colour: "#7a7a8a",
  where: { zone: 0, x: 28012, y: -5741 },  /* plain world coordinates */
  shape: 0,
  title: "DOLGRIM SLABHAND: GRAVEDIGGER",
  look: {
    top:'#44424a',
    arm:'#44424a',
    bot:'#2e2a26',
    boot:'#1e1812',
    sk:SKIN[1],
    hair:{s:1,c:'#8a4a2a'},
    h:.82,
    shw:1.15,
    beard:'#8a4a2a',
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["top hat #1e1e22", "scarf #5a5a6a"],
  says: {
    greet: ["Mind the edges.","You look livelier than most of my visitors."],
    idle: ["Six feet. Not five, not seven.","The worms and I have an understanding."],
    night: ["I do my best digging after dark."],
  },
  chat: [
    "Fall out in the wilds and some of your things stay by your gravestone. You have fifteen minutes to fetch them.",
    "Too slow? Then whoever digs for the nearest town brings them in. That's me, round here. A small fee and they're yours again.",
    "What you drop in a dungeon I don't touch. It waits for you in a chest, just inside.",
  ],
});
