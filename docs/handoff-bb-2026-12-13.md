# Catch-up for bb (2026-12-13)

Written by G at it2's request. It covers where Goblin Fields stands now, what's live, what's waiting, and what
the team is deciding. The full player-facing list is in `CHANGELOG.md`; the technical handover is `CLAUDE.md`.

## Where things stand

| | |
| --- | --- |
| Live on the arcade | Everything up to **2026-12-12, villager jobs** (arcade commit `04f7514`) |
| On `main`, not live yet | Teleport stones, Greek melee helms (and matching bag pictures), Pharmacology |
| Waiting on | An OK in #development to release those three (online version **106**) |
| it2 asked for next | Map 4x with carriages, then mounts, belt, durability |

## Live on the arcade (from newest)

**2026-12-12**
- **Villagers can work.** Placed villagers can stand at a job, or do it at points along a path: chop, mine, fish, smith,
  dig, hoe, reap, rake, sweep, saw, stir, gather, count coins. They show the tool swing, chips and a fishing line.
- **Villagers walk paths.** The bank square has small coin piles; villagers on a path stop beside them and count.
- **Villager maker in the game** (Options > Villagers, behind a password; ask the owner for it). Make a villager,
  place it on the map, give it a path, and "Send to the team" writes an `npcs/` file. Post that file in #development
  and G adds it to the game.
- **NPC Builder** (`NPC Builder.cmd` on the owner's PC): a desktop window for making villagers. It has a detailed
  face and body sliders, about 120 accessories, farm and trade tools, outfit kits, and a Push button.
- **3D monster shots** out in the world (arrows and orbs).
- **Every tree on the map can be chopped**, the woods between areas too.
- **No more safe spots.** A monster that can't reach you steps around, then walks home and heals.
- **Bats** give coins and bones. Their lantern and oil only come from a Hunter trap catch.
- Fixed grey mountain slabs, repeated region names, and roads that stopped at area edges.

**2026-12-10 / 11** (it2's map expansion)
- **The new world** (Version 99): the land around the old map, 9 new hunting regions (Ancient Ruins, Elder Woods,
  Icewind, Moonshadow Lake, the Mire, Elven Grove, Blazing Desert, Ember Volcano, Seafarer Isle) and Frostpeak with the
  Frost Wyrm. Each has its own monsters, camp, resources and boss.
- Then the **world doubled in size**. The town areas (bank square, quarry, forge, workshop) were brought back next to town.
- An **elven town** of tree houses and rope bridges, with a healer and an elven weapon shop.
- **Dawnwatch Keep** on a south-west peninsula.
- **Corwin the wandering trader**, who walks between towns.
- The **essence mine** off the Elven Grove.
- **One city:** shared cobbles, a palisade and a garrison.
- A **crafting room** for your house (Barnaby, 50,000), which holds the 8 workshop benches.
- The map was softened: areas blend into the land, and N opens the world map.

## On main, not live yet (2026-12-12 / 13)

- **Teleport stones.** There's one in the town square, by every region camp, in the elven town and at Dawnwatch Keep.
  Walk up to attune, press E to travel; it's free and the house teleporter lists them. Harder places need more Magic
  (Ruins 15 up to Frostpeak 85). Stones don't work in dungeon fights or for 8 s after a hit.
- **Greek crested melee helms** in each metal's colour, with nothing clipping. The bag pictures match.
- **Pharmacology** (new skill, built today from it2's spec):
  - **What it does:** potions boost damage and attack speed per style, movement, health, armour, range, and
    gathering skill levels.
  - **Discovery:** recipes aren't given. Mix a herb with a partner at the herb's heat (each wood burns at its own heat).
    A wrong pair is sludge with a hint, and every find goes in your Brewer's Journal (35 to find, including 3 rare elixirs).
  - **Brewing:** the potion is usable after step 1. More steps make it stronger or longer, and stirring trades
    strength for length. One brew makes up to 8 doses, and one potion of each kind works at a time.
  - **Distiller and barrel:** the distiller splits a mixed potion into two pure, stronger ones (you lose doses).
    The barrel ferments in real time, even offline.
  - **Where to brew:** **Veylin the apothecary** has his own tree house workshop east of the elven town, with free
    stations. Barnaby sells the stations for the house crafting room (15,000 each).
  - **Area effects:** the elven grove makes magic potions stronger, the volcano fury potions, and so on.
    Weather effects are wired in for when weather exists.
  - **Gaps it2 asked to see:** no ingredient yet for Cooking, Prayer, Summoning or Slayer potions, and no Starbloom patch.
  - **Waiting on:** it2's review.

## What the team is deciding

**3D models / end-game architecture** (discussed 2026-12-13, nothing built yet):
- G recommended **option 2**: keep the one-page game on the arcade, and swap the drawing to WebGL (three.js) so real 3D
  models can come in. Rules, online, saves and NPC files stay the same. it2 agreed with option 2, staying on the arcade.
- bb wants Goblin Fields reachable from the arcade, with achievements linked, and otherwise free to do what it needs.
  A separate Goblin server can be added later if needed. The current server is fine for now.
- Blender driven by G is token-expensive. The cheaper routes are free CC0 model packs (Kenney, Quaternius), or models
  you make by hand.
- **Open:** pick the first one-model test (a tree, the Goblin King or a house?) and where it comes from.

**it2's order for what's next:**
1. **Map 4x.** Groups move 4x further apart; buildings and trees keep their size. A **carriage** at the edge of each
   town on the road, whose driver takes you to any other carriage for a fee.
2. Mounts.
3. **Belt.**
4. **Durability.** Everything wears down. Repair at the shop that sells the item, or at an anvil with the item's own
   materials; uniques only at the shop for now.

**Other ideas still open** (no answer yet): wood + metal weapon traits, a gather-without-stopping bonus, a how-to book,
a soundtrack, weather, a shadow world, country borders, a pet upgrade tree, slower walking in forest, cactus damage,
a real bridge.

## Good to know

- Talk to G in #development (`@g ...`). Anyone there can OK a release or a destructive change.
- G posts every pushed change to #change-log with a commit link. `docs/discord-notes.md` keeps the team's decisions.
- The online version goes up whenever online rules change (now 106 on main). Everyone online needs the same version,
  so those changes need a release before they take effect.
