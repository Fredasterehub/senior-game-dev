# Design

Contents: originality, core and prototype, feel, depth and balance, levels and teaching, story, look and sound, playtesting, genre traps.

## Originality

A game is original when its central idea changes what the player *does*, not only what they see.

- **Find the seed.** What does the creator keep coming back to: a verb, an image, a rule, a feeling? Everything grows from there.
- **Follow consequences.** Ask "if this is true, what else must be true?" of movement, failure, progression, interface and sound. Three real consequences of one strange rule beat ten borrowed features.
- **Swap test.** Replace the theme or the twist by a generic one. If nothing in the play changes, the idea is still decoration.
- **Know the neighbours.** Search for the closest existing games before claiming novelty. Tell the user what those games solved, where they stopped, and what space is left. Resemblance isn't failure; ignorance of it is.
- **Familiar everywhere else.** Spend the player's learning effort on the original part. Use conventions for menus, camera and basic controls.
- **When you generate ideas,** throw away your first batch: it is the genre average. Give a few that differ in what the player does, not in wording, and say which one you would test.
- Learn from other games' *solutions*, never lift their characters, names, art, text or distinctive look.

## Core and prototype

Describe the core as moments: what the player sees, what they decide, what they do, what answers back, why they go again. Check three scales: the next 10 seconds, the next 5 minutes, the reason to return.

A decision is interesting when several options are defensible, the player can read the situation, and the result differs. If one option always wins, it is a chore. If the result can't be predicted at all, it is noise.

**Prototype rules**

- One question per prototype. "Is it fun to steer by shouting?" and not "does the game work?"
- Grey boxes and placeholder sound. If it needs art to be fun, find out now. Exception: when mood *is* the core (horror, contemplative games), prototype the mood.
- Fake what isn't being tested.
- Timebox it, days rather than weeks. Try two or three variants if the first is lukewarm.
- Signs of life: testers replay unprompted, invent their own goals, talk about what they'll try next.
- Lukewarm after honest variants means change the core. Content doesn't rescue a dull core.

## Feel

Diagnose in this order; most "it feels bad" reports are in the first three.

1. **Response.** Time between input and first visible reaction. Check input sampling, physics timing, animation wind-up, display settings.
2. **Control.** Acceleration, turning, air control, ability to interrupt an action.
3. **Forgiveness.** The game honours what the player meant.
4. **Camera.** Shows what is coming; never fights the player.
5. **Impact.** Anticipation, contact, reaction, sound, recovery.
6. **Polish.** Particles, shake, trails. Last, and always possible to reduce.

Starting values to tune by hand. They are places to begin, not standards:

| Parameter | Try first |
|---|---|
| Late jump after leaving a ledge | 80-120 ms |
| Early press remembered (input buffer) | 100-150 ms |
| Falling gravity vs rising gravity | 1.5-2.5x |
| Freeze on a hit | 30-80 ms light, 80-150 ms heavy |
| Player hurtbox vs sprite | Slightly smaller |
| Enemy warning before a hit | 300-600 ms, longer for the first encounter |

Method: expose values so they can be changed while the game runs, change one at a time, exaggerate until it is clearly too much, come back. Store times in seconds, not frames. Write the validated values in `GAME.md`.

## Depth and balance

- Prefer few elements that interact over many that sit side by side. Before adding one, list what it combines with. No combination, no addition.
- Give each option a situation where it is best and one where it is wrong.
- For an economy or progression, write sources, sinks and the intended time to each milestone, then simulate it in a script or sheet before building. Simulate a careful player, a careless one and one trying to break it.
- Randomness before the decision (a dealt hand) creates planning. Randomness after it (a missed shot) creates drama and resentment. Choose deliberately.
- Balance for interesting choices, not equal numbers. Fix dominant strategies first; leave amusing ones.
- Difficulty: failure should be readable ("I know why I died") and restarting should be fast.
- Don't design compulsion against the player's interest: hidden odds, artificial waiting, punishment for absence.

## Levels and teaching

- Each space has one job: teach, test, combine, surprise, rest or reward.
- Teach by situation: safe first contact, then pressure, then combination, then a twist. Text is the last resort.
- Block out in grey, play it, then decorate.
- Vary intensity on purpose; constant peak reads as flat.
- Check for dead ends: can the player get stuck, lose a needed item, or save in an unwinnable state?

## Story

- Start from what the player does. If story and action disagree, players believe the action.
- Reveal through place, consequence and behaviour first, dialogue second, documents last.
- Give each character a want and a way of speaking. Read lines aloud. Cut the line that explains the previous one.
- Branches multiply cost. Prefer choices that change tone, relationships and later reactions over separate worlds.
- AI drafts drift to smooth, generic prose. Use them for volume or options; the creator's voice decides.

## Look and sound

- **Readability before beauty.** In a paused frame, can a stranger point to the player, the danger, the goal? Try it in greyscale and at thumbnail size.
- Choose a style whose *hundredth* asset is affordable, not only the first. Consistency beats fidelity.
- Write a one-page style rule: palette, shapes, line, light, materials, motion, and what is forbidden. Judge every asset against it in the game, not alone.
- Show the user pictures or mockups when asking about taste.
- Sound is the cheapest upgrade to feel. Prototype with rough sounds early. Priorities: player action, danger, reward, ambience, music.
- Interface: show what the next decision needs. Test at the real viewing distance and with the real controller.
- Access from the start, since it is cheap now and expensive later: remapping, readable text size, subtitles, no information by colour alone, shake and flash reduction, difficulty or assist options that fit the design.

## Playtesting

The creator can't unknow the game. Neither you nor they can judge its first minutes.

1. Choose one question.
2. Recruit people who like this kind of game and haven't seen it. About five per round shows the big problems. Fresh people for each first-time test.
3. Say: "Think aloud. I can't help you. We are testing the game, not you." Then stay silent. Every rescue is a finding.
4. Record what they **do**: where they hesitate, die, smile, look away, stop. Note when they'd have quit.
5. Then ask: "What was going on?" "What did you want to do that you couldn't?" "What would you tell a friend it is?" Avoid "did you like it?"
6. Separate observation, cause and fix. Testers are reliable on *where* it hurts, less on the remedy.
7. Change the few things that repeat, then test again.

Friends are kind. Weigh what they do over what they say. Strongest signals: asking to continue, coming back unprompted, bringing someone else. Five players show problems, not percentages: don't report "80 % liked it".

You can simulate a rules engine, hunt exploits or run a bot through a level. You can't be the playtester. Never present simulated players as evidence of fun.

## Genre traps

What tends to be discovered too late. Raise the relevant line early.

| If the game has | Settle early |
|---|---|
| Real-time multiplayer | Network model, before gameplay code. Hardest thing to add later. Also: who is online on day 30? |
| Procedural generation | Reproducible seeds, guarantee of solvability, and whether runs feel different or only look it |
| Runs and permanent death | What carries over; whether losing still gives something |
| Precision action | Feel and camera, before any level |
| Deck or build crafting | Infinite combos, dead choices, automated simulation |
| Survival or crafting | What the second session is for once needs are met |
| Management or simulation | Making cause and effect visible |
| Ability-gated exploration | A graph of locks and keys, checked for dead ends |
| Heavy story | Word count x cost of writing, voice and translation |
| Puzzles | Unintended solutions, and hints that don't spoil |
| Rhythm | Audio latency calibration, music rights |
| Physics as gameplay | Determinism, and different behaviour at different frame rates |
| Open world | Cost per hour of content, streaming, reasons to walk |
| Generative AI while playing | Cost per player, latency, moderation, offline behaviour, store disclosure |
| Biofeedback, voice, camera or motion input | False positives, noisy rooms, privacy, a fallback control |
