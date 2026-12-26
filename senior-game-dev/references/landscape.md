# Engine and tool decisions

## Start from the hardest promise

Check the shipping target, language, renderer, device, distribution constraints and plugin support before ranking engines. Identify one disqualifier and one costly unknown per serious candidate. Ask who maintains the result and what the team can debug without an agent. Existing project? Keep the current stack unless a demonstrated blocker outweighs the migration cost.

Identify separately the version declared, installed, used for a known good build and used for your test. A project file may indicate only a compatibility family or association. Read lockfiles, build logs, local tool version and the official **matching** documentation. For a consequential claim, record source, date, affected version, decision and when to recheck. If offline, distinguish local evidence from an unverified external requirement.

For any stack, locate the actual entry point, authored files, version, bounded check and target export. Treat these examples as starting points.

| Stack | Inspect first | Smallest useful proof |
|---|---|---|
| Godot | `project.godot` features, main scene, renderer, export presets, .NET project, addons and binary version | Run a rule test, instantiate the actual scene, then export and boot on target. Headless omits graphics and real audio. |
| Unity | `ProjectSettings/ProjectVersion.txt`, package manifest and lock, input system, render pipeline, serialized scene and prefab references | Exercise Play Mode and an actual player build. Preserve GUIDs and paired `.meta` files. Check build stripping and platform plugins. |
| Unreal | `.uproject` association, modules and plugins, default and cooked maps, engine build and target | Verify a cooked map, asset references and input in a packaged build. Use editor-aware tools for binary assets. |
| Roblox | Studio version and place, source-to-instance mapping if used, published vs test data | Test server and two clients in an isolated place. Verify replication, reconnect and persistence without live player records. |
| Web | Runtime and lockfile, bundler, canvas/WebGL capabilities, base URL, input and storage | Serve the production build at its actual path. Check console/network, first interaction audio, touch, focus loss, resize and reload on the target browser. |

For a new game recommend one candidate and the finding that would reverse the decision. For a close call compare the same risky slice, output size, iteration time, target performance, accessibility support and maintenance cost. Try the hard export before pouring time into content. A familiar editor or convenient AI interface cannot compensate for an unsupported target.

## Protect authored work

Inspect actual references and the import pipeline before moving or regenerating anything. Prefer the project's editor-aware operation. Keep source files, stable identities and relevant metadata together. Verify the consuming scene after reimport and again in the export. A successful compile can leave a missing binding.

- **Godot** — Preserve [resource UIDs](https://docs.godotengine.org/en/stable/classes/class_resourceuid.html), sidecars and external references. Let the engine generate identities. Check inherited scenes, signal wiring, exported overrides and string paths independently.
- **Unity** — Keep assets and folders paired with their [metadata](https://docs.unity3d.com/Manual/AssetWorkflow.html). Check prefab variants, serialized fields and scene overrides for lost references. Avoid a competing editor session on the same checkout.
- **Unreal** — Use asset-aware tooling for binary maps and assets. Check [redirectors](https://dev.epicgames.com/documentation/en-us/unreal-engine/asset-redirectors-in-unreal-engine), unloaded dependents, Blueprint defaults and the cooked result after renaming.
- **Code-first and web** — Check case-sensitive paths, actual deployment base, dependency versions and packaged assets. An in-memory simulation can pass while the shipped controller or first audio gesture fails.

For a platform constraint, prove the smallest target export with the real language, renderer and one risky dependency. If a browser demo fails, separate a hard browser requirement from the need for an easy playtest before recommending a port.

## Execute and upgrade deliberately

Check the installed runner's help and project scripts. Use the smallest trusted test that exercises the claim. Give automated runs both an explicit completion condition and a wall-clock timeout. A frame limit may quit a hung test without ever reaching an assertion.

Prefer the smallest trusted integration. Check project identity, permissions, exposed commands, environment secrets, session and network scope before connecting an editor bridge. See [Unity CLI security](https://docs.unity.com/en-us/unity-cli/unity-cli-security). Never infer user authorization from tool availability.

For an authorized upgrade, archive a recoverable baseline including untracked assets and save fixtures, isolate conversion, check migration notes and plugins across skipped versions, and compare play, exports, serialization and performance. Treat roadmaps as plans. Verify license and support terms with the vendor for the actual product and agreement before a commitment.
