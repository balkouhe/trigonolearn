import { describe, it, expect } from 'vitest';
import {
  encoderResultats,
  decoderResultats,
  construireLienPartage,
  lireLienPartage,
} from './share.js';

describe('encodage / decodage des resultats', () => {
  it('fait un aller-retour fidele (avec accents)', () => {
    const payload = { app: 'TrigonoLearn', score: 9, total: 10, note: 'élève très fort' };
    const code = encoderResultats(payload);
    expect(decoderResultats(code)).toEqual(payload);
  });

  it('renvoie null pour une chaine invalide', () => {
    expect(decoderResultats('@@@pas-du-base64@@@')).toBeNull();
  });
});

describe('liens de partage', () => {
  it('construit un lien contenant le hash de partage', () => {
    const lien = construireLienPartage({ score: 7, total: 10 }, 'https://exemple.test/app/');
    expect(lien).toContain('#partage=');
    expect(lien.startsWith('https://exemple.test/app/')).toBe(true);
  });

  it('relit un resultat depuis l URL courante', () => {
    const lien = construireLienPartage({ score: 5, total: 10 }, 'http://localhost/');
    window.location.hash = lien.substring(lien.indexOf('#'));
    const relu = lireLienPartage();
    expect(relu).toEqual({ score: 5, total: 10 });
    window.location.hash = '';
  });
});
