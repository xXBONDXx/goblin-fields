/* Marit Seabrook, master of the Fishers' Guild (it2, 2026-12-23: a guild for each skill; src/skills/guild.js) */
NPC({
  id: "gmfish",
  name: "Marit Seabrook",
  role: "Guild master",
  colour: "#2a6a9a",
  where: { zone: 0, x: -7522, y: -30234 },  /* zone 0 = plain world coordinates: in the guild's grounds (GDL, src/data/guild-data.js) */
  shape: 0,
  title: "MARIT SEABROOK: THE FISHERS' GUILD",
  look: {
    top:'#2a6a9a',
    arm:'#2a6a9a',
    bot:'#4a3a2a',
    boot:'#3a2414',
    sk:SKIN[1],
    fem:1,
    hair:{s:3,c:'#d8c090'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["wide hat", "scarf #c03030"],
  says: {
    greet: [
      "Quiet by the water, please.",
      "They're biting today.",
    ],
    idle: [
      "Salmon near, sharks far. Mostly.",
      "No, I don't know how the sharks got into a pond either.",
    ],
    night: [
      "Lanterns bring the big ones up.",
    ],
  },
  chat: [
    "Marit Seabrook. Fishing 60 and you may cast in our pond: salmon, swordfish and shark, no sea legs needed.",
    "For the bank chest I want salmon, shark, and one golden fish. The whole harbour has been arguing about whether golden fish are real.",
    "Bring a spare rod. The plain ones snap when you least want them to.",
  ],
});
