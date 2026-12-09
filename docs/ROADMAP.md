# Web Nova — feuille de route

## Déjà présent dans la démonstration
- Page de présentation et navigation entre les pages.
- Showroom Atelier Noir : catalogue, recherche, filtres, fiches produit, panier et commande fictive.
- Espace marchand : commandes et indicateurs de démonstration.
- Synchronisation showroom/dashboard via localStorage sur le même navigateur.
- Animations de révélation, progression du scroll et scène décorative Canvas.
- Scène 3D WebGL du hero (Three.js, chargement à la demande).

## À configurer avant une présentation commerciale réelle
- Remplacer les produits, photos, descriptions et tarifs fictifs par ceux du commerçant.
- Ajouter le vrai numéro WhatsApp de Web Nova et le domaine final.
- Tester la publication GitHub Pages dans Actions.
- Tester sur plusieurs Android et navigateurs.
- Valider les crédits et droits des images choisies.

## Hors périmètre de cette démo statique
Les commandes ne sont pas centralisées : localStorage est propre à un navigateur/appareil. Il n'y a ni comptes, ni authentification, ni inventaire partagé, ni paiement réel. Ces fonctions demanderont un backend sécurisé et des intégrations de paiement.
