# RK Business — Parfumerie

Vitrine responsive de la collection RK Business, construite avec Next.js,
React et TypeScript.

## Développement

```bash
npm install
npm run dev
```

Vérifications disponibles :

```bash
npm run lint
npm run build
```

## Collection et visuels

- Les fiches et familles olfactives sont définies dans `src/data/products.ts`.
- Les photographies sont stockées localement dans `public/images/products/`.
  Remplacez un fichier en conservant son nom pour actualiser son visuel.
- Les photographies Unsplash sont des visuels de démonstration : remplacez-les
  par les photos des références réellement vendues. Elles sont utilisées selon
  la [licence Unsplash](https://unsplash.com/license).

La collection est filtrable par famille. Sur mobile, les produits défilent
horizontalement dans leur section, sans empêcher le défilement vertical du site.
