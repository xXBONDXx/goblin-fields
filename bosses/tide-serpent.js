/* Tide Serpent: the boss of Sunken Temple. */
BOSS({
  t: "serpent",  /* the monster code the game uses: never change it */
  name: "Tide Serpent",
  personality: "Ancient, slow-spoken, sure the sea always wins",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "The tide rises. So do I.",
      "You stand on my temple's bones.",
    ],
    hit: [  /* the first time someone hits them */
      "Ripples. Nothing more.",
    ],
    half: [  /* at half health */
      "The sea grows restless.",
    ],
    quarter: [  /* at a quarter health */
      "The DEEP will take you!",
    ],
    special: [  /* when they start a special attack */
      "Drown!",
      "The tide turns!",
    ],
    kill: [  /* when they knock a player out */
      "The sea keeps what it takes.",
    ],
    death: [  /* when they die */
      "Back... to the deep...",
    ],
  },
});
