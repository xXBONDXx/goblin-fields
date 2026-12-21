# Sculpting for creatures: soft shapes (balls, limbs, blocks) that melt into each other, like clay, with bits cut out and
# painted, then turned into the game's flat faces ("surface nets"), with grain and ambient occlusion baked into the colours.
# Hard things (blades, horns, plates) are added with ML's own box, cone, lathe and plate.
class_name Sculpt
extends RefCounted

class Prim:
	var t := 0 # 0 ball (squashed), 1 limb (two radii), 2 block with round edges
	var op := 1 # 1 add, -1 cut out
	var c := Vector3.ZERO
	var inv := Basis.IDENTITY
	var r := Vector3.ONE
	var a := Vector3.ZERO
	var ba := Vector3.ZERO
	var bl := 1.0
	var ra := 1.0
	var rb := 1.0
	var rnd := 0.0
	var k := 1.0
	var br := 1.0 # how far it reaches from c
	var col := Color.WHITE
	func d(p: Vector3) -> float:
		if t == 0:
			var q := inv * (p - c)
			var k0 := Vector3(q.x / r.x, q.y / r.y, q.z / r.z).length()
			if k0 < 1e-4: return -minf(r.x, minf(r.y, r.z))
			var k1 := Vector3(q.x / (r.x * r.x), q.y / (r.y * r.y), q.z / (r.z * r.z)).length()
			return k0 * (k0 - 1.0) / k1
		if t == 1:
			var h := clampf((p - a).dot(ba) / bl, 0.0, 1.0)
			return (p - a - ba * h).length() - lerpf(ra, rb, h)
		var q2 := (inv * (p - c)).abs() - r + Vector3(rnd, rnd, rnd)
		return q2.max(Vector3.ZERO).length() + minf(maxf(q2.x, maxf(q2.y, q2.z)), 0.0) - rnd

# how coarse everything is: bigger = fewer faces
static var Q := 1.08

var P: Array[Prim] = []
var paints: Array = []
var lo := Vector3(1e9, 1e9, 1e9)
var hi := -Vector3(1e9, 1e9, 1e9)
var grain := 0.035
var ao_far := 2.6 # how far the shade in the creases reaches
var lump := 0.0 # bumps on the surface (rock, warts)
var lump_f := 0.35
var tone: Callable # an extra say in a face's colour: tone.call(point, normal, colour) -> colour
var noise := FastNoiseLite.new()

func _add(q: Prim, reach: float) -> Prim:
	q.br = reach
	P.append(q)
	if q.op > 0:
		var v := Vector3(reach, reach, reach)
		lo = lo.min(q.c - v); hi = hi.max(q.c + v)
	return q

static func turn(rx: float, ry: float, rz: float) -> Basis:
	return Basis.from_euler(Vector3(rx, ry, rz))

func ball(c: Vector3, r: Vector3, col: Color, k: float = 1.0, b: Basis = Basis.IDENTITY, op: int = 1) -> void:
	var q := Prim.new(); q.c = c; q.r = r; q.col = col; q.k = k; q.inv = b.transposed(); q.op = op
	_add(q, maxf(r.x, maxf(r.y, r.z)))

func limb(a: Vector3, b: Vector3, ra: float, rb: float, col: Color, k: float = 1.0, op: int = 1) -> void:
	var q := Prim.new(); q.t = 1; q.a = a; q.ba = b - a; q.bl = maxf(1e-6, (b - a).length_squared()); q.ra = ra; q.rb = rb; q.col = col; q.k = k; q.op = op
	q.c = (a + b) * 0.5
	_add(q, (b - a).length() * 0.5 + maxf(ra, rb))

func block(c: Vector3, half: Vector3, rnd: float, col: Color, k: float = 0.4, b: Basis = Basis.IDENTITY, op: int = 1) -> void:
	var q := Prim.new(); q.t = 2; q.c = c; q.r = half; q.rnd = rnd; q.col = col; q.k = k; q.inv = b.transposed(); q.op = op
	_add(q, half.length())

# colour only: everything inside this ball
func paint(c: Vector3, r: Vector3, col: Color, b: Basis = Basis.IDENTITY) -> void:
	paints.append([c, r, col, b.transposed()])

func at(p: Vector3) -> float:
	var d := 1e9
	for q in P:
		var far := (p - q.c).length() - q.br
		if q.op > 0:
			if far > d + q.k: continue
			var e := q.d(p)
			var h := maxf(q.k - absf(d - e), 0.0) / q.k
			d = minf(d, e) - h * h * q.k * 0.25
		else:
			if far > q.k - d and far > 0.0: continue
			var e2 := -q.d(p)
			var h2 := maxf(q.k - absf(d - e2), 0.0) / q.k
			d = maxf(d, e2) + h2 * h2 * q.k * 0.25
	if lump > 0.0: d += noise.get_noise_3dv(p * 10.0 * lump_f) * lump
	return d

func colour(p: Vector3) -> Color:
	for i in range(paints.size() - 1, -1, -1):
		var w: Array = paints[i]
		var q: Vector3 = (w[3] as Basis) * (p - (w[0] as Vector3)); var r: Vector3 = w[1]
		if Vector3(q.x / r.x, q.y / r.y, q.z / r.z).length_squared() < 1.0: return w[2]
	var b := 1e9; var col := Color.WHITE
	for q2 in P:
		var e := absf(q2.d(p)) - (0.25 if q2.op < 0 else 0.0)
		if e < b: b = e; col = q2.col
	return col

func grad(p: Vector3) -> Vector3:
	var e := 0.05
	return Vector3(at(p + Vector3(e, 0, 0)) - at(p - Vector3(e, 0, 0)), at(p + Vector3(0, e, 0)) - at(p - Vector3(0, e, 0)), at(p + Vector3(0, 0, e)) - at(p - Vector3(0, 0, e))).normalized()

# turn the clay into faces, about `cell` big, in m
func bake(m: ML, cell0: float) -> void:
	var cell := cell0 * Q
	noise.seed = 7; noise.frequency = 0.1
	var a := lo - Vector3.ONE * cell * 1.6; var n := ((hi - lo) / cell).ceil() + Vector3.ONE * 4.0
	var nx := int(n.x); var ny := int(n.y); var nz := int(n.z)
	var V := PackedFloat32Array(); V.resize(nx * ny * nz)
	for x in nx:
		for y in ny:
			for z in nz: V[(x * ny + y) * nz + z] = at(a + Vector3(x, y, z) * cell)
	var id := {} ; var pts: Array[Vector3] = []
	var C := [Vector3i(0, 0, 0), Vector3i(1, 0, 0), Vector3i(0, 1, 0), Vector3i(1, 1, 0), Vector3i(0, 0, 1), Vector3i(1, 0, 1), Vector3i(0, 1, 1), Vector3i(1, 1, 1)]
	var E := [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]
	var v := PackedFloat32Array(); v.resize(8)
	for x in nx - 1:
		for y in ny - 1:
			for z in nz - 1:
				var neg := 0
				for i in 8:
					var o: Vector3i = C[i]
					v[i] = V[((x + o.x) * ny + y + o.y) * nz + z + o.z]
					if v[i] < 0.0: neg += 1
				if neg == 0 or neg == 8: continue
				var s := Vector3.ZERO; var cnt := 0
				for e in E:
					var v0 := v[e[0]]; var v1 := v[e[1]]
					if (v0 < 0.0) == (v1 < 0.0): continue
					s += Vector3(C[e[0]]).lerp(Vector3(C[e[1]]), v0 / (v0 - v1)); cnt += 1
				var p := a + (Vector3(x, y, z) + s / cnt) * cell
				# settle on the surface, so ridges stay sharp and ends stay round
				for j in 2: p -= grad(p) * clampf(at(p), -cell * 0.4, cell * 0.4)
				id[(x * ny + y) * nz + z] = pts.size(); pts.append(p)
	for x in range(1, nx - 1):
		for y in range(1, ny - 1):
			for z in range(1, nz - 1):
				var v0 := V[(x * ny + y) * nz + z]
				for ax in 3:
					var x1 := x + (1 if ax == 0 else 0); var y1 := y + (1 if ax == 1 else 0); var z1 := z + (1 if ax == 2 else 0)
					var v1 := V[(x1 * ny + y1) * nz + z1]
					if (v0 < 0.0) == (v1 < 0.0): continue
					var q: Array
					if ax == 0: q = [[x, y - 1, z - 1], [x, y, z - 1], [x, y, z], [x, y - 1, z]]
					elif ax == 1: q = [[x - 1, y, z - 1], [x - 1, y, z], [x, y, z], [x, y, z - 1]]
					else: q = [[x - 1, y - 1, z], [x, y - 1, z], [x, y, z], [x - 1, y, z]]
					var w: Array[Vector3] = []
					for g in q: w.append(pts[id[(g[0] * ny + g[1]) * nz + g[2]]])
					if v0 >= 0.0: w.reverse()
					# cut along the shorter way across
					if (w[0] - w[2]).length() <= (w[1] - w[3]).length():
						_face(m, w[0], w[1], w[2]); _face(m, w[0], w[2], w[3])
					else:
						_face(m, w[0], w[1], w[3]); _face(m, w[1], w[2], w[3])

func _face(m: ML, a: Vector3, b: Vector3, c: Vector3) -> void:
	var nn := (b - a).cross(c - a)
	if nn.length() < 0.004: return
	nn = nn.normalized()
	var p := (a + b + c) / 3.0
	var col := colour(p)
	if tone.is_valid(): col = tone.call(p, nn, col)
	var o := 0.0
	for i in 3:
		var h: float = ao_far * [0.25, 0.55, 1.0][i]
		o += clampf(1.0 - at(p + nn * h) / h, 0.0, 1.0) * [0.4, 0.34, 0.26][i]
	m.tri(a, b, c, m.ao(m.jit(col, grain), 1.04 - 0.62 * o - 0.1 * maxf(0.0, -nn.y)))
