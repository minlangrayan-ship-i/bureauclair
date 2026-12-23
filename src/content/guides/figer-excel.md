{"title": "Garder les en-têtes visibles dans Excel", "category": "Excel", "description": "Garder la ligne de titres et la colonne d’identifiant visibles dans un tableau de plusieurs centaines de lignes.", "minutes": 6, "level": "Débutant", "version": "Excel Microsoft 365 / 2024 — Windows", "updated": "2026-12-23", "author": "BureauClair", "source": "https://support.microsoft.com/fr-fr/excel/get-started/freeze-panes-to-lock-rows-and-columns", "sourceLabel": "Documentation Microsoft", "keywords": ["figer volets en-tête défiler ligne titre colonne bloquer"], "shortcuts": ["Ctrl + Début : revenir en A1", "Ctrl + Flèche bas : aller en bas d’une colonne remplie"]}

## Situation métier

Le suivi des courriers compte 640 lignes. En descendant vers la ligne 300, vous ne savez plus si la colonne F est « Date de réception » ou « Date de réponse ». Une saisie dans la mauvaise colonne fausse ensuite les relances.

## Résultat attendu

En faisant défiler, la ligne d’en-têtes reste en haut et, si besoin, la colonne du numéro de dossier reste à gauche. Rien n’est modifié dans les données.

## Avant de commencer

Vérifiez que les en-têtes sont sur une seule ligne, sans cellule fusionnée, et notez leur numéro de ligne. Figer agit sur l’affichage de la feuille : chaque feuille du classeur se règle séparément.

## Les étapes

### 1. Revenir en haut de la feuille

::: touches Ctrl + Début

Ctrl + Début vous ramène en A1. Si un titre occupe les lignes 1 et 2, les en-têtes sont par exemple en ligne 3 : c’est important pour l’étape suivante.

**Contrôle :** la ligne d’en-têtes est visible à l’écran.

### 2. Figer la ligne supérieure (cas simple)

::: repere Affichage > Figer les volets > Figer la ligne supérieure

Si les en-têtes sont en ligne 1 : Affichage > Figer les volets > Figer la ligne supérieure. Un trait fin apparaît sous la ligne 1.

**Contrôle :** en descendant à la ligne 300, la ligne 1 reste affichée.

### 3. Figer lignes et colonne ensemble

::: repere Cliquer en B4 > Affichage > Figer les volets > Figer les volets

Si les en-têtes sont en ligne 3 et le numéro de dossier en colonne A, cliquez sur B4 : tout ce qui est au-dessus et à gauche de la cellule active sera figé. Puis Affichage > Figer les volets > Figer les volets.

**Contrôle :** en défilant vers le bas, les lignes 1 à 3 restent ; vers la droite, la colonne A reste.

### 4. Annuler ou corriger

::: repere Affichage > Figer les volets > Libérer les volets

Si la zone figée est trop grande, Affichage > Figer les volets > Libérer les volets, sélectionnez la bonne cellule et recommencez.

**Contrôle :** le trait de séparation est à la bonne place.

## Pièges fréquents

- Figer depuis une cellule au milieu de la feuille : la moitié de l’écran devient bloquée.
- Confondre Figer et Fractionner : Fractionner crée deux zones qui défilent séparément.
- Penser que le réglage suit à l’impression : pour répéter les titres sur chaque page imprimée, utilisez Mise en page > Imprimer les titres.

## Avant de transmettre

- Les en-têtes restent visibles en bas du tableau.
- Les titres à imprimer sont définis si le tableau sera imprimé.
- Aucune donnée déplacée ni modifiée.

## Si votre écran est différent

Dans Excel pour le web, le menu se trouve aussi dans Affichage > Figer. Si vos données sont mises sous forme de tableau (Insertion > Tableau), les noms de colonnes remplacent les lettres A, B, C en défilant : figer reste utile pour la colonne d’identifiant.
