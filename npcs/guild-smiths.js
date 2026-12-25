/* Tormod Greaves, master of the Smiths' Guild (it2, 2026-12-23: a guild for each skill; src/skills/guild.js) */
NPC({
  id: "gmsmith",
  name: "Tormod Greaves",
  role: "Guild master",
  colour: "#8a3a2a",
  where: { zone: 0, x: 3225, y: -13690 },  /* zone 0 = plain world coordinates: in the guild's grounds (GDL, src/data/guild-data.js) */
  shape: 0,
  title: "TORMOD GREAVES: THE SMITHS' GUILD",
  look: {
    top:'#8a3a2a',
    arm:'#8a3a2a',
    bot:'#4a3a2a',
    boot:'#3a2414',
    sk:SKIN[2],
    beard:'#8a3a1a',
    wp:'hammer',
  },
  move: { type: 'stand' },
  accessories: ["leather apron #5a3a22", "soot"],
  says: {
    greet: [
      "Stand back from the sparks.",
      "Two furnaces, two anvils. No waiting.",
    ],
    idle: [
      "Hot, hit, turn. Hot, hit, turn.",
      "Bent it? Then it's a hook now.",
    ],
    night: [
      "Best smithing's done at night. You see the colour of the steel.",
    ],
  },
  chat: [
    "Tormod Greaves. Smithing 60, and the furnaces are yours. Everything is four steps apart, the way it should be.",
    "I'll open the bank chest for someone who brings bars for the guild and one skysteel platebody, so I can see how you finish an edge.",
    "The odd metals still need their own smelters, out where they're dug.",
  ],
});
