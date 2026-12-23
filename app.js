(function () {
  'use strict';

  var D = window.APP_DATA;
  var QS = D.questions;
  var EXPS = D.lectures;
  var RULES = D.rules;
  var KEY = 'phy261-lectures-v1';

  var state = {
    exp: null,      // experiment id, null = home
    view: 'home',
    answers: {},    // { expId: { questionArrayIndex: chosenOriginalOptionIndex } }
    revealed: {},   // { expId: { questionArrayIndex: true } }
    order: [],      // question array indexes of the current experiment, in display order
    perm: {},       // { questionArrayIndex: [original option indexes in display order] }
    cur: 0
  };

  var el = {
    brandBtn: document.getElementById('brandBtn'),
    tabs: document.getElementById('tabs'),
    tabQuiz: document.getElementById('tabQuiz'),
    tabAll: document.getElementById('tabAll'),
    tabRules: document.getElementById('tabRules'),
    tabExp: document.getElementById('tabExp'),
    tabMistakes: document.getElementById('tabMistakes'),
    badge: document.getElementById('mistakeBadge'),
    counter: document.getElementById('counter'),
    answered: document.getElementById('answeredCount'),
    progress: document.getElementById('progressFill'),
    homeView: document.getElementById('homeView'),
    expCards: document.getElementById('expCards'),
    quizView: document.getElementById('quizView'),
    qChip: document.getElementById('qChip'),
    qLec: document.getElementById('qLec'),
    qText: document.getElementById('qText'),
    qFig: document.getElementById('qFig'),
    options: document.getElementById('options'),
    feedback: document.getElementById('feedback'),
    explainBtn: document.getElementById('explainBtn'),
    explainBox: document.getElementById('explainBox'),
    explainAns: document.getElementById('explainAns'),
    explainText: document.getElementById('explainText'),
    allView: document.getElementById('allView'),
    allList: document.getElementById('allList'),
    rulesView: document.getElementById('rulesView'),
    rulesList: document.getElementById('rulesList'),
    expView: document.getElementById('expView'),
    expList: document.getElementById('expList'),
    mistakesView: document.getElementById('mistakesView'),
    mistakesSummary: document.getElementById('mistakesSummary'),
    mistakesList: document.getElementById('mistakesList'),
    navbar: document.getElementById('navbar'),
    prev: document.getElementById('prevBtn'),
    next: document.getElementById('nextBtn'),
    shuffleBtn: document.getElementById('shuffleBtn'),
    aboutBtn: document.getElementById('aboutBtn'),
    clearBtn: document.getElementById('clearBtn'),
    clearModal: document.getElementById('clearModal'),
    cancelClear: document.getElementById('cancelClear'),
    confirmClear: document.getElementById('confirmClear'),
    aboutModal: document.getElementById('aboutModal'),
    aboutClose: document.getElementById('aboutClose')
  };

  /* ---------------- storage ---------------- */

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var o = JSON.parse(raw);
      if (o && typeof o === 'object') {
        state.answers = o.answers || {};
        state.revealed = o.revealed || {};
      }
    } catch (e) { /* ignore corrupt storage */ }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ answers: state.answers, revealed: state.revealed }));
    } catch (e) { /* storage full or blocked */ }
  }

  /* ---------------- helpers ---------------- */

  function label(i) { return 'ABCD'.charAt(i) + ')'; }
  function expById(id) {
    for (var i = 0; i < EXPS.length; i++) { if (EXPS[i].id === id) return EXPS[i]; }
    return null;
  }
  function shuffled(arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pool(expId) {
    var out = [];
    QS.forEach(function (q, i) { if (q.e === expId) out.push(i); });
    return out;
  }
  function ansOf(expId) { return state.answers[expId] || {}; }
  function revOf(expId) { return state.revealed[expId] || {}; }
  function isAnswered(i) {
    var a = ansOf(state.exp);
    return a[i] !== undefined && a[i] !== null;
  }
  function isRevealed(i) { return !!revOf(state.exp)[i]; }
  function expStats(expId) {
    var p = pool(expId), a = ansOf(expId), done = 0, ok = 0, no = 0;
    p.forEach(function (i) {
      if (a[i] === undefined || a[i] === null) return;
      done++;
      if (a[i] === QS[i].a) ok++; else no++;
    });
    return { total: p.length, done: done, ok: ok, no: no };
  }
  function wrongList() {
    var a = ansOf(state.exp), out = [];
    pool(state.exp).forEach(function (i) {
      if (a[i] !== undefined && a[i] !== null && a[i] !== QS[i].a) out.push(i);
    });
    return out;
  }
  function terms(html) {
    return String(html).replace(/\[\[([^|\]]+)\|((?:[^\]]|\](?!\]))+)\]\]/g, function (m, a, b) {
      return '<button type="button" class="term" data-def="' + encodeURIComponent(b) + '">' + a + '</button>';
    });
  }

  /* ---------------- views ---------------- */

  function setActiveTab(v) {
    [el.tabQuiz, el.tabAll, el.tabRules, el.tabExp, el.tabMistakes].forEach(function (t) {
      t.classList.remove('is-active');
    });
    if (v === 'quiz') el.tabQuiz.classList.add('is-active');
    if (v === 'all') el.tabAll.classList.add('is-active');
    if (v === 'rules') el.tabRules.classList.add('is-active');
    if (v === 'exp') el.tabExp.classList.add('is-active');
    if (v === 'mistakes') el.tabMistakes.classList.add('is-active');
  }

  function showView(v) {
    state.view = v;
    var home = state.exp === null;
    el.homeView.hidden = !home;
    el.quizView.hidden = home || v !== 'quiz';
    el.allView.hidden = home || v !== 'all';
    el.rulesView.hidden = home || v !== 'rules';
    el.expView.hidden = home || v !== 'exp';
    el.mistakesView.hidden = home || v !== 'mistakes';
    el.tabs.hidden = home;
    el.navbar.hidden = home || v !== 'quiz';
    document.body.classList.toggle('no-nav', home || v !== 'quiz');

    if (home) {
      el.brandBtn.textContent = 'بنك البايو فيزكس · بالمحاضرات';
      renderHome();
      window.scrollTo(0, 0);
      return;
    }

    var exp = expById(state.exp);
    el.brandBtn.textContent = brandText(exp);
    setActiveTab(v);
    if (v === 'quiz') renderQuiz();
    if (v === 'all') renderAll();
    if (v === 'rules') renderRules();
    if (v === 'exp') renderExps();
    if (v === 'mistakes') renderMistakes();
    window.scrollTo(0, 0);
  }

  function brandText(exp) {
    var narrow = (window.innerWidth || 0) < 520;
    return narrow ? ('‹ المحاضرة ' + exp.num) : ('‹ المحاضرة ' + exp.num + ' · ' + exp.ar);
  }

  function renderHome() {
    var total = QS.length, done = 0, no = 0;
    EXPS.forEach(function (e) {
      var s = expStats(e.id);
      done += s.done;
      no += s.no;
    });
    el.badge.textContent = String(no);
    el.progress.style.width = (total ? Math.round(done / total * 100) : 0) + '%';
    el.counter.textContent = 'المحاضرات: ' + EXPS.length;
    el.answered.textContent = 'مُجاب ' + done + '/' + total + ' · غلط ' + no;

    var html = '';
    EXPS.forEach(function (e) {
      var s = expStats(e.id);
      var pct = s.total ? Math.round(s.done / s.total * 100) : 0;
      var cta = s.done === 0 ? 'ابدأ' : (s.done === s.total ? 'خلصتها — راجعها' : 'كمّل');
      html += '<button type="button" class="expcard" data-exp="' + e.id + '">' +
        '<span class="expcard-top">' +
          '<span class="expcard-num">' + e.num + '</span>' +
          '<span class="expcard-titles">' +
            '<span class="expcard-title">' + e.ar + '</span>' +
            '<span class="expcard-en">' + e.en + '</span>' +
          '</span>' +
        '</span>' +
        '<span class="expcard-meta"><span>' + s.total + ' سؤال</span>' +
          '<span>' + s.done + ' / ' + s.total + (s.no ? ' · غلط ' + s.no : '') + '</span></span>' +
        '<span class="expcard-bar"><i style="width:' + pct + '%"></i></span>' +
        '<span class="expcard-cta">' + cta + '</span>' +
      '</button>';
    });
    el.expCards.innerHTML = html;
  }

  function openExp(id) {
    state.exp = id;
    state.order = shuffled(pool(id));
    state.perm = {};
    state.order.forEach(function (i) { state.perm[i] = shuffled(QS[i].o.map(function (_, k) { return k; })); });
    state.cur = 0;
    for (var k = 0; k < state.order.length; k++) {
      if (!isAnswered(state.order[k])) { state.cur = k; break; }
    }
    showView('quiz');
  }

  function goHome() {
    state.exp = null;
    state.order = [];
    state.perm = {};
    state.cur = 0;
    showView('home');
  }

  function renderMeta() {
    var s = expStats(state.exp);
    el.badge.textContent = String(s.no);
    el.progress.style.width = (s.total ? Math.round(s.done / s.total * 100) : 0) + '%';
    if (state.view === 'quiz') {
      el.counter.textContent = 'سؤال ' + (state.cur + 1) + ' من ' + s.total;
    } else if (state.view === 'mistakes') {
      el.counter.textContent = 'الأخطاء: ' + s.no;
    } else if (state.view === 'all') {
      el.counter.textContent = 'كل الأسئلة: ' + s.total;
    } else if (state.view === 'rules') {
      el.counter.textContent = 'بصمجة: ' + expRules().length + ' قاعدة';
    } else {
      el.counter.textContent = 'المحاضرة ' + expById(state.exp).num;
    }
    el.answered.textContent = 'مُجاب ' + s.done + '/' + s.total + ' · صح ' + s.ok + ' · غلط ' + s.no;
  }

  function renderQuiz() {
    var i = state.order[state.cur];
    if (i === undefined) return;
    var q = QS[i];
    var exp = expById(q.e);

    el.qChip.textContent = 'Q' + q.n;
    el.qLec.textContent = 'المحاضرة ' + exp.num + ' · ' + exp.ar;
    el.qLec.style.direction = 'rtl';
    el.qText.textContent = q.q;
    if (q.img) { el.qFig.src = q.img; el.qFig.hidden = false; } else { el.qFig.removeAttribute('src'); el.qFig.hidden = true; }

    var chosen = ansOf(state.exp)[i];
    var answered = isAnswered(i);
    var perm = state.perm[i] || q.o.map(function (_, k) { return k; });

    el.options.innerHTML = '';
    perm.forEach(function (orig, pos) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt';
      b.setAttribute('data-orig', String(orig));
      b.innerHTML = '<span class="ol">' + label(pos) + '</span><span class="ot">' +
        q.o[orig].replace(/</g, '&lt;') + '</span>';
      if (answered) {
        b.disabled = true;
        if (orig === q.a) b.classList.add('correct');
        else if (orig === chosen) b.classList.add('wrong');
        else b.classList.add('dim');
      }
      b.addEventListener('click', function () { answer(i, orig); });
      el.options.appendChild(b);
    });

    el.feedback.className = 'feedback';
    if (!answered) {
      el.feedback.textContent = '';
    } else if (chosen === q.a) {
      el.feedback.className = 'feedback ok';
      el.feedback.textContent = 'صح ✔';
    } else {
      el.feedback.className = 'feedback no';
      el.feedback.textContent = 'غلط ✘ — الإجابة الصح: ' + label(perm.indexOf(q.a)) + ' ' + q.o[q.a];
    }

    el.explainBtn.disabled = false;
    el.explainBtn.textContent = isRevealed(i) ? 'إخفاء الشرح' : 'الشرح';
    renderExplain(i);

    el.prev.disabled = state.cur === 0;
    el.next.disabled = state.cur >= state.order.length - 1;
    el.next.textContent = state.cur >= state.order.length - 1 ? 'آخر سؤال' : 'التالي';
    renderMeta();
  }

  function explanationMarkup(html) {
    var source = String(html || '');
    if (/class=["'][^"']*\bexplain-steps\b/.test(source)) return source;
    var steps = source.split(/(?<=[.!?؟])(?=\s+[\u0600-\u06FF])/u);
    return '<div class="explain-steps">' + steps.map(function (step) {
      return '<div class="explain-step">' + step.replace(/class="en"/g, 'class="en explain-equation"') + '</div>';
    }).join('') + '</div>';
  }

  function renderExplain(i) {
    var q = QS[i];
    if (!isRevealed(i)) {
      el.explainBox.hidden = true;
      return;
    }
    el.explainBox.hidden = false;
    var perm = state.perm[i] || q.o.map(function (_, k) { return k; });
    el.explainAns.textContent = label(perm.indexOf(q.a)) + ' ' + q.o[q.a];
    el.explainText.innerHTML = explanationMarkup(q.x);
  }

  function answer(i, orig) {
    if (isAnswered(i)) return;
    if (!state.answers[state.exp]) state.answers[state.exp] = {};
    state.answers[state.exp][i] = orig;
    var q = QS[i];
    if (orig !== q.a) {
      if (!state.revealed[state.exp]) state.revealed[state.exp] = {};
      state.revealed[state.exp][i] = true;
    }
    save();
    renderQuiz();
    if (orig !== q.a) {
      setTimeout(function () {
        if (el.explainBox && !el.explainBox.hidden) {
          el.explainBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      }, 60);
    }
  }

  function toggleExplain() {
    var i = state.order[state.cur];
    if (i === undefined) return;
    if (!state.revealed[state.exp]) state.revealed[state.exp] = {};
    state.revealed[state.exp][i] = !isRevealed(i);
    save();
    el.explainBtn.textContent = isRevealed(i) ? 'إخفاء الشرح' : 'الشرح';
    renderExplain(i);
  }

  function go(delta) {
    var n = state.cur + delta;
    if (n < 0 || n >= state.order.length) return;
    state.cur = n;
    renderQuiz();
    window.scrollTo(0, 0);
  }

  function jumpTo(arrIndex) {
    var pos = state.order.indexOf(arrIndex);
    if (pos === -1) return;
    state.cur = pos;
    showView('quiz');
    renderQuiz();
    window.scrollTo(0, 0);
  }

  function resolveAnswer(arrIndex) {
    if (state.answers[state.exp]) delete state.answers[state.exp][arrIndex];
    if (state.revealed[state.exp]) delete state.revealed[state.exp][arrIndex];
    state.perm[arrIndex] = shuffled(QS[arrIndex].o.map(function (_, k) { return k; }));
    save();
    jumpTo(arrIndex);
  }

  /* ---------------- every question in order ---------------- */

  function htmlEsc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function cueMarkup(q) {
    var t = String(q.q || ''), c = String(q.cue || '');
    if (!c) return htmlEsc(t);
    var i = t.toLowerCase().indexOf(c.toLowerCase());
    if (i < 0) return htmlEsc(t);
    return htmlEsc(t.slice(0, i)) +
      '<mark class="cue">' + htmlEsc(t.slice(i, i + c.length)) + '</mark>' +
      htmlEsc(t.slice(i + c.length));
  }

  function renderAll() {
    var list = [];
    QS.forEach(function (q, i) { if (q.e === state.exp) list.push(i); });
    var html = '';
    list.forEach(function (i) {
      var q = QS[i];
      html += '<article class="allq">';
      html += '<div class="allq-head"><span class="qchip">Q' + q.n + '</span>' +
              (q.img ? '<span class="allq-tag">صورة</span>' : '') + '</div>';
      if (q.img) html += '<img class="qfig" src="' + q.img + '" alt="">';
      html += '<p class="allq-q">' + cueMarkup(q) + '</p>';
      html += '<ul class="allq-opts">';
      q.o.forEach(function (o, k) {
        var ok = k === q.a;
        html += '<li class="' + (ok ? 'ok' : '') + '">' +
          '<span class="ol">' + 'ABCD'.charAt(k) + '</span>' +
          '<span class="ot">' + htmlEsc(o) + '</span>' +
          (ok ? '<span class="tick">✓</span>' : '') + '</li>';
      });
      html += '</ul>';
      if (q.x) {
        html += '<details class="allq-exp"><summary>الشرح</summary>' +
          '<div class="allq-exptext">' + explanationMarkup(q.x) + '</div></details>';
      }
      html += '</article>';
    });
    el.allList.innerHTML = html;
    renderMeta();
  }

  /* ---------------- rules ---------------- */

  function expQNums(expId) {
    var s = {};
    pool(expId).forEach(function (i) { s[String(QS[i].n)] = 1; });
    return s;
  }

  function expRules() {
    var nums = expQNums(state.exp);
    return RULES.filter(function (r) { return r.e === state.exp; });
  }

  function renderRules() {
    var nums = expQNums(state.exp);
    var list = expRules();
    var html = '';
    list.forEach(function (r, idx) {
      var refs = r.q.filter(function (n) { return nums[String(n)]; }).map(function (n) {
        return '<button type="button" class="qref" data-n="' + n + '">Q' + n + '</button>';
      }).join('');
      html += '<div class="rule">' +
        '<div class="rule-key"><span class="rule-num">' + (idx + 1) + '</span>' +
        '<span class="key-en">' + r.k + '</span></div>' +
        '<div class="rule-ans"><span class="ans-label">اختار</span> ' + r.a + '</div>' +
        '<div class="rule-txt">' + r.t + '</div>' +
        '<div class="rule-qs">' + refs + '</div></div>';
    });
    el.rulesList.innerHTML = html;
    renderMeta();
  }

  /* ---------------- experiment theory ---------------- */

  function renderExps() {
    var e = expById(state.exp);
    var html = '<div class="exp is-open" data-id="' + e.id + '">' +
      '<div class="exp-body">' +
        '<div class="exp-sec"><h3>اللي البنك بيسأل عليه</h3><p>' + terms(e.goal) + '</p></div>' +
        '<div class="exp-sec"><h3>الفكرة الأساسية</h3><p>' + terms(e.idea) + '</p></div>' +
        '<div class="exp-sec"><h3>القوانين والمعادلات</h3><p>' + terms(e.law) + '</p></div>' +
        '<div class="exp-sec"><h3>مصطلحات بتتسأل</h3><p>' + terms(e.measure) + '</p></div>' +
        '<div class="exp-sec"><h3>الخلاصة</h3><p>' + terms(e.result) + '</p></div>' +
        (e.note ? '<div class="exp-sec exp-note"><h3>أخطاء شائعة</h3><p>' + terms(e.note) + '</p></div>' : '') +
      '</div></div>';
    el.expList.innerHTML = html;
    renderMeta();
  }

  /* ---------------- mistakes ---------------- */

  function renderMistakes() {
    var wrong = wrongList();
    el.mistakesSummary.textContent = wrong.length
      ? (wrong.length + ' سؤال غلط في المحاضرة دي — اضغط «حلّه تاني» تحلّه من جديد.')
      : 'مفيش أخطاء في المحاضرة دي لحد الآن.';

    if (!wrong.length) {
      el.mistakesList.innerHTML = '<p class="empty">ابدأ تحل أسئلة المحاضرة، وأي سؤال تغلط فيه هيتسجل هنا بإجابتك والصح والشرح.</p>';
      renderMeta();
      return;
    }
    var html = '';
    wrong.forEach(function (i) {
      var q = QS[i], exp = expById(q.e), chosen = ansOf(state.exp)[i];
      html += '<div class="m-card"><div class="m-body">' +
        '<div class="m-title">Q' + q.n + ' · المحاضرة ' + exp.num + ' · ' + exp.ar + '</div>' +
        (q.img ? '<img class="qfig" src="' + q.img + '" alt="">' : '') +
        '<div class="m-q">' + q.q.replace(/</g, '&lt;') + '</div>' +
        '<div class="m-chosen">إجابتك: ' + q.o[chosen] + '</div>' +
        '<div class="m-right">الصح: ' + q.o[q.a] + '</div>' +
        '<div class="m-exp">' + q.x + '</div>' +
        '<button type="button" class="m-jump" data-i="' + i + '">حلّه تاني</button>' +
        '</div></div>';
    });
    el.mistakesList.innerHTML = html;
    renderMeta();
  }

  /* ---------------- wiring ---------------- */

  el.brandBtn.addEventListener('click', function () {
    if (state.exp !== null) goHome();
  });
  el.tabQuiz.addEventListener('click', function () { showView('quiz'); });
  el.tabAll.addEventListener('click', function () { showView('all'); });
  el.tabRules.addEventListener('click', function () { showView('rules'); });
  el.tabExp.addEventListener('click', function () { showView('exp'); });
  el.tabMistakes.addEventListener('click', function () { showView('mistakes'); });
  el.prev.addEventListener('click', function () { go(-1); });
  el.next.addEventListener('click', function () { go(1); });
  el.explainBtn.addEventListener('click', toggleExplain);
  el.shuffleBtn.addEventListener('click', function () {
    state.order = shuffled(pool(state.exp));
    state.perm = {};
    state.order.forEach(function (i) { state.perm[i] = shuffled(QS[i].o.map(function (_, k) { return k; })); });
    state.cur = 0;
    renderQuiz();
    window.scrollTo(0, 0);
  });

  el.expCards.addEventListener('click', function (ev) {
    var card = ev.target.closest ? ev.target.closest('.expcard') : null;
    if (!card) return;
    openExp(card.getAttribute('data-exp'));
  });

  el.rulesList.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('.qref') : null;
    if (!t) return;
    var n = t.getAttribute('data-n');
    for (var i = 0; i < QS.length; i++) {
      if (String(QS[i].n) === String(n) && QS[i].e === state.exp) { jumpTo(i); return; }
    }
  });

  el.expList.addEventListener('click', function (ev) {
    var term = ev.target.closest ? ev.target.closest('.term') : null;
    if (!term) return;
    var next = term.nextElementSibling;
    if (next && next.classList && next.classList.contains('defbox')) {
      next.hidden = !next.hidden;
      return;
    }
    var box = document.createElement('span');
    box.className = 'defbox';
    box.textContent = decodeURIComponent(term.getAttribute('data-def') || '');
    term.parentNode.insertBefore(box, term.nextSibling);
  });

  el.mistakesList.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('.m-jump') : null;
    if (!t) return;
    resolveAnswer(+t.getAttribute('data-i'));
  });

  el.aboutBtn.addEventListener('click', function () {
    el.aboutModal.hidden = false;
    document.body.classList.add('is-locked');
  });
  el.aboutClose.addEventListener('click', function () {
    el.aboutModal.hidden = true;
    document.body.classList.remove('is-locked');
  });
  el.clearBtn.addEventListener('click', function () {
    el.clearModal.hidden = false;
    document.body.classList.add('is-locked');
  });
  el.cancelClear.addEventListener('click', function () {
    el.clearModal.hidden = true;
    document.body.classList.remove('is-locked');
  });
  el.confirmClear.addEventListener('click', function () {
    state.answers = {};
    state.revealed = {};
    save();
    el.clearModal.hidden = true;
    document.body.classList.remove('is-locked');
    if (state.exp === null) { renderHome(); return; }
    state.order = shuffled(pool(state.exp));
    state.perm = {};
    state.order.forEach(function (i) { state.perm[i] = shuffled(QS[i].o.map(function (_, k) { return k; })); });
    state.cur = 0;
    showView('quiz');
  });

  window.addEventListener('resize', function () {
    if (state.exp !== null) {
      var e2 = expById(state.exp);
      if (e2) el.brandBtn.textContent = brandText(e2);
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (state.view !== 'quiz') return;
    if (ev.key === 'ArrowLeft') go(1);
    if (ev.key === 'ArrowRight') go(-1);
  });

  /* ---------------- boot ---------------- */

  load();
  showView('home');
})();
