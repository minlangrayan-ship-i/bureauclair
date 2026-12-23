{"title": "Filtrer les dossiers et réafficher toutes les lignes", "category": "Excel", "description": "Afficher seulement les dossiers en retard ou d’un service, compter juste et revenir au tableau complet.", "minutes": 8, "level": "Débutant", "version": "Excel Microsoft 365 / 2024 — Windows", "updated": "2026-12-23", "author": "BureauClair", "source": "https://support.microsoft.com/fr-fr/excel/reapply-a-filter-and-sort-or-clear-a-filter", "sourceLabel": "Documentation Microsoft", "keywords": ["filtre filtrer masquer réafficher statut afficher seulement dossiers en retard effacer filtre"], "shortcuts": ["Ctrl + Maj + L : activer ou retirer les filtres", "Alt + Flèche bas : ouvrir la liste du filtre de la colonne"]}

## Situation métier

Votre responsable veut la liste des dossiers « En attente » du service Achats pour la réunion de 14 h. Le tableau contient 80 dossiers et quatre services. Supprimer les autres lignes pour « faire propre » détruirait le fichier partagé.

## Résultat attendu

Seuls les dossiers Achats en attente sont affichés, leur nombre est connu, puis le tableau complet est réaffiché sans perte.

## Avant de commencer

Une seule ligne d’en-têtes, pas de ligne vide au milieu, une valeur par cellule. Des variantes comme « En attente », « en attente » et « Attente » apparaîtront comme trois choix différents : harmonisez-les d’abord.

## Les étapes

### 1. Activer les filtres

::: repere Données > Filtrer
::: touches Ctrl + Maj + L

Cliquez dans le tableau puis Données > Filtrer (ou Ctrl + Maj + L). Une flèche apparaît dans chaque en-tête.

**Contrôle :** toutes les colonnes ont leur flèche, pas seulement la première.

### 2. Filtrer sur le service

::: repere Flèche de Service > Décocher Sélectionner tout > Cocher Achats > OK

Flèche de Service > décochez (Sélectionner tout) > cochez Achats > OK. La flèche devient un entonnoir et les numéros de ligne passent en bleu.

**Contrôle :** la barre d’état indique par exemple « 21 enregistrements trouvés sur 80 ».

### 3. Ajouter le statut

::: repere Flèche de Statut > Cocher En attente > OK

Flèche de Statut > cochez seulement En attente. Les filtres se cumulent : les lignes doivent remplir les deux conditions. Pour une date, utilisez Filtres chronologiques > Avant… plutôt que de cocher chaque jour.

**Contrôle :** chaque ligne visible affiche bien Achats et En attente.

### 4. Compter et copier sans erreur

::: document Barre d’état : | !21 enregistrements trouvés sur 80 | Somme : 14 350 €

Sélectionnez la colonne Montant : la barre d’état donne la somme des seules cellules visibles. Pour une formule qui ignore les lignes masquées, utilisez SOUS.TOTAL(109;plage). Pour diffuser la liste, copiez la zone filtrée et collez-la dans un nouveau fichier : seules les lignes visibles sont copiées.

**Contrôle :** le nombre de lignes collées égale le nombre annoncé dans la barre d’état.

### 5. Revenir au tableau complet

::: repere Données > Effacer

Données > Effacer retire tous les critères en une fois. Les flèches restent pour la prochaine fois.

**Contrôle :** la barre d’état n’affiche plus « enregistrements trouvés » et les 80 lignes sont visibles.

## Pièges fréquents

- Coller des valeurs dans une plage filtrée : le collage peut aussi remplir des lignes masquées.
- Supprimer des lignes visibles en pensant ne travailler que sur une copie.
- Transmettre le fichier encore filtré : le destinataire croit qu’il manque des dossiers.

## Avant de transmettre

- Critères notés dans le message (« Achats, en attente, au 23/12 »).
- Nombre de dossiers vérifié.
- Filtres effacés dans le fichier partagé.

## Si votre écran est différent

Dans un tableau structuré (Insertion > Tableau), les flèches sont déjà présentes. Dans Excel pour le web, l’affichage filtré peut être personnel quand plusieurs personnes ouvrent le fichier : vérifiez avant d’annoncer « le fichier est filtré ».
