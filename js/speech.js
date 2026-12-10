// Englische Sprachausgabe über die Sprachsynthese des Browsers (keine Daten verlassen das Gerät).
const Speech = {
  available() { return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window; },
  voice() {
    const voices = window.speechSynthesis.getVoices();
    return voices.find(v => v.lang === 'en-GB') || voices.find(v => v.lang && v.lang.startsWith('en')) || null;
  },
  say(text, lang = 'en-GB') {
    if (!this.available()) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.85;
    const v = this.voice();
    if (v) u.voice = v;
    synth.speak(u);
  },
  stop() { if (this.available()) window.speechSynthesis.cancel(); },
};
if (Speech.available()) window.speechSynthesis.getVoices(); // Stimmen früh laden (Chrome lädt sie verzögert)
