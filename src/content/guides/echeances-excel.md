{"title": "Repérer les échéances proches avec la mise en forme conditionnelle", "category": "Excel", "description": "Colorer automatiquement les dossiers en retard et ceux qui arrivent à échéance dans les sept jours, sans couleur posée à la main.", "minutes": 12, "level": "Intermédiaire", "version": "Excel Microsoft 365 / 2024 — Windows", "updated": "2026-12-23", "author": "BureauClair", "source": "https://support.microsoft.com/fr-fr/Excel/conditional-formatting-compatibility-issues-for-excel", "sourceLabel": "Mise en forme conditionnelle (Microsoft)", "keywords": ["échéances échéancier dates proches retard mise en forme conditionnelle couleur alerte relance AUJOURDHUI suivi délais"], "shortcuts": ["Ctrl + ; : insérer la date du jour"]}

## Situation métier

Votre tableau de suivi des contrats compte 120 lignes. Chaque lundi, vous coloriez à la main en rouge les contrats qui arrivent à échéance. Un oubli a laissé expirer une assurance. Excel peut recalculer les couleurs chaque jour, à partir de la date du jour.

## Résultat attendu

Les lignes en retard s’affichent en rouge, celles qui arrivent à échéance dans les sept jours en orange, et une colonne Alerte écrit « En retard » ou « Sous 7 jours » pour ceux qui ne distinguent pas les couleurs.

## Avant de commencer

La colonne Échéance doit contenir de vraies dates (alignées à droite). Repérez les colonnes : ici les données vont de A2 à F121, l’échéance est en E et le statut (« En cours », « Clos ») en F.

## Les étapes

### 1. Sélectionner les lignes de données

::: document Zone Nom : A2 | !Sélection : A2:F121

Sélectionnez A2:F121, sans la ligne d’en-têtes. La cellule active (blanche) doit être en A2 : les formules suivantes sont écrites pour la ligne 2.

**Contrôle :** la zone Nom en haut à gauche affiche A2.

### 2. Créer la règle « en retard »

::: repere Accueil > Mise en forme conditionnelle > Nouvelle règle > Utiliser une formule
::: document !=ET($E2<AUJOURDHUI();$F2<>"Clos")

Accueil > Mise en forme conditionnelle > Nouvelle règle > Utiliser une formule pour déterminer pour quelles cellules le format sera appliqué. Formule : =ET($E2<AUJOURDHUI();$F2<>"Clos"). Format > Remplissage rouge clair, texte rouge foncé.

**Contrôle :** les lignes non closes dont l’échéance est passée sont rouges.

### 3. Créer la règle « sous 7 jours »

::: document !=ET($E2>=AUJOURDHUI();$E2<=AUJOURDHUI()+7;$F2<>"Clos")

Nouvelle règle, même méthode : =ET($E2>=AUJOURDHUI();$E2<=AUJOURDHUI()+7;$F2<>"Clos"). Remplissage orange clair.

**Contrôle :** une ligne avec une échéance dans 3 jours est orange, dans 10 jours elle reste blanche.

### 4. Vérifier l’ordre des règles

::: repere Mise en forme conditionnelle > Gérer les règles > Cette feuille

Mise en forme conditionnelle > Gérer les règles > Afficher les règles pour : Cette feuille. La règle rouge doit être au-dessus. Vérifiez la colonne S’applique à : =$A$2:$F$121.

**Contrôle :** aucune règle en double et la plage couvre toutes les lignes.

### 5. Ajouter une alerte en texte

::: document !=SI($F2="Clos";"";SI($E2<AUJOURDHUI();"En retard";SI($E2<=AUJOURDHUI()+7;"Sous 7 jours";"")))

En G2 : =SI($F2="Clos";"";SI($E2<AUJOURDHUI();"En retard";SI($E2<=AUJOURDHUI()+7;"Sous 7 jours";""))). Recopiez vers le bas. Vous pouvez ensuite filtrer sur cette colonne.

**Contrôle :** le nombre de « En retard » correspond aux lignes rouges.

### 6. Tester avec une date fictive

::: touches Ctrl + ; | Ctrl + Z

Changez temporairement une échéance à la date du jour (Ctrl + ;) puis à dans 20 jours. Observez les couleurs, puis Ctrl + Z.

**Contrôle :** les couleurs suivent la date sans intervention.

## Pièges fréquents

- Oublier le $ devant la lettre de colonne : seule la colonne E se colore, pas toute la ligne.
- Écrire « Clos » ou « clos » ou « Clôturé » : la règle ne reconnaît qu’une orthographe. Utilisez une liste déroulante (Données > Validation des données).
- Compter sur la couleur seule : imprimée en noir et blanc, l’alerte disparaît.

## Avant de transmettre

- Règles testées sur des dates fictives.
- Colonne Alerte cohérente avec les couleurs.
- Statuts harmonisés.

## Si votre écran est différent

Le menu Règles de mise en surbrillance des cellules > Une date se produisant propose des choix rapides (Semaine prochaine, Hier) sans formule, mais il ne tient pas compte du statut. Dans un tableau structuré, la plage s’étend automatiquement aux nouvelles lignes.
