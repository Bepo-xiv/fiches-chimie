# Limites connues et idées d'évolution

## Limites connues

**Contenu**

- 230 fiches détaillées : large, mais pas exhaustif. Absents notamment : chimie des sucres et des peptides en détail,
  organocatalyse, photoredox, activation C–H, la plupart des synthèses d’hétérocycles moins courantes et des
  réactions nommées rares (elles n’ont que leur résumé d’une ligne dans l’index).
- Les 90 fiches des lots « classiques » (fichiers `data/r10-*.js` à `data/r15-*.js`) ont été ajoutées en trois fois :
  leurs flèches ont été contrôlées atome par atome et la plupart vues à l’écran. Dans les étapes de cyclisation
  (Fischer, Nazarov, Pictet-Spengler, Skraup, Bischler-Napieralski, Favorskii, Thorpe-Ziegler, Overman), la molécule
  est dessinée dépliée : la flèche qui ferme le cycle est longue.
- Mécanisme décrit en texte, sans flèches courbes : CBS, Kumada, Pauson-Khand, Ullmann, Chan-Lam, Glaser, Rosenmund,
  aldol d’Evans, Kulinkovich, Nozaki-Hiyama-Kishi, Jacobsen-Katsuki. Les états de transition (Zimmerman-Traxler pour
  Evans) ne sont pas dessinés.
- Fiches en confiance « moyenne » : CBS, Julia-Kocienski, Pauson-Khand, Ullmann, Chan-Lam, Hiyama, Minisci, Lossen,
  Kulinkovich, Jacobsen-Katsuki.
- Quand l’index cite un nom ambigu, le lien pointe vers la fiche la plus proche : « Hantzsch » (rangé avec les
  pyrroles) ouvre les dihydropyridines, « Wolff » ouvre Arndt-Eistert, « Bamford-Stevens » ouvre Shapiro.
**Packs « Synthèse de cycles » et « Bicycles et tricycles »**

- Ces deux packs (`data/r18-*.js` et `data/r19-*.js`) vont eux aussi au-delà de la fiche de référence : dix de
  leurs vingt-six fiches n'y ont pas d'entrée propre, et le test les nomme. Les règles de Baldwin sont dans le Mémo.
- Mécanismes décrits en texte, sans flèches courbes : macrolactonisation (activation), [2+2+2], Dötz, Achmatowicz,
  cyclisation de polyènes, Heck domino, ROM/RCM tandem, Robinson-Schöpf, cubane. Les cycles catalytiques et les
  cascades à plusieurs étapes se prêtent mal au dessin flèche par flèche dans ce format.
- Les schémas de cycloaddition (IMDA, [4+3], norbornène) ne montrent pas l'approche endo ou exo en perspective :
  elle est décrite dans le texte, comme les autres états de transition de l'application.
- Confiance « moyenne » pour Conia-ène, MIRC, [2+2+2], Dötz, Achmatowicz, Bergman, oxa-Michael, et pour la plupart
  des fiches de polycycles (cascades, bicyclo[1.1.1]pentanes, cubane) : conditions très dépendantes du substrat.

**Packs « Protections » et « Composés spiro »**

- Le pack protections (`data/r16-*.js`) complète les 7 fiches existantes : 12 fiches de plus et une table
  d'orthogonalité dans l'écran Mémo. Les clivages sélectifs indiqués (DDQ sur PMB en présence de Bn, ZnBr₂ sur
  MEM en présence de MOM, DIBAL contre NaBH₃CN sur un benzylidène) sont des règles générales : sur un substrat
  réel, elles se vérifient au cas par cas.
- Le pack spiro (`data/r17-*.js`) va au-delà de la fiche de référence : neuf de ses douze fiches n'ont aucune
  entrée dans le document, et le test `tests/reference.test.mjs` les liste explicitement comme telles.
- Mécanismes décrits en texte dans ce pack, sans flèches courbes : spiro-RCM, spiro-désaromatisation (étape à
  l'iode hypervalent), spiro-oxindole (cycloaddition), aza-spiro (cyclisation), spiro-Heck (cycle du palladium).
- Confiance « basse » pour la Heck désaromatisante : l'étape de terminaison dépend fortement du substrat et les
  conditions données sont indicatives. Confiance « moyenne » pour benzylidène, SEM/MEM, migrations, photolabiles,
  Troc, spiro-désaromatisation, spiro-oxindole, aza-spiro, spiro-Prins, spiro-Michael.

- Les fiches sont rédigées de mémoire d'après les connaissances de cours : chacune porte un niveau de confiance
  et une référence **à vérifier**. Les quantités, températures et durées sont des ordres de grandeur typiques,
  pas des protocoles : ne jamais manipuler sans consulter la littérature et les fiches de sécurité.
- Les références bibliographiques n'ont pas été contrôlées une à une (auteurs, année, pages) : les vérifier
  avant de les citer.
- Les cycles catalytiques (palladium, métathèse, cuivre) sont décrits étape par étape sans flèches courbes.
- Une espèce par structure de résonance : les formes limites ne sont pas dessinées côte à côte.
- Pas d'états de transition dessinés en perspective (chaise de Zimmerman-Traxler, bipyramide SN2) :
  ils sont décrits dans le texte.

**Fiche de référence (écrans Réactifs et Index)**

- L'index mentionne toutes les réactions citées dans la fiche de référence (environ 1 560 noms distincts), mais seules
  les 180 réactions de la base issues du document ont une fiche détaillée avec schéma et mécanisme. Les autres (environ 1 250) ont un
  résumé d'une ligne — ce que fait la réaction, réactifs et conditions — sans structure dessinée ni mécanisme
  (`data/resumes-*.js`). Un test échoue si une réaction citée n'a ni fiche ni résumé.
- Ces résumés sont rédigés de mémoire et n'ont pas été relus contre la littérature. Les réactions rares ou anciennes
  (surtout celles citées seulement dans l'index alphabétique) sont les moins sûres : une erreur de réactif ou
  d'attribution de nom y est possible.
- Quand le document cite un fragment (« des anhydrides », « aza- »), le résumé précise de quoi il s'agit. Le tableau
  des groupes protecteurs qui débordait dans la section H1 a été remis dans la section G, et les entrées tronquées
  de H1 (« ester », « amide »…) ont été réécrites en clair (« acide → ester », « nitrile → amide »…).
- Les 230 fiches réactifs couvrent tous les noms de la Liste 2 ; les sels jumeaux (même anion, cation différent),
  les variantes isotopiques et quelques familles très proches partagent une fiche. Un test (`tests/reference.test.mjs`)
  échoue si un réactif cité n'est rattaché à aucune fiche.
- Les usages des réactifs sont rédigés de mémoire, en une ou deux phrases : ce ne sont pas des protocoles.
- `data/reference.js` est généré à partir du PDF de référence : si le document change, il faut le régénérer.

**Chimie calculée**

- La carte relie chaque groupe de départ à chaque groupe d'arrivée d'une fiche : certains liens sont
  approximatifs (réactions à deux partenaires), et les chemins proposés ignorent la compatibilité du reste
  de la molécule. C'est une aide à la réflexion, pas un outil de rétrosynthèse.
- La détection des groupes fonctionnels dans une molécule dessinée repose sur des motifs simples
  (un ester est aussi reconnu comme « éther »).
- La vue 3D montre un conformère calculé par champ de force, pas nécessairement le plus stable,
  et jamais un état de transition.
- OpenChemLib accepte certains SMILES mal formés sans protester ; seules les parenthèses et crochets
  non appariés sont refusés en plus.

**Apple Pencil et iPad**

- L'app n'a pu être testée que dans un navigateur sur PC (souris, fenêtres de la taille d'un iPad en paysage,
  en portrait et en Slide Over). Le comportement réel du Pencil sur iPadOS (rejet de la paume, défilement au
  doigt pendant qu'on écrit) repose sur des techniques standard mais reste **à vérifier sur l'iPad**.
  En cas de souci, le bouton « Doigt » de la barre d'outils bascule le mode de saisie.
- Pas de double-tap du Pencil, pas d'effet de survol, latence un peu supérieure à une app native.
- La correction automatique des flèches compare le départ et l'arrivée de chaque trait aux positions
  attendues (tolérance d'environ une demi-liaison) : une flèche juste mais tracée de travers peut être refusée,
  d'où l'auto-évaluation qui suit toujours. Le produit dessiné à main levée n'est pas reconnu : pour une
  correction automatique du produit, utiliser le bouton « Répondre dans l'éditeur ».
- L'éditeur de structures ne gère ni les abréviations (Ph, Boc, R), ni la sélection ou le déplacement
  de fragments, ni le zoom au pincement.

**Données et système**

- Les données vivent dans le stockage de l'app sur l'iPad. Supprimer l'icône de l'écran d'accueil ou
  « Effacer historique et données » dans Safari les efface : exporter des sauvegardes.
- Pas de synchronisation entre appareils (choix : ni compte ni serveur). Le transfert se fait par fichier.
- Le fichier de sauvegarde contient les PDF : il peut peser plusieurs dizaines de Mo.
- L'hébergement GitHub Pages gratuit impose un dépôt public (le texte des fiches est visible).
- Les annotations d'un PDF sont enregistrées dans l'app, pas dans le fichier PDF lui-même.

## Idées d'évolution (à choisir)

1. **Compléter la base** : hétérocycles, réactions nommées manquantes, chimie des sucres, organocatalyse.
2. **Formes de résonance et états de transition** : étapes à plusieurs lignes, crochets et double flèche ↔,
   dessins en perspective prêts à l'emploi (chaise, Newman, bipyramide).
3. **Cycles catalytiques dessinés en cercle**, avec l'espèce active mise en évidence à chaque étape.
4. **Quiz « quel réactif ? »** à partir d'un schéma à trous, et **quiz de synthèse en plusieurs étapes**
   générés depuis la carte (« de l'alcyne à l'amide en trois étapes »).
5. **Reconnaissance du produit dessiné à main levée** (conversion du tracé en structure).
6. **Tableau de bord de progression** : courbe de rétention, fiches fragiles, calendrier des révisions.
7. **Mode examen** : série chronométrée mêlant tous les types d'exercices, avec bilan par catégorie.
8. **Fiches de synthèse transversales** : tableau des groupes protecteurs et de leur orthogonalité,
   tableau des réducteurs et des oxydants par groupe fonctionnel, règles de Baldwin, effets stéréoélectroniques.
9. **Export PDF d'une fiche** pour impression, et export de toutes les fiches en livret.
10. **Abréviations dans l'éditeur** (Ph, Bn, Boc, TBS, R) et sélection/déplacement au lasso.
11. **Recherche plein texte dans les notes et les PDF annotés**, et lien d'une annotation vers une étape.
12. **Partage de fiches** entre camarades par fichier ou QR code.
13. **Version native** (SwiftUI + PencilKit) réutilisant le même format de fiches, si un Mac devient disponible.
