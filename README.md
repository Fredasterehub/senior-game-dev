<a href="https://fredasterehub.github.io/senior-game-dev/"><img src="https://fredasterehub.github.io/senior-game-dev/assets/cover.png?v=2" alt="Senior Game Dev — an open-source agent skill for building and shipping games" width="100%"></a>

<p align="center">
  <strong><a href="https://raw.githubusercontent.com/Fredasterehub/senior-game-dev/main/dist/senior-game-dev-claude.zip">Download ZIP</a></strong>
  &nbsp; · &nbsp; <a href="https://fredasterehub.github.io/senior-game-dev/#demo">Try the interactive demo</a>
  &nbsp; · &nbsp; <a href="senior-game-dev/SKILL.md">Read the skill</a>
  &nbsp; · &nbsp; <a href="LICENSE">MIT License</a>
</p>

**Give your AI agent the judgment of a senior game developer.** Senior Game Dev is a free, open-source skill for solo creators and small teams. It gives your agent a way to challenge a plan, protect what makes the game yours, and help you finish it. You have the final say.

## What makes it senior?

A good collaborator knows when to question the first solution. Here’s what that looks like in practice.

| You say | First instinct | A senior developer’s next move |
| --- | --- | --- |
| “Let’s add crafting.” | Build an inventory and recipes. | What decision should crafting create? Give the player one scrap of metal and a choice between repairing a tool and opening a shortcut. See if they hesitate. |
| “Combat feels flat.” | Add effects and more attacks. | Keep the heavy hammer slow. Check whether the hit registers late or the enemy barely reacts. Change one thing at a time so you know what helped. |
| “We have six weeks. Can we ship four rooms?” | Plan around 36 hours at six hours a week. | Approval takes the last week. That leaves 30 hours. At 6–8 hours per room plus 10–12 for packaging, four need 34–44 hours. Ship two, including the finale, or change the date. |

[See how the same feature gets three different answers as a game takes shape →](https://fredasterehub.github.io/senior-game-dev/#judgment)

## Start with your game

1. [Download the skill folder](https://raw.githubusercontent.com/Fredasterehub/senior-game-dev/main/dist/senior-game-dev-claude.zip) and unzip it. Find the inner `senior-game-dev/` folder containing `SKILL.md`. Keep its contents together.
2. Give your agent access to the folder and your game. Paste this prompt, adjusting the path if needed.

```text
Read senior-game-dev/SKILL.md and the relevant guides.
Review my last playable build and project notes without changing files.
What makes the game worth playing? Challenge one assumption that could cost us time.
Give me one small test and tell me what result would change your mind.
```

**Starting from an idea?** Try “Read `senior-game-dev/SKILL.md`. My game idea is [idea]. What makes it distinctive, and what’s the smallest playable way to test it?”

With a chat-only assistant, attach the relevant files. A build, a screenshot, and a player’s account each answer different questions. The skill asks the agent to say which evidence it has.

### Optional installation

Copy the complete `senior-game-dev/` folder into one location below. Create the parent folder if needed, then open a fresh session.

| Agent | Put the folder inside | Try it |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `~/.agents/skills/` | `$senior-game-dev` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/` | `/senior-game-dev` |
| [Antigravity CLI](https://antigravity.google/docs/skills/) | `~/.agents/skills/` | Ask `agy` to use `senior-game-dev` |
| [Hermes Agent](https://hermesagent.com/docs/user-guide/features/skills) | Active profile’s `skills/`, usually `~/.hermes/skills/` | Check `hermes skills list` |

For an importer, use the [`.skill` package](https://raw.githubusercontent.com/Fredasterehub/senior-game-dev/main/dist/senior-game-dev.skill) or the [flat ZIP](https://raw.githubusercontent.com/Fredasterehub/senior-game-dev/main/dist/senior-game-dev.zip) if it expects `SKILL.md` at the archive root.

## Pick a question

| What you need | Field guides |
| --- | --- |
| “We’re picking this back up. Which build works, and who owns what?” | [Project review](senior-game-dev/references/takeover.md) · [Collaboration](senior-game-dev/references/team.md) |
| “Will a first-time player understand the ending?” | [Game design](senior-game-dev/references/design.md) · [Playtesting](senior-game-dev/references/playtest.md) |
| “The dash stops at the gate. Why did the switch behind it fire?” | [Gameplay code](senior-game-dev/references/build.md) · [Systems](senior-game-dev/references/systems.md) · [Engines](senior-game-dev/references/landscape.md) |
| “We have six weeks. What can we finish without cutting the finale?” | [Production](senior-game-dev/references/production.md) · [Release](senior-game-dev/references/ship.md) |

Working with someone else? Share the last playable build, what changed, what’s still uncertain, and who can check it. Keep those details in your existing notes or start with [GAME.md](senior-game-dev/assets/GAME.md). The skill has no private memory or sync service.

[Explore all nine guides and copy example prompts →](https://fredasterehub.github.io/senior-game-dev/#guides)
