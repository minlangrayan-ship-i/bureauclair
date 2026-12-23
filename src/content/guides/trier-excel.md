{"title": "Trier un tableau sans séparer les lignes", "category": "Excel", "description": "Classer les dossiers par échéance puis par service sans mélanger les informations d’une même ligne.", "minutes": 8, "level": "Débutant", "version": "Excel Microsoft 365 / 2024 — Windows", "updated": "2026-12-23", "author": "BureauClair", "source": "https://support.microsoft.com/fr-fr/excel/sort-data-in-a-range-or-table-in-excel", "sourceLabel": "Documentation Microsoft", "keywords": ["trier tri dates croissant ordre échéance classer décroissant plusieurs niveaux"], "shortcuts": ["Ctrl + Z : annuler un tri raté immédiatement"]}

## Situation métier

Avant la réunion d’équipe, vous classez les dossiers du plus urgent au moins urgent. Si vous triez seulement la colonne Échéance, les dates changent de place mais pas les noms : chaque dossier se retrouve avec l’échéance d’un autre. L’erreur ne se voit pas tout de suite.

## Résultat attendu

Le tableau est classé par échéance, du plus ancien au plus récent, puis par service pour les dates identiques. Chaque ligne garde ses propres informations.

## Avant de commencer

Ajoutez une colonne N° d’ordre remplie 1, 2, 3… : elle permet de retrouver l’ordre initial à tout moment. Vérifiez que les dates sont de vraies dates : alignées à droite par défaut. Des dates alignées à gauche sont souvent du texte et se trient mal.

## Les étapes

### 1. Cliquer dans le tableau, pas sur une colonne

::: document Avertissement de tri | !Étendre la sélection | Continuer avec la sélection en cours

Cliquez sur une seule cellule du tableau. Si vous sélectionnez une colonne entière, Excel affiche « Avertissement de tri » : choisissez alors Étendre la sélection.

**Contrôle :** aucun message « Continuer avec la sélection en cours » n’a été validé.

### 2. Ouvrir le tri personnalisé

::: repere Données > Trier > Cocher « Mes données ont des en-têtes »

Données > Trier. Cochez Mes données ont des en-têtes : la liste propose alors les noms de colonnes et non « Colonne A ».

**Contrôle :** la ligne d’en-têtes ne sera pas triée avec les données.

### 3. Définir les niveaux

::: repere Trier par Échéance > Du plus ancien au plus récent > Ajouter un niveau > Puis par Service

Trier par Échéance, Valeurs des cellules, Du plus ancien au plus récent. Cliquez sur Ajouter un niveau : Puis par Service, De A à Z. Validez.

**Contrôle :** les premières lignes ont les échéances les plus anciennes ; à date égale, les services sont alphabétiques.

### 4. Vérifier deux lignes au hasard

::: document N° d’ordre 11 : DOS-031, RH, 02/01/2027 | !N° d’ordre 12 : DOS-044, Achats, 03/01/2027 | N° d’ordre 13 : DOS-052, Achats, 03/01/2027

Choisissez deux dossiers que vous connaissez et comparez nom, service, montant et échéance avec la source ou l’ordre initial.

**Contrôle :** les informations de chaque dossier sont restées ensemble.

### 5. Revenir à l’ordre initial si besoin

::: repere Données > Trier > Trier par N° d’ordre > Du plus petit au plus grand

Triez sur N° d’ordre, du plus petit au plus grand.

**Contrôle :** la ligne 1 de données porte le numéro 1.

## Pièges fréquents

- Une ligne ou une colonne vide coupe le tableau : Excel ne trie qu’une partie.
- Des dates en texte (« 03/01/2027 » saisi avec une apostrophe) se classent comme des mots.
- Trier un fichier partagé pendant qu’un collègue saisit : prévenez ou travaillez sur une copie.

## Avant de transmettre

- Ordre vérifié sur deux lignes.
- Colonne N° d’ordre présente ou ordre initial documenté.
- Critères de tri indiqués dans le message.

## Si votre écran est différent

Les boutons A→Z et Z→A de l’onglet Données trient sur la colonne active seulement ; le menu Trier est plus sûr dès qu’il y a deux critères. Dans un tableau structuré, la flèche d’en-tête propose aussi Trier du plus ancien au plus récent.
