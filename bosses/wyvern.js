/* Wyvern: the mini-boss of The Dragon's Lair. */
BOSS({
  t: "wyvern",  /* the monster code the game uses: never change it */
  name: "Wyvern",
  personality: "Screeching, fast and jealous of the dragon",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "SKREEEE!",
      "The master's lair is MINE to guard!",
    ],
    hit: [  /* the first time someone hits them */
      "SKREE!",
    ],
    half: [  /* at half health */
      "You'll pay for that, groundling!",
    ],
    quarter: [  /* at a quarter health */
      "Master! Help me!",
    ],
    special: [  /* when they start a special attack */
      "DIVE!",
    ],
    kill: [  /* when they knock a player out */
      "Dinner!",
    ],
    death: [  /* when they die */
      "*falls from the sky*",
    ],
  },
});
