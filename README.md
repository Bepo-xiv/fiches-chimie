# Fiches de chimie organique

Application de fiches de réactions pour iPad et Apple Pencil : 230 réactions, mécanismes animés flèche par
flèche, révision au Pencil avec correction automatique des flèches, répétition espacée, QCM, oral blanc,
carte des réactions avec recherche de chemins de synthèse, aide à la rétrosynthèse, comparaison de fiches,
PDF manuscrits joints et annotés, éditeur de structures et de fiches.

Deux écrans reprennent la fiche de référence « Réactions et réactifs inorganiques de la chimie organique » :
**Réactifs** (230 fiches : ce que fait chaque réactif cité, quand l'utiliser, réactions liées) et **Index**
(toutes les réactions citées : un nom ouvre la fiche détaillée quand elle existe, sinon un résumé d'une ligne
donnant ce que fait la réaction, ses réactifs et ses conditions — environ 1 400 résumés).

Deux packs thématiques complètent la base : **Protections et déprotections** (24 fiches au total, dont PMB,
trityle, esters, benzylidène, dithiane, Alloc, Troc, nosyle, SEM/MEM/BOM, migrations d'acyle et de silyle,
groupes photolabiles) avec une table d'orthogonalité dans l'écran **Mémo**, et **Composés spiro**
(12 fiches : spirocétalisation, double alkylation, spiro-époxydes, désaromatisation, RCM, semi-pinacolique,
spiro-oxindoles, halolactonisation, double Michael, aza-spiro, Prins, Heck désaromatisante).

Deux autres packs couvrent la construction des squelettes : **Synthèse de cycles** (14 fiches : aldolisation
intramoléculaire, Dieckmann, Conia-ène, [2+2] photochimique, cycloadditions 1,3-dipolaires, macrolactonisation,
MIRC, [2+2+2], Dötz, aromatisation, Achmatowicz, Bergman, oxa-Michael) et **Bicycles et tricycles** (12 fiches :
Diels-Alder intramoléculaire, cascades cationiques et radicalaires, de Mayo, Heck domino, bicyclo[1.1.1]pentanes,
norbornène, [4+3], ROM/RCM tandem, aza-Cope/Mannich, tropinone, cubane), avec les règles de Baldwin dans le Mémo.

100 % hors ligne, sans compte ni serveur. Sauvegarde et restauration par fichier.

## Démarrer

- Essayer sur le PC : double-cliquer sur `essayer-sur-le-pc.bat`.
- Installer sur l'iPad : suivre [docs/GUIDE_INSTALLATION.md](docs/GUIDE_INSTALLATION.md).
- Publier une mise à jour : double-cliquer sur `publier.bat`.
- Lancer les tests : `npm test`.

## Documentation

- [Conception](docs/CONCEPTION.md) : choix techniques, modèle de données, architecture, maquettes, plan.
- [Guide d'installation](docs/GUIDE_INSTALLATION.md)
- [Ajouter des fiches](docs/AJOUTER_DES_FICHES.md)
- [Limites et idées d'évolution](docs/LIMITES_ET_IDEES.md)

## Avertissement

Les fiches sont un support de révision. Les conditions expérimentales sont des valeurs typiques à vérifier
dans la littérature ; chaque fiche indique son niveau de confiance et une référence à contrôler.

Bibliothèques incluses : OpenChemLib (BSD-3-Clause), PDF.js (Apache-2.0). Voir `vendor/`.
