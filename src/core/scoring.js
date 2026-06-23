// =============================================================================
// COUCHE METIER — Correction et scoring (module JS pur, testable)
// =============================================================================
import { parseNombre } from './format.js';

/**
 * Corrige UNE question selon son type.
 *  - "qcm" / "vrai_faux" : la reponse attendue est l'INDEX (entier) dans `choix`.
 *  - "saisie_numerique"  : juste si |saisi - reponse| <= tolerance.
 *
 * @param {object} question  une question de questions.json
 * @param {number|string} reponse  reponse de l'eleve (index pour qcm/vf, texte/nombre pour saisie)
 * @returns {boolean} true si la reponse est correcte
 */
export function corriger(question, reponse) {
  if (!question) return false;

  switch (question.type) {
    case 'qcm':
    case 'vrai_faux':
      // On compare des index. On tolere "3" (string) ou 3 (number).
      return Number(reponse) === question.reponse;

    case 'saisie_numerique': {
      const valeur = parseNombre(reponse);
      if (Number.isNaN(valeur)) return false;
      const tolerance = question.tolerance ?? 0;
      return Math.abs(valeur - question.reponse) <= tolerance;
    }

    default:
      return false;
  }
}

/**
 * Calcule le score sur une serie de questions.
 * @param {Array} questions  liste de questions
 * @param {object} reponses  map { [id_ou_index]: reponse }
 * @param {('id'|'index')} cle  comment retrouver la reponse dans la map (defaut 'id')
 * @returns {{correct:number,total:number,ratio:number,details:Array}}
 */
export function scorer(questions, reponses, cle = 'id') {
  const details = questions.map((q, index) => {
    const clef = cle === 'index' ? index : q.id;
    const donnee = reponses ? reponses[clef] : undefined;
    const repondu = donnee !== undefined && donnee !== null && donnee !== '';
    const ok = repondu && corriger(q, donnee);
    return { id: q.id, index, ok, repondu, reponse: donnee };
  });

  const correct = details.filter((d) => d.ok).length;
  const total = questions.length;
  return {
    correct,
    total,
    ratio: total === 0 ? 0 : correct / total,
    details,
  };
}

/**
 * Petit message d'encouragement selon le ratio de reussite d'un module.
 * Repris du ton de la maquette.
 */
export function messageScore(ratio) {
  if (ratio >= 1) {
    return {
      titre: 'Sans-faute, impressionnant !',
      texte: 'Tu as tout bon. Tu peux passer au module suivant sans hesiter.',
    };
  }
  if (ratio >= 0.5) {
    return {
      titre: 'Bien joue !',
      texte: 'Tu progresses bien. Revois les questions ratees et tu seras au point.',
    };
  }
  return {
    titre: 'Bon debut !',
    texte: 'Reprends le cours tranquillement, puis retente les exercices.',
  };
}
