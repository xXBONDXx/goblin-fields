# The building kit (list 12). The game puts every house, inn, shop, castle and tower together from these (src/3d/building-kit.js):
# - surfaces (tile, slate, scale, thatch, stone, block, brick, plast, adobe, plank): one patch each, x along the wall, y up it, z out from
#   it, starting at 0, 0. The game lays them side by side over a wall or a roof and cuts them to its edges, so they may stick out past the
#   patch's own size (SIZE; the same numbers are in building-kit.js), but must join up with the next one.
# - pieces (win, winA, shut, fbox, door, doorA, leaf, chcap, lamp, tank, ridge): their back at z 0, their foot at y 0, the middle at x 0.
# Colours are slots, in greys: 0.75 is the building's own colour, more is lighter, less darker.
class_name BuildingKit
extends RefCounted

const ALL := ["tile", "slate", "scale", "thatch", "stone", "block", "brick", "plast", "adobe", "plank", "win", "winA", "shut", "fbox", "door", "doorA", "leaf", "chcap", "lamp", "tank", "ridge"]

static func v(x: float, y: float, z: float) -> Vector3: return Vector3(x, y, z)
static func C(s: String) -> Color: return Color(s)
static func g(k: float) -> Color: return Color(k, k, k)
static func rr(m: ML, a: float, b: float) -> float: return m.rng.randf_range(a, b)

# lengths that add up to w, each between a and b
static func cuts(m: ML, w: float, a: float, b: float) -> Array:
	var n := maxi(1, int(round(w / ((a + b) * 0.5)))); var L: Array = []; var s := 0.0
	for i in n:
		var q := rr(m, a, b); L.append(q); s += q
	for i in n: L[i] = L[i] * w / s
	return L

# ---- roofs ----
# one shingle: its foot stands h off the roof; pt = how much its middle hangs down (elven ones are pointed)
static func shingle(m: ML, x0: float, x1: float, y0: float, y1: float, h: float, k: float, pt: float = 0.0) -> void:
	var a := v(x0, y0, h); var b := v(x1, y0, h); var c := v(x1, y1, 0.12); var d := v(x0, y1, 0.12); var dk := g(k * 0.55)
	if pt > 0.0:
		var e := v((x0 + x1) * 0.5, y0 - pt, h * 1.1); m.quad(a - v(0, 0, h), e - v(0, 0, h), e, a, dk); m.quad(e - v(0, 0, h), b - v(0, 0, h), b, e, dk); m.tri(a, e, (c + d) * 0.5, g(k * 1.04)); m.tri(e, b, (c + d) * 0.5, g(k * 0.97)); m.tri(a, (c + d) * 0.5, d, g(k * 1.04)); m.tri(b, c, (c + d) * 0.5, g(k * 0.97)); return
	m.quad(v(x0, y0, 0), v(x1, y0, 0), b, a, dk); m.quad(a, b, c, d, g(k)); m.quad(b, v(x1, y0, 0), v(x1, y1, 0), c, dk)

static func roof(seed_: int, w: float, hh: float, rows: int, n: int, h: float, amt: float, pt: float) -> ML:
	var m := ML.new(seed_); m.slot = 1; var rh := hh / rows
	for r in rows:
		for i in n:
			var o := 0.5 if r % 2 == 1 else 0.0; var x := (i + o) * w / n; var dr := rr(m, 0.0, 0.5) if pt == 0.0 else 0.0
			shingle(m, x + 0.08, x + w / n - 0.08, r * rh - dr, (r + 1) * rh + 0.35, h * rr(m, 0.8, 1.15), 0.75 + rr(m, -amt, amt), pt)
	return m

static func tile() -> ML: return roof(701, 36, 20, 4, 5, 1.0, 0.09, 0.0)
static func slate() -> ML: return roof(702, 36, 18, 4, 6, 0.7, 0.13, 0.0)
static func scale() -> ML: return roof(703, 32, 18, 4, 5, 0.8, 0.09, 2.4)

static func thatch() -> ML: # courses of straw, ragged at the foot
	var m := ML.new(704); m.slot = 1; var x := 0.0
	for r in 3:
		x = 0.0
		for w in cuts(m, 36, 1.6, 2.8):
			var y := r * 6.0 - rr(m, 0.0, 1.5); var h := rr(m, 1.0, 1.7); var k := 0.75 + rr(m, -0.12, 0.13)
			m.quad(v(x, y, 0), v(x + w, y, 0), v(x + w * 0.9, y, h), v(x + w * 0.1, y, h), g(k * 0.5)); m.quad(v(x + w * 0.1, y, h), v(x + w * 0.9, y, h), v(x + w, r * 6.0 + 6.3, 0.2), v(x, r * 6.0 + 6.3, 0.2), g(k)); x += w
	return m

# ---- walls ----
# a dressed block with sloping edges
static func blk(m: ML, x0: float, x1: float, y0: float, y1: float, h: float, e: float, k: float) -> void:
	var a := v(x0, y0, 0); var b := v(x1, y0, 0); var c := v(x1, y1, 0); var d := v(x0, y1, 0); var A := v(x0 + e, y0 + e, h); var B := v(x1 - e, y0 + e, h); var K := v(x1 - e, y1 - e, h); var D := v(x0 + e, y1 - e, h)
	m.quad(a, b, B, A, g(k * 0.74)); m.quad(b, c, K, B, g(k * 0.88)); m.quad(c, d, D, K, g(k * 1.14)); m.quad(d, a, A, D, g(k * 1.05)); m.quad(A, B, K, D, g(k))

static func courses(seed_: int, w: float, rows: Array, a: float, b: float, gap: float, h: float, e: float, amt: float, rough: float) -> ML:
	var m := ML.new(seed_); m.slot = 1; var y := 0.0
	for r in rows.size():
		var x := rr(m, 0.0, a) if rows.size() > 1 else 0.0
		for q in cuts(m, w, a, b):
			blk(m, x + gap, x + q - gap, y + gap + rr(m, 0, rough), y + rows[r] - gap - rr(m, 0, rough), h * rr(m, 0.7, 1.2), e, 0.78 + rr(m, -amt, amt)); x += q
		y += rows[r]
	return m

static func stone() -> ML: return courses(705, 48, [5.2, 6.4, 4.6, 5.8], 6, 12, 0.3, 0.7, 0.7, 0.12, 0.6)
static func block() -> ML: return courses(706, 64, [9, 8, 9], 13, 20, 0.22, 0.7, 0.6, 0.06, 0.0)

static func brick() -> ML:
	var m := ML.new(707); m.slot = 1
	for r in 4:
		for i in 3:
			var x := i * 5.4 + (2.7 if r % 2 == 1 else 0.0); var k := 0.8 + rr(m, -0.13, 0.12); m.quad(v(x + 0.25, r * 3.0 + 0.25, 0.4), v(x + 5.15, r * 3.0 + 0.25, 0.4), v(x + 5.15, r * 3.0 + 2.75, 0.4), v(x + 0.25, r * 3.0 + 2.75, 0.4), g(k))
	return m

# trowelled plaster: uneven patches of nearly one colour. bits = how many places show the bricks under it
static func render(seed_: int, w: float, hh: float, nx: int, ny: int, amt: float, bits: int) -> ML:
	var m := ML.new(seed_); m.slot = 1; var P: Array = []
	for j in ny + 1:
		var R: Array = []
		for i in nx + 1:
			var p := v(w * i / nx, hh * j / ny, 0.05)
			if j > 0 and j < ny: p.y += rr(m, -1.0, 1.0) * hh / ny * 0.32
			if i > 0 and i < nx: p.x += rr(m, -1.0, 1.0) * w / nx * 0.32
			R.append(p)
		P.append(R)
	for j in ny + 1: P[j][nx] = P[j][0] + v(w, 0, 0)
	for i in nx + 1: P[ny][i] = v(P[0][i].x, hh, 0.05)
	for j in ny:
		for i in nx: m.quad(P[j][i], P[j][i + 1], P[j + 1][i + 1], P[j + 1][i], g(0.76 + rr(m, -amt, amt)))
	for b in bits:
		var x := rr(m, 4, w - 14); var y := rr(m, 4, hh - 10)
		for r in 3:
			for i in 2:
				var q := x + i * 4.4 + (2.0 if r == 1 else 0.0); m.quad(v(q, y + r * 2.4, 0.3), v(q + 4.0, y + r * 2.4, 0.3), v(q + 4.0, y + r * 2.4 + 2.0, 0.3), v(q, y + r * 2.4 + 2.0, 0.3), g(0.62 + rr(m, -0.06, 0.06)))
	return m

static func plast() -> ML: return render(708, 60, 44, 6, 5, 0.022, 0)
static func adobe() -> ML: return render(709, 72, 48, 8, 6, 0.045, 2)

static func plank() -> ML: # weatherboards, each over the one below
	var m := ML.new(710); m.slot = 1
	for r in 5:
		var x := rr(m, 0.0, 20.0)
		for w in cuts(m, 64, 24, 40):
			var k := 0.75 + rr(m, -0.09, 0.09); var y := r * 5.0; m.quad(v(x + 0.1, y, 0), v(x + w - 0.1, y, 0), v(x + w - 0.1, y, 0.8), v(x + 0.1, y, 0.8), g(k * 0.5)); m.quad(v(x + 0.1, y, 0.8), v(x + w - 0.1, y, 0.8), v(x + w - 0.1, y + 2.6, 0.5), v(x + 0.1, y + 2.6, 0.5), g(k)); m.quad(v(x + 0.1, y + 2.6, 0.5), v(x + w - 0.1, y + 2.6, 0.5), v(x + w - 0.1, y + 5.1, 0.12), v(x + 0.1, y + 5.1, 0.12), g(k * 0.94)); x += w
	return m

# ---- pieces ----
static func pane(m: ML, x0: float, x1: float, y0: float, y1: float, z: float, k: float) -> void: # lit glass; slot colours can't glow, so its shade is its own
	m.quad(v(x0, y0, z), v(x1, y0, z), v(x1, y1, z), v(x0, y1, z), C("#f0c860").lerp(C("#fff0b0"), k), true)

# a window with lead between its panes. slot 1 = the frame, 2 = the sill. 24 wide, 17 high of glass
static func win() -> ML:
	var m := ML.new(720)
	for i in 4:
		for j in 3: pane(m, -11.8 + i * 5.9, -11.8 + (i + 1) * 5.9, 1.6 + j * 5.6, 1.6 + (j + 1) * 5.6, 0.4, clampf(0.75 - absf(i - 1.5) * 0.22 - j * 0.18 + rr(m, -0.12, 0.12), 0, 1))
	m.slot = 1
	for i in [1, 3]: m.box(v(-11.8 + i * 5.9 - 0.25, 1.6, 0.3), v(-11.8 + i * 5.9 + 0.25, 18.4, 0.8), g(0.7))
	for j in [1, 2]: m.box(v(-11.8, 1.35 + j * 5.6, 0.3), v(11.8, 1.85 + j * 5.6, 0.8), g(0.7))
	m.box(v(-0.8, 1.6, 0.2), v(0.8, 18.4, 1.5), g(0.8))
	for s in [-1, 1]: m.box(v(s * 12.6 - 1.2, 0, 0), v(s * 12.6 + 1.2, 19.8, 1.9), g(0.8))
	m.box(v(-13.8, 18.2, 0), v(13.8, 20.6, 2.2), g(0.88)); m.box(v(-14.6, 20.4, 0), v(14.6, 21.4, 2.9), g(0.75)); m.slot = 2; m.box(v(-15, -1.8, 0), v(15, 1.4, 3.6), g(0.8)); m.box(v(-13.6, -3.0, 0), v(13.6, -1.8, 2.0), g(0.62)); return m

# an arched one: 12 wide, 20 high. slot 1 = the stone round it
static func winA() -> ML:
	var m := ML.new(721); var O: Array = [v(5.6, 0, 0.4), v(5.6, 12, 0.4)]
	for i in 7:
		var a := PI * i / 6.0; O.append(v(cos(a) * 5.6, 12 + sin(a) * 6.6, 0.4))
	O.append(v(-5.6, 0, 0.4)); var ce := v(0, 9, 0.4)
	for i in O.size(): m.tri(ce, O[i], O[(i + 1) % O.size()], C("#f0c860").lerp(C("#fff0b0"), 0.35 + 0.35 * (i % 2)), true)
	m.slot = 1
	for s in [-1, 1]:
		for j in 3: m.box(v(s * 6.9 - 1.5, j * 4.0 + 0.1, 0), v(s * 6.9 + 1.5, j * 4.0 + 3.9, 1.7 + (j % 2) * 0.3), g(0.82 - (j % 2) * 0.1))
	for i in 7:
		var a := PI * i / 6.0; m.xf = Transform3D(Sculpt.turn(0, 0, a - PI / 2), v(cos(a) * 6.9, 12 + sin(a) * 7.9, 0)); m.box(v(-2.1, -1.5, 0), v(2.1, 1.6 + (0.8 if i == 3 else 0.0), 2.2 if i == 3 else 1.8), g(0.84 - (i % 2) * 0.1))
	m.xf = Transform3D.IDENTITY; m.box(v(-9.4, -2.2, 0), v(9.4, 0, 3), g(0.8)); m.box(v(-0.35, 0, 0.3), v(0.35, 18.4, 0.9), g(0.45)); m.box(v(-5.6, 6, 0.3), v(5.6, 6.6, 0.9), g(0.45)); m.box(v(-5.6, 12, 0.3), v(5.6, 12.6, 0.9), g(0.45)); return m

static func shut() -> ML: # one shutter, 7 wide and 18 high, its slats sloping. slot 1
	var m := ML.new(722); m.slot = 1
	for s in [-1, 1]: m.box(v(s * 3.0 - 0.7, 0, 0), v(s * 3.0 + 0.7, 18, 1.3), g(0.8))
	for y in [0.0, 8.2, 16.6]: m.box(v(-2.4, y, 0), v(2.4, y + 1.5, 1.2), g(0.76))
	for q in [1.6, 9.8]:
		for i in 4: m.quad(v(-2.3, q + i * 1.65, 0.95), v(2.3, q + i * 1.65, 0.95), v(2.3, q + (i + 1) * 1.65, 0.25), v(-2.3, q + (i + 1) * 1.65, 0.25), g(0.7 + 0.05 * (i % 2)))
	return m

static func fbox() -> ML: # a box of flowers, 24 wide, its top at y 4.5. slot 1 = the box
	var m := ML.new(723); m.slot = 1; m.box(v(-12, 0, 0), v(12, 4.4, 4.6), g(0.75)); m.box(v(-12.6, 3.6, 0), v(12.6, 4.7, 5.2), g(0.85)); m.box(v(-10, -1.6, 0.4), v(-8.6, 0, 3), g(0.6)); m.box(v(8.6, -1.6, 0.4), v(10, 0, 3), g(0.6)); m.slot = 0; var F := [C("#e04848"), C("#f0d040"), C("#e070c0"), C("#7a8af0"), C("#f4f0e6")]
	for i in 11: m.orb(v(-11 + i * 2.2, 5.2 + (i % 3) * 0.5, 2.4 + (i % 2) * 1.6), v(1.9, 1.4, 1.6), [C("#3f7f32"), C("#54963e"), C("#336a2a")][i % 3], false, 0)
	for i in 6: m.spike(v(-10 + i * 4, 4.4, 4.8), v(-10.6 + i * 4.2, 1.2 - (i % 3), 5.8), 0.9, 4, C("#54963e"), C("#6ab04a"))
	for i in 9: m.orb(v(-10.4 + i * 2.6, 7.2 + (i * 5 % 3) * 0.6, 2.8 + (i % 3) * 0.9), v(1.2, 1.0, 1.2), F[(i * 2) % 5], false, 0)
	return m

# a plank door: 20 wide, 23 high. slot 1 = the door, 2 = its frame
static func door() -> ML:
	var m := ML.new(724); m.slot = 1
	for i in 5: m.box(v(-10 + i * 4.0 + 0.12, 0, 0), v(-10 + (i + 1) * 4.0 - 0.12, 23, 1.2 + (i % 2) * 0.25), g(0.75 + rr(m, -0.07, 0.07)))
	m.slot = 0
	for y in [4.4, 17.2]:
		m.box(v(-10, y, 1.2), v(5.6, y + 1.5, 2.0), C("#34343a")); m.spike(v(5.4, y + 0.75, 1.6), v(8.4, y + 0.75, 1.6), 1.2, 4, C("#34343a"), C("#4a4a52"))
		for x in [-8.4, -3.0, 2.4]: m.orb(v(x, y + 0.75, 2.1), v(0.5, 0.5, 0.35), C("#5e5e68"), false, 0)
	m.quad(v(-3.2, 12.0, 1.6), v(3.2, 12.0, 1.6), v(3.2, 16.4, 1.6), v(-3.2, 16.4, 1.6), C("#ffd878"), true); m.box(v(-0.3, 12.0, 1.6), v(0.3, 16.4, 2.0), C("#34343a")); m.box(v(-3.8, 11.4, 1.4), v(3.8, 12.1, 2.1), C("#34343a")); m.box(v(-3.8, 16.3, 1.4), v(3.8, 17.0, 2.1), C("#34343a"))
	for s in [-1, 1]: m.box(v(s * 3.5 - 0.35, 11.4, 1.4), v(s * 3.5 + 0.35, 17.0, 2.1), C("#34343a"))
	m.orb(v(7.4, 10, 2.0), v(1.2, 1.2, 0.5), C("#c8a030"), false, 1); m.orb(v(7.4, 9.2, 2.6), v(0.8, 0.8, 0.5), C("#f0d060"), false, 0)
	m.slot = 2
	for s in [-1, 1]: m.box(v(s * 11.4 - 1.4, 0, 0), v(s * 11.4 + 1.4, 24, 2.6), g(0.78))
	m.box(v(-14.4, 23, 0), v(14.4, 26.2, 3.2), g(0.84)); m.box(v(-15.2, 26, 0), v(15.2, 27, 3.8), g(0.7)); m.box(v(-12, 0, 0), v(12, 0.9, 3.4), g(0.62)); return m

# an arched double door: 24 wide, 34 high. slot 1 = the doors, 2 = the stones round it
static func doorA() -> ML:
	var m := ML.new(725); m.slot = 1
	for i in 6:
		var x := -12 + i * 4.0; var hh := 22.0 + sqrt(maxf(0.0, 144.0 - pow(x + 2.0, 2))) * 0.98; m.box(v(x + 0.12, 0, 0), v(x + 3.88, hh, 1.2 + (i % 2) * 0.25), g(0.75 + rr(m, -0.07, 0.07)))
	m.slot = 0; m.box(v(-0.3, 0, 1.0), v(0.3, 33, 1.7), C("#1c1410"))
	for y in [5.0, 21.0]:
		for s in [-1, 1]: m.box(v(minf(s * 1.6, s * 11.8), y, 1.2), v(maxf(s * 1.6, s * 11.8), y + 1.7, 2.0), C("#34343a")); m.orb(v(s * 4, y + 0.85, 2.1), v(0.55, 0.55, 0.35), C("#5e5e68"), false, 0); m.orb(v(s * 9, y + 0.85, 2.1), v(0.55, 0.55, 0.35), C("#5e5e68"), false, 0)
	for s in [-1, 1]: m.orb(v(s * 2.8, 13, 2.1), v(1.3, 1.5, 0.6), C("#c8a030"), false, 1)
	m.slot = 2
	for s in [-1, 1]:
		for j in 4: m.box(v(s * 14.2 - 2.4 - (j % 2) * 0.6, j * 5.5 + 0.1, 0), v(s * 14.2 + 2.4 + (j % 2) * 0.6, j * 5.5 + 5.4, 2.6 + (j % 2) * 0.4), g(0.82 - (j % 2) * 0.1))
	for i in 9:
		var a := PI * i / 8.0; m.xf = Transform3D(Sculpt.turn(0, 0, a - PI / 2), v(cos(a) * 14.2, 22 + sin(a) * 14.2, 0)); m.box(v(-2.9, -2.4, 0), v(2.9, 2.6 + (1.4 if i == 4 else 0.0), 3.6 if i == 4 else 2.8), g(0.84 - (i % 2) * 0.1))
	m.xf = Transform3D.IDENTITY; return m

static func leaf() -> ML: # an open door by itself, 24 wide, 30 high. slot 1
	var m := ML.new(726); m.slot = 1
	for i in 5: m.box(v(-12 + i * 4.8 + 0.12, 0, 0), v(-12 + (i + 1) * 4.8 - 0.12, 30, 1.0 + (i % 2) * 0.25), g(0.75 + rr(m, -0.07, 0.07)))
	m.slot = 0
	for y in [5.0, 22.6]:
		m.box(v(-10, y, 1.0), v(12, y + 1.7, 1.9), C("#34343a"))
		for x in [-7.0, 0.0, 7.0]: m.orb(v(x, y + 0.85, 2.0), v(0.55, 0.55, 0.35), C("#5e5e68"), false, 0)
	m.orb(v(-8.6, 14.6, 1.9), v(1.3, 1.3, 0.6), C("#e8c040"), false, 1); return m

static func chcap() -> ML: # a chimney's top, 14 x 12 below: a stepped rim and two pots. slot 1 = the rim, 2 = the pots
	var m := ML.new(727); m.slot = 1; m.box(v(-8, 0, -7), v(8, 1.6, 7), g(0.7)); m.box(v(-9, 1.6, -8), v(9, 3.8, 8), g(0.85)); m.box(v(-7.4, 3.8, -6.4), v(7.4, 4.8, 6.4), g(0.6)); m.slot = 2
	for s in [-1, 1]:
		m.xf = Transform3D(Basis.IDENTITY, v(s * 3.6, 4.6, 0)); m.turned([0, 0.6, 5.4, 6.0, 7.2, 7.4], [2.9, 3.0, 2.3, 2.9, 2.9, 1.9], 9, [g(0.7), g(0.8), g(0.7), g(0.9), g(0.85)])
		m.slot = 0; m.turned([7.0, 7.01], [2.0, 0.0], 9, [C("#17110e")]); m.slot = 2
	m.xf = Transform3D.IDENTITY; return m

static func lamp() -> ML: # a lantern on an iron arm: the arm's root at 0, 0, the lantern hanging 6 out
	var m := ML.new(728); var i := C("#2a2a30"); m.box(v(-1.3, -3, 0), v(1.3, 3, 0.7), i); m.box(v(-0.5, 1.4, 0), v(0.5, 2.4, 6.8), i); m.limb_box(v(0, -2.4, 0.6), v(0, 1.4, 4.4), 0.4, i, false); m.xf = Transform3D(Basis.IDENTITY, v(0, -7.6, 6)); m.turned([0, 0.6, 1.2], [1.6, 2.7, 2.5], 6, [i, i]); m.turned([1.2, 6.2], [1.9, 2.3], 6, [C("#ffe08a")], 1.0, true); m.turned([6.2, 6.8, 8.8, 8.9], [3.2, 3.0, 0.8, 0.0], 6, [i, i.lightened(0.1), i])
	for k in 6: m.limb_box(v(cos(k * TAU / 6) * 2.3, 1.0, sin(k * TAU / 6) * 2.3), v(cos(k * TAU / 6) * 2.7, 6.4, sin(k * TAU / 6) * 2.7), 0.25, i, false)
	m.xf = Transform3D.IDENTITY; return m

static func tank() -> ML: # an inn's sign: an arm out from the wall (root 0, 0), the board under it, with a tankard on both sides. slot 1 = the board
	var m := ML.new(729); var i := C("#2a2a30"); m.box(v(-0.9, -0.9, 0), v(0.9, 0.9, 19), i); m.limb_box(v(0, -7, 0), v(0, -0.6, 7), 0.55, i, false); m.orb(v(0, 0, 19.6), v(1.4, 1.4, 1.4), C("#c8a030"), false, 1)
	for z in [6.0, 16.0]: m.box(v(-0.3, -3.6, z - 0.3), v(0.3, -0.6, z + 0.3), i)
	m.slot = 1; m.box(v(-1.0, -17.4, 3.6), v(1.0, -3.6, 18.4), g(0.75)); m.box(v(-1.4, -18.2, 2.8), v(1.4, -16.8, 19.2), g(0.9)); m.box(v(-1.4, -4.4, 2.8), v(1.4, -3.0, 19.2), g(0.9)); m.box(v(-1.4, -17, 2.8), v(1.4, -4, 4.2), g(0.9)); m.box(v(-1.4, -17, 17.8), v(1.4, -4, 19.2), g(0.9)); m.slot = 0
	for s in [-1, 1]: # the tankard
		m.box(v(minf(s * 1.0, s * 1.9), -15.4, 7.4), v(maxf(s * 1.0, s * 1.9), -8.0, 13.2), C("#e8c040")); m.box(v(minf(s * 1.0, s * 2.1), -8.2, 6.8), v(maxf(s * 1.0, s * 2.1), -6.2, 13.8), C("#fbf4e2")); m.box(v(minf(s * 1.0, s * 1.8), -10.0, 13.2), v(maxf(s * 1.0, s * 1.8), -9.0, 15.6), C("#c8a030")); m.box(v(minf(s * 1.0, s * 1.8), -14.0, 13.2), v(maxf(s * 1.0, s * 1.8), -13.0, 15.6), C("#c8a030")); m.box(v(minf(s * 1.0, s * 1.8), -14, 14.6), v(maxf(s * 1.0, s * 1.8), -9, 15.6), C("#c8a030"))
	return m

static func ridge() -> ML: # ridge tiles along x, 12 long, lying over the ridge at y 0. slot 1
	var m := ML.new(730); m.slot = 1
	for i in 2:
		var x := i * 6.0; var k := 0.75 + rr(m, -0.07, 0.07); var h := 0.5 if i == 0 else 0.0; var P := [v(0, -2.6, 3.6), v(0, 0.6 + h, 1.7), v(0, 0.6 + h, -1.7), v(0, -2.6, -3.6)]
		for j in 3: m.quad(P[j] + v(x, 0, 0), P[j] + v(x + 6.2, 0, 0), P[j + 1] + v(x + 6.2, 0, 0), P[j + 1] + v(x, 0, 0), g(k * [0.9, 1.1, 0.9][j]))
		m.quad(P[0] + v(x, 0, 0), P[1] + v(x, 0, 0), P[2] + v(x, 0, 0), P[3] + v(x, 0, 0), g(k * 0.55)); m.quad(P[3] + v(x + 6.2, 0, 0), P[2] + v(x + 6.2, 0, 0), P[1] + v(x + 6.2, 0, 0), P[0] + v(x + 6.2, 0, 0), g(k * 0.55))
	return m
