/* Bruna Railhand, who looks after the mine carts between the dwarven halls (it2, 2026-12-23: more ways to travel; src/world/travel.js) */
NPC({
  id: "mc",
  name: "Bruna Railhand",
  role: "Rail warden",
  colour: "#b8863a",
  where: { zone: 101, x: 1235, y: 450 },  /* Stonedeep's hall, by the cart (MCT, src/data/travel-data.js) */
  shape: 0,
  title: "BRUNA RAILHAND: THE MINE CARTS",
  look: {
    h:.8,
    th:1.3,
    top:'#6a4a2a',
    arm:SKIN[1],
    bot:'#3a2a1a',
    boot:'#2a1a10',
    sk:SKIN[1],
    hair:{s:3,c:'#8a3a1a'},
    helm:{c:'#b8863a'},
    wp:'hammer',
  },
  move: { type: 'stand' },
  accessories: ["satchel #4a3a2a"],
  says: {
    greet: [
      "Keep your elbows inside the cart.",
      "Stand clear of the rails. Or don't. Your toes.",
    ],
    idle: [
      "One squeak is fine. Two squeaks, you jump.",
      "My grandmother laid this line. With her teeth, she said.",
    ],
    night: [
      "No night down here. Only shifts.",
    ],
  },
  chat: [
    "Bruna Railhand, warden of the deep line. It joins Stonedeep, Hammerhold, Emberdelve and the camp under the Ashen Cliffs.",
    "Rule of the rails: a cart only takes you to a hall you have walked to. Keeps out strangers and tax collectors.",
    "The brake is the lever on the left. The lever on the right is also a brake. We learned.",
  ],
});
