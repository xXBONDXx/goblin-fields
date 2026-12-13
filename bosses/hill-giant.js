/* Hill giant: the mini-boss of Goblin Fields. */
BOSS({
  t: "giant",  /* the monster code the game uses: never change it */
  name: "Hill giant",
  personality: "Slow, dim and grumpy about being woken up",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "Who wake Grumbo?",
      "Little thing. Grumbo squish.",
    ],
    hit: [  /* the first time someone hits them */
      "Ow. Rude.",
    ],
    half: [  /* at half health */
      "Grumbo getting angry now.",
    ],
    quarter: [  /* at a quarter health */
      "Grumbo... tired...",
    ],
    special: [  /* when they start a special attack */
      "SMASH!",
    ],
    kill: [  /* when they knock a player out */
      "Squished. Good.",
    ],
    death: [  /* when they die */
      "Grumbo... go... nap...",
    ],
  },
});
