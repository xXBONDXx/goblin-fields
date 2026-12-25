/* Dvalin (Miner), down in Stonedeep, the dwarven hall (it2's second drawing, 2026-12-17) */
NPC({
  id: "dh0m",
  name: "Dvalin",
  role: "Miner",
  colour: "#6a6a72",
  where: { zone: 101, x: 1000, y: 800 },  /* zone 101 = Stonedeep's hall under the ground (src/world/dwarf-halls.js: DHZ0 + 0) */
  shape: 0,
  title: "DVALIN: MINER",
  look: {
    top:'#6a5a4a',
    arm:'#6a5a4a',
    bot:'#4a3a2a',
    boot:'#2a1e14',
    sk:SKIN[3],
    h:.82,
    th:1.25,
    beard:'#5a3a1a',
    bl:1.6,
    hair:{s:1,c:'#5a3a1a'},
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
    "Dvalin. I dig.",
    "The seams under {town} run deep. Too deep for most.",
    "If you want real ore, try the Dark Oak mine. Verdite. Skysteel, even.",
  ],
});
