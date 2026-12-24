/* Hettie (Farmer), at Fernford farm, south of the village (it2's farms, 2026-12-23; src/skills/farming.js) */
NPC({
  id: "fm2",
  name: "Hettie",
  role: "Farmer",
  named: 1,
  colour: "#7a9a3a",
  where: { zone: 0, x: -3240, y: 8765 },  /* zone 0 = plain world coordinates: Fernford farm (FRM) */
  shape: 0,
  title: "HETTIE: SEEDS",
  look: {
    top:'#a85a4a',
    arm:'#e8dcc0',
    bot:'#5a4a7a',
    boot:'#3a2a1e',
    sk:SKIN[1],
    fem:1,
    hair:{s:4,c:'#8a4a2a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["straw hat #d8b850"],
  says: {
    greet: [
      "Help yourself to the beds, friend!",
      "The plots with the wooden edge are yours to plant.",
    ],
    idle: [
      "Grow, you beauties.",
      "Aunt Mabel says rain. It never rains.",
    ],
    night: [
      "They grow at night too, you know.",
    ],
  },
  chat: [
    "Hettie. Mabel is my aunt, and this is my farm. Take what you like from my beds: it all grows back in a minute.",
    "The six plots with the wooden edge are yours. Buy seeds from me, plant them, and come back later. They grow while you're away.",
    "Don't just bake a potato! Take rabbit, a carrot and a potato to a fire and you have a stew that heals more than all three.",
  ],
  shop: {
    greet: "Pick from my beds for free. The fenced plots are yours.",
    sells: ["F:sd_potato", "F:sd_carrot", "F:sd_onion", "F:sd_cabbage", "F:sd_tomato", "F:sd_corn", "F:sd_pumpkin", "F:sd_h0", "F:sd_h1", "F:sd_h6", "F:sd_h2", "F:sd_h7", "F:sd_h3", "F:sd_h4", "F:sd_h5"],
  },
});
