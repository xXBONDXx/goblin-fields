/* Samir (Potter), at the pot stall in the market of Redmesa */
NPC({
  id: "rmp",
  name: "Samir",
  role: "Potter",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#a85a32",
  where: { zone: 0, x: 33955, y: -12364 },  /* zone 0 = plain world coordinates: Redmesa (src/world/redmesa.js) */
  shape: 0,
  title: "SAMIR: POTTER",
  look: {
    top:'#e8d8b0',
    arm:'#e8d8b0',
    bot:'#8a6a4a',
    boot:'#6a4426',
    sk:SKIN[4],
    hair:{s:1,c:'#2a1a12'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["apron #8a4a2a"],
  says: {
    greet: [
      "Careful, that one's still wet.",
      "Pots! Round ones!",
    ],
    idle: [
      "Red clay, red hands, red everything.",
      "The kiln's behind the third house up.",
      "A good jar keeps water cold till noon.",
    ],
    night: [
      "I fire at night. Cooler.",
    ],
  },
  chat: [
    "Samir. My father was a potter, and his father, and we still can't make a lid that fits.",
    "The hill gives us the clay, and we make houses and jars out of it. Houses are only jars with people in.",
    "I don't sell to adventurers any more. You lot smash them to see what's inside.",
  ],
});
