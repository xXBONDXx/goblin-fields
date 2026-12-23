/* Liriel (Villager), the elven town in the Elven Grove. */
NPC({
  id: "e1",
  name: "Liriel",
  role: "Villager",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#8ac868",
  where: { zone: 100, x: 610, y: 1432 },  /* zone 100 = the elven town's treetops (ELZ in src/data/items.js) */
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
      "You can see the fountain from up here.",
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
