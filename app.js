// app.js - Logic ứng dụng
(function () {
  function $(id) { return document.getElementById(id); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var r = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[r]; a[r] = t; } return a; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
  function front(w) { return w.j || w.k; }

  // Romaji
  var kanaMap = {"あ":"a","い":"i","う":"u","え":"e","お":"o","か":"ka","き":"ki","く":"ku","け":"ke","こ":"ko","さ":"sa","し":"shi","す":"su","せ":"se","そ":"so","た":"ta","ち":"chi","つ":"tsu","て":"te","と":"to","な":"na","に":"ni","ぬ":"nu","ね":"ne","の":"no","は":"ha","ひ":"hi","ふ":"fu","へ":"he","ほ":"ho","ま":"ma","み":"mi","む":"mu","め":"me","も":"mo","や":"ya","ゆ":"yu","よ":"yo","ら":"ra","り":"ri","る":"ru","れ":"re","ろ":"ro","わ":"wa","を":"wo","ん":"n","が":"ga","ぎ":"gi","ぐ":"gu","げ":"ge","ご":"go","ざ":"za","じ":"ji","ず":"zu","ぜ":"ze","ぞ":"zo","だ":"da","ぢ":"ji","づ":"zu","で":"de","ど":"do","ば":"ba","び":"bi","ぶ":"bu","べ":"be","ぼ":"bo","ぱ":"pa","ぴ":"pi","ぷ":"pu","ぺ":"pe","ぽ":"po","ぁ":"a","ぃ":"i","ぅ":"u","ぇ":"e","ぉ":"o","ゃ":"ya","ゅ":"yu","ょ":"yo","っ":"tsu","ア":"a","イ":"i","ウ":"u","エ":"e","オ":"o","カ":"ka","キ":"ki","ク":"ku","ケ":"ke","コ":"ko","サ":"sa","シ":"shi","ス":"su","セ":"se","ソ":"so","タ":"ta","チ":"chi","ツ":"tsu","テ":"te","ト":"to","ナ":"na","ニ":"ni","ヌ":"nu","ネ":"ne","ノ":"no","ハ":"ha","ヒ":"hi","フ":"fu","ヘ":"he","ホ":"ho","マ":"ma","ミ":"mi","ム":"mu","メ":"me","モ":"mo","ヤ":"ya","ユ":"yu","ヨ":"yo","ラ":"ra","リ":"ri","ル":"ru","レ":"re","ロ":"ro","ワ":"wa","ヲ":"wo","ン":"n","ガ":"ga","ギ":"gi","グ":"gu","ゲ":"ge","ゴ":"go","ザ":"za","ジ":"ji","ズ":"zu","ゼ":"ze","ゾ":"zo","ダ":"da","ヂ":"ji","ヅ":"zu","デ":"de","ド":"do","バ":"ba","ビ":"bi","ブ":"bu","ベ":"be","ボ":"bo","パ":"pa","ピ":"pi","プ":"pu","ペ":"pe","ポ":"po","ァ":"a","ィ":"i","ゥ":"u","ェ":"e","ォ":"o","ャ":"ya","ュ":"yu","ョ":"yo","ッ":"tsu","ー":"-"};
  function toRomaji(str) {
    var combined = {"きゃ":"kya","きゅ":"kyu","きょ":"kyo","しゃ":"sha","しゅ":"shu","しょ":"sho","ちゃ":"cha","ちゅ":"chu","ちょ":"cho","にゃ":"nya","にゅ":"nyu","にょ":"nyo","ひゃ":"hya","ひゅ":"hyu","ひょ":"hyo","みゃ":"mya","みゅ":"myu","みょ":"myo","りゃ":"rya","りゅ":"ryu","りょ":"ryo","ぎゃ":"gya","ぎゅ":"gyu","ぎょ":"gyo","じゃ":"ja","じゅ":"ju","じょ":"jo","びゃ":"bya","びゅ":"byu","びょ":"byo","ぴゃ":"pya","ぴゅ":"pyu","ぴょ":"pyo","キャ":"kya","キュ":"kyu","キョ":"kyo","シャ":"sha","シュ":"shu","ショ":"sho","チャ":"cha","チュ":"chu","チョ":"cho","ニャ":"nya","ニュ":"nyu","ニョ":"nyo","ヒャ":"hya","ヒュ":"hyu","ヒョ":"hyo","ミャ":"mya","ミュ":"myu","ミョ":"myo","リャ":"rya","リュ":"ryu","リョ":"ryo","ギャ":"gya","ギュ":"gyu","ギョ":"gyo","ジャ":"ja","ジュ":"ju","ジョ":"jo","ビャ":"bya","ビュ":"byu","ビョ":"byo","ピャ":"pya","ピュ":"pyu","ピョ":"pyo"};
    var res = ""; var i = 0;
    while (i < str.length) {
      var char = str[i];
      var twoChar = str.substring(i, i + 2);
      if (combined[twoChar]) { res += combined[twoChar]; i += 2; continue; }
      if (char === "っ" || char === "ッ") { var nextChar = str[i + 1]; if (nextChar) { var nextRomaji = kanaMap[nextChar] || ""; if (nextRomaji && !["a","i","u","e","o"].includes(nextRomaji[0])) { res += nextRomaji[0]; } } i++; continue; }
      if (char === "ー") { if (res.length > 0) { var lastVowel = res[res.length - 1]; if (["a","i","u","e","o"].includes(lastVowel)) { res += lastVowel; } } i++; continue; }
      res += kanaMap[char] || char; i++;
    }
    return res;
  }

  // Khởi tạo dữ liệu
  var WORDS = [];
  CATS.forEach(function (c) { RAW[c[0]].forEach(function (line) { var p = line.split("|"); WORDS.push({ k: p[0], j: p[1] === "—" ? "" : p[1], v: p[2], c: c[0], id: p[0] + "|" + p[1], r: toRomaji(p[0]) }); }); });
  var SHUFFLED_WORDS = shuffle(WORDS.slice());

  // Trạng thái
  var savedName = localStorage.getItem('n5_username') || "";
  $("userName").value = savedName;

  var STORE = "n5.progress.v10";
  function load() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } }
  function save() {
    try { 
      localStorage.setItem(STORE, JSON.stringify({ known: state.known, cat: state.cat, dir: state.dir, num: state.num, mode: state.mode, stats: state.stats })); 
      if (window.syncToCloud) window.syncToCloud(state);
    } catch (e) {}
  }
  
  var saved = load();
  var today = new Date().toISOString().split('T')[0];
  var state = {
    cat: saved.cat || "all", deck: [], idx: 0,
    known: (saved.known && typeof saved.known === "object") ? saved.known : {},
    dir: saved.dir === "vj" ? "vj" : "jv",
    num: [10, 20, 30].indexOf(saved.num) >= 0 ? saved.num : 10,
    mode: saved.mode || "quiz",
    stats: saved.stats || { totalQuiz: 0, correctQuiz: 0, lastDate: "", streak: 0 }
  };
  
  if (state.stats.lastDate !== today) {
    var yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    if (state.stats.lastDate === yesterday) state.stats.streak++;
    else if (state.stats.lastDate !== today) state.stats.streak = 1;
    state.stats.lastDate = today;
    save();
  }

  $("userName").addEventListener("change", function() {
    var name = this.value.trim();
    localStorage.setItem('n5_username', name);
    if (name && window.syncToCloud) window.syncToCloud(state);
    else document.getElementById('statShared').textContent = "Chưa có tên";
  });

  // Sidebar
  var sidebar = $("sidebar");
  var navPractice = $("navPractice");
  var navGrammar = $("navGrammar");
  var navLeaderboard = $("navLeaderboard");
  var navAlphabet = $("navAlphabet");
  
  CATS.forEach(function (c) {
    var btn = document.createElement("button");
    btn.className = "nav-item";
    btn.textContent = c[1];
    btn.onclick = function () {
      document.querySelectorAll(".nav-item").forEach(function(el) { el.classList.remove("active"); });
      btn.classList.add("active");
      showList(c[0]);
    };
    sidebar.appendChild(btn);
  });

  var catSel = $("cat");
  catSel.innerHTML = '<option value="all">Tất cả (' + WORDS.length + ' từ)</option>' + CATS.map(function (c) { return '<option value="' + c[0] + '">' + esc(c[1]) + " (" + poolFor(c[0]).length + ")</option>"; }).join("");
  catSel.value = state.cat;

  function poolFor(cat) { return cat === "all" ? WORDS : WORDS.filter(function (w) { return w.c === cat; }); }

  // View Switchers
  function showPractice() {
    $("practiceSection").hidden = false; $("grammarSection").hidden = true; $("alphabetSection").hidden = true; $("listSection").hidden = true; $("leaderboardSection").hidden = true;
    $("pageTitle").textContent = "Luyện tập"; $("pageSub").textContent = "Flashcard, Quiz và Đánh máy cho hơn 400 từ N5.";
    navPractice.classList.add("active"); navGrammar.classList.remove("active"); navLeaderboard.classList.remove("active"); navAlphabet.classList.remove("active");
    document.querySelectorAll(".sidebar .nav-item:not(.highlight)").forEach(function(el) { el.classList.remove("active"); });
    buildDeck(false);
  }

  function showGrammar() {
    $("practiceSection").hidden = true; $("grammarSection").hidden = false; $("alphabetSection").hidden = true; $("listSection").hidden = true; $("leaderboardSection").hidden = true;
    $("pageTitle").textContent = "Ngữ pháp N5"; $("pageSub").textContent = "Các mẫu câu cơ bản và ví dụ minh họa.";
    navGrammar.classList.add("active"); navPractice.classList.remove("active"); navLeaderboard.classList.remove("active"); navAlphabet.classList.remove("active");
    document.querySelectorAll(".sidebar .nav-item:not(.highlight)").forEach(function(el) { el.classList.remove("active"); });
    renderGrammar();
  }

  function showAlphabet() {
    $("practiceSection").hidden = true; $("grammarSection").hidden = true; $("alphabetSection").hidden = false; $("listSection").hidden = true; $("leaderboardSection").hidden = true;
    $("pageTitle").textContent = "Bảng chữ cái"; $("pageSub").textContent = "Học Hiragana & Katakana, kết hợp tập viết tay.";
    navAlphabet.classList.add("active"); navPractice.classList.remove("active"); navGrammar.classList.remove("active"); navLeaderboard.classList.remove("active");
    document.querySelectorAll(".sidebar .nav-item:not(.highlight)").forEach(function(el) { el.classList.remove("active"); });
    renderAlphabet();
  }

  function showLeaderboard() {
    $("practiceSection").hidden = true; $("grammarSection").hidden = true; $("alphabetSection").hidden = true; $("listSection").hidden = true; $("leaderboardSection").hidden = false;
    $("pageTitle").textContent = "Bảng xếp hạng"; $("pageSub").textContent = "Xem tiến độ của bạn bè.";
    navLeaderboard.classList.add("active"); navPractice.classList.remove("active"); navGrammar.classList.remove("active"); navAlphabet.classList.remove("active");
    document.querySelectorAll(".sidebar .nav-item:not(.highlight)").forEach(function(el) { el.classList.remove("active"); });
    if (window.loadLeaderboard) window.loadLeaderboard();
  }

  function showList(catId) {
    $("practiceSection").hidden = true; $("grammarSection").hidden = true; $("alphabetSection").hidden = true; $("listSection").hidden = false; $("leaderboardSection").hidden = true;
    navPractice.classList.remove("active"); navGrammar.classList.remove("active"); navLeaderboard.classList.remove("active"); navAlphabet.classList.remove("active");
    var catName = CATS.find(function(x) { return x[0] === catId; })[1];
    $("pageTitle").textContent = "Từ điển: " + catName; $("pageSub").textContent = "Danh sách từ vựng của chủ đề này.";
    $("listTitle").textContent = "Danh sách: " + catName;
    var pool = poolFor(catId);
    var tbody = $("vocabTable").querySelector("tbody");
    var svgSpeaker = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    tbody.innerHTML = pool.map(function(w) {
      return '<tr><td class="td-jp">' + esc(w.k) + '<span class="td-romaji">' + esc(w.r) + '</span></td><td class="jp">' + (w.j ? esc(w.j) : '—') + '</td><td>' + esc(w.v) + '</td><td><button class="speaker-cell" onclick="window.playAudio(event, \'' + esc(w.k) + '\')">' + svgSpeaker + '</button></td></tr>';
    }).join("");
    $("studyCatBtn").onclick = function() { catSel.value = catId; state.cat = catId; save(); showPractice(); };
  }

  function renderGrammar() {
    var container = $("grammarContent");
    var svgSpeaker = '<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:currentColor;"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    var html = GRAMMAR.map(function(g) {
      var exHtml = g.examples.map(function(ex) {
        return '<div class="ex"><button class="ex-audio" onclick="window.playAudio(event, \'' + esc(ex.jp) + '\')">' + svgSpeaker + '</button><div class="ex-text"><span class="ex-jp">' + esc(ex.jp) + '</span><span class="hint" style="font-size:0.8rem; margin-bottom:2px;">' + esc(ex.r) + '</span><span class="ex-vi">' + esc(ex.vi) + '</span></div></div>';
      }).join("");
      return '<div class="grammar-card"><h3>' + esc(g.title) + '</h3><div class="formula">' + esc(g.formula) + '</div><div class="meaning">' + esc(g.meaning) + '</div><div class="usage">' + esc(g.usage) + '</div><div class="examples">' + exHtml + '</div></div>';
    }).join("");
    container.innerHTML = html;
  }

  navPractice.onclick = showPractice;
  navGrammar.onclick = showGrammar;
  navLeaderboard.onclick = showLeaderboard;
  navAlphabet.onclick = showAlphabet;

  function updateDashboard() {
    $("statTotal").textContent = Object.keys(state.known).length;
    var acc = state.stats.totalQuiz ? Math.round(state.stats.correctQuiz / state.stats.totalQuiz * 100) : 0;
    $("statAccuracy").textContent = acc + "%";
    $("statStreak").textContent = state.stats.streak;
    $("statChart").style.width = Math.min(state.stats.streak / 7 * 100, 100) + "%";
  }
  updateDashboard();

  function setTab(which) { var card = which === "card"; $("tabCard").setAttribute("aria-selected", card); $("tabQuiz").setAttribute("aria-selected", !card); $("cardView").hidden = !card; $("quizView").hidden = card; if (!card) refreshSetup(); }
  $("tabCard").onclick = function () { setTab("card"); };
  $("tabQuiz").onclick = function () { setTab("quiz"); };
  catSel.onchange = function () { state.cat = catSel.value; save(); buildDeck(false); if (!$("quizView").hidden) refreshSetup(); };

  function buildDeck(doShuffle) { var p = poolFor(state.cat); state.deck = doShuffle ? shuffle(p) : p.slice(); state.idx = 0; renderCard(); }
  var touchStartX = 0;
  $("cardScene").addEventListener("touchstart", function(e) { touchStartX = e.changedTouches[0].screenX; }, {passive: true});
  $("cardScene").addEventListener("touchend", function(e) { var touchEndX = e.changedTouches[0].screenX; var diff = touchEndX - touchStartX; if (Math.abs(diff) > 50) { if (diff > 0) $("prev").click(); else $("next").click(); } }, {passive: true});

  function renderCard() {
    var w = state.deck[state.idx]; if (!w) return;
    var card = $("card"); card.classList.remove("flipped");
    var known = !!state.known[w.id];
    var kanjiLine = w.j ? '<div class="hint jp">Chữ Hán: ' + esc(w.j) + "</div>" : '<div class="hint">Không có kanji</div>';
    var speakerSvg = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    card.innerHTML = '<span class="face front"><button class="speaker-btn" onclick="window.playAudio(event, \'' + esc(w.k) + '\')">' + speakerSvg + '</button><span class="tag">' + (w.j ? "Kanji" : "Kana") + "</span>" + (known ? '<span class="known-badge">Đã thuộc</span>' : "") + '<span class="big">' + esc(front(w)) + '</span><span class="hint">Chạm để xem cách đọc và nghĩa</span></span><span class="face back"><button class="speaker-btn" onclick="window.playAudio(event, \'' + esc(w.k) + '\')">' + speakerSvg + '</button><span class="tag">Đáp án</span>' + (known ? '<span class="known-badge">Đã thuộc</span>' : "") + '<span class="mid">' + esc(w.k) + '</span><span class="romaji-text">' + esc(w.r) + '</span><span class="vi">' + esc(w.v) + "</span>" + kanjiLine + "</span>";
    $("cardPos").textContent = "Thẻ " + (state.idx + 1) + " / " + state.deck.length;
    var n = state.deck.filter(function (x) { return state.known[x.id]; }).length;
    $("cardKnown").textContent = "Đã thuộc " + n + " / " + state.deck.length;
    $("cardBar").style.width = ((state.idx + 1) / state.deck.length * 100) + "%";
    $("known").textContent = known ? "Bỏ đánh dấu" : "Đã thuộc"; $("known").className = "btn" + (known ? "" : " good");
    $("prev").disabled = state.idx === 0; $("next").disabled = state.idx === state.deck.length - 1;
  }
  $("card").onclick = function (e) { if (e.target.closest('.speaker-btn')) return; $("card").classList.toggle("flipped"); };
  $("prev").onclick = function () { if (state.idx > 0) { state.idx--; renderCard(); } };
  $("next").onclick = function () { if (state.idx < state.deck.length - 1) { state.idx++; renderCard(); } };
  $("known").onclick = function () { var w = state.deck[state.idx]; if (state.known[w.id]) delete state.known[w.id]; else state.known[w.id] = true; save(); updateDashboard(); var flipped = $("card").classList.contains("flipped"); renderCard(); if (flipped) $("card").classList.add("flipped"); };
  $("shuffle").onclick = function () { buildDeck(true); };
  $("resetKnown").onclick = function () { state.known = {}; save(); updateDashboard(); renderCard(); };

  document.addEventListener("keydown", function (e) {
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") return;
    if (!$("practiceSection").hidden) {
      if (!$("cardView").hidden) {
        if (e.key === "ArrowRight") { $("next").click(); }
        else if (e.key === "ArrowLeft") { $("prev").click(); }
        else if (e.key === " ") { e.preventDefault(); $("card").click(); }
      }
      if (!$("quizView").hidden && !$("quizPlay").hidden) {
        if (state.mode === "quiz" || state.mode === "listen") { var opts = $("qOptions").querySelectorAll(".opt"); if (["1", "2", "3", "4"].includes(e.key) && opts.length === 4) { var idx = parseInt(e.key) - 1; if (!opts[idx].disabled) opts[idx].click(); } }
        if (e.key === "Enter" && !$("qNext").hidden) { $("qNext").click(); }
      }
    }
  });

  var Q = { list: [], i: 0, score: 0, wrong: [], answered: false };
  function bindSeg(id, attr, cb) { var seg = $(id); seg.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; Array.prototype.forEach.call(seg.children, function (x) { x.setAttribute("aria-pressed", x === b); }); cb(b.getAttribute(attr)); }); }
  bindSeg("dirSeg", "data-dir", function (v) { state.dir = v; save(); });
  bindSeg("numSeg", "data-n", function (v) { state.num = parseInt(v, 10); save(); refreshSetup(); });
  bindSeg("modeSeg", "data-mode", function (v) { state.mode = v; save(); $("dirField").style.display = (v === "listen") ? "none" : "flex"; refreshSetup(); });

  function refreshSetup() { var size = poolFor(state.cat).length; var n = Math.min(state.num, size); var txt = "Chủ đề đang chọn có " + size + " từ. Bài " + (state.mode === "quiz" ? "trắc nghiệm " : state.mode === "type" ? "đánh máy " : "nghe hiểu ") + "sẽ gồm " + n + " câu."; $("setupNote").textContent = txt; $("dirField").style.display = (state.mode === "listen") ? "none" : "flex"; }
  function showSetup() { $("quizSetup").hidden = false; $("quizPlay").hidden = true; $("quizDone").hidden = true; refreshSetup(); }

  function makeQuestions() {
    var pool = poolFor(state.cat); var picked = shuffle(pool).slice(0, Math.min(state.num, pool.length));
    return picked.map(function (w) {
      var chosen = [], seenV = {}, seenK = {}; seenV[w.v] = true; seenK[w.k] = true;
      for (var i = 0; i < SHUFFLED_WORDS.length && chosen.length < 3; i++) { var x = SHUFFLED_WORDS[i]; if (x.id === w.id || seenV[x.v] || seenK[x.k]) continue; if (x.c === w.c || chosen.length < 2) { seenV[x.v] = true; seenK[x.k] = true; chosen.push(x); } }
      for (var j = 0; j < SHUFFLED_WORDS.length && chosen.length < 3; j++) { var y = SHUFFLED_WORDS[j]; if (y.id === w.id || seenV[y.v] || seenK[y.k]) continue; seenV[y.v] = true; seenK[y.k] = true; chosen.push(y); }
      return { w: w, options: shuffle(chosen.concat([w])) };
    });
  }

  function startQuiz() { Q.list = makeQuestions(); Q.i = 0; Q.score = 0; Q.wrong = []; $("quizSetup").hidden = true; $("quizDone").hidden = true; $("quizPlay").hidden = false; renderQ(); }
  function renderQ() {
    var q = Q.list[Q.i], w = q.w; Q.answered = false;
    $("qPos").textContent = "Câu " + (Q.i + 1) + " / " + Q.list.length; $("qScore").textContent = "Đúng " + Q.score; $("qBar").style.width = (Q.i / Q.list.length * 100) + "%";
    if (state.mode === "quiz") { if (state.dir === "jv") { $("qPrompt").innerHTML = '<span class="hint">Từ này có nghĩa là gì?</span><span class="big">' + esc(front(w)) + "</span>"; } else { $("qPrompt").innerHTML = '<span class="hint">Chọn từ tiếng Nhật đúng</span><span class="vi" style="font-size:clamp(1.5rem,7vw,2.1rem)">' + esc(w.v) + "</span>"; } }
    else if (state.mode === "listen") { $("qPrompt").innerHTML = '<span class="hint">Nghe và chọn chữ đúng</span><button class="btn primary" id="qPlayAudio" style="margin-top:10px;">Nghe lại</button>'; setTimeout(function() { window.playAudio(null, w.k); }, 300); $("qPlayAudio").onclick = function() { window.playAudio(null, w.k); }; }
    else { $("qPrompt").innerHTML = '<span class="hint">Nhìn nghĩa và gõ chữ Nhật</span><span class="vi" style="font-size:clamp(1.5rem,7vw,2.1rem)">' + esc(w.v) + "</span>"; }
    var content = $("qContent"); content.innerHTML = "";
    if (state.mode === "quiz" || state.mode === "listen") {
      content.innerHTML = '<div class="options" id="qOptions"></div>';
      var optHtml = q.options.map(function (o, idx) { var label = (state.dir === "jv" || state.mode === "listen") ? o.v : o.k; var cls = (state.dir === "jv" || state.mode === "listen") ? "opt" : "opt jp-opt"; return '<button type="button" class="' + cls + '" data-i="' + idx + '">' + esc(label) + '<span class="kbd-shortcut">' + (idx + 1) + '</span></button>'; }).join("");
      $("qOptions").innerHTML = optHtml;
      $("qOptions").onclick = function (e) { var b = e.target.closest(".opt"); if (!b || Q.answered) return; Q.answered = true; var chosen = q.options[parseInt(b.getAttribute("data-i"), 10)]; var ok = chosen.id === w.id; if (ok) Q.score++; else Q.wrong.push(w); Array.prototype.forEach.call($("qOptions").children, function (btn, idx) { btn.disabled = true; if (q.options[idx].id === w.id) btn.classList.add("correct"); else if (btn === b) btn.classList.add("wrong"); }); showExplain(ok, w); };
    } else {
      content.innerHTML = '<div class="typing-area"><input type="text" id="qInput" class="typing-input" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Nhập bằng Hiragana/Katakana..."></div>';
      var inp = $("qInput"); inp.focus(); inp.onkeydown = function (e) { if (e.key === "Enter" && !Q.answered) { e.preventDefault(); checkTyping(w); } };
    }
    $("qExplain").hidden = true; $("qNext").hidden = true; $("qSpeak").hidden = true; $("qNext").textContent = Q.i === Q.list.length - 1 ? "Xem kết quả" : "Câu tiếp";
  }

  function checkTyping(w) { var inp = $("qInput"); var val = inp.value.trim(); if (!val) return; Q.answered = true; var ok = (val === w.k); if (ok) Q.score++; else Q.wrong.push(w); if (ok) inp.classList.add("correct"); else inp.classList.add("wrong"); inp.disabled = true; showExplain(ok, w); }
  function showExplain(ok, w) { var ex = $("qExplain"); ex.innerHTML = (ok ? "Chính xác! " : "Chưa đúng. ") + "<b>" + esc(w.j ? w.j + " · " + w.k : w.k) + "</b> nghĩa là " + esc(w.v) + "."; ex.hidden = false; state.stats.totalQuiz++; if (ok) state.stats.correctQuiz++; save(); updateDashboard(); $("qScore").textContent = "Đúng " + Q.score; $("qNext").hidden = false; $("qSpeak").hidden = false; $("qNext").focus(); }
  $("qNext").onclick = function () { if (Q.i < Q.list.length - 1) { Q.i++; renderQ(); } else { finish(); } };

  function finish() {
    $("quizPlay").hidden = true; $("quizDone").hidden = false;
    var total = Q.list.length, pct = Math.round(Q.score / total * 100);
    $("finalScore").textContent = Q.score + " / " + total;
    $("finalNote").textContent = pct >= 90 ? "Rất tốt!" : pct >= 60 ? "Khá ổn." : "Nên xem lại bằng flashcard.";
    var list = $("wrongList"); list.innerHTML = Q.wrong.map(function (w) { return '<li><span class="jp"><b>' + esc(w.j ? w.j + " · " + w.k : w.k) + "</b></span> " + esc(w.v) + "</li>"; }).join("");
    $("wrongWrap").hidden = Q.wrong.length === 0;
  }
  $("startQuiz").onclick = startQuiz; $("again").onclick = startQuiz; $("backSetup").onclick = showSetup;

  window.playAudio = function(event, text, rate) { if (event) event.stopPropagation(); if (!("speechSynthesis" in window)) return; window.speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(text); u.lang = "ja-JP"; u.rate = typeof rate === "number" ? rate : 0.7; var vs = window.speechSynthesis.getVoices(); var ja = vs.filter(function (v) { return /^ja/i.test(v.lang); })[0]; if (ja) u.voice = ja; window.speechSynthesis.speak(u); };
  $("qSpeak").onclick = function () { window.playAudio(null, Q.list[Q.i].w.k); };

  // --- TÍNH NĂNG BẢNG CHỮ CÁI & VẼ ---
  var currentKanaType = "hiragana";
  function renderAlphabet() {
    var list = currentKanaType === "hiragana" ? ALPHABET.hiragana : ALPHABET.katakana;
    var title = currentKanaType === "hiragana" ? "Hiragana (Bảng chữ mềm)" : "Katakana (Bảng chữ cứng)";
    $("alphabetTitle").textContent = title;
    var grid = $("alphabetGrid");
    grid.innerHTML = list.map(function(k) {
      return '<div class="kana-card" onclick="selectKana(\'' + k.char + '\', \'' + k.romaji + '\', \'' + k.hanviet + '\')"><div class="kana-char jp">' + k.char + '</div><div class="kana-romaji">' + k.romaji + '</div><div class="kana-hanviet">' + k.hanviet + '</div></div>';
    }).join("");
  }
  window.selectKana = function(char, romaji, hanviet) {
    $("drawChar").textContent = char;
    $("drawRomaji").textContent = romaji;
    $("drawHanviet").textContent = "Âm Hán Việt: " + hanviet;
    window.playAudio(null, char, 0.5);
    clearCanvas();
  };
  $("btnHiragana").onclick = function() { currentKanaType = "hiragana"; this.classList.add("active"); $("btnKatakana").classList.remove("active"); renderAlphabet(); };
  $("btnKatakana").onclick = function() { currentKanaType = "katakana"; this.classList.add("active"); $("btnHiragana").classList.remove("active"); renderAlphabet(); };

  var canvas, ctx, drawing = false, lastX = 0, lastY = 0;
  function initCanvas() {
    canvas = $("drawCanvas"); ctx = canvas.getContext("2d");
    canvas.width = 300; canvas.height = 300;
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#2b4a8c"; ctx.lineWidth = 8;
    canvas.addEventListener("mousedown", startDraw); canvas.addEventListener("mousemove", draw); canvas.addEventListener("mouseup", stopDraw); canvas.addEventListener("mouseout", stopDraw);
    canvas.addEventListener("touchstart", startDrawTouch, {passive: false}); canvas.addEventListener("touchmove", drawTouch, {passive: false}); canvas.addEventListener("touchend", stopDraw);
  }
  function getMousePos(e) { var rect = canvas.getBoundingClientRect(); return { x: (e.clientX - rect.left) * (canvas.width / rect.width), y: (e.clientY - rect.top) * (canvas.height / rect.height) }; }
  function startDraw(e) { drawing = true; var pos = getMousePos(e); lastX = pos.x; lastY = pos.y; ctx.beginPath(); ctx.moveTo(lastX, lastY); }
  function draw(e) { if (!drawing) return; var pos = getMousePos(e); ctx.lineTo(pos.x, pos.y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(pos.x, pos.y); }
  function stopDraw() { drawing = false; }
  function getTouchPos(e) { var rect = canvas.getBoundingClientRect(); var touch = e.touches[0]; return { x: (touch.clientX - rect.left) * (canvas.width / rect.width), y: (touch.clientY - rect.top) * (canvas.height / rect.height) }; }
  function startDrawTouch(e) { e.preventDefault(); drawing = true; var pos = getTouchPos(e); lastX = pos.x; lastY = pos.y; ctx.beginPath(); ctx.moveTo(lastX, lastY); }
  function drawTouch(e) { e.preventDefault(); if (!drawing) return; var pos = getTouchPos(e); ctx.lineTo(pos.x, pos.y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(pos.x, pos.y); }
  function clearCanvas() { if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height); }
  $("clearCanvasBtn").onclick = clearCanvas;
  $("showModelBtn").onclick = function() { var char = $("drawChar").textContent; if (char === "—") return; ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.font = "bold 200px 'Noto Sans JP', sans-serif"; ctx.fillStyle = "rgba(43, 74, 140, 0.3)"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(char, canvas.width / 2, canvas.height / 2); };
  initCanvas();

  showPractice();
  refreshSetup();
  if (savedName && window.syncToCloud) window.syncToCloud(state);
})();