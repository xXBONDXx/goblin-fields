/* Saelwyn, master of the Hunters' Guild (it2, 2026-12-23: a guild for each skill; src/skills/guild.js) */
NPC({
  id: "gmhunt",
  name: "Saelwyn",
  role: "Guild master",
  colour: "#5a6a2a",
  where: { zone: 0, x: -14031, y: 1250 },  /* zone 0 = plain world coordinates: in the guild's grounds (GDL, src/data/guild-data.js) */
  shape: 0,
  title: "SAELWYN: THE HUNTERS' GUILD",
  look: {
    top:'#5a6a2a',
    arm:'#5a6a2a',
    bot:'#4a3a2a',
    boot:'#3a2414',
    sk:SKIN[1],
    fem:1,
    hair:{s:4,c:'#c8a860'},
    cape:'#5a6a2a',
    wp:'bow',
  },
  move: { type: 'stand' },
  accessories: ["satchel"],
  says: {
    greet: [
      "Tread lightly.",
      "The traps are set. Mind your ankles.",
    ],
    idle: [
      "Our beaters drive them in from the marsh. You only empty the traps.",
      "A lion? Second post from the end. Slowly.",
    ],
    night: [
      "Eyes in the reeds. Count them. Even numbers are fine.",
    ],
  },
  chat: [
    "Saelwyn. Hunter 60, and you may empty our trap posts: boar, wolf, bear, lion and rhino. We set them again behind you.",
    "For the bank chest: bear hides, lion hides, and one golden catch. You'll know it when you see it.",
    "Bring a butchering knife, or you leave the meat behind.",
  ],
});
