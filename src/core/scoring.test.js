import { describe, it, expect } from 'vitest';
import { corriger, scorer, messageScore } from './scoring.js';
import { parseNombre, formatFr } from './format.js';

describe('parseNombre', () => {
  it('accepte la virgule comme separateur', () => {
    expect(parseNombre('0,75')).toBe(0.75);
  });
  it('accepte le point', () => {
    expect(parseNombre('0.75')).toBe(0.75);
  });
  it('ignore les espaces', () => {
    expect(parseNombre('  12 ')).toBe(12);
  });
  it('renvoie NaN pour une saisie vide ou invalide', () => {
    expect(Number.isNaN(parseNombre(''))).toBe(true);
    expect(Number.isNaN(parseNombre('abc'))).toBe(true);
    expect(Number.isNaN(parseNombre(null))).toBe(true);
  });
});

describe('formatFr', () => {
  it('formate avec une virgule', () => expect(formatFr(0.7071)).toBe('0,71'));
  it('gere l infini', () => expect(formatFr(Infinity)).toBe('∞'));
});

describe('corriger — qcm', () => {
  const q = { type: 'qcm', reponse: 1, choix: ['a', 'b', 'c'] };
  it('valide le bon index', () => expect(corriger(q, 1)).toBe(true));
  it('refuse un mauvais index', () => expect(corriger(q, 0)).toBe(false));
  it('tolere une reponse en chaine ("1")', () => expect(corriger(q, '1')).toBe(true));
});

describe('corriger — vrai_faux', () => {
  const q = { type: 'vrai_faux', reponse: 1, choix: ['Vrai', 'Faux'] };
  it('valide Faux (index 1)', () => expect(corriger(q, 1)).toBe(true));
  it('refuse Vrai (index 0)', () => expect(corriger(q, 0)).toBe(false));
});

describe('corriger — saisie_numerique avec tolerance', () => {
  const q = { type: 'saisie_numerique', reponse: 6.9, tolerance: 0.2 };
  it('accepte une valeur dans la tolerance', () => {
    expect(corriger(q, '6.8')).toBe(true);
    expect(corriger(q, '7.0')).toBe(true);
    expect(corriger(q, '6,95')).toBe(true);
  });
  it('refuse une valeur hors tolerance', () => {
    expect(corriger(q, '6.5')).toBe(false);
    expect(corriger(q, '7.5')).toBe(false);
  });
  it('refuse une saisie vide/invalide', () => {
    expect(corriger(q, '')).toBe(false);
    expect(corriger(q, 'douze')).toBe(false);
  });
  it('tolerance 0 => egalite stricte', () => {
    const exact = { type: 'saisie_numerique', reponse: 5, tolerance: 0 };
    expect(corriger(exact, '5')).toBe(true);
    expect(corriger(exact, '5.001')).toBe(false);
  });
});

describe('scorer', () => {
  const questions = [
    { id: 'a', type: 'qcm', reponse: 0, choix: ['x', 'y'] },
    { id: 'b', type: 'saisie_numerique', reponse: 10, tolerance: 0.5 },
    { id: 'c', type: 'vrai_faux', reponse: 1, choix: ['Vrai', 'Faux'] },
  ];
  it('compte les bonnes reponses (par id)', () => {
    const r = scorer(questions, { a: 0, b: '10.2', c: 0 });
    expect(r.correct).toBe(2);
    expect(r.total).toBe(3);
    expect(r.ratio).toBeCloseTo(2 / 3, 5);
    expect(r.details.find((d) => d.id === 'c').ok).toBe(false);
  });
  it('gere les questions non repondues', () => {
    const r = scorer(questions, { a: 0 });
    expect(r.correct).toBe(1);
    expect(r.details[1].repondu).toBe(false);
  });
  it('fonctionne avec une cle par index', () => {
    const r = scorer(questions, { 0: 0, 1: '10', 2: 1 }, 'index');
    expect(r.correct).toBe(3);
  });
});

describe('messageScore', () => {
  it('donne un titre selon le ratio', () => {
    expect(messageScore(1).titre).toMatch(/Sans-faute/);
    expect(messageScore(0.6).titre).toMatch(/Bien joue/);
    expect(messageScore(0.2).titre).toMatch(/Bon debut/);
  });
});
