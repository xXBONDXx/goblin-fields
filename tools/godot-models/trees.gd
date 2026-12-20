# The trees (it2, 2026-12-20: "lets make the assets in godot ... more detail and lighting"). One function per tree in the game's TREE3.
class_name Trees
extends RefCounted

static func C(h: String) -> Color: return Color(h)

# a broadleaf: trunk with root flare, 3-5 branches, a crown of many lumpy clumps
static func broad(seed_: int, leaves: Array, bark: Array, k: float = 1.1, tw: float = 1.0, csy: float = 1.0, csx: float = 1.0) -> ML:
	var m := ML.new(seed_)
	var H := 13.0 * k
	m.pole(m.curve(Vector3(0, 0, 0), Vector3(0.6, H + 4 * k, -0.3), Vector3(0.8, 0, 0.4), 6), [3.1 * k * tw, 2.4 * k * tw, 2.1 * k * tw, 1.9 * k * tw, 1.6 * k * tw, 1.3 * k * tw, 1.0 * k * tw], 9, bark, 0.55, true, 0.55)
	var cr := Vector3(0, (23.0 + 9.0 * (csy - 1.0)) * k, 0)
	var crR := 13.0 * k * csx
	var nbr := 4
	for i in nbr:
		var a := TAU * i / nbr + m.rng.randf_range(-0.4, 0.4)
		var s := Vector3(0.3, H * m.rng.randf_range(0.7, 0.95), 0)
		var e := Vector3(cos(a) * 7 * k, H + 6 * k + m.rng.randf_range(-1, 3) * k, sin(a) * 7 * k)
		m.pole(m.curve(s, e, Vector3(0, 1.5 * k, 0), 4), [1.1 * k * tw, 0.9 * k * tw, 0.7 * k * tw, 0.5 * k * tw, 0.3 * k * tw], 6, bark, 0.8)
	# clumps spread over an ellipsoid crown: big ones inside, smaller ones on the outside, so the edge is broken up
	var pts: Array = []
	var n := 26
	for i in n:
		var y := 1.0 - 2.0 * (i + 0.5) / n
		var rr := sqrt(1.0 - y * y); var a := i * 2.39996
		pts.append(Vector3(cos(a) * rr, y * 0.78, sin(a) * rr))
	m.clump(cr, crR * 0.72, 0.85 * csy, leaves, cr, crR, 2, 0.22)
	for p in pts:
		var q: Vector3 = p
		if q.y < -0.55 or m.thin(): continue
		var r := crR * m.rng.randf_range(0.3, 0.5)
		m.clump(cr + Vector3(q.x, q.y * csy, q.z) * crR * m.rng.randf_range(0.7, 0.86), r, 0.8, leaves, cr, crR, 1, 0.45)
	return m

static func oak() -> ML:
	return broad(11, [C("#2e5e22"), C("#376a28"), C("#3f7a2e"), C("#4a8a34"), C("#56963c"), C("#62a444")], [C("#5a3d22"), C("#4e341c"), C("#634528")])

# maple: a slim, smooth grey-brown trunk that forks into three leaders, and a taller, oval crown
static func maple() -> ML:
	var m := ML.new(12)
	var k := 1.1
	var bark: Array = [C("#7a6a5c"), C("#6a5a4c"), C("#857464"), C("#5e5044")]
	var fork := Vector3(0.2, 7.5 * k, 0)
	m.pole(m.curve(Vector3.ZERO, fork, Vector3(0.3, 0, 0), 5), [2.3 * k, 1.75 * k, 1.6 * k, 1.5 * k, 1.45 * k, 1.4 * k], 8, bark, 0.6, false, 0.2)
	var tops: Array = [Vector3(-5 * k, 25 * k, 1.5 * k), Vector3(4.5 * k, 26 * k, -1 * k), Vector3(0.5 * k, 28 * k, 3.5 * k)]
	for t in tops:
		var e: Vector3 = t
		m.pole(m.curve(fork, e, Vector3(0, 0, 0) + (e - fork).cross(Vector3.FORWARD).normalized() * 0.8, 5), [1.15 * k, 1.0 * k, 0.85 * k, 0.7 * k, 0.5 * k, 0.3 * k], 7, bark, 0.85)
	var leaves: Array = [C("#6a1e0c"), C("#7a2410"), C("#a8381a"), C("#c8541e"), C("#e07830"), C("#ec9440")]
	var cr := Vector3(0, 29 * k, 0); var crR := 12.0 * k
	m.clump(cr, crR * 0.7, 1.15, leaves, cr, crR, 2, 0.22)
	var n := 28
	for i in n:
		var y := 1.0 - 2.0 * (i + 0.5) / n
		var rr := sqrt(1.0 - y * y); var a := i * 2.39996
		var q := Vector3(cos(a) * rr, y * 1.05, sin(a) * rr)
		if q.y < -0.45 or m.thin(): continue
		m.clump(cr + q * crR * m.rng.randf_range(0.7, 0.86), crR * m.rng.randf_range(0.28, 0.44), 0.9, leaves, cr, crR, 1, 0.5)
	return m

# willow: a short, thick, leaning trunk, a wide dome, and long hanging strands round the edge, open at the front so the trunk shows
static func willow() -> ML:
	var m := ML.new(14)
	var bark: Array = [C("#5a3d22"), C("#4a3018"), C("#64462a")]
	var top := Vector3(1.0, 15, 0.5)
	m.pole(m.curve(Vector3.ZERO, top, Vector3(1.2, 0, 0), 5), [4.2, 3.0, 2.7, 2.5, 2.3, 2.0], 10, bark, 0.5, false, 0.7)
	for i in 5:
		var a := TAU * i / 5 + 0.3
		var e := Vector3(cos(a) * 10, 22 + m.rng.randf_range(-1, 2), sin(a) * 10)
		m.pole(m.curve(top, e, Vector3(0, 3, 0), 4), [1.4, 1.1, 0.8, 0.55, 0.3], 6, bark, 0.85)
	var leaves: Array = [C("#2a5018"), C("#3a6a22"), C("#4a802c"), C("#5e9638"), C("#6ea444")]
	var cr := Vector3(0, 25, 0); var crR := 15.0
	m.clump(cr, crR * 0.8, 0.68, leaves, cr, crR, 2, 0.15)
	for i in 30:
		var y := 1.0 - 2.0 * (i + 0.5) / 30
		var rr := sqrt(1.0 - y * y); var a := i * 2.39996
		var q := Vector3(cos(a) * rr, y * 0.6, sin(a) * rr)
		if q.y < -0.2 or m.thin(): continue
		m.clump(cr + q * crR * 0.82, crR * m.rng.randf_range(0.2, 0.28), 0.55, leaves, cr, crR, 1, 0.3)
	# the hanging strands: thin leafy ribbons from the dome's rim, swaying out a little at the bottom
	var ns := 110
	for i in ns:
		var a := TAU * i / ns + m.rng.randf_range(-0.05, 0.05)
		var front := cos(a - PI / 2)  # the side facing the camera (+z) is z = sin(a) > 0
		if (sin(a) > 0.6 and absf(cos(a)) < 0.35) or m.thin() or (ML.LO and m.rng.randf() < 0.5): continue
		var R := crR * m.rng.randf_range(0.8, 1.02)
		var y0 := cr.y - 2.0 + m.rng.randf_range(-1.5, 1)
		var L := m.rng.randf_range(13, 20)
		var d := Vector3(cos(a), 0, sin(a)); var side := d.cross(Vector3.UP).normalized()
		var segs := 4 if ML.LO else 8
		for sgi in segs:
			var t0 := float(sgi) / segs; var t1 := float(sgi + 1) / segs
			var p0 := Vector3(cos(a) * R, y0, sin(a) * R) + d * 2.2 * t0 * t0 - Vector3(0, L * t0, 0)
			var p1 := Vector3(cos(a) * R, y0, sin(a) * R) + d * 2.2 * t1 * t1 - Vector3(0, L * t1, 0)
			var w0 := 1.2 * (1.0 - t0 * 0.5) * (1.0 if sgi % 2 == 0 else 0.55); var w1 := 1.2 * (1.0 - t1 * 0.5) * (0.55 if sgi % 2 == 0 else 1.0)
			var c: Color = m.jit(leaves[clampi(3 - int(t0 * 3) + m.rng.randi_range(-1, 1), 0, 4)], 0.03)
			var sh := lerpf(0.95, 0.7, t0)
			m.quad(p0 - side * w0, p0 + side * w0, p1 + side * w1, p1 - side * w1, m.ao(c, sh))
			m.quad(p0 + side * w0, p0 - side * w0, p1 - side * w1, p1 + side * w1, m.ao(c, sh * 0.75))
	return m

static func magic() -> ML:
	var m := broad(13, [C("#4210b0"), C("#5a1ee0"), C("#7a2cff"), C("#9e4cff"), C("#c27aff")], [C("#1e1226"), C("#2a1a36"), C("#160c1c")], 1.15, 1.15)
	# glowing tears down the trunk, hardening into crystals at its foot; and a few light motes in the crown
	for t in [[-1.4, 2.9, 0.3], [1.8, 2.6, -0.25], [3.4, 0.2, 0.2], [-3.2, 1.2, -0.2]]:
		var x: float = t[0]; var z: float = t[1]
		m.box(Vector3(x - 0.25, 1.0, z - 0.18), Vector3(x + 0.25, 13.0, z + 0.18), Color("#d0a0ff"), true)
		m.clump(Vector3(x * 1.5, 0.7, z * 1.6), 1.4, 0.7, [Color("#30087a"), Color("#4a12b0"), Color("#6a2ae0")], Vector3(x * 1.5, 0.7, z * 1.6), 2.0, 0, 0.1)
	for p in [Vector3(-5, 31, 7), Vector3(8, 23, -4), Vector3(2, 35, -3), Vector3(-9, 22, -2)]:
		m.clump(p, 1.2, 1.0, [Color("#ffffff")], p, 1.2, 1, 0.0, true)
	return m

# a pine: tiers of drooping, jagged boughs round a straight trunk
static func pine(seed_: int = 21, cols: Array = [], k: float = 1.25) -> ML:
	var m := ML.new(seed_)
	if cols.is_empty(): cols = [C("#22481f"), C("#2e5e2a"), C("#367034"), C("#3e7a3a"), C("#4a8a44")]
	var bark: Array = [C("#5a3d22"), C("#4a301a")]
	m.pole(m.curve(Vector3.ZERO, Vector3(0, 36 * k, 0), Vector3.ZERO, 6), [2.4 * k, 2.0 * k, 1.6 * k, 1.2 * k, 0.8 * k, 0.5 * k, 0.2 * k], 8, bark, 0.5, true, 0.4)
	var tiers := 6
	for i in tiers:
		var f := float(i) / (tiers - 1)
		var y0 := (8.0 + f * 24.0) * k
		var R := (12.5 - f * 9.0) * k
		var hh := (8.5 - f * 3.0) * k
		var n := 13 - i
		var top := Vector3(0, y0 + hh, 0)
		var rim: Array = []
		for j in n * 2:
			var a := TAU * j / (n * 2) + i * 0.37
			var out := R if j % 2 == 0 else R * 0.62
			var dy := -1.6 * k if j % 2 == 0 else 0.4 * k
			rim.append(Vector3(cos(a) * out, y0 + dy + m.rng.randf_range(-0.4, 0.4) * k, sin(a) * out))
		var mid := Vector3(0, y0 + hh * 0.15, 0)
		for j in rim.size():
			var a: Vector3 = rim[j]; var b: Vector3 = rim[(j + 1) % rim.size()]
			# upper face of the bough: from the rim up to the tier's tip; a ridge in the middle of each bough
			var ridge := (a + b) * 0.5 * 0.55 + Vector3(0, hh * 0.45, 0)
			var lit := 0.62 + 0.38 * f
			var c1: Color = cols[clampi(int(f * 2.0 + m.rng.randf_range(0, 3)), 0, cols.size() - 1)]
			m.tri(a, ridge, b, m.ao(m.jit(c1, 0.03), lit * 0.92))
			m.tri(a, top, ridge, m.ao(m.jit(c1, 0.03), lit))
			m.tri(ridge, top, b, m.ao(m.jit(c1, 0.03), lit * 1.05))
			# underside: dark
			m.tri(a, b, mid, m.ao(cols[0], 0.45))
	return m

static func palm() -> ML:
	var m := ML.new(31)
	var bark: Array = [C("#7a5a34"), C("#5e4426")]
	var top := Vector3(7, 40, 2)
	var pts := m.curve(Vector3.ZERO, top, Vector3(-3, 0, 0), 12)
	m.pole(pts, [2.2, 2.0, 1.9, 1.8, 1.75, 1.7, 1.65, 1.6, 1.55, 1.5, 1.45, 1.4, 1.35], 8, bark, 0.6, true, 0.3)
	var leaf: Array = [C("#2a6a1e"), C("#368228"), C("#44962e"), C("#55a83a")]
	for i in 12:
		var a := TAU * i / 12 + m.rng.randf_range(-0.2, 0.2)
		var d := Vector3(cos(a), 0, sin(a))
		var side := d.cross(Vector3.UP).normalized()
		var L := m.rng.randf_range(15, 19); var lift := m.rng.randf_range(2.0, 5.0)
		var spine: Array = []
		for s in 9:
			var t := s / 8.0
			spine.append(top + d * L * t + Vector3(0, lift * sin(t * PI * 0.6) - 9.0 * t * t, 0))
		for s in 8:
			var p0: Vector3 = spine[s]; var p1: Vector3 = spine[s + 1]
			var w := 3.2 * sin(PI * (s + 0.5) / 8.0) + 0.4
			var c: Color = m.jit(leaf[(s + i) % leaf.size()], 0.03)
			for sg: float in [-1.0, 1.0]:
				var tip: Vector3 = (p0 + p1) * 0.5 + side * w * sg + Vector3(0, -1.2, 0) + d * 0.8
				m.tri(p0, p1, tip, c if sg > 0 else m.ao(c, 0.85))
				m.tri(p0, tip, p1, m.ao(c, 0.6))
	for i in 4:
		var a := TAU * i / 4 + 0.5
		var p := top + Vector3(cos(a) * 1.6, -1.6, sin(a) * 1.6)
		m.clump(p, 1.2, 1.0, [C("#4a3018"), C("#5e3e20")], p, 1.2, 1, 0.1)
	return m

# glowing streams down a trunk and lights in the crown (magic, glowing blue)
static func streams(m: ML, col: Color, motes: Array, mote: Color, h: float = 12.0) -> void:
	for t in [[-1.4, 2.9], [1.8, 2.6], [-3.2, 1.2]]:
		var x: float = t[0]; var z: float = t[1]
		m.box(Vector3(x - 0.25, 1.0, z - 0.18), Vector3(x + 0.25, h, z + 0.18), col, true)
	for p in motes:
		m.clump(p, 1.3, 1.0, [mote], p, 1.3, 1, 0.0, true)

static func yew() -> ML:
	return broad(15, [C("#0c2614"), C("#10301a"), C("#183e22"), C("#204c2a"), C("#2a5c32")], [C("#3a2414"), C("#2e1c10"), C("#44301c")], 1.2, 1.0, 1.55, 0.85)

static func silver() -> ML:
	var m := broad(16, [C("#a8b4c8"), C("#b8c4d8"), C("#d4dcea"), C("#e8eef8"), C("#ffffff")], [C("#e8e4dc"), C("#d4cec4"), C("#f2eee6")], 1.2)
	for p in [Vector3(-7, 28, 7), Vector3(8, 24, -5), Vector3(3, 36, -3), Vector3(-9, 19, -4), Vector3(6, 31, 6)]:
		m.clump(p, 1.2, 1.0, [C("#fffbe0")], p, 1.2, 1, 0.0, true)
	return m

static func glowb() -> ML:
	var m := broad(17, [C("#124e9a"), C("#1a6ac8"), C("#2a8ae8"), C("#4ab0ff"), C("#8ad8ff")], [C("#1a2a3a"), C("#22364a"), C("#141e2a")], 1.15, 1.1)
	streams(m, C("#a8e8ff"), [Vector3(-6, 31, 7), Vector3(7, 24, -4), Vector3(2, 36, -2)], C("#e0f8ff"))
	return m

static func elder() -> ML:
	return broad(18, [C("#20142c"), C("#2a1a3a"), C("#3a2450"), C("#4a2e66"), C("#5e3c80")], [C("#2a2030"), C("#221a28"), C("#342838")], 1.3, 1.6)

static func eyew() -> ML:
	return broad(19, [C("#3a6a2a"), C("#4a8a34"), C("#5a9a3a"), C("#7aa63e"), C("#a8b048"), C("#c8b850")], [C("#8a6a3a"), C("#7a5c30"), C("#9a7844")], 1.25, 1.3)

# the dark oak: a black-green crown on a huge trunk with roots that grip the ground
static func doak() -> ML:
	var m := broad(20, [C("#0b160e"), C("#0f1c12"), C("#152418"), C("#1b2e1e"), C("#223826")], [C("#2a1e14"), C("#22180f"), C("#33251a")], 1.35, 2.0)
	var bark: Array = [C("#2a1e14"), C("#22180f")]
	for i in 6:
		var a := TAU * i / 6 + 0.4
		var s := Vector3(cos(a) * 2.5, 3.0, sin(a) * 2.5)
		var e := Vector3(cos(a) * 10, -0.6, sin(a) * 10)
		m.pole(m.curve(s, e, Vector3(0, 2.0, 0), 5), [2.0, 1.6, 1.2, 0.9, 0.6, 0.25], 6, bark, 0.7)
	return m

static func spine() -> ML:
	var pale: Array = []
	for h in ["#22481f", "#2e5e2a", "#367034", "#3e7a3a", "#4a8a44"]:
		pale.append(C(h).lerp(C("#f0f4f8"), 0.38))
	return pine(22, pale)

# an acacia: a leaning trunk that forks into a flat, wide umbrella of leaves
static func acacia() -> ML:
	var m := ML.new(24)
	var bark: Array = [C("#6a4a2a"), C("#5a3e22"), C("#765432")]
	var fork := Vector3(3, 24, 0)
	m.pole(m.curve(Vector3.ZERO, fork, Vector3(-1.5, 0, 0), 6), [2.6, 1.9, 1.7, 1.55, 1.45, 1.35, 1.25], 8, bark, 0.6, false, 0.3)
	var cr := Vector3(4, 38, 0); var R := 19.0
	var leaves: Array = [C("#4a6a1e"), C("#5a7a24"), C("#6a8a2c"), C("#7a9a34"), C("#8aa83c")]
	for i in 4:
		var a := TAU * i / 4 + 0.5
		var e := cr + Vector3(cos(a) * R * 0.55, -2.5, sin(a) * R * 0.55)
		m.pole(m.curve(fork, e, Vector3(0, 2, 0), 5), [1.2, 1.0, 0.8, 0.6, 0.45, 0.3], 6, bark, 0.8)
	for i in 30:
		var rr := sqrt((i + 0.5) / 30.0); var a := i * 2.39996
		var p := cr + Vector3(cos(a) * rr * R, m.rng.randf_range(-1.0, 1.5) - rr * 1.5, sin(a) * rr * R)
		m.clump(p, m.rng.randf_range(4.5, 6.5), 0.32, leaves, cr, R, 1, 0.35)
	return m

# a saguaro: a ribbed column and two arms that bend up, with a few flowers on top
static func rib(m: ML, a: Vector3, b: Vector3, bend: Vector3, r: float, cols: Array) -> void:
	var pts := m.curve(a, b, bend, 8); var n := 16
	var rings: Array = []
	for i in pts.size():
		var p: Vector3 = pts[i]
		var t: Vector3 = ((pts[min(i + 1, pts.size() - 1)] as Vector3) - (pts[max(i - 1, 0)] as Vector3)).normalized()
		var u := Vector3.RIGHT if absf(t.dot(Vector3.RIGHT)) < 0.9 else Vector3.FORWARD
		var a1 := t.cross(u).normalized(); var a2 := t.cross(a1).normalized()
		var f := float(i) / (pts.size() - 1); var rr := r * (1.0 if f < 0.8 else sqrt(maxf(0.05, 1.0 - (f - 0.8) / 0.2)))
		var ring: Array = []
		for k in n:
			var an := TAU * k / n
			ring.append(p + (a1 * cos(an) + a2 * sin(an)) * rr * (1.0 if k % 2 == 0 else 0.84))
		rings.append(ring)
	for i in pts.size() - 1:
		for k in n:
			var c: Color = cols[0] if k % 2 == 0 else cols[1]
			m.quad(rings[i][k], rings[i][(k + 1) % n], rings[i + 1][(k + 1) % n], rings[i + 1][k], m.ao(m.jit(c, 0.02), lerpf(0.75, 1.0, float(i) / pts.size())))
	var top: Array = rings[rings.size() - 1]; var e: Vector3 = pts[pts.size() - 1]
	for k in n: m.tri(top[k], top[(k + 1) % n], e + Vector3(0, 0.2, 0), cols[1])

static func cactus() -> ML:
	var m := ML.new(25)
	var cols: Array = [C("#56963e"), C("#3e7a30")]
	rib(m, Vector3.ZERO, Vector3(0, 26, 0), Vector3(0.4, 0, 0), 2.7, cols)
	rib(m, Vector3(1.5, 9, 0), Vector3(6.5, 19, 0.3), Vector3(2.5, -3.5, 0), 1.35, cols)
	rib(m, Vector3(-1.5, 13, 0), Vector3(-5.5, 21, -0.2), Vector3(-2, -3, 0), 1.2, cols)
	for p in [Vector3(0.8, 26.3, 0.6), Vector3(-0.7, 26.2, -0.5), Vector3(6.6, 19.3, 0.4)]:
		m.clump(p, 0.7, 0.8, [C("#f070a0"), C("#ff90b8")], p, 0.7, 0, 0.1)
	return m

# the Forgotten Realm's dead tree: grey, bare, twisted branches with twigs
static func rdead() -> ML:
	var m := ML.new(26)
	var bark: Array = [C("#5a5450"), C("#4e4946"), C("#64605c")]
	var twig: Array = [C("#46413e"), C("#3e3a37")]
	m.pole(m.curve(Vector3.ZERO, Vector3(0.5, 31, 0.3), Vector3(1.2, 0, -0.5), 7), [3.6, 2.6, 2.2, 1.9, 1.6, 1.3, 0.9, 0.4], 8, bark, 0.6, true, 0.6)
	for b in [[16, 0.4, 15], [20, 2.5, 14], [13, 4.2, 12], [26, 1.5, 13], [27, 3.9, 12], [29, 5.4, 11]]:
		var y: float = b[0]; var a: float = b[1]; var L: float = b[2]
		var s := Vector3(0.3, y, 0.1)
		var e := s + Vector3(cos(a) * L * 0.8, L * 0.6, sin(a) * L * 0.8)
		var pts := m.curve(s, e, Vector3(0, -1.5, 0) + Vector3(-sin(a), 0, cos(a)) * 1.5, 5)
		m.pole(pts, [1.3, 1.05, 0.85, 0.6, 0.4, 0.15], 6, twig, 0.85)
		for j in 3:
			var p0: Vector3 = pts[2 + j]
			var d := Vector3(cos(a + m.rng.randf_range(-1, 1)), m.rng.randf_range(0.3, 0.9), sin(a + m.rng.randf_range(-1, 1))).normalized()
			m.pole(m.curve(p0, p0 + d * m.rng.randf_range(3, 5.5), Vector3(0, 0.4, 0), 3), [0.4, 0.3, 0.18, 0.05], 5, twig, 0.9)
	return m
