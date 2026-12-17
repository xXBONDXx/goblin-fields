/* Yasmin (Healer), in the market of Redmesa: heals HP and prayer for free, as Sylwen does in the elven town */
NPC({
  id: "rmh",
  name: "Yasmin",
  role: "Healer",
  colour: "#4a8a4a",
  where: { zone: 0, x: 34272, y: -12540 },  /* zone 0 = plain world coordinates: Redmesa (src/world/redmesa.js) */
  shape: 2,
  title: "YASMIN: HEALER",
  look: {
    top:'#f0e6d0',
    arm:'#f0e6d0',
    robe:'#f0e6d0',
    trim:'#4a8a4a',
    sk:SKIN[3],
    fem:1,
    hair:{s:4,c:'#3a2418'},
    wp:'staff',
    orb:'#9af0a0',
    wc:'#8a5a34',
  },
  move: { type: 'stand' },
  accessories: ["headscarf #4a8a4a"],
  says: {
    greet: [
      "Sit in the shade. Show me.",
      "Sunburn or scorpion?",
    ],
    idle: [
      "Aloe for burns. Patience for the rest.",
      "Drink before you're thirsty.",
      "Mint tea mends more than you'd think.",
      "The sun takes the careless first.",
    ],
    night: [
      "Night air is good for a wound.",
    ],
    lowHp: [
      "Here, quickly. You're bleeding on the tiles.",
    ],
  },
  chat: [
    "I'm Yasmin. I'll mend your wounds and fill your prayer, and it costs you nothing. Guests don't pay in Redmesa.",
    "My sister in the craft, Sylwen, does the same up in the elven trees. We write. She thinks sand is a kind of weather.",
    "If a sting goes black, don't wait until morning. Come straight back.",
  ],
});
