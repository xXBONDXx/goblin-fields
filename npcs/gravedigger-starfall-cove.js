/* Edda Marsh (Gravedigger) in Starfall Cove. Keeps what fallen adventurers didn't fetch from their gravestones in time (src/world/graves.js) */
NPC({
  id: "gd9",
  name: "Edda Marsh",
  role: "Gravedigger",
  colour: "#7a7a8a",
  where: { zone: 0, x: 36742, y: -24924 },  /* plain world coordinates */
  shape: 0,
  title: "EDDA MARSH: GRAVEDIGGER",
  look: {
    top:'#3a3e4a',
    arm:'#3a3e4a',
    bot:'#2e2a26',
    boot:'#1e1812',
    sk:SKIN[2],
    fem:1,
    hair:{s:2,c:'#3a2a1e'},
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
