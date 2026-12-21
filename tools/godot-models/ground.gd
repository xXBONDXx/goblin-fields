# The open world's ground (list 14): patches that repeat (what crosses one edge comes back in at the other), seen from above by
# src/world/ground-art.js, which lays them over the land's own colours. Greys: 0.75 = no change. Slots: 1 the ground, 2 darker or
# in between, 3 a lighter accent (the game gives each its grey, so a patch only brings the shapes and their light).
class_name Ground
extends RefCounted

const LIST := ["grass", "dry", "woods", "dirt", "cobble", "sand", "snow", "mud", "water", "crop", "lava", "rock", "crag", "pine", "peak", "round"]
const W := 224.0

static func v(x: float, y: float, z: float) -> Vector3: return Vector3(x, y, z)
static func g(k: float) -> Color: return Color(k, k, k)
static func rr(m: ML, a: float, b: float) -> float: return m.rng.randf_range(a, b)
static func h01(s: int) -> float: return fposmod(sin(s * 12.9898) * 43758.5453, 1.0)

# do f(offset) for every copy of a thing of radius r at p that shows in the patch
static func wr(p: Vector3, r: float, f: Callable) -> void:
	for ox: float in [0.0, -W, W]:
		for oz: float in [0.0, -W, W]:
			var q := p + v(ox, 0, oz)
			if q.x > -r and q.x < W + r and q.z > -r and q.z < W + r: f.call(q)

static func base(m: ML, n: int, amp: float, amt: float) -> void:
	m.slot = 1
	Arenas.net(m, W, n, 0.36, amp, func(s: int, _a: Vector3, _b: Vector3, _c: Vector3) -> Color: return g(0.75 * (1.0 - amt + h01(s) * amt * 2.0)))

# a bunch of blades, bent over one way
static func tuft(m: ML, p: Vector3, s: int, n: int, ln: float, wd: float, k0: float) -> void:
	for k in n:
		var a := h01(s) * TAU + (k - n * 0.5) * 0.62; var d := v(cos(a) * 0.8, 0, -absf(sin(a)) * 0.7 - 0.35).normalized(); var L := ln * (0.65 + h01(s * 5 + k) * 0.6)
		var q := d.cross(Vector3.UP) * wd
		Arenas.up(m, p + q, p - q, p + d * L + v(0, 1.4, 0), g(k0 + 0.12 * h01(s * 9 + k)))

static func grass() -> ML:
	var m := ML.new(1601); base(m, 9, 1.6, 0.035)
	for i in 210:
		m.slot = 1 + i % 3
		wr(v(rr(m, 0, W), 2.0, rr(m, 0, W)), 9, func(p: Vector3) -> void: tuft(m, p, i, 4, 5.4, 0.6, 0.69))
	m.slot = 0
	return m

static func dry() -> ML: # the steppe: thinner, longer, lying with the wind, earth between
	var m := ML.new(1602); base(m, 10, 1.8, 0.05)
	for i in 150:
		m.slot = 2 + i % 2; var a := 0.35 + rr(m, -0.35, 0.35); var L := rr(m, 6, 12)
		wr(v(rr(m, 0, W), 2.0, rr(m, 0, W)), 14, func(p: Vector3) -> void:
			for k in 3:
				var d := v(cos(a + (k - 1) * 0.3), 0, -sin(a + (k - 1) * 0.3)); var q := d.cross(Vector3.UP) * 0.5
				Arenas.up(m, p + q, p - q, p + d * L * (0.7 + 0.15 * k) + v(0, 1, 0), g(0.72 + 0.03 * k)))
	m.slot = 0
	return m

static func woods() -> ML: # the forest floor: fallen leaves, needles, twigs and moss
	var m := ML.new(1603); base(m, 11, 2.2, 0.05)
	for i in 190:
		m.slot = 1 + i % 3; var a := rr(m, 0, TAU); var s := rr(m, 1.5, 2.7)
		wr(v(rr(m, 0, W), 2.4, rr(m, 0, W)), 5, func(p: Vector3) -> void:
			var d := v(cos(a), 0, sin(a)) * s; var q := v(-sin(a), 0, cos(a)) * s * 0.5
			Arenas.up(m, p - d, p + q + v(0, 0.5, 0), p + d, g(0.78)); Arenas.up(m, p - d, p - q + v(0, 0.2, 0), p + d, g(0.7)))
	m.slot = 2
	for i in 26:
		var a := rr(m, 0, TAU); var L := rr(m, 5, 11)
		wr(v(rr(m, 0, W), 2.6, rr(m, 0, W)), 12, func(p: Vector3) -> void:
			var d := v(cos(a), 0, sin(a)); var q := v(-sin(a), 0, cos(a)) * 0.5
			Arenas.upq(m, p + q, p - q, p + d * L - q * 0.5, p + d * L + q * 0.5, g(0.62))
			Arenas.up(m, p + d * L * 0.5 + q, p + d * L * 0.5 - q, p + d * L * 0.75 + q * 7.0, g(0.62)))
	for i in 46:
		m.slot = 1 + i % 3
		wr(v(rr(m, 0, W), 2.2, rr(m, 0, W)), 9, func(p: Vector3) -> void: tuft(m, p, i + 400, 3, 4.6, 0.55, 0.68))
	m.slot = 0
	return m

static func peb(m: ML, p: Vector3, r: float, n: int, k: float, s: int) -> void: # a pebble: low, round, lit
	var q: Array = []
	for i in n: q.append(p + v(cos(i * TAU / n + s) * r * (0.8 + 0.35 * h01(s + i)), 0, sin(i * TAU / n + s) * r * 0.85 * (0.8 + 0.35 * h01(s * 3 + i))))
	for i in n: Arenas.up(m, q[i], q[(i + 1) % n], p + v(0, r * 0.62, 0), g(k))

static func dirt() -> ML:
	var m := ML.new(1604); base(m, 15, 1.5, 0.045)
	for i in 120:
		m.slot = 2 if i % 3 == 0 else (3 if i % 3 == 1 else 1); var r := rr(m, 0.6, 2.0)
		wr(v(rr(m, 0, W), 1.6, rr(m, 0, W)), 3, func(p: Vector3) -> void: peb(m, p, r, 5, 0.78, i))
	m.slot = 0
	return m

static func cobble() -> ML: # round-topped stones in rows, every one its own size and shade
	var m := ML.new(1605); var rows := 15; var z := 0.0; m.slot = 1
	for r in rows:
		var hh := W / rows; var x := rr(m, 0, W)
		for q: float in Arenas.cuts(m, W, 15, 25):
			var k := 0.75 * rr(m, 0.88, 1.12); var c := v(fmod(x + q * 0.5, W), 0, z + hh * 0.5 + rr(m, -0.5, 0.5)); var hx := q * 0.5 - 0.55; var hz := hh * 0.5 - 0.5; var s := m.rng.randi() % 9999
			wr(c, 12, func(p: Vector3) -> void:
				var o: Array = []; var inn: Array = []
				for i in 6:
					var a := i * TAU / 6 + TAU / 12; var ex := clampf(cos(a) * 1.22, -1, 1) * hx * (0.93 + 0.1 * h01(s + i)); var ez := clampf(sin(a) * 1.22, -1, 1) * hz * (0.93 + 0.1 * h01(s * 2 + i))
					o.append(p + v(ex, 0, ez)); inn.append(p + v(ex * 0.66, 1.5, ez * 0.62))
				for i in 6:
					Arenas.upq(m, o[i], o[(i + 1) % 6], inn[(i + 1) % 6], inn[i], g(k)); Arenas.up(m, inn[i], inn[(i + 1) % 6], p + v(0, 1.9, 0), g(k)))
			x += q
		z += hh
	m.slot = 0
	return m

# wind ripples: long bent ridges across the patch. hs = how high, n = how many, wv = how bent
static func ripples(m: ML, n: int, seg: int, hs: float, wv: float, k: float) -> void:
	var P := func(i: int, j: int) -> Vector3:
		var u := float(i) / seg * TAU; var r := posmod(j, n * 4); var row := r / 4
		var bend := sin(u + row * 0.9) * wv + sin(u * 2.0 + row * 2.1) * wv * 0.45 + sin(u * 3.0 + row * 0.4) * wv * 0.2
		var amp := hs * (0.45 + 0.55 * (0.5 + 0.5 * sin(u * 2.0 + row * 1.7)))
		return v(float(i) / seg * W, [0.0, 0.7, 1.0, 0.3][r % 4] * amp, (float(j) + [0.0, 0.5, 0.2, 0.1][r % 4]) / (n * 4) * W + bend)
	for j in range(-6, n * 4 + 6):
		for i in seg:
			Arenas.upq(m, P.call(i, j), P.call(i + 1, j), P.call(i + 1, j + 1), P.call(i, j + 1), g(k * (0.985 + 0.03 * h01(posmod(j, n * 4) * 91 + i))))

static func sand() -> ML:
	var m := ML.new(1606); m.slot = 1; ripples(m, 13, 16, 1.7, 5.0, 0.75)
	for i in 34:
		m.slot = 2 + i % 2; var r := rr(m, 0.5, 1.3)
		wr(v(rr(m, 0, W), 1.2, rr(m, 0, W)), 2, func(p: Vector3) -> void: peb(m, p, r, 5, 0.78, i))
	m.slot = 0
	return m

static func snow() -> ML: # soft low drifts, and glints
	var m := ML.new(1607); m.slot = 1; ripples(m, 5, 16, 3.0, 9.0, 0.75); m.slot = 3
	for i in 60:
		wr(v(rr(m, 0, W), 3.6, rr(m, 0, W)), 2, func(p: Vector3) -> void:
			var r := 0.5 + 0.5 * h01(i); Arenas.upq(m, p + v(-r, 0, 0), p + v(0, 0, r), p + v(r, 0, 0), p + v(0, 0, -r), g(0.88)))
	m.slot = 0
	return m

static func mud() -> ML: # lumps, with wet shining hollows
	var m := ML.new(1608); base(m, 12, 2.6, 0.05)
	for i in 26:
		var rx := rr(m, 5, 12); var rz := rx * rr(m, 0.45, 0.7); var s := i * 13
		wr(v(rr(m, 0, W), 2.7, rr(m, 0, W)), 14, func(p: Vector3) -> void:
			for q in 2:
				m.slot = 2 if q == 0 else 3; var kk := 1.0 if q == 0 else 0.4; var c := p + (Vector3.ZERO if q == 0 else v(-rx * 0.25, 0.1, -rz * 0.25))
				for k in 9:
					var a := k * TAU / 9; var b := (k + 1) * TAU / 9; var ra := kk * (0.82 + 0.3 * h01(s + k)); var rb := kk * (0.82 + 0.3 * h01(s + (k + 1) % 9))
					Arenas.up(m, c + v(cos(a) * rx * ra, 0, sin(a) * rz * ra), c + v(cos(b) * rx * rb, 0, sin(b) * rz * rb), c, g(0.72)))
	for i in 40:
		m.slot = 1 + i % 3
		wr(v(rr(m, 0, W), 2.8, rr(m, 0, W)), 9, func(p: Vector3) -> void: tuft(m, p, i + 900, 4, 5.0, 0.5, 0.68))
	m.slot = 0
	return m

static func water() -> ML: # small choppy waves, with a few crests
	var m := ML.new(1609); m.slot = 1; ripples(m, 9, 14, 2.6, 7.0, 0.75); m.slot = 3
	for i in 34:
		var L := rr(m, 6, 15); var bd := rr(m, 0.6, 2.0)
		wr(v(rr(m, 0, W), 3, rr(m, 0, W)), 16, func(p: Vector3) -> void:
			for k in 4:
				var a := (k - 2.0) / 2.0; var b := (k - 1.0) / 2.0; var A := p + v(a * L * 0.5, 0, a * a * bd); var B := p + v(b * L * 0.5, 0, b * b * bd)
				var ta := 0.75 * (1.0 - a * a); var tb := 0.75 * (1.0 - b * b)
				Arenas.upq(m, A + v(0, 0, -ta), B + v(0, 0, -tb), B + v(0, 0, tb), A + v(0, 0, ta), g(0.84)))
	m.slot = 0
	return m

static func crop() -> ML: # rows of a crop, thick heads in lines
	var m := ML.new(1610); base(m, 10, 0.8, 0.05); var n := 14
	for r in n:
		for i in 26:
			var c := v((i + rr(m, -0.3, 0.3)) * W / 26, 1, (r + 0.5) * W / n + rr(m, -1.0, 1.0)); m.slot = 1 + (i + r) % 3; var s := r * 100 + i
			wr(c, 8, func(p: Vector3) -> void: tuft(m, p, s, 4, 6.4, 0.8, 0.7))
	m.slot = 0
	return m

static func lava() -> ML: # broken plates of dark crust with fire between (slot 2: the crust, 3: its hot edges; what shows between is the lava)
	var m := ML.new(1611); var n := 7; var P: Array = []
	for i in n * n: P.append(v((i % n + rr(m, -0.34, 0.34)) * W / n, 0, (i / n + rr(m, -0.34, 0.34)) * W / n))
	var at := func(i: int, j: int) -> Vector3: return (P[posmod(j, n) * n + posmod(i, n)] as Vector3) + v(floorf(float(i) / n) * W, 0, floorf(float(j) / n) * W)
	for j in range(-1, n + 1):
		for i in range(-1, n + 1):
			var s := posmod(j, n) * n + posmod(i, n); var q: Array = [at.call(i, j), at.call(i + 1, j), at.call(i + 1, j + 1), at.call(i, j + 1)]
			if h01(s * 3) < 0.04: continue # open lava here and there
			var c: Vector3 = (q[0] + q[1] + q[2] + q[3]) * 0.25; var o: Array = []
			for k in 4: # corners cut off, sides a little ragged
				var a: Vector3 = q[k]; var b: Vector3 = q[(k + 1) % 4]
				for t: float in [0.17, 0.5, 0.83]: o.append(a.lerp(b, t).lerp(c, 0.05 + 0.09 * h01(s * 17 + k * 5 + int(t * 10))))
			for k in 12:
				var a: Vector3 = o[k]; var b: Vector3 = o[(k + 1) % 12]; var ia := a.lerp(c, 0.16) + v(0, 1.0, 0); var ib := b.lerp(c, 0.16) + v(0, 1.0, 0); var ja := a.lerp(c, 0.42) + v(0, 3.0, 0); var jb := b.lerp(c, 0.42) + v(0, 3.0, 0)
				m.slot = 3; Arenas.upq(m, a, b, ib, ia, g(0.75))
				m.slot = 2; Arenas.upq(m, ia, ib, jb, ja, g(0.72)); Arenas.up(m, ja, jb, c + v(0, 3.4, 0), g(0.74 + 0.08 * h01(s + k)))
	m.slot = 0
	return m

static func rock() -> ML: # bare rock: broken plates and loose stones
	var m := ML.new(1612); base(m, 9, 5.0, 0.05)
	for i in 70:
		m.slot = 1 + i % 3; var r := rr(m, 0.8, 3.4) if i % 5 else rr(m, 3.0, 5.0)
		wr(v(rr(m, 0, W), 4.5, rr(m, 0, W)), 6, func(p: Vector3) -> void: peb(m, p, r, 6, 0.75, i))
	m.slot = 0
	return m

# ---- standing on the mountains ---- (slot 1: the mountain's own rock)
static func crag() -> ML: # an outcrop: three leaning blocks of rock
	var m := ML.new(1613); m.slot = 1
	for q: Array in [[0.0, 0.0, 15.0, 30.0, 0.15], [13.0, 5.0, 10.0, 17.0, 0.35], [-12.0, 6.0, 9.0, 13.0, -0.3]]:
		var o: Array = []; var t: Array = []; var c := v(q[0], 0, q[1]); var r: float = q[2]; var hh: float = q[3]
		for i in 6:
			var a := i * TAU / 6 + (q[4] as float); var k := rr(m, 0.8, 1.1); o.append(c + v(cos(a) * r * k, -6, sin(a) * r * k * 0.85))
			t.append(c + v(cos(a) * r * k * 0.6 + hh * (q[4] as float) * 0.4, hh * rr(m, 0.72, 0.95), sin(a) * r * k * 0.5))
		for i in 6:
			var j := (i + 1) % 6; var k := 0.75 * rr(m, 0.94, 1.06); m.quad(o[j], o[i], t[i], t[j], g(k)); m.tri(t[j], t[i], c + v(hh * (q[4] as float) * 0.45, hh, 0), g(k * 1.05))
	m.slot = 0
	return m

static func pine() -> ML: # a small mountain pine, light enough to stand in hundreds
	var m := ML.new(1614)
	for k in 3:
		var y0 := 3.0 + k * 7.0; var r := 8.6 - k * 2.3; var top := v(0, y0 + 11.5 - k, 0); m.slot = 1
		for i in 6:
			var a := i * TAU / 6 + k * 0.5; var b := (i + 1) * TAU / 6 + k * 0.5; var am := (a + b) * 0.5
			var A := v(cos(a) * r, y0 - 0.9, sin(a) * r); var B := v(cos(b) * r, y0 - 0.9, sin(b) * r); var M := v(cos(am) * r * 0.74, y0 + 0.8, sin(am) * r * 0.74)
			m.tri(M, A, top, g(0.72 + k * 0.04)); m.tri(B, M, top, g(0.78 + k * 0.04))
	m.slot = 0
	return m

static func peak() -> ML: # a mountain for the world map: ridges running down from its top (slot 1: its rock, 2: what lies on the top)
	var m := ML.new(1615); var top := v(0, 30, 0); var n := 14; var o: Array = []; var mid: Array = []
	for i in n:
		var a := i * TAU / n; var k := 1.0 if i % 2 == 0 else 0.72; o.append(v(cos(a) * 21 * k * rr(m, 0.9, 1.1), 0, sin(a) * 13 * k)); mid.append(v(cos(a) * 7.6 * k * rr(m, 0.85, 1.15), 19.5 * rr(m, 0.9, 1.08), sin(a) * 5.0 * k))
	for i in n:
		var j := (i + 1) % n; m.slot = 1; m.quad(o[j], o[i], mid[i], mid[j], g(0.75 * rr(m, 0.95, 1.05))); m.slot = 2; m.tri(mid[j], mid[i], top, g(0.75))
	m.slot = 0
	return m

static func round() -> ML: # a round tree for the world map
	var m := ML.new(1616); m.slot = 0
	for i in 5:
		var a := i * TAU / 5; var b := (i + 1) * TAU / 5; m.quad(v(cos(b) * 1.8, 0, sin(b) * 1.8), v(cos(a) * 1.8, 0, sin(a) * 1.8), v(cos(a) * 1.4, 8, sin(a) * 1.4), v(cos(b) * 1.4, 8, sin(b) * 1.4), Color("#5a3d22"))
	m.slot = 1; var R := [[6.0, 5.5], [11.0, 9.4], [17.0, 8.2], [21.0, 4.0]]
	for r in 3:
		for i in 9:
			var a := i * TAU / 9 + r * 0.3; var b := (i + 1) * TAU / 9 + r * 0.3; var p := func(t: float, q: Array, o: float) -> Vector3: return v(cos(t + o) * q[1], q[0], sin(t + o) * q[1])
			m.quad(p.call(b, R[r], 0.0), p.call(a, R[r], 0.0), p.call(a, R[r + 1], 0.3), p.call(b, R[r + 1], 0.3), g(0.68 + 0.05 * r + 0.05 * h01(r * 9 + i)))
	for i in 9: m.tri(v(cos((i + 1) * TAU / 9 + 1.2) * 4, 21, sin((i + 1) * TAU / 9 + 1.2) * 4), v(cos(i * TAU / 9 + 1.2) * 4, 21, sin(i * TAU / 9 + 1.2) * 4), v(0, 22.4, 0), g(0.84))
	m.slot = 0
	return m
