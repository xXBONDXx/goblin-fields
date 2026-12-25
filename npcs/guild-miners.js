/* Halvard Stone, master of the Miners' Guild (it2, 2026-12-23: a guild for each skill; src/skills/guild.js) */
NPC({
  id: "gmmine",
  name: "Halvard Stone",
  role: "Guild master",
  colour: "#8a6a3a",
  where: { zone: 0, x: 16025, y: -4862 },  /* zone 0 = plain world coordinates: in the guild's grounds (GDL, src/data/guild-data.js) */
  shape: 0,
  title: "HALVARD STONE: THE MINERS' GUILD",
  look: {
    top:'#8a6a3a',
    arm:'#8a6a3a',
    bot:'#4a3a2a',
    boot:'#3a2414',
    sk:SKIN[1],
    beard:'#5a4a3a',
    wp:'pick',
  },
  move: { type: 'stand' },
  accessories: ["miner's helmet #c8a030", "soot"],
  says: {
    greet: [
      "Watch your fingers.",
      "Coal on the left, coal on the right. You'll like it here.",
    ],
    idle: [
      "Hear that? Good rock rings.",
      "The Dark Oak keeps its secrets deeper down. This yard keeps the easy ones.",
    ],
    night: [
      "The oaks groan after dark. It's only the wind. I think.",
    ],
  },
  chat: [
    "Halvard Stone. Mining 60 gets you into the yard: coal, iron, gold, mithril and gems, and none of the bats.",
    "I need coal and mithril for the guild, and one golden ore to show the young ones what to look for. Do that and the bank chest is open to you.",
    "The verdite and skysteel are down in the Dark Oak mine. Come back up in one piece.",
  ],
});
