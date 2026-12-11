/* Captain Aldwyn (Knight captain), Dawnwatch Keep on the south-west peninsula. */
NPC({
  id: "k1",
  name: "Captain Aldwyn",
  role: "Knight captain",
  colour: "#b8b8c8",
  where: { zone: 33, x: 550, y: 480 },  /* zone 33 = Dawnwatch Keep */
  shape: 2,
  title: "CAPTAIN ALDWYN",
  look: {
    top:'#8a1a2a',
    bot:'#4a4a54',
    sk:SKIN[2],
    hair:{s:1,c:'#4a3020'},
    beard:'#4a3020',
    helm:{c:'#b0b4c4'},
    cape:'#8a1a2a',
    wp:'sword',
  },
  move: { type: 'stand' },
  accessories: [],
  says: {
    greet: [
      "Welcome to Dawnwatch.",
      "State your business, traveller.",
    ],
    idle: [
      "Men and elves, side by side. As it should be.",
      "Keep your blade clean and your boots cleaner.",
      "The wall holds. It always holds.",
    ],
    night: [
      "Double the watch on the gate tonight.",
    ],
  },
  chat: [
    "I am Aldwyn, captain of Dawnwatch Keep. We hold this peninsula for the town and for the Elven Grove alike.",
    "The elves came to us when the Warden turned on them. Now they stand our walls with us, and I would not trade one of them for ten of my own.",
    "From the towers you can see the whole coast. Nothing lands on these shores without Dawnwatch knowing.",
  ],
});
