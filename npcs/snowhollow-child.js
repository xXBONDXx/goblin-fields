/* Pikku (Child), at Snowhollow Camp, the igloo camp in the Icewind Wilderness (it2, 2026-12-17) */
NPC({
  id: "ic4",
  name: "Pikku",
  role: "Child",
  colour: "#c8a04a",
  where: { zone: 0, x: 1304, y: -21768 },  /* zone 0 = plain world coordinates: Snowhollow Camp (src/world/places-bb.js) */
  shape: 0,
  title: "PIKKU: CHILD",
  look: {
    top:'#c84a3a',
    arm:'#c84a3a',
    bot:'#3a4a6a',
    boot:'#3a2a1e',
    sk:SKIN[0],
    hair:{s:3,c:'#c89a4a'},
    wp:'fist',
  },
  move: { type: 'wander', radius: 50 },
  accessories: ["fur hat #e8e0d0"],
  says: {
    greet: [
      "Did you come on the carriage? Was it fast?",
      "I built a snow-goblin! Want to see?",
    ],
    idle: [
      "Grandpa Ukko says I can go hunting next winter.",
      "My igloo has a window. A small one.",
    ],
    night: [
      "I'm not tired. Not even a bit.",
    ],
  },
  chat: [
    "I'm Pikku! I'm seven. Nearly eight.",
    "Tarvo lets me carry his spear sometimes. It's heavy.",
    "Have you seen a real dragon? I bet they're cold up here.",
  ],
});
