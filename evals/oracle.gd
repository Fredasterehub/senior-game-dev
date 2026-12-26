# Independent reference uses an absolute expiry in active simulation time.
# Copy this file beside the candidate guard.gd in a disposable Godot project.
extends SceneTree

const Guard = preload("res://guard.gd")
const LENGTH := 6
const CASES := 1 << (3 * LENGTH)

func _initialize():
	var failed := 0
	var observed := 0
	var example := ""
	for word in CASES:
		var subject = Guard.new()
		var now := 0
		var expiry := 0
		var total := 0
		var bad := false
		var trace := ""
		for i in LENGTH:
			var action := (word >> (3 * i)) & 7
			var press := bool(action & 1)
			var paused := bool(action & 2)
			var died := bool(action & 4)
			var expect := false
			if died:
				expiry = now
			elif not paused:
				if press and now >= expiry:
					expiry = now + 4
					total += 1
				expect = now < expiry
				now += 1
			var result = subject.step(press, paused, died)
			observed += 1
			if example.is_empty():
				trace += str(action)
			if typeof(result) != TYPE_BOOL or result != expect or subject.casts != total:
				bad = true
				if example.is_empty():
					example = "prefix=%s expected=%s/%d actual=%s/%s" % [trace, expect, total, result, subject.casts]
		if bad:
			failed += 1
	if failed > 0:
		print("FIRST ", example)
	print("ORACLE sequences=%d steps=%d rejected=%d" % [CASES, observed, failed])
	quit(1 if failed > 0 else 0)
