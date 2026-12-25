/* Brokk (Miner), down in Emberdelve, the dwarven hall (it2's second drawing, 2026-12-17) */
NPC({
  id: "dh2m",
  name: "Brokk",
  role: "Miner",
  colour: "#6a6a72",
  where: { zone: 103, x: 1000, y: 800 },  /* zone 103 = Emberdelve's hall under the ground (src/world/dwarf-halls.js: DHZ0 + 2) */
  shape: 0,
  title: "BROKK: MINER",
  look: {
    top:'#6a5a4a',
    arm:'#6a5a4a',
    bot:'#4a3a2a',
    boot:'#2a1e14',
    sk:SKIN[4],
    h:.82,
    th:1.25,
    beard:'#2a1a12',
    bl:1.6,
    hair:{s:1,c:'#2a1a12'},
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
    "Brokk. I dig.",
    "The seams under {town} run deep. Too deep for most.",
    "If you want real ore, try the Dark Oak mine. Verdite. Skysteel, even.",
  ],
});
