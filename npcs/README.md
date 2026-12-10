# NPC and boss files

Every villager has a file in `npcs/`, and every dungeon boss and mini-boss has one in `bosses/`. Change a file, then:

```
npm run build      packs src/game.html + npcs/ + bosses/ into index.html
npm test           checks the game (it fails if you forgot to build)
```

Commit the file **and** the new `index.html` together. Never edit `index.html` by hand: it's rebuilt from these files.

## Editing a villager (`npcs/<name>.js`)

Open any file (for example `smithy-brom.js`). The parts you'll change most:

| Part | What it does |
| --- | --- |
| `name`, `role` | The name and the line under it. `role` also shows on their screen. |
| `where` | `zone` and `x`, `y`: where they stand. The comment says which zone the number is. |
| `shape` | Body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro. |
| `title` | The heading at the top of their shop screen. |
| `look` | Their 3D clothes and colours: `top`, `bot` (trousers), `sk` (skin, `SKIN[0]` pale to `SKIN[4]` tan), `hair: {s: style, c: colour}`, `beard`, `helm`, `hood`, `cape`, `wp` (what they hold: `hammer`, `sword`, `axe`, `pick`, `spear`, `cleaver`, `dagger`...). |
| `move` | `{ type: 'stand' }`, `{ type: 'wander', radius: 60 }` or `{ type: 'route', path: [[x, y], [x, y]], wait: 3 }`. Walkers stop when you come close and never walk through walls. |
| `accessories` | Extras from the library, e.g. `['glasses', 'scarf #c03030']`. A colour after the name changes it. |
| `says` | Speech bubbles: `greet` (when you walk up), `idle` (every 20-40 s nearby), `night`, `levelUp`, `lowHp`, `taskDone`. `every: [8, 14]` changes the gap between random lines. Lines over ~30 letters wrap onto more lines. |
| `chat` | What they say when you click Chat, one line per click. |

**Don't change `id`**: saves, shops and the rest of the game find them by it.

### The accessories

Hats: `wide hat`, `top hat`, `cap`, `sou'wester`, `headband`, `wizard hat`, `crown`, `bandana`, `flower`.
Face: `glasses`, `eyepatch`, `moustache`, `soot`, `flour`.
Body: `apron`, `scarf`, `necklace`, `tool belt`, `satchel`.
In the other hand: `lantern`, `book`, `mug` (only for villagers who don't already hold something there).

A new accessory goes into `ACC` in `src/game.html` once, then any villager can wear it.

## Editing a boss (`bosses/<name>.js`)

| Part | What it does |
| --- | --- |
| `t` | The monster's code. **Don't change it.** |
| `personality` | A note for whoever writes their lines. The game doesn't show it. |
| `taunts` | `spawn` (they arrive), `hit` (first hit), `half` and `quarter` (health), `special` (a special attack starts), `kill` (they knock a player out), `death` (last words). |

Taunts are at least 6 s apart, and at most 2 bubbles show at once. A boss's stats live in the main game (`T` in
`src/game.html`), not in its file.

## Adding a new villager

1. Copy a file in `npcs/` and give it a new name.
2. Change `id` to a short code nobody else uses (the build stops with a message if two files share one).
3. Set the name, spot, look and lines.
4. `npm run build`, then `npm test`, then look at them in the game.

A new villager stands, talks and has a Chat box straight away. A shop or a special screen for them still needs code in
`src/game.html` (see `open(npc)` and the shop functions).

## Good to know

- Bubbles and walking are only on your own screen. Online, every player sees their own random lines, so they don't need
  to match.
- Players can turn bubbles off in Settings ("Speech bubbles").
- The files are JavaScript, so a missing comma or quote breaks the page. `npm test` catches that.
