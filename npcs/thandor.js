/* Thandor (Elder), the elven town in the Elven Grove. */
NPC({
  id: "e2",
  name: "Thandor",
  role: "Elder",
  colour: "#a89860",
  where: { zone: 28, x: 930, y: 1280 },  /* zone 28 = Elven Grove */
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
    "Our houses were raised in a single night, long ago. The lanterns have never once gone out.",
  ],
});
