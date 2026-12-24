/* Ithil Mossgrave (Gravedigger) in Mosswater Village. Keeps what fallen adventurers didn't fetch from their gravestones in time (src/world/graves.js) */
NPC({
  id: "gd7",
  name: "Ithil Mossgrave",
  role: "Gravedigger",
  colour: "#7a7a8a",
  where: { zone: 0, x: -25127, y: 8352 },  /* plain world coordinates */
  shape: 1,
  title: "ITHIL MOSSGRAVE: GRAVEDIGGER",
  look: {
    top:'#38463a',
    arm:'#38463a',
    bot:'#2e2a26',
    boot:'#1e1812',
    sk:SKIN[0],
    fem:1,
    hair:{s:2,c:'#4a5a3a'},
    ears:'elf',
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["top hat #1e1e22", "scarf #5a5a6a"],
  says: {
    greet: ["Lost something out there?","Come in, come in. Not that far in."],
    idle: ["Quiet neighbours are the best neighbours.","Good soil here. Digs like butter."],
    night: ["Don't mind the lantern. Or the mist."],
  },
  chat: [
    "Fall out in the wilds and some of your things stay by your gravestone. You have fifteen minutes to fetch them.",
    "Too slow? Then whoever digs for the nearest town brings them in. That's me, round here. A small fee and they're yours again.",
    "What you drop in a dungeon I don't touch. It waits for you in a chest, just inside.",
  ],
});
