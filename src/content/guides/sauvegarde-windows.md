{"title": "Choisir une sauvegarde adaptée au bureau", "category": "Windows 11", "description": "Distinguer synchronisation, copie et vraie sauvegarde, puis vérifier qu’un fichier perdu peut être restauré.", "minutes": 10, "level": "Débutant", "version": "Windows 11", "updated": "2026-12-23", "author": "BureauClair", "source": "https://support.microsoft.com/fr-fr/windows/experience/backup-recovery/back-up-and-restore-with-windows-backup", "sourceLabel": "Documentation Microsoft", "keywords": ["sauvegarder sauvegarde sécurité cloud restauration onedrive historique versions disque externe 3-2-1 récupérer fichier supprimé"], "shortcuts": []}

## Situation métier

Un collègue a écrasé par erreur le tableau des inscriptions de la semaine. Il pensait être protégé « puisque c’est sur OneDrive ». La synchronisation a aussitôt recopié l’erreur partout. Ce qui sauve la situation, c’est l’historique des versions — à condition de savoir qu’il existe.

## Résultat attendu

Vous savez où sont vos fichiers de travail, ce qui les protège réellement, et vous avez déjà testé une restauration sur un fichier sans importance.

## Avant de commencer

Au bureau, la sauvegarde relève d’abord de la politique informatique : demandez où enregistrer (serveur, OneDrive ou SharePoint de l’organisation) et ce qui est sauvegardé. Ne copiez jamais de documents professionnels sur un compte ou un disque personnels.

## Les étapes

### 1. Repérer où sont vos fichiers

::: touches Windows + E

Dans l’Explorateur (Windows + E), regardez la colonne de gauche : OneDrive – [organisation], Ce PC, lecteurs réseau. Un nuage ou une coche verte dans la colonne État indique un fichier OneDrive. Un fichier sur le Bureau local n’est souvent sauvegardé nulle part.

**Contrôle :** vous savez dire pour chaque dossier de travail s’il est local, réseau ou cloud.

### 2. Comprendre synchroniser ≠ sauvegarder

::: document Synchroniser : la dernière version partout, y compris l’erreur | !Sauvegarder : des états passés que l’on peut restaurer

La synchronisation copie partout la dernière version, y compris une suppression ou un écrasement. Une sauvegarde garde des états passés. Retenez la règle 3-2-1 : trois copies, sur deux supports, dont une hors du bureau — c’est le service informatique qui l’organise.

**Contrôle :** vous savez où sont gardées les versions précédentes de vos fichiers.

### 3. Protéger les dossiers du poste

::: repere Paramètres > Comptes > Sauvegarde Windows

Sous Windows 11, l’application Sauvegarde Windows (ou Paramètres > Comptes > Sauvegarde Windows) propose de rattacher Bureau, Documents et Images à OneDrive. Activez-la seulement si votre organisation l’autorise ; elle peut être gérée par l’administrateur.

**Contrôle :** Bureau et Documents affichent une icône d’état OneDrive.

### 4. Tester une restauration de version

::: repere Clic droit sur le fichier > Historique des versions > Restaurer

Créez un fichier test, enregistrez-le, modifiez-le, réenregistrez. Clic droit > Historique des versions (ou Afficher plus d’options > Historique des versions). Restaurez la première version.

**Contrôle :** le contenu d’origine est revenu.

### 5. Tester la corbeille

::: repere Corbeille > Clic droit sur le fichier > Restaurer

Supprimez le fichier test. Retrouvez-le dans la Corbeille de Windows, ou dans la corbeille OneDrive en ligne si le fichier était synchronisé. Restaurez-le puis supprimez-le définitivement.

**Contrôle :** vous savez où chercher un fichier supprimé et combien de temps il y reste.

## Pièges fréquents

- Travailler sur une clé USB unique : elle se perd et se corrompt.
- Penser que vider la corbeille du poste supprime aussi la copie cloud, ou l’inverse.
- Attendre la panne pour découvrir que la sauvegarde ne couvrait pas le bon dossier.

## Avant de transmettre

En cas de perte, prévenez vite le support : plus la demande est rapide, plus la restauration a de chances de réussir. Notez le nom exact du fichier, son emplacement et l’heure approximative de l’erreur.

## Si votre écran est différent

Sous Windows 10, l’Historique des fichiers (Panneau de configuration > Historique des fichiers) sauvegarde vers un disque externe. Sur un serveur de fichiers, clic droit > Propriétés > Versions précédentes peut afficher des copies si l’administrateur les a activées.
