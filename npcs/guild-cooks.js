/* Bettany Crumb, master of the Cooks' Guild (it2, 2026-12-23: a guild for each skill; src/skills/guild.js) */
NPC({
  id: "gmcook",
  name: "Bettany Crumb",
  role: "Guild master",
  colour: "#c8803a",
  where: { zone: 0, x: -3422, y: 7821 },  /* zone 0 = plain world coordinates: in the guild's grounds (GDL, src/data/guild-data.js) */
  shape: 0,
  title: "BETTANY CRUMB: THE COOKS' GUILD",
  look: {
    top:'#c8803a',
    arm:'#c8803a',
    bot:'#4a3a2a',
    boot:'#3a2414',
    sk:SKIN[0],
    fem:1,
    hair:{s:2,c:'#6a3a1a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["apron #e8dcc0", "spectacles"],
  says: {
    greet: [
      "Wash your hands!",
      "You look hungry. Good, so are we.",
    ],
    idle: [
      "More salt. No, less. No, more.",
      "The farm is just over there. Fresh as it gets.",
    ],
    night: [
      "Bread goes in before the sun comes up.",
    ],
  },
  chat: [
    "Bettany Crumb. Cooking 60 and you have a range of your own here. The farm by Fernford is a short walk for the greens.",
    "Feed my cooks and you get the bank chest: swordfish, shark, and five lion roasts. You need cabbage and patience for those.",
    "A proper dish heals more than its parts. Never eat a plain fish if you have an onion.",
  ],
});
