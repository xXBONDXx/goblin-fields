/* Garron (Throne guard), walks the west wall. */
NPC({
  id: "tg3",
  name: "Garron",
  role: "Throne guard",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#8a5ad0",
  where: { zone: 0, x: 27188, y: 12180 },  /* zone 0 = plain world coordinates: the Throne's grounds, south of Emberwatch Fort */
  shape: 1,
  title: "GARRON",
  look: {
    top:'#5a5266',
    bot:'#3a3444',
    sk:SKIN[2],
    helm:{c:'#6a6278'},
    belt:'#7a2a1e',
    wp:'spear',
  },
  move: { type: 'route', path: [[27188, 12180], [27188, 11820]], wait: 4 },
  accessories: [],
  says: {
    greet: [
      "Stop there. Who are you? Good. Remember it.",
      "See Ashkeeper Veyra if you mean to go down.",
    ],
    idle: [
      "West wall, all quiet.",
      "Did I walk this bit already?",
    ],
    night: [
      "Someone's walking six seconds behind me.",
    ],
  },
  chat: [
    "There was a king here before the fort. Nobody can tell you his name. That's the trouble with him.",
    "The Ashkeeper is by the door. She'll let you down.",
    "Some come back up and don't answer when you call them. Give them a minute.",
  ],
});
