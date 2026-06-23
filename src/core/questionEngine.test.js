import { describe, it, expect } from 'vitest';
import {
  ORDRE_MODULES,
  construireIndex,
  resoudreTestFinal,
  getDiagnostic,
  getModule,
  getTestFinal,
  getQuestionParId,
} from './questionEngine.js';

describe('structure de la banque (donnees reelles)', () => {
  it('le diagnostic contient 8 questions', () => {
    expect(getDiagnostic()).toHaveLength(8);
  });

  it('les 7 modules existent et sont non vides', () => {
    expect(ORDRE_MODULES).toHaveLength(7);
    ORDRE_MODULES.forEach((cle) => {
      expect(getModule(cle).length).toBeGreaterThan(0);
    });
  });

  it('chaque question a un id, un type et un feedback_faux', () => {
    ORDRE_MODULES.forEach((cle) => {
      getModule(cle).forEach((q) => {
        expect(q.id).toBeTruthy();
        expect(['qcm', 'saisie_numerique', 'vrai_faux']).toContain(q.type);
        expect(q.feedback_faux).toBeTruthy();
      });
    });
  });
});

describe('resolution du test final', () => {
  it('resout exactement 10 questions valides', () => {
    const tf = getTestFinal();
    expect(tf).toHaveLength(10);
    tf.forEach((q) => expect(q.id).toBeTruthy());
  });

  it('toutes les references pointent vers des questions existantes', () => {
    const tf = getTestFinal();
    // Aucune entree ne doit avoir disparu (pas de ref cassee)
    expect(tf.filter(Boolean)).toHaveLength(10);
  });
});

describe('getQuestionParId', () => {
  it('retrouve une question de module', () => {
    expect(getQuestionParId('cst_04')?.type).toBe('saisie_numerique');
  });
  it('renvoie undefined pour un id inconnu', () => {
    expect(getQuestionParId('inexistant')).toBeUndefined();
  });
});

describe('fonctions pures (fixture)', () => {
  const fixture = {
    diagnostic: [{ id: 'd1', type: 'qcm' }],
    modules: { m1: [{ id: 'q1', type: 'qcm' }, { id: 'q2', type: 'qcm' }] },
    test_final: [{ ref: 'q2' }, { ref: 'casse' }],
  };
  it('construireIndex indexe diagnostic + modules', () => {
    const idx = construireIndex(fixture);
    expect(Object.keys(idx).sort()).toEqual(['d1', 'q1', 'q2']);
  });
  it('resoudreTestFinal ignore les references cassees', () => {
    const r = resoudreTestFinal(fixture);
    expect(r).toHaveLength(1);
    expect(r[0].id).toBe('q2');
  });
});
