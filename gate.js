// Einfache Zugangssperre für neue Spieler (bewusst nur eine schwache Hürde, kein echter Schutz).
// Wird synchron im <head> jeder Seite geladen und leitet ohne Freischaltung auf gate.html um.
(() => {
  const KEY = 'school.gate';
  const TOKEN = '2a06c530a38c6efca65cb48e88ca5632af63152a9ad06ddd3b7d85d387fbaf92'; // SHA-256 des Passworts
  // Wer Schoolfrens schon benutzt hat (Spieler oder Gast), ist kein neuer Spieler.
  // Spieler aus Gamefrens zählen nicht: Gamefrens ist offen und teilt sich den Browserspeicher.
  const PLAYER_KEY = 'school.player';
  try {
    if (localStorage.getItem(KEY) === TOKEN) return;
    if (localStorage.getItem(PLAYER_KEY)) { localStorage.setItem(KEY, TOKEN); return; }
  } catch (_) {
    return; // kein Speicher verfügbar: nicht aussperren, die Freischaltung ließe sich ohnehin nicht merken
  }
  document.documentElement.style.visibility = 'hidden';
  const root = document.currentScript.src.replace(/gate\.js(\?.*)?$/, '');
  location.replace(root + 'gate.html?next=' + encodeURIComponent(location.pathname + location.search + location.hash));
})();
