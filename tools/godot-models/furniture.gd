# Shop and inn furniture (list 5): IBM in src/3d/buildings.js. Same footprint and height as the old models. The counters' goods
# (goods*) stand on the one counter, cnt (its top is at y 16.5); the game puts them together. The smelters are in smelters.gd.
class_name Furniture
extends RefCounted

const ALL := ["cnt", "cntB", "goodsW", "goodsA", "goodsS", "goodsG", "goodsF", "goodsL", "goodsV", "goodsI", "goodsU", "grind", "bsw", "crateX", "hotbox", "rackR",
	"mannS", "mannB", "mannD", "mannC", "shStand", "chest", "chestU", "chestO", "coins", "bags", "plant", "tbl", "appl", "crateF", "chairF", "dress", "globe", "scrolls", "herbp", "potV"]
const T := 16.5 # the counter's top

static func C(s: String) -> Color: return Color(s)
static func v(x: float, y: float, z: float) -> Vector3: return Vector3(x, y, z)
# what follows is made at p, turned by r, k times as big; off() ends it
static func at(m: ML, p: Vector3, r: Vector3 = Vector3.ZERO, k: float = 1.0) -> void: m.xf = Transform3D(Sculpt.turn(r.x, r.y, r.z).scaled(Vector3(k, k, k)), p)
static func off(m: ML) -> void: m.xf = Transform3D.IDENTITY
static func beam(m: ML, a: Vector3, b: Vector3, w: float, c: Color, n: int = 2) -> void: CityPieces.beam(m, a, b, w, c, n)

# ---- small things ----
static func coins_(m: ML, p: Vector3, n: int, r: float = 2.3) -> void: # a stack
	var g := [C("#e8c030"), C("#d8ac24"), C("#f0cc48")]
	for i in n:
		at(m, p + v(sin(i * 2.3) * 0.25, i * 0.8, cos(i * 1.7) * 0.25)); m.turned([0, 0.72, 0.721], [r, r, 0.0], 10, [(g[i % 3] as Color).darkened(0.18), g[(i + 1) % 3]])
	off(m)

static func coin(m: ML, p: Vector3, r: float = 2.0) -> void:
	at(m, p); m.turned([0, 0.5, 0.501], [r, r, 0.0], 9, [C("#c89a20"), C("#f0cc48")]); off(m)

static func bottle(m: ML, p: Vector3, r: float, hh: float, c: Color, glow: bool = false, fat: bool = false) -> void:
	at(m, p)
	m.turned([0.0, 0.4, hh * 0.3, hh * 0.55, hh * 0.72, hh * 0.92], [r * 0.75, r * 0.95, r * (1.25 if fat else 1.0), r * 0.98, r * 0.36, r * 0.36], 10, [c.darkened(0.2), c.darkened(0.1), c, c.lightened(0.18), c.lightened(0.3)], 1.0, glow)
	m.turned([hh * 0.86, hh * 0.94, hh * 0.941], [r * 0.5, r * 0.5, 0.0], 8, [c.lightened(0.4)]); m.turned([hh * 0.93, hh * 1.1, hh * 1.101], [r * 0.32, r * 0.38, 0.0], 7, [C("#b08a58"), C("#c8a070")])
	off(m)

static func book(m: ML, p: Vector3, ry: float, w: float, d: float, hh: float, c: Color) -> void:
	at(m, p, v(0, ry, 0)); m.box(v(-w, 0, -d), v(w, 0.5, d), c); m.box(v(-w + 0.4, 0.5, -d + 0.4), v(w - 0.5, hh - 0.5, d - 0.4), C("#efe6cc")); m.box(v(-w, hh - 0.5, -d), v(w, hh, d), c.lightened(0.05))
	m.box(v(-w - 0.15, 0, -d), v(-w + 0.4, hh, d), c.darkened(0.15)); m.box(v(-w * 0.5, hh, -d * 0.5), v(w * 0.55, hh + 0.12, d * 0.5), C("#d8b040")); off(m)

static func paper(m: ML, p: Vector3, ry: float, w: float, d: float, lines: int = 5) -> void:
	at(m, p, v(0, ry, 0)); m.box(v(-w, 0, -d), v(w, 0.25, d), C("#f4ecd4"))
	for i in lines: m.box(v(-w * 0.72, 0.25, -d * 0.7 + i * d * 1.3 / lines), v(w * (0.7 - 0.25 * (i % 2)), 0.32, -d * 0.7 + i * d * 1.3 / lines + 0.35), C("#8a7c64"))
	m.orb(v(w * 0.55, 0.3, d * 0.72), v(0.8, 0.4, 0.8), C("#b02a20"), false, 0); off(m)

static func quill(m: ML, p: Vector3) -> void: # an inkwell with a feather in it
	at(m, p); m.turned([0, 0.5, 2.2, 2.8, 2.81], [2.2, 2.4, 2.0, 1.2, 0.0], 9, [C("#20222e"), C("#2a2c3a"), C("#363a4a"), C("#0c0c14")]); m.pole([v(0, 1.8, 0), v(-1.6, 6, 0), v(-4.6, 12, 0)], [0.2, 0.2, 0.12], 4, [C("#e8e4d8")], 1.0)
	m.plate([Vector2(-1.4, 5.2), Vector2(-0.6, 7.8), Vector2(-2.4, 11.4), Vector2(-5.6, 13.6), Vector2(-5.4, 10.6), Vector2(-3.6, 7.4)], -0.12, 0.12, C("#f4f2ec")); off(m)

static func candle(m: ML, p: Vector3, hh: float) -> void:
	at(m, p); m.turned([0, 0.5, 0.9], [2.4, 2.5, 1.2], 9, [C("#a88030"), C("#c8a040")]); m.turned([0.6, hh, hh + 0.01], [1.0, 0.95, 0.0], 8, [C("#f0e8d0"), C("#fff6dc")]); m.orb(v(0.8, hh - 0.6, 0.4), v(0.35, 0.8, 0.35), C("#f8f0dc"), false, 0)
	m.spike(v(0, hh, 0), v(0.1, hh + 2.6, 0), 0.65, 6, C("#ffb030"), C("#fff0a0"), Vector3.ZERO, 2, true); off(m)

static func mug(m: ML, p: Vector3, ry: float = 0.0) -> void:
	at(m, p, v(0, ry, 0)); m.turned([0, 0.4, 4.4, 4.8], [1.9, 2.1, 2.1, 2.2], 10, [C("#7a5230"), C("#94683e"), C("#6c4628")])
	for y in [0.8, 3.4]: m.turned([y, y + 0.5], [2.25, 2.25], 10, [C("#8a8e98")])
	for k in 7: m.orb(v(cos(k * 0.9) * 1.2, 4.9 + (k % 3) * 0.2, sin(k * 0.9) * 1.2), v(0.95, 0.75, 0.95), C("#fbf4e2"), false, 0)
	m.pole([v(2.0, 3.8, 0), v(3.7, 3.4, 0), v(3.7, 1.6, 0), v(2.0, 1.1, 0)], [0.36, 0.36, 0.36, 0.36], 5, [C("#6c4628")], 1.0); off(m)

# the guard at 0, the blade up, in the space at() set
static func sword(m: ML, ln: float, w: float, g: Color = Color("#c8a040"), grip: Color = Color("#5a2a20")) -> void:
	m.plate([Vector2(-w, 0.4), Vector2(-w * 0.86, ln * 0.86), Vector2(0, ln), Vector2(w * 0.86, ln * 0.86), Vector2(w, 0.4)], -0.18, 0.18, C("#c8ccd6"), 0.3, false, C("#8e939e")); m.box(v(-w * 3.0, -0.5, -0.7), v(w * 3.0, 0.7, 0.7), g)
	for s in [-1, 1]: m.orb(v(s * w * 3.0, 0.1, 0), v(0.75, 0.75, 0.75), g, false, 0)
	m.pole([v(0, -4.6, 0), v(0, -0.4, 0)], [0.6, 0.65], 6, [grip, grip.lightened(0.12)], 1.0); m.orb(v(0, -5.2, 0), v(1, 1, 1), g, false, 0)

static func hammer(m: ML, hh: float, c: Color = Color("#7c8088")) -> void:
	m.pole([v(0, 0, 0), v(0, hh, 0)], [0.6, 0.55], 6, [C("#8a6440"), C("#7a5636")], 1.0); m.box(v(-2.8, hh - 1.0, -1.3), v(2.8, hh + 1.6, 1.3), c); m.box(v(-3.3, hh - 1.3, -1.6), v(-2.4, hh + 1.9, 1.6), c.lightened(0.12))
	m.spike(v(2.7, hh + 0.3, 0), v(5.0, hh + 0.1, 0), 1.3, 4, c, c.lightened(0.1))

# a helm, its middle at 0. 0 a visor, 1 a crest too, 2 horns, 3 a kettle hat over mail
static func helm(m: ML, r: float, c: Color, style: int) -> void:
	var d := c.darkened(0.22); var l := c.lightened(0.16)
	m.turned([-r * 1.05, -r * 0.85, -r * 0.2, r * 0.45, r * 0.85, r * 1.12], [r * 0.86, r * 0.95, r * 1.0, r * 0.9, r * 0.6, 0.0], 14, [d, c, c, l, l])
	if style == 3:
		m.turned([r * 0.1, r * 0.2, r * 0.42], [r * 1.0, r * 1.5, r * 0.96], 14, [d, l]); m.turned([-r * 1.7, -r * 0.8, -r * 0.1], [r * 1.25, r * 1.08, r * 1.02], 14, [C("#74787f"), C("#868b94")])
		return
	m.box(v(-r * 0.8, -r * 0.1, r * 0.72), v(r * 0.8, r * 0.14, r * 1.08), C("#121216")); m.box(v(-r * 0.12, -r * 0.95, r * 0.9), v(r * 0.12, r * 0.5, r * 1.16), l)
	m.turned([r * 0.24, r * 0.34, r * 0.5, r * 0.6], [r * 1.0, r * 1.08, r * 1.05, r * 0.9], 14, [d, l, d])
	if style == 1:
		for i in 9:
			var a := -0.9 + i * 0.32; m.spike(v(0, cos(a) * r * 1.05, -sin(a) * r), v(0, cos(a + 0.12) * r * 1.95, -sin(a + 0.12) * r * 1.85), 1.0, 5, C("#8a1e18"), C("#d8402c"))
	if style == 2:
		for s in [-1, 1]: m.spike(v(s * r * 0.85, r * 0.3, 0), v(s * r * 1.9, r * 1.75, 0), r * 0.3, 7, C("#4a4038"), C("#d8ccb0"), v(s * r * 0.45, -r * 0.3, 0), 4)

static func barrel_(m: ML, fill: Color) -> void: # an open barrel, 14 high
	Scenery.cyl(m, 0, 0, [0, 3.5, 7, 10.5, 14], [6.0, 6.5, 6.7, 6.5, 6.0], 14, [C("#7a4e2a"), C("#86582f"), C("#6e4626")], false)
	for y in [2.0, 10.6]: Scenery.cyl(m, 0, 0, [y, y + 1.4], [6.85, 6.85], 14, [C("#3a3a3e"), C("#46464c")], false)
	m.turned([14, 14.4, 14.0, 12.0, 11.99], [6.0, 5.8, 5.2, 5.2, 0.0], 14, [C("#8a5c34"), C("#9a6a3e"), C("#4a2e18"), fill])

static func crate_(m: ML, s: float, hh: float, fill: Color) -> void: # an open crate of slats
	for k in 3:
		var y0 := hh * k / 3.0 + 0.2; var y1 := hh * (k + 1) / 3.0 - 0.25
		for d in [-1, 1]:
			m.box(v(-s, y0, d * s - 0.5), v(s, y1, d * s + 0.5), m.jit(C("#a07840"), 0.045)); m.box(v(d * s - 0.5, y0, -s), v(d * s + 0.5, y1, s), m.jit(C("#987038"), 0.045))
	for x in [-1, 1]:
		for z in [-1, 1]: m.box(v(x * s - 1.0, 0, z * s - 1.0), v(x * s + 1.0, hh + 0.4, z * s + 1.0), m.jit(C("#6e5028"), 0.02))
	m.quad(v(-s, hh * 0.72, s), v(s, hh * 0.72, s), v(s, hh * 0.72, -s), v(-s, hh * 0.72, -s), fill)

static func apple(m: ML, p: Vector3, r: float, c: Color) -> void:
	m.orb(p, v(r, r * 0.92, r), c, false, 1); m.limb_box(p + v(0, r * 0.8, 0), p + v(0.3, r * 1.35, 0), 0.16, C("#4a3420"), false)

static func leaf(m: ML, a: Vector3, b: Vector3, w: float, c: Color) -> void: # from a to b, folded along its middle, seen from both sides
	var t := (b - a).normalized(); var u := t.cross(Vector3.UP).normalized() * w; var md := a.lerp(b, 0.45) + v(0, w * 0.55, 0); var n := v(0, 0.06, 0); var e: Vector3 = a.lerp(b, 0.45) + u; var f: Vector3 = a.lerp(b, 0.45) - u; var l := c.lightened(0.1); var k := c.darkened(0.2)
	m.tri(a + n, e + n, md + n, c); m.tri(md + n, e + n, b + n, c); m.tri(a + n, md + n, f + n, l); m.tri(md + n, b + n, f + n, l)
	m.tri(a, md, e, k); m.tri(md, b, e, k); m.tri(a, f, md, k); m.tri(md, f, b, k)

static func loaf(m: ML, p: Vector3, ry: float, c: Color) -> void:
	at(m, p, v(0, ry, 0)); m.orb(v(0, 1.9, 0), v(5.2, 2.6, 2.9), c, false, 2)
	for i in 3: m.box(v(-3.0 + i * 2.6, 4.0 - absf(i - 1) * 0.35, -1.2), v(-2.2 + i * 2.6, 4.55 - absf(i - 1) * 0.35, 1.2), c.lightened(0.28))
	off(m)

# ---- the counters ----
# a long rail along x, in short lengths and without its ends: a computer without a graphics card paints far faces first, and
# one long face would be painted over its neighbours
static func rail(m: ML, a: Vector3, b: Vector3, c: Color, n: int, top: bool = true, s: int = 0) -> void:
	for i in n:
		var x0 := lerpf(a.x, b.x, float(i) / n); var x1 := lerpf(a.x, b.x, float(i + 1) / n); var k: Color = m.jit(c, 0.012)
		if s >= 0: m.quad(v(x0, a.y, b.z), v(x1, a.y, b.z), v(x1, b.y, b.z), v(x0, b.y, b.z), k)
		if s <= 0: m.quad(v(x1, a.y, a.z), v(x0, a.y, a.z), v(x0, b.y, a.z), v(x1, b.y, a.z), k)
		if top: m.quad(v(x0, b.y, b.z), v(x1, b.y, b.z), v(x1, b.y, a.z), v(x0, b.y, a.z), k)
	for e in [-1, 1]:
		var x := a.x if e < 0 else b.x; CityPieces.q(m, v(x, a.y, a.z), v(x, a.y, b.z), v(x, b.y, b.z), v(x, b.y, a.z), v(e, 0, 0), c)

static func cnt() -> ML:
	var m := ML.new(501); var pl := [C("#6e4828"), C("#64401f"), C("#784f2c")]
	for s in [-1, 1]: # the long sides: panels between posts; the ends
		for k in 9:
			var x := -46.2 + k * 11.55; var c: Color = m.jit(pl[k % 3], 0.02)
			rail(m, v(x - 5.8, 1.9, minf(s * 6.2, s * 6.5)), v(x + 5.8, 12.4, maxf(s * 6.2, s * 6.5)), C("#573719"), 1, false, s); rail(m, v(x - 3.9, 3.4, minf(s * 6.5, s * 7.1)), v(x + 3.9, 11.2, maxf(s * 6.5, s * 7.1)), c, 1, true, s)
		for k in 10:
			var x := -52.0 + k * 11.55; m.box(v(x - 0.95, 1.9, s * 7.0 - 0.7), v(x + 0.95, 12.4, s * 7.0 + 0.7), m.jit(C("#7e5630"), 0.02))
		rail(m, v(-52.9, 0, s * 7.0 - 0.8), v(52.9, 1.9, s * 7.0 + 0.8), C("#46290f"), 9, true, s); rail(m, v(-52.9, 12.4, s * 7.0 - 0.8), v(52.9, 14, s * 7.0 + 0.8), C("#7e5630"), 9, false, s)
		CityPieces.q(m, v(s * 52, 0, -6.6), v(s * 52, 0, 6.6), v(s * 52, 14, 6.6), v(s * 52, 14, -6.6), v(s, 0, 0), C("#64401f")); m.box(v(s * 52.4 - 0.4, 3.2, -4.4), v(s * 52.4 + 0.4, 11.6, 4.4), C("#784f2c"))
	for r in 4: # the top: worn boards
		for k in 9:
			var x := -54.0 + k * 12.0; var c: Color = m.jit([C("#a87a4a"), C("#b08252"), C("#9e7042")][(r * 2 + ((k + r) >> 1)) % 3], 0.015); var z := -8.0 + r * 4.0
			m.quad(v(x, 16.5, z + 3.8), v(x + 12.0, 16.5, z + 3.8), v(x + 12.0, 16.5, z + 0.1), v(x, 16.5, z + 0.1), c); if r < 3: m.quad(v(x, 16.5, z + 4.1), v(x + 12.0, 16.5, z + 4.1), v(x + 12.0, 16.5, z + 3.8), v(x, 16.5, z + 3.8), C("#6e4a28"))
			if (k + r) % 2 == 0 and k > 0: m.quad(v(x - 0.12, 16.52, z + 3.8), v(x + 0.12, 16.52, z + 3.8), v(x + 0.12, 16.52, z + 0.1), v(x - 0.12, 16.52, z + 0.1), C("#6e4a28"))
	rail(m, v(-54, 14, -8), v(54, 16.5, 8), C("#94683c"), 9, false); return m

static func cntB() -> ML: # the bank's: marble and brass
	var m := ML.new(502); var br := C("#c8a030"); var bl := C("#e8c858")
	for s in [-1, 1]:
		rail(m, v(-64, 1.8, s * 3.0 - 3.0), v(64, 12, s * 3.0 + 3.0), C("#cfc7b7"), 10, false, s); rail(m, v(-66, 0, s * 3.7 - 3.7), v(66, 1.8, s * 3.7 + 3.7), C("#a8a090"), 10, true, s)
	for k in 5:
		var x := -52.0 + k * 26; m.box(v(x - 8.8, 3.0, 6.0), v(x + 8.8, 10.4, 6.9), m.jit([C("#d8d0c0"), C("#dcd4c6"), C("#e0d8ca")][k % 3], 0.015)); m.box(v(x - 1.2, 5.4, 6.9), v(x + 1.2, 7.8, 7.4), br)
		for e in [-1, 1]: m.box(v(x + e * 5.0 - 2.4, 4.4, 6.9), v(x + e * 5.0 + 2.4, 9.0, 7.1), C("#c4bcac"))
	for k in 6:
		var x := -65.0 + k * 26; m.box(v(x - 2.0, 1.8, -6.6), v(x + 2.0, 12, 7.4), m.jit(C("#e4dccc"), 0.012))
	rail(m, v(-66.6, 12, -7.6), v(66.6, 14, 7.8), C("#f0ead8"), 12)
	for i in 14: # veins in the marble
		var x := -60.0 + i * 9.1; var z := sin(i * 2.7) * 4.0; m.quad(v(x, 14.02, z), v(x + 6, 14.02, z - 1.8), v(x + 6.1, 14.02, z - 2.1), v(x, 14.02, z - 0.35), C("#d4ccba"))
	for s in [-1, 1]: # the brass grille either side of the teller's window
		for k in 9:
			var x: float = s * (27.6 + k * 4.5); m.pole([v(x, 14, 0), v(x, 22, 0), v(x, 30.4, 0)], [0.42, 0.42, 0.42], 5, [br, bl], 1.0); m.orb(v(x, 22, 0), v(0.95, 0.95, 0.95), bl, false, 0)
			if k < 8: m.pole(m.curve(v(x, 27.2, 0), v(x + s * 4.5, 27.2, 0), v(0, 2.4, 0), 4), [0.25, 0.25, 0.25, 0.25, 0.25], 4, [bl], 1.0)
		rail(m, v(minf(s * 24.6, s * 65.6), 30.2, -1.0), v(maxf(s * 24.6, s * 65.6), 32.2, 1.0), br, 6); rail(m, v(minf(s * 24.6, s * 65.6), 14, -0.8), v(maxf(s * 24.6, s * 65.6), 15, 0.8), br, 6)
		at(m, v(s * 24.6, 14, 0)); m.turned([0, 1.6, 2.4, 17.4, 18.2, 20], [2.0, 2.0, 1.2, 1.1, 1.9, 1.6], 9, [br, bl, br, bl, br]); m.orb(v(0, 21.4, 0), v(1.7, 1.7, 1.7), bl); off(m)
	coins_(m, v(-6, 14, 2), 5); coins_(m, v(-1, 14, 3.4), 3); coins_(m, v(4.6, 14, 1.4), 7); coin(m, v(1.4, 14, 5.6)); coin(m, v(9, 14, 4.4)); paper(m, v(-14.6, 14, 0.4), 0.12, 4.2, 5.2); quill(m, v(-21, 14, -2)); book(m, v(15.4, 14, -1), -0.2, 4.4, 5.4, 2.4, C("#2e4a7a")); return m

static func goodsW() -> ML: # the weaponsmith's
	var m := ML.new(503); at(m, v(-14, T + 0.7, 0.6), v(PI / 2, 0, PI / 2 - 0.06)); sword(m, 27, 1.35); at(m, v(12, T + 1.7, -3), v(PI / 2, 0, -PI / 2 + 0.2)); hammer(m, 18); at(m, v(2, T + 0.6, 4.4), v(PI / 2, 0, -PI / 2 - 0.1)); sword(m, 9.5, 0.95, C("#a8acb6"), C("#2e3a5a")); off(m)
	m.box(v(39, T, -4), v(48, T + 2, 0.4), C("#8c9098")); m.box(v(39.3, T + 2, -3.7), v(47.7, T + 2.2, 0.1), C("#a4a8b0")); coins_(m, v(-48, T, 2), 4); coins_(m, v(-44, T, -3.6), 2); coin(m, v(-43, T, 3.4)); return m

static func goodsA() -> ML: # the armourer's: a helm, a breastplate, gauntlets
	var m := ML.new(504); at(m, v(-27, T + 5.6, 0)); helm(m, 5.0, C("#aab0c0"), 0); off(m)
	at(m, v(9, T, 0), v(-0.18, 0.1, 0)); m.turned([0.2, 1.4, 5.0, 8.0, 9.4], [4.8, 5.8, 6.8, 6.2, 4.4], 14, [C("#8a909e"), C("#a4aab8"), C("#b4bac8"), C("#c4c8d4")], 0.72); m.box(v(-0.3, 1.6, 4.0), v(0.3, 8.0, 5.1), C("#c8a040")); m.turned([9.35, 9.36], [4.4, 0.0], 14, [C("#3a3c44")], 0.72)
	for s in [-1, 1]: m.orb(v(s * 6.4, 8.6, 0), v(3.0, 2.2, 3.2), C("#9aa0b0"))
	for i in 2:
		at(m, v(31 + i * 9, T, 1.4 - i * 1.6), v(0, 0.3 - i * 0.5, 0)); m.turned([0, 0.5, 5.0, 5.4], [2.9, 3.0, 1.9, 1.5], 9, [C("#7e8492"), C("#a0a6b4"), C("#7e8492")]); m.orb(v(0, 6.6, 0.4), v(1.9, 1.7, 1.6), C("#8e94a2"))
		for f in 4: m.box(v(-1.7 + f * 0.9, 7.2, 0.2), v(-0.95 + f * 0.9, 10.2 - absf(f - 1.4) * 0.5, 1.4), C("#a0a6b4"))
	off(m); coins_(m, v(-46, T, 1), 3); coins_(m, v(-41.6, T, -2.4), 5); return m

static func goodsS() -> ML: # supplies: bread, cheese, potions, fish
	var m := ML.new(505); loaf(m, v(-45, T, -1.6), 0.3, C("#b87a38")); loaf(m, v(-34, T, 2), -0.3, C("#d09a50")); loaf(m, v(-40, T + 3.6, 0), 0.1, C("#c48a44")); at(m, v(-18, T, 0)); m.turned([0, 0.4, 3.6, 4.0, 4.01], [4.6, 4.9, 4.9, 4.5, 0.0], 14, [C("#d8a83a"), C("#e8bc4c"), C("#f0cc60"), C("#f4d878")]); off(m)
	for i in 4: bottle(m, v(1 + i * 5.6, T, 1.6 if i % 2 == 0 else -2.0), 2.1, 8, [C("#3a8ac8"), C("#c83a8a"), C("#3a8ac8"), C("#4ab070")][i], false, i % 2 == 1)
	at(m, v(38, T, 0)); m.turned([0, 0.4, 1.2, 0.8, 0.79], [6.0, 9.2, 10.0, 8.6, 0.0], 18, [C("#9a9ea8"), C("#c4c8d2"), C("#e0e4ea"), C("#b4b8c2")], 0.6); off(m)
	for i in 2:
		at(m, v(36.4 + i * 1.6, T + 2.0 + i * 0.4, -1.9 + i * 3.4), v(0, 0.12 - i * 0.2, 0)); m.orb(Vector3.ZERO, v(5.4, 1.3, 1.7), C("#7aa0b8"), false, 2); m.orb(v(0, 0.35, 0), v(4.6, 1.15, 1.2), C("#4e7490"), false, 1)
		m.plate([Vector2(4.6, 0), Vector2(8.2, 2.0), Vector2(7.4, 0), Vector2(8.2, -1.6)], -0.2, 0.2, C("#5e86a0")); m.orb(v(-4.0, 0.7, 0.9), v(0.4, 0.4, 0.4), C("#101014"), false, 0)
	off(m); return m

static func goodsG() -> ML: # the general store: balance scales, a strongbox, a jar of sweets
	var m := ML.new(506); var b := C("#b8923a"); var l := C("#dcb858"); at(m, v(-32, T, 0)); m.turned([0, 1.0, 1.8, 2.4], [4.8, 4.6, 2.2, 0.9], 12, [b, l, b]); m.pole([v(0, 2, 0), v(0, 14.6, 0)], [0.6, 0.5], 7, [b, l], 1.0); m.orb(v(0, 15.4, 0), v(1.1, 1.1, 1.1), l)
	beam(m, v(-9.2, 13.8, 0), v(9.2, 12.0, 0), 0.8, b, 4)
	for s in [-1, 1]:
		var y: float = 12.9 - s * 0.9; var by: float = y - 6.2; at(m, v(-32, T, 0))
		for k in 3:
			var a := k * TAU / 3 + 0.5; m.pole([v(s * 9.0, y, 0), v(s * 9.0 + cos(a) * 3.2, by + 0.9, sin(a) * 3.2)], [0.13, 0.13], 3, [C("#8a7030")], 1.0)
		at(m, v(-32 + s * 9.0, T + by, 0)); m.turned([0, 0.5, 1.1, 0.5, 0.49], [1.4, 3.0, 3.7, 2.8, 0.0], 11, [b, l, l, b])
	off(m); coin(m, v(-41, T + 8.1, 0)); coin(m, v(-40.4, T + 8.7, 0.6)); m.box(v(-24.3, T + 6.3, -1.3), v(-21.7, T + 8.7, 1.3), C("#5a5e68"))
	chest_(m, 0, Transform3D(Basis.IDENTITY.scaled(v(0.44, 0.44, 0.44)), v(17, T, -0.4)))
	at(m, v(38, T, 0)); m.turned([0, 0.6, 6.4, 7.6], [3.6, 4.2, 4.2, 3.2], 12, [C("#9ab8c0"), C("#b4d0d8"), C("#a4c4cc")]); off(m)
	for i in 26:
		var a := i * 2.4; var r := 1.0 + (i % 4) * 0.85; m.orb(v(38 + cos(a) * r, T + 7.6 + (3 - (i % 4)) * 0.5, sin(a) * r), v(1.05, 1.05, 1.05), [C("#e84a4a"), C("#e8c040"), C("#4ac86a"), C("#6a8ae8"), C("#f0f0f0")][i % 5], false, 0)
	coins_(m, v(2, T, 2), 3); return m

static func goodsF() -> ML: # Madame Fenwick's: a wig on its head, perfumes, powder, a comb, a mirror
	var m := ML.new(507); at(m, v(-40, T, 0)); m.turned([0, 0.6, 1.6, 2.6], [3.4, 3.5, 1.5, 1.4], 10, [C("#8a6a4a"), C("#a07c58")]); m.orb(v(0, 6.4, 0), v(3.7, 4.5, 3.8), C("#f0d8c0"), false, 2); m.spike(v(0, 6.2, 3.4), v(0, 5.4, 5.0), 0.7, 4, C("#e8ccb0"), C("#e8ccb0"))
	for i in 34:
		var a := i * 2.4; var y := 11.4 - i * 0.24; var r := 1.6 + minf(1.0, i / 9.0) * 3.0; var p := v(cos(a) * r, y, sin(a) * r - 0.9)
		if p.z < 2.2: m.orb(p, v(1.7, 1.6, 1.7), m.jit(C("#e070b0") if i % 3 else C("#ec8cc4"), 0.02), false, 1 if i % 2 else 0)
	off(m); bottle(m, v(-25, T, 1), 2.4, 7.4, C("#d0608a"), false, true); bottle(m, v(-18.6, T, -1.6), 1.9, 9, C("#8a6ad0")); bottle(m, v(-12.6, T, 1.2), 2.4, 6.6, C("#e8b040"), false, true)
	at(m, v(0, T, 0.6)); m.turned([0, 0.4, 2.2, 2.6], [3.6, 3.8, 3.8, 3.4], 14, [C("#d8b040"), C("#f4d8e4"), C("#d8b040")]); m.orb(v(0, 2.6, 0), v(3.0, 1.2, 3.0), C("#fff0f6"), false, 1)
	at(m, v(20, T, 0), v(0, 0.15, 0)); m.box(v(-7.6, 0, -4), v(7.6, 0.8, 4), C("#f8e0ec")); m.box(v(-6, 0.8, -1.6), v(6, 1.7, -0.4), C("#c89a50"))
	for i in 13: m.box(v(-5.8 + i * 0.95, 0.9, -0.4), v(-5.35 + i * 0.95, 1.5, 2.4), C("#e0b868"))
	at(m, v(38, T, 0)); m.turned([0, 0.6, 1.4, 2.0], [3.2, 3.2, 1.2, 0.8], 10, [C("#c8a030"), C("#e8c858"), C("#c8a030")]); m.pole([v(0, 1.6, 0), v(0, 6, 0)], [0.7, 0.6], 6, [C("#d8b040")], 1.0)
	at(m, v(38, T + 11.4, 0), v(PI / 2 - 0.12, 0, 0)); m.turned([-0.7, -0.5, 0.5, 0.8], [0.0, 5.4, 5.8, 4.7], 18, [C("#a88428"), C("#d8b040"), C("#f0d070")]); m.turned([0.55, 0.56], [4.8, 0.0], 18, [C("#b8e0ec")]); m.limb_box(v(-2.4, 0.66, 1.4), v(0.6, 0.66, -2.6), 0.28, C("#f4fcff")); off(m); return m

static func goodsL() -> ML: # the land agent's: a model house on its lawn, deeds, a quill, books
	var m := ML.new(508); m.box(v(-46, T, -6), v(-24, T + 0.9, 6), C("#6a4426")); m.box(v(-45.4, T + 0.9, -5.4), v(-24.6, T + 1.3, 5.4), C("#5e9a44")); at(m, v(-35, T + 1.3, -0.8)); m.box(v(-6.4, 0, -3.4), v(6.4, 5.8, 3.4), C("#ece2c8")); m.box(v(-1.2, 0, 3.4), v(1.2, 3.8, 3.8), C("#5a3a1e"))
	for x in [-6.4, -2.2, 2.2, 6.4]: m.box(v(x - 0.3, 0, 3.4), v(x + 0.3, 5.8, 3.7), C("#6a4426"))
	for x in [-4.3, 4.3]: m.box(v(x - 1.0, 2.0, 3.4), v(x + 1.0, 4.0, 3.75), C("#ffd878"), true)
	for s in [-1, 1]:
		CityPieces.shingles(m, v(-7.6, 5.4, s * 4.8), v(7.6, 5.4, s * 4.8), v(-7.6, 10.4, 0), v(7.6, 10.4, 0), 4, 2.0, [C("#8a3a2a"), C("#9a4634"), C("#7c3224")], v(0, 1, s)); m.tri(v(s * 6.4, 5.8, 3.4 * s), v(s * 6.4, 5.8, -3.4 * s), v(s * 6.4, 9.8, 0), C("#dcd0b4"))
	m.box(v(3, 8, -2.6), v(5, 12.4, -0.8), C("#8a8478")); off(m)
	for q in [[-27.4, 2.4], [-43, 3.4], [-27.2, -3.4]]:
		m.clump(v(q[0], T + 3.2, q[1]), 1.9, 1.1, [C("#2f6a2a"), C("#3f8034"), C("#4e9440")], v(q[0], T + 3, q[1]), 2.0, 1, 0.25); m.pole([v(q[0], T + 1.2, q[1]), v(q[0], T + 2.4, q[1])], [0.4, 0.3], 5, [C("#5a3a1e")], 1.0)
	paper(m, v(-3, T, 0), 0.18, 5, 5.6, 6); paper(m, v(5, T + 0.3, 0.8), -0.14, 5, 5.6, 5); quill(m, v(18, T, 0)); book(m, v(37, T, 0), 0.06, 6.6, 4.4, 2.6, C("#7a2a2a")); book(m, v(36.6, T + 2.6, 0.2), -0.12, 5.8, 4.0, 2.4, C("#2a4a7a")); book(m, v(37.4, T + 5.0, 0), 0.2, 5.0, 3.6, 1.9, C("#3a6a3a")); return m

static func goodsV() -> ML: # the apothecary's: a glowing bowl, a mortar, elixirs, herbs
	var m := ML.new(509); at(m, v(0, T, 0)); m.turned([0, 0.8, 2.6, 6.0, 7.8, 8.2, 7.0], [4.4, 4.6, 6.8, 8.6, 8.8, 8.2, 7.6], 16, [C("#2a2a32"), C("#3a3a44"), C("#44444e"), C("#50505c"), C("#6a6a78"), C("#3a3a44")]); m.turned([6.9, 7.1], [7.7, 0.0], 16, [C("#5cd8a6")], 1.0, true)
	for q in [[-3, 2], [2.6, -2.2], [3.4, 2.8], [-1, -3.6]]: m.orb(v(q[0], 7.2, q[1]), v(1.1, 0.8, 1.1), C("#a4f8d4"), true, 0)
	at(m, v(-32, T, 0)); m.turned([0, 0.6, 1.4, 4.8, 5.4, 3.0, 2.9], [3.4, 3.4, 2.6, 4.6, 4.2, 3.4, 0.0], 12, [C("#b0a898"), C("#c4bcac"), C("#d4ccbc"), C("#c4bcac"), C("#948c7e"), C("#6a9a4a")]); m.pole([v(-0.6, 3.4, 0), v(5.6, 11.4, 0.6)], [1.4, 0.8], 7, [C("#e4dccc"), C("#d8d0c0")], 1.0); off(m)
	bottle(m, v(22, T, 1), 2.6, 9, C("#d0608a"), true, true); bottle(m, v(29.4, T, -1), 2.2, 10, C("#e8c040"), true); bottle(m, v(36.6, T, 1.2), 2.6, 8.4, C("#7a8ae8"), true, true)
	for i in 12:
		var a := (i - 5.5) * 0.09; var h := (i % 3) * 0.5; m.pole([v(-20, T + 0.6 + h, 0), v(-14.4, T + 0.7 + h, sin(a) * 6)], [0.2, 0.2], 3, [C("#4a7a34")], 1.0); leaf(m, v(-15, T + 0.8 + h, sin(a) * 5.4), v(-10.6 + (i % 2), T + 1.5 + h, sin(a) * 10.5), 0.9, [C("#5a9a3a"), C("#4a8a32"), C("#7ab050")][i % 3])
	m.box(v(-19, T, -1.3), v(-18, T + 2.2, 1.3), C("#c8b484")); candle(m, v(46, T, -2), 5); return m

static func goodsI() -> ML: # the inn's: mugs and a keg on its cradle
	var m := ML.new(510); mug(m, v(-37, T, 0), 0.4); mug(m, v(-29.6, T, 3), -0.5); mug(m, v(-31.4, T, -3.4), 2.0); mug(m, v(31, T, 0.4), 0.2)
	for s in [-1, 1]: m.box(v(5.4, T, s * 3.6 - 0.8), v(18.6, T + 1.8, s * 3.6 + 0.8), C("#5a3a1e")); m.box(v(12 + s * 6.0 - 0.8, T + 1.0, -4.8), v(12 + s * 6.0 + 0.8, T + 4, 4.8), C("#6a4426"))
	at(m, v(12, T + 6.8, 0), v(PI / 2, 0, 0)); Scenery.cyl(m, 0, 0, [-6.4, -3, 0, 3, 6.4], [4.9, 5.6, 5.8, 5.6, 4.9], 14, [C("#8a5e34"), C("#94683c"), C("#7e542c")], false)
	for q in [[-5.6, 5.5], [-2.6, 5.95], [1.4, 5.95], [4.5, 5.5]]: m.turned([q[0], q[0] + 1.1], [q[1], q[1]], 14, [C("#42424a")])
	m.turned([6.3, 6.4], [4.9, 0.0], 14, [C("#a87a48")]); off(m)
	m.pole([v(12, T + 4.2, 6), v(12, T + 4.2, 9.4)], [0.8, 0.7], 6, [C("#d8b040")], 1.0); m.pole([v(12, T + 4.4, 8.8), v(12, T + 2.4, 8.8)], [0.6, 0.5], 6, [C("#d8b040")], 1.0); m.box(v(10.6, T + 5.4, 8.3), v(13.4, T + 6.1, 9.1), C("#e8c858"))
	bottle(m, v(41, T, -1.4), 2.0, 10, C("#3f7a4a")); bottle(m, v(46.4, T, 1), 2.0, 9.4, C("#8a3a2a")); coins_(m, v(-14, T, 2.4), 3); candle(m, v(-46, T, -1), 6); return m

static func goodsU() -> ML: # the auctioneer's: papers, a gavel by its block, coins, a vase
	var m := ML.new(511); paper(m, v(-37, T, 0.4), 0.1, 6, 5.6, 6); paper(m, v(-31, T + 0.3, -0.4), -0.16, 6, 5.2, 6); quill(m, v(-20, T, -2)); at(m, v(-6, T, 0)); m.turned([0, 0.5, 1.6, 2.0, 2.01], [4.0, 4.2, 4.0, 3.4, 0.0], 14, [C("#5a3418"), C("#7a4c28"), C("#8a5a32"), C("#9a683c")])
	at(m, v(4, T + 2.4, 0.6), v(0, 0.4, 0)); m.pole([v(-3, -0.9, 0), v(8, 0.0, 0)], [0.6, 0.7], 7, [C("#8a5a32")], 1.0)
	m.xf = Transform3D(Sculpt.turn(0, 0.4, 0), v(4, T + 2.4, 0.6)) * Transform3D(Sculpt.turn(PI / 2, 0, 0), v(9.4, 0.1, 0)); m.turned([-3.6, -3.5, -2.4, -2.2, 2.2, 2.4, 3.5, 3.6], [0.0, 2.3, 2.3, 1.8, 1.8, 2.3, 2.3, 0.0], 12, [C("#6a4024"), C("#5a3418"), C("#d8b040"), C("#6a4024"), C("#d8b040"), C("#5a3418"), C("#7a4c28")]); off(m)
	coins_(m, v(26, T, 0), 5, 2.6); coins_(m, v(32, T, 2.4), 2, 2.6); coins_(m, v(38, T, -1.6), 7, 2.6); coin(m, v(32, T, -3.4))
	at(m, v(47.4, T, 0)); m.turned([0, 0.6, 3.4, 6.0, 7.8, 9.4, 9.41], [1.9, 2.2, 3.4, 2.6, 1.3, 2.0, 0.0], 12, [C("#2a4a8a"), C("#e8ecf4"), C("#3a5aa0"), C("#e8ecf4"), C("#2a4a8a"), C("#101828")]); off(m); return m

# ---- the smith's and the armourer's ----
static func grind() -> ML:
	var m := ML.new(512); var w := C("#6a4628")
	for s in [-1, 1]:
		beam(m, v(s * 10.4, 0, -6), v(s * 10.4, 15, -0.4), 2.2, w, 3); beam(m, v(s * 10.4, 0, 6), v(s * 10.4, 15, 0.4), 2.2, w, 3); beam(m, v(s * 10.4, 5, -5), v(s * 10.4, 5, 5), 1.6, w, 2); m.box(v(s * 10.4 - 1.5, 14.4, -1.9), v(s * 10.4 + 1.5, 17.8, 1.9), C("#4a4a52")); beam(m, v(-10.4, 4, s * 5), v(10.4, 4, s * 5), 1.6, w, 3)
	at(m, v(0, 16, 0), v(0, 0, PI / 2)); m.turned([-3.0, -2.9, -2.7, 2.7, 2.9, 3.0], [0.0, 9.6, 11.0, 11.0, 9.6, 0.0], 20, [C("#8e887c"), C("#a09a8c"), C("#a8a294"), C("#a09a8c"), C("#8e887c")]); m.turned([-3.7, -3.6, 3.6, 3.7], [0.0, 2.4, 2.4, 0.0], 8, [C("#4a4a52")]); m.pole([v(0, -13.6, 0), v(0, 14.6, 0)], [0.9, 0.9], 7, [C("#5a5a62")], 1.0); off(m)
	beam(m, v(13.6, 16, 0), v(13.6, 11, 2.4), 1.0, C("#4a4a52"), 1); beam(m, v(13.2, 11, 2.4), v(17, 11, 2.4), 1.3, C("#94683e"), 1); m.box(v(-6.4, 0, -4.4), v(6.4, 4.6, 4.4), C("#5c3c20")); m.quad(v(-5.6, 4.65, 3.6), v(5.6, 4.65, 3.6), v(5.6, 4.65, -3.6), v(-5.6, 4.65, -3.6), C("#4a86a6")); return m

static func bsw() -> ML: # a barrel of swords
	var m := ML.new(513); barrel_(m, C("#2a1a0e")); var g := [C("#c8a040"), C("#a8acb6"), C("#c8a040"), C("#b87a40"), C("#a8acb6"), C("#c8a040")]; var gr := [C("#5a2a20"), C("#2e3a5a"), C("#3a3a3a"), C("#5a2a20"), C("#3a5a3a"), C("#4a2a5a")]
	for k in 6:
		var a := k * 1.07; at(m, v(cos(a) * 3.0, 22 + (k % 3) * 1.6, sin(a) * 3.0), v(PI - sin(a) * 0.16, a, cos(a) * 0.12)); sword(m, 12.5, 0.95, g[k], gr[k])
	off(m); return m

static func crateX() -> ML: # a crate of tools
	var m := ML.new(514); crate_(m, 6.8, 13, C("#3a2614")); at(m, v(1.6, 7, -1.6), v(-0.1, 0.6, -0.26)); hammer(m, 19, C("#7c8088")); at(m, v(-2.6, 7, 1.0), v(0.1, -0.5, 0.24)); hammer(m, 16, C("#5a5e68")); at(m, v(-0.6, 9, -3.6), v(-0.2, 0, 0.1))
	for s in [-1, 1]: m.pole([v(s * 1.8, 0, 0), v(0, 9, 0), v(s * -1.6, 13.6, 0)], [0.45, 0.45, 0.5], 5, [C("#4a4a52")], 1.0)
	at(m, v(3.4, 9, 3.2), v(0.16, 0, -0.1)); m.pole([v(0, 0, 0), v(0, 8, 0)], [0.8, 0.9], 6, [C("#94683e")], 1.0); m.box(v(-0.5, 8, -0.25), v(0.5, 13, 0.25), C("#a8acb6")); off(m)
	for i in 8: m.orb(v(cos(i * 2.4) * 4.2, 9.8, sin(i * 2.4) * 4.2), v(1.3, 1.0, 1.3), [C("#6a6e78"), C("#8a6440"), C("#4a4e58")][i % 3], false, 0)
	return m

static func hotbox() -> ML: # beside the smith's anvil: a trough of hot coals, tongs over it, and the bar being worked
	var m := ML.new(515); Scenery.grid(m, v(-31, 0, 11), v(-17, 9, 21), [C("#4a4a50"), C("#3e3e44"), C("#545459")], 4.7, 3.0); m.box(v(-31.6, 8.2, 10.4), v(-16.4, 9.4, 21.6), C("#33333a"))
	for i in 26:
		var a := i * 2.4; var r := sqrt(i / 26.0); m.orb(v(-24 + cos(a) * r * 5.8, 9.7 + (1.0 - r) * 1.2, 16 + sin(a) * r * 4.0), v(1.5, 1.1, 1.4), [C("#ff7a20"), C("#2a1c18"), C("#ffb040"), C("#e8501a")][i % 4], i % 4 != 1, 0)
	m.pole([v(-27, 10.8, 17), v(-20, 12.0, 23)], [0.45, 0.45], 5, [C("#5a5a62")], 1.0); m.pole([v(-26.4, 10.8, 18.2), v(-21.4, 12.0, 23.6)], [0.45, 0.45], 5, [C("#5a5a62")], 1.0); m.box(v(-4, 23.4, -0.6), v(9, 24.2, 0.9), C("#ff9a30"), true); return m

static func rackR() -> ML: # along x here, facing +z; the game turns it to the wall
	var m := ML.new(516); var w := C("#6a4628")
	for s in [-1, 1]: beam(m, v(s * 26, 0, 0), v(s * 26, 36, 0), 3.4, w, 5); beam(m, v(s * 26, 1.2, -6.4), v(s * 26, 1.2, 6.4), 2.6, w, 2)
	rail(m, v(-30, 34, -2.6), v(30, 37.6, 2.6), C("#7e5630"), 6, false); rail(m, v(-30.6, 37.6, -3.2), v(30.6, 38.6, 3.2), C("#946a40"), 6); rail(m, v(-27, 3, -5), v(27, 5, 5), C("#7e5630"), 6); rail(m, v(-27, 22, -2.2), v(27, 24, -0.6), C("#7e5630"), 6)
	for k in 5:
		var x := -20.0 + k * 10
		if k == 1: # an axe
			m.pole([v(x, 5, 0.8), v(x, 32, 0.4)], [0.75, 0.7], 6, [C("#8a6440"), C("#7a5636")], 1.0); m.plate([Vector2(x + 0.5, 24.6), Vector2(x + 5.0, 22.4), Vector2(x + 6.2, 27), Vector2(x + 5.0, 31.6), Vector2(x + 0.5, 29.6)], 0.0, 1.0, C("#b0b4be"), 0.0, false, C("#7c808a")); m.plate([Vector2(x - 0.5, 25.6), Vector2(x - 4.4, 24.4), Vector2(x - 4.4, 29.6), Vector2(x - 0.5, 28.8)], 0.0, 1.0, C("#9a9ea8"))
		elif k == 3: # a flanged mace
			m.pole([v(x, 5, 0.8), v(x, 25, 0.6)], [0.75, 0.75], 6, [C("#5a3a22")], 1.0); m.orb(v(x, 27.4, 0.6), v(2.0, 2.8, 2.0), C("#8a8e98")); m.spike(v(x, 29.6, 0.6), v(x, 32.4, 0.6), 0.9, 4, C("#7c808a"), C("#c8ccd6"))
			for a in 6:
				var d := v(cos(a * TAU / 6), 0, sin(a * TAU / 6)); m.spike(v(x, 27.4, 0.6) + d * 1.5, v(x, 27.4, 0.6) + d * 4.0, 1.4, 4, C("#7c808a"), C("#b8bcc6"))
		else:
			at(m, v(x, 28.0, 0.8), v(PI, 0, 0)); sword(m, 21, 1.7 if k == 2 else 1.3, C("#a8acb6") if k == 4 else C("#c8a040"), [C("#5a2a20"), C("#000000"), C("#2e3a5a"), C("#000000"), C("#3a3a3a")][k]); off(m)
	return m

static func mann_(c: Color, st: int) -> ML: # a stand wearing a suit: 0 plate, 1 bronze with a crest, 2 dark with a cape, 3 mail
	var m := ML.new(520 + st); var d := c.darkened(0.2); var l := c.lightened(0.14); var gd := C("#b02a20") if st == 2 else C("#dcb448")
	m.turned([0, 0.6, 1.8, 2.4], [6.4, 6.6, 6.0, 1.6], 14, [C("#54361c"), C("#6a4628"), C("#5e3c22")]); m.pole([v(0, 2, 0), v(0, 12, 0)], [1.1, 1.0], 7, [C("#6a4628")], 0.9)
	if st == 3:
		m.turned([6.4, 7.0, 8.6, 10.2, 11.8, 13.4, 15.0, 16.6, 18.2, 19.8, 21.4, 23.6, 24.6], [6.4, 6.6, 6.3, 6.0, 5.6, 5.3, 5.5, 5.8, 6.1, 6.3, 6.1, 5.4, 2.6], 18, [d, c, d, c, d, c, d, c, d, c, d, c], 0.72)
	else:
		for i in 8: # tassets
			var a := (i + 0.5) * TAU / 8; at(m, v(cos(a) * 5.0, 11.6, sin(a) * 3.7), v(0, -a + PI / 2, 0)); m.plate([Vector2(-2.0, 1.4), Vector2(2.0, 1.4), Vector2(1.7, -3.4), Vector2(0, -4.6), Vector2(-1.7, -3.4)], -0.3, 0.3, d if i % 2 == 0 else c, 0.35)
		off(m); m.turned([11.4, 12.4, 15.4, 19.6, 23.0, 24.6], [4.6, 4.9, 5.0, 6.3, 5.4, 2.4], 16, [d, c, c, l, c], 0.74); m.box(v(-0.35, 13, 3.6), v(0.35, 22.4, 5.0), l)
	m.turned([11.2, 11.6, 12.8, 13.2], [4.9, 5.8, 5.8, 4.9], 16, [C("#4a2e18"), C("#5e3c22"), C("#4a2e18")], 0.76); m.box(v(-1.2, 11.2, 4.0), v(1.2, 13.2, 4.8), gd)
	for s in [-1, 1]:
		at(m, v(s * 6.9, 22.0, 0), v(0, 0, -s * 0.35)); m.turned([-2.4, -1.8, 0.6, 2.2, 3.0], [2.9, 3.4, 3.2, 2.0, 0.0], 11, [d, c, l, l])
		if st < 2: m.turned([-3.6, -3.0, -1.2], [2.6, 3.0, 2.8], 11, [d, c])
		if st == 2: m.spike(v(0, 2.4, 0), v(s * 1.6, 7.4, 0), 1.0, 5, d, C("#8a8a98"))
		off(m); m.pole([v(s * 7.4, 20.6, 0), v(s * 8.0, 17, 0.4), v(s * 7.6, 13.4, 1.0)], [1.7, 1.55, 1.3], 8, [C("#7a5a3a")] if st == 3 else [d, c], 0.95); m.orb(v(s * 8.0, 17, 0.4), v(1.9, 1.7, 1.9), C("#6a4a2e") if st == 3 else l)
	at(m, v(0, 29.0, 0.2)); helm(m, 4.0, c, st); off(m)
	if st < 2: m.plate([Vector2(-1.7, 20.6), Vector2(-1.7, 18), Vector2(0, 16.2), Vector2(1.7, 18), Vector2(1.7, 20.6)], 4.6, 5.3, C("#b02a20") if st == 1 else gd, 0.2)
	if st == 2: # the cape, with a clasp
		var fc := func(u: float, t: float) -> Vector3: return v((u - 0.5) * (11.0 + (1.0 - t) * 5.0), 4.0 + t * 19.6, -4.4 - (1.0 - t) * 2.6 + sin(u * 14.0) * 0.7 * (1.2 - t))
		CityPieces.cloth(m, fc, 9, 6, func(_u: float, t: float) -> Color: return C("#8a2020") if t > 0.17 else C("#c89a30")); m.orb(v(0, 23.0, 4.2), v(1.1, 1.1, 0.7), C("#ff5030"), true, 0)
	return m

static func mannS() -> ML: return mann_(C("#aab0c0"), 0)
static func mannB() -> ML: return mann_(C("#c8904a"), 1)
static func mannD() -> ML: return mann_(C("#4a4a5c"), 2)
static func mannC() -> ML: return mann_(C("#8a8e98"), 3)

static func shStand() -> ML: # three shields, along x, facing +z
	var m := ML.new(526); var w := C("#6a4628"); rail(m, v(-26, 0, -6), v(26, 2.8, 6), C("#5e3c22"), 5); rail(m, v(-26.6, 2.8, 4.2), v(26.6, 4.4, 6.4), C("#7e5630"), 5); beam(m, v(-26, 22.6, -2.2), v(26, 22.6, -2.2), 2.4, C("#7e5630"), 6); beam(m, v(-24, 12, -1.6), v(24, 12, -1.6), 1.8, w, 5)
	for s in [-1, 1]: beam(m, v(s * 24.5, 2, -1), v(s * 24.5, 24, -2.4), 2.8, w, 3)
	var S := [[-15.4, C("#a82a22"), C("#e8c050")], [0.0, C("#3a5ab0"), C("#d8dce4")], [15.4, C("#c8904a"), C("#7a4a22")]]
	for i in 3:
		var c: Color = S[i][1]; var e: Color = S[i][2]
		if i == 1: # a kite shield
			var o := [Vector2(-6.2, 7.0), Vector2(0, 8.2), Vector2(6.2, 7.0), Vector2(5.8, 0), Vector2(3.4, -5.4), Vector2(0, -9.0), Vector2(-3.4, -5.4), Vector2(-5.8, 0)]; var o2: Array = []
			for p in o: o2.append(p * 0.86)
			at(m, v(0, 12.6, 1.8), v(-0.3, 0, 0)); m.plate(o, 0, 0.8, C("#9a9ea8"), 0.0, false, C("#c4c8d2")); m.plate(o2, 0.8, 1.1, c, 0.8); m.box(v(-0.8, -6.4, 1.3), v(0.8, 6.4, 2.2), e); m.box(v(-4.6, 1.6, 1.2), v(4.6, 3.2, 2.1), e); continue
		at(m, v(S[i][0], 11.8, 2.4), v(PI / 2 - 0.3, 0, 0)); m.turned([-0.2, 0, 0.8, 1.3], [0.0, 7.4, 7.4, 6.4], 20, [w, C("#7c808a"), C("#a4a8b2")]); m.turned([1.3, 1.8, 2.2], [6.4, 4.2, 2.2], 20, [c, c.lightened(0.07)]); m.turned([2.0, 3.4, 4.0], [2.2, 1.6, 0.0], 12, [e])
		for k in 8:
			var a := k * TAU / 8; m.orb(v(cos(a) * 6.9, 1.2, sin(a) * 6.9), v(0.5, 0.5, 0.5), C("#d8dce4"), false, 0)
			if k % 2 == 0: m.limb_box(v(cos(a) * 2.2, 2.0, sin(a) * 2.2), v(cos(a) * 6.0, 1.5, sin(a) * 6.0), 0.45, e, false)
	off(m); return m

# ---- the bank ----
# st: 0 locked, 1 unlocked (a gold lock), 2 open and full; b: where, and how big
static func chest_(m: ML, st: int, b: Transform3D = Transform3D.IDENTITY) -> void:
	var w := [C("#7a4e2a"), C("#865832"), C("#6e4424")]; var ir := C("#4a4c56"); var il := C("#646874"); m.xf = b
	for r in 3:
		for s in [-1, 1]: m.box(v(-17, r * 4.7, s * 11 - 0.6), v(17, r * 4.7 + 4.5, s * 11 + 0.6), m.jit(w[r], 0.02)); m.box(v(s * 17 - 0.6, r * 4.7, -11), v(s * 17 + 0.6, r * 4.7 + 4.5, 11), m.jit(w[(r + 1) % 3], 0.02))
	m.quad(v(-17, 9, 11), v(17, 9, 11), v(17, 9, -11), v(-17, 9, -11), C("#2a1a0e"))
	for s in [-1, 1]:
		for x in [-11.0, 11.0]:
			m.box(v(x - 1.7, 0, s * 11.4 - 0.7), v(x + 1.7, 14, s * 11.4 + 0.7), ir)
			for y in [2.0, 7.0, 12.0]: m.orb(v(x, y, s * 12.2), v(0.65, 0.65, 0.4), il, false, 0)
		for z in [-1, 1]: m.box(v(s * 17 - 0.9, 0, z * 11 - 0.9), v(s * 17 + 0.9, 14, z * 11 + 0.9), ir)
	m.xf = b * Transform3D(Sculpt.turn(-1.25 if st == 2 else 0.0, 0, 0), v(0, 14, -11)); var c0 := v(0, 0.4, 11) # the arched lid, hinged at the back
	for i in 7:
		var a0 := PI * i / 7.0; var a1 := PI * (i + 1) / 7.0; var d0 := v(0, sin(a0) * 7.0, cos(a0) * 11.4); var d1 := v(0, sin(a1) * 7.0, cos(a1) * 11.4); var p0 := c0 + d0; var p1 := c0 + d1; var o := d0 + d1; var X := v(17.5, 0, 0)
		CityPieces.q(m, p0 - X, p0 + X, p1 + X, p1 - X, o, m.jit([C("#8e5e34"), C("#9a683c"), C("#845630")][i % 3], 0.015)); CityPieces.q(m, c0 + d0 * 0.95 - X, c0 + d0 * 0.95 + X, c0 + d1 * 0.95 + X, c0 + d1 * 0.95 - X, -o, C("#4a2e18"))
		m.tri(c0 + X, p1 + X, p0 + X, w[0]); m.tri(c0 - X, p0 - X, p1 - X, w[0])
		for x in [-11.0, 11.0]:
			var g0 := c0 + d0 * 1.07 + v(x, 0, 0); var g1 := c0 + d1 * 1.07 + v(x, 0, 0); var h := v(1.8, 0, 0); CityPieces.q(m, g0 - h, g0 + h, g1 + h, g1 - h, o, ir if i % 2 == 0 else il)
			for s in [-1, 1]: CityPieces.q(m, g0 + h * s, p0 + v(x, 0, 0) + h * s, p1 + v(x, 0, 0) + h * s, g1 + h * s, v(s, 0, 0), ir.darkened(0.2))
	m.xf = b; var lk := C("#8a8e98") if st == 0 else C("#e8c040"); m.box(v(-3, 8.6, 11.4), v(3, 15.4 if st < 2 else 13.6, 12.9), lk); m.box(v(-3.5, 8.2, 11.3), v(3.5, 9.0, 13.1), lk.darkened(0.2)); m.box(v(-0.4, 10.0, 12.8), v(0.4, 12.2, 13.1), C("#101014")); m.orb(v(0, 12.2, 12.9), v(0.9, 0.9, 0.3), C("#101014"), false, 0)
	for s in [-1, 1]: m.pole([v(s * 17.6, 8.6, -3.4), v(s * 19.4, 6.4, -2.2), v(s * 19.4, 6.4, 2.2), v(s * 17.6, 8.6, 3.4)], [0.5, 0.5, 0.5, 0.5], 5, [il], 1.0)
	if st == 2: gold(m, b * Transform3D(Basis.IDENTITY, v(0, 9, 0)), 15.0, 9.4, 7.0, 60)
	off(m)

# a heap of coins with gems and a cup in it
static func gold(m: ML, b: Transform3D, rx: float, rz: float, hh: float, n: int) -> void:
	m.xf = b * Transform3D(Basis.IDENTITY.scaled(v(1, 1, rz / rx)), Vector3.ZERO); m.clump(Vector3.ZERO, rx, hh / rx, [C("#b88a1c"), C("#d0a42a"), C("#e0b838"), C("#ecc84c")], Vector3.ZERO, rx, 2, 0.16)
	for i in n:
		var a := i * 2.39996; var r := sqrt((i + 0.5) / n) * 0.97; var y := hh * sqrt(maxf(0.0, 1.0 - r * r)) + 0.3
		m.xf = b * Transform3D(Sculpt.turn(sin(a) * r * 0.9 + m.rng.randf_range(-0.3, 0.3), 0, -cos(a) * r * 0.9 + m.rng.randf_range(-0.3, 0.3)), v(cos(a) * r * rx, y, sin(a) * r * rz)); m.turned([-0.2, 0.35, 0.36], [1.7, 1.7, 0.0], 8, [C("#c89a20"), [C("#f0cc48"), C("#f8dc68"), C("#e4bc38")][i % 3]])
	m.xf = b
	for g in [[0.35, 0.3, C("#e83a4a")], [-0.45, 0.2, C("#3a8af0")], [0.1, -0.4, C("#3ad87a")], [-0.1, 0.55, C("#e8f4ff")]]: m.orb(v(g[0] * rx, hh * 0.95, g[1] * rz), v(1.3, 1.3, 1.3), g[2], true, 0)
	m.xf = b * Transform3D(Sculpt.turn(0.3, 0, -0.4), v(-rx * 0.25, hh * 0.92, -rz * 0.2)); m.turned([0, 0.4, 0.9, 2.6, 3.4, 6.0, 6.4, 4.0], [1.8, 1.9, 0.6, 0.5, 1.7, 2.4, 2.2, 1.6], 11, [C("#d8b040"), C("#f0d060"), C("#d8b040"), C("#e8c450"), C("#f0d060"), C("#d8b040"), C("#7a5a18")]); off(m)

static func chest() -> ML:
	var m := ML.new(530); chest_(m, 0); return m
static func chestU() -> ML:
	var m := ML.new(530); chest_(m, 1); return m
static func chestO() -> ML:
	var m := ML.new(530); chest_(m, 2); return m

static func coins() -> ML:
	var m := ML.new(531); gold(m, Transform3D.IDENTITY, 12.6, 12.6, 5.8, 70); coins_(m, v(10.6, 0, -6), 8, 2.6); coins_(m, v(13.4, 0, 1), 5, 2.6); coins_(m, v(-11.4, 0, 6.4), 4, 2.6)
	for i in 7: coin(m, v(cos(i * 0.9) * 14.6, 0, sin(i * 0.9) * 13.4), 1.8)
	return m

static func bag1(m: ML, p: Vector3, c: Color, k: float) -> void: # a money bag with a coin sewn on
	at(m, p, v(0, k * 9.0, 0), k); m.clump(v(0, 4.8, 0), 6.2, 0.86, [c.darkened(0.16), c.darkened(0.05), c, c.lightened(0.08)], v(0, 4.8, 0), 6.2, 2, 0.14); m.turned([8.8, 10.2, 11.4, 13.0], [2.8, 1.6, 1.9, 3.0], 10, [c, c.darkened(0.1), c.lightened(0.06)]); m.turned([11.9, 11.91], [2.2, 0.0], 10, [c.darkened(0.4)]); m.turned([9.9, 10.3, 10.9, 11.2], [1.7, 2.1, 2.1, 1.7], 10, [C("#7a5a30")])
	at(m, p + v(0, 5.0, 5.7) * k, v(PI / 2 - 0.1, 0, 0), k); m.turned([0, 0.5, 0.51], [2.1, 2.1, 0.0], 10, [C("#d8ac30"), C("#f0cc50")]); off(m)

static func bags() -> ML:
	var m := ML.new(532); bag1(m, v(-6, 0, 0), C("#b89a5a"), 1.0); bag1(m, v(6.4, 0, 3), C("#a88a4e"), 0.92); bag1(m, v(0.6, 0, -7), C("#c4a668"), 1.04)
	for i in 5: coin(m, v(-2 + i * 2.6, 0, 8.6 + (i % 2) * 1.6), 1.6)
	return m

# ---- about the rooms ----
static func plant() -> ML:
	var m := ML.new(533); m.turned([0, 0.6, 7.4, 8.0, 10.0, 10.2, 9.0], [4.4, 4.8, 6.2, 7.0, 7.2, 6.4, 6.0], 16, [C("#8a4e32"), C("#a86040"), C("#98563a"), C("#b46a48"), C("#b46a48"), C("#7a4228")]); m.turned([9.0, 9.3], [6.1, 0.0], 14, [C("#3e2a1a")]); m.turned([3.4, 5.2], [5.62, 5.95], 16, [C("#d8b890")]); var g := [C("#2f6a2a"), C("#3f7f32"), C("#4f9540"), C("#5ea84a")]
	for i in 34:
		var t := i / 33.0; var a := i * 2.4; var r := lerpf(9.4, 3.6, t); var b := v(cos(a) * 1.0, 9 + t * 4.0, sin(a) * 1.0); var e := v(cos(a) * r, 13.5 + t * 14.0 - (1.0 - t) * 2.6, sin(a) * r); var md := b.lerp(e, 0.55) + v(0, 2.6, 0); m.pole([b, md], [0.22, 0.18], 3, [C("#3a6a2a")], 1.0); leaf(m, b.lerp(md, 0.7), e, 2.0 - t * 0.6, g[i % 4])
	for i in 4: m.orb(v(cos(i * 1.7) * 3.6, 21.6 + (i % 2) * 3, sin(i * 1.7) * 3.6), v(1.2, 1.0, 1.2), C("#f0e8f8") if i % 2 else C("#e86a8a"), false, 0)
	return m

static func stool(m: ML, x: float, z: float) -> void:
	for k in 3:
		var a := k * TAU / 3 + 0.5; beam(m, v(x + cos(a) * 3.4, 0, z + sin(a) * 3.4), v(x + cos(a) * 2.0, 7.4, z + sin(a) * 2.0), 1.2, C("#5e3c22"), 1)
	at(m, v(x, 7, z)); m.turned([0, 0.3, 1.4, 1.8, 1.81], [3.8, 4.3, 4.4, 3.9, 0.0], 13, [C("#5e3c22"), C("#7e5630"), C("#8a6038"), C("#946a40")]); off(m)

static func tbl() -> ML:
	var m := ML.new(534)
	for k in 4:
		var a := k * PI / 2 + PI / 4; beam(m, v(cos(a) * 7.0, 0.9, sin(a) * 7.0), v(cos(a) * 0.8, 3.2, sin(a) * 0.8), 1.9, C("#5e3c22"), 2)
	m.turned([1.0, 3.0, 4.4, 8.0, 11.4, 13.0], [2.4, 2.2, 1.5, 2.0, 1.4, 4.4], 10, [C("#6a4628"), C("#5e3c22"), C("#7a5230"), C("#6a4628"), C("#5e3c22")]); m.turned([12.8, 13.1, 14.4, 14.8], [9.8, 10.4, 10.5, 10.0], 20, [C("#5e3c22"), C("#7e5630"), C("#94683e")])
	for i in 6: # the top's boards
		var x0 := -10.0 + i * 3.34; var x1 := minf(10.0, x0 + 3.28); var z0 := sqrt(maxf(0.0, 100.0 - x0 * x0)); var z1 := sqrt(maxf(0.0, 100.0 - x1 * x1)); var c: Color = m.jit([C("#94683e"), C("#a07446"), C("#8a6038")][i % 3], 0.02); m.quad(v(x0, 14.82, z0), v(x1, 14.82, z1), v(x1, 14.82, -z1), v(x0, 14.82, -z0), c)
	mug(m, v(3.6, 14.8, 3.0), 0.6); mug(m, v(5.0, 14.8, -4.0), 2.4); candle(m, v(-4, 14.8, -2.4), 4.2); at(m, v(-3.6, 14.8, 4.2)); m.turned([0, 0.3, 0.8, 0.5, 0.49], [2.2, 3.2, 3.5, 2.9, 0.0], 12, [C("#b0b4be"), C("#d4d8e0"), C("#e4e8ee"), C("#c4c8d0")]); off(m); m.orb(v(-3.6, 16.3, 4.2), v(1.9, 1.4, 1.5), C("#c48a44")); stool(m, -9, 10); stool(m, 10, -9); return m

static func appl() -> ML:
	var m := ML.new(535); barrel_(m, C("#5a1e14")); var c := [C("#c83a2a"), C("#d84a30"), C("#b82e24"), C("#c8b840")]
	for i in 15:
		var a := i * 2.4; var r := sqrt(i / 15.0) * 4.6; apple(m, v(cos(a) * r, 13.4 + (1.0 - r / 5.0) * 3.4, sin(a) * r), 1.75, c[3] if i % 7 == 3 else c[i % 3])
	apple(m, v(8.2, 1.6, 3), 1.7, c[0]); return m

static func crateF() -> ML: # a crate of vegetables
	var m := ML.new(536); crate_(m, 7, 11, C("#4a3018"))
	for i in 5: # carrots
		at(m, v(-4.4 + (i % 3) * 2.0, 8.6 + (i % 2) * 1.0, -4.4 + i * 2.0), v(0.3, i * 0.7, 0.9)); m.spike(v(0, 3.4, 0), v(0, -4.4, 0), 1.4, 7, C("#e8812a"), C("#d86a1c"), Vector3.ZERO, 3)
		for k in 4: m.spike(v(0, 3.2, 0), v(cos(k * 1.6) * 1.8, 7.0, sin(k * 1.6) * 1.8), 0.4, 3, C("#3f7f32"), C("#6ab04a"))
	off(m)
	for s in [-1, 1]: m.clump(v(3.6, 10.6, s * 3.2), 3.4, 0.9, [C("#5a9a44"), C("#74b058"), C("#8cc46c"), C("#a4d486")], v(3.6, 10.6, s * 3.2), 3.4, 2, 0.42)
	for i in 4: m.orb(v(-1.4 + (i % 2) * 2.8, 9.6, -1.6 + (i >> 1) * 3.4), v(1.7, 1.4, 1.6), C("#b08a58"), false, 1)
	return m

static func chairF() -> ML: # the makeover chair
	var m := ML.new(537); var p := C("#d05a98"); var l := C("#e07ab0"); var g := C("#d8b040"); m.turned([0, 0.5, 1.4, 2.0], [6.4, 6.6, 5.6, 1.8], 18, [C("#9a9ea8"), C("#c8ccd6"), C("#e0e4ea")]); m.turned([2.0, 3.0, 5.0, 7.0, 8.0], [1.8, 1.3, 1.3, 1.6, 4.4], 10, [C("#b0b4be"), C("#d0d4dc"), C("#b0b4be"), g])
	m.box(v(-7, 8, -7), v(7, 9.4, 7), g); m.box(v(-6.8, 9.2, -6.8), v(6.8, 10.8, 6.8), p.darkened(0.12)); m.clump(v(0, 11, 0), 6.9, 0.3, [p, l, l], v(0, 11, 0), 7.0, 2, 0.05)
	at(m, v(0, 11, -6), v(-0.12, 0, 0)); m.plate([Vector2(-6.8, 0), Vector2(6.8, 0), Vector2(7.4, 10), Vector2(6.0, 15.6), Vector2(2.6, 18), Vector2(-2.6, 18), Vector2(-6.0, 15.6), Vector2(-7.4, 10)], -1.2, 0.8, p.darkened(0.08), 0.0, false, g)
	for i in 3:
		for j in 3: m.orb(v((i - 1) * 4.0, 3.4 + j * 4.8, 1.0), v(2.3, 2.7, 1.1), l if (i + j) % 2 == 0 else p, false, 1)
	for i in 4: m.orb(v(-2 + (i % 2) * 4, 5.8 + (i >> 1) * 4.8, 1.9), v(0.5, 0.5, 0.4), g, false, 0)
	off(m)
	for s in [-1, 1]: m.pole([v(s * 7.4, 9.4, 5.4), v(s * 7.8, 14.6, 5.6)], [0.7, 0.6], 6, [g], 1.0); m.box(v(s * 7.8 - 1.3, 14.4, -6), v(s * 7.8 + 1.3, 15.4, 6.6), g); m.box(v(s * 7.8 - 1.2, 15.3, -5.6), v(s * 7.8 + 1.2, 16.8, 6.0), l)
	m.pole([v(0, 5.4, 4), v(0, 4.4, 9.4)], [0.7, 0.6], 6, [C("#c8ccd6")], 1.0); m.box(v(-3.8, 3.8, 8.4), v(3.8, 4.8, 11), C("#d8dce4")); return m

static func dress() -> ML:
	var m := ML.new(538); var c := C("#c84a9a"); var l := C("#e070b4"); var gd := C("#e8c050"); var N := 24; m.turned([0, 0.6, 1.5, 2.0], [5.4, 5.6, 4.8, 1.4], 14, [C("#54361c"), C("#6a4628"), C("#5e3c22")])
	for r in [[2.0, 3.4, 9.0, 8.7, 0], [3.4, 9.5, 8.7, 5.6, 1], [9.5, 15.4, 5.6, 3.2, 2]]: # a pleated skirt with a gold hem
		var pw: float = 1.0 - r[4] * 0.3
		for k in N:
			var a0 := TAU * k / N; var a1 := TAU * (k + 1) / N; var d0 := v(cos(a0), 0, sin(a0)) * (1.0 + (0.09 if k % 2 == 0 else -0.05) * pw); var d1 := v(cos(a1), 0, sin(a1)) * (1.0 + (0.09 if k % 2 == 1 else -0.05) * pw); var y0 := v(0, r[0], 0); var y1 := v(0, r[1], 0)
			CityPieces.q(m, d0 * r[2] + y0, d1 * r[2] + y0, d1 * r[3] + y1, d0 * r[3] + y1, d0 + d1, m.jit(gd if r[4] == 0 else (l if k % 2 == 0 else c), 0.012))
	m.turned([15.2, 15.6, 16.8, 17.2], [3.2, 3.6, 3.6, 3.3], 14, [gd]); m.turned([17.0, 20.4, 22.2, 23.0], [3.3, 4.6, 4.2, 3.0], 14, [c, l, c], 0.82); m.box(v(-0.3, 17.4, 3.2), v(0.3, 22, 4.0), gd)
	for s in [-1, 1]: m.orb(v(s * 4.6, 21.6, 0), v(1.9, 1.7, 1.9), l, false, 1); m.spike(v(0, 16.4, 3.6), v(s * 3.6, 17.0, 4.0), 1.0, 4, gd, gd)
	m.turned([23.0, 23.6, 25.4, 26.6, 27.6], [2.6, 1.5, 1.3, 1.7, 0.0], 10, [C("#e8d0b8"), C("#e8d0b8"), C("#8a6a4a"), C("#a07c58")])
	for i in 9:
		var a := i * TAU / 9; m.orb(v(cos(a) * 2.2, 23.4 - sin(a) * 0.4, sin(a) * 1.9), v(0.45, 0.45, 0.45), C("#f8f4ec"), false, 0)
	return m

static func globe() -> ML:
	var m := ML.new(539)
	for k in 3:
		var a := k * TAU / 3 + 0.5; beam(m, v(cos(a) * 6.4, 0.8, sin(a) * 6.4), v(cos(a) * 0.8, 5.0, sin(a) * 0.8), 1.7, C("#5e3c22"), 2); m.orb(v(cos(a) * 6.6, 0.8, sin(a) * 6.6), v(1.2, 0.8, 1.2), C("#d8b040"), false, 0)
	m.turned([3.4, 5.0, 7.0, 8.6, 9.4], [1.3, 1.9, 1.2, 1.9, 0.9], 9, [C("#6a4628"), C("#7e5630"), C("#6a4628"), C("#d8b040")]); var nz := FastNoiseLite.new(); nz.seed = 21; nz.frequency = 0.085; var I := m.ico(3); var ce := v(0, 18, 0)
	for f in I[1]: # land, sea and ice, face by face
		var p: Array = []
		for i in 3: p.append(I[0][f[i]] as Vector3)
		var md: Vector3 = (p[0] + p[1] + p[2]) / 3.0; var w := nz.get_noise_3dv(md * 11.0); var land := w > 0.04; var c := C("#3f80b8") if w < -0.12 else C("#5a9ccc")
		if absf(md.y) > 0.88: c = C("#eef4f8")
		elif land: c = C("#d8c078") if absf(md.y) < 0.22 else (C("#5e9a44") if w < 0.3 else C("#8a7a5a"))
		var r := 7.8 if land else 7.5; m.tri(ce + p[0] * r, ce + p[1] * r, ce + p[2] * r, m.jit(c, 0.015))
	var P: Array = []; var R: Array = []
	for i in 17:
		var a := PI * i / 16.0 - PI / 2 + 0.38; P.append(v(cos(a) * 9.0, 18 + sin(a) * 9.0, 0)); R.append(0.55)
	m.pole(P, R, 5, [C("#c89a30"), C("#e0b848")], 1.0); m.pole([v(3.3, 9.6, 0), v(-3.3, 26.4, 0)], [0.4, 0.4], 5, [C("#e0b848")], 1.0); m.orb(v(-3.5, 26.8, 0), v(0.9, 0.9, 0.9), C("#f0d060"), false, 0); return m

static func scrolls() -> ML:
	var m := ML.new(540); crate_(m, 6.6, 11, C("#2e1c10")); var c := [C("#efe6cc"), C("#e4d8b8"), C("#f6eeda")]
	for k in 8:
		var a := k * 2.4; var r := 1.2 + (k % 3) * 1.6; var hh := 13.5 + (k * 5 % 7); var rb: Color = [C("#a82a22"), C("#2e4a8a"), C("#3a7a3a")][k % 3]; at(m, v(cos(a) * r, 5, sin(a) * r), v(sin(a) * 0.16, 0, -cos(a) * 0.16))
		m.turned([0, hh, hh + 0.01, hh - 0.6], [1.5, 1.5, 0.95, 0.9], 9, [c[k % 3], c[(k + 1) % 3], C("#a89878")]); m.turned([hh - 0.5, hh - 0.49], [0.95, 0.0], 9, [C("#8a7a5a")]); m.turned([hh * 0.62, hh * 0.62 + 1.1], [1.62, 1.62], 9, [rb])
		if k % 2 == 0: m.orb(v(0, hh * 0.62 + 0.5, 1.6), v(0.8, 0.8, 0.35), rb.lightened(0.1), false, 0)
	off(m); return m

static func herbp() -> ML: # a planter of flowers
	var m := ML.new(541); crate_(m, 8, 8, C("#3e2a1a"))
	for i in 14: m.orb(v(cos(i * 2.4) * sqrt(i / 14.0) * 6.6, 6.0, sin(i * 2.4) * sqrt(i / 14.0) * 6.6), v(1.6, 0.8, 1.6), C("#4e3622"), false, 0)
	for q in [[-4.4, -3.4, C("#d0608a")], [3.0, -4.4, C("#e8c040")], [0.0, 2.0, C("#9ae8f0")], [5.2, 3.6, C("#c86aff")], [-5.2, 4.6, C("#6ae0b0")]]:
		var p := v(q[0], 6, q[1]); var top := p + v(q[0] * 0.12, 9.6, q[1] * 0.12); var c: Color = q[2]; m.pole([p, p.lerp(top, 0.5) + v(0.3, 0, 0), top], [0.4, 0.32, 0.26], 5, [C("#3a6a2a"), C("#4a7a34")], 1.0)
		for i in 7:
			var a: float = i * 2.4 + q[0]; var b := p + v(0, 1.0 + i * 0.95, 0); leaf(m, b, b + v(cos(a) * 3.0, 1.2, sin(a) * 3.0), 0.8, [C("#3f7f32"), C("#54963e")][i % 2]); a = i * TAU / 7; leaf(m, top, top + v(cos(a) * 2.8, 0.9, sin(a) * 2.8), 1.0, c if i % 2 == 0 else c.lightened(0.15))
		m.orb(top + v(0, 0.5, 0), v(0.95, 0.8, 0.95), C("#f8e070"), false, 0)
	return m

static func potV() -> ML: # a cauldron of something purple
	var m := ML.new(542)
	for k in 3:
		var a := k * TAU / 3 + 0.4; m.pole([v(cos(a) * 5.6, 2.6, sin(a) * 5.6), v(cos(a) * 7.2, 0, sin(a) * 7.2)], [1.2, 0.8], 6, [C("#26262e")], 1.0)
	m.turned([1.2, 1.8, 4.2, 7.4, 9.6, 10.4, 11.2, 11.4, 10.0], [4.0, 5.8, 8.8, 9.6, 8.8, 9.6, 9.6, 8.8, 8.2], 18, [C("#22222a"), C("#2c2c34"), C("#36363f"), C("#3e3e48"), C("#4a4a56"), C("#5a5a68"), C("#4a4a56"), C("#2a2a32")]); m.turned([9.8, 10.1], [8.4, 0.0], 18, [C("#b04ef0")], 1.0, true)
	for i in 9:
		var a := i * 2.4; var r := 1.0 + (i % 4) * 1.7; m.orb(v(cos(a) * r, 10.2, sin(a) * r), v(1.4 - (i % 3) * 0.3, 1.0, 1.4 - (i % 3) * 0.3), C("#dc9cff"), true, 0)
	for s in [-1, 1]: m.pole([v(s * 8.8, 8.6, -2.2), v(s * 11.6, 7.4, -1.6), v(s * 11.6, 7.4, 1.6), v(s * 8.8, 8.6, 2.2)], [0.6, 0.6, 0.6, 0.6], 5, [C("#5a5a68")], 1.0)
	m.pole([v(2, 9.6, -2), v(7.6, 21, -5)], [0.8, 0.7], 6, [C("#8a6440"), C("#7a5636")], 1.0); return m
