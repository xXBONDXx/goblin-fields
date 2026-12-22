# Skilling tools (it2, 2026-12-22: "assets need updates like skilling equiptment axes pickaxes"; 1a 2a 3a 4a).
# Axes and pickaxes as held: the grip at the origin, the haft up +y. Same frame as wpn3's old shapes in src/3d/people.js,
# so they drop in where those were: an axe's blade points +x, a pickaxe's head lies along z.
# Bronze to rune (0-4) share one shape; their metal is slot 1 (the game gives AXEC / PICKC), with a little more detail
# each tier. The uniques (5-7: Jack's axes, Dorrin's pickaxes) each have their own shape and their own colours.
class_name ToolModels
extends RefCounted

const AXES := ["axe0", "axe1", "axe2", "axe3", "axe4", "axe5", "axe6", "axe7"]
const PICKS := ["pick0", "pick1", "pick2", "pick3", "pick4", "pick5", "pick6", "pick7"]
const ALL := AXES + PICKS

static func C(h: String) -> Color: return Color(h)

const WOOD := ["#8a5e34", "#7a5230", "#6a4628"]
const LEATHER := ["#5a3a22", "#4a2e1a"]
const DARK := "#3a3a40"
const BRASS := "#c8a050"

# the haft: a slightly bending wooden pole from y0 to y1, thinner at the top
static func haft(m: ML, y0: float, y1: float, r: float, cols: Array = WOOD) -> void:
	var cc: Array = []
	for c in cols: cc.append(C(c))
	m.pole(m.curve(Vector3(0, y0, 0), Vector3(0, y1, 0), Vector3(0.15, 0, 0), 4), [r * 1.1, r, r * 0.95, r * 0.9, r * 0.85], 7, cc, 0.9, true)

# a leather grip: bands with ridges between
static func grip(m: ML, y0: float, y1: float, r: float, n: int) -> void:
	for i in n:
		var a := y0 + (y1 - y0) * i / n; var b := a + (y1 - y0) / n * 0.8
		m.turned([a, a + 0.15, b - 0.15, b], [r, r * 1.25, r * 1.25, r], 7, [C(LEATHER[i % 2])])

# a metal ring round the haft
static func band(m: ML, y: float, r: float, col: Color) -> void:
	m.turned([y - 0.35, y - 0.25, y + 0.25, y + 0.35], [r, r * 1.35, r * 1.35, r], 8, [col])

static func pommel(m: ML, y: float, r: float, col: Color) -> void:
	m.turned([y - 0.9, y - 0.8, y - 0.2, y + 0.1], [0.2, r * 1.3, r * 1.4, r], 8, [col])

# ---- axes ----
static func axe_blade(m: ML, z: float) -> void:
	# one face's outline: the eye round the haft, then the blade flaring into a bearded edge
	var o := [Vector2(-1.3, 11.2), Vector2(1.0, 11.2), Vector2(2.6, 10.6), Vector2(4.4, 9.2), Vector2(5.6, 9.0), Vector2(6.0, 11.0),
		Vector2(6.1, 13.4), Vector2(5.8, 15.8), Vector2(5.2, 17.0), Vector2(3.8, 16.2), Vector2(2.4, 15.6), Vector2(-1.3, 15.6)]
	m.plate(o, -z, z, ML.GREY[1], 0.25)
	# the honed edge: a brighter strip along the front
	var e := [Vector2(5.0, 9.4), Vector2(5.6, 9.0), Vector2(6.0, 11.0), Vector2(6.1, 13.4), Vector2(5.8, 15.8), Vector2(5.2, 17.0), Vector2(4.8, 16.4), Vector2(5.3, 15.6), Vector2(5.5, 13.4), Vector2(5.4, 11.0)]
	m.plate(e, -z * 0.55, z * 0.55, ML.GREY[3])

static func axe_tier(t: int) -> ML:
	var m := ML.new(300 + t)
	haft(m, -2.5, 16.4, 0.72)
	m.slot = 1
	axe_blade(m, 0.55)
	# the poll behind the eye: a plain block, or a short spike from steel up
	if t >= 2:
		m.spike(Vector3(-1.2, 13.4, 0), Vector3(-3.6, 13.0, 0), 0.9, 4, ML.GREY[0], ML.GREY[2])
	else:
		m.box(Vector3(-2.2, 12.2, -0.65), Vector3(-1.2, 14.6, 0.65), ML.GREY[0])
	m.slot = 0
	var dk := C(DARK)
	if t >= 1:
		# rivets through the eye, both faces
		for s in [-1.0, 1.0]:
			m.orb(Vector3(0, 12.2, 0.62 * s), Vector3(0.32, 0.32, 0.18), dk)
			m.orb(Vector3(0, 14.6, 0.62 * s), Vector3(0.32, 0.32, 0.18), dk)
		pommel(m, -2.5, 0.75, dk)
	if t >= 2: grip(m, -1.8, 3.2, 0.78, 4)
	if t >= 3:
		# a brass collar under the head and an engraved line on the blade
		band(m, 10.6, 0.72, C(BRASS))
		for s in [-1.0, 1.0]:
			m.limb_box(Vector3(1.6, 11.4, 0.78 * s), Vector3(4.6, 10.2, 0.78 * s), 0.09, dk, false)
			m.limb_box(Vector3(1.6, 15.2, 0.78 * s), Vector3(4.2, 15.8, 0.78 * s), 0.09, dk, false)
	if t >= 4:
		# rune marks that glow, and a gem in the pommel
		var g := C("#7af0ff")
		for s in [-1.0, 1.0]:
			m.limb_box(Vector3(2.4, 12.0, 0.8 * s), Vector3(3.2, 13.6, 0.8 * s), 0.12, g)
			m.limb_box(Vector3(3.2, 13.6, 0.8 * s), Vector3(2.4, 14.6, 0.8 * s), 0.12, g)
			m.limb_box(Vector3(3.6, 12.4, 0.8 * s), Vector3(3.6, 14.4, 0.8 * s), 0.12, g)
		m.orb(Vector3(0, -3.5, 0), Vector3(0.55, 0.55, 0.55), g, true)
	return m

static func axe0() -> ML: return axe_tier(0)
static func axe1() -> ML: return axe_tier(1)
static func axe2() -> ML: return axe_tier(2)
static func axe3() -> ML: return axe_tier(3)
static func axe4() -> ML: return axe_tier(4)

# Timberwolf axe: a crescent blade, a wolf's head for the poll, fur bound round the top of the haft
static func axe5() -> ML:
	var m := ML.new(305)
	haft(m, -2.5, 16.4, 0.72, ["#5a4030", "#4a3424", "#3e2c1e"])
	var st := C("#b8b8be"); var gd := C("#c8a040")
	var o := [Vector2(-1.2, 11.0), Vector2(1.2, 11.0), Vector2(3.0, 9.6), Vector2(4.6, 7.6), Vector2(6.0, 7.0), Vector2(5.4, 9.4),
		Vector2(6.4, 12.0), Vector2(6.6, 14.0), Vector2(6.0, 16.6), Vector2(6.6, 19.0), Vector2(5.0, 18.4), Vector2(3.0, 16.4), Vector2(-1.2, 15.8)]
	m.plate(o, -0.55, 0.55, st, 0.25)
	# the gold inlay of a fang along the blade
	m.plate([Vector2(1.6, 12.2), Vector2(4.8, 10.2), Vector2(5.2, 13.4), Vector2(4.6, 16.0), Vector2(1.6, 14.8)], -0.68, 0.68, gd)
	# the wolf: muzzle, head, ears, amber eyes
	var fr := C("#8a8a92")
	m.orb(Vector3(-2.2, 13.4, 0), Vector3(1.4, 1.5, 1.1), fr)
	m.spike(Vector3(-2.8, 13.0, 0), Vector3(-5.4, 12.4, 0), 0.85, 6, fr, C("#6a6a72"))
	m.orb(Vector3(-5.4, 12.5, 0), Vector3(0.35, 0.3, 0.3), C("#202020"))
	for s in [-1.0, 1.0]:
		m.spike(Vector3(-1.9, 14.4, 0.5 * s), Vector3(-1.6, 16.4, 0.7 * s), 0.5, 4, fr, C("#5a5a62"))
		m.orb(Vector3(-3.0, 13.9, 0.75 * s), Vector3(0.22, 0.18, 0.12), C("#ffb020"), true)
	# fur and a thong binding
	for i in 6:
		var a := TAU * i / 6
		m.clump(Vector3(cos(a) * 0.7, 9.2 + (i % 2) * 0.5, sin(a) * 0.7), 0.75, 1.4, [C("#9a9aa2"), C("#7a7a84")], Vector3(0, 9.4, 0), 1.0, 0, 0.35)
	band(m, 8.0, 0.72, C("#3a2a1a"))
	grip(m, -1.8, 3.2, 0.78, 4)
	pommel(m, -2.5, 0.75, gd)
	return m

# Ironbark axe: two blades of dark iron with bark grain, the haft wrapped in living bark, a few leaves
static func axe6() -> ML:
	var m := ML.new(306)
	m.pole(m.curve(Vector3(0, -2.5, 0), Vector3(0, 16.4, 0), Vector3(0.2, 0, 0.1), 5), [0.95, 0.9, 0.85, 0.85, 0.8, 0.75], 8, [C("#5a4a36"), C("#4a3c2c"), C("#6a5840")], 0.85, true, 0.25)
	var ir := C("#4a5a3a"); var hi := C("#8aa06a")
	for s in [1.0, -1.0]:
		var o := [Vector2(0.8 * s, 11.0), Vector2(2.6 * s, 10.2), Vector2(4.6 * s, 8.8), Vector2(5.6 * s, 10.6), Vector2(5.9 * s, 13.4),
			Vector2(5.4 * s, 16.4), Vector2(4.4 * s, 17.4), Vector2(2.6 * s, 15.8), Vector2(0.8 * s, 15.6)]
		m.plate(o, -0.6, 0.6, ir, 0.3)
		m.plate([Vector2(5.0 * s, 9.6), Vector2(5.6 * s, 10.6), Vector2(5.9 * s, 13.4), Vector2(5.4 * s, 16.4), Vector2(5.0 * s, 16.6), Vector2(5.3 * s, 13.4), Vector2(5.1 * s, 10.6)], -0.35, 0.35, hi)
		# grain lines
		for k in 3:
			var y := 11.6 + k * 1.4
			for z in [-0.74, 0.74]:
				m.limb_box(Vector3(1.4 * s, y, z), Vector3(4.4 * s, y + 0.3 - k * 0.2, z), 0.1, C("#2e3a24"), false)
	m.box(Vector3(-1.1, 10.8, -1.0), Vector3(1.1, 15.8, 1.0), C("#3a3428"))
	for l in [[Vector3(0.4, 7.0, 0.6), Vector3(2.4, 8.4, 1.4)], [Vector3(-0.4, 5.0, -0.6), Vector3(-2.2, 6.0, -1.6)], [Vector3(0.6, 17.2, 0.2), Vector3(1.6, 19.0, 0.8)]]:
		Props.leaf(m, l[0], (l[1] - l[0]).normalized(), 2.0, 0.7, C("#5a9a3a"))
	grip(m, -1.8, 3.2, 0.92, 4)
	return m

# Worldroot axe: roots twisting up into a haft that grips a glowing violet crystal blade
static func axe7() -> ML:
	var m := ML.new(307)
	var rt := [C("#6a4a3a"), C("#5a3c2e"), C("#4a3024")]
	for k in 3:
		var a0 := TAU * k / 3
		var P: Array = []
		for i in 9:
			var y := -2.5 + i * 2.2; var a := a0 + i * 0.7
			P.append(Vector3(cos(a) * 0.45, y, sin(a) * 0.45))
		m.pole(P, [0.5, 0.48, 0.46, 0.44, 0.42, 0.4, 0.38, 0.34, 0.28], 5, rt, 0.9, true)
	var cr := C("#a060e0"); var cg := C("#d8a8ff")
	var o := [Vector2(0.6, 10.6), Vector2(2.8, 9.4), Vector2(5.2, 7.8), Vector2(6.4, 10.4), Vector2(6.8, 13.4), Vector2(6.2, 16.8),
		Vector2(4.8, 18.6), Vector2(2.8, 16.4), Vector2(0.6, 16.0)]
	m.plate(o, -0.6, 0.6, cr, 0.45)
	m.plate([Vector2(2.2, 11.4), Vector2(4.8, 10.0), Vector2(5.6, 13.4), Vector2(4.6, 16.6), Vector2(2.2, 15.2)], -0.75, 0.75, cg, 0.0, true)
	# roots curling over the crystal, and a seed on the back
	for s in [-1.0, 1.0]:
		m.spike(Vector3(0.2, 10.6, 0.4 * s), Vector3(3.6, 9.4, 0.8 * s), 0.35, 4, rt[0], rt[2], Vector3(0, -0.8, 0), 3)
		m.spike(Vector3(0.2, 16.0, 0.4 * s), Vector3(3.2, 17.4, 0.8 * s), 0.35, 4, rt[0], rt[2], Vector3(0, 0.6, 0), 3)
	m.orb(Vector3(-1.6, 13.4, 0), Vector3(1.2, 1.5, 1.0), C("#5a3c2e"))
	m.orb(Vector3(-2.3, 13.4, 0), Vector3(0.45, 0.6, 0.45), C("#b8f080"), true)
	grip(m, -1.8, 3.2, 0.92, 4)
	return m

# ---- pickaxes ----
# the head across the haft's top: two tines curving down to points, metal in slot 1
static func pick_head(m: ML, y: float, L: float, r: float, c0: Color, c1: Color) -> void:
	for s in [-1.0, 1.0]:
		m.spike(Vector3(0, y, 0), Vector3(0, y - 2.4, L * s), r, 6, c0, c1, Vector3(0, 2.0, 0), 5)

static func pick_tier(t: int) -> ML:
	var m := ML.new(320 + t)
	haft(m, -2.5, 15.6, 0.72)
	m.slot = 1
	pick_head(m, 13.8, 7.2, 1.05, ML.GREY[1], ML.GREY[3])
	m.box(Vector3(-1.1, 12.4, -1.3), Vector3(1.1, 15.2, 1.3), ML.GREY[0])
	m.slot = 0
	var dk := C(DARK)
	if t >= 1:
		for s in [-1.0, 1.0]:
			m.orb(Vector3(1.15 * s, 13.8, 0), Vector3(0.18, 0.34, 0.34), dk)
		pommel(m, -2.5, 0.75, dk)
	if t >= 2: grip(m, -1.8, 3.2, 0.78, 4)
	if t >= 3:
		band(m, 11.9, 0.72, C(BRASS))
		band(m, 15.6, 0.6, C(BRASS))
	if t >= 4:
		var g := C("#7af0ff")
		for s in [-1.0, 1.0]:
			m.limb_box(Vector3(1.16 * s, 12.8, -0.8), Vector3(1.16 * s, 14.8, 0.8), 0.12, g)
			m.limb_box(Vector3(1.16 * s, 14.8, -0.8), Vector3(1.16 * s, 12.8, 0.8), 0.12, g)
		m.orb(Vector3(0, -3.5, 0), Vector3(0.55, 0.55, 0.55), g, true)
	return m

static func pick0() -> ML: return pick_tier(0)
static func pick1() -> ML: return pick_tier(1)
static func pick2() -> ML: return pick_tier(2)
static func pick3() -> ML: return pick_tier(3)
static func pick4() -> ML: return pick_tier(4)

# Goldvein pickaxe: a dark stone-black head with glowing gold veins, a gold nugget set in its socket
static func pick5() -> ML:
	var m := ML.new(325)
	haft(m, -2.5, 15.6, 0.72, ["#6a4a2a", "#5a3e22", "#4a321c"])
	var bk := C("#3a3430"); var gd := C("#e8c020")
	pick_head(m, 13.8, 7.6, 1.15, bk, C("#5a5048"))
	# gold tips
	for s in [-1.0, 1.0]:
		m.spike(Vector3(0, 12.4, 5.4 * s), Vector3(0, 11.4, 7.7 * s), 0.55, 5, gd, C("#fff0a0"), Vector3(0, 0.5, 0), 2)
		m.limb_box(Vector3(0.5, 14.4, 0.8 * s), Vector3(0.45, 13.6, 4.4 * s), 0.13, gd)
		m.limb_box(Vector3(-0.5, 14.0, 1.4 * s), Vector3(-0.45, 13.0, 3.8 * s), 0.11, gd)
	m.box(Vector3(-1.2, 12.3, -1.4), Vector3(1.2, 15.3, 1.4), bk)
	m.orb(Vector3(1.25, 13.8, 0), Vector3(0.3, 0.75, 0.75), gd, true)
	m.orb(Vector3(-1.25, 13.8, 0), Vector3(0.3, 0.75, 0.75), gd, true)
	band(m, 11.9, 0.72, gd)
	grip(m, -1.8, 3.2, 0.78, 4)
	pommel(m, -2.5, 0.75, gd)
	return m

# Deepdelver pickaxe: dwarven work, a pick on one side and a heavy hammer on the other, green steel with brass knotwork
static func pick6() -> ML:
	var m := ML.new(326)
	haft(m, -2.5, 15.8, 0.78, ["#5a3a22", "#4a2e1a", "#3e2616"])
	var gr := C("#3aa060"); var gh := C("#8ae0a8"); var br := C(BRASS)
	m.spike(Vector3(0, 13.8, 0.8), Vector3(0, 11.2, 7.6), 1.2, 6, gr, gh, Vector3(0, 2.2, 0), 5)
	m.box(Vector3(-1.5, 12.3, -5.2), Vector3(1.5, 15.3, -1.2), gr)
	m.box(Vector3(-1.7, 12.1, -5.8), Vector3(1.7, 15.5, -5.2), C("#2e7a48"))
	m.box(Vector3(-1.3, 12.2, -1.3), Vector3(1.3, 15.4, 1.3), C("#2e7a48"))
	for z in [-4.4, -2.0]:
		m.box(Vector3(-1.6, 12.2, z - 0.3), Vector3(1.6, 15.4, z + 0.3), br)
	for s in [-1.0, 1.0]:
		m.orb(Vector3(1.35 * s, 13.8, 0), Vector3(0.2, 0.55, 0.55), br)
	band(m, 11.7, 0.78, br); band(m, 8.0, 0.78, br); band(m, 4.2, 0.78, br)
	grip(m, -1.8, 3.2, 0.84, 4)
	pommel(m, -2.5, 0.85, br)
	return m

# Runebreaker pickaxe: black iron, two red crystal tines that glow, runes down the head and haft
static func pick7() -> ML:
	var m := ML.new(327)
	haft(m, -2.5, 15.6, 0.72, ["#3a2a26", "#2e221e", "#261c18"])
	var ir := C("#2a2a30"); var rd := C("#e04060"); var rg := C("#ff90a8")
	m.box(Vector3(-1.2, 12.2, -2.0), Vector3(1.2, 15.4, 2.0), ir)
	for s in [-1.0, 1.0]:
		m.spike(Vector3(0, 13.8, 1.8 * s), Vector3(0, 11.0, 7.8 * s), 1.1, 6, rd, rg, Vector3(0, 2.0, 0), 5, true)
		m.box(Vector3(-1.35, 12.0, 1.8 * s - 0.25), Vector3(1.35, 15.6, 1.8 * s + 0.25), C("#18181c"))
		m.limb_box(Vector3(1.24 * s, 12.8, -1.0), Vector3(1.24 * s, 14.8, 0.0), 0.12, rg)
		m.limb_box(Vector3(1.24 * s, 14.8, 0.0), Vector3(1.24 * s, 12.8, 1.0), 0.12, rg)
	for y in [6.0, 8.0, 10.0]:
		m.limb_box(Vector3(0.76, y, 0), Vector3(0.76, y + 1.2, 0), 0.1, rd)
	band(m, 11.7, 0.72, ir)
	grip(m, -1.8, 3.2, 0.78, 4)
	pommel(m, -2.5, 0.75, ir)
	m.orb(Vector3(0, -3.5, 0), Vector3(0.5, 0.5, 0.5), rd, true)
	return m
