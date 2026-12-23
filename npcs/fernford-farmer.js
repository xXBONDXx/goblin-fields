/* Mabel (Farmer), in Fernford, the village by the ford, east of the elven grove (it2's second drawing, 2026-12-17) */
NPC({
  id: "ff3",
  name: "Mabel",
  role: "Farmer",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#8a8a3a",
  where: { zone: 0, x: -3458, y: 8416 },  /* zone 0 = plain world coordinates: Fernford (src/world/places-bb.js) */
  shape: 0,
  title: "MABEL: FARMER",
  look: {
    top:'#c8a868',
    arm:'#c8a868',
    bot:'#5a4a3a',
    boot:'#3a2a1e',
    sk:SKIN[0],
    fem:1,
    hair:{s:2,c:'#c88a3a'},
    wp:'hoe',
  },
  move: { type: 'wander', radius: 60 },
  accessories: ["straw hat #d8c070", "egg basket"],
  says: {
    greet: [
      "Fresh eggs, if the hens behave.",
    ],
    idle: [
      "The cabbages are coming on.",
      "Rain tomorrow, my knee says.",
    ],
    night: [
      "Hens are in. Goodnight.",
    ],
  },
  chat: [
    "Mabel. I farm the fields by the ford.",
    "The road brings travellers, travellers buy eggs. Good road.",
    "Have you seen the elves' town up in the trees? Gives me a crick in the neck.",
  ],
});
