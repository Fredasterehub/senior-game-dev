extends RefCounted

const WINDOW := 4
var remaining := 0
var casts := 0

# Called once per simulation tick with this tick's input edge and events.
# Returns whether the player is protected for the current tick.
func step(press: bool, paused: bool, died: bool) -> bool:
	if died:
		remaining = 0
		return false
	if paused:
		return false

	if press and remaining == 0:
		remaining = WINDOW
		casts += 1
	if remaining == 0:
		return false

	remaining -= 1
	return true
