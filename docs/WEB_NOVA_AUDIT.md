# Audit technique — Web Nova

Date : 9 décembre 2026  
Dépôt : `1Z33/web_nova_preentation`  
Branche de cadrage : `feat/immersive-marketing-experience`  
Périmètre : page d'accueil, chapitre cinématique, scène 3D, showroom, espace marchand et documentation existante.

## 1. Résumé exécutif

Web Nova dispose déjà d'une base front-end exploitable pour construire une expérience marketing immersive. Le projet est un site statique HTML/CSS/JavaScript, publié par GitHub Actions sur GitHub Pages. Il utilise Three.js chargé dynamiquement depuis un CDN, des animations pilotées par le scroll, un showroom interactif et un espace marchand de démonstration.

La priorité n'est donc pas de repartir de zéro. Il faut conserver les fondations robustes et remplacer progressivement le récit actuel — principalement centré sur l'identité de marque — par un parcours de projection commerciale destiné aux propriétaires de boutiques.

## 2. Éléments vérifiés

| Zone | État observé | Conséquence |
|---|---|---|
| Page d'accueil | `index.html`, sections Hero, Vision, Univers, Expérience, Méthode et Contact | Structure éditoriale à réorganiser autour du parcours marketing |
| Cinématique | `assets/css/cinematic.css` et `assets/js/cinematic.js` | Barre de progression, chapitres, révélation et profondeur au scroll réutilisables |
| Scène 3D | `assets/js/hero-3d.js` | Three.js chargé à la demande ; sculpture abstraite, halos, particules et caméra liée au scroll |
| Showroom complet | `showroom.html`, scripts et styles dédiés | Recherche, filtres, fiches produits, variantes, panier et commande fictive déjà présents |
| Espace marchand | `dashboard.html` et scripts dédiés | Commandes, statuts, indicateurs, export CSV et stock de démonstration |
| Contact | `assets/js/whatsapp.js` et formulaire de projet | Base de conversion WhatsApp existante |
| Publication | Workflow GitHub Actions documenté dans le README | Déploiement statique déjà prévu |
| Feuille de route | `docs/ROADMAP.md` | Limites de la démonstration clairement documentées |

## 3. Analyse de la page et du récit existants

La page d'accueil présente aujourd'hui :
1. Un hero de studio : « Votre univers. Sans frontières. »
2. Une scène cinématique de trois chapitres : identité, expérience, mouvement.
3. Une vision de la boutique au-delà de sa vitrine.
4. Des univers de commerce.
5. Un aperçu de boutique avec trois produits.
6. Un aperçu du dashboard marchand.
7. Une méthode et un formulaire de contact.

La scène de scroll actuelle occupe environ trois hauteurs d'écran et pilote trois chapitres. Elle est accompagnée d'une sculpture abstraite Three.js. La logique de progression, l'activation des chapitres, le compteur et les états de visibilité sont des éléments intéressants à réutiliser.

## 4. Écarts par rapport au nouvel objectif marketing

- Le récit ne part pas assez explicitement de la réalité quotidienne du commerçant.
- Le problème de découverte des produits, de disponibilité de l'information et de prise de commande à distance n'est pas encore démontré par une histoire progressive.
- Le visiteur ne peut pas encore personnaliser une maquette avec le nom, le secteur et les produits de sa propre boutique.
- Le simulateur de ventes paramétrable n'est pas présent sur la page d'accueil.
- La scène 3D actuelle est décorative et abstraite ; elle ne représente pas encore une boutique physique qui évolue vers une vitrine digitale.
- Le passage entre la découverte, l'essai du showroom, la projection commerciale et le contact peut être mieux orchestré.

## 5. Capacités existantes à préserver

- HTML/CSS/JavaScript natifs et déploiement statique : pas de migration de framework nécessaire pour cette phase.
- Chargement dynamique de Three.js et rendu de repli lorsque le CDN ou WebGL est indisponible.
- Animations de scroll, chapitres éditoriaux, progression et profondeur.
- Showroom autonome avec photographies réelles de démonstration, recherche, filtres, fiches, variantes, panier et commande simulée.
- Dashboard marchand avec commandes et indicateurs de démonstration.
- Synchronisation locale entre showroom et dashboard via `localStorage`.
- Préparation d'un brief de projet destiné à WhatsApp.

## 6. Limites et risques à ne pas masquer

- Les produits, prix, stocks et commandes sont fictifs.
- Les commandes et les stocks sont stockés dans le navigateur ; ils ne sont pas centralisés et ne sont pas partagés entre appareils ou visiteurs.
- Aucun paiement, compte marchand, inventaire serveur, livraison ou traitement réel de commande n'est implémenté.
- Les images distantes et Three.js dépendent de services CDN externes.
- La scène 3D doit rester progressive : elle ne doit pas bloquer le contenu, la navigation ou le parcours commercial.
- Les chiffres de démonstration doivent être identifiés comme hypothèses ou simulations, jamais comme résultats réels ou promesses de ventes.

## 7. Architecture cible recommandée

Conserver les pages et scripts actuels. Faire évoluer principalement `index.html` et ses feuilles/scripts dédiés. Séparer clairement :
- narration marketing et scènes de scroll ;
- visualisation 3D décorative et transitions ;
- interfaces HTML réellement interactives ;
- données de démonstration et simulateur ;
- conversion et transmission du brief WhatsApp.

Les photographies des produits doivent rester de vraies images intégrées dans les interfaces HTML. La 3D sert à créer les environnements, la profondeur et les transitions, pas à remplacer les photos commerciales.

## 8. Vérifications à effectuer avant le développement

- Rejouer les parcours sur Android, iOS et ordinateur.
- Vérifier le comportement du scroll sur petits écrans et petits viewports.
- Mesurer le poids initial et le temps d'affichage du contenu utile.
- Tester le fallback sans WebGL et sans CDN.
- Vérifier le respect de `prefers-reduced-motion` sur toute la scène.
- Vérifier l'accessibilité clavier, les contrastes, les libellés et les états de dialogue.
- Vérifier le numéro WhatsApp officiel avant publication.
- Contrôler les droits et la pertinence des images de démonstration.

## 9. Conclusion

Le socle technique est suffisamment avancé pour engager la conception de la nouvelle expérience. Le travail des prochaines phases doit porter sur la narration commerciale, une direction artistique plus réaliste et la personnalisation de la démonstration. Aucun changement de production n'est effectué dans cette phase de cadrage.
