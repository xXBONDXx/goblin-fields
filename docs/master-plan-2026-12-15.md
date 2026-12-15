# Master plan: walk-in buildings, unique fragments + repair, gem slots, Dark Oak mine, magma skilling boss

## Context
The owner (terminal) asked for a five-part batch:
1. Every functional building should work like Brom's and Elda's shops (walk in), inns included, with open doors and the inside visible from outside.
2. Uniques break down into fragments of 3 tiers (common, rare, legendary), and fragments repair uniques.
3. Each unique has 3 gem slots, set at a new crafting table. "Enhanced gems" are a new boss drop from specific dungeons: attack, magic, ranged, defence, attack speed, move speed, plus rarer weapon-specific gems that change the weapon's attack.
4. Move adamantite and runite to a new mine in the Dark Oak Forest; ore rocks deeper in the mine last longer.
5. On the town mine's last floor (zone 13), a fiery entrance leads to a skilling boss. You mine ore, smelt it and optionally craft it, then feed it to a magma monster. It gives a pet, and an equipment set that gives the mining, smithing and crafting set buffs at once, plus a speed buff.

Status: **waiting for approval, nothing is built yet.** it2 answered the design questions in #development on 2026-12-15: 1a (but Shifty Sid keeps his cart), 2a, 3a, 4a, 5a (but gems drop from 1 in 50 up to 1 in 200, each with the rare-drop box in an all-new colour). Each part is one commit, with GF_SIM bumped where the fight or walking changes; nothing is released without an OK.

## Part 1: walk-in buildings
Today only `IB` (src/game.html ~4452: `w`, `a`, `bk`) is walk-in. Collision is hard-coded per zone in `freeAt` (~8588) via `inTownBld` and `ibWalk`. Models are `ibWalls`/`ibRoof`/`ibClosed`, which branch on the ids, and `ibDraw` (~4603).

- **Make IB generic.** Add a `sty` (look: plaster, stone, wood) and a `dec` (decor kit: weapons, armour, vault, inn, food, general, curios, style, land, potions) to each entry. Move the id branches in `ibWalls` into a `IBDEC[dec]` table of decor builders, and the bank porch into its own `bk` flag.
- **Collision.** Replace `inTownBld` and the zone 7 rectangle with one `ibBlk(z,x,y)`: inside any IB box of zone z and not `ibWalk` means blocked. For world-coordinate buildings (inns), `innBlk` becomes "inside the inn box and not ibWalk" using the same helper in world coordinates (`z:-1`, coordinates in world units). Walking stays `+ - * /` only (online-safe), so bump GF_SIM to 112.
- **Inns.** `mkInns` gives each inn an IB-style entry (box from `INNSZ`, door on the side it faces). The innkeeper moves behind a counter inside (`kx,ky`). `innModel` becomes walls + roof from `ibWalls`/`ibRoof` with an `inn` decor (beds, hearth, tables).
- **New small shops** (answer 1a): Olwen (zone 5), Pip, Fenwick and Barnaby (zone 0), Veylin (zone 28 APO). **Shifty Sid keeps his cart** (it2) and isn't touched. Each shop is about 140x96, placed over the NPC's spot, with any stall there removed. The NPC file's `x`/`y` moves behind the counter. Check every spot against the town layout with screenshots, and move scenery that collides. The forge and workshop stay open halls.
- **Seeing inside** (answer 2a): the door is always drawn open, and the `'c'` dark opening box is removed so the floor and the lit inside show through the doorway. Add `ibNear(b)`: within about 90 px of the box, `ibDraw` uses the inside path (no roof, cutaway front walls) for everyone outside too, with a short fade (`b.cut` eases 0..1, show only). `ibSee` is relaxed so NPCs inside a near building are drawn.
- **Talking.** `near()` and `npcGo` already require the same building, so talking stays inside-only.

## Part 2: unique durability, fragments and repair
Today durability (`DURMAX`, `G.dur[id]`, `dur`, `works`, `wear`, `ugRepair` ~250) covers only the `UGEAR` skilling uniques, per id.

- **Rarity** (answer 3a, by where it drops). `URAR(id)` returns 0/1/2. Common: the bosses of the first 3 dungeons (Goblin Fields, Haunted Crypt, Ashen Forge), region-boss artifacts (`ARTS[].bd`) and the skilling uniques (`UGEAR`). Rare: dungeons 4-9 and spire floors 1-4. Legendary: the Dragon's Lair, spire floor 5 and the boss capes. The tier shows in the tooltip; the drop box colours stay as they are.
- **Durability for combat uniques.** Use the existing `G.dur` table keyed by id. Uniques worn or wielded lose 1 per fight won or lost, plus 1 per 50 hits (local, `mine(p)` only). A unique at 0 works like the plain tier below it: the kit uses no unique bonus, `WATK`/`wsp` are off, and the armour set bonus is dropped. `mkKit` reads `works(id)`, so the kit stays the only thing online sees (no new kit field).
- **Fragments.** New items `F:frag0`/`F:frag1`/`F:frag2` (Common, Rare and Legendary fragments, with icons in the `drawIcon` F branch). A unique breaks down into 3 + 2×tier fragments of its own tier. You break it down by right-clicking it at the new Gemsetter's bench (Part 3), and it asks first.
- **Repair.** At Brom (weapons), Elda (armour) or the bench: fragments of the item's own tier, cost = ceil(missing/DURMAX × 4). This reuses `ugRepair` UI patterns. The tooltip shows durability and tier.

## Part 3: gem slots and enhanced gems
- **Gems** are items `J:<kind>` with kinds: `atk` (melee +4% dmg), `mag` (+4%), `rng` (+4%), `def` (+3% dv all styles), `as` (+3%), `mv` (+3%), and weapon gems: `w:bounce` (+1 bounce), `w:arc` (wider melee arc), `w:fire` (hits ignite), `w:pierce` (+1 pierce), `w:split` (spell splits in 2). Every gem has an icon and a tooltip.
- **Drops** (answer 5a with it2's rates): a `GEMD` table, boss -> [gem, 1 in N]. Each player rolls their own in `rollDrops`, next to the normal boss drop (with `rnd()`, so it's in the sim: GF_SIM bump). A gem is an extra roll and never replaces the boss's own drop.

  | Boss of | Stat gem | Weapon gem |
  | --- | --- | --- |
  | Goblin Fields | Attack, 1 in 50 | - |
  | Haunted Crypt | Magic, 1 in 50 | - |
  | Ashen Forge | Ranged, 1 in 50 | - |
  | Frozen Caverns | Defence, 1 in 60 | - |
  | Webwood Hollow | Attack speed, 1 in 70 | - |
  | Sunken Temple | Move speed, 1 in 70 | - |
  | Desert Tomb | Magic, 1 in 50 | Fire, 1 in 125 |
  | Shadow Keep | Attack, 1 in 50 | Wide arc, 1 in 150 |
  | Storm Peaks | Ranged, 1 in 50 | Pierce, 1 in 150 |
  | The Dragon's Lair | Defence, 1 in 60 | Fire, 1 in 125 |
  | Spire floor 1 | Ranged, 1 in 50 | - |
  | Spire floor 2 | Magic, 1 in 50 | - |
  | Spire floor 3 | Attack speed, 1 in 70 | Wide arc, 1 in 150 |
  | Spire floor 4 | Move speed, 1 in 70 | Bounce, 1 in 175 |
  | Spire floor 5 | Defence, 1 in 60 | Split, 1 in 200 |

- **The drop box** (it2): every gem drops in the rare-drop box with its beam, sound and opening animation (`lootAdd` / `LBX`), in an all-new colour that nothing else uses: hot pink, `#ff4fa8` (taken today: blue pets, orange capes, white / green / purple boss items). `rareCol` returns it for every `J:` id, so the box, the log line and the win screen all match.
- **Same gem twice:** one unique can't hold two of the same gem. Taking a gem out is free.
- **Sockets.** Stored in `G.gem[id]=[k0,k1,k2]`, keyed by item id like `G.dur`. Only uniques get sockets, and weapon gems only go in weapons.
- **Gemsetter's bench.** It is a new station `WST.gem` at the workshop (zone 15) and house bench FURN 23 / `CBN`, with a `STVERB` and right-click (`stationRC`). The screen `GSU` (like `CUI`, `CUIR` rect) shows your uniques and 3 slots each. Click a gem to set it, and click a slot to take it back for free. Break down and repair also live here.
- **Effects.** `mkKit` adds `gemSum(k)` for the worn and wielded uniques into `dm[s]`, `dv[s]`, `as[s]`, `mv`, and the solo `dmgMul`/`atkSpd`/`moveSpd`. Weapon gems go into a new kit field `wg` (a bitmask, validated in `cleanKit` as an int 0..31). `fire()` reads `p.kit.wg` for bounce, arc, fire, pierce and split.

## Part 4: Dark Oak mine
- **New cave.** Zone 43, 3 floors (43, 44, 45), using the `CAVE`/`caveAt`/`caveUse` pattern. The entrance is a hill in the Dark Oak Forest (zone 18), placed away from `SHAFT`, solid via a hill in `wildBlk` like `EHILL`. Ropes work like the town mine, and lamp oil is used up as in zones 10-13.
- **Ore placement.**
  - Floor 1: adamantite + coal.
  - Floor 2: adamantite + runite + coal.
  - Floor 3: runite + adamantite.
- **Deeper rocks last longer.** A per-zone `VEINZ`: floor 1 gives `VEIN` 5, floor 2 gives 8, floor 3 gives 12, and the `veinCh` empty chance is ×1, ×.8, ×.6.
- **Removing them elsewhere** (answer 4a). Take `adamant`/`rune` out of `ROCKS[12]`, `[13]`, `[19]`, `[25]` and the `NRG` `rk:` lists, and replace them with mithril, gold or the region's rock. The town mine's floor 4 keeps mithril + gold + coal and gains the magma entrance (Part 5).
- **Docs.** Update `GUIDE` (the mining chapter) and the CHANGELOG.

## Part 5: the magma skilling boss
- **Arena.** Zone 46, "The Magma Hollow", reached from a fiery crack in zone 13 (`MAGX,MAGY`, glow plus embers, E to enter). It is a cave floor with lava pools, show only, plus a central Magma Behemoth model (3D, breathing glow).
- **Feeding.** Use E or right-click on it with ore, bars or smithed items in your bag. It eats one stack per click: ore 1 point, bar 3, smithed item 5 (per item, times the bar tier from `BARS` order, 1 to 6). Its "hunger" bar fills, and at 100% it erupts. Everyone nearby gets reward points (`G.mag`) and Mining, Smithing and Crafting XP, and there's a chance at the pet. This is local and solo-style like skilling (not in the lockstep fight), so it needs no GF_SIM bump.
- **Rewards** (a shop at the boss's keeper NPC `npcs/forgekeeper.js`):
  - The Magma set (helm/body/legs/boots? using the 3 ARMS pieces), `skill:1` with `s:'magma'`. `skB`/`skDbl`/`mSetN` treat `magma` as mine + smith + craft, and the set adds `mv:.10`.
  - The pet "Magma pup" in `PETS` (`sk` mine/smith/craft XP 3%), 1/200 per eruption.
- Add the pet and the set to `PETS`, `ARMS`, the collection log, the `GUIDE` chapter and the CHANGELOG.

## Order of work (one commit + push + changelog + #change-log each)
1. Part 4: the mine move (smallest, data-heavy).
2. Part 5: the magma boss.
3. Part 2: durability, fragments, rarity.
4. Part 3: gems + bench (needs part 2's rarity and bench).
5. Part 1: walk-in buildings (largest, visual; screenshot every building).

## Files
- `src/game.html` (all systems)
- `npcs/*.js` (NPC positions; the new forgekeeper)
- `tests/smoke.js` (new checks)
- `CHANGELOG.md`, `CLAUDE.md` ("What's next" and section notes), `docs/discord-notes.md`

## Verification
- Each part: `npm run build`, then `npm test`, `npm run test:online` and `npm run test:sync` (sync for GF_SIM changes). New smoke checks for each part:
  - Part 4: the mine has adamantite and runite, and they are gone from the old spots.
  - Part 5: feeding fills the bar, and an eruption gives points.
  - Part 2: break down gives fragments; repair restores durability; a 0-durability unique loses its bonus in the kit.
  - Part 3: setting a gem changes `mkKit`, and taking it out restores it.
  - Part 1: you can walk through each new door and get blocked by the walls; the inns' innkeeper can be talked to inside.
- Screenshots (playwright via the scratchpad shot scripts) of every new building from outside (cutaway near and far), the mine floors, the magma arena and the Gemsetter's screen, posted to it2 in Discord.
