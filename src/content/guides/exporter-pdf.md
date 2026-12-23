{"title": "Exporter un document Word en PDF", "category": "PDF", "description": "Produire un PDF propre, accessible et sans commentaires cachés, tout en gardant le Word source.", "minutes": 8, "level": "Débutant", "version": "Word Microsoft 365 / 2024 — Windows", "updated": "2026-12-23", "author": "BureauClair", "source": "https://support.microsoft.com/fr-fr/office/collab-files/save-or-convert-to-pdf-or-xps-in-office-desktop-apps", "sourceLabel": "Documentation Microsoft", "keywords": ["convertir pdf enregistrer exporter document pdf accessible signets métadonnées commentaires"], "shortcuts": ["F12 : Enregistrer sous (choisir PDF dans Type)"]}

## Situation métier

Vous envoyez un compte rendu au conseil d’administration. Le Word contient encore les commentaires de relecture et le suivi des modifications. Exporté tel quel, le PDF montrerait les bulles « à vérifier avec Paul ? » et les phrases supprimées.

## Résultat attendu

Un PDF qui reproduit la version finale, avec des signets pour naviguer, des propriétés propres et une structure lisible par les lecteurs d’écran. Le DOCX reste dans le dossier de travail.

## Avant de commencer

Enregistrez le Word (Ctrl + S). Utilisez des styles Titre 1 et Titre 2 pour les titres : ils deviendront les signets du PDF.

## Les étapes

### 1. Finaliser les révisions

::: repere Révision > Accepter > Accepter toutes les modifications

Révision > Accepter > Accepter toutes les modifications, puis Révision > Supprimer > Supprimer tous les commentaires du document, seulement si la relecture est terminée. Sinon, choisissez au moins l’affichage Aucune marque.

**Contrôle :** en affichage Toutes les marques, aucune bulle ni couleur de révision n’apparaît.

### 2. Nettoyer les informations cachées

::: repere Fichier > Informations > Vérifier la présence de problèmes > Inspecter le document

Fichier > Informations > Vérifier la présence de problèmes > Inspecter le document. Lancez l’inspection et supprimez commentaires, propriétés et informations personnelles si votre procédure le demande. Corrigez le titre dans Fichier > Informations > Propriétés : il s’affiche en haut du lecteur PDF.

**Contrôle :** l’inspecteur ne signale plus rien de sensible.

### 3. Lancer l’export

::: repere Fichier > Exporter > Créer un document PDF/XPS

Fichier > Exporter > Créer un document PDF/XPS. Choisissez le dossier de diffusion et un nom daté : 2026-12-23_CR-conseil.pdf.

**Contrôle :** le nom ne contient ni « v3 final final » ni espace en trop.

### 4. Régler les options

::: repere Options > Créer des signets à l’aide de Titres > Balises de structure pour l’accessibilité > OK

Cliquez sur Options : cochez Créer des signets à l’aide de Titres, Propriétés du document et Balises de structure de document pour l’accessibilité. Cochez Conforme à la norme PDF/A seulement si un archivage longue durée est demandé. Gardez Optimiser pour Standard si le document sera imprimé.

**Contrôle :** les trois cases d’accessibilité et de navigation sont cochées.

### 5. Vérifier le PDF

::: document Signets du PDF : | !1. Ouverture de séance | !2. Budget 2027 | 3. Questions diverses

Ouvrez le PDF : panneau des signets, nombre de pages, liens cliquables, en-têtes et pieds de page, images. Essayez de sélectionner du texte.

**Contrôle :** les signets reprennent les titres et le texte est sélectionnable.

## Pièges fréquents

- Utiliser « Imprimer en PDF » : la structure, les liens et les signets disparaissent.
- Envoyer le DOCX au lieu du PDF : le destinataire peut afficher les révisions.
- Oublier la page blanche finale créée par un saut de section.

## Avant de transmettre

- Révisions acceptées et commentaires supprimés.
- Propriétés et titre corrects.
- Signets, liens et pagination contrôlés.
- DOCX source conservé à part.

## Si votre écran est différent

Fichier > Enregistrer sous > Type : PDF produit le même résultat ; le bouton Options y est aussi. Sur Mac, choisissez « Idéal pour la distribution électronique et l’accessibilité ».
