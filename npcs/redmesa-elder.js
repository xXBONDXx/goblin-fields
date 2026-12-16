/* Sheikh Idris (Elder of Redmesa), by the kasbah's door at the top of the town */
NPC({
  id: "rme",
  name: "Sheikh Idris",
  role: "Elder of Redmesa",
  colour: "#e8c050",
  where: { zone: 0, x: 34141, y: -12842 },  /* zone 0 = plain world coordinates: Redmesa (src/world/redmesa.js) */
  shape: 2,
  title: "SHEIKH IDRIS",
  look: {
    robe:'#f0e6d0',
    trim:'#b83a2a',
    top:'#f0e6d0',
    arm:'#f0e6d0',
    sk:SKIN[4],
    beard:'#e8e4dc',
    cape:'#8a2a1a',
    belt:'#e8c050',
    wp:'walking stick',
  },
  move: { type: 'stand' },
  accessories: ["turban #f0e6d0", "sun disc"],
  says: {
    greet: [
      "You climbed the whole hill. Good legs.",
      "Welcome to the kasbah, traveller.",
    ],
    idle: [
      "From here you can see who's coming, and what.",
      "Every wall here was patted on by hand.",
      "My grandfather built that tower. Twice.",
      "The hill was here first. We only dressed it.",
    ],
    night: [
      "On a clear night you can count every lamp below.",
    ],
  },
  chat: [
    "Redmesa is mud, straw and stubbornness. When the rain takes a wall we put it back before breakfast.",
    "Our people came out of the Sunspire when the light went wrong. The Vault there still has five halls and a thing that calls itself the sun in the last of them.",
    "The Sand Pharaoh holds the dunes of the Blazing Desert. Cut him down and the wells run sweeter for a month.",
    "Stay at the Dune Rose, down on the market. Pay for your bed once and you'll always wake up there.",
  ],
});
