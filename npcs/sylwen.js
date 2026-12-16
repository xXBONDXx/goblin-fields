/* Sylwen (Healer), the elven town in the Elven Grove.
   it2 (2026-12-10): heals your HP and prayer */
NPC({
  id: "eh",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Sylwen",
  role: "Healer",
  colour: "#6ac0a0",
  where: { zone: 100, x: 1110, y: 1386 },  /* zone 100 = the elven town's treetops (ELZ in src/data/items.js) */
  shape: 2,
  title: "SYLWEN: HEALER",
  look: {
    top:'#e8f0e0',
    bot:'#a8c8a0',
    sk:SKIN[1],
    fem:1,
    hair:{s:4,c:'#f8f0d8'},
    hood:'#6ac0a0',
    wp:'staff',
    orb:'#a0ffd0',
    wc:'#e8d8a0',
  },
  move: { type: 'stand' },
  accessories: ["flower #f0a0d0"],
  says: {
    greet: [
      "Be still. Let me look at you.",
      "Peace, traveller.",
    ],
    idle: [
      "The grove gives its strength to those who rest.",
      "Every wound closes, in time.",
      "Breathe in. The air here heals.",
    ],
    night: [
      "Even at night, I am here.",
    ],
    levelUp: [
      "Your spirit shines brighter.",
    ],
    lowHp: [
      "Come here at once! You're hurt.",
    ],
    taskDone: [
      "Rest now. You've earned it.",
    ],
  },
  chat: [
    "I am Sylwen. Ask, and I will mend your wounds and fill your prayer. It costs nothing.",
    "Out in the grove the elves of the woods are not so kind. Come back to me when you are hurt.",
    "The hot spring up in the Frostpeak Mountains heals too, they say. But it is a long, cold walk.",
  ],
});
