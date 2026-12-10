// Aufgabenrunde: n Aufgaben, Rückmeldung, Punkte, Ergebnis.
//
// const q = Quiz.run(el, ctx, {
//   total: 10,
//   next: i => task,                         // siehe unten
//   speedBonus: { ms: 5000, points: 5 },     // optional: schnelle richtige Antwort
//   onEnd: result => element,                // { correct, total, points, durationMs, mistakes }
//   onAgain: () => {}, onMenu: () => {},     // Knöpfe auf der Ergebnisseite
// });
// q.destroy();  // in unmount aufrufen
//
// Aufgabe (task):
//   text      '7 · 8' (wird zu „7 · 8 = ?“) oder mit Platzhalter: '3 km = ? m' bzw. slot: '___'
//   prompt    statt text: Frage ohne Gleichung, z. B. 'Welche Note ist das?'
//   answer    Zahl, Text oder Wert einer Auswahl
//   answerLabel  Anzeige der Lösung (sonst answer)
//   points    Punkte bei richtiger Antwort
//   key       gleiche key kommen in einer Runde nicht doppelt vor
//   input     'number' (Standard, mit Tastenfeld) | 'text'
//   accept    weitere richtige Texte (bei input 'text')
//   choices   [{ label, value }] oder ['a', 'b'] → Auswahlknöpfe statt Eingabe (Tasten 1–9)
//   visual    () => Element über der Frage (z. B. Noten)
//   audio     () => void: wird beim Zeigen abgespielt, Knopf „Nochmal hören“
//   after     () => void: nach der Antwort (z. B. Ton abspielen)
//   review    Text für die Fehlerliste (sonst Aufgabe mit Lösung)
//   speedMs   eigene Zeitgrenze für den Tempo-Bonus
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
    const visual = el('div', { class: 'quiz-visual' });
    const question = el('div', { class: 'quiz-question', 'aria-live': 'polite' });
    const area = el('div', { class: 'quiz-area' });
    const feedback = el('div', { class: 'quiz-feedback', role: 'status' });
    const btnNext = el('button', { type: 'button', class: 'primary hidden', text: t('next'), onclick: () => advance() });
    const box = el('div', { class: 'quiz' },
      el('div', { class: 'quiz-top' }, counter, score), bar, visual, question, area, feedback, btnNext);
    root.replaceChildren(box);

    let input = null, choiceBtns = [];

    const answerLabel = tk => tk.answerLabel ?? (typeof tk.answer === 'number' ? UI.num(tk.answer) : String(tk.answer));
    const slotOf = tk => tk.slot || '?';
    function questionText(tk, reveal) {
      if (tk.prompt) return tk.prompt;
      const shown = reveal ? answerLabel(tk) : slotOf(tk);
      return tk.text.includes(slotOf(tk)) ? tk.text.replace(slotOf(tk), shown) : `${tk.text} = ${shown}`;
    }
    const norm = v => String(v).trim().toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, ' ');

    // ---------- Eingabearten ----------
    function buildNumber() {
      input = el('input', {
        class: 'quiz-input', inputmode: 'numeric', autocomplete: 'off', maxlength: '14',
        'aria-label': t('answer'), readonly: UI.isTouch(),
      });
      const press = k => {
        if (k === '✓') return submit();
        if (state !== 'ask') return;
        if (k === '⌫') input.value = input.value.slice(0, -1);
        else if (input.value.length < 14) input.value += k;
      };
      area.replaceChildren(
        el('form', { class: 'quiz-answer', onsubmit: e => { e.preventDefault(); submit(); } },
          input, el('button', { type: 'submit', class: 'primary', text: t('check') })),
        el('div', { class: 'keypad' }, ['7', '8', '9', '4', '5', '6', '1', '2', '3', '⌫', '0', '✓'].map(k =>
          el('button', { type: 'button', class: k === '✓' ? 'primary' : 'key', text: k, onclick: () => press(k) }))));
    }

    function buildText() {
      input = el('input', {
        class: 'quiz-input text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off',
        spellcheck: 'false', maxlength: '40', 'aria-label': t('answer'),
      });
      area.replaceChildren(el('form', { class: 'quiz-answer wide', onsubmit: e => { e.preventDefault(); submit(); } },
        input, el('button', { type: 'submit', class: 'primary', text: t('check') })));
    }

    function buildChoices() {
      input = null;
      const list = task.choices.map(c => (typeof c === 'object' ? c : { label: String(c), value: c }));
      choiceBtns = list.map((c, i) => el('button', {
        type: 'button', class: 'choice', 'data-value': String(c.value),
        onclick: () => submit(c.value, choiceBtns[i]),
      }, list.length <= 9 ? el('span', { class: 'choice-key', text: String(i + 1) }) : null, c.label));
      area.replaceChildren(el('div', { class: `choices n${Math.min(list.length, 4)}${list.length >= 6 ? ' many' : ''}` }, choiceBtns));
    }

    function onKey(e) {
      if (state !== 'ask' || !task.choices || e.ctrlKey || e.metaKey || e.altKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= choiceBtns.length) { e.preventDefault(); choiceBtns[n - 1].click(); }
    }
    document.addEventListener('keydown', onKey);

    function updateTop() {
      counter.textContent = t('taskOf', { i: Math.min(index + 1, total), n: total });
      score.textContent = t('pointsShort', { p: fmt(points, ctx.lang) });
      bar.firstChild.style.width = `${(index / total) * 100}%`;
    }

    function ask() {
      let tries = 0;
      do { task = opts.next(index); tries++; } while (task.key && used.has(task.key) && tries < 40);
      if (task.key) used.add(task.key);
      state = 'ask';

      visual.replaceChildren();
      if (task.visual) visual.append(task.visual());
      if (task.audio) {
        visual.append(el('button', { type: 'button', class: 'secondary replay', text: `🔊 ${t('listenAgain')}`, onclick: () => task.audio() }));
        later(() => task.audio(), 250);
      }
      visual.classList.toggle('hidden', !visual.childNodes.length);

      question.textContent = questionText(task, false);
      question.classList.toggle('long', Math.max(question.textContent.length, questionText(task, true).length) > 16);
      question.classList.toggle('prompt', !!task.prompt);

      if (task.choices) buildChoices();
      else if (task.input === 'text') buildText();
      else buildNumber();

      feedback.textContent = '';
      feedback.className = 'quiz-feedback';
      btnNext.classList.add('hidden');
      box.classList.remove('ok', 'bad');
      updateTop();
      shownAt = performance.now();
      if (input && !input.readOnly) input.focus();
    }

    function check(given) {
      if (task.choices) return String(given) === String(task.answer);
      if (task.input === 'text') return [task.answer, ...(task.accept || [])].some(a => norm(a) === norm(given));
      return Number(String(given).replace(/[\s.,'’ ]/g, '')) === task.answer;
    }

    function submit(choiceValue, choiceBtn) {
      if (state !== 'ask') return;
      let given;
      if (task.choices) given = choiceValue;
      else {
        given = input.value.trim();
        if (given === '') { input.focus(); return; }
      }
      const ms = performance.now() - shownAt;
      const ok = check(given);
      if (!task.prompt) question.textContent = questionText(task, true);
      if (input) input.disabled = true;
      if (task.choices) {
        choiceBtns.forEach(b => {
          b.disabled = true;
          if (b.dataset.value === String(task.answer)) b.classList.add('right');
        });
        if (!ok && choiceBtn) choiceBtn.classList.add('wrong');
      }
      if (task.after) task.after();

      if (ok) {
        state = 'ok';
        correct++;
        let gain = task.points;
        const bonusMs = task.speedMs || (opts.speedBonus && opts.speedBonus.ms);
        const fast = opts.speedBonus && ms <= bonusMs;
        if (fast) gain += opts.speedBonus.points;
        points += gain;
        feedback.textContent = `${t('right')} +${gain}${fast ? ' ⚡' : ''}`;
        feedback.className = 'quiz-feedback ok';
        box.classList.add('ok');
        updateTop();
        later(advance, task.choices || task.prompt ? 1000 : 700);
      } else {
        state = 'wrong';
        mistakes.push({
          review: task.review || (task.prompt ? `${task.prompt} → ${answerLabel(task)}` : questionText(task, true)),
          given: String(given),
        });
        feedback.textContent = t('wrongIs', { a: answerLabel(task) });
        feedback.className = 'quiz-feedback bad';
        box.classList.add('bad');
        btnNext.classList.remove('hidden');
        btnNext.focus();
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
      document.removeEventListener('keydown', onKey);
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
          el('ul', {}, mistakes.map(m => el('li', { text: m.review })))) : null,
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
        document.removeEventListener('keydown', onKey);
        state = 'done';
      },
    };
  },

  // Übung mit Auswahl von Varianten (Kacheln) und Aufgabenrunden – registriert sich selbst.
  //
  // Quiz.register('mathe', 'kopfrechnen', {
  //   round: 10, speedBonus: { ms: 8000, points: 5 },
  //   modes: [{ id, icon, title: {de, en}, desc: {de, en}, points, speedMs?, next(ctx) → task }],
  // });
  // Eine Variante mit mix: true zieht ihre Aufgaben aus allen anderen Varianten.
  // Optional groups: [{ id, title: {de, en} }] → Auswahl (z. B. Thema) über den Kacheln; next(ctx, groupId).
  // Optional available: () => bool je Variante (z. B. nur mit Sprachausgabe); unmount: () => void beim Verlassen.
  register(subjectId, programId, cfg) {
    const { el, pick } = UI;
    const round = cfg.round || 10;
    const modes = () => cfg.modes.filter(m => !m.available || m.available());
    const normal = () => modes().filter(m => !m.mix);
    let quiz = null;
    let group = null;

    const stop = () => { if (quiz) { quiz.destroy(); quiz = null; } };
    const nextTask = (mode, ctx) => {
      const m = mode.mix ? pick(normal()) : mode;
      return { points: m.points, speedMs: m.speedMs, ...m.next(ctx, group) };
    };

    function showMenu(root, ctx) {
      stop();
      const best = ctx.store.get('best', {});
      const sb = cfg.speedBonus;
      const pts = normal().map(m => m.points);
      if (cfg.groups) {
        group = ctx.store.get('group', cfg.groups[0].id);
        if (!cfg.groups.some(g => g.id === group)) group = cfg.groups[0].id;
      }
      root.replaceChildren(el('div', { class: 'quiz-menu' },
        cfg.groups ? el('div', { class: 'groups' },
          el('span', { class: 'muted small', text: ctx.L(cfg.groupLabel) || '' }),
          el('div', { class: 'tabs' }, cfg.groups.map(g => el('button', {
            type: 'button', class: g.id === group ? 'active' : null, text: ctx.L(g.title),
            onclick: () => { ctx.store.set('group', g.id); showMenu(root, ctx); },
          })))) : null,
        el('p', { class: 'muted center', text: ctx.t('chooseMode', { n: round })
          + (sb ? ' ' + ctx.t('speedHint', { s: sb.ms / 1000, b: sb.points }) : '') }),
        el('div', { class: 'tiles small' }, modes().map(m => el('button', {
          type: 'button', class: `tile c-${subjectId}`, onclick: () => start(root, ctx, m),
        },
          el('span', { class: 'tile-icon', 'aria-hidden': 'true', text: m.icon }),
          el('span', { class: 'tile-title', text: ctx.L(m.title) }),
          el('span', { class: 'tile-desc', text: ctx.L(m.desc) }),
          el('span', { class: 'tile-meta' },
            m.mix ? ctx.t('perTaskRange', { a: Math.min(...pts), b: Math.max(...pts) }) : ctx.t('perTask', { p: m.points }),
            best[m.id] ? ` · ${ctx.t('bestRound', { c: best[m.id], n: round })}` : ''),
        ))),
      ));
    }

    function start(root, ctx, mode) {
      stop();
      quiz = Quiz.run(root, ctx, {
        total: round,
        speedBonus: cfg.speedBonus,
        next: () => nextTask(mode, ctx),
        onEnd: r => {
          const best = ctx.store.get('best', {});
          if (r.correct > (best[mode.id] || 0)) { best[mode.id] = r.correct; ctx.store.set('best', best); }
          return ctx.reportRound(r);
        },
        onAgain: () => start(root, ctx, mode),
        onMenu: () => showMenu(root, ctx),
      });
    }

    SF.register(subjectId, programId, {
      mount(root, ctx) { showMenu(root, ctx); },
      unmount() { stop(); if (cfg.unmount) cfg.unmount(); },
    });
  },

  // ---------- Hilfen für Wissensfragen (Biologie, Religion) ----------
  // Texte sind 'x' oder { de, en }.
  L(ctx, o) { return o == null ? '' : typeof o === 'object' ? (o[ctx.lang] ?? o.de) : String(o); },

  // Auswahlfrage. show: Begriff groß über der Frage (small: kleiner, für Sätze).
  // wrong: falsche Antworten (es werden n − 1 gezogen) oder options: feste Auswahl in fester Reihenfolge.
  choice(ctx, { prompt, show, small, answer, wrong = [], options, note, review, key, n = 4 }) {
    const L = o => Quiz.L(ctx, o);
    const a = L(answer);
    const shown = L(show);
    const list = options ? options.map(L)
      : UI.shuffle([a, ...UI.sample([...new Set(wrong.map(L))].filter(w => w !== a), n - 1)]);
    return {
      prompt: L(prompt),
      visual: shown ? () => UI.el('div', { class: small ? 'term small' : 'term', text: shown }) : undefined,
      answer: a, answerLabel: note ? `${a} – ${L(note)}` : a,
      choices: list.map(x => ({ label: x, value: x })),
      key: key ?? (shown || L(prompt)),
      review: review ?? `${shown || L(prompt)} → ${a}`,
    };
  },

  // Paare [Frage, Antwort, Hinweis?]: falsche Antworten sind die Antworten der anderen Paare.
  // reverse: Antwort zeigen, Frage suchen.
  pair(ctx, list, { prompt, small, reverse, n = 4 }) {
    const item = UI.pick(list);
    const [q, a] = reverse ? [item[1], item[0]] : [item[0], item[1]];
    return Quiz.choice(ctx, {
      prompt, show: q, small, answer: a, note: reverse ? null : item[2], n,
      wrong: list.filter(x => x !== item).map(x => (reverse ? x[0] : x[1])),
    });
  },
};
