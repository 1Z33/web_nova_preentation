# Web Nova

Expérience digitale premium de présentation et de démonstration de boutiques e-commerce.

## Objectif

Présenter les services Web Nova à travers une expérience immersive, un showroom e-commerce interactif et une démonstration d'espace marchand.

## Structure du projet

- `design/` — direction artistique, identité visuelle, règles UI et références.
- `showroom/` — boutique fictive interactive : catalogue, fiches produits, panier et commande simulée.
- `dashboard/` — espace marchand de démonstration avec données fictives.
- `docs/` — vision produit, parcours utilisateur et décisions techniques.

## Stack cible

- Next.js App Router
- TypeScript
- Tailwind CSS
- GSAP / ScrollTrigger pour les séquences de défilement
- Framer Motion pour les interactions ciblées, si nécessaire

## Démarrage

Le socle applicatif sera initialisé dans une étape dédiée. Une fois le projet configuré :

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Principes

- Direction artistique premium, éditoriale et cohérente.
- Responsive, avec priorité à l'expérience mobile.
- Animations fluides, sans sacrifier les performances.
- Respect de `prefers-reduced-motion`.
- Toute donnée, boutique, commande et statistique de démonstration doit être explicitement fictive.
- Les parcours WhatsApp et les moyens de paiement seront adaptés au contexte commercial de chaque client.

## Parcours cible

1. Introduction cinématique de Web Nova.
2. Présentation du problème et de la transformation digitale.
3. Découverte des univers de boutiques.
4. Exploration du showroom interactif.
5. Découverte du tableau de bord marchand.
6. Présentation du portfolio et du processus de réalisation.
7. Prise de contact et demande de projet.
