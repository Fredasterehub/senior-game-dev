# Engine and tool decisions

## Start from the hardest promise

Check the shipping target, language, renderer, device, distribution constraints and plugin support before ranking engines. Identify one disqualifier and one costly unknown per serious candidate. Ask who maintains the result and what the team can debug without an agent. Existing project? Keep the current stack unless a demonstrated blocker outweighs the migration cost.

Identify separately the version declared, installed, used for a known good build and used for your test. A project file may indicate only a compatibility family or association. Read lockfiles, build logs, local tool version and the official **matching** documentation. For a consequential claim, record source, date, affected version, decision and when to recheck. If offline, distinguish local evidence from an unverified external requirement.

| Stack | Inspect first | Smallest useful proof |
|---|---|---|
| Godot | `project.godot` features, main scene, renderer, export presets, .NET project, addons and binary version | Run a rule test, instantiate the actual scene, then export and boot on target. Headless omits graphics and real audio. |
| Unity | `ProjectSettings/ProjectVersion.txt`, package manifest and lock, input system, render pipeline, serialized scene and prefab references | Exercise Play Mode and an actual player build. Preserve GUIDs and paired `.meta` files. Check build stripping and platform plugins. |
| Unreal | `.uproject` association, modules and plugins, default and cooked maps, engine build and target | Verify a cooked map, asset references and input in a packaged build. Use editor-aware tools for binary assets. |
| Roblox | Studio version and place, source-to-instance mapping if used, published vs test data | Test server and two clients in an isolated place. Verify replication, reconnect and persistence without live player records. |
| Web | Runtime and lockfile, bundler, canvas/WebGL capabilities, base URL, input and storage | Serve the production build at its actual path. Check console/network, first interaction audio, touch, focus loss, resize and reload on the target browser. |

For a new game recommend one candidate and the finding that would reverse the decision. For a close call compare the same risky slice, output size, iteration time, target performance, accessibility support and maintenance cost. Try the hard export before pouring time into content. A familiar editor or convenient AI interface cannot compensate for an unsupported target.

**Dated example, 2026-12-25.** [Godot 4.8 Web export](https://docs.godotengine.org/en/4.8/tutorials/export/exporting_for_web.html) rules out the standard C# export path and requires Compatibility rendering. For a browser-first C# prototype, verify the current support matrix, distinguish a playable web requirement from a shareable demo request, and price a tiny alternative port before committing. Avoid jumping straight to a full rewrite.

## Execute and upgrade deliberately

With trusted Godot 4.8 projects and a known test script, an example command is `godot --headless --path <project> --script <test.gd>`. Check [CLI semantics](https://docs.godotengine.org/en/4.8/tutorials/editor/command_line_tutorial.html) for the binary. An arbitrary frame cutoff can mask a stalled test. Require positive completion, read logs and bound the process externally when needed.

Prefer the smallest trusted integration. Check project identity, permissions, exposed commands, environment secrets, session and network scope before connecting an editor bridge. See [Unity CLI security](https://docs.unity.com/en-us/unity-cli/unity-cli-security). Never infer user authorization from tool availability.

For an authorized upgrade, archive a recoverable baseline including untracked assets and save fixtures, isolate conversion, check migration notes and plugins across skipped versions, and compare play, exports, serialization and performance. Treat roadmaps as plans. Verify license and support terms with the vendor for the actual product and agreement before a commitment.
