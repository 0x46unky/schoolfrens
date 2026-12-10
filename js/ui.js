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
  isTouch: () => window.matchMedia('(pointer: coarse)').matches,
};
