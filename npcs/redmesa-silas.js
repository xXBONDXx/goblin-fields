/* Sly Silas (Artifacts), Redmesa: Shifty Sid's cousin (it2, 2026-12-22, item 11 of the #suggestions list). Sells three artifacts found nowhere
   else (data/sid-cousins.js, dl 's1'), and buys artifacts. */
NPC({
  id: "s1",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Sly Silas",
  role: "Artifacts",
  colour: "#8a5a2a",  /* their stall / map colour */
  where: { zone: 0, x: 34210, y: -12435 },  /* zone 0 = the open world: Redmesa */
  shape: 1,
  title: "SLY SILAS: DESERT RELICS",
  look: {
    top:'#c89a5a',
    bot:'#6a4a2a',
    sk:SKIN[4],
    hood:'#a87a42',
    wp:'dagger',
  },
  move: { type: 'stand' },
  accessories: ["glasses", "scarf #a8442a"],
  says: {
    greet: ["Psst. Sid sent you? No? I'll pretend he did.", "Relics from under the sand. Hardly cursed."],
    idle: ["Sid gets his stock from me. Don't tell him.", "Sand in everything. Even the prices.", "Every scarab has a story. Most are true."],
    night: ["Best deals happen after dark."],
    levelUp: ["Look at you. Ready for the good stuff now."],
  },
  chat: ["I'm Sid's cousin. The clever one.", "These come from the tombs. The owners weren't using them.", "Two artifacts at once, same as Sid says. He got that from me too."],
});
