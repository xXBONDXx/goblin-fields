# NPC and boss files

Every villager has a file in `npcs/`, and every dungeon boss and mini-boss has one in `bosses/`.

## The NPC Builder (the easy way)

Double-click **`NPC Builder.cmd`** in the repo folder (or run `npm run npc-builder`). It opens in its own window with a live
3D preview drawn by the game's own code, and tabs for everything below: body, face and hair, clothes, held items,
accessories, speech, a shop, quest plans, their story, AI prompts, the Accessory lab and the raw code. **Save** (Ctrl+S)
writes the file here and rebuilds `index.html`; **Play test** opens the game with what you saved; **Push** runs the tests,
adds a change-log line and sends that one villager to `main` on GitHub (it refuses while anyone has unsaved changes to
the game's code). The builder stops by itself about a minute after you close its window.

## The villager maker in the game (no install)

In the game: **Options > Villagers**, then the team's password. Make a villager with the same outfits, sliders and
extras as the builder, put them where you stand (**Place here**) or click a spot on the world map (**Pick on the map**),
then drag them about in the world. Under **Moves**, pick **Walks a path** and add points (where you stand, or turn on
**Click to add points** and click the ground): they walk from point to point and back round. In the bank square, a point
by one of the coin piles in front of the bank makes them stop and count the coins (players can't take them).
**Jobs:** a villager can work instead of standing idle: chop wood, mine, fish, hammer at the anvil, dig, hoe, cut crops,
rake, sweep, saw, stir a pot, pick things up, count coins or practise with the weapon in their look. Standing still: pick a **Job**; by a tree, rock, water or the
forge's anvil they face it and work. On a path: a point you add by a tree, rock, water, the anvil or the coins gets that job
by itself, and you can pick a job for any point in the list (they work there for its seconds, then walk on). In a file it's
`move: { type: 'stand', job: 'chop' }`, or a path point `[x, y, 'fish', 8]` (8 seconds). The NPC Builder has both too.
They show in your own world straight away (only on your computer, kept in that
browser). **Send to the team** copies the villager as an `npcs/` file (and downloads it): paste or attach it for G in
#development, and G saves it here, builds, tests and pushes, so they're in the game for everyone. The file opens in the
NPC Builder too.

You can still edit the files by hand. Change a file, then:

```
npm run build      packs src/ + npcs/ + bosses/ into index.html
npm test           checks the game (it fails if you forgot to build)
```

Commit the file **and** the new `index.html` together. Never edit `index.html` by hand: it's rebuilt from these files.

## Editing a villager (`npcs/<name>.js`)

Open any file (for example `smithy-brom.js`). The parts you'll change most:

| Part | What it does |
| --- | --- |
| `name`, `role` | The name and the line under it. `role` also shows on their screen. |
| `named` | `1` shows their name even if they have no shop. Without it, someone with no shop is just called "Villager". |
| `where` | `zone` and `x`, `y`: where they stand. The comment says which zone the number is. |
| `shape` | Body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro. |
| `title` | The heading at the top of their shop screen. |
| `look` | Their 3D clothes and colours: `top`, `bot` (trousers), `sk` (skin, `SKIN[0]` pale to `SKIN[4]` tan), `hair: {s: style, c: colour}`, `beard`, `helm`, `hood`, `cape`, `wp` (what they hold: `hammer`, `sword`, `axe`, `pick`, `spear`, `cleaver`, `dagger`...). |
| `move` | `{ type: 'stand' }`, `{ type: 'wander', radius: 60 }` or `{ type: 'route', path: [[x, y], [x, y]], wait: 3 }`. Walkers stop when you come close and never walk through walls. |
| `accessories` | Extras from the library, e.g. `['glasses', 'scarf #c03030']`. A colour after the name changes it. |
| `says` | Speech bubbles: `greet` (when you walk up), `idle` (every 20-40 s nearby), `night`, `levelUp`, `lowHp`, `taskDone`. `every: [8, 14]` changes the gap between random lines. Lines over ~30 letters wrap onto more lines. |
| `chat` | What they say when you click Chat, one line per click. |

**Don't change `id`**: saves, shops and the rest of the game find them by it.

### Every look setting

| Part | Settings |
| --- | --- |
| Clothes | `top` shirt, `arm` sleeves, `bot` trousers, `boot`, `belt`, `glove`, `robe` (+ `trim`), `cape`, `hood`, `helm: {c, vis, horn, boss, g}`, `hat: {c, b, band}` (pointed), `crown: 1` |
| Body | `fem: 1`, `h` height, `lg` legs, `tl` torso, `th` bulk, `neck`, `shw` shoulders, `hip` hips, `dep` chest depth, `al` arm length, `ath` arm thickness, `lth` leg thickness, `wide` arms out, `belly` (a colour), `lax` / `rax` arm poses, `noLegs` |
| Head | `head` (`hum`, `gob`, `pig`, `jackal`, `drake`, `skull`, `block`, `void`), `sk` skin, `hs` size, `hw` width, `hh` height, `eye`, `eg: 1` glowing, `es` eye size, `brow` eyebrows, `nsz` nose size, `noNose`, `lip`, `ears` (`round`, `big`, `elf`), `hair: {s, c}`, `beard`, `bl` beard length |
| Held | `wp` (`sword`, `gsword`, `dagger`, `club`, `spear`, `mace`, `halberd`, `staff`, `wand`, `hammer`, `axe`, `pick`, `rod`, `cleaver`, `bow`, `fist`; tools: `pitchfork`, `scythe`, `hoe`, `rake`, `shovel`, `sickle`, `broom`, `crook`, `crozier`, `torch`, `walking stick`, `ladle`, `rolling pin`, `tongs`, `saw`, with `wc` handle and `hd` head colours), `wc`, `gc`, `orb`, `hd`, `tip`, `bowc` |
| Body (more) | `hnd` hands, `ft` feet, `stn` stance (feet apart), `bys` belly size, `nkw` neck thickness (0 = none), `hun` hunch, `hnod` head nod, `htl` head tilt, `hty` head turn, `hv` hair volume |
| Face (people) | Eyes: `es` size, `ew` spacing, `eyy` height, `eh` openness, `er` tilt, `ewh: 1` whites. Brows: `brow` colour, `brt` thickness, `bra` angle, `bry` height, `brl` length. Nose: `nsz` size, `nl` length, `nw` girth, `nh` height, `ny` position, `nc` curve, `nk` hook, `nt` tip, `noNose: 1`. Mouth: `lip`, `mw` width, `mt` thickness, `my` position, `ms` smile. Ears: `ears`, `eas` size, `eay` height, `eaa` angle. `jw` jaw, `chin`, `blush` cheeks. Beard: `beard`, `bst` style (1 full, 2 goatee, 3 mutton chops, 4 braided, 5 stubble), `bl` length, `bdw` width |
| Code | `extra` (head), `body`, `off` (free hand), `hem`, `legx`: functions that add shapes |

Sizes are 1 for normal (1.2 = 20% bigger). A body `shape` scales them again. Skin on people stays pale to tan
(`SKIN[0]` to `SKIN[4]`); only creatures get other colours.

### Shops, quests and their story

- `shop: { greet, sells: ['f:trout', 'p:pray 350'], buys: 'qf', pays: { q: 1.5 }, wallet: 20000, sellText }` gives a villager a
  working shop: each item id, then a price if it isn't the usual one; `buys` is the first letters of the item ids they buy
  (a third of the price, or `pays` times that). It only works for villagers who don't already have a shop coded in the game.
- `quests: [...]` is a quest plan (steps, lines, rewards). **The game doesn't run these yet**: the builder copies a design
  document and a prompt for Claude to build one.
- `about: { backstory, personality, voice, likes, dislikes, relations, routine, secret, notes }` is for writers only.

### The accessories

About 140, grouped in the NPC Builder's Accessories tab (search box at the top): **Hats & hoods** (straw hat, hood, coif, flat cap,
feathered cap, jester hat, hennin, circlet, tiara, kettle helm, nasal helm, horned helm, mail coif, fur hat, nightcap, baker's hat,
miner's helmet, tricorn, witch hat, kerchief, feather plume, flower crown, earrings...), **Religious** (monk cowl, nun's veil, wimple,
mitre, cardinal hat, skullcap, kippah, turban, headscarf, pilgrim hat, antler crown, halo, sun disc, holy symbol, cross pendant,
prayer beads, stole, rope belt, templar tabard, prayer shawl), **Clothes** (tabards, vest, bodice, fur mantle, ermine collar, ruff,
sash, shawl, smock, skirt, kilt, gambeson, chainmail, breastplate, pauldrons, aprons, braces, buttons, patches, pouches, keyring,
bandolier...), **On the back** (quiver, backpack, sword, shield, lute, firewood, sack, fishing net, hunting horn, scabbard), **Face**
(spectacles, monocle, freckles, scar, war paint, tattoo, masks...), and things for the free hand: **Farm** (bucket, egg basket,
chicken, wheat sheaf, milk pail, apples, piglet, carrots) and **Shop & trade** (scales, ledger, quill, scroll, coin bag, bread,
cheese, fish, potion, goblet, tray of mugs, key, candle, hand bell, flowers, scripture, censer, lantern, book, mug).
The full list is `ACC` (`src/3d/villagers.js`) and `WARD` (`src/3d/wardrobe.js`); a villager holds one free-hand thing at most.

The Builder's **Outfits** tab dresses a villager in one click (farmer, baker, blacksmith, knight, monk, nun, bishop, rabbi, imam and
about 50 more: `tools/npc-builder/kits.js`).

A new accessory goes into `ACC` in `src/3d/villagers.js` once, then any villager can wear it. Or make it in the NPC Builder's
**Accessory lab**: it writes a file in `accessories/` (`ACCESSORY({ name, slot, colour, make })`), which the build adds
to the library.

## Editing a boss (`bosses/<name>.js`)

| Part | What it does |
| --- | --- |
| `t` | The monster's code. **Don't change it.** |
| `personality` | A note for whoever writes their lines. The game doesn't show it. |
| `taunts` | `spawn` (they arrive), `hit` (first hit), `half` and `quarter` (health), `special` (a special attack starts), `kill` (they knock a player out), `death` (last words). |

Taunts are at least 6 s apart, and at most 2 bubbles show at once. A boss's stats live in the main game (`T` in
`src/data/monsters-dungeons.js`), not in its file.

## Adding a new villager

1. Copy a file in `npcs/` and give it a new name.
2. Change `id` to a short code nobody else uses (the build stops with a message if two files share one).
3. Set the name, spot, look and lines.
4. `npm run build`, then `npm test`, then look at them in the game.

A file sent from the game's villager maker is ready as it is: save it as `npcs/<its name>.js` (its `id` starts with `u`) and
do step 4.

A new villager stands, talks and has a Chat box straight away. A shop or a special screen for them still needs code in
`src/` (see `open(npc)` in `src/town/north-road-and-talking.js`, and `src/ui/shops.js`).

## Good to know

- Bubbles and walking are only on your own screen. Online, every player sees their own random lines, so they don't need
  to match.
- Players can turn bubbles off in Settings ("Speech bubbles").
- The files are JavaScript, so a missing comma or quote breaks the page. `npm test` catches that.
