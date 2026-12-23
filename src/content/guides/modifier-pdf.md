{"title": "Modifier un PDF reçu en passant par une copie Word", "category": "PDF", "description": "Corriger un PDF texte dans Word, repérer ce que la conversion abîme et republier un PDF propre.", "minutes": 10, "level": "Intermédiaire", "version": "Word Microsoft 365 / 2024 — Windows", "updated": "2026-12-23", "author": "BureauClair", "source": "https://support.microsoft.com/fr-fr/word/training/edit-a-pdf", "sourceLabel": "Documentation Microsoft", "keywords": ["modifier pdf conversion scan corriger pdf word ouvrir pdf modifiable reconnaissance texte"], "shortcuts": ["Ctrl + O : ouvrir un fichier", "F12 : Enregistrer sous"]}

## Situation métier

Un partenaire envoie le programme d’une formation en PDF avec une date erronée. Il n’a plus le fichier Word et vous demande de corriger. Modifier un PDF n’est pas prévu pour la mise en page fine : Word sait le convertir, mais le résultat doit être contrôlé ligne à ligne.

## Résultat attendu

Un nouveau PDF identique à l’original sauf la date corrigée, une copie Word modifiable conservée, et l’original intact.

## Avant de commencer

Vérifiez que vous avez le droit de modifier ce document (auteur, contrat, document signé : un document signé ne se corrige pas, il se refait et se re-signe). Copiez le PDF dans votre dossier de travail et renommez la copie, par exemple programme-formation_corrige.pdf.

## Les étapes

### 1. Repérer le type de PDF

::: document Le texte se sélectionne : PDF texte | !Rien ne se sélectionne : scan (image)

Ouvrez le PDF et essayez de sélectionner un mot. Si le texte se sélectionne, c’est un PDF texte : la conversion sera correcte. Si rien ne se sélectionne, c’est un scan (une image) : la conversion donnera souvent un résultat médiocre.

**Contrôle :** vous savez si le document est un PDF texte ou un scan.

### 2. Ouvrir la copie dans Word

::: repere Fichier > Ouvrir > Choisir la copie > OK

Dans Word : Fichier > Ouvrir > choisissez la copie. Word prévient qu’il va convertir le PDF en document modifiable et que la mise en page peut différer. Validez par OK.

**Contrôle :** un document Word s’ouvre ; l’original PDF n’est pas modifié.

### 3. Comparer côte à côte

::: touches Windows + Flèche gauche | Windows + Flèche droite

Placez le PDF original et la copie Word côte à côte (Windows + Flèche gauche / droite). Parcourez chaque page : sauts de page, tableaux, puces, en-têtes, logos, caractères spéciaux (€, œ, apostrophes).

**Contrôle :** le nombre de pages et l’ordre des blocs sont identiques.

### 4. Corriger uniquement ce qui est demandé

::: repere Révision > Suivi des modifications
::: touches Ctrl + F

Modifiez la date. Activez Révision > Suivi des modifications avant si vous devez montrer la correction à quelqu’un. Ne retouchez pas la mise en forme ailleurs : chaque retouche peut décaler la suite.

**Contrôle :** Ctrl + F sur l’ancienne date ne trouve plus rien.

### 5. Enregistrer deux fichiers

::: touches F12
::: fichiers programme-formation.pdf (original) | !programme-formation_corrige.docx | !programme-formation_corrige.pdf

F12 > Document Word (.docx) pour garder une version modifiable, puis Fichier > Exporter > Créer un document PDF/XPS pour le nouveau PDF.

**Contrôle :** le nouveau PDF s’ouvre et ressemble à l’original page par page.

## Pièges fréquents

- Corriger un scan converti sans relire : la reconnaissance confond souvent 1 et l, 0 et O, et les montants.
- Écraser le PDF d’origine : vous perdez la preuve de ce qui avait été reçu.
- Modifier un document signé, un devis accepté ou un acte : la correction doit venir de l’émetteur.

## Avant de transmettre

- Original conservé, copie corrigée nommée clairement.
- Relecture page à page contre l’original.
- Montants, dates et noms propres vérifiés un par un.

## Si votre écran est différent

Si votre organisation fournit Acrobat Pro ou un autre éditeur PDF, la modification directe peut être plus fidèle. Dans Word pour le web, l’ouverture d’un PDF passe par OneDrive et peut proposer d’autres options : vérifiez toujours le résultat.
