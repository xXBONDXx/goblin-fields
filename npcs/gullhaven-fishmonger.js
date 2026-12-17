/* Maren (Fishmonger), in Gullhaven, the port town on the north bay (it2's second drawing, 2026-12-17) */
NPC({
  id: "gh1",
  name: "Maren",
  role: "Fishmonger",
  colour: "#5a8ab0",
  where: { zone: 0, x: -7002, y: -29956 },  /* zone 0 = plain world coordinates: Gullhaven (src/world/places-bb.js) */
  shape: 0,
  title: "MAREN: FISHMONGER",
  look: {
    top:'#4a6a8a',
    arm:'#4a6a8a',
    bot:'#3a3a42',
    boot:'#3a2a1e',
    sk:SKIN[2],
    fem:1,
    hair:{s:3,c:'#8a5a2a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["apron #c8c0a8", "fish"],
  says: {
    greet: [
      "Fresh off the boats this morning!",
      "Trout, swordfish, and a rod if you want your own.",
    ],
    idle: [
      "Smell that? That's the sea. And the fish.",
      "Gulls steal more than the cats do.",
    ],
    night: [
      "The night boats are out. Fish tomorrow.",
    ],
  },
  chat: [
    "Maren. My father fished, his father fished, and I sell what they caught.",
    "Gullhaven was a handful of huts round a pier once. Then the road came.",
    "Buy a rod and some bait, and the bay will feed you. If you're patient.",
  ],
  shop: {
    greet: "Fresh fish, a rod and bait. And I'll buy your catch.",
    sells: ['f:trout', 'f:sword', 'o:0', 'b:0', 'c:0'],
    buys: 'fq',
    sellText: 'fish and food',
  },
});
