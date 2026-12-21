# Building blocks for Goblin Fields models. Units are the game's (a tree is about 40 tall), y is up, the foot is at 0.
# Every face is flat-shaded with its own colour, in the game's low-poly style; ambient occlusion is baked into the colours.
# Faces that glow (not lit by the sun) go in the "glow" surface.
class_name ML
extends RefCounted

# the low-poly copy (the game's Detail: Low, and computers without a graphics card): fewer, plainer pieces
static var LO := false
# painting in key colours (towers.gd): grain only makes them lighter or darker, never another colour
static var KEY := false

var body := SurfaceTool.new()
var glow := SurfaceTool.new()
# colour slots (props whose colour each spot picks: a rock's stone, a flower's petals): while slot is 1-3, faces go to that
# slot, and their colour is only the shade (grey) that the game multiplies the spot's colour by
var slot := 0
var slots: Array = [SurfaceTool.new(), SurfaceTool.new(), SurfaceTool.new()]
var ns: Array = [0, 0, 0]
var nb := 0
var ng := 0
var rng := RandomNumberGenerator.new()
var noise := FastNoiseLite.new()

func _init(seed_: int = 1) -> void:
	rng.seed = seed_
	noise.seed = seed_
	noise.frequency = 0.08
	body.begin(Mesh.PRIMITIVE_TRIANGLES)
	glow.begin(Mesh.PRIMITIVE_TRIANGLES)
	for t in slots: (t as SurfaceTool).begin(Mesh.PRIMITIVE_TRIANGLES)

# where new pieces go (creatures' horns, plates, blades): moved, turned, or mirrored
var xf := Transform3D.IDENTITY

func tri(a: Vector3, b: Vector3, c: Vector3, col: Color, g: bool = false) -> void:
	if xf != Transform3D.IDENTITY:
		a = xf * a; b = xf * b; c = xf * c
		if xf.basis.determinant() < 0.0:
			var t := b; b = c; c = t
	var n := (b - a).cross(c - a)
	if n.length() < 1e-6:
		return
	n = n.normalized()
	var s: SurfaceTool = slots[slot - 1] if slot > 0 and not g else (glow if g else body)
	s.set_color(col)
	s.set_normal(n)
	# Godot winds faces clockwise: give them in the order that faces outward for it
	s.add_vertex(a); s.add_vertex(c); s.add_vertex(b)
	if slot > 0 and not g: ns[slot - 1] += 1
	elif g: ng += 1
	else: nb += 1

func quad(a: Vector3, b: Vector3, c: Vector3, d: Vector3, col: Color, g: bool = false) -> void:
	tri(a, b, c, col, g); tri(a, c, d, col, g)

func jit(c: Color, amt: float) -> Color:
	var k := rng.randf_range(-amt, amt)
	if KEY and minf(c.r, minf(c.g, c.b)) <= 0.0: return Color(c.r * (1.0 + k * 1.6), c.g * (1.0 + k * 1.6), c.b * (1.0 + k * 1.6))
	return Color(clampf(c.r + k, 0, 1), clampf(c.g + k, 0, 1), clampf(c.b + k * 0.8, 0, 1))

func ao(c: Color, k: float) -> Color:
	return Color(c.r * k, c.g * k, c.b * k)

# a tapered, bending pole: path points with radii; sides n. Used for trunks, branches, roots
func pole(pts: Array, rad: Array, n0: int, cols: Array, ao_foot: float = 0.65, cap: bool = true, lobes: float = 0.0) -> void:
	var n := maxi(5, int(ceil(n0 * 0.6))) if LO else n0
	if LO and pts.size() > 4:
		var q: Array = []; var qr: Array = []
		for i in pts.size():
			if i % 2 == 0 or i == pts.size() - 1: q.append(pts[i]); qr.append(rad[i])
		pts = q; rad = qr
	var rings: Array = []
	for i in pts.size():
		var p: Vector3 = pts[i]
		var t: Vector3 = ((pts[min(i + 1, pts.size() - 1)] as Vector3) - (pts[max(i - 1, 0)] as Vector3)).normalized()
		var u := Vector3.RIGHT if absf(t.dot(Vector3.RIGHT)) < 0.9 else Vector3.FORWARD
		var a1 := t.cross(u).normalized(); var a2 := t.cross(a1).normalized()
		var ring: Array = []
		for k in n:
			var an := TAU * k / n
			var r: float = rad[i] * (1.0 + (lobes * maxf(0, sin(an * 5.0)) if i == 0 else 0.0)) * (1.0 + noise.get_noise_3d(p.x * 3 + k, p.y * 3, p.z * 3) * 0.12)
			ring.append(p + (a1 * cos(an) + a2 * sin(an)) * r)
		rings.append(ring)
	for i in pts.size() - 1:
		var f := float(i) / maxf(1, pts.size() - 2)
		for k in n:
			var c: Color = cols[(k + i) % cols.size()]
			c = ao(jit(c, 0.03), lerpf(ao_foot, 1.0, clampf(f * 1.6, 0, 1)))
			quad(rings[i][k], rings[i][(k + 1) % n], rings[i + 1][(k + 1) % n], rings[i + 1][k], c)
	if cap:
		var top: Array = rings[rings.size() - 1]; var e: Vector3 = pts[pts.size() - 1]
		for k in n:
			tri(top[k], top[(k + 1) % n], e + ((pts[pts.size() - 1] as Vector3) - (pts[pts.size() - 2] as Vector3)).normalized() * 0.01, ao(cols[0], 0.9))

func curve(a: Vector3, b: Vector3, bend: Vector3, steps: int) -> Array:
	var out: Array = []
	for i in steps + 1:
		var t := float(i) / steps
		out.append(a.lerp(b, t) + bend * (4.0 * t * (1.0 - t)))
	return out

# an icosphere, subdivided `sub` times
func ico(sub: int) -> Array:
	var t := (1.0 + sqrt(5.0)) / 2.0
	var v: Array = [Vector3(-1, t, 0), Vector3(1, t, 0), Vector3(-1, -t, 0), Vector3(1, -t, 0), Vector3(0, -1, t), Vector3(0, 1, t), Vector3(0, -1, -t), Vector3(0, 1, -t), Vector3(t, 0, -1), Vector3(t, 0, 1), Vector3(-t, 0, -1), Vector3(-t, 0, 1)]
	for i in v.size(): v[i] = (v[i] as Vector3).normalized()
	var f: Array = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]
	for s in sub:
		var nf: Array = []; var mid := {}
		var m := func(a: int, b: int) -> int:
			var key := mini(a, b) * 100000 + maxi(a, b)
			if mid.has(key): return mid[key]
			v.append(((v[a] as Vector3) + (v[b] as Vector3)).normalized()); mid[key] = v.size() - 1; return v.size() - 1
		for q in f:
			var a: int = m.call(q[0], q[1]); var b: int = m.call(q[1], q[2]); var c: int = m.call(q[2], q[0])
			nf.append([q[0], a, c]); nf.append([q[1], b, a]); nf.append([q[2], c, b]); nf.append([a, b, c])
		f = nf
	return [v, f]

# a lumpy leaf clump: centre, radius, squash (y), palette; `crown` = the whole crown's centre and size, for shade inside
func clump(c: Vector3, r: float, sy: float, cols: Array, crown: Vector3, cr: float, sub: int = 1, lump: float = 0.28, g: bool = false) -> void:
	var I := ico(maxi(0, sub - 1) if LO else sub); var v: Array = I[0]; var f: Array = I[1]
	var P: Array = []
	for d in v:
		var dd: Vector3 = d
		var k := 1.0 + noise.get_noise_3d(c.x * 5 + dd.x * 9, c.y * 5 + dd.y * 9, c.z * 5 + dd.z * 9) * lump
		P.append(c + Vector3(dd.x * r * k, dd.y * r * k * sy, dd.z * r * k))
	for q in f:
		var a: Vector3 = P[q[0]]; var b: Vector3 = P[q[1]]; var cc: Vector3 = P[q[2]]
		var m := (a + b + cc) / 3.0
		var up := (m.y - c.y) / maxf(0.01, r * sy)
		var out := (m - crown).length() / maxf(0.01, cr)
		var col: Color = cols[clampi(int((up * 0.5 + 0.5) * cols.size() + rng.randf_range(-0.8, 0.8)), 0, cols.size() - 1)]
		var k := clampf(0.5 + 0.28 * (up + 1.0) + 0.3 * clampf(out - 0.4, 0, 1), 0.45, 1.08)
		tri(a, b, cc, ao(jit(col, 0.035), k), g)

# in the low-poly copy, leave out every other small piece (the caller asks before each one)
func thin() -> bool:
	return LO and rng.randf() < 0.5

func box(a: Vector3, b: Vector3, col: Color, g: bool = false) -> void:
	var p := [Vector3(a.x, a.y, a.z), Vector3(b.x, a.y, a.z), Vector3(b.x, a.y, b.z), Vector3(a.x, a.y, b.z), Vector3(a.x, b.y, a.z), Vector3(b.x, b.y, a.z), Vector3(b.x, b.y, b.z), Vector3(a.x, b.y, b.z)]
	for q in [[0, 1, 2, 3], [7, 6, 5, 4], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]]:
		quad(p[q[0]], p[q[1]], p[q[2]], p[q[3]], col, g)

# a plain round ball (eyes, gems, beads)
func orb(c: Vector3, r: Vector3, col: Color, g: bool = false, sub: int = 1) -> void:
	var I := ico(sub)
	for q in I[1]:
		var p: Array = []
		for i in 3: p.append(c + (I[0][q[i]] as Vector3) * r)
		tri(p[0], p[1], p[2], col if g else jit(col, 0.02), g)

# rings of radius r[i] at height y[i] round the y axis (n sides): hats, crowns, shields, robes. sz squashes the depth.
# cols: one colour per ring step (the last repeats)
func turned(ys: Array, rs: Array, n: int, cols: Array, sz: float = 1.0, g: bool = false) -> void:
	for i in ys.size() - 1:
		var col: Color = cols[mini(i, cols.size() - 1)]
		for k in n:
			var a0 := TAU * k / n; var a1 := TAU * (k + 1) / n
			var p0 := Vector3(cos(a0) * rs[i], ys[i], sin(a0) * rs[i] * sz); var p1 := Vector3(cos(a1) * rs[i], ys[i], sin(a1) * rs[i] * sz)
			var q0 := Vector3(cos(a0) * rs[i + 1], ys[i + 1], sin(a0) * rs[i + 1] * sz); var q1 := Vector3(cos(a1) * rs[i + 1], ys[i + 1], sin(a1) * rs[i + 1] * sz)
			var c := col if g else jit(col, 0.025)
			tri(p0, q0, q1, c, g); tri(p0, q1, p1, c, g)

# a spike from a to b, r thick at the foot, bending by `bend` (horns, claws, teeth)
func spike(a: Vector3, b: Vector3, r: float, n: int, c0: Color, c1: Color, bend: Vector3 = Vector3.ZERO, steps: int = 1, g: bool = false) -> void:
	var P := curve(a, b, bend, steps); var prev: Array = []
	for i in steps + 1:
		var t: Vector3 = ((P[mini(i + 1, steps)] as Vector3) - (P[maxi(i - 1, 0)] as Vector3)).normalized()
		var u := t.cross(Vector3.RIGHT if absf(t.x) < 0.8 else Vector3.UP).normalized(); var v := t.cross(u)
		var ring: Array = []; var rr := r * (1.0 - float(i) / steps)
		for k in n: ring.append((P[i] as Vector3) + (u * cos(TAU * k / n) + v * sin(TAU * k / n)) * rr)
		if i > 0:
			var c := c0.lerp(c1, (i - 0.5) / steps)
			for k in n:
				var k1 := (k + 1) % n; var cc := c if g else jit(c, 0.03)
				if i == steps: tri(prev[k], prev[k1], P[i], cc, g)
				else: quad(prev[k], prev[k1], ring[k1], ring[k], cc, g)
		prev = ring

# a glowing seam: a thin four-sided bar from a to b
func limb_box(a: Vector3, b: Vector3, r: float, col: Color, g: bool = true) -> void:
	var t := (b - a).normalized(); var u := t.cross(Vector3.BACK if absf(t.z) < 0.9 else Vector3.UP).normalized(); var w := t.cross(u)
	var o := [u * r, w * r, -u * r, -w * r]
	for k in 4: quad(a + o[k], a + o[(k + 1) % 4], b + o[(k + 1) % 4], b + o[k], col, g)

# a flat outline (x, y) from z0 to z1 thick, with its middle bulging by `bul` (wings, fins, blades, plates)
func plate(o: Array, z0: float, z1: float, col: Color, bul: float = 0.0, g: bool = false, edge: Color = Color(0, 0, 0, 0)) -> void:
	var n := o.size(); var ar := 0.0; var mid := Vector2.ZERO
	for i in n:
		var p: Vector2 = o[i]; var q: Vector2 = o[(i + 1) % n]
		ar += p.cross(q); mid += p / n
	var pts := o.duplicate()
	if ar < 0: pts.reverse()
	var idx := Geometry2D.triangulate_polygon(PackedVector2Array(pts))
	var ec := edge if edge.a > 0 else ao(col, 0.8)
	for i in n:
		var p: Vector2 = pts[i]; var q: Vector2 = pts[(i + 1) % n]
		quad(Vector3(p.x, p.y, z0), Vector3(q.x, q.y, z0), Vector3(q.x, q.y, z1), Vector3(p.x, p.y, z1), ec, g)
		if bul > 0.0:
			var c := col if g else jit(col, 0.02)
			tri(Vector3(p.x, p.y, z1), Vector3(q.x, q.y, z1), Vector3(mid.x, mid.y, z1 + bul), c, g)
			tri(Vector3(q.x, q.y, z0), Vector3(p.x, p.y, z0), Vector3(mid.x, mid.y, z0 - bul), c, g)
	if bul <= 0.0:
		for i in range(0, idx.size(), 3):
			var t: Array[Vector2] = [pts[idx[i]], pts[idx[i + 1]], pts[idx[i + 2]]]
			if (t[1] - t[0]).cross(t[2] - t[0]) < 0: t.reverse()
			tri(Vector3(t[0].x, t[0].y, z1), Vector3(t[1].x, t[1].y, z1), Vector3(t[2].x, t[2].y, z1), jit(col, 0.02), g)
			tri(Vector3(t[0].x, t[0].y, z0), Vector3(t[2].x, t[2].y, z0), Vector3(t[1].x, t[1].y, z0), jit(col, 0.02), g)

func mesh() -> ArrayMesh:
	var m := ArrayMesh.new()
	var mb := StandardMaterial3D.new(); mb.vertex_color_use_as_albedo = true; mb.resource_name = "body"; mb.vertex_color_is_srgb = true
	var mg := StandardMaterial3D.new(); mg.vertex_color_use_as_albedo = true; mg.vertex_color_is_srgb = true; mg.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED; mg.resource_name = "glow"
	if nb > 0:
		body.set_material(mb); body.commit(m)
	if ng > 0:
		glow.set_material(mg); glow.commit(m)
	for i in 3:
		if ns[i] > 0:
			var ms := StandardMaterial3D.new(); ms.vertex_color_use_as_albedo = true; ms.vertex_color_is_srgb = true; ms.resource_name = "slot" + str(i + 1)
			(slots[i] as SurfaceTool).set_material(ms); (slots[i] as SurfaceTool).commit(m)
	return m

func faces() -> int:
	return nb + ng + ns[0] + ns[1] + ns[2]

# greys for slot parts: the game multiplies the spot's colour by these
const GREY := [Color(0.78, 0.78, 0.78), Color(0.88, 0.88, 0.88), Color(0.95, 0.95, 0.95), Color(1, 1, 1)]
