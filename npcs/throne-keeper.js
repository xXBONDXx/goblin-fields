/* Ashkeeper Veyra (Throne keeper), at the door of the Hollow Throne, south of Emberwatch Fort. Talk to her to go in. */
NPC({
  id: "htk",
  name: "Ashkeeper Veyra",
  role: "Throne keeper",
  colour: "#8a5ad0",
  where: { zone: 0, x: 27528, y: 11984 },  /* zone 0 = plain world coordinates: the Throne's grounds, south of Emberwatch Fort */
  shape: 1,
  title: "ASHKEEPER VEYRA",
  look: {
    robe:'#4a4258',
    trim:'#a060f0',
    top:'#4a4258',
    arm:'#4a4258',
    sk:SKIN[1],
    fem:1,
    hood:'#2e2838',
    belt:'#a060f0',
    wp:'staff',
    orb:'#c080ff',
  },
  move: { type: 'stand' },
  accessories: [],
  says: {
    greet: [
      "The Throne is open. It never really closes.",
      "You'll meet someone you know down there. Yourself, mostly.",
    ],
    idle: [
      "Say your name once before you go in. It helps.",
      "The fort keeps its fires lit for a reason.",
      "I used to have a sister. I think.",
    ],
    night: [
      "At night the hall below hums. Don't hum back.",
    ],
  },
  chat: [
    "Your echo comes six seconds behind you and does just what you did. Don't be standing where it swings.",
    "They wear a Hollow Ward. Your steel only scratches it. Your echo breaks it. So strike the glowing mark, and let the two of them meet there.",
    "The King has a cold stone in his crown. I'd like to know what it fits. There's a broken ring up by the volcano...",
  ],
});
