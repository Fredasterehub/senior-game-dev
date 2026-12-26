# Senior Game Dev · 2.1.0

Un seul skill pour créer un jeu, seul ou à plusieurs, de la première idée à la sortie. L'agent répond dans la langue de l'équipe. Une question laisse le projet intact. Une demande de réalisation vise un changement jouable et vérifiable.

## Démarrer sans installation

Donnez à l'agent accès au dossier [senior-game-dev](senior-game-dev/) et au projet de jeu. Adaptez les deux chemins. Le même texte fonctionne dans un terminal ou une conversation qui accepte les fichiers.

> Lis `<dossier du skill>/SKILL.md` et utilise les guides pertinents. Reprends le jeu dans `<projet>` à partir de la dernière version jouable et des notes de l'équipe. Recommande la prochaine étape, indique ce qui la validerait et prépare une courte consigne par collaborateur utile. Pour ce bilan, ne modifie rien.

> Read `<skill folder>/SKILL.md` and use the relevant guides. Resume `<game project>` from the last playable build and the team's notes. Recommend the next playable step and how to verify it. Draft a short brief for each contributor who could help. Keep this review read-only.

Exemples pour la suite

- « Construis une première salle jouable où l'on traverse son propre reflet. Fais comprendre le coût du passage sans texte. »
- « Le coup de marteau doit rester lent. Distingue un impact mou d'une commande en retard. »
- « Il reste six semaines. Garde la fin et chiffre ce qu'il faut couper si notre artiste est indisponible. »
- « Corrige le bug de reprise après pause et vérifie le comportement pendant la transition. »

## Installer dans un outil si souhaité

Copiez le dossier complet `senior-game-dev/` sous **un** emplacement reconnu par l'outil. Ne copiez ni le dépôt entier ni les tests. Pour partager les décisions entre machines, transmettez aussi le dossier du jeu ou le dernier état vérifié. Le skill ne synchronise aucun fichier.

| Hôte | Emplacement du dossier | Vérification en session neuve |
|---|---|---|
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/` du dépôt ou `~/.agents/skills/` | Invoquer `$senior-game-dev` |
| [Google Antigravity CLI, agy](https://antigravity.google/docs/skills/) | Même emplacement que Codex | Demander explicitement le skill `senior-game-dev` et vérifier le chemin chargé |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/` du dépôt ou `~/.claude/skills/` | Invoquer `/senior-game-dev` |
| [Hermes Agent](https://hermesagent.com/docs/user-guide/features/skills) | Répertoire `skills/` du profil actif, normalement `~/.hermes/skills/` | Vérifier `hermes skills list`, puis demander le skill |

Vérifiez que l'agent peut lire [le guide de collaboration](senior-game-dev/references/team.md) et retrouver un réglage approuvé depuis les notes du jeu. En cas de doute sur la détection, utilisez le chemin direct. Les métadonnées dans `agents/` sont facultatives pour la lecture. Seul l'outil local d'analyse de temps d'image demande Python.

### Choisir une archive

- [ZIP avec dossier](dist/senior-game-dev-claude.zip) ou [paquet .skill identique](dist/senior-game-dev.skill) pour obtenir `senior-game-dev/SKILL.md` après extraction.
- [ZIP à plat](dist/senior-game-dev.zip) pour un import qui exige `SKILL.md` à la racine. Cette variante omet les métadonnées Codex. Pour une installation manuelle, décompressez-la dans un dossier nommé `senior-game-dev`.

## Travailler à plusieurs

Gardez le calendrier, les rôles et les goûts dans les notes **du jeu**. Réutilisez le document de l'équipe ou partez du [modèle facultatif](senior-game-dev/assets/GAME.md). Une personne intègre les changements et vérifie le parcours complet. Les autres rendent leur contribution avec la version de départ, le résultat observé et ce qu'il reste à vérifier.

## Entretenir le skill

La source est [senior-game-dev/SKILL.md](senior-game-dev/SKILL.md) avec ses ressources. Les archives sont générées depuis la liste explicite dans [tools/package.py](tools/package.py). Depuis la racine du dépôt, avec Python 3.9+ et Node.js récent, utilisez `python3` ou `python` selon le poste.

```sh
python tools/package.py
python tools/package.py --check
python evals/test_budget.py
node evals/check_puzzles.mjs
```

Voir le [test de relais](evals/relay.md), les [autres scénarios et tests Godot](evals/README.md), l'[audit historique de la version 2.0](AUDIT.fr.md) et la [licence MIT](LICENSE).
