/* Corvin (Throne guard), at the gate. */
NPC({
  id: "tg1",
  name: "Corvin",
  role: "Throne guard",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#8a5ad0",
  where: { zone: 0, x: 27398, y: 12188 },  /* zone 0 = plain world coordinates: the Throne's grounds, south of Emberwatch Fort */
  shape: 1,
  title: "CORVIN",
  look: {
    top:'#5a5266',
    bot:'#3a3444',
    sk:SKIN[0],
    helm:{c:'#6a6278'},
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
      "My shadow was late this morning.",
      "Two gates, four guards, no sleep.",
    ],
    night: [
      "I count my fingers when it gets dark.",
    ],
  },
  chat: [
    "There was a king here before the fort. Nobody can tell you his name. That's the trouble with him.",
    "The Ashkeeper is by the door. She'll let you down.",
    "Some come back up and don't answer when you call them. Give them a minute.",
  ],
});
