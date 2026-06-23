// =============================================================================
// COUCHE METIER/DONNEES — Export PDF (jsPDF)
// =============================================================================
// Genere un recapitulatif telechargeable : nom de l'eleve, scores, ET le detail
// de toutes ses reponses (corrige), avec saut de page automatique.
import { jsPDF } from 'jspdf';
import { MODULES, TEST_FINAL_META } from '../data/modules.js';
import { getDiagnostic, getModule, getTestFinal } from './questionEngine.js';
import { corriger } from './scoring.js';

const INDIGO = [79, 70, 229];
const INK = [30, 41, 59];
const GRIS = [100, 116, 139];
const VERT = [22, 163, 74];
const ROUGE = [225, 29, 72];

const PAGE_H = 297;
const BAS = 282; // limite basse avant saut de page

function dateFr() {
  try {
    return new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' });
  } catch {
    return '';
  }
}

// Reponse de l'eleve, lisible (texte du choix ou valeur saisie + unite).
function reponseLisible(q, rep) {
  if (rep === undefined || rep === null || rep === '') return '(pas de reponse)';
  if (q.type === 'saisie_numerique') return `${rep}${q.unite ? ' ' + q.unite : ''}`;
  return q.choix?.[Number(rep)] ?? '(reponse invalide)';
}

// Bonne reponse, lisible.
function bonneReponse(q) {
  if (q.type === 'saisie_numerique') return `${q.reponse}${q.unite ? ' ' + q.unite : ''}`;
  return q.choix?.[q.reponse] ?? '';
}

export function construireRecapitulatif(profil, nomEleve = profil?.nom || '') {
  const doc = new jsPDF();

  // --- Outils de mise en page (avec saut de page automatique) ---
  let y = 0;
  function ensure(h) {
    if (y + h > BAS) {
      doc.addPage();
      y = 20;
    }
  }
  function ligne(str, { x = 14, size = 10, style = 'normal', color = GRIS, gap = 5, maxW = 182 } = {}) {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lignes = doc.splitTextToSize(String(str), maxW);
    lignes.forEach((l) => {
      ensure(gap);
      doc.text(l, x, y);
      y += gap;
    });
  }

  // --- En-tete ---
  doc.setFillColor(...INDIGO);
  doc.rect(0, 0, 210, 30, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('TrigonoLearn', 14, 15);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text('Recapitulatif de progression', 14, 23);
  doc.setFontSize(9);
  doc.text(dateFr(), 196, 23, { align: 'right' });

  y = 42;

  // --- Eleve ---
  ligne(`Eleve : ${nomEleve || '_______________________'}`, { size: 13, style: 'bold', color: INK, gap: 8 });

  // --- Resume des scores ---
  y += 2;
  ligne('Resume des scores', { size: 14, style: 'bold', color: INK, gap: 8 });

  if (profil.diagnostic?.done) {
    const d = profil.diagnostic;
    ligne(`Evaluation de niveau : ${d.score} / ${d.total}  (niveau : ${d.niveau})`, { x: 16, gap: 6 });
  } else {
    ligne('Evaluation de niveau : non realisee', { x: 16, gap: 6 });
  }
  MODULES.forEach((m) => {
    const mod = profil.modules?.[m.cle];
    const val = mod?.completed ? `${mod.meilleurScore ?? mod.score} / ${mod.total}` : 'non fait';
    ligne(`${m.n}. ${m.titre} : ${val}`, { x: 16, gap: 6, color: mod?.completed ? INK : GRIS });
  });
  const tf = profil.testFinal;
  ligne(`${TEST_FINAL_META.titre} : ${tf?.completed ? `${tf.score} / ${tf.total}` : 'non fait'}`, {
    x: 16,
    gap: 6,
    style: 'bold',
    color: tf?.completed ? INK : GRIS,
  });

  // --- Detail des reponses (corrige) ---
  y += 4;
  ligne('Detail des reponses', { size: 14, style: 'bold', color: INK, gap: 8 });

  // Construit la liste des sections a detailler { titre, questions, reponses, parIndex }
  const sections = [];
  if (profil.diagnostic?.reponses) {
    sections.push({ titre: 'Evaluation de niveau', questions: getDiagnostic(), reponses: profil.diagnostic.reponses, parIndex: true });
  }
  MODULES.forEach((m) => {
    const mod = profil.modules?.[m.cle];
    if (mod?.reponses) sections.push({ titre: `${m.n}. ${m.titre}`, questions: getModule(m.cle), reponses: mod.reponses, parIndex: false });
  });
  if (profil.testFinal?.reponses) {
    sections.push({ titre: TEST_FINAL_META.titre, questions: getTestFinal(), reponses: profil.testFinal.reponses, parIndex: false });
  }

  if (sections.length === 0) {
    ligne('Aucune reponse enregistree pour le moment.', { x: 16, gap: 6 });
  }

  sections.forEach((s) => {
    y += 2;
    ensure(10);
    ligne(s.titre, { size: 12, style: 'bold', color: INDIGO, gap: 7 });

    s.questions.forEach((q, i) => {
      const rep = s.reponses[s.parIndex ? i : q.id];
      const ok = corriger(q, rep);
      ligne(`Q${i + 1}. ${q.enonce}`, { x: 16, size: 9.5, style: 'bold', color: INK, gap: 4.6 });
      ligne(`Reponse : ${reponseLisible(q, rep)}   ->  ${ok ? 'JUSTE' : 'FAUX'}`, {
        x: 18,
        size: 9.5,
        color: ok ? VERT : ROUGE,
        gap: 4.6,
      });
      if (!ok) {
        ligne(`Bonne reponse : ${bonneReponse(q)}`, { x: 18, size: 9.5, color: GRIS, gap: 4.6 });
      }
      y += 1.5;
    });
  });

  // --- Pied de page sur chaque page ---
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setTextColor(...GRIS);
    doc.setFontSize(8);
    doc.text('Genere par TrigonoLearn - application educative de trigonometrie.', 14, PAGE_H - 8);
    doc.text(`Page ${p} / ${pages}`, 196, PAGE_H - 8, { align: 'right' });
  }

  return doc;
}

/** Genere et telecharge le PDF de recapitulatif. */
export function telechargerRecapitulatif(profil, nomEleve = profil?.nom || '') {
  const doc = construireRecapitulatif(profil, nomEleve);
  const slug = (nomEleve || 'eleve').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  doc.save(`trigonolearn-${slug || 'recapitulatif'}.pdf`);
}
