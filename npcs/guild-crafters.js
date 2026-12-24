/* Aldous, master of the Crafters' Guild (it2, 2026-12-23: a guild for each skill; src/skills/guild.js) */
NPC({
  id: "gmcraft",
  name: "Aldous",
  role: "Guild master",
  colour: "#6a4a9a",
  where: { zone: 0, x: -235, y: -322 },  /* zone 0 = plain world coordinates: in the guild's grounds (GDL, src/data/guild-data.js) */
  shape: 0,
  title: "ALDOUS: THE CRAFTERS' GUILD",
  look: {
    top:'#6a4a9a',
    arm:'#6a4a9a',
    bot:'#4a3a2a',
    boot:'#3a2414',
    sk:SKIN[0],
    robe:'#6a4a9a',
    trim:'#e8c050',
    beard:'#d8d4cc',
    hair:{s:1,c:'#d8d4cc'},
    belt:'#e8c050',
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["necklace #e8c050"],
  says: {
    greet: [
      "Good hands are always welcome here.",
      "Needle, chisel or clay?",
    ],
    idle: [
      "Measure twice.",
      "The king wants it by noon. The king always wants it by noon.",
    ],
    night: [
      "I do my best stitching by lamplight.",
    ],
  },
  chat: [
    "Aldous. Crafting 60 opens every bench in this yard, side by side, so you never cross town for a loom again.",
    "For the bank chest I ask for runecloth, cut rubies, and one ruby amulet of your own making. Or someone else's. I won't ask.",
    "Our eight guilds share one kind of mark. Earn them here, spend them at any master.",
  ],
});
