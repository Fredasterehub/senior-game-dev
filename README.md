# senior-game-dev

Un collègue développeur de jeux senior, en un seul skill universel (`SKILL.md`), pour Claude, Codex/ChatGPT, Gemini et les autres agents compatibles.

Le skill est le dossier [`senior-game-dev/`](senior-game-dev/). Il n'a aucune dépendance.

## Installer

| Agent | Quoi faire |
|---|---|
| Claude Code | copier `senior-game-dev/` dans `~/.claude/skills/` |
| Codex | copier `senior-game-dev/` dans `~/.agents/skills/` |
| Gemini CLI | copier `senior-game-dev/` dans `~/.agents/skills/` ou `~/.gemini/skills/` |
| Claude (app), ChatGPT | téléverser `dist/senior-game-dev.skill`, si le compte le permet |
| Gemini (app) | téléverser `dist/senior-game-dev.zip` |

```sh
git clone https://github.com/Fredasterehub/senior-game-dev
mkdir -p ~/.claude/skills ~/.agents/skills
cp -r senior-game-dev/senior-game-dev ~/.claude/skills/
cp -r senior-game-dev/senior-game-dev ~/.agents/skills/
```

Pour démarrer, dans le projet du jeu : « On reprend mon jeu, fais le takeover. »

Les faits datés (moteurs, règles de Steam) sont dans `senior-game-dev/references/landscape.md` et `ship.md`, vérifiés le 25 décembre 2026. Après un changement au skill, refaire les deux fichiers de `dist/`.
