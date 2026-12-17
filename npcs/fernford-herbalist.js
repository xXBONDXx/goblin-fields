/* Brynn (Herbalist), in Fernford, the village by the ford, east of the elven grove (it2's second drawing, 2026-12-17) */
NPC({
  id: "ff1",
  name: "Brynn",
  role: "Herbalist",
  colour: "#4a8a4a",
  where: { zone: 0, x: -3602, y: 8365 },  /* zone 0 = plain world coordinates: Fernford (src/world/places-bb.js) */
  shape: 0,
  title: "BRYNN: HERBALIST",
  look: {
    top:'#4a6a3a',
    arm:'#4a6a3a',
    bot:'#5a4a3a',
    boot:'#3a2a1e',
    sk:SKIN[1],
    fem:1,
    hair:{s:3,c:'#5a3a1a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["flower crown #e8c0d0", "potion"],
  says: {
    greet: [
      "Prayer potions, fresh brewed.",
      "The elves taught my grandmother. She taught me.",
    ],
    idle: [
      "Comfrey for bruises, mint for the stomach.",
      "Don't touch the purple one.",
    ],
    night: [
      "Moonflower opens at night. Good for brewing.",
    ],
  },
  chat: [
    "Brynn. I brew what the woods give me.",
    "The elves across the river know more. But they charge more too.",
    "Bring me herbs and I'll pay for them.",
  ],
  shop: {
    greet: "Potions, food, and I'll buy your herbs.",
    sells: ['p:pray', 'f:bread', 'f:trout'],
    buys: 'pEOf',
    sellText: 'herbs, potions and food',
  },
});
