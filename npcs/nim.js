/* Nim (Young elf), the elven town in the Elven Grove. */
NPC({
  id: "e3",
  name: "Nim",
  role: "Young elf",
  colour: "#e8a060",
  where: { zone: 28, x: 900, y: 1560 },  /* zone 28 = Elven Grove */
  shape: 1,
  title: "NIM",
  look: {
    top:'#e8a060',
    bot:'#6a5a3a',
    sk:SKIN[0],
    hair:{s:1,c:'#c87a3a'},
  },
  move: { type: 'wander', radius: 60 },
  accessories: ["headband #3a8a4a"],
  says: {
    greet: [
      "Hi! Hi! Are you an adventurer?",
    ],
    idle: [
      "I'm not allowed past the lanterns.",
      "One day I'll fight the Warden!",
      "Wanna see me climb a tree?",
    ],
    night: [
      "I'm not sleepy!",
    ],
  },
  chat: [
    "Mum says the monsters can't come into town. Never ever. So I'm safe!",
    "Have you got a sword? Can I hold it? Just for a second?",
    "When I grow up I'm going to be a ranger and shoot a hundred arrows at once!",
  ],
});
