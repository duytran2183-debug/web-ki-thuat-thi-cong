/* =========================================================================
   KTTC1 – Web ôn tập Kỹ thuật thi công 1
   app.js – Toàn bộ logic: điều hướng, lý thuyết 4 chế độ, flashcard, tìm kiếm,
            đánh dấu, luyện tập (trắc nghiệm / sắp xếp / tính toán / tự luận),
            thi thử đếm ngược, thống kê tiến độ (localStorage).

   ĐỊNH DẠNG DỮ LIỆU (khai báo trong data/theory.js và data/exercises.js)
   -------------------------------------------------------------------------
   const THEORY_DATA = [
     {
       id: 'c2', number: 2, title: 'Tính khối lượng công tác đất', source: 'Slide Ch2',
       summary: 'Mô tả ngắn chương (tùy chọn)',
       lessons: [
         { id: 'c2.1', title: 'Bài 1 ...', sections: [
           { id: 'c2.1.1', title: 'Mục nhỏ', source: 'Slide Ch2 tr.2', blocks: [
               // type: concept | compare | table | exam | note | process | formula | mistake
               { type: 'concept', title: '...', html: '<p>...</p>' },
               { type: 'compare', title: '...', head: ['Tiêu chí','A','B'], rows: [['..','..','..']] },
               { type: 'table',   title: '...', head: [...], rows: [[...]], html: 'ghi chú dưới bảng' },
               { type: 'exam',    html: 'Lưu ý thi cử' },
               { type: 'note',    html: 'Ghi chú / so sánh nguồn' },
               { type: 'process', title: '...', steps: [{ title: 'Bước', text: 'mô tả' }] },
               { type: 'formula', title: '...', tex: 'V=\\frac{H}{6}[...]',
                 symbols: [['V','Thể tích hố đào','m³'], ...], html: 'điều kiện áp dụng' },
               { type: 'mistake', title: '...', items: ['Lỗi 1', 'Lỗi 2'] }
           ]}
         ]}
       ],
       flashcards: [ { id: 'c2-f1', front: 'Câu hỏi/thuật ngữ', back: 'Đáp án', source: '...' } ]
     }
   ];

   const EXERCISES_DATA = [
     { id, chapter: 2, type: 'mcq', question, options: [{ text, correct: true|false, explain }], source },
     { id, chapter: 2, type: 'order', question, steps: ['bước đúng thứ tự 1', 'bước 2', ...], explain, source },
     { id, chapter: 2, type: 'essay', question, answer: '<p>dàn ý trả lời</p>', source },
     { id, chapter: 2, type: 'calc', code: 'T1', title, source,
       params: { ...số liệu đề gốc... },
       random: function () { return { ...số liệu ngẫu nhiên... }; },      // tùy chọn → bật "Sinh đề số liệu mới"
       solve:  function (p) { return {
         statement: '<p>Đề bài</p>', given: [['H', '2,0 m'], ...],
         hints: ['Gợi ý công thức (có thể chứa $TeX$)'],
         steps: [{ title: 'Bước 1', html: '...' }],
         answers: [{ key: 'V', label: 'Thể tích đất đào V', unit: 'm³', value: 123.45, digits: 2 }],
         note: 'ghi chú nguồn/quy ước (tùy chọn)'
       }; } }
   ];
   Trong hàm solve/random có thể dùng các tiện ích KT.fmt, KT.fmtTex (số đặt trong $...$), KT.rand, KT.pick, KT.round.
   ========================================================================= */

(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     0. Dữ liệu & tiện ích chung
     --------------------------------------------------------------------- */
  var THEORY = (typeof THEORY_DATA !== 'undefined' && Array.isArray(THEORY_DATA)) ? THEORY_DATA : [];
  var EXERCISES = (typeof EXERCISES_DATA !== 'undefined' && Array.isArray(EXERCISES_DATA)) ? EXERCISES_DATA : [];
  var STORE_KEY = 'kttc1.v1';
  var TOLERANCE = 0.02; // sai số cho phép ±2%

  var TYPE_LABEL = { mcq: 'Trắc nghiệm', order: 'Sắp xếp trình tự', calc: 'Tính toán', essay: 'Tự luận' };
  var MODES = [
    { key: 'summary', label: 'Tóm tắt & so sánh', types: ['concept', 'compare', 'table', 'exam', 'note'] },
    { key: 'process', label: 'Sơ đồ quy trình', types: ['process'] },
    { key: 'formula', label: 'Công thức & lỗi thường gặp', types: ['formula', 'mistake'] },
    { key: 'flash', label: 'Flashcard', types: [] }
  ];
  var BLOCK_LABEL = {
    concept: '💡 Khái niệm', compare: '⚖️ Bảng so sánh', table: '📋 Bảng tra', exam: '🎯 Lưu ý thi cử',
    note: '📝 Ghi chú', process: '🔁 Sơ đồ quy trình', formula: '📐 Công thức cần nhớ', mistake: '⚠️ Lỗi thường gặp'
  };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function stripHtml(s) {
    return String(s == null ? '' : s).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function round(n, d) {
    var f = Math.pow(10, d == null ? 2 : d);
    return Math.round(n * f) / f;
  }

  /** Định dạng số kiểu Việt Nam: dấu phẩy thập phân, dấu chấm phân nghìn */
  function fmt(n, d) {
    if (n == null || isNaN(n)) { return '—'; }
    var digits = d == null ? 2 : d;
    var r = round(Number(n), digits);
    var parts = Math.abs(r).toFixed(digits).split('.');
    var intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    var dec = parts[1] ? parts[1].replace(/0+$/, '') : '';
    return (r < 0 ? '−' : '') + intPart + (dec ? ',' + dec : '');
  }

  /** Số ngẫu nhiên trong [min, max] theo bước step */
  function rand(min, max, step) {
    var s = step || 1;
    var n = Math.floor((max - min) / s + 1e-9) + 1;
    var v = min + Math.floor(Math.random() * n) * s;
    var dec = (String(s).split('.')[1] || '').length;
    return Number(v.toFixed(dec));
  }

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  /** Đọc số người dùng nhập: chấp nhận 12,5 / 12.5 / 1.234,5 / 1 234,5 */
  function parseNum(str) {
    if (str == null) { return NaN; }
    var s = String(str).trim().replace(/\s/g, '').replace(/−/g, '-');
    if (!s) { return NaN; }
    var hasComma = s.indexOf(',') >= 0;
    var hasDot = s.indexOf('.') >= 0;
    if (hasComma && hasDot) {
      if (s.lastIndexOf(',') > s.lastIndexOf('.')) { s = s.replace(/\./g, '').replace(',', '.'); }
      else { s = s.replace(/,/g, ''); }
    } else if (hasComma) {
      s = s.replace(',', '.');
    }
    return Number(s);
  }

  function isClose(user, expected) {
    if (isNaN(user)) { return false; }
    if (expected === 0) { return Math.abs(user) <= 0.005; }
    return Math.abs(user - expected) <= TOLERANCE * Math.abs(expected);
  }

  /** Chuẩn hóa để tìm kiếm không dấu; giữ nguyên độ dài chuỗi để tô sáng đúng vị trí */
  function normChar(c) {
    var lower = c.toLowerCase();
    if (lower === 'đ') { return 'd'; }
    var base = lower.normalize ? lower.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : lower;
    return base.length === 1 ? base : lower;
  }
  function norm(s) {
    var out = '';
    var str = String(s == null ? '' : s);
    for (var i = 0; i < str.length; i++) { out += normChar(str[i]); }
    return out;
  }

  /** Định dạng số để đặt BÊN TRONG công thức TeX: dấu phẩy thập phân bọc {,} để không bị chèn khoảng trắng */
  function fmtTex(n, d) {
    return fmt(n, d).replace(/,/g, '{,}').replace(/−/g, '-');
  }

  // Tiện ích dùng được trong data/exercises.js
  window.KT = { fmt: fmt, fmtTex: fmtTex, rand: rand, pick: pick, round: round, shuffle: shuffle };

  /* ---------------------------------------------------------------------
     1. Lưu trữ tiến độ (localStorage)
     --------------------------------------------------------------------- */
  var DEFAULT_STORE = { theme: null, bookmarks: {}, read: {}, flash: {}, mcq: {}, order: {}, calc: {}, essay: {}, exams: [] };
  var storageOK = true;

  function loadStore() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      var s = {};
      Object.keys(DEFAULT_STORE).forEach(function (k) {
        var def = DEFAULT_STORE[k];
        s[k] = raw[k] != null ? raw[k] : (Array.isArray(def) ? [] : (def && typeof def === 'object' ? {} : def));
      });
      return s;
    } catch (e) {
      storageOK = false;
      return JSON.parse(JSON.stringify(DEFAULT_STORE));
    }
  }
  var STORE = loadStore();

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(STORE)); }
    catch (e) { storageOK = false; }
  }

  /* ---------------------------------------------------------------------
     2. Chỉ mục dữ liệu
     --------------------------------------------------------------------- */
  var CHAPTERS = THEORY.slice().sort(function (a, b) { return (a.number || 0) - (b.number || 0); });
  var CH_BY_ID = {};
  var CH_BY_NO = {};
  var SECTION_INDEX = {}; // sectionId -> { chapter, lesson, section }

  CHAPTERS.forEach(function (ch) {
    CH_BY_ID[ch.id] = ch;
    CH_BY_NO[ch.number] = ch;
    (ch.lessons || []).forEach(function (ls) {
      (ls.sections || []).forEach(function (sec) {
        SECTION_INDEX[sec.id] = { chapter: ch, lesson: ls, section: sec };
      });
    });
    (ch.flashcards || []).forEach(function (f, i) {
      if (!f.id) { f.id = ch.id + '-f' + (i + 1); }
      f.chapter = ch.number;
    });
  });

  var EX_BY_ID = {};
  EXERCISES.forEach(function (ex, i) {
    if (!ex.id) { ex.id = 'ex' + (i + 1); }
    EX_BY_ID[ex.id] = ex;
  });

  function chapterTitle(no) {
    var ch = CH_BY_NO[no];
    return ch ? 'Chương ' + no + '. ' + ch.title : 'Chương ' + no;
  }

  function allChapterNumbers() {
    var set = {};
    CHAPTERS.forEach(function (c) { set[c.number] = true; });
    EXERCISES.forEach(function (e) { if (e.chapter != null) { set[e.chapter] = true; } });
    return Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
  }

  function chapterSections(ch) {
    var list = [];
    (ch.lessons || []).forEach(function (ls) { (ls.sections || []).forEach(function (s) { list.push(s); }); });
    return list;
  }

  function allFlashcards() {
    var list = [];
    CHAPTERS.forEach(function (ch) { (ch.flashcards || []).forEach(function (f) { list.push(f); }); });
    return list;
  }

  /* ---------------------------------------------------------------------
     3. Hiển thị công thức
     --------------------------------------------------------------------- */
  function renderMath(root) {
    if (!root) { return; }
    try {
      if (window.MATH_ENGINE === 'katex' && window.renderMathInElement) {
        window.renderMathInElement(root, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false,
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'input']
        });
      } else if (window.MATH_ENGINE === 'mathjax' && window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise([root]).catch(function () {});
      }
    } catch (e) { /* bỏ qua lỗi hiển thị công thức */ }
  }

  document.addEventListener('math-ready', function () { renderMath($('#app')); });

  /* ---------------------------------------------------------------------
     4. Thành phần giao diện chung
     --------------------------------------------------------------------- */
  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function progressBar(pct, cls) {
    var p = Math.max(0, Math.min(100, pct || 0));
    return '<div class="progress ' + (cls || '') + '"><span style="width:' + p.toFixed(1) + '%"></span></div>';
  }

  function sourceTag(src) {
    return src ? '<div class="source">' + esc(src) + '</div>' : '';
  }

  function tableHtml(head, rows) {
    var h = '<div class="tbl-wrap"><table class="tbl">';
    if (head && head.length) {
      h += '<thead><tr>' + head.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead>';
    }
    h += '<tbody>' + (rows || []).map(function (r) {
      return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
    return h;
  }

  function emptyState(icon, text) {
    return '<div class="card empty"><span class="big">' + icon + '</span>' + text + '</div>';
  }

  function noDataNotice() {
    if (THEORY.length || EXERCISES.length) { return ''; }
    return '<div class="notice">Chưa tìm thấy dữ liệu. Kiểm tra thư mục <code>data/</code> có hai file ' +
      '<code>theory.js</code> và <code>exercises.js</code> nằm cạnh <code>index.html</code>.</div>';
  }

  function chapterSelect(id, value, allLabel) {
    var nums = allChapterNumbers();
    return '<select class="input" id="' + id + '"><option value="">' + (allLabel || 'Tất cả các chương') + '</option>' +
      nums.map(function (n) {
        return '<option value="' + n + '"' + (String(value) === String(n) ? ' selected' : '') + '>' + esc(chapterTitle(n)) + '</option>';
      }).join('') + '</select>';
  }

  /* ---------------------------------------------------------------------
     5. Điều hướng (hash router)
     --------------------------------------------------------------------- */
  function parseHash() {
    var h = location.hash.replace(/^#\/?/, '');
    var qIdx = h.indexOf('?');
    var path = qIdx >= 0 ? h.slice(0, qIdx) : h;
    var query = {};
    if (qIdx >= 0) {
      h.slice(qIdx + 1).split('&').forEach(function (kv) {
        if (!kv) { return; }
        var p = kv.split('=');
        query[decodeURIComponent(p[0])] = decodeURIComponent((p[1] || '').replace(/\+/g, ' '));
      });
    }
    var parts = path.split('/').filter(Boolean);
    return { route: parts[0] || 'home', parts: parts, query: query };
  }

  function go(hash) {
    if (location.hash === hash) { router(); } else { location.hash = hash; }
  }

  function setActiveNav(route, chId) {
    $all('.nav-link[data-route]').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-route') === route && !chId);
    });
    $all('.nav-chapter').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-ch') === chId);
    });
  }

  var currentView = null;

  function router() {
    var r = parseHash();
    document.body.classList.remove('nav-open');
    stopDeckKeys();
    var app = $('#app');
    var html = '';
    var chActive = null;
    currentView = r.route;

    switch (r.route) {
      case 'theory':
        if (r.parts[1]) {
          chActive = r.parts[1];
          html = viewChapter(r.parts[1], r.query.mode || 'summary', r.query.s);
        } else {
          html = viewTheoryIndex();
        }
        break;
      case 'flashcards': html = viewFlashcards(r.query.ch); break;
      case 'bookmarks': html = viewBookmarks(); break;
      case 'search': html = viewSearch(r.query.q || '', r.query.ch || ''); break;
      case 'practice': html = viewPractice(r.query.ch || '', r.query.type || 'mcq'); break;
      case 'exam': html = viewExam(); break;
      case 'stats': html = viewStats(); break;
      default: currentView = 'home'; html = viewHome();
    }

    app.innerHTML = html;
    setActiveNav(currentView, chActive);
    updateBookmarkCount();
    afterRender(r);
    renderMath(app);
  }

  function afterRender(r) {
    if (r.route === 'theory' && r.parts[1] && r.query.s) {
      var el = document.getElementById('sec-' + r.query.s);
      if (el) {
        setTimeout(function () {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          el.classList.add('flash-hl');
        }, 60);
      }
    } else {
      window.scrollTo(0, 0);
    }
    if ($('.flashcard')) { startDeckKeys(); }
    if (r.route === 'search') {
      var si = $('#searchInput');
      if (si && document.activeElement !== si) { si.value = r.query.q || ''; }
    }
    if (r.route === 'exam') { updateExamBar(); }
  }

  /* ---------------------------------------------------------------------
     6. Sidebar & header
     --------------------------------------------------------------------- */
  function buildChapterNav() {
    var nav = $('#chapterNav');
    if (!CHAPTERS.length) {
      nav.innerHTML = '<div class="small muted" style="padding:4px 10px">Chưa có dữ liệu chương.</div>';
      return;
    }
    nav.innerHTML = CHAPTERS.map(function (ch) {
      return '<a class="nav-link nav-chapter" data-ch="' + esc(ch.id) + '" href="#/theory/' + encodeURIComponent(ch.id) + '">' +
        '<span class="ch-no">' + esc(ch.number) + '</span><span>' + esc(ch.title) + '</span></a>';
    }).join('');
  }

  function updateBookmarkCount() {
    var n = Object.keys(STORE.bookmarks).length;
    var el = $('#bmCount');
    if (el) { el.textContent = n ? String(n) : ''; }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var btn = $('#themeBtn');
    if (btn) { btn.textContent = theme === 'dark' ? '☀️' : '🌙'; }
  }

  function initHeader() {
    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
    $('#themeBtn').addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      STORE.theme = next;
      save();
    });
    $('#menuBtn').addEventListener('click', function () { document.body.classList.toggle('nav-open'); });
    $('#overlay').addEventListener('click', function () { document.body.classList.remove('nav-open'); });
    $('#searchForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = $('#searchInput').value.trim();
      go('#/search?q=' + encodeURIComponent(q));
    });
    var debounce = null;
    $('#searchInput').addEventListener('input', function () {
      var q = this.value.trim();
      clearTimeout(debounce);
      debounce = setTimeout(function () {
        if (q.length >= 2) {
          var target = '#/search?q=' + encodeURIComponent(q);
          if (location.hash !== target) { history.replaceState(null, '', target); router(); }
        }
      }, 350);
    });
  }

  /* ---------------------------------------------------------------------
     7. Thống kê tiến độ (tính toán)
     --------------------------------------------------------------------- */
  function chapterProgress(no) {
    var ch = CH_BY_NO[no];
    var secs = ch ? chapterSections(ch) : [];
    var read = secs.filter(function (s) { return STORE.read[s.id]; }).length;
    var exs = EXERCISES.filter(function (e) { return e.chapter === no; });
    var mcq = exs.filter(function (e) { return e.type === 'mcq'; });
    var mcqDone = mcq.filter(function (e) { return STORE.mcq[e.id]; });
    var mcqOk = mcqDone.filter(function (e) { return STORE.mcq[e.id].last; });
    var ord = exs.filter(function (e) { return e.type === 'order'; });
    var ordOk = ord.filter(function (e) { return STORE.order[e.id] && STORE.order[e.id].last; });
    var calc = exs.filter(function (e) { return e.type === 'calc'; });
    var calcOk = calc.filter(function (e) { return STORE.calc[e.id] && STORE.calc[e.id].solved; });
    var cards = ch ? (ch.flashcards || []) : [];
    var known = cards.filter(function (f) { return STORE.flash[f.id] === 'known'; }).length;
    var totalUnits = secs.length + mcq.length + ord.length + calc.length + cards.length;
    var doneUnits = read + mcqOk.length + ordOk.length + calcOk.length + known;
    return {
      sections: secs.length, read: read,
      mcq: mcq.length, mcqDone: mcqDone.length, mcqOk: mcqOk.length,
      order: ord.length, orderOk: ordOk.length,
      calc: calc.length, calcOk: calcOk.length,
      cards: cards.length, known: known,
      pct: totalUnits ? doneUnits / totalUnits * 100 : 0
    };
  }

  function overallProgress() {
    var t = { sections: 0, read: 0, mcq: 0, mcqDone: 0, mcqOk: 0, order: 0, orderOk: 0, calc: 0, calcOk: 0, cards: 0, known: 0 };
    allChapterNumbers().forEach(function (n) {
      var p = chapterProgress(n);
      Object.keys(t).forEach(function (k) { t[k] += p[k]; });
    });
    var total = t.sections + t.mcq + t.order + t.calc + t.cards;
    t.pct = total ? (t.read + t.mcqOk + t.orderOk + t.calcOk + t.known) / total * 100 : 0;
    return t;
  }

  /* ---------------------------------------------------------------------
     8. Trang chủ
     --------------------------------------------------------------------- */
  function viewHome() {
    var o = overallProgress();
    var nums = allChapterNumbers();
    var lastExam = STORE.exams.length ? STORE.exams[STORE.exams.length - 1] : null;

    var html = noDataNotice();
    if (!storageOK) {
      html += '<div class="notice">Trình duyệt đang chặn lưu dữ liệu (localStorage), tiến độ sẽ không được ghi nhớ khi tải lại trang.</div>';
    }
    html += '<section class="hero">' +
      '<h1>Ôn tập Kỹ thuật thi công 1</h1>' +
      '<p>Lý thuyết theo từng chương với 4 chế độ xem, sổ tay công thức, flashcard TCVN, ' +
      'bài tập tính toán có gợi ý từng bước, tự chấm điểm và thi thử có đếm giờ. ' +
      'Nội dung trích từ slide bài giảng, giáo trình và TCVN 4453:1995, TCVN 4447:2012.</p>' +
      '<div class="btn-group">' +
      '<a class="btn" href="#/theory">📘 Học lý thuyết</a>' +
      '<a class="btn outline" href="#/practice">✍️ Luyện bài tập</a>' +
      '<a class="btn outline" href="#/exam">⏱️ Thi thử</a>' +
      '</div></section>';

    html += '<div class="grid grid-4" style="margin-bottom:18px">' +
      statTile(Math.round(o.pct) + '%', 'Tiến độ tổng') +
      statTile(o.read + '/' + o.sections, 'Mục lý thuyết đã học') +
      statTile(o.mcqOk + '/' + o.mcq, 'Câu trắc nghiệm làm đúng') +
      statTile(o.calcOk + '/' + o.calc, 'Bài tính toán đã giải') +
      '</div>';

    if (lastExam) {
      html += '<div class="card"><div class="card-title"><h3>Lần thi thử gần nhất</h3><span class="spacer"></span>' +
        '<a class="btn btn-sm" href="#/stats">Xem lịch sử</a></div>' +
        '<p style="margin:0">' + esc(new Date(lastExam.date).toLocaleString('vi-VN')) + ' · Điểm <strong>' +
        fmt(lastExam.score, 2) + '/10</strong> · ' + esc(lastExam.minutes) + ' phút</p></div>';
    }

    html += '<h2 style="margin-top:8px">Các chương</h2>';
    if (!nums.length) {
      html += emptyState('📂', 'Chưa có chương nào trong dữ liệu.');
    } else {
      html += '<div class="grid grid-3">' + nums.map(function (n) {
        var ch = CH_BY_NO[n];
        var p = chapterProgress(n);
        var href = ch ? '#/theory/' + encodeURIComponent(ch.id) : '#/practice?ch=' + n;
        return '<a class="card chapter-card" href="' + href + '">' +
          '<div class="ch-head"><span class="ch-badge">' + n + '</span><div><h3>' + esc(ch ? ch.title : 'Chương ' + n) + '</h3>' +
          '<div class="meta">' + p.sections + ' mục · ' + (p.mcq + p.order + p.calc) + ' bài tập · ' + p.cards + ' thẻ</div></div></div>' +
          progressBar(p.pct) + '<div class="meta">Hoàn thành ' + Math.round(p.pct) + '%</div></a>';
      }).join('') + '</div>';
    }
    html += '<p class="footer-note">Tiến độ được lưu ngay trên trình duyệt của bạn (localStorage). ' +
      'Đổi máy hoặc xóa dữ liệu trình duyệt sẽ mất tiến độ.</p>';
    return html;
  }

  function statTile(v, l) {
    return '<div class="stat-tile"><div class="v">' + v + '</div><div class="l">' + l + '</div></div>';
  }

  /* ---------------------------------------------------------------------
     9. Lý thuyết
     --------------------------------------------------------------------- */
  function viewTheoryIndex() {
    var html = '<div class="page-head"><div><h1>Lý thuyết</h1><p class="sub">Chọn chương để học. Mỗi chương có 4 chế độ xem: tóm tắt &amp; so sánh, sơ đồ quy trình, sổ tay công thức, flashcard.</p></div></div>';
    html += noDataNotice();
    if (!CHAPTERS.length) { return html + emptyState('📂', 'Chưa có dữ liệu lý thuyết.'); }
    html += CHAPTERS.map(function (ch) {
      var p = chapterProgress(ch.number);
      return '<div class="card"><div class="card-title"><h2><a href="#/theory/' + encodeURIComponent(ch.id) + '">Chương ' +
        esc(ch.number) + '. ' + esc(ch.title) + '</a></h2><span class="spacer"></span>' +
        '<span class="tag">' + p.read + '/' + p.sections + ' mục</span></div>' +
        (ch.summary ? '<p class="muted">' + ch.summary + '</p>' : '') +
        '<ol>' + (ch.lessons || []).map(function (ls) {
          var first = (ls.sections || [])[0];
          return '<li><a href="#/theory/' + encodeURIComponent(ch.id) + (first ? '?s=' + encodeURIComponent(first.id) : '') + '">' + esc(ls.title) + '</a></li>';
        }).join('') + '</ol>' +
        progressBar(p.pct) + sourceTag(ch.source) + '</div>';
    }).join('');
    return html;
  }

  function viewChapter(chId, mode, focusSection) {
    var ch = CH_BY_ID[chId];
    if (!ch) { return emptyState('🔎', 'Không tìm thấy chương này. <a href="#/theory">Quay lại danh sách chương</a>.'); }
    var modeObj = MODES.filter(function (m) { return m.key === mode; })[0] || MODES[0];
    var p = chapterProgress(ch.number);
    var exCount = EXERCISES.filter(function (e) { return e.chapter === ch.number; }).length;

    var html = '<div class="page-head"><div><div class="tag tag-primary">Chương ' + esc(ch.number) + '</div>' +
      '<h1 style="margin-top:6px">' + esc(ch.title) + '</h1>' +
      '<p class="sub">' + p.read + '/' + p.sections + ' mục đã học · ' + p.known + '/' + p.cards + ' thẻ đã thuộc</p></div>' +
      '<div class="actions">' + (exCount ? '<a class="btn btn-primary" href="#/practice?ch=' + ch.number + '">✍️ Luyện ' + exCount + ' bài tập</a>' : '') + '</div></div>';

    html += '<div class="tabs" role="tablist">' + MODES.map(function (m) {
      var cnt = m.key === 'flash' ? (ch.flashcards || []).length : countBlocks(ch, m.types);
      return '<button class="tab' + (m.key === modeObj.key ? ' active' : '') + '" data-act="mode" data-ch="' + esc(ch.id) +
        '" data-mode="' + m.key + '" role="tab">' + m.label + '<span class="tab-count">' + cnt + '</span></button>';
    }).join('') + '</div>';

    if (modeObj.key === 'flash') {
      return html + deckHtml('chapter-' + ch.id, ch.flashcards || []);
    }

    var body = '';
    var toc = '';
    (ch.lessons || []).forEach(function (ls) {
      var secHtml = '';
      var secToc = '';
      (ls.sections || []).forEach(function (sec) {
        var blocks = (sec.blocks || []).filter(function (b) { return modeObj.types.indexOf(b.type) >= 0; });
        if (!blocks.length) { return; }
        secHtml += sectionHtml(sec, blocks);
        secToc += '<a class="lv2" href="#/theory/' + encodeURIComponent(ch.id) + '?mode=' + modeObj.key + '&s=' + encodeURIComponent(sec.id) + '">' + esc(sec.title) + '</a>';
      });
      if (!secHtml) { return; }
      body += '<div class="lesson" id="ls-' + esc(ls.id) + '"><h2>' + esc(ls.title) + '</h2>' + secHtml + '</div>';
      toc += '<a href="#/theory/' + encodeURIComponent(ch.id) + '?mode=' + modeObj.key + '&s=' + encodeURIComponent((ls.sections[0] || {}).id || '') + '"><strong>' + esc(ls.title) + '</strong></a>' + secToc;
    });

    if (!body) {
      body = emptyState('📭', 'Chương này chưa có nội dung cho chế độ "' + modeObj.label + '".');
    }
    html += '<div class="chapter-layout"><div>' + body + sourceTag(ch.source) + '</div>' +
      '<aside class="toc card"><div class="toc-title">Mục lục</div>' + (toc || '<span class="muted small">Trống</span>') + '</aside></div>';
    return html;
  }

  function countBlocks(ch, types) {
    var n = 0;
    chapterSections(ch).forEach(function (s) {
      (s.blocks || []).forEach(function (b) { if (types.indexOf(b.type) >= 0) { n++; } });
    });
    return n;
  }

  function sectionHtml(sec, blocks) {
    var bmKey = 's:' + sec.id;
    var on = !!STORE.bookmarks[bmKey];
    var read = !!STORE.read[sec.id];
    return '<div class="card section-card" id="sec-' + esc(sec.id) + '">' +
      '<div class="section-head"><h3>' + esc(sec.title) + '</h3>' +
      '<label class="read-toggle"><input type="checkbox" data-act="read" data-id="' + esc(sec.id) + '"' + (read ? ' checked' : '') + '> Đã học</label>' +
      '<button class="bm-btn' + (on ? ' on' : '') + '" data-act="bookmark" data-key="' + esc(bmKey) + '" title="' +
      (on ? 'Bỏ đánh dấu' : 'Đánh dấu phần chưa thuộc') + '" aria-label="Đánh dấu">' + (on ? '★' : '☆') + '</button></div>' +
      blocks.map(blockHtml).join('') + sourceTag(sec.source) + '</div>';
  }

  function blockHtml(b) {
    var label = '<div class="blk-label">' + (BLOCK_LABEL[b.type] || b.type) + '</div>';
    var title = b.title ? '<div class="blk-title">' + b.title + '</div>' : '';
    var inner = '';
    switch (b.type) {
      case 'compare':
      case 'table':
        inner = tableHtml(b.head, b.rows) + (b.html ? '<div class="small">' + b.html + '</div>' : '');
        break;
      case 'process':
        inner = '<ol class="flow">' + (b.steps || []).map(function (s) {
          if (typeof s === 'string') { return '<li><div class="st-title">' + s + '</div></li>'; }
          return '<li><div class="st-title">' + (s.title || '') + '</div>' + (s.text ? '<div class="st-text">' + s.text + '</div>' : '') + '</li>';
        }).join('') + '</ol>' + (b.html ? '<div class="small" style="margin-top:8px">' + b.html + '</div>' : '');
        break;
      case 'formula':
        inner = (b.tex ? '<div class="formula-display">$$' + b.tex + '$$</div>' : '') +
          (b.symbols && b.symbols.length ? '<table class="symbols"><tbody>' + b.symbols.map(function (s) {
            return '<tr><td>' + texInline(s[0]) + '</td><td>' + (s[1] || '') + '</td><td>' + (s[2] || '') + '</td></tr>';
          }).join('') + '</tbody></table>' : '') +
          (b.html ? '<div class="small" style="margin-top:6px">' + b.html + '</div>' : '');
        break;
      case 'mistake':
        inner = (b.items && b.items.length ? '<ul>' + b.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>' : '') +
          (b.html || '');
        break;
      default:
        inner = b.html || '';
    }
    return '<div class="blk blk-' + esc(b.type) + '">' + label + title + inner + '</div>';
  }

  function texInline(s) {
    if (s == null) { return ''; }
    var str = String(s);
    return /[$\\]/.test(str) ? str : '$' + str + '$';
  }

  /* ---------------------------------------------------------------------
     10. Flashcard
     --------------------------------------------------------------------- */
  var DECKS = {};

  function getDeck(key, cards) {
    if (!DECKS[key] || DECKS[key].source !== cards) {
      DECKS[key] = { source: cards, order: cards.map(function (_, i) { return i; }), idx: 0, flipped: false, onlyUnknown: false };
    }
    return DECKS[key];
  }

  function deckVisible(deck) {
    return deck.order.filter(function (i) {
      return !deck.onlyUnknown || STORE.flash[deck.source[i].id] !== 'known';
    });
  }

  function deckHtml(key, cards) {
    if (!cards.length) { return emptyState('🃏', 'Chưa có flashcard cho phần này.'); }
    var deck = getDeck(key, cards);
    var vis = deckVisible(deck);
    var known = cards.filter(function (f) { return STORE.flash[f.id] === 'known'; }).length;
    var html = '<div class="flash-wrap" data-deck="' + esc(key) + '">';
    html += '<div class="flash-toolbar">' +
      '<button class="btn btn-sm" data-act="deck-shuffle">🔀 Trộn thẻ</button>' +
      '<label class="read-toggle"><input type="checkbox" data-act="deck-unknown"' + (deck.onlyUnknown ? ' checked' : '') + '> Chỉ thẻ chưa thuộc</label>' +
      '<span class="count">' + (vis.length ? (Math.min(deck.idx, vis.length - 1) + 1) + '/' + vis.length : '0/0') + ' · đã thuộc ' + known + '/' + cards.length + '</span></div>';
    html += progressBar(cards.length ? known / cards.length * 100 : 0, 'success');
    html += '<div style="height:12px"></div>';
    if (!vis.length) {
      html += emptyState('🎉', 'Bạn đã thuộc hết các thẻ. Bỏ chọn "Chỉ thẻ chưa thuộc" để ôn lại.');
      return html + '</div>';
    }
    if (deck.idx >= vis.length) { deck.idx = vis.length - 1; }
    var card = cards[vis[deck.idx]];
    var st = STORE.flash[card.id];
    var stTag = st === 'known' ? '<span class="tag tag-success">Đã thuộc</span>' : (st === 'learning' ? '<span class="tag tag-warning">Đang học</span>' : '');
    html += '<div class="flashcard' + (deck.flipped ? ' flipped' : '') + '" data-act="deck-flip" role="button" tabindex="0" aria-label="Lật thẻ">' +
      '<div class="flashcard-inner">' +
      '<div class="flash-face flash-front"><span class="side-label">Mặt trước · ' + esc(chapterTitle(card.chapter)) + '</span><span class="flash-status">' + stTag + '</span>' +
      '<div class="content">' + card.front + '</div><div class="small muted" style="margin-top:12px">Nhấn để lật thẻ (phím cách)</div></div>' +
      '<div class="flash-face flash-back"><span class="side-label">Mặt sau</span>' +
      '<div class="content">' + card.back + '</div>' + (card.source ? '<div class="source">' + esc(card.source) + '</div>' : '') + '</div>' +
      '</div></div>';
    html += '<div class="flash-actions">' +
      '<button class="btn" data-act="deck-prev">← Trước</button>' +
      '<button class="btn btn-danger" data-act="deck-learning">✗ Chưa thuộc</button>' +
      '<button class="btn btn-success" data-act="deck-known">✓ Đã thuộc</button>' +
      '<button class="btn" data-act="deck-next">Sau →</button></div>';
    html += '<p class="small muted" style="text-align:center;margin-top:10px">Phím tắt: ← → chuyển thẻ, phím cách lật thẻ, K = đã thuộc, L = chưa thuộc.</p>';
    return html + '</div>';
  }

  function rerenderDeck(key) {
    var wrap = document.querySelector('[data-deck="' + cssEsc(key) + '"]');
    if (!wrap) { return; }
    var deck = DECKS[key];
    var tmp = document.createElement('div');
    tmp.innerHTML = deckHtml(key, deck.source);
    var fresh = tmp.firstElementChild;
    wrap.parentNode.replaceChild(fresh, wrap);
    renderMath(fresh);
  }

  function cssEsc(s) {
    return window.CSS && CSS.escape ? CSS.escape(s) : String(s).replace(/["\\]/g, '\\$&');
  }

  function deckAction(act, key) {
    var deck = DECKS[key];
    if (!deck) { return; }
    var vis = deckVisible(deck);
    var card = vis.length ? deck.source[vis[Math.min(deck.idx, vis.length - 1)]] : null;
    switch (act) {
      case 'deck-flip': deck.flipped = !deck.flipped; break;
      case 'deck-next': if (vis.length) { deck.idx = (deck.idx + 1) % vis.length; deck.flipped = false; } break;
      case 'deck-prev': if (vis.length) { deck.idx = (deck.idx - 1 + vis.length) % vis.length; deck.flipped = false; } break;
      case 'deck-shuffle': deck.order = shuffle(deck.order); deck.idx = 0; deck.flipped = false; toast('Đã trộn thẻ'); break;
      case 'deck-known':
      case 'deck-learning':
        if (!card) { break; }
        STORE.flash[card.id] = act === 'deck-known' ? 'known' : 'learning';
        save();
        deck.flipped = false;
        if (deck.onlyUnknown && act === 'deck-known') {
          var after = deckVisible(deck);
          if (deck.idx >= after.length) { deck.idx = 0; }
        } else if (vis.length) {
          deck.idx = (deck.idx + 1) % vis.length;
        }
        break;
      case 'deck-unknown': deck.onlyUnknown = !deck.onlyUnknown; deck.idx = 0; deck.flipped = false; break;
    }
    rerenderDeck(key);
  }

  var deckKeyHandler = null;
  function startDeckKeys() {
    stopDeckKeys();
    deckKeyHandler = function (e) {
      var wrap = $('[data-deck]');
      if (!wrap) { return; }
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') { return; }
      var key = wrap.getAttribute('data-deck');
      var map = { ArrowRight: 'deck-next', ArrowLeft: 'deck-prev', ' ': 'deck-flip', k: 'deck-known', K: 'deck-known', l: 'deck-learning', L: 'deck-learning' };
      if (map[e.key]) { e.preventDefault(); deckAction(map[e.key], key); }
    };
    document.addEventListener('keydown', deckKeyHandler);
  }
  function stopDeckKeys() {
    if (deckKeyHandler) { document.removeEventListener('keydown', deckKeyHandler); deckKeyHandler = null; }
  }

  function viewFlashcards(chNo) {
    var cards = chNo ? ((CH_BY_NO[chNo] || {}).flashcards || []) : allFlashcards();
    var html = '<div class="page-head"><div><h1>Flashcard ghi nhớ</h1><p class="sub">Thông số kỹ thuật, TCVN, công thức và quy trình. Lật thẻ, tự đánh giá đã thuộc hay chưa.</p></div>' +
      '<div class="actions">' + chapterSelect('flashCh', chNo, 'Tất cả các chương') + '</div></div>';
    return html + noDataNotice() + deckHtml('all-' + (chNo || 'all'), cards);
  }

  /* ---------------------------------------------------------------------
     11. Đánh dấu
     --------------------------------------------------------------------- */
  function viewBookmarks() {
    var keys = Object.keys(STORE.bookmarks).sort(function (a, b) { return STORE.bookmarks[b] - STORE.bookmarks[a]; });
    var html = '<div class="page-head"><div><h1>Đã đánh dấu</h1><p class="sub">Những mục lý thuyết và bài tập bạn đánh dấu là chưa thuộc, cần ôn lại.</p></div></div>';
    if (!keys.length) { return html + emptyState('☆', 'Chưa có mục nào. Bấm biểu tượng ☆ ở mỗi mục lý thuyết hoặc bài tập để đánh dấu.'); }
    var secs = keys.filter(function (k) { return k.indexOf('s:') === 0; });
    var qs = keys.filter(function (k) { return k.indexOf('q:') === 0; });
    if (secs.length) {
      html += '<h2>Mục lý thuyết (' + secs.length + ')</h2>';
      html += secs.map(function (k) {
        var info = SECTION_INDEX[k.slice(2)];
        if (!info) {
          return '<div class="card"><span class="muted">Mục không còn trong dữ liệu (' + esc(k.slice(2)) + ')</span> ' +
            '<button class="btn btn-sm" data-act="bookmark" data-key="' + esc(k) + '">Bỏ</button></div>';
        }
        return '<div class="card"><div class="card-title"><div><div class="small muted">' + esc(chapterTitle(info.chapter.number)) + ' · ' + esc(info.lesson.title) + '</div>' +
          '<h3><a href="#/theory/' + encodeURIComponent(info.chapter.id) + '?s=' + encodeURIComponent(info.section.id) + '">' + esc(info.section.title) + '</a></h3></div>' +
          '<span class="spacer"></span><button class="bm-btn on" data-act="bookmark" data-key="' + esc(k) + '" title="Bỏ đánh dấu">★</button></div></div>';
      }).join('');
    }
    if (qs.length) {
      html += '<h2 style="margin-top:20px">Bài tập (' + qs.length + ')</h2>';
      var items = qs.map(function (k) { return EX_BY_ID[k.slice(2)]; }).filter(Boolean);
      html += items.map(function (ex, i) { return cardHtml(registerCard('bm', ex, i + 1)); }).join('');
    }
    return html;
  }

  function toggleBookmark(key) {
    if (STORE.bookmarks[key]) { delete STORE.bookmarks[key]; toast('Đã bỏ đánh dấu'); }
    else { STORE.bookmarks[key] = Date.now(); toast('Đã đánh dấu để ôn lại'); }
    save();
    updateBookmarkCount();
  }

  /* ---------------------------------------------------------------------
     12. Tìm kiếm
     --------------------------------------------------------------------- */
  var SEARCH_INDEX = null;

  function blockText(b) {
    var parts = [b.title, stripHtml(b.html), b.tex];
    (b.items || []).forEach(function (i) { parts.push(stripHtml(i)); });
    (b.steps || []).forEach(function (s) { parts.push(typeof s === 'string' ? stripHtml(s) : stripHtml(s.title) + ' ' + stripHtml(s.text)); });
    (b.symbols || []).forEach(function (s) { parts.push(s.join(' ')); });
    if (b.head) { parts.push(b.head.map(stripHtml).join(' ')); }
    (b.rows || []).forEach(function (r) { parts.push(r.map(stripHtml).join(' ')); });
    return parts.filter(Boolean).join(' · ');
  }

  function buildSearchIndex() {
    if (SEARCH_INDEX) { return SEARCH_INDEX; }
    var idx = [];
    CHAPTERS.forEach(function (ch) {
      (ch.lessons || []).forEach(function (ls) {
        (ls.sections || []).forEach(function (sec) {
          var text = (sec.blocks || []).map(blockText).join(' · ');
          idx.push({ kind: 'section', chapter: ch.number, title: sec.title, sub: ls.title, text: text,
            href: '#/theory/' + encodeURIComponent(ch.id) + '?s=' + encodeURIComponent(sec.id) });
        });
      });
      (ch.flashcards || []).forEach(function (f) {
        idx.push({ kind: 'flash', chapter: ch.number, title: stripHtml(f.front), sub: 'Flashcard', text: stripHtml(f.back),
          href: '#/theory/' + encodeURIComponent(ch.id) + '?mode=flash' });
      });
    });
    EXERCISES.forEach(function (ex) {
      var text = ex.question || ex.title || '';
      if (ex.type === 'mcq') { text += ' · ' + (ex.options || []).map(function (o) { return stripHtml(o.text); }).join(' · '); }
      if (ex.type === 'order') { text += ' · ' + (ex.steps || []).map(stripHtml).join(' · '); }
      idx.push({ kind: 'ex', chapter: ex.chapter, title: stripHtml(ex.title || ex.question), sub: TYPE_LABEL[ex.type] || 'Bài tập', text: stripHtml(text),
        href: '#/practice?ch=' + ex.chapter + '&type=' + ex.type + '&q=' + encodeURIComponent(ex.id) });
    });
    idx.forEach(function (e) { e.nTitle = norm(e.title); e.nText = norm(e.text); });
    SEARCH_INDEX = idx;
    return idx;
  }

  function highlight(original, nOriginal, terms) {
    var marks = [];
    terms.forEach(function (t) {
      var from = 0;
      var pos;
      while ((pos = nOriginal.indexOf(t, from)) >= 0) { marks.push([pos, pos + t.length]); from = pos + t.length; }
    });
    if (!marks.length) { return esc(original); }
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [marks[0]];
    for (var i = 1; i < marks.length; i++) {
      var last = merged[merged.length - 1];
      if (marks[i][0] <= last[1]) { last[1] = Math.max(last[1], marks[i][1]); } else { merged.push(marks[i]); }
    }
    var out = '';
    var cur = 0;
    merged.forEach(function (m) {
      out += esc(original.slice(cur, m[0])) + '<mark>' + esc(original.slice(m[0], m[1])) + '</mark>';
      cur = m[1];
    });
    return out + esc(original.slice(cur));
  }

  function snippet(entry, terms) {
    var text = entry.text;
    var nText = entry.nText;
    var first = -1;
    terms.forEach(function (t) { var p = nText.indexOf(t); if (p >= 0 && (first < 0 || p < first)) { first = p; } });
    var start = Math.max(0, first - 60);
    var end = Math.min(text.length, (first < 0 ? 0 : first) + 180);
    var piece = text.slice(start, end);
    return (start > 0 ? '… ' : '') + highlight(piece, nText.slice(start, end), terms) + (end < text.length ? ' …' : '');
  }

  function viewSearch(q, chFilter) {
    var html = '<div class="page-head"><div><h1>Tìm kiếm</h1><p class="sub">Tìm trong lý thuyết, flashcard và bài tập. Gõ có dấu hoặc không dấu đều được.</p></div>' +
      '<div class="actions">' + chapterSelect('searchCh', chFilter, 'Mọi chương') + '</div></div>';
    var terms = norm(q).split(/\s+/).filter(function (t) { return t.length >= 1; });
    if (!terms.length) { return html + emptyState('🔍', 'Nhập từ khóa vào ô tìm kiếm phía trên.'); }
    var idx = buildSearchIndex();
    var results = idx.filter(function (e) {
      if (chFilter && String(e.chapter) !== String(chFilter)) { return false; }
      var hay = e.nTitle + ' ' + e.nText;
      return terms.every(function (t) { return hay.indexOf(t) >= 0; });
    }).map(function (e) {
      var score = 0;
      terms.forEach(function (t) { if (e.nTitle.indexOf(t) >= 0) { score += 3; } if (e.nText.indexOf(t) >= 0) { score += 1; } });
      if (e.kind === 'section') { score += 1; }
      return { e: e, score: score };
    }).sort(function (a, b) { return b.score - a.score; });

    html += '<p class="muted">' + results.length + ' kết quả cho "<strong>' + esc(q) + '</strong>"</p>';
    if (!results.length) { return html + emptyState('🤷', 'Không tìm thấy. Thử từ khóa ngắn hơn hoặc bỏ lọc chương.'); }
    var kindTag = { section: '<span class="tag tag-primary">Lý thuyết</span>', flash: '<span class="tag tag-success">Flashcard</span>', ex: '<span class="tag tag-warning">Bài tập</span>' };
    html += results.slice(0, 80).map(function (r) {
      var e = r.e;
      return '<a class="card search-result" href="' + e.href + '"><div class="q-meta">' + kindTag[e.kind] +
        '<span class="small muted">' + esc(chapterTitle(e.chapter)) + ' · ' + esc(e.sub) + '</span></div>' +
        '<div class="sr-title">' + highlight(e.title, e.nTitle, terms) + '</div>' +
        '<div class="sr-snippet">' + snippet(e, terms) + '</div></a>';
    }).join('');
    return html;
  }

  /* ---------------------------------------------------------------------
     13. Thẻ câu hỏi (dùng chung cho Luyện tập / Thi thử / Xem lại)
     --------------------------------------------------------------------- */
  // CARDS[key] = { key, item, mode: 'practice'|'exam'|'review', no, state }
  var CARDS = {};

  function registerCard(scope, item, no, mode, presetState) {
    var key = scope + ':' + item.id;
    var existing = CARDS[key];
    if (!existing || existing.item !== item) {
      CARDS[key] = { key: key, item: item, mode: mode || 'practice', no: no, state: presetState || initState(item) };
    } else {
      existing.no = no;
      if (mode) { existing.mode = mode; }
    }
    return CARDS[key];
  }

  function initState(item) {
    switch (item.type) {
      case 'mcq': return { selected: null, revealed: false, optOrder: item.options.map(function (_, i) { return i; }) };
      case 'order': return { order: shuffledOrder(item.steps.length), checked: false };
      case 'calc': return { p: item.params || {}, hints: 0, steps: 0, values: {}, graded: null };
      case 'essay': return { shown: false };
      default: return {};
    }
  }

  function shuffledOrder(n) {
    var base = [];
    for (var i = 0; i < n; i++) { base.push(i); }
    if (n < 2) { return base; }
    var s;
    var guard = 0;
    do { s = shuffle(base); guard++; } while (s.join(',') === base.join(',') && guard < 20);
    return s;
  }

  function cardHtml(card) {
    var item = card.item;
    var bmKey = 'q:' + item.id;
    var on = !!STORE.bookmarks[bmKey];
    var head = '<div class="q-meta"><span class="tag tag-primary">' + esc(TYPE_LABEL[item.type] || item.type) + '</span>' +
      (item.code ? '<span class="tag">Dạng ' + esc(item.code) + '</span>' : '') +
      '<span class="small muted">' + esc(chapterTitle(item.chapter)) + '</span>' +
      (card.mode !== 'exam' ? '<span style="margin-left:auto"></span><button class="bm-btn' + (on ? ' on' : '') + '" data-act="bookmark" data-key="' + esc(bmKey) +
        '" title="Đánh dấu bài này">' + (on ? '★' : '☆') + '</button>' : '') + '</div>';
    var body = '';
    switch (item.type) {
      case 'mcq': body = mcqBody(card); break;
      case 'order': body = orderBody(card); break;
      case 'calc': body = calcBody(card); break;
      case 'essay': body = essayBody(card); break;
      default: body = '<p class="muted">Dạng bài chưa hỗ trợ.</p>';
    }
    return '<div class="card q-card" id="card-' + esc(card.key) + '" data-card="' + esc(card.key) + '">' + head + body +
      (card.mode !== 'exam' ? sourceTag(item.source) : '') + '</div>';
  }

  function rerenderCard(key) {
    var el = document.querySelector('[data-card="' + cssEsc(key) + '"]');
    if (!el || !CARDS[key]) { return; }
    var tmp = document.createElement('div');
    tmp.innerHTML = cardHtml(CARDS[key]);
    var fresh = tmp.firstElementChild;
    el.parentNode.replaceChild(fresh, el);
    renderMath(fresh);
  }

  function qHead(card, text) {
    return '<div class="q-head"><span class="q-no">' + esc(card.no) + '</span><div class="q-text">' + text + '</div></div>';
  }

  /* --- 13a. Trắc nghiệm --- */
  function mcqBody(card) {
    var item = card.item;
    var st = card.state;
    var reveal = (card.mode === 'practice' && st.revealed) || card.mode === 'review';
    var keys = 'ABCDEFGH';
    var html = qHead(card, item.question) + '<ul class="options">';
    st.optOrder.forEach(function (oi, pos) {
      var o = item.options[oi];
      var cls = '';
      if (reveal) {
        if (o.correct) { cls = ' correct'; }
        else if (st.selected === oi) { cls = ' wrong'; }
      } else if (st.selected === oi) {
        cls = ' selected';
      }
      var explain = reveal && o.explain ? '<span class="opt-explain">' + (o.correct ? '✔ ' : '✘ ') + o.explain + '</span>' : '';
      html += '<li><button class="option' + cls + '" data-act="mcq-pick" data-card="' + esc(card.key) + '" data-opt="' + oi + '"' +
        (reveal ? ' disabled' : '') + '><span class="opt-key">' + keys[pos] + '</span><span class="opt-body">' + o.text + explain + '</span></button></li>';
    });
    html += '</ul>';
    if (reveal) {
      if (st.selected == null) {
        html += '<div class="result-line bad">Chưa trả lời.</div>';
      } else {
        var ok = item.options[st.selected] && item.options[st.selected].correct;
        html += '<div class="result-line ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✔ Chính xác!' : '✘ Chưa đúng. Xem giải thích từng phương án ở trên.') + '</div>';
      }
      if (item.explain) { html += '<div class="blk blk-note" style="margin-top:10px"><div class="blk-label">📝 Giải thích</div>' + item.explain + '</div>'; }
      if (card.mode === 'practice') { html += '<div class="calc-actions"><button class="btn btn-sm" data-act="mcq-reset" data-card="' + esc(card.key) + '">↺ Làm lại</button></div>'; }
    }
    return html;
  }

  function mcqPick(card, oi) {
    var st = card.state;
    if (card.mode === 'review') { return; }
    if (card.mode === 'practice' && st.revealed) { return; }
    st.selected = oi;
    if (card.mode === 'practice') {
      st.revealed = true;
      var ok = !!card.item.options[oi].correct;
      var rec = STORE.mcq[card.item.id] || { tries: 0, firstOk: null, last: false };
      rec.tries++;
      if (rec.firstOk === null) { rec.firstOk = ok; }
      rec.last = ok;
      STORE.mcq[card.item.id] = rec;
      save();
    }
    rerenderCard(card.key);
    if (card.mode === 'exam') { updateExamBar(); }
  }

  /* --- 13b. Sắp xếp trình tự --- */
  function orderBody(card) {
    var item = card.item;
    var st = card.state;
    var checked = (card.mode === 'practice' && st.checked) || card.mode === 'review';
    var html = qHead(card, item.question || 'Sắp xếp các bước sau theo đúng trình tự thi công.');
    if (!checked) { html += '<p class="small muted">Kéo thả từng bước hoặc dùng nút ▲▼ để sắp xếp.</p>'; }
    html += '<ol class="order-list">';
    st.order.forEach(function (stepIdx, pos) {
      var cls = '';
      if (checked) { cls = stepIdx === pos ? ' ok' : ' bad'; }
      html += '<li class="order-item' + cls + (checked ? ' locked' : '') + '"' + (checked ? '' : ' draggable="true"') +
        ' data-card="' + esc(card.key) + '" data-pos="' + pos + '"><span class="pos">' + (pos + 1) + '</span>' +
        '<span class="txt">' + item.steps[stepIdx] + '</span>' +
        (checked ? '' : '<span class="mv"><button data-act="ord-up" data-card="' + esc(card.key) + '" data-pos="' + pos + '" aria-label="Lên">▲</button>' +
          '<button data-act="ord-down" data-card="' + esc(card.key) + '" data-pos="' + pos + '" aria-label="Xuống">▼</button></span>') + '</li>';
    });
    html += '</ol>';
    if (checked) {
      var ok = isOrderCorrect(st.order);
      html += '<div class="result-line ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✔ Đúng trình tự!' : '✘ Chưa đúng trình tự. Trình tự đúng:') + '</div>';
      if (!ok) {
        html += '<div class="blk blk-process"><ol class="flow">' + item.steps.map(function (s) { return '<li><div class="st-title">' + s + '</div></li>'; }).join('') + '</ol></div>';
      }
      if (item.explain) { html += '<div class="blk blk-note"><div class="blk-label">📝 Giải thích</div>' + item.explain + '</div>'; }
      if (card.mode === 'practice') { html += '<div class="calc-actions"><button class="btn btn-sm" data-act="ord-reset" data-card="' + esc(card.key) + '">↺ Làm lại</button></div>'; }
    } else if (card.mode === 'practice') {
      html += '<div class="calc-actions"><button class="btn btn-primary btn-sm" data-act="ord-check" data-card="' + esc(card.key) + '">Kiểm tra</button></div>';
    }
    return html;
  }

  function isOrderCorrect(order) {
    for (var i = 0; i < order.length; i++) { if (order[i] !== i) { return false; } }
    return true;
  }

  function orderMove(card, from, to) {
    var o = card.state.order;
    if (to < 0 || to >= o.length || from === to) { return; }
    var v = o.splice(from, 1)[0];
    o.splice(to, 0, v);
    rerenderCard(card.key);
    if (card.mode === 'exam') { card.state.touched = true; updateExamBar(); }
  }

  function orderCheck(card) {
    card.state.checked = true;
    var ok = isOrderCorrect(card.state.order);
    var rec = STORE.order[card.item.id] || { tries: 0, last: false };
    rec.tries++;
    rec.last = ok;
    STORE.order[card.item.id] = rec;
    save();
    rerenderCard(card.key);
  }

  /* --- 13c. Tính toán tự luận --- */
  function solveCalc(card) {
    try { return card.item.solve(card.state.p) || {}; }
    catch (e) { return { statement: '<p class="muted">Lỗi dữ liệu bài toán: ' + esc(e.message) + '</p>', answers: [] }; }
  }

  function calcBody(card) {
    var item = card.item;
    var st = card.state;
    var sol = solveCalc(card);
    var review = card.mode === 'review';
    var exam = card.mode === 'exam';
    var html = qHead(card, esc(item.title || 'Bài tập tính toán'));
    html += '<div class="calc-statement">' + (sol.statement || '') + '</div>';
    if (sol.given && sol.given.length) {
      html += '<div class="given">' + sol.given.map(function (g) { return '<span class="g">' + texInline(g[0]) + ' = ' + esc(g[1]) + '</span>'; }).join('') + '</div>';
    }

    // Ô nhập đáp số
    var answers = sol.answers || [];
    html += '<div class="answer-grid">' + answers.map(function (a) {
      var v = st.values[a.key] != null ? st.values[a.key] : '';
      var cls = '';
      var fb = '';
      if (st.graded && st.graded[a.key] != null) {
        cls = st.graded[a.key] ? ' ok' : ' bad';
        fb = st.graded[a.key] ? '✔ Đúng (±2%)' : '✘ Sai. Đáp số: ' + fmt(a.value, a.digits == null ? 2 : a.digits) + ' ' + (a.unit || '');
      }
      return '<div class="answer-field' + cls + '"><label>' + a.label + '</label><div class="row">' +
        '<input class="input" inputmode="decimal" data-act="calc-input" data-card="' + esc(card.key) + '" data-key="' + esc(a.key) + '" value="' + esc(v) + '"' +
        (review || (st.graded && !exam && st.locked) ? ' disabled' : '') + ' placeholder="Nhập đáp số">' +
        '<span class="unit">' + esc(a.unit || '') + '</span></div>' + (fb ? '<div class="fb">' + fb + '</div>' : '') + '</div>';
    }).join('') + '</div>';

    if (!exam) {
      // Gợi ý công thức
      var hints = sol.hints || [];
      var nh = review ? hints.length : Math.min(st.hints, hints.length);
      if (nh > 0) {
        html += '<div class="hint-box"><div class="blk-label">📐 Gợi ý công thức</div>' +
          hints.slice(0, nh).map(function (h) { return '<div class="solve-step">' + h + '</div>'; }).join('') + '</div>';
      }
      // Lời giải từng bước
      var steps = sol.steps || [];
      var ns = review ? steps.length : Math.min(st.steps, steps.length);
      if (ns > 0) {
        html += '<div class="steps-box"><div class="blk-label">🧮 Lời giải từng bước (' + ns + '/' + steps.length + ')</div>' +
          steps.slice(0, ns).map(function (s, i) {
            return '<div class="solve-step"><div class="st-h">Bước ' + (i + 1) + (s.title ? ': ' + s.title : '') + '</div><div class="math-line">' + (s.html || '') + '</div></div>';
          }).join('') + '</div>';
      }
      if (sol.note && (ns > 0 || review)) { html += '<div class="blk blk-note"><div class="blk-label">📝 Ghi chú</div>' + sol.note + '</div>'; }

      if (!review) {
        html += '<div class="calc-actions">' +
          '<button class="btn btn-primary btn-sm" data-act="calc-grade" data-card="' + esc(card.key) + '">✔ Chấm điểm</button>' +
          (hints.length && st.hints < hints.length ? '<button class="btn btn-sm" data-act="calc-hint" data-card="' + esc(card.key) + '">💡 Gợi ý công thức (' + st.hints + '/' + hints.length + ')</button>' : '') +
          (steps.length && st.steps < steps.length ? '<button class="btn btn-sm" data-act="calc-step" data-card="' + esc(card.key) + '">👣 Xem bước tiếp theo</button>' +
            '<button class="btn btn-sm" data-act="calc-allsteps" data-card="' + esc(card.key) + '">📖 Xem toàn bộ lời giải</button>' : '') +
          (typeof item.random === 'function' ? '<button class="btn btn-sm" data-act="calc-new" data-card="' + esc(card.key) + '">🎲 Sinh đề số liệu mới</button>' : '') +
          (st.p !== item.params ? '<button class="btn btn-sm btn-ghost" data-act="calc-orig" data-card="' + esc(card.key) + '">↺ Về đề gốc</button>' : '') +
          '</div>';
        if (st.graded) {
          var okAll = answers.every(function (a) { return st.graded[a.key]; });
          html += '<div class="result-line ' + (okAll ? 'ok' : 'bad') + '">' + (okAll ? '✔ Tất cả đáp số đều đúng!' : '✘ Còn đáp số chưa đúng. Mở lời giải từng bước để đối chiếu.') + '</div>';
        }
      }
    }
    return html;
  }

  function gradeCalc(card, silent) {
    var sol = solveCalc(card);
    var st = card.state;
    var res = {};
    (sol.answers || []).forEach(function (a) {
      res[a.key] = isClose(parseNum(st.values[a.key]), a.value);
    });
    st.graded = res;
    var keys = Object.keys(res);
    var okCount = keys.filter(function (k) { return res[k]; }).length;
    if (card.mode === 'practice') {
      var rec = STORE.calc[card.item.id] || { tries: 0, solved: false };
      rec.tries++;
      if (keys.length && okCount === keys.length) { rec.solved = true; }
      STORE.calc[card.item.id] = rec;
      save();
    }
    if (!silent) { rerenderCard(card.key); }
    return { ok: okCount, total: keys.length };
  }

  function calcAction(card, act) {
    var st = card.state;
    var sol = solveCalc(card);
    switch (act) {
      case 'calc-hint': st.hints = Math.min((sol.hints || []).length, st.hints + 1); break;
      case 'calc-step': st.steps = Math.min((sol.steps || []).length, st.steps + 1); break;
      case 'calc-allsteps': st.steps = (sol.steps || []).length; break;
      case 'calc-grade': gradeCalc(card); return;
      case 'calc-new':
        try { st.p = card.item.random(); } catch (e) { toast('Không sinh được số liệu mới'); return; }
        st.hints = 0; st.steps = 0; st.values = {}; st.graded = null;
        toast('Đã sinh đề với số liệu mới');
        break;
      case 'calc-orig':
        st.p = card.item.params || {}; st.hints = 0; st.steps = 0; st.values = {}; st.graded = null;
        break;
    }
    rerenderCard(card.key);
  }

  /* --- 13d. Tự luận (câu hỏi lý thuyết dài) --- */
  function essayBody(card) {
    var item = card.item;
    var st = card.state;
    var show = st.shown || card.mode === 'review';
    var html = qHead(card, item.question);
    if (card.mode === 'exam') {
      return html + '<p class="small muted">Câu tự luận: tự trả lời ra giấy, xem dàn ý đáp án sau khi nộp bài.</p>';
    }
    if (show) { html += '<div class="essay-answer"><div class="blk-label" style="color:var(--b-solve)">✅ Dàn ý trả lời</div>' + (item.answer || '') + '</div>'; }
    if (card.mode === 'practice') {
      html += '<div class="calc-actions"><button class="btn btn-sm" data-act="essay-toggle" data-card="' + esc(card.key) + '">' + (show ? 'Ẩn dàn ý' : '📖 Xem dàn ý trả lời') + '</button></div>';
    }
    return html;
  }

  /* ---------------------------------------------------------------------
     14. Trang Luyện tập
     --------------------------------------------------------------------- */
  function viewPractice(chFilter, type, focusId) {
    var r = parseHash();
    focusId = focusId || r.query.q;
    var pool = EXERCISES.filter(function (e) { return !chFilter || String(e.chapter) === String(chFilter); });
    var counts = { mcq: 0, order: 0, calc: 0, essay: 0 };
    pool.forEach(function (e) { if (counts[e.type] != null) { counts[e.type]++; } });
    if (!counts[type] && pool.length) {
      type = ['mcq', 'order', 'calc', 'essay'].filter(function (t) { return counts[t]; })[0] || type;
    }
    var list = pool.filter(function (e) { return e.type === type; });

    var html = '<div class="page-head"><div><h1>Bài tập &amp; trắc nghiệm</h1><p class="sub">Trắc nghiệm có giải thích từng phương án, sắp xếp trình tự thi công, bài tính toán chấm tự động (sai số ±2%).</p></div>' +
      '<div class="actions">' + chapterSelect('practiceCh', chFilter) + '</div></div>';
    html += noDataNotice();
    html += '<div class="tabs">' + ['mcq', 'order', 'calc', 'essay'].map(function (t) {
      return '<button class="tab' + (t === type ? ' active' : '') + '" data-act="ptype" data-type="' + t + '">' + TYPE_LABEL[t] + '<span class="tab-count">' + counts[t] + '</span></button>';
    }).join('') + '</div>';

    if (!list.length) { return html + emptyState('📭', 'Chưa có bài ' + (TYPE_LABEL[type] || '').toLowerCase() + ' cho lựa chọn này.'); }

    if (type === 'mcq') {
      var done = list.filter(function (e) { return STORE.mcq[e.id]; }).length;
      var ok = list.filter(function (e) { return STORE.mcq[e.id] && STORE.mcq[e.id].last; }).length;
      html += '<div class="filter-bar"><span class="tag">Đã làm ' + done + '/' + list.length + '</span><span class="tag tag-success">Đúng ' + ok + '</span>' +
        '<span style="flex:1"></span><button class="btn btn-sm" data-act="mcq-reset-all">↺ Làm lại tất cả</button></div>';
    }
    html += list.map(function (ex, i) { return cardHtml(registerCard('p', ex, i + 1, 'practice')); }).join('');
    if (focusId) {
      setTimeout(function () {
        var el = document.getElementById('card-p:' + focusId);
        if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.classList.add('flash-hl'); }
      }, 80);
    }
    return html;
  }

  /* ---------------------------------------------------------------------
     15. Thi thử tổng hợp (đếm ngược)
     --------------------------------------------------------------------- */
  var EXAM = null; // { status: 'running'|'done', cards:[keys], start, end, minutes, chapters, result }
  var examTimer = null;

  function viewExam() {
    if (EXAM && EXAM.status === 'running') { return examRunningHtml(); }
    if (EXAM && EXAM.status === 'done') { return examResultHtml(); }
    return examSetupHtml();
  }

  function examSetupHtml() {
    var nums = allChapterNumbers();
    var avail = function (t) { return EXERCISES.filter(function (e) { return e.type === t; }).length; };
    var html = '<div class="page-head"><div><h1>Thi thử tổng hợp</h1><p class="sub">Chọn phạm vi và số câu. Đề được trộn ngẫu nhiên, bài tính toán dùng số liệu mới mỗi lần thi. Hết giờ tự động nộp bài.</p></div></div>';
    html += noDataNotice();
    if (!EXERCISES.length) { return html + emptyState('📭', 'Chưa có ngân hàng câu hỏi.'); }
    html += '<div class="card"><h3>Phạm vi chương</h3><div class="checks" style="margin-bottom:14px">' +
      nums.map(function (n) { return '<label><input type="checkbox" class="ex-ch" value="' + n + '" checked> ' + esc(chapterTitle(n)) + '</label>'; }).join('') + '</div>' +
      '<div class="grid grid-4">' +
      numField('exMcq', 'Số câu trắc nghiệm', 20, avail('mcq')) +
      numField('exOrder', 'Số bài sắp xếp', 2, avail('order')) +
      numField('exCalc', 'Số bài tính toán', 2, avail('calc')) +
      '<div class="field"><label for="exMin">Thời gian (phút)</label><input class="input" type="number" id="exMin" min="5" max="180" value="45"></div>' +
      '</div>' +
      '<p class="small muted">Cách tính điểm (thang 10): mỗi câu trắc nghiệm và mỗi bài sắp xếp 1 điểm; bài tính toán 2 điểm, chia đều cho các đáp số. Tổng điểm quy về thang 10.</p>' +
      '<button class="btn btn-primary btn-lg" data-act="exam-start">▶ Bắt đầu thi</button></div>';
    if (STORE.exams.length) {
      html += '<div class="card"><h3>Lịch sử thi thử</h3>' + examHistoryTable() + '</div>';
    }
    return html;
  }

  function numField(id, label, def, max) {
    return '<div class="field"><label for="' + id + '">' + label + ' <span class="muted small">(có ' + max + ')</span></label>' +
      '<input class="input" type="number" id="' + id + '" min="0" max="' + max + '" value="' + Math.min(def, max) + '"></div>';
  }

  function examStart() {
    var chs = $all('.ex-ch').filter(function (c) { return c.checked; }).map(function (c) { return Number(c.value); });
    if (!chs.length) { toast('Chọn ít nhất một chương'); return; }
    var nMcq = Math.max(0, parseInt($('#exMcq').value, 10) || 0);
    var nOrd = Math.max(0, parseInt($('#exOrder').value, 10) || 0);
    var nCalc = Math.max(0, parseInt($('#exCalc').value, 10) || 0);
    var minutes = Math.max(1, parseInt($('#exMin').value, 10) || 45);
    var pool = EXERCISES.filter(function (e) { return chs.indexOf(e.chapter) >= 0; });
    var take = function (t, n) { return shuffle(pool.filter(function (e) { return e.type === t; })).slice(0, n); };
    var items = take('mcq', nMcq).concat(take('order', nOrd)).concat(take('calc', nCalc));
    if (!items.length) { toast('Không có câu hỏi phù hợp với lựa chọn'); return; }

    Object.keys(CARDS).forEach(function (k) { if (k.indexOf('e:') === 0) { delete CARDS[k]; } });
    var keys = items.map(function (it, i) {
      var st = initState(it);
      if (it.type === 'mcq') { st.optOrder = shuffle(st.optOrder); }
      if (it.type === 'calc' && typeof it.random === 'function') { try { st.p = it.random(); } catch (e) { st.p = it.params || {}; } }
      return registerCard('e', it, i + 1, 'exam', st).key;
    });
    var now = Date.now();
    EXAM = { status: 'running', cards: keys, start: now, end: now + minutes * 60000, minutes: minutes, chapters: chs };
    startExamTimer();
    router();
  }

  function examRunningHtml() {
    var html = '<div class="exam-bar" id="examBar"><span class="timer" id="examTimer">--:--</span>' +
      '<span class="small muted" id="examDone"></span><div class="exam-nav" id="examNav"></div>' +
      '<span style="flex:1"></span><button class="btn btn-primary" data-act="exam-submit">Nộp bài</button></div>';
    html += EXAM.cards.map(function (k) { return cardHtml(CARDS[k]); }).join('');
    html += '<div style="text-align:center;margin-top:20px"><button class="btn btn-primary btn-lg" data-act="exam-submit">Nộp bài</button></div>';
    return html;
  }

  function isAnswered(card) {
    var st = card.state;
    switch (card.item.type) {
      case 'mcq': return st.selected != null;
      case 'order': return !!st.touched;
      case 'calc': return Object.keys(st.values).some(function (k) { return String(st.values[k]).trim() !== ''; });
      default: return false;
    }
  }

  function updateExamBar() {
    if (!EXAM || EXAM.status !== 'running') { return; }
    var t = $('#examTimer');
    if (!t) { return; }
    var left = Math.max(0, EXAM.end - Date.now());
    var m = Math.floor(left / 60000);
    var s = Math.floor((left % 60000) / 1000);
    t.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    t.classList.toggle('warn', left <= 5 * 60000 && left > 60000);
    t.classList.toggle('danger', left <= 60000);
    var done = 0;
    var nav = EXAM.cards.map(function (k) {
      var c = CARDS[k];
      var a = isAnswered(c);
      if (a) { done++; }
      return '<a href="javascript:void(0)" data-act="exam-jump" data-card="' + esc(k) + '" class="' + (a ? 'done' : '') + '">' + c.no + '</a>';
    }).join('');
    $('#examNav').innerHTML = nav;
    $('#examDone').textContent = 'Đã làm ' + done + '/' + EXAM.cards.length;
  }

  function startExamTimer() {
    clearInterval(examTimer);
    examTimer = setInterval(function () {
      if (!EXAM || EXAM.status !== 'running') { clearInterval(examTimer); return; }
      if (Date.now() >= EXAM.end) {
        clearInterval(examTimer);
        examSubmit(true);
        return;
      }
      updateExamBar();
    }, 1000);
  }

  function examSubmit(auto) {
    if (!EXAM || EXAM.status !== 'running') { return; }
    clearInterval(examTimer);
    var pts = 0;
    var max = 0;
    var parts = { mcq: [0, 0], order: [0, 0], calc: [0, 0] };
    EXAM.cards.forEach(function (k) {
      var c = CARDS[k];
      var it = c.item;
      if (it.type === 'mcq') {
        var ok = c.state.selected != null && it.options[c.state.selected].correct;
        pts += ok ? 1 : 0; max += 1; parts.mcq[0] += ok ? 1 : 0; parts.mcq[1] += 1;
      } else if (it.type === 'order') {
        var ok2 = !!c.state.touched && isOrderCorrect(c.state.order);
        pts += ok2 ? 1 : 0; max += 1; parts.order[0] += ok2 ? 1 : 0; parts.order[1] += 1;
      } else if (it.type === 'calc') {
        var g = gradeCalc(c, true);
        var p = g.total ? 2 * g.ok / g.total : 0;
        pts += p; max += 2; parts.calc[0] += p; parts.calc[1] += 2;
      }
      c.mode = 'review';
      if (it.type === 'order') { c.state.checked = true; }
    });
    var score = max ? pts / max * 10 : 0;
    EXAM.status = 'done';
    EXAM.result = { pts: pts, max: max, score: score, parts: parts, usedMs: Math.min(Date.now(), EXAM.end) - EXAM.start };
    STORE.exams.push({ date: Date.now(), score: round(score, 2), pts: round(pts, 2), max: max, minutes: EXAM.minutes, chapters: EXAM.chapters, items: EXAM.cards.length });
    if (STORE.exams.length > 50) { STORE.exams = STORE.exams.slice(-50); }
    save();
    toast(auto ? 'Hết giờ! Bài thi đã được nộp tự động.' : 'Đã nộp bài');
    if (currentView === 'exam') { router(); }
  }

  function examResultHtml() {
    var r = EXAM.result;
    var used = Math.round(r.usedMs / 60000);
    var part = function (label, p) { return p[1] ? '<tr><td>' + label + '</td><td class="num">' + fmt(p[0], 2) + ' / ' + p[1] + '</td></tr>' : ''; };
    var html = '<div class="page-head"><div><h1>Kết quả thi thử</h1><p class="sub">Làm trong ' + used + '/' + EXAM.minutes + ' phút · ' + EXAM.cards.length + ' câu</p></div>' +
      '<div class="actions"><button class="btn" data-act="exam-new">Thi lại đề mới</button></div></div>';
    html += '<div class="grid grid-2"><div class="card" style="text-align:center"><div class="muted">Điểm (thang 10)</div><div class="score-big">' + fmt(r.score, 2) + '</div>' +
      '<div class="muted small">' + fmt(r.pts, 2) + ' / ' + r.max + ' điểm thô</div></div>' +
      '<div class="card"><h3>Chi tiết</h3><div class="tbl-wrap"><table class="tbl"><tbody>' +
      part('Trắc nghiệm', r.parts.mcq) + part('Sắp xếp trình tự', r.parts.order) + part('Tính toán', r.parts.calc) +
      '</tbody></table></div></div></div>';
    html += '<h2 style="margin-top:10px">Xem lại bài làm</h2>';
    html += EXAM.cards.map(function (k) { return cardHtml(CARDS[k]); }).join('');
    return html;
  }

  function examHistoryTable() {
    var rows = STORE.exams.slice().reverse().map(function (e) {
      return [esc(new Date(e.date).toLocaleString('vi-VN')), '<strong>' + fmt(e.score, 2) + '</strong>', esc(e.items || ''), esc(e.minutes) + ' phút',
        esc((e.chapters || []).join(', '))];
    });
    return tableHtml(['Thời gian', 'Điểm /10', 'Số câu', 'Thời lượng', 'Chương'], rows);
  }

  /* ---------------------------------------------------------------------
     16. Thống kê tiến độ
     --------------------------------------------------------------------- */
  function viewStats() {
    var o = overallProgress();
    var html = '<div class="page-head"><div><h1>Thống kê tiến độ</h1><p class="sub">Dữ liệu lưu trên trình duyệt này (localStorage).</p></div>' +
      '<div class="actions"><button class="btn btn-danger" data-act="reset-all">Xóa toàn bộ tiến độ</button></div></div>';
    html += '<div class="grid grid-4" style="margin-bottom:16px">' +
      statTile(Math.round(o.pct) + '%', 'Hoàn thành chung') +
      statTile(o.read + '/' + o.sections, 'Mục lý thuyết đã học') +
      statTile(o.known + '/' + o.cards, 'Flashcard đã thuộc') +
      statTile(STORE.exams.length, 'Lần thi thử') + '</div>';

    var mcqAcc = o.mcqDone ? Math.round(o.mcqOk / o.mcqDone * 100) + '%' : '—';
    html += '<div class="grid grid-3" style="margin-bottom:16px">' +
      statTile(o.mcqDone + '/' + o.mcq, 'Câu trắc nghiệm đã làm (đúng ' + mcqAcc + ')') +
      statTile(o.orderOk + '/' + o.order, 'Bài sắp xếp làm đúng') +
      statTile(o.calcOk + '/' + o.calc, 'Bài tính toán đã giải đúng') + '</div>';

    var rows = allChapterNumbers().map(function (n) {
      var p = chapterProgress(n);
      return [esc(chapterTitle(n)), p.read + '/' + p.sections, p.mcqOk + '/' + p.mcqDone + ' (' + p.mcq + ')', p.orderOk + '/' + p.order,
        p.calcOk + '/' + p.calc, p.known + '/' + p.cards, '<div style="min-width:90px">' + progressBar(p.pct) + '<span class="small muted">' + Math.round(p.pct) + '%</span></div>'];
    });
    html += '<div class="card"><h3>Theo chương</h3>' +
      (rows.length ? tableHtml(['Chương', 'Lý thuyết', 'Trắc nghiệm đúng/đã làm (tổng)', 'Sắp xếp', 'Tính toán', 'Flashcard', 'Tiến độ'], rows) : '<p class="muted">Chưa có dữ liệu.</p>') + '</div>';

    // Câu trắc nghiệm hay sai
    var wrong = EXERCISES.filter(function (e) { return e.type === 'mcq' && STORE.mcq[e.id] && !STORE.mcq[e.id].last; });
    if (wrong.length) {
      html += '<div class="card"><h3>Câu trắc nghiệm đang làm sai (' + wrong.length + ')</h3><ul>' + wrong.slice(0, 30).map(function (e) {
        return '<li><a href="#/practice?ch=' + e.chapter + '&type=mcq&q=' + encodeURIComponent(e.id) + '">' + esc(stripHtml(e.question)) + '</a></li>';
      }).join('') + '</ul></div>';
    }
    html += '<div class="card"><h3>Lịch sử thi thử</h3>' + (STORE.exams.length ? examHistoryTable() : '<p class="muted">Chưa thi lần nào.</p>') + '</div>';
    return html;
  }

  /* ---------------------------------------------------------------------
     17. Xử lý sự kiện (ủy quyền trên #app)
     --------------------------------------------------------------------- */
  function onClick(e) {
    var el = e.target.closest('[data-act]');
    if (!el || !$('#app').contains(el)) { return; }
    var act = el.getAttribute('data-act');
    var cardKey = el.getAttribute('data-card');
    var card = cardKey ? CARDS[cardKey] : null;

    if (act.indexOf('deck-') === 0 && act !== 'deck-unknown') {
      var deckWrap = el.closest('[data-deck]');
      if (deckWrap) { deckAction(act, deckWrap.getAttribute('data-deck')); }
      return;
    }

    switch (act) {
      case 'mode': {
        go('#/theory/' + encodeURIComponent(el.getAttribute('data-ch')) + '?mode=' + el.getAttribute('data-mode'));
        break;
      }
      case 'bookmark': {
        var key = el.getAttribute('data-key');
        toggleBookmark(key);
        if (currentView === 'bookmarks') { router(); }
        else {
          var on = !!STORE.bookmarks[key];
          el.classList.toggle('on', on);
          el.textContent = on ? '★' : '☆';
        }
        break;
      }
      case 'ptype': {
        var r = parseHash();
        go('#/practice?' + (r.query.ch ? 'ch=' + r.query.ch + '&' : '') + 'type=' + el.getAttribute('data-type'));
        break;
      }
      case 'mcq-pick': if (card) { mcqPick(card, Number(el.getAttribute('data-opt'))); } break;
      case 'mcq-reset': if (card) { card.state = initState(card.item); rerenderCard(card.key); } break;
      case 'mcq-reset-all': {
        Object.keys(CARDS).forEach(function (k) { if (k.indexOf('p:') === 0 && CARDS[k].item.type === 'mcq') { CARDS[k].state = initState(CARDS[k].item); } });
        router();
        break;
      }
      case 'ord-up': if (card) { var pu = Number(el.getAttribute('data-pos')); card.state.touched = true; orderMove(card, pu, pu - 1); } break;
      case 'ord-down': if (card) { var pd = Number(el.getAttribute('data-pos')); card.state.touched = true; orderMove(card, pd, pd + 1); } break;
      case 'ord-check': if (card) { orderCheck(card); } break;
      case 'ord-reset': if (card) { card.state = initState(card.item); rerenderCard(card.key); } break;
      case 'calc-hint':
      case 'calc-step':
      case 'calc-allsteps':
      case 'calc-grade':
      case 'calc-new':
      case 'calc-orig':
        if (card) { calcAction(card, act); }
        break;
      case 'essay-toggle': if (card) { card.state.shown = !card.state.shown; rerenderCard(card.key); } break;
      case 'exam-start': examStart(); break;
      case 'exam-submit': {
        var unanswered = EXAM ? EXAM.cards.filter(function (k) { return !isAnswered(CARDS[k]); }).length : 0;
        if (unanswered && !window.confirm('Còn ' + unanswered + ' câu chưa làm. Bạn chắc chắn nộp bài?')) { break; }
        examSubmit(false);
        break;
      }
      case 'exam-new': EXAM = null; router(); break;
      case 'exam-jump': {
        var target = document.getElementById('card-' + el.getAttribute('data-card'));
        if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        break;
      }
      case 'reset-all': {
        if (window.confirm('Xóa toàn bộ tiến độ học, đánh dấu và lịch sử thi thử trên trình duyệt này?')) {
          var theme = STORE.theme;
          STORE = JSON.parse(JSON.stringify(DEFAULT_STORE));
          STORE.theme = theme;
          save();
          toast('Đã xóa tiến độ');
          router();
        }
        break;
      }
    }
  }

  function onChange(e) {
    var el = e.target;
    var act = el.getAttribute('data-act');
    if (act === 'read') {
      var id = el.getAttribute('data-id');
      if (el.checked) { STORE.read[id] = Date.now(); } else { delete STORE.read[id]; }
      save();
      toast(el.checked ? 'Đã đánh dấu là đã học' : 'Bỏ đánh dấu đã học');
      return;
    }
    if (act === 'deck-unknown') {
      var wrap = el.closest('[data-deck]');
      if (wrap) { deckAction('deck-unknown', wrap.getAttribute('data-deck')); }
      return;
    }
    if (el.id === 'practiceCh') {
      var r = parseHash();
      go('#/practice?' + (el.value ? 'ch=' + el.value + '&' : '') + 'type=' + (r.query.type || 'mcq'));
    } else if (el.id === 'flashCh') {
      go('#/flashcards' + (el.value ? '?ch=' + el.value : ''));
    } else if (el.id === 'searchCh') {
      var rq = parseHash();
      go('#/search?q=' + encodeURIComponent(rq.query.q || '') + (el.value ? '&ch=' + el.value : ''));
    }
  }

  function onInput(e) {
    var el = e.target;
    if (el.getAttribute('data-act') === 'calc-input') {
      var card = CARDS[el.getAttribute('data-card')];
      if (card) {
        card.state.values[el.getAttribute('data-key')] = el.value;
        if (card.mode === 'exam') { updateExamBar(); }
      }
    }
  }

  function onKeyDown(e) {
    var el = e.target;
    if (e.key === 'Enter' && el.getAttribute && el.getAttribute('data-act') === 'calc-input') {
      var card = CARDS[el.getAttribute('data-card')];
      if (card && card.mode === 'practice') { e.preventDefault(); gradeCalc(card); }
    }
  }

  // Kéo thả cho bài sắp xếp
  var dragInfo = null;
  function onDragStart(e) {
    var li = e.target.closest && e.target.closest('.order-item[draggable="true"]');
    if (!li) { return; }
    dragInfo = { card: li.getAttribute('data-card'), pos: Number(li.getAttribute('data-pos')) };
    li.classList.add('dragging');
    try { e.dataTransfer.setData('text/plain', String(dragInfo.pos)); e.dataTransfer.effectAllowed = 'move'; } catch (err) { /* IE */ }
  }
  function onDragOver(e) {
    var li = e.target.closest && e.target.closest('.order-item[draggable="true"]');
    if (!li || !dragInfo || li.getAttribute('data-card') !== dragInfo.card) { return; }
    e.preventDefault();
    $all('.order-item.drag-over').forEach(function (x) { if (x !== li) { x.classList.remove('drag-over'); } });
    li.classList.add('drag-over');
  }
  function onDrop(e) {
    var li = e.target.closest && e.target.closest('.order-item[draggable="true"]');
    if (!li || !dragInfo || li.getAttribute('data-card') !== dragInfo.card) { return; }
    e.preventDefault();
    var card = CARDS[dragInfo.card];
    var to = Number(li.getAttribute('data-pos'));
    var from = dragInfo.pos;
    dragInfo = null;
    if (card) { card.state.touched = true; orderMove(card, from, to); }
  }
  function onDragEnd() {
    dragInfo = null;
    $all('.order-item.dragging, .order-item.drag-over').forEach(function (x) { x.classList.remove('dragging', 'drag-over'); });
  }

  /* ---------------------------------------------------------------------
     18. Khởi động
     --------------------------------------------------------------------- */
  function init() {
    initHeader();
    buildChapterNav();
    var app = $('#app');
    app.addEventListener('click', onClick);
    app.addEventListener('change', onChange);
    app.addEventListener('input', onInput);
    app.addEventListener('keydown', onKeyDown);
    app.addEventListener('dragstart', onDragStart);
    app.addEventListener('dragover', onDragOver);
    app.addEventListener('drop', onDrop);
    app.addEventListener('dragend', onDragEnd);
    window.addEventListener('hashchange', router);
    window.addEventListener('beforeunload', function (e) {
      if (EXAM && EXAM.status === 'running') { e.preventDefault(); e.returnValue = ''; }
    });
    router();
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); }
  else { init(); }
})();
