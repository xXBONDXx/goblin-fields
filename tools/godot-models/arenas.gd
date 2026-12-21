# The dungeons (list 15): floor patches and floor pieces (flr_*), walls and standing props (arn_*).
# A floor patch lies flat (x across, z down the screen, y is relief) and repeats: what crosses one edge comes back in at the
# other. The game paints them from above, lit from the north-west (src/3d/floors.js). Greys: 0.75 = the floor's own colour.
# Slots: 1 the floor's stone, 2 its joints or dark, 3 its accent.
class_name Arenas
extends RefCounted

const FLOORS := ["flag", "slab", "ashlar", "grass", "dirt", "facet", "ice", "planks", "plate",
	"crack", "lava", "pool", "water", "drift", "web", "root", "moss", "leaves", "coins", "rubble", "grave", "glyph", "vein",
	"mleaf", "msun", "mrune", "mring", "mcomp", "pad", "ring", "star"]
const PIECES := ["wfence", "wstone", "wrock", "wice", "wroots", "welf", "wforge", "wsand", "whollow", "whoard", "wpost", "torch", "banner",
	"lrock", "dtree", "brz", "spk", "epil", "ecrys", "danv", "dpil", "dvat", "vobl", "vmir", "hpil", "hbrz", "hdchest", "hdgold", "hdmast",
	"kwall", "kpost", "ktorch", "kstairs", "kdown", "kdoor", "kchest"]

static func v(x: float, y: float, z: float) -> Vector3: return Vector3(x, y, z)
static func C(s: String) -> Color: return Color(s)
static func g(k: float) -> Color: return Color(k, k, k)
static func rr(m: ML, a: float, b: float) -> float: return m.rng.randf_range(a, b)
static func up(m: ML, a: Vector3, b: Vector3, c: Vector3, col: Color, gl: bool = false) -> void:
	if (b - a).cross(c - a).y < 0: m.tri(a, c, b, col, gl)
	else: m.tri(a, b, c, col, gl)
static func upq(m: ML, a: Vector3, b: Vector3, c: Vector3, d: Vector3, col: Color, gl: bool = false) -> void:
	up(m, a, b, c, col, gl); up(m, a, c, d, col, gl)

# lengths that add up to w
static func cuts(m: ML, w: float, a: float, b: float) -> Array:
	var n := maxi(1, int(round(w / ((a + b) * 0.5)))); var L: Array = []; var s := 0.0
	for i in n:
		var q := rr(m, a, b); L.append(q); s += q
	for i in n: L[i] = L[i] * w / s
	return L

# one paving stone: a worn top (four pieces round a middle, corners knocked off here and there) and sloping sides
static func paver(m: ML, x0: float, z0: float, x1: float, z1: float, e: float, h: float, k: float, rough: float) -> void:
	var o: Array = []; var cs := [[x0, z0, 1.0, 1.0], [x1, z0, -1.0, 1.0], [x1, z1, -1.0, -1.0], [x0, z1, 1.0, -1.0]]
	for i in 4:
		var q: Array = cs[i]; var chip := rr(m, 0.6, 1.6) if m.rng.randf() > 0.22 else rr(m, 2.4, 5.0) * rough
		var a := Vector2(q[0] + q[2] * chip, q[1]); var b := Vector2(q[0], q[1] + q[3] * chip)
		if i % 2 == 0: o.append(b); o.append(a)
		else: o.append(a); o.append(b)
	var mid := v((x0 + x1) * 0.5 + rr(m, -2, 2), h + rr(m, -0.25, 0.3) * rough, (z0 + z1) * 0.5 + rr(m, -2, 2)); var n := o.size(); var inn: Array = []
	for p in o:
		var d: Vector2 = (Vector2(mid.x, mid.z) - (p as Vector2)).normalized() * e * 1.35
		inn.append(v(p.x + d.x, h + rr(m, -0.16, 0.16) * rough, p.y + d.y))
	for i in n:
		var a: Vector2 = o[i]; var b: Vector2 = o[(i + 1) % n]
		up(m, inn[i], inn[(i + 1) % n], mid, m.jit(g(k), 0.012))
		upq(m, v(a.x, 0, a.y), v(b.x, 0, b.y), inn[(i + 1) % n], inn[i], g(k * 0.97))

# rows of paving stones; every row starts somewhere else, and wraps round
static func rows(seed_: int, w: float, hs: Array, a: float, b: float, gap: float, e: float, h: float, amt: float, rough: float) -> ML:
	var m := ML.new(seed_); m.slot = 1; var z := 0.0
	for r in hs.size():
		var x := rr(m, 0, w); var L := cuts(m, w, a, b)
		for q: float in L:
			var k := 0.75 * (1.0 + rr(m, -amt, amt)); var y := h * rr(m, 0.7, 1.15); var sd := m.rng.state
			var xs := fmod(x, w)
			for off: float in [0.0, -w]:
				if xs + off + q > 0 and xs + off < w:
					m.rng.state = sd; paver(m, xs + off + gap, z + gap, xs + off + q - gap, z + (hs[r] as float) - gap, e, y, k, rough)
			x += q
		z += hs[r] as float
	m.slot = 0
	return m

static func flag() -> ML: return rows(1501, 144, [24, 28, 22, 26, 20, 24], 26, 44, 0.7, 1.1, 1.3, 0.075, 1.0)
static func slab() -> ML: return rows(1502, 192, [48, 48, 48, 48], 47, 49, 0.8, 1.6, 1.6, 0.06, 1.0)
static func ashlar() -> ML: return rows(1503, 192, [38.4, 38.4, 38.4, 38.4, 38.4], 58, 70, 0.6, 1.2, 1.2, 0.05, 0.5)

# a net of points that wraps, each cell two triangles: earth, rock, ice
static func net(m: ML, w: float, n: int, jx: float, amp: float, col: Callable) -> void:
	var P: Array = []
	for j in n:
		var row: Array = []
		for i in n: row.append(v((i + rr(m, -jx, jx)) * w / n, rr(m, 0, amp), (j + rr(m, -jx, jx)) * w / n))
		P.append(row)
	var at := func(i: int, j: int) -> Vector3: return (P[posmod(j, n)][posmod(i, n)] as Vector3) + v(floorf(float(i) / n) * w, 0, floorf(float(j) / n) * w)
	for j in range(-1, n + 1):
		for i in range(-1, n + 1):
			var s := posmod(j, n) * n + posmod(i, n); var a: Vector3 = at.call(i, j); var b: Vector3 = at.call(i + 1, j); var c: Vector3 = at.call(i + 1, j + 1); var d: Vector3 = at.call(i, j + 1)
			if s * 7 % 3 == 0: up(m, a, b, d, col.call(s * 2, a, b, d)); up(m, b, c, d, col.call(s * 2 + 1, b, c, d))
			else: up(m, a, b, c, col.call(s * 2, a, b, c)); up(m, a, c, d, col.call(s * 2 + 1, a, c, d))

static func h01(s: int) -> float: return fposmod(sin(s * 12.9898) * 43758.5453, 1.0)

static func facet() -> ML:
	var m := ML.new(1505); m.slot = 1
	net(m, 160, 9, 0.38, 3.4, func(s: int, _a: Vector3, _b: Vector3, _c: Vector3) -> Color: return g(0.75 * (0.93 + h01(s) * 0.12)))
	# loose chips
	for i in 34:
		var x := rr(m, 4, 156); var z := rr(m, 4, 156); var r := rr(m, 0.8, 2.4); var q: Array = []
		for k in 5: q.append(v(x + cos(k * 1.257 + i) * r * rr(m, 0.7, 1.1), 3.4, z + sin(k * 1.257 + i) * r * rr(m, 0.7, 1.1)))
		for k in 5: up(m, q[k], q[(k + 1) % 5], v(x, 3.4 + r * 0.7, z), g(0.82))
	m.slot = 0
	return m

static func ice() -> ML: # broad smooth sheets with bright edges where they meet
	var m := ML.new(1506); m.slot = 1
	net(m, 192, 6, 0.42, 1.5, func(s: int, _a: Vector3, _b: Vector3, _c: Vector3) -> Color: return g(0.75 * (0.96 + h01(s) * 0.09)))
	m.slot = 3
	for i in 16:
		var a := v(rr(m, 10, 182), 2, rr(m, 10, 182)); var an := rr(m, 0, TAU)
		for k in 3:
			var b := a + v(cos(an), 0, sin(an)) * rr(m, 6, 14); var n := (b - a).cross(Vector3.UP).normalized() * 0.35
			upq(m, a + n, b + n * 0.5, b - n * 0.5, a - n, g(0.9)); a = b; an += rr(m, -0.7, 0.7)
	m.slot = 0
	return m

static func dirt() -> ML:
	var m := ML.new(1507); m.slot = 1
	net(m, 160, 14, 0.36, 1.3, func(s: int, _a: Vector3, _b: Vector3, _c: Vector3) -> Color: return g(0.75 * (0.95 + h01(s) * 0.1)))
	for i in 44:
		var x := rr(m, 3, 157); var z := rr(m, 3, 157); var r := rr(m, 0.6, 1.9)
		m.slot = 2 if i % 3 == 0 else 1
		for k in 6: up(m, v(x + cos(k * 1.047) * r, 1.3, z + sin(k * 1.047) * r * 0.8), v(x + cos(k * 1.047 + 1.047) * r, 1.3, z + sin(k * 1.047 + 1.047) * r * 0.8), v(x, 1.3 + r * 0.8, z), g(0.85))
	m.slot = 0
	return m

static func grass() -> ML: # a rolling green, then blades in bunches lying every way
	var m := ML.new(1508); m.slot = 1
	net(m, 160, 9, 0.36, 2.2, func(s: int, _a: Vector3, _b: Vector3, _c: Vector3) -> Color: return g(0.75 * (0.95 + h01(s) * 0.09)))
	for i in 150:
		var c := v(rr(m, 0, 160), 2.2, rr(m, 0, 160)); m.slot = 1 + i % 3
		for off in [Vector3.ZERO, v(160, 0, 0), v(-160, 0, 0), v(0, 0, 160), v(0, 0, -160)]:
			var p: Vector3 = c + off
			if p.x < -6 or p.x > 166 or p.z < -6 or p.z > 166: continue
			for k in 4:
				var a := i * 1.7 + (k - 1.5) * 0.5; var d := v(cos(a) * 0.55, 0, -absf(sin(a)) - 0.5).normalized(); var L := 3.0 + h01(i * 5 + k) * 3.0; var n := d.cross(Vector3.UP) * 0.55
				up(m, p + n, p - n, p + d * L + v(0, 1.6, 0), g(0.72 + 0.1 * h01(i * 9 + k)))
	m.slot = 0
	return m

static func planks() -> ML: # a ship's deck: boards with grain, gaps and pegs
	var m := ML.new(1509); var z := 0.0
	for r in 10:
		var hh := 16.0; var x := rr(m, 0, 160)
		for q: float in cuts(m, 160, 60, 100):
			var k := 0.75 * (1.0 + rr(m, -0.1, 0.1)); var xs := fmod(x, 160)
			for off: float in [0.0, -160.0]:
				var x0 := xs + off; var x1 := x0 + q
				if x1 < 0 or x0 > 160: continue
				m.slot = 1
				upq(m, v(x0 + 0.5, 1, z + 1), v(x1 - 0.5, 1, z + 1), v(x1 - 0.5, 1, z + hh - 1), v(x0 + 0.5, 1, z + hh - 1), g(k))
				upq(m, v(x0 + 0.5, 0.2, z + 0.3), v(x1 - 0.5, 0.2, z + 0.3), v(x1 - 0.5, 1, z + 1), v(x0 + 0.5, 1, z + 1), g(k))
				upq(m, v(x0 + 0.5, 1, z + hh - 1), v(x1 - 0.5, 1, z + hh - 1), v(x1 - 0.5, 0.2, z + hh - 0.3), v(x0 + 0.5, 0.2, z + hh - 0.3), g(k))
				for i in 4:
					var gx := x0 + 4 + fposmod(i * 23.0 + r * 11, maxf(6, q - 26)); var gz := z + 3.2 + i * 2.9
					upq(m, v(gx, 1.02, gz), v(gx + 9 + i * 3, 1.02, gz - 0.35), v(gx + 18, 1.02, gz + 0.1), v(gx + 8, 1.02, gz + 0.45), g(k * 0.86))
				m.slot = 2
				for e: float in [x0 + 3, x1 - 3]:
					for f: float in [4.0, 12.0]: upq(m, v(e - 0.7, 1.05, z + f - 0.7), v(e + 0.7, 1.05, z + f - 0.7), v(e + 0.7, 1.05, z + f + 0.7), v(e - 0.7, 1.05, z + f + 0.7), g(0.8))
			x += q
		z += hh
	m.slot = 0
	return m

static func plate() -> ML: # one Deepforge floor plate, 97 x 97: a bevelled iron frame, a grate over the dark, rivets
	var m := ML.new(1510); m.slot = 1; var w := 97.0
	var fr := func(a: float, b: float, y0: float, y1: float, k: float) -> void:
		for q in [[v(a, y0, a), v(w - a, y0, a), v(w - b, y1, b), v(b, y1, b)], [v(w - a, y0, a), v(w - a, y0, w - a), v(w - b, y1, w - b), v(w - b, y1, b)], [v(w - a, y0, w - a), v(a, y0, w - a), v(b, y1, w - b), v(w - b, y1, w - b)], [v(a, y0, w - a), v(a, y0, a), v(b, y1, b), v(b, y1, w - b)]]: upq(m, q[0], q[1], q[2], q[3], g(k))
	fr.call(1.4, 3.4, 0.0, 2.0, 0.75); fr.call(3.4, 15.0, 2.0, 2.0, 0.76); fr.call(15.0, 16.6, 2.0, 1.0, 0.7)
	upq(m, v(16.6, 1, 16.6), v(w - 16.6, 1, 16.6), v(w - 16.6, 1, w - 16.6), v(16.6, 1, w - 16.6), g(0.7))
	# four panels of slots round a cross
	for ix in 2:
		for iz in 2:
			var x0 := 19.5 + ix * 31.5; var z0 := 19.5 + iz * 31.5
			for i in 5:
				var z := z0 + 1.6 + i * 5.4; m.slot = 2
				upq(m, v(x0 + 2, 1.05, z), v(x0 + 24.5, 1.05, z), v(x0 + 24.5, 1.05, z + 2.6), v(x0 + 2, 1.05, z + 2.6), g(0.62))
				m.slot = 1
				upq(m, v(x0 + 2, 1.06, z + 2.6), v(x0 + 24.5, 1.06, z + 2.6), v(x0 + 24.5, 1.7, z + 3.4), v(x0 + 2, 1.7, z + 3.4), g(0.95))
	m.slot = 3
	for a in 4:
		for t: float in ([0.0] if false else [9.2, 35.0, 62.0]):
			var p := v(t, 2, 9.2)
			for q in a: p = v(w - p.z, 2, p.x)
			for k in 8:
				var b0 := TAU * k / 8; var b1 := TAU * (k + 1) / 8
				upq(m, p + v(cos(b0) * 2.7, 0, sin(b0) * 2.7), p + v(cos(b1) * 2.7, 0, sin(b1) * 2.7), p + v(cos(b1) * 1.5, 1.2, sin(b1) * 1.5), p + v(cos(b0) * 1.5, 1.2, sin(b0) * 1.5), g(0.75))
				up(m, p + v(cos(b0) * 1.5, 1.2, sin(b0) * 1.5), p + v(cos(b1) * 1.5, 1.2, sin(b1) * 1.5), p + v(0, 1.4, 0), g(0.8))
	# scratches
	m.slot = 1
	for i in 10:
		var a := v(rr(m, 5, 90), 2.05, rr(m, 4, 13)); var b := a + v(rr(m, -7, 7), 0, rr(m, -2, 2)); var n := (b - a).cross(Vector3.UP).normalized() * 0.25
		upq(m, a + n, b, a - n, a, g(0.9))
	m.slot = 0
	return m

# ---- things lying on the floor (middle at 0) ----
# a winding strip: half-widths taper from r to 0
static func strip(m: ML, P: Array, r: float, y: float, col: Color, gl: bool = false) -> void:
	for i in P.size() - 1:
		var a: Vector3 = P[i]; var b: Vector3 = P[i + 1]; var n := (b - a).cross(Vector3.UP).normalized()
		var r0 := r * (1.0 - 0.9 * absf(2.0 * i / (P.size() - 1) - 1.0)); var r1 := r * (1.0 - 0.9 * absf(2.0 * (i + 1) / (P.size() - 1) - 1.0))
		upq(m, a + n * r0 + v(0, y, 0), b + n * r1 + v(0, y, 0), b - n * r1 + v(0, y, 0), a - n * r0 + v(0, y, 0), col, gl)
static func walk(m: ML, a: Vector3, an: float, n: int, L: float, tw: float) -> Array:
	var P: Array = [a]
	for i in n:
		a += v(cos(an), 0, sin(an)) * L * rr(m, 0.7, 1.3); P.append(a); an += rr(m, -tw, tw)
	return P
static func cracks(m: ML, w: float, f: Callable) -> void:
	var P := walk(m, v(-w * 0.5, 0, rr(m, -4, 4)), rr(m, -0.3, 0.3), 9, w / 9.0, 0.75); f.call(P, 1.0)
	for i in [2, 4, 5, 7]: f.call(walk(m, P[i], (1.0 if i % 2 else -1.0) * rr(m, 0.7, 1.4), 4, w / 14.0, 0.6), 0.6)

static func crack() -> ML: # a crack in the stone: dark, one lip in the light
	var m := ML.new(1520)
	cracks(m, 60, func(P: Array, k: float) -> void:
		m.slot = 1; strip(m, P.map(func(p: Vector3) -> Vector3: return p + v(0.5, 0, 0.7)), 1.1 * k, 0.1, g(0.95))
		m.slot = 2; strip(m, P, 1.0 * k, 0.2, g(0.6)))
	m.slot = 0
	return m
static func lava() -> ML: # a split with fire down in it, burnt black round the edges
	var m := ML.new(1521)
	cracks(m, 96, func(P: Array, k: float) -> void:
		m.slot = 2; strip(m, P, 6.4 * k, 0.1, g(0.6)); m.slot = 0
		strip(m, P, 3.6 * k, 0.2, C("#c23a0c"), true); strip(m, P, 2.2 * k, 0.3, C("#ff7a1c"), true); strip(m, P, 0.9 * k, 0.4, C("#ffd870"), true))
	return m
static func vein() -> ML: # a seam of light in the stone (its colour from the floor)
	var m := ML.new(1522); m.slot = 3
	cracks(m, 70, func(P: Array, k: float) -> void: strip(m, P, 1.7 * k, 0.1, g(0.5)); strip(m, P, 0.8 * k, 0.2, g(1.0)))
	m.slot = 0
	return m
# a round-edged shape in rings: radii k[i] of the wobbly edge, at height y[i]
static func blob(m: ML, rx: float, rz: float, n: int, ks: Array, ys: Array, cols: Array, wob: float, slots: Array = []) -> void:
	var o: Array = []
	for i in n:
		var an := TAU * i / n; var q := 1.0 + wob * (0.7 * sin(an * 2 + rx) + 0.5 * sin(an * 3 + rz) + 0.3 * sin(an * 5)) + rr(m, -wob, wob) * 0.12; o.append(Vector2(cos(TAU * i / n) * rx * q, sin(TAU * i / n) * rz * q))
	for r in ks.size():
		if slots.size(): m.slot = slots[mini(r, slots.size() - 1)]
		var gl: bool = slots.size() > 0 and m.slot == 0 and r > 0
		for i in n:
			var a: Vector2 = o[i]; var b: Vector2 = o[(i + 1) % n]; var k: float = ks[r]; var y: float = ys[r]; var c: Color = cols[mini(r, cols.size() - 1)]
			if r == ks.size() - 1: up(m, v(a.x * k, y, a.y * k), v(b.x * k, y, b.y * k), v(0, y + 0.1, 0), c if gl else m.jit(c, 0.012), gl)
			else:
				var k1: float = ks[r + 1]; var y1: float = ys[r + 1]
				upq(m, v(a.x * k, y, a.y * k), v(b.x * k, y, b.y * k), v(b.x * k1, y1, b.y * k1), v(a.x * k1, y1, a.y * k1), c if gl else m.jit(c, 0.012), gl)
	m.slot = 0
static func pool() -> ML: # a pool of lava in a rim of cooled rock
	var m := ML.new(1523)
	blob(m, 50, 26, 26, [1.0, 0.9, 0.8, 0.72, 0.5, 0.28], [0.0, 2.6, 0.4, 0.4, 0.4, 0.4], [C("#4a4a4a"), C("#383838"), C("#a82c08"), C("#e8601a"), C("#ff9430"), C("#ffd060")], 0.1, [2, 2, 0, 0, 0, 0])
	for i in 7: # crusts drifting on it
		var c := v(rr(m, -26, 26), 0.6, rr(m, -11, 11)); var r := rr(m, 2, 4.4)
		for k in 6: up(m, c + v(cos(k * 1.047) * r * 1.4, 0, sin(k * 1.047) * r * 0.8), c + v(cos(k * 1.047 + 1.047) * r * 1.4, 0, sin(k * 1.047 + 1.047) * r * 0.8), c + v(0, 0.4, 0), C("#8a2408"), true)
	return m
static func water() -> ML: # a puddle: dark at the rim, paler in the middle, a gleam
	var m := ML.new(1524)
	blob(m, 50, 26, 24, [1.0, 0.94, 0.78, 0.5], [0.0, 0.0, 0.0, 0.0], [g(0.5), g(0.66), g(0.75), g(0.84)], 0.06, [2, 1, 1, 1]); m.slot = 3
	for q in [[-18.0, -8.0, 17.0], [-10.0, -12.5, 9.0], [14.0, 7.0, 12.0]]: upq(m, v(q[0], 0.4, q[1]), v(q[0] + q[2] * 0.5, 0.4, q[1] - 1.1), v(q[0] + q[2], 0.4, q[1]), v(q[0] + q[2] * 0.5, 0.4, q[1] + 0.8), g(0.8))
	m.slot = 0
	return m
static func drift() -> ML: # snow or sand blown into a low heap
	var m := ML.new(1525)
	blob(m, 44, 17, 22, [1.0, 0.8, 0.52, 0.24], [0.0, 0.8, 2.0, 2.7], [g(0.72), g(0.75), g(0.77), g(0.79)], 0.17, [1])
	return m
static func web() -> ML: # a spider's web for the corner at 0, reaching 120 out
	var m := ML.new(1526); m.slot = 3; var E: Array = []
	for k in 7: E.append(v(cos(k * PI / 12), 0, sin(k * PI / 12)) * rr(m, 104, 132))
	for e: Vector3 in E: strip2(m, Vector3.ZERO, e, 0.75, g(0.72))
	for r in 7:
		var f := 0.16 + r * 0.13
		for k in 6:
			var a: Vector3 = E[k] * f; var b: Vector3 = E[k + 1] * f; var mid := (a + b) * 0.5 * 0.93
			strip2(m, a, mid, 0.5, g(0.66)); strip2(m, mid, b, 0.5, g(0.66))
	m.slot = 0
	return m
static func strip2(m: ML, a: Vector3, b: Vector3, r: float, col: Color, y: float = 0.2) -> void:
	var n := (b - a).cross(Vector3.UP).normalized() * r; upq(m, a + n + v(0, y, 0), b + n + v(0, y, 0), b - n + v(0, y, 0), a - n + v(0, y, 0), col)
static func root() -> ML: # roots creeping over the ground
	var m := ML.new(1527)
	for q in [[-0.3, 5, 4.6], [0.5, 4, 3.4], [2.7, 4, 3.8], [3.6, 3, 2.6]]:
		var P := walk(m, Vector3.ZERO, q[0], 6, 11, 0.5); var r: Array = []
		for i in P.size(): r.append((q[2] as float) * (1.0 - i * 0.15)); P[i] = (P[i] as Vector3) + v(0, 0.8, 0)
		m.slot = 1; m.pole(P, r, 7, [g(0.75), g(0.68), g(0.8)], 0.9)
	m.slot = 0
	return m
static func moss() -> ML: # moss: little cushions crowding to a middle
	var m := ML.new(1528)
	for i in 46:
		var a := rr(m, 0, TAU); var d := sqrt(m.rng.randf()) * 24.0; var c := v(cos(a) * d, 0, sin(a) * d * 0.7); var r := rr(m, 1.2, 4.4) * (1.1 - d / 34.0); m.slot = 1 + i % 3
		for k in 6: up(m, c + v(cos(k * 1.047) * r, 0, sin(k * 1.047) * r * 0.8), c + v(cos(k * 1.047 + 1.047) * r, 0, sin(k * 1.047 + 1.047) * r * 0.8), c + v(0, r * 0.45, 0), g(0.75))
	m.slot = 0
	return m
static func leaves() -> ML: # fallen leaves
	var m := ML.new(1529)
	for i in 17:
		var a := rr(m, 0, TAU); var c := v(cos(a) * rr(m, 0, 30), 0.3, sin(a) * rr(m, 0, 22)); var b := rr(m, 0, TAU); var d := v(cos(b), 0, sin(b)) * rr(m, 2, 3.6); var n := d.cross(Vector3.UP) * 0.42; m.slot = 1 + i % 3
		up(m, c - d, c + n + v(0, 0.5, 0), c + d, g(0.8)); up(m, c - d, c - n + v(0, 0.5, 0), c + d, g(0.68))
	m.slot = 0
	return m
static func coins() -> ML: # spilt coins, some of them stacked, and a gem or two
	var m := ML.new(1530)
	for i in 46:
		var a := rr(m, 0, TAU); var d := pow(m.rng.randf(), 0.7) * 30.0; var c := v(cos(a) * d, 0.2 + (1.0 - d / 30.0) * 2.4, sin(a) * d * 0.66); var r := rr(m, 1.5, 2.1); var tl := v(rr(m, -0.35, 0.35), 0, rr(m, -0.35, 0.35))
		for k in 8:
			var p := v(cos(k * PI / 4), 0, sin(k * PI / 4)); var q := v(cos((k + 1) * PI / 4), 0, sin((k + 1) * PI / 4))
			up(m, c + p * r + v(0, p.dot(tl) * r, 0), c + q * r + v(0, q.dot(tl) * r, 0), c + v(0, 0.02, 0), C("#a87818"))
			up(m, c + p * r * 0.76 + v(0, 0.1 + p.dot(tl) * r, 0), c + q * r * 0.76 + v(0, 0.1 + q.dot(tl) * r, 0), c + v(0, 0.12, 0), C("#f0c848") if i % 3 else C("#dcb038"))
	for q in [["#d8404a", -9.0, 6.0], ["#4ac0e8", 12.0, -5.0]]:
		for k in 6: up(m, v(q[1] + cos(k * 1.047) * 2.2, 3, q[2] + sin(k * 1.047) * 2.2), v(q[1] + cos(k * 1.047 + 1.047) * 2.2, 3, q[2] + sin(k * 1.047 + 1.047) * 2.2), v(q[1], 5.2, q[2]), C(q[0]))
	return m
static func rubble() -> ML: # broken stone
	var m := ML.new(1531); m.slot = 1
	for i in 15:
		var a := rr(m, 0, TAU); var d := sqrt(m.rng.randf()) * 20.0; var c := v(cos(a) * d, 0, sin(a) * d * 0.7); var r := rr(m, 1.0, 4.2); var o: Array = []
		for k in 5: o.append(v(cos(k * 1.257 + i) * r * rr(m, 0.75, 1.1), 0, sin(k * 1.257 + i) * r * rr(m, 0.7, 1.0)))
		for k in 5: upq(m, c + o[k], c + o[(k + 1) % 5], c + o[(k + 1) % 5] * 0.55 + v(0, r * 0.7, 0), c + o[k] * 0.55 + v(0, r * 0.7, 0), g(0.75)); up(m, c + o[k] * 0.55 + v(0, r * 0.7, 0), c + o[(k + 1) % 5] * 0.55 + v(0, r * 0.7, 0), c + v(0, r * 0.75, 0), g(0.8))
	m.slot = 0
	return m
# a flat raised shape with a bevel: P its outline (x, z), h how high
static func inlay(m: ML, P: Array, h: float, e: float, col: Color) -> void:
	var c := Vector2.ZERO
	for p in P: c += (p as Vector2) / P.size()
	for i in P.size():
		var a: Vector2 = P[i]; var b: Vector2 = P[(i + 1) % P.size()]; var a1 := a + (c - a).normalized() * e; var b1 := b + (c - b).normalized() * e
		upq(m, v(a.x, 0, a.y), v(b.x, 0, b.y), v(b1.x, h, b1.y), v(a1.x, h, a1.y), col); up(m, v(a1.x, h, a1.y), v(b1.x, h, b1.y), v(c.x, h, c.y), col)
static func grave() -> ML: # a grave slab let into the floor: a sword and a worn border
	var m := ML.new(1532); m.slot = 1
	inlay(m, [Vector2(-17, -34), Vector2(17, -34), Vector2(17, 34), Vector2(-17, 34)], 1.6, 2.2, g(0.8)); m.slot = 2
	for s: float in [-1.0, 1.0]:
		strip2(m, v(13 * s, 0, -29), v(13 * s, 0, 29), 0.45, g(0.72), 1.8); strip2(m, v(-13, 0, 29 * s), v(13, 0, 29 * s), 0.45, g(0.72), 1.8)
	strip2(m, v(0, 0, -20), v(0, 0, 21), 1.5, g(0.62), 1.8); strip2(m, v(-7, 0, -11), v(7, 0, -11), 1.2, g(0.62), 1.8); m.slot = 1; strip2(m, v(0.6, 0, -9), v(0.6, 0, 19), 0.4, g(0.95), 1.9)
	m.slot = 0
	return m
static func glyph() -> ML: # a carved sandstone square: an eye, a bird's foot, waves
	var m := ML.new(1533); m.slot = 1
	inlay(m, [Vector2(-26, -26), Vector2(26, -26), Vector2(26, 26), Vector2(-26, 26)], 1.8, 2.6, g(0.8)); m.slot = 2
	for s: float in [-1.0, 1.0]: strip2(m, v(-21, 0, 21 * s), v(21, 0, 21 * s), 0.6, g(0.72), 2.0); strip2(m, v(21 * s, 0, -21), v(21 * s, 0, 21), 0.6, g(0.72), 2.0)
	for i in 8:
		var a := PI * i / 8; var b := PI * (i + 1) / 8
		for s: float in [-1.0, 1.0]: strip2(m, v(-cos(a) * 14, 0, -6 - s * sin(a) * 6), v(-cos(b) * 14, 0, -6 - s * sin(b) * 6), 0.8, g(0.7), 2.0)
	strip2(m, v(3, 0, 0), v(8, 0, 9), 0.8, g(0.7), 2.0); strip2(m, v(-4, 0, 0), v(-5, 0, 8), 0.8, g(0.7), 2.0)
	for i in 8: strip2(m, v(-16 + i * 4, 0, 12 + (i % 2) * 4), v(-12 + i * 4, 0, 12 + ((i + 1) % 2) * 4), 0.7, g(0.7), 2.0)
	m.slot = 3
	for k in 8: up(m, v(cos(k * PI / 4) * 3.4, 2.1, -6 + sin(k * PI / 4) * 3.4), v(cos((k + 1) * PI / 4) * 3.4, 2.1, -6 + sin((k + 1) * PI / 4) * 3.4), v(0, 3, -6), g(0.8))
	m.slot = 0
	return m

# ---- the great patterns in the middle ----
static func band(m: ML, r0: float, r1: float, n: int, h: float, k: float, gap: float = 0.0) -> void: # a ring of curved stones
	for i in n:
		var a := TAU * i / n + gap; var b := TAU * (i + 1) / n - gap; var st := maxi(1, int(ceil((b - a) * r1 / 14.0))); var c := g(k * rr(m, 0.95, 1.05))
		for s in st:
			var p := a + (b - a) * s / st; var q := a + (b - a) * (s + 1) / st; var e := 1.1
			var f := func(an: float, r: float, y: float) -> Vector3: return v(cos(an) * r, y, sin(an) * r)
			upq(m, f.call(p, r0 + e, h), f.call(q, r0 + e, h), f.call(q, r1 - e, h), f.call(p, r1 - e, h), c)
			upq(m, f.call(p, r0, 0), f.call(q, r0, 0), f.call(q, r0 + e, h), f.call(p, r0 + e, h), c); upq(m, f.call(p, r1 - e, h), f.call(q, r1 - e, h), f.call(q, r1, 0), f.call(p, r1, 0), c)
static func disc(m: ML, r: float, y: float, col: Color) -> void:
	for k in 40: up(m, v(cos(TAU * k / 40) * r, y, sin(TAU * k / 40) * r), v(cos(TAU * (k + 1) / 40) * r, y, sin(TAU * (k + 1) / 40) * r), v(0, y, 0), col)
# a ridge-backed blade shape from a, along the angle an: L long, w wide (leaves, sun rays, star points)
static func blade(m: ML, c: Vector3, an: float, L: float, w: float, k: float, h: float = 1.6, at: float = 0.45) -> void:
	var d := v(cos(an), 0, sin(an)); var n := v(-d.z, 0, d.x) * w; var p := c + d * L * at; var t := c + d * L; var y := v(0, h, 0)
	up(m, c, p + n, p + y, g(k)); up(m, p + n, t, p + y, g(k)); up(m, c, p - n, p + y, g(k)); up(m, p - n, t, p + y, g(k))
static func mleaf() -> ML: # the Silverbough Spire: a ring of leaves on a branch, a flower of blades in the middle (r 172)
	var m := ML.new(1540); m.slot = 2; band(m, 142, 146, 24, 1, 0.8); band(m, 168, 172, 24, 1, 0.8); m.slot = 1; band(m, 146, 168, 24, 1.2, 0.8, 0.004); m.slot = 3
	for i in 24: blade(m, v(cos(TAU * i / 24) * 157, 1.3, sin(TAU * i / 24) * 157) - v(cos(TAU * i / 24 + 1.9), 0, sin(TAU * i / 24 + 1.9)) * 13, TAU * i / 24 + 1.9 - (0.5 if i % 2 else -0.0), 27, 5.4, 0.72 if i % 2 else 0.84)
	m.slot = 2; disc(m, 60, 0.3, g(0.75)); m.slot = 1; band(m, 50, 58, 16, 1.4, 0.82, 0.02); m.slot = 3
	for i in 8: blade(m, v(0, 0.6, 0), TAU * i / 8 + PI / 8, 47, 9, 0.62)
	for i in 8: blade(m, v(0, 1.2, 0), TAU * i / 8, 49, 9.5, 0.82, 2.4)
	for i in 8: blade(m, v(0, 2.8, 0), TAU * i / 8 + PI / 8, 16, 4, 1.0)
	m.slot = 0
	return m
static func msun() -> ML: # the Sunspire Vault: a sun of long and short rays (r 152)
	var m := ML.new(1541); m.slot = 3
	for i in 16: blade(m, v(cos(TAU * i / 16), 0, sin(TAU * i / 16)) * 66, TAU * i / 16, 84 if i % 2 else 56, 13, 0.72 if i % 2 else 0.82, 2.2, 0.16)
	m.slot = 2; disc(m, 64, 0.5, g(0.8)); m.slot = 1; band(m, 54, 64, 16, 1.8, 0.85, 0.012); m.slot = 3; band(m, 40, 50, 32, 1.4, 0.78, 0.03)
	for i in 12: blade(m, v(0, 0.8, 0), TAU * i / 12, 36, 7, 0.8, 2.4)
	m.slot = 1; band(m, 0.2, 13, 1, 3.6, 0.95); m.slot = 0
	return m
static func mrune() -> ML: # the Hollow Throne and Shadow Keep: two rings with runes between, an eight-pointed star (r 122)
	var m := ML.new(1542); m.slot = 1; band(m, 112, 122, 20, 1.5, 0.82, 0.012); band(m, 80, 88, 16, 1.5, 0.82, 0.014); m.slot = 2
	for k in 40: # the dark ring between
		var a := TAU * k / 40; var b := TAU * (k + 1) / 40; upq(m, v(cos(a) * 88, 0.1, sin(a) * 88), v(cos(b) * 88, 0.1, sin(b) * 88), v(cos(b) * 112, 0.1, sin(b) * 112), v(cos(a) * 112, 0.1, sin(a) * 112), g(0.78))
	m.slot = 3
	for i in 20:
		var an := TAU * i / 20; var u := v(cos(an), 0, sin(an)); var w := v(-u.z, 0, u.x); var f := func(x: float, y: float) -> Vector3: return u * (100.0 + y) + w * x
		strip2(m, f.call(-3, -8), f.call(-3, 8), 0.95, g(0.8), 0.6)
		match i % 5:
			0: strip2(m, f.call(-3, 7), f.call(4, 2), 0.95, g(0.8), 0.6); strip2(m, f.call(4, 2), f.call(-3, -2), 0.95, g(0.8), 0.6)
			1: strip2(m, f.call(4, -8), f.call(4, 8), 0.95, g(0.8), 0.6); strip2(m, f.call(-3, 2), f.call(4, -2), 0.95, g(0.8), 0.6)
			2: strip2(m, f.call(-3, 8), f.call(4, 4), 0.95, g(0.8), 0.6); strip2(m, f.call(-3, 1), f.call(4, -3), 0.95, g(0.8), 0.6)
			3: strip2(m, f.call(-3, 0), f.call(4, 7), 0.95, g(0.8), 0.6); strip2(m, f.call(-3, 0), f.call(4, -7), 0.95, g(0.8), 0.6)
			4: strip2(m, f.call(-7, 4), f.call(3, 4), 0.95, g(0.8), 0.6)
	for i in 8: blade(m, Vector3.ZERO, TAU * i / 8, 74 if i % 2 == 0 else 44, 9.5 if i % 2 == 0 else 7.0, 0.8 if i % 2 == 0 else 0.66, 2.0, 0.28)
	m.slot = 0
	return m
static func mring() -> ML: # Boss Mayhem: the fighting ring, with skulls let into it (r 190)
	var m := ML.new(1543); m.slot = 2; band(m, 158, 162, 30, 0.6, 0.8); band(m, 186, 190, 30, 0.6, 0.8); m.slot = 1; band(m, 162, 186, 30, 1.8, 0.85, 0.006)
	for i in 6: # skulls
		var an := TAU * i / 6 + PI / 6; var c := v(cos(an) * 174, 1.8, sin(an) * 174); m.slot = 3
		for k in 10: up(m, c + v(cos(k * 0.628) * 9, 0, sin(k * 0.628) * 8 - 2), c + v(cos(k * 0.628 + 0.628) * 9, 0, sin(k * 0.628 + 0.628) * 8 - 2), c + v(0, 3, -2), g(0.8))
		upq(m, c + v(-5, 1, 4), c + v(5, 1, 4), c + v(4, 1, 10), c + v(-4, 1, 10), g(0.76)); m.slot = 2
		for s: float in [-1.0, 1.0]:
			for k in 6: up(m, c + v(s * 3.6 + cos(k * 1.047) * 2.3, 4, sin(k * 1.047) * 2.4), c + v(s * 3.6 + cos(k * 1.047 + 1.047) * 2.3, 4, sin(k * 1.047 + 1.047) * 2.4), c + v(s * 3.6, 4, 0), g(0.5))
		for x: float in [-2.0, 0.0, 2.0]: strip2(m, c + v(x, 0, 6), c + v(x, 0, 10), 0.4, g(0.5), 3.4)
	m.slot = 3 # crossed swords in the middle
	for s: float in [-1.0, 1.0]:
		var d := v(0.70 * s, 0, -0.71); blade(m, d * -46, atan2(d.z, d.x), 104, 6.4, 0.8, 2.4, 0.2); strip2(m, d * -46 + v(-d.z, 0, d.x) * 15, d * -46 - v(-d.z, 0, d.x) * 15, 2.6, g(0.66), 1.4 + s * 0.2); strip2(m, d * -48, d * -68, 2.6, g(0.55), 1.4)
	m.slot = 0
	return m
static func mcomp() -> ML: # the Sunken Hoard: a ship's compass rose (r 122)
	var m := ML.new(1544); m.slot = 2; disc(m, 122, 0.05, g(0.8)); m.slot = 1; band(m, 108, 120, 32, 1.4, 0.8, 0.008); m.slot = 3; band(m, 70, 75, 16, 1.2, 0.78, 0.01)
	for i in 32:
		if i % 4: blade(m, v(cos(TAU * i / 32), 0, sin(TAU * i / 32)) * 92, TAU * i / 32, 14, 2, 0.8, 1.2)
	for i in 8: blade(m, v(0, 0.3, 0), TAU * i / 8 + PI / 8, 58, 8, 0.62, 2.0, 0.22)
	for i in 4: blade(m, v(0, 0.8, 0), TAU * i / 4 + PI / 4, 80, 11, 0.74, 2.6, 0.2)
	for i in 4: blade(m, v(0, 1.4, 0), TAU * i / 4, 106, 14, 0.86, 3.2, 0.18)
	m.slot = 1; band(m, 0.2, 9, 1, 5.5, 0.9); m.slot = 0
	return m
static func pad() -> ML: # where a mirror stands (r 32)
	var m := ML.new(1545); m.slot = 2; band(m, 26, 32, 8, 1.6, 0.85, 0.02); m.slot = 3; band(m, 0.2, 25, 8, 2.4, 0.78, 0.01); m.slot = 0
	return m
static func ring() -> ML: # a boss's spot (r 36)
	var m := ML.new(1546); m.slot = 2; band(m, 31, 36, 12, 1.2, 0.82, 0.04); band(m, 21, 24, 8, 1.0, 0.82, 0.06); m.slot = 0
	return m
static func star() -> ML: # a little inlaid star (r 12)
	var m := ML.new(1547); m.slot = 3
	for i in 8: blade(m, Vector3.ZERO, TAU * i / 8, 12 if i % 2 == 0 else 6, 2.4, 0.8, 1.4, 0.3)
	m.slot = 0
	return m

# ---- walls: 40 long, middle at 0, their front towards +z. Slot 1 the stone, 2 its dark ----
static func blk(m: ML, x0: float, x1: float, y0: float, y1: float, z: float, k: float, e: float = 0.5) -> void: # a stone standing out of both faces
	for s: float in [1.0, -1.0]:
		var a := [v(x0, y0, z * s), v(x1, y0, z * s), v(x1, y1, z * s), v(x0, y1, z * s)]; var b := [v(x0 + e, y0 + e, (z + e) * s), v(x1 - e, y0 + e, (z + e) * s), v(x1 - e, y1 - e, (z + e) * s), v(x0 + e, y1 - e, (z + e) * s)]
		CityPieces.q(m, b[0], b[1], b[2], b[3], v(0, 0, s), g(k))
		for i in 4: CityPieces.q(m, a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i], (((a[i] as Vector3) + a[(i + 1) % 4]) * 0.5 - v((x0 + x1) * 0.5, (y0 + y1) * 0.5, z * s)) + v(0, 0, s), g(k * 0.92))
static func core(m: ML, h: float, z: float) -> void: m.slot = 2; m.box(v(-20, 0, -z), v(20, h, z), g(0.75))
static func cope(m: ML, y: float, h: float, z: float, n: int) -> void: # capping stones
	m.slot = 1
	for i in n: m.box(v(-20 + 40.0 * i / n + 0.15, y, -z), v(-20 + 40.0 * (i + 1) / n - 0.15, y + h * rr(m, 0.9, 1.1), z), g(0.83 * rr(m, 0.95, 1.05)))
static func masonry(m: ML, hs: Array, a: float, b: float, z: float, amt: float) -> float:
	m.slot = 1; var y := 0.0
	for r in hs.size():
		var x := -20.0
		for q: float in cuts(m, 40, a, b): blk(m, x + 0.15, x + q - 0.15, y + 0.12, y + (hs[r] as float) - 0.12, z, 0.75 * rr(m, 1.0 - amt, 1.0 + amt) * (0.86 + 0.14 * minf(1, (r + 0.6) / hs.size()))); x += q
		y += hs[r] as float
	return y
static func wstone() -> ML:
	var m := ML.new(1601); core(m, 13, 3.6); cope(m, masonry(m, [4.6, 4.2, 4.2], 8, 15, 3.6, 0.1), 2.2, 4.8, 3); m.slot = 0
	return m
static func wfence() -> ML:
	var m := ML.new(1602); m.slot = 1
	for x: float in [-18.8]: m.pole([v(x, 0, 0), v(x, 7, 0), v(x + 0.2, 13, 0)], [1.7, 1.5, 1.4], 7, [g(0.7), g(0.62)], 0.7); m.spike(v(x + 0.2, 13, 0), v(x + 0.2, 14.4, 0), 1.4, 7, g(0.85), g(0.9))
	for q in [[5.8, 0.0], [10.2, 0.3]]:
		m.pole(m.curve(v(-20, q[0], 1.5), v(0.4, q[0] + q[1], 1.4), v(0, -0.4, 0), 3), [0.85, 0.95, 0.9, 0.8], 6, [g(0.78), g(0.7)], 1.0); m.pole(m.curve(v(-0.6, q[0] + q[1], 1.6), v(20, q[0], 1.5), v(0, 0.35, 0), 3), [0.8, 0.9, 0.95, 0.85], 6, [g(0.75), g(0.68)], 1.0)
	for x: float in [-9.0, 0.6, 10.0]: m.pole([v(x, 0, 0), v(x + 0.3, 6, 0.1), v(x, 11.6, 0)], [0.9, 0.85, 0.7], 6, [g(0.72), g(0.64)], 0.75)
	m.slot = 2
	for y: float in [5.8, 10.2]: m.box(v(-20.6, y - 1.1, -1.9), v(-17, y + 1.1, 2.3), g(0.7)) # rope
	m.slot = 0
	return m
static func wrock() -> ML:
	var m := ML.new(1603)
	for i in 5: m.slot = 1; var c := v(-17.0 + i * 8.6, 3.6 + (i * 3 % 4), rr(m, -1, 1)); m.clump(c, rr(m, 6.2, 8.2), 1.0 + 0.12 * (i % 3), [g(0.62), g(0.75), g(0.85)], c, 9, 1, 0.42)
	for i in 6: m.slot = 2; var c := v(rr(m, -19, 19), 1, 6 + rr(m, -1, 2)); m.clump(c, rr(m, 1.6, 3), 0.8, [g(0.75), g(0.9)], c, 3, 0, 0.3)
	m.slot = 0
	return m
static func wice() -> ML:
	var m := ML.new(1604); m.slot = 1
	for i in 9: Props.prism(m, v(-18 + i * 4.6, -0.5, rr(m, -2, 2)), v(rr(m, -0.22, 0.22), 1, rr(m, -0.12, 0.18)).normalized(), 9.0 + (i * 7 % 5) * 2.6, rr(m, 2.1, 3.2), [g(0.72), g(0.84), g(0.78), g(0.92)])
	m.slot = 3
	for i in 5: var c := v(-17 + i * 8.6, 0.6, 3.6); m.clump(c, 4.6, 0.42, [g(0.82), g(0.95)], c, 4.6, 1, 0.2)
	m.slot = 0
	return m
static func wroots() -> ML:
	var m := ML.new(1605); m.slot = 1
	for q in [[2.2, 0.0, 3.0, 2.8], [5.4, 1.6, -2.6, 2.3], [8.2, -1.2, 2.2, 1.9]]: m.pole(m.curve(v(-20.6, q[0], q[1]), v(20.6, q[0], q[1]), v(0, q[2] * 0.7, 0), 6), [q[3], q[3] * 1.1, q[3] * 0.9, q[3], q[3] * 1.15, q[3] * 0.95, q[3]], 8, [g(0.75), g(0.66), g(0.8)], 0.8, false, 0.0)
	for i in 5: var x := -16.0 + i * 8; m.spike(v(x, 7, 1), v(x + rr(m, -5, 5), 14 + i % 3 * 2, 2), 1.2, 6, g(0.7), g(0.85), v(rr(m, -2, 2), 0, 2), 4)
	m.slot = 2
	for i in 8: var c := v(rr(m, -18, 18), rr(m, 1, 9), 3.2); m.clump(c, rr(m, 1.4, 2.4), 0.7, [g(0.75), g(0.95)], c, 2, 0, 0.3)
	m.slot = 0
	return m
static func welf() -> ML: # the spire: a low wall of slim pointed arches, a leaf on each pillar. Slot 3 its gold
	var m := ML.new(1606); core(m, 14, 2.4); m.slot = 1; m.box(v(-20, 0, -4.2), v(20, 2.6, 4.2), g(0.7)); m.box(v(-20, 14, -3.8), v(20, 16.2, 3.8), g(0.86))
	for i in 4:
		var x := -20.0 + i * 10
		m.box(v(x + 0.05, 2.6, -3.4), v(x + 1.8, 14, 3.4), g(0.78)); m.box(v(x + 8.2, 2.6, -3.4), v(x + 9.95, 14, 3.4), g(0.78))
		for s: float in [1.0, -1.0]:
			for q in 4:
				var a := q * 0.36; var b := (q + 1) * 0.36
				for sg: float in [1.0, -1.0]: CityPieces.q(m, v(x + 5 + sg * 3.2 * cos(a), 9 + 5 * sin(a), 3 * s), v(x + 5 + sg * 3.2 * cos(b), 9 + 5 * sin(b), 3 * s), v(x + 5 + sg * 3.2, 14, 3 * s), v(x + 5 + sg * 3.2, 14, 3 * s), v(0, 0, s), g(0.74))
	m.slot = 3
	for i in 4:
		var x := -20.0 + i * 10
		for s: float in [1.0, -1.0]: CityPieces.q(m, v(x, 3.6, 3.5 * s), v(x + 1.3, 6.4, 3.8 * s), v(x, 10, 3.5 * s), v(x - 1.3 if i else x, 6.4, 3.8 * s), v(0, 0, s), g(0.85))
	m.box(v(-20, 15.2, -4), v(20, 15.8, 4), g(0.8)); m.slot = 0
	return m
static func wforge() -> ML: # the Deepforge: riveted iron over stone, a hot slot in the middle
	var m := ML.new(1607); core(m, 14, 3.6); masonry(m, [4.4], 9, 14, 3.6, 0.08); m.slot = 1
	for i in 2: blk(m, -19.8 + i * 20, -0.2 + i * 20, 4.6, 13.4, 3.8, 0.8, 0.9)
	m.box(v(-20, 13.4, -5), v(20, 16.4, 5), g(0.7)); m.slot = 3
	for i in 2:
		for q in [[2.0, 6.2], [18.0, 6.2], [2.0, 11.8], [18.0, 11.8]]: m.orb(v(-20 + i * 20 + q[0], q[1], 4.7), v(0.8, 0.8, 0.5), g(0.85), false, 0); m.orb(v(-20 + i * 20 + q[0], q[1], -4.7), v(0.8, 0.8, 0.5), g(0.85), false, 0)
	m.slot = 0
	for i in 2:
		for s: float in [1.0, -1.0]: m.box(v(-15 + i * 20, 8.2, 4.7 * s - 0.2), v(-5 + i * 20, 9.8, 4.7 * s + 0.2), C("#ff8a30"), true)
	return m
static func wsand() -> ML: # the Vault: big smooth blocks, a painted frieze
	var m := ML.new(1608); core(m, 14, 3.8); masonry(m, [6.4], 18, 22, 3.8, 0.05); m.slot = 1; m.box(v(-20, 6.6, -4), v(20, 12, 4), g(0.8)); m.box(v(-20, 12, -5), v(20, 14.2, 5), g(0.86)); m.box(v(-20, 14.2, -4.2), v(20, 15.4, 4.2), g(0.76))
	m.slot = 3
	for i in 5:
		for s: float in [1.0, -1.0]:
			var c := v(-16.0 + i * 8, 7.4, 4.15 * s); CityPieces.q(m, c + v(-2.8, 0, 0), c + v(2.8, 0, 0), c + v(0, 3.8, 0), c + v(0, 3.8, 0), v(0, 0, s), g(0.8)) if i % 2 else CityPieces.q(m, c + v(0, 0, 0), c + v(1.9, 1.9, 0), c + v(0, 3.8, 0), c + v(-1.9, 1.9, 0), v(0, 0, s), g(0.95))
	m.slot = 0
	return m
static func whollow() -> ML: # the Throne: black stone with thorns along the top, violet light in the cracks
	var m := ML.new(1609); core(m, 13, 3.6); cope(m, masonry(m, [6.6, 6.2], 9, 16, 3.6, 0.1), 1.6, 4.8, 2); m.slot = 1
	for i in 5: m.spike(v(-16.0 + i * 8, 14, 0), v(-16.0 + i * 8, 20 + (i % 2) * 3, 0), 1.7, 4, g(0.62), g(0.8))
	m.slot = 3
	for s: float in [1.0, -1.0]: m.limb_box(v(-9, 1, 4.1 * s), v(-7, 6.4, 4.1 * s), 0.35, g(0.9), false); m.limb_box(v(-7, 6.4, 4.1 * s), v(-10, 12.6, 4.1 * s), 0.35, g(0.9), false)
	m.slot = 0
	return m
static func whoard() -> ML: # the Hoard: wet stone behind ship's timbers, with weed and barnacles
	var m := ML.new(1610); core(m, 13, 3.4); masonry(m, [4.4, 4.2, 4.2], 7, 14, 3.4, 0.12); m.slot = 0; var wd := C("#5a4028")
	for x: float in [-19.0, 1.0]: m.box(v(x - 1.6, 0, -4.8), v(x + 1.6, 15.4, 4.8), wd); m.box(v(x - 2, 14.8, -5.2), v(x + 2, 16, 5.2), wd.lightened(0.1))
	m.box(v(-20, 12.6, -4.6), v(20, 14.4, 4.6), wd.darkened(0.12))
	for i in 9: var c := v(rr(m, -17, 18), rr(m, 1, 10), 4.4); m.orb(c, v(0.9, 0.9, 0.5), C("#c8c4b0"), false, 0)
	for i in 6: var x := rr(m, -17, 17); m.plate([Vector2(x, 12.6), Vector2(x + 1.6, 12.6), Vector2(x + 1.9, 7), Vector2(x + 0.7, rr(m, 2.5, 5)), Vector2(x - 0.3, 7.5)], 4.5, 4.8, C("#3a7a5a"))
	return m
static func wpost() -> ML: # a corner post for the stone walls
	var m := ML.new(1611); m.slot = 1; m.box(v(-7, 0, -7), v(7, 3, 7), g(0.66)); m.slot = 2; m.box(v(-5.6, 3, -5.6), v(5.6, 20, 5.6), g(0.8)); m.slot = 1
	for r in 4:
		for s in 4: var tr := Transform3D(Basis(Vector3.UP, s * PI / 2), Vector3.ZERO); m.xf = tr; var c := rr(m, -1.5, 1.5); for q in [[-5.8, c], [c, 5.8]]: m.box(v(q[0] + 0.15, 3.1 + r * 4.2, 4.6), v(q[1] - 0.15, 7.1 + r * 4.2, 6.1), g(0.75 * rr(m, 0.9, 1.1)))
	m.xf = Transform3D.IDENTITY; m.box(v(-7.2, 20, -7.2), v(7.2, 22.6, 7.2), g(0.85)); m.turned([22.6, 24, 27, 28.6], [5, 5, 2, 0.05], 4, [g(0.78), g(0.84), g(0.9)]); m.slot = 0
	return m
static func fire(m: ML, c: Vector3, k: float, c0: Color, c1: Color, c2: Color) -> void: # flames
	for i in 5: var a := i * 1.257; var h := (5.0 + (i * 3 % 4) * 1.6) * k; m.spike(c + v(cos(a) * 1.9 * k, 0, sin(a) * 1.9 * k), c + v(cos(a) * 1.2 * k, h, sin(a) * 1.2 * k), 1.7 * k, 5, c0, c0, v(cos(a) * 0.9 * k, 0, sin(a) * 0.9 * k), 3, true)
	m.spike(c + v(0, 0.4 * k, 0), c + v(0.3 * k, 10.5 * k, 0), 2.2 * k, 6, c1, c1, v(0.6 * k, 0, 0), 3, true); m.spike(c + v(0, 0.2 * k, 1.8 * k), c + v(0, 5.4 * k, 1.9 * k), 1.2 * k, 5, c2, c2, Vector3.ZERO, 2, true)
static func torch() -> ML: # an iron torch on the wall
	var m := ML.new(1612); m.box(v(-1.6, 9, 4.4), v(1.6, 15, 5.4), C("#2e2e36")); m.limb_box(v(0, 10, 5.4), v(0, 14, 8.6), 0.7, C("#3a3a44"), false); m.spike(v(0, 19, 8.6), v(0, 9.6, 8.6), 1.5, 6, C("#6a4a2a"), C("#4a3018")); m.xf = Transform3D(Basis.IDENTITY, v(0, 0, 8.6)); m.turned([15.6, 19, 19.8], [1.5, 2.9, 2.6], 8, [C("#3a3a44"), C("#4a4a54")]); m.xf = Transform3D.IDENTITY; fire(m, v(0, 18.6, 8.6), 0.9, C("#ff7a20"), C("#ffb040"), C("#ffe890"))
	return m
static func banner() -> ML: # a war banner on two poles, in the wall's row (Boss Mayhem)
	var m := ML.new(1613)
	for s: float in [-1.0, 1.0]: m.pole([v(s * 14, 0, 0), v(s * 14, 44, 0)], [1.3, 1.0], 6, [C("#4a3220"), C("#3c2818")]); m.spike(v(s * 14, 44, 0), v(s * 14, 49, 0), 1.6, 4, C("#d8a83a"), C("#f0c860"))
	m.limb_box(v(-16, 42, 0), v(16, 42, 0), 0.9, C("#5a3e26"), false)
	CityPieces.cloth(m, func(a: float, b: float) -> Vector3: return v(-12 + a * 24, 41 - b * (26 + 5 * (1.0 - absf(2 * a - 1))), 0.6 + sin(a * 9 + b * 2) * 0.9 * b), 10, 8, func(a: float, b: float) -> Color: return C("#d8a83a") if a < 0.09 or a > 0.91 or b > 0.93 else C("#8a1a2a").darkened(0.05 * sin(a * 9)))
	m.plate([Vector2(0, 34), Vector2(4.6, 30), Vector2(3.4, 25), Vector2(1.6, 24.2), Vector2(1.6, 22), Vector2(-1.6, 22), Vector2(-1.6, 24.2), Vector2(-3.4, 25), Vector2(-4.6, 30)], 1.8, 2.4, C("#e8dcc0")); for s: float in [-1.0, 1.0]: m.box(v(s * 2 - 1, 27, 2.3), v(s * 2 + 1, 29.4, 2.6), C("#4a0c14"))
	return m

# ---- standing props ----
static func cyl(m: ML, x: float, z: float, ys: Array, rs: Array, n: int, cols: Array) -> void:
	m.xf = Transform3D(Basis.IDENTITY, v(x, 0, z)); m.turned(ys, rs, n, cols); m.xf = Transform3D.IDENTITY
static func lrock() -> ML: # a rock split by fire
	var m := ML.new(1620); var c := [C("#1e1412"), C("#2a1a16"), C("#38241e")]
	for q in [[0.0, 4.0, 0.0, 10.5, 0.8], [8.0, 2.4, 4.0, 6.0, 0.7], [-8.0, 2.0, 3.0, 5.0, 0.7]]: m.clump(v(q[0], q[1], q[2]), q[3], q[4], c, v(q[0], q[1], q[2]), q[3], 1, 0.35)
	for P in [[v(-6, 2, 10.2), v(-3, 5, 10), v(-1, 8, 7.6), v(2, 11, 5)], [v(4, 1, 11), v(5, 4, 9.6), v(3, 7, 8.4)], [v(9, 1, 9.6), v(10, 4, 8.6)]]:
		for i in (P as Array).size() - 1: m.limb_box(P[i], P[i + 1], 0.95, C("#ff7a20")); m.limb_box((P[i] as Vector3) + v(0, 0, 0.5), (P[i + 1] as Vector3) + v(0, 0, 0.5), 0.45, C("#ffd070"))
	return m
static func dtree() -> ML: # a dead tree with webs
	var m := ML.new(1621); var b := [C("#3a2a1c"), C("#2e2016"), C("#46341f")]
	m.pole(m.curve(v(0, 0, 0), v(1.5, 27, 0), v(-2, 0, 1), 7), [4.6, 3.4, 3.0, 2.7, 2.3, 1.8, 1.3, 0.8], 9, b, 0.7, true, 0.4)
	for q in [[9.0, 13.0, 23.0, 3.0], [12.0, -13.0, 25.0, -2.0], [17.0, 8.0, 32.0, -6.0], [20.0, -7.0, 33.0, 5.0], [15.0, 2.0, 27.0, 11.0]]:
		m.pole(m.curve(v(0, q[0], 0), v(q[1], q[2], q[3]), v(0, -2, 0), 4), [1.6, 1.2, 0.9, 0.6, 0.2], 6, b, 1.0); m.pole([v(q[1] * 0.6, lerpf(q[0], q[2], 0.55) - 1.2, q[3] * 0.6), v(q[1] * 0.75, q[2] + 1, q[3] * 1.3)], [0.7, 0.1], 5, b, 1.0)
	for i in 6: var a := i * 1.05; m.spike(v(cos(a) * 3, 1.6, sin(a) * 3), v(cos(a) * 9.5, 0, sin(a) * 9.5), 1.7, 6, C("#3a2a1c"), C("#2a1c12"), v(0, 0.8, 0), 3)
	for i in 4: m.limb_box(v(-9 + i * 3.0, 23 - i * 2.2, -1.4 + i * 0.4), v(9 - i * 2.2, 20 - i * 1.8, 2 - i * 0.2), 0.16, C("#d8d8d0"), false)
	return m
static func brz() -> ML: # a standing brazier on three iron feet
	var m := ML.new(1622); var ir := [C("#2a2a32"), C("#363640")]
	for k in 3: var a := TAU * k / 3 + 0.5; m.pole(m.curve(v(cos(a), 15, sin(a)), v(cos(a) * 6.4, 0, sin(a) * 6.4), v(-cos(a) * 1.6, 0, -sin(a) * 1.6), 4), [0.9, 0.8, 0.75, 0.8, 1.2], 6, ir, 0.85)
	cyl(m, 0, 0, [6, 7.2, 8.4], [2.0, 3.0, 2.0], 8, [C("#3a3a44"), C("#4a4a56")]); cyl(m, 0, 0, [13, 15, 18, 20.4, 21.4, 21.4, 19.6], [1.2, 3.4, 5.8, 6.6, 7.2, 5.8, 5.2], 12, [C("#30303a"), C("#3a3a46"), C("#444452"), C("#565664"), C("#565664"), C("#2a1a14")])
	for k in 6: var a := TAU * k / 6; m.spike(v(cos(a) * 6.8, 20.6, sin(a) * 6.8), v(cos(a) * 8.6, 24.2, sin(a) * 8.6), 0.8, 4, C("#565664"), C("#7a7a88"))
	for i in 9: var a := i * 2.4; m.orb(v(cos(a) * (i % 3) * 1.9, 20.4, sin(a) * (i % 3) * 1.9), v(1.5, 1.1, 1.5), [C("#ff6a18"), C("#ff9430"), C("#c83c10")][i % 3], true, 0)
	fire(m, v(0, 20.8, 0), 1.15, C("#ff7a20"), C("#ffb040"), C("#ffe890"))
	return m
static func spk() -> ML: # a dead dragon's ribs and a horned skull
	var m := ML.new(1623); var a0 := C("#c8bca0"); var a1 := C("#efe6d0")
	for i in 4:
		for s: float in [-1.0, 1.0]: m.spike(v(s * 2, 1, -9.0 + i * 5), v(s * (3.2 + i * 0.4), 14.5 + (2 if i % 3 else 0), -8.0 + i * 5), 1.5, 6, a0, a1, v(s * 8, 0, 0), 6)
	m.pole([v(0, 1.4, -14), v(0, 1.8, -4), v(0, 1.8, 6), v(0, 2.4, 11)], [1.0, 1.7, 1.8, 1.4], 7, [a0, a1], 0.9)
	for i in 5: m.spike(v(0, 2.6, -11.0 + i * 4.6), v(0, 5.2, -12.0 + i * 4.6), 1.1, 4, a0, a1)
	var k := v(0, 4.2, 15.5); m.clump(k, 4.4, 0.78, [a0, a1], k, 5, 1, 0.08); m.clump(k + v(0, -1.0, 4.4), 3.0, 0.62, [a0, a1], k, 5, 1, 0.06)
	for s: float in [-1.0, 1.0]: m.orb(k + v(s * 2.0, 0.8, 3.2), v(1.0, 0.9, 0.7), C("#1e1410"), false, 1); m.spike(k + v(s * 2.6, 2, -1.4), k + v(s * 6.8, 7.6, -6), 1.3, 6, a0, C("#8a7a62"), v(s * 1.8, -0.6, 0), 4)
	return m
static func epil() -> ML: # the spire's pillar: a silver trunk with a vine round it and a light on top
	var m := ML.new(1624); var w := C("#e6e4de"); m.box(v(-6.6, 0, -6.6), v(6.6, 2, 6.6), w.darkened(0.22)); cyl(m, 0, 0, [2, 3.4, 4.6], [6, 6, 4.2], 12, [w.darkened(0.12), w.darkened(0.05)])
	for k in 12: # a fluted shaft that narrows to the waist
		for i in 7:
			var y0 := 4.6 + i * 3.8; var y1 := y0 + 3.8; var f := func(kk: int, y: float) -> Vector3: var t := (y - 4.6) / 26.6; var r := (4.0 - 1.1 * sin(t * PI)) * (1.0 if kk % 2 else 0.88); return v(cos(TAU * kk / 12) * r, y, sin(TAU * kk / 12) * r)
			CityPieces.q(m, f.call(k, y0), f.call(k + 1, y0), f.call(k + 1, y1), f.call(k, y1), v(cos(TAU * (k + 0.5) / 12), 0, sin(TAU * (k + 0.5) / 12)), m.jit(w, 0.02) if k % 2 else w.darkened(0.06))
	for k in 8: var a := TAU * k / 8; m.spike(v(cos(a) * 3, 30, sin(a) * 3), v(cos(a) * 7.4, 37, sin(a) * 7.4), 1.7, 5, C("#c8a040"), C("#f0d080"), v(cos(a) * 1.8, -1.6, sin(a) * 1.8), 4)
	cyl(m, 0, 0, [30.6, 32, 33.4], [3.4, 4.6, 2.6], 12, [C("#c8a040"), C("#e0bc58")]); m.orb(v(0, 38, 0), v(3.8, 3.8, 3.8), C("#c4ecff"), true, 2); m.orb(v(-1.0, 39.2, 1.4), v(2.8, 2.8, 2.8), C("#f0fbff"), true, 1)
	var P: Array = []; var R: Array = []
	for i in 21: var a := i * 0.62; P.append(v(cos(a) * 4.5, 2.5 + i * 1.25, sin(a) * 4.5)); R.append(0.62 - i * 0.015)
	m.pole(P, R, 5, [C("#3a6a2c"), C("#447a34")], 1.0)
	for i in range(1, 21, 2): Props.leaf(m, P[i], v(cos(i * 0.62) + 0.3, 0.5, sin(i * 0.62)).normalized(), 3.0, 1.1, C("#5a9a44") if i % 4 == 1 else C("#6aae50"))
	return m
static func ecrys() -> ML:
	var m := ML.new(1625); var c := [C("#c8b8ff"), C("#a894f0"), C("#e4dcff"), C("#8e78dc")]
	for q in [[0.0, 0.0, 0.0, 0.0, 19.0, 3.0], [-3.6, 2.0, -0.4, 0.15, 13.0, 2.2], [3.6, -1.6, 0.42, -0.2, 14.0, 2.3], [1.4, 3.4, 0.2, 0.42, 9.0, 1.8], [-2.6, -3.0, -0.25, -0.35, 9.0, 1.6], [5.0, 2.6, 0.6, 0.3, 7.0, 1.3], [-5.6, -0.6, -0.7, 0.0, 6.4, 1.2]]: Props.prism(m, v(q[0], -0.5, q[1]), v(q[2], 1, q[3]).normalized(), q[4], q[5], c)
	m.clump(Vector3.ZERO, 6.4, 0.3, [C("#4e4a62"), C("#5e5a74")], Vector3.ZERO, 6, 1, 0.3); m.limb_box(v(0.2, 2, 2.4), v(0.2, 13, 2.6), 0.4, C("#ffffff"))
	return m
static func danv() -> ML: # the Deepforge's anvil, a hot bar on it
	var m := ML.new(1626); m.box(v(-6.4, 0, -4.6), v(6.4, 3, 4.6), C("#3a3438")); m.box(v(-5, 3, -3.6), v(5, 4.4, 3.6), C("#46404a")); cyl(m, 0, 0, [4.4, 6.6, 9], [4.0, 2.8, 3.8], 8, [C("#4a444c"), C("#56505a")])
	var st := C("#6e6872"); m.box(v(-8, 9, -3.4), v(6.4, 13.6, 3.4), st); m.box(v(-8.2, 13.2, -3.6), v(6.6, 14.2, 3.6), st.lightened(0.14)); m.spike(v(6.4, 12, 0), v(14.6, 13.4, 0), 2.6, 8, st, st.lightened(0.12), v(0, -0.6, 0), 3); m.box(v(-10.6, 11.4, -2.4), v(-8, 14, 2.4), st.darkened(0.1))
	m.box(v(-5, 14.2, -1.1), v(3.4, 15.4, 1.1), C("#ff8a30"), true); m.box(v(-3.4, 14.3, -0.7), v(1.8, 15.7, 0.7), C("#ffe08a"), true); m.box(v(3.4, 14.3, -0.6), v(9.4, 15.2, 0.6), C("#2e2a30"))
	return m
static func dpil() -> ML: # a square dwarven pillar with fire in its runes, brass at foot and head
	var m := ML.new(1627); var a := C("#4c4652"); var b := C("#5e5866"); var br := C("#b8863a")
	m.box(v(-8.6, 0, -8.6), v(8.6, 3, 8.6), a.darkened(0.12)); m.box(v(-7.4, 3, -7.4), v(7.4, 5, 7.4), a); m.box(v(-6.8, 5, -6.8), v(6.8, 6.2, 6.8), br); m.box(v(-5.2, 6.2, -5.2), v(5.2, 33, 5.2), b.darkened(0.16))
	for s in 4:
		m.xf = Transform3D(Basis(Vector3.UP, s * PI / 2), Vector3.ZERO)
		for x: float in [-1.0, 1.0]: m.box(v(x * 5.4 - 1.2, 6.2, 4.2), v(x * 5.4 + 1.2, 33, 6.2), b)
		m.box(v(-4.4, 6.2, 5.0), v(4.4, 10, 5.8), b); m.box(v(-4.4, 29.4, 5.0), v(4.4, 33, 5.8), b)
		m.limb_box(v(0, 12, 5.4), v(0, 27.4, 5.4), 0.8, C("#ff8a30")); m.limb_box(v(0, 24, 5.4), v(3, 20.6, 5.4), 0.7, C("#ff8a30")); m.limb_box(v(0, 19.6, 5.4), v(-3, 16.2, 5.4), 0.7, C("#ff8a30")); m.limb_box(v(0, 13, 5.7), v(0, 26, 5.7), 0.35, C("#ffd880"))
		for x: float in [-6.0, 0.0, 6.0]: m.orb(v(x, 5.6, 6.9), v(0.5, 0.5, 0.4), br.lightened(0.25), false, 0)
	m.xf = Transform3D.IDENTITY; m.box(v(-6.8, 33, -6.8), v(6.8, 34.4, 6.8), br); m.box(v(-7.8, 34.4, -7.8), v(7.8, 38.6, 7.8), a); m.box(v(-8.6, 38.6, -8.6), v(8.6, 40.4, 8.6), br.lightened(0.06))
	return m
static func dvat() -> ML: # a vat of molten metal
	var m := ML.new(1628); var ir := C("#4a3e44"); cyl(m, 0, 0, [2, 4, 14, 16.4, 17.6, 17.6, 14.6], [8, 9.6, 12.8, 13.2, 14.2, 11.8, 11.6], 16, [ir.darkened(0.1), ir, ir.lightened(0.06), C("#b8863a"), C("#d8a850"), C("#8a2c10")])
	for y: float in [6.0, 11.0]: cyl(m, 0, 0, [y - 0.8, y - 0.8, y + 0.8, y + 0.8], [9, 11.2 + (y - 6) * 0.24, 11.6 + (y - 6) * 0.24, 9], 16, [ir.lightened(0.18)])
	for k in 4: var a := PI / 4 + k * PI / 2; m.box(v(cos(a) * 9 - 1.6, 0, sin(a) * 9 - 1.6), v(cos(a) * 9 + 1.6, 5, sin(a) * 9 + 1.6), ir.darkened(0.2))
	for k in 16: var p := v(cos(TAU * k / 16) * 11.8, 15.6, sin(TAU * k / 16) * 11.8); var q := v(cos(TAU * (k + 1) / 16) * 11.8, 15.6, sin(TAU * (k + 1) / 16) * 11.8); up(m, p, q, v(0, 15.7, 0), C("#ff7a1a"), true); up(m, p * 0.6 + v(0.8, 6.4, 0.5), q * 0.6 + v(0.8, 6.4, 0.5), v(0.8, 15.9, 0.5), C("#ffa838"), true)
	for q in [[3.6, 2.4, 2.4], [-4.6, -3.0, 1.8], [-1.0, 5.6, 1.4], [6.0, -4.6, 1.2]]: m.orb(v(q[0], 15.9, q[1]), v(q[2], q[2] * 0.7, q[2]), C("#ffe08a"), true, 1)
	return m
static func vobl() -> ML: # the Vault's obelisk: carved blue marks, a golden point that shines
	var m := ML.new(1629); var c := C("#d0a860"); m.box(v(-9, 0, -9), v(9, 2.4, 9), c.darkened(0.32)); m.box(v(-7.8, 2.4, -7.8), v(7.8, 4.8, 7.8), c.darkened(0.2))
	for s in 4:
		m.xf = Transform3D(Basis(Vector3.UP, s * PI / 2), Vector3.ZERO)
		for i in 6: var y0 := 4.8 + i * 6.5; var y1 := y0 + 6.5; var r0 := 5.8 - i * 0.32; var r1 := 5.8 - (i + 1) * 0.32; CityPieces.q(m, v(-r0, y0, r0), v(r0, y0, r0), v(r1, y1 - 0.3, r1), v(-r1, y1 - 0.3, r1), v(0, 0, 1), m.jit(c, 0.03)); CityPieces.q(m, v(-r1, y1 - 0.3, r1), v(r1, y1 - 0.3, r1), v(r1, y1, r1 - 0.2), v(-r1, y1, r1 - 0.2), v(0, 0, 1), c.darkened(0.3))
		for i in 5:
			var y := 9.5 + i * 6.4; var z := 5.75 - (y - 4.8) * 0.05; var bl := C("#2e6a92")
			match i:
				0, 3: m.box(v(-2.6, y, z - 0.3), v(2.6, y + 1.1, z + 0.2), bl); m.box(v(-0.6, y, z - 0.3), v(0.6, y + 4, z + 0.2), bl)
				1: m.plate([Vector2(-2.6, y + 1.6), Vector2(0, y), Vector2(2.6, y + 1.6), Vector2(0, y + 3.4)], z - 0.3, z + 0.2, bl)
				2: for x: float in [-1.8, 0.0, 1.8]: m.box(v(x - 0.5, y, z - 0.3), v(x + 0.5, y + 3.4, z + 0.2), bl)
				4: m.plate([Vector2(-2.4, y), Vector2(2.4, y), Vector2(0, y + 3.6)], z - 0.3, z + 0.2, bl)
		m.xf = Transform3D.IDENTITY
	m.box(v(-4.6, 43.8, -4.6), v(4.6, 45.2, 4.6), C("#e8c050"))
	for s in 4: var a := s * PI / 2 + PI / 4; var b := a + PI / 2; CityPieces.q(m, v(cos(a) * 5.6, 45.2, sin(a) * 5.6), v(cos(b) * 5.6, 45.2, sin(b) * 5.6), v(0, 54, 0), v(0, 54, 0), v(cos(a + PI / 4), 0.5, sin(a + PI / 4)), C("#ffd860") if s % 2 else C("#ffe88a"), true)
	return m
static func vmir() -> ML: # a mirror in a gold frame, facing +z (the game turns it); its base is vbase-round, so it may turn too
	var m := ML.new(1630); var au := C("#d8a83a"); cyl(m, 0, 0, [0, 3, 4, 6, 7, 7.1], [15, 14.4, 12.4, 12, 8, 0.05], 16, [C("#7a5a34"), C("#8e6c42"), au.darkened(0.1), au])
	for s: float in [-1.0, 1.0]: m.box(v(s * 15.5 - 1.8, 6, -2.2), v(s * 15.5 + 1.8, 42, 2.2), au); m.turned([42, 44, 47], [0.1, 0.1, 0.1], 3, [au]); m.xf = Transform3D(Basis.IDENTITY, v(s * 15.5, 0, 0)); m.turned([42, 43.4, 46, 48], [2.6, 3.0, 1.6, 0.05], 8, [au, C("#f0c860")]); m.turned([6, 8, 10], [3.4, 3.4, 2.4], 8, [au.darkened(0.15), au]); m.xf = Transform3D.IDENTITY
	m.box(v(-14, 6.4, -2.4), v(14, 9, 2.4), au.darkened(0.12)); m.box(v(-13.8, 9, -1.1), v(13.8, 41, 1.1), C("#d8f4fc"), true)
	for i in 8: var a := PI * i / 8; var b := PI * (i + 1) / 8; for z: float in [1.0, -1.0]: CityPieces.q(m, v(cos(a) * 13.8, 41, z * 1.1), v(cos(a) * 13.8, 41 + sin(a) * 7, z * 1.1), v(cos(b) * 13.8, 41 + sin(b) * 7, z * 1.1), v(cos(b) * 13.8, 41, z * 1.1), v(0, 0, z), C("#d8f4fc"), true); m.limb_box(v(cos(a) * 15, 41.4 + sin(a) * 8.4, 0), v(cos(b) * 15, 41.4 + sin(b) * 8.4, 0), 1.8, C("#f0c860"), false)
	for z: float in [1.35, -1.35]:
		for q in [[-9.0, 5.0], [-2.0, 2.4]]: CityPieces.q(m, v(q[0], 11, z), v(q[0] + q[1], 11, z), v(q[0] + q[1] + 7, 39, z), v(q[0] + 7, 39, z), v(0, 0, z), C("#ffffff"), true)
	for i in 7: var a := PI * (i + 0.5) / 7; m.spike(v(cos(a) * 15, 42 + sin(a) * 8.6, 0), v(cos(a) * 21, 43 + sin(a) * 14, 0), 1.3, 4, C("#ffe07a"), C("#fff0b0"))
	return m
static func hpil() -> ML: # the Throne's broken black column, violet light in the break
	var m := ML.new(1631); var a := C("#3a3648"); var b := C("#4c4860"); m.box(v(-9.4, 0, -9.4), v(9.4, 2.6, 9.4), a.darkened(0.25)); m.box(v(-8, 2.6, -8), v(8, 5, 8), a.darkened(0.1)); cyl(m, 0, 0, [5, 7], [8, 6.6], 12, [b])
	for i in 6: var y := 7.0 + i * 5; cyl(m, 0, 0, [y, y + 0.3, y + 4.7, y + 5], [6.2, 6.7 - i * 0.12, 6.6 - i * 0.12, 6.1], 12, [a, b if i % 2 else b.darkened(0.06), a])
	for k in 12: var an := TAU * k / 12; var h := 41.0 + (k * 5 % 7); m.spike(v(cos(an) * 4.4, 36.6, sin(an) * 4.4), v(cos(an) * 4.0, h, sin(an) * 4.0), 1.9, 4, b, a)
	m.orb(v(0, 39, 0), v(3.4, 4.4, 3.4), C("#a860ff"), true, 1); m.orb(v(0, 40.4, 0), v(2.0, 3.6, 2.0), C("#e8d0ff"), true, 1)
	for P in [[v(2, 7, 6.8), v(0, 14, 7), v(3, 20, 6.6), v(1, 28, 6.4)], [v(-6.6, 12, -2), v(-6.8, 20, 1), v(-6.2, 27, -1)]]:
		for i in (P as Array).size() - 1: m.limb_box(P[i], P[i + 1], 0.42, C("#a860ff"))
	return m
static func hbrz() -> ML: # the Throne's brazier: a clawed cup of violet fire
	var m := ML.new(1632); var a := C("#2c2838"); var b := C("#413c52"); cyl(m, 0, 0, [0, 1.6, 3, 14, 16], [6, 5.6, 2.6, 2.0, 3.2], 8, [a, b, a, b]); cyl(m, 0, 0, [9, 10, 11], [2.2, 3.4, 2.2], 8, [b.lightened(0.1)]); cyl(m, 0, 0, [16, 18, 21, 21, 19.4], [3.2, 6, 7.2, 5.8, 5.0], 10, [b, a, b.lightened(0.12), C("#5a2aa0")])
	for k in 5: var an := TAU * k / 5; m.spike(v(cos(an) * 6, 17, sin(an) * 6), v(cos(an) * 6.2, 27.6, sin(an) * 6.2), 1.4, 5, b, C("#6a6284"), v(cos(an) * 3.4, 0, sin(an) * 3.4), 5)
	fire(m, v(0, 20, 0), 1.35, C("#8a40e8"), C("#b870ff"), C("#f0d8ff"))
	return m
static func pile(m: ML, c: Vector3, r: float, h: float, n: int) -> void: # a heap of coins
	m.clump(c, r, h / r, [C("#a87818"), C("#c89a24"), C("#e0b434")], c, r, 2, 0.12)
	for i in n:
		var a := rr(m, 0, TAU); var d := sqrt(m.rng.randf()) * 0.96; var y := sqrt(maxf(0.02, 1 - d * d)) * h * 1.04; var p := c + v(cos(a) * d * r, y, sin(a) * d * r); var nr := v(cos(a) * d * h / r, sqrt(maxf(0.05, 1 - d * d)) , sin(a) * d * h / r).normalized(); var u := nr.cross(v(rr(m, -1, 1), 0.2, rr(m, -1, 1))).normalized(); var w := nr.cross(u)
		var col := C("#ffdc60") if i % 3 == 0 else C("#f0c440") if i % 3 == 1 else C("#d8a62c")
		for k in 6: var e := (u * cos(k * 1.047) + w * sin(k * 1.047)) * 1.5; var f := (u * cos(k * 1.047 + 1.047) + w * sin(k * 1.047 + 1.047)) * 1.5; m.tri(p + nr * 0.5, p + f + nr * 0.3, p + e + nr * 0.3, col) if (f - nr * 0.2).cross(e - nr * 0.2).dot(nr) > 0 else m.tri(p + nr * 0.5, p + e + nr * 0.3, p + f + nr * 0.3, col)
static func gem(m: ML, p: Vector3, r: float, col: Color) -> void: m.xf = Transform3D(Basis(v(1, 0.3, 0.4).normalized(), 0.5), p); m.turned([-r, 0, r * 0.7, r * 0.7], [0.05, r, r * 0.6, 0.02], 6, [col.darkened(0.2), col, col.lightened(0.35)]); m.xf = Transform3D.IDENTITY
static func hdgold() -> ML:
	var m := ML.new(1633); pile(m, v(0, 0, 0), 16, 9, 60); pile(m, v(-10, 0, 6), 8, 5, 20); pile(m, v(10, 0, 5), 7, 4, 16); gem(m, v(5, 8.4, 5), 1.9, C("#d8404a")); gem(m, v(-8, 6, 9), 1.7, C("#3ac078")); gem(m, v(11, 5, 7), 1.5, C("#4aa8e8"))
	m.xf = Transform3D(Basis(v(0, 0, 1), 0.35), v(-3, 8.4, 1)); m.turned([0, 0.8, 1.2, 4, 7, 7.4], [2.2, 2.0, 0.6, 0.6, 2.8, 2.4], 8, [C("#e8c050")]); m.xf = Transform3D.IDENTITY
	var sw := C("#c8d0d8"); m.limb_box(v(8, 4, -4), v(3.4, 21, -6), 0.8, sw, false); m.limb_box(v(0.6, 17.4, -6), v(8, 19.4, -5.4), 0.6, C("#b8862a"), false); m.limb_box(v(3.4, 21, -6), v(2.6, 24, -6.2), 0.7, C("#5a3018"), false)
	return m
static func chest(m: ML, wd: Color, mt: Color, open: bool) -> void:
	for i in 3: m.box(v(-13.6, i * 3.8, 8.0), v(13.6, i * 3.8 + 3.6, 9), m.jit(wd, 0.03)); m.box(v(-13.6, i * 3.8, -9), v(13.6, i * 3.8 + 3.6, -8), m.jit(wd, 0.03)); m.box(v(-14, i * 3.8, -8.6), v(-13, i * 3.8 + 3.6, 8.6), m.jit(wd, 0.03)); m.box(v(13, i * 3.8, -8.6), v(14, i * 3.8 + 3.6, 8.6), m.jit(wd, 0.03))
	for x: float in [-10.5, 0.0, 10.5]: m.box(v(x - 1.3, 0, 8.8), v(x + 1.3, 11.8, 9.7), mt)
	for x: float in [-13.4, 13.4]:
		for z: float in [-8.6, 8.6]: m.box(v(x - 1.0, 0, z - 1.0), v(x + 1.0, 12, z + 1.0), mt.darkened(0.08))
	m.box(v(-14.4, 11.2, -9.4), v(14.4, 12.4, 9.4), mt.darkened(0.12))
	m.xf = Transform3D(Basis(Vector3.RIGHT, -1.25), v(0, 12.4, -9)) if open else Transform3D(Basis.IDENTITY, v(0, 12.4, -9))
	for i in 7: # the round lid
		var a := PI * i / 7; var b := PI * (i + 1) / 7; var f := func(an: float, x: float, k: float) -> Vector3: return v(x, sin(an) * 6.4 * k, 9 - cos(an) * 9.2 * k)
		var o := v(0, sin((a + b) / 2), -cos((a + b) / 2)); CityPieces.q(m, f.call(a, -14, 1), f.call(b, -14, 1), f.call(b, 14, 1), f.call(a, 14, 1), o, m.jit(wd.lightened(0.05), 0.03)); if open: CityPieces.q(m, f.call(a, -14, 0.92), f.call(b, -14, 0.92), f.call(b, 14, 0.92), f.call(a, 14, 0.92), -o, wd.darkened(0.35))
		for x: float in [-10.5, 0.0, 10.5]: CityPieces.q(m, f.call(a, x - 1.3, 1.07), f.call(b, x - 1.3, 1.07), f.call(b, x + 1.3, 1.07), f.call(a, x + 1.3, 1.07), o, mt)
		for s: float in [-1.0, 1.0]: CityPieces.q(m, f.call(a, s * 14, 1), f.call(b, s * 14, 1), v(s * 14, 0, 9), v(s * 14, 0, 9), v(s, 0, 0), wd.darkened(0.1))
	m.xf = Transform3D.IDENTITY; m.box(v(-2.2, 7.6, 9.4), v(2.2, 12.6, 10.6), mt.lightened(0.25)); m.box(v(-0.5, 8.8, 10.5), v(0.5, 10.8, 10.8), C("#1a1008"))
static func hdchest() -> ML:
	var m := ML.new(1634); chest(m, C("#5a3418"), C("#c8a030"), true); pile(m, v(0, 9.4, 0), 9.6, 5.6, 40); gem(m, v(5, 14.4, 4), 1.7, C("#d8404a")); gem(m, v(-5, 14.2, 4.6), 1.6, C("#4aa8e8"))
	for i in 9: m.orb(v(-9.0 + i * 1.5, 12.0 - sin(i * 0.39) * 3.4 + 0.4, 10.2), v(0.8, 0.8, 0.8), C("#f4f0e4"), false, 0)
	return m
static func kchest() -> ML: var m := ML.new(1635); chest(m, C("#7a5230"), C("#c8a040"), false); return m
static func hdmast() -> ML: # a broken mast with a torn sail and ropes
	var m := ML.new(1636); var w := [C("#5e4226"), C("#523820"), C("#6a4c2e")]; m.pole([v(0, 0, 0), v(-7, 20, 0), v(-14, 40, 0), v(-20, 57, 0)], [4.4, 4.0, 3.6, 3.0], 9, w, 0.8)
	for k in 6: m.spike(v(-20 + cos(k * 1.05) * 1.8, 56, sin(k * 1.05) * 1.8), v(-21.6 + cos(k * 1.05) * 2.2, 61 + k % 3 * 2.4, sin(k * 1.05) * 2.2), 1.2, 4, C("#8a6a42"), C("#a8865a"))
	m.pole([v(-32, 44, 1), v(-14, 42, 3.4), v(12, 38, 1)], [1.2, 1.9, 1.1], 7, w, 1.0); cyl(m, 0, 0, [0, 2.4, 3.2], [8, 7, 4.6], 10, [C("#4a4438"), C("#5a5446")])
	CityPieces.cloth(m, func(a: float, b: float) -> Vector3: return v(-29 + a * 38 - b * 2, 43.4 - a * 4.6 - b * (15 + 6 * sin(a * 11) - 5 * a), 3.4 + sin(b * 2.6) * 3 + sin(a * 8) * 0.8), 12, 6, func(a: float, b: float) -> Color: return C("#cfc6ac").darkened(0.10 * b + 0.05 * absf(sin(a * 14))))
	for q in [[v(-31, 44, 1), v(-26, 0, 12)], [v(11, 38, 1), v(14, 0, 9)]]: m.limb_box(q[0], q[1], 0.35, C("#a08a5a"), false)
	for y: float in [10.0, 26.0]: m.xf = Transform3D(Basis(v(0, 0, 1), 0.35), v(-y * 0.35, y, 0)); m.turned([-1.6, -1.4, 1.4, 1.6], [3.6, 4.7, 4.7, 3.6], 9, [C("#a08a5a")]); m.xf = Transform3D.IDENTITY
	return m

# ---- the old keep's maze (walls 46 long, 30 high) ----
static func kwall() -> ML:
	var m := ML.new(1640); m.box(v(-23, 0, -11.4), v(23, 30, 11.4), C("#34343c")); var y := 0.0; var st := C("#50505a")
	for r in 5:
		var h := 6.0; var x := -23.0
		for q: float in cuts(m, 46, 10, 17):
			var k := rr(m, 0.9, 1.1) * (0.8 + r * 0.05)
			for s: float in [1.0, -1.0]: var a := [v(x + 0.2, y + 0.2, 11.4 * s), v(x + q - 0.2, y + 0.2, 11.4 * s), v(x + q - 0.2, y + h - 0.2, 11.4 * s), v(x + 0.2, y + h - 0.2, 11.4 * s)]; var o := v(0, 0, 0.8 * s); var c := Color(st.r * k, st.g * k, st.b * k); var b := [a[0] + o + v(0.5, 0.5, 0), a[1] + o + v(-0.5, 0.5, 0), a[2] + o + v(-0.5, -0.5, 0), a[3] + o + v(0.5, -0.5, 0)]; CityPieces.q(m, b[0], b[1], b[2], b[3], v(0, 0, s), c); CityPieces.q(m, a[2], a[3], b[3], b[2], v(0, 1, s), c.lightened(0.08)); CityPieces.q(m, a[0], a[1], b[1], b[0], v(0, -1, s), c.darkened(0.2))
			x += q
		y += h
	for i in 3: m.box(v(-23.4 + i * 15.6, 30, -13), v(-7.9 + i * 15.6, 34, 13), m.jit(C("#62626c"), 0.03))
	for i in 5: var c := v(rr(m, -20, 20), rr(m, 1, 5), 12.2); m.clump(c, rr(m, 1.4, 2.6), 0.7, [C("#3a4a2a"), C("#4a5c34")], c, 2, 0, 0.3)
	return m
static func kpost() -> ML:
	var m := ML.new(1641); m.box(v(-14, 0, -14), v(14, 38, 14), C("#3c3c44"))
	for r in 5:
		for s in 4: m.xf = Transform3D(Basis(Vector3.UP, s * PI / 2), Vector3.ZERO); var c := rr(m, -4, 4) ; for q in [[-15.0, c], [c, 15.0]]: m.box(v(q[0] + 0.2, r * 7.6 + 0.2, 13.4), v(q[1] - 0.2, r * 7.6 + 7.4, 15), m.jit(C("#5a5a64"), 0.05).darkened(0.16 - r * 0.04))
	m.xf = Transform3D.IDENTITY; m.box(v(-16.6, 38, -16.6), v(16.6, 41, 16.6), C("#6a6a74")); m.box(v(-14.6, 41, -14.6), v(14.6, 43, 14.6), C("#74747e"))
	return m
static func ktorch() -> ML: var m := ML.new(1642); m.box(v(-1.8, 15, -1.4), v(1.8, 24, 0), C("#3a3a42")); m.limb_box(v(0, 17, 0), v(0, 22, 3), 0.7, C("#4a4a54"), false); m.spike(v(0, 27, 3), v(0, 15, 3), 1.6, 6, C("#6a4a2a"), C("#4a3018")); cyl(m, 0, 3, [23.6, 27, 28], [1.7, 3.2, 2.8], 8, [C("#3a3a44"), C("#50505c")]); fire(m, v(0, 27, 3), 0.95, C("#ff7a20"), C("#ffb040"), C("#ffe890")); return m
static func step(m: ML, x: float, y0: float, y1: float, z0: float, z1: float, col: Color) -> void: # a stair of four stones with a worn lip
	for i in 4: var w := x * 0.5; m.box(v(-x + i * w + 0.15, y0, z0), v(-x + (i + 1) * w - 0.15, y1 - 0.8, z1), m.jit(col, 0.03).darkened(0.12)); m.box(v(-x + i * w + 0.15, y1 - 0.8, z0), v(-x + (i + 1) * w - 0.15, y1 - rr(m, 0, 0.3), z1 + 0.7), m.jit(col, 0.03))
static func kstairs() -> ML:
	var m := ML.new(1643)
	for q in 6: step(m, 26, 0, (q + 1) * 6, -q * 7 + 14, -q * 7 + 21, C("#5a5a62").lightened(q * 0.055))
	for s: float in [-1.0, 1.0]:
		for r in 7:
			var z := -27.0
			for q: float in cuts(m, 48, 9, 15): m.box(v(s * 29 - 3.2, r * 6.2 + 0.1, z + 0.1), v(s * 29 + 3.2, r * 6.2 + 6.1, z + q - 0.1), m.jit(C("#4c4c56"), 0.05)); z += q
		m.box(v(s * 29 - 4, 43.4, -28), v(s * 29 + 4, 46, 22), C("#62626c")); m.box(v(s * 29 - 1.2, 30, 21), v(s * 29 + 1.2, 38, 22.6), C("#3a3a42")); fire(m, v(s * 29, 38.6, 24), 0.8, C("#ff7a20"), C("#ffb040"), C("#ffe890")); m.spike(v(s * 29, 39.4, 24), v(s * 29, 31, 24), 1.5, 6, C("#6a4a2a"), C("#4a3018"))
	m.box(v(-26, 36, -27), v(26, 44, -24), C("#0c0806"))
	for i in 9: var a := PI * i / 9; var b := PI * (i + 1) / 9; m.plate([Vector2(cos(a) * 25, 37 + sin(a) * 9), Vector2(cos(a) * 31, 37 + sin(a) * 15), Vector2(cos(b) * 31, 37 + sin(b) * 15), Vector2(cos(b) * 25, 37 + sin(b) * 9)], -27, -20.6, m.jit(C("#6a6a74"), 0.05))
	return m
static func kdown() -> ML:
	var m := ML.new(1644); upq(m, v(-28, 0.1, -26), v(28, 0.1, -26), v(28, 0.1, 26), v(-28, 0.1, 26), C("#0a0806"))
	for q in 5: for i in 4: m.box(v(-26 + i * 13 + 0.15, 0.1, -22 + q * 9), v(-13 + i * 13 - 0.15, 1.6 - q * 0.26, -14.6 + q * 9), m.jit(C("#5e5e66").darkened(q * 0.17), 0.03))
	for s: float in [-1.0, 1.0]:
		for i in 4: m.box(v(s * 30 - 2.6, 0, -26 + i * 13 + 0.15), v(s * 30 + 2.6, 9.6, -13 + i * 13 - 0.15), m.jit(C("#5a5a64"), 0.05))
		m.box(v(s * 30 - 3.3, 9.6, -26.6), v(s * 30 + 3.3, 11.4, 26.6), C("#6c6c76"))
	return m
static func kdoor() -> ML: # the way out: stone jambs, an arch, a studded door
	var m := ML.new(1645)
	for s: float in [-1.0, 1.0]:
		for r in 5: m.box(v(s * 35 - 5.4, r * 6.8 + 0.1, -7), v(s * 35 + 5.4, r * 6.8 + 6.7, 7.4 if r % 2 else 6.6), m.jit(C("#5e5e68"), 0.05))
	m.box(v(-43, 34, -8), v(43, 38, 8), C("#6e6e78")); m.box(v(-41, 38, -7), v(41, 41, 7), C("#62626c")); m.box(v(-29.6, 0, -2), v(29.6, 34, 0), C("#120c08"))
	for i in 10: m.box(v(-29 + i * 5.8 + 0.15, 0.4, 0), v(-23.2 + i * 5.8 - 0.15, 33.4, 1.8), m.jit(C("#5a3e24"), 0.05))
	for y: float in [6.0, 17.0, 28.0]: m.box(v(-29, y - 1.3, 1.6), v(29, y + 1.3, 2.5), C("#34343c")); for i in 10: m.orb(v(-26.1 + i * 5.8, y, 2.6), v(0.8, 0.8, 0.5), C("#7a7a86"), false, 0)
	m.box(v(-0.5, 0.4, 1.7), v(0.5, 33.4, 2.1), C("#1a120c")); for s: float in [-1.0, 1.0]: m.limb_box(v(s * 3.4, 14, 3.4), v(s * 3.4, 20, 3.4), 0.7, C("#c8a040"), false)
	m.plate([Vector2(0, 43.6), Vector2(4.4, 41), Vector2(3.4, 35.6), Vector2(0, 33.4), Vector2(-3.4, 35.6), Vector2(-4.4, 41)], 8, 9.6, C("#a8883e"), 0.8)
	return m
