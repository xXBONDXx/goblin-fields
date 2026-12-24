/* Isaura Fell, who looks after the giant eagles (it2, 2026-12-23: more ways to travel; src/world/travel.js) */
NPC({
  id: "eg",
  name: "Isaura Fell",
  role: "Eagle keeper",
  colour: "#6a8ab0",
  where: { zone: 0, x: -23290, y: -8370 },  /* zone 0 = plain world coordinates: at the High Pass roost (EGL, src/data/travel-data.js) */
  shape: 0,
  title: "ISAURA FELL: THE GIANT EAGLES",
  look: {
    top:'#6a8ab0',
    arm:'#e8e0d0',
    bot:'#4a4038',
    boot:'#3a2414',
    sk:SKIN[1],
    hair:{s:3,c:'#c8641e'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["satchel #6a4a2a"],
  says: {
    greet: [
      "Mind the edge. And the beak.",
      "You climbed up here on foot? Good legs.",
    ],
    idle: [
      "She only pretends to sleep.",
      "Wind's from the west. A fine day to fall off something.",
    ],
    night: [
      "They see better at night than you do at noon.",
    ],
  },
  chat: [
    "Isaura Fell. I keep the giant eagles, or they keep me. Hard to tell some winters.",
    "There are eight roosts, all up in the mountains. An eagle will only take you to one you have climbed to yourself. They are proud that way.",
    "Hold on to the feathers, not the ears. They have no ears. You see the problem.",
  ],
});
