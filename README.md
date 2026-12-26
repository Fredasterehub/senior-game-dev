# Senior Game Dev · 2.0.0

Un collègue de création pour passer d’une idée à une décision défendable, puis à une version jouable. La direction créative reste chez toi. Le skill fonctionne en français et en anglais. Il contient sept guides à lire selon la tâche, une mémoire de projet facultative et un outil local d’analyse des temps d’image.

## Utilisation

- **Avis.** « Mon marteau doit rester lent, mais l’impact est mou. Quel test départagerait les causes sans toucher à la durée d’engagement ? »
- **Reprise.** « Fais le bilan du projet. Trouve le premier risque qui peut tuer la promesse et donne-moi un contre-exemple vérifiable. »
- **Exécution.** « Reproduis le bug de reprise après pause, corrige-le et teste la scène avec deux cadences d’affichage. Garde les réglages de saut. »
- **Création.** « Fais une première salle jouable où on traverse son propre reflet. Rends le coût du passage compréhensible sans texte. »
- **Sortie.** « Avec 8 h par semaine, quel sous-ensemble peut faire une démo autonome dans deux mois ? Sépare le temps mesuré des hypothèses. »

Pour un bilan, le projet reste intact. Pour une reprise suivie de travail, autoriser le périmètre souhaité. La continuité entre agents passe par un fichier de projet réellement partagé. Les directives du skill restent utiles sans terminal. Les preuves de lancement, d’affichage et de ressenti demandent les moyens correspondants.

## Choisir le bon format

Utiliser **une seule** variante par emplacement. Le dossier du dépôt et ses tests doivent rester séparés du dossier installé. Si la v1 est déjà présente, la sauvegarder hors des chemins de découverte avant de la remplacer.

| Environnement | Variante |
|---|---|
| [Codex](https://learn.chatgpt.com/docs/build-skills) | Copier le dossier [senior-game-dev](senior-game-dev/) dans `~/.agents/skills/` ou dans `.agents/skills/` du projet. Invoquer `$senior-game-dev` pour un test explicite. |
| [Claude Code](https://code.claude.com/docs/en/skills) | Même dossier dans `~/.claude/skills/` ou `.claude/skills/` du projet. Tester `/senior-game-dev`. |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | Même dossier dans `~/.agents/skills/` ou `~/.gemini/skills/`. Éviter les doublons. |
| [Claude, application](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) | [ZIP avec dossier](dist/senior-game-dev-claude.zip) contenant `senior-game-dev/SKILL.md`. |
| [Gemini, application](https://support.google.com/gemini/answer/18977944?hl=en) | [ZIP à plat](dist/senior-game-dev.zip) contenant `SKILL.md` à la racine. La licence y porte l’extension `.txt`. |
| [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) ou autre hôte | Vérifier l’option d’importation disponible sur le compte. Le [paquet .skill](dist/senior-game-dev.skill) contient le dossier complet compressé, identique au ZIP avec dossier. Si l’interface attend un autre format, utiliser le format indiqué par l’hôte. |

Après copie, vérifier la présence de `senior-game-dev/SKILL.md`, ouvrir une nouvelle session et faire un essai explicite, puis un essai implicite. Les hôtes varient dans la découverte des skills, les permissions et les formats acceptés. Aucune installation sur un compte n’est présumée.

## Maintenance

Le [fichier principal](senior-game-dev/SKILL.md) et ses ressources constituent la source. Conserver les tests et les versions compilées en dehors du dossier du skill. Pour modifier la liste de ressources, mettre aussi à jour la liste explicite dans `tools/package.py`.

```sh
python3 tools/package.py
python3 tools/package.py --check
python3 evals/test_budget.py
node evals/check_puzzles.mjs
python3 evals/run_guard.py
python3 evals/run_guard.py --candidate evals/results/guard-v2.gd
```

Python 3.9+ sans dépendances tierces. La vérification des puzzles utilise Node.js récent. Les deux dernières commandes demandent Godot 4.8. Pour analyser une capture sans envoyer de données, exécuter `python3 senior-game-dev/scripts/frame_budget.py evals/pacing/B.csv --fps 60`. La colonne par défaut est `frame_ms`, une durée en millisecondes par ligne. L’option `--column` change son nom. Les indices du rapport commencent à 1. La durée cumulée excédentaire représente la somme des dépassements du budget sur une série, sans diagnostic de cause.

[Audit et sources](AUDIT.fr.md) · [Scénarios et protocole](evals/README.md) · [Licence MIT](LICENSE), Fredastere, 2026.
