/* Isolde (Throne guard), at the gate. */
NPC({
  id: "tg2",
  name: "Isolde",
  role: "Throne guard",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#8a5ad0",
  where: { zone: 0, x: 27514, y: 12188 },  /* zone 0 = plain world coordinates: the Throne's grounds, south of Emberwatch Fort */
  shape: 1,
  title: "ISOLDE",
  look: {
    top:'#5a5266',
    bot:'#3a3444',
    sk:SKIN[1],
    fem:1,
    hair:{s:7,c:'#1a1420'},
    belt:'#7a2a1e',
    wp:'spear',
  },
  move: { type: 'stand' },
  accessories: [],
  says: {
    greet: [
      "Stop there. Who are you? Good. Remember it.",
      "See Ashkeeper Veyra if you mean to go down.",
    ],
    idle: [
      "Corvin talks to his shadow.",
      "Purple fire. Never gets warm.",
    ],
    night: [
      "It's louder at night. The quiet, I mean.",
    ],
  },
  chat: [
    "There was a king here before the fort. Nobody can tell you his name. That's the trouble with him.",
    "The Ashkeeper is by the door. She'll let you down.",
    "Some come back up and don't answer when you call them. Give them a minute.",
  ],
});
