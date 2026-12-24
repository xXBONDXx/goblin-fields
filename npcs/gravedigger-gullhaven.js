/* Silas Brine (Gravedigger) in Gullhaven. Keeps what fallen adventurers didn't fetch from their gravestones in time (src/world/graves.js) */
NPC({
  id: "gd18",
  name: "Silas Brine",
  role: "Gravedigger",
  colour: "#7a7a8a",
  where: { zone: 0, x: -6841, y: -29925 },  /* plain world coordinates */
  shape: 0,
  title: "SILAS BRINE: GRAVEDIGGER",
  look: {
    top:'#34424e',
    arm:'#34424e',
    bot:'#2e2a26',
    boot:'#1e1812',
    sk:SKIN[1],
    hair:{s:1,c:'#9a9a90'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["wide hat #2a2622", "scarf #5a5a6a"],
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
