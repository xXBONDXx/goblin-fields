# Refine one of the game's own models (written by tools/export-faces.mjs into src/<table>_<key>.json) in Godot:
# big faces are cut finer, each piece gets a little grain (wood, stone), and ambient occlusion is baked in by casting
# rays with Godot's physics (corners, undersides and gaps go darker; open tops stay light). Glowing faces stay as they are.
class_name Refine
extends RefCounted

static func load_faces(path: String) -> Array:
	return JSON.parse_string(FileAccess.get_file_as_string(path))

static func split(tris: Array, max_edge: float, depth: int) -> Array:
	var out: Array = []
	for t in tris:
		var a: Vector3 = t[0]; var b: Vector3 = t[1]; var c: Vector3 = t[2]
		var L := maxf((a - b).length(), maxf((b - c).length(), (c - a).length()))
		if L <= max_edge or depth <= 0:
			out.append(t); continue
		var ab := (a + b) * 0.5; var bc := (b + c) * 0.5; var ca := (c + a) * 0.5
		out.append_array(split([[a, ab, ca, t[3], t[4]], [ab, b, bc, t[3], t[4]], [ca, bc, c, t[3], t[4]], [ab, bc, ca, t[3], t[4]]], max_edge, depth - 1))
	return out

# a colour as the game writes it: #rrggbb or rgb(r,g,b)
static func css(c: Variant) -> Color:
	if not (c is String): return Color(0.5, 0.5, 0.5)
	var s: String = c
	if s.begins_with("rgb"):
		var n := s.substr(s.find("(") + 1).trim_suffix(")").split(",")
		return Color(float(n[0]) / 255.0, float(n[1]) / 255.0, float(n[2]) / 255.0)
	return Color(s)

# the faces as triangles [a, b, c, colour, glows]
static func tris_of(F: Array) -> Array:
	var T: Array = []
	for f in F:
		var P: Array = []
		for q in f["p"]: P.append(Vector3(q[0], q[1], q[2]))
		var col := css(f["c"])
		for i in range(1, P.size() - 1): T.append([P[0], P[i], P[i + 1], col, int(f["e"]) == 1])
	return T

static func build(node: Node, F: Array, seed_: int, budget: int = 3000) -> ML:
	var m := ML.new(seed_)
	var T := tris_of(F)
	budget = mini(budget, maxi(600, F.size() * 8))
	# the size of the model, for how far the occlusion rays reach and how fine to cut
	var lo := Vector3(1e9, 1e9, 1e9); var hi := -lo
	for t in T:
		for k in 3: lo = lo.min(t[k]); hi = hi.max(t[k])
	var size := (hi - lo).length()
	var edge := maxf(3.0, size / 14.0)
	var S := split(T, edge, 3)
	while S.size() > budget and edge < size:
		edge *= 1.4; S = split(T, edge, 3)
	# physics: one static body holding every face, in a world of its own
	var vp := SubViewport.new(); vp.own_world_3d = true; node.add_child(vp)
	var body := StaticBody3D.new(); var cs := CollisionShape3D.new(); var sh := ConcavePolygonShape3D.new()
	var V := PackedVector3Array()
	for t in T: V.append(t[0]); V.append(t[1]); V.append(t[2])
	sh.set_faces(V); sh.backface_collision = true; cs.shape = sh; body.add_child(cs); vp.add_child(body)
	await node.get_tree().physics_frame
	await node.get_tree().physics_frame
	var space := vp.find_world_3d().direct_space_state
	var reach := clampf(size * 0.22, 4.0, 18.0)
	var N := 12
	for t in S:
		var a: Vector3 = t[0]; var b: Vector3 = t[1]; var c: Vector3 = t[2]
		var col: Color = t[3]
		if t[4]:
			m.tri(a, b, c, col, true); continue
		var n := (b - a).cross(c - a)
		if n.length() < 1e-6: continue
		n = n.normalized()
		var mid := (a + b + c) / 3.0
		var u := n.cross(Vector3.UP if absf(n.y) < 0.9 else Vector3.RIGHT).normalized(); var v := n.cross(u)
		var hits := 0.0
		for i in N:
			# a cosine-weighted spread of directions over the face's side
			var r1 := (i + 0.5) / N; var phi := i * 2.39996 + seed_
			var sr := sqrt(r1)
			var d := (u * cos(phi) * sr + v * sin(phi) * sr + n * sqrt(1.0 - r1)).normalized()
			var q := PhysicsRayQueryParameters3D.create(mid + n * 0.06, mid + d * reach)
			var hit := space.intersect_ray(q)
			if not hit.is_empty():
				hits += 1.0 - clampf(((hit["position"] as Vector3) - mid).length() / reach, 0, 1) * 0.6
		var ao := 1.0 - hits / N
		var g := m.noise.get_noise_3d(mid.x * 2.2, mid.y * 2.2, mid.z * 2.2) * 0.07 + m.rng.randf_range(-0.02, 0.02)
		var k := (0.6 + 0.42 * ao) * (1.0 + g)
		m.tri(a, b, c, Color(clampf(col.r * k, 0, 1), clampf(col.g * k, 0, 1), clampf(col.b * k, 0, 1)))
	vp.queue_free()
	return m
