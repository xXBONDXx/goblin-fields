# Effects (list 17): what flies (it points along +z), fires, spikes, gold and what the realm's bosses put down. The glow, the trails, the
# sparks and the water are drawn by src/3d/effects.js. Slots: 1-3, the game gives each its colour (greys: 0.75 = no change); a slot can
# also be made to shine there.
class_name Effects
extends RefCounted

const SHOTS := ["arrow", "bolt", "fbolt", "orb", "skull", "lance", "shard", "sting", "scarab", "jav", "meteor", "star", "moon", "leaf", "ball", "bomb", "crown", "zap"]
const THINGS := ["logs", "camp", "flame0", "flame1", "flame2", "flame3", "flame4", "flame5", "spit", "gold1", "gold2", "ispk", "rspk"]
const REALM := ["column", "root", "mound", "coil", "hook", "ston", "ice", "rune", "splash"]
const LIST := SHOTS + THINGS + REALM

static func v(x: float, y: float, z: float) -> Vector3: return Vector3(x, y, z)
static func C(s: String) -> Color: return Color(s)
static func g(k: float) -> Color: return Color(k, k, k)
static func rr(m: ML, a: float, b: float) -> float: return m.rng.randf_range(a, b)
static func at(m: ML, p: Vector3, r: Vector3 = Vector3.ZERO, k: float = 1.0) -> void: m.xf = Transform3D(Sculpt.turn(r.x, r.y, r.z).scaled(Vector3(k, k, k)), p)
static func off(m: ML) -> void:
	m.xf = Transform3D.IDENTITY
	m.slot = 0
# turned() rings lie along y: this lays them along z, pointing forwards
static func fwd(m: ML, p: Vector3 = Vector3.ZERO) -> void: m.xf = Transform3D(Basis(Vector3(1, 0, 0), Vector3(0, 0, 1), Vector3(0, -1, 0)), p)
static func lathe(m: ML, ys: Array, rs: Array, n: int, cols: Array, gl: bool = false) -> void: m.turned(ys, rs, n, cols, 1.0, gl)
# a thin blade seen from both sides
static func fin(m: ML, a: Vector3, b: Vector3, c: Vector3, col: Color, gl: bool = false) -> void:
	m.tri(a, b, c, col, gl)
	m.tri(a, c, b, Color(col.r * 0.85, col.g * 0.85, col.b * 0.85), gl)

static func feathers(m: ML, z0: float, z1: float, r: float, s: int) -> void:
	m.slot = s
	for k in 3:
		var a := TAU * k / 3 + PI / 2
		var d := v(cos(a), sin(a), 0)
		for i in 4: # split into barbs
			var p0 := d * 0.4 + v(0, 0, lerpf(z0, z1, i / 4.0))
			var p1 := d * 0.4 + v(0, 0, lerpf(z0, z1, (i + 0.86) / 4.0))
			var h0 := r * (0.95 if i < 3 else 0.8)
			var h1 := r * (0.95 if i < 3 else 0.25)
			var o := v(0, 0, -1.5)
			var q := 0.82 if i % 2 else 0.7
			fin(m, p0, p1, p1 + d * h1 + o, g(q))
			fin(m, p0, p1 + d * h1 + o, p0 + d * h0 + o, g(q * 0.95))

static func arrow() -> ML: # slots: 1 shaft, 2 head, 3 feathers
	var m := ML.new(1701)
	fwd(m); m.slot = 1
	lathe(m, [-10, -9.7, 5], [0.0, 0.55, 0.5], 6, [g(0.6), g(0.75)])
	m.slot = 2
	lathe(m, [4.4, 5.6, 6.2], [0.75, 0.75, 0.5], 6, [g(0.6)])
	off(m); m.slot = 2
	for s: float in [-1.0, 1.0]: # a broadhead, ridged down its middle
		for u: float in [-1.0, 1.0]:
			var a := v(0, 0, 11.4)
			var b := v(2.1 * s, 0, 5.4)
			var c := v(0, 0.55 * u, 6.0)
			if s * u > 0: m.tri(a, c, b, g(0.85))
			else: m.tri(a, b, c, g(0.66))
	feathers(m, -9.2, -4.4, 2.3, 3)
	off(m)
	return m

static func bolt() -> ML: # the heavy crossbow's: thick wood, iron bands, a square head, leather flights
	var m := ML.new(1702)
	fwd(m); m.slot = 1
	lathe(m, [-15, -14.6, 1], [0.0, 1.7, 1.7], 8, [g(0.55), g(0.75)])
	m.slot = 2
	lathe(m, [1, 1.01, 3.2, 3.21], [1.7, 2.4, 2.4, 1.9], 8, [g(0.6), g(0.8), g(0.7)])
	lathe(m, [-7, -6.99, -5.6, -5.59], [1.7, 2.1, 2.1, 1.7], 8, [g(0.6), g(0.75), g(0.6)])
	lathe(m, [3.2, 6, 13], [1.9, 3.1, 0.0], 4, [g(0.62), g(0.85)])
	off(m); m.slot = 3
	for k in 4:
		var a := TAU * k / 4 + PI / 4
		var d := v(cos(a), sin(a), 0)
		fin(m, d * 1.6 + v(0, 0, -14), d * 1.6 + v(0, 0, -7), d * 4.6 + v(0, 0, -14.6), g(0.75))
		fin(m, d * 1.6 + v(0, 0, -7), d * 4.4 + v(0, 0, -11.6), d * 4.6 + v(0, 0, -14.6), g(0.65))
	off(m)
	return m

# tongues of fire streaming back from a ball: n of them, r how wide the ball is, L how long
static func tongues(m: ML, n: int, r: float, L: float, cs: Array, tw: float) -> void:
	for i in n:
		var a := TAU * i / n + rr(m, -0.2, 0.2)
		var l := L * rr(m, 0.6, 1.0)
		var P: Array = []
		for k in 4:
			var t := k / 3.0
			var q := a + tw * t
			var R := r * (1.0 - t * 0.55) * (1.0 + 0.22 * sin(t * PI))
			var c0 := v(cos(q) * R, sin(q) * R, -l * t)
			var w := v(-sin(q), cos(q), 0) * r * 0.62 * (1.0 - t)
			P.append([c0 + w, c0 - w])
		for k in 3:
			var c: Color = (cs[i % cs.size()] as Color).lerp(cs[(i + 1) % cs.size()], k * 0.25)
			var A: Vector3 = P[k][0]
			var B: Vector3 = P[k][1]
			var D: Vector3 = P[k + 1][0]
			var E: Vector3 = P[k + 1][1]
			m.tri(A, B, E, c, true); m.tri(A, E, B, c, true)
			if k < 2:
				m.tri(A, E, D, c, true); m.tri(A, D, E, c, true)

static func fbolt() -> ML:
	var m := ML.new(1703)
	tongues(m, 6, 3.4, 15, [C("#e84a12"), C("#ff7a1a"), C("#d83808")], 0.7)
	tongues(m, 4, 2.0, 10, [C("#ffb030"), C("#ffd050")], -0.6)
	fwd(m)
	lathe(m, [-1.5, 0.6, 3.0, 5.0], [2.6, 3.5, 2.4, 0.0], 9, [C("#ffa028"), C("#ffc848"), C("#fff0a8")], true)
	off(m)
	return m

static func orb() -> ML: # slot 1 its glass, 2 the bands turning round it, 3 its heart
	var m := ML.new(1704)
	m.slot = 1
	var I := m.ico(1)
	for q: Array in I[1]:
		var p: Array = []
		for i in 3: p.append((I[0][q[i]] as Vector3) * 4.2)
		var up: float = ((p[0] as Vector3).y + (p[1] as Vector3).y + (p[2] as Vector3).y) / 12.6
		m.tri(p[0], p[1], p[2], g(0.72 + 0.16 * up))
	m.slot = 2
	for j in 3: # three crescents
		var b := Sculpt.turn(0.9 + j * 1.05, j * 2.1, 0.4 * j)
		var n := 8
		for k in n:
			var a0 := float(k) / n * 3.9
			var a1 := float(k + 1) / n * 3.9
			var w0 := v(0, 1.15 * sin(float(k) / n * PI) + 0.05, 0)
			var w1 := v(0, 1.15 * sin(float(k + 1) / n * PI) + 0.05, 0)
			var p0 := v(cos(a0), 0, sin(a0)) * 5.0
			var p1 := v(cos(a1), 0, sin(a1)) * 5.0
			for s: float in [-1.0, 1.0]:
				var A := b * (p0 + w0 * s)
				var B := b * (p0 - w0 * s)
				var D := b * (p1 + w1 * s)
				var E := b * (p1 - w1 * s)
				m.tri(A, B, E, g(0.85)); m.tri(A, E, D, g(0.8))
	m.slot = 3
	for q: Array in m.ico(0)[1]:
		var J := m.ico(0)
		m.tri(v(-0.9, 1.5, 1.7) + (J[0][q[0]] as Vector3) * 2.5, v(-0.9, 1.5, 1.7) + (J[0][q[1]] as Vector3) * 2.5, v(-0.9, 1.5, 1.7) + (J[0][q[2]] as Vector3) * 2.5, g(0.75))
	off(m)
	return m

static func skull() -> ML: # a flying skull, its jaw open, green fire in its eyes
	var m := ML.new(1705)
	var I := m.ico(2)
	var P: Array = []
	for d: Vector3 in I[0]:
		var p := v(d.x * 4.7, d.y * 5.0 + 1.4, d.z * 5.6)
		if d.y < -0.25 and d.z > 0.0: p = v(p.x * 0.72, p.y * 0.9, p.z * 0.96)
		for s: float in [-1.0, 1.0]:
			var h := p.distance_to(v(s * 2.0, 1.6, 5.0))
			if h < 2.1: p.z -= (2.1 - h) * 1.25
		if absf(p.x) < 0.9 and p.y < 0.4 and p.y > -1.6 and p.z > 3.0: p.z -= 1.3
		P.append(p)
	for q: Array in I[1]:
		var a: Vector3 = P[q[0]]
		var b: Vector3 = P[q[1]]
		var e: Vector3 = P[q[2]]
		var c := (a + b + e) / 3.0
		var dk := absf(c.x) < 0.7 and c.y < 0.1 and c.y > -1.4 and c.z > 2.5
		for s: float in [-1.0, 1.0]:
			if Vector2(c.x - s * 2.0, c.y - 1.6).length() < 1.35 and c.z > 0: dk = true
		m.tri(a, b, e, C("#2a2018") if dk else m.ao(m.jit(C("#e8e2cc"), 0.02), clampf(0.72 + 0.05 * c.y, 0.5, 1.0)))
	for s: float in [-1.0, 1.0]: m.orb(v(s * 1.95, 1.6, 4.3), v(0.85, 0.85, 0.6), C("#8affa0"), true, 0)
	for i in 6:
		var z := absf(i - 2.5) * 0.33
		m.box(v(-2.4 + i * 0.82, -3.7, 3.4 - z), v(-1.75 + i * 0.82, -2.3, 4.7 - z), m.jit(C("#f4eedc"), 0.03))
	at(m, v(0, -3.4, 0.4), v(0.42, 0, 0))
	m.box(v(-2.7, -2.6, -0.6), v(2.7, -1.2, 3.8), C("#d2cab2"))
	m.box(v(-3.1, -2.0, -2.2), v(-2.3, 1.2, 0), C("#c4bca4"))
	m.box(v(2.3, -2.0, -2.2), v(3.1, 1.2, 0), C("#c4bca4"))
	for i in 5: m.box(v(-2.1 + i * 0.86, -1.2, 2.7), v(-1.5 + i * 0.86, -0.3, 3.6), C("#f0ead6"))
	off(m)
	for i in 5: # wisps of the same fire streaming off it
		var a := 0.5 + i * 0.55
		var p := v(cos(a) * 3.4, sin(a) * 3.6 + 1.6, -3.0)
		m.spike(p, p + v(cos(a) * 2.0, sin(a) * 2.0, -9 - 3 * (i % 2)), 1.4, 4, C("#4ade78"), C("#1f8a4a"), v(0, 1.4, 0), 2, true)
	return m

static func lance() -> ML: # a finned lance of fire
	var m := ML.new(1706)
	tongues(m, 6, 2.8, 16, [C("#d83808"), C("#ff7a1a"), C("#ffb030")], 0.8)
	fwd(m)
	lathe(m, [-7, -4, 1, 6, 13], [1.0, 1.6, 2.7, 1.9, 0.0], 8, [C("#7a1c10"), C("#c83c14"), C("#ff9a30"), C("#ffe890")], true)
	off(m)
	for k in 4:
		var a := TAU * k / 4
		var d := v(cos(a), sin(a), 0)
		fin(m, d * 1.4 + v(0, 0, 1), d * 1.0 + v(0, 0, -7), d * 6.2 + v(0, 0, -9.5), C("#8a1a10"))
		fin(m, d * 1.5 + v(0, 0, 0.2), d * 3.0 + v(0, 0, -4), d * 1.2 + v(0, 0, -5), C("#ff8a30"), true)
	return m

static func gem(m: ML, a: Vector3, b: Vector3, r: float, n: int, c0: Color, c1: Color, mid: float = 0.35) -> void: # a crystal from a to b, faceted
	var t := (b - a).normalized()
	var u := t.cross(Vector3.RIGHT if absf(t.x) < 0.8 else Vector3.UP).normalized()
	var w := t.cross(u)
	var c := a.lerp(b, mid)
	var R: Array = []
	for k in n: R.append(c + (u * cos(TAU * k / n) + w * sin(TAU * k / n)) * r)
	for k in n:
		var q := (k + 1) % n
		var f := 0.82 + 0.3 * (k % 2)
		m.tri(a, R[q], R[k], m.ao(c0, f))
		m.tri(b, R[k], R[q], m.ao(c1, f))

static func shard() -> ML: # an ice shard with splinters
	var m := ML.new(1707)
	gem(m, v(0, 0, -11), v(0, 0, 13), 3.2, 6, C("#8ccaf0"), C("#dcf6ff"), 0.45)
	for i in 5:
		var a := TAU * i / 5 + 0.4
		var d := v(cos(a), sin(a), 0)
		gem(m, d * 1.6 + v(0, 0, -9 - i % 2 * 3), d * 3.4 + v(0, 0, 2 + i % 3 * 1.6), 1.2, 5, C("#7ab8e4"), C("#c8ecff"))
	return m

static func sting() -> ML: # a barbed venom stinger
	var m := ML.new(1708)
	fwd(m)
	lathe(m, [-6, -5, -2, 1.5, 3.4], [0.0, 2.6, 4.1, 3.2, 1.9], 9, [C("#4a8a24"), C("#7ad040"), C("#a0f058"), C("#5a2a48")])
	lathe(m, [2.6, 3.6, 12], [2.5, 2.0, 0.0], 7, [C("#3a1a30"), C("#5a3050")])
	off(m)
	for i in 4:
		var a := TAU * i / 4 + 0.4
		var d := v(cos(a), sin(a), 0)
		m.spike(d * 1.6 + v(0, 0, 5.5), d * 3.4 + v(0, 0, 2.6), 0.6, 4, C("#4a2440"), C("#8a5a7a"))
		m.spike(d * 3.0 + v(0, 0, -3), d * 4.6 + v(0, 0, -9), 0.8, 4, C("#9af050"), C("#4a8a24"), Vector3.ZERO, 1, true)
	return m

static func scarab() -> ML: # a golden scarab, wings half open, carrying the sun
	var m := ML.new(1709)
	var au := C("#e0b030")
	var dk := C("#8a6010")
	var bl := C("#2a7a9a")
	m.orb(v(0, 0, -0.5), v(3.6, 2.6, 5.4), au, false, 1)
	m.orb(v(0, 0.3, 4.6), v(2.7, 2.1, 2.0), dk, false, 1)
	m.orb(v(0, 0.2, 6.6), v(1.7, 1.4, 1.3), au, false, 0)
	for s: float in [-1.0, 1.0]:
		m.orb(v(s * 1.1, 0.9, 7.2), v(0.55, 0.55, 0.5), C("#7ae8ff"), true, 0)
		for k in 5: # the wing case: enamel in gold
			var t := k / 5.0
			var x := sin(clampf(t + 0.1, 0, 1) * PI) * 3.6 + 2.6
			fin(m, v(s * 0.3, 2.9 - t, 2.6 - t * 7.4), v(s * 0.3, 2.73 - t, 2.6 - (t + 0.17) * 7.4), v(s * x, 1.9 - t, 2.0 - t * 7.6), bl if k % 2 else au)
		for k in 4: fin(m, v(s * 2.4, 1.6, 0.4 - k), v(s * 2.4, 1.3, -0.8 - k), v(s * (9.5 - k * 0.8), 3.4 - k * 0.7, -2.6 - k * 2.6), C("#ffe890").lerp(C("#60c8d8"), k * 0.25), true)
		for k in 3: m.limb_box(v(s * 2.8, -1.2, 2.6 - k * 2.6), v(s * 5.2, -2.6, 3.4 - k * 3.4), 0.36, dk, false)
	m.orb(v(0, 1.6, 9.2), v(1.7, 1.7, 1.7), C("#ffd860"), true, 1)
	return m

static func jav() -> ML: # a thunder javelin
	var m := ML.new(1710)
	var P: Array = [v(0, 0, -15), v(1.2, 0.5, -10), v(-1.2, -0.4, -5.5), v(1.0, 0.4, -1), v(-0.6, 0, 3), v(0, 0, 6)]
	for i in P.size() - 1: m.limb_box(P[i], P[i + 1], 0.9, C("#dcecff") if i % 2 else C("#9cc8ff"))
	fwd(m)
	lathe(m, [5, 7, 14], [0.8, 2.6, 0.0], 4, [C("#ffe880"), C("#fffbd8")], true)
	off(m)
	for k in 4:
		var a := TAU * k / 4 + PI / 4
		var d := v(cos(a), sin(a), 0)
		fin(m, d * 0.8 + v(0, 0, 6), d * 0.8 + v(0, 0, 1), d * 4.2 + v(0, 0, -1.5), C("#fff4a0"), true)
		fin(m, d * 0.7 + v(0, 0, -9), d * 0.7 + v(0, 0, -13), d * 3.4 + v(0, 0, -16), C("#bcd8ff"), true)
	return m

static func meteor() -> ML: # a molten ball: dark crust plates over fire, tongues behind it
	var m := ML.new(1711)
	tongues(m, 8, 8.0, 26, [C("#d83808"), C("#ff7a1a"), C("#ffa030"), C("#e84a12")], 0.6)
	tongues(m, 5, 5.0, 19, [C("#ffc040"), C("#ffe080")], -0.5)
	m.orb(Vector3.ZERO, v(8.4, 8.4, 8.4), C("#ff9a28"), true, 1)
	var I := m.ico(1)
	for i in (I[1] as Array).size():
		if i % 7 == 3: continue
		var q: Array = I[1][i]
		var c := ((I[0][q[0]] as Vector3) + (I[0][q[1]] as Vector3) + (I[0][q[2]] as Vector3)) / 3.0
		var p: Array = []
		var o: Array = []
		var h := rr(m, 9.0, 10.4)
		for k in 3:
			p.append((I[0][q[k]] as Vector3).lerp(c, 0.2) * 8.5)
			o.append((I[0][q[k]] as Vector3).lerp(c, 0.34) * h)
		m.tri(o[0], o[1], o[2], m.jit(C("#4a2a22") if c.z > -0.2 else C("#6e2c18"), 0.03))
		for k in 3: m.quad(p[k], p[(k + 1) % 3], o[(k + 1) % 3], o[k], C("#a03c14"))
	return m

static func star() -> ML: # five points, ridged on both sides (slot 1)
	var m := ML.new(1712)
	m.slot = 1
	for i in 10:
		var a0 := TAU * i / 10
		var a1 := TAU * (i + 1) / 10
		var r0 := 6.0 if i % 2 == 0 else 2.6
		var r1 := 2.6 if i % 2 == 0 else 6.0
		var p := v(sin(a0) * r0, cos(a0) * r0, 0)
		var q := v(sin(a1) * r1, cos(a1) * r1, 0)
		m.tri(p, v(0, 0, 1.7), q, g(0.86 if i % 2 else 0.7))
		m.tri(q, v(0, 0, -1.7), p, g(0.86 if i % 2 else 0.7))
	off(m)
	return m

static func moon() -> ML: # a crescent (slot 1), a bead in its arms (slot 2)
	var m := ML.new(1713)
	m.slot = 1
	var n := 14
	var O: Array = []
	var N: Array = []
	for i in n + 1:
		var a := lerpf(-2.2, 2.2, float(i) / n)
		O.append(v(cos(a) * 6.6 - 1.0, sin(a) * 6.6, 0))
		var w := sin(PI * i / n)
		N.append((O[i] as Vector3) - v(cos(a), sin(a), 0) * 3.4 * w)
	for i in n:
		for s: float in [-1.0, 1.0]:
			var m0: Vector3 = (O[i] + N[i]) * 0.5 + v(0, 0, 1.5 * s * sin(PI * i / n))
			var m1: Vector3 = (O[i + 1] + N[i + 1]) * 0.5 + v(0, 0, 1.5 * s * sin(PI * (i + 1) / n))
			if s > 0:
				m.quad(O[i], O[i + 1], m1, m0, g(0.85)); m.quad(m0, m1, N[i + 1], N[i], g(0.68))
			else:
				m.quad(m0, m1, O[i + 1], O[i], g(0.8)); m.quad(N[i], N[i + 1], m1, m0, g(0.65))
	m.slot = 2
	var J := m.ico(1)
	for q: Array in J[1]: m.tri(v(-1.4, 0, 0) + (J[0][q[0]] as Vector3) * 2.1, v(-1.4, 0, 0) + (J[0][q[1]] as Vector3) * 2.1, v(-1.4, 0, 0) + (J[0][q[2]] as Vector3) * 2.1, g(0.75))
	off(m)
	return m

static func leaf() -> ML: # a leaf that cuts (slot 1), its veins (slot 2)
	var m := ML.new(1714)
	m.slot = 1
	var n := 7
	var L: Array = []
	for i in n + 1:
		var t := float(i) / n
		L.append([v(0, 0.9 * sin(t * PI), lerpf(-10, 11, t)), sin(pow(t, 0.8) * PI) * 4.2])
	for i in n:
		for s: float in [-1.0, 1.0]:
			var a: Vector3 = L[i][0]
			var b: Vector3 = L[i + 1][0]
			var c := a + v(s * L[i][1], 1.3, -0.8)
			var d := b + v(s * L[i + 1][1], 1.3, -0.8)
			var k := 0.84 if s > 0 else 0.68
			fin(m, a, b, d, g(k)); fin(m, a, d, c, g(k * 0.94))
	m.slot = 2
	m.limb_box(v(0, 0.3, -14), v(0, 1.0, 0), 0.4, g(0.75), false)
	m.limb_box(v(0, 1.0, 0), v(0, 0.3, 11), 0.3, g(0.75), false)
	off(m)
	return m

static func ball() -> ML: # an iron ball: a seam and rivets (slot 1)
	var m := ML.new(1715)
	m.slot = 1
	m.orb(Vector3.ZERO, v(7.2, 7.2, 7.2), g(0.72), false, 1)
	lathe(m, [-0.9, -0.89, 0.9, 0.91], [6.8, 7.5, 7.5, 6.8], 16, [g(0.55), g(0.8), g(0.7)])
	for i in 8: m.orb(v(cos(i * TAU / 8) * 7.5, 0, sin(i * TAU / 8) * 7.5), v(0.8, 0.8, 0.8), g(0.9), false, 0)
	off(m)
	return m

static func bomb() -> ML: # a round bomb with a burning fuse
	var m := ML.new(1716)
	m.orb(v(0, 9, 0), v(9, 9, 9), C("#3c3844"), false, 2)
	m.turned([8.2, 8.21, 9.8, 9.81], [8.8, 9.5, 9.5, 8.8], 16, [C("#2a2630"), C("#8a6a3a"), C("#6a4e28")])
	for i in 8: m.orb(v(cos(i * TAU / 8) * 9.4, 9, sin(i * TAU / 8) * 9.4), v(0.8, 0.8, 0.8), C("#d0a850"), false, 0)
	m.turned([17, 17.4, 20, 20.4, 20.41], [3.0, 3.0, 2.8, 2.2, 0.0], 8, [C("#6a6470"), C("#8a8490"), C("#a09aa8"), C("#2a2630")])
	m.spike(v(0, 20, 0), v(4, 27, 1), 0.75, 5, C("#c8a070"), C("#e8c890"), v(-1.2, 0.6, 0), 4)
	m.orb(v(4, 27, 1), v(1.5, 1.5, 1.5), C("#ffe890"), true, 0)
	for i in 6: m.spike(v(4, 27, 1), v(4 + cos(i * 1.05) * 4.2, 27 + sin(i * 1.05) * 4.2, 1 + (i % 2) * 2 - 1), 0.5, 3, C("#ffd050"), C("#ff8a20"), Vector3.ZERO, 1, true)
	return m

static func crown() -> ML: # a broken stone crown, whirling
	var m := ML.new(1717)
	for i in 7:
		if i == 3: continue
		var a := TAU * i / 7
		at(m, v(cos(a) * 6, 0, sin(a) * 6), v(0, -a + PI / 2, 0))
		m.box(v(-2.4, -2, -1.1), v(2.4, 1.2 + i % 2, 1.1), m.jit(C("#b8aa88"), 0.04))
		m.spike(v(0, 1.2 + i % 2, 0), v(0, 6.5 - i % 3, 0), 1.7, 4, C("#cabd9a"), C("#e8dcba"))
		m.box(v(-0.7, -0.9, 1.0), v(0.7, 0.4, 1.5), C("#ffe090"), true)
	off(m)
	return m

static func zap() -> ML: # a short bolt of lightning
	var m := ML.new(1718)
	var P: Array = [v(0, 0, -20), v(0, 3.4, -13), v(0, -3, -9), v(0, 3, -2), v(0, -2.2, 2), v(0, 0, 11)]
	for i in P.size() - 1:
		m.limb_box(P[i], P[i + 1], 1.1 - 0.1 * absf(i - 3), C("#eaf6ff"))
		if i > 0 and i < 4: m.spike(P[i], (P[i] as Vector3) + v(2.4 if i % 2 else -2.4, (P[i] as Vector3).y * 1.4, -5), 0.7, 3, C("#a8d4ff"), C("#6aa0f0"), Vector3.ZERO, 1, true)
	return m

# ---- fires ----
static func log_(m: ML, a: Vector3, b: Vector3, r: float) -> void:
	m.pole([a, a.lerp(b, 0.3), a.lerp(b, 0.7), b], [r, r * 1.05, r * 0.95, r * 0.8], 7, [C("#5c3f24"), C("#6e4c2c"), C("#4a321c")], 0.85)
	var u := (b - a).normalized().cross(Vector3.UP).normalized()
	for k in 3: # it glows where it burns
		m.limb_box(a.lerp(b, 0.55 + k * 0.1) + v(0, r, 0) + u * (k - 1) * r * 0.5, a.lerp(b, 0.72 + k * 0.1) + v(0, r * 0.9, 0) + u * (k - 1) * r * 0.4, 0.3, C("#ff7a20"))

static func logs() -> ML:
	var m := ML.new(1721)
	for i in 6:
		var a := TAU * i / 6 + 0.3
		log_(m, v(cos(a) * 13, 1.8, sin(a) * 13), v(cos(a) * 1.2, 5.4 + i % 2 * 1.4, sin(a) * 1.2), 2.0)
	m.clump(v(0, 0.2, 0), 8, 0.28, [C("#2a1a12"), C("#3a2418"), C("#5a2a14")], v(0, 0, 0), 9, 1, 0.3)
	for i in 9:
		var a := i * 2.4
		var d := 2.0 + i * 0.75
		m.orb(v(cos(a) * d, 1.6 - i * 0.08, sin(a) * d), v(1.1, 0.8, 1.1), [C("#ff6a1a"), C("#ffa030"), C("#d8400c")][i % 3], true, 0)
	return m

static func camp() -> ML: # the ring of stones round the big one (the logs go inside it)
	var m := ML.new(1722)
	for i in 13:
		var a := TAU * i / 13 + rr(m, -0.06, 0.06)
		var r := rr(m, 3.2, 4.6)
		m.clump(v(cos(a) * 19.5, r * 0.55, sin(a) * 19.5), r, 0.85, [C("#5c5c62"), C("#7a7a80"), C("#94949a")], v(0, -8, 0), 26, 1 if i % 2 else 0, 0.35)
	return m

static func flame(f: int) -> ML: # six pictures that go round: tongues leaning, curling and tearing off
	var m := ML.new(1730 + f)
	var ph := TAU * f / 6
	var T := [[0.0, 0.0, 6.4, 37.0, 0], [-5.0, -1.5, 4.8, 25.0, 1], [5.0, 1.0, 4.8, 28.0, 1], [0.5, -5.0, 4.4, 23.0, 1], [-1.0, 4.6, 3.9, 20.0, 2], [2.4, 5.4, 2.6, 13.0, 3], [-2.6, 5.6, 2.2, 11.0, 3]]
	var cs := [[C("#ffc850"), C("#ff9a28"), C("#ef6f14")], [C("#ff9430"), C("#ee6414"), C("#cf3a0c")], [C("#ffe890"), C("#ffd058"), C("#ffa62e")], [C("#fffbe0"), C("#fff2b4"), C("#ffe080")]]
	for i in T.size():
		var q: Array = T[i]
		var h: float = q[3] * (1.0 + 0.16 * sin(ph + i * 1.9))
		var r: float = q[2]
		var n := 6
		var S := 5
		var R: Array = []
		for k in S + 1:
			var t := float(k) / S
			var sw := sin(ph + i * 2.3 - t * 3.4) * 3.0 * t * t * (r / 6.0) + sin(ph * 2.0 + i) * 0.9 * t
			var sz := cos(ph + i * 1.7 - t * 3.0) * 2.2 * t * t * (r / 6.0)
			var c := v(q[0] * (1.0 - t * 0.55) + sw, 0.5 + h * t, q[1] * (1.0 - t * 0.55) + sz)
			var w: float = r * maxf(0.0, 0.72 + 1.1 * t - 1.82 * t * t)
			var ring: Array = []
			for j in n: ring.append(c + v(cos(TAU * j / n + t * 1.3), 0, sin(TAU * j / n + t * 1.3)) * w * (1.0 + 0.18 * (j % 2)))
			R.append(ring)
		for k in S:
			var P: Array = cs[q[4]]
			var u := k / 2.0
			for j in n:
				var c: Color = (P[0] as Color).lerp(P[1], u) if u < 1.0 else (P[1] as Color).lerp(P[2], u - 1.0)
				if j % 2: c = c.lightened(0.1)
				var j1 := (j + 1) % n
				if k == S - 1: m.tri(R[k][j], R[k + 1][0], R[k][j1], c, true)
				else: m.quad(R[k][j], R[k + 1][j], R[k + 1][j1], R[k][j1], c, true)
	var up := fposmod(f / 6.0 + 0.2, 1.0) # a lick that has torn off
	var lr := 1.7 - 1.2 * up
	m.orb(v(sin(ph + 0.8) * 5, 36 + 10 * up, cos(ph + 0.8) * 3), v(lr, lr * 2.0, lr), C("#ff9a30"), true, 0)
	return m
static func flame0() -> ML: return flame(0)
static func flame1() -> ML: return flame(1)
static func flame2() -> ML: return flame(2)
static func flame3() -> ML: return flame(3)
static func flame4() -> ML: return flame(4)
static func flame5() -> ML: return flame(5)

static func spit() -> ML: # two forked posts and a joint on an iron rod
	var m := ML.new(1740)
	var w := [C("#7a5230"), C("#8a5e36"), C("#664424")]
	for s: float in [-1.0, 1.0]:
		m.pole([v(s * 20, 0, 0), v(s * 19.4, 18, 0.6), v(s * 19, 33, 0)], [2.1, 1.7, 1.6], 6, w)
		m.pole([v(s * 19, 32, 0), v(s * 19, 41, 3.6)], [1.3, 0.8], 5, w, 0.9)
		m.pole([v(s * 19, 32, 0), v(s * 19, 41, -3.6)], [1.3, 0.8], 5, w, 0.9)
	m.limb_box(v(-26, 36, 0), v(25, 36, 0), 0.8, C("#6a6e76"), false)
	m.limb_box(v(25, 36, 0), v(25, 31, 0), 0.7, C("#6a6e76"), false)
	m.limb_box(v(25, 31, 0), v(29, 31, 0), 0.9, C("#6e4a2a"), false)
	m.xf = Transform3D(Basis(Vector3(0, 0, 1), Vector3(1, 0, 0), Vector3(0, 1, 0)), v(0, 36, 0))
	m.turned([-11, -10, -5, 2, 7, 9.5], [0.0, 3.6, 6.3, 6.0, 3.4, 1.4], 9, [C("#7a3a18"), C("#a85426"), C("#b8642e"), C("#8a4420"), C("#6a3014")])
	m.turned([9, 13, 14, 15.4], [1.3, 1.2, 2.2, 0.0], 6, [C("#ece2cc")])
	off(m)
	return m

# ---- gold: a heap of coins with a cup, a crown or gems in it ----
static func coin(m: ML, p: Vector3, r: float, tl: Vector3) -> void:
	at(m, p, tl)
	m.turned([0, 0.55, 0.56, 0.45, 0.46], [r, r, r * 0.76, r * 0.74, 0.0], 6, [C("#a87418"), C("#f6d058"), C("#b8841c"), C("#e2b236")])
	off(m)
static func heap(m: ML, R: float, H: float, n: int) -> void:
	m.turned([0, H * 0.45, H * 0.8, H], [R, R * 0.72, R * 0.36, 0.0], 12, [C("#b07c18"), C("#cc9826"), C("#dcac34")], 0.8)
	for i in n:
		var a := i * 2.39996
		var t := sqrt((i + 0.5) / n)
		coin(m, v(cos(a) * R * t * 1.03, H * (1.0 - pow(t, 1.35)) - 0.15, sin(a) * R * t * 0.84), rr(m, 1.7, 2.3), v(sin(a) * 0.55 * t + rr(m, -0.25, 0.25), 0, -cos(a) * 0.55 * t + rr(m, -0.25, 0.25)))
static func gold1() -> ML:
	var m := ML.new(1741)
	heap(m, 11, 6.5, 22)
	gem(m, v(3, 5, 4), v(4.6, 9, 5.4), 1.9, 6, C("#b8203a"), C("#ff5a6a"), 0.55)
	gem(m, v(-5, 3, 3.6), v(-6.6, 6.4, 4.4), 1.6, 6, C("#1e6ab8"), C("#6ac8ff"), 0.55)
	return m
static func gold2() -> ML:
	var m := ML.new(1742)
	heap(m, 16, 10.5, 32)
	gem(m, v(7, 6, 6), v(8.8, 10.8, 7.6), 2.3, 6, C("#b8203a"), C("#ff5a6a"), 0.55)
	gem(m, v(-8, 5, 6), v(-10, 9.4, 7), 2.1, 6, C("#188a4a"), C("#6af0a0"), 0.55)
	at(m, v(-2.6, 8.6, 1.5), v(0.35, 0, 0.4)) # a cup
	m.turned([0, 0.8, 1.6, 4.6, 6, 10, 10.01, 7], [3.0, 2.8, 0.8, 0.8, 2.4, 3.7, 3.2, 1.6], 9, [C("#c8942a"), C("#e8b83a"), C("#b8841c"), C("#d8a832"), C("#f0c848"), C("#ffe070"), C("#7a5210")])
	at(m, v(4.4, 7.8, -2.4), v(-0.25, 0.4, -0.3)) # a crown
	m.turned([0, 2.4, 2.41, 0], [4.4, 4.7, 4.1, 3.9], 10, [C("#e8b83a"), C("#ffe070"), C("#9a6c14")])
	for i in 5:
		var d := v(cos(i * TAU / 5), 0, sin(i * TAU / 5))
		m.spike(d * 4.4 + v(0, 2.2, 0), d * 5.0 + v(0, 6, 0), 1.4, 4, C("#e8b83a"), C("#ffe890"))
		m.orb(d * 5.0 + v(0, 6.2, 0), v(0.7, 0.7, 0.7), C("#ff5a6a"), true, 0)
	off(m)
	return m

# ---- what bursts out of the ground ----
static func ispk() -> ML:
	var m := ML.new(1743)
	for q: Array in [[0.0, 0.0, 0.0, 0.0, 38.0, 6.0], [5.0, 1.5, 9.0, 3.0, 24.0, 3.8], [-4.6, -1.0, -9.0, -2.0, 21.0, 3.6], [1.0, 5.0, 3.0, 9.0, 16.0, 3.0], [-3.0, 4.0, -7.0, 8.0, 11.0, 2.3], [3.6, -4.0, 7.0, -8.0, 15.0, 2.8]]:
		gem(m, v(q[0], -5, q[1]), v(q[2], q[4], q[3]), q[5], 6, C("#7ab8e4"), C("#dff6ff"), 0.42)
	for i in 7: gem(m, v(cos(i * 0.9) * 8, -1, sin(i * 0.9) * 7), v(cos(i * 0.9) * 11, 4 + i % 3, sin(i * 0.9) * 9.6), 1.2, 4, C("#a8dcff"), C("#ffffff"))
	return m
static func rspk() -> ML:
	var m := ML.new(1744)
	for q: Array in [[0.0, 0.0, 1.5, 0.0, 36.0, 6.4], [5.4, 2.0, 9.5, 4.0, 23.0, 4.4], [-5.0, 0.0, -9.5, -1.0, 20.0, 4.2], [0.0, 5.4, 1.0, 9.6, 14.0, 3.6], [3.0, -5.0, 5.0, -9.0, 16.0, 3.4]]:
		m.spike(v(q[0], -2, q[1]), v(q[2], q[4], q[3]), q[5], 6, C("#54483a"), C("#a08e72"), v(rr(m, -1, 1), 0, rr(m, -1, 1)), 3)
	for i in 9: m.clump(v(cos(i * 0.7) * rr(m, 9, 13), 1.0, sin(i * 0.7) * rr(m, 8, 11)), rr(m, 1.3, 2.6), 0.8, [C("#5a4e40"), C("#74664e"), C("#8e7e64")], v(0, -6, 0), 14, 0, 0.4)
	return m

# ---- what the realm's bosses put down ----
static func column() -> ML: # a broken column to stand behind, a drum of it lying beside
	var m := ML.new(1751)
	var c := C("#a09ca8")
	m.turned([0, 6, 6.01, 8], [21, 20, 18, 17], 14, [C("#7e7a84"), C("#9692a0"), C("#8a8690")])
	for k in 14: # fluted
		var a0 := TAU * k / 14
		var a2 := TAU * (k + 1) / 14
		var a1 := (a0 + a2) * 0.5
		var k2 := (k + 1) % 14
		var u := v(0, 23.0 + 5.0 * sin(k * 1.9) + 3.0 * (k % 3), 0)
		var u2 := v(0, 23.0 + 5.0 * sin(k2 * 1.9) + 3.0 * (k2 % 3), 0)
		var p0 := v(cos(a0) * 16, 8, sin(a0) * 16)
		var p1 := v(cos(a1) * 13.8, 8, sin(a1) * 13.8)
		var p2 := v(cos(a2) * 16, 8, sin(a2) * 16)
		var mid := p1 + (u + u2) * 0.5
		m.quad(p0, p0 + u, mid, p1, m.jit(m.ao(c, 0.82), 0.02))
		m.quad(p1, mid, p2 + u2, p2, m.jit(c, 0.02))
		m.tri(p0 + u, v(0, 27, 0), mid, C("#b8b4c0"))
		m.tri(mid, v(0, 27, 0), p2 + u2, C("#aca8b4"))
	m.xf = Transform3D(Sculpt.turn(1.45, 0.7, 0), v(23, 9, 5))
	m.turned([0, 0.01, 17, 17.01], [0.0, 9.5, 9.5, 0.0], 12, [C("#b0acb8"), C("#9a96a2"), C("#b8b4c0")])
	off(m)
	for i in 8: m.clump(v(cos(i * 0.8 + 1) * rr(m, 20, 27), 2, sin(i * 0.8 + 1) * rr(m, 18, 25)), rr(m, 2, 5), 0.8, [C("#6e6a74"), C("#8a8690"), C("#a4a0aa")], v(0, -8, 0), 30, 0, 0.4)
	return m
static func root() -> ML: # pale roots clawing up
	var m := ML.new(1752)
	var c := [C("#b0a080"), C("#9a8a6c"), C("#c4b490")]
	for q: Array in [[0.0, 0.0, 0.3, 25.0], [9.0, 5.0, 1.3, 17.0], [-9.0, 4.0, 2.6, 19.0], [3.0, -8.0, -1.2, 16.0], [-5.0, -9.0, -2.2, 14.0]]:
		var d := v(cos(q[2]), 0, sin(q[2]))
		var h: float = q[3]
		var p := v(q[0], 0, q[1])
		m.spike(p - v(0, 2, 0), p + d * h * 0.35 + v(0, h, 0), 3.2, 6, c[0], c[2], d * -h * 0.16, 4)
		m.spike(p + v(0, h * 0.4, 0), p - d * h * 0.4 + v(0, h * 0.72, 0), 1.2, 4, c[1], c[2], v(0, -2, 0), 2)
	for i in 8: m.clump(v(cos(i * 0.8) * 12, 0.6, sin(i * 0.8) * 11), 2.4, 0.7, [C("#4a3c2c"), C("#5e4c38")], v(0, -5, 0), 16, 0, 0.4)
	return m
static func mound() -> ML: # sand heaped over somebody
	var m := ML.new(1753)
	m.clump(v(0, 0, 0), 20, 0.86, [C("#b0905c"), C("#cdb078"), C("#e0c890"), C("#ecd8a8")], v(0, -8, 0), 26, 2, 0.35)
	for i in 6: m.clump(v(cos(i * 1.05) * 18, 0, sin(i * 1.05) * 16), rr(m, 5, 8), 0.7, [C("#b89a66"), C("#d4b880")], v(0, -8, 0), 26, 0, 0.3)
	return m
static func coil() -> ML: # one bend of a great serpent
	var m := ML.new(1754)
	m.xf = Transform3D(Basis(Vector3(0, 0, 1), Vector3(1, 0, 0), Vector3(0, 1, 0)), v(0, 12, 0))
	m.turned([-15, -9, 0, 9, 15], [11.5, 13.6, 14.4, 13.6, 11.5], 12, [C("#76877e"), C("#8c9c94"), C("#96a89e"), C("#7e8e86")])
	off(m)
	for i in 5: # belly plates in front, spines on top
		var x := -11.0 + i * 5.5
		m.box(v(x - 2.4, 3, 11.0), v(x + 2.4, 14, 14.6 - absf(x) * 0.1), m.jit(C("#c4ccb4"), 0.02))
		m.spike(v(x, 25, -1), v(x - 2.6, 35 - absf(x) * 0.4, -3), 2.4, 4, C("#8cb0a0"), C("#d4ecd0"))
	return m
static func hook() -> ML: # a ship's hook on its shank
	var m := ML.new(1755)
	m.limb_box(v(0, 10, -11), v(0, 10, 4), 1.6, C("#aab0bc"), false)
	for k in 8:
		var a0 := TAU * k / 8
		var a1 := TAU * (k + 1) / 8
		m.limb_box(v(cos(a0) * 3.4, 10, -14 + sin(a0) * 3.4), v(cos(a1) * 3.4, 10, -14 + sin(a1) * 3.4), 0.9, C("#c8ccd8"), false)
	for k in 3:
		var a := TAU * k / 3 + PI / 2
		var d := v(cos(a), sin(a), 0)
		m.limb_box(v(0, 10, 3), v(0, 10, 6) + d * 7, 1.3, C("#b8bcc8"), false)
		m.limb_box(v(0, 10, 6) + d * 7, v(0, 10, 1) + d * 10.4, 1.1, C("#c8ccd8"), false)
		m.spike(v(0, 10, 1) + d * 10.4, v(0, 10, -5) + d * 9.4, 1.5, 4, C("#d8dce8"), C("#ffffff"))
	return m
static func ston() -> ML: # a storm stone: carved, humming
	var m := ML.new(1756)
	m.clump(v(0, 2, 0), 13, 0.4, [C("#3e4658"), C("#4e586e"), C("#5e6a84")], v(0, -6, 0), 18, 1, 0.3)
	gem(m, v(0, 2, 0), v(0.6, 37, 0), 9.5, 6, C("#4a5670"), C("#6a7898"), 0.5)
	for i in 3:
		var a := TAU * i / 3 + 0.5
		var d := v(cos(a), 0, sin(a))
		m.limb_box(d * 8.8 + v(0, 13, 0), d * 8.2 + v(0, 24, 0), 0.7, C("#a8d8ff"))
		m.limb_box(d * 8.6 + v(0, 19, 0), d * 7.4 + v(-d.z * 3.0, 23, d.x * 3.0), 0.5, C("#a8d8ff"))
	m.orb(v(0.6, 41, 0), v(2.4, 3.6, 2.4), C("#d8f0ff"), true, 1)
	return m
static func ice() -> ML: # a block of ice round whoever is in it
	var m := ML.new(1757)
	for q: Array in [[0.0, 0.0, 0.0, 0.0, 42.0, 13.0], [11.0, 4.0, 15.0, 6.0, 22.0, 5.0], [-11.0, 3.0, -15.0, 5.0, 26.0, 5.4], [3.0, 11.0, 4.0, 15.0, 15.0, 4.4], [-5.0, -10.0, -7.0, -14.0, 24.0, 5.0]]:
		gem(m, v(q[0], -3, q[1]), v(q[2], q[4], q[3]), q[5], 7, C("#94d0f4"), C("#e8faff"), 0.55)
	return m
static func rune() -> ML: # one rune of a boss's armour (slot 1)
	var m := ML.new(1758)
	m.slot = 1
	for q: Array in [[0, -6, 0, 6], [0, 6, 3.4, 2.4], [3.4, 2.4, 0, -0.4], [0, -2.4, -3, -5]]: m.limb_box(v(q[0], q[1], 0), v(q[2], q[3], 0), 0.75, g(0.75), false)
	off(m)
	return m
static func splash() -> ML: # drops leaping up round a middle (slot 1)
	var m := ML.new(1759)
	m.slot = 1
	for i in 9:
		var d := v(cos(TAU * i / 9), 0, sin(TAU * i / 9))
		m.spike(d * 7, d * 11 + v(0, 9 + i % 3 * 3, 0), 1.9, 4, g(0.7), g(0.95), -d, 2)
	off(m)
	return m
