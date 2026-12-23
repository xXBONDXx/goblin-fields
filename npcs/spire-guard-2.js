/* Thalion (Spire guard), on the treetop landing on the way to the spire. */
NPC({
  id: "g2",
  name: "Thalion",
  role: "Spire guard",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#b8c8e8",
  where: { zone: 100, x: 890, y: 957 },  /* zone 100 = the elven town's treetops (ELZ in src/data/items.js) */
  shape: 2,
  title: "THALION",
  look: {
    top:'#d8dce8',
    bot:'#4a5a7a',
    sk:SKIN[1],
    hair:{s:3,c:'#2a2a3a'},
    helm:{c:'#d8c070'},
    ears:'elf',
    wp:'halberd',
  },
  move: { type: 'stand' },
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
