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
  var showFurigana = localStorage.getItem("n5_furigana") !== "0";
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

  var homePlanMinutes = [30, 45, 60].indexOf(parseInt(localStorage.getItem("n5_home_plan_min"), 10)) >= 0
    ? parseInt(localStorage.getItem("n5_home_plan_min"), 10)
    : 45;
  var homeRoadmapLevel = localStorage.getItem("n5_home_roadmap_level") === "N4" ? "N4" : "N5";
  function loadDailyChecks() {
    try { return JSON.parse(localStorage.getItem("n5_daily_plan_" + localDay(0)) || "{}") || {}; }
    catch (e) { return {}; }
  }
  function saveDailyChecks(map) {
    try { localStorage.setItem("n5_daily_plan_" + localDay(0), JSON.stringify(map)); } catch (e) {}
  }
  function markDailyBlock(blockId) {
    var map = loadDailyChecks();
    if (!map[blockId]) {
      map[blockId] = true;
      saveDailyChecks(map);
    }
  }

  var activePlanSession = null;
  var focusGrammarIndex = -1;

  function getDailyPlanBlocks() {
    var st = state.stats;
    var doneTodayCount = (st.days && st.days[localDay(0)]) || 0;
    var n5LearnedArr = loadLearnedGrammar("N5");
    var n4LearnedArr = loadLearnedGrammar("N4");
    var n5Learned = n5LearnedArr.length;
    var weakKanaTotal = Object.keys(weakKana).length;

    var planSplits = {
      30: [5, 8, 9, 5, 3],
      45: [5, 10, 15, 10, 5],
      60: [5, 15, 20, 15, 5]
    };
    var mins = planSplits[homePlanMinutes] || planSplits[45];
    var goal = getGoal();

    var targetGramLevel = homeRoadmapLevel === "N4" || n5Learned >= GRAMMAR.length ? "N4" : "N5";
    var targetGramList = targetGramLevel === "N4" ? N4_GRAMMAR : GRAMMAR;
    var targetLearnedArr = targetGramLevel === "N4" ? n4LearnedArr : n5LearnedArr;
    var nextGramIdx = -1;
    for (var gi = 0; gi < targetGramList.length; gi++) {
      if (targetLearnedArr.indexOf(gi) < 0) { nextGramIdx = gi; break; }
    }
    var nextGramLesson = nextGramIdx >= 0 ? targetGramList[nextGramIdx] : null;
    var nextGramNum = nextGramIdx >= 0 ? ("0" + (nextGramIdx + (targetGramLevel === "N4" ? 26 : 1))).slice(-2) : "";

    var wordCount = mins[1] <= 8 ? 8 : (mins[1] >= 15 ? 18 : 12);
    var quizCount = mins[3] <= 5 ? 8 : (mins[3] >= 15 ? 15 : 12);
    var savedCount = favoriteWordIds.length;
    var reviewCardCount = Math.min(10, savedCount);

    return [
      {
        id: "warmup",
        mins: mins[0],
        icon: "sparkles",
        cat: "Chặng 1 · Khởi động",
        title: weakKanaTotal > 0 ? "Ôn " + Math.min(5, weakKanaTotal) + " chữ Kana hay nhầm" : "Khởi động 5 câu chữ cái Kana",
        hint: weakKanaTotal > 0 ? "Làm bài ôn chữ hay nhầm hoặc luyện viết 3 chữ" : "Làm nhanh 5 câu chữ cái (hoặc viết 3 chữ) để vào nhịp học",
        autoDone: false
      },
      {
        id: "vocab",
        mins: mins[1],
        icon: "layers",
        cat: "Chặng 2 · Từ vựng " + practiceLevel,
        title: "Học " + wordCount + " thẻ Flashcard " + practiceLevel + " mới",
        hint: "Mở đúng bộ " + wordCount + " từ ưu tiên từ chưa thuộc",
        count: wordCount,
        level: practiceLevel,
        autoDone: false
      },
      {
        id: "grammar",
        mins: mins[2],
        icon: "book-open",
        cat: "Chặng 3 · Ngữ pháp " + targetGramLevel,
        title: nextGramLesson ? "Bài " + nextGramNum + " (" + targetGramLevel + "): " + nextGramLesson.title : "Ôn tập ngữ pháp " + targetGramLevel,
        hint: nextGramLesson ? "Mở đúng Bài " + nextGramNum + " và bấm 'Đánh dấu đã học' sau khi đọc xong" : "Xem lại các mẫu câu quan trọng",
        level: targetGramLevel,
        lessonIdx: nextGramIdx,
        lessonNum: nextGramNum,
        autoDone: false
      },
      {
        id: "quiz",
        mins: mins[3],
        icon: "zap",
        cat: "Chặng 4 · Luyện Quiz",
        title: "Làm bài Quiz " + quizCount + " câu (" + practiceLevel + ")",
        hint: "Vào thẳng bài kiểm tra " + quizCount + " câu, xong sẽ tự đánh dấu hoàn thành",
        count: quizCount,
        level: practiceLevel,
        autoDone: false
      },
      {
        id: "review",
        mins: mins[4],
        icon: "bookmark-check",
        cat: "Chặng 5 · Tổng kết ngày",
        title: savedCount > 0 ? "Ôn lại " + reviewCardCount + " từ đã lưu ★" : "Tra & lưu ★ 3 từ khó trong Từ điển",
        hint: savedCount > 0 ? "Ôn đúng các từ bạn đã gắn ★" : "Chạm xem chi tiết 3 từ (hoặc lưu ★) · Mục tiêu ngày: " + doneTodayCount + "/" + goal,
        count: savedCount > 0 ? reviewCardCount : 3,
        autoDone: false
      }
    ];
  }

  function renderPlanBanner() {
    var banner = $("planSessionBanner");
    if (!banner) return;
    if (!activePlanSession || !$("homeSection").hidden) {
      banner.hidden = true;
      banner.innerHTML = "";
      return;
    }
    banner.hidden = false;
    banner.classList.toggle("is-done", !!activePlanSession.done);

    var nextBlock = null;
    if (activePlanSession.done) {
      var blocks = getDailyPlanBlocks();
      var checks = loadDailyChecks();
      var curIdx = blocks.findIndex(function (b) { return b.id === activePlanSession.id; });
      for (var offset = 1; offset <= blocks.length; offset++) {
        var cand = blocks[(curIdx + offset) % blocks.length];
        if (!checks[cand.id] && cand.id !== activePlanSession.id) { nextBlock = cand; break; }
      }
    }

    var canQuickFinish = !activePlanSession.done &&
      (activePlanSession.id === "vocab" || (activePlanSession.id === "review" && activePlanSession.mode === "cards")) &&
      state.deck.length > 0 && state.idx >= state.deck.length - 1;

    banner.innerHTML =
      '<div class="plan-session-info">' +
        '<span class="plan-session-tag">' + (activePlanSession.done ? "✓ Đã hoàn thành · " : "▶ Đang thực hiện · ") + esc(activePlanSession.tag) + '</span>' +
        '<span class="plan-session-title">' + esc(activePlanSession.title) + '</span>' +
        '<span class="plan-session-sub">' + esc(activePlanSession.sub || "") + '</span>' +
      '</div>' +
      '<div class="plan-session-actions">' +
        '<button type="button" class="btn small" id="planBannerHome">← Về Trang chủ</button>' +
        (canQuickFinish ? '<button type="button" class="btn good small" id="planBannerFinish">Hoàn thành chặng ✓</button>' : '') +
        (activePlanSession.done && nextBlock ? '<button type="button" class="btn primary small" data-launch-plan="' + esc(nextBlock.id) + '">Sang ' + esc(nextBlock.cat.split(" · ")[0]) + ' (' + nextBlock.mins + 'p) →</button>' : '') +
      '</div>';
  }

  function clearPlanSession() {
    activePlanSession = null;
    renderPlanBanner();
  }

  function completePlanSession(subText) {
    if (!activePlanSession) return;
    markDailyBlock(activePlanSession.id);
    activePlanSession.done = true;
    if (subText) activePlanSession.sub = subText;
    renderPlanBanner();
  }

  function trackCardSessionProgress(word, markCurrent) {
    if (!activePlanSession || activePlanSession.done) return;
    if (activePlanSession.id !== "vocab" && !(activePlanSession.id === "review" && activePlanSession.mode === "cards")) return;
    if (word && markCurrent) activePlanSession.seen[word.id] = true;
    var seenCount = Object.keys(activePlanSession.seen).length;
    var total = activePlanSession.target || state.deck.length;
    activePlanSession.sub = "Thẻ " + (state.idx + 1) + " / " + total + " · Đã học " + seenCount + " / " + total + " thẻ";
    if (seenCount >= total || (markCurrent && state.idx >= state.deck.length - 1 && seenCount >= Math.max(1, total - 1))) {
      completePlanSession("Đã học xong " + total + " / " + total + " thẻ trong chặng!");
      return;
    }
    renderPlanBanner();
  }

  function launchPlanBlock(blockId) {
    var blocks = getDailyPlanBlocks();
    var block = blocks.find(function (b) { return b.id === blockId; });
    if (!block) return;

    if (block.id === "warmup") {
      var weakKeys = Object.keys(weakKana);
      if (weakKeys.length > 0 && getWeakKanaItems().length === 0) {
        var firstEntry = weakKana[weakKeys[0]];
        if (firstEntry && (firstEntry.kanaType === "hiragana" || firstEntry.kanaType === "katakana")) {
          currentKanaType = firstEntry.kanaType;
          $("btnHiragana").classList.toggle("active", currentKanaType === "hiragana");
          $("btnHiragana").setAttribute("aria-pressed", String(currentKanaType === "hiragana"));
          $("btnKatakana").classList.toggle("active", currentKanaType === "katakana");
          $("btnKatakana").setAttribute("aria-pressed", String(currentKanaType === "katakana"));
        }
      }
      showAlphabet();
      var weakItems = getWeakKanaItems();
      if (weakItems.length > 0) {
        activePlanSession = {
          id: "warmup",
          tag: "Chặng 1 · " + block.mins + " phút",
          title: block.title,
          sub: "Trả lời hết bài ôn chữ hay nhầm để tự đánh dấu hoàn thành",
          writeCount: 0,
          done: false
        };
        startAlphabetQuiz(true);
      } else {
        if (selectedRows.length < 2) {
          selectedRows = [0, 1, 2];
          renderAlphabetLesson();
        }
        activePlanSession = {
          id: "warmup",
          tag: "Chặng 1 · " + block.mins + " phút",
          title: block.title,
          sub: "Hoàn thành 5 câu chữ cái (hoặc viết đúng 3 chữ)",
          writeCount: 0,
          done: false
        };
        startAlphabetQuiz(false, 5);
      }
      renderPlanBanner();
      var quizBox = $("alphabetQuiz");
      if (quizBox && !quizBox.hidden) quizBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    if (block.id === "vocab") {
      var unknownPool = shuffle(WORDS.filter(function (w) { return !state.known[w.id]; }));
      var knownFallback = shuffle(WORDS.filter(function (w) { return !!state.known[w.id]; }));
      var exactDeck = unknownPool.concat(knownFallback).slice(0, Math.min(block.count, WORDS.length));
      showPractice();
      setTab("card");
      state.deck = exactDeck;
      state.idx = 0;
      renderCard();
      activePlanSession = {
        id: "vocab",
        tag: "Chặng 2 · " + block.mins + " phút",
        title: block.title,
        sub: "Thẻ 1 / " + exactDeck.length + " · Lật thẻ hoặc bấm Đã thuộc để ghi nhận",
        seen: {},
        target: exactDeck.length,
        done: false
      };
      renderPlanBanner();
      return;
    }

    if (block.id === "grammar") {
      focusGrammarIndex = block.lessonIdx;
      setGrammarLevel(block.level);
      showGrammar();
      activePlanSession = {
        id: "grammar",
        level: block.level,
        lessonIdx: block.lessonIdx,
        tag: "Chặng 3 · " + block.mins + " phút",
        title: block.title,
        sub: block.lessonIdx >= 0 ? "Đọc bài đang mở rồi bấm '🎯 Luyện bài này' hoặc 'Đánh dấu đã học'" : "Ôn lại các bài ngữ pháp và đánh dấu bài đã ôn",
        done: false
      };
      renderPlanBanner();
      var openLesson = document.querySelector("#grammarContent details[open]");
      if (openLesson) openLesson.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (block.id === "quiz") {
      showPractice();
      setTab("quiz");
      activePlanSession = {
        id: "quiz",
        tag: "Chặng 4 · " + block.mins + " phút",
        title: block.title,
        sub: "Câu 1 / " + block.count,
        done: false
      };
      startQuiz(block.count);
      renderPlanBanner();
      return;
    }

    if (block.id === "review") {
      if (favoriteWordIds.length > 0) {
        var savedDeck = shuffle(ALL_WORDS.filter(function (w) { return favoriteWordIds.indexOf(w.id) >= 0; })).slice(0, block.count);
        showPractice();
        setTab("card");
        state.deck = savedDeck;
        state.idx = 0;
        renderCard();
        activePlanSession = {
          id: "review",
          mode: "cards",
          tag: "Chặng 5 · " + block.mins + " phút",
          title: block.title,
          sub: "Thẻ 1 / " + savedDeck.length + " · Lật thẻ hoặc bấm Đã thuộc",
          seen: {},
          target: savedDeck.length,
          done: false
        };
        renderPlanBanner();
      } else {
        setDictionaryLevel(practiceLevel);
        showDictionary();
        activePlanSession = {
          id: "review",
          mode: "dict",
          tag: "Chặng 5 · " + block.mins + " phút",
          title: block.title,
          sub: "Đã xem 0 / 3 từ (chạm vào từ bất kỳ để xem ví dụ hoặc lưu ★)",
          seen: {},
          target: 3,
          done: false
        };
        renderPlanBanner();
      }
    }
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

    var n5LearnedArr = loadLearnedGrammar("N5");
    var n4LearnedArr = loadLearnedGrammar("N4");
    var n5Learned = n5LearnedArr.length;
    var n4Learned = n4LearnedArr.length;
    var totalGrammarLearned = n5Learned + n4Learned;
    var totalGrammarCount = GRAMMAR.length + N4_GRAMMAR.length;
    var weakKanaTotal = Object.keys(weakKana).length;

    var startCard = $("startCard");
    if (startCard) {
      var hasProgress = Object.keys(state.known).length > 0 || (state.stats.totalQuiz || 0) > 0 || totalGrammarLearned > 0;
      startCard.hidden = hasProgress || localStorage.getItem("n5_start_dismissed") === "1";
    }

    $("homeModFlashCount").textContent = "N5 · N4 · " + ALL_WORDS.length + " thẻ";
    $("homeModQuizCount").textContent = "3 chế độ · " + (st.totalQuiz || 0) + " câu";
    $("homeModGrammarCount").textContent = totalGrammarLearned + "/" + totalGrammarCount + " bài N5–N4";
    $("homeModDictCount").textContent = ALL_WORDS.length + " từ · " + favoriteWordIds.length + " đã lưu";
    $("homeModKanaCount").textContent = weakKanaTotal > 0 ? weakKanaTotal + " chữ cần ôn" : "Hiragana & Katakana";

    $("homePlanSub").textContent = "Chia nhỏ ~" + homePlanMinutes + " phút · bấm vào từng chặng để học ngay";
    document.querySelectorAll("#homePlanPresets [data-plan-min]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(parseInt(btn.getAttribute("data-plan-min"), 10) === homePlanMinutes));
    });

    var dailyChecks = loadDailyChecks();
    var planBlocks = getDailyPlanBlocks();
    var doneMinutes = 0;
    $("homeTasksList").innerHTML = planBlocks.map(function (b) {
      var isBlockDone = typeof dailyChecks[b.id] === "boolean" ? dailyChecks[b.id] : b.autoDone;
      if (isBlockDone) doneMinutes += b.mins;
      return '<div class="home-task-card' + (isBlockDone ? " is-done" : "") + '">' +
        '<button type="button" class="home-task-row" data-home-task="' + b.id + '">' +
          '<span class="home-task-left">' +
            '<span class="home-task-ico"><i data-lucide="' + b.icon + '" aria-hidden="true"></i></span>' +
            '<span class="home-task-copy">' +
              '<span class="home-task-meta"><span class="home-task-time">⏱ ' + b.mins + ' phút</span><span class="home-task-cat">' + esc(b.cat) + '</span></span>' +
              '<span class="home-task-title">' + esc(b.title) + '</span>' +
              '<span class="home-task-hint">' + esc(b.hint) + '</span>' +
            '</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="home-task-check" data-task-toggle="' + b.id + '" aria-pressed="' + isBlockDone + '">' + (isBlockDone ? "Xong ✓" : "Đánh dấu") + '</button>' +
      '</div>';
    }).join("");
    $("homeTasksRing").textContent = doneMinutes + "/" + homePlanMinutes + "p";
    $("homePlanBar").style.width = Math.min(100, Math.round((doneMinutes / homePlanMinutes) * 100)) + "%";

    // Lộ trình N5 và N4 tách riêng biệt
    var n5WordsKnown = N5_WORDS.filter(function (w) { return state.known[w.id]; }).length;
    var n4WordsKnown = N4_WORDS.filter(function (w) { return state.known[w.id]; }).length;
    var n5Pct = Math.round(((n5Learned + n5WordsKnown) / (GRAMMAR.length + N5_WORDS.length)) * 100);
    var n4Pct = Math.round(((n4Learned + n4WordsKnown) / (N4_GRAMMAR.length + N4_WORDS.length)) * 100);

    $("homeRoadN5Pct").textContent = n5Pct + "%";
    $("homeRoadN5Bar").style.width = n5Pct + "%";
    $("homeRoadN5Meta").textContent = n5Learned + "/" + GRAMMAR.length + " bài · " + n5WordsKnown + "/" + N5_WORDS.length + " từ";

    $("homeRoadN4Pct").textContent = n4Pct + "%";
    $("homeRoadN4Bar").style.width = n4Pct + "%";
    $("homeRoadN4Meta").textContent = n4Learned + "/" + N4_GRAMMAR.length + " bài · " + n4WordsKnown + "/" + N4_WORDS.length + " từ";

    document.querySelectorAll("[data-roadmap-level]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-roadmap-level") === homeRoadmapLevel));
    });

    var isN4Road = homeRoadmapLevel === "N4";
    var roadGroups = isN4Road ? (n4GrammarGroups || []) : (grammarGroups || []);
    var roadLearnedArr = isN4Road ? n4LearnedArr : n5LearnedArr;
    var roadGrammarTotal = isN4Road ? N4_GRAMMAR.length : GRAMMAR.length;
    var roadWordsKnown = isN4Road ? n4WordsKnown : n5WordsKnown;
    var roadWordsTotal = isN4Road ? N4_WORDS.length : N5_WORDS.length;

    $("homeRoadDetailHead").innerHTML = '<span><b>Chặng ' + homeRoadmapLevel + '</b> · ' + (isN4Road ? "Sơ trung cấp (25 bài + từ vựng N4)" : "Cơ bản (25 bài + từ vựng N5)") + '</span>' +
      '<span id="homeRoadDetailCount">' + roadLearnedArr.length + '/' + roadGrammarTotal + ' bài</span>';

    var chapterHtml = roadGroups.map(function (group, idx) {
      var completed = group.indexes.filter(function (itemIdx) { return roadLearnedArr.indexOf(itemIdx) >= 0; }).length;
      return '<button type="button" class="home-chapter" data-road-group="' + esc(group.id) + '" data-road-level="' + homeRoadmapLevel + '">' +
        '<span><span class="home-chapter-tag">Ngữ pháp ' + homeRoadmapLevel + ' · Chặng ' + (idx + 1) + '</span><span class="home-chapter-name">' + esc(group.title) + '</span></span>' +
        '<span class="home-chapter-count">' + completed + '/' + group.indexes.length + ' bài</span>' +
      '</button>';
    }).join("");

    chapterHtml += '<button type="button" class="home-chapter" data-road-vocab="' + homeRoadmapLevel + '">' +
      '<span><span class="home-chapter-tag">Từ vựng ' + homeRoadmapLevel + '</span><span class="home-chapter-name">' + (isN4Road ? "Toàn bộ từ vựng N4 (Flashcard & Quiz)" : "Toàn bộ từ vựng N5 (Flashcard & Quiz)") + '</span></span>' +
      '<span class="home-chapter-count">' + roadWordsKnown + '/' + roadWordsTotal + ' từ</span>' +
    '</button>';

    $("homeRoadmapList").innerHTML = chapterHtml;

    if (window.lucide) window.lucide.createIcons();
  }

  // View Switchers
  function showHome() {
    $("homeSection").hidden = false; $("practiceSection").hidden = true; $("grammarSection").hidden = true; $("alphabetSection").hidden = true; $("dictionarySection").hidden = true; $("leaderboardSection").hidden = true; $("profileSection").hidden = true;
    setActiveNav(navHome);
    renderPlanBanner();
    renderHome();
  }

  function showPractice() {
    $("homeSection").hidden = true; $("practiceSection").hidden = false; $("grammarSection").hidden = true; $("alphabetSection").hidden = true; $("dictionarySection").hidden = true; $("leaderboardSection").hidden = true; $("profileSection").hidden = true;
    $("pageTitle").textContent = "Luyện tập " + practiceLevel; $("pageSub").textContent = "Flashcard, quiz và đánh máy với từ vựng theo cấp độ JLPT.";
    setActiveNav(navPractice);
    buildDeck(false);
    renderPlanBanner();
  }

  function showGrammar() {
    $("homeSection").hidden = true; $("practiceSection").hidden = true; $("grammarSection").hidden = false; $("alphabetSection").hidden = true; $("dictionarySection").hidden = true; $("leaderboardSection").hidden = true; $("profileSection").hidden = true;
    $("pageTitle").textContent = "Ngữ pháp tiếng Nhật"; $("pageSub").textContent = "Lộ trình các cấp độ JLPT từ N5 đến N1.";
    setActiveNav(navGrammar);
    closeGrammarPractice(true);
    renderGrammarGroups();
    renderGrammar();
    renderPlanBanner();
  }

  function showAlphabet() {
    $("homeSection").hidden = true; $("practiceSection").hidden = true; $("grammarSection").hidden = true; $("alphabetSection").hidden = false; $("dictionarySection").hidden = true; $("leaderboardSection").hidden = true; $("profileSection").hidden = true;
    $("pageTitle").textContent = "Bảng chữ cái"; $("pageSub").textContent = "Học Hiragana & Katakana, kết hợp tập viết tay.";
    setActiveNav(navAlphabet);
    renderAlphabet();
    renderPlanBanner();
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
  var EXTRA_POS_LABELS = {
    particle: "Trợ từ",
    aux: "Trợ động từ / Đuôi câu",
    counter: "Số đếm & Bộ đếm",
    proper: "Danh từ riêng",
    grammar_term: "Thuật ngữ ngữ pháp"
  };

  var EXTRA_GRAMMAR_ENTRIES = [
    ["は", "", "wa", "Đánh dấu chủ đề câu; đọc là 'wa'", "particle", ["が", "も", "の", "を", "です"]],
    ["が", "", "ga", "Đánh dấu chủ ngữ hoặc đối tượng của tính từ thích/ghét/hiểu", "particle", ["は", "を", "に", "の", "から"]],
    ["を", "", "o", "Đánh dấu tân ngữ chịu tác động trực tiếp của động từ; đọc là 'o'", "particle", ["が", "で", "に", "へ", "は"]],
    ["に", "", "ni", "Chỉ thời điểm, địa điểm tồn tại, mục đích hoặc người nhận", "particle", ["で", "へ", "から", "まで", "と"]],
    ["で", "", "de", "Chỉ nơi hành động diễn ra, phương tiện hoặc công cụ", "particle", ["に", "へ", "を", "と", "から"]],
    ["へ", "", "e", "Chỉ phương hướng di chuyển 'tới/đến'; đọc là 'e'", "particle", ["に", "で", "から", "まで", "と"]],
    ["と", "", "to", "Nghĩa là 'và' (liệt kê hết), 'cùng với' hoặc đánh dấu trích dẫn", "particle", ["や", "も", "に", "で", "から"]],
    ["も", "", "mo", "Mang nghĩa 'cũng' hoặc nhấn mạnh 'cả... đều'", "particle", ["は", "と", "や", "しか", "だけ"]],
    ["の", "", "no", "Nối hai danh từ (sở hữu 'của') hoặc danh từ hóa hành động", "particle", ["は", "が", "こと", "と", "を"]],
    ["か", "", "ka", "Đặt cuối câu để hỏi; hoặc nối các lựa chọn / câu hỏi gián tiếp", "particle", ["ですか", "かどうか", "は", "も", "ね"]],
    ["や", "", "ya", "Liệt kê một vài ví dụ tiêu biểu ('nào là A, B...')", "particle", ["と", "など", "も", "の", "か"]],
    ["から", "", "kara", "Chỉ điểm bắt đầu 'từ' hoặc nguyên nhân 'vì'", "particle", ["まで", "ので", "のに", "より", "どうして"]],
    ["まで", "", "made", "Chỉ giới hạn điểm kết thúc 'đến / cho tới'", "particle", ["から", "に", "へ", "より", "だけ"]],
    ["より", "", "yori", "Đánh dấu mốc so sánh 'hơn...'", "particle", ["一番", "ほど", "から", "まで", "どちら"]],
    ["だけ", "", "dake", "Giới hạn ở mức 'chỉ, chỉ có'", "particle", ["しか", "も", "ばかり", "ほど", "から"]],
    ["しか", "", "shika", "Chỉ có (luôn đi với động từ phủ định ～ない/ません)", "particle", ["だけ", "ばかり", "も", "ない", "ありません"]],
    ["ので", "", "node", "Nêu nguyên nhân, lý do một cách khách quan, nhẹ nhàng ('vì nên')", "particle", ["から", "のに", "し", "ため", "ても"]],
    ["のに", "", "noni", "Nối hai ý tương phản 'dù... vậy mà' hoặc chỉ công dụng 'để'", "particle", ["ので", "ても", "のに", "から", "ために"]],
    ["ながら", "", "nagara", "Hai hành động xảy ra đồng thời ('vừa... vừa...')", "particle", ["て", "し", "あとで", "まえに", "まま"]],
    ["し", "", "shi", "Liệt kê thêm lý do, đặc điểm ('vừa... lại vừa...')", "particle", ["から", "ので", "それに", "ながら", "も"]],
    ["たり", "", "tari", "Liệt kê một số hành động tiêu biểu (～たり～たりします)", "particle", ["て", "や", "し", "た", "ます"]],
    ["たら", "", "tara", "Điều kiện giả định 'nếu / sau khi'", "particle", ["ば", "なら", "と", "ても", "とき"]],
    ["なら", "", "nara", "Nêu điều kiện hoặc gợi ý theo chủ đề người nghe vừa nhắc ('nếu là...')", "particle", ["たら", "ば", "と", "ても", "の"]],
    ["ば", "", "ba", "Thể điều kiện 'nếu... thì...'", "particle", ["たら", "なら", "と", "ても", "のに"]],
    ["ても", "", "temo", "Nghịch lý 'dù... vẫn...' hoặc xin phép (～てもいい)", "particle", ["たら", "でも", "のに", "ば", "いい"]],
    ["でも", "", "demo", "Nghĩa là 'nhưng' hoặc 'dù là' (sau danh từ/tính từ な)", "particle", ["ても", "しかし", "のに", "けれど", "たら"]],
    ["です", "", "desu", "Đuôi câu lịch sự (khẳng định hiện tại/tương lai)", "aux", ["じゃありません", "でした", "ます", "だ", "でしょう"]],
    ["じゃありません", "", "ja arimasen", "Phủ định lịch sự của です ('không phải là')", "aux", ["です", "ではありません", "ない", "ません", "でした"]],
    ["ではありません", "", "dewa arimasen", "Phủ định trang trọng của です ('không phải là')", "aux", ["じゃありません", "です", "ない", "ません", "でした"]],
    ["でした", "", "deshita", "Quá khứ lịch sự của です ('đã là')", "aux", ["です", "じゃありません", "だった", "ました", "かった"]],
    ["この", "", "kono", "Này (đứng trước danh từ: cái ... này)", "question", ["その", "あの", "どの", "これ", "ここ"]],
    ["その", "", "sono", "Đó (đứng trước danh từ: cái ... đó)", "question", ["この", "あの", "どの", "それ", "そこ"]],
    ["あの", "", "ano", "Kia (đứng trước danh từ: cái ... kia)", "question", ["この", "その", "どの", "あれ", "あそこ"]],
    ["どの", "", "dono", "Nào (đứng trước danh từ: cái ... nào?)", "question", ["この", "その", "あの", "どれ", "どんな"]],
    ["そちら", "", "sochira", "Phía đó / Ngài, anh chị (cách nói lịch sự của そこ)", "question", ["こちら", "あちら", "どちら", "そこ", "それ"]],
    ["あちら", "", "achira", "Phía đằng kia (cách nói lịch sự của あそこ)", "question", ["こちら", "そちら", "どちら", "あそこ", "あれ"]],
    ["だ", "", "da", "Là (thể thông thường của です)", "aux", ["です", "だった", "じゃない", "でした", "普通形"]],
    ["だった", "", "datta", "Đã là (quá khứ thể thông thường của です)", "aux", ["だ", "でした", "じゃない", "普通形", "だった"]],
    ["だったら", "", "dattara", "Nếu là (điều kiện với danh từ / tính từ な)", "aux", ["たら", "なら", "だ", "だった", "ても"]],
    ["じゃない", "", "janai", "Không phải (phủ định thân mật của danh từ / tính từ な)", "aux", ["じゃありません", "ではない", "だ", "ない", "普通形"]],
    ["ではない", "", "dewa nai", "Không phải (phủ định dạng ngắn trang trọng hơn じゃない)", "aux", ["ではありません", "じゃない", "じゃありません", "だ", "ない"]],
    ["ない", "", "nai", "Không (đuôi phủ định dạng ngắn của động từ / tính từ い)", "aux", ["ません", "ないで", "なかった", "なく", "普通形"]],
    ["ないで", "", "naide", "Không làm gì mà... / Đừng làm (～ないでください)", "aux", ["ないでください", "ない", "て", "ずに", "なくて"]],
    ["なかった", "", "nakatta", "Đã không (quá khứ phủ định thể thông thường)", "aux", ["ない", "ませんでした", "だ", "た", "普通形"]],
    ["て", "", "te", "Đuôi thể て dùng để nối động từ, yêu cầu hoặc miêu tả trạng thái", "aux", ["てください", "ています", "ても", "てから", "た"]],
    ["た", "", "ta", "Đuôi thể quá khứ / hoàn thành (thể thông thường)", "aux", ["ました", "ない", "たり", "たら", "普通形"]],
    ["る", "", "ru", "Đuôi động từ thể từ điển (nguyên thể)", "aux", ["ます", "ない", "た", "て", "普通形"]],
    ["い", "", "i", "Đuôi đặc trưng của tính từ nhóm い", "aux", ["くない", "かった", "くて", "な", "く"]],
    ["な", "", "na", "Trợ từ nối tính từ な với danh từ (hoặc đuôi cấm đoán sau Vる)", "particle", ["に", "い", "だ", "禁止形", "です"]],
    ["く", "", "ku", "Biến tính từ い thành phó từ bổ nghĩa cho động từ (～くします/なります)", "aux", ["い", "くなる", "くする", "くて", "くない"]],
    ["よ", "", "yo", "Trợ từ cuối câu nhấn mạnh thông tin mới, nhắc nhở nhẹ", "particle", ["ね", "か", "です", "ます", "かな"]],
    ["ね", "", "ne", "Trợ từ cuối câu xác nhận, đồng cảm ('nhỉ, nhé')", "particle", ["よ", "か", "でしょう", "です", "ます"]],
    ["けど", "", "kedo", "Nhưng, tuy nhiên (dạng thân mật của けれど)", "conjunction", ["が", "でも", "しかし", "のに", "けれど"]],
    ["けれど", "", "keredo", "Nhưng, tuy nhiên (văn nói lịch sự vừa phải)", "conjunction", ["けど", "が", "でも", "しかし", "のに"]],
    ["んです", "", "ndesu", "Giải thích nguyên nhân, hoàn cảnh hoặc nhấn mạnh (～んです)", "aux", ["んですか", "のです", "から", "ので", "です"]],
    ["んですか", "", "ndesu ka", "Hỏi lý do, xác nhận tình huống ('vậy à? / sao lại thế?')", "aux", ["んです", "のですか", "か", "どうして", "なぜ"]],
    ["のです", "", "no desu", "Giải thích nguyên nhân, hoàn cảnh (dạng đầy đủ của ～んです)", "aux", ["んです", "のですか", "ので", "から", "です"]],
    ["のですか", "", "no desu ka", "Hỏi lý do hoặc xác nhận sự việc (dạng đầy đủ của ～んですか)", "aux", ["んですか", "のです", "か", "どうして", "なぜ"]],
    ["てはいけません", "", "te wa ikemasen", "Không được phép làm, bị cấm (Vて + はいけません)", "aux", ["てもいい", "ないでください", "禁止形", "ください", "だめ"]],
    ["はいけません", "", "wa ikemasen", "Không được phép (cấu trúc cấm đoán ～てはいけません)", "aux", ["てはいけません", "てもいい", "だめ", "禁止形", "ください"]],
    ["なければなりません", "", "nakereba narimasen", "Phải làm gì (nghĩa vụ bắt buộc: Vない + ければなりません)", "aux", ["なくてもいい", "ないでください", "てはいけません", "ない", "はず"]],
    ["なければならない", "", "nakereba naranai", "Phải làm gì (dạng ngắn của ～なければなりません)", "aux", ["なければなりません", "なくてもいい", "ない", "普通形", "はず"]],
    ["ないでください", "", "naide kudasai", "Xin đừng làm (Vない + でください)", "aux", ["ください", "てはいけません", "なければなりません", "ないで", "禁止形"]],
    ["ていただけませんか", "", "te itadakemasen ka", "Nhờ vả rất lịch sự ('anh/chị có thể ... giúp tôi được không?')", "aux", ["ください", "てくれます", "てもらいます", "ましょうか", "お願いします"]],
    ["いただけませんか", "", "itadakemasen ka", "Có thể giúp tôi được không? (cách nhờ lịch sự)", "aux", ["ていただけませんか", "ください", "もらう", "くれる", "お願いします"]],
    ["ています", "", "te imasu", "Đang diễn ra hoặc trạng thái kéo dài (Vて + います)", "aux", ["ていました", "います", "てあります", "てしまう", "ます"]],
    ["ていました", "", "te imashita", "Đã đang làm / từng trong trạng thái (quá khứ của ～ています)", "aux", ["ています", "います", "ました", "ていた", "あります"]],
    ["ていますか", "", "te imasu ka", "Đang làm ... phải không? / Đã có trạng thái ... chưa?", "aux", ["ています", "います", "か", "ます", "ありません"]],
    ["てくれます", "", "te kuremasu", "Ai đó làm giúp mình (hướng về phía người nói)", "aux", ["てくれました", "てもらいます", "てあげます", "くれる", "ていただけませんか"]],
    ["てくれました", "", "te kuremashita", "Ai đó đã làm giúp mình (quá khứ của ～てくれます)", "aux", ["てくれます", "てもらいました", "くれる", "ました", "てあげます"]],
    ["てもらいます", "", "te moraimasu", "Nhờ / nhận được việc ai đó làm giúp cho mình", "aux", ["てもらいました", "てくれます", "てあげます", "もらう", "ていただけませんか"]],
    ["てもらいました", "", "te moraimashita", "Đã nhờ / được ai đó làm giúp (quá khứ của ～てもらいます)", "aux", ["てもらいます", "てくれました", "もらう", "ました", "てくれます"]],
    ["てあります", "", "te arimasu", "Đã được làm sẵn và trạng thái vẫn còn đó (tha động từ)", "aux", ["ておきます", "ています", "あります", "と書いてあります", "ます"]],
    ["ておきます", "", "te okimasu", "Làm chuẩn bị sẵn trước cho việc sau (Vて + おきます)", "aux", ["てあります", "ています", "ます", "まえに", "準備"]],
    ["ていただきました", "", "te itadakimashita", "Đã được người trên làm giúp (khiêm nhường ngữ)", "aux", ["てくれました", "てもらいました", "ていただけませんか", "ました", "てあげます"]],
    ["てから", "", "te kara", "Sau khi làm xong việc trước rồi mới làm tiếp (Vて + から)", "particle", ["あとで", "まえに", "から", "て", "とき"]],
    ["ていません", "", "te imasen", "Vẫn chưa làm hoặc hiện tại không đang làm (～ていません)", "aux", ["ています", "まだ", "ていました", "ません", "います"]],
    ["てください", "", "te kudasai", "Yêu cầu lịch sự 'xin hãy...' (Vて + ください)", "aux", ["ください", "ないでください", "て", "ましょうか", "てくれます"]],
    ["てもいいですか", "", "te mo ii desu ka", "Xin phép lịch sự ('tôi làm ... có được không?')", "aux", ["てもいい", "でもいいです", "てはいけません", "いい", "か"]],
    ["でもいいです", "", "de mo ii desu", "Cho phép làm (sau động từ biến âm で như 脱いで)", "aux", ["てもいいですか", "てはいけません", "ても", "いい", "です"]],
    ["ないです", "", "nai desu", "Không (phủ định lịch sự nhẹ của tính từ い: ～くないです)", "aux", ["くないです", "ありません", "ない", "ません", "です"]],
    ["くないです", "", "kunai desu", "Không... (phủ định lịch sự của tính từ い)", "aux", ["くない", "くありません", "ないです", "かった", "いい"]],
    ["かった", "", "katta", "Quá khứ dạng ngắn của tính từ い ('đã...')", "aux", ["かったです", "くない", "かったら", "た", "い"]],
    ["かったです", "", "katta desu", "Quá khứ lịch sự của tính từ い ('đã...')", "aux", ["かった", "くないです", "でした", "い", "です"]],
    ["かったら", "", "kattara", "Nếu... (điều kiện của tính từ い: Aかったら)", "aux", ["たら", "ければ", "なら", "かった", "ても"]],
    ["くて", "", "kute", "Dạng nối tính từ い ('vừa... vừa...' hoặc nguyên nhân)", "aux", ["い", "て", "で", "くない", "かった"]],
    ["ければ", "", "kereba", "Nếu... (điều kiện dạng ば của tính từ い / ～なければ)", "aux", ["ば", "たら", "なら", "なければなりません", "いい"]],
    ["がほしいです", "", "ga hoshii desu", "Muốn có (danh từ + がほしいです)", "aux", ["ほしい", "たいです", "が", "もらいます", "あります"]],
    ["たいです", "", "tai desu", "Muốn làm gì (Vます-stem + たいです)", "aux", ["たい", "がほしいです", "ます", "ましょう", "ません"]],
    ["ましたか", "", "mashita ka", "Câu hỏi quá khứ lịch sự ('đã ... chưa?')", "aux", ["ました", "ませんでした", "ます", "か", "た"]],
    ["たことがあります", "", "ta koto ga arimasu", "Đã từng có trải nghiệm làm gì (Vた + ことがあります)", "aux", ["ことがあります", "こと", "あります", "た", "前に"]],
    ["ことがあります", "", "koto ga arimasu", "Đã từng làm (sau Vた) hoặc thỉnh thoảng có lúc (sau Vる)", "aux", ["たことがあります", "ことができます", "こと", "あります", "ます"]],
    ["ことができます", "", "koto ga dekimasu", "Có thể làm việc gì (Vる + ことができます)", "aux", ["できます", "こと", "可能形", "が", "ます"]],
    ["ことです", "", "koto desu", "Danh từ hóa hành động làm vị ngữ (Sở thích là việc...)", "aux", ["こと", "ことができます", "たことがあります", "の", "です"]],
    ["たばかり", "", "ta bakari", "Vừa mới làm xong (cảm nhận chủ quan còn mới)", "aux", ["ばかり", "ところです", "た", "ところ", "もう"]],
    ["ところです", "", "tokoro desu", "Sắp làm / Đang làm / Vừa làm xong (tùy thể của V trước ところ)", "aux", ["ところ", "たばかり", "ています", "です", "ばかり"]],
    ["たとき", "", "ta toki", "Khi đã làm / sau khi làm (Vた + とき)", "aux", ["とき", "まえに", "あとで", "たら", "と"]],
    ["だり", "", "dari", "Liệt kê hành động tiêu biểu (sau động từ âm đục như 読んだ)", "particle", ["たり", "たりします", "し", "て", "や"]],
    ["たりします", "", "tari shimasu", "Làm các việc như là... (Vたり Vたりします)", "aux", ["たり", "だり", "します", "し", "ます"]],
    ["のほうが", "", "no hou ga", "Đánh dấu vế nổi trội hơn trong câu so sánh (Aより Bのほうが)", "particle", ["より", "ほう", "一番", "どちら", "が"]],
    ["と言いました", "", "to iimashita", "Đã nói rằng... (trích dẫn lời nói)", "aux", ["と言っていました", "と思います", "と", "言う", "ました"]],
    ["と言っていました", "", "to itte imashita", "Đã nói / dặn rằng... (trích dẫn lại thông tin)", "aux", ["と言いました", "と書いてあります", "と", "います", "ました"]],
    ["と書いてあります", "", "to kaite arimasu", "Có viết/ghi rằng... (trên biển báo, văn bản)", "aux", ["てあります", "と言っていました", "と", "書く", "あります"]],
    ["させます", "", "sasemasu", "Thể sai khiến ('cho phép / bảo ai làm gì')", "aux", ["させてください", "使役形", "られます", "ます", "に"]],
    ["させてください", "", "sasete kudasai", "Xin hãy cho phép tôi làm... (V使役て + ください)", "aux", ["させます", "せてください", "使役形", "ください", "お願いします"]],
    ["せてください", "", "sete kudasai", "Xin hãy cho phép tôi làm... (đuôi sai khiến nhóm I + てください)", "aux", ["させてください", "させます", "使役形", "ください", "お願いします"]],
    ["れます", "", "remasu", "Đuôi thể bị động hoặc khả năng của động từ nhóm I", "aux", ["れました", "られます", "によって", "ます", "に"]],
    ["れました", "", "remashita", "Quá khứ thể bị động / khả năng của động từ nhóm I", "aux", ["れます", "られました", "によって", "ました", "に"]],
    ["られます", "", "raremasu", "Thể bị động hoặc thể khả năng / tôn kính của động từ nhóm II", "aux", ["られました", "られる", "れます", "自動詞", "によって"]],
    ["られました", "", "raremashita", "Quá khứ thể bị động / khả năng của động từ nhóm II", "aux", ["られます", "れました", "によって", "ました", "自動詞"]],
    ["そう", "", "sou", "Trông có vẻ (sau gốc V/A) hoặc Nghe nói rằng (sau 普通形)", "aux", ["そうです", "そうな", "そうに", "ようです", "みたい"]],
    ["になります", "", "ni narimasu", "Trở thành / hoặc đuôi kính ngữ tôn trọng (お + Vます-stem + になります)", "aux", ["お", "尊敬語", "なる", "します", "ます"]],
    ["します", "", "shimasu", "Làm (lịch sự của する) / hoặc đuôi khiêm nhường (お/ご + V + します)", "aux", ["する", "お", "ご", "謙譲語", "ます"]],
    ["つもりです", "", "tsumori desu", "Dự định, có ý định làm gì (Vる/Vない + つもりです)", "aux", ["ようと思っています", "予定", "意向形", "です", "つもり"]],
    ["ようと思っています", "", "you to omotte imasu", "Đang dự định làm (thể ý hướng + と思っています)", "aux", ["と思っています", "つもりです", "意向形", "思う", "ます"]],
    ["はずです", "", "hazu desu", "Chắc hẳn là (suy đoán có căn cứ)", "aux", ["はず", "かもしれません", "でしょう", "ようです", "そうです"]],
    ["どうか", "", "dou ka", "Có hay không (trong câu hỏi gián tiếp ～かどうか)", "particle", ["かどうか", "か", "どう", "疑問詞", "ですか"]],
    ["かどうか", "", "ka dou ka", "Có hay không (nối câu hỏi có/không vào câu lớn)", "particle", ["どうか", "か", "疑問詞", "質問", "ます"]],
    ["何時に", "", "nanji ni", "Vào lúc mấy giờ (câu hỏi thời điểm)", "question", ["何時", "に", "か", "いつ", "時間"]],
    ["てしまう", "", "te shimau", "Làm xong hoàn toàn hoặc lỡ làm điều gì đó (thể ngắn)", "aux", ["てしまいます", "てしまいました", "ちゃいます", "ちゃいました", "しまう"]],
    ["てしまいます", "", "te shimaimasu", "Làm xong hoàn toàn hoặc lỡ làm mất (～てしまいます)", "aux", ["てしまいました", "ちゃいます", "ちゃいました", "しまう", "ます"]],
    ["てしまいました", "", "te shimaimashita", "Đã hoàn tất hoặc đã lỡ làm mất (quá khứ của ～てしまいます)", "aux", ["てしまいます", "ちゃいました", "ました", "しまう", "てしまう"]],
    ["ちゃいます", "", "chaimasu", "Làm xong / lỡ làm (dạng nói gọn của ～てしまいます)", "aux", ["ちゃいました", "てしまいます", "てしまいました", "ます", "しまう"]],
    ["ちゃいました", "", "chaimashita", "Đã lỡ / đã làm xong (dạng nói gọn của ～てしまいます)", "aux", ["ちゃいます", "てしまいました", "てしまいます", "ました", "しまう"]],
    ["たほうがいい", "", "ta hou ga ii", "Nên làm gì (khuyên nhủ tích cực: Vた + ほうがいい)", "aux", ["ないほうがいい", "ほう", "いい", "たら", "ば"]],
    ["ないほうがいい", "", "nai hou ga ii", "Không nên làm gì (khuyên nhủ tránh làm: Vない + ほうがいい)", "aux", ["たほうがいい", "ほう", "ないでください", "いい", "ない"]],
    ["ほう", "", "hou", "Phía / hướng / lựa chọn so sánh (～のほうがいい)", "noun", ["たほうがいい", "ないほうがいい", "より", "どちら", "一番"]],
    ["かもしれません", "", "kamoshiremasen", "Có lẽ, biết đâu chừng (khả năng ~50%)", "aux", ["かもしれない", "でしょう", "はずです", "そうです", "と思います"]],
    ["かもしれない", "", "kamoshirenai", "Có lẽ (dạng ngắn của ～かもしれません)", "aux", ["かもしれません", "でしょう", "はず", "普通形", "と思います"]],
    ["と思います", "", "to omoimasu", "Tôi nghĩ rằng... (nêu ý kiến cá nhân)", "aux", ["と思っています", "思う", "でしょう", "かもしれません", "と"]],
    ["と思っています", "", "to omotte imasu", "Đang dự định / đang nghĩ rằng (V意向形 + と思っています)", "aux", ["と思います", "思う", "つもり", "予定", "います"]],
    ["まま", "", "mama", "Giữ nguyên trạng thái như vậy (Vた/Nの + まま)", "noun", ["とおりに", "ながら", "ば", "てあります", "状態"]],
    ["によって", "", "ni yotte", "Bởi (tác nhân câu bị động) hoặc Tùy theo / Nhờ vào", "particle", ["られます", "から", "で", "に", "自動詞"]],
    ["どうやって", "", "douyatte", "Làm bằng cách nào, làm thế nào?", "question", ["どう", "どんな", "どこ", "なぜ", "どうして"]],
    ["お", "", "o", "Tiền tố kính ngữ / lịch sự đặt trước danh từ hoặc gốc động từ", "aux", ["ご", "尊敬語", "謙譲語", "お帰り", "お持ち"]],
    ["ご", "", "go", "Tiền tố kính ngữ / lịch sự đặt trước danh từ gốc Hán", "aux", ["お", "尊敬語", "謙譲語", "ご連絡", "ます"]],
    ["おもう", "思う", "omou", "Nghĩ, cho rằng (～と思います)", "verb", ["と思います", "と思っています", "考える", "気持ち", "意見"]],
    ["なる", "", "naru", "Trở nên, trở thành (Aくなる / Nになる / ～ようになる)", "verb", ["く", "ように", "お帰り", "する", "あります"]],
    ["くれる", "", "kureru", "Cho tôi / làm giúp cho tôi (hướng về người nói)", "verb", ["てくれます", "もらう", "あげる", "くださる", "私"]],
    ["ちがう", "違う", "chigau", "Khác, nhầm, sai rồi", "verb", ["同じ", "間違う", "まちがう", "いいえ", "そうです"]],
    ["だす", "出す", "dasu", "Nộp (bài/đơn), gửi (thư), lấy ra", "verb", ["出る", "申込書", "手紙", "宿題", "渡す"]],
    ["こむ", "混む", "komu", "Đông đúc, tắc nghẽn (đường, tàu)", "verb", ["込む", "道", "電車", "車", "多い"]],
    ["えいが", "映画", "eiga", "Phim điện ảnh", "noun", ["映画館", "見る", "テレビ", "おもしろい", "音楽"]],
    ["はやい", "速い", "hayai", "Nhanh (tốc độ)", "adj_i", ["早い", "遅い", "電車", "車", "走る"]],
    ["テスト", "", "tesuto", "Bài kiểm tra, kỳ thi", "noun", ["試験", "勉強", "問題", "難しい", "簡単"]],
    ["ぎもんし", "疑問詞", "gimonshi", "Từ nghi vấn (だれ, なに, どこ, いつ, どう...)", "grammar_term", ["か", "かどうか", "だれ", "なに", "どこ"]],
    ["ます", "", "masu", "Đuôi động từ thể lịch sự (hiện tại/tương lai)", "aux", ["ません", "ました", "ませんでした", "ましょう", "です"]],
    ["ません", "", "masen", "Phủ định lịch sự của động từ ('không...')", "aux", ["ます", "ませんでした", "ない", "ませんか", "じゃありません"]],
    ["ました", "", "mashita", "Quá khứ lịch sự của động từ ('đã...')", "aux", ["ます", "ませんでした", "た", "でした", "もう"]],
    ["ませんでした", "", "masen deshita", "Quá khứ phủ định lịch sự của động từ ('đã không...')", "aux", ["ません", "ました", "なかった", "ます", "でした"]],
    ["ましょう", "", "mashou", "Đề nghị cùng làm hoặc đề nghị giúp ('cùng... nhé')", "aux", ["ませんか", "ましょうか", "ます", "たい", "よう"]],
    ["ましょうか", "", "mashou ka", "Chủ động đề nghị làm giúp ('để tôi... giúp nhé?')", "aux", ["ましょう", "ませんか", "ください", "てあげます", "ます"]],
    ["ませんか", "", "masen ka", "Lời mời, rủ rê nhẹ nhàng ('làm... cùng không?')", "aux", ["ましょう", "ましょうか", "ません", "ます", "ください"]],
    ["でしょう", "", "deshou", "Phỏng đoán tương đối chắc hoặc xác nhận nhẹ ('chắc là / nhỉ')", "aux", ["かもしれません", "はずです", "と思います", "です", "そうです"]],
    ["ください", "", "kudasai", "Yêu cầu lịch sự 'xin hãy...' (Vて + ください)", "aux", ["ないでください", "ていただけませんか", "ましょう", "てください", "お願いします"]],
    ["あります", "", "arimasu", "Có, tồn tại (dùng cho đồ vật, cây cối, sự việc)", "verb", ["います", "ある", "ない", "ありました", "てあります"]],
    ["います", "", "imasu", "Có, tồn tại (dùng cho người, động vật) hoặc đang diễn ra (Vています)", "verb", ["あります", "いる", "いない", "いました", "ています"]],
    ["こと", "", "koto", "Danh từ hóa hành động (～ことができます / ～ことがあります)", "noun", ["の", "もの", "とき", "ため", "ところ"]],
    ["とき", "時", "toki", "Khi, lúc (Vる/Vた/Nの + とき)", "noun", ["まえに", "あとで", "ながら", "ところ", "時間"]],
    ["まえに", "前に", "mae ni", "Trước khi (Vる / Nの + 前に)", "noun", ["あとで", "とき", "ながら", "から", "まで"]],
    ["あとで", "後で", "ato de", "Sau khi (Vた / Nの + あとで)", "noun", ["まえに", "とき", "てから", "それから", "ながら"]],
    ["ほしい", "欲しい", "hoshii", "Muốn có (danh từ + がほしいです)", "adj_i", ["たい", "ほしいです", "すき", "いる", "もらう"]],
    ["たい", "", "tai", "Muốn làm (Vます-stem + たいです)", "aux", ["ほしい", "つもり", "よう", "ます", "ほしい"]],
    ["はず", "", "hazu", "Chắc hẳn là (phán đoán có căn cứ)", "noun", ["でしょう", "かもしれません", "そうです", "ようです", "場合"]],
    ["ところ", "所", "tokoro", "Chỗ; hoặc giai đoạn hành động (sắp / đang / vừa xong)", "noun", ["ばかり", "まえに", "あとで", "とき", "ばしょ"]],
    ["ばかり", "", "bakari", "Vừa mới làm xong (theo cảm nhận của người nói) hoặc 'toàn là'", "particle", ["ところ", "だけ", "しか", "もう", "たった今"]],
    ["そうです", "", "sou desu", "Trông có vẻ (sau gốc V/A) hoặc Nghe nói rằng (sau 普通形)", "aux", ["ようです", "みたいです", "でしょう", "かもしれません", "はず"]],
    ["そうな", "", "sou na", "Trông có vẻ (dùng bổ nghĩa trước danh từ: そうな + N)", "aux", ["そうです", "そうに", "ようです", "みたい", "らしい"]],
    ["そうに", "", "sou ni", "Trông có vẻ (dùng bổ nghĩa cho động từ: そうに + V)", "aux", ["そうです", "そうな", "ようです", "みたい", "く"]],
    ["ようです", "", "you desu", "Hình như là (suy đoán dựa trên dấu hiệu)", "aux", ["そうです", "みたいです", "はず", "でしょう", "かもしれません"]],
    ["みたい", "", "mitai", "Giống như, hình như là (dùng trong văn nói)", "adj_na", ["ようです", "そうです", "らしい", "と", "よう"]],
    ["ために", "", "tame ni", "Vì, để nhằm mục đích (Vる/Nの + ために)", "noun", ["ように", "のに", "から", "ので", "目的"]],
    ["ように", "", "you ni", "Để đạt mục tiêu / như là / cố gắng (～ようになる/する)", "aux", ["ために", "とおりに", "ようです", "ようにします", "ようになります"]],
    ["とおりに", "", "toori ni", "Đúng theo như (hướng dẫn, lời nói, mẫu)", "noun", ["ように", "ために", "まま", "あとで", "じゅんばん"]],
    ["日本語", "日本語", "Nihongo", "Tiếng Nhật", "noun", ["日本", "日本人", "英語", "中国", "漢字"]],
    ["漢字", "漢字", "kanji", "Chữ Hán (Kanji)", "noun", ["日本語", "ひらがな", "カタカナ", "文字", "読む"]],
    ["富士山", "富士山", "Fujisan", "Núi Phú Sĩ", "proper", ["山", "日本", "登る", "高い", "きれい"]],
    ["東京", "東京", "Toukyou", "Tokyo (thủ đô Nhật Bản)", "proper", ["日本", "京都", "町", "駅", "電車"]],
    ["京都", "京都", "Kyouto", "Kyoto (cố đô Nhật Bản)", "proper", ["日本", "東京", "お寺", "秋", "観光"]],
    ["田中", "田中", "Tanaka", "Tanaka (họ người Nhật phổ biến)", "proper", ["さん", "先生", "友だち", "会社員", "学生"]],
    ["ミン", "", "Min", "Minh (tên riêng)", "proper", ["さん", "学生", "友だち", "わたし", "あなた"]],
    ["さん", "", "san", "Anh / Chị / Bạn (hậu tố lịch sự sau tên người)", "noun", ["ちゃん", "くん", "先生", "名前", "人"]],
    ["普通形", "普通形", "futsuukei", "Thể thông thường (dạng ngắn thân mật trong tiếng Nhật)", "grammar_term", ["意向形", "可能形", "命令形", "禁止形", "使役形"]],
    ["意向形", "意向形", "ikoukei", "Thể ý hướng (dùng để rủ hoặc nêu dự định ～ようと思っています)", "grammar_term", ["普通形", "可能形", "つもり", "予定", "ましょう"]],
    ["可能形", "可能形", "kanoukei", "Thể khả năng (có thể làm được việc gì)", "grammar_term", ["普通形", "できます", "見えます", "聞こえます", "こと"]],
    ["自動詞", "自動詞", "jidoushi", "Tự động từ (diễn tả sự việc tự xảy ra, thường đi với が)", "grammar_term", ["他動詞", "が", "開く", "閉まる", "壊れる"]],
    ["他動詞", "他動詞", "tadoushi", "Tha động từ (hành động tác động có chủ ý, thường đi với を)", "grammar_term", ["自動詞", "を", "開ける", "閉める", "壊す"]],
    ["命令形", "命令形", "meireikei", "Thể mệnh lệnh trực tiếp ('hãy làm!')", "grammar_term", ["禁止形", "ください", "普通形", "使役形", "ないで"]],
    ["禁止形", "禁止形", "kinshikei", "Thể cấm đoán trực tiếp ('cấm làm!': Vる + な)", "grammar_term", ["命令形", "てはいけません", "禁止", "ないで", "普通形"]],
    ["使役形", "使役形", "shiekikei", "Thể sai khiến (cho phép hoặc yêu cầu/bắt ai làm gì)", "grammar_term", ["尊敬語", "謙譲語", "普通形", "ください", "もらう"]],
    ["尊敬語", "尊敬語", "sonkeigo", "Kính ngữ tôn trọng (nâng hành động của người nghe/người trên)", "grammar_term", ["謙譲語", "いらっしゃる", "おっしゃる", "召し上がる", "ご覧になる"]],
    ["謙譲語", "謙譲語", "kenjougo", "Khiêm nhường ngữ (hạ mình để tôn trọng đối phương)", "grammar_term", ["尊敬語", "うかがう", "いたす", "拝見", "申し上げる"]],
    ["みがく", "磨く", "migaku", "Đánh (răng), chải, mài giũa", "verb", ["歯", "歯ブラシ", "歯磨き粉", "洗う", "朝"]],
    ["お帰り", "お帰り", "okaeri", "Việc trở về (dạng lịch sự trong お帰りになります)", "noun", ["帰る", "尊敬語", "お宅", "家", "ただいま"]],
    ["お持ち", "お持ち", "omochi", "Việc mang cầm (dạng khiêm nhường trong お持ちします)", "noun", ["持つ", "謙譲語", "荷物", "資料", "手"]],
    ["申込書", "申込書", "moushikomisho", "Đơn đăng ký, phiếu đăng ký", "noun", ["申し込む", "申し込み", "書き方", "書く", "確認"]],
    ["七時", "七時", "shichi-ji", "7 giờ", "time", ["いま", "毎朝", "起きる", "何時", "時間"]],
    ["九時", "九時", "ku-ji", "9 giờ", "time", ["十時", "会議", "から", "まで", "何時"]],
    ["十時", "十時", "juu-ji", "10 giờ", "time", ["九時", "時間", "半分", "から", "まで"]],
    ["三人", "三人", "sannin", "Ba người", "num", ["ひとり", "ふたり", "何人", "学生", "人"]],
    ["二匹", "二匹", "nihiki", "Hai con (động vật nhỏ)", "num", ["犬", "猫", "何匹", "いる", "庭"]],
    ["二回", "二回", "nikai", "Hai lần", "num", ["一週間", "一回", "何回", "一度", "毎日"]],
    ["一週間", "一週間", "isshuukan", "Một tuần lễ", "time", ["先週", "今週", "来週", "週末", "二回"]],
    ["百年", "百年", "hyaku-nen", "Một trăm năm", "time", ["百", "今年", "去年", "来年", "建てる"]],
    ["三十分", "三十分", "sanjuppun", "Ba mươi phút", "time", ["半分", "時間", "毎晩", "勉強", "何分"]],
    ["勉強", "勉強", "benkyou", "Việc học tập", "noun", ["学校", "学生", "宿題", "試験", "日本語"]],
    ["結婚", "結婚", "kekkon", "Việc kết hôn", "noun", ["家族", "奥さん", "ご主人", "する", "お祝い"]],
    ["掃除", "掃除", "souji", "Việc dọn dẹp", "noun", ["掃除機", "部屋", "片付ける", "窓", "洗う"]],
    ["写真", "写真", "shashin", "Bức ảnh", "noun", ["撮る", "カメラ", "思い出", "見る", "旅行"]],
    ["ボタン", "", "botan", "Cái nút bấm, cúc áo", "noun", ["押す", "ドア", "開く", "閉める", "引く"]],
    ["円", "円", "en", "Yên Nhật (đơn vị tiền tệ)", "num", ["いくら", "お金", "財布", "銀行", "高い"]],
    ["人", "人", "hito", "Người", "noun", ["男の人", "女の人", "あの人", "ひとり", "ふたり"]]
  ];

  var grammarWordLookup = Object.create(null);
  var grammarSurfaceMap = Object.create(null);
  var grammarSingleKanjiMap = Object.create(null);
  var grammarMaxSurfaceLen = 1;

  function registerGrammarSurface(surface, key, overwrite) {
    if (!surface || surface.indexOf("~") >= 0 || surface.indexOf("～") >= 0) return;
    if (!grammarSurfaceMap[surface] || overwrite) {
      grammarSurfaceMap[surface] = key;
      if (surface.length > grammarMaxSurfaceLen) grammarMaxSurfaceLen = surface.length;
    }
  }

  function addVerbConjugations(baseJp, baseKana, key) {
    var forms = [];
    if (!baseJp || baseJp.indexOf("~") >= 0) return;
    var godanRuExceptions = ["かえる", "はいる", "はしる", "しる", "きる", "しゃべる", "すべる", "へる", "いる", "あせる", "かえ"];
    var honorificIrregular = {
      "いらっしゃる": "いらっしゃい",
      "おっしゃる": "おっしゃい",
      "なさる": "なさい",
      "くださる": "ください",
      "ござる": "ござい"
    };
    var isSuru = baseKana === "する" || baseKana.endsWith("する");
    var isKuru = baseKana === "くる" || baseKana === "来る";
    var isIchidan = !isSuru && !isKuru && !honorificIrregular[baseKana] && baseKana.endsWith("る") && baseKana.length >= 2 &&
      "えけせてねへめれげぜでべぺいきしちにひみりぎじぢびぴ".indexOf(baseKana.charAt(baseKana.length - 2)) >= 0 &&
      godanRuExceptions.indexOf(baseKana) < 0;

    if (honorificIrregular[baseKana]) {
      var hStem = baseJp.slice(0, -baseKana.length) + honorificIrregular[baseKana];
      forms = [hStem + "ます", hStem + "ませんか", hStem + "ません", hStem + "ました", hStem + "ませんでした"];
    } else if (baseKana === "する") {
      forms = ["し", "します", "しません", "しました", "しませんでした", "して", "した", "しない", "しなかった", "しなければ", "しよう", "しろ", "できる", "でき", "できます", "される", "させる", "させ", "させて"];
    } else if (isSuru) {
      var sStem = baseJp.slice(0, -2);
      ["し", "します", "しません", "しました", "しませんでした", "して", "した", "しない", "しなかった", "しなければ", "しよう", "できる", "できます", "され", "させ"].forEach(function (suf) {
        forms.push(sStem + suf);
      });
    } else if (isKuru) {
      var kStem = baseJp.slice(0, -1);
      var isKanjiKuru = baseJp.charAt(0) === "来";
      if (isKanjiKuru) {
        forms = ["来", "来ます", "来ません", "来ました", "来ませんでした", "来て", "来た", "来たら", "来たり", "来ない", "来なかった", "来なければ", "来よう", "来られる", "来させる"];
      } else {
        forms = [kStem + "ます", kStem + "ません", kStem + "ました", kStem + "ませんでした", kStem + "て", kStem + "た", kStem + "たら", kStem + "たり", "こない", "こなかった", "こなければ", "こよう"];
      }
    } else if (isIchidan) {
      var iStem = baseJp.slice(0, -1);
      ["ます", "ません", "ました", "ませんでした", "て", "た", "たら", "たり", "ない", "なかった", "なければ", "たい", "たいです", "よう", "られる", "られます", "られ", "られました", "させる", "させます", "させ", "させて", "れば", "ろ", "ながら", "すぎる", "すぎます", "すぎました", "やすい", "にくい", "ています", "ていました", "ていません", "ている", "ていた", "ていない", "ておく", "てある", "てしまう", "てしまいます", "てしまいました"].forEach(function (suf) {
        forms.push(iStem + suf);
      });
      if (iStem.length >= 1) forms.push(iStem);
    } else {
      var last = baseJp.slice(-1);
      var gStem = baseJp.slice(0, -1);
      var map = {
        "う": { i: "い", a: "わ", te: "って", ta: "った", e: "え", o: "おう" },
        "く": { i: "き", a: "か", te: "いて", ta: "いた", e: "け", o: "こう" },
        "ぐ": { i: "ぎ", a: "が", te: "いで", ta: "いだ", e: "げ", o: "ごう" },
        "す": { i: "し", a: "さ", te: "して", ta: "した", e: "せ", o: "そう" },
        "つ": { i: "ち", a: "た", te: "って", ta: "った", e: "て", o: "とう" },
        "ぬ": { i: "に", a: "な", te: "んで", ta: "んだ", e: "ね", o: "のう" },
        "ぶ": { i: "び", a: "ば", te: "んで", ta: "んだ", e: "べ", o: "ぼう" },
        "む": { i: "み", a: "ま", te: "んで", ta: "んだ", e: "め", o: "もう" },
        "る": { i: "り", a: "ら", te: "って", ta: "った", e: "れ", o: "ろう" }
      };
      var row = map[last];
      if (row) {
        if (baseKana === "いく" || baseKana === "行く") {
          row = { i: "き", a: "か", te: "って", ta: "った", e: "け", o: "こう" };
        }
        [row.i + "ます", row.i + "ません", row.i + "ました", row.i + "ませんでした", row.i + "たい", row.i + "たいです", row.i + "ながら", row.i + "すぎる", row.i + "すぎます", row.i + "すぎました", row.i + "やすい", row.i + "にくい",
          row.te, row.ta, row.ta + "ら", row.ta + "り", row.te + "います", row.te + "いました", row.te + "いません", row.te + "いる", row.te + "いた", row.te + "いない",
          row.a + "ない", row.a + "なかった", row.a + "なければ", row.a + "れる", row.a + "れます", row.a + "れました", row.a + "せる", row.a + "せます", row.a + "せて",
          row.e + "ば", row.e + "る", row.e, row.o].forEach(function (f) {
          forms.push(gStem + f);
        });
        if (gStem.length >= 1) forms.push(gStem + row.i);
      }
    }
    forms.forEach(function (f) {
      registerGrammarSurface(f, key, false);
    });
  }

  function addAdjIConjugations(baseJp, baseKana, key) {
    if (!baseJp || !baseJp.endsWith("い") || baseJp.length < 2) return;
    if (baseKana === "いい" || baseKana === "良い") {
      ["よく", "よかった", "よくない", "よくなかった"].forEach(function (f) {
        registerGrammarSurface(f, key, false);
      });
      return;
    }
    var stem = baseJp.slice(0, -1);
    ["く", "くない", "くないです", "かった", "かったです", "くなかった", "くて", "ければ", "そう", "さ"].forEach(function (suf) {
      registerGrammarSurface(stem + suf, key, false);
    });
  }

  (function buildGrammarWordIndex() {
    ALL_WORDS.forEach(function (word) {
      grammarWordLookup[word.id] = word;
      if (word.j) registerGrammarSurface(word.j, word.id, true);
      if (word.k) registerGrammarSurface(word.k, word.id, !grammarSurfaceMap[word.k]);
      if (word.pos === "verb") {
        if (word.j) addVerbConjugations(word.j, word.k, word.id);
        addVerbConjugations(word.k, word.k, word.id);
      } else if (word.pos === "adj_i") {
        if (word.j) addAdjIConjugations(word.j, word.k, word.id);
        addAdjIConjugations(word.k, word.k, word.id);
      }
      if (word.j) {
        for (var ci = 0; ci < word.j.length; ci++) {
          var ch = word.j.charAt(ci);
          if (/[\u4e00-\u9faf]/.test(ch) && !grammarSingleKanjiMap[ch]) {
            grammarSingleKanjiMap[ch] = word.id;
          }
        }
      }
    });
    EXTRA_GRAMMAR_ENTRIES.forEach(function (item) {
      var id = "G|" + (item[1] || item[0]);
      var existingKey = grammarSurfaceMap[item[1] || item[0]];
      if (existingKey && grammarWordLookup[existingKey] && !grammarWordLookup[existingKey].isVirtual) {
        if (!grammarWordLookup[existingKey].relatedHints) {
          grammarWordLookup[existingKey].relatedHints = item[5] || [];
        }
        return;
      }
      var entry = {
        id: id,
        k: item[0],
        j: item[1],
        r: item[2],
        v: item[3],
        pos: item[4],
        c: "misc",
        isVirtual: true,
        relatedHints: item[5] || []
      };
      grammarWordLookup[id] = entry;
      registerGrammarSurface(item[0], id, !item[1] || !grammarSurfaceMap[item[0]]);
      if (item[1]) registerGrammarSurface(item[1], id, true);
      if (item[4] === "verb") {
        if (item[1]) addVerbConjugations(item[1], item[0], id);
        addVerbConjugations(item[0], item[0], id);
      } else if (item[4] === "adj_i") {
        if (item[1]) addAdjIConjugations(item[1], item[0], id);
        addAdjIConjugations(item[0], item[0], id);
      }
    });
    if (grammarSurfaceMap["ともだち"]) registerGrammarSurface("友だち", grammarSurfaceMap["ともだち"], true);
    if (grammarSurfaceMap["こども"]) registerGrammarSurface("子ども", grammarSurfaceMap["こども"], true);
    ["勉強", "結婚", "掃除", "予約", "練習", "留学", "連絡", "運転", "説明", "確認", "質問", "散歩"].forEach(function (nounJp) {
      var key = grammarSurfaceMap[nounJp];
      if (!key) return;
      ["する", "し", "します", "しません", "しました", "しませんでした", "して", "した", "しない", "しよう"].forEach(function (suf) {
        registerGrammarSurface(nounJp + suf, key, false);
      });
    });
  })();

  function tokenizeJapaneseSegments(text) {
    var src = String(text || "");
    var segments = [];
    if (!src) return segments;
    var jpRunRegex = /[\u3040-\u30ff\u3400-\u9fffー々]+/g;
    var lastIdx = 0;
    var match;
    while ((match = jpRunRegex.exec(src)) !== null) {
      if (match.index > lastIdx) {
        segments.push({ type: "plain", start: lastIdx, end: match.index, text: src.slice(lastIdx, match.index) });
      }
      var run = match[0];
      var runOffset = match.index;
      var pos = 0;
      while (pos < run.length) {
        var matchedKey = null;
        var matchedText = "";
        var maxTry = Math.min(grammarMaxSurfaceLen, run.length - pos);
        for (var len = maxTry; len >= 1; len--) {
          var sub = run.slice(pos, pos + len);
          if (sub === "はい" && run.slice(pos, pos + 4) === "はいくら") continue;
          if (grammarSurfaceMap[sub]) {
            matchedKey = grammarSurfaceMap[sub];
            matchedText = sub;
            break;
          }
        }
        if (!matchedKey) {
          var singleChar = run.charAt(pos);
          if (/[\u4e00-\u9faf]/.test(singleChar) && grammarSingleKanjiMap[singleChar]) {
            matchedKey = grammarSingleKanjiMap[singleChar];
            matchedText = singleChar;
          }
        }
        if (matchedKey) {
          segments.push({
            type: "word",
            start: runOffset + pos,
            end: runOffset + pos + matchedText.length,
            text: matchedText,
            key: matchedKey,
            surface: matchedText
          });
          pos += matchedText.length;
        } else {
          segments.push({
            type: "plain",
            start: runOffset + pos,
            end: runOffset + pos + 1,
            text: run.charAt(pos)
          });
          pos++;
        }
      }
      lastIdx = jpRunRegex.lastIndex;
    }
    if (lastIdx < src.length) {
      segments.push({ type: "plain", start: lastIdx, end: src.length, text: src.slice(lastIdx) });
    }
    return segments;
  }

  function renderSegmentHtml(seg, sliceStart, sliceEnd) {
    var chunk = seg.text.slice(sliceStart - seg.start, sliceEnd - seg.start);
    if (!chunk) return "";
    if (seg.type !== "word") return esc(chunk);
    return '<button type="button" class="jp-word-link" data-jp-word="' + esc(seg.key) + '" data-jp-surface="' + esc(seg.surface) + '">' + esc(chunk) + '</button>';
  }

  function linkifyJapaneseText(text) {
    var segs = tokenizeJapaneseSegments(text);
    return segs.map(function (seg) {
      return renderSegmentHtml(seg, seg.start, seg.end);
    }).join("");
  }

  function resolveFocusRanges(sentence, focus) {
    if (!focus) return [];
    var items = Array.isArray(focus) ? focus : [focus];
    var ranges = [];
    var cursor = 0;
    items.forEach(function (spec) {
      var target = typeof spec === "string" ? spec : (spec && spec.text);
      if (!target) return;
      var searchFrom = cursor;
      if (spec && typeof spec === "object" && spec.after) {
        var anchorIdx = sentence.indexOf(spec.after, cursor);
        if (anchorIdx < 0) anchorIdx = sentence.indexOf(spec.after);
        if (anchorIdx >= 0) searchFrom = anchorIdx + spec.after.length;
      }
      var idx = sentence.indexOf(target, searchFrom);
      if (idx < 0 && searchFrom > 0) idx = sentence.indexOf(target);
      if (idx >= 0) {
        ranges.push([idx, idx + target.length]);
        cursor = Math.max(cursor, idx + target.length);
      }
    });
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [];
    ranges.forEach(function (r) {
      if (!merged.length || r[0] > merged[merged.length - 1][1]) {
        merged.push([r[0], r[1]]);
      } else if (r[1] > merged[merged.length - 1][1]) {
        merged[merged.length - 1][1] = r[1];
      }
    });
    return merged;
  }

  function getRelatedWords(word) {
    var results = [];
    var seen = Object.create(null);
    seen[word.id] = true;
    function addCandidate(cand) {
      if (!cand || seen[cand.id] || results.length >= 6) return;
      seen[cand.id] = true;
      results.push(cand);
    }

    if (Array.isArray(word.relatedHints)) {
      word.relatedHints.forEach(function (hintSurface) {
        var key = grammarSurfaceMap[hintSurface];
        if (key && grammarWordLookup[key]) addCandidate(grammarWordLookup[key]);
      });
    }

    var kanjiSource = (word.j || "") + (word.matchedSurface || "");
    var kanjis = kanjiSource.match(/[\u4e00-\u9faf]/g) || [];
    if (kanjis.length) {
      var kanjiHits = [];
      ALL_WORDS.forEach(function (cand) {
        if (seen[cand.id] || !cand.j) return;
        var shared = 0;
        kanjis.forEach(function (kChar) {
          if (cand.j.indexOf(kChar) >= 0) shared++;
        });
        if (shared > 0) kanjiHits.push({ word: cand, score: shared * 10 - (cand.level === "N4" ? 1 : 0) });
      });
      kanjiHits.sort(function (a, b) { return b.score - a.score; });
      kanjiHits.slice(0, 4).forEach(function (item) { addCandidate(item.word); });
    }

    if (results.length < 6 && !word.isVirtual) {
      ALL_WORDS.forEach(function (cand) {
        if (results.length >= 6) return;
        if (cand.c === word.c && cand.pos === word.pos) addCandidate(cand);
      });
      ALL_WORDS.forEach(function (cand) {
        if (results.length >= 6) return;
        if (cand.c === word.c) addCandidate(cand);
      });
    }
    return results;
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
    var posLabel = part ? part[1] : (EXTRA_POS_LABELS[word.pos] || "Từ khác & giao tiếp");
    var isFavorite = !word.isVirtual && favoriteWordIds.indexOf(word.id) >= 0;
    var examples = [];
    var kanjiForms = word.j ? [word.j] : [];
    var readingForms = word.k && word.k.length > 1 && word.k.indexOf("~") < 0 ? [word.k] : [];
    if (word.matchedSurface) {
      if (kanjiForms.indexOf(word.matchedSurface) < 0) kanjiForms.push(word.matchedSurface);
    }
    if (word.pos === "verb") {
      if (word.j && word.j.endsWith("る") && word.j.length > 2) kanjiForms.push(word.j.slice(0, -1));
      if (word.k && word.k.endsWith("る") && word.k.length > 2) readingForms.push(word.k.slice(0, -1));
    }
    ALL_GRAMMAR.forEach(function (lesson) {
      lesson.examples.forEach(function (example) {
        var matchesKanji = kanjiForms.some(function (form) { return form && example.jp.indexOf(form) >= 0; });
        var matchesReading = readingForms.some(function (form) { return form && example.jp.indexOf(form) >= 0; });
        if ((matchesKanji || matchesReading) && !examples.some(function (item) { return item.jp === example.jp; }) && examples.length < 2) {
          examples.push(example);
        }
      });
    });
    $("wordPopupTerm").textContent = word.j || word.k;
    if (word.matchedSurface && word.matchedSurface !== (word.j || word.k)) {
      $("wordPopupSurface").hidden = false;
      $("wordPopupSurface").textContent = "Trong câu: " + word.matchedSurface + " (từ gốc: " + (word.j || word.k) + ")";
    } else {
      $("wordPopupSurface").hidden = true;
      $("wordPopupSurface").textContent = "";
    }
    $("wordPopupKanji").textContent = word.j ? "Kanji: " + word.j + (word.level ? " · " + word.level : "") : "Từ viết bằng kana" + (word.level ? " · " + word.level : "");
    $("wordPopupReading").textContent = "Cách đọc: " + word.k;
    $("wordPopupRomaji").textContent = "Romaji: " + word.r;
    $("wordPopupMeaning").textContent = "Nghĩa: " + word.v;
    $("wordPopupPartOfSpeech").textContent = "Từ loại: " + posLabel;
    $("wordPopupExamples").innerHTML = examples.length
      ? examples.map(function (example) {
        return '<div class="word-info-example"><span class="word-info-example-jp jp">' + esc(example.jp) + '</span><span class="word-info-example-romaji">' + esc(example.r) + '</span><span class="word-info-example-vi">' + esc(example.vi) + "</span></div>";
      }).join("")
      : '<p class="word-info-no-examples">Chưa có câu ví dụ chứa từ này trong các bài hiện có.</p>';

    var related = getRelatedWords(word);
    $("wordPopupRelatedWrap").hidden = related.length === 0;
    $("wordPopupRelated").innerHTML = related.map(function (rel) {
      return '<button type="button" class="word-related-chip" data-related-id="' + esc(rel.id) + '">' +
        '<span class="word-related-jp">' + esc(rel.j || rel.k) + '</span>' +
        '<span class="word-related-vi">' + esc(rel.v) + '</span>' +
      '</button>';
    }).join("");

    $("wordPopupStar").hidden = !!word.isVirtual;
    $("wordPopupStar").textContent = isFavorite ? "★ Đã lưu" : "☆ Lưu từ";
    $("wordPopupStar").setAttribute("aria-label", isFavorite ? "Bỏ lưu từ" : "Lưu từ");
    $("wordPopupStar").setAttribute("aria-pressed", String(isFavorite));
  }
  function openWordInfo(word, trigger) {
    currentPopupWord = word;
    if (trigger && !wordInfoPopup.contains(trigger)) currentPopupTrigger = trigger;
    renderWordInfoPopup();
    var anchorRect = (currentPopupTrigger && document.contains(currentPopupTrigger))
      ? currentPopupTrigger.getBoundingClientRect()
      : (trigger ? trigger.getBoundingClientRect() : wordInfoPopup.getBoundingClientRect());
    positionPopup(wordInfoPopup, anchorRect);
    if (!word.isVirtual && activePlanSession && activePlanSession.id === "review" && activePlanSession.mode === "dict" && !activePlanSession.done) {
      activePlanSession.seen[word.id] = true;
      var seenCnt = Object.keys(activePlanSession.seen).length;
      if (seenCnt >= activePlanSession.target) {
        completePlanSession("Đã tra cứu đủ " + activePlanSession.target + " từ trong Từ điển!");
      } else {
        activePlanSession.sub = "Đã xem " + seenCnt + " / " + activePlanSession.target + " từ (chạm từ để xem hoặc lưu ★)";
        renderPlanBanner();
      }
    }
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
    renderPlanBanner();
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
  $("wordPopupSpeak").addEventListener("click", function (event) {
    if (!currentPopupWord) return;
    if (window.playAudio) window.playAudio(event, currentPopupWord.k || currentPopupWord.j, 0.5);
  });
  $("wordPopupRelated").addEventListener("click", function (event) {
    var relBtn = event.target.closest("[data-related-id]");
    if (!relBtn) return;
    var nextWord = grammarWordLookup[relBtn.getAttribute("data-related-id")];
    if (nextWord) openWordInfo(nextWord, relBtn);
  });
  $("wordPopupStar").addEventListener("click", function () {
    if (!currentPopupWord || currentPopupWord.isVirtual) return;
    var favoriteIndex = favoriteWordIds.indexOf(currentPopupWord.id);
    if (favoriteIndex >= 0) favoriteWordIds.splice(favoriteIndex, 1);
    else favoriteWordIds.push(currentPopupWord.id);
    localStorage.setItem("n5_favorite_words", favoriteWordIds.join(","));
    renderWordInfoPopup();
    renderDictionaryPosFilters();
    renderDictionary();
    if (favoriteIndex < 0 && activePlanSession && activePlanSession.id === "review" && activePlanSession.mode === "dict" && !activePlanSession.done) {
      completePlanSession("Đã lưu ★ từ '" + currentPopupWord.k + "' vào Từ điển!");
    }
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
  window.addEventListener("scroll", function (event) {
    if (event.target === wordInfoPopup || wordInfoPopup.contains(event.target)) return;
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
  function loadPracticedGrammar(level) {
    return (localStorage.getItem(level.toLowerCase() + "_grammar_practiced") || "").split(",").map(function (value) {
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
  var practicedGrammar = loadPracticedGrammar(grammarLevel);
  var learnedGrammarChecklist = loadLearnedGrammarChecklist();
  var grammarPracticeRomaji = localStorage.getItem("n5_gp_romaji") !== "0";
  var grammarPracticeHintsOpen = true;
  var grammarPracticeState = null;

  function markGrammarLessonLearned(index, forceTrue) {
    var learnedIndex = learnedGrammar.indexOf(index);
    var nextLearned = forceTrue ? true : learnedIndex < 0;
    if (nextLearned && learnedIndex < 0) learnedGrammar.push(index);
    else if (!nextLearned && learnedIndex >= 0) learnedGrammar.splice(learnedIndex, 1);
    learnedGrammar.sort(function (a, b) { return a - b; });
    localStorage.setItem(grammarLevel.toLowerCase() + "_grammar_learned", learnedGrammar.join(","));
    if (nextLearned) {
      markDailyBlock("grammar");
      if (activePlanSession && activePlanSession.id === "grammar" && (activePlanSession.lessonIdx < 0 || index === activePlanSession.lessonIdx)) {
        completePlanSession("Đã học và luyện xong bài ngữ pháp gợi ý!");
      }
    }
    $("grammarProgress").textContent = learnedGrammar.length + " / " + getGrammarLessons().length + " bài đã học";
    renderGrammarGroups();
    return nextLearned;
  }

  function markGrammarPracticed(index) {
    if (practicedGrammar.indexOf(index) < 0) {
      practicedGrammar.push(index);
      practicedGrammar.sort(function (a, b) { return a - b; });
      localStorage.setItem(grammarLevel.toLowerCase() + "_grammar_practiced", practicedGrammar.join(","));
    }
  }

  function getLessonVocabHints(level, index) {
    var hints = [];
    var seen = Object.create(null);
    if (level === "N4") {
      var n4Lesson = N4_GRAMMAR[index];
      if (n4Lesson && Array.isArray(n4Lesson.vocab)) {
        n4Lesson.vocab.forEach(function (entry) {
          var w = n4WordIndex[entry[0] + "|" + entry[1]];
          if (w && !seen[w.k]) {
            seen[w.k] = true;
            hints.push({ jp: w.j || w.k, k: w.k, r: w.r, vi: w.v });
          }
        });
      }
    } else {
      var n5Lesson = GRAMMAR[index];
      var keys = n5Lesson ? (GRAMMAR_VOCAB[n5Lesson.title] || []) : [];
      keys.forEach(function (reading) {
        if (seen[reading]) return;
        var found = N5_WORDS.find(function (w) { return w.k === reading; });
        if (found) {
          seen[reading] = true;
          hints.push({ jp: found.j || found.k, k: found.k, r: found.r, vi: found.v });
        }
      });
    }
    return hints;
  }

  function closeGrammarPractice(skipRender) {
    var box = $("grammarPracticeBox");
    var wasOpen = !!grammarPracticeState;
    var reopenIdx = grammarPracticeState ? grammarPracticeState.index : -1;
    grammarPracticeState = null;
    if (box) {
      box.hidden = true;
      box.innerHTML = "";
    }
    $("grammarContent").hidden = false;
    $("grammarChecklist").hidden = grammarLevel === "N4";
    if (wasOpen && !skipRender) {
      if (reopenIdx >= 0) focusGrammarIndex = reopenIdx;
      renderGrammar();
    }
  }

  function startGrammarPractice(index) {
    var lessons = getGrammarLessons();
    var lesson = lessons[index];
    var practiceSet = typeof GRAMMAR_PRACTICE !== "undefined" && GRAMMAR_PRACTICE[grammarLevel] && GRAMMAR_PRACTICE[grammarLevel][index];
    if (!lesson || !practiceSet) return;

    var matchPairs = (practiceSet.match || []).map(function (pair, idx) {
      return { id: idx, jp: pair.jp, r: pair.r, vi: pair.vi };
    });
    var steps = [];
    if (matchPairs.length) {
      steps.push({
        kind: "match",
        pairs: matchPairs,
        leftItems: shuffle(matchPairs.slice()),
        rightItems: shuffle(matchPairs.slice()),
        selLeft: null,
        selRight: null,
        matched: {},
        wrongCount: 0,
        wrongFlash: null
      });
    }
    (practiceSet.questions || []).forEach(function (q) {
      if (q.type === "order") {
        steps.push({
          kind: "order",
          vi: q.vi,
          chunks: q.chunks.slice(),
          bank: shuffle(q.chunks.map(function (c, i) { return { idx: i, jp: c.jp, r: c.r }; })),
          picked: [],
          explain: q.explain || ""
        });
      } else {
        steps.push({
          kind: q.type,
          before: q.before || "",
          after: q.after || "",
          rBefore: q.rBefore || "",
          rAfter: q.rAfter || "",
          vi: q.vi || "",
          prompt: q.prompt || "",
          promptR: q.promptR || "",
          promptVi: q.promptVi || "",
          answer: q.answer,
          options: shuffle((q.options || []).slice()),
          explain: q.explain || ""
        });
      }
    });

    grammarPracticeState = {
      level: grammarLevel,
      index: index,
      lesson: lesson,
      lessonNumber: ("0" + (index + (grammarLevel === "N4" ? 26 : 1))).slice(-2),
      hints: getLessonVocabHints(grammarLevel, index),
      steps: steps,
      stepIdx: 0,
      correctSteps: 0,
      answered: false,
      chosenOption: null,
      isCorrect: false,
      done: false
    };

    $("grammarContent").hidden = true;
    $("grammarChecklist").hidden = true;
    $("grammarPracticeBox").hidden = false;
    renderGrammarPractice();
    $("grammarPracticeBox").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function getStepAudioText(step) {
    if (!step) return "";
    if (step.kind === "cloze") return step.before + step.answer + step.after;
    if (step.kind === "mcq") return step.prompt || step.answer;
    if (step.kind === "order") return step.chunks.map(function (c) { return c.jp; }).join("");
    return "";
  }

  function renderGrammarPractice() {
    var box = $("grammarPracticeBox");
    var st = grammarPracticeState;
    if (!box || !st) return;

    var total = st.steps.length;
    var pct = st.done ? 100 : Math.round((st.stepIdx / total) * 100);
    var showR = grammarPracticeRomaji;

    var headerHtml =
      '<div class="gp-top">' +
        '<div class="gp-top-left">' +
          '<button type="button" class="btn small" id="gpBackBtn">← Về bài học</button>' +
          '<h3 class="gp-title">Luyện Bài ' + esc(st.lessonNumber) + ' (' + esc(st.level) + ') · ' + esc(st.lesson.title) + '</h3>' +
        '</div>' +
        '<button type="button" class="gp-romaji-toggle" id="gpRomajiToggle" aria-pressed="' + showR + '">' + (showR ? "Romaji: Đang bật" : "Romaji: Đang tắt") + '</button>' +
      '</div>' +
      '<div class="gp-step-meta">' +
        '<span>' + (st.done ? "Hoàn thành bài luyện" : ("Chặng " + (st.stepIdx + 1) + " / " + total)) + '</span>' +
        '<span>Điểm đúng: ' + st.correctSteps + ' / ' + total + '</span>' +
      '</div>' +
      '<div class="gp-progress" aria-hidden="true"><i style="width:' + pct + '%"></i></div>';

    if (st.done) {
      var passed = st.correctSteps >= Math.max(1, total - 1);
      var hasNext = st.index + 1 < getGrammarLessons().length;
      box.innerHTML = headerHtml +
        '<div class="gp-card-stage gp-done">' +
          '<div class="gp-q-label">' + (passed ? "🎉 Hoàn thành xuất sắc!" : "💪 Đã xong lượt luyện") + '</div>' +
          '<div class="gp-done-score">' + st.correctSteps + ' / ' + total + '</div>' +
          '<p class="gp-q-vi">' + (passed
            ? "Bạn đã nắm vững trọng tâm Bài " + esc(st.lessonNumber) + ". Bài học đã được tự động đánh dấu Đã học ✓!"
            : "Bạn có thể xem lại gợi ý từ vựng và làm lại để đạt ít nhất " + Math.max(1, total - 1) + "/" + total + " nhé.") + '</p>' +
          '<div class="gp-done-actions">' +
            '<button type="button" class="btn" id="gpRetryBtn">↻ Làm lại bài này</button>' +
            '<button type="button" class="btn" id="gpDoneListBtn">← Về danh sách bài</button>' +
            (hasNext ? '<button type="button" class="btn primary" id="gpNextLessonBtn">Luyện bài tiếp theo →</button>' : '') +
          '</div>' +
        '</div>';
      return;
    }

    var hintsHtml = "";
    if (st.hints.length) {
      hintsHtml =
        '<details class="gp-hints"' + (grammarPracticeHintsOpen ? " open" : "") + '>' +
          '<summary><span>💡 Gợi ý từ vựng bài này (' + st.hints.length + ' từ · chạm để nghe)</span></summary>' +
          '<div class="gp-hints-list">' +
            st.hints.map(function (h) {
              return '<button type="button" class="gp-hint-chip" data-gp-speak="' + esc(h.k) + '">' +
                '<span class="gp-hint-jp">' + esc(h.jp) + '</span>' +
                (showR ? '<span class="gp-hint-r">' + esc(h.r) + '</span>' : '') +
                '<span class="gp-hint-vi">' + esc(h.vi) + '</span>' +
              '</button>';
            }).join("") +
          '</div>' +
        '</details>';
    }

    var step = st.steps[st.stepIdx];
    var stageHtml = "";

    if (step.kind === "match") {
      var matchedCount = Object.keys(step.matched).length;
      var allMatched = matchedCount >= step.pairs.length;
      stageHtml =
        '<div class="gp-card-stage">' +
          '<div class="gp-q-head">' +
            '<div><div class="gp-q-label">Nối cặp từ &amp; mẫu câu (' + matchedCount + '/' + step.pairs.length + ')</div>' +
            '<p class="gp-q-vi">Chạm 1 thẻ tiếng Nhật bên trái rồi chạm nghĩa tiếng Việt tương ứng bên phải.</p></div>' +
          '</div>' +
          '<div class="gp-match-grid">' +
            '<div class="gp-match-col"><div class="gp-match-col-head">Tiếng Nhật' + (showR ? ' + Romaji' : '') + '</div>' +
              step.leftItems.map(function (item) {
                var isM = !!step.matched[item.id];
                var isS = step.selLeft === item.id;
                var isW = step.wrongFlash && step.wrongFlash.left === item.id;
                return '<button type="button" class="gp-match-btn' + (isM ? ' is-matched' : '') + (isS ? ' is-selected' : '') + (isW ? ' is-wrong' : '') + '" data-gp-left="' + item.id + '"' + (isM ? ' disabled' : '') + '>' +
                  '<span class="gp-match-jp">' + esc(item.jp) + '</span>' +
                  (showR ? '<span class="gp-match-r">' + esc(item.r) + '</span>' : '') +
                '</button>';
              }).join("") +
            '</div>' +
            '<div class="gp-match-col"><div class="gp-match-col-head">Nghĩa tiếng Việt</div>' +
              step.rightItems.map(function (item) {
                var isM = !!step.matched[item.id];
                var isS = step.selRight === item.id;
                var isW = step.wrongFlash && step.wrongFlash.right === item.id;
                return '<button type="button" class="gp-match-btn' + (isM ? ' is-matched' : '') + (isS ? ' is-selected' : '') + (isW ? ' is-wrong' : '') + '" data-gp-right="' + item.id + '"' + (isM ? ' disabled' : '') + '>' +
                  '<span class="gp-match-vi">' + esc(item.vi) + '</span>' +
                '</button>';
              }).join("") +
            '</div>' +
          '</div>' +
          (allMatched
            ? '<div class="gp-feedback is-right">✓ Đã nối đúng cả ' + step.pairs.length + ' cặp!</div>' +
              '<div class="gp-actions"><button type="button" class="btn primary" id="gpNextStepBtn">Tiếp tục →</button></div>'
            : '') +
        '</div>';
    } else if (step.kind === "cloze") {
      var pickedOpt = step.options.find(function (o) { return o.jp === st.chosenOption; });
      var blankJp = st.answered ? st.chosenOption : "＿＿＿";
      var blankR = st.answered && pickedOpt ? pickedOpt.r : "___";
      var blankCls = "gp-blank" + (st.answered ? (st.isCorrect ? " is-right" : " is-wrong") : "");
      var fullRomaji = [step.rBefore, blankR, step.rAfter].filter(Boolean).join(" ").replace(/\s+([.,!?])/g, "$1");

      stageHtml =
        '<div class="gp-card-stage">' +
          '<div class="gp-q-head">' +
            '<div><div class="gp-q-label">Trắc nghiệm điền vào chỗ trống</div>' +
            '<p class="gp-q-vi">Nghĩa: ' + esc(step.vi) + '</p></div>' +
            '<button type="button" class="gp-audio-btn" id="gpSpeakSentenceBtn">🔊 Nghe câu</button>' +
          '</div>' +
          '<div class="gp-cloze-sentence">' +
            '<div class="gp-cloze-jp">' + esc(step.before) + '<span class="' + blankCls + '">' + esc(blankJp) + '</span>' + esc(step.after) + '</div>' +
            (showR ? '<div class="gp-cloze-r">' + esc(fullRomaji) + '</div>' : '') +
          '</div>' +
          '<div class="gp-options">' +
            step.options.map(function (opt) {
              var cls = "gp-opt";
              if (st.answered) {
                if (opt.jp === step.answer) cls += " is-right";
                else if (opt.jp === st.chosenOption) cls += " is-wrong";
              }
              return '<button type="button" class="' + cls + '" data-gp-opt="' + esc(opt.jp) + '"' + (st.answered ? ' disabled' : '') + '>' +
                '<span class="gp-opt-jp">' + esc(opt.jp) + '</span>' +
                (showR ? '<span class="gp-opt-r">' + esc(opt.r) + '</span>' : '') +
              '</button>';
            }).join("") +
          '</div>' +
          (st.answered
            ? '<div class="gp-feedback ' + (st.isCorrect ? 'is-right' : 'is-wrong') + '">' +
                '<strong>' + (st.isCorrect ? '✓ Chính xác!' : '✗ Chưa đúng — Đáp án: ' + esc(step.answer)) + '</strong>' +
                (step.explain ? '<div style="margin-top:4px;">' + esc(step.explain) + '</div>' : '') +
              '</div>' +
              '<div class="gp-actions"><button type="button" class="btn primary" id="gpNextStepBtn">' + (st.stepIdx + 1 >= total ? 'Xem kết quả →' : 'Câu tiếp →') + '</button></div>'
            : '') +
        '</div>';
    } else if (step.kind === "mcq") {
      stageHtml =
        '<div class="gp-card-stage">' +
          '<div class="gp-q-head">' +
            '<div><div class="gp-q-label">Trắc nghiệm mẫu câu</div>' +
            '<p class="gp-q-vi">' + esc(step.promptVi) + '</p></div>' +
            '<button type="button" class="gp-audio-btn" id="gpSpeakSentenceBtn">🔊 Nghe</button>' +
          '</div>' +
          (step.prompt
            ? '<div class="gp-cloze-sentence">' +
                '<div class="gp-cloze-jp">' + esc(step.prompt) + '</div>' +
                (showR && step.promptR ? '<div class="gp-cloze-r">' + esc(step.promptR) + '</div>' : '') +
              '</div>'
            : '') +
          '<div class="gp-options">' +
            step.options.map(function (opt) {
              var cls = "gp-opt";
              if (st.answered) {
                if (opt.jp === step.answer) cls += " is-right";
                else if (opt.jp === st.chosenOption) cls += " is-wrong";
              }
              return '<button type="button" class="' + cls + '" data-gp-opt="' + esc(opt.jp) + '"' + (st.answered ? ' disabled' : '') + '>' +
                '<span class="gp-opt-jp">' + esc(opt.jp) + '</span>' +
                (showR ? '<span class="gp-opt-r">' + esc(opt.r) + '</span>' : '') +
              '</button>';
            }).join("") +
          '</div>' +
          (st.answered
            ? '<div class="gp-feedback ' + (st.isCorrect ? 'is-right' : 'is-wrong') + '">' +
                '<strong>' + (st.isCorrect ? '✓ Chính xác!' : '✗ Chưa đúng — Đáp án: ' + esc(step.answer)) + '</strong>' +
                (step.explain ? '<div style="margin-top:4px;">' + esc(step.explain) + '</div>' : '') +
              '</div>' +
              '<div class="gp-actions"><button type="button" class="btn primary" id="gpNextStepBtn">' + (st.stepIdx + 1 >= total ? 'Xem kết quả →' : 'Câu tiếp →') + '</button></div>'
            : '') +
        '</div>';
    } else if (step.kind === "order") {
      var targetSentence = step.chunks.map(function (c) { return c.jp; }).join("");
      var targetRomaji = step.chunks.map(function (c) { return c.r; }).join(" ");
      var trayClass = "gp-order-tray" + (st.answered ? (st.isCorrect ? " is-right" : " is-wrong") : "");

      stageHtml =
        '<div class="gp-card-stage">' +
          '<div class="gp-q-head">' +
            '<div><div class="gp-q-label">Ghép mảnh thành câu hoàn chỉnh</div>' +
            '<p class="gp-q-vi">' + esc(step.vi) + '</p></div>' +
            '<button type="button" class="gp-audio-btn" id="gpSpeakSentenceBtn">🔊 Nghe câu mẫu</button>' +
          '</div>' +
          '<div class="' + trayClass + '">' +
            (step.picked.length
              ? step.picked.map(function (bankIdx, pos) {
                  var c = step.bank[bankIdx];
                  return '<button type="button" class="gp-chip" data-gp-unpick="' + pos + '"' + (st.answered ? ' disabled' : '') + '>' +
                    '<span class="gp-chip-jp">' + esc(c.jp) + '</span>' +
                    (showR ? '<span class="gp-chip-r">' + esc(c.r) + '</span>' : '') +
                  '</button>';
                }).join("")
              : '<span class="hint">Chạm các mảnh bên dưới theo đúng thứ tự câu...</span>') +
          '</div>' +
          '<div class="gp-order-bank">' +
            step.bank.map(function (c, bIdx) {
              var used = step.picked.indexOf(bIdx) >= 0;
              return '<button type="button" class="gp-chip" data-gp-pick="' + bIdx + '"' + (used || st.answered ? ' disabled' : '') + '>' +
                '<span class="gp-chip-jp">' + esc(c.jp) + '</span>' +
                (showR ? '<span class="gp-chip-r">' + esc(c.r) + '</span>' : '') +
              '</button>';
            }).join("") +
          '</div>' +
          (!st.answered
            ? '<div class="gp-actions">' +
                '<button type="button" class="btn small" id="gpOrderResetBtn"' + (step.picked.length ? '' : ' disabled') + '>Xóa lại</button>' +
                '<button type="button" class="btn primary" id="gpOrderCheckBtn"' + (step.picked.length === step.bank.length ? '' : ' disabled') + '>Kiểm tra ✓</button>' +
              '</div>'
            : '<div class="gp-feedback ' + (st.isCorrect ? 'is-right' : 'is-wrong') + '">' +
                '<strong>' + (st.isCorrect ? '✓ Chính xác!' : '✗ Câu đúng là: ' + esc(targetSentence)) + '</strong>' +
                (showR && !st.isCorrect ? '<div class="gp-cloze-r" style="margin-top:2px;">' + esc(targetRomaji) + '</div>' : '') +
                (step.explain ? '<div style="margin-top:4px;">' + esc(step.explain) + '</div>' : '') +
              '</div>' +
              '<div class="gp-actions"><button type="button" class="btn primary" id="gpNextStepBtn">' + (st.stepIdx + 1 >= total ? 'Xem kết quả →' : 'Câu tiếp →') + '</button></div>') +
        '</div>';
    }

    box.innerHTML = headerHtml + hintsHtml + stageHtml;
  }

  function advanceGrammarPracticeStep() {
    var st = grammarPracticeState;
    if (!st) return;
    if (st.stepIdx + 1 < st.steps.length) {
      st.stepIdx++;
      st.answered = false;
      st.chosenOption = null;
      st.isCorrect = false;
      renderGrammarPractice();
    } else {
      st.done = true;
      var passed = st.correctSteps >= Math.max(1, st.steps.length - 1);
      if (passed) {
        markGrammarPracticed(st.index);
        markGrammarLessonLearned(st.index, true);
      }
      logActivity(1);
      save();
      renderGrammarPractice();
    }
  }

  $("grammarPracticeBox").addEventListener("toggle", function (event) {
    var details = event.target.closest(".gp-hints");
    if (details) grammarPracticeHintsOpen = details.open;
  }, true);

  $("grammarPracticeBox").addEventListener("click", function (event) {
    var st = grammarPracticeState;
    if (!st) return;

    if (event.target.closest("#gpBackBtn") || event.target.closest("#gpDoneListBtn")) {
      closeGrammarPractice(false);
      return;
    }
    if (event.target.closest("#gpRomajiToggle")) {
      grammarPracticeRomaji = !grammarPracticeRomaji;
      try { localStorage.setItem("n5_gp_romaji", grammarPracticeRomaji ? "1" : "0"); } catch (e) {}
      renderGrammarPractice();
      return;
    }
    if (event.target.closest("#gpRetryBtn")) {
      startGrammarPractice(st.index);
      return;
    }
    if (event.target.closest("#gpNextLessonBtn")) {
      startGrammarPractice(st.index + 1);
      return;
    }
    var speakChip = event.target.closest("[data-gp-speak]");
    if (speakChip) {
      if (window.playAudio) window.playAudio(event, speakChip.getAttribute("data-gp-speak"), 0.5);
      return;
    }
    if (event.target.closest("#gpSpeakSentenceBtn")) {
      var audioText = getStepAudioText(st.steps[st.stepIdx]);
      if (audioText && window.playAudio) window.playAudio(event, audioText);
      return;
    }
    if (event.target.closest("#gpNextStepBtn")) {
      advanceGrammarPracticeStep();
      return;
    }

    var step = st.steps[st.stepIdx];
    if (!step) return;

    if (step.kind === "match") {
      var leftBtn = event.target.closest("[data-gp-left]");
      var rightBtn = event.target.closest("[data-gp-right]");
      if (leftBtn) {
        var lid = parseInt(leftBtn.getAttribute("data-gp-left"), 10);
        if (step.matched[lid]) return;
        step.selLeft = step.selLeft === lid ? null : lid;
        var pairObj = step.pairs.find(function (p) { return p.id === lid; });
        if (pairObj && window.playAudio) window.playAudio(event, pairObj.jp);
      } else if (rightBtn) {
        var rid = parseInt(rightBtn.getAttribute("data-gp-right"), 10);
        if (step.matched[rid]) return;
        step.selRight = step.selRight === rid ? null : rid;
      } else {
        return;
      }

      if (step.selLeft !== null && step.selRight !== null) {
        if (step.selLeft === step.selRight) {
          step.matched[step.selLeft] = true;
          step.selLeft = null;
          step.selRight = null;
          if (Object.keys(step.matched).length >= step.pairs.length && !st.answered) {
            st.answered = true;
            if (step.wrongCount <= 2) st.correctSteps++;
          }
        } else {
          step.wrongCount++;
          step.wrongFlash = { left: step.selLeft, right: step.selRight };
          step.selLeft = null;
          step.selRight = null;
          renderGrammarPractice();
          window.setTimeout(function () {
            if (grammarPracticeState === st && step.wrongFlash) {
              step.wrongFlash = null;
              renderGrammarPractice();
            }
          }, 480);
          return;
        }
      }
      renderGrammarPractice();
      return;
    }

    if ((step.kind === "cloze" || step.kind === "mcq") && !st.answered) {
      var optBtn = event.target.closest("[data-gp-opt]");
      if (!optBtn) return;
      var chosen = optBtn.getAttribute("data-gp-opt");
      st.chosenOption = chosen;
      st.answered = true;
      st.isCorrect = chosen === step.answer;
      if (st.isCorrect) st.correctSteps++;
      if (window.playAudio) window.playAudio(event, step.kind === "cloze" ? (step.before + step.answer + step.after) : chosen);
      renderGrammarPractice();
      return;
    }

    if (step.kind === "order") {
      var pickBtn = event.target.closest("[data-gp-pick]");
      if (pickBtn && !st.answered) {
        var bIdx = parseInt(pickBtn.getAttribute("data-gp-pick"), 10);
        if (step.picked.indexOf(bIdx) < 0) {
          step.picked.push(bIdx);
          renderGrammarPractice();
        }
        return;
      }
      var unpickBtn = event.target.closest("[data-gp-unpick]");
      if (unpickBtn && !st.answered) {
        var pos = parseInt(unpickBtn.getAttribute("data-gp-unpick"), 10);
        step.picked.splice(pos, 1);
        renderGrammarPractice();
        return;
      }
      if (event.target.closest("#gpOrderResetBtn") && !st.answered) {
        step.picked = [];
        renderGrammarPractice();
        return;
      }
      if (event.target.closest("#gpOrderCheckBtn") && !st.answered && step.picked.length === step.bank.length) {
        var userStr = step.picked.map(function (idx) { return step.bank[idx].jp; }).join("");
        var targetStr = step.chunks.map(function (c) { return c.jp; }).join("");
        st.answered = true;
        st.isCorrect = userStr === targetStr;
        if (st.isCorrect) st.correctSteps++;
        if (window.playAudio) window.playAudio(event, targetStr);
        renderGrammarPractice();
      }
    }
  });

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
    if (!grammarPracticeState) $("grammarChecklist").hidden = grammarLevel === "N4";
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
    function renderNonFocusRange(segs, from, to) {
      if (from >= to) return "";
      var out = "";
      for (var si = 0; si < segs.length; si++) {
        var seg = segs[si];
        if (seg.end <= from) continue;
        if (seg.start >= to) break;
        var a = Math.max(from, seg.start);
        var b = Math.min(to, seg.end);
        out += renderSegmentHtml(seg, a, b);
      }
      return out;
    }
    function highlightFocus(sentence, focus) {
      var ranges = resolveFocusRanges(sentence, focus);
      if (!ranges.length) return linkifyJapaneseText(sentence);
      var segs = tokenizeJapaneseSegments(sentence);
      var out = "";
      var pos = 0;
      ranges.forEach(function (range) {
        if (range[0] > pos) out += renderNonFocusRange(segs, pos, range[0]);
        out += '<mark class="grammar-focus">' + linkifyJapaneseText(sentence.slice(range[0], range[1])) + '</mark>';
        pos = range[1];
      });
      if (pos < sentence.length) out += renderNonFocusRange(segs, pos, sentence.length);
      return out;
    }
    var hasPracticeData = typeof GRAMMAR_PRACTICE !== "undefined" && GRAMMAR_PRACTICE[grammarLevel];
    var html = matches.map(function(item, visibleIndex) {
      var g = item.lesson, index = item.index;
      var explanationHtml = grammarHelp[index].map(function (explanation) {
        return '<li class="grammar-explanation-item"><strong class="grammar-explanation-pattern">' + linkifyJapaneseText(explanation.pattern) + '</strong><span>' + linkifyJapaneseText(explanation.text) + '</span></li>';
      }).join("");
      var exHtml = g.examples.map(function(ex) {
        return '<div class="ex"><button class="ex-audio" onclick="window.playAudio(event, \'' + esc(ex.jp) + '\')">' + svgSpeaker + '</button><div class="ex-text"><span class="ex-jp">' + highlightFocus(ex.jp, ex.focus || "") + '</span><span class="hint" style="font-size:0.8rem; margin-bottom:2px;">' + esc(ex.r) + '</span><span class="ex-vi">' + esc(ex.vi) + '</span></div></div>';
      }).join("");
      var lessonNumber = ("0" + (index + (grammarLevel === "N4" ? 26 : 1))).slice(-2);
      var isLearned = learnedGrammar.indexOf(index) >= 0;
      var isPracticed = practicedGrammar.indexOf(index) >= 0;
      var shouldOpen = focusGrammarIndex >= 0 ? index === focusGrammarIndex : visibleIndex === 0;
      var practiceBtn = hasPracticeData && hasPracticeData[index]
        ? '<button type="button" class="grammar-practice-button" data-grammar-practice="' + index + '">🎯 Luyện bài này</button>'
        : '';
      return '<details class="grammar-card grammar-lesson"' + (shouldOpen ? " open" : "") + '><summary><span class="lesson-number">Bài ' + lessonNumber + '</span><span class="lesson-heading">' + esc(g.title) + '</span><span class="lesson-status-slot">' + (isPracticed ? '<span class="lesson-practiced-badge">Đã luyện ✓</span>' : '') + '</span></summary><div class="grammar-body"><div class="formula">' + linkifyJapaneseText(g.formula) + '</div><div class="meaning">' + linkifyJapaneseText(g.meaning) + '</div><section class="grammar-explanations" aria-label="Giải thích từng mẫu"><h4>Giải thích từng mẫu</h4><ul class="grammar-explanation-list">' + explanationHtml + '</ul></section><div class="usage"><span class="key-note-label">Ghi nhớ:</span> ' + linkifyJapaneseText(g.usage) + '</div><div class="examples">' + exHtml + '</div><div class="grammar-card-actions">' + practiceBtn + '<button type="button" class="grammar-learned-button" data-grammar-learned="' + index + '" aria-pressed="' + isLearned + '">' + (isLearned ? "Đã học ✓" : "Đánh dấu đã học") + '</button></div></div></details>';
    }).join("");
    focusGrammarIndex = -1;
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
      return '<article class="grammar-card grammar-checklist-item"><h3>' + linkifyJapaneseText(item.title) + '</h3><div class="formula">' + linkifyJapaneseText(item.formula) + '</div><div class="meaning">' + linkifyJapaneseText(item.meaning) + '</div><div class="examples"><div class="ex"><div class="ex-text"><span class="ex-jp">' + highlightFocus(item.example.jp, item.example.focus || "") + '</span><span class="hint" style="font-size:0.8rem; margin-bottom:2px;">' + esc(item.example.r) + '</span><span class="ex-vi">' + esc(item.example.vi) + '</span></div></div></div><button type="button" class="grammar-learned-button" data-grammar-checklist="' + esc(item.id) + '" aria-pressed="' + isLearned + '">' + (isLearned ? "Đã ôn ✓" : "Đánh dấu đã ôn") + '</button></article>';
    }).join("") || '<p class="hint">Không tìm thấy mẫu bổ sung phù hợp.</p>';
    $("grammarChecklistProgress").textContent = learnedGrammarChecklist.length + " / " + grammarChecklist.length + " mẫu đã ôn";
  }

  $("grammarGroups").addEventListener("click", function (event) {
    var button = event.target.closest("[data-grammar-group]");
    if (!button) return;
    closeGrammarPractice(true);
    activeGrammarGroup = button.getAttribute("data-grammar-group");
    renderGrammarGroups();
    renderGrammar();
  });

  $("grammarShowAll").addEventListener("click", function () {
    closeGrammarPractice(true);
    activeGrammarGroup = "all";
    renderGrammarGroups();
    renderGrammar();
  });

  $("grammarSearch").addEventListener("input", function () {
    closeGrammarPractice(true);
    renderGrammar();
  });

  function setGrammarLevel(level) {
    if (level !== "N5" && level !== "N4") return;
    closeGrammarPractice(true);
    grammarLevel = level;
    learnedGrammar = loadLearnedGrammar(level);
    practicedGrammar = loadPracticedGrammar(level);
    learnedGrammarChecklist = level === "N5" ? loadLearnedGrammarChecklist() : [];
    activeGrammarGroup = "all";
    $("grammarSearch").value = "";
    renderGrammarGroups();
    renderGrammar();
  }

  function handleGrammarWordClick(event) {
    var jpBtn = event.target.closest("[data-jp-word]");
    if (!jpBtn) return false;
    var key = jpBtn.getAttribute("data-jp-word");
    var surface = jpBtn.getAttribute("data-jp-surface");
    var entry = grammarWordLookup[key];
    if (entry) {
      var payload = {
        id: entry.id,
        k: entry.k,
        j: entry.j,
        r: entry.r,
        v: entry.v,
        c: entry.c,
        pos: entry.pos,
        level: entry.level,
        isVirtual: !!entry.isVirtual,
        relatedHints: entry.relatedHints,
        matchedSurface: surface || ""
      };
      openWordInfo(payload, jpBtn);
      return true;
    }
    return false;
  }

  $("grammarContent").addEventListener("click", function (event) {
    if (handleGrammarWordClick(event)) return;
    var practiceBtn = event.target.closest("[data-grammar-practice]");
    if (practiceBtn) {
      var pIdx = parseInt(practiceBtn.getAttribute("data-grammar-practice"), 10);
      startGrammarPractice(pIdx);
      return;
    }
    var button = event.target.closest("[data-grammar-learned]");
    if (!button) return;
    var index = parseInt(button.getAttribute("data-grammar-learned"), 10);
    var isLearned = markGrammarLessonLearned(index);
    button.setAttribute("aria-pressed", String(isLearned));
    button.textContent = isLearned ? "Đã học ✓" : "Đánh dấu đã học";
  });

  $("grammarChecklistContent").addEventListener("click", function (event) {
    if (handleGrammarWordClick(event)) return;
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

  $("planSessionBanner").addEventListener("click", function (event) {
    if (event.target.closest("#planBannerHome")) {
      clearPlanSession();
      showHome();
      return;
    }
    if (event.target.closest("#planBannerFinish")) {
      completePlanSession("Đã hoàn thành chặng học thẻ từ vựng!");
      return;
    }
    var nextBtn = event.target.closest("[data-launch-plan]");
    if (nextBtn) {
      launchPlanBlock(nextBtn.getAttribute("data-launch-plan"));
    }
  });

  navHome.onclick = function () { clearPlanSession(); showHome(); };
  navPractice.onclick = function () { clearPlanSession(); showPractice(); };
  navGrammar.onclick = function () { clearPlanSession(); showGrammar(); };
  navLeaderboard.onclick = function () { clearPlanSession(); showLeaderboard(); };
  navAlphabet.onclick = function () { clearPlanSession(); showAlphabet(); };
  navDictionary.onclick = function () { clearPlanSession(); showDictionary(); };
  $("navProfile").onclick = function () { clearPlanSession(); showProfile(); };
  $("sidebarProfileBtn").onclick = function () { clearPlanSession(); showProfile(); };
  $("statShared").parentNode.onclick = function () { clearPlanSession(); showProfile(); };
  $("homeOpenRoadmap").onclick = function () {
    clearPlanSession();
    setGrammarLevel(homeRoadmapLevel);
    showGrammar();
  };
  $("homeSection").addEventListener("click", function (event) {
    if (event.target.closest("#startDismiss")) {
      try { localStorage.setItem("n5_start_dismissed", "1"); } catch (e) {}
      renderHome();
      return;
    }
    var startStep = event.target.closest("[data-start]");
    if (startStep) {
      clearPlanSession();
      var step = startStep.getAttribute("data-start");
      if (step === "kana") {
        showAlphabet();
        $("btnHiragana").click();
        setTimeout(function () {
          var grid = $("alphabetGrid");
          if (grid) grid.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      } else if (step === "vocab") {
        if (practiceLevel !== "N5") {
          practiceLevel = "N5";
          WORDS = N5_WORDS;
          SHUFFLED_WORDS = shuffle(WORDS.slice());
          try { localStorage.setItem("n5_practice_level", "N5"); } catch (e) {}
          practiceLevelSelect.value = "N5";
          state.cat = "all";
          renderPracticeCategories();
          save();
        }
        state.cat = "all";
        save();
        showPractice();
        setTab("card");
        state.deck = N5_WORDS.slice(0, 10);
        state.idx = 0;
        renderCard();
      } else if (step === "grammar") {
        focusGrammarIndex = 0;
        setGrammarLevel("N5");
        showGrammar();
        setTimeout(function () {
          var firstLesson = document.querySelector("#grammarContent details");
          if (firstLesson) firstLesson.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
      return;
    }
    var preset = event.target.closest("[data-plan-min]");
    if (preset) {
      var m = parseInt(preset.getAttribute("data-plan-min"), 10);
      if ([30, 45, 60].indexOf(m) >= 0) {
        homePlanMinutes = m;
        try { localStorage.setItem("n5_home_plan_min", String(m)); } catch (e) {}
        renderHome();
      }
      return;
    }
    var toggleBtn = event.target.closest("[data-task-toggle]");
    if (toggleBtn) {
      var bid = toggleBtn.getAttribute("data-task-toggle");
      var wasDone = toggleBtn.getAttribute("aria-pressed") === "true";
      var checks = loadDailyChecks();
      checks[bid] = !wasDone;
      saveDailyChecks(checks);
      renderHome();
      return;
    }
    var roadTab = event.target.closest("[data-roadmap-level]");
    if (roadTab) {
      homeRoadmapLevel = roadTab.getAttribute("data-roadmap-level") === "N4" ? "N4" : "N5";
      try { localStorage.setItem("n5_home_roadmap_level", homeRoadmapLevel); } catch (e) {}
      renderHome();
      return;
    }
    var mod = event.target.closest("[data-home-go]");
    if (mod) {
      clearPlanSession();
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
      launchPlanBlock(task.getAttribute("data-home-task"));
      return;
    }
    var rg = event.target.closest("[data-road-group]");
    if (rg) {
      var lvl = rg.getAttribute("data-road-level") === "N4" ? "N4" : "N5";
      var gid = rg.getAttribute("data-road-group");
      setGrammarLevel(lvl);
      activeGrammarGroup = gid;
      showGrammar();
      return;
    }
    var rv = event.target.closest("[data-road-vocab]");
    if (rv) {
      var vLvl = rv.getAttribute("data-road-vocab") === "N4" ? "N4" : "N5";
      practiceLevel = vLvl;
      WORDS = vLvl === "N4" ? N4_WORDS : N5_WORDS;
      SHUFFLED_WORDS = shuffle(WORDS.slice());
      localStorage.setItem("n5_practice_level", vLvl);
      practiceLevelSelect.value = vLvl;
      state.cat = "all";
      renderPracticeCategories();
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

  var BACKUP_KEYS = [STORE, "n5_username", "n5_avatar", "n5_goal", "n5_since", "n5_weak_kana_v1", "n5_theme", "n5_furigana", "n5_start_dismissed"];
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
  catSel.onchange = function () { clearPlanSession(); state.cat = catSel.value; save(); buildDeck(false); if (!$("quizView").hidden) refreshSetup(); };
  practiceLevelSelect.addEventListener("change", function () {
    clearPlanSession();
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

  function furiganaMarkup(w) {
    if (!showFurigana || !w.j) return esc(front(w));
    return '<span class="furi-word"><span class="furi-reading">' + esc(w.k) + '</span><span class="furi-base">' + esc(w.j) + "</span></span>";
  }
  function syncFuriganaToggle() {
    var btn = $("furiganaToggle"); if (!btn) return;
    btn.textContent = "Furigana: " + (showFurigana ? "Bật" : "Tắt");
    btn.setAttribute("aria-pressed", String(showFurigana));
    btn.title = showFurigana ? "Đang hiện cách đọc trên chữ Hán" : "Đang ẩn cách đọc trên chữ Hán";
  }
  syncFuriganaToggle();
  $("furiganaToggle").onclick = function () {
    showFurigana = !showFurigana;
    try { localStorage.setItem("n5_furigana", showFurigana ? "1" : "0"); } catch (e) {}
    syncFuriganaToggle();
    if ($("practiceSection").hidden) return;
    if (!$("cardView").hidden) {
      var flipped = $("card").classList.contains("flipped");
      renderCard();
      if (flipped) $("card").classList.add("flipped");
    } else if (!$("quizPlay").hidden && Q.list[Q.i]) {
      var big = document.querySelector("#qPrompt .big");
      if (big) big.innerHTML = furiganaMarkup(Q.list[Q.i].w);
    }
  };

  function renderCard() {
    var w = state.deck[state.idx]; if (!w) return;
    var card = $("card"); card.classList.remove("flipped");
    var known = !!state.known[w.id];
    var kanjiLine = w.j ? '<div class="hint jp" data-vocab-id="' + esc(w.id) + '">Chữ Hán: ' + esc(w.j) + "</div>" : '<div class="hint">Không có kanji</div>';
    var speakerSvg = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    card.innerHTML = '<span class="face front"><button class="speaker-btn" onclick="window.playAudio(event, \'' + esc(w.k) + '\', 0.5)">' + speakerSvg + '</button><span class="tag">' + (w.j ? "Kanji" : "Kana") + "</span>" + (known ? '<span class="known-badge">Đã thuộc</span>' : "") + '<span class="big" data-vocab-id="' + esc(w.id) + '">' + furiganaMarkup(w) + '</span><span class="hint">Chạm để xem cách đọc và nghĩa</span></span><span class="face back"><button class="speaker-btn" onclick="window.playAudio(event, \'' + esc(w.k) + '\', 0.5)">' + speakerSvg + '</button><span class="tag">Đáp án</span>' + (known ? '<span class="known-badge">Đã thuộc</span>' : "") + '<span class="mid" data-vocab-id="' + esc(w.id) + '">' + esc(w.k) + '</span><span class="romaji-text">' + esc(w.r) + '</span><span class="vi">' + esc(w.v) + "</span>" + kanjiLine + "</span>";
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
    trackCardSessionProgress(state.deck[state.idx], true);
  };
  $("prev").onclick = function () { if (state.idx > 0) { state.idx--; renderCard(); trackCardSessionProgress(state.deck[state.idx], false); } };
  $("next").onclick = function () {
    var cur = state.deck[state.idx];
    if (state.idx < state.deck.length - 1) {
      state.idx++;
      renderCard();
      trackCardSessionProgress(cur, true);
    }
  };
  $("known").onclick = function () { var w = state.deck[state.idx]; if (state.known[w.id]) delete state.known[w.id]; else { state.known[w.id] = true; logActivity(1); var todayActs = (state.stats.days && state.stats.days[localDay(0)]) || 0; if (todayActs >= 5) markDailyBlock("vocab"); if (todayActs >= getGoal()) markDailyBlock("review"); } save(); updateDashboard(); var flipped = $("card").classList.contains("flipped"); renderCard(); if (flipped) $("card").classList.add("flipped"); trackCardSessionProgress(w, true); };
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

  function refreshSetup() { var size = poolFor(state.cat).length; var n = Math.min(state.num, size); var txt = "Chủ đề đang chọn có " + size + " từ. Bài " + (state.mode === "quiz" ? "trắc nghiệm " : state.mode === "type" ? "đánh máy " : "nghe hiểu ") + "sẽ gồm " + n + " câu" + (state.mode === "type" ? " — gõ kana hoặc romaji đều được." : "."); $("setupNote").textContent = txt; $("dirField").style.display = (state.mode === "listen") ? "none" : "flex"; }
  function showSetup() { $("quizSetup").hidden = false; $("quizPlay").hidden = true; $("quizDone").hidden = true; refreshSetup(); }

  function makeQuestions(customCount) {
    var pool = state.mode === "type"
      ? poolFor(state.cat).filter(function (w) { return w.k && !/[~〜\/／]/.test(w.k); })
      : poolFor(state.cat);
    if (!pool.length) pool = poolFor(state.cat);
    var limit = typeof customCount === "number" && customCount > 0 ? customCount : state.num;
    var picked = shuffle(pool).slice(0, Math.min(limit, pool.length));
    return picked.map(function (w) {
      var chosen = [], seenV = {}, seenK = {}; seenV[w.v] = true; seenK[w.k] = true;
      for (var i = 0; i < SHUFFLED_WORDS.length && chosen.length < 3; i++) { var x = SHUFFLED_WORDS[i]; if (x.id === w.id || seenV[x.v] || seenK[x.k]) continue; if (x.c === w.c || chosen.length < 2) { seenV[x.v] = true; seenK[x.k] = true; chosen.push(x); } }
      for (var j = 0; j < SHUFFLED_WORDS.length && chosen.length < 3; j++) { var y = SHUFFLED_WORDS[j]; if (y.id === w.id || seenV[y.v] || seenK[y.k]) continue; seenV[y.v] = true; seenK[y.k] = true; chosen.push(y); }
      return { w: w, options: shuffle(chosen.concat([w])) };
    });
  }

  function startQuiz(customCount) {
    Q.list = makeQuestions(customCount); Q.i = 0; Q.score = 0; Q.wrong = [];
    $("quizSetup").hidden = true; $("quizDone").hidden = true; $("quizPlay").hidden = false;
    renderQ();
  }
  function renderQ() {
    var q = Q.list[Q.i], w = q.w; Q.answered = false;
    if (activePlanSession && activePlanSession.id === "quiz" && !activePlanSession.done) {
      activePlanSession.sub = "Câu " + (Q.i + 1) + " / " + Q.list.length + " · Đúng " + Q.score;
      renderPlanBanner();
    }
    $("qPos").textContent = "Câu " + (Q.i + 1) + " / " + Q.list.length; $("qScore").textContent = "Đúng " + Q.score; $("qBar").style.width = (Q.i / Q.list.length * 100) + "%";
    if (state.mode === "quiz") { if (state.dir === "jv") { $("qPrompt").innerHTML = '<span class="hint">Từ này có nghĩa là gì?</span><span class="big">' + furiganaMarkup(w) + "</span>"; } else { $("qPrompt").innerHTML = '<span class="hint">Chọn từ tiếng Nhật đúng</span><span class="vi" style="font-size:clamp(1.5rem,7vw,2.1rem)">' + esc(w.v) + "</span>"; } }
    else if (state.mode === "listen") { $("qPrompt").innerHTML = '<span class="hint">Nghe và chọn chữ đúng</span><button class="btn primary" id="qPlayAudio" style="margin-top:10px;">Nghe lại</button>'; setTimeout(function() { window.playAudio(null, w.k, 0.5); }, 300); $("qPlayAudio").onclick = function() { window.playAudio(null, w.k, 0.5); }; }
    else { $("qPrompt").innerHTML = '<span class="hint">Nhìn nghĩa và gõ chữ Nhật (kana hoặc romaji)</span><span class="vi" style="font-size:clamp(1.5rem,7vw,2.1rem)">' + esc(w.v) + "</span>"; }
    var content = $("qContent"); content.innerHTML = "";
    if (state.mode === "quiz" || state.mode === "listen") {
      content.innerHTML = '<div class="options" id="qOptions"></div>';
      var optHtml = q.options.map(function (o, idx) { var label = (state.dir === "jv" || state.mode === "listen") ? o.v : o.k; var cls = (state.dir === "jv" || state.mode === "listen") ? "opt" : "opt jp-opt"; return '<button type="button" class="' + cls + '" data-i="' + idx + '">' + esc(label) + '<span class="kbd-shortcut">' + (idx + 1) + '</span></button>'; }).join("");
      $("qOptions").innerHTML = optHtml;
      $("qOptions").onclick = function (e) { var b = e.target.closest(".opt"); if (!b || Q.answered) return; Q.answered = true; var chosen = q.options[parseInt(b.getAttribute("data-i"), 10)]; var ok = chosen.id === w.id; if (ok) Q.score++; else Q.wrong.push(w); Array.prototype.forEach.call($("qOptions").children, function (btn, idx) { btn.disabled = true; if (q.options[idx].id === w.id) btn.classList.add("correct"); else if (btn === b) btn.classList.add("wrong"); }); showExplain(ok, w); };
    } else {
      content.innerHTML = '<div class="typing-area"><input type="text" id="qInput" class="typing-input" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Gõ kana hoặc romaji..."><p class="typing-hint">Không cần bàn phím tiếng Nhật — gõ romaji (vd. taberu) cũng được chấp nhận.</p></div>';
      var inp = $("qInput"); inp.focus(); inp.onkeydown = function (e) { if (e.key === "Enter" && !Q.answered) { e.preventDefault(); checkTyping(w); } };
    }
    $("qExplain").hidden = true; $("qNext").hidden = true; $("qSpeak").hidden = true; $("qNext").textContent = Q.i === Q.list.length - 1 ? "Xem kết quả" : "Câu tiếp";
  }

  function normalizeTyping(value) {
    return String(value || "")
      .replace(/[\uFF01-\uFF5E]/g, function (ch) { return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0); })
      .toLowerCase()
      .replace(/[\s\-'’・]/g, "");
  }
  function typingMatches(value, w) {
    var raw = String(value || "").trim();
    if (!raw) return false;
    if (raw === w.k) return true;
    var normalized = normalizeTyping(raw);
    if (!normalized) return false;
    if (normalized === normalizeTyping(w.k)) return true;
    if (normalized === normalizeTyping(w.r)) return true;
    if (w.r === "o" && normalized === "wo") return true;
    return false;
  }
  function checkTyping(w) { var inp = $("qInput"); var val = inp.value.trim(); if (!val) return; Q.answered = true; var ok = typingMatches(val, w); if (ok) Q.score++; else Q.wrong.push(w); if (ok) inp.classList.add("correct"); else inp.classList.add("wrong"); inp.disabled = true; showExplain(ok, w); }
  function showExplain(ok, w) { var ex = $("qExplain"); ex.innerHTML = (ok ? "Chính xác! " : "Chưa đúng. ") + "<b>" + esc(w.j ? w.j + " · " + w.k : w.k) + "</b> nghĩa là " + esc(w.v) + "."; ex.hidden = false; state.stats.totalQuiz++; if (ok) state.stats.correctQuiz++; logActivity(1); save(); updateDashboard(); $("qScore").textContent = "Đúng " + Q.score; $("qNext").hidden = false; $("qSpeak").hidden = false; $("qNext").focus(); }
  $("qNext").onclick = function () { if (Q.i < Q.list.length - 1) { Q.i++; renderQ(); } else { finish(); } };

  function finish() {
    markDailyBlock("quiz");
    if (activePlanSession && activePlanSession.id === "quiz") {
      completePlanSession("Hoàn thành bài Quiz: " + Q.score + " / " + Q.list.length + " câu đúng!");
    }
    $("quizPlay").hidden = true; $("quizDone").hidden = false;
    var total = Q.list.length, pct = Math.round(Q.score / total * 100);
    $("finalScore").textContent = Q.score + " / " + total;
    $("finalNote").textContent = pct >= 90 ? "Rất tốt!" : pct >= 60 ? "Khá ổn." : "Nên xem lại bằng flashcard.";
    var list = $("wrongList"); list.innerHTML = Q.wrong.map(function (w) { return '<li><span class="jp"><b>' + esc(w.j ? w.j + " · " + w.k : w.k) + "</b></span> " + esc(w.v) + "</li>"; }).join("");
    $("wrongWrap").hidden = Q.wrong.length === 0;
  }
  $("startQuiz").onclick = function () { startQuiz(); }; $("again").onclick = function () { startQuiz(activePlanSession && activePlanSession.id === "quiz" ? Q.list.length : undefined); }; $("backSetup").onclick = showSetup;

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

  function startAlphabetQuiz(reviewWeakKana, customLimit) {
    var pool = selectedItems();
    var limit = typeof customLimit === "number" && customLimit > 0 ? customLimit : (pool.length <= 5 ? pool.length : 10);
    var items = reviewWeakKana
      ? shuffle(getWeakKanaItems().slice(0, 5))
      : shuffle(pool).slice(0, limit);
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
    if (activePlanSession && activePlanSession.id === "warmup" && !activePlanSession.done) {
      completePlanSession("Đã hoàn thành " + alphabetQuizState.score + "/" + alphabetQuizState.questions.length + " câu khởi động!");
    }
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
    if (activePlanSession && activePlanSession.id === "warmup" && !activePlanSession.done) {
      activePlanSession.writeCount = (activePlanSession.writeCount || 0) + 1;
      if (activePlanSession.writeCount >= 3) {
        completePlanSession("Đã viết chuẩn 3 chữ cái khởi động!");
      } else {
        activePlanSession.sub = "Đã viết " + activePlanSession.writeCount + " / 3 chữ (hoặc làm hết 5 câu quiz)";
        renderPlanBanner();
      }
    } else {
      markDailyBlock("warmup");
    }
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