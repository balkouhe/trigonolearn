import { describe, it, expect } from 'vitest';
import {
  degToRad,
  radToDeg,
  cosDeg,
  sinDeg,
  tanDeg,
  acosDeg,
  asinDeg,
  atanDeg,
  round,
  VALEURS_REMARQUABLES,
} from './trigo.js';

describe('conversions deg <-> rad', () => {
  it('convertit 180° en PI radians', () => {
    expect(degToRad(180)).toBeCloseTo(Math.PI, 10);
  });
  it('convertit PI radians en 180°', () => {
    expect(radToDeg(Math.PI)).toBeCloseTo(180, 10);
  });
});

describe('cos / sin / tan en degres', () => {
  it('cos(0)=1, cos(60)=0,5, cos(90)=0', () => {
    expect(cosDeg(0)).toBeCloseTo(1, 10);
    expect(cosDeg(60)).toBeCloseTo(0.5, 10);
    expect(cosDeg(90)).toBeCloseTo(0, 10);
  });
  it('sin(30)=0,5 et sin(60)=√3/2', () => {
    expect(sinDeg(30)).toBeCloseTo(0.5, 10);
    expect(sinDeg(60)).toBeCloseTo(Math.sqrt(3) / 2, 10);
  });
  it('tan(45)=1', () => {
    expect(tanDeg(45)).toBeCloseTo(1, 10);
  });
  it('tan(90) = Infinity (non definie)', () => {
    expect(tanDeg(90)).toBe(Infinity);
  });
});

describe('fonctions inverses (arc)', () => {
  it('acos(0,5)=60°', () => expect(acosDeg(0.5)).toBeCloseTo(60, 8));
  it('asin(0,5)=30°', () => expect(asinDeg(0.5)).toBeCloseTo(30, 8));
  it('atan(1)=45°', () => expect(atanDeg(1)).toBeCloseTo(45, 8));
  it('arctan(3/7) ≈ 23° (cf. ang_02)', () =>
    expect(round(atanDeg(3 / 7), 0)).toBe(23));
});

describe('relation fondamentale cos²+sin²=1', () => {
  it('vaut 1 pour plusieurs angles', () => {
    [0, 17, 40, 60, 88].forEach((a) => {
      expect(cosDeg(a) ** 2 + sinDeg(a) ** 2).toBeCloseTo(1, 10);
    });
  });
});

describe('round', () => {
  it('arrondit a 2 decimales par defaut', () => {
    expect(round(0.66666)).toBe(0.67);
  });
  it('arrondit a n decimales', () => {
    expect(round(Math.PI, 4)).toBe(3.1416);
  });
});

describe('valeurs remarquables', () => {
  it('contient 5 angles (0/30/45/60/90)', () => {
    expect(VALEURS_REMARQUABLES.map((v) => v.deg)).toEqual([0, 30, 45, 60, 90]);
  });
  it('cos(30) exact = √3/2 et valeur ≈ 0,8660', () => {
    const v30 = VALEURS_REMARQUABLES.find((v) => v.deg === 30);
    expect(v30.cos.exact).toBe('√3/2');
    expect(v30.cos.valeur).toBeCloseTo(0.866, 3);
  });
  it('tan(90) exact = ∞', () => {
    const v90 = VALEURS_REMARQUABLES.find((v) => v.deg === 90);
    expect(v90.tan.exact).toBe('∞');
    expect(v90.tan.valeur).toBe(Infinity);
  });
});
