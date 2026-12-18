// Pack « Bicycles et tricycles » : fusionnés, pontés, ou construits en cascade.
// Rédigées de mémoire : conditions typiques et références à vérifier.
const V = (s) => s + ' (à vérifier)';
const TRIENE = 'C=CC=CCCCC=CC(=O)OC';
const HYDRINDANE = 'COC(=O)C1CC=CC2CCCC12';
const FARNESOL = 'CC(C)=CCCC(C)=CCCC(C)=CCO';
const HEXYNYL_RADICAL = '[CH2]CCCC#C';
const CYCLOBUTANOLATE = '[O-]C1(C)CCC1C(C)=O';
const DIONE15 = 'CC(=O)CCCC(C)=O';
const PROPELLANE = 'C123CC1(C2)C3';
const THIYL = '[S]c1ccccc1';
const BCP_SPH = 'C12CC(C1)(C2)Sc1ccccc1';
const CYCLOPENTADIENE = 'C1C=CC=C1';
const MALEIQUE = 'O=C1OC(=O)C=C1';
const NORBORNENE_ADDUIT = 'O=C1OC(=O)C2C1C1C=CC2C1';
const AZACOPE = 'C=[NH+]CC(O)C=C';
const ACYLPYRROLIDINE = 'CC(=O)C1CCNC1';
const SUCCINALDEHYDE = 'O=CCCC=O';
const ACETONEDICARBOXYLIQUE = 'OC(=O)CC(=O)CC(O)=O';
const TROPINONE = 'CN1C2CCC1CC(=O)C2';
const CUBANE = 'C12C3C4C1C5C4C3C25';
const OXYALLYL = 'C=C([O-])[CH2+]';
const BICYCLO321 = 'O=C1CC2C=CC(C2)C1';

export default [
  {
    id: 'imda', name: 'Diels-Alder intramoléculaire (IMDA)', aka: ['IMDA', 'Diels-Alder intramoléculaire', 'bicycle fusionné'], cat: 'polycycle',
    tags: ['bicycle', 'cycloaddition', 'concerté', 'stéréocontrôle'], from: ['alcene', 'enone'], to: ['alcene', 'ester'],
    scheme: { reactants: [TRIENE], products: [HYDRINDANE], over: ['toluène ou xylène'], under: ['110–180 °C (ou acide de Lewis, t.a.)'] },
    cond: {
      reactifs: 'Triène 1 éq. (diène et diénophile reliés par une chaîne de 3 à 5 atomes), éventuellement un acide de Lewis : Et₂AlCl, BF₃·OEt₂, Me₂AlCl 0,2–1 éq., ou un catalyseur chiral (oxazaborolidine de Corey, Cu-BOX)',
      solvant: 'Toluène, xylène, benzène ; dilution 0,01–0,05 M pour éviter l’oligomérisation', temperature: '110–200 °C (tube scellé) ; −78 °C à t.a. avec un acide de Lewis', duree: '1 à 48 h', atmosphere: 'N₂, dégazé ; BHT en traces pour inhiber la polymérisation',
      traitement: 'Évaporation, chromatographie', rendement: '50–90 %',
    },
    mech: [
      { t: 'Cycloaddition concertée', mols: [TRIENE], arrows: ['0.0-1>0.0+0.8', '0.2-3>0.1-2', '0.7-8>0.3+0.7'], txt: 'Les six électrons se déplacent en même temps : les deux extrémités du diène se lient aux deux carbones du diénophile, pendant que la double liaison centrale se déplace. Deux cycles apparaissent d’un coup, puisque la chaîne qui relie les partenaires devient elle-même un cycle.' },
      { t: 'Bicycle fusionné', mols: [HYDRINDANE], txt: 'Le nouveau cycle à six et le cycle formé par la chaîne partagent une liaison : jonction fusionnée (ici un hydrindane, bicyclo[4.3.0]). Avec une chaîne d’un atome de plus, on obtient une décaline.' },
      { t: 'Deux modes d’approche', mols: ['t:état de transition « cis-fusionné » (type I, exo)', '<=>', 't:état de transition « trans-fusionné » (endo)'], txt: 'La chaîne ne peut relier les partenaires que de deux façons : elles mènent à la jonction cis ou trans. Leurs états de transition diffèrent peu en énergie, d’où l’importance des substituants, de la température et de l’acide de Lewis pour trancher.' },
    ],
    stereo: 'Jusqu’à quatre centres stéréogènes contigus créés en une étape, tous reliés entre eux : la cycloaddition est suprafaciale sur les deux partenaires (la géométrie du diène et celle du diénophile se retrouvent dans le produit) et la chaîne impose la jonction. L’acide de Lewis abaisse l’énergie d’activation, ce qui permet de travailler à froid et d’améliorer nettement la sélectivité cis/trans.',
    select: 'La longueur de la chaîne fixe la taille du second cycle (3 atomes → cyclopentane fusionné, 4 → cyclohexane). Un diénophile activé (ester, cétone, nitrile) et un diène riche accélèrent fortement ; l’effet Thorpe-Ingold d’un substituant sur la chaîne aussi. Avec un diène ou un diénophile portant un hétéroatome : version hétéro-IMDA, qui donne un bicycle oxygéné ou azoté.',
    compat: { ok: 'Esters, éthers silylés, acétals, amides', ko: 'Autres diènes ou diénophiles, alcènes polymérisables à chaud, groupes thermosensibles' },
    data: ['Deux liaisons C–C et deux cycles en une opération, avec une économie d’atomes totale', 'Les décalines des stéroïdes et des terpènes, et le squelette de nombreux polycétides, se déconnectent par IMDA'],
    analogues: ['diels-alder', 'cyclisation-polyene', 'de-mayo', 'cascade-radicalaire', 'spiro-rcm'],
    appli: 'Synthèse totale (prostaglandines, stéroïdes, dialkyldécalines des statines), construction rapide de bicycles stéréodéfinis.',
    pieges: ['Oligomérisation intermoléculaire si le milieu est concentré', 'Jonction cis/trans mal contrôlée : vérifier par RMN (NOE)', 'Rétro-Diels-Alder au-delà de 200 °C'],
    view3d: HYDRINDANE, conf: 'haute', ref: V('Roush, dans Comprehensive Organic Synthesis, vol. 5, Pergamon, 1991'),
  },
  {
    id: 'cyclisation-polyene', name: 'Cyclisation cationique de polyènes', aka: ['Stork-Eschenmoser', 'Johnson', 'cascade biomimétique', 'stéroïdes'], cat: 'polycycle',
    tags: ['polycycle', 'cascade', 'carbocation', 'biomimétique'], from: ['alcene', 'alcool'], to: ['alcool', 'alcene'],
    scheme: { reactants: [FARNESOL], products: ['t:bicycle ou tricycle trans-anti-trans'], over: ['SnCl₄ ou TfOH'], under: ['CH₂Cl₂ ou pentane, −78 °C'] },
    cond: {
      reactifs: 'Polyène portant un amorceur à une extrémité (époxyde, acétal, alcool allylique, alcène trisubstitué) 1 éq. ; promoteur : SnCl₄, TiCl₄, BF₃·OEt₂, MeAlCl₂ 1–2 éq., ou TfOH, FSO₃H ; terminaison par un alcène, un arène, un alcyne ou un fluoro-alcène',
      solvant: 'CH₂Cl₂, nitrométhane ou pentane anhydre', temperature: '−78 °C → 0 °C (la sélectivité chute si l’on réchauffe)', duree: '10 min à 2 h', atmosphere: 'N₂, anhydre',
      traitement: 'Hydrolyse (NaHCO₃ froid), extraction, chromatographie ; les produits sont souvent des mélanges à séparer', rendement: '30–80 %',
    },
    mech: [
      { t: 'Amorçage', mols: ['t:époxyde ou acétal terminal', 't:acide de Lewis', '>>', 't:carbocation tertiaire'], txt: 'L’acide de Lewis ouvre l’époxyde (ou ionise l’acétal) : un carbocation apparaît à une extrémité de la chaîne. C’est l’étape qui déclenche tout, et la seule qui demande un réactif.' },
      { t: 'Propagation en cascade', mols: ['t:cation', '>>', 't:nouveau cation, un cycle de plus'], txt: 'La double liaison voisine attaque le cation (addition Markovnikov) : un cycle se ferme et un nouveau cation tertiaire apparaît, placé pour que la double liaison suivante l’attaque à son tour. Chaque cycle est formé en mode 6-endo, ce qui donne les cycles à six des terpènes.' },
      { t: 'Terminaison', mols: ['t:cation final', 't:nucléophile ou perte de H⁺', '>>', 't:polycycle'], txt: 'Le dernier cation est piégé : perte d’un proton (alcène), capture par l’eau (alcool), ou attaque d’un arène ou d’un alcyne placé au bout de la chaîne. Trois à quatre cycles peuvent ainsi se former en une seule opération.' },
    ],
    stereo: 'Hypothèse de Stork-Eschenmoser : chaque addition est anti sur la double liaison, et la chaîne se replie en chaise. La géométrie des doubles liaisons du polyène fixe donc toute la stéréochimie du polycycle : un alcène E donne une jonction trans, un alcène Z une jonction cis. C’est l’exemple le plus spectaculaire de transfert d’information d’une chaîne vers un squelette rigide, et c’est aussi ce que fait l’enzyme (oxydosqualène cyclase) en construisant le lanostérol.',
    select: 'Le motif méthyle sur chaque double liaison assure la régiochimie 6-endo (cation tertiaire à chaque étape) : sans lui, la cascade s’arrête ou donne des cycles à cinq. Les versions enzymatiques et les catalyseurs chiraux (Yamamoto) permettent des cascades énantiosélectives.',
    compat: { ok: 'Arènes, halogénures, éthers robustes', ko: 'Groupes sensibles aux acides de Lewis, alcools libres supplémentaires, acétals' },
    data: ['L’oxydosqualène cyclase forme quatre cycles et six centres stéréogènes en une étape, avec une sélectivité parfaite', 'Johnson a utilisé un alcyne terminal, puis un fluoro-alcène, pour contrôler la terminaison (synthèse de la progestérone)'],
    analogues: ['prins', 'wagner-meerwein', 'spiro-prins', 'fc-alkylation', 'imda', 'nazarov'],
    appli: 'Stéroïdes et triterpènes (progestérone de Johnson), squelettes polycycliques en une opération, synthèses biomimétiques.',
    pieges: ['Cascades incomplètes ou terminaisons multiples : mélanges', 'Transpositions de Wagner-Meerwein en cours de route', 'Chauffer : perte de stéréosélectivité'],
    conf: 'moyenne', ref: V('Yoder, Johnston, Chem. Rev. 2005, 105, 4730'),
  },
  {
    id: 'cascade-radicalaire', name: 'Cascades radicalaires polycycliques', aka: ['cascade radicalaire', 'Curran', 'hirsutène', 'tandem 5-exo'], cat: 'polycycle',
    tags: ['polycycle', 'radical', 'cascade', 'tandem'], from: ['halogenure', 'alcene', 'alcyne'], to: ['alcane', 'alcene'],
    scheme: { reactants: ['t:iodure portant un alcène et un alcyne'], products: ['t:tricycle (ex. hirsutène)'], over: ['Bu₃SnH (0,02 M), AIBN'], under: ['benzène, 80 °C, addition lente'] },
    cond: {
      reactifs: 'Précurseur de radical (iodure, bromure, séléniure, xanthate) 1 éq. portant deux insaturations correctement placées ; Bu₃SnH 1,1–1,3 éq. en addition très lente (seringue, 6–12 h), AIBN 0,1–0,3 éq. ; variantes sans étain : (TMS)₃SiH, Et₃B/O₂, photoredox',
      solvant: 'Benzène ou toluène dégazé, 0,005–0,02 M (le milieu doit être pauvre en donneur d’hydrogène)', temperature: '80 °C (AIBN) ou t.a. (Et₃B/O₂, photoredox)', duree: '6 à 16 h', atmosphere: 'Ar ou N₂, dégazé',
      traitement: 'Élimination des résidus d’étain (KF aqueux, partage acétonitrile/hexane), chromatographie', rendement: '40–80 % pour trois cycles',
    },
    mech: [
      { t: 'Amorçage et premier radical', mols: ['t:R–I', 't:Bu₃Sn•', '>>', 't:R•', 't:Bu₃SnI'], txt: 'Le radical stannyle arrache l’iode : radical carboné, qui doit cycliser avant de rencontrer une molécule de Bu₃SnH — d’où l’addition lente et la forte dilution.' },
      { t: 'Première cyclisation 5-exo', mols: ['t:radical hexényle', '>>', 't:radical cyclopentylméthyle'], txt: 'Cyclisation 5-exo-trig, cinétiquement préférée malgré le radical primaire obtenu (règles de Beckwith-Houk) : constante de vitesse ≈ 10⁵ s⁻¹.' },
      { t: 'Seconde cyclisation sur l’alcyne', mols: [HEXYNYL_RADICAL], arrows: ['~0.0>0.0+0.4', '~0.4-5>0.0+0.4', '~0.4-5>0.5'], txt: 'Le radical formé attaque la seconde insaturation, ici un alcyne (5-exo-dig) : un deuxième cycle se ferme et il reste un radical vinylique.' },
      { t: 'Terminaison', mols: ['t:radical final', 't:Bu₃SnH', '>>', 't:polycycle', 't:Bu₃Sn•'], txt: 'Le dernier radical arrache enfin un hydrogène à l’hydrure d’étain, ce qui relance la chaîne. Deux ou trois cycles ont été formés sans jamais isoler d’intermédiaire.' },
    ],
    stereo: 'Les cyclisations radicalaires sont sous contrôle cinétique : l’état de transition de type chaise de Beckwith-Houk place les substituants en pseudo-équatorial, d’où une relation cis entre les substituants en 1 et 2 sur un cyclopentane. La stéréochimie se construit donc de proche en proche, chaque cycle imposant le suivant.',
    select: 'Tout repose sur la hiérarchie des vitesses : cyclisation (10⁵–10⁸ s⁻¹) ≫ arrachement d’hydrogène à Bu₃SnH ([Bu₃SnH] faible). Si l’hydrure est trop concentré, on isole le produit de simple réduction. Les radicaux tolèrent les fonctions polaires et protiques, ce qui dispense de protéger alcools et cétones.',
    compat: { ok: 'Alcools, cétones, esters, amides, éthers : aucune protection nécessaire', ko: 'Autres halogénures réductibles, oxygène, nitro, alcènes trop riches' },
    data: ['Synthèse de l’hirsutène par Curran : trois cycles en une opération depuis un iodure', 'La version photoredox remplace l’étain et permet de travailler à température ambiante'],
    analogues: ['cyclisation-radicalaire', 'giese', 'barton-mccombie', 'imda', 'domino-heck', 'bergman'],
    appli: 'Triquinanes et terpènes polycycliques, squelettes condensés en synthèse totale, cascades photorédox modernes.',
    pieges: ['Bu₃SnH ajouté trop vite : produit réduit non cyclisé', 'Milieu non dégazé : chaîne inhibée', 'Résidus d’étain difficiles à éliminer'],
    conf: 'moyenne', ref: V('Curran, Rakiewicz, J. Am. Chem. Soc. 1985, 107, 1448'),
  },
  {
    id: 'de-mayo', name: 'Réaction de de Mayo', aka: ['de Mayo', '[2+2] puis rétro-aldol', 'annélation à 1,5-dicétone'], cat: 'polycycle',
    tags: ['photochimie', 'cyclobutane', 'rétro-aldol', 'cycle moyen'], from: ['dicarbonyle', 'alcene'], to: ['cetone', 'dicarbonyle'],
    scheme: { reactants: ['t:énol d’une 1,3-dicétone', 'CC(C)=C'], products: [DIONE15], over: ['1) hν, [2+2]'], under: ['2) base ou acide : rétro-aldol'] },
    cond: {
      reactifs: '1,3-Dicétone (ou son éther d’énol, ou son énol acétate) 1 éq., alcène 2–10 éq. ; puis base douce (K₂CO₃, DBU, NaOH dilué) ou acide pour la fragmentation',
      solvant: 'CH₂Cl₂, MeCN ou benzène dégazé (photochimie) ; MeOH ou THF (fragmentation)', temperature: '−20 °C à t.a.', duree: '2 à 24 h d’irradiation, puis 30 min à 4 h', atmosphere: 'N₂ ou Ar, dégazé',
      traitement: 'Évaporation puis traitement basique direct : le cyclobutanol intermédiaire est rarement isolé', rendement: '40–80 % sur les deux étapes',
    },
    mech: [
      { t: 'Photocycloaddition [2+2]', mols: ['t:énol de la 1,3-dicétone', 'CC(C)=C', '>>', 't:cyclobutanol (ou cyclobutanone)'], txt: 'L’énol, chromophore conjugué, réalise une [2+2] photochimique avec l’alcène : cyclobutane portant un hydroxyle et une cétone en position voisine, c’est-à-dire un aldol cyclique.' },
      { t: 'Rétro-aldol', mols: [CYCLOBUTANOLATE], arrows: ['0.0>0.0-1', '0.1-5>0.5'], txt: 'L’alcoolate rabat le carbonyle et rompt la liaison C–C du cyclobutane : la tension du cycle à quatre (≈ 110 kJ/mol) est libérée, ce qui rend la fragmentation irréversible.' },
      { t: 'Dicétone 1,5', mols: [DIONE15], txt: 'Bilan : deux carbones ont été insérés entre les deux carbonyles. Appliquée à un alcène cyclique, la séquence agrandit le cycle de deux chaînons et donne les cycles à sept et huit, difficiles d’accès autrement.' },
    ],
    stereo: 'La [2+2] passe par un diradical triplet, donc sans stéréospécificité sur l’alcène ; en revanche, en version intramoléculaire, la jonction créée est imposée par la chaîne et les centres survivent à la fragmentation (seule la liaison du cyclobutane qui porte l’alcoolate est rompue).',
    select: 'C’est la solution classique au problème des cycles moyens (7 à 9 chaînons), inaccessibles par aldolisation directe. La variante intramoléculaire construit deux cycles puis en ouvre un : le bilan net est un cycle moyen fusionné à un cycle existant.',
    compat: { ok: 'Esters, éthers, halogénures, alcènes isolés', ko: 'Autres chromophores, oxygène, bases fortes prolongées (rétro-Michael)' },
    data: ['Le cyclobutane joue ici le rôle de réservoir d’énergie : on le fabrique pour le détruire', 'Découverte en 1962 ; toujours la méthode de choix pour certains cycles à huit chaînons'],
    analogues: ['cyclobutane-22', 'aldol-intra', 'paterno-buchi', 'norrish', 'imda'],
    appli: 'Cycles moyens des terpènes (taxanes, cératopicanes), 1,5-dicétones pour annélations ultérieures.',
    pieges: ['Ne pas dégazer avant irradiation', 'Fragmentation incomplète : doser la base', 'Régiochimie de la [2+2] avec les alcènes dissymétriques'],
    conf: 'moyenne', ref: V('de Mayo, Takeshita, Sattar, Proc. Chem. Soc. 1962, 119'),
  },
  {
    id: 'domino-heck', name: 'Cascades de Heck (domino, polycycles)', aka: ['domino Heck', 'Heck en cascade', 'Overman'], cat: 'polycycle',
    tags: ['polycycle', 'palladium', 'cascade', 'quaternaire'], from: ['arx', 'alcene'], to: ['alcene', 'arene'],
    scheme: { reactants: ['t:halogénure portant plusieurs alcènes'], products: ['t:polycycle avec centre quaternaire'], over: ['Pd(OAc)₂ / PPh₃ ou BINAP'], under: ['base, MeCN ou toluène, 80–110 °C'] },
    cond: {
      reactifs: 'Halogénure (ou triflate) de vinyle ou d’aryle portant deux ou trois insaturations 1 éq., base : Et₃N, K₂CO₃, Ag₂CO₃ ou Tl(OAc) 2 éq. (les sels d’argent et de thallium favorisent la voie cationique, meilleure pour l’énantiosélectivité)',
      catalyseur: 'Pd(OAc)₂ ou Pd₂(dba)₃ 3–10 mol % + ligand (PPh₃, dppe, BINAP ou PHOX chirale)', solvant: 'MeCN, DMF, toluène ou NMP dégazé', temperature: '80–120 °C', duree: '6 à 48 h', atmosphere: 'Ar, dégazé',
      traitement: 'Filtration sur célite, chromatographie', rendement: '40–85 %',
    },
    mech: [
      { t: 'Addition oxydante', mols: ['t:R–X', 't:Pd⁰L₂', '>>', 't:R–Pdᴵᴵ(L₂)–X'], txt: 'Le palladium(0) s’insère dans la liaison C–X.' },
      { t: 'Première carbopalladation', mols: ['t:R–Pdᴵᴵ–X', '>>', 't:alkyl-palladium cyclique'], txt: 'Le groupe organique s’additionne en syn sur la première double liaison : un cycle se ferme et le palladium se retrouve sur le carbone voisin.' },
      { t: 'Relais : seconde carbopalladation', mols: ['t:alkyl-palladium', '>>', 't:nouvel alkyl-palladium, un cycle de plus'], txt: 'Faute de β-hydrogène accessible en syn-coplanaire, le palladium ne peut pas s’échapper : il attaque la seconde insaturation. C’est en bloquant la β-élimination (centre quaternaire, géométrie) qu’on force la cascade.' },
      { t: 'Terminaison', mols: ['t:dernier alkyl-palladium', '>>', 't:polycycle', 't:Pd⁰'], txt: 'La cascade s’achève par une β-élimination enfin possible (alcène), un piégeage anionique, une carbonylation ou un couplage croisé. La base régénère le palladium(0).' },
    ],
    stereo: 'Chaque carbopalladation est syn, ce qui lie la stéréochimie des centres créés à la géométrie des alcènes. Avec une phosphine chirale (BINAP, PHOX), la première insertion devient énantiosélective et toute la cascade en hérite : c’est l’une des rares voies vers des centres quaternaires contigus énantioenrichis.',
    select: 'La condition clé est l’absence de β-hydrogène syn-coplanaire après chaque insertion. On l’obtient en créant un centre quaternaire, ou en contraignant la géométrie du cycle. Si la cascade s’interrompt, le produit est un simple produit de Heck.',
    compat: { ok: 'Esters, éthers silylés, amides, carbamates, hétérocycles', ko: 'Amines libres, thiols, alcènes trop accessibles (Heck prématurée), oxygène' },
    data: ['Overman a construit par cette voie les centres quaternaires contigus de la scopadulcine et des alcaloïdes de la gelsémine', 'Les sels d’argent piègent l’halogénure et ouvrent la voie cationique, plus sélective'],
    analogues: ['heck', 'spiro-heck', 'cascade-radicalaire', 'tsuji-trost', 'suzuki', 'cyclisation-polyene'],
    appli: 'Alcaloïdes polycycliques, centres quaternaires contigus, construction rapide de squelettes condensés en synthèse totale.',
    pieges: ['β-Élimination prématurée : cascade interrompue', 'Isomérisation des alcènes par Pd–H', 'Catalyseur désactivé par l’oxygène ou par un ligand trop donneur'],
    conf: 'moyenne', ref: V('Link, Overman, dans Metal-Catalyzed Cross-Coupling Reactions, Wiley, 1998'),
  },
  {
    id: 'bcp', name: 'Bicyclo[1.1.1]pentanes à partir du [1.1.1]propellane', aka: ['BCP', 'propellane', 'bioisostère du benzène'], cat: 'polycycle',
    tags: ['bicycle ponté', 'radical', 'chimie médicinale', 'tension'], from: ['alcane', 'halogenure'], to: ['alcane'],
    scheme: { reactants: [PROPELLANE, 'Sc1ccccc1'], products: [BCP_SPH], over: ['hν ou amorceur radicalaire'], under: ['Et₂O, t.a.'] },
    cond: {
      reactifs: '[1.1.1]Propellane 1 éq. (préparé à partir du 1,1-dibromo-2,2-bis(chlorométhyl)cyclopropane + MeLi, et conservé en solution froide dans l’éther), partenaire : thiol, iodure, halogénure d’alkyle, organolithien, ou radical engendré par photoredox 1–2 éq.',
      solvant: 'Éther, THF ou MeCN', temperature: '−40 °C à t.a.', duree: '30 min à 12 h', atmosphere: 'Ar ; le propellane est volatil et polymérise facilement',
      traitement: 'Évaporation douce, chromatographie ou distillation', rendement: '50–90 %',
    },
    mech: [
      { t: 'Attaque sur la liaison centrale', mols: [PROPELLANE, THIYL], arrows: ['~1.0>0.0+1.0', '~0.0-2>0.0+1.0', '~0.0-2>0.2'], txt: 'Le radical attaque directement la liaison C–C centrale, qui relie les deux têtes de pont. Cette liaison est si tendue (les orbitales pointent à l’opposé l’une de l’autre) qu’elle se comporte comme une liaison π : elle s’ouvre sans intermédiaire.' },
      { t: 'Radical au pont opposé', mols: ['t:radical bicyclo[1.1.1]pent-1-yle'], txt: 'Le radical se retrouve sur l’autre tête de pont, à 1,9 Å de là, parfaitement protégé des réactions parasites par la cage.' },
      { t: 'Terminaison', mols: ['t:radical BCP', 't:H–S–Ph', '>>', BCP_SPH, 't:PhS•'], txt: 'Le radical arrache un hydrogène au thiol (ou un halogène, ou se couple) : le bicyclo[1.1.1]pentane 1,3-disubstitué est formé, et la chaîne se poursuit. Avec un excès de propellane, on obtient des oligomères « staffanes ».' },
    ],
    stereo: 'Aucune stéréochimie : la cage est rigide et symétrique. C’est précisément son intérêt — les deux substituants sont tenus à 1,9 Å l’un de l’autre, parfaitement alignés, sans aucune liberté de rotation.',
    select: 'Le BCP 1,3-disubstitué remplace un benzène 1,4-disubstitué (para) en chimie médicinale : même distance entre les substituants et même linéarité, mais avec une fraction sp³ élevée, donc une meilleure solubilité, moins de liaison aux protéines plasmatiques et moins d’oxydation métabolique. Les autres partenaires possibles : organolithiens (BCP-Li), iodures (chaîne ATRA), photoredox (BCP alkylés), carbènes.',
    compat: { ok: 'Esters, éthers, amides, halogénures d’aryle', ko: 'Nucléophiles et radicaux multiples (oligomérisation), chaleur (polymérisation du propellane)' },
    data: ['Tension du propellane ≈ 400 kJ/mol ; la liaison centrale est « inversée »', 'Distance entre têtes de pont du BCP : 1,9 Å, contre 2,8 Å pour un benzène para — proche, mais pas identique'],
    analogues: ['giese', 'cyclobutane-22', 'cuaac', 'cascade-radicalaire', 'simmons-smith'],
    appli: 'Remplacement du cycle benzénique dans les médicaments (bioisostère), rigidification de chaînes, matériaux « staffanes ».',
    pieges: ['Propellane instable : le préparer et l’utiliser en solution froide', 'Oligomérisation si le piégeur est en défaut', 'Les analyses RMN du BCP sont trompeuses : signaux très simples malgré une structure complexe'],
    view3d: BCP_SPH, conf: 'moyenne', ref: V('Locke, Richardson, Lawrence, Chem. Soc. Rev. 2023 ; Wiberg, Walker, J. Am. Chem. Soc. 1982, 104, 5239'),
  },
  {
    id: 'norbornene', name: 'Bicycles pontés par Diels-Alder du cyclopentadiène', aka: ['norbornène', 'règle endo', 'rétro-Diels-Alder', 'dicyclopentadiène'], cat: 'polycycle',
    tags: ['bicycle ponté', 'cycloaddition', 'endo', 'tension'], from: ['alcene', 'ester'], to: ['alcene', 'ester'],
    scheme: { reactants: [CYCLOPENTADIENE, MALEIQUE], products: [NORBORNENE_ADDUIT], over: ['CH₂Cl₂ ou sans solvant'], under: ['0 °C → t.a.'] },
    cond: {
      reactifs: 'Cyclopentadiène fraîchement distillé (il dimérise à température ambiante : le « craquer » à 170 °C juste avant emploi) 1–1,2 éq., diénophile 1 éq. ; acide de Lewis (AlCl₃, Et₂AlCl, Sc(OTf)₃) facultatif',
      solvant: 'CH₂Cl₂, éther, toluène, ou sans solvant ; l’eau accélère fortement (effet hydrophobe)', temperature: '0 °C à t.a. (la réaction est souvent exothermique)', duree: '15 min à 4 h', atmosphere: 'N₂',
      traitement: 'Cristallisation directe (les adduits sont souvent solides), ou chromatographie', rendement: '85–99 %',
    },
    mech: [
      { t: 'Cycloaddition [4+2]', mols: [CYCLOPENTADIENE, MALEIQUE], arrows: ['0.1-2>0.1+1.5', '0.3-4>0.2-3', '1.5-6>1.6+0.4'], txt: 'Le cyclopentadiène est un diène bloqué en conformation s-cis : il réagit des centaines de fois plus vite qu’un diène acyclique, qui doit d’abord tourner. Les deux nouvelles liaisons se forment en même temps, sur la même face.' },
      { t: 'Bicycle ponté', mols: [NORBORNENE_ADDUIT], txt: 'Le carbone resté sp³ du cyclopentadiène devient le pont méthylène : le squelette bicyclo[2.2.1] (norbornane) est obtenu, avec une double liaison résiduelle et une jonction cis obligatoire.' },
      { t: 'Règle endo', mols: ['t:approche endo (favorisée, cinétique)', '<=>', 't:approche exo (plus stable, thermodynamique)'], txt: 'Le diénophile se place sous le diène, groupes attracteurs pointant vers la double liaison restante : interaction orbitalaire secondaire. L’adduit endo se forme plus vite, mais chauffer longtemps le fait basculer vers l’exo, plus stable, par rétro-Diels-Alder.' },
    ],
    stereo: 'Deux conséquences stéréochimiques sûres : la jonction est cis (addition suprafaciale sur le diène cyclique) et l’adduit cinétique est endo. La face attaquée est libre dans le cas symétrique, mais un substituant sur le pont (ou un auxiliaire chiral sur le diénophile, ou un catalyseur chiral) la fixe : c’est le banc d’essai historique des catalyseurs de Diels-Alder asymétriques.',
    select: 'La réaction est réversible : au-dessus de 150 °C, la rétro-Diels-Alder libère le cyclopentadiène. On exploite les deux sens : le dicyclopentadiène (dimère du cyclopentadiène) est « craqué » par distillation pour régénérer le monomère, et un adduit sert de groupe protecteur temporaire d’un diène ou d’un diénophile, retiré par simple chauffage.',
    compat: { ok: 'Esters, anhydrides, nitriles, cétones, halogénures', ko: 'Alcènes riches (pas de réaction), diènes concurrents, chaleur prolongée (rétro-DA)' },
    data: ['Le cyclopentadiène dimérise lentement à température ambiante : c’est sa propre Diels-Alder', 'Le norbornène tendu est le substrat de choix des métathèses ROMP et des réactions de Catellani'],
    analogues: ['diels-alder', 'imda', 'cycloaddition-43', 'rcm', 'cyclobutane-22'],
    appli: 'Squelettes pontés de terpènes et de camphre, monomères pour la ROMP, ligands et auxiliaires chiraux, tests de catalyseurs asymétriques.',
    pieges: ['Utiliser du cyclopentadiène non craqué (c’est le dimère qui réagirait)', 'Confondre endo (cinétique) et exo (thermodynamique)', 'Rétro-Diels-Alder lors d’une étape ultérieure à chaud'],
    view3d: NORBORNENE_ADDUIT, conf: 'haute', ref: V('Clayden, Greeves, Warren, Organic Chemistry, 2ᵉ éd., chap. 34'),
  },
  {
    id: 'cycloaddition-43', name: 'Cycloaddition [4+3] (cations oxyallyles)', aka: ['[4+3]', 'oxyallyle', 'Noyori', 'cycle à sept'], cat: 'polycycle',
    tags: ['bicycle ponté', 'cycloaddition', 'cation', 'cycle à sept'], from: ['halogenure', 'cetone', 'alcene'], to: ['cetone', 'alcene'],
    scheme: { reactants: [OXYALLYL, CYCLOPENTADIENE], products: [BICYCLO321], over: ['Fe₂(CO)₉ ou Zn/Cu'], under: ['à partir de l’α,α′-dibromocétone'] },
    cond: {
      reactifs: 'α,α′-Dibromocétone 1 éq. (précurseur de l’oxyallyle), réducteur : Fe₂(CO)₉ 1–2 éq. (Noyori), couple Zn/Cu, NaI/Cu, ou Et₂Zn ; diène 2–5 éq. (furane, cyclopentadiène, diène acyclique) ; variante sans métal : α-halocétone + base, ou époxyde d’énol silylé + acide de Lewis',
      solvant: 'Benzène, THF ou dichloroéthane', temperature: 't.a. à 60 °C', duree: '2 à 24 h', atmosphere: 'Ar, dégazé',
      traitement: 'Filtration des sels métalliques, chromatographie', rendement: '40–85 %',
    },
    mech: [
      { t: 'Formation du cation oxyallyle', mols: ['t:α,α′-dibromocétone', 't:Fe₂(CO)₉', '>>', OXYALLYL], txt: 'Le métal enlève les deux bromes : il reste un cation allylique portant un oxygène, l’oxyallyle, qui compte deux électrons π répartis sur trois carbones — l’équivalent « à trois atomes » d’un diénophile.' },
      { t: 'Cycloaddition [4+3]', mols: [CYCLOPENTADIENE, OXYALLYL], arrows: ['0.1-2>0.1+1.3', '0.3-4>0.2-3', '1.0-1>1.0+0.4'], txt: 'Le diène apporte quatre électrons, l’oxyallyle deux : six électrons, comme une Diels-Alder, mais sept atomes dans le cycle. Les deux liaisons se forment aux extrémités, en une seule étape (ou presque).' },
      { t: 'Bicycle ponté à sept chaînons', mols: [BICYCLO321], txt: 'Le produit est un bicyclo[3.2.1] (avec le cyclopentadiène) ou un oxabicyclo[3.2.1] (avec le furane) portant une cétone : squelette des terpènes à sept chaînons, difficile à obtenir autrement.' },
    ],
    stereo: 'Comme en Diels-Alder, l’approche est suprafaciale sur le diène et l’adduit est généralement celui où le substituant de l’oxyallyle est exo (les contraintes sont ici inversées par rapport à la règle endo classique, à cause de la forme en W de l’oxyallyle). Des versions énantiosélectives existent avec des auxiliaires sur l’oxyallyle ou des catalyseurs chiraux.',
    select: 'C’est la voie la plus directe vers les cycles à sept chaînons, pour lesquels ni l’aldolisation ni la Diels-Alder ne conviennent. Avec le furane comme diène, l’oxabicycle obtenu s’ouvre ensuite (hydrogénolyse, réduction) pour donner des cycloheptanes polyoxygénés ou des sucres rares.',
    compat: { ok: 'Esters, éthers, halogénures d’aryle', ko: 'Nucléophiles (piègent l’oxyallyle), alcènes isolés simples (trop peu réactifs), groupes réductibles par le fer' },
    data: ['Le cation oxyallyle est isoélectronique de l’anion allyle, mais déficient : c’est l’électrophile de la paire', 'Les cycles à sept des tropanes, des guaianes et du colchicine se déconnectent par [4+3]'],
    analogues: ['norbornene', 'diels-alder', 'nazarov', 'favorskii', 'imda'],
    appli: 'Terpènes à sept chaînons (guaianes, pseudoguaianes), tropinone et alcaloïdes tropaniques, cycloheptanes fonctionnalisés.',
    pieges: ['Fe₂(CO)₉ et le CO dégagé : travailler sous hotte', 'Favorskii concurrente (contraction de cycle) à partir de la même dibromocétone', 'Diènes non réactifs : préférer furane et cyclopentadiène'],
    conf: 'moyenne', ref: V('Harmata, Chem. Commun. 2010, 46, 8886'),
  },
  {
    id: 'tandem-rom-rcm', name: 'Métathèse tandem ROM/RCM', aka: ['ROM/RCM', 'métathèse tandem', 'réorganisation de cycles'], cat: 'polycycle',
    tags: ['bicycle', 'métathèse', 'ruthénium', 'tandem'], from: ['alcene'], to: ['alcene'],
    scheme: { reactants: ['t:norbornène portant deux chaînes alcényles'], products: ['t:bicycle fusionné'], over: ['Grubbs II (5 mol %)'], under: ['CH₂Cl₂, 40 °C, atmosphère d’éthylène'] },
    cond: {
      reactifs: 'Cycloalcène tendu (norbornène, cyclobutène, cyclopentène) portant deux chaînes insaturées 1 éq. ; catalyseur de Grubbs II ou Hoveyda-Grubbs II 5–10 mol % ; parfois sous éthylène (1 atm), qui relance le carbène',
      solvant: 'CH₂Cl₂ ou toluène dégazé, 5–20 mM', temperature: '40–80 °C', duree: '2 à 24 h', atmosphere: 'N₂, Ar ou éthylène',
      traitement: 'Évaporation, filtration sur silice ; retirer le ruthénium (DMSO, isocyanure ou résine thiol)', rendement: '50–90 %',
    },
    mech: [
      { t: 'Ouverture du cycle tendu (ROM)', mols: ['t:norbornène substitué', 't:Ru=CHR', '>>', 't:carbène de ruthénium à chaîne ouverte'], txt: 'Le carbène attaque la double liaison la plus tendue : le cycle s’ouvre et libère son énergie de tension, ce qui rend cette première étape irréversible. Le ruthénium se retrouve porté par la chaîne.' },
      { t: 'Première fermeture (RCM)', mols: ['t:carbène sur la chaîne', '>>', 't:premier cycle', 't:nouveau carbène'], txt: 'Le carbène rencontre la première chaîne alcényle et referme un cycle, en se déplaçant sur l’autre extrémité.' },
      { t: 'Seconde fermeture', mols: ['t:carbène déplacé', '>>', 't:bicycle fusionné', 't:Ru=CH₂'], txt: 'Le même atome de ruthénium referme le second cycle : deux nouveaux cycles sont construits sans jamais isoler d’intermédiaire ni ajouter de réactif. Le méthylidène de ruthénium repart pour un nouveau cycle catalytique.' },
    ],
    stereo: 'La métathèse ne crée pas de centre stéréogène : tous les centres proviennent du cycloalcène de départ, dont la stéréochimie (souvent issue d’une Diels-Alder) est transmise intégralement au produit. C’est la logique de la méthode : construire un bicycle facile (norbornène), puis le réorganiser.',
    select: 'Le moteur est la tension : seul un cycle tendu (norbornène ≈ 110 kJ/mol, cyclobutène) s’ouvre franchement ; un cyclohexène ne réagit pas. L’ordre des événements se contrôle par la tension (ouverture d’abord) et par la taille des cycles formés (5 et 6 favorisés). Sous éthylène, l’ouverture est facilitée mais la fermeture peut devenir réversible : c’est un équilibre à régler.',
    compat: { ok: 'Esters, éthers silylés, amides, acétals, halogénures', ko: 'Amines libres, thiols, phosphines, alcènes trisubstitués non désirés' },
    data: ['Trois étapes de métathèse avec un seul catalyseur et aucun réactif intermédiaire', 'Variante : tandem RCM/CM, ou ène-yne/RCM, pour les diènes cycliques'],
    analogues: ['rcm', 'spiro-rcm', 'metathese-croisee', 'norbornene', 'imda'],
    appli: 'Réorganisation d’un bicycle accessible en un bicycle difficile, synthèse de produits naturels azotés et oxygénés, polycycles fusionnés.',
    pieges: ['Oligomérisation (ROMP) si la concentration est trop forte', 'Isomérisation des alcènes par les hydrures de ruthénium', 'Résidus de ruthénium colorés'],
    conf: 'moyenne', ref: V('Grubbs, Handbook of Metathesis, Wiley, 2015'),
  },
  {
    id: 'aza-cope-mannich', name: 'Cascade aza-Cope/Mannich', aka: ['aza-Cope/Mannich', 'Overman', '2-aza-Cope cationique'], cat: 'polycycle',
    tags: ['bicycle', 'cascade', 'sigmatropique', 'azote'], from: ['amine', 'aldehyde', 'alcool'], to: ['amine', 'cetone'],
    scheme: { reactants: ['t:2-amino-alcool homoallylique', 'C=O'], products: [ACYLPYRROLIDINE, 'O'], over: ['CSA ou TsOH (ou tampon AcOH)'], under: ['MeCN ou benzène, 25–80 °C'] },
    cond: {
      reactifs: 'Amino-alcool portant un alcène homoallylique 1 éq., aldéhyde (formaldéhyde aqueux, paraformaldéhyde, ou autre) 1–1,5 éq., acide : CSA, TsOH, AcOH ou tampon acétate 0,1–1 éq.',
      solvant: 'MeCN, benzène, toluène ou EtOH', temperature: '25–80 °C', duree: '1 à 12 h', atmosphere: 'N₂',
      traitement: 'Basification (NaHCO₃), extraction, chromatographie', rendement: '70–95 %',
    },
    mech: [
      { t: 'Formation de l’iminium', mols: ['t:amino-alcool', 'C=O', '>>', AZACOPE, 'O'], txt: 'L’amine condense avec l’aldéhyde : ion iminium. Le système contient alors un 2-aza-1,5-diène (C=N⁺–C–C–C=C), tout ce qu’il faut pour un réarrangement sigmatropique.' },
      { t: 'Aza-Cope cationique [3,3]', mols: [AZACOPE], arrows: ['0.0-1>0.0+0.6', '0.2-3>0.1-2', '0.5-6>0.3-5'], txt: 'Réarrangement [3,3] : la liaison σ centrale se rompt pendant que la nouvelle liaison C–C se forme. La charge positive abaisse fortement la barrière — le 2-aza-Cope cationique est des millions de fois plus rapide qu’un Cope neutre. Un nouvel iminium apparaît, et l’alcool devient un énol.' },
      { t: 'Mannich intramoléculaire', mols: ['t:énol + iminium', '>>', ACYLPYRROLIDINE], txt: 'L’énol attaque aussitôt l’iminium voisin : c’est une réaction de Mannich interne, qui ferme un cycle à cinq et consomme l’iminium. Cette étape, irréversible, tire tout l’équilibre en avant.' },
      { t: 'Bilan', mols: [ACYLPYRROLIDINE], txt: 'Une 3-acylpyrrolidine, avec jusqu’à trois centres stéréogènes maîtrisés. En version cyclique, la cascade donne directement des bicycles azotés pontés.' },
    ],
    stereo: 'Le [3,3] passe par une chaise : la stéréochimie du carbinol de départ est transférée au nouveau centre, et la Mannich qui suit est elle aussi stéréodéfinie (état de transition cyclique). Le résultat est un transfert d’information complet, ce qui permet de partir d’un amino-alcool énantiopur et d’obtenir un bicycle azoté énantiopur.',
    select: 'La cascade n’avance que parce que la Mannich finale est irréversible : l’aza-Cope seul serait un équilibre. L’alcool en position 3 est indispensable — c’est lui qui devient l’énol. Les substrats cycliques (amino-cyclopentanol, amino-cyclohexanol) donnent les squelettes pontés des alcaloïdes.',
    compat: { ok: 'Esters, éthers, arènes, halogénures', ko: 'Autres nucléophiles ou carbonyles, groupes sensibles aux acides' },
    data: ['Accélération du 2-aza-Cope cationique : facteur 10⁶ à 10⁸ par rapport au Cope tout carboné', 'Overman a bâti sur cette cascade les synthèses de la strychnine et de nombreux alcaloïdes'],
    analogues: ['cope', 'mannich', 'overman', 'pictet-spengler', 'cyclisation-amination', 'claisen-rearr'],
    appli: 'Alcaloïdes pyrrolidiniques et pontés (strychnine, gelsémine, akuammicine), pyrrolidines polysubstituées en une opération.',
    pieges: ['Oublier l’alcool en position 3 : pas de Mannich, donc pas de produit', 'Acide trop fort : élimination ou polymérisation de l’iminium', 'Régiochimie de l’énol si le carbonyle est dissymétrique'],
    conf: 'moyenne', ref: V('Overman, Acc. Chem. Res. 1992, 25, 352'),
  },
  {
    id: 'robinson-schopf', name: 'Synthèse de la tropinone de Robinson-Schöpf', aka: ['Robinson-Schöpf', 'tropinone', 'double Mannich biomimétique'], cat: 'polycycle',
    tags: ['bicycle ponté', 'Mannich', 'biomimétique', 'alcaloïde'], from: ['aldehyde', 'amine', 'dicarbonyle'], to: ['amine', 'cetone'],
    scheme: { reactants: [SUCCINALDEHYDE, 'CN', ACETONEDICARBOXYLIQUE], products: [TROPINONE], over: ['tampon pH 5–7, H₂O'], under: ['t.a. ; puis − 2 CO₂'] },
    cond: {
      reactifs: 'Succinaldéhyde 1 éq., méthylamine (ou son chlorhydrate) 1 éq., acide acétonedicarboxylique 1 éq. ; tampon phosphate ou acétate pour maintenir le pH entre 5 et 7',
      solvant: 'Eau (la réaction se fait en milieu aqueux dilué, comme dans la cellule)', temperature: 't.a. (20–25 °C)', duree: '12 à 72 h', atmosphere: 'Air',
      traitement: 'Basification, extraction au chloroforme ou à l’éther ; la tropinone cristallise', rendement: '70–90 % (contre 0,75 % pour la première synthèse, en 1901, par une autre voie)',
    },
    mech: [
      { t: 'Première condensation', mols: [SUCCINALDEHYDE, 'CN', '>>', 't:iminium'], txt: 'La méthylamine condense avec l’un des deux aldéhydes : ion iminium, à pH légèrement acide (assez acide pour l’activer, assez basique pour que l’amine reste nucléophile).' },
      { t: 'Première Mannich', mols: ['t:iminium', 't:énol de l’acide acétonedicarboxylique', '>>', 't:amino-cétone ouverte'], txt: 'L’énol du β-cétoacide attaque l’iminium : première liaison C–C. L’acide acétonedicarboxylique est choisi parce que ses deux carboxyles rendent les deux côtés de la cétone nucléophiles — ils partiront ensuite.' },
      { t: 'Seconde Mannich, intramoléculaire', mols: ['t:second iminium', '>>', 't:bicycle ponté'], txt: 'L’azote, maintenant porté par la chaîne, condense avec le second aldéhyde ; l’autre côté de la cétone attaque ce nouvel iminium. Le pont azoté se referme : le squelette bicyclo[3.2.1] est en place.' },
      { t: 'Double décarboxylation', mols: ['t:bicycle diacide', '>>', TROPINONE, 't:2 CO₂'], txt: 'Les deux carboxyles, en β de la cétone, se perdent spontanément : la tropinone est obtenue. Quatre liaisons formées en une opération, dans l’eau, à température ambiante.' },
    ],
    stereo: 'Le squelette ponté n’offre qu’une seule géométrie possible : les deux ponts doivent être cis. La réaction illustre qu’une contrainte structurale peut remplacer tout contrôle stéréochimique.',
    select: 'C’est la démonstration historique du raisonnement biomimétique : Robinson a déconnecté la tropinone en trois fragments simples en imaginant ce que ferait la plante, et la synthèse a marché dans les conditions de la cellule (eau, température ambiante, pH physiologique). On remplace la méthylamine par d’autres amines, et le succinaldéhyde par le glutaraldéhyde (pseudopelletiérine, squelette à six).',
    compat: { ok: 'Milieu aqueux, fonctions polaires, substrats fragiles', ko: 'Groupes sensibles aux amines ou aux aldéhydes, substrats insolubles dans l’eau' },
    data: ['Rendement de 17 % pour Robinson en 1917, porté à plus de 90 % par Schöpf en 1935 en ajustant le pH', 'La biosynthèse végétale suit le même enchaînement à partir de l’ion N-méthyl-Δ¹-pyrrolinium'],
    analogues: ['mannich', 'aza-cope-mannich', 'biginelli', 'ugi', 'cyclisation-amination', 'paal-knorr'],
    appli: 'Tropinone, atropine et cocaïne (alcaloïdes tropaniques) ; modèle de toutes les synthèses biomimétiques multicomposantes.',
    pieges: ['pH mal contrôlé : rendements effondrés (c’est toute la leçon de Schöpf)', 'Polymérisation du succinaldéhyde, à préparer frais', 'Décarboxylation incomplète : chauffer doucement en fin de réaction'],
    view3d: TROPINONE, conf: 'haute', ref: V('Robinson, J. Chem. Soc. Trans. 1917, 111, 762 ; Schöpf, Lehmann, Justus Liebigs Ann. Chem. 1935, 518, 1'),
  },
  {
    id: 'cubane', name: 'Synthèse du cubane (Eaton)', aka: ['cubane', 'Eaton', 'cage', 'bioisostère'], cat: 'polycycle',
    tags: ['polycycle', 'tension', 'photochimie', 'contraction de cycle'], from: ['enone', 'halogenure'], to: ['acide', 'cetone'],
    scheme: { reactants: ['t:cyclopentadiénone bromée dimérisée'], products: [CUBANE], over: ['1) hν ([2+2])', '2) KOH (Favorskii)', '3) − CO₂'] , under: [] },
    cond: {
      reactifs: 'Séquence multi-étapes : bromation et dimérisation d’une cyclopentadiénone, [2+2] photochimique intramoléculaire, double contraction de Favorskii (KOH aqueux 10 %, 100 °C), puis décarboxylation (chauffage de l’acide, ou voie radicalaire de Barton)',
      solvant: 'Benzène ou acétone (photochimie) ; eau/dioxane (Favorskii)', temperature: 't.a. (hν) ; 100 °C (Favorskii) ; 150–200 °C (décarboxylation)', duree: 'Plusieurs jours au total', atmosphere: 'N₂, dégazé pour la photochimie',
      traitement: 'Acidification et cristallisation de l’acide cubane-dicarboxylique, puis décarboxylation', rendement: 'Faible globalement, mais la séquence est robuste et a été portée à l’échelle du kilogramme',
    },
    mech: [
      { t: 'Photocycloaddition [2+2] intramoléculaire', mols: ['t:dimère de cyclopentadiénone', 't:hν', '>>', 't:cage avec cyclobutane'], txt: 'L’irradiation ferme un cyclobutane entre les deux doubles liaisons tenues face à face par le dimère : c’est la pièce maîtresse de la cage, et seule la photochimie permet de la poser.' },
      { t: 'Contraction de Favorskii', mols: ['t:α-halocétone de la cage', 't:KOH', '>>', 't:acide carboxylique, cycle contracté'], txt: 'La base déclenche la transposition de Favorskii : la cyclopentanone bromée se contracte en cyclobutane portant un carboxylate. Opérée deux fois, elle transforme les deux cycles à cinq restants en cycles à quatre.' },
      { t: 'Décarboxylation', mols: ['t:acide cubane-1,4-dicarboxylique', '>>', CUBANE, 'O=C=O'], txt: 'Le retrait des deux carboxyles (voie thermique ou radicalaire de Barton) livre le cubane : huit carbones aux sommets d’un cube, avec des angles de liaison de 90° au lieu de 109,5°.' },
    ],
    stereo: 'La symétrie de la cage est totale (groupe Oh) : tous les carbones et tous les hydrogènes sont équivalents, ce que confirme un spectre RMN ¹H réduit à un seul signal. Aucune stéréochimie à contrôler, mais une géométrie extrême à construire.',
    select: 'La leçon de la synthèse est stratégique : on ne construit pas une cage tendue directement, on assemble d’abord un squelette plus facile (cycles à cinq, dimère préorganisé), puis on le contracte. La photochimie fournit la seule étape capable de rapprocher deux alcènes à l’intérieur d’une même molécule, et Favorskii fait le reste.',
    compat: { ok: 'Le cubane lui-même est remarquablement stable : il fond à 131 °C et ne se décompose pas spontanément', ko: 'Acides de Lewis forts et métaux (ouverture de cage), températures élevées' },
    data: ['Tension totale ≈ 700 kJ/mol, pourtant cinétiquement stable : rien ne permet de la libérer facilement', 'Le cubane 1,4-disubstitué est un bioisostère du benzène para, comme le BCP, et sert aussi de squelette d’explosifs à haute densité (ONC)'],
    analogues: ['cyclobutane-22', 'favorskii', 'bcp', 'barton-decarboxylation', 'norbornene'],
    appli: 'Chimie médicinale (remplacement du benzène), matériaux énergétiques, étude de la tension et de la nature des liaisons C–C.',
    pieges: ['Séquence longue : chaque étape doit être optimisée', 'Favorskii mal orientée si l’halogène est mal placé', 'Ne pas confondre le cubane avec le cunéane, son isomère obtenu par catalyse à l’argent'],
    view3d: CUBANE, conf: 'moyenne', ref: V('Eaton, Cole, J. Am. Chem. Soc. 1964, 86, 3157'),
  },
];
