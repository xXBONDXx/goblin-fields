# Plan: NPCs and bosses in their own files, with sayings and taunts

Asked for by `.bond567` in #suggestions (2026-12-10). Answers: **1a** (a folder of files packed into the page by a
build tool), **2b** (data plus their own code), **3a** (greeting, random and situational lines), **4a** (G writes the
lines, you edit them), **5a** (bubbles only on your own screen), **6a** (small hooks; shops stay in the main code), **7**
(every NPC, plus all bosses and mini-bosses, who also taunt).

**Status (2026-12-10): all six steps are built and pushed** (approved by it2). The files ended up a little different
from the sketches below: see `npcs/README.md` for the real format. Not done: the world's Goblin ravager and Orc warlord
don't taunt yet.

## What you'll edit

```
npcs/                 one file per person in the world (about 25)
  smithy-brom.js
  sir-aldric.js
  ...
bosses/               one file per boss and mini-boss (about 24)
  goblin-king.js
  orc-warlord.js
  ...
src/game.html         the rest of the game (what index.html is today, minus the NPC data)
tools/build.mjs       packs src/ + npcs/ + bosses/ into index.html
index.html            the built game: still one page, still committed, still what the arcade gets
```

You change a file in `npcs/` or `bosses/`, then run `npm run build` (and `npm test`). `npm test` fails if `index.html`
is out of date, so a change can't be released without being built.

### An NPC file

```js
NPC({
  id: 'w', name: 'Smithy Brom', role: 'Weapons',
  where: { zone: 0, x: 150, y: 50 },
  personality: 'Gruff, proud of his steel, secretly soft on new adventurers',
  look: { body: 'big', skin: 2, hair: 'bald', beard: '#4a3020', top: '#7a4a2a', legs: '#3a2a1a' },
  accessories: ['apron', 'hammer', 'soot'],
  says: {
    greet:    ['Mind the sparks.', 'Back again? Good steel brings folk back.'],
    idle:     ['Hmph. That edge could be sharper.', 'Bronze for beginners, rune for the brave.'],
    night:    ['Forge never sleeps. Neither do I, apparently.'],
    levelUp:  ['Getting stronger. Your sword had better keep up.'],
    lowHp:    ["You're bleeding on my floor. Go see Olwen."],
    taskDone: ['Heard you did Sir Aldric a favour. Not bad.'],
  },
  on: {
    talk(menu) { /* add options to his right-click / talk menu */ },
    idle(t) { return 'hammer'; },   /* what he does while standing: hammer, sweep, read... */
  },
});
```

### A boss file

```js
BOSS({
  t: 'gking', name: 'Goblin King',
  personality: 'Loud, vain, thinks he is far taller than he is',
  taunts: {
    spawn:   ['WHO DARES ENTER MY FIELDS?', 'Bow before your king!'],
    hit:     ['That tickled!'],
    half:    ['You will pay for that crown scratch!'],
    enrage:  ['GUARDS! ...guards? Fine, I do it myself!'],
    special: ['Royal stomp!'],
    kill:    ['Another one for the throne room floor.'],
    death:   ['My... crown...'],
  },
});
```

The monsters keep their stats in the main code. A boss file holds who they are and what they say, plus small hooks.

## How the sayings work

- **NPCs:** a greeting when you walk up to them (once each time you come near), then a random line every 20-40 s while
  you're close. Situational lines take the place of a random one when they fit: night time, you just levelled up, a
  slayer task is done, you're low on HP. At most 2 bubbles show near you at once, each for about 4 s, and long lines
  wrap. Banker Ben's lines move into his file and work the same way.
- **Bosses and mini-bosses:** a taunt when they arrive, the first time they're hit, at half health, at a quarter
  health, when they use a special, when they knock a player out, and when they die. They wait at least 6 s between
  taunts so they don't spam. The bubble sits over their head in 3D.
- **For show only (5a):** every player sees their own lines, picked with the normal random numbers, never the fight's
  seeded ones. Nothing is sent online and the fight simulation doesn't change, so this is a point release (no new
  online version).
- **Settings:** a "Speech bubbles: on / off" switch, for players who want a quiet screen.

## Moving around

The walking code is written once in the game. Each file picks how its NPC moves with one setting, so there's no code
to write per NPC:

```js
move: { type: 'stand' }                                        /* stays put, turns to face you when you come close */
move: { type: 'wander', radius: 80 }                           /* strolls about near where they stand */
move: { type: 'route', path: [[150, 50], [300, 90], [220, 200]], wait: 3 }  /* walks a set path, stopping 3 s at each point */
```

The default is `stand`. A walking NPC stops and faces you while you talk to them or use their shop, and walks around
walls like players do. An NPC that needs something unusual (following a cart, running away at night) can use an
`on.move(t)` hook in its own file, but the three settings above should cover almost everyone.

Walking is for show, like the bubbles: online, each player sees the NPC walking on their own screen, so two players may
see them a few steps apart. Making everyone see them in exactly the same spot would go through the shared world; that
can come later if it matters.

## Accessories

A small library of 3D add-ons that any file can list: hats (cap, wizard hat, crown, hood, bandana), aprons, tool belts,
beards and moustaches, eyepatch, glasses, scarf, cape, a held tool (hammer, ladle, book, lantern, fishing rod), soot or
flour smudges. New ones are added once in the library, then any NPC can wear them.

## Steps

1. **Build tool.** `src/`, `tools/build.mjs`, `npm run build`, and the test that `index.html` matches the build. The
   game doesn't change. (About 2 hours.)
2. **Move the NPCs into files.** The `NPC()` registry builds today's tables (`NPCS`, `NPC3`, `CHAT`), so the rest of the
   code works as before. The game should look and play exactly the same; screenshots of every NPC before and after
   check it. (Half a day.)
3. **Speech bubbles for NPCs**, plus G writing 6-8 lines per NPC in their personality. (Half a day.)
4. **Boss and mini-boss files and taunts.** (Half a day.)
5. **Accessories library**, given to the NPCs that suit them. (A few hours.)
6. **`npcs/README.md`:** how to add or edit an NPC or a boss, for anyone on the team.

Release after step 3, then again after steps 4 and 5 (on an OK in #development as usual).

## Things to watch

- Bubbles over the UI: they're kept to the play area, and capped at 2 near you.
- The build: it's one Node script with no packages, and the test catches an out-of-date `index.html`.
- Two people editing: a file per NPC means two people rarely change the same file.
