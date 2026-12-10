// Hash-Router: #/ → Hauptmenü, #/fach → Fach, #/fach/programm → Programm.
const Router = {
  parse(hash = location.hash) {
    const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    return { subject: parts[0] || null, program: parts[1] || null };
  },
  href(subject, program) {
    return '#/' + [subject, program].filter(Boolean).map(encodeURIComponent).join('/');
  },
  go(subject, program) { location.hash = this.href(subject, program); },
  start(onChange) {
    window.addEventListener('hashchange', () => onChange(this.parse()));
    onChange(this.parse());
  },
};
