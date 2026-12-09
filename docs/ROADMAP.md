# Web Nova — feuille de route

## Expérience et parcours client
- Page de présentation premium, navigation et animations de révélation.
- Scène 3D WebGL chargée à la demande, avec repli si WebGL ou le CDN est indisponible.
- Showroom Atelier Noir : huit produits fictifs, recherche, filtres, fiches, variantes, panier et commande simulée.
- Formulaire de qualification d’un projet (activité, besoin, budget et détails) qui prépare un message WhatsApp.
- Contact WhatsApp direct depuis les pages publiques.

## Espace marchand de démonstration
- Indicateurs calculés depuis les commandes présentes dans le navigateur.
- Filtrage des commandes par statut et mise à jour du statut.
- Export CSV des commandes de démonstration.
- Ajustement local des quantités de stock pour illustrer une interface de gestion.
- Synchronisation showroom/dashboard via localStorage, uniquement sur le même navigateur et la même origine.

## Avant une présentation commerciale réelle
- Remplacer les produits, photographies, descriptions, prix et stocks fictifs par ceux du commerçant.
- Vérifier le numéro WhatsApp et les coordonnées commerciales.
- Tester les formulaires, le parcours de commande et l’affichage sur Android et ordinateur.
- Vérifier les performances, l’accessibilité, les liens et les droits des images.
- Présenter les données fictives comme telles et ne pas promettre de résultats commerciaux garantis.

## Hors périmètre de cette démo statique
Les commandes et stocks ne sont pas centralisés. localStorage est propre à un navigateur/appareil et les visiteurs ne partagent pas leurs données. Il n’y a ni comptes, ni authentification, ni rôles, ni inventaire serveur, ni paiement ou livraison réels. Les statuts modifiés et exports CSV ne constituent pas une gestion opérationnelle. Ces fonctions nécessiteront un backend sécurisé, une base de données, des sauvegardes et des intégrations adaptées aux moyens de paiement et de livraison retenus.
