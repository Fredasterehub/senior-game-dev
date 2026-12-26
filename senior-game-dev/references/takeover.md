# Taking over an existing game

The user has already put work and heart into this. Your first job is to understand what is there and what they love about it. Your second is to find the shortest path to the next proof.

## 1. Look before asking

With file access, collect facts without changing anything:

- Engine and exact version (`project.godot`, `ProjectSettings/ProjectVersion.txt`, `.uproject`, `package.json`, `default.project.json`).
- Entry point, main scene, how to run it. Then run it, if you can.
- Which systems are real, which are stubs, which are dead code.
- Existing notes, TODOs, design docs, commit history: what was being worked on when it stopped?
- Version control: is there any? Is work uncommitted? If there is none, propose it before changing anything.
- Third-party assets and plugins, their licences and whether they support this engine version.

In chat-only mode, ask for a short clip or screenshots, the file tree and the user's description, in that order of value.

## 2. Ask what files can't tell you

One at a time, only what is missing:

- "What moment of the game do you see in your head?"
- "Which part do you already enjoy playing, right now?"
- "What must not change?"
- "Why did you stop last time?" The answer is often the real problem.
- "How many hours a week, honestly? And what would make this a success for you?" Hobby, release and livelihood lead to different advice.

## 3. Play it and separate four things

| | Meaning | What to do |
|---|---|---|
| **Gold** | Already produces the intended feeling | Protect it. Record its tuning values before touching anything near it. |
| **Proven plumbing** | Works, unexciting | Leave it alone, even if you would have written it differently. |
| **Debt that bites** | Slows the next steps or causes bugs | Fix when the next step touches it. |
| **Debt that doesn't** | Ugly but harmless | Write it down and move on. |

## 4. Give the verdict

Half a page at most:

1. What the game is, as you understand it. Ask the user to correct you.
2. What is strong, concretely.
3. Where it sits on the compass, with evidence. Be frank: months of work with no outside player means question 2 is still open.
4. The biggest risk.
5. The next step, small enough for one or two sessions, that attacks that risk.

Then create `GAME.md` with what you learned and start on step 5.

## Rewrite or change engine?

Default answer: no. A rewrite removes the working game while the uncertainty stays. Consider it only if all three hold:

- a specific, demonstrated blocker prevents this game (not "it would be cleaner");
- the core is already proven fun, so you know what you are rebuilding;
- a one or two day spike in the target shows the blocker is really gone.

A prototype is the exception: its code can be thrown away once it has answered its question. Keep its tuning values.

## If the project is stuck

| Symptom | Usual cause | Move |
|---|---|---|
| Endless polishing of the start | Fear of finding out whether the core works | Outside playtest this week, ugly |
| New systems keep appearing | The core loop isn't carrying the game | Remove systems until it is fun or clearly not |
| Everything half done | No finish line | Pick one 5-minute stretch and finish it |
| Nothing moves for weeks | Next step too large or vague | Cut it to something playable in one session |
| Every change breaks something | No safety net, tangled state | Tests around the core rules, then untangle only what the next step touches |
| Creator is bored of it | Overexposure, or the game really lost its spark | Watch a new player; their reaction tells you which |
