/* Wilmot (Farmer), at the town farm, south-west of the city wall (it2's farms, 2026-12-23; src/skills/farming.js) */
NPC({
  id: "fm1",
  name: "Wilmot",
  role: "Farmer",
  named: 1,
  colour: "#7a9a3a",
  where: { zone: 0, x: -300, y: 1925 },  /* zone 0 = plain world coordinates: the town farm (FRM) */
  shape: 0,
  title: "WILMOT: SEEDS",
  look: {
    top:'#5a7a4a',
    arm:'#c8b088',
    bot:'#5a4a7a',
    boot:'#3a2a1e',
    sk:SKIN[2],
    beard:'#a89878',
    hair:{s:1,c:'#a89878'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["straw hat #e0c870"],
  says: {
    greet: [
      "Help yourself to the beds, friend!",
      "The plots with the wooden edge are yours to plant.",
    ],
    idle: [
      "Grow, you beauties.",
      "Shoo, crow!",
    ],
    night: [
      "They grow at night too, you know.",
    ],
  },
  chat: [
    "Wilmot. This is my farm. Take what you like from my beds: it all grows back in a minute.",
    "The six plots with the wooden edge are yours. Buy seeds from me, plant them, and come back later. They grow while you're away.",
    "Cook your meat or fish, then put crops with it on the fire. A trout with a potato and an onion is a chowder, and it beats any plain fish.",
    "I have herb seeds too. Grow your own moonleaf and Veylin's cauldron will never run dry.",
  ],
  shop: {
    greet: "Pick from my beds for free. The fenced plots are yours.",
    sells: ["F:sd_potato", "F:sd_carrot", "F:sd_onion", "F:sd_cabbage", "F:sd_tomato", "F:sd_corn", "F:sd_pumpkin", "F:sd_h0", "F:sd_h1", "F:sd_h6", "F:sd_h2", "F:sd_h7", "F:sd_h3", "F:sd_h4", "F:sd_h5"],
  },
});
