{"title": "Créer un modèle Word réutilisable (.dotx)", "category": "Word", "description": "Transformer un document maison en modèle protégé, avec des zones à compléter, pour ne plus repartir d’un ancien fichier.", "minutes": 12, "level": "Intermédiaire", "version": "Word Microsoft 365 / 2024 — Windows", "updated": "2026-12-23", "author": "BureauClair", "source": "https://support.microsoft.com/fr-fr/word/create-a-template", "sourceLabel": "Enregistrer un modèle (Microsoft)", "keywords": ["modèle word dotx gabarit document type réutiliser zones à compléter contrôles de contenu attestation papier en-tête"], "shortcuts": ["F12 : Enregistrer sous"]}

## Situation métier

Chaque attestation de présence est faite en ouvrant la dernière envoyée et en changeant le nom. Un jour, une attestation part avec le nom de la personne précédente dans le deuxième paragraphe. Un modèle évite de modifier un document existant : chaque ouverture crée un nouveau document vierge.

## Résultat attendu

Un fichier Attestation-presence.dotx qui ouvre un document neuf avec en-tête, logo, mise en forme et zones grises « Cliquez pour saisir le nom ».

## Avant de commencer

Partez de la version la plus propre du document. Retirez toutes les données d’une personne réelle. Vérifiez que l’en-tête et le pied de page sont dans les zones prévues (Insertion > En-tête) et que les titres utilisent des styles.

## Les étapes

### 1. Remplacer les données par des zones à compléter

::: repere Fichier > Options > Personnaliser le ruban > Cocher Développeur
::: repere Développeur > Contrôle du contenu de texte brut

Affichez l’onglet Développeur : Fichier > Options > Personnaliser le ruban > cochez Développeur. Sélectionnez le nom, puis Développeur > Contrôle du contenu de texte brut. Faites de même pour les dates avec Contrôle du contenu sélecteur de date.

**Contrôle :** chaque information variable est dans une zone encadrée.

### 2. Écrire des consignes dans les zones

::: repere Développeur > Mode Création > Taper la consigne > Propriétés

Développeur > Mode Création, puis tapez dans chaque zone une consigne : « Nom et prénom du stagiaire ». Dans Propriétés, donnez-lui un titre et réglez le format de date en jj/MM/aaaa. Quittez le Mode Création.

**Contrôle :** les consignes s’affichent en gris et disparaissent à la saisie.

### 3. Enregistrer comme modèle

::: touches F12
::: repere Type > Modèle Word (*.dotx) > Enregistrer

F12 > Type : Modèle Word (*.dotx). Word propose le dossier Modèles Office personnalisés : gardez-le pour retrouver le modèle dans Fichier > Nouveau > Personnel, ou choisissez le dossier partagé de votre service.

**Contrôle :** le fichier se termine par .dotx.

### 4. Tester comme un utilisateur

::: repere Fichier > Nouveau > Personnel > Attestation-presence

Fermez le modèle. Fichier > Nouveau > Personnel > Attestation-presence, ou double-cliquez sur le .dotx dans l’Explorateur. Remplissez, enregistrez sous un autre nom.

**Contrôle :** le document créé s’appelle « Document1 » et le modèle reste intact.

### 5. Modifier le modèle plus tard

::: repere Clic droit sur le fichier .dotx > Ouvrir

Pour corriger le modèle lui-même : clic droit sur le .dotx > Ouvrir (et non double-clic, qui crée un nouveau document). Notez la date de mise à jour en bas de page.

**Contrôle :** la correction apparaît dans les nouveaux documents créés ensuite.

## Pièges fréquents

- Double-cliquer pour modifier le modèle : vous éditez une copie.
- Laisser des données d’une personne réelle dans le modèle.
- Plusieurs versions du modèle dans des dossiers différents : désignez un seul emplacement officiel.

## Avant de transmettre

- Aucune donnée personnelle dans le modèle.
- Zones testées, dates au format français.
- Emplacement unique communiqué à l’équipe.

## Si votre écran est différent

Dans Word pour le web, les contrôles de contenu ne se créent pas : préparez le modèle sur l’application de bureau. Si votre organisation diffuse ses modèles via SharePoint ou Teams, déposez-y la version validée plutôt que de l’envoyer par mail.
