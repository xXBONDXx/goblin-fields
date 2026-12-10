/* Elder Dragon: the boss of The Dragon's Lair. */
BOSS({
  t: "dragon",  /* the monster code the game uses: never change it */
  name: "Elder Dragon",
  personality: "Ancient, vast, speaks as if mortals are insects",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "I was old when your kingdom was dust.",
      "Little mortal. You have come to die.",
    ],
    hit: [  /* the first time someone hits them */
      "You dare wound me?",
    ],
    half: [  /* at half health */
      "Enough! Now you will know fire!",
    ],
    quarter: [  /* at a quarter health */
      "I will NOT fall to an insect!",
    ],
    special: [  /* when they start a special attack */
      "BURN, MORTAL!",
      "Feel the fire of ages!",
    ],
    kill: [  /* when they knock a player out */
      "Ash. As it always ends.",
    ],
    death: [  /* when they die */
      "Ten thousand years... ended... by you...",
    ],
  },
});
