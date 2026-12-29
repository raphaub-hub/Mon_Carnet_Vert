# Mon carnet vert

Appli web installable sur téléphone : on y liste les plantes de son jardin, elle donne le calendrier d'entretien idéal et le répartit sur ses disponibilités.

- `npm ci`, puis `npm run dev`, `npm test`, `npm run build` (sortie : `dist/`, à servir en HTTPS)
- `npm run build:demo` : page d'essai en un seul fichier, avec un jardin d'exemple et sans Pl@ntNet

**Adresse : https://raphaub-hub.github.io/Mon_Carnet_Vert/** (sur le téléphone, menu du navigateur puis « Installer l'application »)

## Repères
- `src/catalog.ts` : périodes et fréquences par plante, avec leur source. Celles marquées `usage` n'ont pas de source citée et sont à relire.
- Quand un soin change au catalogue, augmentez `CATALOG_V` et donnez ce numéro (`v`) aux tâches nouvelles : « Mon jardin » propose alors la mise à jour des plantes déjà ajoutées (`src/refresh.ts`), sans toucher aux périodes modifiées à la main ni aux tâches supprimées.
- `src/planner.ts` : répartition sur les disponibilités. Une tâche non cochée reste ouverte, donc se reporte d'elle-même ; ce qui ne tient nulle part ressort dans « À caser ».
- Les fréquences (« Tous les 2 à 3 ans ») sont de simples textes : l'appli propose la tâche chaque année, avec un bouton « Pas cette année ».
- Les données restent sur le téléphone (IndexedDB). Sauvegarde et restauration dans Mon jardin, Réglages.

## Recherche par photo
Chaque utilisateur met sa propre clé Pl@ntNet dans les réglages. Dans le compte Pl@ntNet, cocher « expose my API key » et déclarer l'origine `https://raphaub-hub.github.io` (sans le nom du dépôt).

## Mise en ligne
`.github/workflows/pages.yml` publie sur GitHub Pages à chaque envoi sur `main` (source « GitHub Actions » à choisir dans les réglages Pages du dépôt).
