/* Tamsin (Net mender), in Gullhaven, the port town on the north bay (it2's second drawing, 2026-12-17) */
NPC({
  id: "gh3",
  name: "Tamsin",
  role: "Net mender",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#8a7a5a",
  where: { zone: 0, x: -7133, y: -29910 },  /* zone 0 = plain world coordinates: Gullhaven (src/world/places-bb.js) */
  shape: 0,
  title: "TAMSIN: NET MENDER",
  look: {
    top:'#8a6a4a',
    arm:'#8a6a4a',
    bot:'#5a4a3a',
    boot:'#3a2a1e',
    sk:SKIN[0],
    fem:1,
    hair:{s:2,c:'#d8b060'},
    wp:'fist',
  },
  move: { type: 'wander', radius: 60 },
  accessories: ["kerchief #a83a2a", "fishing net"],
  says: {
    greet: [
      "Careful, don't step on the nets!",
    ],
    idle: [
      "A hole here, a hole there.",
      "The bay's calm today.",
    ],
    night: [
      "Too dark to mend. Tomorrow.",
    ],
  },
  chat: [
    "Tamsin. I mend the nets.",
    "My brother sails with the night boats.",
    "They say the sea took the old keep across the bay. I say the gulls did.",
  ],
});
