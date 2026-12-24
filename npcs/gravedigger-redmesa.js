/* Harun Ashfold (Gravedigger) in Redmesa. Keeps what fallen adventurers didn't fetch from their gravestones in time (src/world/graves.js) */
NPC({
  id: "gd10",
  name: "Harun Ashfold",
  role: "Gravedigger",
  colour: "#7a7a8a",
  where: { zone: 0, x: 34496, y: -12147 },  /* plain world coordinates */
  shape: 1,
  title: "HARUN ASHFOLD: GRAVEDIGGER",
  look: {
    top:'#5a4232',
    arm:'#5a4232',
    bot:'#2e2a26',
    boot:'#1e1812',
    sk:SKIN[4],
    hair:{s:1,c:'#1e1610'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["wide hat #2a2622", "scarf #5a5a6a"],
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
