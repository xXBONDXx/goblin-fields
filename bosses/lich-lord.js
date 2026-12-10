/* Lich Lord: the boss of Haunted Crypt. */
BOSS({
  t: "lich",  /* the monster code the game uses: never change it */
  name: "Lich Lord",
  personality: "Cold, theatrical, bored by a thousand years of heroes",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "Another hero for my collection.",
      "Welcome to my crypt. Stay forever.",
    ],
    hit: [  /* the first time someone hits them */
      "Pain is a memory. I have forgotten it.",
    ],
    half: [  /* at half health */
      "Interesting. You may yet amuse me.",
    ],
    quarter: [  /* at a quarter health */
      "Rise, my servants! RISE!",
    ],
    special: [  /* when they start a special attack */
      "Death comes for you.",
      "Feel the grave's embrace!",
    ],
    kill: [  /* when they knock a player out */
      "Your bones will serve me well.",
    ],
    death: [  /* when they die */
      "I... will... return...",
    ],
  },
});
