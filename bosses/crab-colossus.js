/* Crab colossus: the mini-boss of Sunken Temple. */
BOSS({
  t: "crabking",  /* the monster code the game uses: never change it */
  name: "Crab colossus",
  personality: "Snappy, sideways and very proud of its claws",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "*CLACK CLACK*",
      "Pinch time!",
    ],
    hit: [  /* the first time someone hits them */
      "My shell! My beautiful shell!",
    ],
    half: [  /* at half health */
      "You cracked it! You'll pay!",
    ],
    quarter: [  /* at a quarter health */
      "Retreat! Sideways!",
    ],
    special: [  /* when they start a special attack */
      "PINCH!",
    ],
    kill: [  /* when they knock a player out */
      "Snip snip.",
    ],
    death: [  /* when they die */
      "*sad clacking*",
    ],
  },
});
