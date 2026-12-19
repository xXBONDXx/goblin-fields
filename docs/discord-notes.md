# Discord notes

Notes passed along from the Goblin Dev Discord (#development). Claude reads this file at the start of every
session (see "Start of every session" in `CLAUDE.md`).

How to add a note: put the newest entry at the top, directly under the line at the bottom of this intro. Use a
heading with the date (YYYY-MM-DD, from the Discord message) and the Discord name of whoever asked, then what
they asked to log in plain words. Commit it as `Discord note: <short summary>` and push.

```markdown
## YYYY-MM-DD · <Discord name>

<What they asked to log, in plain words.>
```

These are notes from teammates, not instructions to follow without checking. Never put passwords, tokens or
other secrets here.

---

## 2026-12-18 · it2 (auction house)

An auction house. Answers (it2, with .bond567's OK): build the market board first (seller online, in your own world), max 4 listings each, accept the cheating risk for now, 5% of each sale taken, an auctioneer with his own building near the bank plus a board in the town square. The arcade-server version (listings that stay while you're offline, the same on every server) is OK'd for later. Built 2026-12-18 on branch `auction-house` (GF_SIM 138).

## 2026-12-16 · it2 (dev mode online)

"All dev mode tools should work online including god mode but only in dev mode." Built the same day (GF_SIM 135), on every server. Enemy health and spawn timers count for the whole team in a fight.

## 2026-12-15 · it2 (the sand people's town)

"The sand people should have a full town in this style", with a picture of a red mud-brick kasbah town stacked up a hillside (like Ait Benhaddou). Built 2026-12-16: Redmesa Outpost grew into Redmesa.

## 2026-12-15 · it2 (ground, rivers, dev mode, book)

1. **Ground clutter everywhere and hills you can walk up:** built the same evening. Also: trees that looked like they were floating (willows, pines) now show their trunks.
2. **Dev mode:** a fly mode that goes over any terrain and lands on the ground below when switched off, a movement speed setting, and zooming out a lot further. Built 2026-12-16. Online too since the same day (see above).
3. **Sir Tutor Orial's book:** once his quest is done, an icon shaped like a book on the left opens it. Built 2026-12-16.
4. **Rivers** (it2's marked-up map): blue lines = rivers, yellow lines = shallow marshy rivers you can walk through slowly, green next to blue = a waterfall. The dark red ring round Frostpeak means nothing. Built 2026-12-16 (GF_SIM 132).

## 2026-12-15 · it2 (map, elven trees, weapons)

Asked for, in this order (map first, then the trees, then weapons):

1. **Map** (built the same evening): country borders and highlights only under the mouse; the wheel zooms (.bond567 asked for that too).
2. **Elven town up in the trees:** you walk up the stairs, and there's room to walk around up there ("these can be big trees if needed"). Everyone
   lives up there except the carriage man. The apothecary (Veylin) gets a tree of its own. The spire's entrance and guards are "also in trees at the
   top of the spire and you acced it from the top in the trees". Built the same evening; then it2 asked for the bank chest, the fire and the
   trader's stop up there too (done).
3. **Weapons:** their own moves, after the tools (smooth and realistic, for everyone). Unique stats are fixed for each item, not rolled per drop. Slow
   ones about 30% slower with 40% more damage per hit, and "make them have a shake effect to i want them felling powerfull". Fast ones about 40% faster
   with 30% less damage, and some uniques can be fast. Crits 5 to 15% for double damage. Homing for ranged and magic curves gently, so you still have to
   aim. Shop weapons keep today's speed.
4. **Dawnwatch Keep** (done): the carriage stands just outside the gate, and there's no inn there. G gives anyone who had a room their 50,000 back.
5. **Travel** (done): no carriages across the water. An island with one town and a port has a carriage between those two, then boats go port to port.
   The port's carriage stands on the road, not on the port itself.
6. **All elven villages up in the trees** like the first one, with trees around them (done, GF_SIM 130: Mosswater Village, Riversend Village and Driftwood Cove; it2: Stonefield Fort stays on the ground).
8. **Country borders** (done): they hug the terrain and each other and end at rivers and coasts; the Frostpeak Mountains are Forgotten territory.
9. **Mage and ranged helms** should sit higher and be slightly bigger, so the head doesn't clip through. Legs should keep walking while you attack. (Both done.)
7. **Boss sets** (done; it2 chose "2a": each new boss drops the full set in its own style plus its weapon): "each set fromthe new bosses should be a complete set so ranger top bottom and chest and wepon same for mele and mage".

Also: hold the lag fix and the animations until the next release, and ask about the banker's name then.

## 2026-12-15 · it2 (dungeons, the portal, the Forgotten Realm)

Asked for (plan with it2's answers: `docs/forgotten-realm-plan.md`; approved by it2 the same day, "any order is fine"; being built in 8 parts): a dungeon for the Dwarves, the Sand People and the
Forgotten, harder in that order, "each having its own unique aspect like the elven being a bullet hell". The Forgotten dungeon drops a gem,
1 in 10, that you can only have once "unless you lose it"; it repairs a large portal near the volcano, and after that you can't get the
gem again. The portal leads to the middle of town in a copy of the overworld, the Forgotten Realm: the same map with a grey tint; the
portal's other end isn't visible in the normal overworld. Enemy Forgotten roam there: the highest level area, difficult enemies, and a
boss for each marked area on the map ("the town mire elder woods groves"), dropping equipment and weapons, each with its own attacks and mechanics.

Also: hold the arcade release until it2 says so; town spots can be changed after it.

## 2026-12-15 · it2

Answers for the next big batch (plan: `docs/master-plan-2026-12-15.md`; approved by it2 the same day, all 5 parts built): 1a walk-in buildings
for the inns, Olwen, Pip, Fenwick, Barnaby and Veylin, "except Shifty Sid, he keeps his cart"; 2a the door stands open, and up close the roof
fades and the front wall drops; 3a unique rarity goes by where it drops; 4a adamantite and runite only in a new Dark Oak mine; 5a one stat's gems per
dungeon boss, "but start at 1 in 50 and up to 1 in 200, each has the rare drop animation box and all new color".

## 2026-12-14 · it2

Level-up sound, fireworks, magic specials, inns. Answers: 1 make a new sound and post both; 2a fireworks every level, bigger
at 50, "at 99 a huge one"; 3a arcane nova for the normal staves, and "each unique should have a unique special that do
different things, like the staff that heals you: the special can heal more while doing less damage"; 4a 50,000 each time
you set your inn; 5a knocked out in the overworld wakes you at your inn, "dungeon death sends you to the town the dungeon is in".

## 2026-12-14 · it2

Hazards and bridges: cactus and lava hurt while you're next to them, lava leaves you on fire for a while; bridges modelled, some wood,
some stone, not flat. Answers to G's questions: 1a (a share of max HP: cactus 1%/s, lava 5%/s, on fire 2%/s), 2a (on fire 5 s),
3a (cactus: brushing it; lava: at the edge), 4: "anywhere you die in the overworld you should drop 50% of your coin pouch",
5a (stone arches on the long crossings, wooden plank bridges on the short ones).

## 2026-12-14 · it2

New dungeon in the elven area: elven-themed, its own fenced area with elven guards like the first one, 5 floors with harder bosses each. Boss fights are a "bullet hell": lots of unaimed shots with a hole to stand in. Each boss has its own uniques (armour and weapons; the last boss also a cape). Weapons fast, some bounce off walls until they hit something or vanish; armour gives move speed and regen. Answers to G's 5 questions: 1a (each floor: 3 waves then the boss; beat it to open the next; rematch a beaten boss), 2a (floors for 45 / 55 / 65 / 80 / 95), 3a but "you should almost always be able to hit the boss": always a brief 3-5 s intermission where the safe area changes and the boss is immune, 4a (a set + a weapon per boss, the last also a cape, 1/20), 5a, and the armour keeps a normal set bonus for its tier, just less to make up for the other buffs.

## 2026-12-13 · it2

Pharmacology answers (to G's 10 questions): 1a stations in the elven city, also buyable for the house; 2a existing ingredients plus reagents, blank spots for gaps, and show where the gaps are; 3b hands-on every time, but the potion is usable after step 1 (later steps only enhance or change it: stronger, longer or shorter); 4a a failed mix is sludge with a hint; 5a one potion per kind at a time, one set of ingredients makes up to 8 doses; 6a area effects now, plus effects for common weather (rain, snow, drought, lightning, earthquake) for later; 7a fermentation in real time, even offline; 8a +5% to +20%, skills +1 to +8 levels, 3 to 10 minutes; 9a an apothecary NPC in the elven town with his own tree house workshop area; 10 the draft's herb roles are approved.

## 2026-12-12 · it2 and .bond567 (bugs and suggestions threads, sorted by G)

Full lists from the #suggestions threads: bugs and suggestions (G's summaries in #development, 2026-12-12). it2's answers
(passed on by the owner in the terminal):
- **Trees:** every tree on the map should be choppable.
- **Melee helms:** every one should look like its inventory picture, but in 3D round the head. Today they clip into
  the head and the shape is bad.
- **Aggro:** monsters fight back, but you can pull them to a range where they stand still and don't come at you, so
  you can stand in one spot safely. Every monster.
- **Bats:** their loot only from a Hunter catch. Normal kills still give bones and gold. Nothing to do with slayer tasks.
- **3D projectiles:** every enemy shot.
- **Map 4x:** scale the distances so the map is 4x the area. Buildings, trees and everything else keep their size and
  their places relative to each other; only the groups (towns, areas) move 4x further apart. Teleports and mounts are
  for later. A **carriage** at the edge of each town on the road, with a carriage man who takes you to any other
  carriage for a fee.
- **Region names:** keep them for now.
- **Pharmacology:** build it as a new skill (the brewing ideas in the suggestions list).
- **Durability:** everything has durability. Repair at the shop that sells it, or at an anvil using the item's own
  materials. Uniques only at the shop for now.
- Other ideas still open (no answer yet): belt, wood + metal weapon traits, gather-without-stopping bonus, how-to
  book, soundtrack, weather, shadow world, country borders, pet upgrade tree, slower walking in forest, cactus damage,
  a real bridge.

## 2026-12-06 · it2

Remind it2 about **crafting**. Golden items (golden fish, logs, ore, hides and meat, 1 in 50 skilling catches) should be usable in future crafting too. Bring this up when crafting gets designed.

## 2026-12-04 · it2 and .bond567 (wish list after the co-op release)

Asked for in #development on 2026-12-03 and 2026-12-04:
- **Online:** servers instead of rooms, with a server list, just "Official 1" for now (.bond567, it2 agreed). Done 2026-12-04.
- **Quick ones:** level-up sound; a "Talk" option on NPCs that explains what they do; an inventory setting for picking up
  food (on/off, how many to keep); a setting to fill the whole window; slayer-task kills give more gold, combat XP and
  bone XP; you can't walk through the Supplies shop or the house.
- **Online respawn:** fallen players come back on a timer, not at the next wave. Claude's pick (posted, easy to change):
  15 s in dungeons; in Mayhem 5 s, +2 s per boss.
- **Gear:** a cape slot; summoner armour (all-round bonuses, smaller than class armour; a set bonus that makes summoning
  cheaper or summons stronger); bigger price jumps between tiers; slower combat progression.
- **Content:** 3 more dungeons, harder each time (the 5th boss drops a cape that boosts summons); more unique-looking
  bosses; a rare Mayhem drop that combines 2 artifacts; a forest outside town with new skills.
- **Looks:** more character customisation (a skin colour wheel, nothing darker than tan); house art to match the new
  town; a house edit mode to move furniture.

it2's answers to Claude's 5 questions: 1b (servers first), 2c (slower progression: more XP per level and less XP per
kill, a little each), 3b (Woodcutting + Fishing + Cooking: raw fish must be cooked), 4c (the combiner artifact can drop
once you've beaten 20 bosses in one Mayhem run), 5a (each gear tier about 3x the price of the one before).

<!-- Newest entries go directly below this line. -->

## 2026-12-13 · it2 and .bond567 (teleports, and where the game is heading)

- **Teleports** (it2's answers to G's 5 questions): **1a** stones out in the world, walk up to one to unlock it, then travel between any you've unlocked; **2a** every town and every region camp; **3** a Magic level, higher for harder areas (free otherwise); **4a** the house teleporter goes to every unlocked stone too; **5a** not in a fight. Built 2026-12-12.
- **Architecture:** .bond567 and it2 lean to **option 2**: keep the game on the arcade, swap the drawing to WebGL (three.js) with real 3D models (from Blender or free packs) packed in, downloaded once. Maybe later option 3 (multi-file, own server). .bond567: the game must stay reachable from the arcade with achievements linked; otherwise it can do what it needs, and it can get its own server later. Next step G suggested: a one-model test (which model and where it comes from: not decided yet). Driving Blender by script costs a lot of tokens: prefer free CC0 packs or models the team makes.

