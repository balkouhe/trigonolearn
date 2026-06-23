// Setup global des tests : ajoute les matchers jest-dom (toBeInTheDocument, etc.)
import '@testing-library/jest-dom/vitest';

// jsdom (sous Vitest) n'implemente pas l'API Web Storage. On fournit un
// localStorage en memoire pour pouvoir tester la couche de persistance.
// (En vrai navigateur, le localStorage natif est evidemment utilise.)
if (typeof window !== 'undefined' && !window.localStorage) {
  const store = new Map();
  const localStorageMock = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(String(k), String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear(),
    key: (i) => Array.from(store.keys())[i] ?? null,
    get length() {
      return store.size;
    },
  };
  Object.defineProperty(window, 'localStorage', { value: localStorageMock, configurable: true });
}
