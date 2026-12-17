/* Amina (Gate guard), outside the south gate of Redmesa */
NPC({
  id: "rg2",
  name: "Amina",
  role: "Gate guard",
  colour: "#b83a2a",
  where: { zone: 0, x: 34174, y: -12264 },  /* zone 0 = plain world coordinates: Redmesa (src/world/redmesa.js) */
  shape: 2,
  title: "AMINA: GATE GUARD",
  look: {
    top:'#8a2a1a',
    arm:'#c8a868',
    bot:'#c8b088',
    boot:'#4a2e1a',
    sk:SKIN[3],
    fem:1,
    hair:{s:3,c:'#1e1410'},
    belt:'#e8c050',
    cape:'#e8d8b0',
    wp:'spear',
  },
  move: { type: 'stand' },
  accessories: ["headscarf #e8d8b0"],
  says: {
    greet: [
      "Walk in, don't run.",
      "Shake the sand off first.",
    ],
    idle: [
      "Karim talks. I watch.",
      "Dust on the road. Could be a trader.",
      "The palms need watering again.",
    ],
    night: [
      "Lamps are lit. Gate stays open.",
    ],
  },
  chat: [
    "Amina, south gate. Redmesa's behind me and the desert's behind you. Pick one.",
    "We keep the beasts out and the goats in. The goats are harder.",
    "Corwin the trader stops by the fountain now and then. He overcharges, but he does walk here.",
  ],
});
