# The palisade, the garrison and the city's pieces (list 4): CM3 in src/world/trader.js. Same footprint and height as the old models.
# palV is palH turned by the game.
class_name CityPieces
extends RefCounted

static func C(h: String) -> Color: return Color(h)
static func v(x: float, y: float, z: float) -> Vector3: return Vector3(x, y, z)

# a four-cornered face that looks towards `out`, whichever way its corners go
static func q(m: ML, a: Vector3, b: Vector3, c: Vector3, d: Vector3, out: Vector3, col: Color, g: bool = false) -> void:
	if (b - a).cross(c - a).dot(out) >= 0.0: m.quad(a, b, c, d, col, g)
	else: m.quad(d, c, b, a, col, g)

# a beam from a to b, w thick, cut into bits so the grain shows
static func beam(m: ML, a: Vector3, b: Vector3, w: float, col: Color, n: int = 3) -> void:
	var t := (b - a).normalized(); var u := t.cross(Vector3.UP if absf(t.y) < 0.9 else Vector3.BACK).normalized(); var s := t.cross(u)
	var o := [(u + s) * w * 0.5, (u - s) * w * 0.5, (-u - s) * w * 0.5, (-u + s) * w * 0.5]
	for k in 4:
		var out: Vector3 = o[k] + o[(k + 1) % 4]
		for i in n:
			var p := a.lerp(b, float(i) / n); var r := a.lerp(b, float(i + 1) / n)
			q(m, p + o[k], p + o[(k + 1) % 4], r + o[(k + 1) % 4], r + o[k], out, m.jit(col, 0.035))
	q(m, a + o[0], a + o[1], a + o[2], a + o[3], -t, col.lightened(0.12)); q(m, b + o[0], b + o[1], b + o[2], b + o[3], t, col.lightened(0.12))

# shingles in rows from the eave (e0-e1) up to the ridge (r0-r1), each row lying over the one below
static func shingles(m: ML, e0: Vector3, e1: Vector3, r0: Vector3, r1: Vector3, rows: int, w: float, cols: Array, out: Vector3) -> void:
	var nn := (e1 - e0).cross((r0 + r1) * 0.5 - (e0 + e1) * 0.5).normalized()
	if nn.dot(out) < 0: nn = -nn
	for r in rows:
		var t0 := float(r) / rows - (0.05 if r > 0 else 0.0); var t1 := float(r + 1) / rows
		var a := e0.lerp(r0, t0) + nn * 0.75; var b := e1.lerp(r1, t0) + nn * 0.75; var c := e1.lerp(r1, t1) + nn * 0.1; var d := e0.lerp(r0, t1) + nn * 0.1
		var n := maxi(1, int(round((b - a).length() / w))); var sh := 0.5 if r % 2 == 1 else 0.0
		var cut: Array = [0.0]
		for k in n: cut.append(clampf((k + 1 - sh) / n, 0, 1))
		if sh > 0: cut.append(1.0)
		for k in cut.size() - 1:
			var f0: float = cut[k]; var f1: float = cut[k + 1]
			if f1 - f0 < 1e-4: continue
			var drop := (e0 - r0).normalized() * m.rng.randf_range(0.0, 0.5); var col: Color = m.jit(cols[m.rng.randi() % cols.size()], 0.03)
			var p0 := a.lerp(b, f0) + drop; var p1 := a.lerp(b, f1) + drop
			q(m, p0, p1, d.lerp(c, f1), d.lerp(c, f0), nn, col); q(m, p0, p1, p1 - nn * 0.8, p0 - nn * 0.8, (e0 - r0), col.darkened(0.35))

# a ring of stone blocks (outside, top and inside)
static func stones(m: ML, y0: float, y1: float, r0: float, r1: float, n: int, off: float, cols: Array) -> void:
	for k in n:
		var a0 := TAU * (k + off) / n + 0.02; var a1 := TAU * (k + 1 + off) / n - 0.02; var R := r1 + m.rng.randf_range(-0.35, 0.35); var c: Color = m.jit(cols[m.rng.randi() % cols.size()], 0.03)
		var d0 := v(cos(a0), 0, sin(a0)); var d1 := v(cos(a1), 0, sin(a1)); var up := v(0, 1, 0); var md := (d0 + d1)
		q(m, d0 * R + up * y0, d1 * R + up * y0, d1 * R + up * y1, d0 * R + up * y1, md, c.darkened(0.06)); q(m, d0 * r0 + up * y0, d1 * r0 + up * y0, d1 * r0 + up * y1, d0 * r0 + up * y1, -md, c.darkened(0.3))
		q(m, d0 * r0 + up * y1, d1 * r0 + up * y1, d1 * R + up * y1, d0 * R + up * y1, up, c.lightened(0.05))
		var t0 := v(-d0.z, 0, d0.x); q(m, d0 * r0 + up * y0, d0 * R + up * y0, d0 * R + up * y1, d0 * r0 + up * y1, -t0, c.darkened(0.4)); var t1 := v(-d1.z, 0, d1.x); q(m, d1 * r0 + up * y0, d1 * R + up * y0, d1 * R + up * y1, d1 * r0 + up * y1, t1, c.darkened(0.4))

# cloth between two edges, waving, seen from both sides; col(u, v) gives each patch's colour
static func cloth(m: ML, f: Callable, nu: int, nv: int, col: Callable) -> void:
	for i in nu:
		for j in nv:
			var a: Vector3 = f.call(float(i) / nu, float(j) / nv); var b: Vector3 = f.call(float(i + 1) / nu, float(j) / nv); var c: Vector3 = f.call(float(i + 1) / nu, float(j + 1) / nv); var d: Vector3 = f.call(float(i) / nu, float(j + 1) / nv)
			var k: Color = m.jit(col.call((i + 0.5) / nu, (j + 0.5) / nv), 0.018); var n := (b - a).cross(c - a).normalized() * 0.12
			m.quad(a + n, b + n, c + n, d + n, k); m.quad(d - n, c - n, b - n, a - n, k.darkened(0.12))

static func pennant(m: ML, x: float, y: float, w: float, hh: float) -> void:
	var fl := func(u: float, t: float) -> Vector3: return v(x + u * w, y + hh * (0.5 + (t - 0.5) * (1.0 - u * 0.72)) - u * 0.6, sin(u * 5.0) * w * 0.09)
	cloth(m, fl, 6, 3, func(_u: float, t: float) -> Color: return C("#e0b840") if absf(t - 0.5) < 0.17 else C("#b03426"))

static func palH() -> ML:
	var m := ML.new(401); var bark := [C("#76543a"), C("#6a4a30"), C("#80603f"), C("#5e402a")]
	for i in 8:
		var x := -21.0 + i * 6.0; var hh := 32.0 + (i % 3) * 2 + m.rng.randf_range(-0.6, 0.6); var lean := m.rng.randf_range(-0.35, 0.35); var z := m.rng.randf_range(-0.35, 0.35); var r := m.rng.randf_range(3.05, 3.35)
		var P: Array = []; var R: Array = []; var cs: Array = []
		for k in 6: P.append(v(x + lean * k / 5.0, hh * k / 5.0, z)); R.append(r * (1.06 if k == 0 else 1.0))
		for k in 3: cs.append(bark[(i + k) % 4])
		m.pole(P, R, 9, cs, 0.74, false)
		m.pole([v(x + lean, hh, z), v(x + lean, hh + 3.0, z), v(x + lean, hh + 6.2, z)], [r * 0.97, r * 0.56, 0.2], 9, [C("#a8804e"), C("#b48c58"), C("#9a7244")], 0.9) # the axe-cut point
		if i % 3 == 1: # a knot, where a branch was
			var ky := 9.0 + i * 1.7; m.orb(v(x + 0.8, ky, z + r * 0.94), v(1.0, 1.3, 0.4), C("#4a301c"), false, 0)
		if i % 2 == 0: m.clump(v(x + 2.6, 0.5, z + 2.6), 2.1, 0.55, [C("#5a4630"), C("#6a5438"), C("#4c3a26")], v(x, 0, 0), 3.0, 1, 0.3)
		elif i % 4 == 1: for g in 4: m.spike(v(x + g * 0.7 - 1, 0, 3.4), v(x + g * 1.3 - 2, 3.4 - absf(g - 1.5) * 0.7, 4.2), 0.4, 3, C("#3f6a28"), C("#6a9a40"))
		for y in [18.0, 27.5]: # lashed to the rails
			for w in 2: m.pole([v(x + lean * 0.6, y - 0.9 + w * 1.2, z), v(x + lean * 0.6, y - 0.1 + w * 1.2, z)], [r * 1.2, r * 1.2], 9, [C("#c0a878"), C("#a89064")], 0.85, false)
	for y in [16.0, 26.0]: beam(m, v(-24, y + 2, -3.9), v(24, y + 2, -3.9), 3.0, C("#5e4229"), 8)
	return m

static func tower() -> ML:
	var m := ML.new(402); var w0 := C("#644630"); var w1 := C("#7e5c3a")
	for x in [-11.0, 11.0]:
		for z in [-11.0, 11.0]: beam(m, v(x * 1.08, 0, z * 1.08), v(x, 66, z), 3.8, w0, 8); m.clump(v(x * 1.1, 0.8, z * 1.1), 4.0, 0.5, [C("#6e6a62"), C("#7e7a70"), C("#8c887c")], v(x, 0, z), 4.0, 1, 0.3)
	for s in [-1.0, 1.0]: # braces on all four sides
		for r in 2:
			var y0 := 6.0 + r * 23.0; var y1 := y0 + 21.0
			beam(m, v(-11.4, y0, s * 12.2), v(11.4, y1, s * 12.2), 1.5, w1, 4); beam(m, v(11.4, y0, s * 11.4), v(-11.4, y1, s * 11.4), 1.5, w1, 4); beam(m, v(s * 12.2, y0, -11.4), v(s * 12.2, y1, 11.4), 1.5, w1, 4); beam(m, v(s * 11.4, y0, 11.4), v(s * 11.4, y1, -11.4), 1.5, w1, 4)
		for y in [28.0]: beam(m, v(-12, y, s * 11.8), v(12, y, s * 11.8), 2.2, w0, 4); beam(m, v(s * 11.8, y, -12), v(s * 11.8, y, 12), 2.2, w0, 4)
	for d in [-1.0, 1.0]: beam(m, v(d * 3.4, 0, 17.5), v(d * 3.4, 56, 13.4), 1.2, w1, 6) # the ladder
	for i in 11: beam(m, v(-3.4, 4 + i * 4.9, 17.2 - i * 0.36), v(3.4, 4 + i * 4.9, 17.2 - i * 0.36), 0.9, C("#96703f"), 1)
	for i in 8: m.box(v(-15.6 + i * 3.92, 54.6, -15.6), v(-12.0 + i * 3.92, 57.2, 15.6), m.jit(C("#84603a"), 0.05)) # the floor
	for z in [-14.0, 14.0]: beam(m, v(-15.4, 53.6, z), v(15.4, 53.6, z), 2.2, w0, 5); beam(m, v(z, 53.4, -15.4), v(z, 53.4, 15.4), 2.0, w0, 5)
	for i in 8: # the parapet: upright boards, a rail over them
		var x := -13.2 + i * 3.77; var t: float = 65.0 + (0.9 if i % 2 == 0 else 0.0)
		for s in [-1.0, 1.0]: m.box(v(x - 1.6, 57, s * 14.6 - 0.5), v(x + 1.6, t, s * 14.6 + 0.5), m.jit(C("#76552f") if i % 2 == 0 else C("#6a4b2c"), 0.03)); m.box(v(s * 14.6 - 0.5, 57, x - 1.6), v(s * 14.6 + 0.5, t, x + 1.6), m.jit(C("#76552f") if i % 2 == 0 else C("#6a4b2c"), 0.03))
	for s in [-1.0, 1.0]: beam(m, v(-15.4, 62.4, s * 15.4), v(15.4, 62.4, s * 15.4), 1.3, w1, 5); beam(m, v(s * 15.4, 62.4, -15.4), v(s * 15.4, 62.4, 15.4), 1.3, w1, 5)
	for x in [-13.0, 13.0]: for z in [-13.0, 13.0]: beam(m, v(x, 57, z), v(x, 71, z), 2.0, w0, 2)
	var rc := [C("#7a3e2c"), C("#6c3526"), C("#884834"), C("#743a2c")]; var E := 18.0; var y0 := 69.0; var tp := v(0, 86, 0) # the roof
	for s in [-1.0, 1.0]: shingles(m, v(-E, y0, s * E), v(E, y0, s * E), tp + v(-0.5, 0, s * 0.5), tp + v(0.5, 0, s * 0.5), 6, 4.4, rc, v(0, 0.5, s)); shingles(m, v(s * E, y0, -E), v(s * E, y0, E), tp + v(s * 0.5, 0, -0.5), tp + v(s * 0.5, 0, 0.5), 6, 4.4, rc, v(s, 0.5, 0))
	for x in [-1.0, 1.0]: for z in [-1.0, 1.0]: beam(m, v(x * (E + 0.5), y0 + 0.4, z * (E + 0.5)), tp + v(0, 0.8, 0), 1.3, C("#54291e"), 5)
	q(m, v(-E, y0 - 0.3, -E), v(E, y0 - 0.3, -E), v(E, y0 - 0.3, E), v(-E, y0 - 0.3, E), v(0, -1, 0), C("#3a2618"))
	m.pole([v(0, 85, 0), v(0, 97, 0)], [0.7, 0.5], 6, [C("#4a3524")], 1.0); m.orb(v(0, 97.6, 0), v(1, 1, 1), C("#e0b840")); pennant(m, 0.6, 90.0, 11.0, 6.0)
	m.box(v(-0.2, 65.4, 15.6), v(0.2, 69, 16.0), C("#2a2a2e")); m.orb(v(0, 64.0, 16.4), v(1.4, 1.8, 1.4), C("#ffd070"), true)
	return m

static func tent() -> ML:
	var m := ML.new(403); var cv := [C("#e2d6ba"), C("#d2c4a4"), C("#dcceb0"), C("#cbbc9a")]; var red := [C("#a83a2a"), C("#b6442f")]; var n := 16; var R := 18.0; var T := 28.5
	var pt := func(a: float, y: float) -> Vector3: # low walls, then a roof that sags a little to the pole
		var r := R if y <= 0.0 else (lerpf(R, R - 0.8, y / 7.5) if y < 7.5 else (R + 0.9) * pow((T - y) / (T - 7.5), 1.12) + 0.5); return v(cos(a) * r, y, sin(a) * r)
	var ys := [0.0, 7.5, 12.0, 17.0, 22.0, T]
	for k in n:
		var a0 := TAU * (k - 0.5) / n + PI / 2; var a1 := a0 + TAU / n; var out := v(cos((a0 + a1) / 2), 0.4, sin((a0 + a1) / 2)); var door := k == 0
		for j in 5:
			if door and j < 2: continue
			q(m, pt.call(a0, ys[j]), pt.call(a1, ys[j]), pt.call(a1, ys[j + 1]), pt.call(a0, ys[j + 1]), out, m.jit(cv[(k + (j / 2)) % 2 + (2 if j == 0 else 0)], 0.018))
		if not door: # a red scalloped valance under the eave
			for e in 2:
				var b0 := lerpf(a0, a1, e * 0.5); var b1 := lerpf(a0, a1, e * 0.5 + 0.5); var p0: Vector3 = pt.call(b0, 7.6); var p1: Vector3 = pt.call(b1, 7.6); var o2 := v(out.x, 0, out.z) * 0.9
				var c: Color = red[(k + e) % 2]; q(m, p0 + o2 + v(0, 0.5, 0), p1 + o2 + v(0, 0.5, 0), p1 + o2 - v(0, 1.8, 0), p0 + o2 - v(0, 1.8, 0), out, c); var lw := (p0 + p1) / 2 + o2 - v(0, 3.4, 0)
				if (p1 - p0).cross(lw - p0).dot(out) > 0: m.tri(p0 + o2 - v(0, 1.8, 0), p1 + o2 - v(0, 1.8, 0), lw, c)
				else: m.tri(p1 + o2 - v(0, 1.8, 0), p0 + o2 - v(0, 1.8, 0), lw, c)
		if k % 2 == 1: # seams, ropes and pegs
			var ar := a0; var tp: Vector3 = pt.call(ar, 8.2); var gr := v(cos(ar) * 25.5, 0.3, sin(ar) * 25.5); m.pole([tp, gr], [0.22, 0.22], 4, [C("#c8b88c")], 1.0); beam(m, gr + v(0, -0.3, 0), gr + v(cos(ar) * 0.8, 2.6, sin(ar) * 0.8), 0.8, C("#6a4a2a"), 1)
	var zd := R * 0.95; m.quad(v(-3.6, 0, zd - 2.5), v(3.6, 0, zd - 2.5), v(3.0, 13, zd - 6), v(-3.0, 13, zd - 6), C("#241a12")) # dark inside, its flaps tied back
	for s in [-1.0, 1.0]: q(m, v(s * 3.6, 0, zd + 0.3), v(s * 6.6, 0, zd + 1.6), v(s * 5.2, 7, zd + 0.8), v(s * 3.2, 7.4, zd - 0.6), v(0, 0, 1), cv[1]); q(m, v(s * 3.2, 7.4, zd - 0.6), v(s * 5.2, 7, zd + 0.8), v(s * 3.2, 12.6, zd - 4.0), v(s * 2.4, 12.6, zd - 4.4), v(0, 0.3, 1), cv[2]); m.box(v(s * 4.4 - 0.9, 6.2, zd + 0.2), v(s * 4.4 + 0.9, 7.4, zd + 1.5), red[0])
	m.turned([27.4, 28.2, 29.6], [2.4, 2.0, 0.4], 10, [red[0], red[1]]); m.pole([v(0, 28, 0), v(0, 37, 0)], [0.6, 0.45], 6, [C("#5e4229")], 1.0); m.orb(v(0, 37.5, 0), v(0.9, 0.9, 0.9), C("#e0b840")); pennant(m, 0.5, 31.6, 8.0, 5.0); return m

static func dummy() -> ML:
	var m := ML.new(404); var st := [C("#d8b468"), C("#c8a050"), C("#e4c47c"), C("#b88e44")]; var sk := [C("#c0a274"), C("#b2946a"), C("#caae82")]; var wd := C("#6c4c2e")
	beam(m, v(0, 0, 0), v(0, 32, 0), 3.0, wd, 5); beam(m, v(-13, 23.4, 0), v(13, 23.4, 0), 2.4, wd, 5); for a in 4: beam(m, v(cos(a * PI / 2 + 0.8) * 7, 0.6, sin(a * PI / 2 + 0.8) * 7), v(0, 6.5, 0), 1.5, C("#7c5a36"), 2)
	m.turned([12.5, 14, 18, 23, 26.6, 28.4], [4.2, 6.2, 6.9, 6.7, 4.8, 2.2], 12, sk, 0.86) # a stuffed sack
	for y in [15.6, 26.2]: m.turned([y, y + 0.5, y + 1.1], [6.0 if y < 20 else 5.1, 6.9 if y < 20 else 5.6, 6.0 if y < 20 else 5.0], 12, [C("#8a6c40")], 0.88)
	for i in 22: # straw out of the bottom, the neck and the sleeves
		var a := i * 2.4; m.spike(v(cos(a) * 3.6, 13.2, sin(a) * 3.2), v(cos(a) * 6.2, 8.6 + (i % 3), sin(a) * 5.6), 0.55, 3, st[i % 4], st[(i + 1) % 4])
		if i < 12: m.spike(v(cos(a) * 1.8, 28, sin(a) * 1.8), v(cos(a) * 4.6, 28.2 + (i % 3) * 0.6, sin(a) * 4.4), 0.5, 3, st[i % 4], st[(i + 2) % 4])
	for s in [-1.0, 1.0]:
		m.xf = Transform3D(Sculpt.turn(0, 0, s * PI / 2), v(0, 23.4, 0)); m.turned([-10.4, -9.6, -5.0], [2.0, 2.5, 3.1], 9, sk); m.xf = Transform3D.IDENTITY
		for i in 9: var a := i * TAU / 9; m.spike(v(s * 9.8, 23.4 + cos(a) * 1.4, sin(a) * 1.4), v(s * (13.0 + (i % 3) * 0.7), 23.2 + cos(a) * 2.9, sin(a) * 2.9), 0.55, 3, st[i % 4], st[(i + 1) % 4])
	for r in [[4.0, C("#e8dcc0"), 0.0], [2.8, C("#b03426"), 0.25], [1.4, C("#e8dcc0"), 0.5], [0.6, C("#b03426"), 0.7]]: # the target on its chest
		for k in 14: var a0 := TAU * k / 14; var a1 := TAU * (k + 1) / 14; m.tri(v(0, 20, 7.0 + r[2]), v(cos(a0) * r[0], 20 + sin(a0) * r[0], 6.7 + r[2]), v(cos(a1) * r[0], 20 + sin(a1) * r[0], 6.7 + r[2]), r[1])
	m.orb(v(0, 33.8, 0), v(4.7, 5.1, 4.5), sk[2], false, 2); m.turned([28.8, 29.4, 30.2], [2.6, 3.2, 2.8], 9, [C("#8a6c40")])
	for s in [-1.0, 1.0]: beam(m, v(s * 1.8 - 0.9, 35.4, 4.1), v(s * 1.8 + 0.9, 33.8, 4.3), 0.45, C("#2e2018"), 1); beam(m, v(s * 1.8 + 0.9, 35.4, 4.1), v(s * 1.8 - 0.9, 33.8, 4.3), 0.45, C("#2e2018"), 1)
	beam(m, v(-1.9, 31.5, 4.1), v(1.9, 31.5, 4.1), 0.4, C("#2e2018"), 1); for i in 4: beam(m, v(-1.5 + i, 30.9, 4.0), v(-1.5 + i, 32.1, 4.25), 0.3, C("#2e2018"), 1)
	m.turned([36.2, 36.8, 38.6, 40.0, 40.4], [5.4, 5.0, 4.0, 1.8, 0.0], 12, [C("#6e727c"), C("#8a8e98"), C("#9498a2"), C("#a2a6b0")]) # a dented pot of a helmet
	for a in [[v(1.4, 21.2, 6.4), v(5.4, 24.6, 14.5)], [v(-3.0, 17.6, 5.6), v(-7.2, 20.4, 12.8)]]: # arrows
		m.pole([a[0], a[1]], [0.32, 0.32], 5, [C("#b08a54")], 1.0); var t: Vector3 = (a[1] - a[0]).normalized(); for k in 3: var u := t.cross(v(0, 1, 0)).rotated(t, k * TAU / 3) * 1.1; m.tri(a[1] - t * 2.4, a[1] + u, a[1], C("#e8e4dc")); m.tri(a[1] - t * 2.4, a[1], a[1] + u, C("#c03a2a"))
	return m

const LION := ["............", ".#..##..#...", ".##.##.##...", ".########...", "..######....", "..#.##.#....", "..######....", "...####.....", "....##......", "............"]

static func flag() -> ML:
	var m := ML.new(405); stones(m, 0, 2.2, 0.3, 6.6, 9, 0.0, [C("#7a766c"), C("#8a867a"), C("#6e6a62")]); stones(m, 2.2, 4.2, 0.3, 4.4, 7, 0.4, [C("#8a867a"), C("#96928a")])
	m.pole([v(0, 0, 0), v(0, 24, 0), v(0, 48, 0), v(0, 71, 0)], [1.5, 1.3, 1.15, 1.0], 8, [C("#6c4c30"), C("#7a583a")], 0.8); for y in [16.0, 34.0, 47.2, 68.6]: m.turned([y, y + 0.3, y + 1.4, y + 1.7], [1.2, 1.75, 1.75, 1.2], 8, [C("#b8963a"), C("#d8b44a")])
	m.orb(v(0, 72.6, 0), v(1.5, 1.5, 1.5), C("#e0b840")); m.spike(v(0, 73.6, 0), v(0, 77.4, 0), 0.9, 6, C("#c89c30"), C("#f0d070")); beam(m, v(-1, 68.8, 0), v(27, 68.8, 0), 0.9, C("#6c4c30"), 5)
	var f := func(u: float, t: float) -> Vector3: return v(1.4 + u * 25.0, 68.2 - (1.0 - t) * (20.0 + 4.0 * (1.0 - absf(u - 0.5) * 2.0)), sin(u * 7.0 + (1.0 - t) * 1.6) * (0.5 + (1.0 - t) * 1.5))
	cloth(m, f, 16, 14, func(u: float, t: float) -> Color: # a gold crowned shield on red, with a gold hem
		if u < 0.065 or u > 0.935 or t > 0.93 or t < 0.072: return C("#dcb040")
		var gx := int((u - 0.18) / 0.64 * 10.0); var gy := int((0.88 - t) / 0.74 * 10.0)
		if gx >= 0 and gx < 10 and gy >= 0 and gy < 10 and (LION[gy] as String)[gx] == "#": return C("#f0cc58")
		return C("#a8301f").darkened(0.12 * (1.0 - t)))
	m.pole([v(0.9, 69, 0.6), v(1.5, 40, 1.0), v(1.2, 12, 1.2)], [0.18, 0.18, 0.18], 4, [C("#d8c8a0")], 1.0); return m

static func rack() -> ML:
	var m := ML.new(406); var w := C("#644630"); var st := C("#c4c8d2"); var sd := C("#8e939e")
	for s in [-1.0, 1.0]: beam(m, v(s * 17, 0, 0), v(s * 17, 27, 0), 2.6, w, 4); beam(m, v(s * 17, 1.0, -7), v(s * 17, 1.0, 8), 2.2, w, 3); beam(m, v(s * 17, 1.6, -6), v(s * 17, 13, 0), 1.4, w, 2); beam(m, v(s * 17, 1.6, 7), v(s * 17, 13, 0), 1.4, w, 2)
	beam(m, v(-18.4, 21.6, -0.6), v(18.4, 21.6, -0.6), 2.4, C("#7a5636"), 7); beam(m, v(-18.4, 6.4, 1.6), v(18.4, 6.4, 1.6), 2.0, C("#7a5636"), 7)
	for i in 6:
		var x := -13.0 + i * 5.2; m.box(v(x - 1.9, 20.4, 0.6), v(x - 1.2, 22.8, 2.2), C("#4e3622")); m.box(v(x + 1.2, 20.4, 0.6), v(x + 1.9, 22.8, 2.2), C("#4e3622"))
		if i == 1 or i == 4: # a sword, point down
			m.plate([Vector2(x - 0.95, 23), Vector2(x + 0.95, 23), Vector2(x + 0.85, 9.4), Vector2(x, 7.2), Vector2(x - 0.85, 9.4)], 1.7, 2.0, st, 0.35, false, sd); m.box(v(x - 3.0, 23, 1.0), v(x + 3.0, 24.2, 2.6), C("#c8a040")); m.pole([v(x, 24.2, 1.8), v(x, 28.4, 1.8)], [0.65, 0.6], 6, [C("#5a2a20"), C("#6c3426")], 1.0); m.orb(v(x, 29.2, 1.8), v(1.1, 1.1, 1.1), C("#c8a040"))
		elif i == 2: # a halberd
			m.pole([v(x, 6.8, 1.7), v(x, 38, 1.7)], [0.65, 0.6], 6, [C("#8a6440"), C("#7a5636")], 1.0); m.spike(v(x, 37, 1.7), v(x, 44, 1.7), 0.95, 4, sd, st); m.plate([Vector2(x + 0.3, 32.5), Vector2(x + 4.8, 30.6), Vector2(x + 5.6, 34.6), Vector2(x + 4.4, 38.4), Vector2(x + 0.3, 36.6)], 1.4, 2.0, st, 0.0, false, sd); m.plate([Vector2(x - 0.3, 33.4), Vector2(x - 3.4, 34.2), Vector2(x - 0.3, 36)], 1.4, 2.0, sd)
		else: # a spear
			m.pole([v(x, 6.8, 1.7), v(x, 34, 1.7)], [0.6, 0.55], 6, [C("#96703f"), C("#86623a")], 1.0); m.plate([Vector2(x - 0.6, 33.4), Vector2(x + 0.6, 33.4), Vector2(x + 1.7, 36.2), Vector2(x, 41.4), Vector2(x - 1.7, 36.2)], 1.55, 1.85, st, 0.45, false, sd); m.box(v(x - 0.9, 32.2, 0.9), v(x + 0.9, 33.5, 2.5), C("#a83a2a"))
	for s in [[-9.0, C("#a8301f"), C("#e0b840")], [9.6, C("#2f4f86"), C("#d8dce4")]]: # two shields leaning on it
		m.xf = Transform3D(Sculpt.turn(PI / 2 - 0.32, 0, 0), v(s[0], 6.4, 6.6)); m.turned([-0.1, 0.0, 0.5, 0.9], [0.0, 6.1, 6.1, 5.2], 16, [C("#6a4c30"), C("#7c808a"), C("#9a9ea8")]); m.turned([0.9, 1.3, 1.7], [5.2, 3.4, 1.8], 16, [s[1], (s[1] as Color).lightened(0.08)]); m.turned([1.6, 2.6, 3.0], [1.8, 1.2, 0.0], 10, [s[2]]); for k in 4: var a := k * PI / 2; m.box(v(cos(a) * 3.4 - 0.5 - absf(cos(a)) * 1.3, 1.0, sin(a) * 3.4 - 0.5 - absf(sin(a)) * 1.3), v(cos(a) * 3.4 + 0.5 + absf(cos(a)) * 1.3, 1.65, sin(a) * 3.4 + 0.5 + absf(sin(a)) * 1.3), s[2])
		m.xf = Transform3D.IDENTITY
	return m

static func well() -> ML:
	var m := ML.new(407); var sc := [C("#8e8678"), C("#9c9486"), C("#7e776a"), C("#a49c8c")]; var w := C("#644630")
	for r in 3: stones(m, r * 3.4, r * 3.4 + 3.4, 11.0, 14.0, 13, 0.5 * (r % 2), sc)
	stones(m, 10.2, 12.4, 10.4, 15.0, 12, 0.25, [C("#aaa292"), C("#b4ac9c"), C("#a09888")])
	for k in 16:
		var d0 := v(cos(TAU * k / 16), 0, sin(TAU * k / 16)); var d1 := v(cos(TAU * (k + 1) / 16), 0, sin(TAU * (k + 1) / 16)); var up := v(0, 8.4, 0)
		m.tri(up, up + d1 * 5.6, up + d0 * 5.6, m.jit(C("#4a86a6"), 0.02)); q(m, up + d0 * 5.6, up + d1 * 5.6, up + d1 * 11.2, up + d0 * 11.2, v(0, 1, 0), m.jit([C("#2f5f82"), C("#3f7898")][k % 2], 0.02))
	for s in [-1.0, 1.0]: beam(m, v(s * 12.4, 6, 0), v(s * 12.4, 38, 0), 2.4, w, 5); beam(m, v(s * 12.4, 30, 0), v(s * 12.4, 37.4, 6.6), 1.5, w, 2); beam(m, v(s * 12.4, 30, 0), v(s * 12.4, 37.4, -6.6), 1.5, w, 2); beam(m, v(s * 13, 36.8, -10.5), v(s * 13, 36.8, 10.5), 1.6, w, 3); beam(m, v(s * 13, 37, 9.5), v(s * 13, 46.4, 0), 1.5, w, 2); beam(m, v(s * 13, 37, -9.5), v(s * 13, 46.4, 0), 1.5, w, 2)
	var rc := [C("#80483a"), C("#744032"), C("#8c5242"), C("#6a3a2e")]
	for s in [-1.0, 1.0]: shingles(m, v(-17, 35.6, s * 12.4), v(17, 35.6, s * 12.4), v(-17, 46.8, 0), v(17, 46.8, 0), 5, 4.2, rc, v(0, 1, s)); q(m, v(-17, 35.2, s * 12.4), v(17, 35.2, s * 12.4), v(17, 46.2, 0), v(-17, 46.2, 0), v(0, -1, -s), C("#4a3222"))
	beam(m, v(-17.4, 47.4, 0), v(17.4, 47.4, 0), 1.8, C("#5a3024"), 6)
	m.pole([v(-15, 27, 0), v(15.6, 27, 0)], [0.8, 0.8], 7, [C("#7a5636")], 1.0); m.pole([v(-5, 27, 0), v(5, 27, 0)], [2.2, 2.2], 10, [C("#c8b484"), C("#b09a6a")], 1.0, true); beam(m, v(15.6, 27, 0), v(15.6, 22.4, 1.6), 0.9, C("#50545c"), 1); beam(m, v(15.4, 22.4, 1.6), v(19, 22.4, 1.6), 1.0, C("#8a6440"), 1) # the windlass
	m.pole([v(1.4, 25, 2.0), v(1.4, 19.4, 2.2)], [0.3, 0.3], 5, [C("#c8b484")], 1.0); m.xf = Transform3D(Basis.IDENTITY, v(1.4, 11.8, 2.2)); m.turned([0, 2.6, 5.2], [2.2, 2.7, 3.0], 10, [C("#8a6440"), C("#7a5636")]); m.turned([5.2, 4.6, 4.59], [3.0, 2.6, 0.0], 10, [C("#5a3e26"), C("#3f7898")]); for y in [0.9, 3.8]: m.turned([y, y + 0.7], [2.55 + y * 0.12, 2.6 + y * 0.12], 10, [C("#4c5058")])
	for s in [-1.0, 1.0]: beam(m, v(s * 2.8, 5.0, 0), v(0, 7.8, 0), 0.4, C("#4c5058"), 1)
	m.xf = Transform3D.IDENTITY; for i in 9: var a := i * 0.72 + 0.3; m.clump(v(cos(a) * 14.6, 0.6, sin(a) * 14.6), 1.8 + (i % 3) * 0.4, 0.6, [C("#4e7a34"), C("#5e8e40"), C("#7a766c")], v(cos(a) * 14, 0, sin(a) * 14), 2.0, 1, 0.3)
	return m

static func gpost() -> ML:
	var m := ML.new(408); var bk := [C("#76543a"), C("#6a4a30"), C("#80603f")]
	stones(m, 0, 3.4, 5.5, 10.4, 10, 0.0, [C("#7a766c"), C("#8a867a"), C("#6e6a62")]); stones(m, 3.4, 6.0, 5.5, 9.2, 9, 0.5, [C("#8a867a"), C("#96928a")])
	var P: Array = []; var R: Array = []
	for k in 8: P.append(v(0, 2.0 + k * 7.15, 0)); R.append(7.7 - k * 0.1)
	m.pole(P, R, 12, bk, 0.7, false)
	for y in [11.0, 30.0, 47.6]: m.turned([y, y + 0.3, y + 2.7, y + 3.0], [7.4, 8.2, 8.1, 7.3], 12, [C("#3c3f47"), C("#4c5058"), C("#3c3f47")]); for k in 6: var a := k * TAU / 6 + 0.26; m.orb(v(cos(a) * 8.2, y + 1.5, sin(a) * 8.2), v(0.7, 0.7, 0.7), C("#8a8e98"), false, 0)
	m.turned([51.6, 52.6, 54.4, 55.0], [7.6, 9.2, 9.0, 7.6], 12, [C("#8a6440"), C("#96703f")]); m.pole([v(0, 54.6, 0), v(0, 58, 0), v(0, 62.4, 0)], [7.4, 4.0, 0.3], 12, [C("#a8804e"), C("#b48c58"), C("#9a7244")], 0.95)
	m.plate([Vector2(-3.4, 28.6), Vector2(-3.4, 21.5), Vector2(0, 17.4), Vector2(3.4, 21.5), Vector2(3.4, 28.6)], 7.0, 8.2, C("#a8301f"), 0.5, false, C("#dcb040")); m.plate([Vector2(-1.6, 26.8), Vector2(-1.9, 23.4), Vector2(1.9, 23.4), Vector2(1.6, 26.8), Vector2(0.8, 25.2), Vector2(0, 27.4), Vector2(-0.8, 25.2)], 8.7, 9.6, C("#f0cc58")) # the town's shield, a crown on it
	beam(m, v(0, 45.8, 7), v(0, 45.8, 12.8), 1.1, C("#3c3f47"), 1); beam(m, v(0, 41.4, 7.4), v(0, 45.4, 11.6), 0.8, C("#3c3f47"), 1); beam(m, v(0, 45.6, 11.8), v(0, 43.4, 11.8), 0.4, C("#2e3036"), 1) # the lantern on its bracket
	m.xf = Transform3D(Basis.IDENTITY, v(0, 0, 11.8)); m.turned([42.0, 43.6], [2.7, 0.4], 6, [C("#3c3f47")]); m.turned([37.4, 38.2], [2.2, 2.3], 6, [C("#3c3f47")]); m.orb(v(0, 40.1, 0), v(1.75, 2.0, 1.75), C("#ffd468"), true); for k in 6: var a := k * TAU / 6; beam(m, v(cos(a) * 2.2, 37.8, sin(a) * 2.2), v(cos(a) * 2.2, 42.2, sin(a) * 2.2), 0.42, C("#3c3f47"), 1)
	m.xf = Transform3D.IDENTITY; return m
