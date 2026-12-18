// Pack « Composés spiro » : construire un carbone quaternaire partagé par deux cycles.
// Rédigées de mémoire : conditions typiques et références à vérifier.
const V = (s) => s + ' (à vérifier)';
const SPIROCETAL = 'O1CCCCC12OCCCC2';
const DIHYDROXYCETONE = 'OCCCCC(=O)CCCCO';
const DIONE = 'O=C1CCCC(=O)C1';
const SPIRODIONE = 'O=C1CCCC(=O)C12CCCC2';
const SPIROEPOXYDE = 'O1CC12CCCCC2';
const SPIRODIENONE = 'O=C1C=CC2(CCCO2)C=C1';
const DIALLYLCETONE = 'C=CCC1(CC=C)CCCCC1=O';
const SPIROCYCLOPENTENE = 'O=C1CCCCC12CC=CC2';
const DICYCLOHEXYLDIOL = 'OC1(CCCCC1)C1(O)CCCCC1';
const SPIRO55ONE = 'O=C1CCCCC12CCCCC2';
const METHYLENEOXINDOLE = 'O=C1Nc2ccccc2C1=Cc1ccccc1';
const SPIROOXINDOLE = 'O=C1Nc2ccccc2C12CNCC2';
const ALLYLACIDE = 'OC(=O)C1(CC=C)CCCCC1';
const SPIROLACTONE = 'O=C1OC(CI)CC12CCCCC2';
const AZASPIRO = 'C(c1ccccc1)N1CC2(C1)CCC2';
const BISBROMURE = 'BrCC1(CBr)CCC1';
const SPIROTHP = 'CC1CC(Cl)CC2(O1)CCCCC2';
const HOMOALLYL = 'OC1(CCC=C)CCCCC1';

export default [
  {
    id: 'spirocetalisation', name: 'Spirocétalisation', aka: ['spirocétal', 'spiroacétal', 'double effet anomère'], cat: 'spiro',
    tags: ['spiro', 'acétal', 'thermodynamique', 'effet anomère'], from: ['cetone', 'alcool', 'diol'], to: ['acetal', 'ether'],
    scheme: { reactants: [DIHYDROXYCETONE], products: [SPIROCETAL, 'O'], over: ['CSA ou PPTS cat.'], under: ['CH₂Cl₂ ou MeOH, t.a.'] },
    cond: {
      reactifs: 'Dihydroxycétone 1 éq., acide catalytique : CSA, PPTS, TsOH ou HCl 0,01–0,1 éq. ; souvent déclenchée simplement par la déprotection des deux hydroxyles (TBAF, HF·pyridine, hydrogénolyse)',
      solvant: 'CH₂Cl₂, MeOH ou toluène ; tamis moléculaire ou Dean-Stark pour retirer l’eau', temperature: '0 °C à t.a. (reflux pour équilibrer)', duree: '30 min à 24 h', atmosphere: 'N₂',
      traitement: 'Neutralisation (Et₃N ou NaHCO₃) avant concentration : les spirocétals se rouvrent en milieu acide aqueux', rendement: '70–95 %',
    },
    mech: [
      { t: 'Premier hémicétal', mols: ['OCCCCC(=[OH+])CCCCO'], arrows: ['0.11>0.5', '0.5-6>0.6'], txt: 'La cétone protonée est attaquée par l’un des deux hydroxyles : fermeture à six chaînons, puis perte d’un proton. L’hémicétal est en équilibre avec la forme ouverte.' },
      { t: 'Ion oxocarbénium', mols: ['t:hémicétal protoné', '>>', 'OCCCC[C+]1CCCCO1', 'O'], txt: 'L’eau part : ion oxocarbénium cyclique, stabilisé par le doublet de l’oxygène du cycle.' },
      { t: 'Fermeture du second cycle', mols: ['OCCCC[C+]1CCCCO1'], arrows: ['0.0>0.5'], txt: 'Le second hydroxyle attaque le carbone de l’oxocarbénium : le carbone devient spiranique, partagé par deux tétrahydropyranes.' },
      { t: 'Équilibrage thermodynamique', mols: [SPIROCETAL], txt: 'La réaction est entièrement réversible : le produit isolé est l’isomère le plus stable, celui où les deux oxygènes sont axiaux l’un par rapport à l’autre cycle (double effet anomère). La stéréochimie du centre spiranique n’a donc pas à être contrôlée : elle s’impose.' },
    ],
    stereo: 'Le centre spiranique est anomérique deux fois : chaque oxygène se place axialement sur l’autre cycle pour que son doublet se délocalise dans la liaison σ* C–O voisine. Cette double stabilisation (≈ 10–15 kJ/mol) fixe une seule configuration, sauf si un substituant impose une gêne 1,3-diaxiale plus coûteuse : on parle alors de spirocétal « non anomérique », qu’il faut bloquer cinétiquement.',
    select: 'Taille des cycles : 6,6 ≫ 6,5 > 5,5, le choix étant imposé par la longueur des chaînes. Si trois hydroxyles sont disponibles, c’est la combinaison la plus stable qui l’emporte, pas la plus rapide à se former.',
    compat: { ok: 'Esters, alcènes, arènes, éthers silylés robustes (TIPS, TBDPS)', ko: 'Acétals et éthers silylés labiles, groupes sensibles aux acides, alcools supplémentaires non protégés' },
    data: ['Le motif spirocétal 6,6 est présent dans les phéromones (chalcogran, olivier), les avermectines, la spongistatine, les milbémycines', 'La spirocétalisation sert souvent d’étape finale : elle « ferme » la molécule en une seule opération'],
    analogues: ['acetal', 'thp-mom', 'spiro-prins', 'benzylidene', 'hydratation'],
    appli: 'Fin de synthèse des macrolides polyéthérés et des phéromones d’insectes : deux déprotections et un acide catalytique suffisent à construire le cœur spiranique.',
    pieges: ['Isolement sans neutraliser l’acide : réouverture sur silice', 'Croire que le centre spiranique doit être contrôlé : c’est la thermodynamique qui décide', 'Un substituant axial peut inverser la préférence attendue'],
    view3d: SPIROCETAL, conf: 'haute', ref: V('Perron, Albizati, Chem. Rev. 1989, 89, 1617'),
  },
  {
    id: 'spiro-dialkylation', name: 'Spiroannélation par double alkylation d’un 1,3-dicarbonyle', aka: ['double alkylation', 'spiroannélation', 'dihalogénure'], cat: 'spiro',
    tags: ['spiro', 'énolate', 'C–C', 'quaternaire'], from: ['dicarbonyle', 'halogenure'], to: ['dicarbonyle', 'cetone'],
    scheme: { reactants: [DIONE, 'BrCCCCBr'], products: [SPIRODIONE], over: ['K₂CO₃ ou NaH (2 éq.)'], under: ['DMF ou acétone, 60 °C'] },
    cond: {
      reactifs: '1,3-Dicétone ou β-cétoester cyclique 1 éq., α,ω-dihalogénure (ou bis-mésylate) 1–1,1 éq., base 2–2,5 éq. : K₂CO₃, Cs₂CO₃, NaH ou tBuOK ; KI ou Bu₄NI catalytique pour activer un dichlorure',
      solvant: 'DMF, acétone, MeCN ou THF ; haute dilution (0,01–0,05 M) si le second cycle dépasse six chaînons', temperature: '20–80 °C', duree: '4 à 24 h', atmosphere: 'N₂',
      traitement: 'Eau, extraction, chromatographie ; le produit de dialkylation, neutre, se sépare facilement du monoalkylé acide (lavage basique)', rendement: '50–85 %',
    },
    mech: [
      { t: 'Premier énolate', mols: [DIONE, 't:base', '>>', 'O=C1CCCC([O-])=C1'], txt: 'Le carbone situé entre les deux carbonyles est très acide (pKa ≈ 5–11) : une base douce comme K₂CO₃ suffit à former l’énolate, délocalisé sur les deux carbonyles.' },
      { t: 'Première alkylation', mols: ['O=C1CCCC([O-])=C1', 'BrCCCCBr'], arrows: ['0.5-7>0.7+1.1', '1.0-1>1.0'], txt: 'L’énolate attaque par son carbone l’une des deux extrémités du dihalogénure (SN₂) : le carbone central porte maintenant une chaîne terminée par un halogène.' },
      { t: 'Seconde déprotonation et cyclisation', mols: ['O=C1CCCC([O-])=C1CCCCBr'], arrows: ['0.5-7>0.7+0.11', '0.11-12>0.12'], txt: 'Le C–H restant est encore acide : le nouvel énolate se referme sur l’autre extrémité, par voie intramoléculaire. La cyclisation à cinq chaînons est rapide.' },
      { t: 'Centre spiranique', mols: [SPIRODIONE], txt: 'Le carbone alkylé deux fois porte quatre liaisons C–C et appartient aux deux cycles : c’est le carbone spiranique, créé en un seul pot.' },
    ],
    stereo: 'Le carbone spiranique n’est pas stéréogène ici (les deux cycles sont symétriques), mais il l’est dès que l’un d’eux est substitué. Avec un dihalogénure différencié ou une organocatalyse, la première alkylation peut être rendue énantiosélective, la seconde étant imposée par la géométrie.',
    select: 'Le piège est la régiochimie : la seconde alkylation doit avoir lieu sur le même carbone que la première, ce que garantit un 1,3-dicarbonyle (un seul carbone très acide). Avec une cétone simple, les deux alkylations partent sur des carbones différents. Cycles accessibles : 3 à 7 chaînons, avec un optimum à 5 et 6 ; la O-alkylation concurrente augmente avec les solvants très polaires et les contre-ions mous.',
    compat: { ok: 'Esters, nitriles, arènes, éthers', ko: 'Autres C–H acides (alkylation ailleurs), halogénures sensibles à l’élimination, bases fortes sur substrats fragiles' },
    data: ['Après dialkylation, un β-cétoester se décarboxyle (Krapcho, LiCl/DMSO) pour laisser une spiro-cétone simple', 'Le dérivé 2,2-tétraméthylène de la cyclohexane-1,3-dione est un précurseur classique de spiro[4.5]décanes'],
    analogues: ['enolate-alkylation', 'malonique', 'sn2', 'spiro-michael', 'aza-spiro'],
    appli: 'Accès rapide aux spiro[4.5]décanes et spiro[5.5]undécanes des terpènes, squelettes spiraniques pour la chimie médicinale.',
    pieges: ['O-alkylation au lieu de C-alkylation', 'Polymérisation intermoléculaire si la dilution est trop forte', 'Élimination du dihalogénure en diène avec les bases fortes'],
    conf: 'haute', ref: V('Sannigrahi, Tetrahedron 1999, 55, 9007'),
  },
  {
    id: 'spiro-epoxyde', name: 'Spiro-époxydes par ylure de soufre', aka: ['spiroépoxyde', 'Corey-Chaykovsky sur cétone cyclique', 'oxaspiro'], cat: 'spiro',
    tags: ['spiro', 'époxyde', 'ylure', 'homologation'], from: ['cetone'], to: ['epoxyde', 'ether'],
    scheme: { reactants: ['O=C1CCCCC1', 'C[S+](C)[CH2-]'], products: [SPIROEPOXYDE, 'CSC'], over: ['Me₃S⁺I⁻, NaH'], under: ['DMSO/THF, 0 °C → t.a.'] },
    cond: {
      reactifs: 'Cétone cyclique 1 éq., iodure de triméthylsulfonium 1,2–1,5 éq., NaH ou tBuOK 1,2–1,5 éq. (ylure de sulfoxonium Me₃S(O)⁺I⁻ si le substrat est sensible)',
      solvant: 'DMSO, ou DMSO/THF', temperature: '0 °C → t.a.', duree: '1 à 6 h', atmosphere: 'N₂',
      traitement: 'Eau, extraction au pentane ou à l’éther ; les spiro-époxydes volatils se distillent', rendement: '70–95 %',
    },
    mech: [
      { t: 'Addition de l’ylure', mols: ['C[S+](C)[CH2-]', 'O=C1CCCCC1'], arrows: ['0.3>1.1', '1.0-1>1.0'], txt: 'Le carbone nucléophile de l’ylure attaque le carbonyle du cycle : bétaïne, avec un alcoolate et un sulfonium voisins.' },
      { t: 'Fermeture de l’époxyde', mols: ['C[S+](C)CC1([O-])CCCCC1'], arrows: ['0.5>0.3', '0.1-3>0.1'], txt: 'L’alcoolate attaque en SN₂ le carbone portant le sulfonium : le sulfure de diméthyle part et l’époxyde se ferme. Le carbone de l’ancienne cétone appartient désormais à deux cycles.' },
      { t: 'Spiro-époxyde', mols: [SPIROEPOXYDE, 'CSC'], txt: 'Le centre spiranique porte l’oxygène de l’époxyde : c’est un électrophile prêt à être ouvert, d’où la valeur de ce motif comme point de branchement.' },
    ],
    stereo: 'Sur une cyclohexanone substituée, l’ylure de sulfonium (addition irréversible, contrôle cinétique) attaque de préférence en axial, tandis que l’ylure de sulfoxonium (addition réversible) conduit au produit équatorial : les deux réactifs donnent deux diastéréoisomères spiro complémentaires.',
    select: 'Un spiro-époxyde s’ouvre ensuite régiosélectivement : un nucléophile attaque le CH₂ terminal (le moins encombré) en milieu basique, ce qui laisse un alcool tertiaire sur le carbone spiranique ; en milieu acide, l’attaque peut se faire sur le carbone le plus substitué, ou déclencher une migration 1,2 (semi-pinacolique) qui agrandit un cycle.',
    compat: { ok: 'Esters, éthers, alcènes isolés, acétals', ko: 'Protons acides, halogénures d’alkyle (alkylation de l’ylure), aldéhydes concurrents' },
    data: ['Le spiro-époxyde est le point de départ classique vers les alcools tertiaires spiraniques et les spiro-éthers', 'Réarrangement de Meinwald : le spiro-époxyde donne une cétone à cycle agrandi'],
    analogues: ['corey-chaykovsky', 'epoxyde-ouverture', 'spiro-semipinacol', 'epoxydation', 'spiro-dialkylation'],
    appli: 'Introduction d’un carbone supplémentaire sur un cycle, préparation de spiro-éthers et d’amino-alcools spiraniques en chimie médicinale.',
    pieges: ['Confondre les sélectivités sulfonium / sulfoxonium', 'Odeur de Me₂S', 'Ouverture prématurée de l’époxyde par les nucléophiles du milieu'],
    view3d: SPIROEPOXYDE, conf: 'haute', ref: V('Corey, Chaykovsky, J. Am. Chem. Soc. 1965, 87, 1353'),
  },
  {
    id: 'spiro-desaromatisation', name: 'Spirocyclisation par désaromatisation oxydante des phénols', aka: ['désaromatisation', 'PIDA', 'PIFA', 'spirodiénone'], cat: 'spiro',
    tags: ['spiro', 'phénol', 'iode hypervalent', 'diénone'], from: ['phenol', 'alcool'], to: ['enone', 'ether'],
    scheme: { reactants: ['OCCCc1ccc(O)cc1'], products: [SPIRODIENONE], over: ['PhI(OAc)₂'], under: ['MeCN ou HFIP, 0 °C'] },
    cond: {
      reactifs: 'Phénol portant un nucléophile en bout de chaîne (alcool, acide, amide, sulfonamide) 1 éq., PhI(OAc)₂ (PIDA) ou PhI(OCOCF₃)₂ (PIFA) 1,1–1,5 éq. ; base douce (NaHCO₃, K₂CO₃) possible',
      solvant: 'MeCN, CH₂Cl₂, ou hexafluoroisopropanol (HFIP), qui stabilise les intermédiaires cationiques', temperature: '−20 °C à t.a.', duree: '10 min à 2 h', atmosphere: 'N₂',
      traitement: 'Lavage NaHCO₃ puis Na₂S₂O₃, chromatographie rapide (les diénones sont sensibles)', rendement: '40–85 %',
    },
    mech: [
      { t: 'Formation de l’iodane', mols: ['OCCCc1ccc(O)cc1', 't:PhI(OAc)₂', '>>', 't:ArO–I(Ph)OAc', 't:AcOH'], txt: 'L’oxygène du phénol attaque l’iode(III) et déplace un acétate : le phénol est devenu porteur d’un excellent groupe partant.' },
      { t: 'Attaque du nucléophile en ipso ou en para', mols: ['t:ArO–I(Ph)OAc', '>>', 't:spirodiénone', 't:PhI'], txt: 'Le cycle, poussé par l’oxygène, expulse l’iodobenzène (très bon nucléofuge) ; le nucléophile de la chaîne attaque le carbone en para : l’aromaticité est perdue et un carbone devient spiranique. Le passage par un cation phénoxénium libre ou par une attaque concertée dépend du solvant.' },
      { t: 'Spirodiénone', mols: [SPIRODIENONE, 't:PhI + AcOH'], txt: 'Le produit est une cyclohexa-2,5-diénone dont le carbone 4 appartient aussi au nouveau cycle : motif central des alcaloïdes et des méroterpénoïdes.' },
    ],
    stereo: 'Le carbone spiranique devient stéréogène dès que le cycle formé est substitué. Les versions énantiosélectives emploient un iode(III) chiral (Ishihara, Kita) ou un catalyseur au cuivre ; sinon le produit est racémique.',
    select: 'Le nucléophile attaque en para si cette position est libre (spirodiénone) ou en ortho (spiro-ortho-diénone) si le para est bloqué. Nucléophiles possibles : alcool (éther spiro), acide (spiro-lactone), amide ou sulfonamide (spiro-lactame). La taille du cycle formé (5 ou 6) suit la longueur du bras.',
    compat: { ok: 'Esters, éthers, halogénures, alcènes non activés', ko: 'Arènes très riches (oxydés aussi), thioéthers, amines libres, phénols multiples' },
    data: ['Le HFIP augmente nettement les rendements en stabilisant les cations et en empêchant l’attaque du solvant', 'Variantes classiques : Wessely (Pb(OAc)₄) et Adler-Becker (NaIO₄)'],
    analogues: ['spiro-oxindole', 'snar', 'nitration', 'baeyer-villiger', 'spiro-heck'],
    appli: 'Synthèse d’alcaloïdes spiraniques et de produits naturels polycycliques (discorhabdines, aculéatines, cœur spiranique des méroterpénoïdes).',
    pieges: ['Diénones sensibles aux acides et aux nucléophiles : traitement rapide', 'Polymérisation si la concentration est trop forte', 'Le solvant peut jouer le rôle de nucléophile à la place du bras'],
    conf: 'moyenne', ref: V('Roche, Porco, Angew. Chem. Int. Ed. 2011, 50, 4068'),
  },
  {
    id: 'spiro-rcm', name: 'Spirocycles par métathèse cyclisante', aka: ['RCM spiro', 'double allylation', 'Grubbs II'], cat: 'spiro',
    tags: ['spiro', 'métathèse', 'ruthénium', 'quaternaire'], from: ['alcene', 'cetone'], to: ['alcene', 'cetone'],
    scheme: { reactants: [DIALLYLCETONE], products: [SPIROCYCLOPENTENE, 'C=C'], over: ['Grubbs II (5 mol %)'], under: ['CH₂Cl₂, 40 °C, 5 mM'] },
    cond: {
      reactifs: 'Diène porté par un carbone quaternaire (obtenu par double allylation d’une cétone, d’un malonate ou d’un nitrile) 1 éq., catalyseur de Grubbs II ou Hoveyda-Grubbs II 2–10 mol %',
      solvant: 'CH₂Cl₂ ou toluène dégazé, dilution 1–10 mM', temperature: '40–80 °C', duree: '1 à 12 h', atmosphere: 'N₂ ou Ar ; léger vide ou flux pour chasser l’éthylène',
      traitement: 'Évaporation, filtration sur silice ; traces de ruthénium retirées par DMSO, un isocyanure ou une résine thiol', rendement: '70–95 %',
    },
    mech: [
      { t: 'Préparation du diène', mols: ['O=C1CCCCC1', 't:LDA puis bromure d’allyle (2 fois)', '>>', DIALLYLCETONE], txt: 'Deux alkylations successives de l’énolate sur le même carbone installent le futur centre spiranique : c’est l’étape qui crée le carbone quaternaire, la métathèse ne faisant ensuite que refermer le cycle.' },
      { t: 'Cycle de métathèse', mols: [DIALLYLCETONE, 't:Ru=CHPh', '>>', 't:métallacyclobutane', '>>', 't:carbène de ruthénium cyclique'], txt: 'Le carbène du ruthénium réagit d’abord avec l’une des deux doubles liaisons ([2+2] puis cycloréversion) ; le carbène ainsi porté par la chaîne rencontre la seconde double liaison, par voie intramoléculaire.' },
      { t: 'Fermeture et libération d’éthylène', mols: [SPIROCYCLOPENTENE, 'C=C'], txt: 'La seconde cycloaddition-cycloréversion ferme le cycle et libère l’éthylène, gaz qui déplace l’équilibre. Le carbone quaternaire se retrouve partagé entre le cycle de départ et le cyclopentène nouvellement formé.' },
    ],
    stereo: 'La métathèse ne crée pas de stéréocentre ici : toute la stéréochimie est fixée lors de la double allylation. Pour un spirocycle énantioenrichi, c’est la première alkylation qu’il faut rendre asymétrique (allylation décarboxylante de Stoltz, auxiliaire d’Evans).',
    select: 'Tailles accessibles : 5, 6, 7 chaînons facilement ; les macrocycles spiraniques exigent une forte dilution. Le gem-disubstitué favorise la cyclisation (effet Thorpe-Ingold), ce qui rend la RCM particulièrement efficace sur ces substrats quaternaires. Avec un ényne à la place du diène : métathèse ène-yne et spiro-diène.',
    compat: { ok: 'Cétones, esters, éthers silylés, amines protégées, halogénures', ko: 'Alcènes supplémentaires non protégés, amines basiques libres, thiols, phosphines' },
    data: ['L’effet Thorpe-Ingold du centre quaternaire accélère nettement la fermeture', 'La RCM est devenue la méthode la plus directe pour les spirocycles carbonés de taille moyenne'],
    analogues: ['rcm', 'metathese-croisee', 'enolate-alkylation', 'spiro-dialkylation', 'tsuji-trost'],
    appli: 'Spirocycles de chimie médicinale (riches en carbones sp³), terpènes spiraniques, spiro-éthers et spiro-amines après variation du diène.',
    pieges: ['Isomérisation de la double liaison par les hydrures de ruthénium formés en fin de réaction (ajouter une benzoquinone)', 'Dimérisation intermoléculaire si la dilution est insuffisante', 'Résidus de ruthénium colorés dans le produit'],
    conf: 'haute', ref: V('Grubbs, Handbook of Metathesis, Wiley, 2015'),
  },
  {
    id: 'spiro-semipinacol', name: 'Spiro-cétones par transposition pinacolique et semi-pinacolique', aka: ['pinacolique spiro', 'spiro[5.5]undécanone', 'migration 1,2'], cat: 'spiro',
    tags: ['spiro', 'migration 1,2', 'carbocation', 'contraction-expansion'], from: ['diol', 'alcool'], to: ['cetone'],
    scheme: { reactants: [DICYCLOHEXYLDIOL], products: [SPIRO55ONE, 'O'], over: ['H₂SO₄ conc. (ou TsOH)'], under: ['Δ'] },
    cond: {
      reactifs: 'Diol 1,2 tertiaire issu d’un couplage pinacolique 1 éq., acide : H₂SO₄ concentré, TsOH, ou acide de Lewis (BF₃·OEt₂, TiCl₄) ; version semi-pinacolique : époxy-alcool ou β-hydroxy-cation engendré in situ',
      solvant: 'Sans solvant, AcOH, toluène ou CH₂Cl₂ (acides de Lewis)', temperature: 't.a. à 100 °C (−78 °C pour la version semi-pinacolique)', duree: '30 min à 6 h', atmosphere: 'N₂',
      traitement: 'Versement sur glace, neutralisation, extraction, distillation ou chromatographie', rendement: '60–90 %',
    },
    mech: [
      { t: 'Ionisation', mols: [DICYCLOHEXYLDIOL, 't:H⁺', '>>', 'OC1(CCCCC1)[C+]1CCCCC1', 'O'], txt: 'La protonation d’un des deux hydroxyles permet le départ de l’eau : carbocation tertiaire, stabilisé par le cycle.' },
      { t: 'Migration 1,2 d’une liaison du cycle', mols: ['OC1(CCCCC1)[C+]1CCCCC1'], arrows: ['0.1-2>0.2+0.7', '0.0>0.0-1'], txt: 'Une liaison C–C du premier cycle migre avec ses électrons vers le carbone cationique ; en même temps, le doublet de l’oxygène rabat la double liaison C=O. Le carbone qui reçoit la liaison appartient maintenant aux deux cycles.' },
      { t: 'Spiro-cétone', mols: [SPIRO55ONE], txt: 'Bilan : deux cyclohexanes liés par une simple liaison sont devenus un système spiranique, et le carbonyle s’est formé sur l’ancien carbinol. La force motrice est la stabilité du C=O.' },
    ],
    stereo: 'La liaison qui migre est celle qui se trouve antipériplanaire à la liaison C–O rompue : la stéréochimie du départ gouverne donc le squelette obtenu. En version semi-pinacolique (ouverture d’un époxyde ou d’un halonium par migration), la migration est concertée et stéréospécifique, et permet de construire un centre spiranique quaternaire énantiopur à partir d’un alcool allylique chiral.',
    select: 'Aptitude migratoire : la liaison la mieux alignée l’emporte, puis celle qui forme le cation le plus stable. Avec un diol dissymétrique, c’est l’hydroxyle qui donne le meilleur carbocation qui part. La version semi-pinacolique (Tsuchihashi, époxy-alcools) donne le contrôle qui manque à la version thermodynamique.',
    compat: { ok: 'Chaînes alkyle, arènes, halogénures', ko: 'Groupes sensibles aux acides forts (acétals, éthers silylés, Boc), alcènes riches' },
    data: ['Le couplage pinacolique de la cyclohexanone puis la transposition donnent le spiro[5.5]undécan-1-one en deux étapes', 'La migration 1,2 crée un carbone quaternaire sans former de liaison C–C nouvelle à partir de deux partenaires : elle réorganise ce qui existe'],
    analogues: ['pinacolique', 'wagner-meerwein', 'spiro-epoxyde', 'tiffeneau-demjanov', 'favorskii'],
    appli: 'Squelettes spiraniques de terpènes (β-vétivone, acorane), expansion-contraction de cycles en synthèse totale.',
    pieges: ['Mélanges de produits si plusieurs liaisons peuvent migrer', 'Élimination (E1) concurrente en alcène', 'Transposition en cascade vers un cation encore plus stable'],
    view3d: SPIRO55ONE, conf: 'haute', ref: V('Snape, Chem. Soc. Rev. 2007, 36, 1823'),
  },
  {
    id: 'spiro-oxindole', name: 'Spiro-oxindoles par cycloaddition [3+2]', aka: ['spirooxindole', 'ylure d’azométhine', 'oxindole méthylénique'], cat: 'spiro',
    tags: ['spiro', 'oxindole', 'cycloaddition', 'chimie médicinale'], from: ['amide', 'enone', 'amine'], to: ['amide', 'amine'],
    scheme: { reactants: [METHYLENEOXINDOLE, 't:ylure d’azométhine (sarcosine + HCHO)'], products: [SPIROOXINDOLE], over: ['toluène'], under: ['reflux'] },
    cond: {
      reactifs: 'Oxindole méthylénique (Knoevenagel entre l’oxindole et un aldéhyde) 1 éq. ; ylure d’azométhine formé in situ à partir d’un acide α-aminé (sarcosine, proline) et d’un aldéhyde, ou d’un imino-ester + base ; versions catalytiques : AgOAc ou Cu(I)/ligand chiral 5–10 mol %',
      solvant: 'Toluène, MeCN ou MeOH', temperature: '60–110 °C (t.a. en version catalytique)', duree: '1 à 12 h', atmosphere: 'N₂',
      traitement: 'Évaporation, chromatographie ; le produit cristallise souvent', rendement: '60–90 %',
    },
    mech: [
      { t: 'Préparation de l’accepteur', mols: ['O=C1Cc2ccccc2N1', 'O=Cc1ccccc1', '>>', METHYLENEOXINDOLE, 'O'], txt: 'Condensation de Knoevenagel : le C3 de l’oxindole, acide, condense avec un aldéhyde pour donner un alcène pauvre en électrons, conjugué à l’amide et au cycle aromatique.' },
      { t: 'Formation de l’ylure d’azométhine', mols: ['t:sarcosine + HCHO', '>>', 't:ylure d’azométhine', 'O=C=O', 'O'], txt: 'L’acide aminé condense avec l’aldéhyde en oxazolidinone, qui perd CO₂ : dipôle 1,3 à quatre électrons π répartis sur C–N–C.' },
      { t: 'Cycloaddition [3+2]', mols: ['t:ylure (3 atomes, 4 électrons)', METHYLENEOXINDOLE, '>>', SPIROOXINDOLE], txt: 'Le dipôle s’additionne sur la double liaison en une seule étape concertée et suprafaciale : deux liaisons C–C se forment en même temps, et le C3 de l’oxindole devient spiranique.' },
      { t: 'Spiro-pyrrolidine-oxindole', mols: [SPIROOXINDOLE], txt: 'Le produit porte jusqu’à quatre centres stéréogènes contigus, dont le carbone spiranique quaternaire, en une seule opération.' },
    ],
    stereo: 'Cycloaddition suprafaciale sur les deux partenaires : la géométrie de l’alcène et celle de l’ylure se retrouvent dans le produit (relations cis conservées). L’approche endo est généralement préférée. Avec un catalyseur chiral Cu(I) ou Ag(I) et un ligand bisphosphine, l’excès énantiomérique dépasse souvent 90 %.',
    select: 'L’oxindole méthylénique est un excellent dipolarophile parce qu’il est doublement activé (amide et aryle). Le dipôle peut être varié : ylure d’azométhine (pyrrolidine), ylure de carbonyle (tétrahydrofurane), oxyde de nitrile (isoxazoline), diazo (pyrazoline) — chaque dipôle donnant une famille de spiro-hétérocycles différente.',
    compat: { ok: 'Halogénures, éthers, esters, hétérocycles', ko: 'Autres dipolarophiles activés, aldéhydes libres concurrents, nucléophiles forts' },
    data: ['Le motif spiro-oxindole est présent dans l’horsfiline, la spirotryprostatine et les inhibiteurs de MDM2-p53 (nutlines spiraniques)', 'Le carbone spiranique quaternaire fournit une rigidité tridimensionnelle recherchée en chimie médicinale'],
    analogues: ['knoevenagel', 'diels-alder', 'cuaac', 'michael', 'spiro-desaromatisation'],
    appli: 'Chimiothèques de spiro-oxindoles pour les interactions protéine-protéine, synthèse d’alcaloïdes indoliques spiraniques.',
    pieges: ['Régiochimie du dipôle dissymétrique', 'Mélanges endo/exo sans catalyseur', 'Rétro-cycloaddition à trop haute température'],
    conf: 'moyenne', ref: V('Santos, Tetrahedron 2014, 70, 9735'),
  },
  {
    id: 'spirolactonisation', name: 'Spiro-lactones par halolactonisation', aka: ['iodolactonisation spiro', 'spirolactone', 'halolactonisation'], cat: 'spiro',
    tags: ['spiro', 'lactone', 'iodonium', 'cyclisation'], from: ['acide', 'alcene'], to: ['ester', 'halogenure'],
    scheme: { reactants: [ALLYLACIDE, 'II'], products: [SPIROLACTONE], over: ['NaHCO₃ (ou KI₃)'], under: ['MeCN/H₂O, 0 °C, obscurité'] },
    cond: {
      reactifs: 'Acide carboxylique insaturé porté par un carbone quaternaire 1 éq., I₂ 1,5–3 éq. (ou NIS, NBS), base : NaHCO₃ ou KHCO₃ 2–3 éq. ; version asymétrique : catalyseur à l’amidine ou au phosphate chiral',
      solvant: 'MeCN/H₂O, THF/H₂O ou CH₂Cl₂', temperature: '0 °C → t.a., à l’abri de la lumière', duree: '1 à 12 h', atmosphere: 'N₂',
      traitement: 'Lavage au thiosulfate (élimine l’iode résiduel) puis NaHCO₃, extraction, chromatographie', rendement: '70–95 %',
    },
    mech: [
      { t: 'Formation de l’iodonium', mols: [ALLYLACIDE, 'II'], arrows: ['0.5-6>1.0', '1.0-1>1.1'], txt: 'La double liaison attaque l’iode : ion iodonium ponté, qui bloque une face de l’alcène.' },
      { t: 'Attaque du carboxylate', mols: ['t:carboxylate + iodonium ponté', '>>', 't:lactone + I⁻'], txt: 'Le carboxylate, nucléophile interne, ouvre l’iodonium par l’arrière (anti) sur le carbone le plus substitué accessible : fermeture 5-exo, qui donne la γ-lactone.' },
      { t: 'Spiro-lactone', mols: [SPIROLACTONE], txt: 'Le carbone quaternaire portant l’acide et la chaîne insaturée appartient maintenant à la lactone et au cycle de départ : c’est le carbone spiranique. L’iode restant est un point de fonctionnalisation (radicalaire, substitution, élimination).' },
    ],
    stereo: 'L’ouverture de l’iodonium est anti : l’oxygène et l’iode se retrouvent de part et d’autre de l’ancien plan de l’alcène, ce qui fixe la stéréochimie relative des deux nouveaux centres. Le carbone spiranique, lui, était déjà en place avant la cyclisation : c’est lui qui impose la face accessible.',
    select: 'Règle de Baldwin : 5-exo-tet favorisé, d’où la γ-lactone majoritaire ; une chaîne plus longue donne la δ-lactone (6-exo). Le même principe s’applique avec un alcool (halo-éthérification, spiro-éther), un amide (spiro-lactame) ou un carbonate. L’iode est le plus utilisé car l’iodonium est assez électrophile sans être trop réactif.',
    compat: { ok: 'Esters, éthers, cétones, halogénures d’aryle', ko: 'Alcènes supplémentaires, arènes riches (iodation), amines libres, thiols' },
    data: ['L’iodolactonisation sert aussi de test de la position d’une double liaison dans une chaîne acide', 'L’iode du produit se retire par Bu₃SnH/AIBN ou se transforme en alcène par élimination (DBU)'],
    analogues: ['halohydrine', 'bromation-alcene', 'epoxyde-ouverture', 'spiro-prins', 'saponification'],
    appli: 'Spiro-lactones de terpénoïdes et de stéroïdes, construction de centres quaternaires voisins d’un carbonyle, protection temporaire d’une double liaison.',
    pieges: ['Réversibilité : la lactone peut se rouvrir, surtout avec le brome', 'Photolyse de la liaison C–I : travailler à l’abri de la lumière', 'Mélange exo/endo si la chaîne est longue'],
    conf: 'haute', ref: V('Dowle, Davies, Chem. Soc. Rev. 1979, 8, 171'),
  },
  {
    id: 'spiro-michael', name: 'Spiroannélation par double addition de Michael', aka: ['double Michael', 'annélation spiro', 'divinylcétone'], cat: 'spiro',
    tags: ['spiro', 'Michael', 'cascade', 'quaternaire'], from: ['dicarbonyle', 'enone'], to: ['cetone', 'dicarbonyle'],
    scheme: { reactants: [DIONE, 'C=CC(=O)C=C'], products: ['O=C1CCCC(=O)C12CCC(=O)CC2'], over: ['Et₃N ou K₂CO₃ cat.'], under: ['EtOH, t.a. → 60 °C'] },
    cond: {
      reactifs: '1,3-Dicarbonyle cyclique 1 éq., divinylcétone (ou deux accepteurs de Michael, ou un accepteur bis-fonctionnel) 1–1,2 éq., base catalytique : Et₃N, DBU, K₂CO₃ ou pipéridine 0,1–0,3 éq. ; versions organocatalysées (amine secondaire chirale) pour l’asymétrique',
      solvant: 'EtOH, MeCN, toluène ou sans solvant', temperature: 't.a. à 80 °C', duree: '2 à 24 h', atmosphere: 'N₂',
      traitement: 'Neutralisation, évaporation ; le produit cristallise souvent', rendement: '60–90 %',
    },
    mech: [
      { t: 'Première addition de Michael', mols: ['O=C1CCCC([O-])=C1', 'C=CC(=O)C=C'], arrows: ['0.5-7>0.7+1.0', '1.0-1>1.1-2', '1.2-3>1.3'], txt: 'L’énolate du dicarbonyle attaque le carbone β du premier accepteur : énolate de la chaîne, qui sera reprotoné.' },
      { t: 'Seconde addition, intramoléculaire', mols: ['t:adduit mono-Michael', 't:base', '>>', 't:nouvel énolate du dicarbonyle'], txt: 'Le carbone central du dicarbonyle, toujours acide, se déprotone à nouveau et attaque le second accepteur — cette fois par voie intramoléculaire, donc rapide.' },
      { t: 'Cycle fermé, centre spiranique', mols: ['O=C1CCCC(=O)C12CCC(=O)CC2'], txt: 'Les deux additions ont lieu sur le même carbone : il porte quatre liaisons C–C et appartient aux deux cycles. Une seule opération, deux liaisons C–C et un centre quaternaire.' },
    ],
    stereo: 'Le carbone spiranique est créé sans stéréocentre lorsqu’il est symétrique ; dès que les deux branches diffèrent, il devient stéréogène et la seconde addition en fixe la configuration, souvent sous contrôle thermodynamique. Les versions organocatalysées (iminium puis énamine) atteignent des excès énantiomériques élevés.',
    select: 'La double addition sur le même carbone exige un nucléophile dont un seul site est acide : un 1,3-dicarbonyle ou un cyanoacétate. Avec une cétone simple, les deux additions se répartissent sur deux carbones et il n’y a pas de spirocycle. En remplaçant la seconde addition de Michael par une aldolisation, on obtient une annélation de Robinson spiranique.',
    compat: { ok: 'Esters, nitriles, éthers, arènes', ko: 'Nucléophiles concurrents, accepteurs supplémentaires, bases fortes (rétro-Michael)' },
    data: ['La cascade est réversible : les conditions douces et longues donnent l’isomère le plus stable', 'La divinylcétone peut aussi cycliser seule par voie cationique (Nazarov) : choisir base ou acide selon le produit visé'],
    analogues: ['michael', 'robinson', 'spiro-dialkylation', 'knoevenagel', 'nazarov'],
    appli: 'Spiro-triones et spiro-diones des terpènes, squelettes spiraniques pour la chimie médicinale, cascades organocatalysées à plusieurs centres.',
    pieges: ['Polymérisation de la divinylcétone', 'Addition intermoléculaire double (deux molécules de nucléophile)', 'Rétro-Michael en milieu trop basique ou trop chaud'],
    conf: 'moyenne', ref: V('Sannigrahi, Tetrahedron 1999, 55, 9007'),
  },
  {
    id: 'aza-spiro', name: 'Aza-spirocycles par double N-alkylation', aka: ['azaspiro', 'spiro-azétidine', '2-azaspiro[3.3]heptane'], cat: 'spiro',
    tags: ['spiro', 'amine', 'SN2', 'chimie médicinale'], from: ['amine', 'halogenure'], to: ['amine'],
    scheme: { reactants: ['NCc1ccccc1', BISBROMURE], products: [AZASPIRO], over: ['K₂CO₃ ou iPr₂NEt (2,5 éq.)'], under: ['MeCN, 60–80 °C'] },
    cond: {
      reactifs: 'Amine primaire 1 éq., dihalogénure (ou bis-mésylate) porté par un carbone quaternaire 1–1,2 éq., base 2,5–3 éq. : K₂CO₃, Cs₂CO₃ ou iPr₂NEt ; KI catalytique si le partenaire est un chlorure',
      solvant: 'MeCN, DMF ou EtOH ; dilution modérée (0,05–0,2 M)', temperature: '60–100 °C (ou micro-ondes)', duree: '6 à 48 h', atmosphere: 'N₂',
      traitement: 'Filtration des sels, extraction acide-base (l’amine tertiaire passe en phase aqueuse acide), chromatographie ou cristallisation du sel', rendement: '40–80 %',
    },
    mech: [
      { t: 'Première alkylation', mols: ['NCc1ccccc1', BISBROMURE], arrows: ['0.0>1.1', '1.0-1>1.0'], txt: 'L’azote attaque en SN₂ l’un des deux carbones porteurs de brome ; la base capte le proton de l’ammonium formé.' },
      { t: 'Cyclisation intramoléculaire', mols: ['t:amine secondaire portant un second CH₂Br', '>>', 't:ammonium cyclique', '>>', AZASPIRO], txt: 'L’amine secondaire, désormais proche du second halogénure, se referme : la cyclisation à quatre chaînons est possible parce que le carbone quaternaire central rapproche les deux bras (effet Thorpe-Ingold).' },
      { t: 'Aza-spirocycle', mols: [AZASPIRO], txt: 'Le carbone quaternaire est partagé entre l’azétidine et le cyclobutane : motif 2-azaspiro[3.3]heptane, très utilisé comme remplaçant rigide de la pipéridine ou de la morpholine.' },
    ],
    stereo: 'Pas de stéréocentre créé dans le cas symétrique. L’intérêt du motif est précisément géométrique : il fixe l’orientation relative des substituants (vecteurs de sortie) là où un cycle souple en offrirait plusieurs.',
    select: 'La double alkylation d’une amine primaire s’arrête d’elle-même : une fois le cycle formé, l’amine tertiaire est trop encombrée pour être quaternisée rapidement. Variantes : sulfonamide (NsNH₂, TsNH₂) à la place de l’amine, ce qui améliore le rendement puis se retire ; ou amination réductrice double pour les cycles à six.',
    compat: { ok: 'Esters, éthers, arènes, hétérocycles', ko: 'Autres nucléophiles (alcools, thiols), substrats sensibles aux bases chaudes, amines secondaires (pas de cyclisation)' },
    data: ['Les azaspiro[3.3]heptanes remplacent la pipérazine ou la morpholine en augmentant la fraction sp³ et la solubilité', 'La quaternisation finale en sel d’ammonium est la réaction parasite principale'],
    analogues: ['gabriel', 'sn2', 'spiro-dialkylation', 'amination-reductrice', 'nosyle'],
    appli: 'Fragments rigides en chimie médicinale (remplacement de cycles plats par des spirocycles sp³), amines contraintes pour les bibliothèques de criblage.',
    pieges: ['Formation de sel d’ammonium quaternaire', 'Oligomérisation intermoléculaire', 'Cyclisation lente en quatre chaînons : chauffer et diluer'],
    conf: 'moyenne', ref: V('Carreira, Fessard, Chem. Rev. 2014, 114, 8257'),
  },
  {
    id: 'spiro-prins', name: 'Spiro-tétrahydropyranes par cyclisation de Prins', aka: ['Prins spiro', 'spiro-THP', 'oxocarbénium'], cat: 'spiro',
    tags: ['spiro', 'oxocarbénium', 'tétrahydropyrane', 'cascade'], from: ['alcool', 'aldehyde', 'alcene'], to: ['ether', 'halogenure'],
    scheme: { reactants: [HOMOALLYL, 'CC=O'], products: [SPIROTHP], over: ['TMSCl / acide de Lewis'], under: ['CH₂Cl₂, −78 → 0 °C'] },
    cond: {
      reactifs: 'Alcool homoallylique tertiaire (porté par un cycle) 1 éq., aldéhyde 1,1–1,5 éq., promoteur : TMSCl, BF₃·OEt₂, SnBr₄, InCl₃ ou TFA 1–1,5 éq. ; la source d’halogénure fixe le substituant en C4',
      solvant: 'CH₂Cl₂ ou MeCN anhydre', temperature: '−78 °C → 0 °C', duree: '30 min à 4 h', atmosphere: 'N₂, anhydre',
      traitement: 'Hydrolyse (NaHCO₃), extraction, chromatographie', rendement: '55–85 %',
    },
    mech: [
      { t: 'Formation de l’oxocarbénium', mols: [HOMOALLYL, 'CC=O', '>>', 'CC=[O+]C1(CCC=C)CCCCC1', 'O'], txt: 'L’alcool et l’aldéhyde condensent en hémiacétal, qui perd l’eau sous l’action de l’acide de Lewis : ion oxocarbénium. C’est l’électrophile de la cascade.' },
      { t: 'Attaque de l’alcène', mols: ['CC=[O+]C1(CCC=C)CCCCC1'], arrows: ['0.6-7>0.7+0.1', '0.1-2>0.2'], txt: 'La double liaison attaque le carbone de l’oxocarbénium par son carbone terminal : fermeture à six chaînons en conformation chaise, et carbocation en position 4 du nouveau cycle.' },
      { t: 'Piégeage du cation', mols: ['t:cation en C4', 't:Cl⁻', '>>', SPIROTHP], txt: 'Un nucléophile (chlorure, bromure, acétate, ou un arène interne) capte le cation : tétrahydropyrane 4-substitué, dont un carbone est spiranique avec le cycle de départ.' },
    ],
    stereo: 'L’état de transition est une chaise : tous les substituants se placent en équatorial, d’où un tétrahydropyrane 2,6-cis et un nucléophile en C4 équatorial. La stéréochimie est donc prévisible, ce qui fait la valeur de la réaction. Réaction parasite à connaître : l’oxonia-Cope, qui scinde l’oxocarbénium et brouille la pureté optique.',
    select: 'Le carbone spiranique provient de l’alcool tertiaire cyclique : il est en place dès le départ, la cascade ne faisant que construire le second cycle autour. Variantes : aza-Prins (imine, spiro-pipéridine), Prins-pinacolique (migration après cyclisation), cascades Prins-Friedel-Crafts quand un arène piège le cation.',
    compat: { ok: 'Halogénures, esters, arènes', ko: 'Acétals, éthers silylés, groupes sensibles aux acides de Lewis, alcènes riches supplémentaires' },
    data: ['Les tétrahydropyranes 2,6-cis sont le motif central des polyéthers marins', 'Le choix du promoteur fixe la nature du substituant en C4 (Cl avec TMSCl/SnCl₄, Br avec SnBr₄, OAc avec AcOH)'],
    analogues: ['prins', 'spirocetalisation', 'sakurai', 'spirolactonisation', 'nazarov'],
    appli: 'Spiro-éthers de produits naturels, analogues contraints de tétrahydropyranes en chimie médicinale.',
    pieges: ['Oxonia-Cope : perte de contrôle stéréochimique', 'Élimination du cation en alcène (produit de Prins « ouvert »)', 'Polymérisation si l’alcène est trop riche'],
    conf: 'moyenne', ref: V('Olier, Kaafarani, Gastaldi, Bertrand, Tetrahedron 2010, 66, 413'),
  },
  {
    id: 'spiro-heck', name: 'Spirocycles par réaction de Heck désaromatisante', aka: ['Heck désaromatisante', 'spiro quaternaire', 'palladium'], cat: 'spiro',
    tags: ['spiro', 'palladium', 'désaromatisation', 'quaternaire'], from: ['arx', 'arene'], to: ['enone', 'alcene'],
    scheme: { reactants: ['t:aryl halide portant un cycle aromatique accepteur'], products: ['t:spirocycle désaromatisé'], over: ['Pd(OAc)₂ / phosphine chirale'], under: ['base, toluène, 80–110 °C'] },
    cond: {
      reactifs: 'Substrat portant un halogénure (ou triflate) d’aryle et, au bout d’un bras court, un cycle aromatique ou une diénone prête à être désaromatisée 1 éq. ; base : Cs₂CO₃, K₂CO₃ ou Et₃N 2 éq.',
      catalyseur: 'Pd(OAc)₂ ou Pd₂(dba)₃ 5–10 mol % + phosphine (PPh₃, BINAP, PHOX chirale) 10–20 mol %', solvant: 'Toluène, DMF ou dioxane dégazé', temperature: '80–110 °C', duree: '6 à 24 h', atmosphere: 'Ar, dégazé',
      traitement: 'Filtration sur célite, chromatographie', rendement: '45–85 %',
    },
    mech: [
      { t: 'Addition oxydante', mols: ['t:Ar–X', 't:Pd⁰L₂', '>>', 't:Ar–Pdᴵᴵ(L₂)–X'], txt: 'Le palladium(0) s’insère dans la liaison C–X de l’halogénure d’aryle.' },
      { t: 'Carbopalladation désaromatisante', mols: ['t:Ar–Pdᴵᴵ–X', '>>', 't:σ-alkyl-palladium sur un cycle désaromatisé'], txt: 'L’arylpalladium s’additionne sur une double liaison du cycle aromatique voisin : c’est l’étape qui coûte l’aromaticité et crée le carbone quaternaire spiranique. Le palladium reste sur le carbone adjacent.' },
      { t: 'Terminaison', mols: ['t:σ-alkyl-palladium', '>>', 't:spiro-diénone ou spiro-diène', 't:Pd⁰'], txt: 'Faute de liaison C–H en β syn-coplanaire disponible, l’intermédiaire se termine autrement : β-élimination contrainte, protodémétallation, ou piégeage par un second partenaire (cascade de Heck). Le palladium(0) est régénéré par la base.' },
    ],
    stereo: 'La carbopalladation est syn : le nouveau C–C et le palladium arrivent du même côté. Avec une phosphine chirale (PHOX, BINAP) ou un ligand carbène, le centre spiranique quaternaire est créé énantiosélectivement — un des rares moyens d’atteindre ce type de centre avec un excès énantiomérique élevé.',
    select: 'Il faut que le cycle attaqué soit désaromatisable sans coût prohibitif : phénol protégé en diénone, naphtalène, indole, pyrrole ou cycle portant des groupes attracteurs. La longueur du bras fixe la taille du cycle formé (5 ou 6 chaînons). La réaction se termine mal si une β-élimination facile existe : il faut l’empêcher pour que le centre quaternaire survive.',
    compat: { ok: 'Esters, éthers, amides, carbamates, hétérocycles', ko: 'Alcènes supplémentaires réactifs, amines libres, thiols, oxygène' },
    data: ['Sans β-H disponible, le palladium ne peut pas « défaire » ce qu’il vient de construire : c’est la clé de la méthode', 'La version asymétrique a été développée notamment par Overman pour les alcaloïdes spiraniques'],
    analogues: ['heck', 'spiro-desaromatisation', 'suzuki', 'tsuji-trost', 'spiro-rcm'],
    appli: 'Synthèse totale d’alcaloïdes à centre quaternaire spiranique (série des amaryllidacées, oxindoles), construction énantiosélective de carbones quaternaires.',
    pieges: ['β-Élimination qui détruit le centre quaternaire', 'Réduction de l’halogénure d’aryle (protodéhalogénation)', 'Milieu non dégazé : palladium noir'],
    conf: 'basse', ref: V('Roche, Porco, Angew. Chem. Int. Ed. 2011, 50, 4068'),
  },
];
