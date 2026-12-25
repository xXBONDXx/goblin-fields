/* Forgekeeper Ignar, in the Magma Hollow under the mine's last level. Trades the Magma Behemoth's points for the Magma set. */
NPC({
  id: "fk",
  name: "Forgekeeper Ignar",
  role: "Magma rewards",
  colour: "#c8481a",
  where: { zone: 98, x: 640, y: 330 },  /* zone 98 = the Magma Hollow (MGZ in src/data/items.js) */
  shape: 1,
  title: "FORGEKEEPER IGNAR",
  look: {
    top:'#3a2420',
    bot:'#2a1a16',
    sk:SKIN[4],
    beard:'#8a3a1a',
    hair:{s:1,c:'#8a3a1a'},
    belt:'#c8481a',
    wp:'club',
  },
  move: { type: 'stand' },
  accessories: [],
  says: {
    greet: [
      "Mind your boots. The floor is warm.",
      "Feed it well and it feeds you back.",
    ],
    idle: [
      "It prefers skysteel. Who doesn't?",
      "Hear that rumble? That's hunger.",
      "My grandfather fed it copper. It sulked for a year.",
    ],
  },
  chat: [
    "The Behemoth eats ore, bars, and anything smithed at an anvil. A bar is worth three times its ore, and smithed gear counts five for every bar in it.",
    "When it's full, it erupts. Don't worry, it's a happy eruption. Stand close and you'll learn a thing or two.",
    "Now and then something small climbs out of the pool and follows the one who fed it.",
  ],
});
