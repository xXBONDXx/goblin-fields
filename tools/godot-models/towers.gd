# The monsters of the dungeons with floors (list 10): the Spire (sp), the Deepforge (df), the Vault (sv), the Hollow Throne (ht) and
# the Hoard (hd). Parts and joints as in monsters.gd.
#   <dungeon><m|r|g>: its melee, ranged and magic foe, made once for all five floors: painted in key colours that the game swaps for
#     each floor's own (tools/models.mjs turns them into colour slots, src/3d/models.js fills them in)
#   <dungeon>x: a crest for each floor (f1-f5), worn on the head;  w: the weapons they share
#   <dungeon>b<floor>: the bosses, one of a kind, in their own colours
class_name Towers
extends RefCounted

const M := preload("res://monsters.gd")
const NO := Color(0, 0, 0, 0)
# the key colours: 1 skin, 2 cloth, 3 metal, 4 eyes and lights, 5 hair, 6 dark cloth (half bright: shades run from 0 to 2)
const SK := Color(0.5, 0, 0)
const CL := Color(0, 0.5, 0)
const MT := Color(0, 0, 0.5)
const GL := Color(0.5, 0.5, 0)
const HR := Color(0.5, 0, 0.5)
const DC := Color(0, 0.5, 0.5)

static func keyed(k: String) -> bool:
	return k == "w" or (k.length() == 3 and "mrgx".contains(k[2]))

static func h(s: String) -> Color: return Color(s)
static func dk(c: Color, k: float) -> Color: return M.dk(c, k)
static func v(x: float, y: float, z: float) -> Vector3: return Vector3(x, y, z)
static func fig(o: Dictionary = {}) -> M.Fig: return M.Fig.new(o)
static func at(b: Basis, p: Vector3) -> Transform3D: return Transform3D(b, p)

# a flat star or sun: n points between r0 and r1
static func star(q: ML, p: Vector3, n: int, r0: float, r1: float, c: Color, glow: bool, th: float = 0.35, b: Basis = Basis.IDENTITY) -> void:
	var o: Array = []; var keep := q.xf
	for i in n * 2: var a := PI / 2 - PI * i / n; var r := r1 if i % 2 == 0 else r0; o.append(Vector2(cos(a) * r, sin(a) * r))
	o.reverse(); q.xf = keep * at(b, p); q.plate(o, -th, th, c, 0.3, glow); q.xf = keep

# a crescent, its horns up
static func moon(q: ML, p: Vector3, r: float, c: Color, glow: bool, turn: float = 0.0) -> void:
	var keep := q.xf; q.xf = keep * at(Sculpt.turn(0, 0, turn), p); var n := 9
	for i in n:
		var a0 := PI * 0.86 + (PI * 1.28) * i / n; var a1 := PI * 0.86 + (PI * 1.28) * (i + 1) / n; var w := func(j: int) -> float: return r * 0.42 * sin(PI * j / n) + 0.05
		var u0 := Vector2(cos(a0), sin(a0)); var u1 := Vector2(cos(a1), sin(a1))
		q.plate([u0 * r, u1 * r, u1 * (r - w.call(i + 1)), u0 * (r - w.call(i))], -0.35, 0.35, c, 0.0, glow)
	q.xf = keep

# a ring standing up behind a head, with rays (n) or none
static func halo(q: ML, y: float, z: float, r: float, c: Color, rays: int, glow: bool = true, ray: float = 3.6) -> void:
	var keep := q.xf; q.xf = keep * at(Sculpt.turn(PI / 2, 0, 0), v(0, y, z)); var c2 := dk(c, 0.72)
	q.turned([0.0, 0.0, 0.7, 0.7, 0.0], [r - 1.5, r, r, r - 1.5, r - 1.5], 28, [c2, c, dk(c, 1.12), c2], 1.0, glow); q.xf = keep
	for i in rays:
		var a := PI / 2 + TAU * i / rays; var u := v(cos(a), sin(a), 0); q.spike(v(0, y, z) + u * (r + 0.3), v(0, y, z) + u * (r + ray * (1.0 if i % 2 == 0 else 0.6)), 0.95, 4, c, dk(c, 1.2), Vector3.ZERO, 1, glow)

# runes cut in something, lit: little strokes round (0, y, z)
static func rune(q: ML, y: float, z: float, s: float, c: Color, kind: int = 0) -> void:
	var L: Array = [[[0, -2.4, 0, 2.4], [0, 2.0, 1.6, 0.6], [0, 0.5, 1.6, -0.9]], [[-1.2, -2.2, -1.2, 2.2], [1.2, -2.2, 1.2, 2.2], [-1.2, 1.4, 1.2, -1.0]], [[0, -2.4, 0, 2.4], [-1.6, 1.0, 0, 2.4], [1.6, 1.0, 0, 2.4]], [[-1.4, -1.8, 1.4, 1.8], [-1.4, 1.8, 1.4, -1.8]], [[0, -2.4, 0, 2.4], [-1.7, 0.4, 1.7, 0.4], [-1.2, -1.2, 1.2, -1.2]]][kind]
	for w in L: q.limb_box(v(w[0] * s, y + w[1] * s, z), v(w[2] * s, y + w[3] * s, z), 0.3 * s, c)

# a helmet open at the face. brim: a rolled edge; nose: a bar; cheek: how far down the cheeks it reaches
static func helm(q: ML, c: Color, o: Dictionary = {}) -> void:
	var s := Sculpt.new(); s.tone = M.mottle(dk(c, 0.7), 0.45); s.grain = 0.03; var ch: float = o.get("cheek", 3.0)
	s.ball(v(0, 1.5, -0.7), v(5.75, 5.2, 5.7), c, 0.4)
	for d in [-1, 1]: s.block(v(d * 4.7, -ch * 0.5, 1.0), v(0.75, ch * 0.75 + 1.0, 2.3), 0.5, c, 0.6, Sculpt.turn(0, d * 0.25, 0))
	s.limb(v(0, 6.5, 1.5), v(0, 3.0, -6.0), 0.85, 0.8, dk(c, 1.25), 0.5)
	s.ball(v(0, -2.6, 4.9), v(4.0, 4.6, 4.8), c, 0.25, Basis.IDENTITY, -1); s.block(v(0, -5.2, 0), v(9, 2.4, 9), 0.1, c, 0.2, Basis.IDENTITY, -1); s.ball(v(0, 0.2, 0), v(4.6, 4.4, 4.6), dk(c, 0.5), 0.2, Basis.IDENTITY, -1)
	s.bake(q, 0.98)
	for i in 11: var a := PI * (0.06 + 0.88 * i / 10.0); q.orb(v(cos(a) * 5.2, 2.0 + sin(a) * 0.9, sin(a) * 5.0 - 0.4), v(0.75, 0.6, 0.6), dk(c, 1.3), false, 0)
	if o.get("nose", false): q.plate([Vector2(-0.7, 2.6), Vector2(-0.55, -1.0), Vector2(0, -1.7), Vector2(0.55, -1.0), Vector2(0.7, 2.6)], 5.0, 5.6, dk(c, 1.2), 0.2)

# a closed helm with a slit shaped like a T and two lights in the dark behind it
static func closed(q: ML, c: Color, ec: Color, plume: Color, o: Dictionary = {}) -> void:
	q.orb(v(0, -0.2, 0.2), v(4.1, 4.4, 4.0), h("#0c0814"), false, 1); var s := Sculpt.new(); s.tone = M.mottle(dk(c, 0.68), 0.5); s.grain = 0.03
	s.ball(v(0, 1.0, -0.4), v(5.4, 5.6, 5.5), c, 0.4); s.block(v(0, -2.8, 1.6), v(3.6, 3.0, 3.4), 1.6, c, 1.0); s.limb(v(0, 2.2, 5.0), v(0, 6.4, 1.2), 0.75, 0.9, dk(c, 1.2), 0.5)
	s.ball(v(0, -0.6, 0), v(4.4, 4.7, 4.4), dk(c, 0.45), 0.2, Basis.IDENTITY, -1); s.block(v(0, -6.6, 0), v(9, 1.6, 9), 0.1, c, 0.2, Basis.IDENTITY, -1)
	s.block(v(0, 0.7, 5.2), v(3.3, 0.85, 2.2), 0.25, dk(c, 0.4), 0.15, Basis.IDENTITY, -1); s.block(v(0, -2.6, 5.4), v(0.62, 3.2, 2.4), 0.2, dk(c, 0.4), 0.15, Basis.IDENTITY, -1); s.bake(q, 0.9)
	for d in [-1, 1]: q.orb(v(d * 1.75, 0.65, 4.0), v(0.95, 0.62, 0.55), ec, true)
	if plume.a > 0: # a horsehair plume from the brow to the nape
		for i in 11: var a := 0.95 - i * 0.24; var p := v(0, 1.0 + sin(a + 0.9) * 5.6, cos(a + 0.9) * -5.6 if i > 9 else cos(PI - (a + 0.9)) * 5.6 * -1.0); q.spike(p, v(0, p.y * 1.55 + 1.6 - i * 0.42, p.z * 1.42 - 1.4), 1.25, 5, dk(plume, 0.8), dk(plume, 1.25), v(0, 0.5, -0.3), 2)

# ================= the weapons they share: 1 wood, 2 blade, 3 trim, 4 light =================
static func shaft(q: ML, y0: float, y1: float, r: float, wd: Color, tr: Color) -> void:
	q.pole([v(0, y0, 0), v(0, (y0 + y1) / 2, 0), v(0, y1, 0)], [r, r * 0.95, r * 0.9], 7, [wd, dk(wd, 0.85), dk(wd, 1.12)], 0.9); q.turned([-1.8, -1.7, 1.7, 1.8], [r * 0.8, r * 1.35, r * 1.35, r * 0.8], 7, [dk(tr, 0.6), dk(tr, 0.75), dk(tr, 0.6)])
	q.turned([y0 - 1.6, y0 - 0.6, y0 + 0.4, y0 + 0.5], [0.1, r * 1.5, r * 1.5, r], 7, [tr, tr, dk(tr, 1.2)])

static func orbhead(q: ML, y: float, c: Color, r: float = 2.2) -> void:
	q.orb(v(0, y, 0), v(r, r, r), c, true, 1)

static func axehead(q: ML, y: float, d: float, w: float, ht: float, c: Color, tr: Color) -> void:
	q.plate([Vector2(d * 0.6, y + ht * 0.35), Vector2(d * w * 0.55, y + ht * 0.5), Vector2(d * w * 0.92, y + ht), Vector2(d * w * 1.08, y + ht * 0.35), Vector2(d * w * 1.08, y - ht * 0.35), Vector2(d * w * 0.92, y - ht), Vector2(d * w * 0.55, y - ht * 0.5), Vector2(d * 0.6, y - ht * 0.35)] if d < 0 else [Vector2(d * 0.6, y - ht * 0.35), Vector2(d * w * 0.55, y - ht * 0.5), Vector2(d * w * 0.92, y - ht), Vector2(d * w * 1.08, y - ht * 0.35), Vector2(d * w * 1.08, y + ht * 0.35), Vector2(d * w * 0.92, y + ht), Vector2(d * w * 0.55, y + ht * 0.5), Vector2(d * 0.6, y + ht * 0.35)], -0.5, 0.5, c, 0.35, false, dk(c, 1.35))

static func maul(wd: Color, c: Color, tr: Color, gl: Color, sc: float = 1.0) -> ML:
	var q := M.m(51); shaft(q, -6, 14, 0.9, wd, tr); var s := Sculpt.new(); s.tone = M.mottle(dk(c, 0.7), 0.5); var y := 15.5
	s.block(v(0, y, 0), v(5.6 * sc, 2.9 * sc, 2.9 * sc), 0.7, c, 0.3); s.block(v(0, y, 0), v(1.4, 3.5 * sc, 3.4 * sc), 0.4, tr, 0.2); s.bake(q, 1.15)
	for d in [-1, 1]: q.xf = at(Sculpt.turn(0, 0, -d * PI / 2), v(d * 5.2 * sc, y, 0)); q.turned([0.0, 0.2, 1.4, 1.6, 1.6], [2.2 * sc, 3.4 * sc, 3.4 * sc, 2.8 * sc, 0.0], 8, [dk(tr, 0.8), tr, dk(tr, 1.2), dk(c, 1.2)]); q.xf = Transform3D.IDENTITY
	for d in [-1, 1]:
		for e in [-1, 1]: q.limb_box(v(d * 3.2 * sc, y - 1.5, e * 3.0 * sc), v(d * 3.2 * sc, y + 1.5, e * 3.0 * sc), 0.3, gl); q.limb_box(v(d * 2.4 * sc, y + 0.4, e * 3.0 * sc), v(d * 4.0 * sc, y - 0.6, e * 3.0 * sc), 0.26, gl)
	q.spike(v(0, y + 3.2 * sc, 0), v(0, y + 5.6 * sc, 0), 1.0, 6, tr, dk(tr, 1.3)); return q

static func rstaff(kind: String, wd: Color, tr: Color, gl: Color) -> ML:
	var q := M.m(52)
	if kind == "e": # a living branch, leaves round the light
		var P: Array = []; var R: Array = []
		for i in 7: P.append(v(sin(i * 1.9) * 0.5, -12.0 + i * 5.2, cos(i * 2.3) * 0.45)); R.append(0.85 + 0.15 * sin(i * 2.0))
		q.pole(P, R, 7, [wd, dk(wd, 0.85), dk(wd, 1.12)], 0.8); orbhead(q, 22.6, gl)
		for i in 5: var a := TAU * i / 5.0; var u := v(cos(a), 0, sin(a)); q.spike(u * 0.4 + v(0, 17.6 - i * 0.5, 0), u * 1.4 + v(0, 27.0 - (i % 2) * 2.0, 0), 1.15, 4, dk(tr, 0.8), dk(tr, 1.3), u * 2.6, 4)
	elif kind == "d": # an iron lantern on a rune-cut rod
		shaft(q, -12, 18, 0.95, wd, tr); orbhead(q, 22.0, gl, 2.0); q.turned([17.6, 17.8, 19.2, 19.3], [1.0, 2.7, 2.7, 1.2], 8, [tr, dk(tr, 0.8), tr]); q.turned([24.8, 24.9, 25.9, 28.0], [1.2, 2.8, 2.2, 0.0], 8, [dk(tr, 0.8), tr, dk(tr, 1.2)])
		for i in 4: var a := TAU * i / 4.0 + 0.78; q.limb_box(v(cos(a) * 2.4, 19.0, sin(a) * 2.4), v(cos(a) * 2.4, 25.2, sin(a) * 2.4), 0.4, dk(tr, 0.9), false)
		for i in 3: q.limb_box(v(-0.5, 5.0 + i * 3.4, 1.0), v(0.5, 6.6 + i * 3.4, 1.0), 0.24, gl)
	elif kind == "s": # a sun on a reed
		shaft(q, -12, 18, 0.85, wd, tr); q.turned([16.6, 16.8, 18.8, 19.0], [0.8, 1.5, 1.9, 0.8], 9, [tr, dk(tr, 1.2), tr]); orbhead(q, 23.4, gl, 2.3); halo(q, 23.4, -0.35, 4.0, tr, 10, false, 2.8)
	elif kind == "h": # a claw round a light that isn't quite there
		shaft(q, -12, 17, 0.8, wd, tr); orbhead(q, 22.6, gl)
		for i in 5: var a := TAU * i / 5.0 + 0.3; var u := v(cos(a), 0, sin(a)); q.spike(u * 0.6 + v(0, 16.6, 0), u * 0.7 + v(0, 28.4 if i == 0 else 25.4, 0), 0.8, 5, dk(tr, 0.7), dk(tr, 1.3), u * 3.8, 5)
	else: # driftwood, coral and a net of weed
		var P: Array = []; var R: Array = []
		for i in 7: P.append(v(sin(i * 1.3) * 0.8, -12.0 + i * 5.0, cos(i * 1.7) * 0.5)); R.append(0.95 + 0.2 * sin(i * 2.6))
		q.pole(P, R, 7, [wd, dk(wd, 0.8), dk(wd, 1.15)], 0.8); orbhead(q, 22.2, gl)
		for i in 6: var a := TAU * i / 6.0; var u := v(cos(a), 0, sin(a)); q.spike(u * 0.5 + v(0, 16.8, 0), u * 3.8 + v(0, 24.4 + (i % 2) * 2.2, 0), 0.75, 5, dk(tr, 0.8), dk(tr, 1.3), u * 0.8, 3); q.orb(u * 1.1 + v(0, 13.0 + (i % 3) * 1.2, 0), v(0.6, 0.6, 0.6), dk(tr, 1.2), false, 0)
	return q

static func w() -> Dictionary:
	var W := SK; var B := CL; var T := MT; var L := GL; var D := {}
	var q := M.m(53); shaft(q, -13, 15, 0.75, W, T) # an elven spear: a leaf blade with two barbs
	q.plate([Vector2(-0.6, 14.6), Vector2(0.6, 14.6), Vector2(1.9, 18.2), Vector2(1.3, 21.6), Vector2(0, 26.5), Vector2(-1.3, 21.6), Vector2(-1.9, 18.2)], -0.12, 0.12, B, 0.5, false, dk(B, 1.4)); for d in [-1, 1]: q.spike(v(d * 0.5, 14.6, 0), v(d * 3.0, 17.6, 0), 0.6, 5, T, dk(T, 1.3), v(d * 1.0, -1.0, 0), 3)
	q.orb(v(0, 15.2, 0.7), v(0.7, 0.7, 0.5), L, true); D["speare"] = q
	q = M.m(54); q.turned([-3.0, -2.9, 2.0, 2.1], [0.3, 0.75, 0.7, 0.3], 7, [W, dk(W, 1.2), W]); q.orb(v(0, -3.5, 0), v(0.9, 1.1, 0.9), L, true) # an elven sword: a long curve
	q.plate([Vector2(-2.6, 1.0), Vector2(0, 2.0), Vector2(3.0, 1.4), Vector2(3.4, 3.4), Vector2(0, 3.4), Vector2(-3.0, 3.2)], -0.6, 0.6, T, 0.2); q.plate([Vector2(-0.8, 3.0), Vector2(1.2, 3.0), Vector2(1.7, 9.0), Vector2(1.2, 14.0), Vector2(-0.9, 19.6), Vector2(-0.4, 13.0), Vector2(-0.1, 8.0)], -0.1, 0.1, B, 0.42, false, dk(B, 1.4)); D["sworde"] = q
	q = M.m(55); shaft(q, -13, 16, 0.75, W, T); axehead(q, 17.6, 1.0, 5.2, 3.6, B, T); q.spike(v(-0.4, 17.6, 0), v(-4.8, 18.6, 0), 1.0, 5, T, dk(T, 1.3), v(0, 0.8, 0), 3); q.plate([Vector2(-0.9, 19.4), Vector2(0.9, 19.4), Vector2(0, 26.4)], -0.1, 0.1, B, 0.45, false, dk(B, 1.4)); q.orb(v(0, 17.6, 0.8), v(0.8, 0.8, 0.5), L, true); D["halberd"] = q
	D["maul"] = maul(W, B, T, L)
	q = M.m(56); shaft(q, -5, 16, 0.85, W, T); axehead(q, 13.0, 1.0, 6.2, 4.2, B, T); axehead(q, 13.0, -1.0, 4.6, 3.0, B, T); q.turned([10.6, 10.8, 15.2, 15.4], [1.0, 1.7, 1.7, 1.0], 8, [T, dk(T, 0.8), T]); q.spike(v(0, 15.4, 0), v(0, 18.8, 0), 0.9, 6, T, dk(T, 1.3)); q.limb_box(v(2.6, 12.0, 0.75), v(3.8, 14.2, 0.75), 0.26, L); q.limb_box(v(3.9, 12.0, 0.7), v(2.8, 14.0, 0.7), 0.22, L); D["axe"] = q
	q = M.m(57); shaft(q, -13, 15, 0.75, W, T); q.plate([Vector2(-0.7, 14.4), Vector2(0.7, 14.4), Vector2(2.4, 16.0), Vector2(1.5, 19.0), Vector2(0, 25.6), Vector2(-1.5, 19.0), Vector2(-2.4, 16.0)], -0.15, 0.15, B, 0.5, false, dk(B, 1.35)); halo(q, 14.6, 0, 2.4, T, 0, false); q.orb(v(0, 14.6, 0.5), v(0.9, 0.9, 0.6), L, true); D["spears"] = q # the sun's spear
	q = M.m(58); q.turned([-4.0, -3.9, 2.0, 2.1], [0.3, 0.75, 0.7, 0.3], 7, [W, dk(W, 1.3), W]); q.spike(v(0, -3.8, 0), v(0, -6.0, 0), 0.9, 5, T, dk(T, 1.3)) # a hollow sword: there's a gap down the middle
	for d in [-1, 1]: q.spike(v(0, 2.4, 0), v(d * 4.0, 4.8, 0), 0.9, 5, T, dk(T, 1.3), v(0, -1.0, 0), 3); q.plate([Vector2(d * 0.45, 3.0), Vector2(d * 1.6, 3.0), Vector2(d * 1.9, 13.0), Vector2(d * 0.3, 21.0)] if d > 0 else [Vector2(d * 1.6, 3.0), Vector2(d * 0.45, 3.0), Vector2(d * 0.3, 19.6), Vector2(d * 1.9, 13.0)], -0.12, 0.12, B, 0.3, false, dk(B, 1.35))
	q.box(v(-0.3, 3.4, -0.12), v(0.3, 18.0, 0.12), L, true); D["swordh"] = q
	q = M.m(59); q.turned([-2.6, -2.5, 2.0, 2.1], [0.3, 0.75, 0.7, 0.3], 7, [W, dk(W, 1.2), W]) # a cutlass with a basket round the hand
	for i in 6: var a0 := -1.4 + i * 0.5; var a1 := a0 + 0.5; q.limb_box(v(cos(a0) * 2.4, -0.3 + sin(a0) * 2.9, 0), v(cos(a1) * 2.4, -0.3 + sin(a1) * 2.9, 0), 0.42, T, false)
	q.plate([Vector2(-1.9, 1.8), Vector2(2.4, 1.8), Vector2(2.6, 2.9), Vector2(-1.9, 2.9)], -1.0, 1.0, T, 0.2); q.plate([Vector2(-0.9, 2.8), Vector2(1.0, 2.8), Vector2(2.2, 8.0), Vector2(2.8, 13.6), Vector2(1.4, 18.4), Vector2(0.6, 14.6), Vector2(-0.4, 9.0)], -0.12, 0.12, B, 0.4, false, dk(B, 1.4)); D["cutlass"] = q
	for k in ["e", "d", "s", "h", "p"]: D["staff" + k] = rstaff(k, W, T, L)
	return D

# ================= the Silverbough Spire: elves =================
static func spm() -> Dictionary:
	var F := fig(); var q := M.face(SK, GL, {"glow": true, "hair": HR, "long": true, "ears": "elf"}); helm(q, MT, {"cheek": 2.0})
	for d in [-1, 1]: # a swept wing on each side of the helm
		for i in 3: q.spike(v(d * 5.3, 1.8 + i * 0.9, 0.4 - i * 0.4), v(d * (6.6 + i * 0.2), 5.0 + i * 2.6, -4.6 - i * 0.8), 0.9, 4, MT, dk(MT, 1.35), v(d * 0.8, 0, 0), 2)
	var b := M.trunk(F, CL, SK, {"belt": DC, "buckle": MT, "hem": CL, "trim": MT, "plate": MT}); b.orb(v(0, F.T1 - 3.4, 3.7), v(0.9, 1.1, 0.5), GL, true)
	return {"head": q, "body": b, "arm": M.arm_(F, CL, CL, SK, {"cuff": MT, "pad": MT}), "leg": M.leg_(F, DC, DC, {"knee": MT})}

static func spr() -> Dictionary:
	var D := M.ranger(SK, CL, DC, dk(DC, 0.7), DC, GL, true, MT, DC, GL, 0.0); var q: ML = D["head"]
	for d in [-1, 1]: q.spike(v(d * 5.0, -0.2, 0.4), v(d * 9.0, 2.6, -1.6), 1.0, 5, SK, dk(SK, 1.1), v(0, 0.4, 0), 2); q.spike(v(d * 3.0, -3.0, 4.4), v(d * 3.4, -8.6, 4.8), 1.0, 5, HR, dk(HR, 1.2), v(d * 0.6, 0, 0.6), 3)
	return D

static func spg() -> Dictionary:
	var F := fig(); var q := M.face(SK, GL, {"glow": true, "hair": HR, "long": true, "ears": "elf", "fem": true}); q.turned([3.0, 3.1, 4.1, 4.2], [4.9, 5.4, 5.25, 4.7], 16, [MT, dk(MT, 1.2), MT]); q.orb(v(0, 3.4, 5.3), v(0.9, 1.1, 0.5), GL, true)
	var b := M.top_(F, CL, MT, MT, {"gem": GL, "skin": SK, "fem": true})
	return {"head": q, "body": b, "robe": M.robe_(F, CL, MT, {"panel": DC, "folds": 9.0}), "arm": M.sleeve(F, CL, MT, SK)}

static func spx() -> Dictionary:
	var D := {}; var q := M.m(61) # 1: antlers of budding branches
	for d in [-1, 1]: q.spike(v(d * 2.2, 5.0, 0), v(d * 6.4, 13.6, -1.0), 0.8, 5, MT, dk(MT, 1.3), v(d * 1.6, -0.6, 0), 4); q.spike(v(d * 5.0, 9.0, -0.3), v(d * 8.6, 10.6, 0.4), 0.55, 4, MT, dk(MT, 1.3)); q.spike(v(d * 4.0, 7.4, 0), v(d * 2.8, 11.2, 1.0), 0.5, 4, MT, dk(MT, 1.3)); q.orb(v(d * 8.6, 10.8, 0.4), v(0.9, 0.6, 0.9), GL, true, 0); q.orb(v(d * 6.4, 13.8, -1.0), v(0.9, 0.7, 0.9), GL, true, 0)
	D["f1"] = q; q = M.m(62); moon(q, v(0, 9.6, 1.6), 3.4, GL, true); q.spike(v(0, 4.8, 1.8), v(0, 6.8, 1.6), 0.8, 5, MT, dk(MT, 1.2)); D["f2"] = q # 2: a crescent
	q = M.m(63) # 3: a thicket of thorns
	for i in 7: var a := PI * i / 6.0; q.spike(v(cos(a) * 4.6, 3.8 + sin(a) * 1.4, -0.6), v(cos(a) * 8.0, 6.4 + sin(a) * 5.4, -2.8), 0.85, 4, dk(DC, 0.7), GL, v(0, 0, 1.4), 3)
	D["f3"] = q; q = M.m(64); star(q, v(0, 9.6, 1.4), 5, 1.4, 3.6, GL, true); for d in [-1, 1]: star(q, v(d * 4.8, 7.2, 0.6), 4, 0.6, 1.8, GL, true, 0.25)
	q.spike(v(0, 4.8, 1.6), v(0, 6.8, 1.4), 0.8, 5, MT, dk(MT, 1.2)); D["f4"] = q # 4: stars
	q = M.m(65); q.orb(v(0, 5.6, 2.4), v(1.8, 1.8, 0.9), GL, true, 1); for i in 7: var a := PI * i / 6.0; var u := v(cos(a), sin(a), 0); q.spike(v(0, 5.4, 1.4) + u * 2.0, v(0, 5.4, 1.0) + u * (7.6 if i % 2 else 5.4), 0.8, 4, MT, dk(MT, 1.4))
	D["f5"] = q; return D # 5: the rising sun

static func spb1() -> Dictionary: # Sylvara: a huntress grown into the wood
	var F := fig({"th": 1.05}); var sk := h("#e8d0a8"); var c := h("#3f7228"); var bark := h("#5e4526"); var gl := h("#d8ff70"); var gd := h("#e8c040"); var q := M.face(sk, gl, {"glow": true, "hair": h("#a8d048"), "long": true, "ears": "elf", "fem": true, "mouth": h("#a85a4a")})
	q.xf = at(Sculpt.turn(-0.16, 0, 0), v(0, 0.4, -0.6)); M.hat_(q, c, gd, 4.0); q.xf = Transform3D.IDENTITY; q.spike(v(5.0, 6.4, 0.4), v(10.6, 12.4, -4.0), 0.9, 4, h("#e84a30"), h("#ffb040"), v(0, 1.6, 0), 4)
	var b := M.trunk(F, c, sk, {"belt": bark, "buckle": gd, "hem": h("#5a9436"), "trim": h("#a8d048"), "torn": 2.6, "strap": bark}); M.quiver(b, F, bark, gl, -6.0); M.mantle(b, F, h("#4e8a30"), gd)
	for i in 14: var a := i * 2.4; b.spike(v(cos(a) * 5.6, F.T1 - 0.4 + (i % 3) * 0.5, sin(a) * 3.0 - 0.8), v(cos(a) * 8.6, F.T1 + 0.4 - (i % 2) * 1.8, sin(a) * 5.0 - 0.8), 1.0, 4, h("#4e8a30"), h("#a8d048"), v(0, 0.9, 0), 2) # leaves for a collar
	var am := M.arm_(F, c, sk, sk, {"cuff": bark}); for i in 5: am.spike(v(sin(i * 1.7) * 1.5, -4.6 - i * 0.7, cos(i * 1.7) * 1.5), v(sin(i * 1.7) * 3.0, -3.6 - i * 0.7, cos(i * 1.7) * 3.0), 0.6, 4, c, h("#a8d048"))
	return {"head": q, "body": b, "arm": am, "leg": M.leg_(F, h("#3a4a22"), bark, {"knee": h("#8a6a3a")}), "cape": M.cape_(F, h("#2f5a1c"), h("#1c3a10"), 3.4)}

static func spb2() -> Dictionary: # Ithiel the Moonweaver
	var F := fig({"th": 1.05}); var c := h("#a4b2ea"); var w := h("#ffffff"); var sv := h("#d0daf4"); var gl := h("#e0ecff"); var q := M.face(h("#ecdcd0"), h("#a8ccff"), {"glow": true, "hair": h("#f2f6ff"), "long": true, "ears": "elf", "brow": h("#e0e6f4")})
	M.crown_(q, 3.0, 5.2, h("#a8ccff"), h("#c8d2ee")); var b := M.top_(F, c, sv, w, {"gem": gl}); M.mantle(b, F, h("#6470b0"), sv); moon(b, v(0, 33.0, -5.8), 11.0, gl, true); for i in 6: var a := PI * (0.12 + i * 0.152); star(b, v(cos(a) * 14.5, 29.0 + sin(a) * 12.0, -5.8), 4, 0.6, 1.8, w, true, 0.25)
	return {"head": q, "body": b, "robe": M.robe_(F, c, w, {"panel": h("#5a68ac"), "folds": 11.0}), "arm": M.sleeve(F, c, w, h("#ecdcd0")), "cape": M.cape_(F, h("#5866a8"), h("#2e3870")), "wpn": rstaff("e", h("#c8d0e8"), sv, gl)}

static func gsword(ln: float, wd: float, c: Color, tr: Color, gl: Color) -> ML: # a two-hander: a long grip, a wide guard, lit runes down it
	var q := M.m(66); q.turned([-6.0, -5.9, 2.0, 2.1], [0.3, 0.85, 0.8, 0.3], 7, [h("#241a1c"), h("#3a2a2c"), h("#241a1c")]); q.orb(v(0, -6.8, 0), v(1.4, 1.4, 1.4), tr); for d in [-1, 1]: q.spike(v(0, 2.8, 0), v(d * 6.6, 4.6, 0), 1.2, 6, tr, dk(tr, 1.3), v(0, -1.2, 0), 3)
	q.plate([Vector2(-wd, 3.0), Vector2(wd, 3.0), Vector2(wd * 1.05, ln * 0.7), Vector2(wd * 1.35, ln * 0.84), Vector2(0, ln + 4.0), Vector2(-wd * 1.35, ln * 0.84), Vector2(-wd * 1.05, ln * 0.7)], -0.15, 0.15, c, 0.5, false, dk(c, 1.3)); q.orb(v(0, 2.8, 1.0), v(1.0, 1.0, 0.5), gl, true)
	for i in 5: q.limb_box(v(-0.6, 6.0 + i * (ln * 0.13), 0.62), v(0.6, 7.6 + i * (ln * 0.13), 0.62), 0.22, gl)
	return q

static func spb3() -> Dictionary: # Kaelen, of the gloaming
	var F := fig({"th": 1.14}); var ir := h("#2c5a48"); var c := h("#1e3a30"); var gl := h("#7affd0"); var q := M.face(h("#c8b094"), gl, {"glow": true, "hair": h("#20202e"), "long": true, "ears": "elf"}); helm(q, ir, {"nose": true, "cheek": 4.0})
	for d in [-1, 1]: for i in 3: q.spike(v(d * (3.6 + i * 0.7), 5.0 - i * 1.2, -0.6), v(d * (6.8 + i * 1.8), 13.4 - i * 3.4, -4.6), 1.1 - i * 0.2, 5, dk(ir, 0.7), gl, v(d * 1.2, -0.8, 0), 4)
	var b := M.trunk(F, c, ir, {"belt": h("#14201c"), "buckle": gl, "hem": h("#16302a"), "trim": h("#3a7a60"), "torn": 3.0, "plate": ir}); M.mantle(b, F, h("#14241e"), gl); star(b, v(0, F.T1 - 4.0, 4.4), 4, 0.8, 2.6, gl, true, 0.3)
	return {"head": q, "body": b, "arm": M.arm_(F, c, ir, h("#22342c"), {"pad": ir, "padspike": gl, "cuff": ir}), "leg": M.leg_(F, c, h("#14241e"), {"knee": ir}), "cape": M.cape_(F, h("#1c3a30"), h("#0c1a16"), 4.0), "wpn": gsword(26, 1.7, h("#8adcc0"), ir, gl)}

static func spb4() -> Dictionary: # Astraea the Star Seer
	var F := fig({"th": 1.05}); var c := h("#2c3e94"); var sv := h("#c0ccf0"); var gl := h("#d8e4ff"); var sk := h("#e8d4c4"); var q := M.face(sk, h("#a8c8ff"), {"glow": true, "hair": h("#dce4ff"), "long": true, "ears": "elf", "fem": true, "mouth": h("#8a5a90")}); M.crown_(q, 3.0, 5.2, gl, sv); star(q, v(0, 9.8, 3.6), 5, 1.3, 3.2, gl, true)
	var b := M.trunk(F, c, sk, {"belt": sv, "buckle": gl, "hem": h("#1e2a6c"), "trim": sv, "plate": h("#4a60bc")}); M.mantle(b, F, h("#1a2458"), sv); M.quiver(b, F, h("#1e2a6c"), gl, -6.0)
	for i in 9: star(b, v(sin(i * 2.4) * 3.6, 12.6 + i * 0.9, 3.0 + cos(i * 2.4) * 0.3), 4, 0.25, 0.75, gl, true, 0.3)
	for i in 7: var a := PI * (0.06 + i * 0.147); star(b, v(cos(a) * 13.0, 27.0 + sin(a) * 13.0, -5.6), 5 if i % 2 else 4, 0.9, 2.2 if i % 2 else 1.5, gl, true, 0.25)
	return {"head": q, "body": b, "arm": M.arm_(F, c, sk, sk, {"cuff": sv, "pad": h("#4a60bc")}), "leg": M.leg_(F, h("#1e2a6c"), h("#141a40"), {"knee": sv}), "cape": M.cape_(F, h("#1e2a68"), h("#0c1234"))}

static func spb5() -> Dictionary: # Elendra, the crown of the spire
	var F := fig({"th": 1.1}); var c := h("#f2e8c8"); var gd := h("#ecbc34"); var gl := h("#fff0a0"); var bl := h("#2c3e80"); var sk := h("#f0dcc0"); var q := M.face(sk, gl, {"glow": true, "hair": h("#ffe9a8"), "long": true, "ears": "elf", "fem": true, "mouth": h("#c0706a")}); M.crown_(q, 3.0, 5.2, gl, gd); q.spike(v(0, 6.0, 4.0), v(0, 12.6, 2.6), 1.1, 5, gd, h("#fff0b0"))
	var b := M.top_(F, c, gd, gd, {"gem": gl, "skin": sk, "fem": true}); M.mantle(b, F, bl, gd); halo(b, F.HY, -6.4, 12.0, gl, 12)
	for d in [-1, 1]: for i in 4: b.spike(v(d * 6.0, F.T1 - 0.4 + i * 0.4, -1.4), v(d * (12.6 - i * 1.6), F.T1 + 1.0 + i * 3.0, -3.8), 1.2, 4, gd, h("#fff0b0"), v(0, 1.4, 0), 3)
	return {"head": q, "body": b, "robe": M.robe_(F, c, gd, {"panel": bl, "folds": 12.0}), "arm": M.sleeve(F, c, gd, sk), "cape": M.cape_(F, bl, h("#141e48")), "wpn": rstaff("s", h("#b8862a"), gd, gl)}

# ================= the Deepforge: dwarves =================
static func dwarf(o: Dictionary = {}) -> Array: # [the joints, a wider figure for the trunk]
	var a := {"lg": 0.72, "th": 1.15}; a.merge(o, true); var b := a.duplicate(); b["th"] = a["th"] * 1.2; return [fig(a), fig(b)]

static func dfhelm(q: ML, c: Color) -> void:
	helm(q, c, {"nose": true, "cheek": 1.0}); q.turned([1.6, 1.7, 3.2, 3.3], [5.2, 6.1, 5.9, 5.0], 16, [dk(c, 0.75), dk(c, 1.2), dk(c, 0.85)])

static func dfm() -> Dictionary:
	var G := dwarf(); var F: M.Fig = G[0]; var B: M.Fig = G[1]; var q := M.face(SK, GL, {"glow": true, "beard": HR, "brow": HR, "blen": 8.0}); dfhelm(q, MT); q.turned([-9.6, -9.5, -8.4, -8.3], [0.6, 1.25, 1.35, 0.8], 7, [MT, dk(MT, 1.2), MT])
	var b := M.trunk(B, CL, SK, {"belt": DC, "buckle": MT, "hem": DC, "trim": MT, "plate": MT}); rune(b, F.T1 - 3.8, 4.9, 0.9, GL, 0)
	return {"head": q, "body": b, "arm": M.arm_(F, CL, CL, SK, {"cuff": MT, "pad": MT, "bulk": 1.1}), "leg": M.leg_(F, DC, dk(DC, 0.7), {"knee": MT})}

static func dfr() -> Dictionary:
	var G := dwarf(); var F: M.Fig = G[0]; var B: M.Fig = G[1]; var q := M.face(SK, GL, {"glow": true, "beard": HR, "blen": 5.0}); M.hood(q, DC, 5.8)
	for d in [-1, 1]: q.xf = at(Sculpt.turn(PI / 2, 0, 0), v(d * 1.95, 0.5, 4.2)); q.turned([0.0, 0.1, 1.3, 1.4], [1.1, 1.75, 1.6, 1.1], 10, [MT, dk(MT, 1.2), dk(MT, 0.8)]); q.xf = Transform3D.IDENTITY; q.orb(v(d * 1.95, 0.5, 5.2), v(1.15, 1.15, 0.5), GL, true)
	q.box(v(-4.8, 0.1, 3.4), v(4.8, 1.0, 4.4), dk(DC, 0.5))
	var b := M.trunk(B, CL, SK, {"belt": MT, "buckle": dk(MT, 1.4), "hem": CL, "trim": DC, "strap": DC}); M.quiver(b, F, dk(DC, 0.9), GL, -6.4)
	for i in 5: var t := i / 4.0; b.turned([F.T0 + 3.0 + t * 6.0, F.T0 + 3.2 + t * 6.0, F.T0 + 5.0 + t * 6.0, F.T0 + 5.8 + t * 6.0], [0.1, 0.1, 0.1, 0.0], 4, [MT]); b.box(v(-4.4 + t * 8.0, F.T0 + 2.6 + t * 6.6, 4.4 - absf(t - 0.5) * 1.6), v(-3.4 + t * 8.0, F.T0 + 5.0 + t * 6.6, 5.2 - absf(t - 0.5) * 1.6), dk(MT, 1.2))
	return {"head": q, "body": b, "arm": M.arm_(F, CL, CL, dk(DC, 0.8), {"cuff": MT, "bulk": 1.1}), "leg": M.leg_(F, DC, dk(DC, 0.7))}

static func dfg() -> Dictionary:
	var G := dwarf(); var F: M.Fig = G[0]; var B: M.Fig = G[1]; var q := M.face(SK, GL, {"glow": true, "beard": HR, "brow": HR, "hair": HR, "long": true, "blen": 10.0}); q.turned([2.8, 2.9, 4.6, 4.7], [4.9, 5.55, 5.35, 4.7], 16, [MT, dk(MT, 1.2), MT]); rune(q, 3.8, 5.6, 0.45, GL, 1)
	for y in [-7.0, -10.4]: q.turned([y - 0.1, y, y + 1.1, y + 1.2], [1.0, 1.7 if y > -8 else 1.2, 1.8 if y > -8 else 1.3, 1.0], 8, [MT, dk(MT, 1.2), MT])
	var b := M.top_(B, CL, MT, DC, {"gem": GL}); rune(b, F.T1 - 5.2, 4.7, 0.6, GL, 2)
	return {"head": q, "body": b, "robe": M.robe_(fig({"lg": 0.72, "th": 1.25}), CL, MT, {"panel": DC}), "arm": M.sleeve(F, CL, MT, SK)}

static func dfx() -> Dictionary:
	var D := {}; var q := M.m(71) # 1: slag-black horns
	for d in [-1, 1]: q.spike(v(d * 4.6, 3.6, 0), v(d * 8.4, 9.6, 1.6), 1.4, 7, dk(DC, 0.8), dk(MT, 1.6), v(d * 2.4, -1.2, 0), 5)
	D["f1"] = q; q = M.m(72) # 2: two little chimneys, still smoking
	for d in [-1, 1]: q.turned([4.0, 4.2, 9.4, 9.5, 10.6, 10.6], [1.2, 1.35, 1.2, 1.7, 1.7, 0.6], 8, [MT, dk(MT, 0.8), dk(MT, 1.2), MT, dk(MT, 0.5)]); break
	var p := M.m(73); for d in [-1, 1]: p.xf = at(Sculpt.turn(-0.25, 0, -d * 0.22), v(d * 2.6, 0, -1.6)); p.turned([4.0, 4.2, 9.4, 9.5, 10.6, 10.6], [1.2, 1.35, 1.2, 1.7, 1.7, 0.6], 8, [MT, dk(MT, 0.8), dk(MT, 1.2), MT, dk(MT, 0.5)]); p.orb(v(0, 10.8, 0), v(1.0, 0.5, 1.0), GL, true, 0)
	D["f2"] = p; q = M.m(74) # 3: a comb of steel plates
	for i in 6: q.xf = at(Basis(Vector3.UP, PI / 2), v(0, 5.6 - absf(i - 1.5) * 0.75, 3.0 - i * 1.7)); q.plate([Vector2(-1.0, 0), Vector2(1.0, 0), Vector2(1.6, 4.6 - absf(i - 2.0) * 0.6), Vector2(0.0, 5.4 - absf(i - 2.0) * 0.6)], -0.4, 0.4, MT, 0.15); q.xf = Transform3D.IDENTITY
	D["f3"] = q; q = M.m(75); for i in 7: q.spike(v(0, 5.8 - absf(i - 2.0) * 0.5, 3.2 - i * 1.4), v(sin(i * 2.0) * 1.2, 11.6 - absf(i - 2.0) * 1.0, 0.6 - i * 1.7), 1.15, 5, dk(GL, 0.8), dk(GL, 1.4), v(0, 0.4, 1.0), 3, true)
	D["f4"] = q; q = M.m(76) # 5: a king's guard: a gold crown with wings
	q.turned([4.0, 4.1, 5.4, 5.5], [4.6, 5.3, 5.1, 4.4], 14, [MT, dk(MT, 1.3), MT])
	for i in 6: var a := TAU * i / 6.0 + PI / 6.0; q.spike(v(cos(a) * 4.8, 5.2, sin(a) * 4.8 - 0.4), v(cos(a) * 5.6, 8.6, sin(a) * 5.6 - 0.4), 0.95, 4, MT, dk(MT, 1.4))
	for d in [-1, 1]: for i in 3: q.spike(v(d * 5.0, 3.0 + i * 0.9, -0.4), v(d * (9.4 - i * 0.8), 6.6 + i * 2.6, -3.0), 1.0, 4, MT, dk(MT, 1.4), v(0, -0.8, 0), 3)
	q.orb(v(0, 4.8, 5.2), v(1.0, 1.0, 0.6), GL, true); D["f5"] = q; return D

static func dfb1() -> Dictionary: # Brunhild Slagfist: a smith with one hand of molten iron
	var G := dwarf(); var F: M.Fig = G[0]; var B: M.Fig = G[1]; var sk := h("#d8a47c"); var c := h("#5e4c4a"); var ir := h("#7c6e68"); var gl := h("#ff9a30"); var hr := h("#c8582a"); var q := M.face(sk, h("#ffb050"), {"glow": true, "fem": true, "hair": hr, "mouth": h("#8a3a30")}); helm(q, ir, {"cheek": 1.0})
	for d in [-1, 1]: for i in 5: q.orb(v(d * (4.6 + i * 0.25), -3.0 - i * 1.7, 2.6 + i * 0.35), v(1.25 - i * 0.1, 1.1, 1.2 - i * 0.1), dk(hr, 1.1 if i % 2 else 0.85), false, 1) # two braids
	for d in [-1, 1]: q.spike(v(d * 5.0, 3.6, 0), v(d * 9.2, 7.8, 0.6), 1.3, 6, h("#3a3030"), gl, v(d * 1.0, -1.6, 0), 4)
	var b := M.trunk(B, c, sk, {"belt": h("#3a2418"), "buckle": gl, "hem": h("#4a2c1c"), "trim": h("#7a4a2a"), "plate": ir}); rune(b, F.T1 - 4.0, 5.0, 1.0, gl, 4); M.mantle(b, B, h("#5a2a1a"), ir)
	var ar := M.arm_(F, sk, h("#3a2a2a"), h("#ff8a2a"), {"pad": ir, "bulk": 1.25, "claw": h("#ffd060")}); for i in 4: ar.limb_box(v(sin(i * 1.6) * 2.0, -4.6, cos(i * 1.6) * 2.0), v(sin(i * 1.6 + 0.5) * 1.8, -8.4, cos(i * 1.6 + 0.5) * 1.8), 0.34, gl)
	return {"head": q, "body": b, "arm": ar, "armL": M.arm_(F, sk, sk, sk, {"pad": ir, "cuff": h("#4a2c1c"), "bulk": 1.15}), "leg": M.leg_(F, h("#4a3a34"), h("#2a1e1a"), {"knee": ir}), "cape": M.cape_(B, h("#5a2a1a"), h("#2e140c"), 2.0), "wpn": maul(h("#4a2e1c"), h("#4c444c"), ir, gl, 1.15)}

static func dfb2() -> Dictionary: # Orrin Bellowsbeard: a barrel of a dwarf with a bellows on his back
	var G := dwarf(); var F: M.Fig = G[0]; var B: M.Fig = G[1]; var sk := h("#c89068"); var c := h("#8c6a3a"); var le := h("#5a3a20"); var br := h("#c08a3a"); var gl := h("#ffc060"); var w := h("#e8dcc4"); var q := M.face(sk, gl, {"glow": true, "beard": w, "brow": w, "hair": w, "blen": 12.0}); q.turned([-9.0, -8.9, -7.5, -7.4], [1.2, 2.0, 2.1, 1.2], 9, [br, dk(br, 1.2), br])
	q.box(v(-5.2, 2.6, 2.6), v(5.2, 3.6, 4.0), le); for d in [-1, 1]: q.xf = at(Sculpt.turn(PI / 2 - 0.5, 0, 0), v(d * 2.0, 3.6, 4.0)); q.turned([0.0, 0.1, 1.2, 1.3, 1.3], [1.2, 1.9, 1.7, 1.2, 0.0], 10, [br, dk(br, 1.2), br, h("#4a3018")]); q.xf = Transform3D.IDENTITY # goggles pushed up on his brow
	var b := M.trunk(B, c, sk, {"belt": le, "buckle": br, "hem": le, "trim": br, "belly": h("#a8844c")}); rune(b, F.T0 + 6.6, 7.2, 0.8, gl, 2)
	for i in 6: b.turned([F.T0 + 1.6 + i * 2.0, F.T0 + 2.6 + i * 2.0, F.T0 + 3.6 + i * 2.0], [2.9, 4.0, 2.9], 10, [dk(le, 0.9), dk(le, 1.35)]) if false else null
	b.xf = at(Sculpt.turn(-0.12, 0, 0), v(0, F.T0 + 0.6, -7.2)); for i in 6: b.turned([i * 2.0, 1.0 + i * 2.0, 2.0 + i * 2.0], [3.2, 4.6, 3.2], 12, [dk(le, 0.9), dk(le, 1.4)], 0.62)
	b.turned([12.0, 12.2, 13.4, 13.6, 13.6], [3.2, 4.8, 4.8, 3.6, 0.0], 12, [br, dk(br, 1.2), br, dk(br, 0.8)], 0.66); b.turned([13.6, 13.8, 18.6, 18.8, 18.8], [1.0, 1.4, 1.1, 1.6, 0.4], 9, [br, dk(br, 0.85), dk(br, 1.2), dk(br, 0.5)]); b.orb(v(0, 19.0, 0), v(0.9, 0.5, 0.9), gl, true); b.xf = Transform3D.IDENTITY
	return {"head": q, "body": b, "arm": M.arm_(F, c, sk, h("#5a3a20"), {"cuff": br, "pad": br, "bulk": 1.2}), "leg": M.leg_(F, h("#4c3a26"), h("#2e2016"), {"knee": br})}

static func twin(hammer: bool) -> Dictionary: # Brokk with the hammer, Sindri with the tongs
	var G := dwarf(); var F: M.Fig = G[0]; var B: M.Fig = G[1]; var sk := h("#d8a47c"); var hr := h("#c89a40"); var br := h("#b8863a"); var gl := h("#ffd860") if hammer else h("#9ac8ff"); var c := h("#7c6a4c") if hammer else h("#4c5088")
	var q := M.face(sk, gl, {"glow": true, "beard": hr, "brow": hr, "blen": 9.0, "hair": hr, "long": true} if not hammer else {"glow": true, "beard": hr, "brow": hr, "blen": 9.0}); q.turned([-9.4, -9.3, -8.1, -8.0], [0.7, 1.4, 1.5, 0.8], 8, [br, dk(br, 1.2), br])
	if hammer:
		for i in 8: q.spike(v(0, 5.0 - absf(i - 2.5) * 0.42, 3.8 - i * 1.35), v(0, 10.6 - absf(i - 2.5) * 0.9, 2.6 - i * 1.75), 1.2, 5, dk(hr, 0.8), dk(hr, 1.3), Vector3.ZERO, 1)
		rune(q, 2.8, 4.9, 0.3, gl, 3)
	else: q.turned([2.9, 3.0, 4.4, 4.5], [4.9, 5.6, 5.45, 4.7], 16, [br, dk(br, 1.2), br]); q.orb(v(0, 3.7, 5.5), v(1.0, 0.9, 0.5), gl, true)
	if hammer:
		var b := M.trunk(B, sk, sk, {"bare": true, "belt": h("#3a2a1c"), "buckle": br, "hem": h("#5a4430"), "trim": br, "strap": h("#4a3422")}); rune(b, F.T1 - 3.6, 5.0, 0.8, gl, 0)
		return {"head": q, "body": b, "arm": M.arm_(F, sk, sk, sk, {"cuff": br, "pad": h("#6a5c50"), "bulk": 1.25}), "leg": M.leg_(F, h("#3e362c"), h("#241c16"), {"knee": br}), "wpn": maul(h("#5a3a20"), h("#8a7448"), br, gl, 1.2)}
	var t := M.top_(B, c, br, h("#343a68"), {"gem": gl}); rune(t, F.T1 - 5.4, 4.7, 0.7, gl, 1); for d in [-1, 1]: t.turned([0, 0.1], [0.1, 0.0], 3, [br]); t.orb(v(d * 8.0, F.T1 - 0.2, 0), v(2.8, 2.2, 2.8), h("#5a5868")); t.orb(v(d * 8.0, F.T1 + 1.4, 0), v(1.0, 0.9, 1.0), br)
	var p := M.m(77); shaft(p, -12, 18, 0.95, h("#4a4048"), br); for d in [-1, 1]: p.spike(v(d * 0.4, 17.0, 0), v(d * 0.9, 27.0, 0), 1.0, 6, h("#5a5868"), h("#a8a8b8"), v(d * 4.4, 0, 0), 6) # tongs, with a hot ingot in their jaws
	p.box(v(-1.9, 22.6, -1.2), v(1.9, 25.4, 1.2), h("#ffb040"), true)
	return {"head": q, "body": t, "robe": M.robe_(fig({"lg": 0.72, "th": 1.25}), c, br, {"panel": h("#343a68")}), "arm": M.sleeve(F, c, br, sk), "wpn": p}
static func dfb3() -> Dictionary: return twin(true)
static func dfb3b() -> Dictionary: return twin(false)

static func dfb4() -> Dictionary: # Hargrim the Crucible: he carries the melt on his back, and it's boiling over
	var G := dwarf({"th": 1.3}); var F: M.Fig = G[0]; var B: M.Fig = G[1]; var sk := h("#b4785a"); var c := h("#4e2016"); var gl := h("#ff8a2a"); var y := h("#ffe070"); var ir := h("#3e343a"); var q := M.face(sk, y, {"glow": true, "beard": h("#e85a1a"), "brow": h("#e85a1a"), "blen": 9.0}); M.hood(q, h("#34160f"), 5.9)
	for i in 6: q.spike(v(sin(i * 2.1) * 1.4, -5.0 - i * 1.1, 4.4), v(sin(i * 2.1) * 3.2, -9.0 - i * 0.9, 5.4), 0.8, 4, gl, y, v(0, 0, 0.5), 2, true)
	var b := M.top_(B, c, ir, ir, {"gem": y}); rune(b, F.T1 - 5.4, 5.4, 0.8, gl, 3); b.xf = at(Sculpt.turn(-0.16, 0, 0), v(0, F.T0 + 3.0, -8.4))
	b.turned([0.0, 0.2, 3.0, 11.0, 11.2, 12.8, 12.8], [0.5, 3.0, 5.4, 6.8, 7.6, 7.6, 5.8], 14, [dk(ir, 0.7), ir, dk(ir, 1.15), dk(ir, 1.5), dk(ir, 1.6), dk(ir, 1.3)]); b.turned([12.0, 12.0], [5.9, 0.0], 14, [y], 1.0, true); for i in 5: b.orb(v(sin(i * 2.4) * 3.4, 12.4, cos(i * 2.4) * 3.4), v(1.3, 0.9, 1.3), gl if i % 2 else h("#fff0b0"), true, 1)
	for i in 6: var a := i * 1.05 + 0.3; b.spike(v(cos(a) * 7.4, 12.4, sin(a) * 7.4), v(cos(a) * 7.3, 5.0 + (i % 3) * 2.0, sin(a) * 7.3), 0.85, 5, y, gl, v(cos(a), 0, sin(a)) * 0.6, 2, true)
	b.xf = Transform3D.IDENTITY; for d in [-1, 1]: b.orb(v(d * 9.4, F.T1 - 0.2, 0), v(3.2, 2.6, 3.2), ir); b.spike(v(d * 10.0, F.T1 + 1.4, 0), v(d * 13.0, F.T1 + 6.4, -0.6), 1.2, 5, ir, gl)
	return {"head": q, "body": b, "robe": M.robe_(fig({"lg": 0.72, "th": 1.45}), c, gl, {"panel": h("#2a120e"), "torn": 1.8}), "arm": M.sleeve(F, c, gl, sk), "wpn": rstaff("d", h("#2e2226"), h("#5a4a50"), gl)}

static func dfb5() -> Dictionary: # Thrain Emberking
	var G := dwarf({"th": 1.3}); var F: M.Fig = G[0]; var B: M.Fig = G[1]; var sk := h("#c89068"); var gd := h("#d8a030"); var rd := h("#8e2a1a"); var gl := h("#ff7a2a"); var y := h("#ffe890"); var hr := h("#f07a24"); var q := M.face(sk, y, {"glow": true, "beard": hr, "brow": hr, "hair": hr, "long": true, "blen": 11.0}); M.crown_(q, 2.9, 5.4, gl, gd)
	for d in [-1, 1]: q.spike(v(d * 4.6, 4.4, 0), v(d * 8.4, 12.4, -0.6), 1.5, 6, gd, h("#fff0b0"), v(d * 2.2, -1.0, 0), 5)
	for yy in [-7.4, -11.4]: q.turned([yy - 0.1, yy, yy + 1.3, yy + 1.4], [1.0, 1.9 if yy > -8 else 1.3, 2.0 if yy > -8 else 1.4, 1.0], 9, [gd, dk(gd, 1.25), gd])
	var b := M.trunk(B, rd, sk, {"belt": h("#3a1a14"), "buckle": gd, "hem": h("#6a1e14"), "trim": gd, "plate": gd}); rune(b, F.T1 - 4.2, 5.8, 1.1, gl, 4); M.mantle(b, B, h("#e8dcc8"), gd, true)
	return {"head": q, "body": b, "arm": M.arm_(F, rd, gd, sk, {"pad": gd, "padspike": gl, "cuff": gd, "bulk": 1.15}), "leg": M.leg_(F, h("#4a1c16"), h("#2a120e"), {"knee": gd}), "cape": M.cape_(B, h("#8a1c14"), h("#3e0c0a")), "wpn": maul(h("#5a2a1a"), gd, h("#8a3a1a"), gl, 1.35)}

# ================= the Sunspire Vault: the Sand People's lost court =================
static func collar(q: ML, F: M.Fig, k: float, a: Color, b: Color) -> void: # a broad collar in rows of beads
	for i in 3: q.turned([F.T1 - 2.8 + i * 0.95, F.T1 - 2.6 + i * 0.95, F.T1 - 1.7 + i * 0.95], [(6.0 - i * 1.1) * k, (6.1 - i * 1.1) * k, (5.0 - i * 1.1) * k], 18, [a if i % 2 == 0 else b, dk(a if i % 2 == 0 else b, 1.2)], 0.76)

static func svm() -> Dictionary:
	var F := fig(); var q := M.face(SK, GL, {"glow": true}); M.nemes(q, MT, DC); var b := M.trunk(F, SK, SK, {"bare": true, "belt": MT, "buckle": GL, "hem": CL, "trim": MT}); collar(b, F, 1.0, MT, DC)
	b.plate([Vector2(-1.3, F.T0 + 0.6), Vector2(1.3, F.T0 + 0.6), Vector2(1.7, F.T0 - 5.6), Vector2(0, F.T0 - 7.0), Vector2(-1.7, F.T0 - 5.6)] .duplicate(), 4.9, 5.4, DC)
	return {"head": q, "body": b, "arm": M.arm_(F, SK, SK, SK, {"cuff": MT, "pad": MT}), "leg": M.leg_(F, SK, DC, {"knee": MT})}

static func turban(q: ML, c: Color, c2: Color, gem: Color) -> void:
	var s := Sculpt.new(); s.tone = func(p: Vector3, _n: Vector3, cc: Color) -> Color: return dk(cc, 0.72 + 0.5 * absf(fposmod(p.y * 0.55 + p.x * 0.24, 1.0) - 0.5) * 2.0)
	s.ball(v(0, 3.4, -0.8), v(6.0, 3.6, 6.0), c, 0.6); s.limb(v(-4.6, 2.2, 3.0), v(4.2, 4.6, 3.4), 1.7, 1.6, c, 0.6); s.limb(v(4.6, 2.2, 3.0), v(-4.2, 4.8, 3.0), 1.6, 1.5, c, 0.5); s.limb(v(-2.0, 1.0, -5.0), v(-3.0, -8.0, -5.4), 1.7, 1.0, c, 0.8); s.ball(v(0, -2.8, 3.0), v(4.2, 2.6, 3.4), c2, 0.3); s.ball(v(0, -4.4, 0), v(4.6, 2.2, 4.0), c2, 0.8)
	s.bake(q, 1.0); q.orb(v(0, 4.0, 5.2), v(1.0, 1.2, 0.6), gem, true)

static func svr() -> Dictionary:
	var F := fig(); var q := M.face(SK, GL, {"glow": true}); turban(q, CL, DC, GL); var b := M.trunk(F, CL, SK, {"belt": DC, "buckle": MT, "hem": CL, "trim": MT, "strap": MT}); M.quiver(b, F, dk(DC, 0.8), GL, -5.0)
	return {"head": q, "body": b, "arm": M.arm_(F, CL, SK, SK, {"cuff": MT}), "leg": M.leg_(F, dk(CL, 0.8), DC)}

static func svg() -> Dictionary:
	var F := fig(); var q := M.face(SK, GL, {"glow": true, "fem": true}); M.hood(q, DC, 5.7); q.turned([3.4, 3.5, 4.5, 4.6], [4.9, 5.7, 5.4, 4.6], 16, [MT, dk(MT, 1.2), MT], 1.0); var b := M.top_(F, CL, MT, NO, {"skin": SK}); collar(b, F, 1.0, MT, DC); b.orb(v(0, F.T1 - 2.0, 5.0), v(1.1, 1.1, 0.6), GL, true)
	return {"head": q, "body": b, "robe": M.robe_(F, CL, MT, {"panel": MT, "folds": 13.0}), "arm": M.sleeve(F, CL, MT, SK)}

static func hourglass(q: ML, p: Vector3, s: float, fr: Color, gl: Color) -> void:
	var keep := q.xf; q.xf = keep * at(Basis.from_scale(Vector3.ONE * s), p); for y in [-3.2, 2.6]: q.turned([y, y + 0.1, y + 0.6, y + 0.6], [0.0, 2.2, 2.2, 0.0], 8, [fr, dk(fr, 1.2), fr])
	q.turned([-2.6, 0.0, 2.6], [1.7, 0.35, 1.7], 8, [gl, gl], 1.0, true); for i in 3: var a := TAU * i / 3.0 + 0.5; q.limb_box(v(cos(a) * 1.9, -2.8, sin(a) * 1.9), v(cos(a) * 1.9, 2.8, sin(a) * 1.9), 0.28, fr, false)
	q.xf = keep

static func svx() -> Dictionary:
	var D := {}; var q := M.m(81); q.orb(v(0, 8.2, 2.2), v(1.7, 2.2, 1.2), GL, true, 1); q.orb(v(0, 10.6, 2.2), v(1.0, 0.8, 0.9), MT); for d in [-1, 1]: for i in 3: q.spike(v(d * 1.4, 8.0 - i * 0.4, 1.8), v(d * (6.8 - i * 1.0), 10.8 - i * 1.9, 0.8), 0.95, 4, MT, dk(MT, 1.35), v(0, 0.8, 0), 3)
	D["f1"] = q; q = M.m(82); halo(q, 9.6, 1.0, 3.4, MT, 0, false); q.orb(v(0, 9.6, 1.35), v(2.1, 2.1, 0.4), GL, true, 1); for d in [-1, 1]: q.spike(v(d * 4.6, 4.4, 0.6), v(d * 5.6, 9.0, 0.2), 0.8, 4, GL, dk(GL, 1.4), Vector3.ZERO, 1, true)
	D["f2"] = q; q = M.m(83); hourglass(q, v(0, 9.6, 1.4), 1.0, MT, GL); D["f3"] = q; q = M.m(84); moon(q, v(0, 10.0, 1.2), 3.8, MT, false); q.orb(v(0, 9.6, 1.4), v(1.4, 1.4, 0.8), GL, true, 1); D["f4"] = q
	q = M.m(85); q.orb(v(0, 9.8, 1.0), v(2.6, 2.6, 1.0), GL, true, 1); halo(q, 9.8, 0.6, 3.6, MT, 12, false, 2.8); D["f5"] = q; return D

static func svb1() -> Dictionary: # Khepra the Scarab: a man in a beetle's shell
	var F := fig({"th": 1.3}); var B := fig({"th": 1.6}); var gn := h("#1e8e7c"); var g2 := h("#0f5a50"); var gd := h("#ffce40"); var sk := h("#c89468"); var q := M.m(86); var s := Sculpt.new(); s.tone = M.mottle(g2, 0.6)
	s.ball(v(0, 1.2, -0.4), v(5.4, 4.9, 5.2), gn, 0.5); s.block(v(0, -2.4, 2.4), v(3.0, 2.0, 2.6), 1.0, g2, 0.8); s.limb(v(0, 5.6, 1.4), v(0, 2.2, 5.0), 0.9, 0.7, dk(gn, 1.35), 0.5); for d in [-1, 1]: s.ball(v(d * 2.5, 0.6, 4.6), v(1.3, 1.0, 1.0), h("#062420"), 0.2, Basis.IDENTITY, -1)
	s.bake(q, 0.95); for d in [-1, 1]: q.orb(v(d * 2.5, 0.6, 3.9), v(1.25, 0.9, 0.7), gd, true); q.spike(v(d * 1.6, -3.4, 4.2), v(d * 1.0, -4.6, 8.6), 0.95, 5, g2, gd, v(d * 2.4, 0, 0), 5); q.spike(v(d * 2.2, 4.4, 3.4), v(d * 6.8, 9.6, 6.0), 0.45, 4, g2, gd, v(d * 0.6, 1.8, 0), 4)
	q.spike(v(0, 4.6, 3.4), v(0, 12.4, 6.6), 1.5, 7, gn, gd, v(0, -0.6, 2.2), 6)
	var b := M.trunk(B, gn, sk, {"belt": gd, "buckle": h("#ff7a40"), "hem": g2, "trim": gd, "plate": gn}); b.orb(v(0, F.T1 - 4.0, 5.6), v(1.8, 1.8, 0.8), gd, true); var e := Sculpt.new(); e.tone = M.mottle(g2, 0.7)
	for d in [-1, 1]: e.ball(v(d * 3.7, F.T0 + 5.0, -5.6), v(4.4, 9.4, 3.2), gn, 0.3, Sculpt.turn(0.1, 0, d * 0.1)) # the wing cases
	e.bake(b, 1.6); b.limb_box(v(0, F.T1 + 2.6, -7.0), v(0, F.T0 - 3.0, -8.4), 0.4, gd, false); halo(b, F.HY + 1, -9.4, 13.0, h("#2ae0b8"), 10)
	return {"head": q, "body": b, "arm": M.arm_(F, gn, gn, sk, {"pad": gn, "padspike": gd, "cuff": gd, "bulk": 1.1}), "leg": M.leg_(F, g2, h("#3a2a14"), {"knee": gd}), "wpn": khopesh(gd, h("#1e8e7c"), h("#2ae0b8"))}

static func khopesh(c: Color, tr: Color, gl: Color) -> ML: # a great hooked blade
	var q := M.m(87); q.turned([-6.0, -5.9, 3.0, 3.1], [0.3, 0.9, 0.85, 0.3], 7, [h("#3a2414"), h("#5a3a1a"), h("#3a2414")]); q.orb(v(0, -6.6, 0), v(1.3, 1.3, 1.3), tr); q.plate([Vector2(-2.4, 2.4), Vector2(2.4, 2.4), Vector2(1.6, 4.2), Vector2(-1.6, 4.2)], -0.9, 0.9, tr, 0.2)
	var C := [Vector2(0, 4), Vector2(0, 10), Vector2(1.6, 14), Vector2(4.6, 18), Vector2(5.4, 23), Vector2(2.6, 27.5), Vector2(-1.8, 29.0)]; var W := [1.0, 1.1, 1.7, 2.2, 2.0, 1.4, 0.15]
	for i in 6:
		var u: Vector2 = ((C[i + 1] as Vector2) - (C[i] as Vector2)).normalized(); var n0 := Vector2(u.y, -u.x); q.plate([(C[i] as Vector2) - n0 * W[i], (C[i] as Vector2) + n0 * W[i], (C[i + 1] as Vector2) + n0 * W[i + 1], (C[i + 1] as Vector2) - n0 * W[i + 1]], -0.4, 0.4, dk(c, 1.0 + 0.06 * (i % 2)), 0.1, false, dk(c, 1.3))
	q.orb(v(0, 3.3, 1.0), v(0.9, 0.9, 0.5), gl, true); return q

static func svb2() -> Dictionary: # Nefira of the Glass
	var F := fig(); var sk := h("#e0b88c"); var c := h("#a4e0ec"); var gd := h("#ffd24a"); var gl := h("#d0ffff"); var bk := h("#26263a"); var q := M.face(sk, gl, {"glow": true, "fem": true, "hair": bk, "long": true, "mouth": h("#b04a50")}); q.turned([2.9, 3.0, 4.2, 4.3], [4.9, 5.55, 5.35, 4.7], 16, [gd, dk(gd, 1.2), gd])
	for i in 7: var x := (i - 3) * 1.5; q.spike(v(x, 4.2 - absf(x) * 0.25, 3.8 - absf(x) * 0.4), v(x * 1.6, 11.6 - absf(x) * 1.1, 2.6 - absf(x) * 0.5), 0.8, 4, c, h("#ffffff"), Vector3.ZERO, 1, i % 2 == 1)
	for d in [-1, 1]: q.limb_box(v(d * 2.6, 0.2, 4.2), v(d * 4.1, -0.2, 2.9), 0.2, bk, false); for i in 4: q.orb(v(d * (4.6 + i * 0.12), -5.6 - i * 1.3, 1.4), v(1.0, 0.45, 1.0), gd, false, 0)
	var b := M.top_(F, c, gd, NO, {"fem": true, "skin": sk}); collar(b, F, 0.95, gd, h("#4ab8d0")); halo(b, F.HY, -6.0, 12.0, h("#9af0ff"), 0); for i in 9: var a := TAU * i / 9.0 + 0.2; b.xf = at(Sculpt.turn(0, 0, a - PI / 2), v(cos(a) * 15.4, F.HY + sin(a) * 15.4, -6.0)); b.plate([Vector2(0, -2.2), Vector2(1.2, 0), Vector2(0, 2.8), Vector2(-1.2, 0)], -0.25, 0.25, gl if i % 2 else h("#8ad8f0"), 0.4, true)
	b.xf = Transform3D.IDENTITY
	return {"head": q, "body": b, "robe": M.robe_(F, c, h("#ffffff"), {"panel": gd, "folds": 14.0}), "arm": M.arm_(F, sk, sk, sk, {"cuff": gd})}

static func svb3() -> Dictionary: # Vizier Amunet
	var F := fig(); var sk := h("#b88050"); var c := h("#904c2a"); var gd := h("#ffce40"); var gl := h("#ffb040"); var cr := h("#e4cc94"); var q := M.face(sk, gl, {"glow": true, "beard": h("#2a1c14"), "brow": h("#2a1c14"), "blen": 6.0}); turban(q, cr, dk(cr, 0.8), gl); q.spike(v(0, 5.4, 4.6), v(1.0, 13.6, 2.2), 1.1, 5, h("#2a8a9a"), h("#a0f0e0"), v(0.6, 0, -1.6), 5)
	var b := M.top_(F, c, gd, gd, {"gem": gl}); M.mantle(b, F, h("#5a2a16"), gd); halo(b, F.HY, -6.4, 12.4, gl, 12)
	for d in [-1, 1]: b.xf = at(Sculpt.turn(0, 0, -d * 0.3), v(d * 7.8, F.T1 - 11.0, 3.6)); b.turned([-3.0, -2.9, 2.9, 3.0], [0.3, 0.9, 0.9, 0.3], 8, [cr, cr, cr]); b.turned([-3.6, -3.5, -2.9, -2.8], [0.3, 1.2, 1.2, 0.3], 8, [gd, gd, gd]); b.turned([2.8, 2.9, 3.5, 3.6], [0.3, 1.2, 1.2, 0.3], 8, [gd, gd, gd]) # scrolls in the belt
	b.xf = Transform3D.IDENTITY; return {"head": q, "body": b, "robe": M.robe_(F, c, gd, {"panel": cr, "folds": 10.0}), "arm": M.sleeve(F, c, gd, sk), "cape": M.cape_(F, h("#5a2a16"), h("#2c120a")), "wpn": rstaff("s", h("#6a4220"), gd, gl)}

static func svb4() -> Dictionary: # Sekhar, Keeper of Hours
	var F := fig(); var sk := h("#c89468"); var c := h("#4c3c70"); var pl := h("#e0c4ff"); var gd := h("#ffd24a"); var w := h("#ece6f2"); var q := M.face(sk, h("#e0b0ff"), {"glow": true, "beard": w, "brow": w, "blen": 13.0}); M.hood(q, h("#302648"), 5.8); hourglass(q, v(0, 10.4, 0.6), 1.15, gd, pl)
	var b := M.top_(F, c, gd, NO, {}); collar(b, F, 1.0, gd, h("#6a50a0")); halo(b, F.HY, -6.4, 13.0, h("#c8a0f8"), 0); for i in 12: var a := TAU * i / 12.0; var u := v(cos(a), sin(a), 0); b.limb_box(v(0, F.HY, -6.0) + u * (9.6 if i % 3 == 0 else 10.4), v(0, F.HY, -6.0) + u * 11.6, 0.45, gd, false) # a clock behind him
	b.limb_box(v(0, F.HY, -5.8), v(5.4, F.HY + 9.0, -5.8), 0.4, pl); b.limb_box(v(0, F.HY, -5.8), v(-6.4, F.HY + 3.0, -5.8), 0.5, pl)
	var p := M.m(88); shaft(p, -13, 20, 0.8, h("#4a3048"), gd); hourglass(p, v(0, 21.0, 0), 0.75, gd, pl); var C := [Vector2(0.6, 23.6), Vector2(5.0, 25.4), Vector2(9.6, 24.0), Vector2(12.6, 19.6), Vector2(13.4, 14.8)]; var W := [1.3, 1.5, 1.35, 0.9, 0.1] # a scythe
	for i in 4: var u: Vector2 = ((C[i + 1] as Vector2) - (C[i] as Vector2)).normalized(); var n0 := Vector2(-u.y, u.x); p.plate([(C[i] as Vector2) - n0 * W[i], (C[i + 1] as Vector2) - n0 * W[i + 1], (C[i + 1] as Vector2) + n0 * W[i + 1], (C[i] as Vector2) + n0 * W[i]], -0.35, 0.35, pl, 0.1, false, h("#ffffff"))
	return {"head": q, "body": b, "robe": M.robe_(F, c, pl, {"panel": h("#302648"), "folds": 11.0, "torn": 1.4}), "arm": M.sleeve(F, c, gd, sk), "wpn": p}

static func svb5() -> Dictionary: # Ra'Zahir, the Last Sun
	var F := fig(); var B := fig({"th": 1.15}); var sk := h("#c08850"); var gd := h("#f4b428"); var wh := h("#fff2c0"); var rd := h("#d0561c"); var bl := h("#2a6a8a"); var q := M.face(sk, h("#ffffff"), {"glow": true, "brow": h("#2a1a10")}); M.nemes(q, gd, bl); M.crown_(q, 4.0, 4.6, h("#ff7a30"), gd); q.orb(v(0, 13.0, 0), v(2.8, 2.8, 1.4), wh, true, 1); for d in [-1, 1]: q.spike(v(d * 1.6, 7.0, 0), v(d * 3.6, 15.4, 0), 0.9, 6, gd, wh, v(d * 2.8, 0, 0), 6)
	q.turned([-9.4, -9.2, -4.6, -4.5], [0.4, 1.0, 0.65, 0.2], 7, [gd, bl, gd]); var b := M.top_(B, gd, rd, NO, {"skin": sk}); collar(b, B, 1.05, gd, bl); b.orb(v(0, F.T1 - 2.6, 5.6), v(1.7, 1.7, 0.8), h("#fffbe0"), true); M.mantle(b, B, rd, gd); halo(b, F.HY + 1, -7.0, 14.5, h("#ffe060"), 16, true, 5.4); halo(b, F.HY + 1, -6.6, 10.0, h("#ff9a30"), 0)
	return {"head": q, "body": b, "robe": M.robe_(B, h("#f0ae2a"), wh, {"panel": bl, "folds": 13.0}), "arm": M.arm_(F, sk, gd, sk, {"cuff": gd, "pad": gd}), "cape": M.cape_(B, rd, h("#6a2410")), "wpn": rstaff("s", h("#c8861a"), gd, wh)}

# ================= the Hollow Throne: empty armour with lights for eyes =================
static func htm() -> Dictionary:
	var F := fig(); var q := M.m(91); closed(q, MT, GL, CL); var b := M.trunk(F, CL, DC, {"belt": DC, "buckle": MT, "hem": DC, "trim": CL, "torn": 2.8, "plate": MT}); M.mantle(b, F, DC, MT); b.limb_box(v(0.4, F.T1 - 3.0, 3.8), v(-0.8, F.T1 - 5.0, 3.8), 0.26, GL); b.limb_box(v(-0.8, F.T1 - 5.0, 3.8), v(0.5, F.T1 - 7.4, 3.6), 0.24, GL) # a crack with a light in it
	return {"head": q, "body": b, "arm": M.arm_(F, CL, MT, MT, {"cuff": MT, "pad": MT}), "leg": M.leg_(F, CL, MT, {"knee": MT}), "cape": M.cape_(F, DC, dk(DC, 0.5), 4.4)}

static func htr() -> Dictionary:
	var F := fig(); var q := M.shroud(DC, h("#0c0814"), GL); var b := M.trunk(F, CL, DC, {"belt": DC, "buckle": MT, "hem": CL, "trim": MT, "torn": 3.0, "strap": MT}); M.quiver(b, F, dk(DC, 0.8), GL, -5.0); M.mantle(b, F, DC, MT)
	return {"head": q, "body": b, "arm": M.arm_(F, CL, MT, dk(DC, 0.6), {"cuff": MT, "claw": MT}), "leg": M.leg_(F, DC, dk(MT, 0.7))}

static func htg() -> Dictionary:
	var F := fig(); var b := M.top_(F, CL, MT, DC, {"gem": GL}); for d in [-1, 1]: b.spike(v(d * 5.4, F.T1 - 0.6, -0.4), v(d * 9.0, F.T1 + 4.6, -1.6), 1.2, 5, DC, MT, v(d * 1.0, -0.8, 0), 3)
	return {"head": M.shroud(DC, h("#0c0814"), GL, MT), "body": b, "robe": M.robe_(F, CL, DC, {"torn": 3.8, "panel": DC}), "arm": M.sleeve(F, CL, MT, dk(MT, 0.7), MT)}

static func mask(q: ML, p: Vector3, s: float, c: Color, b: Basis = Basis.IDENTITY) -> void: # a pale singing face
	var keep := q.xf; q.xf = keep * at(b * Basis.from_scale(Vector3.ONE * s), p); q.plate([Vector2(-2.2, 2.4), Vector2(-2.6, 0.4), Vector2(-1.6, -2.4), Vector2(0, -3.4), Vector2(1.6, -2.4), Vector2(2.6, 0.4), Vector2(2.2, 2.4), Vector2(0, 3.2)], -0.4, 0.5, c, 0.7)
	for d in [-1, 1]: q.orb(v(d * 1.0, 0.7, 1.0), v(0.65, 0.45, 0.35), h("#140a1e"), false, 0)
	q.orb(v(0, -1.5, 1.0), v(0.6, 0.85, 0.35), h("#140a1e"), false, 0); q.xf = keep

static func htx() -> Dictionary:
	var D := {}; var q := M.m(92) # 1: half a crown, the rest broken off
	for i in 5: var a := PI * (0.05 + i * 0.21); q.spike(v(cos(a) * 4.8, 4.2, sin(a) * 4.6), v(cos(a) * 5.8, [10.6, 7.2, 9.4, 5.8, 6.6][i], sin(a) * 5.4), 1.1, 4, MT, dk(MT, 1.4))
	D["f1"] = q; q = M.m(93); mask(q, v(-6.6, 5.4, 0.6), 1.0, dk(MT, 1.5), Sculpt.turn(-0.2, -0.7, 0.3)); mask(q, v(6.6, 5.4, 0.6), 1.0, dk(MT, 1.5), Sculpt.turn(-0.2, 0.7, -0.3)); D["f2"] = q # 2: two more faces
	q = M.m(94); for i in 7: var a := PI * i / 6.0; var u := v(cos(a), sin(a), 0); q.spike(v(0, 2.4, -1.4) + u * 5.0, v(0, 2.4, -2.6) + u * (11.4 if i % 2 else 8.8), 1.15, 4, MT, GL, Vector3.ZERO, 1, i % 2 == 1)
	D["f3"] = q; q = M.m(95); for d in [-1, 1]: for i in 4: q.spike(v(d * 4.2, 2.8 + i * 0.7, -1.4), v(d * (10.6 - i * 1.6), 4.6 + i * 2.8, -4.4), 1.2, 4, dk(DC, 0.7), MT, v(0, 0.8, 0), 3)
	D["f4"] = q; q = M.m(96); for i in 9: var a := TAU * i / 9.0; q.spike(v(cos(a) * 4.2, 4.0, sin(a) * 4.2 - 0.6), v(cos(a) * 5.0, 9.4 + (i % 3) * 1.5, sin(a) * 5.0 - 0.6), 1.15, 5, dk(GL, 0.7), dk(GL, 1.5), v(cos(a) * 0.9, 0, sin(a) * 0.9), 3, true)
	D["f5"] = q; return D

static func htb1() -> Dictionary: # Sir Nobody
	var F := fig({"th": 1.2}); var B := fig({"th": 1.42}); var ir := h("#8a869c"); var c := h("#4c485c"); var gl := h("#d8d0ff"); var q := M.m(97); closed(q, ir, gl, h("#5a3a7a")); for d in [-1, 1]: q.spike(v(d * 4.8, 2.2, -0.6), v(d * 9.6, 7.8, -3.4), 1.3, 6, h("#4c485c"), h("#c8c4d8"), v(d * 1.0, -1.4, 0), 4)
	var b := M.trunk(B, c, h("#1c1826"), {"belt": h("#2a2634"), "buckle": gl, "hem": h("#34304a"), "trim": ir, "torn": 3.2, "plate": ir}); M.mantle(b, B, h("#332e44"), ir); b.xf = at(Basis.IDENTITY, v(0, F.T1 - 4.8, 5.2)); star(b, v(0, 0, 0), 6, 1.0, 2.9, h("#1a1624"), false, 0.3); b.orb(v(0, 0, 0.4), v(1.1, 1.1, 0.5), gl, true); b.xf = Transform3D.IDENTITY # a hole where a heart was
	for i in 4: b.limb_box(v(sin(i * 1.7) * 1.4, F.T1 - 4.8 + cos(i * 1.7) * 1.4, 5.3), v(sin(i * 1.7 + 0.3) * 4.6, F.T1 - 4.8 + cos(i * 1.7 + 0.3) * 3.6, 4.6), 0.2, gl)
	return {"head": q, "body": b, "arm": M.arm_(F, c, ir, h("#6a667c"), {"pad": ir, "padspike": h("#c8c4d8"), "cuff": ir, "bulk": 1.1}), "leg": M.leg_(F, c, ir, {"knee": ir}), "cape": M.cape_(B, h("#38324a"), h("#1a1626"), 5.0), "wpn": gsword(27, 2.0, h("#c4c0d4"), h("#5a5668"), gl)}

static func htb2() -> Dictionary: # The Nameless Choir: one robe, many faces
	var F := fig(); var c := h("#4c3276"); var pl := h("#c8a0ff"); var gl := h("#e0a0ff"); var pale := h("#ece2f4"); var q := M.m(98); M.hood(q, h("#382060"), 6.0); q.orb(v(0, 0, -0.2), v(4.6, 4.8, 4.0), h("#140a1e"), false, 1); mask(q, v(0, 0.2, 4.4), 1.35, pale); for d in [-1, 1]: q.orb(v(d * 1.35, 1.15, 5.9), v(0.5, 0.36, 0.3), gl, true, 0)
	var b := M.top_(F, c, pl, h("#2c1850"), {"gem": gl}); var S := [[-11, 25, 0.95, 0.45], [11, 26, 0.95, -0.45], [-14, 33, 1.1, 0.25], [14.5, 34, 1.1, -0.25], [-7.5, 39, 0.9, 0.12], [8, 40, 0.9, -0.12]]
	for w_ in S: mask(b, v(w_[0], w_[1], -4.0), w_[2] * 1.25, pale, Sculpt.turn(0, -w_[3] * 0.8, w_[3])); b.spike(v(w_[0] * 0.55, 21.0, -3.6), v(w_[0], w_[1] - 2.6, -4.6), 1.0, 5, h("#382060"), pl, v(w_[0] * 0.14, 0, -1.4), 4) # faces on ribbons of cloth
	return {"head": q, "body": b, "robe": M.robe_(F, c, pl, {"panel": h("#2c1850"), "folds": 12.0, "torn": 3.0}), "arm": M.sleeve(F, c, pl, h("#d8cce6"), h("#8a6ab0")), "cape": M.cape_(F, h("#301a54"), h("#160a2a"), 3.4), "wpn": rstaff("h", h("#2e1c46"), pl, gl)}

static func htb3() -> Dictionary: # Your Reflection (drawn as you, once the fight is on): a figure of mirror glass
	var F := fig(); var a := h("#c4d8f0"); var c := h("#9fb4d0"); var gl := h("#f0faff"); var q := M.m(99); closed(q, a, h("#ffffff"), NO); for i in 5: var x := (i - 2) * 2.0; q.spike(v(x, 4.8 - absf(x) * 0.3, 0.6), v(x * 1.7, 11.4 - absf(x) * 0.9, -1.0), 0.95, 4, a, gl, Vector3.ZERO, 1, i % 2 == 0)
	var b := M.trunk(F, c, a, {"belt": h("#7a90b0"), "buckle": gl, "hem": c, "trim": gl, "plate": a}); for i in 7: b.xf = at(Sculpt.turn(sin(i * 2.0) * 0.5, i * 0.9, cos(i * 1.4) * 0.5), v(cos(i * 0.9) * 9.4, 9.0 + (i % 4) * 5.0, sin(i * 0.9) * 8.0)); b.plate([Vector2(0, -1.8), Vector2(1.1, 0.3), Vector2(0.2, 2.2), Vector2(-0.9, 0.2)], -0.15, 0.15, gl, 0.3, true)
	b.xf = Transform3D.IDENTITY; return {"head": q, "body": b, "arm": M.arm_(F, c, a, a, {"cuff": a, "pad": a}), "leg": M.leg_(F, c, a, {"knee": gl}), "wpn": gsword(18, 1.2, h("#e4f2ff"), a, gl)}

static func htb4() -> Dictionary: # Morrow, Who Waits: a tall, still crow of a thing
	var F := fig(); var c := h("#221e3a"); var c2 := h("#15122a"); var pl := h("#8a78d0"); var gl := h("#b8a0ff"); var q := M.shroud(c2, h("#08060e"), gl); q.spike(v(0, -0.6, 3.6), v(0, -3.6, 11.4), 1.7, 7, h("#d8d0e0"), h("#8a7c98"), v(0, 1.2, 0), 6) # a long pale beak
	var b := M.top_(F, c, pl, c2, {"gem": gl}); M.quiver(b, F, h("#2e284c"), gl, -5.6); for i in 26: var a := i * 2.4; var r := 5.2 + (i % 3) * 0.5; b.spike(v(cos(a) * r, F.T1 + 0.4 - (i % 3) * 1.1, sin(a) * r * 0.72 - 0.4), v(cos(a) * (r + 3.4), F.T1 - 3.0 - (i % 3) * 1.6, sin(a) * (r + 3.4) * 0.72 - 0.4), 1.1, 4, c2 if i % 2 else c, pl if i % 4 == 0 else h("#3a3460"), v(0, 1.4, 0), 2) # a ruff of feathers
	return {"head": q, "body": b, "robe": M.robe_(F, c, c2, {"torn": 4.6, "folds": 12.0, "panel": c2}), "arm": M.sleeve(F, c, pl, h("#2a2440"), pl), "cape": M.cape_(F, h("#1a1630"), h("#0a0814"), 5.0)}

static func htb5() -> Dictionary: # The Hollow King: a crown with nothing under it
	var F := fig(); var B := fig({"th": 1.18}); var c := h("#421e6c"); var c2 := h("#241040"); var pl := h("#dca0ff"); var gl := h("#c860ff"); var gd := h("#b89a50"); var q := M.m(101); M.hood(q, c2, 5.9); q.orb(v(0, 0, -0.4), v(4.5, 4.7, 4.0), h("#05020a"), false, 2); for d in [-1, 1]: q.xf = at(Sculpt.turn(0, 0, d * 0.35), v(d * 1.8, 0.4, 3.7)); q.orb(v(0, 0, 0), v(1.25, 0.65, 0.55), h("#f4c0ff"), true)
	q.xf = Transform3D.IDENTITY; q.turned([4.0, 4.1, 5.6, 5.7], [5.2, 6.0, 6.0, 5.2], 18, [gd, dk(gd, 1.25), gd]); for i in 9: var a := TAU * i / 9.0 + PI / 2; q.spike(v(cos(a) * 5.6, 5.2, sin(a) * 5.6), v(cos(a) * 7.6, 13.4 if i % 2 == 0 else 10.0, sin(a) * 7.6), 1.15, 4, gd, gl, v(cos(a) * -0.6, 0, sin(a) * -0.6), 3)
	q.orb(v(0, 5.0, 6.0), v(1.1, 1.1, 0.6), gl, true); var b := M.top_(B, c, gd, c2, {"gem": gl}); M.mantle(b, B, h("#2a1248"), gd, true); b.orb(v(0, F.T1 - 4.6, 3.8), v(2.0, 2.4, 0.9), h("#05020a"), false, 1); b.orb(v(0, F.T1 - 4.6, 4.5), v(0.9, 1.1, 0.5), gl, true)
	for d in [-1, 1]: for i in 3: b.spike(v(d * (6.4 + i * 0.6), F.T1 + 0.4, -1.0 - i * 0.6), v(d * (9.0 + i * 3.0), F.T1 + 9.6 - i * 3.2, -3.0), 1.3, 5, c2, pl, v(d * 0.8, -1.2, 0), 4)
	for i in 7: var a := PI * (0.1 + i * 0.1333); var u := v(cos(a), sin(a), 0); b.spike(v(0, F.HY, -6.6) + u * 15.0, v(0, F.HY, -6.6) + u * (24.0 if i % 2 else 21.0), 1.4, 4, gl, pl, Vector3.ZERO, 1, true); b.spike(v(0, F.HY, -6.6) + u * 15.2, v(0, F.HY, -6.6) + u * 12.0, 1.4, 4, gl, pl, Vector3.ZERO, 1, true)
	return {"head": q, "body": b, "robe": M.robe_(B, c, gd, {"panel": c2, "folds": 12.0, "torn": 3.6}), "arm": M.sleeve(F, h("#52288a"), gd, h("#1a0e28"), pl), "cape": M.cape_(B, h("#2a1248"), h("#0e0418"), 4.6), "wpn": rstaff("h", h("#241238"), gd, gl)}

# ================= the Hoard: a drowned crew =================
static func barnacles(q: ML, L: Array, c: Color) -> void:
	for p in L: var u: Vector3 = (p as Vector3); q.xf = at(Basis(Quaternion(Vector3.UP, v(u.x, 0, u.z).normalized() if absf(u.x) + absf(u.z) > 0.01 else Vector3.UP)), u); q.turned([-0.4, 0.8, 0.8, 0.2], [1.0, 0.55, 0.35, 0.0], 6, [c, dk(c, 1.2), dk(c, 0.4)])
	q.xf = Transform3D.IDENTITY

static func weed(q: ML, p: Vector3, ln: float, c: Color, a: float) -> void:
	q.spike(p, p + v(sin(a) * 1.4, -ln, cos(a) * 0.8), 0.75, 4, c, dk(c, 1.3), v(cos(a) * 0.9, 0, 0.6), 4)

static func hdm() -> Dictionary:
	var F := fig(); var q := M.face(SK, GL, {"glow": true, "beard": HR, "blen": 2.6}); var s := Sculpt.new(); s.tone = M.mottle(DC, 0.5); s.ball(v(0, 2.6, -0.6), v(5.5, 3.9, 5.5), DC, 0.4); s.block(v(0, -1.6, 0), v(9, 2.4, 9), 0.2, DC, 0.2, Sculpt.turn(0.12, 0, 0), -1); s.limb(v(4.6, 1.2, -3.0), v(7.0, -2.6, -4.4), 1.1, 0.6, DC, 0.5); s.limb(v(4.6, 1.2, -3.0), v(5.0, -4.6, -5.2), 1.0, 0.5, DC, 0.5); s.bake(q, 1.0) # a knotted scarf
	q.orb(v(-4.9, -2.0, 0), v(0.6, 0.9, 0.6), MT); var b := M.trunk(F, CL, SK, {"belt": MT, "buckle": dk(MT, 1.4), "hem": DC, "torn": 2.4, "strap": DC, "tone": func(p: Vector3, _n: Vector3, c: Color) -> Color: return dk(c, 1.45 if fposmod(p.y * 0.42, 1.0) < 0.45 else 0.85)}) # a striped shirt
	barnacles(b, [v(4.6, 20.0, 2.2), v(5.6, 18.6, 1.4), v(-3.0, 14.4, 3.2)], HR); weed(b, v(-4.6, 21.4, 2.4), 6.0, HR, 0.4)
	return {"head": q, "body": b, "arm": M.arm_(F, CL, SK, SK, {"cuff": DC}), "leg": M.leg_(F, DC, dk(MT, 0.45))}

static func tricorn(q: ML, c: Color, tr: Color, y: float = 3.0, big: float = 1.0) -> void:
	var s := Sculpt.new(); s.tone = M.mottle(dk(c, 0.7), 0.5); s.ball(v(0, y + 1.6, -0.4), v(5.0, 3.0, 5.0), c, 0.6); s.block(v(0, y - 2.0, 0), v(9, 2.0, 9), 0.1, c, 0.1, Basis.IDENTITY, -1); s.bake(q, 1.15); var n := 24
	for i in n: # the brim, turned up on three sides
		var R := func(k: int) -> Array:
			var a := TAU * k / n + PI / 2; var w3 := 0.5 + 0.5 * cos(a * 3.0 - PI * 1.5); var r := (6.8 + 3.0 * w3) * big; var up := 0.4 + (1.0 - w3) * 3.8 * big; return [v(cos(a) * 4.9, y + 0.2, sin(a) * 4.9 - 0.4), v(cos(a) * r, y + up, sin(a) * r - 0.4)]
		var A: Array = R.call(i); var B: Array = R.call(i + 1); var o := v(0, 0.45, 0); q.quad(B[0] + o, B[1] + o, A[1] + o, A[0] + o, q.jit(dk(c, 1.05), 0.015)); q.quad(A[0], A[1], B[1], B[0], q.jit(dk(c, 0.7), 0.015)); q.quad(A[1], A[1] + o * 1.6, B[1] + o * 1.6, B[1], tr); q.quad(B[1] + o * 1.6, B[1] + o * 1.6 - (B[1] - B[0]).normalized() * 0.6, A[1] + o * 1.6 - (A[1] - A[0]).normalized() * 0.6, A[1] + o * 1.6, tr)

static func hdr() -> Dictionary:
	var F := fig(); var q := M.face(SK, GL, {"glow": true, "hair": HR, "long": true}); tricorn(q, DC, MT); q.orb(v(-1.85, 0.35, 4.5), v(1.35, 1.1, 0.6), dk(DC, 0.5)); q.limb_box(v(-1.85, 0.8, 4.6), v(4.2, 2.6, 2.8), 0.22, dk(DC, 0.5), false); q.limb_box(v(-1.85, 0.6, 4.6), v(-4.6, 1.6, 1.4), 0.22, dk(DC, 0.5), false) # a patch over one eye
	var b := M.trunk(F, CL, SK, {"belt": MT, "buckle": dk(MT, 1.4), "hem": CL, "trim": MT, "torn": 2.6, "strap": MT}); M.quiver(b, F, dk(DC, 0.9), MT, -5.0); barnacles(b, [v(-4.8, 19.0, 2.0), v(-5.6, 17.4, 0.8)], HR)
	return {"head": q, "body": b, "arm": M.arm_(F, CL, CL, SK, {"cuff": DC}), "leg": M.leg_(F, DC, dk(MT, 0.45))}

static func hdg() -> Dictionary:
	var F := fig(); var q := M.face(SK, GL, {"glow": true, "fem": true, "hair": HR}); M.hood(q, DC, 5.8); for i in 6: var a := -0.4 + i * 0.78; weed(q, v(cos(a) * 5.0, 1.0 + sin(a) * 4.0, 2.6), 5.0 + (i % 3) * 1.6, HR, i * 1.3)
	var b := M.top_(F, CL, MT, DC, {"gem": GL}); for i in 5: weed(b, v(-5.0 + i * 2.5, F.T1 - 0.8, 3.0 - absf(i - 2.0) * 0.6), 4.0 + (i * 3 % 4), HR, i * 1.1)
	return {"head": q, "body": b, "robe": M.robe_(F, CL, MT, {"torn": 3.2, "panel": DC}), "arm": M.sleeve(F, CL, MT, SK, SK)}

static func hdx() -> Dictionary:
	var D := {}; var q := M.m(102) # 1: a mop of weed
	for i in 9: var a := TAU * i / 9.0; q.spike(v(cos(a) * 3.0, 6.0, sin(a) * 3.0 - 0.6), v(cos(a) * 7.2, 0.4 - (i % 3) * 1.6, sin(a) * 6.8 - 0.8), 1.0, 4, MT, dk(MT, 1.3), v(cos(a) * 1.4, 2.4, sin(a) * 1.4), 4) if sin(a) < 0.75 else null
	D["f1"] = q; q = M.m(103); mask(q, v(0, 5.4, 5.4), 0.62, h("#ece6d4"), Sculpt.turn(-0.35, 0, 0)); for d in [-1, 1]: q.limb_box(v(-d * 2.4, 3.2, 5.2), v(d * 2.4, 5.4, 5.0), 0.3, h("#e0dac8"), false) # 2: skull and bones
	D["f2"] = q; q = M.m(104); for d in [-1, 1]: q.spike(v(d * 2.4, 5.2, 0), v(d * 6.2, 13.0, -0.6), 0.9, 5, MT, dk(MT, 1.35), v(d * 0.8, 0, 0), 3); q.spike(v(d * 3.8, 8.4, 0), v(d * 2.4, 12.2, 0.8), 0.6, 5, MT, dk(MT, 1.35)); q.spike(v(d * 4.8, 10.0, -0.2), v(d * 8.4, 11.2, 0.2), 0.6, 5, MT, dk(MT, 1.35))
	D["f3"] = q; q = M.m(105) # 4: a scallop shell with a pearl
	for i in 7: var a := PI * (0.12 + i * 0.1267); q.spike(v(0, 5.0, 2.6), v(cos(a) * 4.8, 5.0 + sin(a) * 5.6, 1.6), 1.0, 4, dk(MT, 0.9), dk(MT, 1.3), v(0, 0, 0.6), 2)
	q.orb(v(0, 5.8, 3.8), v(1.3, 1.3, 1.1), GL, true, 1); D["f4"] = q; q = M.m(106) # 5: a gold plume and a coin
	q.spike(v(3.4, 4.6, 0.8), v(8.8, 10.2, -5.0), 1.7, 5, MT, dk(MT, 1.4), v(0.6, 3.0, 0), 6); q.spike(v(3.0, 4.6, 0.2), v(6.4, 11.8, -4.4), 1.3, 5, dk(MT, 1.2), dk(MT, 1.6), v(0.4, 2.2, 0), 5); q.xf = at(Sculpt.turn(PI / 2 - 0.3, 0, 0), v(0, 4.8, 5.2)); q.turned([0.0, 0.1, 0.6, 0.6], [1.6, 1.8, 1.7, 0.0], 12, [MT, dk(MT, 1.3), dk(MT, 1.1)]); q.xf = Transform3D.IDENTITY
	D["f5"] = q; return D

static func hdb1() -> Dictionary: # Bosun Barnacle, and the ship's anchor
	var F := fig({"th": 1.3}); var B := fig({"th": 1.6}); var sk := h("#7e9e8c"); var c := h("#3c5c4c"); var wd := h("#4e7060"); var bn := h("#c8c0a8"); var q := M.face(sk, h("#e8ffd8"), {"glow": true, "beard": wd, "brow": wd, "blen": 8.0}); var s := Sculpt.new(); s.tone = M.mottle(h("#1e2c34"), 0.5); s.ball(v(0, 3.4, -0.9), v(5.5, 3.6, 5.5), h("#2e4450"), 0.4); s.block(v(0, 0.6, 0), v(9, 2.0, 9), 0.2, h("#2e4450"), 0.2, Basis.IDENTITY, -1); s.bake(q, 1.05); q.turned([2.6, 2.7, 4.2, 4.3], [4.8, 5.5, 5.5, 4.8], 16, [h("#22343e"), h("#3a5462"), h("#22343e")])
	barnacles(q, [v(-3.4, 5.4, 2.6), v(-4.6, 4.6, 1.2), v(-2.2, 6.2, 1.0), v(4.4, -1.6, 2.6)], bn); for i in 5: weed(q, v(-3.0 + i * 1.5, -5.0, 4.4), 6.0 + (i % 2) * 2.0, wd, i * 1.7)
	var b := M.trunk(B, c, sk, {"belt": h("#8a6a2a"), "buckle": h("#c8a040"), "hem": h("#2a3a32"), "torn": 3.0, "belly": h("#4a6c5a")}); barnacles(b, [v(7.0, 20.4, 2.6), v(8.0, 19.0, 1.4), v(6.4, 18.0, 3.8), v(-6.6, 14.0, 3.4), v(-7.4, 15.6, 2.0), v(-5.4, 12.6, 4.4), v(3.4, 15.0, 6.6)], bn)
	for i in 12: var t := i / 11.0; b.orb(v(-7.4 + t * 14.0, F.T1 - 0.6 - sin(t * PI) * 5.6, 4.0 + sin(t * PI) * 2.6), v(1.1, 0.75, 0.6) if i % 2 else v(0.6, 0.9, 0.9), h("#5a5e60")) # a chain across the chest
	var p := M.m(107); var ir := h("#565c60"); var ru := h("#8a5a3a"); p.pole([v(0, -8, 0), v(0, 6, 0), v(0, 20, 0)], [0.95, 0.95, 1.2], 8, [ir, ru, ir], 0.9); p.xf = at(Sculpt.turn(PI / 2, 0, 0), v(0, -9.6, 0)); p.turned([-0.5, -0.5, 0.5, 0.5, -0.5], [1.4, 2.4, 2.4, 1.4, 1.4], 12, [ir, dk(ir, 1.2), ir, dk(ir, 0.7)]); p.xf = Transform3D.IDENTITY; p.limb_box(v(-4.2, -4.6, 0), v(4.2, -4.6, 0), 0.8, h("#6a4a2c"), false)
	for d in [-1, 1]: p.spike(v(0, 20.4, 0), v(d * 8.6, 12.4, 0), 1.7, 6, ir, ru, v(d * 2.4, 3.0, 0), 6); p.plate([Vector2(d * 8.4 - 2.0, 14.8), Vector2(d * 8.4 + 2.0, 14.8), Vector2(d * 9.0, 9.6)], -0.7, 0.7, dk(ir, 1.2), 0.2)
	return {"head": q, "body": b, "arm": M.arm_(F, sk, sk, sk, {"cuff": h("#3a3226"), "bulk": 1.2}), "leg": M.leg_(F, h("#2a3a32"), h("#1a2018"), {"cuff": wd}), "wpn": p}

static func hdb2() -> Dictionary: # Mother Sly, the Smuggler Queen
	var F := fig(); var sk := h("#cba486"); var c := h("#74402c"); var le := h("#3a2416"); var gd := h("#e8b830"); var q := M.face(sk, h("#6ad080"), {"glow": true, "fem": true, "hair": h("#33211a"), "long": true, "mouth": h("#a03a3a")}); tricorn(q, h("#4c2418"), gd, 3.0, 1.1); q.spike(v(4.0, 4.6, 0), v(10.4, 9.0, -6.4), 1.6, 5, h("#c83030"), h("#ff8a50"), v(0.6, 3.4, 0), 6); for d in [-1, 1]: q.orb(v(d * 4.9, -2.4, 0.2), v(0.7, 1.1, 0.7), gd)
	q.limb_box(v(2.4, -0.6, 4.5), v(3.6, -2.8, 3.4), 0.2, h("#8a4a3a"), false); var b := M.trunk(F, c, sk, {"belt": gd, "buckle": h("#fff0a0"), "hem": h("#5a2e20"), "trim": gd, "torn": 1.4, "strap": le}); M.mantle(b, F, le, gd)
	for d in [-1, 1]: b.xf = at(Sculpt.turn(0, 0, d * 0.9), v(d * 2.8, F.T1 - 6.0, 3.6)); b.box(v(-0.5, -2.4, -0.4), v(0.5, 1.6, 0.6), h("#5a3a20")); b.box(v(-0.35, 1.4, -0.1), v(0.35, 4.6, 0.6), h("#9a9aa2")); b.xf = Transform3D.IDENTITY # two pistols on her chest
	for i in 3: b.orb(v(-5.4, F.T0 + 0.2 - i * 1.0, 2.6 + i * 0.4), v(1.7, 1.7, 1.7), h("#22222a")); b.spike(v(-5.4, F.T0 + 1.6 - i, 2.6 + i * 0.4), v(-6.0, F.T0 + 3.6 - i, 3.4 + i * 0.4), 0.3, 4, h("#c8b080"), h("#ffb040"), Vector3.ZERO, 1, true); break
	return {"head": q, "body": b, "arm": M.arm_(F, h("#e4d8c0"), h("#e4d8c0"), le, {"cuff": gd, "pad": c}), "leg": M.leg_(F, h("#3e3028"), h("#24180f"), {"knee": gd}), "cape": M.cape_(F, h("#2e1c14"), h("#8a2a24"), 1.6)}

static func hdb3() -> Dictionary: # The Wreck-Hulk: a ship's bones that got up
	var F := fig({"th": 1.4}); var w0 := h("#5e4a34"); var w1 := h("#43352a"); var w2 := h("#7a6246"); var ir := h("#4e5254"); var gl := h("#ffd84a"); var gn := h("#4a7a5a"); var q := M.m(108)
	var plank := func(z: ML, a: Vector3, b: Vector3, w_: float, t: float, c: Color) -> void: # a plank from a to b, w wide, t thick, with split ends and nails
		var u := (b - a).normalized(); var sd := u.cross(v(0, 0, 1)).normalized() if absf(u.z) < 0.9 else v(1, 0, 0); var n := sd.cross(u); var ln := (b - a).length(); z.xf = Transform3D(Basis(sd, u, n), a); z.plate([Vector2(-w_, 0), Vector2(w_, 0), Vector2(w_, ln), Vector2(w_ * 0.3, ln - 0.5), Vector2(0, ln + 0.9), Vector2(-w_, ln - 0.8)], -t, t, c, 0.12); for y in [0.8, ln - 1.6]: z.orb(v(0, y, t + 0.25), v(0.35, 0.35, 0.25), ir, false, 0)
		z.xf = Transform3D.IDENTITY
	# the head: a ship's figure-block with a lantern in it
	for i in 3: plank.call(q, v(-5.0, -3.4 + i * 3.0, 3.6), v(5.0, -3.0 + i * 3.0, 3.8), 1.35, 0.6, [w0, w1, w2][i] if i != 1 else w1); plank.call(q, v(-4.4, -3.2 + i * 3.0, -3.6), v(4.4, -3.4 + i * 3.0, -3.6), 1.4, 0.6, w1)
	for d in [-1, 1]: plank.call(q, v(d * 4.6, -4.6, 0.2), v(d * 4.6, 5.0, 0.0), 1.9, 0.6, w0); q.orb(v(d * 2.1, 0.0, 4.3), v(1.25, 0.95, 0.5), gl, true); plank.call(q, v(d * 0.6, 2.0, 5.0), v(d * 4.8, 3.6, 4.4), 0.7, 0.45, w2)
	q.box(v(-4.2, -3.6, -3.2), v(4.2, 4.4, 3.2), h("#1c1712")); plank.call(q, v(-5.4, 5.0, 0), v(5.2, 5.4, 0.2), 0.8, 2.6, w2); q.pole([v(0, 5, -0.6), v(0.8, 11, -1.0), v(2.4, 15.6, -1.6)], [1.3, 1.1, 0.7], 7, [w1, w2], 0.9); for i in 4: weed(q, v(-4.0 + i * 2.6, -4.0, 4.0), 3.4 + (i % 2) * 2.0, gn, i * 1.4)
	var b := M.m(109); var T0 := F.T0; var T1 := F.T1; b.box(v(-7.0, T0 + 0.6, -3.6), v(7.0, T1 - 1.0, 3.6), h("#1c1712")); b.orb(v(0, T0 + 5.4, 3.2), v(2.6, 2.8, 1.4), gl, true, 1)
	for i in 5: var y := T0 + 0.6 + i * 2.4; var wv := 8.0 + i * 1.1; for e in [-1, 1]: if e > 0 and i == 2: plank.call(b, v(-wv, y, 4.4), v(-3.4, y + 0.5, 5.0), 1.1, 0.6, w2); plank.call(b, v(3.0, y, 5.0), v(wv, y + 0.3, 4.4), 1.1, 0.6, w0)
	else: plank.call(b, v(-wv, y + sin(i * 2.0) * 0.6, 4.6 * e), v(wv, y + cos(i * 2.3) * 0.7, 4.6 * e), 1.25, 0.65, [w0, w1, w2][(i + (1 if e > 0 else 0)) % 3])
	for d in [-1, 1]: for i in 3: b.spike(v(d * (3.0 + i * 0.4), T0 + 1.0 + i * 3.4, 5.4), v(d * (11.6 + i * 1.0), T1 - 2.4 + i * 1.4, -1.0), 1.0, 5, w2, dk(w2, 1.2), v(d * 3.0, -1.2, 3.0), 5) if i == 1 else null; plank.call(b, v(d * 6.0, T1 - 0.6, -2.0), v(d * 13.6, T1 + 1.2, -1.0), 2.2, 0.9, w0); plank.call(b, v(d * 6.4, T1 + 0.4, 2.2), v(d * 14.0, T1 + 0.2, 1.6), 2.0, 0.8, w2) # ribs and shoulder planks
	b.pole([v(-4, T1, -3.6), v(-6.4, T1 + 10, -5.4), v(-7.4, T1 + 17, -6.6)], [1.4, 1.1, 0.7], 7, [w1, w2], 0.9); b.quad(v(-7.4, T1 + 16, -6.8), v(-6.2, T1 + 8.0, -5.6), v(2.6, T1 + 6.0, -7.4), v(1.4, T1 + 13.4, -8.4), h("#b8b09a")); b.quad(v(1.4, T1 + 13.4, -8.6), v(2.6, T1 + 6.0, -7.6), v(-6.2, T1 + 8.0, -5.8), v(-7.4, T1 + 16, -7.0), h("#9a927e")) # a stump of mast, a rag of sail
	barnacles(b, [v(8.0, T0 + 4.0, 4.4), v(8.8, T0 + 6.0, 4.0), v(-8.4, T0 + 8.4, 4.4), v(-7.0, T0 + 2.4, 5.0)], h("#c8c0a8")); for i in 6: weed(b, v(-7.5 + i * 3.0, T0 + 1.2, 5.0), 4.0 + (i * 3 % 4), gn, i * 1.2)
	b.turned([T0 - 1.0, T0 - 0.8, T0 + 1.2, T0 + 1.4], [6.6, 7.8, 7.8, 6.6], 14, [h("#8a7a5a"), h("#a89468"), h("#8a7a5a")], 0.74)
	var ar := M.m(110); var al := F.al; for i in 4: var a := TAU * i / 4.0; var u := v(cos(a), 0, sin(a)); plank.call(ar, u * 2.0 + v(0, -al * 0.5, 0), u * 2.3 + v(0, 1.0, 0), 1.3, 0.6, [w0, w1, w2, w1][i]); plank.call(ar, u * 2.5 + v(0, -al - 0.4, 0), u * 2.1 + v(0, -al * 0.42, 0), 1.5, 0.65, [w2, w0, w1, w0][i])
	ar.box(v(-1.8, -al, -1.8), v(1.8, 0.6, 1.8), h("#1c1712")); ar.turned([-al * 0.62, -al * 0.6, -al * 0.42, -al * 0.4], [2.6, 3.4, 3.4, 2.6], 10, [ir, dk(ir, 1.2), ir]); var s := Sculpt.new(); s.tone = M.mottle(w1, 0.7); s.lump = 0.5; s.block(v(0, -al - 1.8, 0.2), v(2.9, 2.2, 2.6), 0.6, w0, 0.4); for i in 3: s.block(v((i - 1) * 1.9, -al - 3.4, 2.0), v(0.85, 1.3, 0.9), 0.3, w2, 0.2)
	s.bake(ar, 1.2); var lg := M.m(111); var L := F.L; for i in 4: var a := TAU * i / 4.0; var u := v(cos(a), 0, sin(a)); plank.call(lg, u * 2.2 + v(0, -L + 1.8, 0), u * 1.9 + v(0, -0.2, 0), 1.45, 0.65, [w1, w0, w2, w0][i])
	lg.box(v(-1.7, -L + 1.4, -1.7), v(1.7, 0, 1.7), h("#1c1712")); lg.box(v(-3.0, -L, -2.8), v(3.0, -L + 2.2, 4.4), w1); lg.box(v(-3.3, -L + 0.5, 3.4), v(3.3, -L + 1.5, 4.7), ir); lg.turned([-L * 0.6, -L * 0.6 + 0.1, -L * 0.6 + 1.5, -L * 0.6 + 1.6], [2.4, 3.2, 3.2, 2.4], 10, [h("#8a7a5a"), h("#a89468"), h("#8a7a5a")])
	return {"head": q, "body": b, "arm": ar, "leg": lg}

static func hdb4() -> Dictionary: # Pearlmaw the Siren
	var F := fig(); var sk := h("#a6cad8"); var c := h("#4a80a2"); var fn := h("#48c0b8"); var pr := h("#fbf8ff"); var hr := h("#2f8a94"); var q := M.face(sk, h("#c8fbff"), {"glow": true, "fem": true, "hair": hr, "long": true, "mouth": h("#5a3a7a")})
	for d in [-1, 1]: for i in 3: q.spike(v(d * 4.2, 0.6 - i * 0.9, 0), v(d * (9.0 - i * 0.8), 3.8 - i * 2.6, -2.6), 1.0, 4, fn, dk(fn, 1.4), v(0, 0.4, 0), 2) # fins for ears
	for i in 9: var a := PI * (0.1 + i * 0.1); q.orb(v(cos(a) * 5.1, 4.2, sin(a) * 5.0 - 0.4), v(0.8, 0.8, 0.8), pr, true, 0)
	for i in 5: q.spike(v((i - 2) * 1.6, 4.8, 2.6), v((i - 2) * 2.9, 11.2 - absf(i - 2.0) * 1.4, 1.4), 0.8, 5, h("#e87a7a"), h("#ffc0a8"), v((i - 2) * 0.3, 0, 0), 3) # a crown of coral
	var b := M.top_(F, c, fn, NO, {"fem": true, "skin": sk}); for i in 11: var a := PI * (-0.02 + i * 0.104); b.orb(v(cos(a) * 5.4, F.T1 - 1.4 - sin(a) * 1.8, sin(a) * 4.0), v(0.75, 0.75, 0.75), pr, true, 0)
	b.orb(v(0, F.T1 - 4.4, 4.3), v(1.3, 1.5, 1.0), pr, true, 1); for i in 7: var a := PI * (0.08 + i * 0.14); b.spike(v(cos(a) * 3.0, 17.0 + sin(a) * 2.0, -3.4), v(cos(a) * 14.0, 17.0 + sin(a) * 15.0, -7.4), 1.25, 5, c, dk(fn, 1.2), v(0, 0, -1.6), 4) # a great fan of a fin
	for i in 6: var a0 := PI * (0.08 + i * 0.14); var a1 := PI * (0.08 + (i + 1) * 0.14); var p0 := v(cos(a0) * 11.0, 17.0 + sin(a0) * 11.6, -7.0); var p1 := v(cos(a1) * 11.0, 17.0 + sin(a1) * 11.6, -7.0); var o0 := v(cos((a0 + a1) / 2) * 3.0, 17.6, -3.8); b.tri(o0, p0, p1, dk(fn, 0.8)); b.tri(o0, p1, p0, dk(fn, 0.65))
	return {"head": q, "body": b, "robe": M.robe_(F, c, pr, {"panel": fn, "folds": 14.0}), "arm": M.arm_(F, sk, sk, sk, {"cuff": fn, "claw": h("#dceef4")}), "wpn": rstaff("p", h("#c8b8a0"), h("#e88a88"), pr)}

static func hdb5() -> Dictionary: # Captain Redtide's Ghost
	var F := fig(); var B := fig({"th": 1.2}); var bn := h("#cfdcc6"); var rd := h("#921e1e"); var bk := h("#1e1a1c"); var gd := h("#e8b830"); var gl := h("#90ffc0"); var q := M.skull(bn, gl); tricorn(q, bk, gd, 2.8, 1.25); mask(q, v(0, 6.6, 6.0), 0.7, h("#ece6d4"), Sculpt.turn(-0.3, 0, 0)); q.spike(v(-4.0, 4.8, -0.4), v(-11.4, 9.6, -6.8), 1.8, 5, rd, h("#ff7050"), v(-0.6, 3.8, 0), 6)
	for i in 7: var x := (i - 3) * 1.1; q.spike(v(x, -3.4, 3.2 - absf(x) * 0.4), v(x * 1.3 + sin(i * 2.0), -10.6 + absf(x) * 1.3, 4.0), 0.85, 4, h("#7c8276"), h("#b8beae"), v(0, 0, 0.7), 3)
	var b := M.trunk(B, rd, bn, {"belt": gd, "buckle": h("#fff0a0"), "hem": rd, "trim": gd, "torn": 3.6, "strap": bk}); M.mantle(b, B, bk, gd); for d in [-1, 1]: b.plate([Vector2(d * 0.4, F.T0 + 2.8), Vector2(d * 2.4, F.T0 + 2.8), Vector2(d * 4.2, F.T1 - 1.6), Vector2(d * 1.6, F.T1 - 1.2)] if d > 0 else [Vector2(d * 2.4, F.T0 + 2.8), Vector2(d * 0.4, F.T0 + 2.8), Vector2(d * 1.6, F.T1 - 1.2), Vector2(d * 4.2, F.T1 - 1.6)], 3.5, 4.0, dk(rd, 1.25), 0.1); for i in 4: b.orb(v(d * (2.4 + i * 0.4), F.T0 + 4.2 + i * 1.7, 4.2), v(0.5, 0.5, 0.35), gd, false, 0)
	for d in [-1, 1]: for i in 8: var a := i * 0.8; b.spike(v(d * 8.2 + cos(a) * 2.0, F.T1 + 0.4, sin(a) * 2.0), v(d * 8.8 + cos(a) * 3.0, F.T1 - 2.8, sin(a) * 3.0), 0.5, 4, gd, dk(gd, 1.3)) # epaulettes
	for i in 6: var a := i * 1.05; M.flame(b, v(cos(a) * 7.4, 1.0 + (i % 2) * 2.0, sin(a) * 6.6), 1.2, h("#d8ffe8"), gl, 3) # ghost fire at his feet
	var p := khopesh(h("#e4dcb8"), gd, gl); return {"head": q, "body": b, "arm": M.arm_(F, rd, rd, bn, {"cuff": gd, "claw": bn}), "leg": M.leg_(F, h("#2c2422"), h("#1a1210"), {"knee": gd}), "cape": M.cape_(B, h("#461010"), h("#1c0606"), 4.6), "wpn": p}
