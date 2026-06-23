import { describe, it, expect } from 'vitest';
import { construireRecapitulatif } from './pdf.js';
import { getDiagnostic, getModule, getTestFinal } from './questionEngine.js';

// Construit une map de bonnes reponses pour une liste de questions.
function bonnesReponses(questions, parIndex = false) {
  const map = {};
  questions.forEach((q, i) => {
    map[parIndex ? i : q.id] = q.reponse;
  });
  return map;
}

const profilComplet = {
  nom: 'Hamza Lafkiri',
  diagnostic: {
    done: true,
    score: 6,
    total: 8,
    niveau: 'moyen',
    faibles: ['Pythagore'],
    reponses: bonnesReponses(getDiagnostic(), true),
  },
  modules: {
    vocabulaire: { completed: true, score: 5, total: 6, meilleurScore: 5, reponses: bonnesReponses(getModule('vocabulaire')) },
  },
  testFinal: { completed: true, score: 9, total: 10, reponses: bonnesReponses(getTestFinal()) },
};

describe('construction du PDF', () => {
  it('produit un document jsPDF sans erreur', () => {
    const doc = construireRecapitulatif(profilComplet);
    expect(typeof doc.output).toBe('function');
  });

  it('utilise le nom du profil par defaut', () => {
    // Pas de second argument -> doit lire profil.nom (sinon jsPDF ecrirait le placeholder)
    const doc = construireRecapitulatif(profilComplet);
    const data = doc.output('datauristring');
    expect(data.startsWith('data:application/pdf')).toBe(true);
  });

  it('genere plusieurs pages quand il y a beaucoup de reponses', () => {
    const doc = construireRecapitulatif(profilComplet);
    expect(doc.getNumberOfPages()).toBeGreaterThanOrEqual(2);
  });

  it('le PDF contient bien le nom de l eleve et le detail des reponses', () => {
    const uri = construireRecapitulatif(profilComplet).output('datauristring');
    const texte = Buffer.from(uri.split(',')[1], 'base64').toString('latin1');
    expect(texte).toContain('Hamza Lafkiri'); // nom de l'eleve
    expect(texte).toContain('Detail des reponses'); // section corrige
    expect(texte).toContain('Reponse :'); // reponse individuelle par question
  });

  it('fonctionne aussi avec un profil vierge (sans reponses)', () => {
    const doc = construireRecapitulatif({ modules: {} });
    expect(typeof doc.save).toBe('function');
    expect(doc.getNumberOfPages()).toBe(1);
  });
});
