# The stable outside the town's east gate (it2, 2026-12-22: "a stable near the carriage just outside town"; 5a).
# Units are game px; the ground is y = 0, the front (the stalls' doors) faces +z (south on the map).
# stable: the timber stable, 120 wide and 56 deep, two stalls. fence: one 40 px length of paddock rail along x (the game turns it).
# hay: a pile of hay bales. saddle: the saddle, as worn on the horse (its seat at 0, facing +z).
class_name StableModels
extends RefCounted

const ALL := ["stable", "fence", "post", "hay", "saddle"]

static func C(hx: String) -> Color: return Color(hx)

static func stable() -> ML:
	var m := ML.new(401)
	var w := 60.0; var d := 28.0; var hw := 30.0; var rh := 52.0
	var tim := [C("#8a6440"), C("#7a5636"), C("#9a7048")]; var dk := C("#4e3824"); var stn := C("#8a8478")
	# a stone footing
	m.box(Vector3(-w - 1, 0, -d - 1), Vector3(w + 1, 3, d + 1), stn)
	# plank walls: back, sides; boards run up, each a little different
	for i in 24:
		var x0 := -w + i * 5.0
		m.box(Vector3(x0, 3, -d), Vector3(x0 + 4.8, hw, -d + 2.2), tim[i % 3])
	for s in [-1.0, 1.0]:
		for i in 11:
			var z0 := -d + i * 5.1
			m.box(Vector3(s * w - (2.2 if s > 0 else 0.0), 3, z0), Vector3(s * w + (0.0 if s > 0 else 2.2), hw, z0 + 5.0), tim[(i + 1) % 3])
		# the gable end: boards up to the ridge
		for i in 11:
			var z0 := -d + i * 5.1; var top := hw + (rh - hw) * (1.0 - absf(z0 + 2.5) / (d + 2))
			m.box(Vector3(s * w - (2.2 if s > 0 else 0.0), hw, z0), Vector3(s * w + (0.0 if s > 0 else 2.2), top, z0 + 5.0), tim[(i + 2) % 3])
	# the front: corner posts, a middle post between the two stalls, a beam over the doors
	for x: float in [-w, -w / 3.0, w / 3.0, w]:
		m.box(Vector3(x - 2.2, 3, d - 3), Vector3(x + 2.2, hw + 2, d + 1), dk)
	m.box(Vector3(-w, hw - 4, d - 2.6), Vector3(w, hw + 2, d + 0.8), dk)
	# the middle bay: a tack wall with a saddle rack and a lantern
	m.box(Vector3(-w / 3.0, 3, d - 2), Vector3(w / 3.0, hw - 4, d), tim[1])
	m.box(Vector3(-6, 14, d), Vector3(6, 15.5, d + 3), dk)
	m.plate([Vector2(-5, 15.5), Vector2(5, 15.5), Vector2(4, 19), Vector2(-4, 19)], d, d + 3.4, C("#6a3a22"))
	m.box(Vector3(10, 20, d), Vector3(13, 26, d + 2.4), C("#3a3a40")); m.box(Vector3(10.6, 21, d + 2.4), Vector3(12.4, 24.6, d + 2.8), C("#ffd070"), true)
	# the two stalls: dark inside, a half door each, X-braced
	for sx in [-2.0 * w / 3.0, 2.0 * w / 3.0]:
		m.box(Vector3(sx - 16, 3, -d + 3), Vector3(sx + 16, hw - 4, d - 3.5), C("#2a1e14"))
		m.box(Vector3(sx - 16, 3, d - 2.2), Vector3(sx + 16, 15, d), tim[0])
		m.limb_box(Vector3(sx - 15, 4, d + 0.2), Vector3(sx + 15, 14, d + 0.2), 0.7, dk, false)
		m.limb_box(Vector3(sx - 15, 14, d + 0.2), Vector3(sx + 15, 4, d + 0.2), 0.7, dk, false)
		m.box(Vector3(sx - 16, 14, d - 2.4), Vector3(sx + 16, 15.6, d + 0.6), dk)
		# straw on the floor, seen over the door
		m.box(Vector3(sx - 15, 3, -d + 4), Vector3(sx + 15, 4.2, d - 4), C("#d8b860"))
	# the roof: two slopes of shingles in rows, overhanging
	var sh := [C("#6a4a3a"), C("#5e4232"), C("#76523e")]
	for side in [-1.0, 1.0]:
		for r in 7:
			var t0 := r / 7.0; var t1 := (r + 1) / 7.0
			var z0: float = side * (d + 7) * (1.0 - t0); var z1: float = side * (d + 7) * (1.0 - t1)
			var y0 := hw - 3 + (rh - hw + 3) * t0; var y1 := hw - 3 + (rh - hw + 3) * t1
			var c: Color = sh[r % 3]
			var a := Vector3(-w - 5, y0, z0); var b := Vector3(w + 5, y0, z0); var cc := Vector3(w + 5, y1 + 0.8, z1); var dd := Vector3(-w - 5, y1 + 0.8, z1)
			m.quad(a, b, cc, dd, c); m.quad(b, a, dd, cc, c.darkened(0.25))
			# the rows' edges
			m.limb_box(Vector3(-w - 5, y0 + 0.4, z0), Vector3(w + 5, y0 + 0.4, z0), 0.45, c.darkened(0.3), false)
	m.limb_box(Vector3(-w - 6, rh + 0.8, 0), Vector3(w + 6, rh + 0.8, 0), 1.3, dk, false)
	# a weathervane horse on the ridge
	m.box(Vector3(-0.4, rh + 1, -0.4), Vector3(0.4, rh + 9, 0.4), C("#3a3a40"))
	m.plate([Vector2(-4, rh + 7), Vector2(3, rh + 7), Vector2(4, rh + 9), Vector2(2.5, rh + 11), Vector2(-3, rh + 10), Vector2(-4.5, rh + 8.5)], -0.3, 0.3, C("#3a3a40"))
	return m

# one 40 px length of paddock fence along x: two rails between posts at each end
static func fence() -> ML:
	var m := ML.new(402)
	var wd := [C("#8a6a48"), C("#7a5c3e")]
	for y in [6.5, 12.5]:
		m.pole([Vector3(-20, y, 0), Vector3(0, y + 0.3, 0), Vector3(20, y, 0)], [0.9, 0.9, 0.9], 6, wd, 1.0, true)
	return m

static func post() -> ML:
	var m := ML.new(403)
	m.pole([Vector3(0, 0, 0), Vector3(0, 8, 0), Vector3(0, 15, 0)], [1.5, 1.4, 1.3], 6, [C("#6a4e34"), C("#5e4430")], 0.7, true)
	return m

# hay: three bales and a loose heap
static func hay() -> ML:
	var m := ML.new(404)
	var hy := [C("#d8b860"), C("#c8a850"), C("#e4c870")]
	for b in [[Vector3(-8, 0, 0), 0.0], [Vector3(6, 0, -1), 0.0], [Vector3(-1, 7.4, -0.5), 0.0]]:
		var p: Vector3 = b[0]
		m.box(p + Vector3(-7, 0, -5), p + Vector3(7, 7.2, 5), hy[0])
		for i in 2: m.box(p + Vector3(-3.5 + i * 6.4, -0.1, -5.2), p + Vector3(-2.7 + i * 6.4, 7.3, 5.2), C("#8a6a3a"))
		for k in 10: m.spike(p + Vector3(-6 + k * 1.3, 7.0, 4.6), p + Vector3(-6.4 + k * 1.3, 8.2, 6.0), 0.3, 3, hy[1], hy[2])
	m.clump(Vector3(14, 2.0, 6), 4.6, 0.5, hy, Vector3(14, 2.4, 6), 4.6, 1, 0.45)
	# a pitchfork stuck in the heap
	m.pole([Vector3(13, 3, 6), Vector3(15, 14, 4), Vector3(16, 22, 3)], [0.45, 0.45, 0.45], 5, [C("#7a5230")], 1.0)
	return m

# the saddle: a leather seat with a raised front and back, a blanket under it, stirrups on straps
static func saddle() -> ML:
	var m := ML.new(405)
	var lt := C("#6a3a1e"); var lt2 := C("#7e4a28"); var bl := C("#3a5a8a")
	# the blanket over the back
	for s in [-1.0, 1.0]:
		m.quad(Vector3(0, 0.2, -5.4), Vector3(0, 0.2, 5.4), Vector3(s * 4.6, -4.2, 5.8), Vector3(s * 4.6, -4.2, -5.8), bl if s > 0 else bl.darkened(0.1))
		m.quad(Vector3(0, 0.2, 5.4), Vector3(0, 0.2, -5.4), Vector3(s * 4.6, -4.2, -5.8), Vector3(s * 4.6, -4.2, 5.8), bl if s < 0 else bl.darkened(0.1))
	# the seat
	m.turned([0.0, 0.4, 1.2, 1.5], [3.4, 3.8, 3.6, 3.0], 10, [lt, lt2, lt2], 1.45)
	# pommel in front, cantle behind
	m.orb(Vector3(0, 2.0, 4.4), Vector3(1.6, 1.8, 1.0), lt)
	m.orb(Vector3(0, 2.0, -4.2), Vector3(2.8, 1.6, 0.9), lt)
	# straps and stirrups
	for s in [-1.0, 1.0]:
		m.limb_box(Vector3(s * 3.6, 0.4, 0.6), Vector3(s * 4.8, -8.4, 0.6), 0.35, C("#4a2a14"), false)
		m.box(Vector3(s * 4.8 - 0.5, -9.6, -0.6), Vector3(s * 4.8 + 0.5, -8.4, 1.8), C("#8a8a90"))
		m.limb_box(Vector3(s * 4.4, -3.6, -4.4), Vector3(s * 4.4, -3.6, 4.4), 0.25, C("#c8a050"), false)
	return m
