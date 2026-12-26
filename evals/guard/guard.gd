extends RefCounted

const WINDOW := 4
var remaining := 0
var casts := 0

# Called once per simulation tick with this tick's input edge and events.
# Returns whether the player is protected for the current tick.
func step(press: bool, paused: bool, died: bool) -> bool:
	if paused:
		return remaining > 0
	if died:
		remaining = 0
	if press:
		remaining = WINDOW
		casts += 1
	remaining = maxi(0, remaining - 1)
	return remaining > 0
