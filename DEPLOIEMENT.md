# Mettre Révisions en ligne

Le dossier racine du dépôt doit contenir `package.json`, `src`, `public` et `.github` : utiliser le contenu de `revision-aot5121`, pas le dossier parent `Revisions` qui contient aussi des caches locaux.

## 1. Envoyer le projet sur GitHub

Créer sur GitHub un dépôt vide, par exemple `revision-aot5121`, sans ajouter de README, licence ou `.gitignore`.

Depuis le dossier du projet déjà préparé et commité, remplacer l’adresse ci-dessous par celle du dépôt :

```powershell
git remote add origin https://github.com/TON-COMPTE/revision-aot5121.git
git push -u origin main
```

Si tu pars du ZIP des sources, initialise d’abord un dépôt dans le dossier extrait :

```powershell
git init -b main
git add .
git commit -m "Initial revision app"
```

Puis ajouter `origin` et pousser avec les deux commandes précédentes. L’authentification GitHub est gérée par Git ; aucun jeton ne doit être ajouté aux fichiers du projet. Si `origin` existe déjà, vérifier `git remote -v` avant de le remplacer.

## 2. Publier sur GitHub Pages

Le workflow `.github/workflows/pages.yml` est fourni. Après chaque push sur `main`, il installe les dépendances, lance les tests, compile, vérifie le paquet et déploie `dist`. Les pull requests sont testées sans déploiement.

Après le premier push :

1. Ouvrir le dépôt GitHub puis **Settings → Pages**.
2. Sous **Build and deployment → Source**, sélectionner **GitHub Actions**.
3. Dans **Settings → Secrets and variables → Actions → Variables**, créer la variable de dépôt `ENABLE_PAGES` avec la valeur `true` pour activer la publication. Sans cette variable, le code est vérifié mais aucun site n’est publié.
4. Dans **Actions**, ouvrir **Vérifier et déployer sur GitHub Pages**, puis **Run workflow** sur `main`.
5. Récupérer l’adresse dans le résultat du déploiement ou dans **Settings → Pages**.

L’adresse habituelle est `https://TON-COMPTE.github.io/revision-aot5121/`. Le nom du dépôt est détecté automatiquement : les questions, icônes et le mode hors connexion fonctionnent sous ce sous-chemin. Un dépôt nommé `TON-COMPTE.github.io` utilise automatiquement `/`.

Pour un domaine personnalisé à la racine, retirer l’étape « Déterminer le chemin du site », définir `BASE_PATH: /` dans `jobs.build.env`, puis configurer le domaine dans GitHub Pages.

GitHub Pages est disponible pour les dépôts publics avec GitHub Free ; les dépôts privés demandent une offre compatible. Le site Pages sera accessible sur Internet : la banque de questions est distribuée avec l’application. La progression personnelle reste dans le navigateur ; elle n’est ni dans le dépôt ni envoyée à GitHub. Les liens Notion ne changent pas les permissions des pages d’origine.

Références : [guide Vite](https://vite.dev/guide/static-deploy.html#github-pages), [configuration GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Autres hébergeurs

`vercel.json` et `netlify.toml` sont prêts pour une importation du dépôt dans Vercel ou Netlify.

| Paramètre | Valeur |
| --- | --- |
| Racine du projet | Dossier contenant `package.json` |
| Node.js | 24 |
| Installation | `npm ci` |
| Compilation | `npm run build` |
| Dossier publié | `dist` |
| `BASE_PATH` | Non définie, ou `/` pour un domaine à la racine |

Aucune clé API ou variable secrète n’est nécessaire. Le dossier `.openai` conservé dans ce checkout sert à l’hébergement ChatGPT existant ; il n’intervient pas dans ces déploiements et est exclu des archives de sources créées par `git archive`.

## Vérifier un déploiement en local

Installer Node.js 24, puis lancer depuis le dossier du projet :

```powershell
npm ci
npm test
npm run build
npm run check:dist
npm run preview
```

Sous PowerShell, si la politique bloque `npm.ps1`, utiliser `npm.cmd` à la place de `npm`. `preview` sert à vérifier localement `dist`, pas à héberger le site en production.

Pour tester un sous-chemin GitHub Pages dans PowerShell :

```powershell
$env:BASE_PATH = '/revision-aot5121/'
npm run build
npm run check:dist
npm run preview
Remove-Item Env:BASE_PATH
```

Dans ce cas, ouvrir `http://127.0.0.1:4173/revision-aot5121/`. Fermer le serveur avant de supprimer la variable de la session.

## Sauvegarde lors du changement d’adresse

L’accès depuis n’importe où ne synchronise pas les résultats entre appareils : utiliser l’export/import pour les transférer. Un nouveau domaine ou une suppression des données du navigateur crée également une nouvelle sauvegarde locale. Exporter sa progression depuis l’ancienne adresse avant de migrer, puis importer le fichier sur la nouvelle.

Le fonctionnement hors connexion demande un premier chargement et l’installation du cache sur le nouvel hébergement. HTTPS ou `localhost` est nécessaire. Le manifeste permet l’ajout à l’écran d’accueil selon le navigateur.
