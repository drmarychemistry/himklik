(function () {
  'use strict';

  const RECORDS_KEY = 'chem_memo_vk_records_v2';
  const LEVEL_LABELS = { oge: 'ОГЭ', ege: 'ЕГЭ', olymp: 'Олимпиада' };
  const SECTION_LABELS = {
    all: 'Все разделы',
    inorganic: 'Неорганика',
    'organic-all': 'Органика (вся)',
    'organic-hydrocarbons': 'Углеводороды',
    'organic-oxygen': 'Кислородсодержащие',
    'organic-nitrogen': 'Азотсодержащие'
  };

  // Группы частых экзаменационных «ловушек» (вещества, которые чаще всего путают на ОГЭ/ЕГЭ/олимпиадах)
  const EXAM_TRAP_GROUPS = [
    ['inorg-1', 'inorg-2', 'inorg-3', 'inorg-4', 'inorg-6'], // соды, щёлочи, поташ
    ['inorg-4', 'inorg-5'], // едкий натр / едкое кали
    ['inorg-7', 'inorg-8', 'inorg-9', 'inorg-26'], // извести и мел
    ['inorg-11', 'inorg-12'], // гипс / алебастр
    ['inorg-13', 'inorg-14', 'inorg-15'], // купоросы и глауберова соль
    ['inorg-18', 'inorg-19'], // нашатырь / нашатырный спирт
    ['inorg-20', 'inorg-21', 'inorg-22', 'inorg-23'], // селитры
    ['inorg-27', 'inorg-28'], // угарный / углекислый газ
    ['inorg-29', 'inorg-30'], // веселящий / бурый газ
    ['inorg-34', 'inorg-35'], // пирит / магнетит
    ['ol-inorg-2', 'ol-inorg-3'], // красная / жёлтая кровяная соль
    ['ol-inorg-7', 'ol-inorg-8', 'ol-inorg-9'], // киноварь / сулема / каломель
    ['inorg-36', 'ol-inorg-13'], // малахит / азурит
    ['hc-2', 'hc-3', 'hc-4'], // изобутан / изопентан / неопентан
    ['hc-5', 'hc-6', 'hc-7', 'hc-8'], // этилен / пропилен / изобутилен / ацетилен
    ['hc-9', 'hc-10'], // дивинил / изопрен
    ['hc-11', 'hc-12', 'hc-13', 'hc-14'], // бензол / толуол / стирол / кумол
    ['hc-15', 'hc-16', 'hc-17', 'ol-hc-1'], // ксилолы и мезитилен
    ['hc-18', 'ol-hc-2'], // нафталин / антрацен
    ['ox-1', 'ox-2', 'ox-3'], // спирты
    ['ox-4', 'ox-5'], // этиленгликоль / глицерин
    ['ox-6', 'ol-ox-4', 'ol-ox-5'], // фенол / гидрохинон / пирокатехин
    ['ox-8', 'ox-9', 'ox-10', 'ox-11'], // альдегиды и ацетон
    ['ox-12', 'ox-13', 'ox-14', 'ox-15', 'ox-16'], // карбоновые кислоты
    ['ox-18', 'ox-19', 'ox-20', 'ol-ox-3'], // дикарбоновые кислоты
    ['ox-21', 'ol-ox-1'], // молочная / пировиноградная
    ['ox-22', 'ox-23', 'ol-ox-6'], // бензойная / салициловая / терефталевая
    ['ox-24', 'ox-25', 'ox-26'], // ВЖК
    ['carb-1', 'carb-2', 'carb-3'], // моносахариды
    ['carb-4', 'carb-5'], // дисахариды
    ['carb-6', 'carb-7'], // полисахариды
    ['n-2', 'n-3', 'n-4'], // метиламины
    ['n-1', 'n-5'], // анилин / нитробензол
    ['n-6', 'n-7'], // тротил / пикриновая кислота
    ['n-8', 'n-9', 'ol-n-2', 'ol-n-3', 'ol-n-4'], // гетероциклы
    ['n-11', 'n-12', 'n-13', 'n-14', 'n-15'] // аминокислоты
  ];

  // ==================== VK BRIDGE INTEGRATION ====================
  const hasVkBridge = typeof window.vkBridge !== 'undefined';
  let isInsideVk = false;
  let vkUser = null;

  async function initVk() {
    if (!hasVkBridge) {
      updateStorageHint(false);
      return;
    }
    try {
      await window.vkBridge.send('VKWebAppInit');
      isInsideVk = window.vkBridge.isWebView() || window.location.search.includes('vk_user_id');

      if (isInsideVk) {
        try {
          const user = await window.vkBridge.send('VKWebAppGetUserInfo');
          if (user && user.first_name) {
            vkUser = user;
            const pill = document.getElementById('vk-user-pill');
            const avatar = document.getElementById('vk-user-avatar');
            const nameEl = document.getElementById('vk-user-name');
            nameEl.textContent = user.first_name;
            if (user.photo_100) avatar.src = user.photo_100;
            pill.hidden = false;
          }
        } catch {}
      }
    } catch {
      isInsideVk = false;
    }

    updateStorageHint(isInsideVk);
    await loadRecordsAsync();
    renderRecords();
  }

  function updateStorageHint(vkCloud) {
    const el = document.getElementById('storage-hint');
    if (!el) return;
    el.textContent = vkCloud
      ? '☁️ Ваши рекорды синхронизируются через облако ВКонтакте (VK Storage).'
      : '💻 Рекорды сохраняются локально в браузере (внутри ВК — через VK Storage).';
  }

  async function shareVkMessage(message) {
    if (!message) return;
    if (isInsideVk && hasVkBridge) {
      try {
        await window.vkBridge.send('VKWebAppShowWallPostBox', { message });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(message);
      alert('Текст результата скопирован! Вставьте его в чат или на стену.');
    } catch {
      prompt('Скопируйте результат:', message);
    }
  }

  // ==================== RECORDS STORAGE ====================
  let cachedRecords = [];

  async function loadRecordsAsync() {
    if (isInsideVk && hasVkBridge) {
      try {
        const res = await window.vkBridge.send('VKWebAppStorageGet', { keys: [RECORDS_KEY] });
        const entry = res && res.keys && res.keys[0];
        if (entry && entry.value) {
          cachedRecords = JSON.parse(entry.value);
          return;
        }
      } catch {}
    }
    try {
      const raw = localStorage.getItem(RECORDS_KEY);
      cachedRecords = raw ? JSON.parse(raw) : [];
    } catch {
      cachedRecords = [];
    }
  }

  async function addRecordAsync(rec) {
    const list = cachedRecords.slice();
    list.unshift(rec);
    cachedRecords = list.slice(0, 30);
    const serialized = JSON.stringify(cachedRecords);
    try { localStorage.setItem(RECORDS_KEY, serialized); } catch {}
    if (isInsideVk && hasVkBridge) {
      try {
        await window.vkBridge.send('VKWebAppStorageSet', { key: RECORDS_KEY, value: serialized });
      } catch {}
    }
    renderRecords();
  }

  // ==================== UTILITIES ====================
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function filterPool(levelMode, sectionMode) {
    return CHEM_DATA_V2.filter((item) => {
      if (levelMode === 'oge' && item.level !== 'oge') return false;
      if (levelMode === 'ege' && item.level !== 'oge' && item.level !== 'ege') return false;
      if (levelMode === 'olymp-only' && item.level !== 'olymp') return false;

      if (sectionMode === 'all') return true;
      if (sectionMode === 'inorganic') return item.section === 'inorganic';
      if (sectionMode === 'organic-all') return item.group === 'organic';
      return item.section === sectionMode;
    });
  }

  function getLevelLabel(levelMode) {
    if (levelMode === 'oge') return 'ОГЭ';
    if (levelMode === 'ege') return 'ЕГЭ';
    return 'Олимпиадный';
  }

  function findConfusablePartner(item, pool) {
    const trapIds = new Set();
    EXAM_TRAP_GROUPS.forEach((grp) => {
      if (grp.includes(item.id)) {
        grp.forEach((id) => {
          if (id !== item.id) trapIds.add(id);
        });
      }
    });
    const inPoolTraps = pool.filter((p) => trapIds.has(p.id));
    if (inPoolTraps.length > 0) return shuffle(inPoolTraps)[0];

    const sameSection = pool.filter((p) => p.id !== item.id && p.section === item.section);
    if (sameSection.length > 0) return shuffle(sameSection)[0];

    const others = pool.filter((p) => p.id !== item.id);
    return others.length > 0 ? shuffle(others)[0] : item;
  }

  function pickSmartDistractors(target, pool, count) {
    const trapIds = new Set();
    EXAM_TRAP_GROUPS.forEach((grp) => {
      if (grp.includes(target.id)) {
        grp.forEach((id) => {
          if (id !== target.id) trapIds.add(id);
        });
      }
    });

    const picked = [];
    const usedIds = new Set([target.id]);

    // 1. Сначала берём из похожих ловушек
    const traps = shuffle(pool.filter((p) => trapIds.has(p.id) && !usedIds.has(p.id)));
    for (const t of traps) {
      if (picked.length >= count) break;
      picked.push(t);
      usedIds.add(t.id);
    }

    // 2. Затем из того же раздела
    const sameSec = shuffle(pool.filter((p) => p.section === target.section && !usedIds.has(p.id)));
    for (const s of sameSec) {
      if (picked.length >= count) break;
      picked.push(s);
      usedIds.add(s.id);
    }

    // 3. Остальные из текущего набора (или из всей базы, если набор < 4)
    const restPool = shuffle(pool.filter((p) => !usedIds.has(p.id)));
    for (const r of restPool) {
      if (picked.length >= count) break;
      picked.push(r);
      usedIds.add(r.id);
    }

    if (picked.length < count) {
      const globalRest = shuffle(CHEM_DATA_V2.filter((p) => !usedIds.has(p.id)));
      for (const g of globalRest) {
        if (picked.length >= count) break;
        picked.push(g);
        usedIds.add(g.id);
      }
    }

    return picked;
  }

  // ==================== NAVIGATION: TOP TABS & 5 MODES ====================
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const modeChips = document.querySelectorAll('.mode-chip');
  const modeViews = document.querySelectorAll('.mode-view');

  const gameLevelEl = document.getElementById('game-level');
  const gameSectionEl = document.getElementById('game-section');
  const poolInfoEl = document.getElementById('pool-info');

  let activeMode = 'memo';

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b.dataset.tab === target;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === 'tab-' + target);
      });
    });
  });

  function switchMode(mode) {
    activeMode = mode;
    stopMemoTimer();
    stopMatchTimer();

    modeChips.forEach((c) => c.classList.toggle('active', c.dataset.mode === mode));
    modeViews.forEach((v) => v.classList.toggle('active', v.id === 'mode-' + mode));

    ['memo', 'quiz', 'flashcards', 'truefalse', 'match'].forEach((m) => {
      const optEl = document.getElementById(m + '-inline-opts');
      if (optEl) optEl.hidden = m !== mode;
    });

    restartActiveMode();
  }

  modeChips.forEach((chip) => {
    chip.addEventListener('click', () => switchMode(chip.dataset.mode));
  });

  function syncSectionOptionsWithLevel() {
    const isOge = gameLevelEl.value === 'oge';
    Array.from(gameSectionEl.options).forEach((opt) => {
      if (opt.value.startsWith('organic')) opt.disabled = isOge;
    });
    if (isOge && gameSectionEl.value.startsWith('organic')) {
      gameSectionEl.value = 'inorganic';
    }
    const pool = filterPool(gameLevelEl.value, gameSectionEl.value);
    poolInfoEl.textContent = `В выбранном наборе: ${pool.length} вещ.`;
  }

  function restartActiveMode() {
    syncSectionOptionsWithLevel();
    if (activeMode === 'memo') startNewMemo();
    else if (activeMode === 'quiz') startQuiz();
    else if (activeMode === 'flashcards') startFlashcards();
    else if (activeMode === 'truefalse') startTrueFalse();
    else if (activeMode === 'match') startMatchMode();
  }

  gameLevelEl.addEventListener('change', restartActiveMode);
  gameSectionEl.addEventListener('change', restartActiveMode);

  // =========================================================================
  // MODE 1: MEMO
  // =========================================================================
  const gamePairsEl = document.getElementById('game-pairs');
  const gameHudEl = document.getElementById('game-hud');
  const matchToastEl = document.getElementById('match-toast');
  const victoryBannerEl = document.getElementById('victory-banner');
  const victoryTitleEl = document.getElementById('victory-title');
  const victorySubtitleEl = document.getElementById('victory-subtitle');
  const gameBoardEl = document.getElementById('game-board');
  const btnCopyResultEl = document.getElementById('btn-copy-result');

  let lastMemoMessage = '';
  let memoState = {
    levelMode: 'ege', sectionMode: 'all', totalPairs: 8,
    cards: [], flippedIndices: [], matchedCount: 0, moves: 0,
    seconds: 0, timerId: null, started: false, locked: false
  };

  function stopMemoTimer() {
    if (memoState.timerId) {
      clearInterval(memoState.timerId);
      memoState.timerId = null;
    }
  }

  function startMemoTimer() {
    if (memoState.timerId) return;
    memoState.timerId = setInterval(() => {
      memoState.seconds += 1;
      const el = document.getElementById('hud-timer');
      if (el) el.textContent = formatTime(memoState.seconds);
    }, 1000);
  }

  function showMemoToast(html, isInfo) {
    matchToastEl.innerHTML = `<div class="toast-pill ${isInfo ? 'info' : ''}">${html}</div>`;
  }

  function renderMemoHud() {
    gameHudEl.innerHTML = `
      <div class="hud-card"><div class="hud-label">Время</div><div class="hud-value" id="hud-timer">${formatTime(memoState.seconds)}</div></div>
      <div class="hud-card"><div class="hud-label">Ходы</div><div class="hud-value">${memoState.moves}</div></div>
      <div class="hud-card"><div class="hud-label">Пары</div><div class="hud-value">${memoState.matchedCount} / ${memoState.totalPairs}</div></div>
    `;
  }

  function startNewMemo() {
    stopMemoTimer();
    const levelMode = gameLevelEl.value;
    const sectionMode = gameSectionEl.value;
    const requestedPairs = Number(gamePairsEl.value);
    const available = filterPool(levelMode, sectionMode);
    const actualPairs = Math.min(requestedPairs, available.length);

    if (actualPairs === 0) {
      gameBoardEl.innerHTML = '<div class="empty-state">Для этой комбинации нет веществ.</div>';
      return;
    }

    const chosen = shuffle(available).slice(0, actualPairs);
    const deck = [];
    chosen.forEach((item) => {
      deck.push({ pairId: item.id, type: 'name', item, matched: false });
      deck.push({ pairId: item.id, type: 'formula', item, matched: false });
    });

    memoState = {
      levelMode, sectionMode, totalPairs: actualPairs,
      cards: shuffle(deck), flippedIndices: [], matchedCount: 0,
      moves: 0, seconds: 0, timerId: null, started: false, locked: false
    };

    victoryBannerEl.classList.remove('visible');
    btnCopyResultEl.textContent = '📋 Скопировать';
    showMemoToast('Найдите пары: тривиальное название ↔ формула', true);

    gameBoardEl.className = 'game-board ' + (actualPairs >= 12 ? 'cols-6' : 'cols-4');
    renderMemoHud();
    renderMemoBoard();
  }

  function renderMemoBoard() {
    gameBoardEl.innerHTML = '';
    memoState.cards.forEach((card, index) => {
      const cardEl = document.createElement('div');
      cardEl.className = 'memo-card';

      const isName = card.type === 'name';
      const hasSvg = !isName && card.item.formulaHtml.includes('<svg');
      const len = card.item.formulaPlain.length;
      const sizeClass = (!isName && !hasSvg)
        ? (len >= 18 ? ' long-formula' : (len >= 11 ? ' medium-formula' : ''))
        : '';
      const contentHtml = isName ? escapeHtml(card.item.trivial) : card.item.formulaHtml;
      const lvlClass = 'lvl-pill-' + card.item.level;

      cardEl.innerHTML = `
        <div class="memo-card-inner">
          <div class="memo-face memo-back">
            <div class="memo-back-icon">⚗️</div>
            <div class="memo-back-label">Мемо</div>
          </div>
          <div class="memo-face memo-front ${isName ? 'type-name' : 'type-formula'}">
            <span class="memo-front-tag">${isName ? 'Название' : 'Формула'}</span>
            <div class="memo-front-content${sizeClass}"><span class="card-text-wrap">${contentHtml}</span></div>
            <span class="memo-card-level ${lvlClass}">${LEVEL_LABELS[card.item.level]}</span>
          </div>
        </div>
      `;

      cardEl.addEventListener('click', () => handleMemoClick(index, cardEl));
      gameBoardEl.appendChild(cardEl);
    });
  }

  function handleMemoClick(index, cardEl) {
    if (memoState.locked) return;
    const card = memoState.cards[index];
    if (card.matched || memoState.flippedIndices.includes(index)) return;

    if (!memoState.started) {
      memoState.started = true;
      startMemoTimer();
    }

    cardEl.classList.add('flipped');
    memoState.flippedIndices.push(index);

    if (memoState.flippedIndices.length === 2) {
      memoState.moves += 1;
      const [idxA, idxB] = memoState.flippedIndices;
      const cardA = memoState.cards[idxA];
      const cardB = memoState.cards[idxB];
      const elA = gameBoardEl.children[idxA];
      const elB = gameBoardEl.children[idxB];

      if (cardA.pairId === cardB.pairId && cardA.type !== cardB.type) {
        cardA.matched = true;
        cardB.matched = true;
        elA.classList.add('matched');
        elB.classList.add('matched');
        memoState.matchedCount += 1;
        memoState.flippedIndices = [];

        const item = cardA.item;
        showMemoToast(`✅ <strong>${escapeHtml(item.trivial)}</strong> — ${escapeHtml(item.iupac)}`, false);
        renderMemoHud();

        if (memoState.matchedCount === memoState.totalPairs) {
          finishMemo();
        }
      } else {
        memoState.locked = true;
        renderMemoHud();
        setTimeout(() => {
          elA.classList.remove('flipped');
          elB.classList.remove('flipped');
          memoState.flippedIndices = [];
          memoState.locked = false;
        }, 900);
      }
    }
  }

  async function finishMemo() {
    stopMemoTimer();
    const levelLabel = getLevelLabel(memoState.levelMode);
    const sectionLabel = SECTION_LABELS[memoState.sectionMode] || 'Все разделы';
    const timeStr = formatTime(memoState.seconds);

    victoryBannerEl.classList.add('visible');
    victoryTitleEl.textContent = vkUser
      ? `🎉 ${vkUser.first_name}, все пары найдены!`
      : '🎉 Отлично! Все пары найдены!';
    victorySubtitleEl.textContent =
      `Уровень: ${levelLabel} · ${sectionLabel} · ${memoState.totalPairs} пар · Ходов: ${memoState.moves} · Время: ${timeStr}`;

    lastMemoMessage =
      `⚗️ Я прошёл(ла) «Мемо» в ХимКлик! Уровень: ${levelLabel} (${sectionLabel}), ${memoState.totalPairs} пар за ${memoState.moves} ходов (${timeStr}).`;

    await addRecordAsync({
      mode: 'Мемо',
      level: levelLabel,
      section: sectionLabel,
      score: `${memoState.totalPairs} пар · ${memoState.moves} ход.`,
      time: timeStr,
      date: new Date().toLocaleDateString('ru-RU')
    });
  }

  document.getElementById('btn-start-game').addEventListener('click', startNewMemo);
  document.getElementById('btn-play-again').addEventListener('click', startNewMemo);
  document.getElementById('btn-vk-share').addEventListener('click', () => shareVkMessage(lastMemoMessage));
  btnCopyResultEl.addEventListener('click', async () => {
    if (!lastMemoMessage) return;
    if (isInsideVk && hasVkBridge) {
      try {
        await window.vkBridge.send('VKWebAppCopyText', { text: lastMemoMessage });
        btnCopyResultEl.textContent = '✅ Скопировано!';
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(lastMemoMessage);
      btnCopyResultEl.textContent = '✅ Скопировано!';
    } catch {
      prompt('Скопируйте результат:', lastMemoMessage);
    }
  });

  // =========================================================================
  // MODE 2: BLITZ QUIZ (1 OF 4 + MISTAKE REVIEW)
  // =========================================================================
  const quizDirEl = document.getElementById('quiz-direction');
  const quizHudEl = document.getElementById('quiz-hud');
  const quizProgressEl = document.getElementById('quiz-progress');
  const quizStageEl = document.getElementById('quiz-stage');
  const quizPromptLabelEl = document.getElementById('quiz-prompt-label');
  const quizQuestionBoxEl = document.getElementById('quiz-question-box');
  const quizOptionsEl = document.getElementById('quiz-options');
  const quizFeedbackEl = document.getElementById('quiz-feedback');
  const quizSummaryEl = document.getElementById('quiz-summary');
  const quizSummaryTitleEl = document.getElementById('quiz-summary-title');
  const quizSummarySubEl = document.getElementById('quiz-summary-sub');
  const quizMistakesEl = document.getElementById('quiz-mistakes');

  let lastQuizMessage = '';
  let quizState = {
    pool: [], questions: [], idx: 0, correct: 0, streak: 0, maxStreak: 0,
    mistakes: [], locked: false, levelMode: 'ege', sectionMode: 'all'
  };

  function startQuiz() {
    const levelMode = gameLevelEl.value;
    const sectionMode = gameSectionEl.value;
    const pool = filterPool(levelMode, sectionMode);
    const total = Math.min(10, pool.length);

    quizState = {
      pool,
      questions: shuffle(pool).slice(0, total),
      idx: 0, correct: 0, streak: 0, maxStreak: 0,
      mistakes: [], locked: false, levelMode, sectionMode
    };

    quizStageEl.hidden = false;
    quizSummaryEl.hidden = true;
    renderQuizQuestion();
  }

  function renderQuizHud() {
    const total = quizState.questions.length;
    quizHudEl.innerHTML = `
      <div class="hud-card"><div class="hud-label">Вопрос</div><div class="hud-value">${Math.min(quizState.idx + 1, total)} / ${total}</div></div>
      <div class="hud-card"><div class="hud-label">Верно</div><div class="hud-value">${quizState.correct}</div></div>
      <div class="hud-card"><div class="hud-label">Серия 🔥</div><div class="hud-value">${quizState.streak}</div></div>
    `;
    const pct = total > 0 ? Math.round((quizState.idx / total) * 100) : 0;
    quizProgressEl.style.width = pct + '%';
  }

  function renderQuizQuestion() {
    if (quizState.idx >= quizState.questions.length) {
      finishQuiz();
      return;
    }

    renderQuizHud();
    quizState.locked = false;
    quizFeedbackEl.textContent = '';

    const item = quizState.questions[quizState.idx];
    const dirSetting = quizDirEl.value;
    const askFormula = dirSetting === 'name-to-formula'
      ? true
      : dirSetting === 'formula-to-name'
        ? false
        : Math.random() < 0.5;

    const distractors = pickSmartDistractors(item, quizState.pool, 3);
    const options = shuffle([item, ...distractors]);

    if (askFormula) {
      quizPromptLabelEl.textContent = 'Выберите правильную формулу вещества:';
      quizQuestionBoxEl.innerHTML = `<span>${escapeHtml(item.trivial)}</span>`;
    } else {
      quizPromptLabelEl.textContent = 'Выберите тривиальное название по формуле:';
      quizQuestionBoxEl.innerHTML = `<span>${item.formulaHtml}</span>`;
    }

    quizOptionsEl.innerHTML = '';
    options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt-btn';
      btn.innerHTML = askFormula
        ? `<span>${opt.formulaHtml}</span>`
        : `<span>${escapeHtml(opt.trivial)}</span>`;
      btn.addEventListener('click', () => handleQuizAnswer(opt, item, btn));
      quizOptionsEl.appendChild(btn);
    });
  }

  function handleQuizAnswer(selected, correctItem, clickedBtn) {
    if (quizState.locked) return;
    quizState.locked = true;

    const allBtns = Array.from(quizOptionsEl.querySelectorAll('.quiz-opt-btn'));
    allBtns.forEach((b) => (b.disabled = true));

    if (selected.id === correctItem.id) {
      clickedBtn.classList.add('is-correct');
      quizState.correct += 1;
      quizState.streak += 1;
      if (quizState.streak > quizState.maxStreak) quizState.maxStreak = quizState.streak;
      quizFeedbackEl.style.color = '#059669';
      quizFeedbackEl.textContent = `✅ Верно! ${correctItem.iupac}`;
    } else {
      clickedBtn.classList.add('is-wrong');
      quizState.streak = 0;
      quizState.mistakes.push(correctItem);
      // Подсветить правильный ответ
      allBtns.forEach((b) => {
        if (b.textContent.trim() === correctItem.trivial || b.innerHTML.includes(correctItem.formulaHtml)) {
          b.classList.add('is-correct');
        }
      });
      quizFeedbackEl.style.color = '#dc2626';
      quizFeedbackEl.textContent = `❌ Ошибка! Правильно: ${correctItem.trivial} (${correctItem.iupac})`;
    }

    renderQuizHud();
    setTimeout(() => {
      quizState.idx += 1;
      renderQuizQuestion();
    }, 1150);
  }

  async function finishQuiz() {
    quizProgressEl.style.width = '100%';
    quizStageEl.hidden = true;
    quizSummaryEl.hidden = false;

    const total = quizState.questions.length;
    const pct = Math.round((quizState.correct / total) * 100);
    const levelLabel = getLevelLabel(quizState.levelMode);
    const sectionLabel = SECTION_LABELS[quizState.sectionMode] || 'Все разделы';

    quizSummaryTitleEl.textContent = pct >= 90
      ? `🏆 Великолепно! ${quizState.correct} из ${total} (${pct}%)`
      : pct >= 70
        ? `👍 Хороший результат! ${quizState.correct} из ${total} (${pct}%)`
        : `📚 Есть что повторить: ${quizState.correct} из ${total} (${pct}%)`;
    quizSummarySubEl.textContent = `Уровень: ${levelLabel} · ${sectionLabel} · Лучшая серия: ${quizState.maxStreak} 🔥`;

    lastQuizMessage =
      `⚡ Блиц-викторина в ХимКлик (${levelLabel}, ${sectionLabel}): мой результат ${quizState.correct}/${total} (${pct}%), серия ${quizState.maxStreak} 🔥!`;

    if (quizState.mistakes.length === 0) {
      quizMistakesEl.innerHTML = '<div class="toast-pill">Без единой ошибки! Вы отлично знаете эту тему.</div>';
    } else {
      quizMistakesEl.innerHTML = `
        <h3 style="margin: 12px 0 8px; font-size: 0.96rem;">Разбор ошибок (${quizState.mistakes.length}):</h3>
        <div class="mistakes-list">
          ${quizState.mistakes.map((m) => `
            <div class="mistake-card">
              <div>
                <strong>${escapeHtml(m.trivial)}</strong>
                <div class="muted-small">${escapeHtml(m.iupac)}</div>
              </div>
              <div class="mistake-formula">${m.formulaHtml}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    await addRecordAsync({
      mode: 'Викторина',
      level: levelLabel,
      section: sectionLabel,
      score: `${quizState.correct} / ${total} (${pct}%)`,
      time: `серия ${quizState.maxStreak}`,
      date: new Date().toLocaleDateString('ru-RU')
    });
  }

  document.getElementById('btn-start-quiz').addEventListener('click', startQuiz);
  document.getElementById('btn-quiz-again').addEventListener('click', startQuiz);
  document.getElementById('btn-quiz-share').addEventListener('click', () => shareVkMessage(lastQuizMessage));
  quizDirEl.addEventListener('change', startQuiz);

  // =========================================================================
  // MODE 3: SMART FLASHCARDS (QUIZLET STYLE)
  // =========================================================================
  const fcHudEl = document.getElementById('fc-hud');
  const fcProgressEl = document.getElementById('fc-progress');
  const fcStageEl = document.getElementById('fc-stage');
  const fcDoneEl = document.getElementById('fc-done');
  const fcDoneSubEl = document.getElementById('fc-done-sub');
  const fcSceneEl = document.getElementById('flashcard-scene');
  const fcFrontTextEl = document.getElementById('fc-front-text');
  const fcLevelBadgeEl = document.getElementById('fc-level-badge');
  const fcBackFormulaEl = document.getElementById('fc-back-formula');
  const fcBackIupacEl = document.getElementById('fc-back-iupac');
  const fcBackNoteEl = document.getElementById('fc-back-note');

  let fcState = { queue: [], total: 0, known: 0, repeated: 0 };

  function startFlashcards() {
    const pool = shuffle(filterPool(gameLevelEl.value, gameSectionEl.value));
    fcState = { queue: pool, total: pool.length, known: 0, repeated: 0 };
    fcStageEl.hidden = false;
    fcDoneEl.hidden = true;
    renderFlashcard();
  }

  function renderFlashcard() {
    fcSceneEl.classList.remove('flipped');

    fcHudEl.innerHTML = `
      <div class="hud-card"><div class="hud-label">Выучено</div><div class="hud-value">${fcState.known} / ${fcState.total}</div></div>
      <div class="hud-card"><div class="hud-label">Осталось</div><div class="hud-value">${fcState.queue.length}</div></div>
      <div class="hud-card"><div class="hud-label">Повторов</div><div class="hud-value">${fcState.repeated}</div></div>
    `;
    const pct = fcState.total > 0 ? Math.round((fcState.known / fcState.total) * 100) : 0;
    fcProgressEl.style.width = pct + '%';

    if (fcState.queue.length === 0) {
      fcStageEl.hidden = true;
      fcDoneEl.hidden = false;
      fcDoneSubEl.textContent = `Вы разобрали все ${fcState.total} веществ (повторений сложных карточек: ${fcState.repeated}).`;
      return;
    }

    const item = fcState.queue[0];
    fcFrontTextEl.textContent = item.trivial;
    fcLevelBadgeEl.textContent = LEVEL_LABELS[item.level];
    fcLevelBadgeEl.className = 'memo-card-level lvl-pill-' + item.level;
    fcBackFormulaEl.innerHTML = item.formulaHtml;
    fcBackIupacEl.textContent = item.iupac;
    fcBackNoteEl.textContent = item.note;
  }

  fcSceneEl.addEventListener('click', () => {
    fcSceneEl.classList.toggle('flipped');
  });

  document.getElementById('btn-fc-know').addEventListener('click', () => {
    if (fcState.queue.length === 0) return;
    fcState.queue.shift();
    fcState.known += 1;
    renderFlashcard();
  });

  document.getElementById('btn-fc-repeat').addEventListener('click', () => {
    if (fcState.queue.length === 0) return;
    const card = fcState.queue.shift();
    fcState.repeated += 1;
    // Возвращаем карточку через 2–3 позиции, чтобы она скоро повторилась
    const insertPos = Math.min(3, fcState.queue.length);
    fcState.queue.splice(insertPos, 0, card);
    renderFlashcard();
  });

  document.getElementById('btn-start-flashcards').addEventListener('click', startFlashcards);
  document.getElementById('btn-fc-restart').addEventListener('click', startFlashcards);

  // =========================================================================
  // MODE 4: TRUE OR TRAP (EXAM TRAPS)
  // =========================================================================
  const tfHudEl = document.getElementById('tf-hud');
  const tfProgressEl = document.getElementById('tf-progress');
  const tfStageEl = document.getElementById('tf-stage');
  const tfNameEl = document.getElementById('tf-name');
  const tfFormulaEl = document.getElementById('tf-formula');
  const tfFeedbackEl = document.getElementById('tf-feedback');
  const tfSummaryEl = document.getElementById('tf-summary');
  const tfSummaryTitleEl = document.getElementById('tf-summary-title');
  const tfSummarySubEl = document.getElementById('tf-summary-sub');
  const tfMistakesEl = document.getElementById('tf-mistakes');

  let lastTfMessage = '';
  let tfState = {
    rounds: [], idx: 0, correct: 0, streak: 0, mistakes: [],
    locked: false, levelMode: 'ege', sectionMode: 'all'
  };

  function startTrueFalse() {
    const levelMode = gameLevelEl.value;
    const sectionMode = gameSectionEl.value;
    const pool = filterPool(levelMode, sectionMode);
    const total = Math.min(12, pool.length);
    const chosen = shuffle(pool).slice(0, total);

    const rounds = chosen.map((item) => {
      const isTrue = Math.random() < 0.5;
      if (isTrue) {
        return { item, shownFormula: item.formulaHtml, isTrue: true, trapItem: null };
      }
      const trap = findConfusablePartner(item, pool);
      const actuallyTrue = trap.id === item.id;
      return { item, shownFormula: trap.formulaHtml, isTrue: actuallyTrue, trapItem: trap };
    });

    tfState = {
      rounds, idx: 0, correct: 0, streak: 0, mistakes: [],
      locked: false, levelMode, sectionMode
    };

    tfStageEl.hidden = false;
    tfSummaryEl.hidden = true;
    renderTfRound();
  }

  function renderTfHud() {
    const total = tfState.rounds.length;
    tfHudEl.innerHTML = `
      <div class="hud-card"><div class="hud-label">Раунд</div><div class="hud-value">${Math.min(tfState.idx + 1, total)} / ${total}</div></div>
      <div class="hud-card"><div class="hud-label">Верно</div><div class="hud-value">${tfState.correct}</div></div>
      <div class="hud-card"><div class="hud-label">Серия 🔥</div><div class="hud-value">${tfState.streak}</div></div>
    `;
    tfProgressEl.style.width = (total > 0 ? Math.round((tfState.idx / total) * 100) : 0) + '%';
  }

  function renderTfRound() {
    if (tfState.idx >= tfState.rounds.length) {
      finishTrueFalse();
      return;
    }
    renderTfHud();
    tfState.locked = false;
    tfFeedbackEl.textContent = '';

    const r = tfState.rounds[tfState.idx];
    tfNameEl.textContent = r.item.trivial;
    tfFormulaEl.innerHTML = r.shownFormula;
  }

  function handleTfAnswer(userSaidTrue) {
    if (tfState.locked || tfState.idx >= tfState.rounds.length) return;
    tfState.locked = true;

    const r = tfState.rounds[tfState.idx];
    const ok = userSaidTrue === r.isTrue;

    if (ok) {
      tfState.correct += 1;
      tfState.streak += 1;
      tfFeedbackEl.style.color = '#059669';
      tfFeedbackEl.innerHTML = r.isTrue
        ? `✅ Точно! ${escapeHtml(r.item.trivial)} — это ${escapeHtml(r.item.iupac)}`
        : `✅ Ловушка раскрыта! Показана формула: <strong>${escapeHtml(r.trapItem.trivial)}</strong>`;
    } else {
      tfState.streak = 0;
      tfState.mistakes.push(r.item);
      tfFeedbackEl.style.color = '#dc2626';
      tfFeedbackEl.innerHTML = r.isTrue
        ? `❌ Это было верно! ${escapeHtml(r.item.trivial)} = ${r.item.formulaHtml}`
        : `❌ Попались в ловушку! Была показана формула «${escapeHtml(r.trapItem.trivial)}».`;
    }

    renderTfHud();
    setTimeout(() => {
      tfState.idx += 1;
      renderTfRound();
    }, 1250);
  }

  async function finishTrueFalse() {
    tfProgressEl.style.width = '100%';
    tfStageEl.hidden = true;
    tfSummaryEl.hidden = false;

    const total = tfState.rounds.length;
    const pct = Math.round((tfState.correct / total) * 100);
    const levelLabel = getLevelLabel(tfState.levelMode);
    const sectionLabel = SECTION_LABELS[tfState.sectionMode] || 'Все разделы';

    tfSummaryTitleEl.textContent = pct >= 85
      ? `🛡️ Ловушки не прошли! ${tfState.correct} из ${total} (${pct}%)`
      : `🎯 Результат: ${tfState.correct} из ${total} (${pct}%)`;
    tfSummarySubEl.textContent = `Уровень: ${levelLabel} · ${sectionLabel}`;

    lastTfMessage =
      `✅ Режим «Правда или ловушка» в ХимКлик (${levelLabel}): я угадал(а) ${tfState.correct} из ${total} (${pct}%)!`;

    if (tfState.mistakes.length === 0) {
      tfMistakesEl.innerHTML = '<div class="toast-pill">Ни одной ошибки — вас не провести экзаменационными ловушками!</div>';
    } else {
      tfMistakesEl.innerHTML = `
        <h3 style="margin: 12px 0 8px; font-size: 0.96rem;">Запомните эти вещества (${tfState.mistakes.length}):</h3>
        <div class="mistakes-list">
          ${tfState.mistakes.map((m) => `
            <div class="mistake-card">
              <div>
                <strong>${escapeHtml(m.trivial)}</strong>
                <div class="muted-small">${escapeHtml(m.iupac)}</div>
              </div>
              <div class="mistake-formula">${m.formulaHtml}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    await addRecordAsync({
      mode: 'Ловушка',
      level: levelLabel,
      section: sectionLabel,
      score: `${tfState.correct} / ${total} (${pct}%)`,
      time: '—',
      date: new Date().toLocaleDateString('ru-RU')
    });
  }

  document.getElementById('btn-tf-true').addEventListener('click', () => handleTfAnswer(true));
  document.getElementById('btn-tf-false').addEventListener('click', () => handleTfAnswer(false));
  document.getElementById('btn-start-tf').addEventListener('click', startTrueFalse);
  document.getElementById('btn-tf-again').addEventListener('click', startTrueFalse);
  document.getElementById('btn-tf-share').addEventListener('click', () => shareVkMessage(lastTfMessage));

  // =========================================================================
  // MODE 5: MATCH COLUMNS (DUOLINGO STYLE)
  // =========================================================================
  const matchHudEl = document.getElementById('match-hud');
  const matchModeToastEl = document.getElementById('match-mode-toast');
  const matchVictoryEl = document.getElementById('match-victory');
  const matchVictorySubEl = document.getElementById('match-victory-sub');
  const matchColNamesEl = document.getElementById('match-col-names');
  const matchColFormulasEl = document.getElementById('match-col-formulas');

  let lastMatchMessage = '';
  let matchState = {
    items: [], matchedIds: new Set(), selectedNameId: null, selectedFormulaId: null,
    errors: 0, seconds: 0, timerId: null, started: false, levelMode: 'ege', sectionMode: 'all'
  };

  function stopMatchTimer() {
    if (matchState.timerId) {
      clearInterval(matchState.timerId);
      matchState.timerId = null;
    }
  }

  function startMatchTimer() {
    if (matchState.timerId) return;
    matchState.timerId = setInterval(() => {
      matchState.seconds += 1;
      const el = document.getElementById('match-timer');
      if (el) el.textContent = formatTime(matchState.seconds);
    }, 1000);
  }

  function renderMatchHud() {
    matchHudEl.innerHTML = `
      <div class="hud-card"><div class="hud-label">Время</div><div class="hud-value" id="match-timer">${formatTime(matchState.seconds)}</div></div>
      <div class="hud-card"><div class="hud-label">Соединено</div><div class="hud-value">${matchState.matchedIds.size} / ${matchState.items.length}</div></div>
      <div class="hud-card"><div class="hud-label">Ошибок</div><div class="hud-value">${matchState.errors}</div></div>
    `;
  }

  function startMatchMode() {
    stopMatchTimer();
    const levelMode = gameLevelEl.value;
    const sectionMode = gameSectionEl.value;
    const pool = filterPool(levelMode, sectionMode);
    const items = shuffle(pool).slice(0, Math.min(6, pool.length));

    matchState = {
      items, matchedIds: new Set(), selectedNameId: null, selectedFormulaId: null,
      errors: 0, seconds: 0, timerId: null, started: false, levelMode, sectionMode
    };

    matchVictoryEl.classList.remove('visible');
    matchModeToastEl.innerHTML = '<div class="toast-pill info">Нажмите название слева и его формулу справа</div>';
    renderMatchHud();

    matchColNamesEl.innerHTML = '';
    matchColFormulasEl.innerHTML = '';

    shuffle(items).forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-tile';
      btn.dataset.id = item.id;
      btn.textContent = item.trivial;
      btn.addEventListener('click', () => selectMatchTile('name', item.id, btn));
      matchColNamesEl.appendChild(btn);
    });

    shuffle(items).forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-tile formula-tile';
      btn.dataset.id = item.id;
      btn.innerHTML = `<span>${item.formulaHtml}</span>`;
      btn.addEventListener('click', () => selectMatchTile('formula', item.id, btn));
      matchColFormulasEl.appendChild(btn);
    });
  }

  function selectMatchTile(side, id, btnEl) {
    if (matchState.matchedIds.has(id)) return;
    if (!matchState.started) {
      matchState.started = true;
      startMatchTimer();
    }

    if (side === 'name') {
      matchColNamesEl.querySelectorAll('.match-tile').forEach((b) => b.classList.remove('selected'));
      matchState.selectedNameId = id;
      btnEl.classList.add('selected');
    } else {
      matchColFormulasEl.querySelectorAll('.match-tile').forEach((b) => b.classList.remove('selected'));
      matchState.selectedFormulaId = id;
      btnEl.classList.add('selected');
    }

    if (matchState.selectedNameId && matchState.selectedFormulaId) {
      const nameBtn = matchColNamesEl.querySelector(`[data-id="${matchState.selectedNameId}"]`);
      const formBtn = matchColFormulasEl.querySelector(`[data-id="${matchState.selectedFormulaId}"]`);

      if (matchState.selectedNameId === matchState.selectedFormulaId) {
        matchState.matchedIds.add(id);
        nameBtn.classList.remove('selected');
        formBtn.classList.remove('selected');
        nameBtn.classList.add('matched');
        formBtn.classList.add('matched');
        nameBtn.disabled = true;
        formBtn.disabled = true;

        const item = matchState.items.find((x) => x.id === id);
        matchModeToastEl.innerHTML = `<div class="toast-pill">✅ ${escapeHtml(item.trivial)} — ${escapeHtml(item.iupac)}</div>`;
        matchState.selectedNameId = null;
        matchState.selectedFormulaId = null;
        renderMatchHud();

        if (matchState.matchedIds.size === matchState.items.length) {
          finishMatchMode();
        }
      } else {
        matchState.errors += 1;
        nameBtn.classList.add('wrong');
        formBtn.classList.add('wrong');
        matchState.selectedNameId = null;
        matchState.selectedFormulaId = null;
        renderMatchHud();
        setTimeout(() => {
          nameBtn.classList.remove('selected', 'wrong');
          formBtn.classList.remove('selected', 'wrong');
        }, 420);
      }
    }
  }

  async function finishMatchMode() {
    stopMatchTimer();
    const levelLabel = getLevelLabel(matchState.levelMode);
    const sectionLabel = SECTION_LABELS[matchState.sectionMode] || 'Все разделы';
    const timeStr = formatTime(matchState.seconds);

    matchVictoryEl.classList.add('visible');
    matchVictorySubEl.textContent =
      `Соединено ${matchState.items.length} пар за ${timeStr} · Ошибок: ${matchState.errors}`;
    lastMatchMessage =
      `🔗 «Соедини пары» в ХимКлик (${levelLabel}, ${sectionLabel}): ${matchState.items.length} пар за ${timeStr}, ошибок: ${matchState.errors}!`;

    await addRecordAsync({
      mode: 'Пары',
      level: levelLabel,
      section: sectionLabel,
      score: `${matchState.items.length} пар · ош. ${matchState.errors}`,
      time: timeStr,
      date: new Date().toLocaleDateString('ru-RU')
    });
  }

  document.getElementById('btn-start-match').addEventListener('click', startMatchMode);
  document.getElementById('btn-match-again').addEventListener('click', startMatchMode);
  document.getElementById('btn-match-share').addEventListener('click', () => shareVkMessage(lastMatchMessage));

  // =========================================================================
  // TAB 2: REFERENCE
  // =========================================================================
  const refListEl = document.getElementById('ref-list');
  const refCountEl = document.getElementById('ref-count');
  const refSectionEl = document.getElementById('ref-section');
  const refSearchEl = document.getElementById('ref-search');
  const refHideFormulasEl = document.getElementById('ref-hide-formulas');
  const refHideNamesEl = document.getElementById('ref-hide-names');
  const refLevelBtns = document.querySelectorAll('[data-ref-level]');
  let refLevelFilter = 'all';

  function renderReference() {
    const secFilter = refSectionEl.value;
    const query = refSearchEl.value.trim().toLowerCase();
    const hideFormulas = refHideFormulasEl.checked;
    const hideNames = refHideNamesEl.checked;

    const filtered = CHEM_DATA_V2.filter((item) => {
      if (refLevelFilter !== 'all' && item.level !== refLevelFilter) return false;
      if (secFilter === 'inorganic' && item.section !== 'inorganic') return false;
      if (secFilter === 'organic-all' && item.group !== 'organic') return false;
      if (secFilter.startsWith('organic-') && secFilter !== 'organic-all' && item.section !== secFilter) return false;
      if (!query) return true;
      return (
        item.trivial.toLowerCase().includes(query) ||
        item.formulaPlain.toLowerCase().includes(query) ||
        item.iupac.toLowerCase().includes(query) ||
        item.note.toLowerCase().includes(query)
      );
    });

    refCountEl.textContent = `${filtered.length} из ${CHEM_DATA_V2.length}`;

    if (filtered.length === 0) {
      refListEl.innerHTML = '<div class="empty-state">Ничего не найдено по вашему запросу.</div>';
      return;
    }

    refListEl.innerHTML = filtered.map((item) => `
      <div class="ref-item-card">
        <div class="ref-item-top">
          <div class="ref-item-name">
            <span class="${hideNames ? 'spoiler' : ''}">${escapeHtml(item.trivial)}</span>
          </div>
          <div class="ref-item-badges">
            <span class="memo-card-level lvl-pill-${item.level}">${LEVEL_LABELS[item.level]}</span>
          </div>
        </div>
        <div class="ref-item-formula">
          <span class="${hideFormulas ? 'spoiler' : ''}">${item.formulaHtml}</span>
        </div>
        <div class="ref-item-iupac">${escapeHtml(item.iupac)}</div>
        <div class="ref-item-note">${escapeHtml(item.note)}</div>
      </div>
    `).join('');

    refListEl.querySelectorAll('.spoiler').forEach((el) => {
      el.addEventListener('click', () => el.classList.toggle('revealed'));
    });
  }

  refLevelBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      refLevelFilter = btn.dataset.refLevel;
      refLevelBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderReference();
    });
  });

  refSectionEl.addEventListener('change', renderReference);
  refSearchEl.addEventListener('input', renderReference);
  refHideFormulasEl.addEventListener('change', renderReference);
  refHideNamesEl.addEventListener('change', renderReference);

  // =========================================================================
  // TAB 3: RECORDS
  // =========================================================================
  const recordsContainerEl = document.getElementById('records-container');
  const recModeBtns = document.querySelectorAll('[data-rec-mode]');
  let recModeFilter = 'all';

  function renderRecords() {
    const filtered = recModeFilter === 'all'
      ? cachedRecords
      : cachedRecords.filter((r) => r.mode === recModeFilter);

    if (filtered.length === 0) {
      recordsContainerEl.innerHTML = '<div class="empty-state">Пока нет сохранённых результатов. Сыграйте в любой тренажёр!</div>';
      return;
    }

    recordsContainerEl.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Режим</th>
            <th>Уровень</th>
            <th>Раздел</th>
            <th>Результат</th>
            <th>Время / Серия</th>
            <th>Дата</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map((r) => `
            <tr>
              <td><strong>${escapeHtml(r.mode || 'Мемо')}</strong></td>
              <td>${escapeHtml(r.level)}</td>
              <td>${escapeHtml(r.section)}</td>
              <td><strong>${escapeHtml(r.score)}</strong></td>
              <td>${escapeHtml(r.time)}</td>
              <td style="color: var(--text-muted);">${escapeHtml(r.date)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  recModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      recModeFilter = btn.dataset.recMode;
      recModeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderRecords();
    });
  });

  document.getElementById('btn-clear-records').addEventListener('click', async () => {
    if (!confirm('Очистить список ваших рекордов?')) return;
    cachedRecords = [];
    try { localStorage.removeItem(RECORDS_KEY); } catch {}
    if (isInsideVk && hasVkBridge) {
      try { await window.vkBridge.send('VKWebAppStorageSet', { key: RECORDS_KEY, value: '[]' }); } catch {}
    }
    renderRecords();
  });

  // ==================== INIT ====================
  syncSectionOptionsWithLevel();
  loadRecordsAsync().then(() => renderRecords());
  startNewMemo();
  renderReference();
  initVk();
})();
