/* Keeper Caelith (Spire keeper), at the door of the Silverbough Spire, up in the treetops north of the elven town. Talk to her to climb the spire. */
NPC({
  id: "sw",
  name: "Keeper Caelith",
  role: "Spire keeper",
  colour: "#c8d8ff",
  where: { zone: 100, x: 908, y: 738 },  /* zone 100 = the elven town's treetops (ELZ in src/data/items.js) */
  shape: 2,
  title: "KEEPER CAELITH",
  look: {
    top:'#e8ecf4',
    bot:'#5a6a8a',
    sk:SKIN[0],
    fem:1,
    hair:{s:2,c:'#f0f0f8'},
    helm:{c:'#d8c070'},
    cape:'#3a4a8a',
    ears:'elf',
    wp:'spear',
  },
  move: { type: 'stand' },
  accessories: [],
  says: {
    greet: [
      "The spire is open to the brave.",
      "Five floors, and a master on each. Go carefully.",
    ],
    idle: [
      "The starlight turned them. They were our best.",
      "Watch the floor: the light shows the way through.",
      "No one has reached the Crown in a hundred years.",
    ],
    night: [
      "The spire sings at night. Can you hear it?",
    ],
  },
  chat: [
    "Each floor has a master of its own. When they shield themselves, look to the floor: the light shows where the next gap will open.",
    "Their volleys never close the circle. There is always one way through. Stand in it.",
    "Elendra was our queen once. Now she wears the stars and knows no one.",
  ],
});
