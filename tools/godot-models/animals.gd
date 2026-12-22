# The hunted animals (list 6), as parts: body (feet at 0), head (its middle at 0), leg and hind (a front and a hind leg, the joint at 0,
# hanging L + 1 down; the game mirrors them, and bends them half way), tail (its root at 0, going back along -z).
# Where the game puts each part: ANG in src/3d/models.js (keep the two in step). Units: before the animal's own size (h in ANI3).
class_name Animals
extends RefCounted

static func h(s: String) -> Color: return Color(s)
static func v(x: float, y: float, z: float) -> Vector3: return Vector3(x, y, z)
static func dk(c: Color, k: float) -> Color: return Monsters.dk(c, k)

# a coat: `top` along the back, `belly` underneath, the clay's own colour between them, with a little speckle. Painted patches keep their colour
static func coat(c: Color, top: Color, belly: Color, y0: float, y1: float, amt: float = 0.22) -> Callable:
	var n := FastNoiseLite.new(); n.seed = 5; n.frequency = 0.3
	return func(p: Vector3, nn: Vector3, col: Color) -> Color:
		var w := n.get_noise_3dv(p * 2.0)
		if absf(col.r - c.r) + absf(col.g - c.g) + absf(col.b - c.b) > 0.02: return dk(col, 1.0 + w * amt * 0.7)
		var t := (p.y - y0) / (y1 - y0) + w * 0.22 + nn.y * 0.12
		var k := col
		if t > 0.62: k = col.lerp(top, clampf((t - 0.62) * 4.0, 0, 1))
		elif t < 0.3: k = col.lerp(belly, clampf((0.3 - t) * 4.5, 0, 1))
		return dk(k, 1.0 + w * amt)

# locks of fur standing off a ball (manes, ruffs, bushy tails): n of them over the part `keep` says yes to, leaning along `lean`
static func locks(q: ML, c: Vector3, r: Vector3, n: int, ln: float, w: float, cols: Array, lean: Vector3, keep: Callable) -> void:
	for i in n:
		var y := 1.0 - 2.0 * (i + 0.5) / n; var a := i * 2.39996; var s := sqrt(1.0 - y * y); var d := v(cos(a) * s, y, sin(a) * s)
		if not keep.call(d): continue
		var b := c + d * r * 0.86; var t := b + (d * 0.55 + lean).normalized() * ln * q.rng.randf_range(0.8, 1.15)
		var cc: Color = cols[q.rng.randi() % cols.size()]
		q.spike(b, t, w, 4, dk(cc, 0.86), cc, d * ln * 0.12, 2)

# a front leg: shoulder, elbow, wrist, then a paw (claw: with claws of this colour) or a hoof
static func fore(L: float, r: float, c: Color, low: Color, o: Dictionary = {}) -> ML:
	var s := Sculpt.new(); s.tone = o.get("tone", Callable()); var H := L + 1.0; var sh: float = o.get("sh", 1.5)
	s.ball(v(0, -0.3, 0), v(1.25 * r * sh * 0.8, H * 0.24 + 0.8, 1.7 * r * sh * 0.85), c, 0.8)
	s.limb(v(0, -0.6, 0), v(0, -H * 0.5, -0.15), 1.25 * r * sh * 0.8, 0.95 * r, c, 0.7); s.limb(v(0, -H * 0.5, -0.15), v(0, -H + 1.0, 0.1), 0.98 * r, 0.78 * r, low, 0.4)
	return foot(s, H, r, low, o, 0.1)

# a hind leg: a big thigh, the hock back, and the foot under the hip again
static func hind(L: float, r: float, c: Color, low: Color, o: Dictionary = {}) -> ML:
	var s := Sculpt.new(); s.tone = o.get("tone", Callable()); var H := L + 1.0; var th: float = o.get("th", 1.6); var b: float = o.get("hock", 1.0) * H * 0.11
	s.ball(v(0, -0.2, -0.1), v(1.3 * r * th * 0.75, H * 0.28 + 0.9, 2.0 * r * th * 0.8), c, 0.8)
	s.limb(v(0, -H * 0.16, 0.3), v(0, -H * 0.4, b * 0.7), 1.5 * r * th * 0.7, 1.05 * r, c, 0.8); s.limb(v(0, -H * 0.4, b * 0.7), v(0, -H * 0.66, -b), 1.05 * r, 0.82 * r, low, 0.5)
	s.limb(v(0, -H * 0.66, -b), v(0, -H + 1.0, -0.1), 0.82 * r, 0.74 * r, low, 0.4)
	return foot(s, H, r, low, o, -0.1)

static func foot(s: Sculpt, H: float, r: float, low: Color, o: Dictionary, z: float) -> ML:
	var hoof: bool = o.has("hoof"); var pc: Color = o.get("paw", low); var f: float = o.get("foot", 1.0) * r
	if not hoof:
		s.ball(v(0, -H + 0.75, z + 0.7 * f), v(1.25 * f, 0.95, 1.75 * f), pc, 0.4)
		for i in 3: s.ball(v((i - 1) * 0.8 * f, -H + 0.55, z + 2.0 * f), v(0.55 * f, 0.7, 0.75 * f), pc, 0.2)
	else: s.limb(v(0, -H + 1.8, z), v(0, -H + 0.9, z + 0.3), 0.82 * r, 0.95 * r, low, 0.3)
	s.block(v(0, -H - 3.0, 0), v(12, 3.0, 12), 0.1, pc, 0.1, Basis.IDENTITY, -1)
	var q := ML.new(57); s.bake(q, o.get("cell", 0.95))
	if hoof:
		for d in [-1, 1]: # two halves
			var a := -H; var x0: float = 0.12 * r if d > 0 else -1.12 * r; var x1: float = 1.12 * r if d > 0 else -0.12 * r; var hc: Color = o["hoof"]
			q.plate([Vector2(x0, a), Vector2(x1, a), Vector2(x1 - (0.2 * r if d > 0 else 0.0), a + 1.5), Vector2(x0 + (0.2 * r if d < 0 else 0.0), a + 1.5)], z - 0.8 * r, z + 1.5 * r, hc)
	elif o.has("claw"):
		var cl: Color = o["claw"]; var cs: float = o.get("claws", 1.0)
		for i in 3: q.spike(v((i - 1) * 0.8 * f, -H + 0.6, z + 2.4 * f), v((i - 1) * 0.86 * f, -H + 0.12, z + 2.4 * f + 1.1 * cs), 0.3 * cs, 4, dk(cl, 0.8), cl)
	return q

# eyes set in the sides of a head, with a dark rim and a glint
static func eyes(q: ML, x: float, y: float, z: float, r: float, c: Color, out: float = 0.5) -> void:
	for d in [-1, 1]:
		q.xf = Transform3D(Sculpt.turn(0, d * out, 0), v(d * x, y, z))
		q.orb(v(0, 0, -0.08), v(r * 1.3, r * 1.2, r * 0.6), h("#17100c"), false, 0); q.orb(Vector3.ZERO, v(r, r, r * 0.7), c, false, 1); q.orb(v(0, 0, r * 0.38), v(r * 0.55, r * 0.7, r * 0.45), h("#0c0806"), false, 0)
		q.orb(v(-0.3 * r, 0.42 * r, r * 0.62), v(r, r, r) * 0.24, h("#ffffff"), true, 0)
	q.xf = Transform3D.IDENTITY

# an ear: a leaf cupped forward, dark or pink inside
static func ear(q: ML, p: Vector3, ln: float, w: float, rot: Vector3, c: Color, inn: Color, tip: Color, rnd: float = 0.0) -> void:
	for d in [-1, 1]:
		q.xf = Transform3D(Sculpt.turn(rot.x, d * rot.y, -d * rot.z), v(d * p.x, p.y, p.z))
		var o: Array = [Vector2(-w * 0.62, 0), Vector2(-w, ln * 0.36), Vector2(-w * (0.55 + rnd * 0.4), ln * 0.74), Vector2(-w * 0.34 * rnd, ln), Vector2(w * 0.34 * rnd + 0.01, ln), Vector2(w * (0.55 + rnd * 0.4), ln * 0.74), Vector2(w, ln * 0.36), Vector2(w * 0.62, 0)]
		q.plate(o, -0.34, 0.12, c, 0.22); var i: Array = []
		for a in o: i.append(Vector2(a.x * 0.62, a.y * 0.8 + ln * 0.05))
		q.plate(i, 0.3, 0.42, inn)
		if tip.a > 0: q.plate([Vector2(-w * 0.5, ln * 0.74), Vector2(-w * 0.36 * rnd, ln * 1.03), Vector2(w * 0.36 * rnd + 0.01, ln * 1.03), Vector2(w * 0.5, ln * 0.74)], -0.44, 0.46, tip)
	q.xf = Transform3D.IDENTITY

static func canine(L: float, c: Color, top: Color, belly: Color, slim: float) -> Sculpt: # a wolf's or a fox's trunk
	var s := Sculpt.new(); s.tone = coat(c, top, belly, L - 1.5, L + 7.5)
	s.ball(v(0, L + 2.6, 4.2), v(3.5 * slim, 4.4 * slim, 4.6), c, 1.4); s.ball(v(0, L + 3.3, -0.8), v(2.8 * slim, 3.0 * slim, 5.6), c, 1.6); s.ball(v(0, L + 3.2, -5.4), v(3.2 * slim, 3.5 * slim, 3.7), c, 1.4)
	s.limb(v(0, L + 4.2, 5.2), v(0, L + 7.4, 9.0), 3.3 * slim, 2.5 * slim, c, 1.4)
	return s

static func wolf() -> Dictionary:
	var c := h("#8a8a90"); var top := h("#54545e"); var pale := h("#c8c6c4"); var L := 8.0; var D := {}
	var s := canine(L, c, top, pale, 1.0); s.paint(v(0, L + 2.4, 9.4), v(2.6, 4.6, 3.0), pale); var q := ML.new(11); s.bake(q, 1.2)
	locks(q, v(0, L + 5.2, 6.6), v(3.7, 4.2, 4.0), 90, 2.7, 0.8, [c, c, top, dk(c, 1.12)], v(0, -0.25, -0.9), func(d): return d.y > -0.2 and d.z < 0.55)
	locks(q, v(0, L + 3.2, 6.8), v(3.0, 4.0, 3.2), 60, 2.2, 0.75, [pale, dk(pale, 0.9)], v(0, -0.9, 0.1), func(d): return d.z > 0.1 and d.y < 0.35)
	for i in 7: q.spike(v(0, L + 6.6 - absf(i - 2) * 0.12, 3.2 - i * 1.6), v(0, L + 7.7 - i * 0.08, 0.9 - i * 1.6), 0.85, 4, top, dk(top, 1.15))
	D["body"] = q
	s = Sculpt.new(); s.tone = coat(c, top, pale, -3.4, 3.4); s.ball(v(0, 0.4, 0), v(2.9, 2.7, 3.0), c); s.limb(v(0, -0.2, 2.0), v(0, -0.7, 6.2), 1.75, 1.0, c, 0.9); s.limb(v(0, -1.7, 1.4), v(0, -1.7, 5.4), 1.1, 0.65, pale, 0.3)
	for d in [-1, 1]: s.ball(v(d * 1.9, -0.7, 0.4), v(1.4, 1.7, 1.8), c, 0.9); s.limb(v(d * 1.7, 1.5, 1.6), v(d * 0.7, 1.0, 3.4), 0.7, 0.45, c, 0.5); s.paint(v(d * 1.5, -1.3, 3.2), v(1.5, 0.95, 3.4), pale)
	s.paint(v(0, 1.4, 4.6), v(0.8, 1.6, 3.2), top); q = ML.new(12); s.bake(q, 0.8)
	q.orb(v(0, -0.3, 7.1), v(0.72, 0.6, 0.55), h("#15110f")); eyes(q, 1.42, 0.75, 2.5, 0.52, h("#e8b030"), 0.45); ear(q, v(1.75, 2.3, -0.5), 3.5, 1.15, v(-0.12, 0.3, 0.2), top, h("#b08a80"), h("#33333a"))
	for d in [-1, 1]: q.spike(v(d * 0.62, -1.15, 5.7), v(d * 0.66, -2.15, 5.8), 0.24, 4, h("#e8e0cc"), h("#ffffff"))
	locks(q, v(0, -0.4, -0.4), v(3.0, 2.8, 2.6), 60, 2.0, 0.7, [c, dk(c, 1.1), pale], v(0, -0.5, -0.9), func(d): return absf(d.x) > 0.5 and d.y < 0.35 and d.z < 0.5); D["head"] = q
	var o := {"tone": coat(c, top, pale, -9.0, 5.0), "claw": h("#2a2624"), "paw": pale}; D["leg"] = fore(L, 1.25, c, h("#a6a4a4"), o); D["hind"] = hind(L, 1.25, c, h("#a6a4a4"), o)
	s = Sculpt.new(); s.tone = coat(c, top, pale, -7.0, 1.6); s.limb(v(0, 0, 0.6), v(0, -1.6, -3.4), 1.0, 1.5, c, 0.5); s.limb(v(0, -1.6, -3.4), v(0, -5.4, -6.0), 1.6, 1.1, c, 0.6); s.limb(v(0, -5.4, -6.0), v(0, -7.4, -6.8), 1.1, 0.4, h("#33333a"), 0.4); q = ML.new(13); s.bake(q, 1.0)
	locks(q, v(0, -3.4, -4.6), v(1.5, 3.2, 1.7), 34, 1.9, 0.6, [c, top, pale], v(0, -1.0, -0.3), func(_d): return true); D["tail"] = q; return D

static func fox() -> Dictionary:
	var c := h("#d0702a"); var top := h("#a84c18"); var w := h("#f4eee4"); var bk := h("#2e221c"); var L := 6.0; var D := {}
	var s := canine(L, c, top, h("#eed8bc"), 0.84); s.paint(v(0, L + 2.6, 8.6), v(2.3, 4.2, 3.4), w); var q := ML.new(14); s.bake(q, 1.15)
	locks(q, v(0, L + 3.6, 6.6), v(2.4, 3.4, 2.9), 54, 2.0, 0.7, [w, dk(w, 0.93)], v(0, -0.9, 0.2), func(d): return d.z > 0.15 and d.y < 0.5)
	locks(q, v(0, L + 5.0, 6.0), v(2.9, 3.3, 3.4), 54, 2.0, 0.7, [c, top, dk(c, 1.08)], v(0, -0.2, -0.9), func(d): return d.y > -0.1 and d.z < 0.4); D["body"] = q
	s = Sculpt.new(); s.tone = coat(c, c, w, -4.6, 3.4); s.ball(v(0, 0.3, 0), v(2.9, 2.5, 2.7), c); s.limb(v(0, -0.3, 1.8), v(0, -0.9, 6.3), 1.5, 0.62, c, 0.9); s.limb(v(0, -1.5, 1.2), v(0, -1.5, 5.2), 0.9, 0.4, w, 0.3)
	for d in [-1, 1]: s.ball(v(d * 2.0, -0.8, 0.5), v(1.5, 1.4, 1.7), w, 0.8); s.paint(v(d * 1.7, -1.3, 2.6), v(1.55, 1.0, 4.0), w)
	q = ML.new(15); s.bake(q, 0.8); q.orb(v(0, -0.75, 7.0), v(0.58, 0.5, 0.45), h("#15110f")); eyes(q, 1.4, 0.55, 2.35, 0.5, h("#e0a028"), 0.45); ear(q, v(1.75, 1.9, -0.5), 4.2, 1.4, v(-0.08, 0.35, 0.24), c, h("#f0dcc8"), bk)
	for d in [-1, 1]: q.limb_box(v(d * 0.95, 0.2, 3.4), v(d * 0.62, -0.5, 5.6), 0.16, bk, false)
	locks(q, v(0, -0.6, -0.2), v(3.0, 2.3, 2.2), 54, 1.9, 0.65, [w, w, c], v(0, -0.45, -0.7), func(d): return absf(d.x) > 0.55 and d.y < 0.2 and d.z < 0.6); D["head"] = q
	var o := {"tone": coat(c, c, bk, -6.4, 3.0), "claw": h("#15100c"), "paw": bk}; D["leg"] = fore(L, 1.05, c, bk, o); D["hind"] = hind(L, 1.05, c, bk, o)
	s = Sculpt.new(); s.tone = coat(c, top, h("#e8a060"), -3.6, 3.0); s.limb(v(0, 0, 0.6), v(0, -0.6, -3.0), 0.9, 1.7, c, 0.6); s.limb(v(0, -0.6, -3.0), v(0, -0.6, -8.0), 1.9, 1.9, c, 0.8); s.limb(v(0, -0.6, -8.4), v(0, 0.8, -12.0), 1.75, 0.35, w, 0.4); q = ML.new(16); s.bake(q, 1.05)
	locks(q, v(0, -0.6, -5.4), v(1.9, 1.9, 3.6), 44, 2.1, 0.65, [c, top, dk(c, 1.1)], v(0, 0, -1.0), func(_d): return true); locks(q, v(0, -0.2, -9.4), v(1.6, 1.6, 1.7), 24, 2.0, 0.6, [w, dk(w, 0.93)], v(0, 0.25, -1.0), func(_d): return true); D["tail"] = q; return D

static func rabbit() -> Dictionary:
	var c := h("#a89878"); var top := h("#7e6e52"); var pale := h("#e8dfd0"); var L := 3.5; var D := {}
	var s := Sculpt.new(); s.tone = coat(c, top, pale, L - 2.0, L + 7.0); s.ball(v(0, L + 2.8, -2.6), v(4.2, 4.5, 5.2), c, 1.4); s.ball(v(0, L + 2.4, 3.0), v(3.2, 3.5, 3.8), c, 1.6); s.limb(v(0, L + 3.4, 4.0), v(0, L + 5.0, 6.0), 2.6, 2.2, c, 1.2)
	for d in [-1, 1]: s.ball(v(d * 3.0, L + 1.2, -3.4), v(1.9, 3.3, 3.5), c, 0.7)
	s.paint(v(0, L + 2.0, 6.6), v(2.2, 2.4, 1.8), pale); var q := ML.new(17); s.bake(q, 1.3); locks(q, v(0, L + 2.6, 4.4), v(2.8, 2.8, 2.6), 34, 1.4, 0.7, [pale, dk(pale, 0.92)], v(0, -0.8, 0.3), func(d): return d.z > 0.3 and d.y < 0.4); D["body"] = q
	s = Sculpt.new(); s.tone = coat(c, top, pale, -3.4, 3.6); s.ball(v(0, 0.2, 0), v(2.9, 2.8, 3.3), c); s.ball(v(0, -0.6, 2.6), v(1.7, 1.6, 1.8), c, 0.8); for d in [-1, 1]: s.ball(v(d * 0.75, -1.0, 3.7), v(0.95, 0.8, 0.8), pale, 0.4); s.paint(v(d * 2.1, 0.6, 1.9), v(1.2, 1.2, 1.3), pale)
	q = ML.new(18); s.bake(q, 0.95); q.orb(v(0, -0.3, 4.35), v(0.5, 0.38, 0.35), h("#d88a8a")); eyes(q, 2.2, 0.6, 1.6, 0.72, h("#4a2a18"), 0.95); ear(q, v(1.2, 2.2, -0.9), 7.6, 1.25, v(-0.34, 0.25, 0.2), c, h("#e0a8a0"), top, 0.9)
	q.plate([Vector2(-0.4, -2.3), Vector2(0.4, -2.3), Vector2(0.36, -1.5), Vector2(-0.36, -1.5)], 3.9, 4.15, h("#fbf8f0"))
	D["head"] = q; var o := {"tone": coat(c, c, pale, -4.6, 1.0), "paw": pale, "cell": 1.1, "sh": 1.3}; D["leg"] = fore(L, 1.05, c, c, o); var o2 := o.duplicate(); o2["foot"] = 1.45; o2["th"] = 1.7; D["hind"] = hind(L, 1.1, c, c, o2)
	q = ML.new(19); var w := h("#fbf7f0"); s = Sculpt.new(); s.ball(v(0, 0, -0.6), v(1.9, 1.9, 1.8), w); s.bake(q, 1.0); locks(q, v(0, 0, -0.6), v(1.9, 1.9, 1.8), 26, 1.0, 0.7, [w, dk(w, 0.94)], v(0, 0.2, -0.4), func(d): return d.z < 0.5); D["tail"] = q; return D

static func deer() -> Dictionary:
	var c := h("#a06c3a"); var top := h("#6e4626"); var pale := h("#efe2cc"); var hf := h("#2a1e16"); var L := 12.0; var D := {}
	var s := Sculpt.new(); s.tone = coat(c, top, pale, L - 1.2, L + 7.6, 0.14); s.ball(v(0, L + 2.8, 4.0), v(3.3, 4.2, 4.4), c, 1.4); s.ball(v(0, L + 2.9, -1.0), v(3.1, 3.4, 5.6), c, 1.6); s.ball(v(0, L + 3.3, -5.4), v(3.3, 3.6, 3.7), c, 1.4)
	s.limb(v(0, L + 4.4, 5.6), v(0, L + 9.4, 8.4), 2.7, 1.9, c, 1.6); s.limb(v(0, L + 9.4, 8.4), v(0, L + 12.4, 9.4), 1.9, 1.7, c, 0.8); s.paint(v(0, L + 3.4, -9.2), v(2.5, 2.9, 1.9), pale); s.paint(v(0, L + 9.0, 10.6), v(1.4, 2.6, 1.7), pale)
	var q := ML.new(20); s.bake(q, 1.15)
	for d in [-1, 1]: for i in 11: # the spots, in two rows and a half
		var z := 4.6 - i * 0.98; var y := L + (5.2 if i % 2 == 0 else 3.8) + sin(i * 1.7) * 0.3; var p := v(d * 5.0, y, z); for j in 14: p.x -= d * clampf(s.at(p), -0.8, 0.8)
		q.orb(p, v(0.16, 0.46, 0.5), h("#f6ecd8"), false, 0)
	D["body"] = q
	s = Sculpt.new(); s.tone = coat(c, top, pale, -4.0, 3.4, 0.14); s.ball(v(0, 0.3, 0), v(2.2, 2.3, 2.6), c); s.limb(v(0, -0.1, 1.6), v(0, -1.2, 5.6), 1.6, 1.0, c, 0.9); s.limb(v(0, -1.4, 1.0), v(0, -2.0, 4.8), 0.9, 0.6, pale, 0.4); s.paint(v(0, -1.3, 6.4), v(1.5, 1.0, 1.0), h("#3a2a20")); s.paint(v(0, 1.8, 2.4), v(0.8, 1.0, 1.5), top)
	for d in [-1, 1]: s.paint(v(d * 1.6, 0.4, 2.0), v(0.9, 1.0, 1.0), pale)
	q = ML.new(21); s.bake(q, 0.8); q.orb(v(0, -0.95, 6.5), v(0.75, 0.55, 0.4), h("#181210")); eyes(q, 1.62, 0.55, 1.9, 0.58, h("#3a2214"), 0.85); ear(q, v(1.9, 1.4, -0.9), 4.0, 1.25, v(-0.2, 0.5, 1.05), c, h("#ecd6c0"), top, 0.5)
	var bn := h("#d8c8a4"); var bd := h("#8a7452")
	for d in [-1, 1]: # antlers: a beam sweeping out, back and up, with four tines
		var P: Array = [v(d * 0.9, 2.0, 0.0), v(d * 1.9, 4.0, -1.6), v(d * 4.0, 6.6, -2.8), v(d * 5.6, 9.6, -2.0), v(d * 5.4, 12.4, -0.2)]
		q.pole(P, [0.62, 0.52, 0.46, 0.36, 0.12], 6, [bd, bn, bn], 0.75, true)
		q.orb(v(d * 0.85, 2.0, 0), v(0.85, 0.4, 0.85), bd, false, 0)
		for t in [[1, v(d * 0.5, 2.0, 2.8)], [2, v(d * -0.2, 3.0, 2.6)], [3, v(d * 2.2, 2.6, -1.0)], [3, v(d * -1.6, 3.4, 0.9)]]: q.spike(P[t[0]], (P[t[0]] as Vector3) + (t[1] as Vector3), 0.38, 5, bn, h("#f6efdc"), v(0, -0.4, 0.2), 2)
	D["head"] = q; var o := {"tone": coat(c, c, h("#8a5e34"), -14.0, 0.0, 0.14), "hoof": hf, "th": 1.9, "sh": 1.6, "hock": 0.8}; D["leg"] = fore(L, 0.92, c, h("#8a5e34"), o); D["hind"] = hind(L, 0.95, c, h("#8a5e34"), o)
	s = Sculpt.new(); s.limb(v(0, 0, 0.6), v(0, -0.6, -1.8), 0.9, 1.0, c, 0.4); s.limb(v(0, -0.9, -1.4), v(0, -3.0, -2.6), 1.0, 0.4, pale, 0.3); q = ML.new(22); s.bake(q, 0.9); D["tail"] = q; return D

static func boar() -> Dictionary:
	var c := h("#5e4434"); var top := h("#33241c"); var pale := h("#7e6450"); var br := h("#241812"); var pk := h("#b88078"); var L := 5.0; var D := {}
	var s := Sculpt.new(); s.tone = coat(c, top, pale, L - 2.4, L + 8.6, 0.32); s.lump = 0.3; s.ball(v(0, L + 3.4, 3.6), v(4.5, 5.6, 5.0), c, 1.6); s.ball(v(0, L + 2.8, -1.6), v(4.1, 4.4, 5.8), c, 1.8); s.ball(v(0, L + 2.5, -5.4), v(3.6, 3.9, 3.6), c, 1.4); s.limb(v(0, L + 4.4, 5.0), v(0, L + 3.8, 8.6), 4.1, 3.0, c, 1.4)
	var q := ML.new(23); s.bake(q, 1.2)
	for i in 13: # the ridge of bristles down the back
		var z := 7.4 - i * 1.15; var y := L + (8.6 if z > 0 else 8.2 + z * 0.3) - maxf(0.0, z - 3.6) * 0.42
		for d in [-1, 0, 1]: q.spike(v(d * 0.75, y - 1.2 - absf(d) * 0.3, z), v(d * 1.3, y + (1.6 if d == 0 else 0.8) - maxf(0.0, -z) * 0.12, z - 1.9), 0.62, 4, br, h("#6a4c38") if i % 3 == 0 else dk(br, 1.5))
	locks(q, v(0, L + 3.2, 0.4), v(4.4, 4.6, 7.0), 110, 1.5, 0.5, [c, top, dk(c, 1.15)], v(0, -0.6, -0.9), func(d): return absf(d.x) > 0.5 and d.y > -0.6); D["body"] = q
	s = Sculpt.new(); s.tone = coat(c, top, pale, -4.0, 4.0, 0.3); s.ball(v(0, 0.4, 0), v(3.1, 3.2, 3.2), c); s.limb(v(0, 0.0, 1.8), v(0, -1.4, 6.6), 2.4, 1.35, c, 1.0); s.limb(v(0, -2.0, 1.2), v(0, -2.6, 5.4), 1.4, 0.8, pale, 0.5); q = ML.new(24); s.bake(q, 0.9)
	q.xf = Transform3D(Sculpt.turn(PI / 2 + 0.2, 0, 0), v(0, -1.45, 7.4)); q.turned([-0.6, 0.2, 0.5, 0.55], [1.35, 1.7, 1.5, 0.0], 10, [dk(pk, 0.8), pk, pk], 0.8); q.xf = Transform3D.IDENTITY
	for d in [-1, 1]:
		q.orb(v(d * 0.55, -1.4, 7.95), v(0.3, 0.4, 0.16), h("#3a1c18"), false, 0); q.spike(v(d * 1.35, -2.2, 5.2), v(d * 2.7, 0.7, 6.1), 0.5, 5, h("#d8ccac"), h("#fffaf0"), v(d * 0.7, -0.6, 0.3), 3); q.spike(v(d * 1.25, -1.5, 4.8), v(d * 2.0, 0.0, 5.3), 0.34, 5, h("#d8ccac"), h("#fffaf0"), v(d * 0.4, -0.2, 0), 2)
	eyes(q, 1.9, 0.9, 2.3, 0.42, h("#7a2a14"), 0.6); ear(q, v(2.0, 2.3, -0.6), 2.9, 1.15, v(-0.1, 0.4, 0.55), c, h("#8a5c50"), br)
	locks(q, v(0, 1.0, -0.6), v(2.8, 3.0, 2.8), 60, 2.0, 0.6, [br, top, c], v(0, 0.5, -0.9), func(d): return d.y > 0.1 and d.z < 0.4); locks(q, v(0, -1.0, 0.2), v(3.0, 2.6, 2.8), 50, 1.7, 0.55, [c, pale], v(0, -0.6, -0.8), func(d): return absf(d.x) > 0.5 and d.y < 0.1); D["head"] = q
	var o := {"tone": coat(c, c, top, -6.6, 1.0, 0.3), "hoof": h("#1c1410"), "sh": 1.9, "th": 2.0}; D["leg"] = fore(L, 1.1, c, top, o); D["hind"] = hind(L, 1.1, c, top, o)
	q = ML.new(25); q.pole([v(0, 0, 0.8), v(0, -0.6, -1.4), v(0.4, -2.4, -2.2), v(0.2, -3.8, -2.2)], [0.5, 0.4, 0.32, 0.28], 6, [c, dk(c, 0.9)], 1.0); locks(q, v(0.2, -4.0, -2.2), v(0.4, 0.5, 0.4), 9, 1.7, 0.4, [br, top], v(0, -1.2, 0), func(_d): return true); D["tail"] = q; return D

static func bear() -> Dictionary:
	var c := h("#583824"); var top := h("#3e2616"); var pale := h("#6e4a32"); var mz := h("#a07c56"); var L := 6.0; var D := {}
	var s := Sculpt.new(); s.tone = coat(c, top, pale, L - 2.4, L + 9.0, 0.3); s.lump = 0.35; s.ball(v(0, L + 3.6, 3.8), v(4.8, 5.4, 4.9), c, 1.8); s.ball(v(0, L + 7.4, 3.4), v(2.9, 2.2, 3.3), c, 1.8); s.ball(v(0, L + 3.0, -1.6), v(4.7, 4.9, 6.0), c, 2.0); s.ball(v(0, L + 3.4, -5.2), v(4.6, 4.8, 4.2), c, 1.6); s.limb(v(0, L + 5.2, 5.4), v(0, L + 5.6, 9.0), 3.9, 3.0, c, 1.6)
	var q := ML.new(26); s.bake(q, 1.2); locks(q, v(0, L + 4.0, -0.4), v(4.9, 5.2, 8.0), 150, 2.0, 0.7, [c, top, dk(c, 1.14)], v(0, -0.7, -0.8), func(d): return d.y > -0.75); locks(q, v(0, L + 3.2, 5.6), v(4.0, 4.2, 3.6), 60, 2.2, 0.75, [c, pale], v(0, -1.0, 0.1), func(d): return d.z > 0.1 and d.y < 0.4); q.orb(v(0, L + 5.0, -9.4), v(1.2, 1.1, 1.2), c); D["body"] = q
	s = Sculpt.new(); s.tone = coat(c, top, pale, -4.0, 4.0, 0.26); s.ball(v(0, 0.5, 0), v(3.7, 3.4, 3.3), c); for d in [-1, 1]: s.ball(v(d * 2.2, -0.9, 0.6), v(1.8, 2.0, 2.0), c, 0.8); s.ball(v(d * 2.7, 3.2, -0.5), v(1.35, 1.35, 0.75), c, 0.4); s.ball(v(d * 2.75, 3.2, 0.35), v(0.8, 0.8, 0.5), c, 0.15, Basis.IDENTITY, -1); s.limb(v(d * 1.8, 1.7, 2.3), v(d * 0.7, 1.3, 3.2), 0.65, 0.5, c, 0.5)
	s.limb(v(0, -0.6, 2.0), v(0, -0.9, 5.4), 1.9, 1.35, mz, 0.6); s.limb(v(0, -2.1, 1.6), v(0, -2.2, 4.8), 1.2, 0.85, dk(mz, 0.85), 0.35)
	for d in [-1, 1]: s.paint(v(d * 2.75, 3.1, 0.3), v(0.95, 0.95, 0.6), h("#8a5e40"))
	q = ML.new(27); s.bake(q, 0.85); q.orb(v(0, -0.2, 6.5), v(1.0, 0.7, 0.55), h("#15100e")); eyes(q, 1.55, 0.95, 2.9, 0.44, h("#6a3a16"), 0.35); for d in [-1, 1]: q.spike(v(d * 0.8, -1.5, 5.6), v(d * 0.82, -2.6, 5.7), 0.28, 4, h("#e8dcc0"), h("#ffffff"))
	locks(q, v(0, -0.4, -0.6), v(3.8, 3.4, 2.8), 70, 1.9, 0.75, [c, top, pale], v(0, -0.6, -0.7), func(d): return absf(d.x) > 0.45 and d.y < 0.3 and d.z < 0.5); D["head"] = q
	var o := {"tone": coat(c, c, top, -7.5, 1.0, 0.28), "claw": h("#d8ccb0"), "claws": 1.05, "paw": top, "foot": 1.25, "sh": 1.6, "th": 1.7, "hock": 0.5}; D["leg"] = fore(L, 1.6, c, c, o); D["hind"] = hind(L, 1.6, c, c, o)
	for k in ["leg", "hind"]: locks(D[k], v(0, -1.6, 0), v(1.9, 3.4, 2.2), 26, 1.5, 0.6, [c, top], v(0, -1.0, -0.4), func(d): return d.x > -0.2)
	return D

static func lion() -> Dictionary:
	var c := h("#d0a050"); var top := h("#b07e34"); var pale := h("#ecd4a0"); var m1 := h("#8a5626"); var m2 := h("#5c3616"); var m3 := h("#b07a34"); var L := 8.0; var D := {}
	var s := Sculpt.new(); s.tone = coat(c, top, pale, L - 1.6, L + 7.6, 0.14); s.ball(v(0, L + 2.9, 3.8), v(3.9, 4.7, 4.6), c, 1.5); s.ball(v(0, L + 3.0, -1.0), v(3.2, 3.4, 5.8), c, 1.8); s.ball(v(0, L + 3.2, -5.4), v(3.5, 3.8, 3.8), c, 1.4); s.limb(v(0, L + 4.6, 5.0), v(0, L + 6.6, 8.6), 3.3, 2.7, c, 1.4)
	var q := ML.new(28); s.bake(q, 1.2); locks(q, v(0, L + 4.2, 5.2), v(4.2, 5.2, 4.4), 150, 3.2, 1.05, [m1, m2, m1, m3], v(0, -0.7, -0.6), func(d): return d.z > -0.55 and d.y > -0.8); D["body"] = q
	s = Sculpt.new(); s.tone = coat(c, top, pale, -4.0, 3.8, 0.14); s.ball(v(0, 0.3, 0), v(3.0, 3.0, 3.0), c); s.block(v(0, -0.4, 3.3), v(1.35, 1.2, 1.9), 0.8, c, 0.9); for d in [-1, 1]: s.ball(v(d * 0.85, -1.2, 4.5), v(1.15, 0.95, 1.1), pale, 0.4); s.limb(v(d * 1.7, 1.5, 1.9), v(d * 0.7, 1.1, 3.0), 0.65, 0.45, c, 0.5); s.paint(v(d * 1.5, -0.1, 2.6), v(0.7, 0.5, 1.0), pale)
	s.ball(v(0, -2.3, 3.4), v(1.2, 0.8, 1.6), pale, 0.4); q = ML.new(29); s.bake(q, 0.82)
	q.plate([Vector2(-0.85, 0.1), Vector2(0, -0.7), Vector2(0.85, 0.1), Vector2(0.5, 0.45), Vector2(-0.5, 0.45)], 5.0, 5.55, h("#7a3a30")); eyes(q, 1.45, 0.8, 2.6, 0.55, h("#e8a820"), 0.4)
	for d in [-1, 1]: q.spike(v(d * 0.75, -1.8, 5.0), v(d * 0.78, -3.0, 5.0), 0.26, 4, h("#f0e6cc"), h("#ffffff"))
	for i in 6: q.spike(v((i % 3 - 1) * 0.5, -2.9, 3.2 + (i / 3) * 0.8), v((i % 3 - 1) * 0.7, -4.8, 3.2 + (i / 3) * 0.6), 0.5, 4, m2, m1)
	for ring in [[1.0, 74, 3.4, 0.25], [1.25, 92, 3.8, -0.35]]: # the mane, two rows deep
		var k: float = ring[0]; var zz: float = ring[3]; locks(q, v(0, 0.2, -1.2), v(3.1, 3.1, 2.4) * k, ring[1], ring[2], 1.05, [m1, m3, m2, m1] if k < 1.1 else [m2, m1, m2], v(0, -0.35, -0.5 + zz), func(d): return d.z < 0.35 and d.z > -0.8)
	ear(q, v(2.5, 2.7, 0.3), 2.0, 1.1, v(0.0, 0.3, 0.5), c, h("#a87850"), Color(0, 0, 0, 0), 1.0); D["head"] = q
	var o := {"tone": coat(c, c, pale, -10.0, 4.0, 0.14), "claw": h("#4a3a2a"), "paw": pale, "foot": 1.15}; D["leg"] = fore(L, 1.4, c, c, o); D["hind"] = hind(L, 1.4, c, c, o)
	q = ML.new(30); q.pole([v(0, 0, 0.8), v(0, -0.8, -2.6), v(0, -3.6, -5.0), v(0, -6.2, -6.4), v(0, -7.4, -8.4)], [0.75, 0.6, 0.5, 0.45, 0.4], 7, [c, dk(c, 0.94)], 1.0); locks(q, v(0, -7.5, -8.8), v(0.8, 0.8, 0.9), 20, 2.2, 0.65, [m2, m1], v(0, -0.2, -1.0), func(_d): return true); D["tail"] = q; return D

static func rhino() -> Dictionary:
	var c := h("#8a8a84"); var top := h("#a2a098"); var low := h("#6a6862"); var fold := h("#6c6a63"); var hn := h("#e0d6ba"); var L := 5.5; var D := {}
	var s := Sculpt.new(); s.tone = coat(c, top, low, L - 3.0, L + 9.0, 0.2); s.lump = 0.25; s.ball(v(0, L + 3.4, 3.8), v(5.0, 5.5, 4.8), c, 1.6); s.ball(v(0, L + 2.8, -1.0), v(5.1, 5.1, 6.4), c, 2.0); s.ball(v(0, L + 3.4, -5.0), v(4.8, 5.2, 4.4), c, 1.6); s.limb(v(0, L + 5.4, 5.0), v(0, L + 4.0, 9.4), 3.9, 3.0, c, 1.4); s.ball(v(0, L + 7.6, 4.8), v(2.4, 1.9, 2.8), c, 1.4)
	for z in [1.0, -3.6]: # the folds of its armour: a groove with a lip behind the shoulder and before the hip
		for i in 15:
			var a := -0.7 + i * (PI + 1.4) / 14.0; var a2 := a + (PI + 1.4) / 14.0; var R := v(5.3, 5.6, 0); var ce := v(0, L + 3.0, z)
			var zz := func(t: float) -> float: return 0.9 * sin(t * 2.0 + z)
			s.limb(ce + v(cos(a) * R.x, sin(a) * R.y, zz.call(a)), ce + v(cos(a2) * R.x, sin(a2) * R.y, zz.call(a2)), 0.3, 0.3, fold, 0.5, -1)
	for i in 2: s.limb(v(-3.6, L + 1.6 - i * 0.6, 8.2 - i * 1.3), v(3.6, L + 1.6 - i * 0.6, 8.2 - i * 1.3), 0.8, 0.8, c, 0.5)
	var q := ML.new(31); s.bake(q, 1.12); D["body"] = q
	s = Sculpt.new(); s.tone = coat(c, top, low, -4.0, 3.8, 0.2); s.lump = 0.2; s.ball(v(0, 0.4, 0), v(2.9, 3.0, 3.4), c); s.limb(v(0, 0.0, 1.6), v(0, -1.5, 6.4), 2.5, 1.9, c, 1.2); s.ball(v(0, -1.4, 7.2), v(1.9, 1.8, 1.6), c, 0.8); s.limb(v(0, -2.3, 1.4), v(0, -3.0, 6.4), 1.6, 1.2, low, 0.5)
	for d in [-1, 1]: s.ball(v(d * 1.35, -1.3, 8.0), v(0.42, 0.5, 0.5), fold, 0.2, Basis.IDENTITY, -1); s.limb(v(d * 1.9, 1.7, 1.9), v(d * 2.0, 1.2, 3.4), 0.7, 0.5, c, 0.5)
	s.limb(v(-2.0, -2.0, 6.9), v(2.0, -2.0, 6.9), 0.24, 0.24, fold, 0.15, -1); q = ML.new(32); s.bake(q, 0.88)
	q.spike(v(0, -0.2, 6.6), v(0, 6.4, 9.2), 1.45, 9, dk(hn, 0.62), h("#f4ecd4"), v(0, -0.9, 1.4), 6); q.spike(v(0, 1.2, 3.8), v(0, 4.2, 4.4), 1.05, 8, dk(hn, 0.62), h("#f4ecd4"), v(0, -0.2, 0.5), 4)
	eyes(q, 2.15, 0.7, 2.8, 0.4, h("#3a2618"), 1.0); ear(q, v(1.9, 2.6, -0.8), 2.8, 0.95, v(-0.05, 0.35, 0.4), c, h("#a08078"), low, 0.5); D["head"] = q
	var o := {"tone": coat(c, c, low, -7.0, 1.0, 0.2), "paw": low, "foot": 1.0, "sh": 1.5, "th": 1.6, "hock": 0.35, "claw": h("#d8d0bc"), "claws": 0.01}; D["leg"] = fore(L, 1.9, c, c, o); D["hind"] = hind(L, 1.9, c, c, o)
	for k in ["leg", "hind"]: for i in 3: (D[k] as ML).orb(v((i - 1) * 1.35, -L - 0.5, 4.2 - absf(i - 1) * 0.5), v(0.72, 0.62, 0.45), h("#d0c8b2"), false, 0)
	q = ML.new(33); q.pole([v(0, 0, 0.8), v(0, -1.2, -1.2), v(0, -4.2, -1.9), v(0, -6.0, -1.8)], [0.75, 0.55, 0.4, 0.34], 6, [c, low], 1.0); locks(q, v(0, -6.2, -1.8), v(0.45, 0.5, 0.45), 10, 1.6, 0.4, [h("#3a3834"), fold], v(0, -1.4, 0), func(_d): return true); D["tail"] = q; return D

# The horse (it2, 2026-12-22: the stable's horses, "no black"). One build, four coats: bay, chestnut, white, grey.
# Where its parts go: HRS in src/world/stable.js (keep the two in step: L 15, head at [12.4, 13.6], legs [2.6, 7.0, -8.0, -11.6], tail up 6.2)
static func horseb() -> Dictionary: return horse(h("#8a5228"), h("#6a3c1c"), h("#a8703c"), h("#3a2618"), h("#4a3020"), 81)
static func horsec() -> Dictionary: return horse(h("#b0602a"), h("#8e4a1e"), h("#c8804a"), h("#d8a060"), h("#a05828"), 82)
static func horsew() -> Dictionary: return horse(h("#ece6dc"), h("#dcd4c8"), h("#f6f2ea"), h("#f2eee6"), h("#d8d0c4"), 83)
static func horseg() -> Dictionary: return horse(h("#a8a8aa"), h("#8a8a8e"), h("#cacaca"), h("#5e5e62"), h("#6e6e72"), 84)

static func horse(c: Color, top: Color, pale: Color, mane: Color, low: Color, sd: int) -> Dictionary:
	var L := 15.0; var D := {}; var hf := h("#3a2e24")
	var s := Sculpt.new(); s.tone = coat(c, top, pale, L - 1.0, L + 9.0, 0.12)
	s.ball(v(0, L + 3.8, 6.6), v(4.0, 5.0, 4.6), c, 1.5); s.ball(v(0, L + 3.5, -0.8), v(3.8, 4.1, 8.8), c, 1.8); s.ball(v(0, L + 4.2, -8.0), v(4.2, 4.6, 4.6), c, 1.5)
	s.limb(v(0, L + 6.0, 8.0), v(0, L + 9.6, 11.4), 3.0, 2.4, c, 1.4); s.limb(v(0, L + 9.6, 11.4), v(0, L + 11.8, 13.0), 2.4, 2.0, c, 0.8)
	var q := ML.new(sd); s.bake(q, 1.15)
	# the mane along the top of the neck, falling to one side
	for i in 12:
		var t := i / 11.0; var p := v(0.4, L + 6.6 + t * 5.6, 7.4 + t * 5.4); var ln := 2.6 - t * 0.8
		q.spike(p, p + v(1.6, -ln, -0.6), 0.62, 4, dk(mane, 0.85), mane, v(0.4, 0, 0), 2)
		q.spike(p + v(-0.5, 0.2, 0), p + v(-0.4, 1.0, -1.0), 0.45, 4, dk(mane, 0.85), mane)
	D["body"] = q
	# the head: a long face sloping down to the muzzle, ears up, a forelock
	s = Sculpt.new(); s.tone = coat(c, top, pale, -3.0, 3.0, 0.12)
	s.ball(v(0, 0.8, -0.4), v(2.0, 2.2, 2.4), c); s.limb(v(0, 0.4, 1.0), v(0, -2.6, 6.0), 1.8, 1.35, c, 0.9); s.ball(v(0, -2.8, 6.2), v(1.45, 1.2, 1.5), c, 0.5)
	q = ML.new(sd + 10); s.bake(q, 0.75)
	for d in [-1, 1]: q.orb(v(d * 0.7, -2.7, 7.6), v(0.32, 0.4, 0.18), h("#2a1e18"), false, 0)
	eyes(q, 1.75, 0.9, 1.0, 0.5, h("#2a1a10"), 0.6)
	ear(q, v(1.0, 2.8, -0.8), 2.6, 0.85, v(-0.1, 0.25, 0.25), c, dk(pale, 1.05), top, 0.3)
	for i in 5: q.spike(v((i - 2) * 0.35, 2.6, 0.2), v((i - 2) * 0.5, 1.2, 2.4), 0.4, 4, dk(mane, 0.85), mane)
	D["head"] = q
	var o := {"tone": coat(c, c, low, -16.0, 0.0, 0.12), "hoof": hf, "th": 1.8, "sh": 1.6, "hock": 0.9}
	D["leg"] = fore(L, 1.0, c, low, o); D["hind"] = hind(L, 1.05, c, low, o)
	# the tail: a short dock, then long hair falling
	q = ML.new(sd + 20); q.pole([v(0, 0, 0.6), v(0, -0.4, -1.2), v(0, -1.8, -2.0)], [0.9, 0.8, 0.6], 6, [c, dk(c, 0.9)], 1.0)
	for i in 14:
		var a := i * 2.4; var r := 0.3 + (i % 3) * 0.25
		q.spike(v(cos(a) * r, -1.4, -1.8 + sin(a) * r), v(cos(a) * r * 1.8, -9.5 - (i % 4) * 0.6, -2.6 + sin(a) * r * 1.6), 0.4, 4, dk(mane, 0.85), mane, v(0, 0, -0.8), 2)
	D["tail"] = q; return D
