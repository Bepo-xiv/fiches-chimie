// Mémo : table de pKa et abréviations, avec filtre.
import { el, fill, add } from '../ui.js';
import { PKA, ABBR, PROTECT, BALDWIN } from '../../data/memo.js';
import { fold } from '../search.js';

export function renderMemo(main) {
  const q = el('input', { type: 'search', placeholder: 'Filtrer (ex. LDA, alcyne, 25)…', autocapitalize: 'off', autocorrect: 'off', spellcheck: false, oninput: () => draw() });
  const out = el('div');
  const table = (head, rows) => el('table.memo', {}, el('thead', {}, el('tr', {}, head.map((h) => el('th', {}, h)))), el('tbody', {}, rows.map((r) => el('tr', {}, r.map((c) => el('td', {}, c))))));
  function draw() {
    const f = fold(q.value);
    const keep = (r) => !f || fold(r.join(' ')).includes(f);
    fill(out, 
      el('h2', {}, 'pKa usuels'), el('p.muted', {}, 'Valeurs approximatives (eau, sauf mention), à vérifier. Une base déprotone quantitativement un acide dont le pKa est inférieur d’au moins 2 à 3 unités à celui de son acide conjugué.'),
      table(['Acide', 'pKa', 'Remarque'], PKA.filter(keep)),
      el('h2', { style: { marginTop: '22px' } }, 'Règles de Baldwin (fermetures de cycle)'),
      el('p.muted', {}, 'Le chiffre est la taille du cycle formé. « exo » : la liaison qui se rompt est à l’extérieur du cycle ; « endo » : elle est à l’intérieur. tet, trig, dig : le carbone attaqué est sp³, sp² ou sp. Ces règles disent ce qui est géométriquement accessible, pas ce qui est thermodynamiquement stable.'),
      table(['Type de cyclisation', 'Permise ?', 'Exemple'], BALDWIN.filter(keep)),
      el('h2', { style: { marginTop: '22px' } }, 'Groupes protecteurs et orthogonalité'),
      el('p.muted', {}, 'Deux groupes sont orthogonaux si chacun se retire sans toucher l’autre : acide (Boc, tBu, trityle), base (Fmoc, esters, acétates), hydrogénolyse (Bn, Cbz, BOM), fluorure (silyles, SEM), palladium (Alloc, allyle), zinc (Troc), oxydation (PMB), thiolate (nosyle), lumière (o-nitrobenzyle).'),
      table(['Groupe', 'Protège', 'Pose', 'Clivage sélectif'], PROTECT.filter(keep)),
      el('h2', { style: { marginTop: '22px' } }, 'Réactifs et abréviations'), table(['Sigle', 'Nom', 'Usage'], ABBR.filter(keep)));
  }
  draw();
  add(main, el('div.page', {}, el('h1', {}, 'Mémo'), el('div', { style: { margin: '10px 0 14px', maxWidth: '420px' } }, q), out));
}
