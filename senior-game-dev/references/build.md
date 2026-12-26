# Make the change observable

## Establish a baseline

Inspect relevant instructions, changed files, launch path, version and execution risks before running anything. Preserve saves, local work and unrelated failures. Reproduce the smallest failing path on a trusted build or an isolated copy. Record scene, inputs, frequency, build, target, seed and first wrong transition. If intermittent, instrument at the boundary. Rank causes by a cheap observation that could rule each out. A null guard or delay can hide lost ownership.

For nontrivial work capture this contract internally. Show it only when useful.

```text
Player outcome  | starting situation and visible consequence
Obligation      | given state + input or event -> expected response
Boundary        | owner, units, clock, event order, forbidden behavior
Dependencies    | what feeds this rule and what observes it downstream
Preserve        | nearby behavior, authored data, approved tuning, save compatibility
Check           | trigger + observable + counterexample + evidence status
```

Follow actual callers and bindings. Make the smallest coherent change across the necessary layers. A request with several linked requirements stays open until their combined path is checked or explicitly marked unverified. Keep one authority per state. Prefer existing conventions and engine primitives. Separate input intent, simulation and presentation where that creates a useful test seam. Expose tunables at the project's existing edit point. Avoid new dependencies, migrations, generated-file churn and speculative architecture. Identify any temporary substitute and its impact.

Keep secrets and privileged service operations out of distributed clients and assets. Check project boundaries before adding a service dependency.

## Define time before writing a timer

- Choose a clock for the rule. Physics ticks for discrete simulation, audio playback time for rhythm, monotonic elapsed time for real deadlines, authoritative server time for shared results, UI time for menus. Specify how pause, slow motion, stalls, suspend and replay affect it.
- State units on both sides of each API. Acceleration × seconds changes velocity. Velocity × seconds gives displacement. Some movement APIs integrate velocity internally. In Godot 4, `CharacterBody2D.velocity` is pixels per second for `move_and_slide()`. A discrete impulse or input edge is applied once. Do not integrate either again per render.
- Write the interval and priority rules. Does activation count? Is the last tick included? Which event wins if hit, dodge and death coincide? Who consumes buffered input? What cancels it on focus loss, disconnect, restart or scene change?
- At 60 Hz, a late press allowed through 100 ms **inclusive** after last support at tick 20 permits ticks 25 and 26, rejects 27, given tick-sampled timestamps and no pause. If authoring in milliseconds, define the rounding policy. For this rule compare `elapsed_ticks * 1000 <= 100 * hz`. Resolve fractional timestamps explicitly. Changing render rate must not create extra input edges.

## Test what a bad implementation would also appear to pass

1. For a fix, run the failing example before and after when safe. For a feature, define expected results independently of the implementation. Avoid weakening tests. If possible, use a counterexample or a temporary broken variant in a disposable copy to show the check fails for the intended reason.
2. Check entry, **during**, exit, and consequences. Include absence of forbidden intermediate states, immediately adjacent boundaries, repeated input and at least one meaningful interruption. Preserve a neighboring behavior. Vary render rates at fixed simulation frequency when decoupling matters.
3. Trace the chain through actual input, state, visible feedback and persistence as appropriate. A rule test alone leaves scene wiring open. Check exit status, logs, assertion totals and a positive completion marker, especially when the engine can log errors yet exit successfully.
4. Inspect representative frames or clips if visual timing, occlusion or readability is at stake. Include the worst overlap and recovery. A still cannot establish motion. Recheck the exported build when platform integration matters.
5. Review the final diff for accidental changes, test-only wiring, stale assets and omitted requirements. Report concrete evidence and remaining gaps. Use a short table for many obligations.

**Worked counterexample.** A dash ends at x=8 with one stamina charge spent. A solid gate stands at x=9. A faulty step goes 7 → 11 → 8, trips a switch behind the gate and corrects itself. Destination and final stamina both pass. Trace contacts and trigger events through each swept segment, assert zero forbidden overlaps or switch events, one charge and control restored on the specified tick. Test a valid path through an open gate too. Sampling only endpoints can still miss a crossing inside a step.

## Build a bounded check

Use the project's existing test entry point where possible. Start in a disposable state. Reproduce a controlled sequence with a known clock and seed if relevant. Step the actual rule, assert events in order and emit a completion marker only after the last check. Stop on a real failure or external timeout. A missing marker or zero executed cases is inconclusive even on a green process exit.

Run the input path separately when injecting actions bypasses bindings. With manual stepping, disable the live update loop for that test so it cannot double-step. Keep test controls out of public builds. For turn-based games trace decisions, queued effects and undo instead of inventing a frame count.

If successive fixes fail the same way, stop changing constants. Trace the first divergence across input, state, feedback and persistence. Check duplicate listeners after reload, callbacks on freed actors, overrides, clock mix-ups and differences between editor and packaged assets. Keep the smallest sequence that exposed the fault as a regression test.
