/* Liriel (Villager), the elven town in the Elven Grove. */
NPC({
  id: "e1",
  name: "Liriel",
  role: "Villager",
  colour: "#8ac868",
  where: { zone: 28, x: 810, y: 1520 },  /* zone 28 = Elven Grove */
  shape: 2,
  title: "LIRIEL",
  look: {
    top:'#8ac868',
    bot:'#4a6a3a',
    sk:SKIN[0],
    fem:1,
    hair:{s:2,c:'#e8c870'},
  },
  move: { type: 'wander', radius: 50 },
  accessories: ["satchel"],
  says: {
    greet: [
      "Oh! A human!",
      "Hello there.",
    ],
    idle: [
      "The fountain was here before the town.",
      "I'm learning to sing to the trees.",
      "Have you seen the lake by the yews?",
    ],
    night: [
      "I love the lanterns at night.",
    ],
  },
  chat: [
    "You're the first human I've met! Is it true you only live a hundred years?",
    "The crystal rocks out in the grove ring like bells when you mine them. Faelan says that's how you know they're good.",
    "Nim follows me everywhere. Please don't tell him where the Warden sleeps!",
  ],
});
