/* Tilda (Banker), at the Skilling Guild, north of the city wall: your bank, as at the town's bank (no lock to open) */
NPC({
  id: "gdb",
  name: "Tilda",
  role: "Banker",
  colour: "#7a5a2a",
  where: { zone: 0, x: -170, y: -240 },  /* zone 0 = plain world coordinates: the Skilling Guild (GUG, src/data/guild-data.js) */
  shape: 0,
  title: "TILDA: THE GUILD'S BANK",
  look: {
    top:'#6a3a5a',
    arm:'#e8dcc0',
    bot:'#4a3a2a',
    boot:'#3a2414',
    sk:SKIN[2],
    fem:1,
    hair:{s:3,c:'#6a3a1a'},
    belt:'#e8c050',
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["necklace #e8c050"],
  says: {
    greet: [
      "Full bag? Hand it over.",
      "Logs, ore, fish: it all fits.",
    ],
    idle: [
      "Forty yew logs. Forty-one. Forty-two.",
    ],
    night: [
      "I count better by lamplight.",
    ],
  },
  chat: [
    "Tilda. Same bank as Yosef's in the bank square. Leave it here, fetch it there.",
    "Take things out as notes if Aldous wants a lot of them. He takes notes.",
    "You would not believe how much coal people leave with me. My hands haven't been clean since spring.",
  ],
});
