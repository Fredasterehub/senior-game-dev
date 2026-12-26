# Working with a few collaborators

Start with the next playable result. Split work only where people can make progress independently. For a solo fix, skip coordination.

## Before handing off

Find who decides the affected question, who is already changing the relevant artifacts, and who can assemble and test the result. Use the team's actual roles, availability, tools and agreement. One person can do all three. A request for a plan or a prompt grants no permission to contact people, start agents or assign their time.

When requests disagree, cite the decisions and describe the player-facing conflict. Check whether a decision owner has explicitly superseded an earlier choice. Neither a newer timestamp nor a confident teammate settles it. Hold only the disputed change. Keep reversible work going. Ask the appropriate person one concrete question with a recommendation and its cost. A memory of someone's taste is a lead to check against the source, never authority to overrule them.

- Pair each outcome with a willing owner and a way to accept it in the game. For occasional contributors, choose something useful in one sitting that leaves the main route playable if their availability changes. Start with a known build, shortest setup, sample input and expected result. A tester or writer may only need a build and a return address.
- Record who has taken a task, the affected files, starting revision and next check-in on the existing board or with the integrator. When a check-in lapses, confirm status before reassignment. Do not assume silence releases a file.
- Agree on the interface before splitting. Give an event, data example or sample asset with units, order, failure behavior and a way to preview it. Keep one writer at a time for shared scenes, prefabs, binary source, import metadata, settings and the shared handoff. Include hidden dependencies. Isolate concurrent edits in separate workspaces when available. Check for shared import caches, save paths and external services even then. If two changes need the same file, serialize them or use separate source assets and one integrator.
- For contributed assets agree on source files, export settings, naming, scale, pivot, duration or loop, usage rights and credit as relevant. Try **one** in the real scene before ordering a batch. Preserve editable originals and distinguish placeholders from cleared material.

For a commercial collaboration, identify any missing written agreement on ownership, use, credit, payment and what happens if someone leaves before relying on the contribution. Keep sensitive terms in the appropriate private record.

## Make a self-contained brief

When the creator opens the helpers, give one short copyable prompt per useful person or machine. Tell them which build or files must travel with it. Use only capabilities confirmed there. If you can dispatch and are asked to do so, check actual delivery and handle blockers. Otherwise call it a draft. Never assume shared disks, prior chat, an editor or a particular orchestration tool.

```text
[Role] on [revision/build, accessible location]. Aim for [player outcome].
Own [scope/output]. Preserve [decisions and other work]. Coordinate via [interface/example].
Try [action, expected result and counterexample]. Return [artifact, evidence and gaps] to [integrator].
If blocked by [dependency], [fallback or precise decision needed].
```

**Example.** A warning must let players dodge a cave-in without sound. The level designer is already editing the cave. The integrator owns the scene hookup. Send only the briefs that help.

> Animator — Use the attached cave clip and tile sample from build 31. Return one transparent dust loop with editable source and credit. Fit one tile, anchor at its top center and make the first frame visible on dark stone. Leave the scene alone. Send a muted preview to the integrator.

> Tester — Use build 31 and its test profile. Enter the cave from the west with sound off. Tell the integrator what you expected before the first collapse, where you moved and what happened. Include the input device. Stop if the build asks for a real account.

The tester's baseline on 31 cannot demonstrate the effect of a new cue. Have the integrator check the delivered loop in the next build, including the safe tile, interrupted warning and restart. Use a fresh player for first recognition. Keep that separate from a test of the collision rule.

## Receive, integrate and close

On each return compare the starting revision with current work and identify incompatible changes. A missing artifact, missed check-in or conflicting edit calls for reconciliation. Avoid overwriting or silently reallocating work. Let contributors return small deltas. The designated integrator merges them into the team's existing record after checking the combined path. Distinguish proposed, claimed, delivered, integrated and verified where it matters. If a review is warranted, give an independent reviewer the request, change and raw evidence so they can find a counterexample. A solo review should be reported as such.
