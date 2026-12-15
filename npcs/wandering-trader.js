/* Corwin (Wandering trader): walks the roads between the towns and the castle, 10 minutes at each.
   His route and shop are in src/world/trader.js (TRSTOP, the wandering trader): add a new town to TRSTOP and he goes there too. */
NPC({
  id: "wt",
  name: "Corwin",
  role: "Wandering trader",
  colour: "#c89030",
  where: { zone: 0, x: 490, y: 380 },  /* only a starting spot: he walks his route */
  shape: 0,
  title: "CORWIN THE WANDERING TRADER",
  look: {
    top:'#7a4a2a',
    bot:'#4a3a28',
    sk:SKIN[2],
    hair:{s:2,c:'#6a4a2a'},
    beard:'#6a4a2a',
    cape:'#a86a30',
  },
  move: { type: 'stand' },
  accessories: ["wide hat", "satchel"],
  says: {
    greet: [
      "Wares from every corner of the land!",
      "Come, come, have a look.",
    ],
    idle: [
      "Twenty fine things, never the same twice.",
      "I pay full price for the rare stuff.",
      "My feet ache. Good thing the road pays.",
    ],
    night: [
      "Late trade is still trade.",
    ],
  },
  chat: [
    "Corwin, wandering trader. I walk the roads from the town square to the elven town and down to Dawnwatch Keep, ten minutes at each.",
    "Something from every shop in the land, a little dearer for the walk. I carry new stock at every stop.",
    "Got a boss's treasure? I pay its full value, more than Brom or Elda ever will.",
  ],
});
