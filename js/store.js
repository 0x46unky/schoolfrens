// localStorage-Hilfen. Alle Schlüssel mit Präfix „school.“; Fehler (privater Modus, voll) werden geschluckt.
const Store = {
  PREFIX: 'school.',
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(this.PREFIX + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(this.PREFIX + key, JSON.stringify(value)); } catch { /* egal */ }
  },
  remove(key) {
    try { localStorage.removeItem(this.PREFIX + key); } catch { /* egal */ }
  },
  // Eigener Bereich je Programm, z. B. Store.scope('mathe.einmaleins').get('best')
  scope(name) {
    return {
      get: (k, f) => Store.get(`${name}.${k}`, f),
      set: (k, v) => Store.set(`${name}.${k}`, v),
      remove: k => Store.remove(`${name}.${k}`),
    };
  },
};
