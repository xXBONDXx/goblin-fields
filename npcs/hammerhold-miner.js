/* Nori (Miner), down in Hammerhold, the dwarven hall (it2's second drawing, 2026-12-17) */
NPC({
  id: "dh1m",
  name: "Nori",
  role: "Miner",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#6a6a72",
  where: { zone: 102, x: 1000, y: 800 },  /* zone 102 = Hammerhold's hall under the ground (src/world/dwarf-halls.js: DHZ0 + 1) */
  shape: 0,
  title: "NORI: MINER",
  look: {
    top:'#6a5a4a',
    arm:'#6a5a4a',
    bot:'#4a3a2a',
    boot:'#2a1e14',
    sk:SKIN[2],
    h:.82,
    th:1.25,
    beard:'#c88a3a',
    bl:1.6,
    hair:{s:1,c:'#c88a3a'},
    belt:'#b8863a',
    wp:'pick',
  },
  move: { type: 'wander', radius: 60 },
  accessories: ["miner's helmet #c8a030"],
  says: {
    greet: [
      "Off to the deep seams soon.",
    ],
    idle: [
      "Copper, tin, iron. Then the good stuff.",
      "My back aches. Good day's work, then.",
    ],
    night: [
      "Night shift's the best shift. Quiet.",
    ],
  },
  chat: [
    "Nori. I dig.",
    "The seams under {town} run deep. Too deep for most.",
    "If you want real ore, try the Dark Oak mine. Verdite. Skysteel, even.",
  ],
});
