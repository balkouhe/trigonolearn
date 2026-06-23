import { describe, it, expect, beforeEach } from 'vitest';
import {
  PROFIL_DEFAUT,
  chargerProfil,
  sauvegarderProfil,
  reinitialiserProfil,
  avecDiagnostic,
  avecModuleComplete,
  avecTestFinal,
  avecDeverrouillage,
  avecDeverrouillages,
} from './storage.js';

beforeEach(() => {
  reinitialiserProfil();
});

describe('persistance localStorage', () => {
  it('charge un profil par defaut quand rien n est stocke', () => {
    expect(chargerProfil()).toEqual(PROFIL_DEFAUT);
  });

  it('sauvegarde puis recharge le meme profil', () => {
    const p = { ...PROFIL_DEFAUT, diagnostic: { score: 6, done: true } };
    sauvegarderProfil(p);
    expect(chargerProfil().diagnostic.score).toBe(6);
  });

  it('reinitialise correctement', () => {
    sauvegarderProfil({ ...PROFIL_DEFAUT, diagnostic: { score: 8 } });
    reinitialiserProfil();
    expect(chargerProfil()).toEqual(PROFIL_DEFAUT);
  });
});

describe('mises a jour immutables', () => {
  it('avecDiagnostic n altere pas l original', () => {
    const base = { ...PROFIL_DEFAUT };
    const maj = avecDiagnostic(base, { score: 7, total: 8 });
    expect(maj.diagnostic.done).toBe(true);
    expect(base.diagnostic).toBeNull(); // l'original reste intact
  });

  it('avecModuleComplete marque le module termine', () => {
    const maj = avecModuleComplete(PROFIL_DEFAUT, 'vocabulaire', { score: 5, total: 6 });
    expect(maj.modules.vocabulaire.completed).toBe(true);
    expect(maj.modules.vocabulaire.meilleurScore).toBe(5);
  });

  it('avecModuleComplete conserve le meilleur score', () => {
    let p = avecModuleComplete(PROFIL_DEFAUT, 'vocabulaire', { score: 5, total: 6 });
    p = avecModuleComplete(p, 'vocabulaire', { score: 3, total: 6 });
    expect(p.modules.vocabulaire.meilleurScore).toBe(5);
    expect(p.modules.vocabulaire.score).toBe(3); // dernier essai
  });

  it('avecTestFinal enregistre le resultat final', () => {
    const maj = avecTestFinal(PROFIL_DEFAUT, { score: 9, total: 10 });
    expect(maj.testFinal.completed).toBe(true);
    expect(maj.testFinal.score).toBe(9);
  });

  it('avecDeverrouillage ouvre une section sans toucher l original', () => {
    const maj = avecDeverrouillage(PROFIL_DEFAUT, 'relations');
    expect(maj.unlocked.relations).toBe(true);
    expect(PROFIL_DEFAUT.unlocked.relations).toBeUndefined();
  });

  it('avecDeverrouillages ouvre plusieurs sections', () => {
    const maj = avecDeverrouillages(PROFIL_DEFAUT, ['angle', 'test_final']);
    expect(maj.unlocked.angle).toBe(true);
    expect(maj.unlocked.test_final).toBe(true);
  });
});
