# Build the models and save each as a glb in assets/models/, plus sample pictures at the game's camera angle.
# godot --path tools/godot-models -- <out dir for samples> [names]
extends Node

const JOBS := ["oak", "maple", "willow", "magic", "pine", "palm", "acacia", "yew", "silver", "glowb", "elder", "eyew", "doak", "spine", "cactus", "rdead"]

func _ready() -> void:
	var args := OS.get_cmdline_user_args()
	var out := args[0] if args.size() > 0 else "user://samples"
	var only: Array = (args[1] as String).split(",") if args.size() > 1 else JOBS
	var dir := ProjectSettings.globalize_path("res://").path_join("../../assets/models")
	DirAccess.make_dir_recursive_absolute(dir); DirAccess.make_dir_recursive_absolute(out)
	for name in only:
		# it2 (2026-12-20): "stick to the high detail models for now": no low-poly copies (ML.LO = true makes one)
		var m: ML = Callable(Trees, name).call()
		var mesh := m.mesh()
		var node := MeshInstance3D.new(); node.mesh = mesh; node.name = name
		var root := Node3D.new(); root.name = name; root.add_child(node)
		var doc := GLTFDocument.new(); var st := GLTFState.new()
		doc.append_from_scene(root, st)
		doc.write_to_filesystem(st, dir.path_join("tree_" + name + ".glb"))
		await shoot(root, out.path_join("tree_" + name + ".png"))
		print("made ", name, " faces ", m.nb + m.ng,)
	get_tree().quit()

func save(mesh: ArrayMesh, name: String, dir: String) -> void:
	var node := MeshInstance3D.new(); node.mesh = mesh; node.name = name
	var root := Node3D.new(); root.name = name; root.add_child(node)
	var doc := GLTFDocument.new(); var st := GLTFState.new()
	doc.append_from_scene(root, st)
	doc.write_to_filesystem(st, dir.path_join("tree_" + name + ".glb"))
	root.free()

func shoot(model: Node3D, path: String) -> void:
	var vp := SubViewport.new(); vp.size = Vector2i(360, 400); vp.transparent_bg = true; vp.own_world_3d = true
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS; vp.msaa_3d = Viewport.MSAA_8X
	add_child(vp); vp.add_child(model)
	var cam := Camera3D.new(); cam.projection = Camera3D.PROJECTION_ORTHOGONAL; cam.size = 64
	var pit := deg_to_rad(36.0)
	cam.position = Vector3(0, 22, 0) + Vector3(0, sin(pit), cos(pit)) * 200
	vp.add_child(cam); cam.look_at(Vector3(0, 22, 0))
	var sun := DirectionalLight3D.new(); sun.shadow_enabled = true; sun.light_energy = 1.3
	vp.add_child(sun); sun.look_at_from_position(Vector3(-0.5, 0.7, 0.55) * 100, Vector3.ZERO)
	var env := Environment.new(); env.background_mode = Environment.BG_CLEAR_COLOR
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR; env.ambient_light_color = Color(0.75, 0.8, 0.9); env.ambient_light_energy = 0.55
	env.ssao_enabled = true; env.tonemap_mode = Environment.TONE_MAPPER_LINEAR
	var we := WorldEnvironment.new(); we.environment = env; vp.add_child(we)
	for i in 4: await RenderingServer.frame_post_draw
	vp.get_texture().get_image().save_png(path)
	vp.queue_free()
