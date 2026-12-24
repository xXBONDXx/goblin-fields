/* Tamsin Greengrave (Gravedigger) in Emerald Watch. Keeps what fallen adventurers didn't fetch from their gravestones in time (src/world/graves.js) */
NPC({
  id: "gd14",
  name: "Tamsin Greengrave",
  role: "Gravedigger",
  colour: "#7a7a8a",
  where: { zone: 0, x: 41999, y: 28356 },  /* plain world coordinates */
  shape: 2,
  title: "TAMSIN GREENGRAVE: GRAVEDIGGER",
  look: {
    top:'#36463a',
    arm:'#36463a',
    bot:'#2e2a26',
    boot:'#1e1812',
    sk:SKIN[1],
    fem:1,
    hair:{s:2,c:'#7a3a1e'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["wide hat #2a2622", "scarf #5a5a6a"],
  says: {
    greet: ["Everything gets found in the end.","I keep things tidy. And labelled."],
    idle: ["Folk drop the oddest things when they fall.","My back knows when it's going to rain."],
    night: ["The owls keep me company."],
  },
  chat: [
    "Fall out in the wilds and some of your things stay by your gravestone. You have fifteen minutes to fetch them.",
    "Too slow? Then whoever digs for the nearest town brings them in. That's me, round here. A small fee and they're yours again.",
    "What you drop in a dungeon I don't touch. It waits for you in a chest, just inside.",
  ],
});
