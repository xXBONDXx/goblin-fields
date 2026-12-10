/* Shadow Knight: the boss of Shadow Keep. */
BOSS({
  t: "dknight",  /* the monster code the game uses: never change it */
  name: "Shadow Knight",
  personality: "Grim, formal, a fallen knight who keeps a code",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "Draw your weapon. I will not hold back.",
      "The shadows welcome you.",
    ],
    hit: [  /* the first time someone hits them */
      "A worthy blow.",
    ],
    half: [  /* at half health */
      "You fight with honour. It changes nothing.",
    ],
    quarter: [  /* at a quarter health */
      "The darkness does not yield!",
    ],
    special: [  /* when they start a special attack */
      "Shadow strike!",
      "Fall into darkness!",
    ],
    kill: [  /* when they knock a player out */
      "Rest now, warrior.",
    ],
    death: [  /* when they die */
      "At last... the light...",
    ],
  },
});
