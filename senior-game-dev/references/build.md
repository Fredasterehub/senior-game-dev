# Building with AI agents

Contents: what the evidence says, change loop, architecture, tests, bugs, performance, combining models.

## What the evidence says about agents making games

Measured on AI agents, 2026. Exact scores age quickly; the *pattern* is what to use.

| Finding | Consequence |
|---|---|
| In 72 Godot gameplay-logic tasks, the best setup solved about 53 %, dropping from 62 % on single mechanics to 43 % at whole-project scope [1] | Small steps. One mechanic at a time. |
| 74 % of failed scenarios there ran fine but broke a required behaviour; checking only the final state let many bad solutions pass [1] | Running is not working. Check behaviour *over time*. |
| Timing, spatial and "stick to the decision made" rules were hardest (53-59 %); basic engine use was easiest (89 %) [1] | Distrust your timing, positions and state transitions most. |
| Best agent scored 77/100 at following a design document, although nearly all its games (98.7 %) were in a state that could be run and checked. Larger documents averaged 51 against 71 for smaller ones, though larger also meant more scope [2] | Build from a short brief, not the whole design document. |
| Rules passing on their own: 72 %. With everything they depend on also required: 23 % (one model) [2] | Test the chain, not just the piece. |
| Feedback tied to each requirement beat self-review, 74 against 67 [2] | Review line by line against the request. |
| Screenshot or video feedback helped most models, up to 41 -> 52 % [3] | Look at the game moving when you can. |
| Agents were better at first playable versions than at finding defects, verifying at runtime and keeping features intact [4] | After each change, recheck what already worked. |

[1] GameLogicBench, arXiv 2609.21562. [2] A2Z GameSpec-Bench, arXiv 2609.39564. [3] GameDevBench, arXiv 2602.11103. [4] GameXpert-Bench, arXiv 2608.21833.

## Change loop

**Before**
- Read the code you'll touch and what calls it. Match its conventions.
- Check the engine version and look up any API you're not certain of.
- For anything beyond a tweak, write a brief of at most a page:

```
Player result:   what they can do or perceive now
Rules:           numbered, with numbers and units
Depends on:      systems and state it reads or changes
Edge cases:      pause, death, scene change, two inputs at once, save/load
Must not change: validated feel values, existing behaviour
Done when:       observable checks, one per rule
```

**During**
- One mechanic or fix per change. Keep the game runnable at every step.
- No unrequested features, refactors or dependencies. Mention them instead.
- Put tunable numbers where the user can change them without code.
- No silent placeholder. If something is faked, name it `TODO` and say so.

**After**
- Launch it. Read *all* errors and warnings.
- Go through the brief rule by rule: evidence for each, or "not verified".
- Watch behaviour over time: log state per tick, or capture frames at key moments.
- Provoke it: spam the input, pause mid-action, die mid-action, reload, low frame rate.
- Recheck neighbouring features.
- Commit with a message that says what changed for the player.
- Report: what changed, what you verified and how, what you couldn't, what to play.

## Architecture

Fit the structure to this game's next few months, not to an imagined studio.

- **Prototype:** direct and disposable. **Production:** the principles below, introduced where change hurts.
- Separate **rules** (what happens), **presentation** (what it looks like) and **input** (what was asked). Rules that run without graphics can be tested in seconds.
- Each piece of state has one owner. Most "random" bugs are two writers.
- Make states and transitions explicit once an actor has more than about three modes.
- Content as data (weapons, enemies, levels), logic as code.
- Game rules at a fixed time step; visuals interpolated. Multiply by delta time once, not zero times or twice.
- One seeded random generator for gameplay, separate from cosmetic randomness.
- Save data: version number from the first save, only what can't be rebuilt, write to a temporary file then swap, keep a backup.
- Use what the engine provides before building your own. Add a plugin only if it is maintained, licensed and replaceable.
- Text destined for players goes through a table from the start if translation is likely.

## Tests

Automate what is objective; leave fun to people.

| Worth automating | Not worth it early |
|---|---|
| Damage, economy, progression, loot rules | Exact pixel layouts |
| State transitions, save then load gives the same state | Code still changing daily |
| Level solvability, unreachable areas, missing references | Trivial accessors |
| A bot that plays or presses random inputs without crashing | Anything whose test costs more than the bug |
| Startup, main scene, one full loop (smoke test) | |

A new test must be able to fail: break the rule once and see it go red. Never weaken a test to make it pass without telling the user.

## Bugs

1. **Reproduce.** Exact steps, version, frequency. If you can't, add logging and say so.
2. **Observe** real values at the moment it goes wrong.
3. **List causes** and look for evidence that would *rule out* each one.
4. **Fix the cause**, not the symptom. A delay, a null check or a retry that hides it is a symptom fix; label it if you need it.
5. **Prove** it with the original steps, then add a test if it can come back.

Label statements as seen, deduced or guessed. Common suspects: order of initialisation, freed objects still referenced, frame-rate dependence, events connected twice, physics layers, state left over after a restart, editor and exported build behaving differently.

## Performance

- Write a target: frame rate, resolution, worst-case scene, weakest machine. 60 fps means 16.7 ms per frame for everything; 30 fps means 33.3 ms.
- Measure an exported build on the weakest target, in the worst scene. The editor misleads.
- Find out whether CPU, GPU or memory is the limit before changing anything. Look at spikes, not just the average: stutter is felt more than a steady lower rate.
- Fix the largest cost, measure again, keep the numbers.
- Usual culprits: allocations every frame, too many draw calls, overdraw and transparency, oversized textures, physics on everything, pathfinding for everyone at once, shader compilation at first use.

## Combining models and agents

- Give each agent `GAME.md`, the brief, and the files concerned. Not the whole conversation.
- **Builder and reviewer should differ**, ideally from different model families. The reviewer receives the brief and the running result, and hunts for broken rules, regressions and false claims of completion. It doesn't redesign.
- One writer per file or scene at a time. Scene and prefab files merge badly.
- Visual taste belongs to the user, with a vision-capable model proposing.
- Parallelise independent work (separate levels, tools, tests), never the core loop.
- An engine-connected tool server (MCP) can change project files or run code. Commit first, keep it local, connect only servers you trust.
