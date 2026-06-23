import { describe, it, expect } from 'vitest';
import { normaliserCode, codeValide, codeEnseignantValide } from './access.js';
import { CODES } from '../data/codes.js';

describe('normaliserCode', () => {
  it('met en majuscules et retire espaces/tirets', () => {
    expect(normaliserCode(' vocab-12 ')).toBe('VOCAB12');
    expect(normaliserCode('Vocab 12')).toBe('VOCAB12');
  });
  it('gere les valeurs vides', () => {
    expect(normaliserCode(null)).toBe('');
    expect(normaliserCode(undefined)).toBe('');
  });
});

describe('codeValide', () => {
  it('accepte le bon code (insensible a la casse/espaces/tirets)', () => {
    const attendu = CODES.vocabulaire; // ex. VOCAB12
    expect(codeValide('vocabulaire', attendu)).toBe(true);
    expect(codeValide('vocabulaire', attendu.toLowerCase())).toBe(true);
    expect(codeValide('vocabulaire', ` ${attendu} `)).toBe(true);
  });
  it('refuse un mauvais code', () => {
    expect(codeValide('vocabulaire', 'FAUX00')).toBe(false);
  });
  it('refuse une section inconnue', () => {
    expect(codeValide('inexistant', 'PEU-IMPORTE')).toBe(false);
  });
  it('un code de section ne deverrouille pas une autre section', () => {
    expect(codeValide('angle', CODES.vocabulaire)).toBe(false);
  });
});

describe('codeEnseignantValide', () => {
  it('accepte le code maitre', () => {
    expect(codeEnseignantValide('PROF2026')).toBe(true);
    expect(codeEnseignantValide('prof 2026')).toBe(true);
  });
  it('refuse un mauvais code', () => {
    expect(codeEnseignantValide('VOCAB12')).toBe(false);
  });
});
