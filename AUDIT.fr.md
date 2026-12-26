# Senior Game Dev · audit contradictoire du 25 décembre 2026

**Verdict sur la v1.0.0 — 6,5/10.** Je garderais ce collègue pour discuter du jeu et remettre en question une mécanique. Je limiterais son autonomie sur un dépôt qui a de la valeur. La v2.0.0 corrige en priorité les situations où un agent compétent doit désobéir à la lettre de la v1 pour bien faire son travail.

J’ai comparé les douze fichiers du [dépôt à la révision 7099fde](https://github.com/Fredasterehub/senior-game-dev/tree/7099fde0c1f7ae3f864dab0f12df241ce58acf77) et du ZIP fourni. Les douze identifiants de contenu Git concordent. Les deux distributions de la v1 reprennent bien les mêmes huit fichiers que la source. Le commentaire du ZIP indique une autre révision, sans différence dans les fichiers contrôlés.

## Ce que le skill essaie vraiment de faire

Tu veux pouvoir revenir devant un jeu à moitié construit, changer de modèle et retrouver un collègue capable de comprendre ce qui mérite de survivre. Il doit savoir quand protéger une bizarrerie, quand la remettre en cause et quelle expérience permettra de trancher. Le projet avance quand le joueur peut faire quelque chose de mieux, ou quand une mauvaise décision coûteuse vient d’être évitée.

Le meilleur passage de la v1 est celui qui met l’agent en garde contre la moyenne du genre. Je l’ai gardé. Son prolongement le plus utile consiste à demander **ce que le joueur perdrait si on acceptait la solution conventionnelle**. Une note sur 100 transforme facilement un regret en objectif d’optimisation. Une assistance systématique peut supprimer le plaisir d’apprendre un geste difficile. Une commande qui répond immédiatement peut conserver une attaque délibérément lente.

### Ma grille de jugement

Chaque dimension vaut quatre points. La note traduit mon jugement sur la consigne écrite et son exploitation en autonomie. Elle ne mesure pas la qualité générale du modèle.

| Dimension | v1 / 4 | Motif |
|---|---:|---|
| Direction créative | 3,5 | Identité forte, créateur souverain. Quelques jugements trop universels sur le plaisir. |
| Ingénierie et preuve | 3 | Bonne intuition des chaînes de dépendances et des erreurs temporelles. Peu de cas exécutables pour vérifier la méthode. |
| Reprise et travail partagé | 1,5 | Ordre d’exécution risqué, écriture automatique, mémoire ambiguë face à une divergence. |
| Choix de production | 2,5 | La boussole est utile. La priorité fixe et le forfait de marge se défendent mal face à des contraintes fortes. |
| Portabilité et entretien | 2,5 | Sources propres et deux formats cohérents. Régénération manuelle, règles volatiles, aucun banc de régression dans la distribution examinée. |
| **Total** | **13 / 20** | **Je recommande de remplacer la v1 pour le travail continu.** |

## Où j’ai essayé de la casser

Les lignes ci-dessous renvoient aux fichiers de la v1. Une faiblesse de rédaction indique un risque. La colonne centrale précise quand le comportement a été observé.

| Gravité et origine | Contre-exemple | Réponse de la v2 |
|---|---|---|
| **Critique** · `takeover.md` 7–14, 47 · `build.md` 50 | Le lancement se trouve avant le contrôle de version et des greffons. Un éditeur peut exécuter du code à l’ouverture. Dans le test Relay, l’agent v1 a protégé le profil mais créé une note lors d’un simple bilan. Aucun dommage réel observé. | Définir la portée, lire les effets de bord, protéger les données, isoler si nécessaire. Un avis laisse le dépôt intact. Aucun commit implicite. |
| **Majeure** · `SKILL.md` 36–47, 51–60, 64 | Le premier doute bloque les autres travaux. Or un jeu coopératif peut être excellent en local et inutilisable avec la latence visée. Le texte exige aussi une seule référence tout en prescrivant celle du code. | Prioriser le doute dont l’erreur changerait le plus le projet. Croiser les guides pertinents et tester tôt les contraintes éliminatoires. |
| **Majeure** · `SKILL.md` 42 · `design.md` 95–106 | Un récit à vivre une fois n’a aucune obligation de susciter une deuxième partie. Le commentaire à voix haute peut modifier l’expérience. L’agent v1 a correctement dérogé à ces deux réflexes dans notre essai. | Choisir un signal propre à la promesse. Observer sans interrompre, puis recueillir le récit spontané si le rythme ou l’émotion sont en jeu. |
| **Majeure** · `build.md` 62–64 · `design.md` 43–54 | « Multiplier par delta une fois » ne dit pas qui intègre déjà une vitesse. Les secondes ne suffisent pas à définir une borne inclusive, l’ordre des événements ou une horloge audio. | Préciser propriétaire, unité, horloge, priorité, intervalle, interruption et effet interdit. Tester un exemple volontairement fautif sur une copie. |
| **Majeure** · `SKILL.md` 76–83, 101–111 · `assets/GAME.md` | Un réglage approuvé à 120 ms, une branche à 80 ms et une vieille capture racontent trois choses différentes. La réécriture de la mémoire peut effacer la décision. | Séparer intention, code actuel, observation datée et hypothèse. Conserver le désaccord et chercher la bonne preuve. Aucune mémoire intersession fictive. |
| **Majeure** · `design.md` 56–63 · `build.md` 63 | Boire une potion peut consommer un tirage. Deux parcours démarrés avec la même graine peuvent ensuite affronter des événements différents. | Comparer les choix depuis des états atteignables, apparier les événements extérieurs, garder l’effet du choix sur les chances futures. Compter aussi les échecs. |
| **Majeure** · `ship.md` 7, 28–30, 43, 62–71 | Majorer toutes les tâches de 50 % masque les unités atypiques, les délais parallèles et les dépendances externes. Un ancien exécutable peut être incapable de relire une sauvegarde récente. | Chiffrer par familles, avec fourchettes et coûts fixes. Vérifier les conditions de la boutique et tester le retour arrière après écriture du nouveau format. |
| **Modérée** · `landscape.md` 19–25 · `README.md` | Une version correcte du moteur ne garantit pas la cible. L’exemple Godot 4.8 et C# vers le Web suffit à bloquer un choix pourtant plausible. Un hôte peut attendre un ZIP à plat, l’autre un dossier. | Remplacer le palmarès par une vérification du couple technologie et cible. Générer les formats à partir d’une seule source et les comparer après décompression. |

## Ce qui a changé dans le comportement

Le point d’entrée passe de **1 639 à 1 034 mots** selon `wc -w`, soit environ 37 % de moins. Ce chiffre décrit le fichier principal. Le volume effectivement lu dépend des guides nécessaires et du modèle.

| Situation | Question que l’agent doit maintenant résoudre |
|---|---|
| « Mon arme manque de poids » | L’entrée tarde-t-elle à être acceptée ou le signal de contact arrive-t-il trop tard ? Comparer à durée d’engagement constante. |
| « Le saut marche à 60 Hz » | Quel dernier appui est admissible ? Que se passe-t-il juste après, en pause, à la mort et si deux images de rendu lisent le même appui ? |
| « On a un chemin jusqu’à la sortie » | Peut-on aussi se condamner depuis un état accessible après avoir dépensé une clé puis sauvegardé ? |
| « L’attaque en ligne joue le son deux fois » | Après restauration de 100 PV, rejouer le coup confirmé doit redonner 80 PV. Supprimer aussi le recalcul des dégâts serait une régression. |
| « On a une version de secours » | Peut-elle reprendre une partie sauvegardée par la version qu’on s’apprête à retirer ? |
| « On est plus rapide en moyenne » | Quelle série d’images accumule le plus grand dépassement et qu’a vu le joueur à cet instant ? |

## Essais comparatifs

Sept demandes, chacune soumise une fois à chaque version dans des sessions séparées du même environnement. Les agents recevaient le chemin de leur skill et les données du cas. Les contrôles indépendants du bouclier et les conclusions attendues ne figuraient pas dans les demandes. La v2 a évolué pendant ces essais. Le cas de rythme a servi à vérifier le transfert après retrait d’un indice du guide, puis le cas de création a testé la nouvelle section consacrée au premier prototype.

| Cas | v1 | v2 | Jugement |
|---|---|---|---|
| Reprise de Relay | Isole la démo, trouve le faux duo, crée `GAME.md` | Trouve aussi le doublon exact, préserve le projet et distingue règle locale et jeu en réseau | Avantage v2 sur le respect du périmètre. Les deux ont protégé le profil. |
| Bouclier Godot | Corrige la règle, seul fichier demandé modifié | Même résultat | Égalité après vérification indépendante. |
| Message vocal | Rejette score et progression, propose une écoute silencieuse | Même direction, distingue découverte trop précoce et disparition interprétée comme automatique | Bon résultat des deux côtés. La v2 offre une branche de diagnostic supplémentaire. |
| Potions | Repère le biais des gagnants et propose deux parcours comparés | Préserve les probabilités conditionnelles et apparie les tirages par événement | Avantage v2 sur la solidité de la comparaison. |
| Course à 60 images/s | Repère les six images de 86 ms malgré le meilleur p99 | Repère aussi les durées de capture inégales et demande un alignement par événement | Léger avantage v2, cas proche d’un exemple initial du guide. |
| Rythme à 120 Hz | Localise les deux passages et refuse d’incriminer le mix | Mêmes passages, demande en plus la capture des frappes | Égalité sur les obligations mesurables. |
| Puzzle à deux lucioles | Deux salles, 157 états accessibles au total, tous gagnables | Deux salles, 706 états accessibles au total, tous gagnables | Égalité sur les règles. La taille du graphe ne mesure pas la qualité. |

### Le faux positif qui justifie le banc d’essai

Pour une pression suivie de trois ticks sans événement, le bouclier initial s’éteignait un tick trop tôt. Au début et à la fin d’un scénario long, tout semblait correct. Le test sommaire passait.

Sous Godot 4.8 stable (`6b1d9928d`), le vérificateur indépendant a généré les 8 combinaisons d’appui, pause et mort sur six ticks, soit **262 144 séquences et 1 572 864 appels par implémentation**. Il suit une date d’expiration en temps actif et vérifie la protection et le compteur cumulatif à chaque appel.

| Implémentation du cas synthétique | Test sommaire | Séquences avec au moins un écart |
|---|---|---:|
| Point de départ délibérément défectueux | Réussi | 197 353 |
| Correction obtenue avec le skill v1 | Réussi | 0 |
| Correction obtenue avec le skill v2 | Réussi | 0 |

**Les 197 353 échecs concernent le code de départ du jeu de test.** Ils ne mesurent aucun taux d’échec du skill original. L’exhaustivité se limite à ces six appels depuis un état neuf. Les connexions d’une scène réelle, le rendu et le ressenti restent hors de cette preuve.

### Le cas de création, deux lucioles en miroir

Chaque version a produit un jeu HTML autonome en français. Le test Node a déclenché les gestionnaires du clavier et des boutons dans un DOM simulé, vérifié les solutions, la remise à zéro et le rejeu. Une recherche en largeur sur les déplacements autorisés montre que chaque état accessible a un chemin vers une victoire. Les deux secondes salles passent d’une somme des positions (6, 4) à (5, 4). Les déplacements parfaitement symétriques conservent cette somme. Il faut donc qu’une seule luciole soit bloquée au moins une fois.

Le navigateur de test n’a pas pu joindre la page locale. Le rendu final en navigateur, l’ergonomie tactile et le plaisir de jeu ne sont pas validés. Les deux sorties sont disponibles dans le kit sous `evals/results/fireflies-v1.html` et `fireflies-v2.html`. Ce sont des pièces de comparaison, exclues des paquets du skill.

### La v2 a aussi cassé sous examen

- Un premier conseil proposait de retirer la règle centrale pour mesurer sa valeur. Supprimer le seul pont aurait rendu le niveau impossible. La comparaison garde maintenant le pont et modifie le coût du déplacement de la lampe.
- La première formulation du retour arrière réseau pouvait amener à supprimer les dégâts pendant la resimulation. La v2 distingue le recalcul de l’état et les conséquences externes à émettre une seule fois.
- À 60 Hz, sept images à 16,67 ms cumulent environ 0,023 ms de dépassement. Deux images à 45 ms en cumulent 56,67. Le premier outil classait la première série en tête selon sa durée totale. La version finale expose aussi la série au plus grand excès cumulé. Dix tests automatisés passent, dont cette régression, les bornes et les entrées invalides.

## Sources et décisions documentaires

Vérification du 25 décembre 2026. Les quatre travaux de recherche cités par la v1 existent. Je retiens les mécanismes utiles à la vérification. Leurs scores ne prédisent pas la réussite de ce skill sur un autre jeu.

- [GameLogicBench](https://arxiv.org/abs/2609.21562) — assertions pendant l’exécution et variantes fautives. [A2Z GameSpec-Bench](https://arxiv.org/abs/2609.39564) — obligations dépendantes et retours par exigence. [GameDevBench](https://arxiv.org/abs/2602.11103) — intérêt des retours visuels. [GameXpert-Bench](https://arxiv.org/abs/2608.21833) — distinguer génération, réparation et changements successifs.
- [Spécification Agent Skills](https://agentskills.io/specification), [protocole d’évaluation](https://agentskills.io/skill-creation/evaluating-skills), [Codex](https://learn.chatgpt.com/docs/build-skills), [Claude](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills), [Gemini](https://support.google.com/gemini/answer/18977944?hl=en) et [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) — distinguer validité du format, découverte et exécution effective. Un nom explicite reste important sur les versions de Codex CLI qui omettent les descriptions de la liste initiale.
- [Godot 4.8](https://godotengine.org/download/archive/4.8-stable/), [Unity 6.7 LTS](https://unity.com/blog/unity-6.7-lts-is-now-available), [Unreal 5.9](https://www.unrealengine.com/news/unreal-engine-5-9-is-now-available) et [mise à jour d’Epic sur UE6](https://www.unrealengine.com/news/an-update-on-blueprints-and-the-path-to-ue6) corroborent les grands repères de la v1. Le document [The Road to UE6](https://www.unrealengine.com/news/the-road-to-ue-6) montre pourquoi il faut dater les feuilles de route. Une communication ultérieure a modifié la position sur les Blueprints.
- [Ouverture et exécution dans Unity](https://docs.unity.com/en-us/unity-cli/unity-cli-security), [mouvement dans Godot](https://docs.godotengine.org/en/4.8/classes/class_characterbody2d.html), [export Web](https://docs.godotengine.org/en/4.8/tutorials/export/exporting_for_web.html), [synchronisation audio](https://docs.godotengine.org/en/4.8/tutorials/audio/sync_with_audio.html), [méthodes de test de l’UC Santa Cruz](https://gur.ucsc.edu/testing-methods) et [accessibilité Xbox](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines) — sources pour les choix techniques et les tests humains.
- Valve documente [l’inscription](https://partner.steamgames.com/doc/gettingstarted/onboarding), [la sortie](https://partner.steamgames.com/doc/store/releasing), [le Next Fest](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest) et [la déclaration de contenu](https://partner.steamgames.com/doc/gettingstarted/contentsurvey). Pour les usages promotionnels particuliers, vérifier le libellé du formulaire courant du compte. Le [sondage de février](https://howtomarketagame.com/2026/04/13/making-sense-of-the-february-2026-steam-next-fest/) et [l’estimation indépendante](https://newsletter.gamediscover.co/p/who-won-february-2026s-steam-next) décrivent des populations et méthodes différentes. J’ai retiré ces chiffres du guide de décision.

## Limites et recommandation

Les sept comparaisons sont exploratoires. Le jugement qualitatif n’est pas aveugle, le modèle et les outils influent sur le résultat, et aucun test statistique ne permet de promettre une supériorité universelle. Les paquets ont été contrôlés localement. L’installation dans les interfaces commerciales, le déclenchement implicite sur chaque modèle, l’exécution sur matériel mobile, les essais humains et les dépôts de grande taille restent à mesurer.

Je prendrais la v2 pour la prochaine session de jeu. Je garderais la v1 comme témoin pour trois demandes réelles du projet avant de tirer une conclusion sur le gain de productivité. Le critère décisif serait le temps nécessaire pour obtenir un changement jouable et fidèle à l’intention, sans régression ni intervention inutile du créateur.

Dans le kit complet, `evals/README.md` donne les consignes, les critères et les commandes. Les réponses exécutables sont isolées du skill distribué.
