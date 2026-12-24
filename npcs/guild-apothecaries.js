/* Ithiel, master of the Apothecaries' Guild (it2, 2026-12-23: a guild for each skill; src/skills/guild.js) */
NPC({
  id: "gmpharm",
  name: "Ithiel",
  role: "Guild master",
  colour: "#a04a7a",
  where: { zone: 0, x: -15150, y: 10653 },  /* zone 0 = plain world coordinates: in the guild's grounds (GDL, src/data/guild-data.js) */
  shape: 0,
  title: "ITHIEL: THE APOTHECARIES' GUILD",
  look: {
    top:'#a04a7a',
    arm:'#a04a7a',
    bot:'#4a3a2a',
    boot:'#3a2414',
    sk:SKIN[0],
    hair:{s:3,c:'#e8e0f0'},
    hood:'#a04a7a',
    wp:'staff',
  },
  move: { type: 'stand' },
  accessories: ["satchel #6a4a2a", "potion #d0608a"],
  says: {
    greet: [
      "Breathe through your mouth. It helps.",
      "Softly. The mead is sleeping.",
    ],
    idle: [
      "Veylin says I stir too fast. Veylin is asleep half the day.",
      "Six herbs, all within arm's reach. Luxury.",
    ],
    night: [
      "Moonleaf opens at night. Pick it then, if you can see it.",
    ],
  },
  chat: [
    "Ithiel. Pharmacology 60, and our cauldron, distiller and cask are open to you. We stand in the grove, so magic potions sing here too.",
    "The bank chest opens for emberroot, Barkskin Brew and four Emberheart Elixirs. The last one takes real craft.",
    "The herbs grow back while you brew. It works out nicely.",
  ],
});
