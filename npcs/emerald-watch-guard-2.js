/* Maren (Gate guard), at Emerald Watch, the fort town in Emerald Reach (it2, 2026-12-17) */
NPC({
  id: "ew2",
  name: "Maren",
  role: "Gate guard",
  colour: "#2a8a4a",
  where: { zone: 0, x: 41862, y: 28622 },  /* zone 0 = plain world coordinates: Emerald Watch (src/world/places-bb.js) */
  shape: 2,
  title: "MAREN: GATE GUARD",
  look: {
    top:'#3a6a3a',
    arm:'#8a8a90',
    bot:'#4a4a52',
    boot:'#3a2a1e',
    sk:SKIN[0],
    hair:{s:4,c:'#8a4a2a'},
    cape:'#2a6a3a',
    wp:'spear',
  },
  move: { type: 'stand' },
  accessories: ["kettle helm #9a9aa2"],
  says: {
    greet: [
      "Inn's inside, by the keep. Best stew in the Reach.",
      "Mind the lizardmen on the road.",
    ],
    idle: [
      "The jungle hums all night. You get used to it.",
      "They say Redtide buried a fortune somewhere out here.",
    ],
    night: [
      "Night watch again. Lovely.",
    ],
  },
  chat: [
    "Maren. I came for the pay and stayed for the view. Mostly the pay.",
    "If you're after Redtide's crew, take food. Lots of it.",
    "The teleport pad's just outside. Faster than walking through the jungle.",
  ],
});
