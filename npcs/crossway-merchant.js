/* Odo (Merchant), in Crossway, the market town where the middle roads meet (it2's second drawing, 2026-12-17) */
NPC({
  id: "cw1",
  name: "Odo",
  role: "Merchant",
  colour: "#a87a3a",
  where: { zone: 0, x: 3144, y: -14445 },  /* zone 0 = plain world coordinates: Crossway (src/world/places-bb.js) */
  shape: 0,
  title: "ODO: MERCHANT",
  look: {
    top:'#7a4a2a',
    arm:'#7a4a2a',
    bot:'#4a3a2a',
    boot:'#3a2414',
    sk:SKIN[3],
    beard:'#4a2a1a',
    hair:{s:1,c:'#4a2a1a'},
    belt:'#c8a040',
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["coin bag", "flat cap #5a3a22"],
  says: {
    greet: [
      "Four roads meet here, and every one of them brings customers.",
      "Food, tools, rope. Name it.",
    ],
    idle: [
      "Bread! Fresh bread!",
      "I buy, I sell, I don't ask where it came from.",
    ],
    night: [
      "One more sale before the lamps go out?",
    ],
  },
  chat: [
    "Odo. I sell everything the road needs.",
    "North to Pinebrook, west to the town, south and east to who knows where. Everyone stops in Crossway.",
    "I'll buy anything with a price. A third of it, mind.",
  ],
  shop: {
    greet: "Food for the road, tools for the work. I buy anything with a price.",
    sells: ['f:bread', 'f:trout', 'f:sword', 'p:pray', 't:0', 'o:0', 'b:0', 'u:0', 'c:0'],
    buys: 'warpfqlnBFGKEhioxytjHCAsbkcugzemdOJ',
    sellText: 'anything with a price',
  },
});
