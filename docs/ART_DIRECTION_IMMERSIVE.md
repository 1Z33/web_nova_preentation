# Direction artistique — expérience immersive Web Nova

Date : 9 décembre 2026  
Statut : direction proposée pour prototypage  
Référence technique : scène cinématique actuelle de la page d'accueil et rendu Three.js existant.

## 1. Intention créative

Créer une expérience de film publicitaire architectural haut de gamme, photoréaliste et éditoriale. La 3D doit rendre tangible le passage d'une boutique physique vers un commerce accessible en ligne.

Ce n'est pas une galerie d'effets. Chaque mouvement doit accompagner une idée : découverte, limite, transformation, expérience client, projection commerciale et décision.

La nouvelle scène ne doit pas reprendre littéralement la sculpture abstraite actuelle. Elle peut conserver la qualité de mouvement et la précision du rythme, mais doit introduire un univers visuel lié au commerce.

## 2. Univers visuel

**Positionnement :** luxe contemporain, architecture commerciale, photographie éditoriale, technologie discrète.

Palette de départ, à ajuster au prototype :
- Charbon profond : `#111311` — fonds et profondeur.
- Bronze doux : `#B99568` — accents et lumière.
- Ivoire minéral : `#E9E6DE` — textes et surfaces claires.
- Brun pierre : `#514638` — matières secondaires.
- Gris chaud : `#9A978F` — textes secondaires.

Conserver une hiérarchie de contraste sobre. Pas de dégradé violet, néon, bordure lumineuse, interface SaaS générique ou décor 3D gratuit.

## 3. Matières et éclairage

- Pierre claire, travertin, bois sombre, verre fumé et métal brossé.
- Cuir et textile présentés dans des photographies de produits réelles.
- Éclairage architectural chaud, indirect et contrôlé.
- Reflets subtils, ombres crédibles, profondeur de champ mesurée.
- Éviter les surfaces trop brillantes et les matériaux artificiellement plastiques.

## 4. Grammaire de caméra

- Travellings lents et stables pour découvrir les espaces.
- Dolly-in mesuré pour rapprocher le visiteur d'un produit ou d'une interface.
- Parallaxe légère pour créer une profondeur sans gêner la lecture.
- Transitions de caméra motivées par les lignes architecturales : porte, vitrine, panneau, cadre d'écran.
- Pas de rotation spectaculaire, tremblement, zoom agressif ou mouvement continu sans raison.

La caméra doit laisser les textes lisibles et garder les commandes interactives accessibles.

## 5. Scènes 3D à prototyper

### A. Boutique physique
Intérieur de boutique haut de gamme, profondeur architecturale, lumière de fin de journée. La caméra révèle la qualité du lieu et les produits.

### B. Fermeture et découverte à distance
La lumière du lieu diminue. Une ligne lumineuse ou un reflet guide la transition vers un écran, sans représenter littéralement des clients fictifs en foule.

### C. Transformation de la vitrine
Les cadres architecturaux se réorganisent en cadres d'une vitrine numérique. Le site apparaît dans une interface 2D nette et réellement lisible.

### D. Expérience produit
Le décor devient plus calme et éditorial. Les photographies réelles du catalogue sont présentées dans une interface HTML avec détails, variantes et commande.

### E. Projection commerciale
Un environnement de travail marchand sobre. Les graphiques et chiffres restent des composants HTML/Canvas accessibles, pas des textes extrudés illisibles dans la 3D.

### F. Conclusion
Retour à une façade élégante, avec une continuité visuelle entre boutique physique et présence digitale.

## 6. Photographies et produits

- Utiliser de vraies photographies de produits pour les fiches et les catalogues.
- Garder les images produit dans le DOM HTML pour assurer netteté, accessibilité, zoom et chargement adaptatif.
- Ne pas fabriquer de faux produits 3D pour remplacer les photos commerciales.
- Prévoir des visuels adaptés aux secteurs mode, chaussures, parfums, beauté et maroquinerie.
- Documenter les crédits, licences et sources des images.
- Pour une personnalisation réelle, privilégier les photos fournies volontairement par le commerçant.

## 7. Typographie et composition

- Conserver provisoirement le duo typographique existant DM Sans / Playfair Display, à évaluer sur les nouveaux textes.
- Titres éditoriaux de grande échelle, alignés à gauche.
- Paragraphes courts, largeur maîtrisée, interlignage généreux.
- Numérotation discrète des chapitres.
- Interfaces marchandes plus denses mais hiérarchisées.
- Pas de cartes décoratives en série ni de grands panneaux qui masquent la scène.

## 8. Mouvement et interaction

- Scrollytelling en chapitres, avec transitions progressives.
- Révélation de texte synchronisée à l'arrivée dans la scène.
- Morphing des formes architecturales vers les cadres d'interface.
- Parallaxe limitée et micro-interactions uniquement sur les éléments manipulables.
- Les champs, boutons, produits, panier et simulateur restent de vrais éléments HTML interactifs.
- La scène 3D ne doit jamais intercepter les clics.

## 9. Performance et accessibilité

- Three.js chargé à la demande, uniquement lorsque la scène approche de la zone visible.
- Limiter le pixel ratio et le nombre de matériaux/objets.
- Mettre en pause le rendu hors écran et lorsque l'onglet est inactif.
- Prévoir une image ou une composition CSS de repli en cas d'absence de WebGL ou de CDN.
- Respecter `prefers-reduced-motion` : transitions simplifiées, aucune animation continue non essentielle.
- Sur mobile, simplifier la géométrie, raccourcir les séquences et privilégier les images optimisées.
- Ne jamais retarder le texte, les CTA ou l'accès au showroom à cause du rendu 3D.

## 10. Critères de validation artistique

Le prototype est acceptable si :
- la scène est immédiatement identifiable comme une boutique réelle ;
- le passage physique → digital est compréhensible sans explication ;
- les produits sont montrés avec des photos nettes et crédibles ;
- le mouvement est fluide et reste au service du message ;
- le rendu conserve son élégance sur mobile ;
- le contenu reste compréhensible avec la 3D désactivée ;
- aucun effet ne ressemble à une animation générique ajoutée pour décorer.

## 11. Hors périmètre de cette étape

Cette direction ne constitue pas encore le développement des modèles 3D, des animations ou des nouvelles scènes. Elle fixe le langage visuel et les critères à utiliser lors des prototypes et de leur validation.
