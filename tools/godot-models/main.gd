# Build the models and save each as a glb in assets/models/, plus sample pictures at the game's camera angle.
# godot --path tools/godot-models -- <out dir for samples> [names]
extends Node

const PROPS := ["rock", "flower", "shroom", "fern", "grass", "tuft", "bush", "reed", "stump", "log", "mound", "bones", "pil", "tomb", "srock", "crys", "obl", "ice", "slab", "shell"]
const SCEN := ["tower", "barrel", "crate", "crates", "sack", "bench", "lamp", "bush", "stump", "sign", "sign3", "anvil", "amph", "cyp", "tent", "block", "logs", "rock", "heap", "ore", "csack", "trough", "brazier", "jars", "planter", "qbarrel", "wbask"]
const CITY := ["palH", "tower", "tent", "dummy", "flag", "rack", "well", "gpost"]
const ANIMALS := ["rabbit", "fox", "deer", "boar", "wolf", "bear", "lion", "rhino", "horseb", "horsec", "horsew", "horseg"]
const JOBS := ["oak", "maple", "willow", "magic", "pine", "palm", "acacia", "yew", "silver", "glowb", "elder", "eyew", "doak", "spine", "cactus", "rdead"]

func _ready() -> void:
	var args := OS.get_cmdline_user_args()
	var out := args[0] if args.size() > 0 else "user://samples"
	var only: Array = (args[1] as String).split(",") if args.size() > 1 else JOBS
	var dir := ProjectSettings.globalize_path("res://").path_join("../../assets/models")
	DirAccess.make_dir_recursive_absolute(dir); DirAccess.make_dir_recursive_absolute(out)
	if only == ["props"]: only = PROPS
	if only == ["scen"]: only = SCEN
	if only[0] == "refine":
		# refine the game's own models: godot ... -- <out> refine <table> <keys|all>
		var table: String = args[2]
		var keys: Array = []
		if args[3] == "all":
			for f in DirAccess.get_files_at("res://src"):
				if f.begins_with(table + "_") and f.ends_with(".json"): keys.append(f.substr(table.length() + 1, f.length() - table.length() - 6))
		else: keys = (args[3] as String).split(",")
		for k in keys:
			var F: Array = Refine.load_faces("res://src/" + table + "_" + k + ".json")
			var m: ML = await Refine.build(self, F, hash(k) % 1000)
			var file: String = "scen_" + k
			var mesh := m.mesh()
			var node := MeshInstance3D.new(); node.mesh = mesh
			var root := Node3D.new(); root.name = k; root.add_child(node)
			var doc := GLTFDocument.new(); var st := GLTFState.new()
			doc.append_from_scene(root, st); doc.write_to_filesystem(st, dir.path_join(file + ".glb"))
			var big: bool = ["bh", "keep", "forge", "fount", "elfh", "hall", "hall2", "hallf", "mstall", "stall", "stallG", "stallX", "eob", "tps", "obelisk"].has(k)
			await shoot(root, out.path_join(file + ".png"), 260.0 if big else 90.0, 50.0 if big else 26.0)
			print("refined ", k, " faces ", F.size(), " -> ", m.faces())
		get_tree().quit()
		return
	if only[0] == "mon":
		# the monsters, one glb each with a node per part: godot ... -- <out> mon <keys>
		for k in (args[2] as String).split(","):
			ML.KEY = Towers.keyed(k)
			var D: Dictionary = Callable(Animals if ANIMALS.has(k) else Towers if ["sp", "df", "sv", "ht", "hd"].has(k.left(2)) and (ML.KEY or k[2] == "b") or k == "w" else Monsters, k).call()
			var rt := Node3D.new(); rt.name = k; var tot := 0; var note := ""
			for part in D:
				var pm: ML = D[part]; var ni := MeshInstance3D.new(); ni.mesh = pm.mesh(); ni.name = part; rt.add_child(ni)
				tot += pm.faces(); note += " " + str(part) + " " + str(pm.faces())
			var gd := GLTFDocument.new(); var gs := GLTFState.new()
			gd.append_from_scene(rt, gs); gd.write_to_filesystem(gs, dir.path_join("mon_" + k + ".glb")); rt.free()
			print("made ", k, " faces ", tot, ":", note)
		get_tree().quit()
		return
	if only[0] in ["flr", "arn", "gnd", "fx"]: # the dungeons: floor pieces, or walls and props
		for k in ((args[2] as String).split(",") if args.size() > 2 else (Effects.LIST if only[0] == "fx" else Ground.LIST if only[0] == "gnd" else Arenas.FLOORS if only[0] == "flr" else Arenas.PIECES)):
			var am: ML = Callable(Effects if only[0] == "fx" else Ground if only[0] == "gnd" else Arenas, k).call(); var an := MeshInstance3D.new(); an.mesh = am.mesh(); an.name = k
			var ar := Node3D.new(); ar.name = k; ar.add_child(an); var ad := GLTFDocument.new(); var at := GLTFState.new()
			ad.append_from_scene(ar, at); ad.write_to_filesystem(at, dir.path_join(only[0] + "_" + k + ".glb")); ar.free()
			print("made ", k, " faces ", am.faces())
		get_tree().quit()
		return
	if only[0] == "stb": # the stable (stable.gd): godot ... -- <out> stb [names]
		for k in ((args[2] as String).split(",") if args.size() > 2 else StableModels.ALL):
			var sm: ML = Callable(StableModels, k).call(); var sn := MeshInstance3D.new(); sn.mesh = sm.mesh(); sn.name = k
			var sr := Node3D.new(); sr.name = k; sr.add_child(sn); var sd := GLTFDocument.new(); var ss := GLTFState.new()
			sd.append_from_scene(sr, ss); sd.write_to_filesystem(ss, dir.path_join("stb_" + k + ".glb"))
			sr.rotation = Vector3(0, 0.45, 0)
			await shoot(sr, out.path_join("stb_" + k + ".png"), 150.0 if k == "stable" else 40.0, 24.0 if k == "stable" else 6.0)
			print("made ", k, " faces ", sm.faces())
		get_tree().quit()
		return
	if only[0] == "tool": # skilling tools (tool_models.gd): godot ... -- <out> tool [names]; samples show the metal in its usual colour
		const MET := ["#b87333", "#8a8a90", "#c8c8d0", "#6a7ae0", "#45d0e8"]
		for k in ((args[2] as String).split(",") if args.size() > 2 else ToolModels.ALL):
			var tm: ML = Callable(ToolModels, k).call(); var tmesh := tm.mesh(); var tn := MeshInstance3D.new(); tn.mesh = tmesh; tn.name = k
			var tr := Node3D.new(); tr.name = k; tr.add_child(tn); var td := GLTFDocument.new(); var ts := GLTFState.new()
			td.append_from_scene(tr, ts); td.write_to_filesystem(ts, dir.path_join("tool_" + k + ".glb"))
			var ti := int(k.right(1))
			var sc: Array = [MET[ti] if ti < 5 else "#ffffff", "#ffffff"] if k.begins_with("axe") or k.begins_with("pick") else ([["#e04040", "#7ad8e8", "#c8a8ff", "#ffcf40"][ti], "#ffffff"] if k.begins_with("rod") else ["#c8a860" if k == "broom" else "#a8acb4", "#7a5230"])
			for i in tmesh.get_surface_count():
				var mt := tmesh.surface_get_material(i) as StandardMaterial3D
				if mt and mt.resource_name.begins_with("slot"): mt.albedo_color = Color(sc[int(mt.resource_name.substr(4)) - 1])
			tr.rotation = Vector3(0, -1.25 if k.begins_with("pick") else 0.35, 0)
			var big: bool = k.begins_with("rod") or ["scythe", "pitchfork", "broom", "hoe", "rake", "shovel"].has(k)
			await shoot(tr, out.path_join("tool_" + k + ".png"), 50.0 if big else 28.0, (12.0 if k != "broom" else -12.0) if big else 7.0)
			print("made ", k, " faces ", tm.faces())
		get_tree().quit()
		return
	if only[0] in ["city", "furn", "kit"]: # all of a list, or just the ones named after it
		var fu: bool = only[0] == "furn"
		for k in ((args[2] as String).split(",") if args.size() > 2 else (Furniture.ALL + Smelters.ALL if fu else (BuildingKit.ALL if only[0] == "kit" else CITY))):
			var cm: ML = Callable((BuildingKit if only[0] == "kit" else CityPieces) if not fu else (Smelters if (k as String).begins_with("smf") else Furniture), k).call(); var cn := MeshInstance3D.new(); cn.mesh = cm.mesh(); cn.name = k
			var cr := Node3D.new(); cr.name = k; cr.add_child(cn); var cd := GLTFDocument.new(); var ct := GLTFState.new()
			cd.append_from_scene(cr, ct); cd.write_to_filesystem(ct, dir.path_join(only[0] + "_" + k + ".glb")); cr.free()
			print("made ", k, " faces ", cm.faces())
		get_tree().quit()
		return
	for name in only:
		# it2 (2026-12-20): "stick to the high detail models for now": no low-poly copies (ML.LO = true makes one)
		var prop: bool = PROPS.has(name) or SCEN.has(name)
		var m: ML = Callable(Scenery if SCEN.has(name) else (Props if prop else Trees), name).call()
		var mesh := m.mesh()
		var file: String = ("scen_" if SCEN.has(name) else ("prop_" if prop else "tree_")) + name
		var node := MeshInstance3D.new(); node.mesh = mesh; node.name = name
		var root := Node3D.new(); root.name = name; root.add_child(node)
		var doc := GLTFDocument.new(); var st := GLTFState.new()
		doc.append_from_scene(root, st)
		doc.write_to_filesystem(st, dir.path_join(file + ".glb"))
		# the sample picture shows the slots in their usual colours
		for i in mesh.get_surface_count():
			var mt := mesh.surface_get_material(i) as StandardMaterial3D
			if mt and mt.resource_name.begins_with("slot") and DEF.has(name):
				mt.albedo_color = Color(DEF[name][int(mt.resource_name.substr(4)) - 1])
		var tall: bool = ["mound", "pil", "obl", "tomb", "crys"].has(name) or SCEN.has(name)
		await shoot(root, out.path_join(file + ".png"), (90.0 if SCEN.has(name) else (44.0 if tall else 26.0)) if prop else 64.0, (26.0 if SCEN.has(name) else (15.0 if tall else 7.0)) if prop else 22.0)
		print("made ", name, " faces ", m.faces())
	get_tree().quit()

# the slots' usual colours (as in the game when a spot gives none)
const DEF := {"rock": ["#8a8a8a", "#767676"], "flower": ["#e84848"], "shroom": ["#c83030", "#ffffff"], "fern": ["#2e7a2a"], "grass": ["#4e8a32", "#5ea040", "#3e7a2a"],
	"tuft": ["#6aa83e", "#7cbc4a", "#5a9636"], "bush": ["#c02040"], "log": ["#6e4c2c"]}

func save(mesh: ArrayMesh, name: String, dir: String) -> void:
	var node := MeshInstance3D.new(); node.mesh = mesh; node.name = name
	var root := Node3D.new(); root.name = name; root.add_child(node)
	var doc := GLTFDocument.new(); var st := GLTFState.new()
	doc.append_from_scene(root, st)
	doc.write_to_filesystem(st, dir.path_join("tree_" + name + ".glb"))
	root.free()

func shoot(model: Node3D, path: String, size: float = 64.0, cy: float = 22.0) -> void:
	var vp := SubViewport.new(); vp.size = Vector2i(360, 400); vp.transparent_bg = true; vp.own_world_3d = true
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS; vp.msaa_3d = Viewport.MSAA_8X
	add_child(vp); vp.add_child(model)
	var cam := Camera3D.new(); cam.projection = Camera3D.PROJECTION_ORTHOGONAL; cam.size = size
	var pit := deg_to_rad(36.0)
	cam.position = Vector3(0, cy, 0) + Vector3(0, sin(pit), cos(pit)) * 200
	vp.add_child(cam); cam.look_at(Vector3(0, cy, 0))
	var sun := DirectionalLight3D.new(); sun.shadow_enabled = true; sun.light_energy = 1.3
	vp.add_child(sun); sun.look_at_from_position(Vector3(-0.5, 0.7, 0.55) * 100, Vector3.ZERO)
	var env := Environment.new(); env.background_mode = Environment.BG_CLEAR_COLOR
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR; env.ambient_light_color = Color(0.75, 0.8, 0.9); env.ambient_light_energy = 0.55
	env.ssao_enabled = true; env.tonemap_mode = Environment.TONE_MAPPER_LINEAR
	var we := WorldEnvironment.new(); we.environment = env; vp.add_child(we)
	for i in 4: await RenderingServer.frame_post_draw
	vp.get_texture().get_image().save_png(path)
	vp.queue_free()
