/* Old Silas (Hoard keeper), at the sea cave of the Sunken Hoard, by Redtide Stronghold in Emerald Reach. Talk to him to go in. */
NPC({
  id: "hdk",
  name: "Old Silas",
  role: "Hoard keeper",
  colour: "#e8c050",
  where: { zone: 0, x: 46975, y: 29176 },  /* zone 0 = plain world coordinates: the Hoard's beach (world/hoard-grounds.js finds it at load) */
  shape: 0,
  title: "OLD SILAS: HOARD KEEPER",
  look: {
    top:'#5a4a3a',
    arm:'#5a4a3a',
    bot:'#3a3028',
    boot:'#2a1e14',
    sk:SKIN[2],
    beard:'#d8d8d0',
    belt:'#e8b830',
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["tricorn #2a1a10", "eyepatch #1a1a1a"],
  says: {
    greet: [
      "Gold, friend. More than you can carry.",
      "In you go. Mind the greed, it bites.",
    ],
    idle: [
      "Redtide sank it all in there. Then he sank himself.",
      "Every coin you pick up, the hoard notices.",
      "I'd go in myself, but I'm too greedy. I know my limits.",
    ],
    night: [
      "You can hear the coins at night. Clinking.",
    ],
  },
  chat: [
    "Silas. I was Redtide's quartermaster, once. Now I keep his door.",
    "Gold comes up through the sand down there. Grab it and you'll be rich, and every monster in the cave will want you dead the more of it you take.",
    "The keepers are cursed. They hardly feel a timid blade. Only a greedy one cuts them.",
  ],
});
