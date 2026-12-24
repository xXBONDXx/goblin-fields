/* Elowen Duskleaf (Gravedigger) in the elven town. Keeps what fallen adventurers didn't fetch from their gravestones in time (src/world/graves.js) */
NPC({
  id: "gd1",
  name: "Elowen Duskleaf",
  role: "Gravedigger",
  colour: "#7a7a8a",
  where: { zone: 28, x: 745, y: 1680 },  /* zone 28 units */
  shape: 1,
  title: "ELOWEN DUSKLEAF: GRAVEDIGGER",
  look: {
    top:'#3a4a4a',
    arm:'#3a4a4a',
    bot:'#2e2a26',
    boot:'#1e1812',
    sk:SKIN[0],
    fem:1,
    hair:{s:2,c:'#d8d8e8'},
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
