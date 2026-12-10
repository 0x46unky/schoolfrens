// Aufgabenrunde für Zahlen-Antworten: n Aufgaben, Rückmeldung, Punkte, Ergebnis.
//
// const q = Quiz.run(el, ctx, {
//   total: 10,
//   next: () => ({ text: '7 × 8', answer: 56, points: 10, key: '7x8' }),  // key: keine Wiederholung je Runde
//   speedBonus: { ms: 5000, points: 5 },     // optional: schnelle richtige Antwort
//   onEnd: result => {},                     // { correct, total, points, durationMs, mistakes }
//   onAgain: () => {}, onMenu: () => {},     // Knöpfe auf der Ergebnisseite
// });
// q.destroy();  // in unmount aufrufen
const Quiz = {
  run(root, ctx, opts) {
    const { el, fmt } = UI;
    const { t } = ctx;
    const total = opts.total || 10;
    const timers = new Set();
    const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); };

    let index = 0, correct = 0, points = 0, task = null, shownAt = 0, state = 'ask';
    const started = performance.now();
    const used = new Set();
    const mistakes = [];

    // ---------- Aufbau ----------
    const bar = el('div', { class: 'quiz-bar' }, el('div', { class: 'quiz-bar-fill' }));
    const counter = el('span', { class: 'quiz-count' });
    const score = el('span', { class: 'quiz-points' });
    const question = el('div', { class: 'quiz-question', 'aria-live': 'polite' });
    const input = el('input', {
      class: 'quiz-input', inputmode: 'numeric', autocomplete: 'off', maxlength: '6',
      'aria-label': t('answer'), readonly: UI.isTouch(),
    });
    const feedback = el('div', { class: 'quiz-feedback', role: 'status' });
    const btnOk = el('button', { type: 'button', class: 'primary', text: t('check'), onclick: () => submit() });
    const keypad = el('div', { class: 'keypad' },
      ...['7', '8', '9', '4', '5', '6', '1', '2', '3', '⌫', '0', '✓'].map(k => el('button', {
        type: 'button', class: k === '✓' ? 'primary' : 'key', text: k,
        onclick: () => press(k),
      })));
    const box = el('div', { class: 'quiz' },
      el('div', { class: 'quiz-top' }, counter, score), bar, question,
      el('form', { class: 'quiz-answer', onsubmit: e => { e.preventDefault(); submit(); } }, input, btnOk),
      feedback, keypad);
    root.replaceChildren(box);

    function press(k) {
      if (k === '✓') return submit();
      if (state !== 'ask') return;
      if (k === '⌫') input.value = input.value.slice(0, -1);
      else if (input.value.length < 6) input.value += k;
    }

    function updateTop() {
      counter.textContent = t('taskOf', { i: Math.min(index + 1, total), n: total });
      score.textContent = t('pointsShort', { p: fmt(points, ctx.lang) });
      bar.firstChild.style.width = `${(index / total) * 100}%`;
    }

    function ask() {
      let tries = 0;
      do { task = opts.next(index); tries++; } while (task.key && used.has(task.key) && tries < 30);
      if (task.key) used.add(task.key);
      state = 'ask';
      question.textContent = `${task.text} = ?`;
      input.value = '';
      input.disabled = false;
      btnOk.textContent = t('check');
      feedback.textContent = '';
      feedback.className = 'quiz-feedback';
      box.classList.remove('ok', 'bad');
      updateTop();
      shownAt = performance.now();
      if (!UI.isTouch()) input.focus();
    }

    function submit() {
      if (state === 'wrong') return advance();
      if (state !== 'ask') return;
      const raw = input.value.trim().replace(/\s/g, '');
      if (raw === '') { input.focus(); return; }
      const given = Number(raw);
      const ms = performance.now() - shownAt;
      question.textContent = `${task.text} = ${task.answer}`;
      input.disabled = true;
      if (given === task.answer) {
        state = 'ok';
        correct++;
        let gain = task.points;
        const fast = opts.speedBonus && ms <= opts.speedBonus.ms;
        if (fast) gain += opts.speedBonus.points;
        points += gain;
        feedback.textContent = `${t('right')} +${gain}${fast ? ' ⚡' : ''}`;
        feedback.className = 'quiz-feedback ok';
        box.classList.add('ok');
        updateTop();
        later(advance, 700);
      } else {
        state = 'wrong';
        mistakes.push({ text: task.text, answer: task.answer, given: raw });
        feedback.textContent = t('wrongIs', { a: task.answer });
        feedback.className = 'quiz-feedback bad';
        box.classList.add('bad');
        btnOk.textContent = t('next');
        btnOk.focus();
      }
    }

    function advance() {
      if (state === 'ask' || state === 'done') return;
      index++;
      if (index < total) ask();
      else finish();
    }

    function finish() {
      state = 'done';
      const result = { correct, total, points, durationMs: performance.now() - started, mistakes };
      const extra = opts.onEnd ? opts.onEnd(result) : null;
      const stars = correct === total ? '⭐⭐⭐' : correct >= total * 0.8 ? '⭐⭐' : correct >= total * 0.5 ? '⭐' : '';
      root.replaceChildren(el('div', { class: 'quiz-result' },
        el('div', { class: 'stars', text: stars || '💪' }),
        el('h2', { text: t('resultCorrect', { c: correct, n: total }) }),
        el('p', { class: 'big-points', text: `+${fmt(points, ctx.lang)}` }),
        extra,
        mistakes.length ? el('div', { class: 'mistakes' },
          el('p', { class: 'muted', text: t('practiseThese') }),
          el('ul', {}, mistakes.map(m => el('li', {}, `${m.text} = `, el('strong', { text: m.answer }))))) : null,
        el('div', { class: 'row' },
          el('button', { type: 'button', class: 'primary', text: t('again'), onclick: opts.onAgain }),
          el('button', { type: 'button', class: 'secondary', text: t('chooseOther'), onclick: opts.onMenu })),
      ));
      root.querySelector('.quiz-result .primary')?.focus();
    }

    ask();

    return {
      destroy() {
        timers.forEach(clearTimeout);
        timers.clear();
        state = 'done';
      },
    };
  },
};
