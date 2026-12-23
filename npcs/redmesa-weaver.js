/* Leila (Weaver), at the rug stall in the market of Redmesa */
NPC({
  id: "rmw",
  name: "Leila",
  role: "Weaver",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#7a3a6a",
  where: { zone: 0, x: 34280, y: -12364 },  /* zone 0 = plain world coordinates: Redmesa (src/world/redmesa.js) */
  shape: 0,
  title: "LEILA: WEAVER",
  look: {
    top:'#7a3a6a',
    arm:'#7a3a6a',
    bot:'#c8902a',
    sk:SKIN[3],
    fem:1,
    hair:{s:4,c:'#2a1a12'},
    belt:'#e8c050',
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["headscarf #c8902a"],
  says: {
    greet: [
      "Feel that wool. Go on.",
      "Not for feet! For walls!",
    ],
    idle: [
      "One rug, one winter.",
      "Blue for water, red for home.",
      "The awnings are mine. All of them.",
    ],
    night: [
      "Too dark to see my knots.",
    ],
  },
  chat: [
    "Leila. Wool from the plateau goats, dye from Tariq's cousin. Everyone here has a rug of mine and nobody walks on them.",
    "Every awning in this market came off my loom. When one tears I hear about it all day.",
    "The zigzag on the towers? It's our oldest pattern. It means water. We put it where we'd like some.",
  ],
});
