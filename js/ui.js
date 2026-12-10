// Kleine DOM-Hilfen für App und Programme.
const UI = {
  /** el('div', { class: 'x', text: 'Hallo', onclick: fn }, kind1, kind2) */
  el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : v);
    }
    node.append(...children.flat().filter(c => c != null && c !== false));
    return node;
  },
  fmt(n, lang) { return Number(n || 0).toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB'); },
  rand(min, max) { return min + Math.floor(Math.random() * (max - min + 1)); },
  pick(list) { return list[Math.floor(Math.random() * list.length)]; },
  /** Zahl mit schmalen Leerzeichen in Dreiergruppen ab 10 000 (Schreibweise in der Schule). */
  num(n) {
    const s = String(n);
    return Math.abs(n) < 10000 ? s : s.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
  },
  shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  },
  /** count verschiedene Elemente aus list ohne exclude */
  sample(list, count, exclude = []) {
    return UI.shuffle(list.filter(x => !exclude.includes(x))).slice(0, count);
  },
  /** SVG-Element: svg('rect', { x: 0, y: 0 }, kind1, …); Text als String-Kind wird zum Textknoten */
  svg(tag, attrs = {}, ...children) {
    const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) n.setAttribute(k, v);
    children.flat().forEach(c => c != null && n.append(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c));
    return n;
  },
  /** Bruch als Text mit hoch-/tiefgestellten Ziffern: 3/4 → ³⁄₄ */
  frac(k, n) {
    const sup = '⁰¹²³⁴⁵⁶⁷⁸⁹', sub = '₀₁₂₃₄₅₆₇₈₉';
    return String(k).replace(/\d/g, d => sup[d]) + '⁄' + String(n).replace(/\d/g, d => sub[d]);
  },
  /** Bruch als gestapeltes Element (Zähler über Nenner) */
  fracEl(k, n) {
    return UI.el('span', { class: 'frac', 'aria-label': `${k}/${n}` },
      UI.el('span', { class: 'num', text: String(k) }), UI.el('span', { class: 'den', text: String(n) }));
  },
  isTouch: () => window.matchMedia('(pointer: coarse)').matches,
};
