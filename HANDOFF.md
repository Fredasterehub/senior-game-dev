# Senior Game Dev · 2.1.0

## Goal

One portable skill for a creator and occasional collaborators, from exploration through delivery and support. Keep game-specific decisions, calendars, staff, machine names and orchestration outside the skill. Read [the entry point](senior-game-dev/SKILL.md) and [the project guide](README.md) before editing.

## Decisions

- Use the archived 2.0 source as the base. It protects work during diagnosis and distinguishes evidence for different claims. Bring in the other draft's checks for serialized assets, explicit tuning decisions, a bounded runner and revision drift.
- Keep collaboration and production separate, loaded on demand. One task can need either one. Anchor the schedule to real capacity by owner, including rechecking existing work. Preserve who decides and who integrates.
- Skip universal genre values, proof rankings, mandatory status reports, automatic side files and fixed platform calendars. They either mask uncertainty or add overhead to small projects. Keep one optional shared note and a short handoff that also works in chat.
- Maintain the sources and tests here. Regenerate all three packages after changing the installable folder. Keep host instructions outside the package.

## Verified on 2026-12-26

All three archives extracted and passed the skill validator. Their resources matched the sources. The packaged frame-time calculator passed ten tests. Removing its link in a disposable copy caused validation to fail as intended. Both HTML puzzle fixtures passed the JavaScript handler checks using a simulated DOM.

The [relay exercise](evals/relay.md) exposed a late decision point and lost unit costs. After revision a fresh session retained the estimates and placed the decision early enough to act. The audio jam exercise produced a narrow input fix and a handoff that another CLI could use without prior chat. The second assistant kept the baseline separate from the next build. The farming release exercise identified the one-hour review deficit and the missing save checks. These are qualitative checks of advice. No human play or actual game fixes are implied.

## Open checks

Test automatic discovery in the intended host profiles before relying on it. Manual file loading is the portable fallback. The Godot fixtures need a compatible runner. For the next evaluation choose a fresh case outside the examples, compare with a no-skill session, then test a real project handoff with the creator's permission.
