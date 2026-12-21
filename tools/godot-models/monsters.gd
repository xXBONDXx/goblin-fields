# The dungeon monsters and bosses (list 9), as parts: the game puts them together at the joints in every pose (hum3 and the
# beasts' builders read them: src/3d/people.js, player-and-monsters.js). Units are a figure of normal size: the game scales it.
#   leg / arm: the right one, its joint at 0, hanging straight down (the game mirrors it, and bends it in the middle)
#   armL / legL: only when the left one is different;  body: where it stands (feet at 0), with the belt, tail and robe tops
#   robe: the skirt (it swings with the walk);  head: its middle at 0;  cape: hanging from the shoulders at 0
#   wing: the right one, its joint at 0;  wpn: the grip at 0, pointing up;  off: what the left hand holds (in the arm's space)
class_name Monsters
extends RefCounted

# the joints of a two-legged figure, worked out as in hum3
class Fig:
	var k := 1.0
	var L := 12.0 # hip height
	var T0 := 11.0 # the trunk's bottom
	var T1 := 22.0 # shoulders
	var HR := 5.4 # the head's radius
	var HY := 26.4 # its middle
	var al := 9.0 # arm length (the hand is at -al - 1)
	func _init(o: Dictionary = {}) -> void:
		k = o.get("th", 1.0); L = 12.0 * o.get("lg", 1.0); T0 = L - 1.0; T1 = L + 10.0 * o.get("tl", 1.0)
		HR = 5.4 * o.get("hs", 1.0); HY = T1 + 4.4 * o.get("hs", 1.0) + o.get("neck", 0.0); al = 9.0 * o.get("al", 1.0)

static func h(s: String) -> Color:
	return Color(s)

static func dk(c: Color, k: float) -> Color:
	return Color(minf(1, c.r * k), minf(1, c.g * k), minf(1, c.b * k))

static func v(x: float, y: float, z: float) -> Vector3:
	return Vector3(x, y, z)

static func m(seed_: int = 3) -> ML:
	return ML.new(seed_)

# speckle a colour by a noise, so big plain parts aren't flat (skin, stone, hide)
static func mottle(c2: Color, amt: float, f: float = 1.0) -> Callable:
	var n := FastNoiseLite.new(); n.seed = 11; n.frequency = 0.16 * f
	return func(p: Vector3, _n: Vector3, c: Color) -> Color:
		if ML.KEY: return dk(c, 1.0 - 0.3 * clampf(n.get_noise_3dv(p * 2.0) * 1.6 + 0.1, 0.0, 1.0) * amt)
		return c.lerp(c2, clampf(n.get_noise_3dv(p * 2.0) * 1.6 + 0.1, 0.0, 1.0) * amt)

# a glowing or plain eye with a dark slit or round pupil, looking along +z
static func eye(q: ML, c: Vector3, r: float, col: Color, glow: bool, pupil: float = 0.4, slit: bool = false) -> void:
	q.orb(c, Vector3(r, r, r * 0.7), col, glow)
	if pupil > 0.0:
		var w := r * pupil * (0.55 if slit else 1.0); var hh := r * (0.85 if slit else pupil)
		q.plate([Vector2(c.x - w, c.y), Vector2(c.x, c.y - hh), Vector2(c.x + w, c.y), Vector2(c.x, c.y + hh)], c.z + r * 0.55, c.z + r * 0.78, h("#140c06"))

# ---- a goblin: big ears, a hooked nose, a grin full of teeth, patched leathers ----
static func goblin() -> Dictionary:
	var F := Fig.new({"lg": 0.75, "hs": 1.05}); var sk := h("#5aa83a"); var sd := h("#3f7f2a"); var sl := h("#86c45a"); var le := h("#6a4a2a"); var ld := h("#46301a"); var pink := h("#a8744e")
	var D := {}
	# head
	var s := Sculpt.new(); s.tone = mottle(sd, 0.35)
	s.ball(v(0, 0.7, -0.2), v(5.0, 4.5, 4.9), sk)
	s.ball(v(0, -2.6, 1.5), v(3.7, 2.3, 3.4), sk, 1.5)
	s.limb(v(-3.0, 1.9, 4.0), v(0, 1.2, 4.9), 0.95, 0.8, sd, 0.8); s.limb(v(3.0, 1.9, 4.0), v(0, 1.2, 4.9), 0.95, 0.8, sd, 0.8)
	for d in [-1, 1]:
		s.ball(v(d * 3.4, -1.0, 3.0), v(1.5, 1.2, 1.4), sl, 1.0)
		s.ball(v(d * 1.9, 0.4, 5.1), v(1.35, 1.1, 1.0), sd, 0.3, Basis.IDENTITY, -1)
		# ears: long leaves, hollow and pink inside
		var b := Sculpt.turn(0, d * 0.35, d * 0.3)
		s.ball(v(d * 7.2, 1.3, -1.3), v(4.2, 2.1, 1.05), sk, 0.9, b); s.limb(v(d * 8.6, 1.9, -1.8), v(d * 13.6, 3.9, -3.4), 1.35, 0.5, sk, 0.9)
		s.ball(v(d * 7.6, 1.5, -0.3), v(3.6, 1.2, 0.75), pink, 0.3, b, -1)
	s.limb(v(0, 0.3, 4.6), v(0, -1.0, 7.7), 1.0, 1.15, sl, 0.7); s.limb(v(0, -1.0, 7.7), v(0, -2.2, 8.1), 0.95, 0.5, sl, 0.5)
	for d in [-1, 1]: s.ball(v(d * 0.95, -1.3, 7.0), v(0.7, 0.55, 0.8), sk, 0.3)
	s.block(v(0, -3.0, 4.6), v(2.5, 0.45, 1.2), 0.3, h("#2a120c"), 0.25, Basis.IDENTITY, -1)
	var q := m(); s.bake(q, 0.86)
	for d in [-1, 1]:
		eye(q, v(d * 1.9, 0.45, 4.35), 1.05, h("#ffd030"), true, 0.42, true)
		q.spike(v(d * 1.5, -3.5, 5.0), v(d * 1.65, -2.1, 5.35), 0.42, 4, h("#f0ead0"), h("#fffbe8"))
		q.spike(v(d * 0.5, -2.6, 5.15), v(d * 0.5, -3.4, 5.2), 0.3, 4, h("#f0ead0"), h("#fffbe8"))
	# a ragged leather cap with a stitched seam
	var c := Sculpt.new(); c.ball(v(0, 1.6, -0.8), v(5.35, 4.3, 5.2), ld, 0.3); c.block(v(0, -1.4, 1.6), v(9, 4.0, 9), 0.2, le, 0.2, Sculpt.turn(0.2, 0, 0), -1); c.tone = mottle(le, 0.7)
	c.bake(q, 1.15)
	for i in 4: q.box(v(-0.6, 5.55 - i * i * 0.13, 1.6 - i * 1.7), v(0.6, 5.95 - i * i * 0.13, 2.0 - i * 1.7), h("#c8a870"))
	D["head"] = q
	# body: a hunched pot belly under a patched jerkin
	s = Sculpt.new(); var T0 := F.T0; var T1 := F.T1
	s.ball(v(0, T0 + 3.2, 0.7), v(4.9, 4.3, 3.9), le, 1.5); s.ball(v(0, T1 - 2.8, -0.2), v(5.1, 3.4, 3.2), le, 2.0)
	s.limb(v(0, T1 - 1.5, 0.2), v(0, T1 + 2, 0.8), 2.2, 1.9, sk, 0.6)
	s.limb(v(0, T1 - 1.2, 3.1), v(0, T1 - 4.6, 4.0), 1.3, 0.4, sk, 0.3)
	s.tone = mottle(ld, 0.55); s.paint(v(2.6, T0 + 5.2, 3.6), v(1.7, 1.6, 2.0), h("#8a6a3e"))
	q = m(); s.bake(q, 1.2)
	q.turned([T0 - 0.2, T0 + 0.1, T0 + 1.9, T0 + 2.2], [4.6, 5.3, 5.35, 4.8], 14, [h("#2a1c10"), h("#3a2614"), h("#2a1c10")], 0.82)
	q.box(v(-1.3, T0 - 0.2, 4.0), v(1.3, T0 + 2.4, 4.75), h("#b08a3a")); q.box(v(-0.6, T0 + 0.5, 4.6), v(0.6, T0 + 1.7, 4.9), h("#3a2614"))
	for i in 9: # the ragged hem
		var a := TAU * i / 9.0; q.spike(v(cos(a) * 4.7, T0 + 0.4, sin(a) * 3.9), v(cos(a) * 5.1, T0 - 2.4 - (i * 7 % 3) * 0.6, sin(a) * 4.3), 1.7, 4, le, ld)
	for i in 3: q.box(v(-1.5 + i * 0.3, T1 - 5.6 - i * 1.4, 4.0 + i * 0.25), v(1.0 + i * 0.1, T1 - 5.3 - i * 1.4, 4.75 + i * 0.12), h("#c8a870"))
	q.box(v(3.6, T0 - 1.2, 1.4), v(5.9, T0 + 1.2, 3.8), h("#7a5a30")); q.box(v(3.5, T0 + 0.6, 1.3), v(6.0, T0 + 1.5, 3.9), h("#5a3e20"))
	D["body"] = q
	# arm: thin, with a bony elbow, a wrapped wrist and clawed fingers
	s = Sculpt.new(); s.tone = mottle(sd, 0.3)
	s.ball(v(0, -0.6, 0), v(2.1, 1.9, 1.9), le, 0.6); s.limb(v(0, -1, 0), v(0, -4.8, 0), 1.45, 1.2, sk, 0.6); s.limb(v(0, -4.8, 0), v(0, -8.6, 0), 1.4, 1.1, sk, 0.5)
	s.ball(v(0, -10, 0.2), v(1.5, 1.5, 1.3), sk, 0.6)
	for i in 3: s.limb(v(-0.9 + i * 0.9, -10.6, 0.9), v(-0.9 + i * 0.9, -11.3, 0.1), 0.6, 0.5, sl, 0.2)
	q = m(); s.bake(q, 0.86); q.turned([-8.9, -8.8, -6.9, -6.8], [1.2, 1.6, 1.65, 1.2], 8, [le, ld, le])
	for i in 3: q.spike(v(-0.9 + i * 0.9, -11.6, 0.3), v(-0.9 + i * 0.9, -12.5, 0.5), 0.32, 4, h("#d8d0a8"), h("#f0ead0"))
	D["arm"] = q
	# leg: bandy, in a floppy boot with a cuff
	s = Sculpt.new(); s.tone = mottle(sd, 0.3); var bt := h("#4a3218")
	s.limb(v(0, 0, 0), v(0, -4.4, 0.2), 2.0, 1.45, ld, 0.6); s.limb(v(0, -4.4, 0.2), v(0, -7, 0), 1.5, 1.2, sk, 0.5)
	s.ball(v(0, -7.7, 0.9), v(1.9, 1.4, 3.0), bt, 0.5); s.ball(v(0, -7.6, 3.4), v(1.4, 1.2, 1.3), bt, 0.6); s.limb(v(0, -6.0, 0), v(0, -7.4, 0), 1.7, 1.6, bt, 0.3); s.block(v(0, -10.3, 0), v(5, 1.35, 6), 0.1, bt, 0.1, Basis.IDENTITY, -1)
	q = m(); s.bake(q, 0.95); q.turned([-6.6, -6.5, -5.2, -5.1], [1.5, 2.15, 2.2, 1.4], 8, [ld, h("#6a4a28"), ld])
	D["leg"] = q
	# a notched, rusty dagger
	q = m(); q.turned([-1.7, -1.6, 1.5, 1.6], [0.2, 0.55, 0.5, 0.2], 6, [h("#7a5a30"), h("#4a2a10"), h("#7a5a30")]); q.orb(v(0, -1.9, 0), v(0.75, 0.75, 0.75), h("#7a7a80"))
	q.plate([Vector2(-1.9, 1.5), Vector2(1.9, 1.5), Vector2(2.3, 2.5), Vector2(0, 2.2), Vector2(-2.3, 2.5)], -0.55, 0.55, h("#8a7a5a"))
	q.plate([Vector2(-1.0, 2.2), Vector2(1.0, 2.2), Vector2(1.25, 5.5), Vector2(0.8, 6.1), Vector2(1.2, 6.8), Vector2(0.9, 9.4), Vector2(-0.3, 12.0), Vector2(-1.1, 8.6)], -0.12, 0.12, h("#c4c8cc"), 0.28)
	D["wpn"] = q
	return D

const BONE := "#e8e4d0"

# a skeleton's bones, used by every skeleton. hood / helm go on top. bc: bone colour
static func skull(bc: Color, ec: Color, horn: bool = false) -> ML:
	var s := Sculpt.new(); var bd := dk(bc, 0.78); s.tone = mottle(dk(bc, 0.86), 0.6); s.grain = 0.02
	s.ball(v(0, 1.1, -0.5), v(4.1, 3.8, 4.4), bc); s.ball(v(0, -1.0, 2.4), v(2.7, 1.9, 1.8), bc, 1.2)
	for d in [-1, 1]:
		s.limb(v(d * 3.3, -0.7, 1.8), v(d * 2.0, -1.0, 3.4), 0.65, 0.8, bc, 0.4)
		s.limb(v(d * 3.1, 1.6, 2.9), v(d * 0.5, 1.2, 3.9), 0.6, 0.6, bc, 0.5)
		s.ball(v(d * 1.65, 0.1, 3.9), v(1.2, 1.15, 1.5), h("#17100c"), 0.25, Basis.IDENTITY, -1)
	s.ball(v(0, -1.35, 4.2), v(0.55, 0.8, 0.9), h("#17100c"), 0.15, Basis.IDENTITY, -1)
	# the jaw, a little open
	s.limb(v(-2.7, -1.9, 0.6), v(-1.4, -4.0, 3.0), 0.65, 0.75, bd, 0.3); s.limb(v(2.7, -1.9, 0.6), v(1.4, -4.0, 3.0), 0.65, 0.75, bd, 0.3); s.limb(v(-1.4, -4.1, 3.0), v(1.4, -4.1, 3.0), 0.75, 0.75, bd, 0.3)
	var q := m(); s.bake(q, 0.8)
	for i in 5: q.box(v(-1.6 + i * 0.68, -3.0, 3.6), v(-1.08 + i * 0.68, -2.3, 4.15), h("#fbf6e0")); q.box(v(-1.6 + i * 0.68, -3.7, 3.4), v(-1.08 + i * 0.68, -3.15, 3.85), h("#efe8cc"))
	for d in [-1, 1]: q.orb(v(d * 1.65, 0.1, 3.0), v(0.72, 0.72, 0.6), ec, true)
	if horn:
		for d in [-1, 1]: q.spike(v(d * 3.0, 3.6, 0.6), v(d * 6.0, 8.2, 1.6), 1.3, 7, h("#8a7a5a"), h("#f0e8cc"), v(d * 1.6, -0.8, 0), 4)
	return q

static func bones(F: Fig, bc: Color) -> Dictionary:
	var D := {}; var T0 := F.T0; var T1 := F.T1; var bd := dk(bc, 0.8)
	var s := Sculpt.new(); s.tone = mottle(dk(bc, 0.85), 0.6); s.grain = 0.02; s.ao_far = 2.0
	# hips, a backbone, a breastbone, collarbones, four pairs of ribs
	for d in [-1, 1]:
		s.ball(v(d * 2.0, T0 + 1.3, 0), v(1.9, 1.7, 1.2), bc, 0.6, Sculpt.turn(0, 0, d * 0.4))
		s.limb(v(d * 0.4, T1 - 0.9, 1.4), v(d * 5.2, T1 - 0.7, -0.2), 0.5, 0.6, bc, 0.3)
		s.ball(v(d * 3.4, T1 - 2.4, -1.9), v(1.5, 1.8, 0.45), bd, 0.3)
		for i in 4:
			var y := T1 - 2.1 - i * 1.65; var w := 3.9 - absf(i - 1.0) * 0.35; var back := v(d * 0.5, y + 0.5, -1.7); var side := v(d * w, y - 0.1, -0.3); var side2 := v(d * w * 0.92, y - 0.5, 1.2); var fr := v(d * 0.6, y - 0.4, 2.3)
			s.limb(back, side, 0.42, 0.45, bc, 0.25); s.limb(side, side2, 0.45, 0.42, bc, 0.25)
			if i < 3: s.limb(side2, fr, 0.42, 0.36, bc, 0.25)
	for i in 7: s.ball(v(0, T0 + 1.2 + i * 1.45, -1.3), v(0.95, 0.62, 0.95), bc if i % 2 else bd, 0.25)
	s.limb(v(0, T1 - 1.4, 2.3), v(0, T1 - 6.2, 2.4), 0.6, 0.45, bd, 0.3); s.limb(v(0, T1 - 0.5, -0.9), v(0, T1 + 2.2, -0.2), 0.7, 0.7, bd, 0.3)
	var q := m(); s.bake(q, 0.72); D["body"] = q
	s = Sculpt.new(); s.tone = mottle(dk(bc, 0.85), 0.6); s.grain = 0.02
	s.ball(v(0, -0.3, 0), v(1.1, 1.0, 1.0), bc, 0.4); s.limb(v(0, -0.4, 0), v(0, -4.4, 0), 0.62, 0.55, bc, 0.3); s.ball(v(0, -4.9, 0), v(0.95, 0.8, 0.85), bc, 0.4)
	s.limb(v(0.45, -5, 0), v(0.5, -8.6, 0), 0.4, 0.42, bc, 0.12); s.limb(v(-0.45, -5, 0), v(-0.5, -8.6, 0), 0.38, 0.4, bd, 0.12); s.ball(v(0, -9.2, 0), v(1.05, 0.7, 0.8), bd, 0.3)
	for i in 3: s.limb(v(-0.75 + i * 0.75, -9.6, 0.2), v(-0.7 + i * 0.7, -11.0, 0.5), 0.36, 0.3, bc, 0.1)
	q = m(); s.bake(q, 0.66); D["arm"] = q
	s = Sculpt.new(); s.tone = mottle(dk(bc, 0.85), 0.6); s.grain = 0.02; var L := F.L
	s.ball(v(0, -0.2, 0), v(1.1, 1.1, 1.1), bc, 0.4); s.limb(v(0, -0.4, 0), v(0, -L * 0.47, 0), 0.75, 0.65, bc, 0.3); s.ball(v(0, -L * 0.5, 0.1), v(1.15, 1.0, 1.15), bc, 0.4)
	s.limb(v(0, -L * 0.53, 0), v(0, -L + 1.3, -0.1), 0.7, 0.55, bc, 0.3); s.limb(v(0.75, -L * 0.55, -0.3), v(0.6, -L + 1.4, -0.3), 0.32, 0.32, bd, 0.1)
	s.ball(v(0, -L + 0.8, -0.5), v(0.9, 0.8, 1.2), bd, 0.3)
	for i in 3: s.limb(v(-0.4 + i * 0.4, -L + 0.8, 0.3), v(-1.0 + i * 1.0, -L + 0.45, 2.8), 0.42, 0.36, bc, 0.12)
	q = m(); s.bake(q, 0.68); D["leg"] = q
	return D

# a hood round a head: open at the front, a point at the back, a rolled edge
static func hood(q: ML, c: Color, r: float, cell: float = 1.05) -> void:
	var s := Sculpt.new(); s.tone = mottle(dk(c, 0.72), 0.6)
	s.ball(v(0, 0.7, -0.6), v(r, r * 1.03, r), c, 0.5); s.limb(v(0, r * 0.75, -1.6), v(0, r * 0.72, -r * 1.25), r * 0.45, 0.6, c, 1.2); s.ball(v(0, -r * 0.82, -0.4), v(r * 1.12, r * 0.42, r * 0.86), c, 1.0)
	s.ball(v(0, -0.2, 1.6), v(r * 0.8, r * 0.95, r * 1.25), dk(c, 0.55), 0.4, Basis.IDENTITY, -1); s.ball(v(0, 0, -0.4), v(r * 0.72, r * 0.76, r * 0.74), dk(c, 0.5), 0.2, Basis.IDENTITY, -1)
	s.bake(q, cell)

# ---- a skeleton archer in a mossy hood and cloak, a quiver on its back ----
static func archer() -> Dictionary:
	var F := Fig.new(); var D := bones(F, h(BONE)); var g := h("#3e5a24")
	var q := skull(h(BONE), h("#60ff90")); hood(q, g, 5.3); D["head"] = q
	q = D["body"]; var T0 := F.T0; var T1 := F.T1
	var s := Sculpt.new(); s.tone = mottle(dk(g, 0.7), 0.7) # the cloak: a mantle over the shoulders, torn at the foot
	s.ball(v(0, T1 - 0.6, -1.0), v(5.9, 1.7, 3.3), g, 0.6); s.block(v(0, T1 - 6.5, -3.6), v(5.0, 7.0, 0.55), 0.4, g, 1.4, Sculpt.turn(0.12, 0, 0))
	s.ball(v(0, T1 + 1, 1.5), v(2.6, 2.4, 2.6), dk(g, 0.6), 0.3, Basis.IDENTITY, -1)
	for i in 4: s.limb(v(-3.6 + i * 2.5, T0 - 3.6, -4.6), v(-3.3 + i * 2.4, T0 - 0.2 + (i % 2) * 1.6, -4.2), 0.9, 0.1, g, 0.2, -1)
	s.bake(q, 1.15)
	q.xf = Transform3D(Sculpt.turn(0.12, 0, -0.5), v(1.6, T1 - 4.5, -5.6)) # the quiver
	q.turned([-6.2, -6.1, 3.2, 3.6, 3.6], [0.2, 1.3, 1.75, 1.75, 1.1], 9, [h("#4a2a10"), h("#7a4a20"), h("#c8a060"), h("#2a1808")])
	q.turned([-3.6, -3.5, -2.5, -2.4], [1.3, 1.65, 1.7, 1.3], 9, [h("#c8a060")])
	for i in 4:
		var x := cos(i * 1.6) * 0.8; var z := sin(i * 1.6) * 0.8; q.box(v(x - 0.14, 2.5, z - 0.14), v(x + 0.14, 6.6, z + 0.14), h("#c8b070")); q.box(v(x - 0.6, 5.0, z - 0.1), v(x + 0.6, 6.8, z + 0.1), h("#e84030") if i % 2 else h("#e8e0d0"))
	q.xf = Transform3D.IDENTITY
	for i in 9: # the strap across the ribs
		var t := i / 8.0; q.box(v(-4.4 + t * 8.2, T0 + 1.6 + t * 8.0, 2.4 - absf(t - 0.5) * 2.4), v(-3.1 + t * 8.2, T0 + 3.1 + t * 8.0, 3.0 - absf(t - 0.5) * 2.4), h("#6a4420"))
	return D

# ---- a golem of cracked rock with fire inside ----
static func rocky(c: Color, c2: Color, fire: Color, F: Fig) -> Dictionary:
	var D := {}; var k := F.k; var T0 := F.T0; var T1 := F.T1; var L := F.L; var R := F.HR
	var stone := func(p: Vector3, n: Vector3, cc: Color) -> Color: return cc.lerp(c2, clampf(0.25 - n.y * 0.55 + sin(p.y * 1.7 + p.x) * 0.12, 0, 1)) if n.y < 0.75 else dk(cc, 1.22)
	var mk := func() -> Sculpt:
		var z := Sculpt.new(); z.lump = 0.55; z.lump_f = 0.3; z.tone = stone; z.ao_far = 3.2; return z
	# the head: a boulder with a heavy brow and a slab of a jaw
	var s: Sculpt = mk.call()
	s.block(v(0, 0.6, -0.2), v(R * 0.86, R * 0.7, R * 0.8), 1.0, c, 0.4, Sculpt.turn(0.05, 0.1, 0.04)); s.block(v(0, 1.7, 2.4), v(R * 0.92, 0.9, 1.9), 0.5, c, 0.3, Sculpt.turn(0.2, 0, -0.05)); s.block(v(0, -2.7, 1.5), v(R * 0.72, 1.3, R * 0.62), 0.5, c, 0.2, Sculpt.turn(0, -0.08, 0.04))
	s.block(v(1.6, R * 0.8, -1.4), v(1.7, 1.4, 1.7), 0.4, c, 0.3, Sculpt.turn(0.4, 0.5, 0.5)); s.block(v(0, -1.0, 4.1), v(2.2, 0.35, 1.0), 0.1, h("#1a0c06"), 0.1, Basis.IDENTITY, -1)
	for d in [-1, 1]: s.ball(v(d * 1.9, 0.35, 3.9), v(1.3, 0.75, 1.3), h("#1a0c06"), 0.2, Basis.IDENTITY, -1)
	var q := m(5); s.bake(q, 1.05)
	for d in [-1, 1]: q.orb(v(d * 1.9, 0.35, 3.3), v(1.05, 0.62, 0.6), h("#ffd060") if fire.r > 0.9 else fire, true)
	D["head"] = q
	# the trunk: slabs over a glowing heart; the cracks between them show the fire
	s = mk.call(); var w := 5.6 * k; var dp := 3.0 * k
	s.block(v(-w * 0.46, T1 - 3.4, 0.2), v(w * 0.5, 3.4, dp * 1.02), 1.1, c, 0.2, Sculpt.turn(0.05, 0.1, 0.1)); s.block(v(w * 0.48, T1 - 3.2, 0), v(w * 0.5, 3.5, dp * 1.05), 1.1, c, 0.2, Sculpt.turn(-0.04, -0.12, -0.08))
	s.block(v(-w * 0.3, T0 + 2.6, 0.2), v(w * 0.5, 2.7, dp * 0.92), 0.9, c, 0.2, Sculpt.turn(0, -0.08, -0.12)); s.block(v(w * 0.4, T0 + 2.2, 0), v(w * 0.42, 2.4, dp * 0.86), 0.9, c, 0.2, Sculpt.turn(0, 0.12, 0.14))
	s.block(v(0, T1 - 1.2, -dp * 0.8), v(w * 0.72, 2.6, dp * 0.6), 1.0, c, 0.3, Sculpt.turn(-0.3, 0, 0.05)); s.block(v(0, T0 + 0.6, 0), v(w * 0.72, 1.6, dp * 0.8), 0.6, c, 0.3)
	q = m(6); s.bake(q, 1.5)
	var core := func(a: Vector3, b: Vector3, r: float) -> void: # a seam of fire: jagged, just proud of the stone
		var n := 5
		for i in n:
			var p0 := a.lerp(b, float(i) / n) + v(sin(i * 2.6) * 0.5, cos(i * 3.1) * 0.35, 0); var p1 := a.lerp(b, float(i + 1) / n) + v(sin(i * 2.6 + 2.6) * 0.5, cos(i * 3.1 + 3.1) * 0.35, 0)
			q.limb_box(p0, p1, r * (1.0 - absf(i - 2.0) * 0.18), fire if i % 2 else dk(fire, 1.35))
	core.call(v(-0.2, T1 - 0.6, dp * 1.05), v(0.3, T0 + 1.6, dp * 1.05), 0.5); core.call(v(-w * 0.8, T0 + 5.4, dp * 0.98), v(w * 0.78, T0 + 4.7, dp * 1.0), 0.42); core.call(v(0.2, T0 + 5, dp * 1.06), v(w * 0.55, T1 - 2.6, dp * 1.12), 0.36); core.call(v(-w * 0.2, T0 + 5, dp * 1.06), v(-w * 0.5, T0 + 1.6, dp * 0.98), 0.32)
	q.orb(v(0, T0 + 5.1, dp * 0.98), v(1.25, 1.25, 0.8), h("#ffe890"), true)
	D["body"] = q
	# arms: a boulder shoulder, a rock forearm twice as thick, a fist of blocks
	s = mk.call(); var al := F.al
	s.block(v(0.4, -0.4, 0), v(2.1 * k, 2.4, 2.2 * k), 1.0, c, 0.3, Sculpt.turn(0.1, 0.2, -0.2)); s.limb(v(0, -1.5, 0), v(0, -al * 0.5, 0), 1.35 * k, 1.1 * k, c2, 0.4)
	s.block(v(0.1, -al * 0.76, 0.1), v(1.75 * k, al * 0.26, 1.75 * k), 0.8, c, 0.4, Sculpt.turn(0, 0.3, 0.06)); s.block(v(0, -al - 1.2, 0.4), v(1.8 * k, 1.5, 1.7 * k), 0.6, c, 0.2, Sculpt.turn(0.1, 0, 0))
	for i in 3: s.block(v((i - 1) * 1.1 * k, -al - 2.2, 1.6 * k), v(0.5 * k, 0.9, 0.6 * k), 0.25, c, 0.12)
	q = m(7); s.bake(q, 1.3)
	q.limb_box(v(-0.9, -al * 0.6, 1.75 * k + 0.3), v(0.7, -al * 0.95, 1.75 * k + 0.35), 0.32, fire); q.limb_box(v(0.5, 1.2, 2.2 * k), v(-0.8, -1.2, 2.2 * k + 0.2), 0.3, fire)
	D["arm"] = q
	s = mk.call()
	s.block(v(0, -L * 0.24, 0), v(1.65 * k, L * 0.27, 1.75 * k), 0.8, c, 0.3, Sculpt.turn(0, 0.2, 0.05)); s.block(v(0, -L * 0.66, 0.1), v(1.85 * k, L * 0.22, 1.9 * k), 0.8, c, 0.3, Sculpt.turn(0, -0.15, -0.05)); s.block(v(0, -L + 1.3, 0.9), v(2.1 * k, 1.4, 2.7 * k), 0.6, c2, 0.2)
	s.block(v(0, -L - 2.0, 0), v(9, 2.0, 9), 0.1, c, 0.1, Basis.IDENTITY, -1)
	q = m(8); s.bake(q, 1.35); q.limb_box(v(0.6, -L * 0.42, 1.9 * k + 0.1), v(-0.5, -L * 0.62, 1.9 * k + 0.25), 0.3, fire)
	D["leg"] = q
	return D

static func golem() -> Dictionary:
	return rocky(h("#5e4a40"), h("#2e211c"), h("#ff7a20"), Fig.new({"th": 1.5, "hs": 0.9}))

# ---- spiders: a two-part body with a furry, marked abdomen, eight eyes, fangs, jointed bristly legs ----
# the leg's hip is at 0, going out along +z to the knee at (0, 0, 7); leg2 is the shin: knee at 0, going out along +z
static func spidery(c: Color, lc: Color, mark: Color, ec: Color, marks: int) -> Dictionary:
	var D := {}; var c1 := dk(c, 1.45); var s := Sculpt.new(); s.tone = mottle(dk(c, 0.62), 0.7, 1.4); s.grain = 0.05
	s.ball(v(0, 7.6, -7.0), v(6.7, 5.7, 7.6), c, 1.0); s.limb(v(0, 6.4, 0), v(0, 6.8, -2), 1.6, 1.8, dk(c, 0.7), 0.8); s.ball(v(0, 6.2, 2.6), v(4.1, 3.1, 4.4), c1, 0.8); s.ball(v(0, 6.7, 6.0), v(2.9, 2.4, 2.1), c1, 0.8)
	for d in [-1, 1]: s.limb(v(d * 1.2, 5.6, 7.2), v(d * 1.5, 3.9, 8.6), 1.15, 0.85, dk(c, 0.8), 0.4)
	s.ball(v(0, 6.2, -14.2), v(1.3, 1.1, 1.4), dk(c, 0.6), 0.8)
	if marks == 1: # an hourglass on its back
		for t in 9: s.paint(v(0, 12.6, -3.6 - t * 0.9), v(0.7 + absf(t - 4.0) * 0.55, 3.4, 0.7), mark)
	elif marks == 2: # pale stripes
		for i in 4: s.paint(v(0, 13, -3.0 - i * 2.9), v(5.2 - i * 0.7, 3.4, 0.62), mark)
	var q := m(9); s.bake(q, 1.15)
	for e in [[1.05, 7.7, 7.65, 0.78], [2.35, 7.3, 6.95, 0.6], [0.75, 6.3, 8.1, 0.48], [2.3, 8.5, 5.9, 0.48]]:
		for d in [-1, 1]: q.orb(v(d * e[0], e[1], e[2]), v(e[3], e[3], e[3]), ec, true)
	for d in [-1, 1]:
		q.spike(v(d * 1.5, 3.7, 8.7), v(d * 0.9, 0.9, 8.5), 0.7, 6, h("#2a1a14"), h("#f0e8d0"), v(d * 0.5, 0, 0.5), 3)
		q.spike(v(d * 2.9, 5.6, 6.0), v(d * 3.2, 4.0, 10.0), 0.7, 5, lc, c1, v(d * 0.8, 1.4, 0), 3) # feelers
	var rg := RandomNumberGenerator.new(); rg.seed = 4 # stiff hairs all over the abdomen
	for i in 46:
		var a := rg.randf() * TAU; var e := rg.randf_range(-0.1, 1.35); var n := v(cos(a) * cos(e), sin(e), sin(a) * cos(e)); var p := v(0, 7.6, -7.0) + n * v(6.5, 5.5, 7.4)
		q.spike(p, p + n * 0.9 + v(0, 0.1, -0.9), 0.2, 3, c, c1)
	D["body"] = q
	s = Sculpt.new(); s.tone = mottle(dk(lc, 0.6), 0.6, 1.5); s.limb(v(0, 0, -0.4), v(0, 0, 3.4), 0.85, 1.05, lc, 0.4); s.limb(v(0, 0, 3.4), v(0, 0, 7), 1.0, 0.75, lc, 0.4); s.ball(v(0, 0.1, 7), v(1.0, 0.95, 1.0), c1, 0.3)
	s.paint(v(0, 0, 5.4), v(2, 2, 0.6), c1); q = m(10); s.bake(q, 0.95)
	for i in 6: q.spike(v(0, 0.7, 1.0 + i), v((i % 2) * 0.8 - 0.4, 1.8, 1.7 + i), 0.18, 3, lc, c1)
	D["leg"] = q
	s = Sculpt.new(); s.tone = mottle(dk(lc, 0.6), 0.6, 1.5); s.limb(v(0, 0, 0), v(0, 0, 3.6), 0.8, 0.62, lc, 0.3); s.limb(v(0, 0, 3.6), v(0, 0, 6.6), 0.66, 0.56, dk(lc, 0.8), 0.3); s.paint(v(0, 0, 3.4), v(2, 2, 0.6), c1)
	q = m(11); s.bake(q, 0.8); q.spike(v(0, 0, 5.4), v(0, 0.35, 7.9), 0.6, 5, h("#1a100c"), h("#4a3a30"))
	for i in 5: q.spike(v(0, 0.5, 0.8 + i), v((i % 2) * 0.7 - 0.35, 1.4, 1.4 + i), 0.16, 3, lc, c1)
	D["leg2"] = q
	return D

static func giantspider() -> Dictionary:
	return spidery(h("#3a2424"), h("#2a1a1a"), h("#d02828"), h("#ff3030"), 1)

# ---- dragons: scaled hide, a plated belly, a long horned head, ribbed wings ----
static func scales(c: Color, c2: Color, belly: Color) -> Callable:
	# rows of scales: each a little darker at its edge
	return func(p: Vector3, n: Vector3, cc: Color) -> Color:
		if cc == belly: return dk(belly, 0.82 + 0.3 * absf(fposmod(p.z * 0.35 + p.y * 0.5, 1.0) - 0.5) * 2.0)
		var u := atan2(n.x, n.y + 0.001) * 2.2; var r := p.z * 0.62; var row := floorf(r); var f := fposmod(u + 0.5 * fposmod(row, 2.0), 1.0)
		return cc.lerp(c2, clampf(absf(f - 0.5) * 1.1 + (0.35 if fposmod(r, 1.0) < 0.3 else 0.0), 0, 0.75)) if n.y > -0.6 else dk(cc, 0.8)

static func dragony(c: Color, belly: Color, hornc: Color, wc: Color, ec: Color, ws: float, L: float, spikes: Color, glow: bool, two: bool) -> Dictionary:
	var D := {}; var c2 := dk(c, 0.55); var cl := dk(c, 1.3); var s := Sculpt.new(); s.tone = scales(c, c2, belly); s.ao_far = 3.0
	s.ball(v(0, L + 4.4, 1.0), v(6.0, 5.6, 7.6), c, 1.6); s.ball(v(0, L + 3.8, -5.4), v(4.7, 4.5, 5.6), c, 1.8)
	s.ball(v(0, L + 2.9, 2.2), v(4.2, 4.6, 7.6), belly, 0.3)
	# the neck rises in an S; the tail falls behind
	var N := [v(0, L + 6.6, 6.2), v(0, L + 9.8, 9.2), v(0, L + 13.4, 10.2), v(0, L + 16.8, 11.0)]
	for i in 3:
		s.limb(N[i], N[i + 1], 3.5 - i * 0.45, 3.05 - i * 0.45, c, 0.9); s.limb((N[i] as Vector3) + v(0, -0.7, 1.35), (N[i + 1] as Vector3) + v(0, -0.7, 1.35), 2.35 - i * 0.3, 2.05 - i * 0.3, belly, 0.25)
	var T := [v(0, L + 3.6, -8.5), v(0, L + 0.8, -13.6), v(0.8, L - 2.6, -18.6), v(2.6, L - 4.4, -23.0), v(5.0, L - 4.6, -26.6)]
	for i in 4: s.limb(T[i], T[i + 1], 3.0 - i * 0.55, 2.45 - i * 0.5, c, 0.9)
	for d in [-1, 1]:
		s.ball(v(d * 4.2, L + 2.8, -1.0 if two else -5.4), v(2.5, 3.6, 3.4), c, 1.0)
		if not two: s.ball(v(d * 4.3, L + 4.0, 5.0), v(2.3, 3.2, 2.8), c, 1.0)
	var q := m(12); s.bake(q, 1.5)
	for i in 11: # the ridge down its back, from the neck to the tail
		var p: Vector3; var t := i / 10.0
		if i < 3: p = (N[2 - i] as Vector3) + v(0, 1.2, -2.6)
		elif i < 7: p = v(0, L + 9.9 - (i - 3) * 0.5, 2.0 - (i - 3) * 3.1)
		else: p = (T[i - 7] as Vector3) + v(0, 2.4 - (i - 7) * 0.45, -1.5)
		q.xf = Transform3D(Basis(Vector3.UP, PI / 2), p); var z := 1.5 - absf(t - 0.42) * 1.3
		q.plate([Vector2(-1.5 * z, -0.9), Vector2(1.4 * z, -0.9), Vector2(2.6 * z, 3.6 * z)], -0.3, 0.3, spikes, 0.2, glow); q.xf = Transform3D.IDENTITY
	q.spike(T[4], (T[4] as Vector3) + v(2.6, 0.7, -2.6), 0.9, 5, c, hornc)
	for d in [-1, 1]: q.spike((T[4] as Vector3) + v(-0.2, 0, -0.4), (T[4] as Vector3) + v(0.6 + d * 2.2, 0.6 + d * 0.5, -2.2 + d * 1.2), 0.6, 4, c, hornc)
	D["body"] = q
	# the head: the skull at 0, looking along +z
	s = Sculpt.new(); s.tone = scales(c, c2, belly); s.ao_far = 2.0
	s.ball(v(0, 0.5, -0.2), v(3.2, 2.7, 3.6), c, 1.0); s.block(v(0, -0.1, 5.0), v(1.75, 1.15, 3.6), 0.9, c, 1.1, Sculpt.turn(0.1, 0, 0)); s.ball(v(0, 0.35, 8.0), v(1.6, 1.0, 1.3), c, 0.6)
	s.limb(v(-1.3, -2.4, 1.0), v(-0.8, -2.9, 7.4), 0.95, 0.62, c2, 0.5); s.limb(v(1.3, -2.4, 1.0), v(0.8, -2.9, 7.4), 0.95, 0.62, c2, 0.5); s.ball(v(0, -2.7, 4.6), v(1.3, 0.5, 3.4), h("#a83a34"), 0.3)
	for d in [-1, 1]:
		s.limb(v(d * 1.5, 2.2, 0.6), v(d * 1.9, 1.75, 4.0), 0.85, 0.5, cl, 0.4); s.ball(v(d * 2.7, -1.0, -0.4), v(1.4, 1.7, 2.0), c, 0.8)
		s.ball(v(d * 2.3, 1.0, 2.7), v(0.8, 0.7, 1.0), h("#1a0808"), 0.2, Basis.IDENTITY, -1); s.ball(v(d * 0.75, 1.0, 8.9), v(0.4, 0.35, 0.5), h("#1a0808"), 0.1, Basis.IDENTITY, -1)
	q = m(13); s.bake(q, 0.95)
	for d in [-1, 1]:
		# the eye looks out and forward, half under a heavy lid
		q.xf = Transform3D(Sculpt.turn(0, d * 0.85, 0), v(d * 2.05, 0.95, 2.6)); eye(q, v(0, 0, 0), 0.76, ec, true, 0.36, true); var ex := q.xf; q.xf = ex * Transform3D(Sculpt.turn(0, 0, d * 0.42), v(0, 0.6, 0)); q.orb(v(0, 0, -0.02), v(1.1, 0.36, 0.76), dk(c, 0.75)); q.xf = ex; q.orb(v(0, -0.62, -0.05), v(0.8, 0.26, 0.6), dk(c, 0.6)); q.xf = Transform3D.IDENTITY
		q.spike(v(d * 1.7, 2.4, -1.6), v(d * 3.6, 6.4, -8.4), 1.15, 7, dk(hornc, 0.6), hornc, v(d * 0.8, -1.0, 0), 5) # great swept horns
		q.spike(v(d * 2.9, 0.3, -2.0), v(d * 5.0, 1.0, -5.6), 0.75, 6, dk(hornc, 0.6), hornc, v(d * 0.4, -0.3, 0), 3); q.spike(v(d * 2.7, -1.9, -1.2), v(d * 4.4, -2.9, -4.0), 0.6, 5, dk(hornc, 0.6), hornc)
		q.spike(v(d * 0.5, 1.2, 8.4), v(d * 0.6, 2.7, 8.0), 0.45, 5, c, hornc)
		for i in 5: q.spike(v(d * (1.55 - i * 0.08), -0.95, 3.0 + i * 1.25), v(d * (1.6 - i * 0.08), -2.1 - (0.6 if i == 4 else 0.0), 3.1 + i * 1.25), 0.34, 4, h("#f0ead8"), h("#fffdf0"))
		for i in 4: q.spike(v(d * (1.15 - i * 0.06), -2.3, 3.6 + i * 1.15), v(d * (1.2 - i * 0.06), -1.5, 3.7 + i * 1.15), 0.28, 4, h("#f0ead8"), h("#fffdf0"))
	D["head"] = q
	# a leg: the hip at 0; a strong thigh, a thin shin, a clawed foot
	var LL := L + 2.0; s = Sculpt.new(); s.tone = scales(c, c2, belly)
	s.ball(v(0, -1.6, 0), v(2.3, 3.6, 2.9), c, 1.0); s.limb(v(0, -3.5, 0.3), v(0, -LL * 0.55, -0.9), 1.9, 1.35, c, 0.8); s.limb(v(0, -LL * 0.55, -0.9), v(0, -LL + 1.4, 0.2), 1.45, 1.35, c, 0.6); s.ball(v(0, -LL + 0.95, 1.0), v(2.0, 1.15, 2.3), c2, 0.6)
	for i in 3: s.limb(v((i - 1) * 1.1, -LL + 0.95, 2.2), v((i - 1) * 1.5, -LL + 0.9, 3.7), 0.95, 0.85, c, 0.25)
	s.block(v(0, -LL - 2, 0), v(9, 2, 9), 0.1, c2, 0.1, Basis.IDENTITY, -1); q = m(14); s.bake(q, 1.15)
	for i in 3: q.spike(v((i - 1) * 1.5, -LL + 1.1, 3.2), v((i - 1) * 1.75, -LL + 0.1, 5.7), 0.5, 5, h("#3a2a1e"), hornc, v(0, 0.4, 0), 2)
	q.spike(v(0, -LL + 1.0, -1.0), v(0, -LL + 0.2, -2.6), 0.5, 5, h("#3a2a1e"), hornc); D["leg"] = q
	D["wing"] = wing_(ws, c, wc, hornc)
	return D

static func wing_(ws: float, c: Color, wc: Color, hornc: Color) -> ML:
	# a wing: the shoulder at 0, spreading along +x: an arm, three long fingers, skin hung between them
	var q := m(15); var c2 := dk(c, 0.55); q.xf = Transform3D(Basis.from_scale(Vector3.ONE * (ws / 15.0)), Vector3.ZERO); var w := 15.0; var wr := v(w * 0.42, 6.4, 0.6); var tips := [v(w * 1.12, 10.2, -0.5), v(w * 1.18, 1.2, -1.2), v(w * 0.86, -6.4, -1.0), v(w * 0.38, -7.4, -0.4)]
	var s := Sculpt.new(); s.tone = mottle(c2, 0.5); s.limb(v(0, 0, 0), v(w * 0.18, 3.4, 0.8), 1.5, 1.1, c, 0.6); s.limb(v(w * 0.18, 3.4, 0.8), wr, 1.1, 0.85, c, 0.5)
	s.bake(q, 1.0); q.spike(wr, wr + v(0.4, 2.8, 0.8), 0.6, 5, c, hornc)
	for t in tips: q.spike(wr, t, 0.62, 5, c, c2, v(0, 0.7, 0.2), 3)
	var ROW: Array = []
	for i in tips.size():
		var line: Array = []
		for j in 5: line.append(wr.lerp(tips[i], j / 4.0) + v(0, 0.7, 0.2) * 4.0 * (j / 4.0) * (1.0 - j / 4.0))
		ROW.append(line)
	var root: Array = []
	for j in 5: root.append(wr.lerp(v(0.2, -5.2, -0.2), j / 4.0) + v(-0.6, 0, 0) * 4.0 * (j / 4.0) * (1.0 - j / 4.0))
	ROW.append(root)
	for i in ROW.size() - 1:
		for j in 4:
			var a: Vector3 = ROW[i][j]; var b: Vector3 = ROW[i][j + 1]; var e: Vector3 = ROW[i + 1][j + 1]; var f: Vector3 = ROW[i + 1][j]
			# the skin sags between the fingers and is scooped at the hem
			var sag0 := v(0, 0, -0.5 * j * 0.5); var sag1 := v(0, 0, -0.5 * (j + 1) * 0.5); var m0 := (a + f) * 0.5 + sag0; var m1 := (b + e) * 0.5 + sag1
			if j == 3: m1 = m1.lerp(wr, 0.2)
			var cc := wc.lerp(dk(wc, 1.5), j * 0.16)
			for o in [0.0, -0.12]:
				var z := v(0, 0, o)
				if o == 0.0: q.quad(f + z, e + z, m1 + z, m0 + z, q.jit(cc, 0.03)); q.quad(m0 + z, m1 + z, b + z, a + z, q.jit(cc, 0.03))
				else: q.quad(m0 + z, m1 + z, e + z, f + z, q.jit(dk(cc, 0.8), 0.03)); q.quad(a + z, b + z, m1 + z, m0 + z, q.jit(dk(cc, 0.8), 0.03))
	return q

static func dragon() -> Dictionary:
	return dragony(h("#9a1616"), h("#d8903a"), h("#e8d8b0"), h("#5a0a0a"), h("#ffe040"), 15.0, 9.0, h("#ffb030"), true, false)

# ================= the kit: robes, clothes, limbs, faces, hats, weapons =================

# cloth hanging in folds: rows of rings from y0 (r0) up to y1 (r1). panel: a stripe down the front; trim: the hem; torn: a ragged hem
static func skirt(q: ML, y0: float, y1: float, r0: float, r1: float, c: Color, trim: Color, o: Dictionary = {}) -> void:
	var n := 30; var rows := 6; var P: Array = []; var torn: float = o.get("torn", 0.0); var panel: Color = o.get("panel", Color(0, 0, 0, 0)); var nf: float = o.get("folds", 9.0)
	for j in rows + 1:
		var t: float = [0.0, 0.1, 0.3, 0.52, 0.76, 0.9, 1.0][j]; var ring: Array = []
		for i in n:
			var a := TAU * i / n; var fo := cos(a * nf + 0.6) * (1.0 - t) * 0.075 + cos(a * 4.0 + 2.0) * (1.0 - t) * 0.035
			var r := lerpf(r0, r1, pow(t, 0.8)) * (1.0 + fo); var y := lerpf(y0, y1, t)
			if j == 0 and torn > 0: y += torn * absf(sin(i * 2.4)) * (1.0 if i % 2 else 0.1)
			ring.append(v(cos(a) * r, y, sin(a) * r * 0.92))
		P.append(ring)
	for j in rows:
		for i in n:
			var k := (i + 1) % n; var a := TAU * (i + 0.5) / n; var fo2 := cos(a * nf + 0.6); var t2 := float(j) / rows
			var cc := c
			if j == 0 and trim.a > 0: cc = trim
			elif panel.a > 0 and absf(a - PI / 2) < 0.21: cc = panel
			q.quad(P[j][i], P[j + 1][i], P[j + 1][k], P[j][k], q.jit(dk(cc, (0.86 + 0.14 * fo2 * (1.0 - t2)) * lerpf(0.84, 1.06, t2)), 0.018))
	for i in n: q.tri(P[0][(i + 1) % n] , v(0, y0 + 1.2, 0), P[0][i], dk(c, 0.45)) # the dark inside

static func robe_(F: Fig, c: Color, trim: Color, o: Dictionary = {}) -> ML:
	var q := m(21); skirt(q, 0.0, F.L + 5.0, 7.2 * F.k, 4.5 * F.k, c, trim, o); return q

# the top of a robe: a chest, round shoulders, a sash and a collar
static func top_(F: Fig, c: Color, sash: Color, col: Color, o: Dictionary = {}) -> ML:
	var k := F.k; var T1 := F.T1; var L := F.L; var s := Sculpt.new(); s.tone = mottle(dk(c, 0.74), 0.55); var fem: bool = o.get("fem", false)
	s.ball(v(0, L + 6, 0), v(4.6 * k, 4.6, 3.5 * k), c, 1.4); s.ball(v(0, T1 - 2.6, 0), v((4.6 if fem else 5.3) * k, 3.2, 3.2 * k), c, 2.0)
	for d in [-1, 1]:
		s.ball(v(d * (4.9 if fem else 5.5) * k, T1 - 1.4, 0), v(2.0, 1.7, 2.0), c, 1.2)
		if fem: s.ball(v(d * 1.9, T1 - 4.0, 2.3), v(1.7, 1.6, 1.3), c, 1.0)
	s.limb(v(0, T1 - 1, 0), v(0, T1 + 1.6, 0.2), 1.9, 1.7, o.get("skin", c), 0.6)
	var q := m(22); s.bake(q, 1.2)
	q.turned([L + 3.4, L + 3.6, L + 5.6, L + 5.8], [4.0 * k, 4.95 * k, 4.85 * k, 4.0 * k], 16, [dk(sash, 0.7), sash, dk(sash, 0.8)], 0.86)
	q.box(v(-1.1, L + 3.6, 4.0 * k), v(1.1, L + 5.7, 4.5 * k), dk(sash, 1.35)); q.plate([Vector2(-1.5, L + 3.6), Vector2(0.3, L + 3.6), Vector2(0.0, L - 2.4), Vector2(-1.3, L - 1.6)], 4.7 * k, 5.1 * k, sash)
	if col.a > 0:
		q.turned([T1 - 1.7, T1 - 1.5, T1 + 0.5, T1 + 0.7], [5.0 * k, 5.5 * k, 3.4 * k, 2.5], 16, [dk(col, 0.7), col, dk(col, 1.15)], 0.8)
		if o.has("gem"): q.orb(v(0, T1 - 1.6, 4.4 * k), v(1.0, 1.0, 0.6), o["gem"], true)
	return q

# a hand at y, with fingers curled round a grip (claw: long nails)
static func hand_(s: Sculpt, q: ML, al: float, sk: Color, r: float, claw: Color) -> void:
	s.ball(v(0, -al - 0.9, 0.1), v(1.35 * r, 1.4 * r, 1.2 * r), sk, 0.5)
	for i in 3: s.limb(v((i - 1) * 0.85 * r, -al - 1.5 * r, 0.9 * r), v((i - 1) * 0.85 * r, -al - 2.1 * r, 0.1), 0.58 * r, 0.5 * r, dk(sk, 1.08), 0.2)
	s.limb(v(-1.1 * r, -al - 0.4, 0.6 * r), v(-0.7 * r, -al - 1.4 * r, 1.4 * r), 0.5 * r, 0.45 * r, sk, 0.2)
	if claw.a > 0:
		for i in 3: q.spike(v((i - 1) * 0.85 * r, -al - 2.0 * r, 0.4), v((i - 1) * 0.95 * r, -al - 3.5 * r, 0.9 * r), 0.4 * r, 4, dk(claw, 0.7), claw)

const NO := Color(0, 0, 0, 0)

# an arm in a wide sleeve
static func sleeve(F: Fig, c: Color, trim: Color, sk: Color, claw: Color = NO) -> ML:
	var k := F.k; var al := F.al; var q := m(23); var s := Sculpt.new(); s.tone = mottle(dk(c, 0.74), 0.5)
	s.ball(v(0, -0.7, 0), v(2.0 * k, 1.9, 1.9 * k), c, 0.6); s.limb(v(0, -1, 0), v(0, -al + 1.6, 0), 1.65 * k, 2.35 * k, c, 0.6); s.block(v(0, -al - 0.6, 0), v(5, 1.4, 5), 0.1, dk(c, 0.5), 0.1, Basis.IDENTITY, -1)
	hand_(s, q, al, sk, 0.95 * k, claw); s.bake(q, 0.98)
	if trim.a > 0: q.turned([-al + 0.4, -al + 0.5, -al + 1.7, -al + 1.8], [2.0 * k, 2.6 * k, 2.55 * k, 2.0 * k], 10, [trim, trim, trim])
	return q

# an arm with muscles. o: pad (a shoulder plate's colour), cuff (a bracer), claw, fur, bulk
static func arm_(F: Fig, up: Color, lo: Color, sk: Color, o: Dictionary = {}) -> ML:
	var k: float = F.k * o.get("bulk", 1.0); var al := F.al; var q := m(24); var s := Sculpt.new(); s.tone = o.get("tone", mottle(dk(lo, 0.72), 0.45)); s.lump = o.get("lump", 0.0)
	s.ball(v(0, -0.8, 0), v(2.1 * k, 2.1, 2.05 * k), up, 0.7); s.ball(v(0, -al * 0.27, 0.2 * k), v(1.75 * k, al * 0.24, 1.75 * k), up, 0.8); s.limb(v(0, -al * 0.3, 0), v(0, -al * 0.52, 0), 1.5 * k, 1.35 * k, up, 0.6)
	s.limb(v(0, -al * 0.55, 0), v(0, -al, 0), 1.6 * k, 1.15 * k, lo, 0.5); hand_(s, q, al, sk, k, o.get("claw", NO)); s.bake(q, 1.0 + 0.16 * (k - 1.0) * 2.0)
	if o.has("pad"):
		var pc: Color = o["pad"]; q.turned([-2.7, -2.5, -0.8, 0.9, 1.8], [2.2 * k, 2.85 * k, 2.75 * k, 1.8 * k, 0.0], 10, [dk(pc, 0.75), dk(pc, 0.9), pc, dk(pc, 1.2)])
		if o.has("padspike"): q.spike(v(0.6 * k, 0.8, 0), v(3.4 * k, 4.6, 0), 0.9, 6, dk(o["padspike"], 0.6), o["padspike"])
	if o.has("cuff"):
		var cc: Color = o["cuff"]; q.turned([-al + 0.2, -al + 0.4, -al * 0.62, -al * 0.62 + 0.2], [1.3 * k, 1.75 * k, 2.0 * k, 1.3 * k], 9, [dk(cc, 0.75), cc, dk(cc, 1.15)])
	if o.has("fur"):
		for i in 16:
			var a := i * 2.4; var y := -1.0 - (i / 16.0) * (al - 2.0); var r := 1.7 * k; q.spike(v(cos(a) * r, y, sin(a) * r), v(cos(a) * r * 1.45, y - 2.2, sin(a) * r * 1.45), 0.8, 4, o["fur"], dk(o["fur"], 1.15))
	return q

# a leg. o: bare (no boot: toes with claws of this colour), knee (a plate), fur, cuff
static func leg_(F: Fig, c: Color, bt: Color, o: Dictionary = {}) -> ML:
	var k: float = F.k * o.get("bulk", 1.0); var L := F.L; var q := m(25); var s := Sculpt.new(); s.tone = o.get("tone", mottle(dk(c, 0.72), 0.45)); s.lump = o.get("lump", 0.0)
	s.limb(v(0, -0.2, 0), v(0, -L * 0.48, 0.2), 2.15 * k, 1.6 * k, c, 0.6); s.ball(v(0, -L * 0.62, -0.35), v(1.65 * k, L * 0.17, 1.7 * k), c, 0.7); s.limb(v(0, -L * 0.5, 0.1), v(0, -L + 1.6, 0), 1.5 * k, 1.2 * k, bt if not o.has("bare") else c, 0.5)
	s.ball(v(0, -L + 1.2, 0.8 * k), v(1.8 * k, 1.45, 2.8 * k), bt, 0.6); s.ball(v(0, -L + 1.0, 2.5 * k), v(1.55 * k, 1.15, 1.3 * k), bt, 0.6)
	if o.has("bare"):
		for i in 3: s.ball(v((i - 1) * 1.05 * k, -L + 0.9, 3.4 * k), v(0.72 * k, 0.85, 1.0 * k), dk(bt, 1.08), 0.25)
	s.block(v(0, -L - 2, 0), v(9 * k, 2.0, 9 * k), 0.1, dk(bt, 0.6), 0.1, Basis.IDENTITY, -1); s.bake(q, 1.06 + 0.2 * (k - 1.0))
	if o.has("bare"):
		if (o["bare"] as Color).a > 0:
			for i in 3: q.spike(v((i - 1) * 1.05 * k, -L + 0.9, 3.9 * k), v((i - 1) * 1.15 * k, -L + 0.2, 5.3 * k), 0.48 * k, 5, dk(o["bare"], 0.7), o["bare"])
	else: q.turned([-L * 0.6, -L * 0.6 + 0.1, -L * 0.6 + 1.5, -L * 0.6 + 1.6], [1.5 * k, 2.05 * k, 2.1 * k, 1.5 * k], 10, [dk(bt, 0.8), dk(bt, 1.35), dk(bt, 0.8)])
	if o.has("knee"): q.xf = Transform3D(Sculpt.turn(PI / 2, 0, 0), v(0, -L * 0.46, 1.1 * k)); q.turned([0.0, 0.6, 1.0], [1.7 * k, 1.35 * k, 0.0], 7, [o["knee"], dk(o["knee"], 1.2)]); q.xf = Transform3D.IDENTITY
	if o.has("fur"):
		for i in 14:
			var a := i * 2.4; var y := -0.8 - (i / 14.0) * (L - 3.5); var r := 1.75 * k; q.spike(v(cos(a) * r, y, sin(a) * r), v(cos(a) * r * 1.4, y - 2.2, sin(a) * r * 1.4), 0.85, 4, o["fur"], dk(o["fur"], 1.15))
	return q

# a trunk in a tunic, or bare. o: belt, buckle, hem (a short skirt's colour), plate (a breastplate), chest (bare chest colour), belly, collar, strap
static func trunk(F: Fig, c: Color, sk: Color, o: Dictionary = {}) -> ML:
	var k := F.k; var T0 := F.T0; var T1 := F.T1; var H := T1 - T0; var q := m(26); var s := Sculpt.new(); s.tone = o.get("tone", mottle(dk(c, 0.72), 0.5)); s.lump = o.get("lump", 0.0)
	s.ball(v(0, T0 + 1.6, 0), v(4.4 * k, 2.8, 2.9 * k), o.get("hips", c), 1.0); s.ball(v(0, T0 + H * 0.45, 0), v(4.3 * k, 3.6, 2.8 * k), c, 1.4); s.ball(v(0, T1 - 2.9, 0), v(5.2 * k, 3.3, 3.1 * k), c, 1.6)
	s.limb(v(0, T1 - 1.2, 0), v(0, T1 + 1.7, 0.3), 2.3 * k, 1.9, sk, 0.8)
	for d in [-1, 1]:
		s.ball(v(d * 5.3 * k, T1 - 1.4, 0), v(2.0 * k, 1.8, 2.0 * k), c, 1.0); s.limb(v(d * 1.2, T1 - 0.2, -0.3), v(d * 4.8 * k, T1 - 0.9, -0.2), 1.3 * k, 1.2 * k, c, 0.8)
		if o.has("bare"): s.ball(v(d * 2.2 * k, T1 - 3.2, 2.0 * k), v(2.2 * k, 1.7, 1.2 * k), c, 0.35)
	if o.has("bare"):
		for i in 2:
			for d in [-1, 1]: s.ball(v(d * 1.1 * k, T0 + 2.6 + i * 2.1, 2.4 * k), v(1.1 * k, 0.95, 0.6 * k), c, 0.25)
	if o.has("belly"): s.ball(v(0, T0 + 3.4, 1.9 * k), v(4.6 * k, 4.0, 3.1 * k), o["belly"], 1.2); s.ball(v(0, T0 + 3.2, 5.0 * k), v(0.5, 0.5, 0.5), dk(o["belly"], 0.5), 0.2, Basis.IDENTITY, -1)
	s.bake(q, 1.18 + 0.4 * (k - 1.0))
	if o.has("hem"):
		q.xf = Transform3D(Basis.IDENTITY, v(0, 0, 0)); skirt(q, T0 - 3.6, T0 + 1.8, 5.6 * k, 4.7 * k, o["hem"], o.get("trim", NO), {"torn": o.get("torn", 0.0), "folds": 7.0})
	if o.has("plate"):
		var pc: Color = o["plate"]; var z := 2.7 * k
		for d in [-1, 1]:
			q.xf = Transform3D(Basis.from_scale(v(d, 1, 1)) * Sculpt.turn(0, 0.22, 0), v(0, 0, z + 0.45)); q.plate([Vector2(0.05, T1 - 6.4), Vector2(4.2 * k, T1 - 5.2), Vector2(4.6 * k, T1 - 2.4), Vector2(3.2 * k, T1 - 0.8), Vector2(0.05, T1 - 1.6)], -0.5, 0.35, pc, 0.75)
			for i in 2: q.xf = Transform3D(Basis.from_scale(v(d, 1, 1)) * Sculpt.turn(0, 0.2, 0), v(0, 0, z + 0.2 - i * 0.1)); q.plate([Vector2(0, T1 - 8.4 - i * 1.7), Vector2(3.7 * k, T1 - 7.8 - i * 1.5), Vector2(4.0 * k, T1 - 6.0 - i * 1.6), Vector2(0, T1 - 6.7 - i * 1.7)], -0.4, 0.5, dk(pc, 0.86 - i * 0.08), 0.25)
		q.xf = Transform3D.IDENTITY
	if o.has("belt"):
		var bc: Color = o["belt"]; q.turned([T0 + 0.2, T0 + 0.4, T0 + 2.3, T0 + 2.5], [4.2 * k, 5.05 * k, 5.0 * k, 4.2 * k], 16, [dk(bc, 0.7), bc, dk(bc, 0.8)], 0.72)
		q.plate([Vector2(-1.4, T0 + 0.1), Vector2(1.4, T0 + 0.1), Vector2(1.4, T0 + 2.6), Vector2(-1.4, T0 + 2.6)], 3.4 * k, 3.95 * k, o.get("buckle", h("#c8a040")), 0.25)
		q.box(v(3.2 * k, T0 - 1.2, 1.2 * k), v(3.2 * k + 1.9, T0 + 1.4, 1.2 * k + 2.0), dk(bc, 1.4))
	if o.has("strap"):
		for i in 9:
			var t := i / 8.0; q.box(v((-4.5 + t * 8.2) * k, T0 + 1.8 + t * 7.6, (3.0 - absf(t - 0.5) * 1.6) * k), v((-3.1 + t * 8.2) * k, T0 + 3.3 + t * 7.6, (3.5 - absf(t - 0.5) * 1.6) * k), o["strap"])
	return q

# a quiver on the back, for the archers
static func quiver(q: ML, F: Fig, c: Color, fl: Color, z: float = -4.6) -> void:
	q.xf = Transform3D(Sculpt.turn(0.12, 0, -0.5), v(1.6, F.T1 - 4.5, z))
	q.turned([-6.2, -6.1, 3.2, 3.6, 3.6], [0.2, 1.3, 1.75, 1.75, 1.1], 9, [dk(c, 0.6), c, dk(c, 1.6), dk(c, 0.3)]); q.turned([-3.6, -3.5, -2.5, -2.4], [1.3, 1.65, 1.7, 1.3], 9, [dk(c, 1.6)])
	for i in 4:
		var x := cos(i * 1.6) * 0.8; var z2 := sin(i * 1.6) * 0.8; q.box(v(x - 0.14, 2.5, z2 - 0.14), v(x + 0.14, 6.6, z2 + 0.14), h("#c8b070")); q.box(v(x - 0.6, 5.0, z2 - 0.1), v(x + 0.6, 6.8, z2 + 0.1), fl if i % 2 else h("#e8e0d0"))
	q.xf = Transform3D.IDENTITY

# a cape: the shoulders at 0, folds down to the ankles, its lining darker. fur: a fur collar
static func cape_(F: Fig, c: Color, lining: Color, torn: float = 0.0) -> ML:
	var q := m(27); var k := F.k; var ln := F.T1 - 1.5; var n := 14; var rows := 6; var P: Array = []
	for j in rows + 1:
		var t := float(j) / rows; var row: Array = []
		for i in n + 1:
			var u := float(i) / n * 2.0 - 1.0; var x := u * lerpf(5.3, 7.0, t) * k; var y := -t * ln + (0.6 - u * u * 0.8 if j == 0 else 0.0)
			if j == rows and torn > 0: y += torn * absf(sin(i * 2.3))
			row.append(v(x, y, cos(i * 1.65) * 0.75 * t - (1.0 - u * u) * 0.8 * (0.4 + t) + u * u * 1.5 * (1.0 - t * 0.4)))
		P.append(row)
	for j in rows:
		for i in n:
			var sh := 0.86 + 0.2 * sin(i * 1.65 + 0.8); var cc := dk(c, sh * lerpf(1.05, 0.85, float(j) / rows)); var z := v(0, 0, 0.3)
			q.quad(P[j][i], P[j][i + 1], P[j + 1][i + 1], P[j + 1][i], q.jit(cc, 0.015)); q.quad((P[j + 1][i] as Vector3) + z, (P[j + 1][i + 1] as Vector3) + z, (P[j][i + 1] as Vector3) + z, (P[j][i] as Vector3) + z, q.jit(dk(lining, sh), 0.015))
	return q

# where the cape hangs from: cloth or fur over the shoulders, and two clasps
static func mantle(q: ML, F: Fig, c: Color, clasp: Color, fur: bool = false) -> void:
	var k := F.k; var T1 := F.T1; var s := Sculpt.new(); s.tone = mottle(dk(c, 0.7), 0.6); s.lump = 0.6 if fur else 0.0; s.lump_f = 0.6
	for d in [-1, 1]: s.limb(v(d * 5.6 * k, T1 - 0.4, -0.8 * k), v(d * 2.0 * k, T1 + 0.5, -2.6 * k), 1.6, 1.5, c, 0.8); s.limb(v(d * 5.6 * k, T1 - 0.4, -0.8 * k), v(d * 3.2 * k, T1 - 0.9, 2.9 * k), 1.5, 0.9, c, 0.8)
	s.limb(v(-2.0 * k, T1 + 0.5, -2.6 * k), v(2.0 * k, T1 + 0.5, -2.6 * k), 1.5, 1.5, c, 0.8); s.bake(q, 1.2)
	for d in [-1, 1]: q.orb(v(d * 3.2 * k, T1 - 0.9, 3.7 * k), v(0.95, 0.95, 0.6), clasp)

# a person's head. o: glow (eyes), beard, hair, long, fem, brow, nose, ears ("elf"), old, r (its radius)
static func face(sk: Color, ec: Color, o: Dictionary = {}) -> ML:
	var q := m(28); var r: float = o.get("r", 5.4); q.xf = Transform3D(Basis.from_scale(Vector3.ONE * (r / 5.4)), Vector3.ZERO); var fem: bool = o.get("fem", false); var sd := dk(sk, 0.8); var s := Sculpt.new(); s.tone = mottle(sd, 0.3); s.grain = 0.02
	s.ball(v(0, 0.8, -0.3), v(4.6, 4.6, 4.7), sk); s.ball(v(0, -2.4, 1.2), v(2.7 if fem else 3.3, 2.4, 3.1), sk, 1.4)
	for d in [-1, 1]:
		s.ball(v(d * 1.85, 0.3, 4.6), v(1.2, 0.85, 0.7), sd, 0.4, Basis.IDENTITY, -1); s.ball(v(d * 2.8, -1.3, 2.6), v(1.3, 1.1, 1.3), sk, 0.9)
		if not fem: s.limb(v(d * 2.9, 1.5, 3.6), v(d * 0.5, 1.2, 4.4), 0.65, 0.6, o.get("brow", sk), 0.4)
		if o.get("ears", "") == "elf": s.limb(v(d * 4.3, -0.2, -0.2), v(d * 7.4, 2.6, -1.4), 1.0, 0.45, sk, 0.5)
		else: s.ball(v(d * 4.6, -0.3, -0.3), v(0.75, 1.4, 1.0), sk, 0.4)
	s.limb(v(0, 0.5, 4.3), v(0, -1.1, 5.2), 0.45, 0.62 if fem else 0.85, sk, 0.5)
	if o.has("mouth"): s.paint(v(0, -2.9, 4.6), v(1.3, 0.5, 1.6), o["mouth"])
	else: s.block(v(0, -2.8, 4.6), v(1.5, 0.28, 0.8), 0.1, dk(sk, 0.5), 0.2, Basis.IDENTITY, -1)
	if o.has("hair"):
		var hc: Color = o["hair"]; s.ball(v(0, 1.9, -1.3), v(5.2, 4.5, 5.0), hc, 0.3); s.limb(v(-3.6, 3.6, 2.6), v(3.0, 4.2, 2.8), 1.1, 1.0, hc, 0.6)
		if o.get("long", false):
			s.ball(v(0, -3.0, -3.0), v(4.9, 6.0, 2.4), hc, 1.0)
			for d in [-1, 1]: s.limb(v(d * 4.6, 1.5, 0.6), v(d * 5.0, -6.2, 1.4), 1.25, 0.8, hc, 0.6); s.limb(v(d * 2.4, -5.0, -3.4), v(d * 2.8, -9.6, -3.6), 1.6, 0.7, hc, 0.8)
	if o.has("beard"):
		var bc: Color = o["beard"]; var bl: float = o.get("blen", 7.0)
		s.ball(v(0, -3.6, 2.7), v(3.5, 2.0, 2.6), bc, 0.4); s.limb(v(0, -4.0, 3.4), v(0, -4.0 - bl, 4.6), 2.5, 0.75, bc, 0.6)
		for d in [-1, 1]: s.limb(v(d * 0.4, -1.9, 5.1), v(d * 2.9, -3.4, 4.3), 0.75, 0.55, bc, 0.25); s.limb(v(d * 1.4, -4.4, 3.4), v(d * 1.9, -3.2 - bl * 0.75, 4.2), 1.3, 0.55, bc, 0.4); s.limb(v(d * 4.2, 0.4, 0.8), v(d * 3.0, -3.0, 2.4), 0.8, 1.0, bc, 0.5)
	s.bake(q, 0.86)
	for d in [-1, 1]: eye(q, v(d * 1.85, 0.3, 3.95), 0.85 if fem else 0.78, ec, o.get("glow", false), 0.0 if o.get("glow", false) else 0.0)
	return q

# a tall crumpled hat with a wide brim. at: how high on the head
static func hat_(q: ML, c: Color, band: Color, y: float = 2.9) -> void:
	var o := q.xf; q.xf = o * Transform3D(Sculpt.turn(-0.12, 0, 0.03), v(0, y, 0)); var n := 20
	for i in n: # a brim that dips and lifts
		var a0 := TAU * i / n; var a1 := TAU * (i + 1) / n; var w := func(a: float) -> float: return sin(a * 2.0 + 0.7) * 0.8 + sin(a * 5.0) * 0.25
		var i0 := v(cos(a0) * 5.2, 0.4, sin(a0) * 5.2); var i1 := v(cos(a1) * 5.2, 0.4, sin(a1) * 5.2); var e0 := v(cos(a0) * 10.0, w.call(a0) - 0.3, sin(a0) * 10.0); var e1 := v(cos(a1) * 10.0, w.call(a1) - 0.3, sin(a1) * 10.0); var dn := v(0, -0.6, 0)
		q.quad(i1, e1, e0, i0, q.jit(dk(c, 0.92), 0.02)); q.quad(i0 + dn, e0 + dn, e1 + dn, i1 + dn, dk(c, 0.45)); q.quad(e0 + dn, e0, e1, e1 + dn, dk(c, 0.7))
	q.turned([0.2, 0.3, 2.3, 2.4], [5.4, 5.95, 5.6, 5.0], 16, [band, band, dk(band, 0.8)])
	var P := [v(0, 0, 0), v(0.2, 3.6, -0.2), v(0.8, 7.0, -0.8), v(0.4, 10.0, -2.2), v(1.6, 12.8, -4.0), v(2.4, 14.2, -6.4)]; var R := [5.7, 4.7, 3.3, 2.3, 1.2, 0.25]
	q.pole(P, R, 13, [c, dk(c, 0.9), dk(c, 1.1)], 0.9, true); q.xf = o
	q.box(v(-1.2, y + 0.4, 5.5), v(1.2, y + 2.4, 6.2), dk(band, 1.35))

static func crown_(q: ML, y: float, r: float, gem: Color, c: Color = Color("#e8c040")) -> void:
	q.turned([y, y + 0.1, y + 0.7, y + 0.8, y + 2.2, y + 2.3, y + 2.3], [r * 0.9, r * 1.08, r * 1.08, r, r * 1.02, r * 1.02, r * 0.85], 16, [dk(c, 0.7), dk(c, 1.15), dk(c, 0.8), c, dk(c, 1.2), dk(c, 0.6)])
	for i in 8:
		var a := TAU * i / 8.0 + PI / 8.0; var big := i % 2 == 0; var p := v(cos(a) * r * 0.95, y + 2.0, sin(a) * r * 0.95); q.spike(p, p + v(cos(a) * 0.7, 3.8 if big else 2.4, sin(a) * 0.7), 1.0, 4, c, dk(c, 1.3)); q.orb(p + v(cos(a) * 0.7, 4.0 if big else 2.6, sin(a) * 0.7), v(0.45, 0.45, 0.45), dk(c, 1.35))
	for i in 5:
		var a := PI / 2 + (i - 2) * 0.62; q.orb(v(cos(a) * r * 1.04, y + 1.5, sin(a) * r * 1.04), v(0.75, 0.75, 0.6), gem if i % 2 == 0 else h("#4aa8ff"), true, 0)

# a dark, empty hood with two burning eyes
static func shroud(c: Color, dark: Color, ec: Color, trim: Color = NO) -> ML:
	var q := m(29); q.orb(v(0, 0, -0.2), v(4.3, 4.5, 3.9), dark, false, 2); hood(q, c, 5.5, 1.05)
	for d in [-1, 1]: q.xf = Transform3D(Sculpt.turn(0, 0, d * 0.3), v(d * 1.7, 0.4, 3.8)); q.orb(v(0, 0, 0), v(1.05, 0.62, 0.55), ec, true); q.xf = Transform3D.IDENTITY
	if trim.a > 0:
		for i in 13: var a := -0.55 + i / 12.0 * (PI + 1.1); q.orb(v(cos(a) * 4.6, sin(a) * 5.0, 3.0), v(0.5, 0.5, 0.5), trim, false, 0)
	return q

# a staff from y -12 to its head at about 22. kind: root, gold, claw, coral, bolt
static func staff_(wood: Color, orb: Color, kind: String) -> ML:
	var q := m(30); var gold := h("#e0b840"); var straight := kind == "gold" or kind == "bolt"
	var P: Array = []; var R: Array = []
	for i in 7: P.append(v(0.0 if straight else sin(i * 1.9) * 0.45, -12.0 + i * 5.2, 0.0 if straight else cos(i * 2.3) * 0.4)); R.append(0.85 if straight else 0.8 + 0.18 * sin(i * 2.0))
	q.pole(P, R, 7, [wood, dk(wood, 0.85), dk(wood, 1.12)], 0.8)
	q.turned([-1.8, -1.7, 1.7, 1.8], [0.7, 1.15, 1.15, 0.7], 7, [dk(wood, 0.55), dk(wood, 0.6), dk(wood, 0.55)])
	q.orb(v(0, 22.4, 0), v(2.35, 2.35, 2.35), orb, true, 1)
	if kind == "gold" or kind == "bolt":
		q.turned([17.6, 17.8, 18.6, 20.0, 20.4], [0.8, 1.6, 1.3, 2.5, 1.6], 9, [gold, dk(gold, 0.8), gold, dk(gold, 0.7)])
		for d in [-1, 1]:
			if kind == "bolt": q.plate([Vector2(d * 2.2, 20.4), Vector2(d * 5.2, 23.6), Vector2(d * 3.6, 23.8), Vector2(d * 5.6, 28.0), Vector2(d * 2.2, 24.2), Vector2(d * 3.4, 23.8)], -0.35, 0.35, gold, 0.15)
			else: q.spike(v(d * 2.2, 20.0, 0), v(d * 2.0, 26.6, 0), 0.75, 5, gold, dk(gold, 1.3), v(d * 2.4, 0, 0), 4)
	else:
		for i in 4:
			var a := TAU * i / 4.0 + 0.5; var u := v(cos(a), 0, sin(a)); var cc := wood
			q.spike(u * 0.5 + v(0, 17.8, 0), u * (0.9 if kind != "coral" else 3.4) + v(0, 26.4 if i % 2 else 25.0, 0), 0.75, 5, dk(cc, 0.8), dk(cc, 1.35), u * (2.7 if kind != "coral" else 1.0), 4)
	return q

static func wand_(wood: Color, orb: Color) -> ML:
	var q := m(31); q.pole([v(0, -2.4, 0), v(0.2, 2, 0.1), v(-0.2, 6, 0), v(0, 10.4, 0)], [0.85, 0.75, 0.6, 0.55], 6, [wood, dk(wood, 1.3)], 0.9); q.turned([-0.6, -0.5, 0.5, 0.6], [0.6, 1.1, 1.1, 0.6], 7, [dk(wood, 1.6)])
	q.orb(v(0, 12.4, 0), v(1.7, 1.9, 1.7), orb, true)
	for i in 3: var a := TAU * i / 3.0; q.spike(v(cos(a) * 0.5, 9.6, sin(a) * 0.5), v(cos(a) * 1.2, 14.0, sin(a) * 1.2), 0.45, 4, wood, dk(wood, 1.8), v(cos(a) * 1.3, 0, sin(a) * 1.3), 3)
	return q

# a sword: blade length ln, width w; two edges, a groove, a guard and a pommel. gem: a stone in the guard
static func sword_(ln: float, w: float, c: Color, guard: Color, glow: Color = NO) -> ML:
	var q := m(32); q.turned([-3.0, -2.9, 2.0, 2.1], [0.3, 0.75, 0.7, 0.3], 7, [h("#3a2414"), h("#5a3a1a"), h("#3a2414")]); q.orb(v(0, -3.5, 0), v(1.15, 1.15, 1.15), guard)
	q.plate([Vector2(-w * 2.6, 1.6), Vector2(-w * 2.9, 3.6), Vector2(-w, 3.2), Vector2(0, 3.7), Vector2(w, 3.2), Vector2(w * 2.9, 3.6), Vector2(w * 2.6, 1.6), Vector2(0, 2.2)], -0.8, 0.8, guard)
	q.plate([Vector2(-w, 3.0), Vector2(w, 3.0), Vector2(w * 0.85, ln * 0.6), Vector2(w * 1.05, ln * 0.82), Vector2(0, ln + 3.0), Vector2(-w * 1.05, ln * 0.82), Vector2(-w * 0.85, ln * 0.6)], -0.12, 0.12, c, 0.42, false, dk(c, 1.25))
	if glow.a > 0: q.box(v(-0.22, 4.6, -0.6), v(0.22, ln * 0.7, 0.6), glow, true); q.orb(v(0, 2.7, 0.8), v(0.8, 0.8, 0.5), glow, true)
	return q

# a club: a knotted trunk full of spikes (bone: a giant's thigh bone)
static func club_(c: Color, bone: bool = false) -> ML:
	var q := m(33); var s := Sculpt.new(); s.tone = mottle(dk(c, 0.68), 0.7); s.lump = 0.0 if bone else 0.6
	if bone:
		s.limb(v(0, -3.5, 0), v(0, 14, 0), 1.25, 1.6, c, 1.0); s.ball(v(0, 17.0, 0), v(3.6, 3.4, 3.6), c, 1.4)
		for d in [-1, 1]: s.ball(v(d * 1.2, -4, 0), v(1.4, 1.3, 1.3), c, 0.6)
	else: s.limb(v(0, -3.5, 0), v(0, 7, 0), 1.25, 1.7, c, 1.0); s.limb(v(0, 9, 0), v(0.4, 17.4, 0.2), 2.4, 3.5, c, 1.6); s.ball(v(2.4, 12.6, 1.2), v(1.4, 1.4, 1.4), c, 0.8)
	s.bake(q, 1.2)
	for i in 9: var a := i * 2.4; var y := 11.0 + i * 0.95; var u := v(cos(a), 0.12, sin(a)); q.spike(u * 2.5 + v(0, y, 0), u * 6.0 + v(0, y + 0.4, 0), 0.85, 5, h("#6a6a72") if not bone else dk(c, 0.7), h("#e0e0e8"))
	q.turned([-1.9, -1.8, 1.8, 1.9], [1.1, 1.7, 1.75, 1.1], 8, [h("#5a3a1a"), h("#6a4420"), h("#5a3a1a")])
	return q

# a round shield on the left forearm, facing out (-x). boss: the middle's colour
static func shield_(F: Fig, r: float, c: Color, rim: Color, boss: Color, glow: bool = false) -> ML:
	var q := m(34); q.xf = Transform3D(Basis(Vector3.BACK, PI / 2), v(-1.9 * F.k, -F.al + 3.0, 0.4))
	q.turned([0.0, 0.0, 0.7, 1.1, 1.1], [0.0, r, r * 1.02, r * 0.88, r * 0.86], 16, [dk(c, 0.6), rim, dk(rim, 1.2), rim]); q.turned([0.7, 1.5, 1.6], [r * 0.9, r * 0.4, r * 0.38], 16, [c, dk(c, 1.2)]); q.turned([1.5, 1.7, 2.6, 3.1], [r * 0.42, r * 0.42, r * 0.26, 0.0], 9, [dk(boss, 0.8), boss, dk(boss, 1.2)], 1.0, glow)
	for i in 8: var a := TAU * i / 8.0; q.orb(v(cos(a) * r * 0.94, 1.1, sin(a) * r * 0.94), v(0.5, 0.4, 0.5), dk(rim, 1.4), false, 0)
	return q

static func flame(q: ML, p: Vector3, r: float, c0: Color, c1: Color, n: int = 6) -> void:
	for i in n: var a := i * 2.4; var u := v(cos(a), 0, sin(a)) * r * 0.55 * (0.0 if i == 0 else 1.0); q.spike(p + u, p + u * 1.3 + v(sin(i * 3.1) * r * 0.3, r * (2.6 if i == 0 else 1.2 + (i % 3) * 0.5), 0), r * 0.55, 5, c1, c0, v(sin(i * 1.7), 0, cos(i * 1.7)) * r * 0.25, 2, true)

# a tail behind the hips, for the scaly ones
static func tail_(q: ML, F: Fig, c: Color, ln: float, tip: Color, spade: bool = false) -> void:
	var s := Sculpt.new(); s.tone = mottle(dk(c, 0.6), 0.5); var p := [v(0, F.T0 + 1.5, -1.8 * F.k), v(0, F.T0 - 2.5, -3.0 * F.k - ln * 0.3), v(0.8, F.T0 - 5.0, -3.0 * F.k - ln * 0.65), v(2.4, F.T0 - 4.6, -3.0 * F.k - ln)]
	for i in 3: s.limb(p[i], p[i + 1], 1.9 - i * 0.4, 1.5 - i * 0.4, c, 0.6)
	s.bake(q, 1.0); var e: Vector3 = p[3]
	if spade: q.xf = Transform3D(Sculpt.turn(-1.3, 0.3, 0), e + v(0, 0, 0.6)); q.plate([Vector2(0, -0.6), Vector2(2.1, 1.0), Vector2(0, 4.4), Vector2(-2.1, 1.0)], -0.3, 0.3, tip, 0.3); q.xf = Transform3D.IDENTITY
	else: q.spike(e + v(0, 0, 0.8), e + v(0.8, 0.8, -2.8), 0.8, 5, c, tip)

# a dragon-man's head: a short snout, brow ridges, horns, teeth
static func drakehead(sk: Color, ec: Color, hornc: Color, r: float = 5.4, big: bool = false) -> ML:
	var q := m(35); q.xf = Transform3D(Basis.from_scale(Vector3.ONE * (r / 5.4)), Vector3.ZERO); var c2 := dk(sk, 0.55); var s := Sculpt.new(); s.tone = scales(sk, c2, h("#010203")); s.ao_far = 2.0
	s.ball(v(0, 0.6, -0.6), v(4.2, 4.0, 4.4), sk); s.block(v(0, -0.7, 4.6), v(1.9, 1.3, 2.8), 0.9, sk, 1.2, Sculpt.turn(0.15, 0, 0)); s.ball(v(0, -0.4, 7.0), v(1.7, 1.0, 1.1), dk(sk, 1.15), 0.5); s.limb(v(0, -3.2, 1.4), v(0, -3.3, 5.6), 1.7, 1.1, c2, 0.5)
	for d in [-1, 1]:
		s.limb(v(d * 3.4, 1.6, 1.4), v(d * 1.1, 1.5, 4.0), 0.95, 0.7, dk(sk, 1.2), 0.4); s.ball(v(d * 3.0, -1.8, 0.4), v(1.5, 1.8, 1.9), sk, 0.8); s.ball(v(d * 2.3, 0.3, 3.4), v(0.95, 0.75, 0.9), h("#1a0808"), 0.2, Basis.IDENTITY, -1)
	s.bake(q, 0.92)
	for d in [-1, 1]:
		eye(q, v(d * 2.0, 0.35, 3.05), 0.9, ec, true, 0.35, true); var hl := 1.4 if big else 1.0
		q.spike(v(d * 2.6, 3.2, -0.8), v(d * 4.4 * hl, 3.2 + 6.0 * hl, -3.4 * hl), 1.25, 7, dk(hornc, 0.7), dk(hornc, 1.2), v(d * 1.4, -0.6, -0.8), 4); q.spike(v(d * 3.8, -0.2, -1.4), v(d * 6.4, 1.4, -4.0), 0.8, 5, dk(hornc, 0.7), dk(hornc, 1.2)); q.spike(v(d * 3.4, -2.6, -0.6), v(d * 5.0, -3.8, -2.6), 0.6, 5, dk(hornc, 0.7), dk(hornc, 1.2)); q.spike(v(d * 0.7, 0.4, 7.0), v(d * 0.8, 1.5, 6.8), 0.4, 4, sk, hornc)
		for i in 3: q.spike(v(d * (1.7 - i * 0.12), -1.6, 3.4 + i * 1.5), v(d * (1.75 - i * 0.12), -2.9, 3.5 + i * 1.5), 0.36, 4, h("#f0ead8"), h("#fffdf0"))
	for i in 4: q.spike(v(0, 4.3 - i * i * 0.35, 0.6 - i * 1.6), v(0, 6.6 - i * i * 0.45, -0.8 - i * 1.9), 0.8, 4, c2, hornc)
	return q

# ================= the robed ones =================

static func wizard() -> Dictionary:
	var F := Fig.new(); var c := h("#4a2580"); var g := h("#c8a040"); var q := face(h("#d8c0a8"), h("#ff3030"), {"glow": true, "beard": h("#c4c4cc"), "brow": h("#c4c4cc"), "blen": 9.0}); hat_(q, c, g)
	for i in 3: q.orb(v(-2.2 + i * 2.4, 6.6 + i * 1.6, 4.4 - i * 0.8), v(0.5, 0.5, 0.4), h("#ffe890"), true, 0)
	return {"head": q, "robe": robe_(F, h("#3f2070"), g, {"panel": g}), "body": top_(F, c, g, h("#2a1050")), "arm": sleeve(F, c, g, h("#d8c0a8")), "wpn": staff_(h("#5a3a1a"), h("#c090ff"), "root")}

static func gking() -> Dictionary:
	var F := Fig.new({"th": 1.15, "hs": 1.15}); var D := {}; var red := h("#a81c1c"); var g := h("#e8c040"); var q: ML = goblin_head(h("#4a9a32"), 1.1); crown_(q, 3.0, 5.4, h("#e83030")); D["head"] = q
	D["robe"] = robe_(F, red, g, {"panel": g}); q = top_(F, red, h("#6a4a1a"), NO); var s := Sculpt.new(); s.lump = 0.5; s.lump_f = 0.7 # an ermine collar
	for i in 9: var a := TAU * i / 9.0; s.ball(v(cos(a) * 5.0, F.T1 - 0.7, sin(a) * 3.7), v(2.0, 1.7, 1.7), h("#f0ece0"), 0.8)
	s.bake(q, 1.25)
	for i in 10: var a := TAU * i / 10.0; q.spike(v(cos(a) * 6.3, F.T1 - 0.8, sin(a) * 4.8), v(cos(a) * 6.9, F.T1 - 2.2, sin(a) * 5.4), 0.45, 4, h("#1a1410"), h("#1a1410"))
	q.orb(v(0, F.T1 - 3.0, 4.9), v(1.4, 1.4, 0.7), h("#40d060"), true); D["body"] = q; D["arm"] = sleeve(F, red, h("#f0ece0"), h("#4a9a32"), h("#e8e0b8")); D["cape"] = cape_(F, h("#7a1212"), h("#4a0808")); D["wpn"] = sword_(24, 1.3, h("#d8dce4"), g, NO); return D

# the goblin's head on its own, for the king
static func goblin_head(sk: Color, sc: float) -> ML:
	var q := m(36); q.xf = Transform3D(Basis.from_scale(Vector3.ONE * sc), Vector3.ZERO); var sd := dk(sk, 0.7); var sl := dk(sk, 1.35); var s := Sculpt.new(); s.tone = mottle(sd, 0.35)
	s.ball(v(0, 0.7, -0.2), v(5.0, 4.5, 4.9), sk); s.ball(v(0, -2.6, 1.5), v(4.0, 2.5, 3.5), sk, 1.5); s.limb(v(-3.2, 1.9, 4.0), v(0, 1.1, 5.0), 1.1, 0.9, sd, 0.8); s.limb(v(3.2, 1.9, 4.0), v(0, 1.1, 5.0), 1.1, 0.9, sd, 0.8)
	for d in [-1, 1]:
		s.ball(v(d * 3.5, -1.1, 3.0), v(1.6, 1.4, 1.5), sl, 1.0); s.ball(v(d * 1.9, 0.3, 5.1), v(1.35, 1.05, 1.0), sd, 0.3, Basis.IDENTITY, -1); var b := Sculpt.turn(0, d * 0.35, d * 0.3)
		s.ball(v(d * 7.2, 1.3, -1.3), v(4.2, 2.2, 1.05), sk, 0.9, b); s.limb(v(d * 8.6, 1.9, -1.8), v(d * 13.6, 3.9, -3.4), 1.35, 0.5, sk, 0.9); s.ball(v(d * 7.6, 1.5, -0.3), v(3.6, 1.2, 0.75), h("#a8744e"), 0.3, b, -1)
	s.limb(v(0, 0.2, 4.6), v(0, -1.2, 8.0), 1.1, 1.35, sl, 0.7); s.limb(v(0, -1.2, 8.0), v(0, -2.8, 8.3), 1.1, 0.6, sl, 0.5); s.block(v(0, -3.2, 4.8), v(2.7, 0.5, 1.2), 0.3, h("#2a120c"), 0.25, Basis.IDENTITY, -1); s.bake(q, 0.86)
	for d in [-1, 1]: eye(q, v(d * 1.9, 0.4, 4.4), 1.05, h("#ffd030"), true, 0.42, true); q.spike(v(d * 1.9, -3.8, 5.1), v(d * 2.2, -1.5, 5.9), 0.6, 5, h("#f0ead0"), h("#fffbe8")); q.orb(v(d * 9.6, 0.2, -1.4), v(0.8, 0.8, 0.8), h("#f0c848"))
	return q

static func necro() -> Dictionary:
	var F := Fig.new(); var c := h("#2a2032"); var p := h("#5a4a7a"); var gl := h("#60ff60"); var q := skull(h("#e0dccc"), gl); hood(q, c, 5.4)
	var b := top_(F, c, h("#8a8272"), p); for i in 7: var a := PI / 2 + (i - 3) * 0.36; b.orb(v(cos(a) * 5.0, F.T1 - 3.2 - (3 - absf(i - 3.0)) * 0.5, sin(a) * 4.0), v(0.8, 0.9, 0.7), h("#e0dccc")) # a string of little skulls
	var o := m(37); flame(o, v(0, -F.al - 1.9, 1.2), 1.7, h("#d0ffb0"), gl)
	return {"head": q, "robe": robe_(F, c, p, {"torn": 2.6}), "body": b, "arm": sleeve(F, c, p, h("#d8d2c0"), h("#f0ead8")), "off": o, "wpn": staff_(h("#4a3a2a"), gl, "claw")}

static func frostmage() -> Dictionary:
	var F := Fig.new(); var c := h("#5a9cd0"); var w := h("#e8f4ff"); var q := face(h("#e8d4c0"), h("#2a5aa8"), {"beard": h("#f4f8ff"), "brow": h("#f4f8ff"), "blen": 8.0}); hat_(q, h("#4a88c8"), w)
	for i in 7: var a := PI / 2 + (i - 3) * 0.42; q.spike(v(cos(a) * 9.6, 2.4, sin(a) * 9.6), v(cos(a) * 9.7, -0.2 - (i % 2), sin(a) * 9.7), 0.5, 4, h("#c8ecff"), h("#ffffff"))
	return {"head": q, "robe": robe_(F, c, w, {"panel": h("#3a78b8")}), "body": top_(F, c, w, w, {"gem": h("#a0f0ff")}), "arm": sleeve(F, c, w, h("#e8d4c0")), "wpn": staff_(h("#a8c8e0"), h("#d8f6ff"), "claw")}

static func broodwitch() -> Dictionary:
	var F := Fig.new(); var c := h("#34481f"); var q := face(h("#c8d0b0"), h("#a0ff40"), {"glow": true, "fem": true, "hair": h("#1e1e16"), "long": true, "mouth": h("#4a1a3a")}); var b := top_(F, c, h("#6a7a3a"), h("#22301a"), {"fem": true, "skin": h("#c8d0b0")})
	for d in [-1, 1]:
		for i in 3: b.spike(v(d * 2.4, F.T1 - 2 - i * 1.6, -2.8), v(d * (9.5 - i * 0.8), F.T1 + 5.0 - i * 5.4, -4.4), 0.75, 5, h("#1a1a12"), h("#4a4a34"), v(d * 2.2, 3.4 - i * 0.6, -2.0), 5) # spider legs on her back
	b.orb(v(0, F.T1 - 2.4, 3.7), v(1.0, 1.3, 0.6), h("#c02040"), true)
	return {"head": q, "robe": robe_(F, c, h("#5a6a3a"), {"torn": 2.2}), "body": b, "arm": sleeve(F, c, h("#5a6a3a"), h("#c8d0b0"), h("#1a1a12")), "wpn": staff_(h("#4a3a2a"), h("#e8e0c8"), "claw")}

static func seawitch() -> Dictionary:
	var F := Fig.new(); var c := h("#2a6a6a"); var hc := h("#3ab890"); var co := h("#e87a7a"); var q := face(h("#b8e0d0"), h("#183a3a"), {"fem": true, "hair": hc, "long": true, "mouth": h("#c0506a"), "ears": "elf"})
	for i in 5: var x := (i - 2) * 1.7; q.spike(v(x, 5.4 - absf(x) * 0.25, 1.8), v(x * 1.7, 9.4 - absf(x) * 0.5, 1.6), 0.55, 5, co, dk(co, 1.3), v(x * 0.15, 0, 0.4), 2)
	var b := top_(F, c, co, h("#1f5052"), {"fem": true, "skin": h("#b8e0d0")}); for d in [-1, 1]: b.orb(v(d * 1.9, F.T1 - 4.0, 3.5), v(1.6, 1.5, 0.7), h("#f0c8b0"))
	return {"head": q, "robe": robe_(F, c, h("#4aa8a0"), {"panel": h("#3a8a86"), "folds": 11.0}), "body": b, "arm": sleeve(F, c, h("#4aa8a0"), h("#b8e0d0")), "wpn": staff_(co, h("#ffa0a0"), "coral")}

static func sandpriest() -> Dictionary:
	var F := Fig.new(); var c := h("#e8e0c8"); var g := h("#c8a040"); var bk := h("#26242a"); var q := m(38); var s := Sculpt.new(); s.tone = mottle(h("#121016"), 0.5) # a jackal
	s.ball(v(0, 0.6, -0.4), v(3.9, 4.0, 4.3), bk); s.limb(v(0, -0.6, 2.8), v(0, -1.7, 8.0), 2.2, 1.0, bk, 1.0); s.ball(v(0, -1.3, 8.5), v(0.8, 0.7, 0.7), h("#0a080c"), 0.2); s.limb(v(0, -2.8, 2.4), v(0, -3.0, 6.6), 1.2, 0.7, bk, 0.4)
	for d in [-1, 1]: s.limb(v(d * 2.4, 3.2, -0.8), v(d * 3.6, 11.2, -1.0), 1.9, 0.5, bk, 0.8); s.ball(v(d * 3.0, 6.6, 0.8), v(0.8, 3.0, 0.8), h("#7a5a4a"), 0.3, Sculpt.turn(0, 0, -d * 0.15), -1)
	s.bake(q, 0.9)
	for d in [-1, 1]: q.orb(v(d * 1.9, 0.9, 3.1), v(0.95, 0.55, 0.6), h("#ffd040"), true); q.spike(v(d * 2.4, 0.8, 3.0), v(d * 3.9, 0.2, 1.6), 0.35, 4, g, g)
	q.turned([-4.4, -4.2, -2.6, -2.4], [3.9, 4.6, 4.2, 3.4], 14, [g, h("#3a5ab0"), g]); var hd := {"head": q}
	hd["robe"] = robe_(F, c, g, {"panel": g}); hd["body"] = top_(F, c, g, h("#3a5ab0"), {"gem": h("#ff8a30")}); hd["arm"] = arm_(F, bk, bk, bk, {"cuff": g}); hd["wpn"] = staff_(g, h("#ffd050"), "gold"); return hd

static func shade() -> Dictionary:
	var F := Fig.new(); var c := h("#34344a"); return {"head": shroud(c, h("#12121c"), h("#e8e8ff")), "robe": robe_(F, c, NO, {"torn": 5.0}), "body": top_(F, c, h("#1e1e2c"), NO), "arm": sleeve(F, c, NO, h("#5a5a74"), h("#c8c8e0"))}

static func voidcaller() -> Dictionary:
	var F := Fig.new(); var c := h("#35204c"); var p := h("#8a4ac0"); var b := top_(F, c, p, h("#241236"), {"gem": h("#e0a0ff")})
	for i in 6: var a := TAU * i / 6.0; b.xf = Transform3D(Sculpt.turn(sin(a) * 0.4, a, cos(a) * 0.4), v(cos(a) * 8.6, 6.0 + (i % 3) * 3.0, sin(a) * 7.6)); b.plate([Vector2(0, -1.6), Vector2(0.9, 0.2), Vector2(0, 2.0), Vector2(-0.9, 0.2)], -0.2, 0.2, h("#c070ff"), 0.4, true) # shards of the void drift round it
	b.xf = Transform3D.IDENTITY
	return {"head": shroud(c, h("#0a0410"), h("#d080ff"), p), "robe": robe_(F, c, h("#6a3a9a"), {"torn": 3.4}), "body": b, "arm": sleeve(F, c, p, h("#6a5080"), h("#d0a0ff")), "wpn": wand_(h("#3a2a4a"), h("#e0a0ff"))}

static func thunderer() -> Dictionary:
	var F := Fig.new(); var c := h("#2f4278"); var y := h("#ffe840"); var w := h("#e8e8e8"); var q := face(h("#e0c8b0"), h("#4a8aff"), {"glow": true, "beard": w, "brow": w, "hair": w, "long": true, "blen": 8.0})
	return {"head": q, "robe": robe_(F, c, y, {"panel": h("#20305c")}), "body": bolt_chest(top_(F, c, y, h("#20305c")), F), "arm": sleeve(F, c, y, h("#e0c8b0")), "wpn": staff_(h("#6a5a4a"), y, "bolt")}

static func bolt_chest(q: ML, F: Fig) -> ML:
	var y := F.T1; q.plate([Vector2(0.6, y - 1.8), Vector2(-1.7, y - 4.4), Vector2(-0.2, y - 4.4), Vector2(-0.9, y - 7.0), Vector2(1.6, y - 3.8), Vector2(0.2, y - 3.8)], 3.2 * F.k, 3.95 * F.k, h("#ffe840"), 0.0, true); return q

static func flamecaller() -> Dictionary:
	var F := Fig.new(); var c := h("#541a14"); var f := h("#ff6a1a"); var y := h("#ffd060"); var o := m(39); flame(o, v(0, -F.al - 2.0, 0.6), 2.1, y, f, 7); var r := robe_(F, c, h("#c83a1a"), {"torn": 2.4})
	for i in 10: var a := TAU * i / 10.0 + 0.2; r.spike(v(cos(a) * 7.0, 0.6, sin(a) * 6.5), v(cos(a) * 7.2, 3.4 + (i % 3) * 1.3, sin(a) * 6.7), 0.9, 4, f, y, v(cos(a), 0, sin(a)) * 0.4, 2, true)
	return {"head": shroud(h("#6a2214"), h("#1a0808"), h("#ffb030"), f), "robe": r, "body": top_(F, c, f, h("#7a2414"), {"gem": y}), "arm": sleeve(F, c, h("#c83a1a"), h("#4a1a10"), h("#ffb060")), "off": o, "wpn": wand_(h("#3a1008"), f)}

static func lich() -> Dictionary:
	var F := Fig.new(); var c := h("#46206c"); var p := h("#a080d0"); var bl := h("#60f0ff"); var q := skull(h("#e8e4d0"), bl); crown_(q, 2.9, 4.6, bl); var o := m(40); flame(o, v(0, -F.al - 1.9, 1.0), 1.8, h("#e0fff0"), h("#80ffb0"))
	for d in [-1, 1]: q.limb_box(v(d * 2.2, 3.6, 3.0), v(d * 3.4, 0.8, 2.6), 0.16, h("#3a2c20"), false)
	var b := top_(F, c, h("#c8a840"), p, {"gem": bl}); mantle(b, F, h("#2a0e40"), h("#e8c040"))
	for d in [-1, 1]: b.spike(v(d * 5.6, F.T1 + 0.2, -0.4), v(d * 9.4, F.T1 + 4.8, -1.0), 1.2, 6, h("#8a8272"), h("#f0ead8"), v(d * 0.8, -0.8, 0), 3)
	return {"head": q, "robe": robe_(F, c, p, {"panel": h("#c8a840"), "torn": 1.8}), "body": b, "arm": sleeve(F, c, p, h("#e0dcc8"), h("#f0ead8")), "cape": cape_(F, h("#341250"), h("#1c0830"), 3.0), "off": o, "wpn": staff_(h("#33204a"), bl, "claw")}

static func frostq() -> Dictionary:
	var F := Fig.new(); var c := h("#7abcec"); var w := h("#f4fbff"); var ice := h("#d8f6ff"); var q := face(h("#d8ecf8"), h("#2a6ab0"), {"fem": true, "hair": h("#f0f6ff"), "long": true, "mouth": h("#5a8ac8")})
	for i in 7: var x := (i - 3) * 1.35; q.spike(v(x, 4.6 - absf(x) * 0.3, 2.6 - absf(x) * 0.5), v(x * 1.7, 11.6 - absf(x) * 1.5, 1.6 - absf(x) * 0.5), 0.8, 5, h("#a0dcff"), h("#ffffff"), Vector3.ZERO, 1, i % 2 == 0)
	var b := top_(F, c, w, w, {"fem": true, "skin": h("#d8ecf8"), "gem": h("#80e8ff")}); mantle(b, F, w, h("#a0e8ff"), true); for d in [-1, 1]: for i in 3: b.spike(v(d * (4.6 + i * 0.8), F.T1 + 0.6, -0.8), v(d * (6.4 + i * 2.4), F.T1 + 6.4 - i * 1.9, -1.8), 0.8, 5, h("#a0dcff"), w)
	return {"head": q, "robe": robe_(F, h("#6ab0e8"), w, {"panel": h("#b8e4ff"), "folds": 11.0}), "body": b, "arm": sleeve(F, c, w, h("#d8ecf8")), "cape": cape_(F, h("#b8e0fa"), h("#6aa8d8")), "wpn": staff_(h("#c8e8ff"), ice, "claw")}

static func nemes(q: ML, g: Color, b: Color) -> void: # the striped headcloth, a cobra on its brow
	var s := Sculpt.new(); s.tone = func(p: Vector3, _n: Vector3, c: Color) -> Color: return b if fposmod(p.y * 0.62 + absf(p.x) * 0.22, 1.0) < 0.42 else c
	s.ball(v(0, 1.7, -1.0), v(5.7, 4.9, 5.1), g, 0.5); s.ball(v(0, -1.2, 5.2), v(4.0, 4.3, 3.6), g, 0.2, Basis.IDENTITY, -1)
	for d in [-1, 1]: s.block(v(d * 5.0, -3.6, 0.6), v(1.6, 4.6, 1.5), 0.6, g, 1.0, Sculpt.turn(0, 0, d * 0.14))
	s.limb(v(0, -2, -5.2), v(0, -8.5, -4.8), 1.8, 0.9, g, 1.0); s.bake(q, 1.0); q.turned([2.7, 2.8, 3.8, 3.9], [4.6, 5.35, 5.3, 4.6], 18, [g, dk(g, 1.2), g])
	q.spike(v(0, 3.2, 5.0), v(0, 7.4, 5.8), 0.9, 6, g, dk(g, 1.3), v(0, 0, 1.4), 4); q.orb(v(0, 6.4, 6.6), v(0.9, 0.7, 0.7), g); q.orb(v(0, 3.4, 5.6), v(0.6, 0.6, 0.4), h("#e83030"), true, 0)

static func pharaoh() -> Dictionary:
	var F := Fig.new(); var sk := h("#c89a6a"); var g := h("#e8c040"); var b := h("#3a5ab0"); var q := face(sk, h("#f8f4e8"), {"brow": h("#1a1410")}); nemes(q, g, b)
	for d in [-1, 1]: q.orb(v(d * 1.85, 0.3, 4.55), v(0.42, 0.42, 0.25), h("#1a1410"), false, 0); q.limb_box(v(d * 2.6, 0.2, 4.2), v(d * 4.0, -0.2, 2.9), 0.2, h("#1a1410"), false)
	q.turned([-8.4, -8.2, -4.4, -4.3], [0.4, 0.95, 0.6, 0.2], 7, [h("#2a1c10"), b, h("#2a1c10")]) ; var t := top_(F, h("#f0e8d0"), g, b, {"skin": sk, "gem": h("#40e0ff")})
	t.turned([F.T1 - 3.4, F.T1 - 3.2, F.T1 - 1.5], [5.4, 5.75, 5.3], 18, [g, dk(g, 1.15)], 0.8)
	return {"head": q, "robe": robe_(F, h("#f0e8d0"), g, {"panel": g, "folds": 13.0}), "body": t, "arm": arm_(F, sk, sk, sk, {"cuff": g}), "wpn": staff_(g, h("#40e0ff"), "gold")}

# ================= the ones on two legs =================

static func giant() -> Dictionary:
	var F := Fig.new({"th": 1.25, "lg": 0.9, "hs": 0.85}); var sk := h("#c8986a"); var fu := h("#6b4a28"); var q := face(sk, h("#f0e8d8"), {"r": F.HR * 1.05, "brow": h("#6a4020"), "hair": h("#5a3418"), "beard": h("#6a4020"), "blen": 2.6})
	for d in [-1, 1]: q.orb(v(d * 1.85, 0.3, 4.6), v(0.4, 0.4, 0.25), h("#1a1008"), false, 0)
	var b := trunk(F, sk, sk, {"bare": true, "belly": dk(sk, 1.04), "belt": h("#4a2e16"), "buckle": h("#e8e0c8"), "hem": fu, "torn": 2.6}); furs(b, F, fu)
	return {"head": q, "body": b, "arm": arm_(F, sk, sk, sk, {"cuff": fu}), "leg": leg_(F, sk, h("#5a3a1a"), {"bulk": 1.05}), "wpn": club_(h("#6a4424"))}

static func furs(b: ML, F: Fig, fu: Color) -> void: # a hide over one shoulder
	for i in 10: var t := i / 9.0; b.spike(v((-5.4 + t * 9.4) * F.k, F.T0 + 2.4 + t * 8.0, (3.1 - absf(t - 0.5) * 2.0) * F.k), v((-4.4 + t * 9.4) * F.k, F.T0 - 0.6 + t * 8.0, (3.9 - absf(t - 0.5) * 2.0) * F.k), 1.7, 5, fu, dk(fu, 1.3))

static func zombie() -> Dictionary:
	var F := Fig.new({"th": 1.1}); var sk := h("#7a9a6a"); var c := h("#4a6a8a"); var q := face(sk, h("#f0f0a0"), {"glow": true, "hair": h("#4a5a3a")}); q.orb(v(2.6, 3.4, 3.4), v(1.5, 1.2, 1.0), h("#7a2a2a"))
	for i in 4: q.box(v(-1.2 + i * 0.65, -3.0, 4.2), v(-0.8 + i * 0.65, -2.5, 4.75), h("#e0d8a8"))
	var b := trunk(F, c, sk, {"belt": h("#2a2018"), "hem": c, "torn": 2.4}); b.orb(v(1.0, F.T0 + 5.4, 2.9), v(1.9, 1.7, 0.8), h("#7a2a2a")); for i in 3: b.limb_box(v(-0.6, F.T0 + 4.5 + i * 0.95, 3.65), v(2.4, F.T0 + 4.8 + i * 0.95, 3.65), 0.3, h("#e8e4d0"), false)
	var a := arm_(F, c, sk, sk, {"claw": h("#c8c08a")}); for i in 6: var t := TAU * i / 6.0; a.spike(v(cos(t) * 1.7, -3.9, sin(t) * 1.7), v(cos(t) * 2.0, -5.8 - (i % 2), sin(t) * 2.0), 0.95, 4, c, dk(c, 0.8))
	return {"head": q, "body": b, "arm": a, "leg": leg_(F, h("#3a4a6a"), h("#2e2a28"))}

static func horned_helm(q: ML, c: Color) -> void:
	var s := Sculpt.new(); s.tone = mottle(dk(c, 0.7), 0.5); s.ball(v(0, 1.8, -0.5), v(5.2, 4.7, 5.3), c, 0.4); s.block(v(0, -3.4, 2), v(9, 4.4, 9), 0.2, dk(c, 0.6), 0.2, Sculpt.turn(0.12, 0, 0), -1); s.bake(q, 1.1)
	q.xf = Transform3D(Sculpt.turn(0.12, 0, 0), v(0, 1.0, -0.4)); q.turned([-0.3, -0.2, 1.3, 1.4], [4.8, 5.7, 5.6, 4.8], 16, [dk(c, 0.8), dk(c, 1.35), dk(c, 0.9)]); q.xf = Transform3D.IDENTITY; q.box(v(-0.6, -2.0, 4.4), v(0.6, 2.2, 5.5), dk(c, 1.2))
	for d in [-1, 1]: q.spike(v(d * 4.2, 3.0, -0.4), v(d * 8.2, 10.0, 0.6), 1.7, 7, h("#8a7a5a"), h("#f4ecd4"), v(d * 2.6, -1.8, 0), 5)

static func bonearcher() -> Dictionary:
	var F := Fig.new(); var D := bones(F, h("#ded8c2")); var q := skull(h("#d8d4c0"), h("#60ff90")); horned_helm(q, h("#5a5a62")); D["head"] = q; q = D["body"]; quiver(q, F, h("#5a3a1c"), h("#4aa8d8"), -4.0)
	for d in [-1, 1]: q.xf = Transform3D(Sculpt.turn(0, 0, -d * 0.35), v(d * 5.4, F.T1 - 0.9, 0)); q.turned([-1.4, -1.2, 0.8, 1.9], [2.2, 2.7, 2.1, 0.0], 9, [h("#4a4a52"), h("#5a5a62"), h("#74747e")]); q.spike(v(0, 1.4, 0), v(0, 4.6, 0), 0.7, 5, h("#8a7a5a"), h("#f0e8cc"))
	q.xf = Transform3D.IDENTITY; q.turned([F.T0 - 0.2, F.T0, F.T0 + 1.6, F.T0 + 1.8], [3.3, 4.2, 4.1, 3.3], 14, [h("#3a2414"), h("#5a3a1c"), h("#3a2414")], 0.62); skirt(q, F.T0 - 4.6, F.T0 + 0.8, 4.6, 3.9, h("#6a2a22"), NO, {"torn": 3.0, "folds": 7.0}); return D

static func impy(sk: Color, dkc: Color, wc: Color, hornc: Color, ec: Color, orb: Color, boltt: bool) -> Dictionary:
	var F := Fig.new({"lg": 0.8, "hs": 1.1}); var q := m(41); var s := Sculpt.new(); s.tone = mottle(dkc, 0.45); q.xf = Transform3D(Basis.from_scale(Vector3.ONE * 1.08), Vector3.ZERO)
	s.ball(v(0, 0.6, -0.2), v(4.9, 4.5, 4.7), sk); s.ball(v(0, -2.5, 1.5), v(3.4, 2.1, 3.0), sk, 1.2); s.limb(v(0, 0, 4.4), v(0, -0.9, 5.8), 0.6, 0.7, dk(sk, 1.15), 0.4); s.block(v(0, -2.8, 4.4), v(2.4, 0.5, 1.1), 0.3, h("#2a0c08"), 0.25, Basis.IDENTITY, -1)
	for d in [-1, 1]: s.limb(v(d * 3.2, 2.2, 3.4), v(d * 0.6, 1.0, 4.9), 0.9, 0.7, dkc, 0.4); s.limb(v(d * 4.2, 0.4, -0.4), v(d * 8.8, 2.8, -2.2), 1.5, 0.5, sk, 0.6); s.ball(v(d * 2.0, 0.1, 4.9), v(1.3, 0.95, 0.9), dkc, 0.3, Basis.IDENTITY, -1)
	s.bake(q, 0.9)
	for d in [-1, 1]:
		eye(q, v(d * 2.0, 0.2, 4.1), 1.0, ec, true, 0.35, true); q.spike(v(d * 2.4, 3.8, 0.8), v(d * 3.6, 9.4, 1.8), 1.25, 6, dk(hornc, 0.8), dk(hornc, 1.5), v(d * 1.8, 0, -1.2), 4, boltt)
		for i in 2: q.spike(v(d * (0.7 + i * 1.0), -2.3, 4.75), v(d * (0.7 + i * 1.0), -3.4, 4.9), 0.35, 4, h("#f0ead0"), h("#fffbe8"))
	var b := trunk(F, sk, sk, {"bare": true, "belly": dk(sk, 1.18), "hem": h("#3a2418"), "torn": 2.2, "belt": h("#2a1810")}); tail_(b, F, dkc, 8.0, dk(hornc, 1.2), true)
	return {"head": q, "body": b, "arm": arm_(F, sk, sk, sk, {"claw": dk(hornc, 1.6), "cuff": h("#4a3020")}), "leg": leg_(F, sk, dkc, {"bare": dk(hornc, 1.6)}), "wing": wing_(9.5, dkc, wc, hornc), "wpn": wand_(dk(hornc, 0.9) if not boltt else h("#2a3a7a"), orb)}

static func imp() -> Dictionary: return impy(h("#e8602a"), h("#b03c14"), h("#8a2a1a"), h("#4a2214"), h("#ffe040"), h("#ffd040"), false)
static func stormimp() -> Dictionary: return impy(h("#6a8ad8"), h("#4660a8"), h("#3a5698"), h("#e8f040"), h("#ffffff"), h("#ffe840"), true)

# a hooded archer. o: extra bits by monster
static func ranger(sk: Color, c: Color, bot: Color, bt: Color, hd: Color, ec: Color, glow: bool, belt: Color, cape: Color, fl: Color, torn: float) -> Dictionary:
	var F := Fig.new(); var q := face(sk, ec, {"glow": glow, "mouth": dk(sk, 0.6)}); hood(q, hd, 5.7); var b := trunk(F, c, sk, {"belt": belt, "hem": c, "trim": dk(c, 1.4), "torn": torn, "strap": dk(belt, 0.8)}); quiver(b, F, dk(belt, 0.9), fl, -5.2)
	if cape.a > 0: mantle(b, F, cape, h("#e8c040"))
	var D := {"head": q, "body": b, "arm": arm_(F, c, dk(c, 0.9), h("#4a3424"), {"cuff": dk(belt, 1.15)}), "leg": leg_(F, bot, bt)}
	if cape.a > 0: D["cape"] = cape_(F, cape, dk(cape, 0.6), torn)
	return D

static func ember() -> Dictionary:
	var D := ranger(h("#c89070"), h("#5a4640"), h("#3e3432"), h("#2e2424"), h("#8a421e"), h("#ff9a30"), true, h("#5a3018"), h("#6a3216"), h("#ff8a30"), 2.2); var q: ML = D["body"]; for i in 5: q.orb(v(-3 + i * 1.5, 17.6 - (i % 2) * 1.4, 3.3), v(0.4, 0.4, 0.3), h("#ff9a30"), true, 0)
	return D
static func icearcher() -> Dictionary:
	var D := ranger(h("#e8d0b8"), h("#dce8ee"), h("#8a9aa8"), h("#5a6a78"), h("#f0f6fa"), h("#2a4a7a"), false, h("#5a8ab0"), h("#d8e4ec"), h("#8ad0ff"), 0.0); var q: ML = D["head"]; var s := Sculpt.new(); s.lump = 0.6; s.lump_f = 0.7
	for i in 11: var a := -0.75 + i / 10.0 * (PI + 1.5); s.ball(v(cos(a) * 4.9, sin(a) * 5.0 + 0.2, 2.6), v(1.2, 1.2, 1.2), h("#ffffff"), 0.6)
	s.bake(q, 1.1); return D
static func nightbow() -> Dictionary:
	return ranger(h("#8a8aa0"), h("#34344a"), h("#22222e"), h("#181822"), h("#45306a"), h("#b070ff"), true, h("#5a5a70"), h("#26263a"), h("#b070ff"), 3.0)

static func frostling() -> Dictionary:
	var F := Fig.new(); var sk := h("#8ac8e8"); var ice := h("#c8ecff"); var c := h("#5a8ab0"); var q := face(sk, h("#1a3a8a"), {"ears": "elf"})
	for i in 9: var x := (i % 5 - 2) * 1.7; var z := 1.6 if i < 5 else -1.8; q.spike(v(x, 4.4 - absf(x) * 0.35, z), v(x * 1.8, 10.4 - absf(x) * 1.0, z - 1.4), 1.05, 5, sk, h("#f0faff"))
	for d in [-1, 1]: q.spike(v(d * 1.4, -4.2, 3.6), v(d * 1.7, -7.0, 4.0), 0.7, 4, ice, h("#ffffff"))
	var b := trunk(F, c, sk, {"belt": h("#3a5a80"), "buckle": ice, "hem": c, "trim": h("#e8f4ff")}); for d in [-1, 1]: for i in 3: b.spike(v(d * (4.2 + i), F.T1 + 0.2, 0.6 - i), v(d * (6.0 + i * 1.6), F.T1 + 4.2 - i, -i), 0.9, 5, h("#8ad0f0"), h("#f4fcff"))
	var w := m(42); w.turned([-1.7, -1.6, 1.5, 1.6], [0.2, 0.6, 0.6, 0.2], 6, [h("#2a4060"), h("#3a5a80")]); w.spike(v(0, 1.4, 0), v(0.3, 13.0, 0), 1.35, 5, h("#8ad0f0"), h("#ffffff"), v(0.4, 0, 0), 3); w.spike(v(-0.4, 1.6, 0), v(-2.6, 5.4, 0), 0.7, 4, h("#8ad0f0"), h("#ffffff")); w.spike(v(0.4, 1.6, 0), v(2.4, 4.4, 0), 0.7, 4, h("#8ad0f0"), h("#ffffff"))
	return {"head": q, "body": b, "arm": arm_(F, c, sk, sk, {"claw": h("#f0faff"), "cuff": h("#e8f4ff")}), "leg": leg_(F, h("#3a5a80"), h("#2a4060")), "wpn": w}

static func fishy(sk: Color, bel: Color, fin: Color, sc: float) -> ML: # a fish-man's head
	var q := m(43); q.xf = Transform3D(Basis.from_scale(Vector3.ONE * sc), Vector3.ZERO); var s := Sculpt.new(); s.tone = scales(sk, dk(sk, 0.55), bel); s.ball(v(0, 0.6, 0), v(4.7, 4.5, 5.0), sk); s.ball(v(0, -2.2, 2.4), v(4.0, 2.2, 3.4), sk, 1.0); s.block(v(0, -2.0, 5.2), v(3.0, 0.5, 1.4), 0.3, h("#4a1a24"), 0.3, Basis.IDENTITY, -1)
	s.limb(v(-2.8, -1.4, 4.4), v(2.8, -1.4, 4.4), 0.7, 0.7, dk(sk, 1.3), 0.4); s.limb(v(-2.8, -2.9, 4.4), v(2.8, -2.9, 4.4), 0.8, 0.8, bel, 0.4); for d in [-1, 1]: s.ball(v(d * 3.4, 1.4, 2.8), v(1.7, 1.7, 1.6), sk, 0.5)
	s.bake(q, 0.92)
	for d in [-1, 1]:
		q.orb(v(d * 3.7, 1.5, 3.5), v(1.35, 1.35, 1.2), h("#f0f0c0"), true); q.orb(v(d * 3.95, 1.5, 4.5), v(0.5, 0.75, 0.4), h("#101010"), false, 0)
		for i in 3: q.spike(v(d * (0.6 + i * 0.95), -1.7, 4.9), v(d * (0.6 + i * 0.95), -2.7, 5.1), 0.3, 4, h("#f0ead0"), h("#ffffff"))
		q.xf = Transform3D(Basis.from_scale(v(d * sc, sc, sc)) * Sculpt.turn(0, 0.5, 0), v(d * 4.0 * sc, 0, -0.6)); q.plate([Vector2(0, -2.4), Vector2(2.4, -4.4), Vector2(2.9, -1.4), Vector2(5.2, -0.8), Vector2(3.8, 1.2), Vector2(5.4, 4.0), Vector2(2.6, 3.4), Vector2(0, 2.4)], -0.15, 0.15, fin, 0.35)
	q.xf = Transform3D(Basis(Vector3.UP, PI / 2).scaled(Vector3.ONE * sc), Vector3.ZERO); q.plate([Vector2(-4.0, 3.6), Vector2(-3.4, 6.0), Vector2(-1.2, 7.0), Vector2(0.4, 9.2), Vector2(2.4, 8.4), Vector2(4.8, 8.8), Vector2(4.6, 5.4), Vector2(6.0, 3.0), Vector2(3.6, 1.0)], -0.2, 0.2, fin, 0.3)
	q.xf = Transform3D.IDENTITY; return q

static func merfolk() -> Dictionary:
	var F := Fig.new({"th": 1.15, "hs": 1.1}); var sk := h("#2f9484"); var bl := h("#a8d8b0"); var fin := h("#4ac8a8"); var t := scales(sk, dk(sk, 0.55), bl); var b := trunk(F, sk, sk, {"bare": true, "belly": bl, "tone": t, "belt": h("#6a5a3a"), "buckle": h("#f0d8c0"), "hem": h("#1a5a4a"), "torn": 3.0}); tail_(b, F, sk, 7.0, fin, true)
	var a := arm_(F, sk, sk, sk, {"claw": h("#e8e0c0"), "tone": t}); a.plate([Vector2(1.4, -4.2), Vector2(4.6, -3.0), Vector2(3.6, -5.4), Vector2(4.6, -7.4), Vector2(1.4, -8.0)], -0.15, 0.15, fin, 0.25)
	var w := club_(h("#8a6a3a")); for i in 4: w.orb(v(cos(i * 1.9) * 3.0, 9.6 + i * 2.0, sin(i * 1.9) * 3.0), v(1.2, 0.9, 1.2), h("#e8d8c0"))
	return {"head": fishy(sk, bl, fin, 1.08), "body": b, "arm": a, "leg": leg_(F, sk, h("#1f6a5c"), {"bare": h("#e8e0c0"), "tone": t}), "wpn": w}

static func harpooner() -> Dictionary:
	var F := Fig.new(); var sk := h("#5a8aa0"); var c := h("#43566a"); var q := fishy(sk, h("#a8c8d0"), h("#7ab0c8"), 1.0); var s := Sculpt.new(); var hc := h("#5a6c7e"); s.ball(v(0, 2.6, -0.6), v(5.1, 4.2, 5.2), hc, 0.4); s.block(v(0, -2.0, 1), v(9, 4.2, 9), 0.2, dk(hc, 0.6), 0.2, Basis.IDENTITY, -1); s.bake(q, 1.1); q.turned([2.0, 2.1, 3.1, 3.2], [4.6, 5.6, 5.5, 4.6], 16, [dk(hc, 0.8), dk(hc, 1.3), hc])
	var b := trunk(F, c, sk, {"belt": h("#8a6a3a"), "hem": c, "trim": dk(c, 1.4), "strap": h("#8a6a3a")}); for i in 8: var a := i * 0.785; b.xf = Transform3D(Sculpt.turn(0.3, 0, 0.2), v(-4.6, F.T0 - 0.8, 1.8)); b.limb_box(v(cos(a) * 2.0, sin(a) * 2.0, 0), v(cos(a + 0.785) * 2.0, sin(a + 0.785) * 2.0, 0), 0.5, h("#c8b080"), false)
	b.xf = Transform3D.IDENTITY; var w := m(44); w.pole([v(0, -10, 0), v(0, 7, 0), v(0, 24, 0)], [0.65, 0.65, 0.6], 6, [h("#7a5a3a"), h("#8a6a46")], 0.9); w.turned([21, 21.2, 24.6, 24.8], [0.6, 1.0, 1.0, 0.5], 7, [h("#c8b080")]); w.plate([Vector2(-0.5, 24), Vector2(0.5, 24), Vector2(0.6, 26.4), Vector2(2.4, 25.0), Vector2(1.2, 28.6), Vector2(0, 32.0), Vector2(-1.2, 28.6), Vector2(-2.4, 25.0), Vector2(-0.6, 26.4)], -0.2, 0.2, h("#d0d4dc"), 0.3)
	return {"head": q, "body": b, "arm": arm_(F, c, sk, sk, {"pad": hc}), "leg": leg_(F, h("#34465a"), h("#22303e")), "wpn": w}

static func wraps(c: Color, c2: Color) -> Callable: # strips of linen, round and round
	return func(p: Vector3, _n: Vector3, cc: Color) -> Color:
		var f := fposmod(p.y * 0.55 + sin(atan2(p.x, p.z) + floorf(p.y * 0.2)) * 0.32, 1.0); return c2 if f < 0.24 else (dk(cc, 1.06) if f < 0.6 else cc)

static func mummy() -> Dictionary:
	var F := Fig.new({"th": 1.12}); var c := h("#d8c8a0"); var c2 := h("#9a8a66"); var t := wraps(c, c2); var q := m(45); var s := Sculpt.new(); s.tone = t; s.ball(v(0, 0.7, -0.2), v(4.8, 4.7, 4.8), c); s.ball(v(0, -2.6, 1.2), v(3.3, 2.2, 3.1), c, 1.4); s.block(v(0, 0.4, 5.0), v(3.7, 0.95, 1.4), 0.4, h("#1a140e"), 0.3, Basis.IDENTITY, -1); s.block(v(0.2, -2.7, 4.7), v(1.6, 0.4, 0.9), 0.2, h("#1a140e"), 0.2, Sculpt.turn(0, 0, 0.12), -1); s.bake(q, 0.9)
	for d in [-1, 1]: q.orb(v(d * 1.8, 0.4, 3.9), v(0.85, 0.7, 0.6), h("#40ff80"), true)
	var loose := func(z: ML, p: Vector3, d: Vector3) -> void: # a strip hanging loose
		for i in 4: var a := p + d * i + v(sin(i * 1.7) * 0.4, 0, 0); z.quad(a, a + v(1.1, 0, 0), a + d + v(1.1, 0, 0), a + d, c); z.quad(a + d, a + d + v(1.1, 0, 0), a + v(1.1, 0, 0), a, dk(c, 0.7))
	loose.call(q, v(3.6, 1.0, -2.6), v(0.2, -1.8, -0.5)); var b := trunk(F, c, c, {"tone": t, "belt": h("#b08a3a"), "buckle": h("#40c8b0")}); loose.call(b, v(-3.4, F.T0 + 1, 3.0), v(-0.1, -1.7, 0.2)); loose.call(b, v(2.0, F.T0 + 1, 3.2), v(0.1, -1.3, 0.1)); b.orb(v(0, F.T1 - 3.0, 3.6), v(1.5, 1.2, 0.6), h("#40c8b0")); for d in [-1, 1]: b.plate([Vector2(d * 1.2, F.T1 - 3.4), Vector2(d * 4.0, F.T1 - 2.2), Vector2(d * 3.6, F.T1 - 3.6), Vector2(d * 1.2, F.T1 - 4.0)], 3.2, 3.8, h("#d0a840"), 0.1)
	var a2 := arm_(F, c, c, c, {"tone": t}); loose.call(a2, v(-0.4, -7.6, -1.5), v(0.1, -1.5, -0.3)); return {"head": q, "body": b, "arm": a2, "leg": leg_(F, c, h("#c8b890"), {"bare": NO, "tone": t})}

static func skyarcher() -> Dictionary:
	var F := Fig.new(); var sk := h("#e8d0b8"); var c := h("#a8b8d8"); var g := h("#e8c040"); var q := face(sk, h("#2a3a6a"), {"hair": h("#e8c040")}); q.turned([2.4, 2.5, 3.3, 3.4], [4.6, 5.4, 5.3, 4.6], 16, [g, dk(g, 1.2), g])
	for d in [-1, 1]: q.xf = Transform3D(Basis.from_scale(v(d, 1, 1)) * Sculpt.turn(0, 0.9, 0), v(d * 5.0, 2.4, 0.6)); q.plate([Vector2(0, 0), Vector2(3.4, 2.6), Vector2(2.6, 1.0), Vector2(4.0, 1.0), Vector2(1.4, -0.8)], -0.2, 0.2, h("#ffffff"), 0.2); q.xf = Transform3D.IDENTITY
	var b := trunk(F, c, sk, {"belt": g, "buckle": h("#ffffff"), "hem": h("#c8d4ea"), "trim": g, "plate": h("#d8e0f0")}); quiver(b, F, h("#8a94b0"), g, -5.0); return {"head": q, "body": b, "arm": arm_(F, c, sk, sk, {"cuff": g, "pad": h("#d8e0f0")}), "leg": leg_(F, h("#7a8aac"), h("#4a5a7a"), {"knee": g}), "wing": feathers(12.5, h("#f4f4fa"), h("#c0cce4"))}

static func feathers(ws: float, c: Color, c2: Color) -> ML: # a bird's wing: three rows of long feathers off a bent arm
	var q := m(46); var P := [v(0, 0, 0), v(ws * 0.3, 4.4, 0), v(ws * 0.66, 5.4, 0), v(ws, 3.4, 0)]; q.pole(P, [1.1, 1.1, 0.8, 0.3], 6, [c, dk(c, 0.95)], 1.0)
	for row in 3:
		for i in 9:
			var t := i / 8.0; var u := t * 2.999; var j := int(u); var p := (P[j] as Vector3).lerp(P[j + 1], u - j); var ln := (9.5 - row * 2.6) * (0.75 + 0.45 * t); var a := lerpf(-0.12, 0.95, t * t)
			q.xf = Transform3D(Basis(Vector3.BACK, a), p + v(0, 0, 0.18 * row - 0.2)); q.plate([Vector2(-0.95, 0.3), Vector2(0.95, 0.3), Vector2(1.0, -ln * 0.75), Vector2(0, -ln), Vector2(-1.0, -ln * 0.75)], -0.08, 0.08, c.lerp(c2, 0.7 - row * 0.35), 0.14)
	q.xf = Transform3D.IDENTITY; return q

static func drakeling() -> Dictionary:
	var F := Fig.new({"th": 1.15}); var sk := h("#b84426"); var t := scales(sk, dk(sk, 0.55), h("#010203")); var ir := h("#7a3a2a"); var b := trunk(F, h("#8a2a1a"), sk, {"belt": h("#3a1a10"), "hem": h("#6a1a10"), "plate": h("#e8a050"), "torn": 1.6}); tail_(b, F, sk, 10.0, h("#e8d0a0"))
	return {"head": drakehead(sk, h("#ffd030"), h("#e8d0a0")), "body": b, "arm": arm_(F, sk, sk, sk, {"claw": h("#f0e0c0"), "pad": ir, "padspike": h("#e8d0a0"), "tone": t}), "leg": leg_(F, h("#7a2416"), dk(sk, 0.8), {"bare": h("#f0e0c0")}), "off": shield_(F, 5.4, h("#5a5a62"), h("#8a8a92"), h("#e8a050")), "wpn": sword_(17, 1.15, h("#c8ccd4"), h("#c8a040"))}

static func firebow() -> Dictionary:
	var F := Fig.new(); var sk := h("#d0662a"); var t := scales(sk, dk(sk, 0.55), h("#010203")); var c := h("#6a3a1a"); var b := trunk(F, c, sk, {"belt": h("#3a2010"), "hem": c, "torn": 2.2, "strap": h("#8a5a2a")}); tail_(b, F, sk, 9.5, h("#ffb040")); quiver(b, F, h("#5a2e14"), h("#ff8a30"), -5.0)
	var q := drakehead(sk, h("#ffe040"), h("#4a2814")); flame(q, v(0, 3.6, -2.0), 1.9, h("#ffe070"), h("#ff7a20"), 5); return {"head": q, "body": b, "arm": arm_(F, sk, sk, sk, {"claw": h("#f0e0c0"), "cuff": h("#4a2a10"), "tone": t}), "leg": leg_(F, h("#4a2a10"), dk(sk, 0.8), {"bare": h("#f0e0c0")})}

static func drake() -> Dictionary:
	var F := Fig.new({"th": 1.2}); var sk := h("#b83222"); var t := scales(sk, dk(sk, 0.5), h("#010203")); var bk := h("#3a1410"); var ho := h("#4a2e20"); var b := trunk(F, h("#6a2016"), sk, {"belt": h("#2a0c08"), "buckle": h("#ffb040"), "hem": bk, "plate": h("#e8a050"), "torn": 1.4}); tail_(b, F, sk, 13.0, h("#ffb040")); quiver(b, F, h("#4a1a10"), h("#ffb040"), -5.4)
	return {"head": drakehead(sk, h("#ffd030"), ho, 5.4, true), "body": b, "arm": arm_(F, sk, sk, sk, {"claw": h("#f0e0c0"), "pad": bk, "padspike": h("#ffb040"), "cuff": bk, "tone": t}), "leg": leg_(F, h("#541a12"), dk(sk, 0.75), {"bare": h("#f0e0c0"), "knee": h("#e8a050")}), "wing": wing_(16.0, dk(sk, 0.85), h("#6a1610"), h("#e8d0a0"))}

static func colossus() -> Dictionary:
	var F := Fig.new(); var D := bones(F, h("#d8d4c0")); var q := skull(h("#e8e4d0"), h("#ff4030")); for d in [-1, 1]: q.spike(v(d * 3.4, 2.8, -0.4), v(d * 5.6, 8.4, 3.4), 1.4, 7, h("#8a7a5a"), h("#f4ecd4"), v(d * 2.4, 0, -1.4), 5)
	q.limb_box(v(1.6, 4.9, 1.8), v(2.9, 2.6, 3.0), 0.2, h("#2a1c14"), false); D["head"] = q; q = D["body"]; q.orb(v(0, F.T1 - 4.6, 0), v(1.5, 1.7, 1.3), h("#ff4030"), true); q.turned([F.T0 - 0.2, F.T0, F.T0 + 1.7, F.T0 + 1.9], [3.4, 4.3, 4.2, 3.4], 14, [h("#3a2414"), h("#5a3a1c"), h("#3a2414")], 0.65); skirt(q, F.T0 - 5.0, F.T0 + 0.8, 4.9, 4.0, h("#5a4a3a"), NO, {"torn": 3.4, "folds": 7.0})
	for i in 3: q.orb(v(-2.4 + i * 2.4, F.T0 + 0.6, 3.1), v(1.0, 1.1, 0.8), h("#e8e4d0"))
	for d in [-1, 1]: for i in 3: q.spike(v(d * (4.6 + i * 0.5), F.T1 - 0.2, 0.8 - i * 0.9), v(d * (6.4 + i * 1.4), F.T1 + 3.8 - i * 1.0, 1.0 - i * 1.6), 0.8, 5, h("#b8b098"), h("#f4ecd4"))
	D["wpn"] = club_(h("#e8e0c8"), true); return D

static func brute() -> Dictionary:
	var F := Fig.new({"th": 1.55, "hs": 0.85}); var D := rocky(h("#4e362c"), h("#22150f"), h("#ff6a10"), F); var q: ML = D["body"]; flame(q, v(0, F.T1 - 0.4, -2.8), 2.6, h("#ffd060"), h("#ff6a10"), 7)
	for d in [-1, 1]: q.spike(v(d * 6.4, F.T1 + 0.4, 0), v(d * 9.4, F.T1 + 5.6, -1.2), 2.0, 5, h("#22150f"), h("#6a4a3c")); q.spike(v(d * 4.0, F.T1 + 0.6, -1.6), v(d * 5.2, F.T1 + 5.0, -3.8), 1.6, 5, h("#22150f"), h("#6a4a3c"))
	q = D["head"]; for d in [-1, 1]: q.spike(v(d * 2.8, 2.6, -0.4), v(d * 5.8, 7.4, 0.8), 1.5, 5, h("#22150f"), h("#ff8a30"), v(d * 1.2, -0.6, 0), 3)
	return D

static func shaggy(q: ML, y0: float, y1: float, rx: float, rz: float, c: Color, rows: int, n: int, ln: float) -> void:
	for j in rows:
		for i in n: var a := TAU * (i + 0.5 * (j % 2)) / n; var y := lerpf(y0, y1, float(j) / maxf(1, rows - 1)); var e := v(cos(a) * rx, y, sin(a) * rz); q.spike(e, e + v(cos(a) * 1.0, -ln, sin(a) * 1.0), 1.25, 4, dk(c, 0.92), dk(c, 1.08))

static func yeti() -> Dictionary:
	var F := Fig.new({"th": 1.5, "hs": 0.95}); var w := h("#e4ebf2"); var sk := h("#8ab0d0"); var q := m(47); var s := Sculpt.new(); s.tone = mottle(h("#b8c8dc"), 0.5); s.ball(v(0, 1.2, -0.8), v(5.2, 5.0, 4.8), w); s.ball(v(0, -0.9, 2.4), v(3.8, 3.7, 2.6), sk, 0.4); s.ball(v(0, -2.6, 3.6), v(2.9, 1.8, 1.9), dk(sk, 1.1), 0.7); s.limb(v(-3.2, 1.5, 3.6), v(3.2, 1.5, 3.6), 1.0, 1.0, w, 0.4); s.block(v(0, -3.0, 5.3), v(2.0, 0.55, 1.0), 0.3, h("#1a1a2a"), 0.2, Basis.IDENTITY, -1); s.bake(q, 0.95)
	for d in [-1, 1]: eye(q, v(d * 1.7, 0.2, 4.7), 0.72, h("#d8f4ff"), true, 0.4); q.orb(v(d * 0.55, -1.4, 5.6), v(0.4, 0.35, 0.3), h("#2a3a50"), false, 0); q.spike(v(d * 1.6, -3.6, 5.0), v(d * 1.9, -1.2, 5.7), 0.5, 5, h("#f0ead8"), h("#ffffff")); q.spike(v(d * 3.6, 3.8, -0.4), v(d * 7.0, 6.6, 1.2), 1.3, 7, h("#5a6a80"), h("#c8d8e8"), v(d * 1.0, -1.4, 0), 4)
	for i in 12: var a := i * 2.4; var e := v(cos(a) * 3.8, 3.0 + (i % 3) * 0.9, sin(a) * 3.4 - 1.4); q.spike(e, e + v(cos(a) * 1.4, 1.6, sin(a) * 1.4 - 0.6), 1.1, 4, w, h("#ffffff"))
	for i in 5: q.spike(v(-2.4 + i * 1.2, -4.0, 3.6), v(-2.6 + i * 1.3, -7.4 + absf(i - 2.0) * 0.8, 4.0), 0.9, 4, w, h("#ffffff"))
	var b := trunk(F, w, w, {"belly": h("#c4d6e6"), "lump": 0.5}); shaggy(b, F.T1 - 0.6, F.T0 + 1.0, 7.4, 4.4, w, 4, 13, 3.4)
	return {"head": q, "body": b, "arm": arm_(F, w, w, sk, {"fur": w, "claw": h("#3a4a60")}), "leg": leg_(F, w, sk, {"bare": h("#3a4a60"), "fur": w})}

static func rocgiant() -> Dictionary:
	var F := Fig.new({"th": 1.3}); var sk := h("#e0d0c0"); var c := h("#dfe5f0"); var w := h("#f8f8f8"); var q := face(sk, h("#3a5a9a"), {"hair": w, "long": true, "beard": w, "brow": w, "blen": 6.0}); q.turned([2.6, 2.7, 3.7, 3.8], [4.8, 5.6, 5.5, 4.8], 16, [h("#8a9ab8"), h("#c8d4ec"), h("#8a9ab8")]); q.orb(v(0, 3.2, 5.6), v(0.9, 0.9, 0.5), h("#80c8ff"), true)
	var b := trunk(F, c, sk, {"belt": h("#8a9ab8"), "buckle": h("#e8c040"), "hem": h("#c8d4ea"), "trim": h("#8a9ab8"), "bare": true}); var s := Sculpt.new(); s.lump = 0.5; s.lump_f = 0.25 # it stands in a cloud
	for i in 11: var a := i * 2.4; var r := 3.0 + (i % 4) * 1.7; s.ball(v(cos(a) * r * 1.35, 0.6 + (i % 3) * 0.8, sin(a) * r * 1.1), v(3.6, 2.8, 3.4), h("#f0f4fa"), 1.8)
	s.tone = mottle(h("#c0cee4"), 0.7, 0.6); s.bake(b, 1.8); return {"head": q, "body": b, "arm": arm_(F, c, sk, sk, {"cuff": h("#8a9ab8"), "pad": h("#c8d4ec")}), "leg": leg_(F, h("#d0d8e4"), h("#e8eef8"))}

static func stormg() -> Dictionary:
	var F := Fig.new({"th": 1.3}); var sk := h("#8a9ac8"); var c := h("#4a5a9a"); var y := h("#ffe840"); var w := h("#d0d0dc"); var q := face(sk, y, {"glow": true, "hair": w, "long": true, "beard": w, "brow": w, "blen": 8.0}); crown_(q, 3.2, 5.2, h("#80d0ff"))
	var b := trunk(F, c, sk, {"belt": h("#c8b030"), "buckle": h("#ffffff"), "hem": h("#3a4a84"), "trim": y, "plate": h("#7a8ac8")}); bolt_chest(b, F); mantle(b, F, h("#b8c0d8"), y, true); quiver(b, F, h("#2a3a6a"), y, -6.4)
	return {"head": q, "body": b, "arm": arm_(F, c, sk, sk, {"cuff": h("#c8b030"), "pad": h("#7a8ac8")}), "leg": leg_(F, h("#3a4a7a"), h("#2a3a5a"), {"knee": h("#c8b030")}), "cape": cape_(F, h("#2f4078"), h("#1a2448"))}

static func dknight() -> Dictionary:
	var F := Fig.new({"th": 1.25}); var ir := h("#34344a"); var p := h("#8a3ad0"); var gl := h("#c060ff"); var q := m(48); var s := Sculpt.new(); s.tone = mottle(h("#1c1c2a"), 0.6); s.ball(v(0, 0.8, -0.3), v(5.0, 5.1, 5.1), ir); s.block(v(0, -2.6, 1.8), v(3.2, 2.6, 3.4), 1.4, ir, 0.8); s.limb(v(0, 4.6, 3.6), v(0, -3.6, 5.6), 0.7, 0.8, dk(ir, 1.3), 0.5)
	for d in [-1, 1]: s.block(v(d * 2.0, 0.5, 5.0), v(1.7, 0.6, 1.8), 0.2, h("#08060c"), 0.2, Sculpt.turn(0, 0, d * 0.25), -1); for i in 3: s.block(v(d * (1.4 + i * 0.75), -2.8, 4.9), v(0.22, 0.95, 1.0), 0.1, h("#08060c"), 0.1, Basis.IDENTITY, -1)
	s.bake(q, 0.88)
	for d in [-1, 1]: q.orb(v(d * 1.9, 0.5, 3.7), v(1.0, 0.5, 0.6), gl, true); q.spike(v(d * 3.8, 3.0, -0.6), v(d * 6.2, 10.0, -3.0), 1.5, 6, h("#1c1c2a"), p, v(d * 2.0, -0.8, 0), 5)
	for i in 6: q.spike(v(0, 5.4 - i * i * 0.22, 1.6 - i * 1.4), v(0, 9.6 - i * i * 0.32, -0.6 - i * 1.9), 1.1, 5, h("#4a1a7a"), p) # a crest
	var b := trunk(F, h("#22222e"), ir, {"belt": h("#14141e"), "buckle": p, "hem": h("#2a1440"), "torn": 2.4, "plate": ir}); mantle(b, F, h("#2a0e44"), p); b.orb(v(0, F.T1 - 3.6, 4.6), v(1.3, 1.5, 0.7), gl, true); for d in [-1, 1]: b.limb_box(v(d * 0.8, F.T1 - 5.0, 4.4), v(d * 3.2, F.T1 - 7.6, 3.7), 0.22, gl)
	return {"head": q, "body": b, "arm": arm_(F, h("#22222e"), ir, h("#1c1c2a"), {"pad": ir, "padspike": p, "cuff": ir}), "leg": leg_(F, h("#22222e"), h("#1a1a26"), {"knee": ir}), "cape": cape_(F, h("#4a1a78"), h("#220a3a"), 3.4), "off": shield_(F, 6.0, h("#2a2a3a"), h("#4a4a62"), gl, true), "wpn": sword_(24, 1.5, h("#6a5a9a"), h("#6a2aa0"), gl)}

# ================= the beasts =================

static func spiderling() -> Dictionary: return spidery(h("#4a2c2c"), h("#3a2222"), h("#d03030"), h("#ff3030"), 1)
static func webshooter() -> Dictionary:
	var D := spidery(h("#7a6844"), h("#5a4832"), h("#c8b888"), h("#ffd040"), 2); var q: ML = D["body"]; q.orb(v(0, 6.2, -15.2), v(1.5, 1.5, 1.5), h("#f4f4f4")); for i in 3: q.spike(v((i - 1) * 0.6, 6.0, -15.8), v((i - 1) * 1.6, 2.4 + i, -19.0), 0.3, 4, h("#ffffff"), h("#ffffff"), v(0, -1, 0), 3)
	return D
static func webq() -> Dictionary: return spidery(h("#4a2238"), h("#38182a"), h("#e04078"), h("#ff40a0"), 1)
static func webqu() -> Dictionary: # the queen herself, from the waist up
	var F := Fig.new(); var sk := h("#c8a0c8"); var c := h("#6a2046"); var q := face(sk, h("#ff40a0"), {"glow": true, "fem": true, "hair": h("#241020"), "long": true, "mouth": h("#8a1040")}); crown_(q, 3.2, 5.0, h("#ff40a0"), h("#c8b0d0")); for d in [-1, 1]: q.orb(v(d * 1.0, 2.0, 4.3), v(0.42, 0.42, 0.3), h("#ff40a0"), true, 0)
	var b := top_(F, c, h("#2a1020"), h("#38182a"), {"fem": true, "skin": sk, "gem": h("#ff40a0")}); skirt(b, F.T0 - 1.6, F.L + 4.6, 5.8, 4.4, c, h("#c8b0d0"), {"torn": 1.6}); quiver(b, F, h("#38182a"), h("#ff40a0"), -4.6); return {"head": q, "body": b, "arm": arm_(F, sk, sk, sk, {"cuff": h("#38182a"), "claw": h("#38182a"), "bulk": 0.82})}

static func scorpio() -> Dictionary: # body, claw, leg (hip at 0, going out along +z), tail (its root at 0, going back and up)
	var c := h("#c8a040"); var c2 := h("#8a6420"); var D := {}; var s := Sculpt.new(); s.tone = mottle(c2, 0.6); s.ball(v(0, 4.2, 4.4), v(4.2, 2.4, 3.6), dk(c, 1.12)); for i in 5: s.ball(v(0, 4.2, 1.4 - i * 2.2), v(4.4 - absf(i - 1.0) * 0.4, 2.3, 1.7), c, 0.25)
	for d in [-1, 1]: s.limb(v(d * 1.0, 3.6, 7.4), v(d * 0.6, 3.2, 9.0), 0.9, 0.5, c2, 0.3)
	var q := m(50); s.bake(q, 1.05); for e in [[1.1, 6.2, 6.0, 0.7], [2.5, 5.6, 6.6, 0.5], [3.1, 5.2, 5.8, 0.4]]: for d in [-1, 1]: q.orb(v(d * e[0], e[1], e[2]), v(e[3], e[3], e[3]), h("#140c08"))
	for i in 5: q.spike(v(0, 6.3, 1.6 - i * 2.2), v(0, 7.7, 0.6 - i * 2.2), 0.6, 4, c2, h("#f0d890"))
	D["body"] = q; s = Sculpt.new(); s.tone = mottle(c2, 0.6); s.limb(v(0, 0, -0.5), v(0, 1.4, 5.2), 0.9, 1.0, c, 0.3); s.limb(v(0, 1.4, 5.2), v(0, 0.8, 9.0), 1.0, 1.1, c, 0.3); s.ball(v(0, 0.9, 11.4), v(2.4, 2.0, 3.3), dk(c, 1.12), 0.5); q = m(51); s.bake(q, 1.0)
	q.spike(v(1.2, 0.9, 13.2), v(0.3, 0.9, 19.4), 1.5, 6, c, c2, v(1.9, 0, 0), 4); q.spike(v(-1.1, 0.9, 13.2), v(-0.1, 0.9, 18.4), 1.3, 6, c, c2, v(-1.7, 0, 0), 4); D["claw"] = q
	s = Sculpt.new(); s.limb(v(0, 0, 0), v(0, 1.6, 4.6), 0.75, 0.7, c2, 0.2); s.limb(v(0, 1.6, 4.6), v(0, -3.0, 8.4), 0.7, 0.5, c, 0.2); q = m(52); s.bake(q, 0.9); q.spike(v(0, -2.8, 8.2), v(0, -3.7, 9.4), 0.5, 4, c2, h("#2a1a08")); D["leg"] = q
	s = Sculpt.new(); s.tone = mottle(c2, 0.6); var p := v(0, 0.5, 0); var a := 0.35; var N: Array = []
	for i in 6: N.append(p); s.ball(p, v(2.1 - i * 0.14, 1.9 - i * 0.12, 2.1 - i * 0.12), c if i % 2 else dk(c, 1.12), 0.3); a += 0.46; p += v(0, sin(a) * 3.3, -cos(a) * 3.3)
	s.ball(p, v(1.9, 2.1, 2.1), h("#a87a30"), 0.4); q = m(53); s.bake(q, 1.05); q.spike(p + v(0, 0.2, 1.2), p + v(0, -2.6, 5.4), 1.1, 6, h("#5a3a10"), h("#1a0c04"), v(0, 1.5, 0.6), 4); for i in 6: q.spike((N[i] as Vector3) + v(0, 1.4, -0.8), (N[i] as Vector3) + v(0, 2.8, -2.0), 0.5, 4, c2, h("#f0d890")); D["tail"] = q
	return D

static func crabking() -> Dictionary: # like the scorpion, without a tail
	var c := h("#d05430"); var c2 := h("#8a2a16"); var pale := h("#f0d0b0"); var D := {}; var s := Sculpt.new(); s.tone = func(p: Vector3, n: Vector3, cc: Color) -> Color: return pale if n.y < -0.55 else cc.lerp(c2, clampf(0.5 + sin(p.x * 1.1) * cos(p.z * 1.3) * 0.7 - 0.25, 0, 0.6))
	s.lump = 0.35; s.ball(v(0, 7.6, 0), v(9.2, 4.6, 6.8), c); s.ball(v(0, 5.4, 2.4), v(6.4, 2.6, 5.4), c, 1.0); s.block(v(0, 5.4, 7.6), v(2.8, 1.0, 1.4), 0.4, h("#2a0c08"), 0.3, Basis.IDENTITY, -1); var q := m(54); s.bake(q, 1.35)
	for d in [-1, 1]:
		q.spike(v(d * 2.6, 8.8, 5.4), v(d * 3.0, 15.2, 6.4), 0.95, 6, c, dk(c, 1.3), v(0, 0, 0), 1); q.orb(v(d * 2.85, 13.2, 6.1), v(1.5, 1.5, 1.4), h("#f8f0d8")); q.orb(v(d * 2.95, 13.3, 7.2), v(0.75, 0.9, 0.5), h("#101010"), false, 0); for i in 3: q.spike(v(d * (0.7 + i * 0.8), 5.9, 7.2), v(d * (0.6 + i * 0.7), 4.0, 8.4), 0.5, 4, pale, h("#fff4e0"))
		for i in 5: q.spike(v(d * (5.6 + i * 0.75), 8.6 + (i % 2) * 0.6, 4.4 - i * 2.0), v(d * (8.4 + i * 0.8), 10.6, 5.4 - i * 2.4), 0.95, 5, c, pale)
	for i in 9: var a := i * 2.4; q.orb(v(cos(a) * (2.0 + i * 0.5), 11.7 - i * 0.18, sin(a) * (1.4 + i * 0.36)), v(0.9, 0.55, 0.9), pale)
	q.xf = Transform3D(Basis.IDENTITY, v(0, 8.6, -0.6)); crown_(q, 2.6, 3.6, h("#40c8ff")); q.xf = Transform3D.IDENTITY; D["body"] = q
	s = Sculpt.new(); s.lump = 0.3; s.tone = mottle(c2, 0.6); s.limb(v(0, 0, -0.5), v(0, 1.2, 5.0), 1.5, 1.6, c, 0.4); s.limb(v(0, 1.2, 5.0), v(0, 0.6, 8.4), 1.5, 1.7, c, 0.4); s.ball(v(0, 0.8, 11.6), v(3.6, 3.0, 4.6), dk(c, 1.12), 0.6); q = m(55); s.bake(q, 1.2); q.spike(v(2.2, 0.8, 13.4), v(0.6, 0.8, 21.6), 2.3, 7, c, pale, v(2.6, 0, 0), 4); q.spike(v(-1.9, 0.8, 13.4), v(-0.3, 0.8, 20.0), 1.8, 7, c, pale, v(-2.2, 0, 0), 4)
	for i in 3: q.spike(v(1.9 - i * 0.2, 0.8, 14.6 + i * 1.5), v(0.9 - i * 0.2, 0.8, 15.0 + i * 1.5), 0.55, 4, pale, h("#ffffff")); q.spike(v((i - 1) * 1.6, 3.2, 10.4 + i), v((i - 1) * 2.1, 5.0, 10.6 + i), 0.8, 5, c, pale)
	D["claw"] = q; s = Sculpt.new(); s.tone = mottle(c2, 0.6); s.limb(v(0, 0, 0), v(0, 2.2, 5.6), 1.15, 1.05, c, 0.3); s.limb(v(0, 2.2, 5.6), v(0, -4.4, 9.6), 1.05, 0.7, dk(c, 0.85), 0.3); q = m(56); s.bake(q, 1.05); q.spike(v(0, -4.2, 9.4), v(0, -5.9, 10.6), 0.7, 5, c2, h("#2a0c08")); D["leg"] = q; return D

static func paws(c: Color, c2: Color, claw: Color, L: float, r: float) -> ML: # a big cat's or a hound's leg
	var s := Sculpt.new(); s.tone = mottle(c2, 0.45); s.ball(v(0, -0.6, 0), v(1.9 * r, 3.0, 2.5 * r), c, 0.8); s.limb(v(0, -1.6, 0.2), v(0, -L * 0.55, -0.4), 1.6 * r, 1.15 * r, c, 0.7); s.limb(v(0, -L * 0.55, -0.4), v(0, -L + 0.4, 0.2), 1.15 * r, 1.0 * r, c, 0.5); s.ball(v(0, -L - 0.05, 1.0), v(1.6 * r, 1.0, 2.1 * r), c2, 0.5)
	for i in 3: s.ball(v((i - 1) * 0.95 * r, -L - 0.2, 2.5 * r), v(0.65 * r, 0.8, 0.85 * r), c2, 0.2)
	s.block(v(0, -L - 3.0, 0), v(9, 2.0, 9), 0.1, c2, 0.1, Basis.IDENTITY, -1); var q := m(57); s.bake(q, 1.05); for i in 3: q.spike(v((i - 1) * 0.95 * r, -L - 0.2, 3.0 * r), v((i - 1) * 1.05 * r, -L - 0.8, 4.3 * r), 0.38 * r, 4, dk(claw, 0.7), claw)
	return q

static func sphinx() -> Dictionary: # body, head, leg (hip at 0), tail (its root at 0)
	var c := h("#c8a868"); var c2 := h("#9a7a42"); var g := h("#e8c040"); var b := h("#3a5ab0"); var L := 7.0; var D := {}; var s := Sculpt.new(); s.tone = mottle(c2, 0.45); s.ball(v(0, L + 3.4, 3.4), v(5.0, 5.0, 5.2), c, 1.4); s.ball(v(0, L + 2.8, -4.4), v(4.7, 4.5, 5.2), c, 1.4); s.ball(v(0, L + 2.6, -0.5), v(4.2, 4.0, 6.0), c, 1.6); s.limb(v(0, L + 5.0, 5.4), v(0, L + 8.0, 7.6), 3.0, 2.2, c, 1.0); var q := m(58); s.bake(q, 1.3)
	q.xf = Transform3D(Sculpt.turn(0.5, 0, 0), v(0, L + 5.6, 6.0)); q.turned([-1.2, -1.0, 1.4, 1.6], [4.4, 5.3, 3.8, 3.0], 16, [g, b, g], 0.95); q.turned([-2.0, -1.8, -1.0], [4.7, 5.6, 5.3], 16, [b, g], 0.95); q.xf = Transform3D.IDENTITY; q.orb(v(0, L + 3.4, 9.6), v(1.4, 1.4, 0.8), h("#40e0ff"), true)
	D["body"] = q; q = face(h("#c89a6a"), h("#f8f0d8"), {"brow": h("#2a1c10")}); nemes(q, g, b); for d in [-1, 1]: q.orb(v(d * 1.85, 0.3, 4.55), v(0.42, 0.42, 0.25), h("#1a1410"), false, 0); q.limb_box(v(d * 2.6, 0.2, 4.2), v(d * 4.0, -0.2, 2.9), 0.2, h("#1a1410"), false)
	q.turned([-7.8, -7.6, -4.2], [0.4, 0.95, 0.65], 7, [g, b]); D["head"] = q; D["leg"] = paws(c, c2, h("#3a2a18"), L + 1, 1.15); D["wing"] = feathers(13.0, h("#e8d8a8"), b)
	s = Sculpt.new(); s.limb(v(0, 0, 0), v(0, 1.0, -5), 1.0, 0.8, c, 0.4); s.limb(v(0, 1.0, -5), v(0, 5.0, -8.4), 0.8, 0.7, c, 0.4); s.ball(v(0, 6.2, -8.8), v(1.4, 2.0, 1.4), h("#6a4a22"), 0.4); q = m(59); s.bake(q, 1.0); D["tail"] = q; return D

static func darkhound() -> Dictionary:
	var c := h("#5e2420"); var c2 := h("#2c0e0e"); var f := h("#ff8a20"); var y := h("#ffd060"); var L := 8.0; var D := {}; var s := Sculpt.new(); s.tone = mottle(c2, 0.7); s.lump = 0.4; s.ball(v(0, L + 3.4, 3.8), v(4.8, 5.0, 5.0), c, 1.2); s.ball(v(0, L + 3.0, -4.6), v(3.7, 3.8, 4.4), c, 1.2); s.ball(v(0, L + 2.8, -0.6), v(3.4, 3.4, 6.0), c, 1.4); s.limb(v(0, L + 5.0, 5.6), v(0, L + 6.0, 8.4), 3.2, 2.6, c, 1.0); var q := m(60); s.bake(q, 1.25)
	for d in [-1, 1]: for i in 4: q.limb_box(v(d * 3.4, L + 5.4 - i * 0.2, 1.6 - i * 1.8), v(d * 3.5, L + 1.6, 0.8 - i * 1.7), 0.3, f) # embers between its ribs
	for i in 8: var z := 7.4 - i * 1.9; q.spike(v(0, L + 7.4 - i * 0.24, z), v(sin(i * 2.0) * 0.8, L + 12.2 - i * 0.55 + (i % 2) * 1.4, z - 2.4), 1.4, 5, f, y, v(0, 0, -0.6), 2, true)
	D["body"] = q; s = Sculpt.new(); s.tone = mottle(c2, 0.7); s.ball(v(0, 0.4, 0), v(3.5, 3.2, 3.6), c); s.block(v(0, -0.5, 4.6), v(1.7, 1.2, 3.0), 0.7, c, 1.0, Sculpt.turn(0.12, 0, 0)); s.limb(v(0, -2.6, 1.6), v(0, -3.4, 6.6), 1.4, 0.8, c2, 0.4); s.ball(v(0, 0.2, 7.6), v(1.1, 0.8, 0.8), h("#100606"), 0.3); for d in [-1, 1]: s.limb(v(d * 2.0, 2.4, -0.8), v(d * 3.4, 7.0, -2.4), 1.5, 0.5, c, 0.6); s.limb(v(d * 2.4, 1.6, 1.4), v(d * 0.9, 1.2, 3.4), 0.8, 0.6, c, 0.4)
	q = m(61); s.bake(q, 0.92)
	for d in [-1, 1]: q.orb(v(d * 1.6, 0.7, 2.9), v(0.85, 0.6, 0.8), h("#ffb020"), true); for i in 4: q.spike(v(d * (1.55 - i * 0.12), -1.3, 3.4 + i * 1.1), v(d * (1.55 - i * 0.12), -2.6 - (0.6 if i == 3 else 0.0), 3.5 + i * 1.1), 0.34, 4, h("#f0ead8"), h("#ffffff"))
	q.limb_box(v(0, -2.0, 2.6), v(0, -2.6, 6.4), 0.5, f); D["head"] = q; D["leg"] = paws(c, c2, h("#e8d8c0"), L + 1, 1.1); s = Sculpt.new(); s.tone = mottle(c2, 0.7); s.limb(v(0, 0, 0), v(0, 0.6, -5), 1.3, 1.0, c, 0.5); s.limb(v(0, 0.6, -5), v(0, 3.4, -9), 1.0, 0.7, c2, 0.5); q = m(62); s.bake(q, 1.0); flame(q, v(0, 3.4, -9.2), 1.8, y, f, 5); D["tail"] = q; return D

static func wyvern() -> Dictionary: return dragony(h("#668a30"), h("#c8d090"), h("#e8dcb0"), h("#40581e"), h("#ffd030"), 14.0, 9.0, h("#d8c880"), false, true)

static func serpent() -> Dictionary: # the head at 0; its coils and neck are made by the game, as they move; back: one fin of its back
	var c := h("#1f8a78"); var c2 := h("#125048"); var bl := h("#a8e0c8"); var fin := h("#4ac8a8"); var s := Sculpt.new(); s.tone = scales(c, c2, bl); s.ao_far = 2.0; s.ball(v(0, 0.4, 0), v(3.8, 3.2, 4.6), c); s.block(v(0, -0.5, 5.6), v(2.1, 1.2, 3.8), 0.9, c, 1.3, Sculpt.turn(0.1, 0, 0)); s.limb(v(0, -2.9, 1.6), v(0, -3.4, 8.0), 1.8, 1.1, bl, 0.5); s.ball(v(0, -2.4, 6.0), v(1.5, 0.5, 3.4), h("#a83a44"), 0.3)
	for d in [-1, 1]: s.limb(v(d * 2.6, 2.0, 1.6), v(d * 1.2, 1.4, 5.2), 0.9, 0.6, dk(c, 1.25), 0.4)
	var q := m(63); s.bake(q, 0.98)
	for d in [-1, 1]:
		eye(q, v(d * 2.35, 1.0, 3.6), 0.95, h("#ffe040"), true, 0.35, true); q.spike(v(d * 1.8, 2.6, 0), v(d * 3.8, 7.6, -5.4), 1.0, 6, h("#6a8a7a"), h("#e8f4e0"), v(d * 0.6, 0.8, 0), 4); q.spike(v(d * 1.4, -3.4, 7.2), v(d * 3.4, -7.0, 8.4), 0.4, 4, fin, bl, v(d * 0.6, 0, 0.8), 3); for i in 4: q.spike(v(d * (1.9 - i * 0.12), -1.4, 4.0 + i * 1.4), v(d * (1.9 - i * 0.12), -2.7 - (0.7 if i == 3 else 0.0), 4.1 + i * 1.4), 0.38, 4, h("#f0ead8"), h("#ffffff"))
		q.xf = Transform3D(Basis.from_scale(v(d, 1, 1)) * Sculpt.turn(0, 0.7, 0), v(d * 3.2, 0.4, -0.6)); q.plate([Vector2(0, -2.8), Vector2(3.4, -4.8), Vector2(3.6, -1.8), Vector2(6.6, -1.0), Vector2(4.6, 1.0), Vector2(7.0, 4.6), Vector2(3.4, 4.2), Vector2(2.0, 6.4), Vector2(0, 3.0)], -0.18, 0.18, fin, 0.4); q.xf = Transform3D.IDENTITY
	var f := m(64); f.xf = Transform3D(Basis(Vector3.UP, PI / 2), Vector3.ZERO); f.plate([Vector2(-1.6, -0.6), Vector2(1.8, -0.6), Vector2(3.2, 3.0), Vector2(1.0, 2.0)], -0.2, 0.2, fin, 0.2); return {"head": q, "body": f}
