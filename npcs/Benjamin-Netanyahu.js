/* Benjamin Netanyahu (Jew), The bank square. Made in the game's villager maker. */
NPC({
  id: "ur46d",
  name: "Benjamin Netanyahu",
  role: "Jew",
  colour: "#555",
  where: { zone: 7, x: 351, y: 328 },  /* zone 7 = The bank square */
  shape: 2,
  title: "BENJAMIN NETANYAHU",
  look: {
    sk: "#eec39a",
    hair: { s: 7, c: "#1e1a18" },
    top: "#1a1a1a",
    bot: "#1a1a1a",
    boot: "#1a1a1a",
    beard: "#1e1a18",
    hv: 1.16,
    bl: 1.45,
    bst: 3,
    bdw: 1.12,
  },
  move: { type: 'route', path: [[393, 296], [404, 273, "gather", 4], [405, 274, "coins", 4], [466, 258], [325, 234, "gather", 4], [343, 185], [484, 239, "gather", 4], [460, 297, "coins", 8], [371, 264, "coins", 4]], wait: 2 },
  accessories: ["kippah","prayer shawl","scripture"],
  says: {
    greet: [
      "Hello there!",
    ],
    idle: [
      "get out of here nigger",
    ],
  },
  chat: [
    "Welcome, traveller.",
    "I have lived here all my life.",
    "Mind how you go.",
  ],
});
