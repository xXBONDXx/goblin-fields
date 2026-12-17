/* Faron (Spire guard), walks the east side of the ring round the spire. */
NPC({
  id: "g4",
  name: "Faron",
  role: "Spire guard",
  colour: "#b8c8e8",
  where: { zone: 100, x: 950, y: 700 },  /* zone 100 = the elven town's treetops (ELZ in src/data/items.js) */
  shape: 2,
  title: "FARON",
  look: {
    top:'#d8dce8',
    bot:'#4a5a7a',
    sk:SKIN[0],
    hair:{s:3,c:'#c87a3a'},
    helm:{c:'#d8c070'},
    ears:'elf',
    wp:'halberd',
  },
  move: { type: 'route', path: [[950, 700], [955, 620], [900, 570]], wait: 4 },
  accessories: [],
  says: {
    greet: [
      "Halt. The spire is guarded.",
      "Speak to the Keeper if you mean to climb.",
    ],
    idle: [
      "All quiet on the bridges.",
      "Something moved up on the third floor again.",
      "Keep your blade sharp, friend.",
    ],
    night: [
      "The lanterns keep the dark off the door.",
    ],
  },
  chat: [
    "The spire's own guard turned when the starlight came down. We hold the bridges so nothing walks out of it.",
    "Get to the Keeper by the door. She keeps the way up.",
    "When their masters shield themselves, the floor lights up the way through. Watch for it.",
  ],
});
