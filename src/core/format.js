// =============================================================================
// COUCHE METIER — Formatage des nombres a la francaise (virgule decimale)
// =============================================================================

/**
 * Formate un nombre avec une virgule (convention francaise).
 * @param {number} value  valeur a formater
 * @param {number} decimals  nombre de decimales (defaut 2)
 * @returns {string} ex: 0,71 — ou "∞" pour l'infini
 */
export function formatFr(value, decimals = 2) {
  if (!isFinite(value)) return '∞';
  return value.toFixed(decimals).replace('.', ',');
}

/**
 * Convertit une saisie utilisateur ("0,75", " 0.75 ", "12") en nombre.
 * Accepte la virgule OU le point comme separateur decimal.
 * @returns {number} NaN si la saisie n'est pas un nombre valide.
 */
export function parseNombre(input) {
  if (typeof input === 'number') return input;
  if (input == null) return NaN;
  const nettoye = String(input).trim().replace(',', '.');
  if (nettoye === '') return NaN;
  return Number(nettoye);
}
