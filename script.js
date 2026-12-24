/* ============================================================================
 * ENGLESKI OD NULE: 3 ČAROBNA MOSTA — LOGIKA IGRE (script.js)
 * 100% Vanilla JS, offline, Web Speech API (en-GB -> en-US), localStorage.
 * ============================================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "engleskiOdNule_v1";
  const DATA = window.GAME_DATA;
  if (!DATA || !Array.isArray(DATA.LEVELS)) return;

  /* --------------------------------------------------------------------------
   * 1. PODRAZUMIJEVANO STANJE I ČUVANJE U localStorage
   * -------------------------------------------------------------------------- */
  function createDefaultState() {
    return {
      unlockedIndex: 0, // Nivo 0 je otključan na početku
      levelStars: {},   // { "lvl-0": 24, ... }
      xp: 0,
      streak: 0,
      bestStreak: 0,
      difficultIds: [], // Lista ID-jeva zadataka gdje je dijete zapelo
      settings: {
        slowSpeed: true,       // Default: Sporo (0.72x)
        showPhonetics: true,   // Default: Štake UKLJUČENO
        showTranslation: true, // Default: Prevod UKLJUČENO (u 0-4)
        autoSound: true,       // Default: Auto-čitanje UKLJUČENO
        parentMode: false      // Default: Roditeljski mod isključen
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      return {
        ...def,
        ...parsed,
        settings: { ...def.settings, ...(parsed.settings || {}) },
        levelStars: parsed.levelStars && typeof parsed.levelStars === "object" ? parsed.levelStars : {},
        difficultIds: Array.isArray(parsed.difficultIds)
          ? Array.from(new Set(parsed.difficultIds))
          : []
      };
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignoriši ako je storage pun ili blokiran
    }
  }

  let state = loadState();

  /* --------------------------------------------------------------------------
   * 2. AUDIO ČITAČ (Web Speech API: en-GB sa fallbackom na en-US)
   *    + BLAGI OFFLINE ZVUČNI EFEKTI (Web Audio API)
   * -------------------------------------------------------------------------- */
  const speechSupport = (function () {
    try {
      return (
        typeof window !== "undefined" &&
        "speechSynthesis" in window &&
        Boolean(window.speechSynthesis) &&
        typeof window.SpeechSynthesisUtterance === "function"
      );
    } catch (e) {
      return false;
    }
  })();

  let cachedVoice = null;
  let activeSpeakBtn = null;
  let speakFallbackTimer = null;

  function clearSpeakingIndicator() {
    if (speakFallbackTimer) {
      clearTimeout(speakFallbackTimer);
      speakFallbackTimer = null;
    }
    if (activeSpeakBtn) {
      activeSpeakBtn.classList.remove("speaking");
      activeSpeakBtn = null;
    }
  }

  function stopSpeech() {
    clearSpeakingIndicator();
    if (!speechSupport) return;
    try {
      if (typeof window.speechSynthesis.cancel === "function") {
        window.speechSynthesis.cancel();
      }
    } catch (e) {
      // Ignoriši ako speechSynthesis nije dostupan
    }
  }

  function pickEnglishVoice() {
    if (!speechSupport) return null;
    try {
      if (typeof window.speechSynthesis.getVoices !== "function") return null;
      const voices = window.speechSynthesis.getVoices();
      if (!voices || !voices.length) return null;

      const normalizeLang = (v) =>
        v && typeof v.lang === "string" ? v.lang.replace(/_/g, "-").toLowerCase() : "";

      // 1. Pokušaj en-GB
      const gb = voices.find((v) => normalizeLang(v).startsWith("en-gb"));
      if (gb) return gb;

      // 2. Fallback na en-US
      const us = voices.find((v) => normalizeLang(v).startsWith("en-us"));
      if (us) return us;

      // 3. Bilo koji engleski glas
      const anyEn = voices.find((v) => normalizeLang(v).startsWith("en"));
      return anyEn || null;
    } catch (e) {
      return null;
    }
  }

  if (speechSupport) {
    try {
      cachedVoice = pickEnglishVoice();
      const refreshVoice = function () {
        cachedVoice = pickEnglishVoice();
      };
      if (typeof window.speechSynthesis.addEventListener === "function") {
        window.speechSynthesis.addEventListener("voiceschanged", refreshVoice);
      } else if ("onvoiceschanged" in window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = refreshVoice;
      }
    } catch (e) {
      cachedVoice = null;
    }
  }

  function speakEnglish(text, triggerBtn) {
    if (!speechSupport || !text) return;
    const cleanText = String(text).trim();
    if (!cleanText) return;

    try {
      stopSpeech();
      const utter = new window.SpeechSynthesisUtterance(cleanText);
      const voice = cachedVoice || pickEnglishVoice();
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang || "en-GB";
      } else {
        utter.lang = "en-GB";
      }
      utter.rate = state.settings.slowSpeed ? 0.72 : 1.0;
      utter.pitch = 1.0;

      if (triggerBtn) {
        activeSpeakBtn = triggerBtn;
        triggerBtn.classList.add("speaking");
        const clearClass = () => {
          if (activeSpeakBtn === triggerBtn) {
            clearSpeakingIndicator();
          } else {
            triggerBtn.classList.remove("speaking");
          }
        };
        utter.onend = clearClass;
        utter.onerror = clearClass;
        // Sigurnosni tajmer ako pregledač ne ispali onend/onerror
        speakFallbackTimer = setTimeout(clearClass, 8000);
      }

      if (typeof window.speechSynthesis.speak === "function") {
        window.speechSynthesis.speak(utter);
      } else {
        clearSpeakingIndicator();
      }
    } catch (e) {
      clearSpeakingIndicator();
      // Nikad ne smije pući ako uređaj nema glas
    }
  }

  /* Blagi offline zvučni efekti putem Web Audio API (poštuje Auto-zvuk / Tiho) */
  let audioCtx = null;

  function getAudioContext() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!audioCtx) {
        audioCtx = new AudioCtx();
      }
      if (audioCtx.state === "suspended" && typeof audioCtx.resume === "function") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playCorrectChime() {
    if (!state.settings.autoSound) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Blagi dvotonski prijatni ding (C5 -> E5)
      const notes = [
        { freq: 523.25, start: 0, dur: 0.16, peak: 0.1 },
        { freq: 659.25, start: 0.085, dur: 0.24, peak: 0.11 }
      ];

      notes.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(n.freq, now + n.start);

        gain.gain.setValueAtTime(0.0001, now + n.start);
        gain.gain.linearRampToValueAtTime(n.peak, now + n.start + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + n.start);
        osc.stop(now + n.start + n.dur + 0.02);
      });
    } catch (e) {
      // Ignoriši ako Web Audio API nije dostupan
    }
  }

  function playWrongChime() {
    if (!state.settings.autoSound) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // Vrlo nježan, tih i topao "tup" ton bez ikakvog stresa
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.exponentialRampToValueAtTime(155, now + 0.14);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.085, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    } catch (e) {
      // Ignoriši ako Web Audio API nije dostupan
    }
  }

  /* --------------------------------------------------------------------------
   * 3. KONFETI ANIMACIJA (čist Canvas, bez biblioteka)
   * -------------------------------------------------------------------------- */
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas && confettiCanvas.getContext ? confettiCanvas.getContext("2d") : null;
  let confettiPieces = [];
  let confettiAnimId = null;

  function resizeConfetti() {
    if (!confettiCanvas) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeConfetti);
  resizeConfetti();

  function launchConfetti(count) {
    if (!confettiCanvas || !confettiCtx) return;
    const colors = ["#38bdf8", "#34d399", "#fbbf24", "#fb923c", "#a78bfa", "#ffffff"];
    const total = count || 55;
    for (let i = 0; i < total; i++) {
      confettiPieces.push({
        x: window.innerWidth * (0.25 + Math.random() * 0.5),
        y: window.innerHeight * 0.32,
        vx: (Math.random() - 0.5) * 12,
        vy: -(Math.random() * 8 + 4),
        size: Math.random() * 7 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 12,
        life: 1.0
      });
    }
    if (!confettiAnimId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    if (!confettiCanvas || !confettiCtx) {
      confettiAnimId = null;
      return;
    }
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces = confettiPieces.filter((p) => p.life > 0 && p.y < confettiCanvas.height + 30);

    for (const p of confettiPieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.rot += p.vrot;
      p.life -= 0.015;

      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rot * Math.PI) / 180);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      confettiCtx.restore();
    }

    if (confettiPieces.length > 0) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimId = null;
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  /* --------------------------------------------------------------------------
   * 4. POMOĆNE FUNKCIJE ZA TEKST I "ŠTAKE" (NAŠKI IZGOVOR)
   * -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getPhoneticForWord(word) {
    const clean = word.toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, "");
    if (!clean) return "";
    return DATA.PHONETICS[clean] || "";
  }

  function renderWordUnit(word, highlightGoldS) {
    const ph = getPhoneticForWord(word);
    let displayWord = escapeHtml(word);
    if (highlightGoldS && /s$/i.test(word)) {
      displayWord = escapeHtml(word.slice(0, -1)) + '<span class="gold-s">' + escapeHtml(word.slice(-1)) + "</span>";
    }
    return (
      '<span class="word-unit">' +
      '<span class="en-word">' + displayWord + "</span>" +
      (ph ? '<span class="phonetic">' + escapeHtml(ph) + "</span>" : "") +
      "</span>"
    );
  }

  function renderEnglishPhrase(text, options) {
    const opts = options || {};
    if (!text) return "";
    const tokens = text.trim().split(/\s+/);
    const htmlParts = tokens.map((tok) => renderWordUnit(tok, false));
    let joined = htmlParts.join(" ");

    // Ako treba podvući glumca u rečenici (kad dijete pogriješi)
    if (opts.highlightActor && opts.actorText) {
      const actorLower = opts.actorText.trim().toLowerCase();
      const textLower = text.trim().toLowerCase();
      if (textLower === actorLower) {
        return (
          '<span class="actor-highlight ' + (opts.golden ? "golden-actor" : "") + '">' +
          joined +
          "</span>"
        );
      }
      // Pronađi tačan niz riječi glumca unutar teksta (npr. "you" u "you like pizza?")
      const actorWords = actorLower.split(/\s+/);
      const lowerTokens = tokens.map((t) => t.toLowerCase().replace(/[?.!,]+$/g, ""));
      for (let i = 0; i <= lowerTokens.length - actorWords.length; i++) {
        let match = true;
        for (let j = 0; j < actorWords.length; j++) {
          if (lowerTokens[i + j] !== actorWords[j]) {
            match = false;
            break;
          }
        }
        if (match) {
          const beforePart = htmlParts.slice(0, i).join(" ");
          const actorPart =
            '<span class="actor-highlight ' +
            (opts.golden ? "golden-actor" : "") +
            '">' +
            htmlParts.slice(i, i + actorWords.length).join(" ") +
            "</span>";
          const afterPart = htmlParts.slice(i + actorWords.length).join(" ");
          return [beforePart, actorPart, afterPart].filter(Boolean).join(" ");
        }
      }
    }

    return joined;
  }

  function getFullSentenceForTask(task, levelType) {
    if (levelType === "actors-match") {
      return task.answer;
    }
    if (levelType === "hidden-actors") {
      return task.phraseEn + ". " + task.answer;
    }
    const parts = [];
    if (task.before) parts.push(task.before);
    parts.push(task.answer);
    if (task.after) parts.push(task.after);
    return parts.join(" ");
  }

  function getPromptSpeechForTask(task, levelType) {
    if (levelType === "actors-match") return "";
    if (levelType === "hidden-actors") return task.phraseEn;
    // Pročitaj poznate dijelove rečenice (bez praznine)
    const parts = [];
    if (task.before) parts.push(task.before);
    if (task.after) parts.push(task.after);
    return parts.join(" ... ");
  }

  function findTaskById(taskId) {
    for (const lvl of DATA.LEVELS) {
      for (const t of lvl.tasks) {
        if (t.id === taskId) {
          return { task: t, level: lvl };
        }
      }
    }
    return null;
  }

  /* --------------------------------------------------------------------------
   * 5. DOM REFERENCE I NAVIGACIJA POGLEDA
   * -------------------------------------------------------------------------- */
  const views = {
    home: document.getElementById("view-home"),
    lesson: document.getElementById("view-lesson"),
    game: document.getElementById("view-game"),
    summary: document.getElementById("view-summary")
  };

  const toggleSpeedBtn = document.getElementById("toggle-speed");
  const togglePhoneticsBtn = document.getElementById("toggle-phonetics");
  const toggleTranslationBtn = document.getElementById("toggle-translation");
  const toggleAutoSoundBtn = document.getElementById("toggle-autosound");
  const parentModeCheckbox = document.getElementById("checkbox-parent-mode");

  let activeView = "home";
  let currentLevel = null;

  // Sesija igre
  let gameSession = null;
  let hunterAdvanceTimer = null;

  function clearHunterAdvanceTimer() {
    if (hunterAdvanceTimer) {
      clearTimeout(hunterAdvanceTimer);
      hunterAdvanceTimer = null;
    }
  }

  function getActiveTaskLevel() {
    if (!gameSession) return null;
    const item = gameSession.items[gameSession.index];
    return (item && item.levelObj) || gameSession.level || null;
  }

  function showView(name) {
    clearHunterAdvanceTimer();
    stopSpeech();
    activeView = name;
    Object.keys(views).forEach((k) => {
      views[k].classList.toggle("active", k === name);
    });
    updateTopBarUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* --------------------------------------------------------------------------
   * 6. GORNJI PREKIDAČI (UVIJEK VIDLJIVI)
   * -------------------------------------------------------------------------- */
  function updateTopBarUI() {
    // 1. Brzina zvuka
    if (state.settings.slowSpeed) {
      toggleSpeedBtn.innerHTML = '<span class="ctrl-icon" aria-hidden="true">🐢</span><span class="ctrl-label">Sporo (0.72x)</span>';
      toggleSpeedBtn.classList.add("active");
      toggleSpeedBtn.setAttribute("aria-pressed", "true");
    } else {
      toggleSpeedBtn.innerHTML = '<span class="ctrl-icon" aria-hidden="true">🐇</span><span class="ctrl-label">Normalno (1.0x)</span>';
      toggleSpeedBtn.classList.remove("active");
      toggleSpeedBtn.setAttribute("aria-pressed", "false");
    }

    // 2. Štake (izgovor)
    document.body.classList.toggle("hide-phonetics", !state.settings.showPhonetics);
    togglePhoneticsBtn.innerHTML = state.settings.showPhonetics
      ? '<span class="ctrl-icon" aria-hidden="true">🗣️</span><span class="ctrl-label">Štake: DA</span>'
      : '<span class="ctrl-icon" aria-hidden="true">🗣️</span><span class="ctrl-label">Štake: NE</span>';
    togglePhoneticsBtn.classList.toggle("active", state.settings.showPhonetics);
    togglePhoneticsBtn.setAttribute("aria-pressed", String(state.settings.showPhonetics));

    // 3. Prevod na naš jezik
    const activeTaskLevel = activeView === "game" ? getActiveTaskLevel() : null;
    const inHiddenTransLevel = Boolean(activeTaskLevel && activeTaskLevel.hideTranslationByDefault);

    if (inHiddenTransLevel) {
      toggleTranslationBtn.innerHTML = '<span class="ctrl-icon" aria-hidden="true">🔒</span><span class="ctrl-label">Prevod: na dugme</span>';
      toggleTranslationBtn.classList.remove("active");
      toggleTranslationBtn.classList.add("locked-mode");
      toggleTranslationBtn.setAttribute("aria-pressed", "false");
      toggleTranslationBtn.setAttribute("aria-disabled", "true");
      toggleTranslationBtn.title = "U Nivoima 5 i 6 prevod je sakriven iza dugmeta 'Pomoć / Prevod' ili 'Daj trag'";
    } else {
      toggleTranslationBtn.classList.remove("locked-mode");
      toggleTranslationBtn.removeAttribute("aria-disabled");
      toggleTranslationBtn.innerHTML = state.settings.showTranslation
        ? '<span class="ctrl-icon" aria-hidden="true">💬</span><span class="ctrl-label">Prevod: DA</span>'
        : '<span class="ctrl-icon" aria-hidden="true">💬</span><span class="ctrl-label">Prevod: NE</span>';
      toggleTranslationBtn.classList.toggle("active", state.settings.showTranslation);
      toggleTranslationBtn.setAttribute("aria-pressed", String(state.settings.showTranslation));
      toggleTranslationBtn.title = "Prikaži ili sakrij prevod na naš jezik";
    }

    // 4. Auto-zvuk
    toggleAutoSoundBtn.innerHTML = state.settings.autoSound
      ? '<span class="ctrl-icon" aria-hidden="true">🔊</span><span class="ctrl-label">Auto-zvuk</span>'
      : '<span class="ctrl-icon" aria-hidden="true">🔇</span><span class="ctrl-label">Tiho</span>';
    toggleAutoSoundBtn.classList.toggle("active", state.settings.autoSound);
    toggleAutoSoundBtn.setAttribute("aria-pressed", String(state.settings.autoSound));
  }

  toggleSpeedBtn.addEventListener("click", () => {
    state.settings.slowSpeed = !state.settings.slowSpeed;
    saveState();
    updateTopBarUI();
  });

  togglePhoneticsBtn.addEventListener("click", () => {
    state.settings.showPhonetics = !state.settings.showPhonetics;
    saveState();
    updateTopBarUI();
  });

  toggleTranslationBtn.addEventListener("click", () => {
    // U Nivoima 5-6 prevod se otkriva na dugme unutar zadatka
    const activeTaskLevel = activeView === "game" ? getActiveTaskLevel() : null;
    if (activeTaskLevel && activeTaskLevel.hideTranslationByDefault) {
      return;
    }
    state.settings.showTranslation = !state.settings.showTranslation;
    saveState();
    updateTopBarUI();
    if (activeView === "game" && gameSession) {
      renderCurrentTask();
    }
  });

  toggleAutoSoundBtn.addEventListener("click", () => {
    state.settings.autoSound = !state.settings.autoSound;
    saveState();
    updateTopBarUI();
  });

  document.getElementById("btn-brand-home").addEventListener("click", () => {
    renderHome();
    showView("home");
  });

  /* --------------------------------------------------------------------------
   * 7. POČETNA STRANICA (MAPA NIVOA + NAPREDAK)
   * -------------------------------------------------------------------------- */
  function getTotalPossibleStars() {
    return DATA.LEVELS.reduce((sum, lvl) => sum + lvl.tasks.length * 2, 0);
  }

  function getTotalEarnedStars() {
    return DATA.LEVELS.reduce((sum, lvl) => sum + (state.levelStars[lvl.id] || 0), 0);
  }

  function isLevelUnlocked(index) {
    if (state.settings.parentMode) return true;
    return index <= state.unlockedIndex;
  }

  function renderHome() {
    const earned = getTotalEarnedStars();
    const possible = getTotalPossibleStars();
    const pct = possible > 0 ? Math.round((earned / possible) * 100) : 0;

    document.getElementById("stat-stars-text").textContent = earned + " / " + possible;
    document.getElementById("stat-xp-text").textContent = state.xp + " XP";
    document.getElementById("stat-streak-text").textContent = String(state.streak);
    document.getElementById("overall-progress-fill").style.width = pct + "%";
    const overallTrack = document.getElementById("overall-progress-track");
    if (overallTrack) overallTrack.setAttribute("aria-valuenow", String(pct));

    // Roditeljski mod checkbox
    parentModeCheckbox.checked = Boolean(state.settings.parentMode);

    // Baner za teške rečenice
    const validDifficult = state.difficultIds.filter((id) => Boolean(findTaskById(id)));
    const diffBanner = document.getElementById("difficult-banner");
    if (validDifficult.length > 0) {
      diffBanner.classList.remove("hidden");
      document.getElementById("difficult-count").textContent = String(validDifficult.length);
    } else {
      diffBanner.classList.add("hidden");
    }

    // Mapa nivoa
    const mapEl = document.getElementById("level-map");
    mapEl.innerHTML = "";

    DATA.LEVELS.forEach((lvl, idx) => {
      const unlocked = isLevelUnlocked(idx);
      const maxStars = lvl.tasks.length * 2;
      const gotStars = state.levelStars[lvl.id] || 0;

      const card = document.createElement("article");
      card.className = "level-card theme-" + lvl.theme + (unlocked ? "" : " locked");

      card.innerHTML =
        '<div class="level-card-top">' +
          '<div class="level-title-row">' +
            '<div class="level-icon">' + lvl.icon + "</div>" +
            "<div>" +
              '<span class="level-badge">' + escapeHtml(lvl.badge) + "</span>" +
              "<h3>" + escapeHtml(lvl.title) + "</h3>" +
              '<p class="level-subtitle">' + escapeHtml(lvl.subtitle) + "</p>" +
            "</div>" +
          "</div>" +
          '<div class="level-stars-pill">⭐ ' + gotStars + " / " + maxStars + "</div>" +
        "</div>";

      if (unlocked) {
        const actions = document.createElement("div");
        actions.className = "level-actions";

        const learnBtn = document.createElement("button");
        learnBtn.type = "button";
        learnBtn.className = "btn btn-secondary";
        learnBtn.textContent = "📖 Nauči prvo";
        learnBtn.addEventListener("click", () => openLesson(lvl));

        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "btn btn-primary";
        playBtn.textContent = "🎮 Igraj zadatke (" + lvl.tasks.length + ")";
        playBtn.addEventListener("click", () => startLevelGame(lvl));

        actions.appendChild(learnBtn);
        actions.appendChild(playBtn);
        card.appendChild(actions);
      } else {
        const lockNote = document.createElement("div");
        lockNote.className = "level-locked-note";
        lockNote.textContent = lvl.isBonus
          ? "🔒 Bonus nivo — završi Nivo 5 ili uključi Roditeljski mod."
          : "🔒 Završi prethodni nivo da otključaš ovaj!";
        card.appendChild(lockNote);
      }

      mapEl.appendChild(card);
    });
  }

  parentModeCheckbox.addEventListener("change", () => {
    state.settings.parentMode = parentModeCheckbox.checked;
    saveState();
    renderHome();
  });

  // Reset napretka (modal sa potvrdom, Escape i klik na pozadinu)
  const resetModal = document.getElementById("reset-modal");
  const openResetBtn = document.getElementById("btn-open-reset");
  const cancelResetBtn = document.getElementById("btn-cancel-reset");

  function openResetModal() {
    resetModal.classList.remove("hidden");
    resetModal.setAttribute("aria-hidden", "false");
    if (cancelResetBtn) cancelResetBtn.focus();
  }

  function closeResetModal(restoreFocus) {
    if (resetModal.classList.contains("hidden")) return;
    resetModal.classList.add("hidden");
    resetModal.setAttribute("aria-hidden", "true");
    if (restoreFocus && openResetBtn) openResetBtn.focus();
  }

  openResetBtn.addEventListener("click", () => {
    openResetModal();
  });
  cancelResetBtn.addEventListener("click", () => {
    closeResetModal(true);
  });
  resetModal.addEventListener("click", (e) => {
    if (e.target === resetModal) {
      closeResetModal(true);
    }
  });
  document.getElementById("btn-confirm-reset").addEventListener("click", () => {
    state = createDefaultState();
    saveState();
    closeResetModal(false);
    updateTopBarUI();
    renderHome();
  });

  // Globalne prečice na tastaturi (Escape za modal, Enter za sljedeći zadatak)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !resetModal.classList.contains("hidden")) {
      e.preventDefault();
      closeResetModal(true);
      return;
    }

    if (
      e.key === "Enter" &&
      resetModal.classList.contains("hidden") &&
      activeView === "game" &&
      gameSession &&
      gameSession.currentSolved
    ) {
      const nextBtn = document.getElementById("btn-next-task");
      if (!nextBtn) return;
      const active = document.activeElement;
      const isOtherEnabledControl =
        active &&
        active !== document.body &&
        active !== nextBtn &&
        !active.disabled &&
        (active.tagName === "BUTTON" || active.tagName === "A" || active.tagName === "INPUT");
      if (!isOtherEnabledControl) {
        e.preventDefault();
        nextBtn.click();
      }
    }
  });

  // Vježbaj teške rečenice
  document.getElementById("btn-play-difficult").addEventListener("click", () => {
    const items = state.difficultIds
      .map((id) => findTaskById(id))
      .filter(Boolean);
    if (!items.length) return;
    startCustomPractice("Teške rečenice", "🎯", items);
  });

  /* --------------------------------------------------------------------------
   * 8. LEKCIJE ("Nauči prvo")
   * -------------------------------------------------------------------------- */
  document.getElementById("btn-lesson-back").addEventListener("click", () => {
    renderHome();
    showView("home");
  });

  document.getElementById("btn-lesson-to-game").addEventListener("click", () => {
    if (currentLevel) startLevelGame(currentLevel);
  });

  function openLesson(level) {
    currentLevel = level;
    document.getElementById("lesson-badge").textContent = level.badge;
    document.getElementById("lesson-title").textContent = level.title;

    const container = document.getElementById("lesson-content");
    container.innerHTML = "";

    const lesson = level.lesson;

    // Uvodna kartica
    const intro = document.createElement("div");
    intro.className = "lesson-intro";
    intro.textContent = lesson.intro;
    container.appendChild(intro);

    if (lesson.type === "actors-cards") {
      renderActorsLesson(container, lesson);
    } else if (lesson.type === "hidden-examples") {
      renderHiddenExamplesLesson(container, lesson);
    } else if (lesson.type === "be-lesson") {
      renderRulesCards(container, lesson.rules);
      renderBeSentenceBuilder(container);
    } else {
      renderRulesCards(container, lesson.rules);
    }

    showView("lesson");
  }

  function renderActorsLesson(container, lesson) {
    const grid = document.createElement("div");
    grid.className = "actors-grid";

    DATA.ACTORS.forEach((actor) => {
      const card = document.createElement("div");
      card.className = "actor-card" + (actor.golden ? " golden" : "");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", "Poslušaj glumca " + actor.en + " (" + actor.bs + ")");

      card.innerHTML =
        '<div class="actor-emoji" aria-hidden="true">' + actor.emoji + "</div>" +
        '<div class="actor-en">' + escapeHtml(actor.en) + "</div>" +
        '<div class="actor-phonetic phonetic">izgovor: "' + escapeHtml(actor.phonetic) + '"</div>' +
        '<div class="actor-bs">' + escapeHtml(actor.bs) + "</div>" +
        '<span class="actor-team-pill">' + escapeHtml(actor.teamLabel) + "</span>" +
        '<p class="actor-note">' + escapeHtml(actor.note) + "</p>" +
        '<span class="speak-btn" aria-hidden="true">🔊</span>';

      const speakBtn = card.querySelector(".speak-btn");
      const triggerCard = () => {
        card.classList.remove("pop");
        void card.offsetWidth;
        card.classList.add("pop");
        speakEnglish(actor.en, speakBtn);
      };

      card.addEventListener("click", triggerCard);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerCard();
        }
      });

      grid.appendChild(card);
    });

    container.appendChild(grid);

    if (lesson.tip) {
      const tip = document.createElement("div");
      tip.className = "lesson-tip";
      tip.textContent = "💡 " + lesson.tip;
      container.appendChild(tip);
    }
  }

  function renderHiddenExamplesLesson(container, lesson) {
    const grid = document.createElement("div");
    grid.className = "hidden-examples-grid";

    lesson.examples.forEach((ex) => {
      const card = document.createElement("div");
      card.className = "hidden-ex-card" + (ex.golden ? " golden" : "");

      card.innerHTML =
        '<div class="hidden-ex-top">' +
          '<div class="hidden-ex-eq">' +
            "<span>" + ex.emoji + "</span>" +
            "<span>" + renderEnglishPhrase(ex.from) + "</span>" +
            "<span>=</span>" +
            '<span class="hidden-ex-to">' + renderEnglishPhrase(ex.to) + "</span>" +
          "</div>" +
          '<button type="button" class="speak-btn" aria-label="Poslušaj">🔊</button>' +
        "</div>" +
        '<div style="color: var(--text-soft); font-weight: 600;">' + escapeHtml(ex.explain) + "</div>";

      const btn = card.querySelector(".speak-btn");
      btn.addEventListener("click", () => speakEnglish(ex.from.replace("/", ",") + ". " + ex.to, btn));
      grid.appendChild(card);
    });

    container.appendChild(grid);
  }

  function renderRulesCards(container, rules) {
    const grid = document.createElement("div");
    grid.className = "rules-grid";

    rules.forEach((rule) => {
      const card = document.createElement("div");
      card.className = "rule-card" + (rule.golden ? " golden" : "");

      card.innerHTML =
        '<span class="rule-badge">' + escapeHtml(rule.badge) + "</span>" +
        "<h3>" + rule.emoji + " " + escapeHtml(rule.title) + "</h3>" +
        "<p>" + escapeHtml(rule.desc) + "</p>" +
        '<div class="rule-example">' +
          '<div class="rule-example-text">' +
            "<strong>" + renderEnglishPhrase(rule.exampleEn) + "</strong>" +
            "<small>" + escapeHtml(rule.exampleBs) + "</small>" +
          "</div>" +
          '<button type="button" class="speak-btn" aria-label="Poslušaj primjer">🔊</button>' +
        "</div>";

      const btn = card.querySelector(".speak-btn");
      const cleanSpeech = rule.exampleEn.replace(/[|👑→]/g, " ").replace("/", ".");
      btn.addEventListener("click", () => speakEnglish(cleanSpeech, btn));
      grid.appendChild(card);
    });

    container.appendChild(grid);
  }

  /* Interaktivni "Sastavi rečenicu" za Nivo 1 (Plavi most: TO BE) */
  function renderBeSentenceBuilder(container) {
    let selectedActor = DATA.ACTORS[0]; // I
    let selectedEnding = DATA.BE_BUILDER_ENDINGS[0]; // happy

    const box = document.createElement("div");
    box.className = "builder-box";

    box.innerHTML =
      "<h3>🧩 Isprobaj sam: Sastavi rečenicu!</h3>" +
      "<p>Klikni na <strong>Glumca</strong>, pa na <strong>Kraj rečenice</strong> — Plavi most će se sam spojiti i pročitati rečenicu!</p>" +
      '<div class="builder-step-label">1. Izaberi Glumca:</div>' +
      '<div class="builder-chips" id="builder-actors"></div>' +
      '<div class="builder-step-label">2. Izaberi Kraj rečenice:</div>' +
      '<div class="builder-chips" id="builder-endings"></div>' +
      '<div class="builder-result" id="builder-result"></div>';

    container.appendChild(box);

    const actorsWrap = box.querySelector("#builder-actors");
    const endingsWrap = box.querySelector("#builder-endings");
    const resultWrap = box.querySelector("#builder-result");

    function updateBuilder(shouldSpeak) {
      // Ažuriraj aktivna dugmad
      Array.from(actorsWrap.children).forEach((btn, i) => {
        const isSel = DATA.ACTORS[i].id === selectedActor.id;
        btn.classList.toggle("selected", isSel);
        btn.setAttribute("aria-pressed", String(isSel));
      });
      Array.from(endingsWrap.children).forEach((btn, i) => {
        const isSel = DATA.BE_BUILDER_ENDINGS[i].en === selectedEnding.en;
        btn.classList.toggle("selected", isSel);
        btn.setAttribute("aria-pressed", String(isSel));
      });

      const fullEn = selectedActor.en + " " + selectedActor.be + " " + selectedEnding.en + ".";
      const teamInfo = selectedActor.golden ? "👑 Zlatna S-ekipa → IS" : selectedActor.id === "I" ? "Privatni drug → AM" : "Društvo → ARE";

      resultWrap.innerHTML =
        "<div>" +
          '<div class="builder-sentence-display">' +
            "<span>" + selectedActor.emoji + "</span>" +
            renderEnglishPhrase(selectedActor.en) +
            '<span class="builder-bridge-pill">' + renderEnglishPhrase(selectedActor.be) + "</span>" +
            renderEnglishPhrase(selectedEnding.en + ".") +
            "<span>" + selectedEnding.emoji + "</span>" +
          "</div>" +
          '<div class="builder-bs">' +
            escapeHtml(selectedActor.bs + " → " + selectedEnding.bs) +
            ' &nbsp;•&nbsp; <span style="color: var(--gold);">' + escapeHtml(teamInfo) + "</span>" +
          "</div>" +
        "</div>" +
        '<button type="button" class="speak-btn" id="builder-speak-btn" aria-label="Pročitaj sastavljenu rečenicu">🔊</button>';

      const speakBtn = resultWrap.querySelector("#builder-speak-btn");
      speakBtn.addEventListener("click", () => speakEnglish(fullEn, speakBtn));

      if (shouldSpeak && state.settings.autoSound) {
        speakEnglish(fullEn, speakBtn);
      }
    }

    DATA.ACTORS.forEach((actor) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "builder-chip" + (actor.golden ? " golden-chip" : "");
      btn.innerHTML = actor.emoji + " " + escapeHtml(actor.en) + (actor.golden ? " 👑" : "");
      btn.addEventListener("click", () => {
        selectedActor = actor;
        updateBuilder(true);
      });
      actorsWrap.appendChild(btn);
    });

    DATA.BE_BUILDER_ENDINGS.forEach((ending) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "builder-chip";
      btn.innerHTML = ending.emoji + " " + escapeHtml(ending.en);
      btn.addEventListener("click", () => {
        selectedEnding = ending;
        updateBuilder(true);
      });
      endingsWrap.appendChild(btn);
    });

    updateBuilder(false);
  }

  /* --------------------------------------------------------------------------
   * 9. MOTOR IGRE (SVI NIVOI + LOVAC NA S + MINI KONTROLNI + PONAVLJANJE)
   * -------------------------------------------------------------------------- */
  document.getElementById("btn-game-back").addEventListener("click", () => {
    renderHome();
    showView("home");
  });

  function startLevelGame(level, subsetTasks) {
    const rawTasks = subsetTasks || level.tasks;
    if (!rawTasks || !rawTasks.length) return;
    currentLevel = level;
    const tasksList = rawTasks.map((t) => ({
      task: t,
      levelType: level.type,
      levelObj: level
    }));

    gameSession = {
      mode: subsetTasks ? "retry-mistakes" : "level",
      level: level,
      title: (subsetTasks ? "🔁 " : "") + level.badge + ": " + level.title,
      items: tasksList,
      index: 0,
      runStars: 0,
      runXp: 0,
      firstTryCount: 0,
      mistakes: [], // { task, levelType, levelObj }
      currentFailedOnce: false,
      currentSolved: false,
      hunterStepPassed: false, // Za Nivo 4 (Korak 1: DA / NE)
      hunterWrongChoice: null, // Zapamti pogrešan DA/NE klik kod re-rendera
      wrongAttempts: [],       // Zapamti pogrešne opcije kod re-rendera
      lastWarmHint: "",        // Zapamti toplu poruku kod re-rendera
      clueLevel: 0,            // Za Nivo 5 (0 = skriveno, 1 = glumac, 2 = prevod+emoji)
      translationRevealed: false // Za Nivo 6 dugme "Pomoć / Prevod"
    };

    showView("game");
    renderCurrentTask();
  }

  function startCustomPractice(title, icon, foundItems) {
    if (!foundItems || !foundItems.length) return;
    currentLevel = null;
    gameSession = {
      mode: "difficult",
      level: null,
      title: icon + " " + title,
      items: foundItems.map((f) => ({
        task: f.task,
        levelType: f.level.type,
        levelObj: f.level
      })),
      index: 0,
      runStars: 0,
      runXp: 0,
      firstTryCount: 0,
      mistakes: [],
      currentFailedOnce: false,
      currentSolved: false,
      hunterStepPassed: false,
      hunterWrongChoice: null,
      wrongAttempts: [],
      lastWarmHint: "",
      clueLevel: 0,
      translationRevealed: false
    };

    showView("game");
    renderCurrentTask();
  }

  function updateGameProgressBar(completedCount, totalCount) {
    const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    document.getElementById("game-progress-fill").style.width = pct + "%";
    const track = document.getElementById("game-progress-track");
    if (track) track.setAttribute("aria-valuenow", String(pct));
  }

  function renderCurrentTask() {
    clearHunterAdvanceTimer();
    const s = gameSession;
    const current = s.items[s.index];
    const task = current.task;
    const lType = current.levelType;
    const lObj = current.levelObj;

    updateTopBarUI();

    // Ažuriraj HUD
    document.getElementById("game-level-badge").textContent = s.title;
    document.getElementById("game-counter").textContent = (s.index + 1) + " / " + s.items.length;
    document.getElementById("game-run-stars").textContent = String(s.runStars);
    updateGameProgressBar(s.currentSolved ? s.index + 1 : s.index, s.items.length);

    const stage = document.getElementById("task-stage");
    const bridgeTheme = task.bridge || (lObj && lObj.bridge) || (lType === "s-hunter" ? "gold" : "");
    stage.className = "task-stage" + (bridgeTheme ? " bridge-" + bridgeTheme : "");
    stage.innerHTML = "";

    // Gornji red zadatka
    const topRow = document.createElement("div");
    topRow.className = "task-top-row";
    let instructionText = "Izaberi tačan odgovor:";
    if (lType === "actors-match") instructionText = "Koji je ovo glumac na engleskom?";
    else if (lType === "hidden-actors") instructionText = "Koji se glumac krije iza ovih riječi?";
    else if (lType === "s-hunter") instructionText = s.hunterStepPassed ? "Korak 2: Sad ulovi pravi most!" : "Korak 1: Pogledaj glumca u rečenici!";
    else if (lType === "mini-test") instructionText = "Mini kontrolni: Izaberi tačnu riječ za prazninu!";

    topRow.innerHTML = '<div class="task-instruction">' + escapeHtml(instructionText) + "</div>";
    stage.appendChild(topRow);

    // Glavna kutija sa rečenicom / zadatkom
    const sentenceBox = document.createElement("div");
    sentenceBox.className = "sentence-box";
    stage.appendChild(sentenceBox);

    const isMiniTest = lType === "mini-test";
    const isHiddenTransLevel = lObj && lObj.hideTranslationByDefault;

    const showEmoji = isMiniTest ? (s.clueLevel >= 2 || s.currentSolved) : true;
    const showTranslation = isMiniTest
      ? (s.clueLevel >= 2 || s.currentSolved)
      : isHiddenTransLevel
        ? (s.translationRevealed || s.currentSolved)
        : state.settings.showTranslation;

    // Prikaz sadržaja u sentenceBox
    const mainRow = document.createElement("div");
    mainRow.className = "sentence-main-row";

    if (lType === "actors-match") {
      mainRow.innerHTML =
        '<span class="task-emoji-big">' + task.emoji + "</span>" +
        '<div class="sentence-words">' + escapeHtml(task.promptBs) + "</div>";
      sentenceBox.appendChild(mainRow);
    } else if (lType === "hidden-actors") {
      const wordsHtml = renderEnglishPhrase(task.phraseEn, {
        highlightActor: s.currentFailedOnce,
        actorText: task.phraseEn,
        golden: task.golden
      });
      mainRow.innerHTML =
        '<span class="task-emoji-big">' + task.emoji + "</span>" +
        '<div class="sentence-words">' + wordsHtml + "</div>" +
        '<button type="button" class="speak-btn" id="task-speak-btn" aria-label="Poslušaj">🔊</button>';
      sentenceBox.appendChild(mainRow);

      if (showTranslation) {
        const tr = document.createElement("div");
        tr.className = "translation-pill";
        tr.textContent = "💬 " + task.phraseBs;
        sentenceBox.appendChild(tr);
      }

      const spBtn = mainRow.querySelector("#task-speak-btn");
      spBtn.addEventListener("click", () => speakEnglish(task.phraseEn, spBtn));
    } else {
      // fill-blank, s-hunter, mini-test
      const beforeHtml = task.before
        ? renderEnglishPhrase(task.before, {
            highlightActor: s.currentFailedOnce,
            actorText: task.actor,
            golden: task.golden || task.isGolden
          })
        : "";

      const blankHtml = s.currentSolved
        ? '<span class="blank-slot filled">' + renderWordUnit(task.answer, false) + "</span>"
        : '<span class="blank-slot">___</span>';

      const afterHtml = task.after
        ? renderEnglishPhrase(task.after, {
            highlightActor: s.currentFailedOnce,
            actorText: task.actor,
            golden: task.golden || task.isGolden
          })
        : "";

      const emojiHtml = showEmoji && task.emoji ? '<span class="task-emoji-big">' + task.emoji + "</span>" : "";

      mainRow.innerHTML =
        emojiHtml +
        '<div class="sentence-words">' +
          [beforeHtml, blankHtml, afterHtml].filter(Boolean).join(" ") +
        "</div>" +
        '<button type="button" class="speak-btn" id="task-speak-btn" aria-label="Poslušaj rečenicu">🔊</button>';
      sentenceBox.appendChild(mainRow);

      const spBtn = mainRow.querySelector("#task-speak-btn");
      spBtn.addEventListener("click", () => {
        const textToSpeak = s.currentSolved
          ? getFullSentenceForTask(task, lType)
          : getPromptSpeechForTask(task, lType);
        speakEnglish(textToSpeak, spBtn);
      });

      // U Nivou 5: 1. klik "Daj trag" otkriva skrivenog glumca
      if (isMiniTest && s.clueLevel >= 1 && task.actorReveal) {
        const cluePill = document.createElement("div");
        cluePill.className = "actor-clue-pill";
        cluePill.textContent = "🕵️ Glumac: " + task.actor + " → " + task.actorReveal;
        sentenceBox.appendChild(cluePill);
      }

      if (showTranslation && task.bs) {
        const tr = document.createElement("div");
        tr.className = "translation-pill";
        tr.textContent = "💬 " + task.bs;
        sentenceBox.appendChild(tr);
      }
    }

    // Pomoćna dugmad za Nivo 5 ("Daj trag") i Nivo 6 ("Pomoć / Prevod")
    if (!s.currentSolved) {
      if (isMiniTest && s.clueLevel < 2) {
        const clueBar = document.createElement("div");
        clueBar.className = "clue-actions";
        const clueBtn = document.createElement("button");
        clueBtn.type = "button";
        clueBtn.className = "btn btn-secondary";
        clueBtn.textContent = s.clueLevel === 0 ? "💡 Daj trag (otkrij glumca)" : "💡 Daj još trag (prevod + slika)";
        clueBtn.addEventListener("click", () => {
          s.clueLevel += 1;
          renderCurrentTask();
        });
        clueBar.appendChild(clueBtn);
        stage.appendChild(clueBar);
      } else if (!isMiniTest && isHiddenTransLevel && !s.translationRevealed) {
        const clueBar = document.createElement("div");
        clueBar.className = "clue-actions";
        const helpBtn = document.createElement("button");
        helpBtn.type = "button";
        helpBtn.className = "btn btn-secondary";
        helpBtn.textContent = "💬 Pomoć / Prevod";
        helpBtn.addEventListener("click", () => {
          s.translationRevealed = true;
          renderCurrentTask();
        });
        clueBar.appendChild(helpBtn);
        stage.appendChild(clueBar);
      }
    }

    // Kontejner za povratnu poruku (topla poruka ili uspjeh)
    const feedbackSlot = document.createElement("div");
    feedbackSlot.id = "feedback-slot";
    feedbackSlot.setAttribute("aria-live", "polite");
    feedbackSlot.setAttribute("aria-atomic", "true");

    // NIVO 4 KORAK 1: "Je li glumac Zlatna S-ekipa?"
    if (lType === "s-hunter" && !s.hunterStepPassed && !s.currentSolved) {
      const hunterBox = document.createElement("div");
      hunterBox.className = "hunter-step-box";
      hunterBox.innerHTML =
        '<h3>👑 Je li glumac "' + escapeHtml(task.actor) + '" Zlatna S-ekipa?</h3>' +
        '<div class="hunter-yn-grid">' +
          '<button type="button" class="option-btn" data-yn="yes">DA 👑</button>' +
          '<button type="button" class="option-btn" data-yn="no">NE</button>' +
        "</div>";

      const yesBtn = hunterBox.querySelector('[data-yn="yes"]');
      const noBtn = hunterBox.querySelector('[data-yn="no"]');

      if (s.hunterWrongChoice === true) {
        yesBtn.classList.add("wrong-soft");
        yesBtn.disabled = true;
      } else if (s.hunterWrongChoice === false) {
        noBtn.classList.add("wrong-soft");
        noBtn.disabled = true;
      }

      const handleHunterChoice = (choseYes, btn) => {
        if (s.hunterStepPassed) return;
        if (choseYes === task.isGolden) {
          yesBtn.disabled = true;
          noBtn.disabled = true;
          btn.classList.add("correct-hit");
          s.hunterStepPassed = true;
          s.lastWarmHint = "";
          playCorrectChime();
          const sessionRef = s;
          hunterAdvanceTimer = setTimeout(() => {
            hunterAdvanceTimer = null;
            if (activeView === "game" && gameSession === sessionRef) {
              renderCurrentTask();
            }
          }, 260);
        } else {
          btn.classList.add("wrong-soft");
          btn.disabled = true;
          s.currentFailedOnce = true;
          s.hunterWrongChoice = choseYes;
          s.lastWarmHint = task.goldenHint;
          playWrongChime();
          // Odmah podvuci glumca u rečenici
          const wordsEl = sentenceBox.querySelector(".sentence-words");
          if (wordsEl) {
            const bHtml = task.before
              ? renderEnglishPhrase(task.before, { highlightActor: true, actorText: task.actor, golden: task.isGolden })
              : "";
            const aHtml = task.after
              ? renderEnglishPhrase(task.after, { highlightActor: true, actorText: task.actor, golden: task.isGolden })
              : "";
            wordsEl.innerHTML = [bHtml, '<span class="blank-slot">___</span>', aHtml].filter(Boolean).join(" ");
          }
          showWarmFeedback(feedbackSlot, task.goldenHint);
        }
      };

      yesBtn.addEventListener("click", () => handleHunterChoice(true, yesBtn));
      noBtn.addEventListener("click", () => handleHunterChoice(false, noBtn));

      stage.appendChild(hunterBox);
      stage.appendChild(feedbackSlot);
      if (s.lastWarmHint) {
        showWarmFeedback(feedbackSlot, s.lastWarmHint);
      }
      return;
    }

    // DUGMAD ZA ODGOVORE
    const optionsGrid = document.createElement("div");
    optionsGrid.className = "options-grid";
    optionsGrid.setAttribute("role", "group");
    optionsGrid.setAttribute("aria-label", "Ponuđeni odgovori");

    task.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.setAttribute("aria-label", opt);

      // U Nivou 4 istakni slovo S na kraju zlatnom bojom
      const highlightGoldS = lType === "s-hunter";
      btn.innerHTML = renderWordUnit(opt, highlightGoldS);

      if (s.currentSolved) {
        btn.disabled = true;
        if (opt === task.answer) btn.classList.add("correct-hit");
        else if (s.wrongAttempts.includes(opt)) btn.classList.add("wrong-soft");
      } else if (s.wrongAttempts.includes(opt)) {
        btn.disabled = true;
        btn.classList.add("wrong-soft");
      }

      btn.addEventListener("click", () => {
        if (s.currentSolved) return;
        if (opt === task.answer) {
          handleCorrectAnswer(task, lType, lObj, btn, optionsGrid, feedbackSlot, sentenceBox);
        } else {
          handleWrongAnswer(task, lType, opt, btn, feedbackSlot, sentenceBox);
        }
      });

      optionsGrid.appendChild(btn);
    });

    stage.appendChild(optionsGrid);
    stage.appendChild(feedbackSlot);

    // Ako je zadatak već riješen (npr. nakon promjene prekidača prevoda), ponovo prikaži dugme Dalje
    if (s.currentSolved) {
      showSuccessFeedback(feedbackSlot, task, lType, s.currentFailedOnce ? 1 : 2);
    } else if (s.lastWarmHint) {
      showWarmFeedback(feedbackSlot, s.lastWarmHint);
    }
  }

  function handleWrongAnswer(task, lType, chosenOption, clickedBtn, feedbackSlot, sentenceBox) {
    const s = gameSession;
    clickedBtn.classList.add("wrong-soft");
    clickedBtn.disabled = true;
    s.currentFailedOnce = true;
    if (!s.wrongAttempts.includes(chosenOption)) {
      s.wrongAttempts.push(chosenOption);
    }
    s.lastWarmHint = task.hint;
    playWrongChime();

    // Podvuci glumca odmah u rečenici
    if (lType === "hidden-actors") {
      const wordsEl = sentenceBox.querySelector(".sentence-words");
      if (wordsEl) {
        wordsEl.innerHTML = renderEnglishPhrase(task.phraseEn, {
          highlightActor: true,
          actorText: task.phraseEn,
          golden: task.golden
        });
      }
    } else if (lType !== "actors-match") {
      const wordsEl = sentenceBox.querySelector(".sentence-words");
      if (wordsEl) {
        const bHtml = task.before
          ? renderEnglishPhrase(task.before, { highlightActor: true, actorText: task.actor, golden: task.golden || task.isGolden })
          : "";
        const aHtml = task.after
          ? renderEnglishPhrase(task.after, { highlightActor: true, actorText: task.actor, golden: task.golden || task.isGolden })
          : "";
        wordsEl.innerHTML = [bHtml, '<span class="blank-slot">___</span>', aHtml].filter(Boolean).join(" ");
      }
    }

    showWarmFeedback(feedbackSlot, task.hint);
  }

  function handleCorrectAnswer(task, lType, lObj, clickedBtn, optionsGrid, feedbackSlot, sentenceBox) {
    const s = gameSession;
    s.currentSolved = true;
    s.lastWarmHint = "";
    playCorrectChime();

    // Zaključaj sva dugmad i istakni tačno
    Array.from(optionsGrid.children).forEach((b) => {
      b.disabled = true;
    });
    clickedBtn.classList.add("correct-hit");

    // Popuni prazninu u rečenici ako postoji
    const blank = sentenceBox.querySelector(".blank-slot");
    if (blank) {
      blank.classList.add("filled");
      blank.innerHTML = renderWordUnit(task.answer, false);
    }

    // Zvjezdice i XP
    const starsEarned = s.currentFailedOnce ? 1 : 2;
    const xpEarned = s.currentFailedOnce ? 8 : 15;
    s.runStars += starsEarned;
    s.runXp += xpEarned;
    state.xp += xpEarned;

    if (!s.currentFailedOnce) {
      s.firstTryCount += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      // Ako je bilo na listi teških rečenica, a sad je riješeno iz prve -> skloni sa liste!
      state.difficultIds = state.difficultIds.filter((id) => id !== task.id);
      launchConfetti(52);
    } else {
      state.streak = 0;
      s.mistakes.push({ task: task, levelType: lType, levelObj: lObj });
      if (!state.difficultIds.includes(task.id)) {
        state.difficultIds.push(task.id);
      }
    }

    saveState();
    document.getElementById("game-run-stars").textContent = String(s.runStars);
    updateGameProgressBar(s.index + 1, s.items.length);

    // Automatski pročitaj cijelu rečenicu
    const fullSpeech = getFullSentenceForTask(task, lType);
    if (state.settings.autoSound && fullSpeech) {
      const spBtn = sentenceBox.querySelector("#task-speak-btn");
      speakEnglish(fullSpeech, spBtn);
    }

    showSuccessFeedback(feedbackSlot, task, lType, starsEarned);
  }

  function showWarmFeedback(slot, message) {
    slot.innerHTML =
      '<div class="feedback-banner warm-hint" role="status">' +
        '<div class="feedback-text"><span aria-hidden="true">💡</span><span>' + escapeHtml(message) + "</span></div>" +
      "</div>";
  }

  function showSuccessFeedback(slot, task, lType, starsEarned) {
    const s = gameSession;
    const isLast = s.index >= s.items.length - 1;
    const starText = starsEarned === 2 ? "⭐⭐ +2 zvjezdice (iz prve!)" : "⭐ +1 zvjezdica (bravo za upornost!)";
    const fullSentence = getFullSentenceForTask(task, lType);
    const finishLabel = s.mode === "level" ? "Završi nivo 🏆" : "Završi vježbu 🏆";

    slot.innerHTML =
      '<div class="feedback-banner success" role="status">' +
        '<div class="feedback-text">' +
          '<span aria-hidden="true">🎉</span>' +
          "<div>" +
            '<div>Tačno! <strong>' + escapeHtml(fullSentence) + "</strong></div>" +
            '<span class="feedback-stars-tag">' + starText + "</span>" +
          "</div>" +
        "</div>" +
        '<button type="button" class="btn btn-primary" id="btn-next-task">' +
          (isLast ? finishLabel : "Sljedeći zadatak →") +
        "</button>" +
      "</div>";

    const nextBtn = slot.querySelector("#btn-next-task");
    nextBtn.addEventListener("click", () => {
      if (isLast) {
        finishGameSession();
      } else {
        s.index += 1;
        s.currentFailedOnce = false;
        s.currentSolved = false;
        s.hunterStepPassed = false;
        s.hunterWrongChoice = null;
        s.wrongAttempts = [];
        s.lastWarmHint = "";
        s.clueLevel = 0;
        s.translationRevealed = false;
        renderCurrentTask();
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 10. ZAVRŠNI EKRAN NIVOA (SUMMARY)
   * -------------------------------------------------------------------------- */
  function finishGameSession() {
    const s = gameSession;
    const totalTasks = s.items.length;
    const maxStars = totalTasks * 2;
    const percent = totalTasks > 0 ? Math.round((s.firstTryCount / totalTasks) * 100) : 100;

    // Sačuvaj najbolji rezultat za nivo i otključaj sljedeći
    if (s.mode === "level" && s.level) {
      const prevBest = state.levelStars[s.level.id] || 0;
      if (s.runStars > prevBest) {
        state.levelStars[s.level.id] = s.runStars;
      }
      const lvlIdx = DATA.LEVELS.findIndex((l) => l.id === s.level.id);
      if (lvlIdx >= 0 && lvlIdx + 1 > state.unlockedIndex && lvlIdx + 1 < DATA.LEVELS.length) {
        state.unlockedIndex = lvlIdx + 1;
      }
      saveState();
    }

    document.getElementById("summary-trophy").textContent = percent >= 80 ? "🏆" : "🌟";
    document.getElementById("summary-title").textContent =
      percent === 100
        ? "Savršeno! Sve iz prvog pokušaja!"
        : percent >= 75
          ? "Bravo, majstore! Odličan posao!"
          : "Svaka čast na upornosti!";

    document.getElementById("summary-subtitle").textContent =
      s.mode === "level" && s.level
        ? "Završio si " + s.level.badge + " (" + s.level.title + "). Svaki korak te vodi bliže petici!"
        : s.mode === "retry-mistakes" && s.level
          ? "Odlično ponavljanje grešaka iz " + s.level.badge + "! Sad ti ide mnogo lakše."
          : "Odlično ponavljanje! Teške rečenice su sada mnogo lakše.";

    document.getElementById("summary-stars").textContent = s.runStars + " / " + maxStars;
    document.getElementById("summary-percent").textContent = percent + "%";
    document.getElementById("summary-xp").textContent = "+" + s.runXp + " XP";

    // Lista grešaka
    const mistakesBox = document.getElementById("summary-mistakes-box");
    const mistakesList = document.getElementById("summary-mistakes-list");
    const retryBtn = document.getElementById("btn-retry-mistakes");

    mistakesList.innerHTML = "";
    if (s.mistakes.length > 0) {
      mistakesBox.classList.remove("hidden");
      retryBtn.classList.remove("hidden");

      s.mistakes.forEach((m) => {
        const li = document.createElement("li");
        li.className = "mistake-item";
        const fullEn = getFullSentenceForTask(m.task, m.levelType);
        const desc = m.task.bs || m.task.phraseBs || m.task.promptBs || "";

        li.innerHTML =
          "<div>" +
            "<strong>" + escapeHtml(fullEn) + "</strong>" +
            "<small>" + escapeHtml(desc) + " — " + escapeHtml(m.task.hint) + "</small>" +
          "</div>" +
          '<button type="button" class="speak-btn" aria-label="Poslušaj: ' + escapeHtml(fullEn) + '">🔊</button>';

        const spBtn = li.querySelector(".speak-btn");
        spBtn.addEventListener("click", () => speakEnglish(fullEn, spBtn));
        mistakesList.appendChild(li);
      });

      retryBtn.onclick = () => {
        if (s.level) {
          startLevelGame(s.level, s.mistakes.map((m) => m.task));
        } else {
          const items = s.mistakes.map((m) => ({
            task: m.task,
            level: m.levelObj || { type: m.levelType, hideTranslationByDefault: false }
          }));
          startCustomPractice("Ponavljanje grešaka", "🔁", items);
        }
      };
    } else {
      mistakesBox.classList.add("hidden");
      retryBtn.classList.add("hidden");
    }

    // Dugme "Sljedeći nivo"
    const nextLevelBtn = document.getElementById("btn-next-level");
    if (s.level) {
      const idx = DATA.LEVELS.findIndex((l) => l.id === s.level.id);
      const nextLvl = DATA.LEVELS[idx + 1];
      if (nextLvl && isLevelUnlocked(idx + 1)) {
        nextLevelBtn.classList.remove("hidden");
        nextLevelBtn.textContent = "Sljedeći: " + nextLvl.badge + " →";
        nextLevelBtn.onclick = () => openLesson(nextLvl);
      } else {
        nextLevelBtn.classList.add("hidden");
      }
    } else {
      nextLevelBtn.classList.add("hidden");
    }

    launchConfetti(80);
    showView("summary");
  }

  document.getElementById("btn-summary-home").addEventListener("click", () => {
    renderHome();
    showView("home");
  });

  /* --------------------------------------------------------------------------
   * 11. POKRETANJE APLIKACIJE
   * -------------------------------------------------------------------------- */
  updateTopBarUI();
  renderHome();
  showView("home");
})();
