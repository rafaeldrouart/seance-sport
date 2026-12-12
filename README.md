# Séance du jour

Application web installable (PWA) de suivi de musculation. Fichiers statiques, aucune dépendance, aucune donnée envoyée : tout reste dans le navigateur du téléphone.

## Mise en ligne sur GitHub Pages

1. Crée un dépôt et dépose-y tout le contenu de ce dossier (à la racine).
2. Settings > Pages > Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. Ouvre l'adresse `https://<utilisateur>.github.io/<depot>/` dans Chrome sur le téléphone.
4. Menu ⋮ > « Installer l'application ».

## Mise à jour

Remplace les fichiers, puis change la valeur de `CACHE` dans `sw.js` (par exemple `seance-du-jour-2`). L'app installée prend la nouvelle version à l'ouverture suivante.
