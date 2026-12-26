# Failure modes worth testing early

Pick the section that can invalidate the next decision.

## Performance and latency

Specify target hardware, build, viewport, resolution scale, frame cap, sync mode, worst path and budget (1000 / target FPS in ms). Distinguish presented intervals, CPU frame times, GPU samples and end-to-end input latency. CPU and GPU work may overlap. Averages alone cannot decide a stutter report.

- Reproduce the same encounter, camera path and inputs. Label cold vs warm cache, loading, capture overhead and thermal state. Match scene events when frame counts or durations differ. Preserve raw captures.
- Compare sample count, duration, median, p95/p99, maximum, number over budget and worst bursts. Locate the bad interval on a timeline. Inspect individual bursts even when aggregate metrics improve. Report outliers separately from throughput.
- For a CSV of consecutive frame durations, use [the optional local calculator](../scripts/frame_budget.py) if Python is available. Use the available Python 3 interpreter, for example `python <skill>/scripts/frame_budget.py capture.csv --fps 60`. The header is `frame_ms` or pass `--column NAME`. Use milliseconds, one frame per row, in capture order. It reports nearest-rank percentiles, strict over-budget counts, 1-based indices and elapsed time from row one. Distinguish the longest run by count or elapsed time from the greatest cumulative excess above budget. At 60 Hz a rounded 16.67 ms barely exceeds 1000/60. Check capture precision before interpreting marginal misses. Compare **separate** captures. A valid report does not certify the target.
- Correlate the spike with CPU threads, GPU, I/O, shader compilation, garbage collection, memory growth and streaming. Change one variable, e.g. lower resolution with identical CPU work, to test a bottleneck. Check the suspected subsystem in a profiler. Re-run on target and check fidelity, input and adjacent scenes. Trace-only data cannot establish a cause.

## Randomness, strategy and economies

- Write the resource equation with caps, overflow, sinks, failure and reset. Map which information the player has when choosing. Define what each strategy sacrifices and where it should win. Consider the value of keeping options open.
- Separate uncertainty before a decision from randomness after commitment. For example, compare drawing a hazard card before choosing a route with drawing it after committing. Observe whether players can adjust a plan or only explain a loss.
- Compare policies that use only available information. Include a novice, a plausible optimizer and a boundary strategy such as waiting forever or repeatedly restarting. Include losses, abandoned runs and time costs in denominators. Look at distributions, time to milestones, starvation, runaway growth, loops and unwinnable tails.
- For a causal comparison, branch from matched reachable states. Vary one decision. Keep *external* draws paired by stable event identity or independent streams where appropriate. Preserve consequences of the changed choice. If one path consumes an extra draw, identical initial seeds alone do not match later rolls. Repeat across seeds, difficulties and skill levels. Record generator version, inputs and the smallest counterexample. A small simulation only speaks for those modeled policies.
- If a strategy seems dominant, distinguish mathematical dominance, a lack of readable feedback, risk aversion and selection bias before changing rewards. Test timing, opportunity cost or new counterplay before a blanket nerf. Avoid manipulative retention and punitive absence mechanics.

## Procedural, puzzle and progression

Build the reachability graph over **states** (room, keys spent, switches, abilities, irreversible choices), including return paths and checkpoint reloads. Test required goals from reachable commits. Existence of one solution from spawn leaves soft locks possible. Include consumable-key traps, optional paths, sequence breaks and alternate valid solutions. Save failing seed, generator version and minimal input path. Use a bounded retry with known-good fallback when generating under time limits. Sampling seeds cannot prove all seeds solvable.

## Multiplayer and simulation

Resolve authority and fairness before a network-dependent feel bet. Specify who can request, validate and commit an action, tick/sequence, ownership, late input policy and conflict order. Isolate presentation prediction from authoritative rewards. After rollback, restore and simulate reversible state again, including damage and inventory. Deduplicate external effects by stable event identity. Confirm irreversible rewards once, reconcile predicted feedback on correction. From 100 HP, re-simulating one confirmed 20 damage hit after restoring 100 must yield 80, a rejected hit must leave 100. Check duplicate audio and reward delivery separately.

Run at least two distinct identities where necessary. Compare ideal connection against latency, asymmetric delay, jitter, loss, duplication, reordering and reconnect relevant to this game. Try simultaneous claims, a stale command after death, host departure and different render rates. Log correlated event IDs, accepted tick and final state per peer. Check convergence, one reward per accepted action and recovery time. A local player plus a bot cannot certify a networked experience. A fixed tick and a seed alone do not guarantee deterministic physics across machines.

## Saves, updates and live changes

- Use disposable copies of representative old saves. Version the format, keep migrations idempotent where possible, validate before replacement and retain a recoverable previous copy. Use platform-supported transactional or atomic replacement semantics where available.
- Test fresh, current, oldest supported, newer unknown, truncated and corrupt data. Inject interrupted writes or insufficient space in isolation. Check cloud conflict, controller settings, checkpoint safety and duplicate rewards. Refuse to overwrite an unreadable or newer save.
- Rehearse updating, loading, saving, then rolling back with **post-update** data. If the previous build cannot read it, plan a compatible fallback, separate slot, restore flow or forward fix before rollout. A previous executable alone is insufficient.
- For live economy or service changes, stage against a test environment, preserve auditability, define stop criteria and verify recovery. Explicit authorization is required for production changes.

## Sensors, audio and online generation

For rhythm, compare audio time with input timestamps and device/output latency. Calibrate offset separately from drift over a long track. Test suspend and resume. For voice, motion or camera, test noisy rooms, false activation, denied permissions and an alternate input. For runtime generation, bound cost, latency and retained data, handle unsafe output and provide deterministic fallback on timeout or disconnect. Verify the actual platform rules before relying on any of these features.
