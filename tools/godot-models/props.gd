# The ground props (list 2): PRM in src/town/town.js, CLM in src/world/clutter.js, and the arena props they share (PROP3).
# Sizes match the old models, so shadows and placing stay right. Colour slots: see ML.slot.
class_name Props
extends RefCounted

static func C(h: String) -> Color: return Color(h)

# a faceted boulder: slot 1 = the big stone (q.c), slot 2 = the small one (q.c2)
static func rock() -> ML:
	var m := ML.new(41)
	m.slot = 1; m.clump(Vector3(0, 2.4, 0), 6.0, 0.62, ML.GREY, Vector3(0, 2.4, 0), 6.0, 1, 0.3)
	m.clump(Vector3(-2.5, 4.4, -1), 3.2, 0.6, ML.GREY, Vector3(0, 2.4, 0), 6.0, 1, 0.3)
	m.slot = 2; m.clump(Vector3(5.2, 1.4, 3), 3.0, 0.7, ML.GREY, Vector3(5.2, 1.4, 3), 3.0, 1, 0.3)
	m.clump(Vector3(-5.5, 0.8, 3.5), 1.6, 0.7, ML.GREY, Vector3(-5.5, 0.8, 3.5), 1.6, 0, 0.2)
	m.slot = 0
	# moss on top
	m.clump(Vector3(-1, 5.6, 0.5), 2.4, 0.25, [C("#4e7a2e"), C("#5e8a36")], Vector3(-1, 5.6, 0.5), 2.4, 1, 0.3)
	return m

static func stem(m: ML, a: Vector3, b: Vector3, r: float, col: Color) -> void:
	m.pole(m.curve(a, b, Vector3(0.4, 0, 0.2), 3), [r, r * 0.9, r * 0.8, r * 0.7], 5, [col, col.darkened(0.1)], 0.8, true)

static func leaf(m: ML, at: Vector3, dir: Vector3, L: float, w: float, col: Color) -> void:
	var side := dir.cross(Vector3.UP).normalized() * w
	var tip := at + dir * L + Vector3(0, -L * 0.15, 0)
	var mid := at + dir * L * 0.5 + Vector3(0, L * 0.1, 0)
	m.tri(at, mid + side, tip, col); m.tri(at, tip, mid - side, col.darkened(0.12))
	m.tri(at, tip, mid + side, col.darkened(0.3)); m.tri(at, mid - side, tip, col.darkened(0.35))

# three flowers on stems with leaves; slot 1 = petals (q.c)
static func flower() -> ML:
	var m := ML.new(42)
	var g := C("#3e7a2a")
	for f in [[0.0, 0.0, 6.0], [-2.2, 1.5, 4.5], [2.0, -1.0, 5.0]]:
		var x: float = f[0]; var z: float = f[1]; var h: float = f[2]
		var top := Vector3(x, h, z)
		stem(m, Vector3(x, 0, z), top, 0.3, g)
		leaf(m, Vector3(x, h * 0.35, z), Vector3(1, 0.3, 0.4).normalized(), 2.2, 0.8, C("#4a8a32"))
		m.slot = 1
		for i in 6:
			var a := TAU * i / 6 + x
			var d := Vector3(cos(a), 0.25, sin(a))
			var side := d.cross(Vector3.UP).normalized() * 0.65
			var tip := top + Vector3(0, 0.5, 0) + d * 1.9
			m.tri(top + Vector3(0, 0.5, 0), tip + side, tip - side, ML.GREY[3])
			m.tri(top + Vector3(0, 0.5, 0), tip - side, tip + side, ML.GREY[0])
		m.slot = 0
		m.clump(top + Vector3(0, 0.75, 0), 0.6, 0.7, [C("#ffe060"), C("#f0c040")], top, 1.0, 0, 0.1)
	return m

# a mushroom: slot 1 = the cap (q.c, red by default), slot 2 = its spots (white, or the cap's colour when it has none)
static func shroom() -> ML:
	var m := ML.new(43)
	m.pole(m.curve(Vector3.ZERO, Vector3(0.2, 4.2, 0), Vector3(0.3, 0, 0), 3), [1.3, 1.0, 0.95, 1.0], 8, [C("#e8e0d0"), C("#d8d0c0")], 0.75, false)
	m.slot = 1
	var cap := Vector3(0.2, 4.4, 0)
	m.clump(cap, 3.7, 0.5, ML.GREY, cap, 3.7, 1, 0.08)
	m.slot = 0
	# the gills under the cap
	m.clump(cap - Vector3(0, 0.5, 0), 3.3, 0.18, [C("#c8b8a0"), C("#b8a890")], cap, 3.7, 1, 0.0)
	m.slot = 2
	for p in [Vector3(1.6, 5.7, 1.1), Vector3(-1.4, 5.6, -0.6), Vector3(0.2, 6.0, -1.6), Vector3(-1.2, 5.3, 1.8), Vector3(2.4, 5.0, -1.0)]:
		m.clump(p + Vector3(0.2, 0, 0), 0.6, 0.5, [ML.GREY[3]], p, 0.6, 0, 0.0)
	m.slot = 0
	return m

# a fern: fronds of little leaflets curling out and down; slot 1 = every other frond (q.c)
static func fern() -> ML:
	var m := ML.new(44)
	for k in 7:
		var a := k * TAU / 7 + 0.3
		var d := Vector3(cos(a), 0, sin(a)); var side := d.cross(Vector3.UP).normalized()
		var pts: Array = []
		for s in 8:
			var t := s / 7.0
			pts.append(d * 9.5 * t + Vector3(0, 5.5 * sin(t * PI * 0.8) - 1.5 * t, 0))
		m.slot = 1 if k % 2 == 1 else 0
		var col: Color = ML.GREY[2] if k % 2 == 1 else C("#3a8a30")
		for s in 7:
			var p0: Vector3 = pts[s]; var p1: Vector3 = pts[s + 1]
			var w := 1.7 * (1.0 - s / 8.0)
			for sg: float in [-1.0, 1.0]:
				var tip: Vector3 = (p0 + p1) * 0.5 + side * w * sg - Vector3(0, 0.4, 0)
				m.tri(p0, p1, tip, col if sg > 0 else col.darkened(0.12)); m.tri(p0, tip, p1, col.darkened(0.35))
		m.slot = 0
	return m

# a tuft of grass blades: slots 1-3 = the three blade colours (q.cs)
static func blades(m: ML, n: int, R: float, H: float, w: float) -> void:
	for k in n:
		var a := k * 2.39996; var d := 0.4 + (k % 5) * R / 5.0
		var base := Vector3(cos(a) * d, 0, sin(a) * d)
		var lean := Vector3(cos(a), 0, sin(a)) * m.rng.randf_range(0.8, 2.2)
		var h := H * m.rng.randf_range(0.65, 1.1)
		var side := Vector3(-sin(a + 1.2), 0, cos(a + 1.2)) * w
		m.slot = 1 + k % 3
		var mid := base + lean * 0.4 + Vector3(0, h * 0.55, 0); var tip := base + lean + Vector3(0, h, 0)
		m.quad(base - side, base + side, mid + side * 0.7, mid - side * 0.7, ML.GREY[1]); m.tri(mid - side * 0.7, mid + side * 0.7, tip, ML.GREY[3])
		m.quad(base + side, base - side, mid - side * 0.7, mid + side * 0.7, ML.GREY[0]); m.tri(mid + side * 0.7, mid - side * 0.7, tip, ML.GREY[1])
	m.slot = 0

static func grass() -> ML:
	var m := ML.new(45); blades(m, 16, 2.4, 8.0, 0.45); return m

static func tuft() -> ML:
	var m := ML.new(46); blades(m, 20, 4.5, 6.5, 0.4); return m

# a bush: leafy clumps; slot 1 = berries (q.b; none when it has no colour)
static func bush() -> ML:
	var m := ML.new(47)
	var cols: Array = [C("#2e6020"), C("#3e7228"), C("#4a7a28"), C("#5e9a34"), C("#6aa83c")]
	var c := Vector3(0, 5.5, 0)
	for p in [[Vector3(-4, 5, 0), 6.0], [Vector3(4, 4.5, 1), 5.5], [Vector3(0, 8, -1), 5.0], [Vector3(-1, 4, 4), 4.2], [Vector3(2.5, 7.5, 3), 3.6], [Vector3(-4.5, 7.5, -2), 3.4]]:
		m.clump(p[0], p[1], 0.85, cols, c, 9.0, 1, 0.4)
	m.slot = 1
	for p in [Vector3(-3, 7, 5.2), Vector3(3, 5, 5.6), Vector3(0.5, 9.5, 3.4), Vector3(-6.5, 5.5, 3), Vector3(5.8, 7.2, 2.2), Vector3(-1.5, 11.5, 1)]:
		m.clump(p, 0.85, 1.0, [ML.GREY[2], ML.GREY[3]], p, 0.85, 0, 0.0)
	m.slot = 0
	return m

# reeds and cattails
static func reed() -> ML:
	var m := ML.new(48)
	for k in 9:
		var x := (k % 3 - 1) * 2.0 + m.rng.randf_range(-0.6, 0.6); var z := (k / 3) * 2.0 - 2.0 + m.rng.randf_range(-0.6, 0.6)
		var h := m.rng.randf_range(9, 16); var lean := Vector3((k % 3 - 1) * 0.12 * h, 0, m.rng.randf_range(-0.6, 0.6))
		var col := C("#4e8a32") if k % 2 else C("#5a9638")
		var side := Vector3(0.45, 0, 0.2)
		var b := Vector3(x, 0, z); var t := b + lean + Vector3(0, h, 0)
		m.quad(b - side, b + side, t + side * 0.2, t - side * 0.2, col); m.quad(b + side, b - side, t - side * 0.2, t + side * 0.2, col.darkened(0.3))
		if k % 2 == 0:
			var at := b + lean * 0.85 + Vector3(0, h * 0.82, 0)
			m.pole(m.curve(at, at + lean.normalized() * 0.2 + Vector3(0, 3.6, 0), Vector3.ZERO, 3), [0.95, 1.05, 1.0, 0.8], 7, [C("#6a4024"), C("#5a361e")], 0.85, true)
	return m

# a stump: bark, a few roots, rings on top (slot none: always wood)
static func stump() -> ML:
	var m := ML.new(49)
	var bark: Array = [C("#6e4c2c"), C("#5e4024"), C("#7a5634")]
	m.pole([Vector3(0, 0, 0), Vector3(0, 2, 0), Vector3(0, 4, 0), Vector3(0, 5, 0)], [4.8, 4.3, 4.1, 4.0], 11, bark, 0.6, false, 0.5)
	for i in 4:
		var a := TAU * i / 4 + 0.6
		m.pole(m.curve(Vector3(cos(a) * 3, 1.6, sin(a) * 3), Vector3(cos(a) * 7, -0.2, sin(a) * 7), Vector3(0, 0.8, 0), 3), [1.3, 1.0, 0.7, 0.3], 6, bark, 0.7)
	var top := 5.0
	for ring in 4:
		var r0 := 4.0 * (ring + 1) / 4.0; var r1 := 4.0 * ring / 4.0
		var col := C("#c8a070") if ring % 2 == 0 else C("#b48a5a")
		for k in 11:
			var a0 := TAU * k / 11; var a1 := TAU * (k + 1) / 11
			if ring == 0: m.tri(Vector3(0, top, 0), Vector3(cos(a1) * r0, top, sin(a1) * r0), Vector3(cos(a0) * r0, top, sin(a0) * r0), col)
			else: m.quad(Vector3(cos(a0) * r1, top, sin(a0) * r1), Vector3(cos(a1) * r1, top, sin(a1) * r1), Vector3(cos(a1) * r0, top, sin(a1) * r0), Vector3(cos(a0) * r0, top, sin(a0) * r0), col)
	return m

# a fallen log, lying along x (the game scales it by q.s); slot 1 = the bark (brown, or charred in the clutter)
static func log() -> ML:
	var m := ML.new(50)
	m.slot = 1
	var pts: Array = []
	for i in 7: pts.append(Vector3(-11 + i * 22.0 / 6, 3.2, 0))
	m.pole(pts, [3.2, 3.3, 3.1, 3.2, 3.0, 3.1, 3.0], 10, [ML.GREY[1], ML.GREY[3], ML.GREY[2]], 1.0, false)
	m.slot = 0
	for e in [-11.0, 11.0]:
		var c := Vector3(e, 3.2, 0)
		for k in 10:
			var a0 := TAU * k / 10; var a1 := TAU * (k + 1) / 10
			var p0 := c + Vector3(0, cos(a0) * 3.0, sin(a0) * 3.0); var p1 := c + Vector3(0, cos(a1) * 3.0, sin(a1) * 3.0)
			var col := C("#c8a070") if k % 2 == 0 else C("#b89060")
			if e > 0: m.tri(c, p0, p1, col)
			else: m.tri(c, p1, p0, col)
	# a broken branch stub and moss
	m.pole(m.curve(Vector3(3, 5.6, 1), Vector3(4.5, 8.5, 2.5), Vector3.ZERO, 2), [0.9, 0.6, 0.2], 6, [C("#6e4c2c")], 0.9)
	m.clump(Vector3(-4, 6.0, -0.5), 2.6, 0.25, [C("#4e7a2e"), C("#5e8a36")], Vector3(-4, 6, 0), 2.6, 1, 0.3)
	return m

# a termite mound: a lumpy, ridged cone
static func mound() -> ML:
	var m := ML.new(51)
	var cols: Array = [C("#a87848"), C("#9a6a3c"), C("#b88858")]
	m.pole([Vector3(0, 0, 0), Vector3(0.3, 6, 0), Vector3(0.5, 12, 0.2), Vector3(0.6, 17, 0.3), Vector3(0.4, 21, 0.2), Vector3(0.2, 24, 0)], [9.5, 6.5, 4.6, 3.4, 2.4, 1.0], 9, cols, 0.7, true, 0.6)
	for p in [Vector3(4, 5, 3), Vector3(-4, 8, -2), Vector3(2.5, 13, -2)]:
		m.pole(m.curve(p, p + Vector3(0, 6, 0) + p.normalized() * 1.5, Vector3.ZERO, 3), [2.2, 1.6, 1.0, 0.3], 6, cols, 0.8)
	return m

static func bone(m: ML, at: Vector3, ry: float, s: float, col: Color) -> void:
	var d := Vector3(cos(ry), 0, sin(ry))
	var a := at - d * 6 * s; var b := at + d * 6 * s
	m.pole(m.curve(a + Vector3(0, 1.9 * s, 0), b + Vector3(0, 1.9 * s, 0), Vector3(0, 0.3 * s, 0), 4), [1.0 * s, 0.75 * s, 0.7 * s, 0.75 * s, 1.0 * s], 7, [col, col.darkened(0.06)], 0.9)
	var side := d.cross(Vector3.UP).normalized() * 1.4 * s
	for e in [a, b]:
		for sg: float in [-1.0, 1.0]:
			var p: Vector3 = e + side * sg + Vector3(0, 1.9 * s, 0)
			m.clump(p, 1.7 * s, 0.9, [col, col.darkened(0.08)], p, 1.7 * s, 1, 0.08)

static func bones() -> ML:
	var m := ML.new(52)
	bone(m, Vector3(0, 0, 0), 0.6, 0.55, C("#e8e0cc"))
	bone(m, Vector3(2, 0, 3), 1.9, 0.45, C("#ddd6c0"))
	# a little skull
	var sk := Vector3(-5, 1.6, 2.5)
	m.clump(sk, 1.7, 0.9, [C("#e8e0cc"), C("#d8d0bc")], sk, 2.3, 1, 0.05)
	for e in [-0.8, 0.8]:
		m.clump(sk + Vector3(e * 0.75, 0.2, 1.45), 0.42, 1.0, [C("#2a2420")], sk, 1.7, 0, 0.0)
	return m

# a broken pillar: plinth, fluted shaft with a crack, cap
static func pil() -> ML:
	var m := ML.new(53)
	var st: Array = [C("#8a9a90"), C("#7e8e84"), C("#96a69c")]
	m.box(Vector3(-6.5, 0, -6.5), Vector3(6.5, 2.2, 6.5), C("#6e7e74")); m.box(Vector3(-5.6, 2.2, -5.6), Vector3(5.6, 3.4, 5.6), C("#7a8a80"))
	var pts: Array = []; var rad: Array = []
	for i in 9: pts.append(Vector3(0, 3.4 + i * 3.0, 0)); rad.append(3.9 - i * 0.04)
	var n := 16
	var rings: Array = []
	for i in pts.size():
		var ring: Array = []
		for k in n:
			var a := TAU * k / n; var r: float = rad[i] * (1.0 if k % 2 == 0 else 0.9)
			ring.append((pts[i] as Vector3) + Vector3(cos(a) * r, 0, sin(a) * r))
		rings.append(ring)
	for i in pts.size() - 1:
		for k in n:
			var c: Color = st[(k / 2) % 3]
			if i == 5 and (k == 3 or k == 4): c = C("#4a5a50")
			m.quad(rings[i][k], rings[i + 1][k], rings[i + 1][(k + 1) % n], rings[i][(k + 1) % n], m.ao(m.jit(c, 0.02), lerpf(0.7, 1.0, float(i) / 8)))
	m.box(Vector3(-5.2, 27.4, -5.2), Vector3(5.2, 28.6, 5.2), C("#7a8a80")); m.box(Vector3(-6, 28.6, -6), Vector3(6, 30.4, 6), C("#6e7e74"))
	m.clump(Vector3(-2, 30.6, 2), 2.0, 0.3, [C("#4e7a2e"), C("#5e8a36")], Vector3(-2, 30.6, 2), 2.0, 1, 0.3)
	return m

# a gravestone: base, rounded top, a carved cross, a lean and a little moss
static func tomb() -> ML:
	var m := ML.new(54)
	var c := C("#8a8a98")
	m.box(Vector3(-7, 0, -4), Vector3(7, 2, 4), c.darkened(0.2))
	var n := 10; var w := 5.0; var t := 1.6; var h := 14.0
	var outline: Array = [Vector3(-w, 2, 0), Vector3(w, 2, 0)]
	for k in n + 1:
		var a := PI * k / n
		outline.append(Vector3(cos(a) * w, h + sin(a) * w * 0.9, 0))
	# front and back faces as a fan, sides as quads
	var fc := Vector3(0, h * 0.6, 0)
	var pts: Array = [Vector3(-w, 2, 0), Vector3(w, 2, 0)]
	for k in n + 1: pts.append(Vector3(cos(PI * k / n) * w, h + sin(PI * k / n) * w * 0.9, 0))
	var ring: Array = [pts[0], pts[1]]
	for k in n + 1: ring.append(pts[2 + k])
	var L := ring.size()
	for i in L:
		var a: Vector3 = ring[i]; var b: Vector3 = ring[(i + 1) % L]
		var zf := Vector3(0, 0, t); var col := m.ao(m.jit(c, 0.02), 0.85 + 0.15 * (a.y / (h + w)))
		m.tri(fc + zf, a + zf, b + zf, col)
		m.tri(fc - zf, b - zf, a - zf, col.darkened(0.1))
		m.quad(a - zf, b - zf, b + zf, a + zf, col.darkened(0.05))
	m.box(Vector3(-0.6, 6, t - 0.1), Vector3(0.6, 12.5, t + 0.35), c.darkened(0.35))
	m.box(Vector3(-2.6, 9.6, t - 0.1), Vector3(2.6, 10.6, t + 0.35), c.darkened(0.35))
	m.clump(Vector3(-4, 2.4, 3), 1.8, 0.4, [C("#4e7a2e"), C("#5e8a36")], Vector3(-4, 2.4, 3), 1.8, 1, 0.3)
	return m

# a snowy boulder
static func srock() -> ML:
	var m := ML.new(55)
	m.clump(Vector3(0, 3.4, 0), 10.0, 0.6, [C("#4e545c"), C("#5a6068"), C("#666c74")], Vector3(0, 3.4, 0), 10.0, 1, 0.3)
	m.clump(Vector3(5.5, 2.4, 3.5), 6.5, 0.6, [C("#5a6068"), C("#6a7078")], Vector3(5.5, 2.4, 3.5), 6.5, 1, 0.3)
	m.clump(Vector3(-0.5, 7.4, -0.5), 7.4, 0.3, [C("#e8eef4"), C("#f4f8fc"), C("#ffffff")], Vector3(-0.5, 7.4, -0.5), 7.4, 1, 0.2)
	m.clump(Vector3(5.5, 5.0, 3.5), 4.2, 0.28, [C("#e8eef4"), C("#f4f8fc")], Vector3(5.5, 5.0, 3.5), 4.2, 1, 0.2)
	return m

# a crystal cluster: six-sided prisms with pointed tips
static func prism(m: ML, at: Vector3, dir: Vector3, L: float, r: float, cols: Array) -> void:
	var u := Vector3.RIGHT if absf(dir.dot(Vector3.RIGHT)) < 0.9 else Vector3.FORWARD
	var a1 := dir.cross(u).normalized(); var a2 := dir.cross(a1).normalized()
	var b: Array = []; var t: Array = []
	for k in 6:
		var an := TAU * k / 6
		var o := (a1 * cos(an) + a2 * sin(an)) * r
		b.append(at + o); t.append(at + dir * L * 0.78 + o)
	var tip := at + dir * L
	for k in 6:
		var c: Color = cols[k % cols.size()]
		m.quad(b[k], t[k], t[(k + 1) % 6], b[(k + 1) % 6], c)
		m.tri(t[k], tip, t[(k + 1) % 6], (c as Color).lightened(0.15))

static func crys() -> ML:
	var m := ML.new(56)
	var cols: Array = [C("#c8ecff"), C("#a8d8f4"), C("#e4f6ff"), C("#90c4e8")]
	for p in [[Vector3(0, -0.5, 0), Vector3(0, 1, 0), 16.0, 2.6], [Vector3(-3, -0.5, 2), Vector3(-0.35, 1, 0.15), 11.0, 2.0], [Vector3(3, -0.5, -2), Vector3(0.4, 1, -0.2), 12.0, 2.1], [Vector3(1, -0.5, 3), Vector3(0.2, 1, 0.35), 8.0, 1.6], [Vector3(-2, -0.5, -2.5), Vector3(-0.2, 1, -0.3), 7.0, 1.4], [Vector3(3.5, -0.5, 2.5), Vector3(0.5, 1, 0.3), 6.0, 1.2]]:
		prism(m, p[0], (p[1] as Vector3).normalized(), p[2], p[3], cols)
	m.clump(Vector3(0, 0, 0), 4.5, 0.25, [C("#5a6068"), C("#666c74")], Vector3.ZERO, 4.5, 1, 0.3)
	return m

# a small obelisk: base, four-sided tapering shaft, a gold cap, carved marks
static func obl() -> ML:
	var m := ML.new(57)
	var c := C("#d8b878")
	m.box(Vector3(-5.5, 0, -5.5), Vector3(5.5, 1.8, 5.5), c.darkened(0.25)); m.box(Vector3(-4.6, 1.8, -4.6), Vector3(4.6, 3, 4.6), c.darkened(0.15))
	var b: Array = []; var t: Array = []
	for k in 4:
		var an := TAU * k / 4 + PI / 4
		b.append(Vector3(cos(an) * 3.6 * 1.414 / 1.414, 3, sin(an) * 3.6)); t.append(Vector3(cos(an) * 2.4, 29, sin(an) * 2.4))
	for k in 4:
		m.quad(b[k], t[k], t[(k + 1) % 4], b[(k + 1) % 4], m.jit(c, 0.02))
	for k in 4:
		m.tri(t[k], Vector3(0, 33, 0), t[(k + 1) % 4], C("#e8c040"))
	for i in 5:
		var y := 8.0 + i * 4.0
		m.box(Vector3(-1.0, y, 3.0 - i * 0.05), Vector3(1.0, y + 1.2, 3.25 - i * 0.05), c.darkened(0.4))
	return m

# clutter (CLM): ice spikes, a stone slab, a shell
static func ice() -> ML:
	var m := ML.new(58)
	var cols: Array = [C("#bfe4f4"), C("#a6d4ea"), C("#d6f0fa"), C("#e8f8ff")]
	for p in [[Vector3(0, -0.3, 0), Vector3(0, 1, 0), 11.0, 2.6], [Vector3(4, -0.3, 1), Vector3(0.45, 1, 0.1), 7.0, 1.8], [Vector3(-3.4, -0.3, 2), Vector3(-0.45, 1, 0.2), 5.5, 1.5], [Vector3(1, -0.3, 3.5), Vector3(0.1, 1, 0.5), 4.0, 1.2]]:
		prism(m, p[0], (p[1] as Vector3).normalized(), p[2], p[3], cols)
	return m

static func slab() -> ML:
	var m := ML.new(59)
	m.clump(Vector3(-1, 1.6, 0), 8.0, 0.32, [C("#8a8a80"), C("#9a9a90"), C("#a6a69c")], Vector3(-1, 1.6, 0), 8.0, 1, 0.12)
	m.clump(Vector3(9, 1.4, 4), 3.6, 0.45, [C("#76766c"), C("#86867c")], Vector3(9, 1.4, 4), 3.6, 1, 0.15)
	m.clump(Vector3(-3, 3.4, 1), 2.2, 0.25, [C("#4e7a2e"), C("#5e8a36")], Vector3(-3, 3.4, 1), 2.2, 1, 0.3)
	return m

static func shell() -> ML:
	var m := ML.new(60)
	# a scallop: ribs fanning from the hinge
	var hinge := Vector3(-1.5, 0.4, -1.5)
	var n := 9
	for k in n:
		var a0 := -0.9 + 1.8 * k / n; var a1 := -0.9 + 1.8 * (k + 1) / n
		var d0 := Vector3(sin(a0), 0, cos(a0)); var d1 := Vector3(sin(a1), 0, cos(a1)); var dm := (d0 + d1).normalized()
		var col := C("#f0d8c8") if k % 2 == 0 else C("#e0b0a0")
		m.tri(hinge, hinge + d0 * 4.0 + Vector3(0, 0.6, 0), hinge + dm * 4.2 + Vector3(0, 1.6, 0), col)
		m.tri(hinge, hinge + dm * 4.2 + Vector3(0, 1.6, 0), hinge + d1 * 4.0 + Vector3(0, 0.6, 0), col.darkened(0.08))
	m.clump(Vector3(2.4, 0.7, 1.4), 1.3, 0.6, [C("#e0b0a0"), C("#d09888")], Vector3(2.4, 0.7, 1.4), 1.3, 1, 0.1)
	return m
