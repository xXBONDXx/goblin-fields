/* Thandor (Elder), the elven town in the Elven Grove. */
NPC({
  id: "e2",
  name: "Thandor",
  role: "Elder",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#a89860",
  where: { zone: 100, x: 800, y: 1216 },  /* zone 100 = the elven town's treetops (ELZ in src/data/items.js) */
  shape: 2,
  title: "THANDOR",
  look: {
    top:'#5a4a7a',
    bot:'#3a3050',
    sk:SKIN[1],
    hair:{s:3,c:'#e8e8e8'},
    beard:'#e8e8e8',
    cape:'#a89860',
  },
  move: { type: 'stand' },
  accessories: ["book"],
  says: {
    greet: [
      "Ah. Another visitor.",
    ],
    idle: [
      "I remember when the Warden was a sapling.",
      "Seven hundred winters. Or eight.",
      "Patience is the elven way.",
    ],
    night: [
      "The stars are old friends of mine.",
    ],
  },
  chat: [
    "I am Thandor, the eldest here. The Elven Warden guards the grove. It does not tell friend from foe any more.",
    "Far to the north, in the Frostpeak Mountains, sleeps the Frost Wyrm. Only the strongest return from there.",
    "Our houses were raised into these trees in a single night, long ago. Only the carriage driver won't come up: the horses, you see. The lanterns have never once gone out.",
  ],
});
