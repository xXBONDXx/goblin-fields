/* Aerin Willowend (Gravedigger) in Riversend Village. Keeps what fallen adventurers didn't fetch from their gravestones in time (src/world/graves.js) */
NPC({
  id: "gd8",
  name: "Aerin Willowend",
  role: "Gravedigger",
  colour: "#7a7a8a",
  where: { zone: 0, x: -22739, y: 24856 },  /* plain world coordinates */
  shape: 2,
  title: "AERIN WILLOWEND: GRAVEDIGGER",
  look: {
    top:'#404a44',
    arm:'#404a44',
    bot:'#2e2a26',
    boot:'#1e1812',
    sk:SKIN[1],
    hair:{s:2,c:'#a87a4a'},
    ears:'elf',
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
