// =============================================================================
// COUCHE METIER — Calculs trigonometriques (module JS pur, sans dependance React)
// =============================================================================
// Au college on raisonne en DEGRES, mais Math.cos/sin/tan attendent des RADIANS.
// Toutes les fonctions de ce module prennent/rendent des degres et font la
// conversion en interne : c'est le seul endroit ou la conversion existe.

export const PI = Math.PI;

/** Convertit des degres en radians. */
export function degToRad(deg) {
  return (deg * PI) / 180;
}

/** Convertit des radians en degres. */
export function radToDeg(rad) {
  return (rad * 180) / PI;
}

/** cosinus d'un angle donne EN DEGRES. */
export function cosDeg(deg) {
  return Math.cos(degToRad(deg));
}

/** sinus d'un angle donne EN DEGRES. */
export function sinDeg(deg) {
  return Math.sin(degToRad(deg));
}

/**
 * tangente d'un angle donne EN DEGRES.
 * A 90° (et multiples impairs) la tangente n'est pas definie -> on renvoie Infinity.
 */
export function tanDeg(deg) {
  // On normalise pour detecter proprement les 90°, 270°, ...
  const m = ((deg % 180) + 180) % 180;
  if (Math.abs(m - 90) < 1e-9) return Infinity;
  return Math.tan(degToRad(deg));
}

/** arccosinus : prend un rapport [-1,1], rend un angle EN DEGRES. */
export function acosDeg(x) {
  return radToDeg(Math.acos(x));
}

/** arcsinus : prend un rapport [-1,1], rend un angle EN DEGRES. */
export function asinDeg(x) {
  return radToDeg(Math.asin(x));
}

/** arctangente : prend un rapport, rend un angle EN DEGRES. */
export function atanDeg(x) {
  return radToDeg(Math.atan(x));
}

/** Arrondi a `decimals` decimales (par defaut 2). */
export function round(value, decimals = 2) {
  const f = 10 ** decimals;
  return Math.round(value * f) / f;
}

// -----------------------------------------------------------------------------
// Valeurs remarquables : 0°, 30°, 45°, 60°, 90°
// On fournit a la fois l'ecriture exacte (pour l'affichage du tableau) et la
// valeur decimale (pour les schemas et verifications).
// -----------------------------------------------------------------------------
export const ANGLES_REMARQUABLES = [0, 30, 45, 60, 90];

export const VALEURS_REMARQUABLES = ANGLES_REMARQUABLES.map((deg) => ({
  deg,
  cos: { exact: exactCos(deg), valeur: round(cosDeg(deg), 4) },
  sin: { exact: exactSin(deg), valeur: round(sinDeg(deg), 4) },
  tan: { exact: exactTan(deg), valeur: deg === 90 ? Infinity : round(tanDeg(deg), 4) },
}));

function exactCos(deg) {
  return { 0: '1', 30: '√3/2', 45: '√2/2', 60: '1/2', 90: '0' }[deg];
}
function exactSin(deg) {
  return { 0: '0', 30: '1/2', 45: '√2/2', 60: '√3/2', 90: '1' }[deg];
}
function exactTan(deg) {
  return { 0: '0', 30: '√3/3', 45: '1', 60: '√3', 90: '∞' }[deg];
}
