/* Hester Pine (Gravedigger) in Pinebrook Village. Keeps what fallen adventurers didn't fetch from their gravestones in time (src/world/graves.js) */
NPC({
  id: "gd3",
  name: "Hester Pine",
  role: "Gravedigger",
  colour: "#7a7a8a",
  where: { zone: 0, x: 13549, y: -25014 },  /* plain world coordinates */
  shape: 0,
  title: "HESTER PINE: GRAVEDIGGER",
  look: {
    top:'#3e4438',
    arm:'#3e4438',
    bot:'#2e2a26',
    boot:'#1e1812',
    sk:SKIN[1],
    fem:1,
    hair:{s:2,c:'#6a4a2a'},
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
