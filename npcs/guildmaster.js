/* Aldous (Guildmaster), in the middle of the Skilling Guild, north of the city wall (it2's suggestions list, 2026-12-23; src/skills/guild.js) */
NPC({
  id: "gdm",
  name: "Aldous",
  role: "Guildmaster",
  colour: "#2a4a8a",
  where: { zone: 0, x: -250, y: -330 },  /* zone 0 = plain world coordinates: the Skilling Guild (GUG) */
  shape: 0,
  title: "ALDOUS: THE SKILLING GUILD",
  look: {
    top:'#2a4a8a',
    arm:'#2a4a8a',
    robe:'#2a4a8a',
    trim:'#e8c050',
    sk:SKIN[1],
    beard:'#d8d4cc',
    hair:{s:1,c:'#d8d4cc'},
    belt:'#e8c050',
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["necklace #e8c050"],
  says: {
    greet: [
      "Level 60 opens a yard. Which are you here for?",
      "Good hands are always welcome here.",
    ],
    idle: [
      "Measure twice.",
      "The king wants it by noon. The king always wants it by noon.",
    ],
    night: [
      "The forge stays lit all night. So do I.",
    ],
  },
  chat: [
    "Aldous. Six yards, one guild. Reach level 60 in a skill and its yard is yours to use: everything close at hand, and you learn a tenth faster in it.",
    "My contracts come in four kinds: rush orders against the clock, mixed orders, golden finds and fine work. They pay coins and guild marks.",
    "Marks buy lessons, fragments, gems of your choice, and the skilling pieces you never had the luck to find.",
  ],
});
