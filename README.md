# Web Nova

Studio digital premium basé à Lubumbashi, RDC, spécialisé dans la conception d'expériences e-commerce pour les boutiques et marques ambitieuses.

## Technologie

- HTML5, CSS3 et JavaScript natif.
- Aucun serveur ni étape de compilation nécessaire.
- Animations d'apparition avec Intersection Observer.
- Démonstration de panier et de commande exécutée dans le navigateur.
- Mise en page responsive et prise en compte de `prefers-reduced-motion`.

## Lancer le projet

Ouvrir simplement `index.html` dans un navigateur, ou utiliser l'aperçu local de VS Code.

## Publier sur GitHub Pages

1. Ouvrir **Settings** dans le dépôt GitHub.
2. Aller dans **Pages**.
3. Dans **Build and deployment**, choisir **Deploy from a branch**.
4. Sélectionner la branche `main` et le dossier `/ (root)).
5. Enregistrer. GitHub Pages publiera le site à partir de `index.html`.

Le dépôt est prêt pour une publication statique. L'activation effective de GitHub Pages reste à faire dans les paramètres du dépôt si elle n'est pas déjà activée.

## Structure

- `index.html` — page d'accueil et showroom de démonstration.
- `assets/css/styles.css` — identité visuelle, responsive et animations.
- `assets/js/main.js` — navigation, panier et simulation de commande.
- `design/` — direction artistique et identité.
- `showroom/` — spécification du showroom complet.
- `dashboard/` — spécification de l'espace marchand.
- `docs/` — documentation du projet.

## Limites de la démonstration

Les produits, prix, ventes et commandes sont fictifs. La commande simulée met à jour le dashboard dans la page ouverte, mais n'est pas enregistrée sur un serveur et n'est pas partagée entre plusieurs appareils ou visiteurs. Les comptes sécurisés, les paiements réels, la gestion multi-utilisateur et la persistance centralisée nécessiteront un backend ou un service externe.

## Direction produit

Web Nova conserve son ambition : présentation cinématique, univers de boutiques distincts, showroom interactif, dashboard marchand, portfolio et parcours de contact. Le choix d'une architecture statique concerne le mode de publication, pas la direction créative du produit.
