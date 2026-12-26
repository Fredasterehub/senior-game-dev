# Scope, market and release

Store rules and market figures expire. Those below were checked in December 2026; verify before relying on them.

## Scope

- **Measure, don't guess.** Time the vertical slice. Remaining content x measured time, then add at least half again for integration, bugs, store and release work. Compare with *real* hours per week.
- If it doesn't fit, cut breadth before quality: fewer levels, enemies, modes, languages, platforms. Keep what makes the game itself.
- Sort by asking: "Without this, is it still this game?" No means core. Everything else is optional until the core is finished.
- A new feature after production starts replaces something, or moves the date. Say which.
- Useful milestones, each a playable build:

| Milestone | Means |
|---|---|
| Prototype | The core question has an answer |
| Vertical slice | A few minutes at near-final quality, cost known |
| Demo | A stranger can play it alone, and wants more |
| Content complete | Whole game playable start to finish, rough allowed |
| Release candidate | Only release-blocking fixes from here |

- Work in one or two week cycles ending in something playable. If two in a row end without that, the plan is wrong, not the calendar.
- Decide in advance what would make you pause, shrink or stop. Finishing a small game teaches more than carrying a large one.

## Does anyone want it?

- Test the promise early: one sentence, one image, a 10-second clip of real play. Can strangers say what you do in it and why it is different?
- Look at 5-10 comparable games with their price, review count, date and team size. Include the ones that failed; the hits mislead.
- Be honest about odds. In the February 2026 Steam Next Fest, the median was 806 wishlists among developers who answered a survey, but about 200 across all 3,500+ demos by an outside estimate. Commercial success for a first game is unusual; plan so that a modest result is survivable.
- What a player gained before the fest strongly predicts what the fest adds, and demos out well ahead did better. So the page and demo come first, the event second.
- The user is not a lottery ticket. If they need income from this, say clearly what the numbers look like and don't recommend financing it with money they can't lose.

## Store page and demo

- Capsule image: genre and mood readable at thumbnail size.
- Trailer: play in the first seconds, no logos first.
- First line: what you do and what is unusual. No lore, no adjectives.
- Screenshots: varied, real, interface visible where it helps.
- Demo: starts fast, ends on desire, links to the wishlist, says what the full game adds. Track where people stop, with consent.
- Open the page once the look is representative, then have a reason to talk about it regularly.

## AI-made content

- **Steam** requires disclosure of generative AI content that ships in the game or appears on its store page or marketing, plus anything generated while playing, for which you describe the safeguards. Since January 2026 the form says efficiency tools such as code assistants aren't its focus. Read the current form when submitting; other stores differ.
- Keep the asset table in `GAME.md` from day one: source, tool, licence, whether it ships. Reconstructing it at launch is painful.
- Purely AI-generated material may get little or no copyright protection depending on the country. Meaningful human authorship matters for the elements that identify the game: main character, logo, title, key art.
- Some players object strongly to AI art. That is a positioning decision for the user, to be made knowingly and not discovered in reviews.
- Never imitate a living artist by name, a franchise, or a real person's voice.

## Rights and paperwork

Raise these early; for binding questions send the user to a lawyer or accountant.

- Title: search stores and trademark registers in the target countries before investing in it.
- Written agreement with every collaborator on ownership and pay, even friends.
- Fonts, music and sounds: licence covers a commercial game *and* streaming.
- Engine licence and revenue thresholds.
- Personal data, telemetry, children, online chat and paid random items carry legal duties.
- Age rating questionnaire, tax forms and store review all take time. Read the store's current lead times before announcing a date.

## Release checklist

- [ ] Clean machine install, not the development computer
- [ ] Weakest supported hardware, worst scene, long session
- [ ] New player finishes without help
- [ ] Save survives an update, a crash and a full disk
- [ ] Controller unplugged, focus lost, sleep and resume, odd resolutions
- [ ] Remapping, text size, subtitles and flash reduction work
- [ ] Every asset has a known licence; credits done; AI disclosure accurate
- [ ] No debug keys, test data or secrets in the build
- [ ] Store page matches the game
- [ ] Crash reports or a contact route exist; rollback build ready
- [ ] First week kept free for fixes

After launch: fix crashes and blocked progress first, then what many players hit. Read reviews for patterns. Write a short retrospective: what was estimated, what it cost, what to do differently.
