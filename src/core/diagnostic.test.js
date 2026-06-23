import { describe, it, expect } from 'vitest';
import { analyserDiagnostic, niveauDepuisScore } from './diagnostic.js';
import { getDiagnostic } from './questionEngine.js';

// Construit une map de reponses { index: bonneReponse } a partir des questions.
function reponsesParfaites(questions) {
  const map = {};
  questions.forEach((q, i) => {
    map[i] = q.reponse; // index pour qcm/vf, valeur pour saisie
  });
  return map;
}

describe('analyserDiagnostic — sans-faute', () => {
  const questions = getDiagnostic();
  const res = analyserDiagnostic(questions, reponsesParfaites(questions));

  it('score = 8/8', () => {
    expect(res.score).toBe(8);
    expect(res.total).toBe(8);
  });
  it('niveau "fort"', () => expect(res.niveau).toBe('fort'));
  it('tous les themes sont forts, aucun faible', () => {
    expect(res.faibles).toHaveLength(0);
    expect(res.forts.length).toBeGreaterThan(0);
  });
});

describe('analyserDiagnostic — partiel', () => {
  const questions = getDiagnostic();
  // On repond juste, sauf on casse les 2 questions de Pythagore (index 0 et 1)
  const map = reponsesParfaites(questions);
  map[0] = 999;
  map[1] = 999;
  const res = analyserDiagnostic(questions, map);

  it('le score baisse', () => expect(res.score).toBe(6));
  it('Pythagore passe dans les faibles', () => {
    expect(res.faibles).toContain('Pythagore');
  });
});

describe('niveauDepuisScore', () => {
  it('8/8 -> fort', () => expect(niveauDepuisScore(8, 8)).toBe('fort'));
  it('5/8 -> moyen', () => expect(niveauDepuisScore(5, 8)).toBe('moyen'));
  it('2/8 -> faible', () => expect(niveauDepuisScore(2, 8)).toBe('faible'));
});
