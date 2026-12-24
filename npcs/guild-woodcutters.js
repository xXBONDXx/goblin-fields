/* Rosalind Ashby, master of the Woodcutters' Guild (it2, 2026-12-23: a guild for each skill; src/skills/guild.js) */
NPC({
  id: "gmwc",
  name: "Rosalind Ashby",
  role: "Guild master",
  colour: "#3a7a3a",
  where: { zone: 0, x: 13229, y: -24470 },  /* zone 0 = plain world coordinates: in the guild's grounds (GDL, src/data/guild-data.js) */
  shape: 0,
  title: "ROSALIND ASHBY: THE WOODCUTTERS' GUILD",
  look: {
    top:'#3a7a3a',
    arm:'#3a7a3a',
    bot:'#4a3a2a',
    boot:'#3a2414',
    sk:SKIN[0],
    fem:1,
    hair:{s:4,c:'#8a3a1a'},
    wp:'axe',
  },
  move: { type: 'stand' },
  accessories: ["tool belt"],
  says: {
    greet: [
      "Mind the yews. They were here before the village.",
      "Sharp axe? Then you're welcome.",
    ],
    idle: [
      "Every tree here was planted by a member.",
      "Listen for the crack, then step left.",
    ],
    night: [
      "The grove creaks at night. You get used to it.",
    ],
  },
  chat: [
    "Rosalind Ashby. Reach Woodcutting 60 and this grove is yours to cut: willow, maple, yew and magic, all in a few steps.",
    "The bank chest? The guild's stores are empty. Fill them for me, and bring one golden log for the hall, and you get a key.",
    "A golden log turns up about once in fifty. Some people never notice they've cut one.",
  ],
});
