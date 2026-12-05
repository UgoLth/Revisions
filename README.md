# Révisions AOT5121

Le projet est prêt à être poussé dans un dépôt Git et déployé sur GitHub Pages, Vercel ou Netlify. Voir le [guide de mise en ligne](DEPLOIEMENT.md) pour les commandes et les réglages. Node.js 24 est utilisé par le déploiement automatique.

Application personnelle en français, React + TypeScript + Vite. Sans compte applicatif, serveur métier, base de données ni appel à une IA.

## Utilisation locale

Installer Node.js 22.12+ ou 24 puis exécuter dans ce dossier :

```powershell
npm.cmd ci
npm.cmd run dev
```

Ouvrir l’adresse affichée. Sur cet ordinateur, les dépendances sont déjà installées : un double-clic sur `Lancer.cmd` démarre le serveur et ouvre l’application. Garder sa fenêtre ouverte pendant l’utilisation locale. Pour une compilation à héberger : `npm.cmd run build`. Le dossier `dist` contient le site statique. `npm.cmd run preview` permet de vérifier cette version.

## Contenu

- 400 QCM par chapitre : 70, 85, 75, 80 et 90 questions.
- 40 questions transversales.
- 10 cas de six étapes, indépendantes pour la notation.
- Trois difficultés : fondamentaux, application, analyse.
- Chaque question fournit réponses, explication, section et lien Notion.

Les fichiers utilisables et modifiables sont dans `public/data/*.json`. `scripts/generate-content.mjs` est la source éditoriale de la banque initiale : l’exécuter remplace les JSON. Pour conserver des modifications directes dans les JSON, ne pas relancer ce générateur. Le build normal ne le lance pas.

Les supports Notion sont des supports personnels de préparation, pas des notes officielles du professeur. Des questions nouvelles appliquent les notions dans d’autres contextes.

## Notation et progression

Un point par question, sans pénalité. En choix multiple : toutes les bonnes réponses et aucune autre. La note est ramenée sur 20. Les propositions sont mélangées sans modifier leurs identifiants. Les cas conservent leur ordre. Les corrections apparaissent à la fin ; les réponses restent modifiables avant validation.

La progression et la séance en pause sont conservées dans `localStorage` sous `aot5121-v1`. L’historique garde les 200 dernières séances ; les statistiques par question sont conservées au-delà. Les réglages permettent l’export/import JSON et l’effacement confirmé. La progression n’est pas synchronisée entre navigateurs ou appareils. La supprimer dans le navigateur la fait perdre sans copie exportée.

## Installation et hors connexion

Le build génère un service worker avec cache versionné du site et de tous les fichiers de questions. Après un premier chargement et l’installation de ce cache, les révisions fonctionnent hors connexion. Un accès initial à l’hébergement est nécessaire. Le manifeste permet l’ajout à l’écran d’accueil selon le navigateur ; aucune publication App Store ou Play Store n’est nécessaire.

## Vérification

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run check:dist
```

Les tests vérifient la structure des 500 exercices, les filtres, la notation stricte, la sauvegarde, l’import et la reprise. Un test React dans un DOM simulé parcourt un quiz, la pause/reprise, les corrections, un cas complet et le dialogue de sauvegarde. Ces tests ne remplacent pas un contrôle visuel dans les navigateurs ni une relecture pédagogique. Le contenu n’utilise pas d’informations externes nécessaires à la résolution des questions.

Le contrôle `check:dist` vérifie les ressources compilées, le manifeste, les banques et les réponses du service worker hors connexion. Les chemins fonctionnent à la racine d’un domaine ou sous le nom du dépôt GitHub Pages. Le cache est isolé par chemin d’hébergement.
