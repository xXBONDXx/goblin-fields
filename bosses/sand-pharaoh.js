/* Sand Pharaoh: the boss of Desert Tomb. */
BOSS({
  t: "pharaoh",  /* the monster code the game uses: never change it */
  name: "Sand Pharaoh",
  personality: "Regal, cursed and furious at grave robbers",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "Who disturbs my eternal rest?",
      "Tomb robber! You will be cursed!",
    ],
    hit: [  /* the first time someone hits them */
      "You strike a god-king?",
    ],
    half: [  /* at half health */
      "My curse grows stronger!",
    ],
    quarter: [  /* at a quarter health */
      "The sands will bury you!",
    ],
    special: [  /* when they start a special attack */
      "Sandstorm!",
      "Be cursed!",
    ],
    kill: [  /* when they knock a player out */
      "Another servant for the afterlife.",
    ],
    death: [  /* when they die */
      "My tomb... is... yours...",
    ],
  },
});
