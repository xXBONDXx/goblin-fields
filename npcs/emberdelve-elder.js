/* Old Grum (Hall elder), down in Emberdelve, the dwarven hall (it2's second drawing, 2026-12-17) */
NPC({
  id: "dh2e",
  name: "Old Grum",
  role: "Hall elder",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#b8863a",
  where: { zone: 103, x: 800, y: 630 },  /* zone 103 = Emberdelve's hall under the ground (src/world/dwarf-halls.js: DHZ0 + 2) */
  shape: 0,
  title: "OLD GRUM: HALL ELDER",
  look: {
    top:'#6a3a2a',
    arm:'#6a3a2a',
    bot:'#4a3a2a',
    boot:'#2a1e14',
    sk:SKIN[2],
    h:.82,
    th:1.25,
    beard:'#e8e8e8',
    bl:1.6,
    hair:{s:1,c:'#e8e8e8'},
    belt:'#b8863a',
    wp:'walking stick',
  },
  move: { type: 'stand' },
  accessories: ["circlet #b8863a"],
  says: {
    greet: [
      "Welcome to Emberdelve, surface-walker.",
      "Mind your head. We built for dwarves.",
    ],
    idle: [
      "The hearth has burned since the hall was cut.",
      "Stone remembers.",
    ],
    night: [
      "Up top it's night, they say. Down here it's always the same.",
    ],
  },
  chat: [
    "I am Old Grum, elder of Emberdelve.",
    "We came down out of the wind and the harpies. Stone keeps us safe. Stone keeps us warm.",
    "The inn is by the stairs, the forge at the back. The chest by the hearth is linked to your bank, like the ones in the camps.",
  ],
});
