<a href="https://fredasterehub.github.io/senior-game-dev/"><img src="https://fredasterehub.github.io/senior-game-dev/assets/cover.png" alt="Senior Game Dev — an open-source agent skill for building and shipping games" width="100%"></a>

<p align="center">
  <strong><a href="https://raw.githubusercontent.com/Fredasterehub/senior-game-dev/main/dist/senior-game-dev-claude.zip">Download ZIP</a></strong>
  &nbsp; · &nbsp; <a href="https://fredasterehub.github.io/senior-game-dev/#demo">Try the interactive demo</a>
  &nbsp; · &nbsp; <a href="senior-game-dev/SKILL.md">Read the skill</a>
  &nbsp; · &nbsp; <a href="LICENSE">MIT License</a>
</p>

**Senior Game Dev** is a portable set of instructions for your AI agent. It helps solo creators and small teams take a game from a first playable idea through testing and release. You keep creative control.

> **“My hammer feels weak. It has to stay slow.”**
>
> Keep the wind-up, reach, and recovery. Check when the hit registers, then line up the contact pose and sound. Try a stronger enemy reaction separately. Which change makes the blow feel heavier?

That’s the idea. Protect the part that makes the game yours, then find the smallest playable test that can settle the question.

## Start with your game

1. [Download the skill folder](https://raw.githubusercontent.com/Fredasterehub/senior-game-dev/main/dist/senior-game-dev-claude.zip) and unzip it. Find the inner `senior-game-dev/` folder containing `SKILL.md`. Keep its contents together.
2. Give your agent access to the folder and your game. Paste this prompt, adjusting the path if needed.

```text
Read senior-game-dev/SKILL.md and the relevant guides.
Review my last playable build and project notes without changing files.
What is the biggest risk to the player experience?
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
