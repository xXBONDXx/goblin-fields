/* Sergeant Holt (Gate guard), at Emerald Watch, the fort town in Emerald Reach (it2, 2026-12-17) */
NPC({
  id: "ew1",
  name: "Sergeant Holt",
  role: "Gate guard",
  colour: "#2a8a4a",
  where: { zone: 0, x: 41722, y: 28622 },  /* zone 0 = plain world coordinates: Emerald Watch (src/world/places-bb.js) */
  shape: 2,
  title: "SERGEANT HOLT: GATE GUARD",
  look: {
    top:'#3a6a3a',
    arm:'#8a8a90',
    bot:'#4a4a52',
    boot:'#3a2a1e',
    sk:SKIN[2],
    beard:'#5a3a22',
    cape:'#2a6a3a',
    wp:'spear',
  },
  move: { type: 'stand' },
  accessories: ["kettle helm #9a9aa2"],
  says: {
    greet: [
      "Welcome to Emerald Watch. Keep your blade sheathed.",
      "Pirates down the coast. Don't wander south alone.",
    ],
    idle: [
      "Quiet day. I don't trust quiet days.",
      "Captain Redtide's lot raided the fishing boats again.",
    ],
    night: [
      "Torches lit, gate shut at midnight.",
    ],
  },
  chat: [
    "Holt. Sergeant of the gate, twelve years now.",
    "We built the Watch to keep the jungle out. Then the pirates came, and now we keep them out too.",
    "The stronghold's south-east, on the shore. Log walls, black flags. You can't miss it, and they won't miss you.",
  ],
});
