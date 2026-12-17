/* Captain Holt (Harbourmaster), in Gullhaven, the port town on the north bay (it2's second drawing, 2026-12-17) */
NPC({
  id: "gh2",
  name: "Captain Holt",
  role: "Harbourmaster",
  colour: "#2a4a7a",
  where: { zone: 0, x: -7036, y: -29740 },  /* zone 0 = plain world coordinates: Gullhaven (src/world/places-bb.js) */
  shape: 0,
  title: "CAPTAIN HOLT: HARBOURMASTER",
  look: {
    top:'#2a3a5a',
    arm:'#2a3a5a',
    bot:'#3a3a42',
    boot:'#1e1a16',
    sk:SKIN[1],
    beard:'#c8c0b0',
    hair:{s:1,c:'#c8c0b0'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["tricorn #1e2a3a"],
  says: {
    greet: [
      "Mind the ropes on the pier.",
      "Every boat that comes in, I know about it.",
    ],
    idle: [
      "Tide's turning.",
      "Thirty years at sea. Now I count barrels.",
    ],
    night: [
      "Lamps lit on the pier. Good.",
    ],
  },
  chat: [
    "Holt. I keep the harbour and its store: who comes, who goes, what they carry.",
    "The boat at the end of the pier will take you along the coast, for a fare.",
    "The old keeps across the bay? Nobody's lived there in a hundred years. Only gulls.",
  ],
  shop: {
    greet: "Supplies for the road or the sea. And I'll take whatever you're carrying, for a third.",
    sells: ['f:bread', 'f:trout', 'p:pray', 't:0', 'c:0', 'u:0'],
    buys: 'warpfqlnBFGKEhioxytjHCAsbkcugzemdOJ',
    sellText: 'anything with a price',
  },
});
