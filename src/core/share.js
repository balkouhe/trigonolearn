// =============================================================================
// COUCHE METIER/DONNEES — Partage des resultats par lien (URL)
// =============================================================================
// On encode un petit resume des resultats dans le hash de l'URL (#partage=...).
// Aucun serveur : tout est contenu dans le lien lui-meme.

// Base64 compatible UTF-8 (les accents passent sans probleme).
function encoderUtf8(str) {
  return btoa(unescape(encodeURIComponent(str)));
}
function decoderUtf8(b64) {
  return decodeURIComponent(escape(atob(b64)));
}

/** Encode un objet resultat en chaine compacte. */
export function encoderResultats(payload) {
  return encoderUtf8(JSON.stringify(payload));
}

/** Decode une chaine en objet, ou null si invalide. */
export function decoderResultats(chaine) {
  try {
    return JSON.parse(decoderUtf8(chaine));
  } catch {
    return null;
  }
}

/** Construit un lien de partage complet a partir d'un resume. */
export function construireLienPartage(payload, base) {
  const origine =
    base ||
    (typeof window !== 'undefined'
      ? window.location.origin + window.location.pathname
      : '');
  return `${origine}#partage=${encodeURIComponent(encoderResultats(payload))}`;
}

/** Lit un eventuel resultat partage present dans l'URL courante, ou null. */
export function lireLienPartage() {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash || '';
  const m = hash.match(/partage=([^&]+)/);
  if (!m) return null;
  return decoderResultats(decodeURIComponent(m[1]));
}
