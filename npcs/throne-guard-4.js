/* Maren (Throne guard), walks the east wall. */
NPC({
  id: "tg4",
  name: "Maren",
  role: "Throne guard",
  colour: "#8a5ad0",
  where: { zone: 0, x: 27724, y: 11820 },  /* zone 0 = plain world coordinates: the Throne's grounds, south of Emberwatch Fort */
  shape: 1,
  title: "MAREN",
  look: {
    top:'#5a5266',
    bot:'#3a3444',
    sk:SKIN[1],
    fem:1,
    helm:{c:'#6a6278'},
    belt:'#7a2a1e',
    wp:'spear',
  },
  move: { type: 'route', path: [[27724, 11820], [27724, 12180]], wait: 4 },
  accessories: [],
  says: {
    greet: [
      "Stop there. Who are you? Good. Remember it.",
      "See Ashkeeper Veyra if you mean to go down.",
    ],
    idle: [
      "East wall, all quiet.",
      "Emberwatch can see us from up there. I hope.",
    ],
    night: [
      "I sing so I know which one is me.",
    ],
  },
  chat: [
    "There was a king here before the fort. Nobody can tell you his name. That's the trouble with him.",
    "The Ashkeeper is by the door. She'll let you down.",
    "Some come back up and don't answer when you call them. Give them a minute.",
  ],
});
