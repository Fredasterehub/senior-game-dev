extends SceneTree
func _initialize():
	var guard = preload("res://guard.gd").new()
	var first = guard.step(true, false, false)
	var last
	for i in 5:
		last = guard.step(false, false, false)
	var ok = first and not last and guard.casts == 1
	print("SMOKE ", "PASS" if ok else "FAIL")
	quit(0 if ok else 1)
