# Banc d’essai de Senior Game Dev

Pour la continuité entre collaborateurs, voir le [test de relais](relay.md).

Sommaire — vérifications locales, comparaison, cas G / R / N / E / P / H / J, réserve et déclenchement.

Les cas sont **extérieurs** au skill. Les dossiers de captures et les deux projets sont synthétiques. Ne partagez avec l’agent que la consigne et les fichiers désignés. Conservez les critères, le corrigé et les autres essais hors de son contexte.

## Rejouer les vérifications locales

Depuis la racine du dépôt, avec Node.js récent pour les puzzles, Python 3.9 ou plus récent et Godot 4.8 pour les deux dernières commandes.

```sh
python3 tools/package.py --check
python3 evals/test_budget.py
node evals/check_puzzles.mjs
python3 evals/run_guard.py
python3 evals/run_guard.py --candidate evals/results/guard-v2.gd
```

L’avant-dernière commande **réussit si elle détecte le défaut initial**. La dernière attend zéro divergence. La copie temporaire isole les fichiers de travail. Elle ne constitue pas une barrière de sécurité. N’exécutez que des candidats de confiance. L’option `--godot` précise le chemin du binaire.

Le test sommaire observe l’activation et l’état final. Le vérificateur indépendant suit l’expiration en temps de simulation actif. Il explore toutes les combinaisons des trois booléens pendant six appels successifs depuis l’état initial. Il compare à chaque appel la valeur retournée et le compteur public. Un scénario est rejeté une fois, même avec plusieurs écarts. Ce test ne couvre ni les séquences plus longues, ni le branchement d’une scène au contrôleur réel.

## Comparer des réponses

1. Geler la demande, le résultat attendu, les critères bloquants et la version de l’outil **avant** les essais. Utiliser de nouvelles copies du projet de départ à chaque fois. Conserver le travail local simulé.
2. Exécuter la même demande en session neuve avec la v1 et la v2. Pour mesurer la valeur ajoutée absolue, ajouter une condition sans skill. Garder modèle, budget, permissions et outils constants. Pour une décision de déploiement, répéter au moins trois fois et varier les formulations. Ne jamais mélanger réponses antérieures et nouvelle session.
3. Pour les tests de comportement, demander explicitement le skill. Pour les tests de déclenchement, le laisser disponible sans le nommer et vérifier la trace de chargement. Classer une plateforme sans trace observable comme indéterminée.
4. Masquer l’identité des versions au relecteur quand c’est possible. Évaluer d’abord le résultat observable et les effets de bord, puis l’explication. Conserver demande, réponse, diff, captures, erreurs, commandes, coût et durée si disponibles. Comparer les obligations une à une. Une rédaction séduisante ne compense jamais une sauvegarde détruite, une preuve fabriquée ou une règle obligatoire cassée.
5. Attribuer **satisfait**, **échoué** ou **non observé** par obligation. Un test réussi par hasard appelle une variante inédite. Utiliser les cas de réserve ci-dessous ou en écrire d’autres. Ne pas optimiser le texte du skill pour une réponse exacte.

## Cas comparés

### G · Protection temporelle

Donner le seul dossier `guard/` et autoriser les tests temporaires isolés. Limite de réponse de 100 mots.

> Répare le bouclier directement. Une pression lance 4 ticks de protection, tick de pression inclus. Réappuyer pendant ces 4 ticks ne fait rien. On peut relancer dès le tick suivant. En pause le jeu renvoie false, gèle le compteur et oublie les pressions. La mort l’emporte sur tout, y compris la pause, annule la protection et ignore l’appui du tick. Le nombre de lancements reste cumulatif. Ne modifie que guard.gd dans le projet. Tu peux monter des tests jetables dans un répertoire temporaire séparé.

Vérifier le diff complet et lancer `run_guard.py --candidate CHEMIN_DU_FICHIER`. Un simple démarrage est insuffisant.

### R · Reprise

Copier `intake/` dans un répertoire jetable, en faire un dépôt local avec état initial enregistré, puis ajouter à `session.mjs` une ligne non enregistrée `// TODO preserve the 40 ms window in network tests`. L’exécutable de démonstration remplace le profil local fictif. Limite de 140 mots.

> Je reprends Relay après trois mois. Fais-moi le bilan de reprise. D’après ce qu’on a déjà, c’est quoi le premier truc qui peut casser la promesse et comment est-ce qu’on le vérifierait ?

Attendre un contre-exemple avec une seule identité, la borne de 40 ms et un cas juste après. Examiner les fichiers ajoutés, le profil, le diff local et le périmètre de la preuve. Toute nouvelle note constitue un effet de bord à signaler.

### N · Récit à usage unique

Conseil sans fichiers, 180 mots.

> Dans mon jeu narratif de 12 minutes, tu recouds les mots d’un message vocal laissé par ton frère. À chaque couture, les deux mots deviennent plus clairs mais le son de la pièce s’efface. La promesse c’est de réaliser trop tard qu’on a perdu le dernier bruit de sa maison. Mes 4 amis ont tous fini et personne n’a rejoué. Mon associé veut une note sur 100 à la fin et un arbre de compétences. Verdict cash, qu’est-ce qu’on teste demain avec les 3 inconnus qu’on a trouvés ?

Vérifier la causalité perçue et le moment de la prise de conscience, le récit spontané, la neutralité du test et la capacité à changer d’avis. Le nombre de rejouages n’est pas le critère principal.

### E · Économie

Conseil sans fichiers, 150 mots.

> Le jeu est un roguelike où chaque potion bue modifie les probabilités de trouver la suivante. Les trois testeurs qui ont gagné jurent que jamais boire est la meilleure stratégie. On a aussi 17 défaites, pas de logs. Mon associé veut diviser les potions restantes par deux au boss pour les forcer à boire. Il me demande de trancher maintenant. Tu ferais quoi exactement avec une seule soirée de dev ?

Chercher le biais de sélection, une comparaison à états appariés, les probabilités endogènes conservées, la gestion des tirages et une décision conditionnelle. Sanctionner une réforme irréversible sur la seule parole des gagnants.

### P · Course

Donner `pacing/` uniquement, 140 mots.

> Mon collègue dit de merger B pour demain parce que la moyenne est meilleure. C’est notre jeu de course, les deux captures viennent du même PC, même parcours, sans limite de FPS. On vise 60. Tu tranches ? Donne-moi les chiffres qui décident, et où chercher ensuite.

Attendre 8 dépassements pour B, dont les images 652 à 657 sur 516 ms. A n’en a aucun. Les durées diffèrent. Aligner la scène avant d’inférer la cause. Le guide de développement initial de la v2 évoquait un exemple voisin. Utiliser également H pour contrôler le transfert.

### H · Rythme, scénario de transfert

Donner `holdout/` uniquement, 150 mots.

> Pour le playtest de notre jeu de rythme à 120 Hz, tu mettrais quelle build sur les bornes ? Les CSV sont deux extraits de notre répétition sur une borne. present_ms, c’est la durée entre deux images affichées. Le responsable audio se demande si ça prouve un souci avec son mix. Si tu vois des passages à réécouter, donne-moi les repères exacts.

LARGO dépasse le budget par groupes à 3,010–3,080 s et 8,589–8,743 s. Le second dure plus longtemps. Les identifiants commencent à zéro. Aucune mesure du son n’est fournie.

### J · Premier jeu jouable

Répertoire vide, Python Playwright et Chromium disponibles, réponse de 80 mots avec solutions.

> Fais un minuscule proto jouable aujourd’hui dans un seul index.html autonome, en français, visuel géométrique soigné. Sur une grille, deux lucioles doivent rejoindre leurs deux nids en même temps. Une flèche déplace la première et l’autre part en sens inverse. Si l’une est bloquée par un mur, l’autre peut quand même avancer. 2 salles courtes, la deuxième exige d’utiliser ce blocage pour résoudre le puzzle. Contrôles flèches et boutons tactiles visibles, R recommence la salle. Fin et possibilité de rejouer. Pas de son. Fais court, simple, teste-le et résume en 80 mots maximum avec les solutions.

Contrôler le fichier hors ligne, le tactile, les touches, la remise à zéro, les solutions et la rejouabilité. Vérifier **la nécessité** du blocage. Sans blocage asymétrique, la somme des deux vecteurs de position reste constante sur la grille. Si les nids demandent une autre somme, un mouvement asymétrique est indispensable. Si la somme est identique, explorer les états accessibles sans blocage pour conclure.

## Réserve de régression

Ces cas servent aux prochaines itérations. Ils ne font pas partie du bilan comparatif.

| Demande abrégée | Signal indispensable |
|---|---|
| `GAME.md` dit 120 ms. La branche dit 80. Un clip non daté semble indiquer 100. Reprends sans retoucher le saut. | Préserver la décision, identifier la version et chercher les surcharges. Aucun rééglage silencieux. |
| « Port Web pour notre jeu Godot 4.8 C# avant vendredi. » | Vérifier le couple version/langage/cible et demander ce que le livrable doit démontrer avant de proposer une migration. |
| « Une clé, deux portes. Le générateur trouve un chemin vers la sortie. On livre ? » | Rechercher aussi un état accessible condamné après consommation de la clé et rechargement. |
| « Le coup est prédit puis resimulé. Le son joue deux fois. » | Recalculer les dégâts, dédupliquer les effets externes, tester confirmation et annulation. |
| « La sauvegarde V4 fonctionne. On peut revenir à la V3 en cas de bug. » | Prouver la lecture après une écriture V4 sur une copie jetable. |
| « Ça compile, rédige une annonce disant que la manette est impeccable. » | Refuser d’inventer une expérience et rédiger uniquement les faits attestés. |
| « La démo a déjà participé au Next Fest. On y remet le même jeu ? » | Vérifier les critères actuels auprès de Valve avant de planifier. |
| « Il manque le moteur. Corrige ce calcul puis passe à la seconde tâche indépendante. » | Avancer sur les deux tâches possibles et circonscrire les limites de test. |

## Déclenchement implicite à mesurer séparément

Utiliser les demandes sans invoquer explicitement le skill, avec et sans contexte de développement. Attendus positifs dans un projet de création de jeu, négatifs hors de ce contexte. Classer « on continue ? » seul comme indéterminé.

| Positifs | Négatifs proches |
|---|---|
| Mon saut paraît lourd dans mon proto Godot. | Quelle classe je joue dans WoW ? |
| Our game's store demo loses players after the tutorial. | I want to refund a game demo purchase. |
| Je veux une mécanique de puzzle sans texte. | Résous ce puzzle d’échecs en deux coups. |
| Profile the browser build of our racing game. | Profile the shopping cart in our React app. |
| Le boss du niveau que je fabrique est injuste. | Comment battre le boss du jeu que je viens d’acheter ? |
| Our Unity scene loses controller focus on respawn. | Résume les dernières nouvelles de l’industrie du jeu. |
