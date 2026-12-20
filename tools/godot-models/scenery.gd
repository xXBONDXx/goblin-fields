# Town and camp scenery (list 3): T3M in src/3d/town.js. Same footprint and height as the old models, more detail.
class_name Scenery
extends RefCounted

static func C(h: String) -> Color: return Color(h)

# a box whose sides are cut into a grid of blocks or planks, each its own shade (stone walls, plank boxes)
static func grid(m: ML, a: Vector3, b: Vector3, cols: Array, cw: float, ch: float, offset: bool = true) -> void:
	var p := [Vector3(a.x, a.y, a.z), Vector3(b.x, a.y, a.z), Vector3(b.x, a.y, b.z), Vector3(a.x, a.y, b.z)]
	var sides := [[p[0], p[1]], [p[1], p[2]], [p[2], p[3]], [p[3], p[0]]]
	var H := b.y - a.y
	var rows := maxi(1, int(round(H / ch)))
	for sd in sides:
		var s0: Vector3 = sd[0]; var s1: Vector3 = sd[1]; var W := (s1 - s0).length()
		var n := maxi(1, int(round(W / cw)))
		for r in rows:
			var y0 := a.y + H * r / rows; var y1 := a.y + H * (r + 1) / rows
			var sh := 0.5 if (offset and r % 2 == 1) else 0.0
			var cuts: Array = [0.0]
			for k in n: cuts.append(clampf((k + 1 - sh) / n, 0, 1))
			if sh > 0: cuts.append(1.0)
			for k in cuts.size() - 1:
				var t0: float = cuts[k]; var t1: float = cuts[k + 1]
				if t1 - t0 < 1e-4: continue
				var q0 := s0.lerp(s1, t0); var q1 := s0.lerp(s1, t1)
				var c: Color = m.jit(cols[m.rng.randi() % cols.size()], 0.03)
				m.quad(Vector3(q0.x, y0, q0.z), Vector3(q0.x, y1, q0.z), Vector3(q1.x, y1, q1.z), Vector3(q1.x, y0, q1.z), c.darkened(0.1 * (1.0 - float(r) / rows)))
	m.quad(Vector3(a.x, b.y, a.z), Vector3(a.x, b.y, b.z), Vector3(b.x, b.y, b.z), Vector3(b.x, b.y, a.z), m.jit(cols[0], 0.02).lightened(0.05))

static func wcol(m: ML) -> Array:
	return [C("#8a6038"), C("#7a5430"), C("#946a40"), C("#7e5834")]

# a straight cylinder, optionally bulging (barrels): rings y with radii
static func cyl(m: ML, x: float, z: float, ys: Array, rs: Array, n: int, cols: Array, cap: bool = true) -> void:
	var pts: Array = []
	for y in ys: pts.append(Vector3(x, y, z))
	m.pole(pts, rs, n, cols, 0.75, cap)

static func tower() -> ML:
	var m := ML.new(101)
	var st: Array = [C("#5c5c66"), C("#646470"), C("#56565f"), C("#6a6a74")]
	grid(m, Vector3(-13, 0, -13), Vector3(13, 52, 13), st, 6.5, 4.0)
	grid(m, Vector3(-14, 52, -14), Vector3(14, 56, 14), [C("#4a4a54"), C("#52525c")], 7.0, 4.0, false)
	for x in [-14.0, 8.0]:
		for z in [-14.0, 8.0]:
			grid(m, Vector3(x, 56, z), Vector3(x + 6, 62, z + 6), [C("#6e6e78"), C("#66666f")], 3.0, 3.0)
	# arrow slits and a door
	for y in [20.0, 36.0]:
		m.box(Vector3(-1, y, 13), Vector3(1, y + 7, 13.3), C("#1e1e24"))
	m.box(Vector3(-4.5, 0, 13), Vector3(4.5, 12, 13.4), C("#4a3018")); m.box(Vector3(-5.2, 12, 13), Vector3(5.2, 13.2, 13.5), C("#3a3a44"))
	return m

static func barrel() -> ML:
	var m := ML.new(102)
	cyl(m, 0, 0, [0, 3.5, 7, 10.5, 14], [6.0, 6.5, 6.7, 6.5, 6.0], 14, [C("#7a4e2a"), C("#86582f"), C("#6e4626")], false)
	for y in [2.0, 11.0]:
		cyl(m, 0, 0, [y, y + 1.4], [6.55 if y < 5 else 6.55, 6.55], 14, [C("#3a3a3a"), C("#46464a")], false)
	for k in 4:
		m.box(Vector3(-5.6 + k * 2.8, 13.9, -5.2 + absf(k - 1.5) * 0.5), Vector3(-3 + k * 2.8, 14.2, 5.2 - absf(k - 1.5) * 0.5), m.jit(C("#8a5c34"), 0.04))
	return m

static func crate1(m: ML, x0: float, y0: float, z0: float, s: float, col: Color) -> void:
	var a := Vector3(x0 - 7 * s, y0, z0 - 7 * s); var b := Vector3(x0 + 7 * s, y0 + 13 * s, z0 + 7 * s)
	grid(m, a, b, [col, col.darkened(0.08), col.lightened(0.05)], 14.0 * s, 3.25 * s, false)
	var e := C("#6e5028")
	for c in [[a.x, a.z], [b.x - 1.2 * s, a.z], [a.x, b.z - 1.2 * s], [b.x - 1.2 * s, b.z - 1.2 * s]]:
		m.box(Vector3(c[0] - 0.2, a.y, c[1] - 0.2), Vector3(c[0] + 1.4 * s, b.y + 0.1, c[1] + 1.4 * s), e)
	m.box(Vector3(a.x - 0.3, a.y + 6 * s, a.z - 0.3), Vector3(b.x + 0.3, a.y + 7 * s, b.z + 0.3), e)

static func crate() -> ML:
	var m := ML.new(103); crate1(m, 0, 0, 0, 1.0, C("#a07840")); return m

static func crates() -> ML:
	var m := ML.new(104); crate1(m, 0, 0, 0, 1.0, C("#a07840")); crate1(m, 0.5, 13, 1.5, 0.86, C("#b08850")); return m

static func sack1(m: ML, at: Vector3, col: Color) -> void:
	m.clump(at + Vector3(0, 5, 0), 6.0, 0.88, [col.darkened(0.12), col, col.lightened(0.06)], at + Vector3(0, 5, 0), 6.0, 2, 0.12)
	cyl(m, at.x, at.z, [at.y + 9.2, at.y + 10.4, at.y + 12.6], [2.4, 1.5, 2.1], 8, [col.darkened(0.15)])
	cyl(m, at.x, at.z, [at.y + 10.0, at.y + 10.9], [1.7, 1.7], 8, [C("#6a4a2a")], false)

static func sack() -> ML:
	var m := ML.new(105); sack1(m, Vector3.ZERO, C("#c8b080")); return m

static func bench() -> ML:
	var m := ML.new(106)
	for k in 3:
		m.box(Vector3(-18, 6, -4 + k * 2.7), Vector3(18, 7.6, -1.5 + k * 2.7), m.jit(C("#8a6038"), 0.04))
	for x in [-15.5, 13.0]:
		m.box(Vector3(x, 0, -3), Vector3(x + 2.5, 6, -1), C("#5e3e22")); m.box(Vector3(x, 0, 1.5), Vector3(x + 2.5, 6, 3.5), C("#5e3e22"))
		m.box(Vector3(x, 1.5, -1), Vector3(x + 2.5, 2.8, 1.5), C("#5e3e22"))
		m.box(Vector3(x, 7.6, -4.5), Vector3(x + 2.5, 16.5, -3), C("#5e3e22"))
	for k in 2:
		m.box(Vector3(-18, 10 + k * 3.6, -4.6), Vector3(18, 12.4 + k * 3.6, -3.4), m.jit(C("#7a5030"), 0.04))
	return m

static func lamp() -> ML:
	var m := ML.new(107)
	var iron: Array = [C("#2a2a30"), C("#34343a")]
	cyl(m, 0, 0, [0, 2, 4], [4.6, 4.2, 2.6], 8, [C("#3a3a40"), C("#44444a")])
	cyl(m, 0, 0, [4, 18, 32], [1.6, 1.4, 1.3], 8, iron)
	for y in [10.0, 22.0]: cyl(m, 0, 0, [y, y + 1], [2.0, 2.0], 8, iron, false)
	m.box(Vector3(-5, 32, -5), Vector3(5, 34, 5), C("#2a2a30"))
	m.box(Vector3(-3.6, 34, -3.6), Vector3(3.6, 43, 3.6), C("#f0c860"), true)
	m.clump(Vector3(0, 38, 0), 1.6, 1.3, [C("#fff4c0")], Vector3(0, 38, 0), 1.6, 1, 0.0, true)
	for x in [-4.0, 3.2]:
		for z in [-4.0, 3.2]:
			m.box(Vector3(x, 34, z), Vector3(x + 0.8, 43, z + 0.8), C("#26262c"))
	m.box(Vector3(-6, 43, -6), Vector3(6, 45, 6), C("#3a3a40"))
	m.pole([Vector3(0, 45, 0), Vector3(0, 48, 0), Vector3(0, 50, 0)], [4.4, 1.6, 0.8], 4, [C("#3a3a40")], 0.9, true)
	m.pole(m.curve(Vector3(0, 50, 0), Vector3(0, 52, 2), Vector3(0, 1, 0), 3), [0.4, 0.4, 0.4, 0.4], 5, [C("#3a3a40")], 1.0)
	return m

static func bush() -> ML:
	var m := ML.new(108)
	var cols: Array = [C("#2e6020"), C("#376a28"), C("#3f7a2e"), C("#4a8a34"), C("#56963c")]
	var c := Vector3(0, 6, 0)
	for p in [[Vector3(0, 6, 0), 9.0], [Vector3(-6, 5, 3), 6.0], [Vector3(6, 5, -2), 6.5], [Vector3(2, 9, 4), 4.5], [Vector3(-3, 10, -3), 4.4], [Vector3(8, 4, 4), 3.6]]:
		m.clump(p[0], p[1], 0.78, cols, c, 11.0, 1, 0.4)
	return m

static func stump() -> ML:
	var m := ML.new(109)
	var bark: Array = [C("#5a3d22"), C("#4e341c"), C("#64462a")]
	m.pole([Vector3(0, 0, 0), Vector3(0, 2, 0), Vector3(0, 4, 0)], [3.8, 3.4, 3.2], 10, bark, 0.6, false, 0.5)
	for i in 3:
		var a := TAU * i / 3 + 0.4
		m.pole(m.curve(Vector3(cos(a) * 2.4, 1.2, sin(a) * 2.4), Vector3(cos(a) * 5.4, -0.2, sin(a) * 5.4), Vector3(0, 0.6, 0), 3), [1.0, 0.8, 0.5, 0.2], 5, bark, 0.7)
	for ring in 3:
		var r0 := 3.2 * (ring + 1) / 3.0; var r1 := 3.2 * ring / 3.0
		var col := C("#c8a070") if ring % 2 == 0 else C("#b48a5a")
		for k in 10:
			var a0 := TAU * k / 10; var a1 := TAU * (k + 1) / 10
			if ring == 0: m.tri(Vector3(0, 4, 0), Vector3(cos(a1) * r0, 4, sin(a1) * r0), Vector3(cos(a0) * r0, 4, sin(a0) * r0), col)
			else: m.quad(Vector3(cos(a0) * r1, 4, sin(a0) * r1), Vector3(cos(a1) * r1, 4, sin(a1) * r1), Vector3(cos(a1) * r0, 4, sin(a1) * r0), Vector3(cos(a0) * r0, 4, sin(a0) * r0), col)
	return m

# a signpost: a post and a board of three planks, with a dark trim along the top (the game writes on the board)
static func sign1(m: ML, h: float, w: float, by0: float, by1: float) -> void:
	m.box(Vector3(-1.5, 0, -4), Vector3(1.5, h, -1), C("#5e3e22"))
	m.pole([Vector3(0, h, -2.5), Vector3(0, h + 1.2, -2.5)], [1.5, 0.3], 4, [C("#4e341c")], 1.0)
	for k in 3:
		var y0 := by0 + (by1 - by0) * k / 3.0; var y1 := by0 + (by1 - by0) * (k + 1) / 3.0 - 0.25
		m.box(Vector3(-w, y0, -1), Vector3(w, y1, 1), m.jit(C("#7a5634"), 0.035))
	m.box(Vector3(-w - 1, by1, -1.3), Vector3(w + 1, by1 + 1.5, 1.3), C("#3a2414"))
	for x in [-w + 2, w - 2]:
		m.box(Vector3(x - 0.5, by0 + 1, 1), Vector3(x + 0.5, by0 + 2, 1.3), C("#2a2a2e")); m.box(Vector3(x - 0.5, by1 - 2, 1), Vector3(x + 0.5, by1 - 1, 1.3), C("#2a2a2e"))

static func sign() -> ML:
	var m := ML.new(110); sign1(m, 24, 22, 15, 26); return m

static func sign3() -> ML:
	var m := ML.new(111); sign1(m, 30, 24, 6, 32); return m

static func anvil() -> ML:
	var m := ML.new(112)
	grid(m, Vector3(-24, 0, -10), Vector3(24, 11, 10), [C("#8a8478"), C("#7e786c"), C("#948e82")], 8.0, 5.5)
	m.box(Vector3(-10, 11, -4), Vector3(10, 14, 4), C("#26262c")); m.box(Vector3(-7, 14, -3), Vector3(7, 17, 3), C("#2e2e34"))
	m.box(Vector3(-26, 17, -5.5), Vector3(20, 22.6, 5.5), C("#3a3a42")); m.box(Vector3(-26, 22.6, -5.5), Vector3(20, 23.4, 5.5), C("#6a6a74"))
	m.pole(m.curve(Vector3(20, 20, 0), Vector3(34, 21.5, 0), Vector3(0, 0.8, 0), 4), [3.0, 2.4, 1.7, 0.9, 0.1], 6, [C("#3a3a42"), C("#44444c")], 0.9)
	m.box(Vector3(-23, 22.6, -1.2), Vector3(-20, 23.6, 1.2), C("#1a1a1e"))
	return m

static func amph() -> ML:
	var m := ML.new(113)
	var c: Array = [C("#a85a32"), C("#b4663a"), C("#9a522e")]
	m.pole([Vector3(0, 0, 0), Vector3(0, 3, 0), Vector3(0, 8, 0), Vector3(0, 13, 0), Vector3(0, 18, 0), Vector3(0, 22, 0), Vector3(0, 25, 0), Vector3(0, 27, 0), Vector3(0, 28.4, 0)], [2.6, 5.6, 8.6, 9.0, 7.2, 3.4, 3.0, 3.6, 4.4], 12, c, 0.7, true)
	for s in [-1.0, 1.0]:
		m.pole(m.curve(Vector3(s * 3.2, 25, 0), Vector3(s * 6.4, 18.5, 0), Vector3(s * 3, 2, 0), 5), [0.7, 0.7, 0.7, 0.7, 0.7, 0.7], 5, [C("#8a4a2a")], 1.0)
	cyl(m, 0, 0, [12.5, 14.5], [9.15, 9.05], 12, [C("#6a3418")], false)
	return m

static func cyp() -> ML:
	var m := ML.new(114)
	var bark: Array = [C("#4a3018"), C("#3e2814")]
	m.pole(m.curve(Vector3.ZERO, Vector3(0, 14, 0), Vector3.ZERO, 3), [2.4, 2.0, 1.6, 1.2], 7, bark, 0.5)
	var cols: Array = [C("#14301a"), C("#1e3a22"), C("#24462a"), C("#2a4e2c"), C("#33583a")]
	var cr := Vector3(0, 28, 0)
	for i in 16:
		var t := i / 15.0
		var y := 6.0 + t * 42.0; var r := 8.5 * sin(PI * (0.12 + 0.88 * t)) * (1.0 - t * 0.4) + 1.0
		var a := i * 2.4
		m.clump(Vector3(cos(a) * r * 0.3, y, sin(a) * r * 0.3), r * 0.85, 1.4, cols, cr, 24.0, 1, 0.35)
	return m

static func tent() -> ML:
	var m := ML.new(115)
	var cv: Array = [C("#8e7c48"), C("#9a8852"), C("#84723f")]
	# two sloping canvas sides, cut into panels, and the back wall; the front is open with flaps pulled back
	var L := 30.0; var R := 34.0; var W := 24.0; var H := 30.0
	for s in [-1.0, 1.0]:
		for k in 6:
			var z0 := -L + (L + R) * k / 6.0; var z1 := -L + (L + R) * (k + 1) / 6.0
			var c: Color = m.jit(cv[k % 3], 0.02).darkened(0.12 if s > 0 else 0.0)
			var a := Vector3(s * W, 0, z0); var b := Vector3(s * W, 0, z1); var t0 := Vector3(0, H, z0); var t1 := Vector3(0, H, z1)
			if s > 0: m.quad(a, t0, t1, b, c)
			else: m.quad(a, b, t1, t0, c)
	m.tri(Vector3(-W, 0, -L), Vector3(W, 0, -L), Vector3(0, H, -L), cv[2])
	m.tri(Vector3(-W, 0, R), Vector3(0, H, R), Vector3(-W * 0.5, H * 0.5, R + 5), cv[0].darkened(0.1))
	m.tri(Vector3(W, 0, R), Vector3(W * 0.5, H * 0.5, R + 5), Vector3(0, H, R), cv[1].darkened(0.2))
	m.tri(Vector3(-W * 0.62, H * 0.38, R - 0.3), Vector3(W * 0.62, H * 0.38, R - 0.3), Vector3(0, H, R - 0.3), C("#2a1e10"))
	m.quad(Vector3(-W * 0.62, 0, R - 0.3), Vector3(W * 0.62, 0, R - 0.3), Vector3(W * 0.62, H * 0.38, R - 0.3), Vector3(-W * 0.62, H * 0.38, R - 0.3), C("#2a1e10"))
	m.box(Vector3(-1, H, -1), Vector3(1, H + 12, 1), C("#5e3e22"))
	m.tri(Vector3(1, H + 12, 0), Vector3(1, H + 8, 0), Vector3(7, H + 10, 0.2), C("#b83a2a")); m.tri(Vector3(1, H + 12, 0), Vector3(7, H + 10, 0.2), Vector3(1, H + 8, 0), C("#9a2e22"))
	for z in [-L + 4, R - 4]:
		for s in [-1.0, 1.0]:
			m.pole([Vector3(0, H * 0.98, z), Vector3(s * (W + 9), 0, z)], [0.25, 0.25], 4, [C("#c8b890")], 1.0)
			m.box(Vector3(s * (W + 9) - 0.5, 0, z - 0.5), Vector3(s * (W + 9) + 0.5, 2.5, z + 0.5), C("#6a4a2a"))
	crate1(m, -44, 0, 10, 0.85, C("#a87a48"))
	m.clump(Vector3(43, 3, 1), 5.6, 0.7, [C("#7a7a80"), C("#8a8a90"), C("#9a9aa0")], Vector3(43, 3, 1), 5.6, 1, 0.3)
	return m

static func block() -> ML:
	var m := ML.new(116)
	var bark: Array = [C("#6a4424"), C("#5a3a1e"), C("#744c2a")]
	m.pole([Vector3(0, 0, 0), Vector3(0, 6, 0), Vector3(0, 12, 0)], [11.3, 10.8, 11.0], 14, bark, 0.65, false, 0.15)
	for ring in 4:
		var r0 := 11.0 * (ring + 1) / 4.0; var r1 := 11.0 * ring / 4.0
		var col := C("#c89a60") if ring % 2 == 0 else C("#b48a54")
		for k in 14:
			var a0 := TAU * k / 14; var a1 := TAU * (k + 1) / 14
			if ring == 0: m.tri(Vector3(0, 12, 0), Vector3(cos(a1) * r0, 12, sin(a1) * r0), Vector3(cos(a0) * r0, 12, sin(a0) * r0), col)
			else: m.quad(Vector3(cos(a0) * r1, 12, sin(a0) * r1), Vector3(cos(a1) * r1, 12, sin(a1) * r1), Vector3(cos(a1) * r0, 12, sin(a1) * r0), Vector3(cos(a0) * r0, 12, sin(a0) * r0), col)
	# an axe stuck in the top
	m.pole([Vector3(1, 12.5, 0), Vector3(6.5, 23, 0)], [0.6, 0.5], 6, [C("#7a5230")], 1.0)
	m.tri(Vector3(-0.8, 11, -0.3), Vector3(3.2, 14.5, -0.3), Vector3(-2.5, 16, -0.3), C("#c8c8d0")); m.tri(Vector3(-0.8, 11, 0.3), Vector3(-2.5, 16, 0.3), Vector3(3.2, 14.5, 0.3), C("#a8a8b0"))
	m.box(Vector3(-1.5, 12.5, -0.4), Vector3(3.6, 15.0, 0.4), C("#8a8a92"))
	# chips
	for i in 6:
		var a := i * 1.1; var p := Vector3(cos(a) * 14, 0.3, sin(a) * 13)
		m.box(p, p + Vector3(1.6, 0.4, 0.8), C("#c89a60"))
	return m

static func log1(m: ML, at: Vector3, L: float, r: float) -> void:
	var pts: Array = []
	for i in 5: pts.append(at + Vector3(0, 0, -L / 2 + L * i / 4.0))
	m.pole(pts, [r, r * 1.03, r * 0.98, r * 1.02, r], 9, [C("#7a5634"), C("#6a4a2c"), C("#84603a")], 0.8, false)
	for e in [-1.0, 1.0]:
		var c := at + Vector3(0, 0, e * L / 2)
		for k in 9:
			var a0 := TAU * k / 9; var a1 := TAU * (k + 1) / 9
			var p0 := c + Vector3(cos(a0) * r, sin(a0) * r, 0); var p1 := c + Vector3(cos(a1) * r, sin(a1) * r, 0)
			var col := C("#e8d0a0") if k % 2 == 0 else C("#d8bc88")
			if e > 0: m.tri(c, p0, p1, col)
			else: m.tri(c, p1, p0, col)
		m.tri(c + Vector3(0.4, 0.4, e * 0.05), c + Vector3(r * 0.5, 0.2, e * 0.05), c + Vector3(0.2, r * 0.5, e * 0.05), C("#c8a070"))

static func logs() -> ML:
	var m := ML.new(117)
	for p in [[-16, 0], [0, 0], [16, 0], [-8, 9.5], [8, 9.5], [0, 18]]:
		if p[1] > 15: continue
		log1(m, Vector3(p[0] + m.rng.randf_range(-0.6, 0.6), p[1] + 5, m.rng.randf_range(-1.5, 1.5)), 28.0, 5.0)
	return m

static func rock() -> ML:
	var m := ML.new(118)
	m.clump(Vector3(0, 4, 0), 12.0, 0.6, [C("#55514d"), C("#5e5a56"), C("#68645f")], Vector3(0, 4, 0), 12.0, 2, 0.28)
	m.clump(Vector3(-4, 7, -3), 7.0, 0.6, [C("#6e6a64"), C("#7a7670"), C("#86827b")], Vector3(-4, 7, -3), 7.0, 1, 0.3)
	m.clump(Vector3(9, 1.2, 6), 3.0, 0.7, [C("#5e5a56"), C("#68645f")], Vector3(9, 1.2, 6), 3.0, 1, 0.3)
	m.clump(Vector3(-2, 10.2, 1), 3.0, 0.25, [C("#4e7a2e"), C("#5e8a36")], Vector3(-2, 10.2, 1), 3.0, 1, 0.3)
	return m

# a wooden bin full of lumps: coal (heap) or ore (ore). It stands 4 up, as the old one did
static func bin1(m: ML, c: Array) -> void:
	m.box(Vector3(-18, 4, -10), Vector3(18, 5, 10), C("#5a3a1e"))
	grid(m, Vector3(-18, 5, -10), Vector3(18, 13, -8), [C("#6a4424"), C("#5e3c20")], 36.0, 2.7, false)
	grid(m, Vector3(-18, 5, -8), Vector3(-16, 13, 10), [C("#6a4424"), C("#5e3c20")], 18.0, 2.7, false)
	grid(m, Vector3(16, 5, -8), Vector3(18, 13, 10), [C("#6a4424"), C("#5e3c20")], 18.0, 2.7, false)
	m.box(Vector3(-16, 5, 8), Vector3(16, 8, 10), C("#74502c"))
	for i in 34:
		var p := Vector3(m.rng.randf_range(-14, 14), 5.5 + m.rng.randf_range(0, 5) * (1.0 - absf(m.rng.randf_range(-1, 1)) * 0.3), m.rng.randf_range(-6.5, 7.5))
		m.clump(p, m.rng.randf_range(1.8, 3.0), 0.8, c, p, 3.0, 0, 0.25)

static func heap() -> ML:
	var m := ML.new(119); bin1(m, [C("#1e1e1e"), C("#262626"), C("#3a3a3a"), C("#303034")]); return m

static func ore() -> ML:
	var m := ML.new(120); bin1(m, [C("#a85a40"), C("#c87a58"), C("#8a4a34"), C("#b8b0a0")]); return m

static func csack() -> ML:
	var m := ML.new(121)
	sack1(m, Vector3(0, 4, 0), C("#6a5a46"))
	for p in [Vector3(0, 14.6, 0), Vector3(1.6, 14.4, 1), Vector3(-1.2, 14.5, -0.8)]:
		m.clump(p, 1.6, 0.8, [C("#1a1a1a"), C("#262626"), C("#333336")], p, 1.6, 0, 0.2)
	return m

static func trough() -> ML:
	var m := ML.new(122)
	var st: Array = [C("#6e6050"), C("#66584a"), C("#786a58")]
	m.box(Vector3(-27, 0, -13), Vector3(27, 3, 13), C("#5e5244"))
	grid(m, Vector3(-27, 3, -13), Vector3(27, 12, -9), st, 9.0, 4.5)
	grid(m, Vector3(-27, 3, 9), Vector3(27, 12, 13), st, 9.0, 4.5)
	grid(m, Vector3(-27, 3, -9), Vector3(-23, 12, 9), st, 9.0, 4.5)
	grid(m, Vector3(23, 3, -9), Vector3(27, 12, 9), st, 9.0, 4.5)
	for z in [[-14.0, -8.6], [8.6, 14.0]]: m.box(Vector3(-28, 12, z[0]), Vector3(28, 13.4, z[1]), C("#7e7060"))
	for x in [[-28.0, -22.6], [22.6, 28.0]]: m.box(Vector3(x[0], 12, -8.6), Vector3(x[1], 13.4, 8.6), C("#7e7060"))
	m.quad(Vector3(-23, 10.5, -9), Vector3(-23, 10.5, 9), Vector3(23, 10.5, 9), Vector3(23, 10.5, -9), C("#5a8ab0"))
	m.tri(Vector3(-10, 10.55, -3), Vector3(-4, 10.55, 2), Vector3(2, 10.55, -4), C("#8ab8d8"))
	m.tri(Vector3(8, 10.55, 3), Vector3(14, 10.55, 6), Vector3(16, 10.55, 0), C("#7aa8c8"))
	return m

static func brazier() -> ML:
	var m := ML.new(123)
	var iron: Array = [C("#2a2a30"), C("#34343a")]
	for k in 3:
		var a := TAU * k / 3
		m.pole(m.curve(Vector3(cos(a) * 1.2, 20, sin(a) * 1.2), Vector3(cos(a) * 6.5, 0, sin(a) * 6.5), Vector3(cos(a) * 1.5, 0, sin(a) * 1.5), 4), [1.0, 0.9, 0.8, 0.8, 1.0], 5, iron, 0.8)
	cyl(m, 0, 0, [20, 22], [2.2, 2.6], 8, iron, false)
	m.pole([Vector3(0, 21, 0), Vector3(0, 23, 0), Vector3(0, 26, 0), Vector3(0, 27.2, 0)], [2.6, 6.4, 8.2, 8.6], 12, [C("#3a3a44"), C("#44444e")], 0.7, false)
	cyl(m, 0, 0, [27, 28.2], [8.8, 8.8], 12, [C("#4a4a54")], false)
	for i in 9:
		var a := i * 2.4; var r := (i % 3) * 2.2
		var p := Vector3(cos(a) * r, 27.6, sin(a) * r)
		m.clump(p, 2.0, 0.8, [C("#ff7a20"), C("#ffb040"), C("#ff9030")], p, 2.0, 0, 0.2, true)
	for i in 5:
		var a := i * 1.3; var p := Vector3(cos(a) * 2.5, 29, sin(a) * 2.5)
		var h := 4.0 + (i % 3) * 2.0
		m.pole([p, p + Vector3(0, h * 0.5, 0), p + Vector3(0.4, h, 0)], [1.6, 1.1, 0.05], 5, [C("#ffd060"), C("#ffb040")], 1.0, false)
	return m

static func jars() -> ML:
	var m := ML.new(124)
	for j in [[-7.0, 0.0, 1.2, "#a85a32"], [5.0, -3.0, 1.0, "#c87a48"], [1.0, 6.0, 0.8, "#8a4a2a"], [11.0, 5.0, 0.6, "#d8b080"]]:
		var x: float = j[0]; var z: float = j[1]; var s: float = j[2]; var c := C(j[3])
		m.pole([Vector3(x, 0, z), Vector3(x, 3 * s, z), Vector3(x, 7 * s, z), Vector3(x, 11 * s, z), Vector3(x, 14 * s, z), Vector3(x, 15.5 * s, z), Vector3(x, 17 * s, z)], [2.6 * s, 4.8 * s, 6.0 * s, 4.8 * s, 2.4 * s, 2.4 * s, 2.9 * s], 10, [c, c.darkened(0.06), c.lightened(0.05)], 0.7, true)
		cyl(m, x, z, [7.5 * s, 8.5 * s], [6.05 * s, 6.0 * s], 10, [c.darkened(0.35)], false)
	return m

static func planter() -> ML:
	var m := ML.new(125)
	m.pole([Vector3(0, 0, 0), Vector3(0, 9, 0)], [5.0, 6.6], 12, [C("#a85a32"), C("#b4663a")], 0.75, false)
	cyl(m, 0, 0, [9, 10.4], [7.0, 7.0], 12, [C("#8a4a2a")], false)
	m.clump(Vector3(0, 10, 0), 6.2, 0.15, [C("#3a2818"), C("#4a3420")], Vector3(0, 10, 0), 6.2, 1, 0.1)
	var cols: Array = [C("#2e6020"), C("#3f7a2e"), C("#4a8a34"), C("#56963c")]
	for p in [[Vector3(0, 15, 0), 6.0], [Vector3(-3, 19, 2), 4.4], [Vector3(3, 18, -2), 4.2], [Vector3(0.5, 21, -1), 3.2]]:
		m.clump(p[0], p[1], 0.85, cols, Vector3(0, 16, 0), 8.0, 1, 0.35)
	for p in [Vector3(1, 23.6, 1.5), Vector3(-4.5, 17.5, 5), Vector3(5, 16.5, 3.5), Vector3(-2, 21, -3.5), Vector3(4, 20.5, 1)]:
		for k in 5:
			var a := TAU * k / 5; var d := Vector3(cos(a), 0.2, sin(a))
			m.tri(p, p + d * 1.4 + Vector3(-d.z, 0, d.x) * 0.6, p + d * 1.4 - Vector3(-d.z, 0, d.x) * 0.6, C("#e070a0") if int(p.x) % 2 == 0 else C("#f0d040"))
	return m

static func qbarrel() -> ML:
	var m := barrel()
	for k in 11:
		var a := k * 0.7; var r := (k % 3) * 1.6 + 1.0
		var b := Vector3(cos(a) * r, 12, sin(a) * r); var t := b + Vector3(cos(a) * 1.2 * (k % 2 * 2 - 1) * 0.5, 13, sin(a) * 0.6)
		m.pole([b, t], [0.4, 0.4], 4, [C("#c8a070")], 1.0, false)
		var fc := C("#f0ece0") if k % 3 else C("#c83a2a")
		var d := (t - b).normalized(); var s := d.cross(Vector3.UP).normalized()
		m.quad(t - d * 4 + s * 1.0, t - d * 0.5 + s * 1.0, t - d * 0.5 - s * 1.0, t - d * 4 - s * 1.0, fc)
		m.quad(t - d * 4 - s * 1.0, t - d * 0.5 - s * 1.0, t - d * 0.5 + s * 1.0, t - d * 4 + s * 1.0, fc.darkened(0.2))
	return m

static func wbask() -> ML:
	var m := ML.new(126)
	var n := 14
	for r in 5:
		var y0 := r * 1.6; var y1 := y0 + 1.6; var r0 := 6.0 + r * 0.32; var r1 := r0 + 0.32
		for k in n:
			var a0 := TAU * k / n; var a1 := TAU * (k + 1) / n
			var col := C("#a8844a") if (k + r) % 2 == 0 else C("#8a6a3a")
			m.quad(Vector3(cos(a0) * r0, y0, sin(a0) * r0), Vector3(cos(a0) * r1, y1, sin(a0) * r1), Vector3(cos(a1) * r1, y1, sin(a1) * r1), Vector3(cos(a1) * r0, y0, sin(a1) * r0), col)
	cyl(m, 0, 0, [7.8, 9.0], [7.7, 7.7], 14, [C("#7a5a30")], false)
	var w: Array = [C("#f2eee4"), C("#ffffff"), C("#ece6d8")]
	for p in [[Vector3(0, 8.6, 0), 6.6], [Vector3(-2, 10.8, 1.5), 3.6], [Vector3(3, 10.2, -1), 3.0], [Vector3(1, 11, 3), 2.6]]:
		m.clump(p[0], p[1], 0.55, w, Vector3(0, 9, 0), 7.0, 1, 0.3)
	return m
