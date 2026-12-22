/* Hollis (Stablemaster), the stable outside the east gate by the town's carriage (src/world/stable.js, it2 2026-12-22):
   the saddle quest, then he sells horses. */
NPC({
  id: "sb",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Hollis",
  role: "Stablemaster",
  colour: "#7a5230",  /* their stall / map colour */
  where: { zone: 0, x: 1590, y: 222 },  /* zone 0 = the open world: in front of the stable, outside the east gate */
  shape: 0,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "HOLLIS: THE STABLE",  /* the heading of their screen */
  look: {  /* how they look in 3D */
    top:'#a89878',
    bot:'#5a4a36',
    sk:SKIN[2],
    hair:{s:1,c:'#7a5a3a'},
    beard:'#7a5a3a',
    wp:'brush',
  },
  move: { type: 'wander', radius: 26 },
  accessories: ["leather apron #6a4426", "straw hat #c8a860"],
  says: {
    greet: [
      "Mind the muck, friend.",
      "Looking for a horse?",
      "Steady there. They're skittish with strangers.",
    ],
    idle: [
      "Good girl. Easy now.",
      "That one's got a stone in her shoe again.",
      "Hay's in, water's fresh. That's half the job.",
      "A horse knows a kind hand.",
      "Brush with the coat, never against it.",
    ],
    night: [
      "Shh. They're sleeping.",
    ],
    levelUp: [
      "You're getting tough. Tough enough to ride, maybe.",
    ],
    lowHp: [
      "You look like you got kicked. Sit down a moment.",
    ],
    taskDone: [
      "Job done? Good. So's mine, nearly.",
    ],
  },
  chat: [
    "I've kept horses all my life. Bred them, broke them, buried a few. Best friends a body can have.",
    "No saddle, no horse. I won't have you falling off one of mine and blaming the animal.",
    "On horseback you cover ground fast, but you can't swing a sword from up there. Get down to fight.",
    "Whistle and a good horse comes running. Mine always do.",
  ],
});
