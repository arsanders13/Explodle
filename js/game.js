/**
 * EXPLODLE — Core Game Engine (Restored Colorful Comic Version)
 * --------------------------------------------------------------
 * - Full-width vertical over-and-under physical wire braiding
 * - Standardized 18 Total Answers (3 Tangles x 6 Answers per Tangle)
 * - Up-to-date 2025-2026 categories + non-repeating prompt tracking
 * - Paid Pro gate on "New Random Bomb" + Home Screen with partner's actual art
 */

(function () {
  const CONFIG = window.EXPLODLE_CONFIG;
  const RAW_WIRES = window.EXPLODLE_WIRES;
  const LAUNCH = window.EXPLODLE_LAUNCH || {};

  const STORAGE_KEYS = {
    STATS: "explodle_stats_v1",
    PRO: "explodle_pro_unlocked_v1",
    SEEN_PROMPTS: "explodle_seen_prompts_v1"
  };

  function isDevMode() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("dev") === "1") return true;
      return (
        window.location.protocol === "file:" ||
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1"
      );
    } catch (_) {
      return false;
    }
  }

  function initAnalytics() {
    const id = (LAUNCH.GA4_MEASUREMENT_ID || "").trim();
    if (!id || id === "G-XXXXXXXXXX") return;
    if (typeof window.gtag === "function") return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", id);

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
  }

  function trackEvent(eventName, params = {}) {
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, params);
      }
    } catch (_) {}
  }

  let adsInitialized = false;
  function initAdSlots() {
    const client = (LAUNCH.ADSENSE_CLIENT || "").trim();
    const topSlot = (LAUNCH.ADSENSE_SLOT_GAME_BOTTOM || "").trim();
    const resultsSlot = (LAUNCH.ADSENSE_SLOT_RESULTS || "").trim();
    const topEl = document.getElementById("top-ad-slot");
    const resultsEl = document.getElementById("results-ad-slot");

    const hasValidClient = client && client !== "ca-pub-XXXXXXXXXXXXXXXX";
    if (!hasValidClient || state.isPro) {
      topEl?.classList.add("hidden");
      resultsEl?.classList.add("hidden");
      return;
    }

    if (!adsInitialized) {
      adsInitialized = true;
      const alreadyLoaded = !!document.querySelector('script[src*="adsbygoogle.js"]');
      if (!alreadyLoaded) {
        const s = document.createElement("script");
        s.async = true;
        s.crossOrigin = "anonymous";
        s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
        document.head.appendChild(s);
      }

      const mountUnit = (container, slotId) => {
        if (!container || !slotId) return;
        container.innerHTML = "";
        const ins = document.createElement("ins");
        ins.className = "adsbygoogle";
        ins.style.display = "block";
        ins.style.width = "100%";
        ins.setAttribute("data-ad-client", client);
        ins.setAttribute("data-ad-slot", slotId);
        ins.setAttribute("data-ad-format", "auto");
        ins.setAttribute("data-full-width-responsive", "true");
        container.appendChild(ins);
        container.classList.remove("hidden");
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (_) {}
      };

      mountUnit(topEl, topSlot);
      mountUnit(resultsEl, resultsSlot);
    } else {
      if (topSlot) topEl?.classList.remove("hidden");
      if (resultsSlot) resultsEl?.classList.remove("hidden");
    }
  }

  function getShareSiteUrl() {
    const configured = (LAUNCH.SITE_URL || "").trim();
    if (configured) return configured.replace(/\/$/, "");
    if (window.location.protocol.startsWith("http")) {
      return `${window.location.origin}${window.location.pathname}`.replace(/\/$/, "");
    }
    return "https://explodle.com";
  }

  function checkProUnlockFromUrl() {
    try {
      const expected = (LAUNCH.PRO_UNLOCK_PARAM_VALUE || "").trim();
      if (!expected) return false;
      const params = new URLSearchParams(window.location.search);
      const token = (params.get("pro_unlock") || "").trim();
      if (token && token === expected) {
        setProUnlocked(true);
        trackEvent("pro_unlocked", { method: "checkout_redirect" });
        params.delete("pro_unlock");
        const cleanQuery = params.toString();
        const cleanUrl = `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ""}${window.location.hash}`;
        window.history.replaceState({}, "", cleanUrl);
        return true;
      }
    } catch (_) {}
    return false;
  }

  async function verifyProRestoreCode(rawCode) {
    const code = rawCode.trim();
    if (!code) return { ok: false, message: "Enter your license key or unlock code." };

    const expectedToken = (LAUNCH.PRO_UNLOCK_PARAM_VALUE || "").trim();
    if (expectedToken && code === expectedToken) {
      return { ok: true, method: "unlock_code" };
    }

    if (LAUNCH.ENABLE_LEMON_SQUEEZY_LICENSE_RESTORE) {
      try {
        const res = await fetch("https://api.lemonsqueezy.com/v1/licenses/validate", {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: new URLSearchParams({ license_key: code })
        });
        const data = await res.json();
        const expectedProductId = String(LAUNCH.LEMON_SQUEEZY_PRODUCT_ID || "").trim();
        const matchesProduct =
          !expectedProductId ||
          String(data?.meta?.product_id || "") === expectedProductId;
        if (res.ok && data && data.valid && matchesProduct) {
          return { ok: true, method: "lemon_squeezy_license" };
        }
        return {
          ok: false,
          message: (data && data.error) || "That license key wasn't recognized. Double-check your receipt email."
        };
      } catch (_) {
        return { ok: false, message: "Could not reach license server. Check your internet connection and try again." };
      }
    }

    return { ok: false, message: "Code not recognized. Double-check your receipt email." };
  }

  const state = {
    mode: "daily",
    seedLabel: "",
    timeLeft: CONFIG.TIMER_SECONDS,
    timerId: null,
    isRunning: false,
    isGameOver: false,
    didWin: false,
    usedAdExtend: false,
    isPro: false,
    totalAnswersGiven: 0,
    selectedWireId: null,
    wires: [],
    wireMap: {},
    clusters: [],
    clusterByWireId: {}
  };

  function createSeededRng(seedStr) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function () {
      h += 0x6d2b79f5;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getTodayDateString() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function normalizeText(str) {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function editDistance(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    const dp = Array.from({ length: a.length + 1 }, (_, i) => i);
    for (let j = 1; j <= b.length; j++) {
      let prev = dp[0];
      dp[0] = j;
      for (let i = 1; i <= a.length; i++) {
        const temp = dp[i];
        dp[i] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[i - 1], dp[i]);
        prev = temp;
      }
    }
    return dp[a.length];
  }

  function loadProState() {
    try {
      state.isPro = localStorage.getItem(STORAGE_KEYS.PRO) === "true";
    } catch (_) {
      state.isPro = false;
    }
    updateProUI();
  }

  function setProUnlocked(unlocked) {
    state.isPro = unlocked;
    try {
      localStorage.setItem(STORAGE_KEYS.PRO, unlocked ? "true" : "false");
    } catch (_) {}
    updateProUI();
  }

  function updateProUI() {
    if (state.isPro) {
      ["top-ad-slot", "results-ad-slot"].forEach((id) => {
        document.getElementById(id)?.classList.add("hidden");
      });
    } else {
      initAdSlots();
    }
    document.querySelectorAll(".pro-pill").forEach((el) => {
      el.textContent = state.isPro ? "UNLOCKED" : "PRO";
    });
  }

  function getSeenPromptIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SEEN_PROMPTS);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function markPromptsSeen(promptIds) {
    try {
      const seen = getSeenPromptIds();
      promptIds.forEach((id) => seen.add(id));
      localStorage.setItem(STORAGE_KEYS.SEEN_PROMPTS, JSON.stringify([...seen]));
    } catch (_) {}
  }

  function getRemainingForWire(wireId) {
    const wire = state.wireMap[wireId];
    const cluster = state.clusterByWireId[wireId];
    if (!wire || !cluster || wire.isDefused) return 0;

    const mySharedCap = Math.max(0, wire.fairShare - 1 - wire.sharedContributed);
    const sharedNeededByMe = Math.min(cluster.sharedTwistsRemaining, mySharedCap);
    return sharedNeededByMe + 1;
  }

  function getCanonicalKey(norm, wire) {
    if (wire.canonicalMap && wire.canonicalMap.has(norm)) {
      return wire.canonicalMap.get(norm);
    }
    return norm;
  }

  function isAnswerValidForWire(norm, wire) {
    if (!norm) return false;
    if (wire.validAnswers.has(norm)) return true;

    if (wire.activeRuleType && window.ExplodleRuleValidator) {
      if (window.ExplodleRuleValidator.checkRule(wire.activeRuleType, norm, wire)) {
        return true;
      }
    }

    const noThe = norm.startsWith("the ") ? norm.slice(4).trim() : norm;
    if (wire.validAnswers.has(noThe)) return true;
    if (noThe.endsWith("s") && wire.validAnswers.has(noThe.slice(0, -1))) return true;
    if (noThe.endsWith("es") && wire.validAnswers.has(noThe.slice(0, -2))) return true;
    if (wire.validAnswers.has(noThe + "s")) return true;

    const collapsed = noThe.replace(/\s+/g, "");
    if (wire.collapsedAnswers && wire.collapsedAnswers.has(collapsed)) return true;

    if (!wire.activeRuleType && noThe.length >= 6) {
      for (const candidate of wire.validAnswers) {
        if (candidate.length >= 6 && editDistance(noThe, candidate) <= 1) {
          return true;
        }
      }
    }

    return false;
  }

  function showHomeScreen() {
    stopTimer();
    renderStatsDisplays();
    document.getElementById("home-screen")?.classList.remove("hidden");
    document.getElementById("game-screen")?.classList.add("hidden");
    closeAllModals();
  }

  function showGameScreen() {
    document.getElementById("home-screen")?.classList.add("hidden");
    document.getElementById("game-screen")?.classList.remove("hidden");
  }

  function initBomb(mode = "daily") {
    stopTimer();
    showGameScreen();

    state.mode = mode;
    const todayStr = getTodayDateString();
    const seedStr =
      mode === "daily"
        ? `EXPLODLE-DAILY-${todayStr}`
        : `EXPLODLE-PRACTICE-${Date.now()}-${Math.random()}`;
    const rng = createSeededRng(seedStr);

    state.seedLabel = mode === "daily" ? `DAILY BOMB #${todayStr}` : "RANDOM BOMB (PRO)";
    state.timeLeft = CONFIG.TIMER_SECONDS;
    state.isRunning = false;
    state.isGameOver = false;
    state.didWin = false;
    state.usedAdExtend = false;
    state.totalAnswersGiven = 0;

    const seenSet = mode === "practice" ? getSeenPromptIds() : new Set();
    const pickedPromptIds = [];

    const clonedWires = RAW_WIRES.map((w) => {
      let pool = w.prompts;
      if (mode === "practice") {
        const unseen = w.prompts.filter((p) => !seenSet.has(p.id));
        if (unseen.length > 0) pool = unseen;
      }
      const promptIdx = Math.floor(rng() * pool.length);
      const chosenPrompt = pool[promptIdx];
      pickedPromptIds.push(chosenPrompt.id);

      const normalizedSet = new Set();
      const collapsedSet = new Set();
      const canonicalMap = new Map();

      chosenPrompt.answers.forEach((ans) => {
        const norm = normalizeText(ans);
        if (norm) {
          normalizedSet.add(norm);
          collapsedSet.add(norm.replace(/\s+/g, ""));
        }
        if (norm.startsWith("the ")) {
          const stripped = norm.slice(4).trim();
          normalizedSet.add(stripped);
          collapsedSet.add(stripped.replace(/\s+/g, ""));
        }
      });

      if (chosenPrompt.canonicalGroups) {
        chosenPrompt.canonicalGroups.forEach((group) => {
          const primary = normalizeText(group[0]);
          group.forEach((alias) => {
            const normAlias = normalizeText(alias);
            normalizedSet.add(normAlias);
            canonicalMap.set(normAlias, primary);
          });
        });
      }

      return {
        ...w,
        shortTitle: chosenPrompt.shortTitle || w.categoryName,
        activePrompt: chosenPrompt.prompt,
        activeRuleType: chosenPrompt.ruleType || null,
        validAnswers: normalizedSet,
        collapsedAnswers: collapsedSet,
        canonicalMap,
        acceptedAnswers: [],
        acceptedCanonicals: new Set(),
        sharedContributed: 0,
        fairShare: 3,
        isDefused: false
      };
    });

    if (mode === "practice") {
      markPromptsSeen(pickedPromptIds);
    }

    for (let i = clonedWires.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [clonedWires[i], clonedWires[j]] = [clonedWires[j], clonedWires[i]];
    }

    const clusterSizes = [2, 2, 3];
    for (let i = clusterSizes.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [clusterSizes[i], clusterSizes[j]] = [clusterSizes[j], clusterSizes[i]];
    }

    state.wires = clonedWires;
    state.wireMap = {};
    clonedWires.forEach((w) => {
      state.wireMap[w.id] = w;
    });

    state.clusters = [];
    state.clusterByWireId = {};
    let cursor = 0;

    clusterSizes.forEach((size, idx) => {
      const slice = clonedWires.slice(cursor, cursor + size);
      cursor += size;
      const wireIds = slice.map((w) => w.id);

      const clusterBudget = CONFIG.ANSWERS_PER_CLUSTER;
      const fairShare = Math.floor(clusterBudget / size);
      const maxSharedTwists = clusterBudget - size;

      slice.forEach((w) => {
        w.fairShare = fairShare;
      });

      const clusterObj = {
        id: `cluster-${idx + 1}`,
        index: idx,
        wireIds,
        clusterBudget,
        maxSharedTwists,
        sharedTwistsRemaining: maxSharedTwists
      };

      state.clusters.push(clusterObj);
      wireIds.forEach((id) => {
        state.clusterByWireId[id] = clusterObj;
      });
    });

    state.selectedWireId = state.wires[0].id;
    state.getRemainingForWire = getRemainingForWire;

    const btnDaily = document.getElementById("btn-mode-daily");
    const btnPractice = document.getElementById("btn-mode-practice");
    if (btnDaily) btnDaily.classList.toggle("is-active", mode === "daily");
    if (btnPractice) btnPractice.classList.toggle("is-active", mode === "practice");

    const statusChip = document.getElementById("bomb-status-chip");
    if (statusChip) {
      statusChip.textContent = "TYPE AN ANSWER TO START CLOCK";
      statusChip.className = "status-chip status-standby";
    }

    const fb = document.getElementById("console-feedback");
    if (fb) {
      fb.textContent = "READY!";
      fb.className = "console-feedback";
    }

    closeAllModals();
    renderAll();
    trackEvent("game_start", { mode });

    const inputEl = document.getElementById("answer-input");
    if (inputEl) {
      inputEl.value = "";
      inputEl.focus();
    }
  }

  function requestRandomBomb() {
    if (state.isPro) {
      initBomb("practice");
    } else {
      closeAllModals();
      document.getElementById("pro-modal")?.classList.remove("hidden");
      trackEvent("pro_modal_open", { source: state.isGameOver ? "results" : "nav" });
    }
  }

  function ensureTimerStarted() {
    if (state.isRunning || state.isGameOver) return;
    state.isRunning = true;
    const statusChip = document.getElementById("bomb-status-chip");
    if (statusChip) {
      statusChip.textContent = "LIVE! CLOCK RUNNING";
      statusChip.className = "status-chip status-armed";
    }

    state.timerId = setInterval(() => {
      if (state.isGameOver) return;
      state.timeLeft = Math.max(0, state.timeLeft - 1);
      updateTimerDisplay();

      if (state.timeLeft <= 0) {
        handleTimerZero();
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    state.isRunning = false;
  }

  function updateTimerDisplay() {
    const timerEl = document.getElementById("led-timer");
    const standbyClock = document.getElementById("partner-clock-standby");
    const liveHousing = document.getElementById("led-timer-housing");
    const showStandbyArt = !state.isRunning && !state.isGameOver && state.timeLeft === CONFIG.TIMER_SECONDS;

    if (standbyClock && liveHousing) {
      standbyClock.classList.toggle("hidden", !showStandbyArt);
      liveHousing.classList.toggle("hidden", showStandbyArt);
    }

    const mins = Math.floor(state.timeLeft / 60);
    const secs = state.timeLeft % 60;
    const formatted = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    if (timerEl) {
      timerEl.textContent = formatted;
      timerEl.classList.toggle("timer-critical", state.timeLeft <= 20 && !state.didWin);
    }
  }

  function selectWire(wireId) {
    if (state.isGameOver) return;
    state.selectedWireId = wireId;
    renderAll();
    document.getElementById("answer-input")?.focus();
  }

  function applyCorrectAnswer(wireId, displayAnswer, canonicalKey) {
    const wire = state.wireMap[wireId];
    const cluster = state.clusterByWireId[wireId];
    if (!wire || !cluster) return false;

    const canAdvanceWire = !wire.isDefused;
    const canRerouteCluster = wire.isDefused && cluster.sharedTwistsRemaining > 0;
    if (!canAdvanceWire && !canRerouteCluster) return false;

    ensureTimerStarted();

    wire.acceptedAnswers.push(displayAnswer);
    if (canonicalKey) wire.acceptedCanonicals.add(canonicalKey);
    state.totalAnswersGiven++;

    let actionType = "UNTWIST";
    if (!wire.isDefused) {
      const neededBefore = getRemainingForWire(wireId);
      if (neededBefore <= 1) {
        wire.isDefused = true;
        actionType = "SNIPPED";
        trackEvent("wire_snipped", {
          wire_id: wire.id,
          category: wire.shortTitle,
          answers_so_far: state.totalAnswersGiven
        });
      } else {
        cluster.sharedTwistsRemaining = Math.max(0, cluster.sharedTwistsRemaining - 1);
        wire.sharedContributed++;
        actionType = "UNTWIST";
      }
    } else if (cluster.sharedTwistsRemaining > 0) {
      cluster.sharedTwistsRemaining = Math.max(0, cluster.sharedTwistsRemaining - 1);
      wire.sharedContributed++;
      actionType = "REROUTE";
    }

    if (state.wires.every((w) => w.isDefused)) {
      handleWin();
      return true;
    }

    if (wire.isDefused && cluster.sharedTwistsRemaining <= 0) {
      const partnerStillOpen = cluster.wireIds.find((id) => !state.wireMap[id].isDefused);
      if (partnerStillOpen) {
        state.selectedWireId = partnerStillOpen;
      } else {
        const nextOpen = state.wires.find((w) => !w.isDefused);
        if (nextOpen) state.selectedWireId = nextOpen.id;
      }
    }

    showFeedbackToast(wire, displayAnswer, actionType, cluster);
    renderAll();
    return true;
  }

  function handleAnswerSubmit(rawInput) {
    if (state.isGameOver) return;
    const norm = normalizeText(rawInput);
    if (!norm) return;

    const wire = state.wireMap[state.selectedWireId];
    const cluster = state.clusterByWireId[state.selectedWireId];
    if (!wire || !cluster) return;

    const canonical = getCanonicalKey(norm, wire);
    const alreadyUsed =
      wire.acceptedCanonicals.has(canonical) ||
      wire.acceptedAnswers.some((a) => normalizeText(a) === norm);

    if (alreadyUsed) {
      triggerInputShake("ALREADY USED ON THIS WIRE!");
      return;
    }

    if (wire.isDefused && cluster.sharedTwistsRemaining <= 0) {
      triggerInputShake("THIS TANGLE IS DONE — PICK ANOTHER WIRE!");
      return;
    }

    if (isAnswerValidForWire(norm, wire)) {
      const inputEl = document.getElementById("answer-input");
      if (inputEl) inputEl.value = "";
      applyCorrectAnswer(wire.id, rawInput.trim().toUpperCase(), canonical);
    } else {
      triggerInputShake("NOPE! TRY ANOTHER ONE (NO TIME PENALTY)");
    }
  }

  function triggerInputShake(message) {
    const consoleBox = document.getElementById("input-console-box");
    const feedbackEl = document.getElementById("console-feedback");
    if (consoleBox) {
      consoleBox.classList.remove("shake-error");
      void consoleBox.offsetWidth;
      consoleBox.classList.add("shake-error");
    }
    if (feedbackEl) {
      feedbackEl.textContent = message;
      feedbackEl.className = "console-feedback feedback-warn";
    }
  }

  function showFeedbackToast(wire, answerText, actionType, cluster) {
    const feedbackEl = document.getElementById("console-feedback");
    if (!feedbackEl) return;

    if (actionType === "SNIPPED") {
      const canStillCarry = cluster.sharedTwistsRemaining > 0;
      feedbackEl.textContent = canStillCarry
        ? `"${answerText}" SNIPPED ${wire.colorName}! KEEP ANSWERING HERE TO UNTWIST NEIGHBOR (${cluster.sharedTwistsRemaining} LEFT)`
        : `"${answerText}" SNIPPED ${wire.colorName}!`;
      feedbackEl.className = "console-feedback feedback-success";
    } else if (actionType === "REROUTE") {
      const partners = cluster.wireIds
        .filter((id) => id !== wire.id && !state.wireMap[id].isDefused)
        .map((id) => state.wireMap[id].colorName.replace(" WIRE", ""))
        .join(" & ");
      feedbackEl.textContent = `"${answerText}" UNCOILED 1 TWIST OFF ${partners || "NEIGHBOR"}!`;
      feedbackEl.className = "console-feedback feedback-reroute";
    } else {
      feedbackEl.textContent = `"${answerText}" — 1 TWIST UNDONE!`;
      feedbackEl.className = "console-feedback feedback-success";
    }
  }

  function handleTimerZero() {
    stopTimer();
    if (!state.usedAdExtend && !state.isPro) {
      document.getElementById("ad-revive-modal")?.classList.remove("hidden");
    } else {
      triggerExplosion();
    }
  }

  function activateRewardedAdBonus() {
    const adModal = document.getElementById("ad-revive-modal");
    const btn = document.getElementById("btn-watch-ad");
    if (!btn) return;

    btn.disabled = true;
    btn.textContent = "ADDING BACKUP BATTERY... (2s)";
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = "WATCH SHORT AD (+30 SECONDS)";
      adModal?.classList.add("hidden");
      state.usedAdExtend = true;
      state.timeLeft = CONFIG.REWARDED_AD_BONUS_SECONDS;
      trackEvent("rewarded_ad_revive", { mode: state.mode });
      updateTimerDisplay();
      ensureTimerStarted();
    }, 1500);
  }

  function triggerExplosion() {
    stopTimer();
    state.isGameOver = true;
    state.didWin = false;
    closeAllModals();

    const statusChip = document.getElementById("bomb-status-chip");
    if (statusChip) {
      statusChip.textContent = "KABOOM! DETONATED";
      statusChip.className = "status-chip status-detonated";
    }

    document.getElementById("bomb-chassis")?.classList.add("chassis-exploded");

    saveStats(false);
    trackEvent("bomb_exploded", {
      mode: state.mode,
      wires_snipped: state.wires.filter((w) => w.isDefused).length,
      total_answers: state.totalAnswersGiven
    });
    openResultsModal(false);
  }

  function handleWin() {
    stopTimer();
    state.isGameOver = true;
    state.didWin = true;

    const statusChip = document.getElementById("bomb-status-chip");
    if (statusChip) {
      statusChip.textContent = "DEFUSED! YOU SAVED THE DAY";
      statusChip.className = "status-chip status-defused";
    }

    renderAll();
    saveStats(true);
    trackEvent("bomb_defused", {
      mode: state.mode,
      time_left: state.timeLeft,
      total_answers: state.totalAnswersGiven
    });
    openResultsModal(true);
  }

  function saveStats(won) {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.STATS);
      const stats = raw ? JSON.parse(raw) : { played: 0, wins: 0, streak: 0, maxStreak: 0 };
      stats.played++;
      if (won) {
        stats.wins++;
        stats.streak++;
        stats.maxStreak = Math.max(stats.maxStreak, stats.streak);
      } else {
        stats.streak = 0;
      }
      localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
    } catch (_) {}
    renderStatsDisplays();
  }

  function getStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.STATS);
      return raw ? JSON.parse(raw) : { played: 0, wins: 0, streak: 0, maxStreak: 0 };
    } catch (_) {
      return { played: 0, wins: 0, streak: 0, maxStreak: 0 };
    }
  }

  function renderStatsDisplays() {
    const stats = getStats();
    const winRate = stats.played > 0 ? `${Math.round((stats.wins / stats.played) * 100)}%` : "0%";

    const pairs = [
      ["home-stat-played", stats.played],
      ["home-stat-wins", stats.wins],
      ["home-stat-winrate", winRate],
      ["home-stat-streak", stats.streak],
      ["home-stat-best", stats.maxStreak],
      ["modal-stat-played", stats.played],
      ["modal-stat-wins", stats.wins],
      ["modal-stat-winrate", winRate],
      ["modal-stat-streak", stats.streak],
      ["modal-stat-best", stats.maxStreak]
    ];

    pairs.forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    });
  }

  function openResultsModal(won) {
    const modal = document.getElementById("results-modal");
    const titleEl = document.getElementById("results-title");
    const subEl = document.getElementById("results-subtitle");
    const shareBox = document.getElementById("share-text-preview");
    if (!modal) return;

    const defusedCount = state.wires.filter((w) => w.isDefused).length;
    if (titleEl) {
      titleEl.textContent = won ? "BOMB DEFUSED!" : "KABOOM! IT BLEW UP!";
      titleEl.className = won ? "results-title title-win" : "results-title title-loss";
    }
    if (subEl) {
      subEl.textContent = won
        ? `You snipped all 7 wires (${state.totalAnswersGiven}/${CONFIG.TOTAL_BOMB_ANSWERS} answers) with ${state.timeLeft}s left on the clock!`
        : `You snipped ${defusedCount}/7 wires (${state.totalAnswersGiven}/${CONFIG.TOTAL_BOMB_ANSWERS} answers) before the timer hit zero.`;
    }

    const stats = getStats();
    document.getElementById("stat-played").textContent = stats.played;
    document.getElementById("stat-winrate").textContent =
      stats.played > 0 ? `${Math.round((stats.wins / stats.played) * 100)}%` : "0%";
    document.getElementById("stat-streak").textContent = stats.streak;
    document.getElementById("stat-maxstreak").textContent = stats.maxStreak;

    const clusterSummary = state.clusters
      .map((c, idx) => {
        const bar = c.wireIds
          .map((id) => {
            const w = state.wireMap[id];
            const tag = w.id.slice(0, 2).toUpperCase();
            return w.isDefused ? `[${tag}:CUT]` : `[${tag}:LIVE]`;
          })
          .join("-");
        return `TANGLE #${idx + 1}: ${bar}`;
      })
      .join("\n");

    if (shareBox) {
      shareBox.textContent = [
        `EXPLODLE — ${state.seedLabel}`,
        `RESULT: ${won ? "DEFUSED" : "EXPLODED"} (${defusedCount}/7 WIRES | ${state.timeLeft}s LEFT)`,
        clusterSummary,
        `ANSWERS: ${state.totalAnswersGiven}/${CONFIG.TOTAL_BOMB_ANSWERS}`,
        `PLAY: ${getShareSiteUrl()}`
      ].join("\n");
    }

    modal.classList.remove("hidden");
  }

  function closeAllModals() {
    ["ad-revive-modal", "results-modal", "rules-modal", "pro-modal"].forEach((id) => {
      document.getElementById(id)?.classList.add("hidden");
    });
    document.getElementById("bomb-chassis")?.classList.remove("chassis-exploded");
  }

  function renderAll() {
    updateTimerDisplay();

    const defusedCount = state.wires.filter((w) => w.isDefused).length;
    const progressEl = document.getElementById("bomb-progress-readout");
    if (progressEl) {
      progressEl.textContent = `${defusedCount}/7 WIRES SNIPPED (${state.totalAnswersGiven}/${CONFIG.TOTAL_BOMB_ANSWERS} ANSWERS)`;
    }

    const seedEl = document.getElementById("bomb-seed-label");
    if (seedEl) seedEl.textContent = state.seedLabel;

    const svgEl = document.getElementById("wiring-bay-svg");
    if (svgEl && window.ExplodleWireRenderer) {
      window.ExplodleWireRenderer.renderWiringBay(svgEl, state, selectWire);
    }

    const stripEl = document.getElementById("wire-selector-strip");
    if (stripEl) {
      stripEl.innerHTML = "";
      state.clusters.forEach((cluster, cIdx) => {
        const clusterWrap = document.createElement("div");
        clusterWrap.className = "cluster-pill-group";
        clusterWrap.style.setProperty("--wire-count", cluster.wireIds.length);

        const clusterTag = document.createElement("div");
        clusterTag.className = "cluster-group-label";
        clusterTag.textContent =
          cluster.sharedTwistsRemaining > 0
            ? `TANGLE #${cIdx + 1} (${cluster.wireIds.length} WIRES • ${cluster.sharedTwistsRemaining} TWISTS)`
            : `TANGLE #${cIdx + 1} (UNTANGLED!)`;
        clusterWrap.appendChild(clusterTag);

        const row = document.createElement("div");
        row.className = "cluster-pill-row";

        cluster.wireIds.forEach((id) => {
          const w = state.wireMap[id];
          const btn = document.createElement("button");
          btn.type = "button";
          const isSelected = state.selectedWireId === id;
          const rem = getRemainingForWire(id);
          const canCarry = w.isDefused && cluster.sharedTwistsRemaining > 0;

          btn.className = `wire-tab-btn ${isSelected ? "is-active" : ""} ${w.isDefused ? "is-cut" : ""}`;
          btn.style.setProperty("--wire-color", w.hex);

          const statusBadge = w.isDefused
            ? canCarry
              ? `+HELP (${cluster.sharedTwistsRemaining})`
              : "SNIPPED"
            : `${rem} LEFT`;

          btn.innerHTML = `
            <span class="wire-tab-dot"></span>
            <span class="wire-tab-info">
              <span class="wire-tab-cat">${w.shortTitle}</span>
              <span class="wire-tab-meta">${statusBadge}</span>
            </span>
          `;
          btn.addEventListener("click", () => selectWire(id));
          row.appendChild(btn);
        });

        clusterWrap.appendChild(row);
        stripEl.appendChild(clusterWrap);
      });
    }

    const activeWire = state.wireMap[state.selectedWireId];
    const activeCluster = state.clusterByWireId[state.selectedWireId];
    if (activeWire && activeCluster) {
      const consoleBox = document.getElementById("input-console-box");
      if (consoleBox) {
        consoleBox.style.setProperty("--active-wire-hex", activeWire.hex);
      }

      const wireBadge = document.getElementById("active-wire-badge");
      if (wireBadge) {
        wireBadge.textContent = `${activeWire.colorName} — ${activeWire.shortTitle.toUpperCase()}`;
        wireBadge.style.backgroundColor = activeWire.hex;
        wireBadge.style.color = "#110f0e";
      }

      const braidExplain = document.getElementById("active-braid-status");
      if (braidExplain) {
        const partners = activeCluster.wireIds
          .filter((id) => id !== activeWire.id)
          .map((id) => state.wireMap[id].shortTitle);
        const rem = getRemainingForWire(activeWire.id);

        if (!activeWire.isDefused) {
          braidExplain.textContent = `Braided with ${partners.join(" & ")} • Needs ${rem} more answer${rem === 1 ? "" : "s"} to snip`;
        } else if (activeCluster.sharedTwistsRemaining > 0) {
          braidExplain.textContent = `UNRAVEL NEIGHBOR: Type ${activeCluster.sharedTwistsRemaining} more here to untwist ${partners.join(" & ")}!`;
        } else {
          braidExplain.textContent = `Tangle completely cleared!`;
        }
      }

      const promptEl = document.getElementById("active-prompt-text");
      if (promptEl) promptEl.textContent = activeWire.activePrompt;

      const chipsEl = document.getElementById("accepted-answers-list");
      if (chipsEl) {
        chipsEl.innerHTML = "";
        if (activeWire.acceptedAnswers.length === 0) {
          const empty = document.createElement("span");
          empty.className = "accepted-empty";
          empty.textContent = "No answers on this wire yet.";
          chipsEl.appendChild(empty);
        } else {
          activeWire.acceptedAnswers.forEach((ans, i) => {
            const chip = document.createElement("span");
            chip.className = "accepted-chip";
            chip.style.backgroundColor = activeWire.hex;
            chip.textContent = `#${i + 1} ${ans}`;
            chipsEl.appendChild(chip);
          });
        }
      }
    }
  }

  function triggerDemoUntwist() {
    if (state.isGameOver) return;
    const wire = state.wireMap[state.selectedWireId];
    if (!wire) return;

    const usedNorms = new Set(wire.acceptedAnswers.map((a) => normalizeText(a)));
    let chosen = "BONUS";
    for (const candidate of wire.validAnswers) {
      if (!usedNorms.has(candidate) && candidate.length > 2) {
        chosen = candidate.toUpperCase();
        break;
      }
    }
    applyCorrectAnswer(wire.id, chosen, getCanonicalKey(normalizeText(chosen), wire));
  }

  window.addEventListener("DOMContentLoaded", () => {
    initAnalytics();
    loadProState();
    const justUnlockedPro = checkProUnlockFromUrl();
    renderStatsDisplays();

    if (isDevMode()) {
      document.getElementById("btn-demo-untwist")?.classList.remove("hidden");
      document.getElementById("btn-dev-unlock-pro")?.classList.remove("hidden");
    }

    if (justUnlockedPro) {
      initBomb("practice");
    }

    const dateNote = document.getElementById("home-date-note");
    if (dateNote) {
      dateNote.textContent = `Today's Bomb: ${getTodayDateString()} • 1 fresh bomb every day`;
    }

    document.getElementById("btn-home-play-daily")?.addEventListener("click", () => initBomb("daily"));
    document.getElementById("btn-home-random-pro")?.addEventListener("click", requestRandomBomb);
    document.getElementById("btn-home-rules")?.addEventListener("click", () => {
      document.getElementById("rules-modal")?.classList.remove("hidden");
    });

    document.getElementById("fallback-logo-badge")?.addEventListener("click", showHomeScreen);

    const form = document.getElementById("answer-form");
    const input = document.getElementById("answer-input");
    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        handleAnswerSubmit(input.value);
      });
    }

    document.getElementById("btn-mode-daily")?.addEventListener("click", () => initBomb("daily"));
    document.getElementById("btn-mode-practice")?.addEventListener("click", requestRandomBomb);
    document.getElementById("btn-demo-untwist")?.addEventListener("click", triggerDemoUntwist);
    document.getElementById("btn-open-rules")?.addEventListener("click", () => {
      document.getElementById("rules-modal")?.classList.remove("hidden");
    });

    document.getElementById("btn-pro-checkout")?.addEventListener("click", () => {
      const checkoutUrl = (LAUNCH.PRO_CHECKOUT_URL || "").trim();
      trackEvent("pro_checkout_click", { configured: Boolean(checkoutUrl) });
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      } else {
        alert(
          "Explodle Pro checkout is being finalized! Add your Lemon Squeezy or Stripe Payment Link to js/launch-config.js to go live."
        );
      }
    });

    document.getElementById("btn-toggle-restore")?.addEventListener("click", () => {
      const restoreForm = document.getElementById("pro-restore-form");
      restoreForm?.classList.toggle("hidden");
      document.getElementById("pro-license-input")?.focus();
    });

    const restoreForm = document.getElementById("pro-restore-form");
    const restoreInput = document.getElementById("pro-license-input");
    const restoreStatus = document.getElementById("pro-restore-status");
    const restoreSubmit = document.getElementById("btn-pro-restore-submit");
    if (restoreForm && restoreInput && restoreStatus) {
      restoreForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (restoreSubmit) restoreSubmit.disabled = true;
        restoreStatus.textContent = "Checking code...";
        restoreStatus.className = "pro-restore-status";

        const result = await verifyProRestoreCode(restoreInput.value);
        if (restoreSubmit) restoreSubmit.disabled = false;

        if (result.ok) {
          restoreStatus.textContent = "EXPLODLE PRO UNLOCKED!";
          restoreStatus.className = "pro-restore-status is-success";
          setProUnlocked(true);
          trackEvent("pro_unlocked", { method: result.method });
          setTimeout(() => initBomb("practice"), 650);
        } else {
          restoreStatus.textContent = result.message;
          restoreStatus.className = "pro-restore-status is-error";
        }
      });
    }

    document.getElementById("btn-dev-unlock-pro")?.addEventListener("click", () => {
      setProUnlocked(true);
      trackEvent("pro_unlocked", { method: "dev_preview" });
      initBomb("practice");
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-close-modal");
        document.getElementById(targetId)?.classList.add("hidden");
      });
    });

    document.getElementById("btn-watch-ad")?.addEventListener("click", activateRewardedAdBonus);
    document.getElementById("btn-let-detonate")?.addEventListener("click", triggerExplosion);
    document.getElementById("btn-play-practice")?.addEventListener("click", requestRandomBomb);

    const btnCopyShare = document.getElementById("btn-copy-share");
    if (btnCopyShare) {
      btnCopyShare.addEventListener("click", () => {
        const txt = document.getElementById("share-text-preview")?.textContent || "";
        if (navigator.clipboard) {
          navigator.clipboard.writeText(txt);
          trackEvent("share_result", { won: state.didWin, mode: state.mode });
          btnCopyShare.textContent = "COPIED!";
          setTimeout(() => {
            btnCopyShare.textContent = "COPY SHARE RESULT";
          }, 2000);
        }
      });
    }
  });
})();
