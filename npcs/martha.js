/* Martha (Keep cook), Dawnwatch Keep on the south-west peninsula. */
NPC({
  id: "k6",
  name: "Martha",
  role: "Keep cook",
  colour: "#e0a080",
  where: { zone: 33, x: 720, y: 560 },  /* zone 33 = Dawnwatch Keep */
  shape: 3,
  title: "MARTHA",
  look: {
    top:'#a85a3a',
    bot:'#5a4030',
    sk:SKIN[4],
    fem:1,
    hair:{s:4,c:'#7a3a1a'},
  },
  move: { type: 'wander', radius: 70 },
  accessories: ["apron", "mug"],
  says: {
    greet: [
      "Hungry? Everyone's hungry.",
    ],
    idle: [
      "Elves don't eat enough. I keep telling them.",
      "Stew's on. Stew's always on.",
      "Who tracked mud through my kitchen?",
    ],
    night: [
      "Last bowl of the night, then bed.",
    ],
  },
  chat: [
    "I'm Martha. I feed this whole keep, elves and all.",
    "The elves eat like birds. Brann eats like three men. It balances out.",
    "Fish from the coast, herbs from the Mire, and a little something I won't tell you about.",
  ],
});
