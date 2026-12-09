# Web Nova

Studio digital premium basé à Lubumbashi, RDC, spécialisé dans la conception d'expériences e-commerce pour les boutiques et marques ambitieuses.

## Technologie

- HTML5, CSS3 et JavaScript natif : aucun serveur ni compilation.
- GitHub Actions pour publier automatiquement sur GitHub Pages.
- Scène 3D WebGL avec Three.js chargée à la demande, avec repli visuel si WebGL ou le CDN est indisponible.
- Animations cinématiques et progression du défilement.
- Showroom autonome avec recherche, filtres, panier et commande simulée.
- Espace marchand avec suivi des commandes, ventes simulées et catalogue.
- Stockage local du navigateur pour relier showroom et dashboard sur le même appareil.

## Pages

- `index.html` — présentation du studio et aperçu de l'expérience.
- `showroom.html` — boutique interactive Atelier Noir.
- `dashboard.html` — espace marchand de démonstration.
- `assets/css/` — styles et responsive.
- `assets/js/` — interactions des pages.
- `docs/ROADMAP.md` — état du projet, configuration restante et limites.

## Contact WhatsApp
Le lien de contact est préparé dans `assets/js/whatsapp.js`. Renseigner le numéro officiel au format international (chiffres uniquement) avant publication. Aucun numéro n'est inventé.
- `design/`, `showroom/`, `dashboard/`, `docs/` — documentation et cadrage du projet.

## Direction visuelle et photographies

- Le showroom Atelier Noir utilise des photographies de produits issues d'Unsplash, avec les crédits des photographes et le lien vers la licence affichés dans la page.
- Les images sont chargées depuis le CDN Unsplash : une connexion Internet est nécessaire pour les afficher.
- Les visuels illustrent l'univers et les catégories de la boutique. Ils ne garantissent pas que les objets photographiés correspondent exactement aux références fictives, aux descriptions ou aux prix de la démonstration.
- Les noms, caractéristiques commerciales, variantes et tarifs du catalogue restent des données fictives de présentation.

## Publication

Le workflow `.github/workflows/pages.yml` déploie le contenu statique à chaque push sur `main`. Vérifier son exécution dans l'onglet **Actions**. Si GitHub demande une activation initiale, ouvrir **Settings → Pages**, choisir **GitHub Actions** comme source, puis relancer le workflow.

## Tester le parcours

1. Ouvrir `showroom.html`.
2. Rechercher ou filtrer des produits, puis les ajouter au panier.
3. Confirmer une commande de démonstration.
4. Ouvrir `dashboard.html` dans le même navigateur et vérifier la commande et les indicateurs.

## Limites

Les produits, prix et commandes sont fictifs. Les commandes sont enregistrées uniquement dans le stockage local du navigateur : elles ne sont ni centralisées ni partagées entre appareils ou visiteurs. Il n'y a pas de compte sécurisé, de gestion de stock serveur, ni de paiement réel. Ces fonctions nécessiteront un backend ou un service externe.

Le site est une démonstration statique évolutive. La scène 3D du hero utilise Three.js via CDN et reste décorative. La gestion complète du catalogue et les intégrations de paiement restent des étapes de développement distinctes.
