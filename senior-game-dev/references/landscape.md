# Engines and tools: snapshot of 25 December 2026

Use this to know *what to check*. If today is more than about three months later, assume versions here are outdated.

## Choosing

Existing project: stay where it is unless there is a demonstrated blocker (see takeover.md).

New project, in this order:

1. What must this game do that is difficult (3D fidelity, thousands of units, online play, browser, console, phone)?
2. What does the user already know, and what can they read when an agent gets it wrong?
3. Can agents work with it? Text-based scenes and code, command-line runs, tests, readable errors.
4. Licence, target platforms, long-term direction.
5. Still two candidates? Build the same tiny prototype in both, one day each.

## Engines

| Engine | State | Watch out for |
|---|---|---|
| **Godot** | 4.8 stable, 10 Dec 2026. Free, open source. Text scenes and scripts suit agents well. Good default for 2D and modest 3D. | C# projects now need .NET 10. Some API changes from 4.7: back up and test an export. No official MCP server; community ones vary, check recent activity. Consoles go through third parties. |
| **Unity** | 6.7 LTS, 9 Dec 2026, two years of support. Broad platform and asset ecosystem. The Unity CLI gives agents a route into the project and includes an MCP server for a running Editor (Unity 6.0 LTS or later). | The older MCP server in the AI Assistant package is deprecated. Unity 7 is announced for early 2027 and moves to CoreCLR: use Project Auditor to find Mono-specific code. Check current plan prices and terms. |
| **Unreal** | 5.9, 10 Dec 2026. Strongest for high-end 3D. Experimental official MCP server; experimental web export. Game royalty 5 % above the first $1M per product, 3.5 % under Launch Everywhere. | **Direction change:** Epic has confirmed UE6 won't have Blueprints or the Actor Gameplay Framework; gameplay moves to Verse and Scene Graph. No announced UE6 Early Access date, and UE5 continues to get targeted fixes. Fine for a game that ships on UE5; weigh it for a long project. Blueprints are also awkward for text-based agents. |
| **Roblox** | Built-in MCP server in Studio. Hosting, multiplayer and audience included. | You build inside its platform, rules and revenue share. |
| **Web (Phaser, Three.js, others)** | Fastest loop for agents: plain code, instant reload, browser screenshots. Excellent for prototypes and shareable links. | You assemble more yourself. Performance and store packaging need early tests. |

## Before upgrading an engine

Upgrade for a needed fix or feature, not for novelty, and never close to a release. Commit, branch, read the migration notes for every version skipped, check plugins, upgrade, export, play the full loop, compare performance. Keep the way back open.

## Connecting an agent to an engine

- Prefer the official route when there is one. Otherwise command line plus files is often enough.
- These servers can modify the project, and some have no authentication. Local connections only; commit first.
- Give the agent, in this order of value: a run command, the error log, a screenshot or clip, then scene editing.

## Sources

- Godot 4.8: https://godotengine.org/download/archive/4.8-stable/ and https://indietooling.com/posts/godot-4-8-stable
- Unity 6.7 LTS: https://unity.com/blog/unity-6.7-lts-is-now-available
- Unreal 5.9, licence and UE6: https://www.3dart.it/en/unreal-engine-5-9-ai-agents-canvas-web-new-eula/ (secondary source; confirm terms with Epic)
- MCP servers: https://agentgid.com/news/analysis/mcp-servers-game-development-december-2026/
- Steam AI disclosure: https://www.gamedeveloper.com/business/valve-tweaks-and-clarifies-ai-disclosure-rules-for-steam and Steamworks' Content Survey page
- Next Fest figures: https://www.steampageanalyzer.com/blog/steam-next-fest-results
