{"title": "Envoyer 40 convocations personnalisées avec le publipostage", "category": "Word", "description": "Relier une liste Excel à une lettre Word, contrôler chaque champ et produire des courriers sans erreur de nom ni de date.", "minutes": 15, "level": "Intermédiaire", "version": "Word et Excel Microsoft 365 / 2024 — Windows", "updated": "2026-12-23", "author": "BureauClair", "source": "https://support.microsoft.com/fr-FR/Word/use-mail-merge-to-personalize-letters", "sourceLabel": "Utiliser le publipostage pour personnaliser des lettres", "keywords": ["publipostage fusion mail merge convocation lettres personnalisées liste Excel champs de fusion étiquettes courrier en nombre"], "shortcuts": ["Alt + F9 : afficher ou masquer les codes de champ", "F9 : mettre à jour un champ sélectionné"]}

## Situation métier

L’assemblée générale approche : 40 adhérents doivent recevoir une convocation à leur nom, avec leur adresse et leur numéro d’adhérent. Copier-coller 40 fois mène presque toujours à une erreur : « Madame Martin » dans la lettre de M. Bernard, un code postal sans son zéro.

## Résultat attendu

Une lettre type et une liste Excel reliées ; 40 courriers vérifiés par l’aperçu, avec civilité, adresse, date au format français et code postal complets.

## Avant de commencer

Préparez la liste Excel : une ligne d’en-têtes (Civilité, Prénom, Nom, Adresse, CP, Ville, NumAdherent), une personne par ligne, aucune ligne vide ni total. Mettez la colonne CP au format Texte pour garder le zéro de 01000. Fermez le classeur Excel avant de le relier.

## Les étapes

### 1. Démarrer la fusion

::: repere Publipostage > Démarrer la fusion et le publipostage > Lettres

Ouvrez la lettre type dans Word. Publipostage > Démarrer la fusion et le publipostage > Lettres.

**Contrôle :** l’onglet Publipostage est actif et la lettre est ouverte.

### 2. Relier la liste

::: repere Publipostage > Sélection des destinataires > Utiliser une liste existante

Publipostage > Sélection des destinataires > Utiliser une liste existante. Choisissez le fichier Excel, puis la feuille, en laissant cochée La première ligne de données contient des en-têtes de colonnes.

**Contrôle :** Modifier la liste de destinataires affiche 40 personnes avec les bons noms de colonnes.

### 3. Insérer les champs

::: repere Publipostage > Insérer un champ de fusion > Civilité, Prénom, Nom
::: document !«Civilité» «Prénom» «Nom» | «Adresse» | «CP» «Ville»

Placez le curseur où doit apparaître l’adresse, puis Insérer un champ de fusion > Civilité, espace, Prénom, espace, Nom… Faites de même pour la formule « Madame, Monsieur » si votre liste porte la civilité, et pour le numéro d’adhérent dans les références.

**Contrôle :** les champs apparaissent entre chevrons, par exemple «Nom».

### 4. Contrôler avec l’aperçu

::: repere Publipostage > Aperçu des résultats > Flèches suivant / précédent

Publipostage > Aperçu des résultats. Parcourez avec les flèches : premier, dernier et quelques destinataires au milieu. Cherchez une personne précise avec Rechercher un destinataire.

**Contrôle :** aucun espace double, code postal à 5 chiffres, civilité cohérente.

### 5. Corriger le format des dates et montants

::: touches Alt + F9 | F9
::: document !{ MERGEFIELD DateAG \@ "dd/MM/yyyy" }

Si une date apparaît en 12/23/2026 ou 46014, Alt + F9 affiche le code du champ : ajoutez à l’intérieur, après le nom du champ, \@ "dd/MM/yyyy", puis Alt + F9 et F9.

**Contrôle :** la date s’affiche au format 23/12/2026.

### 6. Terminer la fusion

::: repere Publipostage > Terminer et fusionner > Modifier des documents individuels > Tous

Terminer et fusionner > Modifier des documents individuels > Tous. Word crée un nouveau document de 40 lettres que vous pouvez relire, enregistrer en PDF ou imprimer.

**Contrôle :** le document fusionné compte 40 lettres, ni plus ni moins.

## Pièges fréquents

- Ligne vide ou ligne Total dans Excel : une lettre vide ou absurde est produite.
- Modifier la liste Excel après la liaison sans fermer Word : les changements ne sont pas pris en compte.
- Envoyer le fichier de liste aux destinataires : il contient les données de tous.

## Avant de transmettre

- Aperçu vérifié sur au moins cinq destinataires dont le premier et le dernier.
- Dates, codes postaux et civilités au bon format.
- Lettre type et liste enregistrées pour la prochaine fois.
- Liste traitée comme donnée personnelle : rangée dans un dossier à accès limité.

## Si votre écran est différent

Le parcours « Préparer un publipostage contrôlé » propose un jeu de 12 contacts fictifs pour s’entraîner. Pour des étiquettes ou des e-mails, le début est le même : choisissez Étiquettes ou Messages électroniques à l’étape 1.
