// app.js - Logic ứng dụng
(function () {
  function $(id) { return document.getElementById(id); }
  var themeToggle = $("themeToggle");
  var savedTheme = localStorage.getItem("n5_theme");
  var initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";

  function renderTheme() {
    var theme = document.documentElement.getAttribute("data-theme") || initialTheme;
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
      themeToggle.setAttribute("aria-label", theme === "dark" ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối");
      themeToggle.setAttribute("title", theme === "dark" ? "Chế độ sáng" : "Chế độ tối");
    }
    if (window.lucide) window.lucide.createIcons();
  }

  document.documentElement.setAttribute("data-theme", initialTheme);
  renderTheme();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", nextTheme);
      localStorage.setItem("n5_theme", nextTheme);
      renderTheme();
    });
  }

  if (window.lucide) window.lucide.createIcons();
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var r = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[r]; a[r] = t; } return a; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
  function front(w) { return w.j || w.k; }
  var selectedJapaneseVoice = null;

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
  var POS_CATS = [
    ["noun", "Danh từ"], ["verb", "Động từ"], ["adj_i", "Tính từ い"], ["adj_na", "Tính từ な"],
    ["adverb", "Phó từ"], ["conjunction", "Liên từ"], ["question", "Từ chỉ định & nghi vấn"],
    ["other", "Từ khác & giao tiếp"]
  ];
  var NA_ADJECTIVES = ["しずか","にぎやか","げんき","ゆうめい","べんり","ふべん","すき","きらい","じょうず","へた","しんせつ","きれい","ひま","たいへん","へん","ていねい","りっぱ","あんぜん","たいせつ","じょうぶ","いや","いろいろ","すてき","けっこう","だいじょうぶ","だいすき","まっすぐ"];
  var ADVERBS = ["とても","ちょっと","すこし","たくさん","ぜんぜん","よく","もう","まだ","いちばん","もっと","すぐ","ゆっくり","はじめて","たぶん","いつも","ときどき","あまり","かなり","だんだん","もちろん","まず","つぎに","さいごに","あとで","もうすぐ","ちょうど","いっしょうけんめい","だいたい","いっしょに"];
  var CONJUNCTIONS = ["そして","でも","だから","しかし","それから","それに","それでは","では"];
  var QUESTION_WORDS = ["これ","それ","あれ","ここ","そこ","あそこ","だれ","なに","どう","どこ","どれ","どちら","どの","どんな","どうして","なぜ","いつ","いくつ","いくら","だれか","なにか","どこか","いつか","どこでも","だれでも","なにも","だれも","どれも"];
  function getPartOfSpeech(category, reading) {
    if (NA_ADJECTIVES.indexOf(reading) !== -1) return "adj_na";
    if (ADVERBS.indexOf(reading) !== -1) return "adverb";
    if (CONJUNCTIONS.indexOf(reading) !== -1) return "conjunction";
    if (QUESTION_WORDS.indexOf(reading) !== -1) return "question";
    if (category === "verbs") return "verb";
    if (category === "adj") return "adj_i";
    if (["num","time","people","things","places"].indexOf(category) !== -1) return "noun";
    return "other";
  }
  var N5_WORDS = [];
  CATS.forEach(function (c) { RAW[c[0]].forEach(function (line) { var p = line.split("|"); N5_WORDS.push({ k: p[0], j: p[1] === "—" ? "" : p[1], v: p[2], c: c[0], pos: getPartOfSpeech(c[0], p[0]), id: p[0] + "|" + p[1], r: toRomaji(p[0]), level: "N5" }); }); });
  var N4_WORDS = [];
  var n4WordIndex = Object.create(null);
  N4_GRAMMAR.forEach(function (lesson) {
    lesson.vocab.forEach(function (entry) {
      var sourceId = entry[0] + "|" + entry[1];
      if (n4WordIndex[sourceId]) return;
      var word = {
        k: entry[0], j: entry[1] === "—" ? "" : entry[1], v: entry[2], c: entry[3],
        pos: entry[4], id: "N4|" + sourceId, sourceId: sourceId, r: toRomaji(entry[0]), level: "N4"
      };
      n4WordIndex[sourceId] = word;
      N4_WORDS.push(word);
    });
  });
  var ALL_WORDS = N5_WORDS.concat(N4_WORDS);
  var ALL_GRAMMAR = GRAMMAR.concat(N4_GRAMMAR);
  var practiceLevel = localStorage.getItem("n5_practice_level") === "N4" ? "N4" : "N5";
  var WORDS = practiceLevel === "N4" ? N4_WORDS : N5_WORDS;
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
  // Ngày theo GIỜ MÁY (không dùng toISOString vì nó trả về giờ UTC)
  function localDay(back) {
    var d = new Date(); d.setDate(d.getDate() - (back || 0));
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  var today = localDay(0);
  var state = {
    cat: saved.cat || "all", deck: [], idx: 0,
    known: (saved.known && typeof saved.known === "object") ? saved.known : {},
    dir: saved.dir === "vj" ? "vj" : "jv",
    num: [10, 20, 30].indexOf(saved.num) >= 0 ? saved.num : 10,
    mode: saved.mode || "quiz",
    stats: saved.stats || { totalQuiz: 0, correctQuiz: 0, lastDate: "", streak: 0 }
  };
  
  state.stats.bestStreak = Math.max(Number(state.stats.bestStreak) || 0, Number(state.stats.streak) || 0);
  if (state.stats.lastDate !== today) {
    var yesterday = localDay(1);
    if (state.stats.lastDate === yesterday) state.stats.streak++;
    else state.stats.streak = 1;
    state.stats.lastDate = today;
  }
  if (!state.stats.days || typeof state.stats.days !== "object") state.stats.days = {};
  state.stats.bestStreak = Math.max(Number(state.stats.bestStreak) || 0, Number(state.stats.streak) || 0);
  (function pruneDays() {
    var keep = {}; for (var i = 0; i < 130; i++) { var k = localDay(i); if (state.stats.days[k]) keep[k] = state.stats.days[k]; }
    state.stats.days = keep;
  })();
  function logActivity(n) {
    var t = localDay(0); state.stats.days[t] = (state.stats.days[t] || 0) + (n || 1);
    state.stats.bestStreak = Math.max(state.stats.bestStreak || 0, state.stats.streak || 0);
  }
  save();

  function setSyncStatus(text) { var el = $("statShared"); if (el) el.textContent = text; var p = $("pfCloudStatus"); if (p) p.textContent = text; }
  window.setSyncStatus = setSyncStatus;
  function cleanName(v) { return String(v || "").replace(/[\u0000-\u001f<>&"'`\\\/]/g, "").replace(/\s+/g, " ").trim().slice(0, 15); }
  function applyName(raw) {
    var name = cleanName(raw);
    $("userName").value = name; if ($("pfName")) $("pfName").value = name;
    localStorage.setItem('n5_username', name);
    if (!name) setSyncStatus("Chưa có tên");
    else if (window.syncToCloud) window.syncToCloud(state, true);
    else setSyncStatus(navigator.onLine ? "Đang kết nối…" : "Offline");
    if ($("pfNameShow")) $("pfNameShow").textContent = name || "Chưa đặt tên";
    if ($("sidebarName")) $("sidebarName").textContent = name || "Bạn mới";
    if ($("homeSection") && !$("homeSection").hidden) {
      $("pageTitle").textContent = "Chào " + (name || "bạn") + ", học tiếp nhé.";
    }
  }
  $("userName").addEventListener("change", function() { applyName(this.value); });
  window.addEventListener("cloud-ready", function() { if (cleanName(localStorage.getItem('n5_username'))) window.syncToCloud(state, true); else setSyncStatus("Chưa có tên"); });
  window.addEventListener("online", function() { if (window.syncToCloud && cleanName(localStorage.getItem('n5_username'))) window.syncToCloud(state, true); });
  window.addEventListener("offline", function() { setSyncStatus("Offline"); });

  // Sidebar
  var sidebar = $("sidebar");
  var navHome = $("navHome");
  var navPractice = $("navPractice");
  var navGrammar = $("navGrammar");
  var navLeaderboard = $("navLeaderboard");
  var navAlphabet = $("navAlphabet");
  var navDictionary = $("navDictionary");
  
  var catSel = $("cat");
  var practiceLevelSelect = $("practiceLevel");
  practiceLevelSelect.value = practiceLevel;
  function renderPracticeCategories() {
    var availableCategories = CATS.filter(function (category) { return poolFor(category[0]).length > 0; });
    catSel.innerHTML = '<option value="all">Tất cả (' + WORDS.length + ' từ)</option>' + availableCategories.map(function (c) { return '<option value="' + esc(c[0]) + '">' + esc(c[1]) + " (" + poolFor(c[0]).length + ")</option>"; }).join("");
    if (!availableCategories.some(function (category) { return category[0] === state.cat; })) state.cat = "all";
    catSel.value = state.cat;
  }
  renderPracticeCategories();
  catSel.value = state.cat;

  function poolFor(cat, words) {
    var source = words || WORDS;
    return cat === "all" ? source : source.filter(function (w) { return w.c === cat; });
  }
  function setActiveNav(activeItem) {
    document.querySelectorAll(".sidebar .nav-item").forEach(function (item) { item.classList.remove("active"); });
    if (activeItem) activeItem.classList.add("active");
    var hideDash = [navHome, navGrammar, navDictionary, navLeaderboard, $("navProfile")].indexOf(activeItem) >= 0;
    $("dashboard").hidden = hideDash;
    window.scrollTo(0, 0);
  }

  var currentKanaType = "hiragana";
  var selectedRows = [0];   // chỉ số các hàng đang chọn để ôn
  var extraOpen = false;
  var alphabetQuizState = null;
  var weakKanaStorageKey = "n5_weak_kana_v1";
  var weakKana = {};
  try {
    var savedWeakKana = JSON.parse(localStorage.getItem(weakKanaStorageKey) || "{}");
    if (savedWeakKana && typeof savedWeakKana === "object" && !Array.isArray(savedWeakKana)) weakKana = savedWeakKana;
  } catch (error) {
    console.error("Could not load kana review list.", error);
  }

  function renderHome() {
    var name = cleanName(localStorage.getItem("n5_username"));
    $("pageTitle").textContent = "Chào " + (name || "bạn") + ", học tiếp nhé.";
    $("pageSub").textContent = "Mỗi ngày một chút, đều đặn là được.";

    var now = new Date();
    var weekdays = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
    $("homeDateMonth").textContent = "Tháng " + (now.getMonth() + 1);
    $("homeDateDay").textContent = now.getDate() + " " + weekdays[now.getDay()];

    var st = state.stats;
    $("homeStreakVal").textContent = (st.streak || 1) + " ngày";

    var jsDay = now.getDay();
    var mondayOffset = jsDay === 0 ? 6 : jsDay - 1;
    var shortDays = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
    var weekDoneCount = 0;
    var weekHtml = "";
    for (var i = 0; i < 7; i++) {
      var d = new Date(now);
      d.setDate(now.getDate() - mondayOffset + i);
      var key = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      var isDone = (st.days && st.days[key] > 0) || (i === mondayOffset && (st.streak || 0) > 0);
      if (isDone) weekDoneCount++;
      var isToday = i === mondayOffset;
      weekHtml += '<div class="home-day-chip' + (isDone ? " done" : "") + (isToday ? " today" : "") + '">' +
        '<span>' + shortDays[i] + '</span>' +
        '<span class="home-day-dot">' + (isDone ? "✓" : "•") + '</span></div>';
    }
    $("homeWeekDays").innerHTML = weekHtml;
    $("homeWeekSummary").textContent = weekDoneCount + "/7 ngày";
    var doneTodayCount = (st.days && st.days[localDay(0)]) || 0;
    var todayEl = $("homeTodayStatus");
    if (doneTodayCount > 0) {
      todayEl.textContent = "✓ Đã học hôm nay (" + doneTodayCount + " lượt)";
      todayEl.classList.remove("pending");
    } else {
      todayEl.textContent = "✓ Đã điểm danh";
      todayEl.classList.remove("pending");
    }

    var n5Learned = loadLearnedGrammar("N5").length;
    var n4Learned = loadLearnedGrammar("N4").length;
    var totalGrammarLearned = n5Learned + n4Learned;
    var totalGrammarCount = GRAMMAR.length + N4_GRAMMAR.length;
    var knownCount = Object.keys(state.known).length;
    var weakKanaTotal = Object.keys(weakKana).length;

    $("homeModFlashCount").textContent = "N5 · N4 · " + ALL_WORDS.length + " thẻ";
    $("homeModQuizCount").textContent = "3 chế độ · " + (st.totalQuiz || 0) + " câu";
    $("homeModGrammarCount").textContent = totalGrammarLearned + "/" + totalGrammarCount + " bài N5–N4";
    $("homeModDictCount").textContent = ALL_WORDS.length + " từ · " + favoriteWordIds.length + " đã lưu";
    $("homeModKanaCount").textContent = weakKanaTotal > 0 ? weakKanaTotal + " chữ cần ôn" : "Hiragana & Katakana";

    var goal = getGoal();
    var tasks = [
      {
        id: "daily",
        icon: "target",
        cat: "Mục tiêu ngày",
        title: "Hoàn thành " + goal + " lượt ôn (" + doneTodayCount + "/" + goal + ")",
        done: doneTodayCount >= goal,
        status: doneTodayCount >= goal ? "Đã xong ✓" : "Làm ngay →"
      },
      {
        id: "quiz",
        icon: "zap",
        cat: "Luyện tập từ vựng",
        title: "Làm 1 bài Quiz hoặc ôn Flashcard (" + knownCount + "/" + ALL_WORDS.length + " từ)",
        done: doneTodayCount > 0 && st.totalQuiz > 0,
        status: doneTodayCount > 0 && st.totalQuiz > 0 ? "Đã luyện ✓" : "Bắt đầu →"
      },
      {
        id: "grammar-n5",
        icon: "book-open",
        cat: "Ngữ pháp N5",
        title: "Học lộ trình 25 bài cơ bản (" + n5Learned + "/25 bài)",
        done: n5Learned >= 25,
        status: n5Learned >= 25 ? "Hoàn tất ✓" : "Học tiếp →"
      },
      {
        id: "grammar-n4",
        icon: "layers",
        cat: "Ngữ pháp N4",
        title: "Nâng cao 25 bài sơ trung cấp (" + n4Learned + "/25 bài)",
        done: n4Learned >= 25,
        status: n4Learned >= 25 ? "Hoàn tất ✓" : "Khám phá →"
      },
      {
        id: "kana",
        icon: "pen-tool",
        cat: "Bảng chữ cái",
        title: weakKanaTotal > 0 ? "Ôn lại " + weakKanaTotal + " chữ hay nhầm & tập viết" : "Luyện viết Hiragana & Katakana",
        done: weakKanaTotal === 0 && doneTodayCount > 0,
        status: weakKanaTotal > 0 ? "Ôn ngay →" : "Luyện viết →"
      }
    ];
    var doneTasks = tasks.filter(function (t) { return t.done; }).length;
    $("homeTasksRing").textContent = doneTasks + "/" + tasks.length;
    $("homeTasksList").innerHTML = tasks.map(function (t) {
      return '<button type="button" class="home-task-row" data-home-task="' + t.id + '">' +
        '<span class="home-task-left">' +
          '<span class="home-task-ico"><i data-lucide="' + t.icon + '" aria-hidden="true"></i></span>' +
          '<span class="home-task-copy">' +
            '<span class="home-task-cat">' + esc(t.cat) + '</span>' +
            '<span class="home-task-title">' + esc(t.title) + '</span>' +
          '</span>' +
        '</span>' +
        '<span class="home-task-status' + (t.done ? " done" : "") + '">' + esc(t.status) + '</span>' +
      '</button>';
    }).join("");

    var totalItems = totalGrammarCount + ALL_WORDS.length;
    var doneItems = totalGrammarLearned + knownCount;
    var overallPct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;
    $("homeRoadmapPct").textContent = overallPct + "%";
    $("homeRoadmapBar").style.width = overallPct + "%";
    $("homeRoadmapLessons").textContent = totalGrammarLearned + "/" + totalGrammarCount;
    $("homeRoadmapWords").textContent = knownCount + "/" + ALL_WORDS.length;

    var roadmapRows = [
      { type: "grammar", level: "N5", tag: "Cấp độ N5", name: "25 bài ngữ pháp nền tảng", count: n5Learned + "/25 bài" },
      { type: "grammar", level: "N4", tag: "Cấp độ N4", name: "25 bài ngữ pháp sơ trung cấp", count: n4Learned + "/25 bài" }
    ];
    CATS.slice(0, 2).forEach(function (c) {
      var pool = poolFor(c[0], N5_WORDS);
      var k = pool.filter(function (w) { return state.known[w.id]; }).length;
      roadmapRows.push({
        type: "cat",
        cat: c[0],
        tag: "Chủ đề N5",
        name: c[1].replace(/^\d+\.\s*/, ""),
        count: k + "/" + pool.length + " từ"
      });
    });
    $("homeRoadmapList").innerHTML = roadmapRows.map(function (row) {
      var attrs = row.type === "grammar"
        ? 'data-road-grammar="' + row.level + '"'
        : 'data-road-cat="' + esc(row.cat) + '"';
      return '<button type="button" class="home-chapter" ' + attrs + '>' +
        '<span><span class="home-chapter-tag">' + esc(row.tag) + '</span><span class="home-chapter-name">' + esc(row.name) + '</span></span>' +
        '<span class="home-chapter-count">' + esc(row.count) + '</span>' +
      '</button>';
    }).join("");

    if (window.lucide) window.lucide.createIcons();
  }

  // View Switchers
  function showHome() {
    $("homeSection").hidden = false; $("practiceSection").hidden = true; $("grammarSection").hidden = true; $("alphabetSection").hidden = true; $("dictionarySection").hidden = true; $("leaderboardSection").hidden = true; $("profileSection").hidden = true;
    setActiveNav(navHome);
    renderHome();
  }

  function showPractice() {
    $("homeSection").hidden = true; $("practiceSection").hidden = false; $("grammarSection").hidden = true; $("alphabetSection").hidden = true; $("dictionarySection").hidden = true; $("leaderboardSection").hidden = true; $("profileSection").hidden = true;
    $("pageTitle").textContent = "Luyện tập " + practiceLevel; $("pageSub").textContent = "Flashcard, quiz và đánh máy với từ vựng theo cấp độ JLPT.";
    setActiveNav(navPractice);
    buildDeck(false);
  }

  function showGrammar() {
    $("homeSection").hidden = true; $("practiceSection").hidden = true; $("grammarSection").hidden = false; $("alphabetSection").hidden = true; $("dictionarySection").hidden = true; $("leaderboardSection").hidden = true; $("profileSection").hidden = true;
    $("pageTitle").textContent = "Ngữ pháp tiếng Nhật"; $("pageSub").textContent = "Lộ trình các cấp độ JLPT từ N5 đến N1.";
    setActiveNav(navGrammar);
    renderGrammarGroups();
    renderGrammar();
  }

  function showAlphabet() {
    $("homeSection").hidden = true; $("practiceSection").hidden = true; $("grammarSection").hidden = true; $("alphabetSection").hidden = false; $("dictionarySection").hidden = true; $("leaderboardSection").hidden = true; $("profileSection").hidden = true;
    $("pageTitle").textContent = "Bảng chữ cái"; $("pageSub").textContent = "Học Hiragana & Katakana, kết hợp tập viết tay.";
    setActiveNav(navAlphabet);
    renderAlphabet();
  }

  function showLeaderboard() {
    $("homeSection").hidden = true; $("practiceSection").hidden = true; $("grammarSection").hidden = true; $("alphabetSection").hidden = true; $("dictionarySection").hidden = true; $("leaderboardSection").hidden = false; $("profileSection").hidden = true;
    $("pageTitle").textContent = "Bảng xếp hạng"; $("pageSub").textContent = "Xem tiến độ của bạn bè.";
    setActiveNav(navLeaderboard);
    if (window.loadLeaderboard) window.loadLeaderboard();
  }

  var dictionarySearch = $("dictionarySearch");
  var dictionaryLessonSelect = $("dictionaryLesson");
  var dictionaryBody = $("dictionaryTable").querySelector("tbody");
  var dictionaryTopics = $("dictionaryTopics");
  var dictionaryPosFilters = $("dictionaryPosFilters");
  var dictionaryCategory = "all";
  var dictionaryLesson = "all";
  var dictionaryPos = "all";
  var dictionaryPage = 0;
  var dictionaryPageSize = 50;
  var favoriteWordIds = [];
  (localStorage.getItem("n5_favorite_words") || "").split(",").forEach(function (id) {
    if (id && ALL_WORDS.some(function (word) { return word.id === id; }) && favoriteWordIds.indexOf(id) < 0) favoriteWordIds.push(id);
  });
  var wordInfoPopup = $("wordInfoPopup");
  var currentPopupWord = null;
  var currentPopupTrigger = null;
  var quickTranslatePopup = $("quickTranslatePopup");
  var sentenceTranslations = Object.create(null);
  var quickTranslateTimer = null;
  ALL_GRAMMAR.forEach(function (lesson) {
    lesson.examples.forEach(function (example) {
      sentenceTranslations[normalizeJapaneseSentence(example.jp)] = example.vi;
    });
  });
  var dictionaryLevel = "N5";
  var dictionaryWords = N5_WORDS;
  var dictionaryLessons = [];
  function buildDictionaryLessons() {
    var grammar = dictionaryLevel === "N4" ? N4_GRAMMAR : GRAMMAR;
    dictionaryWords = dictionaryLevel === "N4" ? N4_WORDS : N5_WORDS;
    var lessons = grammar.map(function (lesson, index) {
      var words;
      if (dictionaryLevel === "N4") {
        words = lesson.vocab.map(function (entry) { return n4WordIndex[entry[0] + "|" + entry[1]]; }).filter(Boolean);
      } else {
        var vocabularyKeys = GRAMMAR_VOCAB[lesson.title];
        if (!vocabularyKeys) throw new Error("Missing vocabulary mapping for grammar lesson: " + lesson.title);
        words = vocabularyKeys.map(function (reading) {
          return dictionaryWords.filter(function (word) { return word.k === reading; })[0];
        }).filter(Boolean);
      }
      var lessonNumber = dictionaryLevel === "N4" ? index + 26 : index + 1;
      return {
        id: String(index),
        title: "Bài " + ("0" + lessonNumber).slice(-2) + " · " + lesson.title,
        words: words
      };
    });
    dictionaryLessons = [{ id: "all", title: "Tất cả bài ngữ pháp", words: dictionaryWords }].concat(lessons);
    dictionaryLesson = "all";
    dictionaryLessonSelect.innerHTML = dictionaryLessons.map(function (lesson) {
      return '<option value="' + esc(lesson.id) + '">' + esc(lesson.title) + ' (' + lesson.words.length + ' từ)</option>';
    }).join("");
    dictionaryLessonSelect.value = "all";
  }
  buildDictionaryLessons();
  var topicIcons = {
    num: "hash", time: "calendar", people: "users", things: "shopping-bag",
    places: "map-pin", verbs: "move-right", adj: "sparkles", misc: "message-circle"
  };

  function renderDictionaryTopics() {
    var topics = [{ id: "all", name: "Tất cả chủ đề", icon: "layout-grid", count: dictionaryWords.length }];
    CATS.forEach(function (category) {
      var count = poolFor(category[0], dictionaryWords).length;
      if (!count) return;
      topics.push({
        id: category[0],
        name: category[1].replace(/^\d+\.\s*/, ""),
        icon: topicIcons[category[0]],
        count: count
      });
    });
    dictionaryTopics.innerHTML = topics.map(function (topic) {
      return '<button type="button" class="topic-card" data-category="' + esc(topic.id) + '" aria-pressed="' + (dictionaryCategory === topic.id) + '">' +
        '<i data-lucide="' + esc(topic.icon) + '" aria-hidden="true"></i>' +
        '<span class="topic-copy"><span class="topic-name">' + esc(topic.name) + '</span><span class="topic-count">' + topic.count + ' từ</span></span></button>';
    }).join("");
    if (window.lucide) window.lucide.createIcons();
  }
  function renderDictionaryPosFilters() {
    var filters = [{ id: "all", name: "Tất cả từ loại", count: dictionaryWords.length }];
    POS_CATS.forEach(function (part) {
      filters.push({
        id: part[0],
        name: part[1],
        count: dictionaryWords.filter(function (word) { return word.pos === part[0]; }).length
      });
    });
    filters.push({ id: "saved", name: "Đã lưu", count: dictionaryWords.filter(function (word) { return favoriteWordIds.indexOf(word.id) >= 0; }).length });
    dictionaryPosFilters.innerHTML = filters.map(function (filter) {
      return '<button type="button" class="pos-filter-button" data-pos="' + esc(filter.id) + '" aria-pressed="' + (dictionaryPos === filter.id) + '">' +
        esc(filter.name) + ' <span class="topic-count">(' + filter.count + ')</span></button>';
    }).join("");
  }
  $("dictionaryLevelCount").textContent = N5_WORDS.length + " từ vựng";
  $("dictionaryN4Count").textContent = N4_WORDS.length + " từ vựng";
  renderDictionaryTopics();
  renderDictionaryPosFilters();

  function normalizeSearch(value) {
    return value.toLocaleLowerCase("vi").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  }
  function normalizeJapaneseSentence(value) {
    return String(value).replace(/\s+/g, "").replace(/[。.!！?？]+$/g, "");
  }
  function positionPopup(popup, rect) {
    popup.hidden = false;
    popup.style.left = "12px";
    popup.style.top = "12px";
    var bounds = popup.getBoundingClientRect();
    var left = Math.max(12, Math.min(rect.left, window.innerWidth - bounds.width - 12));
    var top = rect.bottom + 8;
    if (top + bounds.height > window.innerHeight - 12) top = rect.top - bounds.height - 8;
    popup.style.left = left + "px";
    popup.style.top = Math.max(12, top) + "px";
  }
  function renderWordInfoPopup() {
    if (!currentPopupWord) return;
    var word = currentPopupWord;
    var part = POS_CATS.find(function (item) { return item[0] === word.pos; });
    var isFavorite = favoriteWordIds.indexOf(word.id) >= 0;
    var examples = [];
    var kanjiForms = word.j ? [word.j] : [];
    var readingForms = word.k.length > 1 && word.k.indexOf("~") < 0 ? [word.k] : [];
    if (word.level === "N4" && word.pos === "verb") {
      if (word.j && word.j.endsWith("る") && word.j.length > 2) kanjiForms.push(word.j.slice(0, -1));
      if (word.k.endsWith("る") && word.k.length > 2) readingForms.push(word.k.slice(0, -1));
    }
    ALL_GRAMMAR.forEach(function (lesson) {
      lesson.examples.forEach(function (example) {
        var matchesKanji = kanjiForms.some(function (form) { return example.jp.indexOf(form) >= 0; });
        var matchesReading = readingForms.some(function (form) { return example.jp.indexOf(form) >= 0; });
        if ((matchesKanji || matchesReading) && !examples.some(function (item) { return item.jp === example.jp; }) && examples.length < 2) {
          examples.push(example);
        }
      });
    });
    $("wordPopupTerm").textContent = word.j || word.k;
    $("wordPopupKanji").textContent = word.j ? "Kanji: " + word.j : "Từ viết bằng kana";
    $("wordPopupReading").textContent = "Cách đọc: " + word.k;
    $("wordPopupRomaji").textContent = "Romaji: " + word.r;
    $("wordPopupMeaning").textContent = "Nghĩa: " + word.v;
    $("wordPopupPartOfSpeech").textContent = "Từ loại: " + (part ? part[1] : "Từ khác & giao tiếp");
    $("wordPopupExamples").innerHTML = examples.length
      ? examples.map(function (example) {
        return '<div class="word-info-example"><span class="word-info-example-jp jp">' + esc(example.jp) + '</span><span class="word-info-example-romaji">' + esc(example.r) + '</span><span class="word-info-example-vi">' + esc(example.vi) + "</span></div>";
      }).join("")
      : '<p class="word-info-no-examples">Chưa có câu ví dụ chứa từ này trong các bài hiện có.</p>';
    $("wordPopupStar").textContent = isFavorite ? "★ Đã lưu" : "☆ Lưu từ";
    $("wordPopupStar").setAttribute("aria-label", isFavorite ? "Bỏ lưu từ" : "Lưu từ");
    $("wordPopupStar").setAttribute("aria-pressed", String(isFavorite));
  }
  function openWordInfo(word, trigger) {
    currentPopupWord = word;
    currentPopupTrigger = trigger;
    renderWordInfoPopup();
    positionPopup(wordInfoPopup, trigger.getBoundingClientRect());
  }
  function closeWordInfo(restoreFocus) {
    wordInfoPopup.hidden = true;
    currentPopupWord = null;
    if (restoreFocus && currentPopupTrigger && document.contains(currentPopupTrigger)) currentPopupTrigger.focus();
    currentPopupTrigger = null;
  }
  function showQuickTranslation() {
    quickTranslateTimer = null;
    var selection = window.getSelection();
    var selectedText = selection ? selection.toString().trim() : "";
    if (!selection || selection.isCollapsed || selectedText.length < 5 || !/[\u3040-\u30ff\u3400-\u9fff]/.test(selectedText)) {
      quickTranslatePopup.hidden = true;
      return;
    }
    var anchorNode = selection.anchorNode;
    var anchorElement = anchorNode && anchorNode.nodeType === 1 ? anchorNode : anchorNode && anchorNode.parentElement;
    if (anchorElement && anchorElement.closest("input, textarea, select, button, .word-info-popup, .quick-translate-popup")) {
      quickTranslatePopup.hidden = true;
      return;
    }
    var range = selection.getRangeAt(0);
    var translation = sentenceTranslations[normalizeJapaneseSentence(selectedText)];
    $("quickTranslateSentence").textContent = selectedText;
    $("quickTranslateResult").textContent = translation || "Chưa có bản dịch nhanh cho câu này trong dữ liệu hiện có.";
    positionPopup(quickTranslatePopup, range.getBoundingClientRect());
  }
  function scheduleQuickTranslation() {
    if (quickTranslateTimer !== null) window.clearTimeout(quickTranslateTimer);
    quickTranslateTimer = window.setTimeout(showQuickTranslation, 80);
  }

  function renderDictionary() {
    var query = normalizeSearch(dictionarySearch.value.trim());
    var category = dictionaryCategory;
    var selectedLesson = dictionaryLessons.find(function (lesson) { return lesson.id === dictionaryLesson; });
    var lessonWords = selectedLesson ? selectedLesson.words : dictionaryWords;
    var baseWords = lessonWords.filter(function (word) {
      var matchesPart = dictionaryPos === "all" ||
        (dictionaryPos === "saved" ? favoriteWordIds.indexOf(word.id) >= 0 : word.pos === dictionaryPos);
      return (category === "all" || word.c === category) && matchesPart;
    });
    var matches = baseWords.filter(function (word) {
      var categoryName = CATS.find(function (item) { return item[0] === word.c; })[1];
      var partName = POS_CATS.find(function (item) { return item[0] === word.pos; })[1];
      var searchable = normalizeSearch([word.k, word.j, word.v, word.r, categoryName, partName].join(" "));
      return !query || searchable.indexOf(query) !== -1;
    });
    var selectedCount = baseWords.length;
    var pageCount = Math.max(1, Math.ceil(matches.length / dictionaryPageSize));
    if (dictionaryPage >= pageCount) dictionaryPage = 0;
    $("dictionaryCount").textContent = query ? "Tìm thấy " + matches.length + " / " + selectedCount + " từ" : selectedCount + " từ vựng" + (dictionaryLesson === "all" ? " " + dictionaryLevel : " cho " + selectedLesson.title);
    var selectedCategory = CATS.find(function (item) { return item[0] === category; });
    var selectedPos = POS_CATS.find(function (item) { return item[0] === dictionaryPos; });
    if (dictionaryPos === "saved") selectedPos = { name: "Đã lưu" };
    var activeFilters = [];
    if (dictionaryLesson !== "all" && selectedLesson) activeFilters.push(selectedLesson.title);
    if (selectedCategory) activeFilters.push(selectedCategory[1].replace(/^\d+\.\s*/, ""));
    if (selectedPos) activeFilters.push(selectedPos[1]);
    $("dictionaryResultsTitle").textContent = activeFilters.length ? activeFilters.join(" · ") : "Tất cả từ vựng";
    $("dictionaryPagination").hidden = matches.length <= dictionaryPageSize;
    $("dictionaryPageInfo").textContent = "Trang " + (dictionaryPage + 1) + " / " + pageCount;
    $("dictionaryPrev").disabled = dictionaryPage === 0;
    $("dictionaryNext").disabled = dictionaryPage >= pageCount - 1;
    if (!matches.length) {
      dictionaryBody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:var(--muted);">Không tìm thấy từ phù hợp.</td></tr>';
      return;
    }
    var pageWords = matches.slice(dictionaryPage * dictionaryPageSize, (dictionaryPage + 1) * dictionaryPageSize);
    dictionaryBody.innerHTML = pageWords.map(function (word) {
      var categoryName = CATS.find(function (item) { return item[0] === word.c; })[1];
      var partName = POS_CATS.find(function (item) { return item[0] === word.pos; })[1];
      var wordButton = '<button type="button" class="vocab-entry" data-vocab-id="' + esc(word.id) + '" aria-label="Xem nghĩa và cách đọc của ' + esc(word.k) + '">' + esc(word.k) + '<span class="td-romaji">' + esc(word.r) + '</span></button>';
      var kanjiButton = word.j
        ? '<button type="button" class="vocab-entry jp" data-vocab-id="' + esc(word.id) + '" aria-label="Xem thông tin từ có kanji ' + esc(word.j) + '">' + esc(word.j) + '</button>'
        : "—";
      return '<tr><td class="td-jp">' + wordButton + '</td><td class="jp">' + kanjiButton + '</td><td>' + esc(word.v) + '</td><td>' + esc(categoryName) + '</td><td>' + esc(partName) + '</td><td><button class="speaker-cell" type="button" data-word="' + esc(word.k) + '" aria-label="Nghe ' + esc(word.k) + '"><i data-lucide="volume-2"></i></button></td></tr>';
    }).join("");
    if (window.lucide) window.lucide.createIcons();
  }

  dictionaryTopics.addEventListener("click", function (event) {
    var button = event.target.closest("[data-category]");
    if (!button) return;
    dictionaryCategory = button.getAttribute("data-category");
    dictionaryPage = 0;
    renderDictionaryTopics();
    renderDictionary();
  });
  dictionaryLessonSelect.addEventListener("change", function () {
    dictionaryLesson = dictionaryLessonSelect.value;
    dictionaryPage = 0;
    renderDictionary();
  });
  dictionaryPosFilters.addEventListener("click", function (event) {
    var button = event.target.closest("[data-pos]");
    if (!button) return;
    dictionaryPos = button.getAttribute("data-pos");
    dictionaryPage = 0;
    renderDictionaryPosFilters();
    renderDictionary();
  });

  function setDictionaryLevel(level) {
    if (level !== "N5" && level !== "N4") return;
    dictionaryLevel = level;
    buildDictionaryLessons();
    dictionaryPage = 0;
    dictionarySearch.value = "";
    dictionaryCategory = "all";
    dictionaryPos = "all";
    $("dictionaryLevels").querySelectorAll("[data-dictionary-level]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-dictionary-level") === level));
      button.classList.toggle("available", button.getAttribute("data-dictionary-level") === level);
    });
    $("dictionaryLevelHeading").textContent = "Từ vựng tiếng Nhật " + level;
    $("pageTitle").textContent = "Từ vựng " + level;
    $("dictionaryNote").innerHTML = level === "N4"
      ? 'Bộ N4 cốt lõi được biên soạn riêng theo 25 bài và đối chiếu thêm <a href="https://riki.edu.vn/goc-chia-se/tu-vung-n4/" target="_blank" rel="noopener noreferrer">danh sách tham khảo của Riki</a>. Bài nguồn có chỗ ghi nhầm N5 và số lượng không nhất quán, nên không xem đó là chuẩn chính thức.'
      : 'Bộ từ vựng tự tổng hợp để ôn N5; số lượng có thể khác tùy giáo trình. <a href="https://hanoilink.vn/tu-vung-tieng-nhat-n5/" target="_blank" rel="noopener noreferrer">Tham khảo bài của HanoiLink</a> · <a href="https://riki.edu.vn/goc-chia-se/tu-vung-n5/" target="_blank" rel="noopener noreferrer">Tham khảo cách phân nhóm từ loại tại Riki</a>.';
    $("dictionaryLevelCount").textContent = N5_WORDS.length + " từ vựng";
    $("dictionaryN4Count").textContent = N4_WORDS.length + " từ vựng";
    dictionaryLessonSelect.setAttribute("aria-label", "Chọn bài từ vựng " + level);
    renderDictionaryTopics();
    renderDictionaryPosFilters();
    renderDictionary();
  }
  $("dictionaryLevels").addEventListener("click", function (event) {
    var button = event.target.closest("[data-dictionary-level]");
    if (button && !button.disabled) setDictionaryLevel(button.getAttribute("data-dictionary-level"));
  });

  function showDictionary() {
    $("homeSection").hidden = true; $("practiceSection").hidden = true; $("grammarSection").hidden = true; $("alphabetSection").hidden = true; $("dictionarySection").hidden = false; $("leaderboardSection").hidden = true; $("profileSection").hidden = true;
    $("pageTitle").textContent = "Từ vựng " + dictionaryLevel; $("pageSub").textContent = "Tra cứu, nghe phát âm và học từ vựng theo từng bài ngữ pháp hoặc chủ đề.";
    setActiveNav(navDictionary);
    renderDictionary();
  }

  dictionarySearch.addEventListener("input", function () {
    dictionaryPage = 0;
    renderDictionary();
  });
  $("dictionaryPrev").addEventListener("click", function () {
    if (dictionaryPage > 0) {
      dictionaryPage--;
      renderDictionary();
    }
  });
  $("dictionaryNext").addEventListener("click", function () {
    if (!$("dictionaryNext").disabled) {
      dictionaryPage++;
      renderDictionary();
    }
  });
  dictionaryBody.addEventListener("click", function (event) {
    var entry = event.target.closest("[data-vocab-id]");
    if (entry) {
      var selectedWord = ALL_WORDS.find(function (word) { return word.id === entry.getAttribute("data-vocab-id"); });
      if (selectedWord) openWordInfo(selectedWord, entry);
      return;
    }
    var button = event.target.closest("[data-word]");
    if (button && window.playAudio) window.playAudio(event, button.getAttribute("data-word"), 0.5);
  });
  $("wordPopupClose").addEventListener("click", function () { closeWordInfo(true); });
  $("wordPopupStar").addEventListener("click", function () {
    if (!currentPopupWord) return;
    var favoriteIndex = favoriteWordIds.indexOf(currentPopupWord.id);
    if (favoriteIndex >= 0) favoriteWordIds.splice(favoriteIndex, 1);
    else favoriteWordIds.push(currentPopupWord.id);
    localStorage.setItem("n5_favorite_words", favoriteWordIds.join(","));
    renderWordInfoPopup();
    renderDictionaryPosFilters();
    renderDictionary();
    currentPopupTrigger = null;
  });
  document.addEventListener("pointerdown", function (event) {
    if (!wordInfoPopup.hidden && !wordInfoPopup.contains(event.target)) closeWordInfo(false);
    if (!quickTranslatePopup.hidden && !quickTranslatePopup.contains(event.target)) quickTranslatePopup.hidden = true;
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    closeWordInfo(false);
    quickTranslatePopup.hidden = true;
  });
  document.addEventListener("mouseup", scheduleQuickTranslation);
  document.addEventListener("touchend", scheduleQuickTranslation, { passive: true });
  document.addEventListener("selectionchange", scheduleQuickTranslation);
  window.addEventListener("scroll", function () {
    if (!wordInfoPopup.hidden) {
      if (currentPopupTrigger && document.contains(currentPopupTrigger)) positionPopup(wordInfoPopup, currentPopupTrigger.getBoundingClientRect());
      else closeWordInfo(false);
    }
    quickTranslatePopup.hidden = true;
  }, true);
  window.addEventListener("resize", function () {
    closeWordInfo(false);
    quickTranslatePopup.hidden = true;
  });

  var grammarGroups = [
    { id: "foundation", title: "Câu nền tảng & trợ từ", description: "Câu cơ bản, từ chỉ định và tồn tại.", indexes: [0, 1, 2, 9] },
    { id: "time-place", title: "Thời gian & di chuyển", description: "Lịch sinh hoạt, nơi chốn và tần suất.", indexes: [3, 4, 10, 22] },
    { id: "actions", title: "Hành động & thể động từ", description: "Hoạt động thường ngày và các dạng động từ.", indexes: [5, 6, 13, 15, 16, 18, 19] },
    { id: "description", title: "Miêu tả & so sánh", description: "Tính từ, quá khứ và bổ nghĩa danh từ.", indexes: [7, 11, 21] },
    { id: "intent", title: "Mong muốn & khả năng", description: "Sở thích, dự định và khả năng.", indexes: [8, 12, 17] },
    { id: "interaction", title: "Quy tắc, ý kiến & tương tác", description: "Cho phép, cho–nhận, nêu ý kiến và điều kiện.", indexes: [14, 20, 23, 24] }
  ];
  var n4GrammarGroups = [
    { id: "explaining", title: "Giải thích & giao tiếp", description: "Giải thích, nhờ giúp và trao đổi thông tin.", indexes: [0, 1, 2, 3, 4] },
    { id: "actions", title: "Hành động & trạng thái", description: "Khả năng, chuẩn bị, thứ tự và tiến trình.", indexes: [5, 6, 7, 8, 9] },
    { id: "plans", title: "Kế hoạch & điều kiện", description: "Dự định, lời khuyên, mục đích và điều kiện.", indexes: [10, 11, 12, 13, 14] },
    { id: "description", title: "Mô tả & suy đoán", description: "Nêu nguyên nhân, vẻ ngoài và nhận định.", indexes: [15, 16, 17, 18, 19] },
    { id: "polite", title: "Bị động & kính ngữ", description: "Diễn tả tác động và giao tiếp lịch sự.", indexes: [20, 21, 22, 23, 24] }
  ];
  var grammarLevel = "N5";
  function getGrammarLessons() { return grammarLevel === "N4" ? N4_GRAMMAR : GRAMMAR; }
  function getGrammarChecklist() { return grammarLevel === "N4" ? [] : GRAMMAR_CHECKLIST; }
  function getGrammarGroups() { return grammarLevel === "N4" ? n4GrammarGroups : grammarGroups; }
  function loadLearnedGrammar(level) {
    return (localStorage.getItem(level.toLowerCase() + "_grammar_learned") || "").split(",").map(function (value) {
      return parseInt(value, 10);
    }).filter(function (index) {
      return Number.isInteger(index) && index >= 0 && index < (level === "N4" ? N4_GRAMMAR.length : GRAMMAR.length);
    });
  }
  function loadLearnedGrammarChecklist() {
    return (localStorage.getItem("n5_grammar_checklist_learned") || "").split(",").filter(function (id) {
      return GRAMMAR_CHECKLIST.some(function (item) { return item.id === id; });
    });
  }
  var activeGrammarGroup = "all";
  var learnedGrammar = loadLearnedGrammar(grammarLevel);
  var learnedGrammarChecklist = loadLearnedGrammarChecklist();

  function renderGrammarGroups() {
    $("grammarShowAll").setAttribute("aria-pressed", String(activeGrammarGroup === "all"));
    $("grammarGroups").innerHTML = getGrammarGroups().map(function (group) {
      var completed = group.indexes.filter(function (index) { return learnedGrammar.indexOf(index) >= 0; }).length;
      return '<button type="button" class="grammar-group" data-grammar-group="' + group.id + '" aria-pressed="' + (activeGrammarGroup === group.id) + '">' +
        '<span class="grammar-group-title">' + esc(group.title) + '</span>' +
        '<span class="grammar-group-description">' + esc(group.description) + '</span>' +
        '<span class="grammar-group-count">' + completed + '/' + group.indexes.length + ' bài đã học</span></button>';
    }).join("");
  }

  function renderGrammar() {
    var container = $("grammarContent");
    var grammarLessons = getGrammarLessons();
    var grammarHelp = GRAMMAR_HELP[grammarLevel];
    if (!grammarHelp || grammarHelp.length !== grammarLessons.length) {
      throw new Error("Missing grammar explanations for level: " + grammarLevel);
    }
    $("grammarTree").querySelectorAll("[data-grammar-level]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-grammar-level") === grammarLevel));
    });
    $("grammarTopicHeading").textContent = "Nhánh chủ đề " + grammarLevel;
    $("grammarChecklist").hidden = grammarLevel === "N4";
    $("grammarSource").innerHTML = grammarLevel === "N4"
      ? "25 bài ngữ pháp N4 với tóm tắt và ví dụ được biên soạn riêng; lộ trình tham khảo trình độ sơ trung cấp, không phải danh mục chính thức của JLPT."
      : '25 bài chính theo lộ trình Minna no Nihongo I (bài 1–25); phần tóm tắt và ví dụ được biên soạn riêng, có tham khảo <a href="https://vtimirai.edu.vn/tong-hop-ngu-phap-n5" target="_blank" rel="noopener noreferrer">VTI Mirai</a>. Checklist bên dưới là danh sách đối chiếu tham khảo, không phải danh mục chính thức của JLPT.';
    var query = $("grammarSearch").value.trim().toLowerCase();
    var selectedGroup = getGrammarGroups().find(function (group) { return group.id === activeGrammarGroup; });
    var matches = grammarLessons.map(function (lesson, index) { return { lesson: lesson, index: index }; }).filter(function (item) {
      if (selectedGroup && selectedGroup.indexes.indexOf(item.index) < 0) return false;
      if (!query) return true;
      var searchable = [item.lesson.title, item.lesson.formula, item.lesson.meaning, item.lesson.usage]
        .concat(grammarHelp[item.index].reduce(function (parts, explanation) {
          return parts.concat([explanation.pattern, explanation.text]);
        }, []))
        .concat(item.lesson.examples.reduce(function (parts, example) {
          return parts.concat([example.jp, example.r, example.vi]);
        }, []))
        .join(" ").toLowerCase();
      return searchable.indexOf(query) >= 0;
    });
    var svgSpeaker = '<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:currentColor;"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    function highlightFocus(sentence, focus) {
      if (!focus) return esc(sentence);
      var index = sentence.indexOf(focus);
      if (index < 0) return esc(sentence);
      return esc(sentence.slice(0, index)) + '<mark class="grammar-focus">' + esc(focus) + '</mark>' + esc(sentence.slice(index + focus.length));
    }
    var html = matches.map(function(item, visibleIndex) {
      var g = item.lesson, index = item.index;
      var explanationHtml = grammarHelp[index].map(function (explanation) {
        return '<li class="grammar-explanation-item"><strong class="grammar-explanation-pattern">' + esc(explanation.pattern) + '</strong><span>' + esc(explanation.text) + '</span></li>';
      }).join("");
      var exHtml = g.examples.map(function(ex) {
        return '<div class="ex"><button class="ex-audio" onclick="window.playAudio(event, \'' + esc(ex.jp) + '\')">' + svgSpeaker + '</button><div class="ex-text"><span class="ex-jp">' + highlightFocus(ex.jp, ex.focus || "") + '</span><span class="hint" style="font-size:0.8rem; margin-bottom:2px;">' + esc(ex.r) + '</span><span class="ex-vi">' + esc(ex.vi) + '</span></div></div>';
      }).join("");
      var lessonNumber = ("0" + (index + (grammarLevel === "N4" ? 26 : 1))).slice(-2);
      var isLearned = learnedGrammar.indexOf(index) >= 0;
      return '<details class="grammar-card grammar-lesson"' + (visibleIndex === 0 ? " open" : "") + '><summary><span class="lesson-number">Bài ' + lessonNumber + '</span><span class="lesson-heading">' + esc(g.title) + '</span></summary><div class="grammar-body"><div class="formula">' + esc(g.formula) + '</div><div class="meaning">' + esc(g.meaning) + '</div><section class="grammar-explanations" aria-label="Giải thích từng mẫu"><h4>Giải thích từng mẫu</h4><ul class="grammar-explanation-list">' + explanationHtml + '</ul></section><div class="usage"><span class="key-note-label">Ghi nhớ:</span> ' + esc(g.usage) + '</div><div class="examples">' + exHtml + '</div><button type="button" class="grammar-learned-button" data-grammar-learned="' + index + '" aria-pressed="' + isLearned + '">' + (isLearned ? "Đã học ✓" : "Đánh dấu đã học") + '</button></div></details>';
    }).join("");
    container.innerHTML = html || '<p class="hint">Không tìm thấy mẫu ngữ pháp phù hợp.</p>';
    $("grammarCount").textContent = matches.length === grammarLessons.length && !query && activeGrammarGroup === "all"
      ? grammarLessons.length + " bài " + grammarLevel
      : matches.length + " / " + grammarLessons.length + " bài " + grammarLevel;
    $("grammarProgress").textContent = learnedGrammar.length + " / " + grammarLessons.length + " bài đã học";
    var grammarChecklist = getGrammarChecklist();
    var checklistMatches = grammarChecklist.filter(function (item) {
      if (!query) return true;
      return [item.title, item.formula, item.meaning, item.example.jp, item.example.r, item.example.vi]
        .join(" ").toLowerCase().indexOf(query) >= 0;
    });
    $("grammarChecklistContent").innerHTML = checklistMatches.map(function (item) {
      var isLearned = learnedGrammarChecklist.indexOf(item.id) >= 0;
      return '<article class="grammar-card grammar-checklist-item"><h3>' + esc(item.title) + '</h3><div class="formula">' + esc(item.formula) + '</div><div class="meaning">' + esc(item.meaning) + '</div><div class="examples"><div class="ex"><div class="ex-text"><span class="ex-jp">' + esc(item.example.jp) + '</span><span class="hint" style="font-size:0.8rem; margin-bottom:2px;">' + esc(item.example.r) + '</span><span class="ex-vi">' + esc(item.example.vi) + '</span></div></div></div><button type="button" class="grammar-learned-button" data-grammar-checklist="' + esc(item.id) + '" aria-pressed="' + isLearned + '">' + (isLearned ? "Đã ôn ✓" : "Đánh dấu đã ôn") + '</button></article>';
    }).join("") || '<p class="hint">Không tìm thấy mẫu bổ sung phù hợp.</p>';
    $("grammarChecklistProgress").textContent = learnedGrammarChecklist.length + " / " + grammarChecklist.length + " mẫu đã ôn";
  }

  $("grammarGroups").addEventListener("click", function (event) {
    var button = event.target.closest("[data-grammar-group]");
    if (!button) return;
    activeGrammarGroup = button.getAttribute("data-grammar-group");
    renderGrammarGroups();
    renderGrammar();
  });

  $("grammarShowAll").addEventListener("click", function () {
    activeGrammarGroup = "all";
    renderGrammarGroups();
    renderGrammar();
  });

  $("grammarSearch").addEventListener("input", renderGrammar);

  function setGrammarLevel(level) {
    if (level !== "N5" && level !== "N4") return;
    grammarLevel = level;
    learnedGrammar = loadLearnedGrammar(level);
    learnedGrammarChecklist = level === "N5" ? loadLearnedGrammarChecklist() : [];
    activeGrammarGroup = "all";
    $("grammarSearch").value = "";
    renderGrammarGroups();
    renderGrammar();
  }

  $("grammarContent").addEventListener("click", function (event) {
    var button = event.target.closest("[data-grammar-learned]");
    if (!button) return;
    var index = parseInt(button.getAttribute("data-grammar-learned"), 10);
    var learnedIndex = learnedGrammar.indexOf(index);
    if (learnedIndex >= 0) learnedGrammar.splice(learnedIndex, 1);
    else learnedGrammar.push(index);
    learnedGrammar.sort(function (a, b) { return a - b; });
    localStorage.setItem(grammarLevel.toLowerCase() + "_grammar_learned", learnedGrammar.join(","));
    var isLearned = learnedGrammar.indexOf(index) >= 0;
    button.setAttribute("aria-pressed", String(isLearned));
    button.textContent = isLearned ? "Đã học ✓" : "Đánh dấu đã học";
    $("grammarProgress").textContent = learnedGrammar.length + " / " + getGrammarLessons().length + " bài đã học";
    renderGrammarGroups();
  });

  $("grammarChecklistContent").addEventListener("click", function (event) {
    var button = event.target.closest("[data-grammar-checklist]");
    if (!button) return;
    var id = button.getAttribute("data-grammar-checklist");
    var learnedIndex = learnedGrammarChecklist.indexOf(id);
    if (learnedIndex >= 0) learnedGrammarChecklist.splice(learnedIndex, 1);
    else learnedGrammarChecklist.push(id);
    localStorage.setItem("n5_grammar_checklist_learned", learnedGrammarChecklist.join(","));
    var isLearned = learnedGrammarChecklist.indexOf(id) >= 0;
    button.setAttribute("aria-pressed", String(isLearned));
    button.textContent = isLearned ? "Đã ôn ✓" : "Đánh dấu đã ôn";
    $("grammarChecklistProgress").textContent = learnedGrammarChecklist.length + " / " + getGrammarChecklist().length + " mẫu đã ôn";
  });

  $("grammarTree").addEventListener("click", function (event) {
    var level = event.target.closest("[data-grammar-level]");
    if (level && !level.disabled) setGrammarLevel(level.getAttribute("data-grammar-level"));
  });

  navHome.onclick = showHome;
  navPractice.onclick = showPractice;
  navGrammar.onclick = showGrammar;
  navLeaderboard.onclick = showLeaderboard;
  navAlphabet.onclick = showAlphabet;
  navDictionary.onclick = showDictionary;
  $("navProfile").onclick = showProfile;
  $("sidebarProfileBtn").onclick = showProfile;
  $("statShared").parentNode.onclick = showProfile;
  $("homeOpenRoadmap").onclick = showGrammar;
  $("homeSection").addEventListener("click", function (event) {
    var mod = event.target.closest("[data-home-go]");
    if (mod) {
      var target = mod.getAttribute("data-home-go");
      if (target === "flashcard") { showPractice(); setTab("card"); }
      else if (target === "quiz") { showPractice(); setTab("quiz"); }
      else if (target === "grammar") showGrammar();
      else if (target === "dictionary") showDictionary();
      else if (target === "alphabet") showAlphabet();
      return;
    }
    var task = event.target.closest("[data-home-task]");
    if (task) {
      var tid = task.getAttribute("data-home-task");
      if (tid === "daily" || tid === "quiz") { showPractice(); setTab("quiz"); }
      else if (tid === "grammar-n5") { setGrammarLevel("N5"); showGrammar(); }
      else if (tid === "grammar-n4") { setGrammarLevel("N4"); showGrammar(); }
      else if (tid === "kana") showAlphabet();
      return;
    }
    var rg = event.target.closest("[data-road-grammar]");
    if (rg) {
      setGrammarLevel(rg.getAttribute("data-road-grammar"));
      showGrammar();
      return;
    }
    var rc = event.target.closest("[data-road-cat]");
    if (rc) {
      practiceLevel = "N5";
      WORDS = N5_WORDS;
      SHUFFLED_WORDS = shuffle(WORDS.slice());
      localStorage.setItem("n5_practice_level", "N5");
      practiceLevelSelect.value = "N5";
      renderPracticeCategories();
      state.cat = rc.getAttribute("data-road-cat");
      catSel.value = state.cat;
      save();
      showPractice();
      setTab("card");
    }
  });

  // ===== Hồ sơ người dùng =====
  var AVATARS = ["🐱","🐶","🦊","🐼","🐸","🐧","🦉","🐰","🐯","🐨","🦄","🐙"];
  var GOALS = [10, 20, 30, 50];
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  if (!lsGet("n5_since")) lsSet("n5_since", localDay(0));
  function getAvatar() { var i = parseInt(lsGet("n5_avatar"), 10); return i >= 0 && i < AVATARS.length ? i : 0; }
  function getGoal() { var g = parseInt(lsGet("n5_goal"), 10); return GOALS.indexOf(g) >= 0 ? g : 20; }
  function fmtDate(s) { var p = String(s || "").split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : ""; }

  function showProfile() {
    ["homeSection", "practiceSection", "grammarSection", "alphabetSection", "dictionarySection", "leaderboardSection"].forEach(function (id) { $(id).hidden = true; });
    $("profileSection").hidden = false;
    $("pageTitle").textContent = "Hồ sơ"; $("pageSub").textContent = "Thống kê, mục tiêu và sao lưu tiến độ học của bạn.";
    setActiveNav($("navProfile"));
    renderProfile();
  }

  function renderProfile() {
    var st = state.stats, known = Object.keys(state.known).length;
    var acc = st.totalQuiz ? Math.round(st.correctQuiz / st.totalQuiz * 100) : 0;
    var name = cleanName(lsGet("n5_username"));
    $("pfAvatarBtn").textContent = AVATARS[getAvatar()];
    $("pfNameShow").textContent = name || "Chưa đặt tên";
    if (document.activeElement !== $("pfName")) $("pfName").value = name;
    $("pfSince").textContent = "Bắt đầu học: " + fmtDate(lsGet("n5_since"));

    $("pfTiles").innerHTML = [
      [known, "Từ đã thuộc"], [acc + "%", "Tỉ lệ đúng"], [st.streak, "Chuỗi hiện tại"],
      [st.bestStreak || 0, "Chuỗi dài nhất"], [st.totalQuiz, "Câu đã làm"]
    ].map(function (t) { return '<div class="pf-tile"><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></div>'; }).join("");

    var goal = getGoal(), doneToday = st.days[localDay(0)] || 0;
    $("pfGoalBtns").innerHTML = GOALS.map(function (g) { return '<button type="button" data-goal="' + g + '" aria-pressed="' + (g === goal) + '">' + g + '</button>'; }).join("");
    $("pfGoalFill").style.width = Math.min(100, doneToday / goal * 100) + "%";
    $("pfGoalText").textContent = doneToday >= goal ? "Hoàn thành mục tiêu hôm nay! (" + doneToday + "/" + goal + " lượt)" : "Hôm nay: " + doneToday + "/" + goal + " lượt (trả lời quiz hoặc đánh dấu từ đã thuộc).";

    var heat = ""; for (var i = 83; i >= 0; i--) {
      var key = localDay(i), n = st.days[key] || 0, lv = n === 0 ? 0 : n < 5 ? 1 : n < 15 ? 2 : n < 30 ? 3 : 4;
      heat += '<i class="l' + lv + (i === 0 ? " today" : "") + '" title="' + fmtDate(key) + ": " + n + ' lượt"></i>';
    }
    $("pfHeat").innerHTML = heat;

    $("pfCats").innerHTML = CATS.map(function (c) {
      var pool = poolFor(c[0]), k = pool.filter(function (w) { return state.known[w.id]; }).length, pct = pool.length ? Math.round(k / pool.length * 100) : 0;
      return '<div class="pf-cat"><span>' + esc(c[1].replace(/^\d+\.\s*/, "")) + '</span><div class="pf-bar"><div class="pf-bar-fill" style="width:' + pct + '%"></div></div><em>' + k + "/" + pool.length + "</em></div>";
    }).join("");

    var best = Math.max(st.bestStreak || 0, st.streak || 0);
    var badges = [
      ["🔥", "3 ngày liên tiếp", best >= 3], ["🔥", "7 ngày liên tiếp", best >= 7], ["🏅", "30 ngày liên tiếp", best >= 30],
      ["🌱", "50 từ đã thuộc", known >= 50], ["📘", "100 từ đã thuộc", known >= 100], ["🎓", "300 từ đã thuộc", known >= 300],
      ["🏆", "Thuộc toàn bộ", known >= ALL_WORDS.length], ["✍️", "100 câu đã làm", st.totalQuiz >= 100], ["🎯", "Đúng ≥ 80% (50+ câu)", st.totalQuiz >= 50 && acc >= 80]
    ];
    $("pfBadges").innerHTML = badges.map(function (b) { return '<div class="pf-badge' + (b[2] ? " on" : "") + '"><b>' + b[0] + '</b><span>' + esc(b[1]) + "</span></div>"; }).join("");

    var av = ""; AVATARS.forEach(function (e, idx) { av += '<button type="button" data-av="' + idx + '" aria-pressed="' + (idx === getAvatar()) + '" aria-label="Avatar ' + (idx + 1) + '">' + e + "</button>"; });
    $("pfAvatars").innerHTML = av;
  }

  $("pfAvatarBtn").onclick = function () { $("pfAvatars").hidden = !$("pfAvatars").hidden; };
  $("pfAvatars").addEventListener("click", function (e) {
    var b = e.target.closest("[data-av]"); if (!b) return;
    lsSet("n5_avatar", b.getAttribute("data-av")); $("pfAvatars").hidden = true; renderProfile(); updateDashboard();
    if (window.syncToCloud) window.syncToCloud(state, true);
  });
  $("pfGoalBtns").addEventListener("click", function (e) {
    var b = e.target.closest("[data-goal]"); if (!b) return; lsSet("n5_goal", b.getAttribute("data-goal")); renderProfile();
  });
  $("pfName").addEventListener("change", function () { applyName(this.value); renderProfile(); });

  var BACKUP_KEYS = [STORE, "n5_username", "n5_avatar", "n5_goal", "n5_since", "n5_weak_kana_v1", "n5_theme"];
  function pfMsg(t) { $("pfMsg").textContent = t; }
  $("pfExport").onclick = function () {
    var data = {}; BACKUP_KEYS.forEach(function (k) { var v = lsGet(k); if (v !== null) data[k] = v; });
    var blob = new Blob([JSON.stringify({ app: "n5-study", version: 1, exportedAt: new Date().toISOString(), data: data }, null, 1)], { type: "application/json" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "n5-backup-" + localDay(0) + ".json";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    pfMsg("Đã xuất file sao lưu. Hãy giữ file này ở nơi an toàn.");
  };
  $("pfImport").addEventListener("change", function () {
    var f = this.files && this.files[0]; this.value = ""; if (!f) return;
    if (f.size > 2000000) { pfMsg("File quá lớn, không phải bản sao lưu hợp lệ."); return; }
    var r = new FileReader();
    r.onload = function () {
      try {
        var obj = JSON.parse(r.result);
        if (!obj || obj.app !== "n5-study" || !obj.data || typeof obj.data !== "object") throw new Error("format");
        var prog = JSON.parse(obj.data[STORE] || "{}");
        if (typeof prog !== "object" || prog === null || (prog.known && typeof prog.known !== "object")) throw new Error("progress");
        if (!confirm("Nhập sao lưu sẽ GHI ĐÈ tiến độ hiện tại trên trình duyệt này. Tiếp tục?")) return;
        BACKUP_KEYS.forEach(function (k) { if (typeof obj.data[k] === "string") lsSet(k, obj.data[k]); });
        pfMsg("Đã nhập xong, đang tải lại…"); setTimeout(function () { location.reload(); }, 600);
      } catch (e) { pfMsg("File không đúng định dạng sao lưu của trang này."); }
    };
    r.onerror = function () { pfMsg("Không đọc được file."); };
    r.readAsText(f);
  });
  $("pfDeleteCloud").onclick = function () {
    if (!window.deleteCloud) { pfMsg("Chưa kết nối được đám mây."); return; }
    if (!confirm("Xoá tên và điểm của bạn khỏi bảng xếp hạng? Tiến độ trong máy vẫn giữ nguyên.")) return;
    window.deleteCloud().then(function () { setSyncStatus("Đã xoá ☁️"); pfMsg("Đã xoá dữ liệu của bạn trên bảng xếp hạng. Lần học tiếp theo sẽ tự đăng lại nếu bạn vẫn còn tên."); })
      .catch(function () { pfMsg("Không xoá được (kiểm tra mạng)."); });
  };

  function updateDashboard() {
    var knownCount = Object.keys(state.known).length;
    $("statTotal").textContent = knownCount;
    var acc = state.stats.totalQuiz ? Math.round(state.stats.correctQuiz / state.stats.totalQuiz * 100) : 0;
    $("statAccuracy").textContent = acc + "%";
    $("statStreak").textContent = state.stats.streak;
    $("statChart").style.width = Math.min(state.stats.streak / 7 * 100, 100) + "%";
    var savedUser = cleanName(lsGet("n5_username"));
    if ($("sidebarAvatar")) $("sidebarAvatar").textContent = AVATARS[getAvatar()];
    if ($("sidebarName")) $("sidebarName").textContent = savedUser || "Bạn mới";
    if ($("sidebarStreak")) $("sidebarStreak").textContent = (state.stats.streak || 0) + " ngày";
    if ($("sidebarKnown")) $("sidebarKnown").textContent = knownCount + " từ";
    if ($("sidebarLevelSub")) $("sidebarLevelSub").textContent = "Cấp độ " + practiceLevel;
    if (!$("profileSection").hidden) renderProfile();
    if (!$("homeSection").hidden) renderHome();
  }
  updateDashboard();

  function setTab(which) { var card = which === "card"; $("tabCard").setAttribute("aria-selected", card); $("tabQuiz").setAttribute("aria-selected", !card); $("cardView").hidden = !card; $("quizView").hidden = card; if (!card) refreshSetup(); }
  $("tabCard").onclick = function () { setTab("card"); };
  $("tabQuiz").onclick = function () { setTab("quiz"); };
  $("exitQuiz").onclick = showSetup;
  catSel.onchange = function () { state.cat = catSel.value; save(); buildDeck(false); if (!$("quizView").hidden) refreshSetup(); };
  practiceLevelSelect.addEventListener("change", function () {
    practiceLevel = practiceLevelSelect.value === "N4" ? "N4" : "N5";
    WORDS = practiceLevel === "N4" ? N4_WORDS : N5_WORDS;
    SHUFFLED_WORDS = shuffle(WORDS.slice());
    localStorage.setItem("n5_practice_level", practiceLevel);
    renderPracticeCategories();
    $("pageTitle").textContent = "Luyện tập " + practiceLevel;
    buildDeck(false);
    updateDashboard();
    if (!$("quizView").hidden) showSetup();
  });

  function buildDeck(doShuffle) { var p = poolFor(state.cat); state.deck = doShuffle ? shuffle(p) : p.slice(); state.idx = 0; renderCard(); }
  var touchStartX = 0;
  $("cardScene").addEventListener("touchstart", function(e) { touchStartX = e.changedTouches[0].screenX; }, {passive: true});
  $("cardScene").addEventListener("touchend", function(e) { var touchEndX = e.changedTouches[0].screenX; var diff = touchEndX - touchStartX; if (Math.abs(diff) > 50) { if (diff > 0) $("prev").click(); else $("next").click(); } }, {passive: true});

  function renderCard() {
    var w = state.deck[state.idx]; if (!w) return;
    var card = $("card"); card.classList.remove("flipped");
    var known = !!state.known[w.id];
    var kanjiLine = w.j ? '<div class="hint jp" data-vocab-id="' + esc(w.id) + '">Chữ Hán: ' + esc(w.j) + "</div>" : '<div class="hint">Không có kanji</div>';
    var speakerSvg = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    card.innerHTML = '<span class="face front"><button class="speaker-btn" onclick="window.playAudio(event, \'' + esc(w.k) + '\', 0.5)">' + speakerSvg + '</button><span class="tag">' + (w.j ? "Kanji" : "Kana") + "</span>" + (known ? '<span class="known-badge">Đã thuộc</span>' : "") + '<span class="big" data-vocab-id="' + esc(w.id) + '">' + esc(front(w)) + '</span><span class="hint">Chạm để xem cách đọc và nghĩa</span></span><span class="face back"><button class="speaker-btn" onclick="window.playAudio(event, \'' + esc(w.k) + '\', 0.5)">' + speakerSvg + '</button><span class="tag">Đáp án</span>' + (known ? '<span class="known-badge">Đã thuộc</span>' : "") + '<span class="mid" data-vocab-id="' + esc(w.id) + '">' + esc(w.k) + '</span><span class="romaji-text">' + esc(w.r) + '</span><span class="vi">' + esc(w.v) + "</span>" + kanjiLine + "</span>";
    $("cardPos").textContent = "Thẻ " + (state.idx + 1) + " / " + state.deck.length;
    var n = state.deck.filter(function (x) { return state.known[x.id]; }).length;
    $("cardKnown").textContent = "Đã thuộc " + n + " / " + state.deck.length;
    $("cardBar").style.width = ((state.idx + 1) / state.deck.length * 100) + "%";
    $("known").textContent = known ? "Bỏ đánh dấu" : "Đã thuộc"; $("known").className = "btn" + (known ? "" : " good");
    $("prev").disabled = state.idx === 0; $("next").disabled = state.idx === state.deck.length - 1;
  }
  $("card").onclick = function (e) {
    if (e.target.closest(".speaker-btn")) return;
    var entry = e.target.closest("[data-vocab-id]");
    if (entry) {
      var selectedWord = ALL_WORDS.find(function (word) { return word.id === entry.getAttribute("data-vocab-id"); });
      if (selectedWord) {
        e.preventDefault();
        openWordInfo(selectedWord, entry);
        return;
      }
    }
    $("card").classList.toggle("flipped");
  };
  $("prev").onclick = function () { if (state.idx > 0) { state.idx--; renderCard(); } };
  $("next").onclick = function () { if (state.idx < state.deck.length - 1) { state.idx++; renderCard(); } };
  $("known").onclick = function () { var w = state.deck[state.idx]; if (state.known[w.id]) delete state.known[w.id]; else { state.known[w.id] = true; logActivity(1); } save(); updateDashboard(); var flipped = $("card").classList.contains("flipped"); renderCard(); if (flipped) $("card").classList.add("flipped"); };
  $("shuffle").onclick = function () { buildDeck(true); };
  $("resetKnown").onclick = function () {
    WORDS.forEach(function (word) { delete state.known[word.id]; });
    save();
    updateDashboard();
    renderCard();
  };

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
    else if (state.mode === "listen") { $("qPrompt").innerHTML = '<span class="hint">Nghe và chọn chữ đúng</span><button class="btn primary" id="qPlayAudio" style="margin-top:10px;">Nghe lại</button>'; setTimeout(function() { window.playAudio(null, w.k, 0.5); }, 300); $("qPlayAudio").onclick = function() { window.playAudio(null, w.k, 0.5); }; }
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
  function showExplain(ok, w) { var ex = $("qExplain"); ex.innerHTML = (ok ? "Chính xác! " : "Chưa đúng. ") + "<b>" + esc(w.j ? w.j + " · " + w.k : w.k) + "</b> nghĩa là " + esc(w.v) + "."; ex.hidden = false; state.stats.totalQuiz++; if (ok) state.stats.correctQuiz++; logActivity(1); save(); updateDashboard(); $("qScore").textContent = "Đúng " + Q.score; $("qNext").hidden = false; $("qSpeak").hidden = false; $("qNext").focus(); }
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

  window.playAudio = function(event, text, rate) { if (event) event.stopPropagation(); if (!("speechSynthesis" in window)) return; window.speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(text); u.lang = "ja-JP"; u.rate = typeof rate === "number" ? rate : 0.7; var voices = window.speechSynthesis.getVoices(); var ja = selectedJapaneseVoice || voices.filter(function (v) { return /^ja/i.test(v.lang); })[0]; if (ja) u.voice = ja; window.speechSynthesis.speak(u); };
  $("qSpeak").onclick = function () { window.playAudio(null, Q.list[Q.i].w.k, 0.5); };

  // --- TÍNH NĂNG BẢNG CHỮ CÁI & VẼ ---
  // Tự chọn giọng tiếng Nhật tốt nhất của thiết bị (không cần người dùng chọn)
  function pickJapaneseVoice() {
    if (!("speechSynthesis" in window)) return;
    var ja = window.speechSynthesis.getVoices().filter(function (v) { return /^ja/i.test(v.lang); });
    if (!ja.length) { selectedJapaneseVoice = null; return; }
    var good = ja.filter(function (v) { return /natural|neural|online|google|kyoko|nanami|haruka|ayumi|o-ren|siri/i.test(v.name); })[0];
    selectedJapaneseVoice = good || ja.filter(function (v) { return v.default; })[0] || ja[0];
  }
  pickJapaneseVoice();
  if ("speechSynthesis" in window) window.speechSynthesis.addEventListener("voiceschanged", pickJapaneseVoice);

  function getAlphabetLessons() {
    var alphabet = currentKanaType === "hiragana" ? ALPHABET.hiragana : ALPHABET.katakana;
    var basicLessons = ALPHABET_ROWS.map(function (row) {
      return {
        title: row.title,
        note: "",
        items: row.romaji.map(function (romaji) {
          return alphabet.filter(function (kana) { return kana.romaji === romaji; })[0];
        })
      };
    });
    return basicLessons.concat(ALPHABET_EXTRA[currentKanaType]);
  }

  function resetAlphabetQuiz() {
    alphabetQuizState = null;
    $("alphabetQuiz").hidden = true;
    $("alphabetQuizOptions").innerHTML = "";
    $("alphabetQuizFeedback").textContent = "";
    $("alphabetQuizNext").hidden = true;
  }

  function rowCaption(title) {
    var m = title.match(/^Âm (.+?): (?:hàng )?(.+)$/);
    if (m) return m[1] + " " + m[2];
    return title.replace(/^Hàng /, "").replace(" và ", " · ");
  }
  function lessonOfChar(char) {
    var lessons = getAlphabetLessons();
    for (var i = 0; i < lessons.length; i++) {
      for (var k = 0; k < lessons[i].items.length; k++) if (lessons[i].items[k].char === char) return lessons[i];
    }
    return null;
  }
  function selectedItems() {
    var lessons = getAlphabetLessons(), seen = {}, out = [];
    selectedRows.slice().sort(function (x, y) { return x - y; }).forEach(function (idx) {
      (lessons[idx] ? lessons[idx].items : []).forEach(function (k) { if (!seen[k.char]) { seen[k.char] = true; out.push(k); } });
    });
    return out;
  }

  function renderAlphabet() {
    var title = currentKanaType === "hiragana" ? "Hiragana (Bảng chữ mềm)" : "Katakana (Bảng chữ cứng)";
    $("alphabetTitle").textContent = title;
    renderAlphabetLesson();
    updateWeakKanaButton();
  }

  function rowHtml(lesson, idx) {
    var sel = selectedRows.indexOf(idx) >= 0;
    var cur = $("drawChar").textContent;
    var cols = lesson.items.length <= 3 ? [0, 2, 4].slice(0, lesson.items.length) : [0, 1, 2, 3, 4];
    var cells = "";
    for (var c = 0; c < 5; c++) {
      var pos = cols.indexOf(c);
      if (pos < 0) { cells += '<span class="kchart-gap"></span>'; continue; }
      var kana = lesson.items[pos];
      cells += '<button type="button" class="kana-card' + (kana.char === cur ? " cur" : "") + '" data-kana="' + esc(kana.char) + '" data-romaji="' + esc(kana.romaji) + '" aria-label="' + esc(kana.char + ", " + kana.romaji) + '"><span class="kana-char jp">' + esc(kana.char) + '</span><span class="kana-romaji">' + esc(kana.romaji) + '</span></button>';
    }
    return '<div class="kchart-row' + (sel ? " sel" : "") + '"><button type="button" class="krow-head" data-row="' + idx + '" aria-pressed="' + sel + '" aria-label="Chọn ' + esc(lesson.title) + '"><span class="jp">' + esc(lesson.items[0].char) + '</span><small>' + esc(rowCaption(lesson.title)) + '</small></button>' + cells + '</div>';
  }

  function renderAlphabetLesson() {
    if (autoAdvanceTimer) {
      window.clearTimeout(autoAdvanceTimer);
      autoAdvanceTimer = null;
    }
    var lessons = getAlphabetLessons(), basicCount = ALPHABET_ROWS.length;
    var basic = "", extra = "";
    lessons.forEach(function (lesson, idx) { if (idx < basicCount) basic += rowHtml(lesson, idx); else extra += rowHtml(lesson, idx); });
    $("alphabetGrid").innerHTML = basic +
      '<details class="kchart-extra"' + (extraOpen ? " open" : "") + '><summary>Âm đục, bán đục &amp; âm ghép (' + (lessons.length - basicCount) + ' hàng)</summary><div class="kchart-rows">' + extra + '</div></details>';
    var notes = selectedRows.map(function (i) { return lessons[i] && lessons[i].note; }).filter(Boolean);
    $("alphabetLessonNote").textContent = notes.join(" ");
    var n = selectedItems().length;
    var b = $("startAlphabetQuiz");
    b.textContent = n ? "Ôn " + n + " chữ đã chọn" : "Chọn hàng để ôn";
    b.disabled = n === 0;
    resetAlphabetQuiz();
  }

  $("alphabetGrid").addEventListener("toggle", function (e) { if (e.target.classList && e.target.classList.contains("kchart-extra")) extraOpen = e.target.open; }, true);
  $("alphabetGrid").addEventListener("click", function (event) {
    var head = event.target.closest(".krow-head");
    if (head) {
      var idx = parseInt(head.getAttribute("data-row"), 10), at = selectedRows.indexOf(idx);
      if (at >= 0) selectedRows.splice(at, 1); else selectedRows.push(idx);
      renderAlphabetLesson();
      return;
    }
    var card = event.target.closest(".kana-card");
    if (card) {
      window.selectKana(card.getAttribute("data-kana"), card.getAttribute("data-romaji"));
      if (window.matchMedia && window.matchMedia("(max-width: 1099px)").matches) {
        var board = document.querySelector(".draw-board"); if (board) board.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
  $("kanaSelectAll").onclick = function () { selectedRows = ALPHABET_ROWS.map(function (r, i) { return i; }); renderAlphabetLesson(); };
  $("kanaClear").onclick = function () { selectedRows = []; renderAlphabetLesson(); };
  $("backToChart").onclick = function () { $("alphabetGrid").scrollIntoView({ behavior: "smooth", block: "start" }); };

  function allAlphabetItems() {
    var all = getAlphabetLessons().reduce(function (items, lesson) {
      return items.concat(lesson.items);
    }, []);
    var unique = {};
    return all.filter(function (kana) {
      if (unique[kana.char]) return false;
      unique[kana.char] = true;
      return true;
    });
  }

  function getWeakKanaItems() {
    var available = allAlphabetItems();
    return Object.keys(weakKana).map(function (char) {
      var entry = weakKana[char];
      if (!entry || entry.kanaType !== currentKanaType) return null;
      var kana = available.filter(function (item) { return item.char === char; })[0];
      return kana ? { kana: kana, mistakes: Number(entry.mistakes) || 0 } : null;
    }).filter(Boolean).sort(function (a, b) {
      return b.mistakes - a.mistakes;
    }).map(function (entry) {
      return entry.kana;
    });
  }

  function updateWeakKanaButton() {
    var count = getWeakKanaItems().length;
    var button = $("reviewWeakKana");
    button.textContent = "Ôn chữ hay nhầm (" + count + ")";
    button.disabled = count === 0;
    button.title = "Ôn các chữ trả lời sai; đúng 2 lần liên tiếp để gỡ khỏi danh sách.";
    $("weakKanaNote").hidden = count === 0;
  }

  function recordKanaAnswer(kana, correct) {
    var entry = weakKana[kana.char];
    if (!correct) {
      weakKana[kana.char] = {
        kanaType: currentKanaType,
        romaji: kana.romaji,
        mistakes: entry && entry.kanaType === currentKanaType ? (Number(entry.mistakes) || 0) + 1 : 1,
        correctStreak: 0
      };
    } else if (entry && entry.kanaType === currentKanaType) {
      entry.correctStreak = (Number(entry.correctStreak) || 0) + 1;
      if (entry.correctStreak >= 2) delete weakKana[kana.char];
    }
    localStorage.setItem(weakKanaStorageKey, JSON.stringify(weakKana));
    updateWeakKanaButton();
  }

  function startAlphabetQuiz(reviewWeakKana) {
    var pool = selectedItems();
    var items = reviewWeakKana
      ? shuffle(getWeakKanaItems().slice(0, 5))
      : shuffle(pool).slice(0, pool.length <= 5 ? pool.length : 10);
    if (!items.length) {
      $("alphabetQuiz").hidden = false;
      $("alphabetQuizProgress").textContent = "Chưa có chữ nào cần ôn.";
      $("alphabetQuizInstruction").textContent = "Trả lời sai trong bài quiz để thêm chữ vào danh sách.";
      $("alphabetQuizPrompt").textContent = "";
      $("alphabetQuizPrompt").classList.remove("jp");
      $("alphabetQuizOptions").innerHTML = "";
      $("alphabetQuizFeedback").textContent = "";
      $("alphabetQuizNext").hidden = true;
      return;
    }
    alphabetQuizState = {
      questions: items.map(function (kana) {
        return { kana: kana, direction: Math.random() < 0.5 ? "kana" : "romaji" };
      }),
      review: !!reviewWeakKana,
      index: 0,
      score: 0,
      answered: false,
      completed: false
    };
    $("alphabetQuiz").hidden = false;
    renderAlphabetQuestion();
  }

  function renderAlphabetQuestion() {
    var state = alphabetQuizState;
    var question = state.questions[state.index];
    state.answered = false;
    state.completed = false;
    $("alphabetQuizProgress").textContent = (state.review ? "Ôn chữ hay nhầm · " : "") + "Câu " + (state.index + 1) + "/" + state.questions.length + " · Đúng: " + state.score;
    $("alphabetQuizInstruction").textContent = question.direction === "kana" ? "Chọn cách đọc romaji đúng." : "Chọn ký tự tương ứng với romaji.";
    $("alphabetQuizPrompt").textContent = question.direction === "kana" ? question.kana.char : question.kana.romaji;
    $("alphabetQuizPrompt").classList.toggle("jp", question.direction === "kana");
    $("alphabetQuizOptions").innerHTML = "";
    $("alphabetQuizFeedback").textContent = "";
    $("alphabetQuizNext").hidden = true;

    var candidates = allAlphabetItems().filter(function (kana) {
      if (question.direction === "kana") return kana.romaji !== question.kana.romaji;
      return kana.char !== question.kana.char;
    });
    var distractors = shuffle(candidates).slice(0, 3);
    var choices = shuffle([question.kana].concat(distractors));
    $("alphabetQuizOptions").innerHTML = choices.map(function (kana, index) {
      var label = question.direction === "kana" ? kana.romaji : kana.char;
      return '<button type="button" class="btn" data-choice="' + index + '">' + esc(label) + '</button>';
    }).join("");
    $("alphabetQuizOptions").onclick = function (event) {
      var button = event.target.closest("[data-choice]");
      if (!button || state.answered) return;
      state.answered = true;
      var chosen = choices[parseInt(button.getAttribute("data-choice"), 10)];
      var correct = chosen.char === question.kana.char;
      if (correct) state.score++;
      recordKanaAnswer(question.kana, correct);
      Array.prototype.forEach.call($("alphabetQuizOptions").children, function (option, index) {
        option.disabled = true;
        if (choices[index].char === question.kana.char) option.classList.add("correct");
        else if (option === button) option.classList.add("wrong");
      });
      $("alphabetQuizFeedback").textContent = correct
        ? "Chính xác!"
        : "Chưa đúng. " + question.kana.char + " đọc là " + question.kana.romaji + ". Đã lưu để ôn lại.";
      $("alphabetQuizNext").textContent = state.index === state.questions.length - 1 ? "Xem kết quả" : "Câu tiếp";
      $("alphabetQuizNext").hidden = false;
    };
  }

  $("startAlphabetQuiz").onclick = function () { startAlphabetQuiz(false); };
  $("reviewWeakKana").onclick = function () { startAlphabetQuiz(true); };
  $("alphabetQuizNext").onclick = function () {
    if (alphabetQuizState.completed) {
      if (alphabetQuizState.review && getWeakKanaItems().length === 0) {
        resetAlphabetQuiz();
        return;
      }
      startAlphabetQuiz(alphabetQuizState.review);
      return;
    }
    if (alphabetQuizState.index < alphabetQuizState.questions.length - 1) {
      alphabetQuizState.index++;
      renderAlphabetQuestion();
      return;
    }
    alphabetQuizState.completed = true;
    var reviewRemaining = alphabetQuizState.review ? getWeakKanaItems().length : 0;
    $("alphabetQuizProgress").textContent = alphabetQuizState.review
      ? "Ôn chữ hay nhầm · Đúng " + alphabetQuizState.score + "/" + alphabetQuizState.questions.length + " · Còn " + reviewRemaining
      : "Hoàn thành · Đúng " + alphabetQuizState.score + "/" + alphabetQuizState.questions.length;
    $("alphabetQuizPrompt").textContent = "おつかれさま！";
    $("alphabetQuizPrompt").classList.add("jp");
    $("alphabetQuizInstruction").textContent = "";
    $("alphabetQuizOptions").innerHTML = "";
    $("alphabetQuizFeedback").textContent = alphabetQuizState.review
      ? reviewRemaining ? "Chữ sai được giữ đến khi trả lời đúng 2 lần liên tiếp." : "Bạn đã ôn hết các chữ đang lưu!"
      : "";
    $("alphabetQuizNext").textContent = alphabetQuizState.review
      ? reviewRemaining ? "Ôn tiếp" : "Đóng"
      : "Làm lại";
  };

  window.selectKana = function(char, romaji) {
    $("drawChar").textContent = char;
    $("drawRomaji").textContent = romaji;
    document.querySelectorAll("#alphabetGrid .kana-card").forEach(function (el) { el.classList.toggle("cur", el.getAttribute("data-kana") === char); });
    currentStrokeGuides = getStrokeGuidePaths(char);
    modelVisible = true;
    updateModelToggle();
    renderKanaTemplate();
    if (char !== "っ" && char !== "ッ" && char !== "ー") window.playAudio(null, char, 0.35);
    clearCanvas();
  };
  $("btnHiragana").onclick = function() {
    currentKanaType = "hiragana"; selectedRows = [0];
    this.classList.add("active"); this.setAttribute("aria-pressed", "true");
    $("btnKatakana").classList.remove("active"); $("btnKatakana").setAttribute("aria-pressed", "false");
    renderAlphabet();
  };
  $("btnKatakana").onclick = function() {
    currentKanaType = "katakana"; selectedRows = [0];
    this.classList.add("active"); this.setAttribute("aria-pressed", "true");
    $("btnHiragana").classList.remove("active"); $("btnHiragana").setAttribute("aria-pressed", "false");
    renderAlphabet();
  };

  var canvas, ctx, inkCanvas, inkCtx, templateCanvas, templateCtx;
  var drawing = false, writingAccepted = false, modelVisible = true, strokeHintsVisible = true;
  var completedStrokeCount = 0, currentStrokeGuides = [], autoCheckTimer = null, autoAdvanceTimer = null;
  var successAudioContext = null;

  function drawFittedKana(context, char, color) {
    var width = context.canvas.width;
    var height = context.canvas.height;
    var fontFamily = getComputedStyle(document.documentElement).getPropertyValue("--font-jp").trim() || "sans-serif";
    var fontSize = 220;
    context.font = "700 " + fontSize + "px " + fontFamily;
    context.textAlign = "left";
    context.textBaseline = "alphabetic";
    var metrics = context.measureText(char);
    var glyphWidth = metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight || metrics.width;
    var glyphHeight = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent || fontSize;
    fontSize *= Math.min(210 / glyphWidth, 210 / glyphHeight);
    context.font = "700 " + fontSize + "px " + fontFamily;
    metrics = context.measureText(char);
    var left = metrics.actualBoundingBoxLeft || 0;
    var right = metrics.actualBoundingBoxRight || metrics.width;
    var ascent = metrics.actualBoundingBoxAscent || fontSize * 0.85;
    var descent = metrics.actualBoundingBoxDescent || fontSize * 0.15;
    var x = (width - (right - left)) / 2 + left;
    var y = (height + ascent - descent) / 2;
    context.fillStyle = color;
    context.fillText(char, x, y);
  }

  function renderKanaTemplate() {
    if (!templateCtx) return;
    templateCtx.clearRect(0, 0, templateCanvas.width, templateCanvas.height);
    var char = $("drawChar").textContent;
    if (char !== "—") {
      var accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#2b4a8c";
      if (currentStrokeGuides.length && typeof Path2D === "function") {
        templateCtx.save();
        templateCtx.scale(templateCanvas.width / 109, templateCanvas.height / 109);
        templateCtx.strokeStyle = accent;
        templateCtx.lineCap = "round";
        templateCtx.lineJoin = "round";
        currentStrokeGuides.forEach(function (guide) {
          var transform = guide.transform;
          var scale = transform ? transform.scale : 1;
          templateCtx.save();
          if (transform) {
            templateCtx.translate(transform.x, transform.y);
            templateCtx.scale(scale, scale);
          }
          templateCtx.lineWidth = 4.4 / scale;
          templateCtx.stroke(new Path2D(guide.path));
          templateCtx.restore();
        });
        templateCtx.restore();
      } else {
        drawFittedKana(templateCtx, char, accent);
      }
    }
  }

  function getStrokeGuidePaths(char) {
    var chars = Array.from(char);
    var isYoon = chars.length === 2 && /[ゃゅょャュョ]/.test(chars[1]);
    var guides = [];
    chars.forEach(function (part, partIndex) {
      var components = Array.from(part.normalize("NFD"));
      var base = components.shift();
      var smallKana = { "ゃ": "や", "ゅ": "ゆ", "ょ": "よ", "ャ": "ヤ", "ュ": "ユ", "ョ": "ヨ" };
      base = smallKana[base] || base;
      if (base === "っ") base = "つ";
      if (base === "ッ") base = "ツ";
      var transform = { x: 0, y: 0, scale: 1 };
      if (isYoon) transform = partIndex === 0 ? { x: 0, y: 10, scale: 0.72 } : { x: 47, y: 27, scale: 0.5 };
      var strokes = base === "ー" ? ["M25 54 L84 54"] : KANA_STROKES[base] || [];
      strokes.forEach(function (path) { guides.push({ path: path, transform: transform }); });
      components.forEach(function (mark) {
        var markStrokes = mark === "\u3099"
          ? ["M74 24 L82 16", "M83 31 L91 23"]
          : mark === "\u309a"
            ? ["M78 27 C78 22 86 22 86 27 C86 32 78 32 78 27"]
            : [];
        markStrokes.forEach(function (path) { guides.push({ path: path, transform: transform }); });
      });
    });
    return guides;
  }

  function renderStrokeGuide() {
    var svg = $("strokeGuideOverlay");
    var label = $("strokeGuideStep");
    if (!svg || !label) return;
    Array.from(svg.querySelectorAll("[data-current-stroke]")).forEach(function (group) { group.remove(); });
    if (!currentStrokeGuides.length) {
      label.textContent = $("drawChar").textContent === "—" ? "Chọn chữ để xem thứ tự nét." : "Chưa có gợi ý nét cho chữ này.";
      svg.setAttribute("hidden", "");
      return;
    }

    var total = currentStrokeGuides.length;
    var currentIndex = Math.min(completedStrokeCount, total - 1);
    label.textContent = completedStrokeCount >= total
      ? "Đã viết đủ " + total + " nét."
      : "Nét " + (completedStrokeCount + 1) + " / " + total;
    var hidden = !strokeHintsVisible || completedStrokeCount >= total;
    if (hidden) svg.setAttribute("hidden", "");
    else svg.removeAttribute("hidden");
    if (hidden) return;

    var guide = currentStrokeGuides[currentIndex];
    var group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("data-current-stroke", "");
    if (guide.transform && guide.transform.scale !== 1) {
      group.setAttribute("transform", "translate(" + guide.transform.x + " " + guide.transform.y + ") scale(" + guide.transform.scale + ")");
    }

    var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", guide.path);
    path.setAttribute("marker-end", "url(#strokeGuideArrow)");
    group.appendChild(path);

    var start = path.getPointAtLength(0);
    var badge = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    badge.setAttribute("cx", String(start.x));
    badge.setAttribute("cy", String(start.y));
    badge.setAttribute("r", "4.5");
    group.appendChild(badge);

    var number = document.createElementNS("http://www.w3.org/2000/svg", "text");
    number.setAttribute("x", String(start.x));
    number.setAttribute("y", String(start.y));
    number.textContent = String(currentIndex + 1);
    group.appendChild(number);
    svg.appendChild(group);
  }

  function renderWritingCanvas() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--line").trim() || "#d6dce8";
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(36, 36, 228, 228);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 36);
    ctx.lineTo(canvas.width / 2, 264);
    ctx.moveTo(36, canvas.height / 2);
    ctx.lineTo(264, canvas.height / 2);
    ctx.stroke();
    ctx.restore();
    if (modelVisible && templateCanvas) {
      ctx.save();
      ctx.globalAlpha = 0.2;
      ctx.drawImage(templateCanvas, 0, 0);
      ctx.restore();
    }
    if (inkCanvas) ctx.drawImage(inkCanvas, 0, 0);
  }

  function initCanvas() {
    canvas = $("drawCanvas"); ctx = canvas.getContext("2d");
    canvas.width = 300; canvas.height = 300;
    inkCanvas = document.createElement("canvas");
    templateCanvas = document.createElement("canvas");
    inkCanvas.width = templateCanvas.width = canvas.width;
    inkCanvas.height = templateCanvas.height = canvas.height;
    inkCtx = inkCanvas.getContext("2d", { willReadFrequently: true });
    templateCtx = templateCanvas.getContext("2d", { willReadFrequently: true });
    [ctx, inkCtx].forEach(function (context) {
      context.lineCap = "round";
      context.lineJoin = "round";
      context.lineWidth = 12;
    });
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#2b4a8c";
    inkCtx.strokeStyle = "#000";
    if (window.PointerEvent) {
      canvas.addEventListener("pointerdown", startDraw);
      canvas.addEventListener("pointermove", draw);
      canvas.addEventListener("pointerup", stopDraw);
      canvas.addEventListener("pointercancel", stopDraw);
      canvas.addEventListener("lostpointercapture", stopDraw);
    } else {
      canvas.addEventListener("mousedown", startDraw);
      canvas.addEventListener("mousemove", draw);
      canvas.addEventListener("mouseup", stopDraw);
      canvas.addEventListener("mouseout", stopDraw);
      canvas.addEventListener("touchstart", startDrawTouch, {passive: false});
      canvas.addEventListener("touchmove", drawTouch, {passive: false});
      canvas.addEventListener("touchend", stopDraw);
    }
    renderKanaTemplate();
    renderWritingCanvas();
    renderStrokeGuide();
  }
  function getMousePos(e) { var rect = canvas.getBoundingClientRect(); return { x: (e.clientX - rect.left) * (canvas.width / rect.width), y: (e.clientY - rect.top) * (canvas.height / rect.height) }; }
  function startDraw(e) {
    if (writingAccepted) return;
    if (typeof e.pointerId === "number" && canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
    if (autoCheckTimer) {
      window.clearTimeout(autoCheckTimer);
      autoCheckTimer = null;
    }
    drawing = true;
    var pos = getMousePos(e);
    ctx.beginPath(); ctx.moveTo(pos.x, pos.y);
    inkCtx.beginPath(); inkCtx.moveTo(pos.x, pos.y);
  }
  function draw(e) {
    if (!drawing) return;
    var pos = getMousePos(e);
    ctx.lineTo(pos.x, pos.y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(pos.x, pos.y);
    inkCtx.lineTo(pos.x, pos.y); inkCtx.stroke(); inkCtx.beginPath(); inkCtx.moveTo(pos.x, pos.y);
  }
  function stopDraw() {
    if (!drawing) return;
    drawing = false;
    completedStrokeCount++;
    renderStrokeGuide();
    if (completedStrokeCount >= currentStrokeGuides.length) {
      if (autoCheckTimer) window.clearTimeout(autoCheckTimer);
      autoCheckTimer = window.setTimeout(autoCheckWriting, 350);
    }
  }
  function startDrawTouch(e) { e.preventDefault(); startDraw({ clientX: e.touches[0].clientX, clientY: e.touches[0].clientY }); }
  function drawTouch(e) { e.preventDefault(); if (drawing) draw({ clientX: e.touches[0].clientX, clientY: e.touches[0].clientY }); }

  function alphaMask(context) {
    var pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    var mask = new Uint8Array(canvas.width * canvas.height);
    for (var i = 3; i < pixels.length; i += 4) {
      if (pixels[i] > 32) mask[(i - 3) / 4] = 1;
    }
    return mask;
  }

  function dilateMask(mask, radius) {
    var horizontal = new Uint8Array(mask.length);
    var result = new Uint8Array(mask.length);
    var prefix = new Int32Array(canvas.width + 1);
    for (var y = 0; y < canvas.height; y++) {
      var row = y * canvas.width;
      prefix[0] = 0;
      for (var x = 0; x < canvas.width; x++) prefix[x + 1] = prefix[x] + mask[row + x];
      for (var x = 0; x < canvas.width; x++) {
        var left = Math.max(0, x - radius);
        var right = Math.min(canvas.width, x + radius + 1);
        if (prefix[right] > prefix[left]) horizontal[row + x] = 1;
      }
    }
    for (var x = 0; x < canvas.width; x++) {
      prefix[0] = 0;
      for (var y = 0; y < canvas.height; y++) prefix[y + 1] = prefix[y] + horizontal[y * canvas.width + x];
      for (var y = 0; y < canvas.height; y++) {
        var top = Math.max(0, y - radius);
        var bottom = Math.min(canvas.height, y + radius + 1);
        if (prefix[bottom] > prefix[top]) result[y * canvas.width + x] = 1;
      }
    }
    return result;
  }

  function isWritingCloseToModel() {
    var model = alphaMask(templateCtx);
    var ink = alphaMask(inkCtx);
    var modelCount = 0, inkCount = 0;
    for (var i = 0; i < model.length; i++) {
      modelCount += model[i];
      inkCount += ink[i];
    }
    if (!modelCount || !inkCount) return false;
    var nearInk = dilateMask(ink, 15);
    var nearModel = dilateMask(model, 15);
    var modelCovered = 0, inkOnModel = 0;
    for (var i = 0; i < model.length; i++) {
      if (model[i] && nearInk[i]) modelCovered++;
      if (ink[i] && nearModel[i]) inkOnModel++;
    }
    var coverage = modelCovered / modelCount;
    var precision = inkOnModel / inkCount;
    return coverage >= 0.78 && precision >= 0.68 && (coverage + precision) / 2 >= 0.76;
  }

  function hasWriting() {
    var pixels = inkCtx.getImageData(0, 0, inkCanvas.width, inkCanvas.height).data;
    for (var i = 3; i < pixels.length; i += 4) {
      if (pixels[i] > 32) return true;
    }
    return false;
  }

  function playWritingSuccessSound() {
    var AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) return;
    if (!successAudioContext) successAudioContext = new AudioContextType();
    var now = successAudioContext.currentTime;
    var oscillator = successAudioContext.createOscillator();
    var gain = successAudioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(820, now);
    oscillator.frequency.exponentialRampToValueAtTime(1320, now + 0.12);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    oscillator.connect(gain); gain.connect(successAudioContext.destination);
    oscillator.start(now); oscillator.stop(now + 0.35);
  }

  function getNextKanaInCurrentLesson() {
    var currentChar = $("drawChar").textContent;
    var lesson = lessonOfChar(currentChar);
    if (!lesson) return null;
    for (var i = 0; i < lesson.items.length - 1; i++) {
      if (lesson.items[i].char === currentChar) return lesson.items[i + 1];
    }
    return null;
  }

  function showWritingSuccess() {
    writingAccepted = true;
    var nextKana = getNextKanaInCurrentLesson();
    $("drawFeedback").textContent = nextKana
      ? "Ting! Viết giống chữ mẫu rồi!"
      : "Ting! Viết giống chữ mẫu rồi! Đã hoàn thành hàng này.";
    $("drawFeedback").classList.remove("try-again");
    var board = canvas.closest(".draw-board");
    board.classList.remove("write-error", "write-success");
    void board.offsetWidth;
    board.classList.add("write-success");
    window.setTimeout(function () { board.classList.remove("write-success"); }, 800);
    playWritingSuccessSound();
    if (nextKana) {
      autoAdvanceTimer = window.setTimeout(function () {
        autoAdvanceTimer = null;
        window.selectKana(nextKana.char, nextKana.romaji);
      }, 900);
    }
  }

  function showWritingError() {
    $("drawFeedback").classList.add("try-again");
    var board = canvas.closest(".draw-board");
    board.classList.remove("write-success", "write-error");
    void board.offsetWidth;
    board.classList.add("write-error");
    window.setTimeout(function () { board.classList.remove("write-error"); }, 600);
  }

  function autoCheckWriting() {
    autoCheckTimer = null;
    if (writingAccepted || completedStrokeCount < currentStrokeGuides.length || !hasWriting()) return;
    if (isWritingCloseToModel()) {
      showWritingSuccess();
      return;
    }
    $("drawFeedback").textContent = "Chưa khớp mẫu, hãy đối chiếu gợi ý hoặc viết lại.";
    showWritingError();
  }

  function clearCanvas() {
    if (autoCheckTimer) {
      window.clearTimeout(autoCheckTimer);
      autoCheckTimer = null;
    }
    if (autoAdvanceTimer) {
      window.clearTimeout(autoAdvanceTimer);
      autoAdvanceTimer = null;
    }
    writingAccepted = false;
    completedStrokeCount = 0;
    $("drawFeedback").textContent = "";
    $("drawFeedback").classList.remove("try-again");
    var board = canvas.closest(".draw-board");
    if (board) board.classList.remove("write-success", "write-error");
    if (inkCtx) inkCtx.clearRect(0, 0, inkCanvas.width, inkCanvas.height);
    renderWritingCanvas();
    renderStrokeGuide();
  }

  $("clearCanvasBtn").onclick = clearCanvas;
  function updateModelToggle() {
    var button = $("showModelBtn");
    var label = modelVisible ? "Ẩn chữ mẫu" : "Hiện chữ mẫu";
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
    button.setAttribute("aria-pressed", String(modelVisible));
  }
  $("showModelBtn").onclick = function() {
    modelVisible = !modelVisible;
    updateModelToggle();
    renderWritingCanvas();
  };
  function updateStrokeHintToggle() {
    var button = $("toggleStrokeHints");
    var label = strokeHintsVisible ? "Tắt gợi ý nét" : "Bật gợi ý nét";
    button.innerHTML = strokeHintsVisible
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 3 18 18"></path><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"></path><path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a14 14 0 0 1-3.1 3.9"></path><path d="M6.6 6.6A16 16 0 0 0 2 12s3.6 7 10 7a10.7 10.7 0 0 0 4.1-.8"></path></svg>';
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
    button.setAttribute("aria-pressed", String(strokeHintsVisible));
  }
  $("toggleStrokeHints").onclick = function() {
    strokeHintsVisible = !strokeHintsVisible;
    updateStrokeHintToggle();
    renderStrokeGuide();
  };
  updateModelToggle();
  updateStrokeHintToggle();
  initCanvas();

  showHome();
  refreshSetup();
  if (!cleanName(savedName)) setSyncStatus("Chưa có tên");
  else if (window.syncToCloud) window.syncToCloud(state, true);
  else setSyncStatus(navigator.onLine ? "Đang kết nối…" : "Offline");
})();