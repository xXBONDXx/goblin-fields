# The regions' smelters (list 5): SMM0 in src/skills/smelters.js. One furnace in each region's stone, and what makes each its own.
class_name Smelters
extends RefCounted

const ALL := ["smf_cold", "smf_sun", "smf_moon", "smf_bell", "smf_crucible"]

static func C(s: String) -> Color: return Color(s)
static func v(x: float, y: float, z: float) -> Vector3: return Vector3(x, y, z)
static func off(m: ML) -> void: m.xf = Transform3D.IDENTITY

# the mouth: two posts, an arch over them, fire and coals behind a grate
static func mouth(m: ML, d: Array, glow: Color, hot: Color) -> void:
	for s in [-1, 1]: Scenery.grid(m, v(s * 8.0 - 1.9, 6, 13), v(s * 8.0 + 1.9, 18, 21), d, 3.8, 4.0)
	for i in 7:
		var a := PI * i / 6.0; m.xf = Transform3D(Sculpt.turn(0, 0, a - PI / 2), v(cos(a) * 8.0, 17.6 + sin(a) * 4.6, 17)); m.box(v(-2.5, -1.5, -4), v(2.5, 1.7, 4.4), m.jit(d[i % d.size()], 0.02).lightened(0.05))
	off(m); m.quad(v(-6.2, 6, 17.4), v(6.2, 6, 17.4), v(6.2, 20, 17.4), v(-6.2, 20, 17.4), C("#120c0a"))
	for i in 9:
		var x := -5.0 + i * 1.25; m.spike(v(x, 7.4, 18.4), v(x + sin(i * 3.0) * 0.8, 12.0 + (i * 5 % 6), 18.2), 1.25, 4, glow, hot, Vector3.ZERO, 2, true)
	for i in 12: m.orb(v(-5.4 + i * 0.98, 7.0 + (i % 2) * 0.5, 19.0 + (i % 3) * 0.6), v(1.1, 0.85, 1.0), glow if i % 3 else C("#1c1412"), i % 3 != 0, 0)
	for i in 4: m.box(v(-5.2 + i * 3.2, 6.6, 20.4), v(-4.6 + i * 3.2, 11.6, 21.0), C("#2a2a30"))
	m.box(v(-6, 11.2, 20.4), v(6, 11.9, 21.1), C("#2a2a30"))

static func slab(m: ML, d: Array) -> void:
	Scenery.grid(m, v(-24, 0, -18), v(24, 3.6, 18), d, 8.0, 3.6); Scenery.grid(m, v(-22.4, 3.6, -16.6), v(22.4, 6, 17.4), d, 6.4, 2.4)

static func furnace(m: ML, b: Array, d: Array, glow: Color, hot: Color, chim: bool = true) -> void: # the slab, a tapering stone body, the mouth, a chimney
	slab(m, d)
	for r in 7: CityPieces.stones(m, 6 + r * 4.3, 10.3 + r * 4.3, 8.0, lerpf(20.4, 14.6, r / 7.0), 13, 0.5 * (r % 2), b)
	m.turned([36, 37.6, 38.6], [15.6, 15.0, 6.0], 16, [d[0], d[1]])
	if chim:
		for r in 5: CityPieces.stones(m, 38 + r * 4.2, 42.2 + r * 4.2, 4.0, 6.9 - r * 0.15, 8, 0.5 * (r % 2), d)
		CityPieces.stones(m, 58, 61, 4.0, 8.4, 9, 0.2, b)
	mouth(m, d, glow, hot)

static func smf_cold() -> ML: # ice on the stone, blue fire
	var m := ML.new(550); furnace(m, [C("#8cacc6"), C("#9cbcd4"), C("#aac8de"), C("#7e9eb8")], [C("#54708a"), C("#607e98"), C("#4a667e")], C("#50b8ff"), C("#e0f8ff"))
	for q in [[-14, -8, 12], [13, -9, 14], [16, 6, 10], [-16, 8, 12], [2, -15, 16], [-4, -13, 9]]:
		var p := v(q[0], 34, q[1]); m.spike(p, p + v(q[0] * 0.16, q[2], q[1] * 0.16), 3.0, 6, C("#a8cce4"), C("#f4fcff"), Vector3.ZERO, 2); m.spike(p + v(q[0] * 0.12, -1, q[1] * 0.12), p + v(q[0] * 0.4, q[2] * 0.5, q[1] * 0.4), 1.9, 6, C("#a8cce4"), C("#f4fcff"), Vector3.ZERO, 2)
	for i in 14:
		var a := i * TAU / 14; var p := v(cos(a) * 15.4, 36.4, sin(a) * 15.4); m.spike(p, p + v(cos(a), -4.0 - (i * 3 % 5), sin(a)), 0.95, 5, C("#d8f0fc"), C("#a0c8e4"))
	m.clump(v(0, 61.4, 0), 7.4, 0.42, [C("#d8e8f4"), C("#e8f4fc"), C("#f8fcff")], v(0, 60, 0), 8.0, 2, 0.2)
	for q in [[-19, 12, 4.4], [18, -12, 5], [-18, -12, 4.6], [19, 13, 3.4]]: m.clump(v(q[0], 6.4, q[1]), q[2], 0.42, [C("#d8e8f4"), C("#eef6fc")], v(q[0], 6, q[1]), 5.0, 1, 0.25)
	return m

static func smf_sun() -> ML: # a clay kiln, a golden sun mirror on its post
	var m := ML.new(554); var d := [C("#9a6a3a"), C("#a87644"), C("#8c5e32")]; var b := [C("#d8b070"), C("#cca262"), C("#e2bc80"), C("#c49858")]; slab(m, d)
	for r in 6: # the dome, in rings of clay bricks
		var a0 := r * 0.235; var a1 := (r + 1) * 0.235; var n := 16
		for k in n:
			var b0 := TAU * (k + 0.5 * (r % 2)) / n; var b1 := TAU * (k + 1 + 0.5 * (r % 2)) / n; var r0 := cos(a0) * 21.5; var r1 := cos(a1) * 21.5; var y0 := 6 + sin(a0) * 28.0; var y1 := 6 + sin(a1) * 28.0
			CityPieces.q(m, v(cos(b0) * r0, y0, sin(b0) * r0), v(cos(b1) * r0, y0, sin(b1) * r0), v(cos(b1) * r1, y1, sin(b1) * r1), v(cos(b0) * r1, y1, sin(b0) * r1), v(cos((b0 + b1) / 2), 0.5, sin((b0 + b1) / 2)), m.jit(b[(k * 3 + r) % 4], 0.02))
	m.turned([33.0, 34.0, 38.0, 39.0, 38.2], [4.6, 6.0, 5.2, 5.6, 4.2], 14, [d[0], d[1], d[2], d[1]]); m.turned([38.0, 38.1], [4.3, 0.0], 14, [C("#2a1a10")])
	for i in 16: # a painted band of triangles round the dome
		var a := TAU * i / 16; m.xf = Transform3D(Sculpt.turn(-0.32, PI / 2 - a, 0), v(cos(a) * 20.9, 13.4, sin(a) * 20.9)); m.plate([Vector2(-3.0, -1.8), Vector2(3.0, -1.8), Vector2(0, 2.8)], -0.2, 0.5, C("#b8502a") if i % 2 == 0 else C("#2f7f8a"))
	off(m); mouth(m, d, C("#ffa028"), C("#fff0a0")); m.pole([v(27.5, 0, 0), v(27.5, 24, 0), v(27.5, 46, 0)], [1.7, 1.4, 1.3], 8, [C("#7a5230"), C("#6a4628")], 0.8)
	for y in [14.0, 32.0, 44.0]: m.xf = Transform3D(Basis.IDENTITY, v(27.5, y, 0)); m.turned([0, 0.3, 1.5, 1.8], [1.5, 2.1, 2.1, 1.5], 8, [C("#c89020"), C("#e8b838"), C("#c89020")])
	m.xf = Transform3D(Sculpt.turn(PI / 2 - 0.25, 0, 0), v(27.5, 56, 0)); m.turned([-1.4, -1.2, 0.4, 1.4], [0.0, 10.4, 11.0, 9.4], 24, [C("#a87418"), C("#c89020"), C("#e8b838")]); m.turned([0.9, 0.5, 0.4], [9.6, 5.0, 0.0], 24, [C("#ffd850"), C("#fff2a8")], 1.0, true)
	for i in 12: # its rays
		var a := TAU * i / 12; m.spike(v(cos(a) * 10.4, 0, sin(a) * 10.4), v(cos(a) * (15.4 if i % 2 == 0 else 13.6), 0, sin(a) * (15.4 if i % 2 == 0 else 13.6)), 1.8, 4, C("#d8a028"), C("#ffd850"))
	off(m); return m

static func smf_moon() -> ML: # pale stone, a crescent over the chimney, moonstones, crystals and a vine
	var m := ML.new(551); furnace(m, [C("#c0c8d6"), C("#ccd4e0"), C("#d8dfe9"), C("#b2bbcb")], [C("#727c92"), C("#7e88a0"), C("#67718a")], C("#8cc4ff"), C("#f0f8ff")); var N := 14; var outr: Array = []; var inn: Array = []
	for i in N + 1:
		var a := lerpf(-2.2, 2.2, float(i) / N) + PI; var w := sin(PI * i / N); outr.append(Vector2(cos(a), sin(a)) * 7.4); inn.append(Vector2(cos(a), sin(a)) * lerpf(7.3, 4.9, w) + Vector2(1.6 * w, 0))
	m.xf = Transform3D(Sculpt.turn(0, 0, -0.25), v(0, 70, 0))
	for i in N: m.plate([outr[i], outr[i + 1], inn[i + 1], inn[i]], -0.9, 0.9, C("#eef4ff"), 0.0, true)
	off(m); m.pole([v(0, 60, 0), v(-1.6, 63.6, 0)], [0.9, 0.7], 6, [C("#8e9ab4")], 1.0)
	for i in 8:
		var a := i * TAU / 8 + 0.2; m.orb(v(cos(a) * 17.0, 29.0, sin(a) * 17.0), v(1.3, 1.3, 1.3), C("#b8d8ff"), true, 0)
	for s in [-1, 1]:
		for i in 3:
			var x: float = s * (15.0 + i * 1.5); m.spike(v(x, 6, 12 - i * 2.4), v(x + s * 1.6, 12.0 + i * 2.4 - (i % 2) * 4, 12.6 - i * 2.4), 1.8, 6, C("#7a9ae0") if s > 0 else C("#a890e0"), C("#e4ecff"), Vector3.ZERO, 2, true)
	for i in 30:
		var a := i * 0.27 + 2.2; var y := 7 + i * 0.95; var r := 21.2 - (y - 6) * 0.19; var p := v(cos(a) * r, y, sin(a) * r)
		if p.z > 12 and absf(p.x) < 13: continue
		Furniture.leaf(m, p, p + v(cos(a + 1.0) * 2.6, 1.4, sin(a + 1.0) * 2.6), 1.1, C("#4a8a5a") if i % 2 else C("#5ea06a"))
	return m

static func smf_bell() -> ML: # dark stone in iron hoops, with great bellows
	var m := ML.new(552); furnace(m, [C("#544a42"), C("#60564c"), C("#4a413a"), C("#6a6056")], [C("#38302e"), C("#443a36"), C("#2e2725")], C("#ff6a20"), C("#ffe080")); var lea := [C("#7a4a2a"), C("#8a5834"), C("#6a3e22")]; var wd := C("#4a3018")
	for y in [24.0, 33.0]:
		var r: float = 21.4 - (y - 6) * 0.2; m.turned([y, y + 0.3, y + 2.2, y + 2.5], [r - 1.0, r + 0.2, r - 0.1, r - 1.2], 18, [C("#2a2a30"), C("#4a4a54"), C("#2a2a30")])
	var O := v(-36, 0, 0); m.xf = Transform3D(Basis.IDENTITY, O)
	for x in [-9.0, 9.0]:
		for z in [-7.0, 7.0]: CityPieces.beam(m, v(x, 0, z), v(x, 10, z), 2.0, wd, 2)
	for z in [-7.0, 7.0]: CityPieces.beam(m, v(-11, 8.4, z), v(11, 8.4, z), 1.6, wd, 2)
	var S := [Vector2(-13, 0), Vector2(-11, 7.4), Vector2(-3, 9.6), Vector2(6, 7.6), Vector2(13, 2.2)] # half the outline; the leather's pleats go in and out
	for i in 6:
		var f0 := 1.0 if i % 2 == 0 else 0.86; var f1 := 0.86 if i % 2 == 0 else 1.0
		for s in [-1, 1]:
			for k in 4:
				var a: Vector2 = S[k]; var b: Vector2 = S[k + 1]; var ga := lerpf(13.0, 3.4, (a.x + 13.0) / 26.0) / 6.0; var gb := lerpf(13.0, 3.4, (b.x + 13.0) / 26.0) / 6.0
				CityPieces.q(m, v(a.x, 10.6 + i * ga, s * a.y * f0), v(b.x, 10.6 + i * gb, s * b.y * f0), v(b.x, 10.6 + (i + 1) * gb, s * b.y * f1), v(a.x, 10.6 + (i + 1) * ga, s * a.y * f1), v((a.x + b.x) * 0.02, 0.2, s), m.jit(lea[(i + k) % 3], 0.015))
	var o := [Vector2(-14, 0), Vector2(-11.6, 8.2), Vector2(-3, 10.6), Vector2(6, 8.6), Vector2(13.4, 3), Vector2(13.4, -3), Vector2(6, -8.6), Vector2(-3, -10.6), Vector2(-11.6, -8.2)]
	for lid in [[10.0, 0.0], [19.3, -0.355]]: m.xf = Transform3D(Sculpt.turn(0, 0, lid[1]), O + v(0, lid[0], 0)) * Transform3D(Sculpt.turn(PI / 2, 0, 0), Vector3.ZERO); m.plate(o, -0.8, 0.8, C("#6e4828"), 0.0, false, C("#54361c"))
	off(m); m.pole([v(-24, 12, 0), v(-17, 11, 0)], [2.4, 1.6], 8, [C("#5a5a64"), C("#484852")], 1.0); CityPieces.beam(m, v(-48, 24.4, 0), v(-58, 28.4, 0), 1.8, C("#8a6440"), 2)
	for i in 9: m.orb(v(17 + cos(i * 2.4) * sqrt(i) * 1.2, 6.8 + (2.9 - sqrt(i)) * 0.8, 14 + sin(i * 2.4) * sqrt(i)), v(1.6, 1.3, 1.5), C("#1e1a1c") if i % 4 else C("#3a3236"), false, 0)
	return m

static func smf_crucible() -> ML: # a black furnace under a great pot of lava
	var m := ML.new(553); furnace(m, [C("#2a2430"), C("#342c3a"), C("#221c28"), C("#3c3442")], [C("#17121e"), C("#1f1926"), C("#120e18")], C("#ff4a10"), C("#ffc850"), false)
	m.xf = Transform3D(Basis.IDENTITY, v(0, 38, 0)); m.turned([0, 1.0, 3.0, 8.0, 11.0, 12.6, 13.0, 11.2], [8.6, 10.2, 12.6, 15.0, 15.2, 16.2, 15.0, 13.6], 20, [C("#241a22"), C("#32242c"), C("#3e2c34"), C("#4a343a"), C("#5a4046"), C("#6a4a4e"), C("#2a1c20")]); m.turned([11.2, 11.6], [13.8, 0.0], 20, [C("#ff5a14")], 1.0, true)
	for i in 14:
		var a := i * 2.4; var r := sqrt(i / 14.0) * 11.6; m.orb(v(cos(a) * r, 11.5, sin(a) * r), v(2.4, 0.5, 2.0), C("#ffb030") if i % 3 else C("#4a1408"), i % 3 != 0, 0)
	for s in [-1, 1]: m.box(v(s * 15.4 - 1.6, 6.0, -1.8), v(s * 15.4 + 1.6, 9.0, 1.8), C("#5a5058")); m.box(v(s * 17.4 - 1.0, 2.0, -2.4), v(s * 17.4 + 1.0, 12.0, 2.4), C("#6a6068"))
	for k in 3: # drips
		var a := k * 0.7 + 0.9; m.limb_box(v(cos(a) * 16.2, 12.0, sin(a) * 16.2), v(cos(a) * 15.4, 3.4 + k, sin(a) * 15.4), 0.7, C("#ff7a20"))
	off(m)
	for i in 9: # cracks with fire in them
		var a := 0.95 + i * 0.52
		if absf(a - PI / 2) < 0.62: continue
		var y := 9.0 + (i * 7 % 9); var r0 := 21.6 - (y - 6) * 0.19; var p0 := v(cos(a) * r0, y, sin(a) * r0); var p1 := v(cos(a + 0.12) * (r0 - 1.1), y + 6.0, sin(a + 0.12) * (r0 - 1.1)); m.limb_box(p0, p1, 0.42, C("#ff5a1a")); m.limb_box(p1, v(cos(a - 0.05) * (r0 - 2.0), y + 11.0, sin(a - 0.05) * (r0 - 2.0)), 0.32, C("#ff7a2a"))
	for s in [-1, 1]:
		for z in [-14.0, 14.0]: m.spike(v(s * 22, 5.6, z), v(s * 23.6, 17.0, z * 1.1), 2.0, 5, C("#1f1926"), C("#6a5a70"), v(s * 1.2, 0, 0), 3)
	Scenery.grid(m, v(-31, 0, -4), v(-25.4, 22, 4), [C("#1f1926"), C("#2a2430")], 4.0, 4.0); CityPieces.beam(m, v(-28, 20, 0), v(-15, 26, 0), 3.4, C("#2a2430"), 3); return m
