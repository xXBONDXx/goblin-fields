/* Ilyra (Elven blademaster), Dawnwatch Keep on the south-west peninsula. */
NPC({
  id: "k5",
  name: "Ilyra",
  role: "Elven blademaster",
  colour: "#90d0b0",
  where: { zone: 33, x: 380, y: 540 },  /* zone 33 = Dawnwatch Keep */
  shape: 2,
  title: "ILYRA",
  look: {
    top:'#3a4a6a',
    bot:'#2a3048',
    sk:SKIN[0],
    fem:1,
    hair:{s:5,c:'#e8e8f0'},
    cape:'#5a7ab0',
    wp:'sword',
  },
  move: { type: 'wander', radius: 80 },
  accessories: [],
  says: {
    greet: [
      "Your stance is poor. Come back when it isn't.",
    ],
    idle: [
      "Again. From the top.",
      "A blade is a promise.",
      "The young soldiers learn quickly. Some of them.",
    ],
    night: [
      "Moonlight on steel. Beautiful.",
    ],
  },
  chat: [
    "I am Ilyra. I teach the keep's soldiers, elves and humans both, to fight as one.",
    "Humans fight with fire in them. Elves fight with patience. The best of either learns the other.",
    "The Elven blades Faelan sells are made by my old master. Use one well.",
  ],
});
