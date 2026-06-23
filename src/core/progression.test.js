import { describe, it, expect } from 'vitest';
import {
  calculerStatuts,
  progressionGlobale,
  prochainModule,
  estDeverrouille,
  STATUT,
} from './progression.js';
import { ORDRE_MODULES } from './questionEngine.js';

// Construit un profil avec des sections deverrouillees et/ou terminees.
function profil({ unlocked = [], completed = [], testFinal = null } = {}) {
  const u = {};
  unlocked.forEach((c) => (u[c] = true));
  const m = {};
  completed.forEach((c) => (m[c] = { completed: true, score: 5, total: 6 }));
  return { unlocked: u, modules: m, testFinal };
}

describe('statuts pilotes par le deverrouillage (enseignant)', () => {
  it('au depart, toutes les sections sont verrouillees', () => {
    const { modules, testFinal } = calculerStatuts({});
    ORDRE_MODULES.forEach((cle) => expect(modules[cle]).toBe(STATUT.VERROUILLE));
    expect(testFinal).toBe(STATUT.VERROUILLE);
  });

  it('un module deverrouille devient disponible', () => {
    const { modules } = calculerStatuts(profil({ unlocked: [ORDRE_MODULES[1]] }));
    expect(modules[ORDRE_MODULES[1]]).toBe(STATUT.DISPONIBLE);
    expect(modules[ORDRE_MODULES[0]]).toBe(STATUT.VERROUILLE); // les autres restent fermes
  });

  it('un module termine est marque comme tel', () => {
    const { modules } = calculerStatuts(
      profil({ unlocked: [ORDRE_MODULES[0]], completed: [ORDRE_MODULES[0]] })
    );
    expect(modules[ORDRE_MODULES[0]]).toBe(STATUT.TERMINE);
  });

  it('le test final suit son propre deverrouillage', () => {
    expect(calculerStatuts(profil({})).testFinal).toBe(STATUT.VERROUILLE);
    expect(calculerStatuts(profil({ unlocked: ['test_final'] })).testFinal).toBe(STATUT.DISPONIBLE);
    expect(calculerStatuts(profil({ testFinal: { completed: true } })).testFinal).toBe(STATUT.TERMINE);
  });

  it("le deverrouillage d'un module n'ouvre PAS les autres", () => {
    const { modules } = calculerStatuts(profil({ unlocked: [ORDRE_MODULES[0]] }));
    expect(modules[ORDRE_MODULES[1]]).toBe(STATUT.VERROUILLE);
  });
});

describe('estDeverrouille', () => {
  it('reflete le champ unlocked du profil', () => {
    const p = profil({ unlocked: ['relations'] });
    expect(estDeverrouille(p, 'relations')).toBe(true);
    expect(estDeverrouille(p, 'angle')).toBe(false);
  });
});

describe('progressionGlobale', () => {
  it('0 termine => 0%', () => {
    expect(progressionGlobale({}).pourcent).toBe(0);
  });
  it('1 section sur 8 etapes => 13%', () => {
    expect(progressionGlobale(profil({ completed: [ORDRE_MODULES[0]] })).pourcent).toBe(13);
  });
  it('tout termine (modules + test final) => 100%', () => {
    const p = profil({ completed: ORDRE_MODULES, testFinal: { completed: true } });
    expect(progressionGlobale(p).pourcent).toBe(100);
  });
});

describe('prochainModule', () => {
  it('renvoie null si rien n est deverrouille', () => {
    expect(prochainModule({})).toBeNull();
  });
  it('renvoie la 1ere section disponible', () => {
    expect(prochainModule(profil({ unlocked: [ORDRE_MODULES[2]] }))).toBe(ORDRE_MODULES[2]);
  });
});
