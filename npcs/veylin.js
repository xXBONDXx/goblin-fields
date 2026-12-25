/* Veylin (Apothecary), his own tree in the elven town's treetops, in the Elven Grove.
   it2 (2026-12-13): Pharmacology. He teaches brewing, sells vials and the travelling cauldron, and buys potions and herbs.
   His cauldron, distiller and fermenting barrel stand in front of his tree house (the code: section "pharmacology"). */
NPC({
  id: "ap",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Veylin",
  role: "Apothecary",
  colour: "#d0608a",
  where: { zone: 100, x: 1390, y: 1220 },  /* zone 100 = the elven town's treetops (ELZ in src/data/items.js): in his shop, behind the counter */
  shape: 2,
  title: "VEYLIN: APOTHECARY",
  look: {
    top:'#5a8a5a',
    bot:'#4a3a5a',
    sk:SKIN[0],
    hair:{s:3,c:'#d8d0e8'},
    hood:'#7a4a8a',
  },
  move: { type: 'stand', job: 'stir' },
  accessories: ["apron #e8dcc0", "satchel #6a4a2a", "potion #d0608a"],
  says: {
    greet: [
      "Mind the cauldron. It bites.",
      "Ah, a brewer? Or just curious?",
    ],
    idle: [
      "Moonleaf likes it warm. Never hot.",
      "Emberroot wants a scalding fire. Starwood logs do it best.",
      "Stir it smooth and it lasts. Leave it lumpy and it kicks.",
      "Every herb has a partner. Finding it is half the fun.",
      "The grove makes magic potions sing.",
    ],
    night: [
      "Some brews like the moonlight. Most just like sleep.",
    ],
    levelUp: [
      "Your hands are learning. Good.",
    ],
    lowHp: [
      "You look dreadful. Sylwen is one bridge west of here.",
    ],
    taskDone: [
      "Well done. Celebrate with a tonic.",
    ],
  },
  chat: [
    "I am Veylin. I brew, I distil, and I ferment. Mostly I wait for things to bubble.",
    "Nobody writes recipes down for you here. Put a herb in with something that matches it and see what comes out. Your journal keeps what you find.",
    "The distiller splits a two-effect potion into two pure ones, stronger each. You lose a little in the copper, always.",
    "Meads and moonshine go in the barrel. They take their time, even while you sleep.",
    "Out in the wide world, brew with my travelling cauldron over any fire. The volcano makes fury potions fierce; the ice makes guard potions hard.",
  ],
});
