/* Stone sphinx: the mini-boss of Desert Tomb. */
BOSS({
  t: "sphinx",  /* the monster code the game uses: never change it */
  name: "Stone sphinx",
  personality: "Speaks in riddles, loses patience fast",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "Answer my riddle, or die.",
      "What walks in, but doesn't walk out? You.",
    ],
    hit: [  /* the first time someone hits them */
      "Wrong answer.",
    ],
    half: [  /* at half health */
      "You are no scholar.",
    ],
    quarter: [  /* at a quarter health */
      "The riddle... has no answer...",
    ],
    special: [  /* when they start a special attack */
      "Riddle me THIS!",
    ],
    kill: [  /* when they knock a player out */
      "Wrong again.",
    ],
    death: [  /* when they die */
      "You... solved... me...",
    ],
  },
});
