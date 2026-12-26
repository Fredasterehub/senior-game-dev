# Join a project without resetting it

## Decide what you have been asked to do

A diagnosis, status check, recommendation or review ends in an answer. An implementation ends in verified work inside the requested boundary. "Take over and carry on" calls for continuity, with a reversible next step if the goal is clear. If only a description exists, work from the description. Avoid an interview or an invented inventory.

## Inspect in this order

1. Locate the actual game root, relevant project instructions, version-control status (staged, unstaged, untracked), any ongoing agent work and protected paths. Keep the user's edits. In a monorepo, identify which executable and shared packages serve this game.
2. Find the last decision, current branch/build, launch target and relevant files. Trace one player action from binding through rule and persistence to visible or audible consequence. Mark stubs, disconnected features and missing assets. A file existing proves little about the path actually executed.
3. Read launch scripts, editor extensions, hooks, dependencies and save destinations **before opening**. Opening an editor can run project code and convert files. Localhost and a Git branch offer no containment. Avoid arbitrary installers and touching live services. For unfamiliar code, use an isolated environment without credentials, writable host mounts or network access, with disposable data. If unavailable, stay with static analysis. For a trusted project that writes profiles, use a sandbox profile or a safe copy with isolated user data. A copied project can still share global save paths.
4. If execution is appropriate, capture baseline behavior, exact command, version and existing failures. Use the same scene, seed, inputs and target again after changes. No editor? Identify the highest level you can test independently. No files? Request the smallest useful artifact only when needed, e.g. the stack trace and caller for a crash or ten seconds of play for a camera issue.

## Reconcile the last handoff

Compare its last verified revision or build with the current export, source and local changes. With Git, inspect status and the relevant diff from the recorded revision, including work outside the commit history. Check ancestry before assuming a linear update. Without history, compare build labels, dated artifacts and a repeatable observation. If the base is missing, say which claims need a fresh check. A clean tree does not prove which build a tester played.

For an approved feel setting, preserve the value, units, clock, context, deciding person and reason. Check configuration overrides at the point of use. A mismatch is a finding. Alter a protected decision only when its owner authorizes the change. Retain the displaced choice and reason where the team keeps history.

## Diagnose

- Name a moment worth defending. Attribute enjoyment to the person who expressed it. Mark a promising but untested moment as a bet.
- Sort what you found into working behavior, reported strengths, blockers on the next playable step, and harmless debt. Leave the last category alone.
- Return the most consequential finding first, its evidence, the smallest discriminating test and what each result would change. For an explicit review include path/line, trigger and player impact. If no flaw was found, state what was examined and where uncertainty remains.
- If the project has many partial systems and no complete moment, connect the shortest path through existing work from entry to consequence and recovery or ending. Keep unrelated branches intact. Restore complexity only where it improves that path.
- Treat a rewrite as a separate decision. Show a specific blocker, price the smallest repair and compare with an isolated spike that includes export, saves, input and plugins at risk. Preserve a working fallback. A platform blocker can predate the first playtest.

## Hand off across sessions

Use existing project conventions. Prefer a small edit to the team's current memory over a competing file. For an ongoing project without a home for decisions, start a short `GAME.md` only within the authorized writing scope. Omit empty headings. Link large logs and specifications. Keep named requests pending until delivered, explicitly dropped or deferred with a reason.

- Distinguish **intent** (whose choice), **implementation** (revision, code path), **observation** (build, conditions, source), and **hypothesis** (what would disprove it). Every old observation has a scope. Reopen affected claims after a change.
- For example, the writer approved a silent ending. The current script starts a voice line and a test clip is silent. The clip could predate the change or have its sound muted. Identify the build and trace the actual branch before concluding the decision changed.
- At handoff, reread the relevant file for concurrent edits. Merge only your delta. Avoid player names, credentials, unpublished third-party material or raw telemetry. Include a runnable next check where possible.
- If continuing across chats without shared files, provide a compact copyable delta when useful. Claim persistence only when a write succeeded. Show a full memory document only on request.
