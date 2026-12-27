/* The Forgotten One: the final boss, in the Last Fortress of the Forgotten Realm. */
BOSS({
  t: "fone",  /* the monster code the game uses: never change it */
  name: "The Forgotten One",
  personality: "Quiet and patient. He had a name once, and took everybody else's when he lost it",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "You still have a name. How heavy it must be.",
      "They told you about me. Now they will forget you.",
    ],
    hit: [  /* the first time someone hits them */
      "I remember pain. Thank you.",
    ],
    half: [  /* at half health */
      "Every one you beat is still here. With me.",
    ],
    quarter: [  /* at a quarter health */
      "No. I will not be a story you tell!",
    ],
    special: [  /* when they start a special attack */
      "Kneel.",
    ],
    kill: [  /* when they knock a player out */
      "And who were you, again?",
      "Another name for the dark.",
    ],
    death: [  /* when they die */
      "Say it... once... say my name...",
    ],
  },
});
