/* Nasira (Banker), in the market of Redmesa: your bank, as at the town's bank (no lock to open) */
NPC({
  id: "rmb",
  name: "Nasira",
  role: "Banker",
  colour: "#2f7a8a",
  where: { zone: 0, x: 34048, y: -12540 },  /* zone 0 = plain world coordinates: Redmesa (src/world/redmesa.js) */
  shape: 2,
  title: "NASIRA: BANK OF REDMESA",
  look: {
    top:'#2f7a8a',
    arm:'#2f7a8a',
    robe:'#2f7a8a',
    trim:'#e8c050',
    sk:SKIN[3],
    fem:1,
    hair:{s:3,c:'#1e1410'},
    belt:'#e8c050',
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["turban #f0e6d0", "necklace #e8c050"],
  says: {
    greet: [
      "Your coins are safe in the hill.",
      "Peace on you. Leaving coins or taking them?",
    ],
    idle: [
      "The vault's cut into the rock under the kasbah.",
      "Yosef and I send the books by carriage.",
      "Count twice. Then count again.",
      "Nobody robs a town with one street up.",
    ],
    night: [
      "The vault never sleeps. I do, a little.",
    ],
  },
  chat: [
    "Nasira. What you leave with me, Banker Yosef can hand you in the bank square, and the other way round. It's one bank.",
    "Fall out in the desert and you drop half your pouch. So come here first, then go and be brave.",
    "The vault is under the kasbah, in the old cistern. Dry as a bone since my grandmother's day.",
  ],
});
