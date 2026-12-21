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
	for d in [-1, 1]: s.ball(v(d * 4.4, L + 2.8, -5.4), v(2.5, 3.6, 3.4), c, 1.0); s.ball(v(d * 4.3, L + 4.0, 5.0), v(2.3, 3.2, 2.8), c, 1.0)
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
		q.orb(v(d * 1.95, 1.0, 2.75), v(0.75, 0.72, 0.85), ec, true); q.plate([Vector2(d * 2.45 - 0.15, 0.4), Vector2(d * 2.45 + 0.15, 0.4), Vector2(d * 2.45 + 0.15, 1.6), Vector2(d * 2.45 - 0.15, 1.6)], 2.9, 3.35, h("#140806"))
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
	# a wing: the shoulder at 0, spreading along +x: an arm, three long fingers, skin hung between them
	q = m(15); var w := ws; var wr := v(w * 0.42, 6.4, 0.6); var tips := [v(w * 1.12, 10.2, -0.5), v(w * 1.18, 1.2, -1.2), v(w * 0.86, -6.4, -1.0), v(w * 0.38, -7.4, -0.4)]
	s = Sculpt.new(); s.tone = mottle(c2, 0.5); s.limb(v(0, 0, 0), v(w * 0.18, 3.4, 0.8), 1.5, 1.1, c, 0.6); s.limb(v(w * 0.18, 3.4, 0.8), wr, 1.1, 0.85, c, 0.5)
	s.bake(q, 1.0); q.spike(wr, wr + v(0.4, 2.8, 0.8), 0.6, 5, c, hornc)
	for t in tips: q.spike(wr, t, 0.62, 5, c, c2, v(0, 0.7, 0.2), 3)
	var edge := [wr] ; var ROW: Array = []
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
	D["wing"] = q
	return D

static func dragon() -> Dictionary:
	return dragony(h("#9a1616"), h("#d8903a"), h("#e8d8b0"), h("#5a0a0a"), h("#ffe040"), 15.0, 9.0, h("#ffb030"), true, false)
