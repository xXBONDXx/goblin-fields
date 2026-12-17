/* Wilf (Stable hand), in Crossway, the market town where the middle roads meet (it2's second drawing, 2026-12-17) */
NPC({
  id: "cw3",
  name: "Wilf",
  role: "Stable hand",
  colour: "#6a5a3a",
  where: { zone: 0, x: 3386, y: -14490 },  /* zone 0 = plain world coordinates: Crossway (src/world/places-bb.js) */
  shape: 0,
  title: "WILF: STABLE HAND",
  look: {
    top:'#6a5a3a',
    arm:'#6a5a3a',
    bot:'#4a3a2a',
    boot:'#3a2a1e',
    sk:SKIN[1],
    hair:{s:0,c:'#c88a3a'},
    wp:'pitchfork',
  },
  move: { type: 'wander', radius: 60 },
  accessories: ["straw hat #d8c070"],
  says: {
    greet: [
      "The carriage horses need feeding.",
      "Mind where you step.",
    ],
    idle: [
      "Hay, water, hay, water.",
      "The horses like it here. Lots of travellers, lots of apples.",
    ],
    night: [
      "Even horses sleep.",
    ],
  },
  chat: [
    "Wilf. I look after the carriage horses.",
    "The carriage goes to every town with a road. For a fare.",
    "Crossway's new. Five years ago this was just a signpost.",
  ],
});
