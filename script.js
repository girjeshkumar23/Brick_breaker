(() => {
  "use strict";

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const playerNameDisplay = document.getElementById("playerNameDisplay");
  const homePlayerUid = document.getElementById("homePlayerUid");
  const gamePlayerUid = document.getElementById("gamePlayerUid");
  const scoreEl = document.getElementById("score");
  const highScoreEl = document.getElementById("highScore");
  const levelEl = document.getElementById("level");
  const livesEl = document.getElementById("lives");

  const leaderboardBtn = document.getElementById("leaderboardBtn");
  const soundBtn = document.getElementById("soundBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  const restartBtn = document.getElementById("restartBtn");

  const loginScreen = document.getElementById("loginScreen");
  const loginPanel = document.getElementById("loginPanel");
  const homeScreen = document.getElementById("homeScreen");
  const homePanel = document.getElementById("homePanel");
  const gameScreen = document.getElementById("gameScreen");
  const arcadePages = {
    login: loginScreen, home: homeScreen, game: gameScreen, shop: document.getElementById("shopScreen"),
    collection: document.getElementById("collectionScreen"), pass: document.getElementById("passScreen"),
    tasks: document.getElementById("tasksScreen"),
  };
  const homeBack = document.getElementById("homeBack");
  const homeTasks = document.getElementById("homeTasks");
  const homeScoreChart = document.getElementById("homeScoreChart");
  const homeScoreEmpty = document.getElementById("homeScoreEmpty");
  const arcadeTrail = [];
  let arcadePage = "home";
  let launchActive = true;
  let arcadeBatchNavigation = false;
  const initialPage = window.location.hash.slice(1).toLowerCase();
  const gameStage = document.getElementById("gameStage");
  const homeEvent = document.getElementById("homeEvent");
  const gameEvent = document.getElementById("gameEvent");
  const homeBtn = document.getElementById("homeBtn");
  const overlay = document.getElementById("overlay");
  const overlayBadge = document.getElementById("overlayBadge");
  const overlayTitle = document.getElementById("overlayTitle");
  const overlayText = document.getElementById("overlayText");
  const nameGroup = document.getElementById("nameGroup");
  const playerNameInput = document.getElementById("playerNameInput");
  const nameError = document.getElementById("nameError");
  const existingPlayersWrap = document.getElementById("existingPlayersWrap");
  const existingPlayersList = document.getElementById("existingPlayersList");
  const overlayBtn = document.getElementById("overlayBtn");
  const profilePickerModeBtn = document.getElementById("profilePickerModeBtn");
  const gmailEntry = document.getElementById("openCloud");
  const guestEntry = document.getElementById("openGuest");
  const guestBack = document.getElementById("guestBack");

  const leaderboardSection = document.getElementById("leaderboardSection");
  const leaderboardBody = document.getElementById("leaderboardBody");
  const homeEconomy = document.getElementById("homeEconomy");
  const homeCoins = document.getElementById("homeCoins");
  const gameCoins = document.getElementById("gameCoins");
  const shopCoins = document.getElementById("shopCoins");
  const homeAvatar = document.getElementById("homeAvatar");
  const gameAvatar = document.getElementById("gameAvatar");
  const shopBtn = document.getElementById("shopBtn");
  const shopPanel = document.getElementById("shopPanel");
  const shopItems = document.getElementById("shopItems");
  const shopStatus = document.getElementById("shopStatus");
  const collectionBtn = document.getElementById("collectionBtn");
  const collectionPanel = document.getElementById("collectionPanel");
  const collectionItems = document.getElementById("collectionItems");
  const collectionCount = document.getElementById("collectionCount");
  const collectionStatus = document.getElementById("collectionStatus");
  const tasksList = document.getElementById("tasksList");
  const coinNotice = document.getElementById("coinNotice");
  const arenaNotice = document.getElementById("arenaNotice");
  function setEarnNotice(text) {
    coinNotice.textContent = arenaNotice.textContent = text;
  }
  const passBtn = document.getElementById("passBtn");
  const passPanel = document.getElementById("passPanel");
  const passTitle = document.getElementById("passTitle");
  const passMonth = document.getElementById("passMonth");
  const passPeriod = document.getElementById("passPeriod");
  const passUnlocked = document.getElementById("passUnlocked");
  const passItems = document.getElementById("passItems");
  const passDaily = document.getElementById("passDaily");
  const passWeekly = document.getElementById("passWeekly");
  const taskTokenBalance = document.getElementById("taskTokenBalance");
  const passToTasks = document.getElementById("passToTasks");
  const arenaToTasks = document.getElementById("arenaToTasks");
  const passMeter = document.getElementById("passMeter");
  const passTierCount = document.getElementById("passTierCount");

  // Logical game size (CSS scales the canvas smoothly)
  const WIDTH = 800;
  const HEIGHT = 540;
  const HIGH_SCORE_KEY = "brick_breaker_high_score_v1";
  const PLAYER_NAME_KEY = "brick_breaker_player_name_v1";
  const PLAYERS_KEY = "brick_breaker_players_v1";
  const PLAYER_UIDS_KEY = "brick_breaker_player_uids_v1";
  const UID_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const LEADERBOARD_KEY = "brick_breaker_leaderboard_v1";
  const GLOBAL_BOARD_CACHE = "brick_breaker_global_board_v1";
  const CLOUD_RESUME = "brick_breaker_google_resume";
  const GUEST_RESUME = "brick_breaker_guest_resume_v1";
  const MAX_LEADERBOARD_DISPLAY = 20;
  const WALLET_KEY = "brick_breaker_wallet_v1:";
  const LEVEL_COINS = 10;
  const CARD_PRICE = 3000;
  const PLATE_THRESHOLD = 80;
  function cardEvent(date = new Date()) {
    return date.getUTCMonth() === 0 && date.getUTCDate() <= 3 ? String(date.getUTCFullYear()) : "";
  }
  const FREE_ITEMS = { ball: "classic-ball", paddle: "classic-paddle", avatar: "pilot" };
  const EVENT_THEMES = {
    winter: { name: "Winter Aurora", top: "#111d36", bottom: "#080e1b", accent: "#a5f3fc", alt: "#c4b5fd", motif: "snow" },
    spring: { name: "Spring Bloom", top: "#122c2b", bottom: "#091817", accent: "#a7f3d0", alt: "#f9a8d4", motif: "petal" },
    summer: { name: "Summer Neon", top: "#332219", bottom: "#160f15", accent: "#fde68a", alt: "#fb923c", motif: "spark" },
    autumn: { name: "Autumn Glow", top: "#332122", bottom: "#150f17", accent: "#fed7aa", alt: "#fda4af", motif: "leaf" },
    christmas: { name: "Christmas Lights", top: "#143126", bottom: "#0b1814", accent: "#bbf7d0", alt: "#fda4af", motif: "lights" },
    newyear: { name: "New Year Countdown", top: "#252044", bottom: "#100d20", accent: "#fde68a", alt: "#c4b5fd", motif: "spark" },
    halloween: { name: "Halloween Night", top: "#291939", bottom: "#130e1d", accent: "#fdba74", alt: "#d8b4fe", motif: "spark" },
    holi: { name: "Holi Colours", top: "#2b1940", bottom: "#141122", accent: "#fbcfe8", alt: "#67e8f9", motif: "confetti" },
    diwali: { name: "Diwali Lights", top: "#382512", bottom: "#171119", accent: "#fde68a", alt: "#f9a8d4", motif: "lights" },
  };
  // Real 2027 holiday dates: https://www.iirs.gov.in/holidaycalender
  // Update these date-specific windows for future annual calendars rather than guessing.
  const MOVING_FESTIVALS = [
    { id: "holi", start: "2027-03-22", end: "2027-03-24" },
    { id: "diwali", start: "2027-10-28", end: "2027-10-29" },
  ];
  let currentEventTheme = null;
  let eventMotifClock = 0;

  function themeForDate(date = new Date()) {
    const iso = date.toISOString().slice(0, 10);
    const moving = MOVING_FESTIVALS.find(event => iso >= event.start && iso <= event.end);
    if (moving) return moving.id;
    const day = iso.slice(5);
    if (day === "12-31" || day <= "01-03") return "newyear";
    if (day >= "12-24" && day <= "12-27") return "christmas";
    if (day >= "10-30" && day <= "11-02") return "halloween";
    const month = date.getUTCMonth() + 1;
    return month >= 3 && month <= 5 ? "spring"
      : month >= 6 && month <= 8 ? "summer"
      : month >= 9 && month <= 11 ? "autumn" : "winter";
  }

  function syncEventTheme(date = new Date()) {
    syncGamePass(date);
    const id = themeForDate(date);
    if (currentEventTheme?.id === id) return;
    const theme = EVENT_THEMES[id];
    currentEventTheme = { id, ...theme };
    document.body.dataset.eventTheme = id;
    const style = document.body.style;
    style.setProperty("--event-accent", theme.accent);
    style.setProperty("--event-alt", theme.alt);
    style.setProperty("--event-backdrop", theme.top);
    style.setProperty("--event-halo", theme.accent + "28");
    style.setProperty("--event-alt-halo", theme.alt + "15");
    style.setProperty("--event-line", theme.accent + "54");
    homeEvent.textContent = gameEvent.textContent = theme.name;
    if (!shopPanel.hidden) renderCosmetics("shop");
    const decor = HOME_DECOR[id];
    style.setProperty("--event-floor", theme.bottom);
    style.setProperty("--event-cabinet-hue", decor.hue + "deg");
    document.getElementById("homeEventMark").textContent = decor.glyphs[0];
    const layer = document.getElementById("homeEventDecor");
    const spots = [[11,18],[83,19],[69,8],[19,72],[91,49],[7,49],[81,77],[33,9],[75,58],[9,84]];
    layer.replaceChildren(...spots.map(([x,y], i) => {
      const spark = document.createElement("span");
      spark.textContent = decor.glyphs[i % decor.glyphs.length];
      spark.style.setProperty("--x", x + "%"); spark.style.setProperty("--y", y + "%");
      spark.style.setProperty("--size", (15 + (i * 5 % 16)) + "px");
      spark.style.setProperty("--delay", (-i * .63) + "s");
      return spark;
    }));
    if (arcadePage === "home") syncArcadeMusic();
  }

  const CATALOG = [
    { id: "classic-ball", kind: "ball", name: "Classic", cost: 0, color: "#f8fafc", glow: "#38bdf8" },
    { id: "solar-ball", kind: "ball", name: "Solar", cost: 30, color: "#fcd34d", glow: "#f59e0b", effect: "solar" },
    { id: "comet-ball", kind: "ball", name: "Comet", cost: 55, color: "#f0abfc", glow: "#d946ef", effect: "comet" },
    { id: "fireball", kind: "ball", name: "Fireball", cost: 70, color: "#ffb02a", glow: "#fb641b", effect: "fire" },
    { id: "ice-ball", kind: "ball", name: "Ice Ball", cost: 75, color: "#d9fbff", glow: "#47d9ff", effect: "ice" },
    { id: "thunder-ball", kind: "ball", name: "Thunder Ball", cost: 85, color: "#123f85", glow: "#53ebff", effect: "thunder" },
    { id: "cricket-ball", kind: "ball", name: "Cricket Ball", cost: 60, color: "#e85d5d", glow: "#fb8076", effect: "cricket", series: "sports" },
    { id: "football", kind: "ball", name: "Football", cost: 65, color: "#f1f5f9", glow: "#abd3e4", effect: "football", series: "sports" },
    { id: "moon-ball", kind: "ball", name: "Moon", cost: 75, color: "#d5dbea", glow: "#a5b4fc", effect: "luna", series: "space" },
    { id: "earth-ball", kind: "ball", name: "Earth", cost: 120, color: "#379bea", glow: "#73e9f9", effect: "earth", series: "space" },
    { id: "saturn-ball", kind: "ball", name: "Saturn", cost: 135, color: "#e6b277", glow: "#ffcc87", effect: "saturn", series: "space" },
    { id: "classic-paddle", kind: "paddle", name: "Classic", cost: 0, color: "#38bdf8", middle: "#e0f2fe", edge: "#818cf8" },
    { id: "mint-paddle", kind: "paddle", name: "Mint", cost: 35, color: "#10b981", middle: "#d1fae5", edge: "#22d3ee" },
    { id: "sunset-paddle", kind: "paddle", name: "Sunset", cost: 60, color: "#f97316", middle: "#fef3c7", edge: "#fb7185" },
    { id: "fire-paddle", kind: "paddle", name: "Fire Paddle", cost: 80, color: "#fb641b", middle: "#fff0a6", edge: "#ef3e20", effect: "fire" },
    { id: "solar-forge", kind: "paddle", name: "Solar Forge", cost: 120, color: "#7c2d12", middle: "#fff6ad", edge: "#fb7936", effect: "forge" },
    { id: "glacier-blade", kind: "paddle", name: "Glacier Blade", cost: 125, color: "#155e9e", middle: "#e0fcff", edge: "#58caff", effect: "glacier" },
    { id: "eclipse-warden", kind: "avatar", name: "Eclipse Warden", cost: 115, color: "#c4b5fd", icon: String.fromCodePoint(0x1f989), effect: "eclipse" },
    { id: "astral-fox", kind: "avatar", name: "Astral Fox", cost: 110, color: "#fda4af", icon: String.fromCodePoint(0x1f98a), effect: "astral" },
    { id: "pilot", kind: "avatar", name: "Pilot", cost: 0, icon: String.fromCodePoint(0x1f9d1, 0x200d, 0x1f680) },
    { id: "robot", kind: "avatar", name: "Robot", cost: 25, icon: String.fromCodePoint(0x1f916) },
    { id: "alien", kind: "avatar", name: "Alien", cost: 45, icon: String.fromCodePoint(0x1f47e) },
    { id: "aurora-orb", kind: "ball", name: "Aurora Orb", cost: 45, color: "#a5f3fc", glow: "#a78bfa", event: "winter", spark: "star" },
    { id: "frostline", kind: "paddle", name: "Frostline", cost: 50, color: "#67e8f9", middle: "#effbff", edge: "#818cf8", event: "winter", spark: "ice" },
    { id: "bloom-paddle", kind: "paddle", name: "Petal Glide", cost: 50, color: "#f9a8d4", middle: "#fce7f3", edge: "#6ee7b7", event: "spring", spark: "diamond" },
    { id: "summer-orb", kind: "ball", name: "Sunburst", cost: 50, color: "#fde68a", glow: "#fb923c", event: "summer", spark: "ray" },
    { id: "autumn-paddle", kind: "paddle", name: "Maple Drift", cost: 50, color: "#fdba74", middle: "#fef3c7", edge: "#f43f5e", event: "autumn", spark: "streak" },
    { id: "christmas-paddle", kind: "paddle", name: "Candy Cane", cost: 55, color: "#fb7185", middle: "#fff7ed", edge: "#22c55e", event: "christmas", spark: "diamond" },
    { id: "newyear-orb", kind: "ball", name: "Firework Orb", cost: 55, color: "#fde68a", glow: "#c4b5fd", event: "newyear", spark: "star" },
    { id: "halloween-orb", kind: "ball", name: "Pumpkin Pop", cost: 55, color: "#fb923c", glow: "#c084fc", event: "halloween", spark: "ember" },
    { id: "holi-orb", kind: "ball", name: "Gulal Burst", cost: 55, color: "#f9a8d4", glow: "#22d3ee", event: "holi", spark: "confetti" },
    { id: "diwali-paddle", kind: "paddle", name: "Diya Glow", cost: 55, color: "#fb923c", middle: "#fef3c7", edge: "#f472b6", event: "diwali", spark: "flame" },
  ];
  const PASS_STORAGE = "brick_breaker_monthly_tokens_v1:";
  const WEEKLY_STORAGE = "brick_breaker_weekly_tasks_v1:";
  const weeklyCache = new Map();
  const PASS_THEMES = [
    ["Starlight Circuit", "#c4b5fd", "#f7b54a", 0x1f30c, "star"],
    ["Neon Hearts", "#f9a8d4", "#f472b6", 0x1f49f, "diamond"],
    ["Jade Garden", "#86efac", "#22d3ee", 0x1f331, "diamond"],
    ["Cloud Nine", "#a5f3fc", "#818cf8", 0x2601, "ice"],
    ["Golden Orbit", "#fde68a", "#f97316", 0x1f31e, "ray"],
    ["Solar Arcade", "#fdba74", "#ef4444", 0x1f525, "ember"],
    ["Ocean Pulse", "#67e8f9", "#3b82f6", 0x1f30a, "ring"],
    ["Electric Nights", "#d8b4fe", "#a3e635", 0x26a1, "star"],
    ["Meteor Trail", "#f0abfc", "#f97316", 0x2604, "streak"],
    ["Phantom Run", "#c4b5fd", "#f59e0b", 0x1f47b, "star"],
    ["Amber Dynasty", "#fed7aa", "#e879f9", 0x1f451, "flame"],
    ["Polar Circuit", "#bae6fd", "#c4b5fd", 0x2744, "ice"],
  ];
  const PASS_MAX = 100;
  const PASS_TOKEN_NAMES = ["Star Chips", "Heart Chips", "Jade Leaves", "Cloud Drops", "Solar Rings", "Sun Sparks",
    "Tide Pearls", "Volt Cells", "Meteor Dust", "Phantom Sigils", "Amber Crests", "Polar Shards"];
  const PASS_COSMETICS = {
    ball: ["ball", " Orb"], paddle: ["paddle", " Paddle"], avatar: ["avatar", " Avatar"],
    flare: ["ball", " Flare"], rail: ["paddle", " Rail"], badge: ["avatar", " Scout"],
    echo: ["ball", " Echo"], legendary: ["ball", " Legendary"], plate: ["plate", " Nameplate"],
  };
  const REWARD_POOL = [
    { coins: 5, rarity: "Common" }, { coins: 6, rarity: "Common" }, { coins: 7, rarity: "Common" },
    { coins: 8, rarity: "Common" }, { coins: 9, rarity: "Common" }, { coins: 10, rarity: "Common" },
    { coins: 12, rarity: "Rare" }, { coins: 13, rarity: "Rare" }, { coins: 15, rarity: "Rare" },
    { coins: 16, rarity: "Rare" }, { coins: 20, rarity: "Rare" }, { coins: 24, rarity: "Epic" },
    { slot: "ball", rarity: "Rare" }, { slot: "paddle", rarity: "Rare" }, { slot: "avatar", rarity: "Rare" },
    { slot: "flare", rarity: "Epic" }, { slot: "rail", rarity: "Epic" }, { slot: "badge", rarity: "Epic" },
    { slot: "echo", rarity: "Epic" },
  ];
  const passCache = new Map();
  let currentPass = null;
  let currentPassDay = null;

  // The order is shuffled once per UTC month, identically for all players.
  function passTierPlan(key) {
    let seed = Number(key.split("-").join("")) * 393241;
    const pool = REWARD_POOL.slice();
    for (let i = pool.length - 1; i > 0; i--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    pool.push({ slot: "legendary", rarity: "Legendary" });
    return pool.map((reward, i) => ({ ...reward, threshold: (i + 1) * 5 }));
  }

  function passEdition(key) {
    const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(key);
    if (!match) return null;
    const month = Number(match[2]) - 1;
    const [name, accent, alt, avatar, spark] = PASS_THEMES[month];
    const label = new Date(key + "-01T12:00:00Z").toLocaleDateString("en", {
      timeZone: "UTC", month: "long", year: "numeric",
    });
    return { key, name, accent, alt, avatar, spark, label, tokenName: PASS_TOKEN_NAMES[month], tiers: passTierPlan(key) };
  }

  function passRewardId(edition, slot) { return "pass-" + edition.key + "-" + slot; }

  function ensurePassRewards(edition) {
    if (!edition) return;
    for (const [slot, [kind, suffix]] of Object.entries(PASS_COSMETICS)) {
      const id = passRewardId(edition, slot);
      if (CATALOG.some(item => item.id === id)) continue;
      const flipped = ["flare", "rail", "badge"].includes(slot);
      const gold = slot === "legendary";
      const color = gold ? "#fef08a" : flipped ? edition.alt : edition.accent;
      const secondary = flipped ? edition.accent : edition.alt;
      const spark = gold ? "star" : slot === "echo" ? "ring" : flipped ? "diamond" : edition.spark;
      CATALOG.push({ id, kind, name: edition.name + suffix, pass: edition.key, passLabel: edition.label,
        color, glow: secondary, middle: "#f1f5f9", edge: secondary, spark,
        ...(kind === "avatar" ? { icon: String.fromCodePoint(slot === "badge" ? 0x1f31f : edition.avatar) } : {}) });
    }
  }

  function dailyPassTasks(day) {
    const n = Math.floor(Date.parse(day + "T00:00:00Z") / 86400000);
    const bricks = [14, 22, 18, 26, 16, 20, 24][n % 7];
    const buffs = [1, 2, 2, 3, 1][n % 5];
    const levels = [1, 2, 1, 2][n % 4];
    return [
      { key: "bricks", target: bricks, tokens: 4, label: "Break " + bricks + " bricks" },
      { key: "buffs", target: buffs, tokens: 5, label: "Catch " + buffs + (buffs === 1 ? " positive buff" : " positive buffs") },
      { key: "levels", target: levels, tokens: 6, label: "Clear " + levels + (levels === 1 ? " level" : " levels") },
    ];
  }

  function mondayForDay(day) {
    const date = new Date(day + "T00:00:00Z");
    date.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 6) % 7);
    return date.toISOString().slice(0, 10);
  }

  function weeklyPassTasks(week) {
    const index = Math.floor(Date.parse(week + "T00:00:00Z") / 604800000);
    const bricks = [80, 100, 90][index % 3];
    const buffs = [6, 8, 7][index % 3];
    const levels = [5, 6, 7][index % 3];
    return [
      { key: "bricks", target: bricks, tokens: 8, label: "Break " + bricks + " bricks" },
      { key: "buffs", target: buffs, tokens: 10, label: "Catch " + buffs + " positive buffs" },
      { key: "levels", target: levels, tokens: 12, label: "Clear " + levels + " levels" },
    ];
  }

  function readWeeklyProgress(week) {
    const key = WEEKLY_STORAGE + week + ":" + profileKey(playerName);
    let progress = cloudSession ? {} : weeklyCache.get(key) || {};
    try {
      const saved = readProfileValue(key);
      if (saved && typeof saved === "object" && !Array.isArray(saved)) progress = saved;
    } catch (_) {}
    return { key, progress };
  }

  function advancePeriodTask(tasks, kind, old) {
    const task = tasks.find(entry => entry.key === kind);
    const count = Number.isSafeInteger(old[kind]) ? Math.max(0, old[kind]) : 0;
    if (!task || count >= task.target) return { changes: null, tokens: 0 };
    return { changes: { ...old, [kind]: count + 1 }, tokens: count + 1 === task.target ? task.tokens : 0 };
  }

  function syncGamePass(date = new Date()) {
    const day = date.toISOString().slice(0, 10);
    if (currentPassDay === day) return;
    currentPassDay = day;
    const key = day.slice(0, 7);
    if (currentPass?.key !== key) {
      currentPass = passEdition(key);
      ensurePassRewards(currentPass);
    }
    if (!passPanel.hidden) renderPass();
    if (arcadePage === "tasks") renderTaskBoard();
  }

  function readTokenPass(edition) {
    const key = PASS_STORAGE + edition.key + ":" + profileKey(playerName);
    let saved = cloudSession ? {} : passCache.get(key) || {};
    try {
      const value = readProfileValue(key);
      if (value && typeof value === "object") saved = value;
    } catch (_) {}
    const tokens = Number.isSafeInteger(saved.tokens) ? Math.max(0, Math.min(PASS_MAX, saved.tokens)) : 0;
    const days = saved.days && typeof saved.days === "object" && !Array.isArray(saved.days) ? { ...saved.days } : {};
    return { key, tokens, days };
  }

  function grantTokenTiers(tokens) {
    if (!playerName) return;
    wallet = readWallet(playerName);
    let received = 0;
    const plate = passRewardId(currentPass,"plate");
    if (tokens >= PLATE_THRESHOLD && !wallet.owned.includes(plate)) {
      wallet.owned.push(plate);
      received++;
    }
    for (const tier of currentPass.tiers) {
      if (tokens < tier.threshold) break;
      const claim = currentPass.key + ":" + tier.threshold;
      if (wallet.passClaims.includes(claim)) continue;
      wallet.passClaims.push(claim);
      if (tier.coins) wallet.coins += tier.coins;
      else {
        const id = passRewardId(currentPass, tier.slot);
        if (!wallet.owned.includes(id)) wallet.owned.push(id);
      }
      received++;
    }
    if (received) {
      saveWallet();
      setEarnNotice("Game Pass: " + received + (received === 1 ? " reward unlocked." : " rewards unlocked."));
      if (state === "playing") spawnPopup(WIDTH / 2, HEIGHT - 129, "Pass reward unlocked!", currentPass.accent);
    }
  }

  function recordPassTask(kind, date = new Date()) {
    if (!playerName) return;
    syncGamePass(date);
    const ledger = readTokenPass(currentPass);
    const day = currentPassDay;
    const week = mondayForDay(day);
    const weekly = readWeeklyProgress(week);
    const dailyResult = advancePeriodTask(dailyPassTasks(day), kind, ledger.days[day] || {});
    const weeklyResult = advancePeriodTask(weeklyPassTasks(week), kind, weekly.progress);
    if (!dailyResult.changes && !weeklyResult.changes) return;
    if (dailyResult.changes) ledger.days[day] = dailyResult.changes;
    const earned = Math.min(PASS_MAX - ledger.tokens, dailyResult.tokens + weeklyResult.tokens);
    ledger.tokens += earned;
    const data = { tokens: ledger.tokens, days: ledger.days };
    passCache.set(ledger.key, data);
    writeProfileValue(ledger.key,data);
    if (weeklyResult.changes) {
      weeklyCache.set(weekly.key, weeklyResult.changes);
      writeProfileValue(weekly.key,weeklyResult.changes);
    }
    if (earned) {
      setEarnNotice("+" + earned + " " + currentPass.tokenName);
      grantTokenTiers(ledger.tokens);
    }
    if (!passPanel.hidden) renderPass();
    if (arcadePage === "tasks") renderTaskBoard();
  }

  function renderPeriodTasks(container, tasks, progress) {
    container.replaceChildren();
    for (const task of tasks) {
      const n = Math.min(task.target, Math.max(0, Number(progress[task.key]) || 0));
      const tile = document.createElement("article");
      tile.className = "task-item" + (n === task.target ? " task-done" : "");
      const title = document.createElement("strong");
      title.textContent = task.label;
      const status = document.createElement("span");
      status.className = "task-progress";
      status.textContent = (n === task.target ? "Done" : n + "/" + task.target) + " | +" + task.tokens + " " + currentPass.tokenName;
      const meter = document.createElement("progress");
      meter.max = task.target;
      meter.value = n;
      meter.setAttribute("aria-label", task.label);
      tile.append(title, status, meter);
      container.appendChild(tile);
    }
  }

  function renderTaskBoard() {
    if (!currentPass || !playerName) return;
    const ledger = readTokenPass(currentPass);
    const week = mondayForDay(currentPassDay);
    taskTokenBalance.textContent = ledger.tokens + " / " + PASS_MAX + " " + currentPass.tokenName;
    renderPeriodTasks(passDaily, dailyPassTasks(currentPassDay), ledger.days[currentPassDay] || {});
    renderPeriodTasks(passWeekly, weeklyPassTasks(week), readWeeklyProgress(week).progress);
    renderTasks();
  }

  function renderPass() {
    if (!currentPass || !playerName) return;
    const edition = currentPass;
    const ledger = readTokenPass(edition);
    if (ledger.tokens >= PLATE_THRESHOLD && !wallet.owned.includes(passRewardId(edition,"plate"))) grantTokenTiers(ledger.tokens);
    passPanel.style.setProperty("--pass-accent", edition.accent);
    passPanel.style.setProperty("--pass-halo", edition.accent + "28");
    passPanel.style.setProperty("--pass-line", edition.alt + "80");
    passMonth.textContent = edition.label + " | Free Game Pass";
    passTitle.textContent = edition.name;
    const next = new Date(edition.key + "-01T00:00:00Z");
    next.setUTCMonth(next.getUTCMonth() + 1);
    passPeriod.textContent = "Daily tasks reset at 00:00 UTC. Pass ends " +
      next.toLocaleDateString("en", { timeZone: "UTC", month: "short", day: "numeric" }) + " at 00:00 UTC.";
    passUnlocked.textContent = ledger.tokens + " / " + PASS_MAX + " " + edition.tokenName;
    passMeter.value = ledger.tokens;
    passTierCount.textContent = Math.floor(ledger.tokens / 5) + " / 20 reached";
    passItems.replaceChildren();
    for (const tier of edition.tiers) {
      const item = tier.slot && CATALOG.find(it => it.id === passRewardId(edition, tier.slot));
      const unlocked = ledger.tokens >= tier.threshold;
      const tile = document.createElement("article");
      tile.className = "pass-reward" + (unlocked ? " is-unlocked" : "");
      tile.dataset.rarity = tier.rarity;
      const tokens = document.createElement("span");
      tokens.className = "pass-token-mark";
      tokens.textContent = tier.threshold + " tokens";
      const preview = document.createElement("span");
      if (item) {
        preview.className = "shop-preview preview-" + item.kind;
        if (item.icon) preview.textContent = item.icon;
        else preview.style.setProperty("--swatch", item.color);
      } else {
        preview.className = "pass-token-mark";
        preview.textContent = "+" + tier.coins;
      }
      preview.setAttribute("aria-hidden", "true");
      const name = document.createElement("strong");
      name.textContent = item ? item.name : tier.coins + " Arcade Coins";
      const rarity = document.createElement("small");
      rarity.className = "pass-rarity";
      rarity.textContent = tier.rarity + (unlocked ? " | Unlocked" : " | Locked");
      const stand = document.createElement("span");
      stand.className = "tier-stand";
      stand.appendChild(preview);
      tile.append(tokens, stand, name, rarity);
      if (tier.threshold === PLATE_THRESHOLD) {
        const plate = CATALOG.find(entry => entry.id === passRewardId(edition,"plate"));
        const award = document.createElement("span");
        award.className = "player-nameplate";
        award.style.setProperty("--plate-edge",plate.color);
        award.style.setProperty("--plate-glow",plate.glow);
        award.textContent = "+ " + plate.name;
        tile.appendChild(award);
      }
      if (item) tile.appendChild(makeExhibitButton(item));
      passItems.appendChild(tile);
    }
  }

  const PERMANENT_SKIN_TIERS = {
    "classic-ball": "Common", "classic-paddle": "Common", pilot: "Common",
    "solar-ball": "Rare", "mint-paddle": "Rare", "sunset-paddle": "Rare", robot: "Rare",
    "comet-ball": "Epic", "fire-paddle": "Epic", alien: "Epic",
    fireball: "Legendary", "ice-ball": "Legendary", "thunder-ball": "Legendary",
    "solar-forge": "Legendary", "glacier-blade": "Legendary", "eclipse-warden": "Legendary", "astral-fox": "Legendary",
    "cricket-ball": "Epic", football: "Epic", "moon-ball": "Epic", "earth-ball": "Legendary", "saturn-ball": "Legendary",
  };
  function cosmeticTier(item) {
    if (item.pass) {
      const edition = passEdition(item.pass);
      const tier = edition?.tiers.find(reward => reward.slot && passRewardId(edition,reward.slot) === item.id);
      return tier?.rarity || "Rare";
    }
    if (item.event) return ["winter","spring","summer","autumn"].includes(item.event) ? "Rare" : "Epic";
    return PERMANENT_SKIN_TIERS[item.id] || "Common";
  }

  const TASKS = [
    { key: "bricks", target: 20, reward: 15, title: "Break 20 bricks" },
    { key: "buffs", target: 3, reward: 20, title: "Catch 3 positive buffs" },
    { key: "levels", target: 3, reward: 30, title: "Clear 3 levels" },
  ];
  const walletCache = new Map();
  let runTasks = { bricks: 0, buffs: 0, levels: 0 };
  const SPEED_STEP = 0.4;       // speed increase on every brick hit
  const MAX_BALL_SPEED = 14.5;  // safety cap so ball stays playable
  const PADDLE_SHRINK_STEP = 4.5; // paddle width shrink (px) on every brick hit
  const MIN_PADDLE_WIDTH = 40;  // safety min width so paddle stays playable

  // Crisp HiDPI rendering
  function setupCanvasResolution() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = WIDTH * dpr;
    canvas.height = HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  setupCanvasResolution();

  // Brick palette by row / durability
  const ROW_COLORS = [
    "#f43f5e", // rose
    "#fb923c", // orange
    "#facc15", // yellow
    "#34d399", // emerald
    "#38bdf8", // sky
    "#a78bfa", // violet
  ];

  const POWERUPS = {
    "#38bdf8": { icon: "2x", label: "Multiball" },
    "#34d399": { icon: "<>", label: "Paddle restored" },
    "#facc15": { icon: "+", label: "Bonus score" },
    "#a78bfa": { icon: "~", label: "Slow motion" },
    "#2dd4bf": { icon: "10", label: "Ball Storm" },
    "#f43f5e": { icon: "!", label: "Paddle shrunk", hazard: true },
    "#fb923c": { icon: ">>", label: "Ball turbo", hazard: true },
    "#f472b6": { icon: "#", label: "Brick rebuild", hazard: true },
  };
  const REWARDS = Object.keys(POWERUPS).filter(color => !POWERUPS[color].hazard);
  const HAZARDS = Object.keys(POWERUPS).filter(color => POWERUPS[color].hazard);
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");

  // One local history per level number, shared by the browser's player profiles.
  const LAYOUT_HISTORY = "brick_breaker_layout_history_v1:";
  let recentLayoutLevel = -1;
  let recentLayoutKeys = new Set();
  let currentLevel = null;

  const layoutPatterns = [
    (x, y, phase) => Math.sin(x * 6 + y * 5 + phase),
    (x, y, phase) => -Math.abs(x + Math.sin(phase) * .26 - y * .6),
    (x, y, phase) => -Math.abs(Math.abs(x) + Math.abs(y) - .65 + Math.cos(phase) * .16),
    (x, y, phase) => Math.sin(x * 10 + phase) * Math.cos(y * 7),
    (x, y, phase) => Math.cos((x * .7 - y) * 9 + phase),
    (x, y, phase) => -Math.min(Math.hypot(x - .5, y - Math.sin(phase) * .45),
                                 Math.hypot(x + .5, y + Math.sin(phase) * .45)),
  ];

  function layoutKey(grid) {
    return grid.map(row => row.map(hp => hp > 0 ? "1" : "0").join("")).join("/");
  }

  function generateLayout(index, rng = Math.random) {
    const pressure = index / (index + 22);
    const rows = 3 + Math.min(4, Math.floor(index / 6));
    const cols = 8 + Math.min(3, Math.floor(index / 8));
    const total = rows * cols;
    const target = Math.round(total * (.55 + pressure * .23));
    const shape = layoutPatterns[Math.floor(rng() * layoutPatterns.length)];
    const phase = rng() * Math.PI * 2;
    const cells = Array.from({ length: total }, (_, i) => {
      const row = Math.floor(i / cols), col = i % cols;
      const value = shape(col * 2 / (cols - 1) - 1, row * 2 / (rows - 1) - 1, phase) + rng() * .75;
      return { i, row, value };
    }).sort((a, b) => b.value - a.value);
    const chosen = new Set();
    for (let r = 0; r < rows; r++) chosen.add(cells.find(cell => cell.row === r).i);
    for (const cell of cells) {
      if (chosen.size === target) break;
      chosen.add(cell.i);
    }
    const grid = Array.from({ length: rows }, () => Array(cols).fill(0));
    for (const i of chosen) {
      let hp = 1;
      if (rng() < pressure * .90) hp++;
      if (hp === 2 && rng() < pressure * .68) hp++;
      if (hp === 3 && rng() < pressure * .50) hp++;
      grid[Math.floor(i / cols)][i % cols] = hp;
    }
    return { grid, paddleWidth: 118 - pressure * 43, ballSpeed: 5.1 + pressure * 4.7 };
  }

  function replaceRepeatedLayout(level, used) {
    const { grid } = level;
    const cols = grid[0].length;
    const flat = grid.flat();
    // If random rerolls all collide, enumerate layouts of the same size
    // as a fallback while retaining the current level's durability values.
    const health = flat.filter(Boolean);
    const positions = health.map((_, i) => i);
    while (true) {
      const candidate = Array(flat.length).fill(0);
      positions.forEach((pos, i) => { candidate[pos] = health[i]; });
      const nextGrid = Array.from({ length: grid.length }, (_, r) => candidate.slice(r * cols, (r + 1) * cols));
      if (!used.has(layoutKey(nextGrid))) return { ...level, grid: nextGrid };
      let i = positions.length - 1;
      while (i >= 0 && positions[i] === flat.length - positions.length + i) i--;
      if (i < 0) throw new Error("Layout space exhausted for this level");
      positions[i]++;
      for (let j = i + 1; j < positions.length; j++) positions[j] = positions[j - 1] + 1;
    }
  }

  function makeUniqueLevel(index, rng = Math.random) {
    const storageKey = LAYOUT_HISTORY + (index + 1);
    if (recentLayoutLevel !== index) {
      recentLayoutLevel = index;
      recentLayoutKeys = new Set();
    }
    const used = new Set(recentLayoutKeys);
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (Array.isArray(saved)) for (const key of saved) if (typeof key === "string") used.add(key);
    } catch (_) { /* Restricted browser storage: keep current session history. */ }
    let level = generateLayout(index, rng);
    for (let attempt = 0; attempt < 10 && used.has(layoutKey(level.grid)); attempt++) {
      level = generateLayout(index, rng);
    }
    if (used.has(layoutKey(level.grid))) level = replaceRepeatedLayout(level, used);
    const key = layoutKey(level.grid);
    used.add(key);
    recentLayoutKeys = used;
    try { localStorage.setItem(storageKey, JSON.stringify([...used])); } catch (_) {}
    return level;
  }

  // Game state
  let state = "login"; // "login" | "menu" | "playing" | "paused" | "levelclear" | "gameover"
  let homeReturn = null;
  let score = 0;
  let leaderboard = loadLeaderboard();
  let registeredPlayers = loadRegisteredPlayers(leaderboard);
  const playerUids = loadPlayerUids();
  const usedPlayerUids = new Set(playerUids.values());
  let uidFallback = 0;
  let creatingPlayer = false, guestMode = false;
  let cloudSession = null;
  let globalBoard = readGlobalBoardCache(), boardSource = "connecting", stopBoardWatch = null;
  let highScore = Math.max(
    Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0,
    leaderboard[0]?.score || 0
  );
  let playerName = loadCurrentPlayer();
  let wallet = readWallet(playerName);
  let lastSavedKey = null;
  let lives = 3;
  let levelIndex = 0;
  let combo = 0;
  const SOUND_KEY = "brickBreakerSoundEnabled";
  let soundEnabled = true;
  const AUDIO_VOLUME_KEY = "brickBreakerAudioLevels";
  const audioLevels = { music: 100, effects: 100 };
  function boundedVolume(value) {
    return Number.isFinite(value) ? Math.min(100, Math.max(0, Math.round(value))) : 100;
  }
  try {
    soundEnabled = localStorage.getItem(SOUND_KEY) !== "off";
    const savedLevels = JSON.parse(localStorage.getItem(AUDIO_VOLUME_KEY));
    for (const kind of Object.keys(audioLevels)) audioLevels[kind] = boundedVolume(savedLevels?.[kind]);
  } catch (_) {}
  let ballAttached = true;

  // Input state
  const keys = { left: false, right: false };

  // Entities
  const paddle = {
    x: WIDTH / 2 - 59,
    y: HEIGHT - 34,
    width: 118,
    height: 14,
    speed: 8.5,
  };

  let ball = {
    x: WIDTH / 2,
    y: paddle.y - 10,
    radius: 8,
    dx: 0,
    dy: 0,
    speed: 5.1,
    trail: [],
  };

  let extraBall = null;
  let extraTime = 0;
  let stormBalls = [];
  const STORM_COUNT = 10;
  const BALL_FADE_SECONDS = .45;
  let slowTime = 0;
  let turboTime = 0;
  let fallingPowerups = [];
  let catchRings = [];
  let catchGlow = null;
  let paddleHit = null;
  let flameClock = 0;
  const PADDLE_GLOW_SECONDS = .23;
  let bricks = [];
  let particles = [];
  let impactBits = [];
  let popups = [];

  // Layered arcade cues synthesized locally; no audio downloads.
  let audioCtx = null;
  let audioBus = null;
  let musicBus = null, effectBus = null;
  const CUES = {
    thunder: [[116, .37, "triangle", .11, 44], [430, .075, "square", .038, 128], [63, .40, "sine", .10, 29, .045]],
    launch: [[330, .09, "triangle", .095, 570], [660, .075, "sine", .045, 880, .035]],
    wall: [[240, .038, "sine", .038, 195]],
    paddle: [[165, .07, "triangle", .105, 88], [510, .046, "sine", .06, 320]],
    crack: [[260, .065, "triangle", .08, 120], [860, .032, "square", .016, 580]],
    break: [[425, .09, "triangle", .10, 215], [960, .07, "sine", .056, 1320, .017]],
    hazard: [[420, .11, "triangle", .08, 190], [210, .17, "sine", .09, 95, .08]],
    power: [[523, .10, "triangle", .07], [659, .12, "triangle", .07, 0, .065],
      [880, .17, "sine", .085, 0, .13]],
    loss: [[293, .17, "triangle", .085, 175], [175, .26, "sine", .095, 74, .095]],
    clear: [[523, .16, "triangle", .08], [659, .17, "triangle", .075, 0, .085],
      [784, .18, "triangle", .07, 0, .17], [1047, .35, "sine", .10, 0, .26]],
  };

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      audioCtx = new AudioContextClass();
      audioBus = audioCtx.createGain();
      audioBus.gain.value = .92;
      musicBus = audioCtx.createGain();
      effectBus = audioCtx.createGain();
      musicBus.gain.value = audioLevels.music / 100;
      effectBus.gain.value = audioLevels.effects / 100;
      musicBus.connect(audioBus);
      effectBus.connect(audioBus);
      const limiter = audioCtx.createDynamicsCompressor();
      limiter.threshold.value = -14;
      limiter.ratio.value = 8;
      audioBus.connect(limiter);
      limiter.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playCue(name, pitch = 1) {
    const audio = ensureAudio();
    if (!audio) return;
    for (const [frequency, duration, type, volume, slide, delay = 0] of CUES[name]) {
      const start = audio.currentTime + delay;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency * pitch, start);
      if (slide) osc.frequency.exponentialRampToValueAtTime(slide * pitch, start + duration);
      gain.gain.setValueAtTime(.001, start);
      gain.gain.linearRampToValueAtTime(volume * 1.16, start + .005);
      gain.gain.exponentialRampToValueAtTime(.001, start + duration);
      osc.connect(gain);
      gain.connect(effectBus);
      osc.start(start);
      osc.stop(start + duration + .01);
    }
  }

  function syncSoundButtons() {
    soundBtn.textContent = soundEnabled ? "Sound on" : "Sound off";
    soundBtn.setAttribute("aria-pressed", String(soundEnabled));
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    try { localStorage.setItem(SOUND_KEY, soundEnabled ? "on" : "off"); } catch (_) {}
    if (audioBus) audioBus.gain.setValueAtTime(soundEnabled ? .92 : 0, audioCtx.currentTime);
    if (!soundEnabled) stopRecordedThunder("game");
    syncSoundButtons();
    syncArcadeMusic(true);
  }

  // Build brick grid for current level
  function buildLevel(index) {
    const level = makeUniqueLevel(index);
    currentLevel = level;
    paddle.width = level.paddleWidth;
    if (index === 0) paddle.x = (WIDTH - paddle.width) / 2;
    clampPaddle();
    ball.speed = level.ballSpeed;

    const rows = level.grid.length;
    const cols = level.grid[0].length;
    const sidePad = 36;
    const topPad = 62;
    const gap = 8;
    const brickWidth = (WIDTH - sidePad * 2 - gap * (cols - 1)) / cols;
    const brickHeight = 26;

    bricks = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hp = level.grid[r][c];
        if (hp <= 0) continue;
        bricks.push({
          x: sidePad + c * (brickWidth + gap),
          y: topPad + r * (brickHeight + gap),
          width: brickWidth,
          height: brickHeight,
          hp,
          maxHp: hp,
          color: ROW_COLORS[r % ROW_COLORS.length],
        });
      }
    }

    selectPowerupBricks(bricks);
    particles = [];
    impactBits = [];
    popups = [];
    resetBallOnPaddle();
    updateHUD();
  }

  function resetBallOnPaddle() {
    ballAttached = true;
    fallingPowerups = [];
    catchRings = [];
    catchGlow = null;
    paddleHit = null;
    extraBall = null;
    extraTime = 0;
    stormBalls = [];
    slowTime = 0;
    turboTime = 0;
    ball.speed = currentLevel.ballSpeed;
    const paddleCenter = paddle.x + paddle.width / 2;
    paddle.width = currentLevel.paddleWidth;
    paddle.x = paddleCenter - paddle.width / 2;
    clampPaddle();
    ball.x = paddle.x + paddle.width / 2;
    ball.y = paddle.y - ball.radius - 1;
    ball.dx = 0;
    ball.dy = 0;
    ball.trail = [];
    combo = 0;
  }

  function shrinkPaddle(amount) {
    const center = paddle.x + paddle.width / 2;
    paddle.width = Math.max(MIN_PADDLE_WIDTH, paddle.width - amount);
    paddle.x = center - paddle.width / 2;
    clampPaddle();
  }

  function increaseBallSpeed(ball, amount) {
    const currentSpeed = Math.hypot(ball.dx, ball.dy);
    if (currentSpeed === 0) return;
    const nextSpeed = Math.min(MAX_BALL_SPEED, ball.speed + amount);
    const ratio = nextSpeed / currentSpeed;
    ball.speed = nextSpeed;
    ball.dx *= ratio;
    ball.dy *= ratio;
  }

  function launchBall() {
    if (!ballAttached || state !== "playing") return;
    ballAttached = false;
    // Slight random angle so every launch feels lively
    const angle = (-Math.PI / 2) + (Math.random() - 0.5) * 0.55;
    ball.dx = Math.cos(angle) * ball.speed;
    ball.dy = Math.sin(angle) * ball.speed;
    playCue("launch");
  }

  function escapeHtml(text) {
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function normalizeKey(name) {
    return String(name || "").trim().toLowerCase();
  }

  function sanitizeName(name) {
    return String(name || "").replace(/\s+/g, " ").trim().slice(0, 18);
  }

  function loadCurrentPlayer() {
    try {
      const saved = sanitizeName(window.sessionStorage.getItem(GUEST_RESUME) || "");
      if (!saved) return "";
      return registeredPlayers.find(p=>normalizeKey(p)===normalizeKey(saved)) || "";
    } catch (_) { return ""; }
  }

  function loadRegisteredPlayers(existingBoard) {
    const unique = new Map();
    try {
      const raw = JSON.parse(localStorage.getItem(PLAYERS_KEY) || "[]");
      if (Array.isArray(raw)) {
        raw.forEach((name) => {
          const clean = sanitizeName(name);
          if (clean && !unique.has(normalizeKey(clean))) {
            unique.set(normalizeKey(clean), clean);
          }
        });
      }
    } catch {
      // Ignore corrupt storage
    }
    // Preserve the selected guest from old versions without signing them in on a new tab.
    const previousGuest = sanitizeName(localStorage.getItem(PLAYER_NAME_KEY) || "");
    if (previousGuest && !unique.has(normalizeKey(previousGuest))) unique.set(normalizeKey(previousGuest),previousGuest);
    (existingBoard || []).forEach((entry) => {
      const clean = sanitizeName(entry.name);
      if (clean && !unique.has(normalizeKey(clean))) {
        unique.set(normalizeKey(clean), clean);
      }
    });
    const list = Array.from(unique.values());
    localStorage.setItem(PLAYERS_KEY, JSON.stringify(list));
    return list;
  }

  function saveRegisteredPlayers() {
    localStorage.setItem(PLAYERS_KEY, JSON.stringify(registeredPlayers));
  }

  function loadPlayerUids() {
    const ids = new Map(), seen = new Set();
    try {
      const stored = JSON.parse(localStorage.getItem(PLAYER_UIDS_KEY) || "{}");
      if (!stored || Array.isArray(stored) || typeof stored !== "object") return ids;
      for (const [name, uid] of Object.entries(stored)) {
        const key = normalizeKey(name);
        if (!key || ids.has(key) || typeof uid !== "string" ||
            !/^BB-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/.test(uid) || seen.has(uid)) continue;
        ids.set(key,uid);
        seen.add(uid);
      }
    } catch (_) {}
    return ids;
  }

  function formatPlayerUid(code) {
    return "BB-" + code.slice(0,4) + "-" + code.slice(4);
  }

  function playerUid(name) {
    const key = normalizeKey(name);
    if (!key) return "";
    if (playerUids.has(key)) return playerUids.get(key);
    let uid;
    for (let attempt = 0; attempt < 8; attempt++) {
      const bytes = new Uint8Array(8);
      if (window.crypto?.getRandomValues) window.crypto.getRandomValues(bytes);
      else for (let i=0;i<bytes.length;i++) bytes[i] = Math.floor(Math.random()*256);
      uid = formatPlayerUid(Array.from(bytes,n=>UID_ALPHABET[n%32]).join(""));
      if (!usedPlayerUids.has(uid)) break;
    }
    while (usedPlayerUids.has(uid)) {
      let number=uidFallback++, chars="";
      for(let i=0;i<8;i++) { chars=UID_ALPHABET[number%32]+chars; number=Math.floor(number/32); }
      uid=formatPlayerUid(chars);
    }
    playerUids.set(key,uid);
    usedPlayerUids.add(uid);
    localStorage.setItem(PLAYER_UIDS_KEY,JSON.stringify(Object.fromEntries(playerUids)));
    return uid;
  }

  function renderUid(node, name) {
    const uid = playerUid(name);
    node.textContent = uid ? "UID " + uid : "";
    node.hidden = !uid;
  }

  function appendProfileUid(parent,name) {
    const line = document.createElement("span");
    line.className = "player-uid";
    renderUid(line,name);
    parent.appendChild(line);
  }

  function isNameTaken(name) {
    const key = normalizeKey(name);
    if (!key) return false;
    return (
      registeredPlayers.some((p) => normalizeKey(p) === key) ||
      leaderboard.some((entry) => normalizeKey(entry.name) === key)
    );
  }

  function getPlayerBest(name) {
    if (cloudSession && name === cloudSession.name) return cloudBest();
    const key = normalizeKey(name);
    const found = leaderboard.find((entry) => normalizeKey(entry.name) === key);
    return found ? found.score : 0;
  }

  function loadLeaderboard() {
    try {
      const raw = JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || "[]");
      if (!Array.isArray(raw)) return [];
      // Deduplicate by player name (case-insensitive), keeping each player's highest score
      const byPlayer = new Map();
      raw.forEach((entry) => {
        if (!entry || typeof entry.score !== "number" || entry.score <= 0) return;
        const cleanName = sanitizeName(entry.name);
        if (!cleanName) return;
        const key = normalizeKey(cleanName);
        const level = Math.max(1, Number(entry.level) || 1);
        const prev = byPlayer.get(key);
        if (!prev || entry.score > prev.score || (entry.score === prev.score && level > prev.level)) {
          byPlayer.set(key, {
            key,
            name: cleanName,
            score: entry.score,
            level,
          });
        }
      });
      return Array.from(byPlayer.values()).sort(
        (a, b) => b.score - a.score || b.level - a.level
      );
    } catch {
      return [];
    }
  }

  function saveLeaderboard() {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
  }

  function recordScore(name, finalScore, levelReached) {
    const cleanName = sanitizeName(name);
    if (!cleanName || finalScore <= 0) return { rank: null, isNewBest: false };
    if (cloudSession) {
      const before = cloudBest();
      if (finalScore > before || (finalScore === before && levelReached > (cloudSession.progress.bestLevel || 0))) {
        cloudSession.progress.best = Math.max(finalScore,before);
        cloudSession.progress.bestLevel = levelReached;
        markCloudDirty();
      }
      return { rank:null, isNewBest: finalScore > before };
    }

    const key = normalizeKey(cleanName);
    const existing = leaderboard.find((item) => normalizeKey(item.name) === key);
    let isNewBest = false;

    if (existing) {
      if (
        finalScore > existing.score ||
        (finalScore === existing.score && levelReached > existing.level)
      ) {
        existing.score = finalScore;
        existing.level = Math.max(existing.level, levelReached);
        isNewBest = true;
      }
    } else {
      leaderboard.push({
        key,
        name: cleanName,
        score: finalScore,
        level: levelReached,
      });
      isNewBest = true;
    }

    leaderboard.sort((a, b) => b.score - a.score || b.level - a.level);
    saveLeaderboard();

    // Keep global high score synced with #1 on the leaderboard
    if (leaderboard[0] && leaderboard[0].score > highScore) {
      highScore = leaderboard[0].score;
      localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
    }

    lastSavedKey = key;
    renderLeaderboard();
    const rankIndex = leaderboard.findIndex((item) => normalizeKey(item.name) === key);
    return { rank: rankIndex >= 0 ? rankIndex + 1 : null, isNewBest };
  }

  function validBoardRows(rows) {
    if (!Array.isArray(rows)) return [];
    return [...new Map(rows.filter(row=>typeof row?.uid==="string" && row.uid && typeof row.name==="string" &&
      Number.isSafeInteger(row.score) && row.score>0 && Number.isSafeInteger(row.level) && row.level>0)
      .map(row=>[row.uid,{uid:row.uid,name:sanitizeName(row.name),score:row.score,level:row.level}])).values()]
      .sort((a,b)=>b.score-a.score||b.level-a.level||a.uid.localeCompare(b.uid)).slice(0,MAX_LEADERBOARD_DISPLAY);
  }

  function readGlobalBoardCache() {
    try { return validBoardRows(JSON.parse(localStorage.getItem(GLOBAL_BOARD_CACHE)||"[]")); } catch (_) { return []; }
  }

  function saveBoardCache() {
    try { localStorage.setItem(GLOBAL_BOARD_CACHE,JSON.stringify(globalBoard)); } catch (_) {}
  }

  function displayedLeaderboard() {
    return cloudSession ? globalBoard : [];
  }

  function leaderboardLabel() {
    if (!cloudSession) return "GMAIL REQUIRED";
    return boardSource==="live" ? "GLOBAL" : globalBoard.length ? "GLOBAL / LAST SAVED" : "GLOBAL";
  }

  function leaderboardEmptyText() {
    if (!cloudSession) return "To see rankings or submit a score, sign out in Settings and sign in with Gmail.";
    if (boardSource==="connecting") return "Loading global scores...";
    if (boardSource==="offline") return "Global scores are unavailable right now.";
    return "No global scores yet.";
  }

  function appendBoardUid(parent,entry) {
    if (!entry.uid) { appendProfileUid(parent,entry.name); return; }
    const uid=document.createElement("span");
    uid.className="player-uid";
    uid.textContent="UID "+entry.uid;
    parent.appendChild(uid);
  }

  function boardEntryIsCurrent(entry) {
    if (entry.uid) return entry.uid===cloudSession?.uid;
    return !cloudSession && !!playerName && normalizeKey(entry.name)===normalizeKey(playerName);
  }

  function renderHomeLeaderboard() {
    const top = displayedLeaderboard().slice(0, 5);
    document.getElementById("homeBoardSource").textContent=leaderboardLabel()+(cloudSession?" / TOP 5":"");
    homeScoreEmpty.textContent=leaderboardEmptyText();
    homeScoreChart.replaceChildren();
    homeScoreEmpty.hidden = top.length > 0;
    const maximum = Math.max(1, ...top.map(entry => entry.score));
    top.forEach((entry, i) => {
      const row = document.createElement("li");
      row.className = "home-score-row";
      if (boardEntryIsCurrent(entry)) row.classList.add("is-player");
      const rank = document.createElement("span");
      rank.className = "home-score-rank";
      rank.textContent = String(i + 1).padStart(2, "0");
      const data = document.createElement("div");
      data.className = "home-score-data";
      const labels = document.createElement("div");
      labels.className = "home-score-labels";
      const name = document.createElement("strong");
      name.className = "home-score-name";
      name.textContent = entry.name;
      const level = document.createElement("small");
      level.textContent = "Level " + entry.level;
      const identity = document.createElement("span");
      identity.className = "player-identity";
      identity.appendChild(name);
      appendBoardUid(identity,entry);
      labels.append(identity,level);
      const track = document.createElement("div");
      track.className = "home-score-track";
      track.setAttribute("aria-hidden", "true");
      const fill = document.createElement("span");
      fill.style.setProperty("--score-width", Math.max(3, entry.score / maximum * 100) + "%");
      track.appendChild(fill);
      data.append(labels, track);
      const score = document.createElement("strong");
      score.className = "home-score-number";
      score.textContent = entry.score.toLocaleString();
      row.append(rank, data, score);
      homeScoreChart.appendChild(row);
    });
  }

  function renderLeaderboard() {
    renderHomeLeaderboard();
    leaderboardBody.innerHTML = "";
    const visibleEntries = displayedLeaderboard().slice(0, MAX_LEADERBOARD_DISPLAY);
    leaderboardSection.hidden=!cloudSession;
    leaderboardBtn.hidden=!cloudSession;
    const arenaLabel=document.getElementById("arenaBoardSource");
    arenaLabel.textContent=boardSource==="live" ? "Live global best scores. One entry per Google profile." :
      "Last available global best scores.";
    if (visibleEntries.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 4;
      td.className = "empty-row";
      td.textContent=leaderboardEmptyText();
      tr.appendChild(td);
      leaderboardBody.appendChild(tr);
      return;
    }

    const medals = ["🥇", "🥈", "🥉"];
    visibleEntries.forEach((entry, i) => {
      const tr = document.createElement("tr");
      if (boardEntryIsCurrent(entry) || (!entry.uid && !cloudSession && lastSavedKey && normalizeKey(entry.name)===lastSavedKey)) {
        tr.className = "current-player";
      }

      const rankTd = document.createElement("td");
      rankTd.className = "rank-cell";
      rankTd.textContent = medals[i] || `#${i + 1}`;

      const nameTd = document.createElement("td");
      nameTd.textContent = entry.name;
      appendBoardUid(nameTd,entry);

      const levelTd = document.createElement("td");
      levelTd.textContent = `L${entry.level}`;

      const scoreTd = document.createElement("td");
      scoreTd.className = "score-cell";
      scoreTd.textContent = String(entry.score);

      tr.append(rankTd, nameTd, levelTd, scoreTd);
      leaderboardBody.appendChild(tr);
    });
  }

  function renderExistingPlayerChips() {
    existingPlayersList.replaceChildren();
    if (registeredPlayers.length === 0) {
      existingPlayersWrap.classList.add("hidden");
      return;
    }
    existingPlayersWrap.classList.toggle("hidden",!guestMode || creatingPlayer);
    registeredPlayers.forEach((savedName) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "player-chip";
      const name = document.createElement("span");
      name.textContent = savedName;
      btn.appendChild(name);
      appendProfileUid(btn,savedName);
      btn.addEventListener("click", () => {
        loginAsPlayer(savedName, false);
      });
      existingPlayersList.appendChild(btn);
    });
  }

  function setNameError(message) {
    nameError.textContent = message || "";
  }

  function loginAsPlayer(rawName, isNewRegistration = true) {
    if (cloudSession) return false;
    const clean = sanitizeName(rawName);
    if (!clean) {
      setNameError("Pehle apna unique username likho!");
      playerNameInput.focus();
      return false;
    }
    if (isNewRegistration && isNameTaken(clean)) {
      setNameError("Yeh username pehle se registered hai! Alag unique naam likho (ya neeche apna naam select karo).");
      playerNameInput.focus();
      return false;
    }

    const savedProfile = registeredPlayers.find(p => normalizeKey(p) === normalizeKey(clean));
    if (!isNewRegistration && !savedProfile) return false;

    setNameError("");
    if (isNewRegistration) {
      registeredPlayers.push(clean);
      saveRegisteredPlayers();
    }
    playerName = savedProfile || clean;
    playerUid(playerName);
    wallet = readWallet(playerName);
    try {
      window.sessionStorage.removeItem(CLOUD_RESUME);
      window.sessionStorage.setItem(GUEST_RESUME,playerName);
    } catch (_) {}
    lastSavedKey = normalizeKey(playerName);
    renderLeaderboard();
    updateHUD();
    showWelcomeOverlay();
    renderHomeLeaderboard();
    overlayBtn.focus();
    return true;
  }

  function focusLoginChoice() {
    if (!guestMode) gmailEntry.focus();
    else if (creatingPlayer) playerNameInput.focus();
    else (existingPlayersList.querySelector("button") || profilePickerModeBtn).focus();
  }

  function showLoginOverlay(useGuest = false,forceCreate = false) {
    homeReturn = null;
    state = "login";
    guestMode = useGuest === true;
    setShopOpen(false);
    arcadeTrail.length = 0;
    creatingPlayer = guestMode && (forceCreate === true || registeredPlayers.length === 0);
    setScreen("login");
    syncBackControl();
    setNameError("");
    playerNameInput.value = "";
    renderExistingPlayerChips();
    showOverlay(
      guestMode ? "GUEST MODE" : "PLAYER LOGIN",
      !guestMode ? "How do you want to play?" : creatingPlayer ? "Create a guest" : "Choose a guest",
      !guestMode ? "Use Gmail for online saves and rankings, or play as a guest on this browser." :
        creatingPlayer ? "Pick your guest name once. Progress is saved on this browser." : "Pick a saved local profile or create a new guest.",
      "Create guest",
      { showNameInput: creatingPlayer, showPickerMode: guestMode && registeredPlayers.length>0, hideMainButton: !creatingPlayer }
    );
    profilePickerModeBtn.textContent=creatingPlayer ? "Back to saved guests" : "Create new guest";
    updateHUD();
    if (!launchActive) focusLoginChoice();
  }

  function showWelcomeOverlay() {
    state = "menu";
    setScreen("home");
    wallet = readWallet(playerName);
    showOverlay(
      "WELCOME BACK",
      "Hi, " + playerName + "!",
      "",
      homeReturn === "levelclear" ? "Next Level" : homeReturn ? "Resume" : "Play",
      { showUid: true }
    );
    updateHUD();
  }

  function saveHighScore() {
    if (cloudSession) {
      if (score > cloudBest()) {
        cloudSession.progress.best = score;
        cloudSession.progress.bestLevel = levelIndex + 1;
        markCloudDirty();
      }
      return;
    }
    if (score > highScore) {
      highScore = score;
      localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
    }
  }

  function readWallet(name) {
    const key = profileKey(name);
    let saved = cloudSession ? {} : walletCache.get(key) || {};
    if (key) {
      try {
        const value = readProfileValue(WALLET_KEY + key);
        if (value && typeof value === "object") saved = value;
      } catch (_) {}
    }
    const savedOwned = Array.isArray(saved.owned) ? saved.owned : [];
    for (const id of savedOwned) {
      const match = typeof id === "string" && /^pass-(\d{4}-\d{2})-(ball|paddle|avatar|flare|rail|badge|echo|legendary|plate)$/.exec(id);
      if (match) ensurePassRewards(passEdition(match[1]));
    }
    const owned = [...new Set([...Object.values(FREE_ITEMS), ...savedOwned])]
      .filter(id => CATALOG.some(item => item.id === id));
    const equip = { ...FREE_ITEMS };
    for (const kind of Object.keys(equip)) {
      if (CATALOG.some(item => item.id === saved.equip?.[kind] && item.kind === kind && owned.includes(item.id))) equip[kind] = saved.equip[kind];
    }
    const passClaims = Array.isArray(saved.passClaims)
      ? [...new Set(saved.passClaims.filter(key => typeof key === "string" && /^\d{4}-\d{2}:\d{1,3}$/.test(key)))] : [];
    if (owned.includes(saved.equip?.plate) && CATALOG.some(item => item.id === saved.equip.plate && item.kind === "plate")) equip.plate = saved.equip.plate;
    return { coins: Number.isSafeInteger(saved.coins) && saved.coins >= 0 ? saved.coins : 0, owned, equip, passClaims,
      renameCard: saved.renameCard === 1 ? 1 : 0, renameEvent: /^\d{4}$/.test(saved.renameEvent) ? saved.renameEvent : "" };
  }

  function saveWallet() {
    if (!playerName) return;
    const key = profileKey(playerName);
    walletCache.set(key, wallet);
    writeProfileValue(WALLET_KEY + key,wallet);
    renderWallet();
  }

  function equippedItem(kind) {
    return CATALOG.find(item => item.id === wallet.equip[kind]) || CATALOG.find(item => item.id === FREE_ITEMS[kind]);
  }

  function renderWallet() {
    const avatar = equippedItem("avatar");
    const amount = wallet.coins.toLocaleString();
    homeEconomy.hidden = !playerName || state === "login";
    homeCoins.textContent = gameCoins.textContent = shopCoins.textContent = amount;
    homeAvatar.textContent = gameAvatar.textContent = avatar.icon;
    for (const node of [homeAvatar, gameAvatar]) {
      node.classList.toggle("legend-avatar", cosmeticTier(avatar) === "Legendary");
      node.style.setProperty("--avatar-glow", avatar.color || "#facc15");
    }
    homeAvatar.setAttribute("aria-label", avatar.name + " avatar");
    const plate = CATALOG.find(item => item.id === wallet.equip.plate);
    paintNameplate(playerNameDisplay,plate);
    paintNameplate(overlayTitle,state === "menu" && arcadePage === "home" ? plate : null);
  }

  function awardCoins(amount, reason) {
    if (!playerName) return;
    wallet = readWallet(playerName);
    wallet.coins += amount;
    saveWallet();
    setEarnNotice("+" + amount + " coins: " + reason);
    if (state === "playing") spawnPopup(WIDTH / 2, HEIGHT - 105, "+" + amount + " coins", "#fcd34d");
  }

  function advanceTask(key) {
    recordPassTask(key);
    const task = TASKS.find(t => t.key === key);
    if (!task || runTasks[key] >= task.target) return;
    runTasks[key]++;
    if (runTasks[key] === task.target) awardCoins(task.reward, task.title);
    renderTasks();
  }

  function renderTasks() {
    tasksList.replaceChildren();
    for (const task of TASKS) {
      const item = document.createElement("div");
      item.className = "task-item";
      const title = document.createElement("strong");
      title.textContent = task.title;
      const progress = document.createElement("span");
      progress.className = "task-progress";
      const done = runTasks[task.key] >= task.target;
      progress.textContent = done ? "Complete  |  +" + task.reward + " earned" : runTasks[task.key] + "/" + task.target + "  |  +" + task.reward + " coins";
      if (done) item.classList.add("task-done");
      item.append(title, progress);
      tasksList.appendChild(item);
    }
  }

  function setShopOpen(open) {
    setCosmeticPanel(open ? "shop" : null);
  }

  function setCosmeticPanel(mode) {
    const available = !!(playerName && state === "menu" && gameScreen.hidden);
    const shop = available && mode === "shop";
    const collection = available && mode === "collection";
    const pass = available && mode === "pass";
    const tasks = available && mode === "tasks";
    shopPanel.hidden = !shop;
    collectionPanel.hidden = !collection;
    passPanel.hidden = !pass;
    passBtn.setAttribute("aria-expanded", String(pass));
    shopBtn.setAttribute("aria-expanded", String(shop));
    collectionBtn.setAttribute("aria-expanded", String(collection));
    shopStatus.textContent = "";
    collectionStatus.textContent = "";
    if (shop || collection || pass || tasks) {
      showArcadePage(mode);
      wallet = readWallet(playerName);
      renderWallet();
      if (pass) { syncGamePass(); grantTokenTiers(readTokenPass(currentPass).tokens); renderPass(); }
      else if (tasks) { syncGamePass(); renderTaskBoard(); }
      else renderCosmetics(mode);
    } else if (state !== "login" && gameScreen.hidden && arcadePage !== "home") {
      showArcadePage("home");
    }
  }

  function buyCosmetic(id) {
    if (renameBusy) return false;
    const item = CATALOG.find(entry => entry.id === id);
    if (!item || item.pass || !playerName || state !== "menu" || shopPanel.hidden ||
        (item.event && item.event !== currentEventTheme?.id)) return false;
    wallet = readWallet(playerName);
    if (wallet.owned.includes(id) || wallet.coins < item.cost) return false;
    wallet.coins -= item.cost;
    wallet.owned.push(id);
    saveWallet();
    renderCosmetics("shop");
    shopStatus.textContent = item.name + " purchased. Open Collection to equip it.";
    collectionBtn.focus();
    return true;
  }

  function equipCosmetic(id) {
    if (renameBusy) return false;
    const item = CATALOG.find(entry => entry.id === id);
    if (!item || !playerName || state !== "menu" || collectionPanel.hidden) return false;
    wallet = readWallet(playerName);
    if (!wallet.owned.includes(id)) return false;
    wallet.equip[item.kind] = id;
    saveWallet();
    renderCosmetics("collection");
    collectionStatus.textContent = item.name + " equipped.";
    collectionItems.querySelector('[data-item-id="' + id + '"]')?.focus();
    return true;
  }

  function cardCount() { return cloudSession ? cloudSession.renameCards : wallet.renameCard; }

  function renderCardShop() {
    const held = cardCount() === 1;
    const year = cardEvent();
    cardBuy.disabled = held || wallet.coins < CARD_PRICE || renameBusy;
    cardBuy.textContent = held ? "Card in inventory" : "Buy | 3,000 coins";
    cardEventPanel.hidden = !year;
    cardClaim.disabled = held || !year || !canClaimCard(wallet,year) || renameBusy;
    cardClaim.textContent = wallet.renameEvent === year && year ? "Already claimed" : "Claim event card";
  }

  function canClaimCard(snapshot,year) {
    return !!year && snapshot.renameEvent !== year && readTokenPass(passEdition((Number(year)-1) + "-12")).tokens === PASS_MAX;
  }

  async function updateCloudCard(nextWallet, nextName, change) {
    const session = cloudSession;
    cloudBusy = true;
    try {
      if (!(await flushCloud()) || cloudSession !== session) throw Error("Synchronize your progress first.");
      const snapshot = JSON.parse(JSON.stringify(session.progress));
      (snapshot.values ||= {})[WALLET_KEY+profileKey(session.name)] = nextWallet;
      const saved = await googleConnection.exchangeNameCard(session.uid,session.rev,JSON.stringify(snapshot),nextName,change);
      session.rev = saved.rev;
      session.renameCards = saved.renameCards;
      session.progress = snapshot;
      session.name = saved.name;
      wallet = readWallet(saved.name);
      return saved;
    } finally { cloudBusy = false; }
  }

  async function acquireCard(fromEvent) {
    if (renameBusy || cloudBusy || !playerName || state !== "menu" || shopPanel.hidden) return;
    wallet = readWallet(playerName);
    const year = cardEvent();
    if (cardCount() || (fromEvent ? !canClaimCard(wallet,year) : wallet.coins < CARD_PRICE)) return;
    const next = {...wallet};
    if (fromEvent) next.renameEvent = year;
    else next.coins -= CARD_PRICE;
    renameBusy = true; renderCardShop();
    try {
      if (cloudSession) await updateCloudCard(next,null,1);
      else {
        next.renameCard = 1;
        localStorage.setItem(WALLET_KEY+profileKey(playerName),JSON.stringify(next));
        wallet = next;
        walletCache.set(profileKey(playerName),wallet);
      }
      renderWallet();
      shopStatus.textContent = "Name Change Card ready. Use it in Settings → Account.";
    } catch (_) { shopStatus.textContent = "Card could not be saved. Reopen your profile and try again."; }
    finally { renameBusy = false; renderCardShop(); renderSettingsAccount(); }
  }

  function renameGuest(name) {
    const previous = playerName, before = normalizeKey(previous), after = normalizeKey(name);
    const uid = playerUid(previous);
    const changes = new Map();
    const updates = new Map(playerUids);
    updates.delete(before); updates.set(after,uid);
    const names = registeredPlayers.map(value => normalizeKey(value) === before ? name : value);
    const board = leaderboard.map(row => row.key === before ? {...row,key:after,name} : row);
    if (before !== after) {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if ((key.startsWith(PASS_STORAGE) || key.startsWith(WEEKLY_STORAGE)) && key.endsWith(":"+before)) {
          changes.set(key.slice(0,-before.length)+after, localStorage.getItem(key));
          changes.set(key,null);
        }
      }
      changes.set(WALLET_KEY+before,null);
    }
    const next = {...wallet,renameCard:0};
    changes.set(WALLET_KEY+after,JSON.stringify(next));
    changes.set(PLAYERS_KEY,JSON.stringify(names));
    changes.set(LEADERBOARD_KEY,JSON.stringify(board));
    changes.set(PLAYER_UIDS_KEY,JSON.stringify(Object.fromEntries(updates)));
    const previousValues = new Map([...changes].map(([key]) => [key,localStorage.getItem(key)]));
    try {
      for (const [key,value] of changes) value === null ? localStorage.removeItem(key) : localStorage.setItem(key,value);
    } catch (error) {
      for (const [key,value] of previousValues) {
        try { value === null ? localStorage.removeItem(key) : localStorage.setItem(key,value); } catch (_) {}
      }
      throw error;
    }
    try { window.sessionStorage.setItem(GUEST_RESUME,name); } catch (_) {}
    playerUids.delete(before); playerUids.set(after,uid);
    walletCache.delete(before); walletCache.set(after,next);
    registeredPlayers = names; leaderboard = board; wallet = next; lastSavedKey = after;
  }

  async function useNameCard(event) {
    event.preventDefault();
    if (renameBusy || cloudBusy || !playerName || state !== "menu") return;
    wallet = readWallet(playerName);
    if (!cardCount()) return;
    const name = sanitizeName(renameInput.value);
    if (!name || name === playerName || (!cloudSession && normalizeKey(name) !== normalizeKey(playerName) && isNameTaken(name))) {
      settingsAccountStatus.textContent = "Choose a different, available name (1–18 characters).";
      return;
    }
    renameBusy=true; renderSettingsAccount();
    try {
      if (cloudSession) {
        const saved = await updateCloudCard(wallet,name,-1);
        if (saved.row) {
          globalBoard=validBoardRows([saved.row,...globalBoard.filter(row=>row.uid!==saved.row.uid)]);
          saveBoardCache();
        }
      } else renameGuest(name);
      playerName=name; renameInput.value="";
      if (arcadePage === "home") showWelcomeOverlay();
      else updateHUD();
      renderLeaderboard();
      if (!collectionPanel.hidden) renderCosmetics("collection");
      if (!shopPanel.hidden) renderCardShop();
      settingsAccountStatus.textContent = "Name changed. Your UID and progress are unchanged.";
    } catch (_) { settingsAccountStatus.textContent = "Name change could not be confirmed. Reopen your profile and try again."; }
    finally { renameBusy=false; renderSettingsAccount(); }
  }

  function paintNameplate(el,item) {
    el.classList.toggle("player-nameplate",!!item);
    if (!item) return;
    el.style.setProperty("--plate-edge",item.color);
    el.style.setProperty("--plate-glow",item.glow);
  }

  function renderPlateCollection(target) {
    const group = document.createElement("section");
    group.className = "shop-group";
    const title = document.createElement("h3");
    title.textContent = "Nameplates";
    group.appendChild(title);
    for (const item of [{id:"",name:"Default name"}, ...CATALOG.filter(it => it.kind === "plate" && wallet.owned.includes(it.id))]) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ghost-btn plate-choice";
      button.dataset.itemId = item.id;
      const preview = document.createElement("span");
      preview.textContent = playerName;
      paintNameplate(preview,item.id ? item : null);
      button.append(preview, document.createTextNode(" · " + item.name));
      button.setAttribute("aria-pressed", String((wallet.equip.plate || "") === item.id));
      button.addEventListener("click", () => {
        if (!playerName || collectionPanel.hidden || state !== "menu") return;
        wallet = readWallet(playerName);
        if (item.id && !wallet.owned.includes(item.id)) return;
        if (item.id) wallet.equip.plate = item.id;
        else delete wallet.equip.plate;
        saveWallet(); renderCosmetics("collection");
        collectionStatus.textContent = item.name + " equipped.";
        collectionItems.querySelector('[data-item-id="' + item.id + '"]')?.focus();
      });
      group.appendChild(button);
    }
    target.appendChild(group);
  }

  function renderCosmetics(mode) {
    const collection = mode === "collection";
    const target = collection ? collectionItems : shopItems;
    target.replaceChildren();
    if (collection) {
      collectionCount.textContent = wallet.owned.length + " / " + CATALOG.length + " owned";
      renderPlateCollection(target);
    } else renderCardShop();
    const groups = [["ball","Ball skins"], ["ball","Sports Collection","sports"], ["ball","Space Collection","space"],
      ["paddle","Paddle skins"], ["avatar","Player avatars"]];
    for (const [kind, label, series] of groups) {
      const items = CATALOG.filter(entry => entry.kind === kind && entry.series === series && (collection
        ? wallet.owned.includes(entry.id)
        : !entry.pass && (!entry.event || entry.event === currentEventTheme?.id)));
      if (series && !items.length) continue;
      const group = document.createElement("section");
      group.className = "shop-group";
      const title = document.createElement("h3");
      title.textContent = label;
      group.appendChild(title);
      for (const item of items) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "shop-choice";
        button.dataset.itemId = item.id;
        const preview = document.createElement("span");
        preview.className = "shop-preview preview-" + item.kind + (item.effect ? " preview-" + item.effect : "");
        preview.setAttribute("aria-hidden", "true");
        if (item.icon) preview.textContent = item.icon;
        else preview.style.setProperty("--swatch", item.color);
        if (item.series) {
          const miniature = document.createElement("canvas");
          miniature.className = "collection-ball-art";
          miniature.width = miniature.height = 112;
          const paint = miniature.getContext("2d");
          if (paint) {
            paintCollectionBall(paint,item,56,56,item.effect === "saturn" ? 28 : 43,
              item.effect === "earth" ? .24 : .43,1,true);
            preview.classList.add("preview-painted");
            preview.appendChild(miniature);
          }
        }
        const text = document.createElement("span");
        const name = document.createElement("strong");
        name.textContent = item.name;
        const action = document.createElement("small");
        const active = wallet.equip[kind] === item.id;
        const owned = wallet.owned.includes(item.id);
        action.textContent = collection ? active ? "Equipped" : "Equip" : owned ? "Owned" : "Buy | " + item.cost + " coins";
        if (collection) {
          button.setAttribute("aria-pressed", String(active));
          button.addEventListener("click", () => equipCosmetic(item.id));
        } else {
          button.disabled = owned || wallet.coins < item.cost;
          button.addEventListener("click", () => buyCosmetic(item.id));
        }
        const rarity = document.createElement("span");
        rarity.className = "rarity-badge";
        rarity.dataset.rarity = cosmeticTier(item);
        rarity.textContent = cosmeticTier(item);
        text.append(name, rarity, action);
        if (item.event || item.pass) {
          const tag = document.createElement("small");
          tag.className = "shop-event-tag";
          tag.textContent = item.pass ? item.passLabel + " Game Pass" : EVENT_THEMES[item.event].name;
          text.appendChild(tag);
        }
        const showcase = document.createElement("span");
        showcase.className = "skin-showcase showcase-" + item.kind;
        showcase.style.setProperty("--skin-tint", item.color || "#c4b5fd");
        showcase.appendChild(preview);
        text.className = "skin-caption";
        button.append(showcase, text);
        const entry = document.createElement("div");
        entry.className = "shop-entry";
        entry.dataset.rarity = cosmeticTier(item);
        entry.append(button, makeExhibitButton(item));
        group.appendChild(entry);
      }
      target.appendChild(group);
    }
  }

  function updateHUD() {
    renderWallet();
    playerNameDisplay.textContent = playerName || "Guest";
    renderActiveUid(gamePlayerUid,!!playerName);
    scoreEl.textContent = String(score);
    highScoreEl.textContent = String(cloudSession ? cloudBest() : highScore);
    levelEl.textContent = String(levelIndex + 1);
    livesEl.textContent = lives > 0 ? "❤️".repeat(lives) : "—";
    pauseBtn.disabled = state !== "playing" && state !== "paused";
    pauseBtn.textContent = state === "paused" ? "▶" : "⏸";
  }

  const PAGE_NAMES = { login: "Player Gate", home: "Home", game: "Arcade Arena", shop: "Shop", collection: "Collection", pass: "Game Pass", tasks: "Tasks" };

  function syncBackControl() {
    homeBack.hidden = arcadeTrail.length === 0;
  }

  function rememberArcadePage(previous) {
    if (previous === "login" || arcadePage === "login" || arcadeTrail.at(-1) === previous) return;
    arcadeTrail.push(previous);
    if (arcadeTrail.length > 32) arcadeTrail.shift();
    syncBackControl();
  }

  function showArcadePage(page) {
    if (!Object.hasOwn(arcadePages, page)) page = "home";
    const changed = arcadePage !== page;
    if (changed && !arcadeBatchNavigation && page !== "login") rememberArcadePage(arcadePage);
    arcadePage = page;
    for (const [id, node] of Object.entries(arcadePages)) node.hidden = id !== page;
    document.body.dataset.arcadePage = page;
    document.title = PAGE_NAMES[page] + " | Brick Breaker";
    syncBackControl();
    if (window.location.hash !== "#" + page) {
      try { window.history.replaceState(null, "", "#" + page); } catch (_) {}
    }
    if (changed) {
      window.scrollTo(0, 0);
      if (!arcadeBatchNavigation) syncArcadeMusic();
    }
  }

  function goToArcadePage(page) {
    const from = arcadePage;
    const previousBatch = arcadeBatchNavigation;
    arcadeBatchNavigation = true;
    try {
      routeToArcadePage(page);
    } finally {
      arcadeBatchNavigation = previousBatch;
      if (!previousBatch && arcadePage !== from) {
        rememberArcadePage(from);
        syncArcadeMusic();
      }
    }
  }

  function backArcadePage() {
    let target = arcadeTrail.pop();
    while (target === arcadePage) target = arcadeTrail.pop();
    const previousBatch = arcadeBatchNavigation;
    arcadeBatchNavigation = true;
    try {
      routeToArcadePage(target || "home");
    } finally {
      arcadeBatchNavigation = previousBatch;
      syncBackControl();
      if (!previousBatch) syncArcadeMusic();
    }
  }

  function routeToArcadePage(page) {
    if (!Object.hasOwn(arcadePages,page) || state === "login" || page === "login" || !playerName) return;
    if (page === "game") {
      if (gameScreen.hidden && state === "menu") playFromHome();
      return;
    }
    if (page === "home") {
      if (!gameScreen.hidden) openHomeScreen();
      else if (arcadePage !== "home") {
        setCosmeticPanel(null);
        document.getElementById("homeTitle").focus({ preventScroll: true });
      }
      return;
    }
    if (!gameScreen.hidden) openHomeScreen();
    if (state !== "menu") return;
    setCosmeticPanel(page);
    document.getElementById(page + "PageTitle").focus({ preventScroll: true });
  }

  function setScreen(screen) {
    const inGame = screen === "game";
    const panel = inGame ? gameStage : screen === "login" ? loginPanel : homePanel;
    if (overlay.parentElement !== panel) panel.appendChild(overlay);
    overlay.setAttribute("role", inGame ? "dialog" : "region");
    if (inGame) overlay.setAttribute("aria-modal", "true");
    else overlay.removeAttribute("aria-modal");
    showArcadePage(screen === "login" ? "login" : inGame ? "game" : "home");
    if (inGame) gmailEntry.hidden = true;
    keys.left = keys.right = false;
    if (inGame) {
      setShopOpen(false);
      canvas.focus({ preventScroll: true });
    }
  }

  function openHomeScreen() {
    if (state === "playing" || state === "paused" || state === "levelclear") homeReturn = state;
    else homeReturn = null;
    if (playerName) {
      showWelcomeOverlay();
      overlayBtn.focus();
    } else {
      showLoginOverlay();
    }
  }

  function playFromHome() {
    if (renameBusy) return;
    const resume = homeReturn;
    homeReturn = null;
    if (resume === "levelclear") {
      setScreen("game");
      startNextLevel();
    } else if (resume) {
      ensureAudio();
      state = "playing";
      setScreen("game");
      hideOverlay();
      updateHUD();
    } else {
      startNewGame();
    }
  }

  function showOverlay(badge, title, htmlText, buttonText, options = {}) {
    const { showNameInput = false, showPickerMode = false, showUid = false, hideMainButton = false } = options;
    renderActiveUid(homePlayerUid,showUid);
    const signedOut = arcadePage === "login" && state === "login" && !cloudSession;
    gmailEntry.hidden = !signedOut || guestMode;
    guestEntry.hidden = !signedOut || guestMode;
    guestBack.hidden = !signedOut || !guestMode;
    overlayBadge.textContent = badge;
    overlayTitle.textContent = title;
    overlayText.innerHTML = htmlText;
    overlayBtn.textContent = buttonText;
    overlayBtn.hidden = hideMainButton;
    nameGroup.classList.toggle("hidden", !showNameInput);
    profilePickerModeBtn.hidden = state !== "login" || !showPickerMode;
    overlay.classList.add("visible");
  }

  function hideOverlay() {
    overlay.classList.remove("visible");
  }

  function startNewGame() {
    ensureAudio();
    if (!playerName) {
      showLoginOverlay();
      return;
    }
    homeReturn = null;
    setScreen("game");
    runTasks = { bricks: 0, buffs: 0, levels: 0 };
    setEarnNotice("");
    renderTasks();
    score = 0;
    lives = 3;
    levelIndex = 0;
    state = "playing";
    buildLevel(levelIndex);
    renderLeaderboard();
    hideOverlay();
    updateHUD();
  }

  function startNextLevel() {
    ensureAudio();
    levelIndex += 1;
    state = "playing";
    buildLevel(levelIndex);
    hideOverlay();
    updateHUD();
  }

  function togglePause() {
    if (state === "playing") {
      state = "paused";
      showOverlay("PAUSED", "Game Paused", "Thoda break le lo — ready ho toh continue karo!", "Resume");
      updateHUD();
    } else if (state === "paused") {
      state = "playing";
      hideOverlay();
      updateHUD();
    }
  }

  // Particle & popup helpers
  function spawnBurst(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.4 + Math.random() * 3.6;
      particles.push({
        x,
        y,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        size: 2.5 + Math.random() * 3.5,
        color,
        life: 1,
        decay: 0.028 + Math.random() * 0.025,
      });
    }
  }

  function spawnPopup(x, y, text, color) {
    popups.push({
      x,
      y,
      text,
      color,
      life: 1,
    });
  }

  function clampPaddle() {
    if (paddle.x < 0) paddle.x = 0;
    if (paddle.x + paddle.width > WIDTH) paddle.x = WIDTH - paddle.width;
  }

  function selectPowerupBricks(grid, rng = Math.random) {
    const candidates = grid.slice();
    const count = Math.min(candidates.length, 6, Math.max(1, Math.round(grid.length * .16)));
    for (let i = 0; i < count; i++) {
      const j = i + Math.floor(rng() * (candidates.length - i));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
      candidates[i].dropsPowerup = true;
    }
  }

  function dropPowerup(brick, rng = Math.random) {
    if (!brick.dropsPowerup) return;
    brick.dropsPowerup = false;
    // Choose the effect independently of the broken brick's color.
    const pool = rng() < .28 ? HAZARDS : REWARDS;
    const color = pool[Math.floor(rng() * pool.length)];
    fallingPowerups.push({
      color,
      x: brick.x + brick.width / 2,
      y: brick.y + brick.height / 2,
      radius: 11,
    });
    playCue("wall", 1.8);
  }

  function updateFallingPowerups(dtScale) {
    for (let i = fallingPowerups.length - 1; i >= 0; i--) {
      const drop = fallingPowerups[i];
      const previousY = drop.y;
      drop.y += 3.2 * dtScale;
      const touchesPaddle = previousY - drop.radius <= paddle.y + paddle.height &&
        drop.y + drop.radius >= paddle.y &&
        drop.x + drop.radius >= paddle.x && drop.x - drop.radius <= paddle.x + paddle.width;
      if (touchesPaddle) {
        fallingPowerups.splice(i, 1);
        applyPowerup(drop.color, ball);
      } else if (drop.y - drop.radius > HEIGHT) {
        fallingPowerups.splice(i, 1);
      }
    }
  }

  function rebuildBricks(hitter) {
    const balls = [hitter, extraBall, ...stormBalls].filter(Boolean);
    const safe = bricks.filter(brick => brick.hp <= 0 && !brick.rebuilt &&
      balls.every(b => b.x < brick.x - b.radius - 12 ||
        b.x > brick.x + brick.width + b.radius + 12 ||
        b.y < brick.y - b.radius - 12 ||
        b.y > brick.y + brick.height + b.radius + 12));
    const count = Math.min(3, safe.length);
    for (let i = 0; i < count; i++) {
      const index = Math.floor(Math.random() * safe.length);
      const [brick] = safe.splice(index, 1);
      brick.hp = 1;
      brick.rebuilt = true;
      brick.dropsPowerup = false;
      spawnBurst(brick.x + brick.width / 2, brick.y + brick.height / 2, "#f472b6", 8);
    }
    return count;
  }

  function spawnStorm(source) {
    const count = STORM_COUNT - 1 - Number(!!extraBall);
    if (stormBalls.length > count) stormBalls.length = count;
    const heading = Math.atan2(source.dy, source.dx);
    const phase = Math.random() * .30;
    while (stormBalls.length < count) {
      const angle = heading + phase + (stormBalls.length + 1) * Math.PI * 2 / STORM_COUNT;
      const dx = Math.cos(angle) * source.speed;
      let dy = Math.sin(angle) * source.speed;
      if (Math.abs(dy) < source.speed * .22) dy = (dy >= 0 ? 1 : -1) * source.speed * .22;
      const length = Math.hypot(dx, dy);
      stormBalls.push({ ...source, dx: dx * source.speed / length, dy: dy * source.speed / length, trail: [] });
    }
  }

  function applyPowerup(color, hitter) {
    const power = POWERUPS[color];
    if (!power) return;
    let label = power.label;
    if (color === "#34d399") {
      const center = paddle.x + paddle.width / 2;
      paddle.width = currentLevel.paddleWidth;
      paddle.x = center - paddle.width / 2;
      clampPaddle();
    } else if (color === "#38bdf8") {
      extraTime = 8;
      if (!extraBall && stormBalls.length) extraBall = stormBalls.shift();
      if (!extraBall) {
        const angle = Math.atan2(hitter.dy, hitter.dx);
        const side = Math.cos(angle) >= 0 ? 1 : -1;
        const split = angle - side * .48;
        const x = Math.max(hitter.radius, Math.min(WIDTH - hitter.radius, hitter.x));
        extraBall = { ...hitter, x, dx: Math.cos(split) * hitter.speed,
          dy: Math.sin(split) * hitter.speed, trail: [] };
      }
      label += " (8s)";
    } else if (color === "#2dd4bf") {
      spawnStorm(hitter);
      label = "Ball Storm: 10 balls";
    } else if (color === "#a78bfa") {
      turboTime = 0;
      slowTime = 5;
      label += " (5s)";
    } else if (color === "#f43f5e") {
      const before = paddle.width;
      shrinkPaddle(28);
      if (before === paddle.width) label = "Paddle at minimum";
    } else if (color === "#fb923c") {
      slowTime = 0;
      turboTime = 4;
      label += " (4s)";
    } else if (color === "#f472b6") {
      const count = rebuildBricks(hitter);
      label = count ? count + (count === 1 ? " brick rebuilt" : " bricks rebuilt") : "No bricks to rebuild";
    } else {
      score += 25;
      label = "+25 bonus";
    }
    if (!power.hazard) advanceTask("buffs");
    playCue(power.hazard ? "hazard" : "power");
    const px = paddle.x + paddle.width / 2;
    const py = paddle.y + paddle.height / 2;
    catchGlow = { color, hazard: !!power.hazard, age: 0 };
    if (!reducedMotion?.matches) {
      catchRings.push({ x: px, y: py, color, hazard: !!power.hazard, age: 0 });
      if (catchRings.length > 6) catchRings.shift();
      spawnBurst(px, py, color, power.hazard ? 9 : 15);
    }
    spawnPopup(paddle.x + paddle.width / 2, paddle.y - 20, label, color);
    saveHighScore();
    updateHUD();
  }

  const IMPACT_STYLE = {
    "classic-ball": { kind: "spark", color: "#7dd3fc" },
    "solar-ball": { kind: "ray", color: "#fcd34d" },
    "comet-ball": { kind: "star", color: "#e879f9" },
    fireball: { kind: "ember", color: "#ff6a26" },
    "ice-ball": { kind: "ice", color: "#b8f4ff" },
    "thunder-ball": { kind: "bolt", color: "#9ef8ff" },
    "classic-paddle": { kind: "ring", color: "#67e8f9" },
    "mint-paddle": { kind: "diamond", color: "#6ee7b7" },
    "sunset-paddle": { kind: "streak", color: "#fb7185" },
    "fire-paddle": { kind: "flame", color: "#ffb13b" },
    "solar-forge": { kind: "ray", color: "#ffd166" },
    "glacier-blade": { kind: "ice", color: "#dbfcff" },
    "cricket-ball": { kind: "ray", color: "#ffe2c5" },
    football: { kind: "ring", color: "#e5f8ff" },
    "moon-ball": { kind: "diamond", color: "#cbd5e1" },
    "earth-ball": { kind: "diamond", color: "#7ef3aa" },
    "saturn-ball": { kind: "ring", color: "#ffd48b" },
  };

  function emitSkinImpact(x, y, amount, skin = equippedItem("ball")) {
    if (["Common", "Rare"].includes(cosmeticTier(skin))) return;
    const style = IMPACT_STYLE[skin.id] || ((skin.event || skin.pass) ? { kind: skin.spark, color: skin.glow || skin.color } : null);
    if (!style) return;
    if (skin.id === "thunder-ball") playRecordedThunder("game");
    else playSkinCue(skin, "game");
    const reduced = reducedMotion?.matches;
    const snow = style.kind === "ice";
    const count = reduced ? Math.min(3, amount) : amount;
    for (let i = 0; i < count; i++) {
      const life = snow ? .52 + Math.random() * .58 : .23 + Math.random() * .25;
      impactBits.push({
        ...style,
        color: style.kind === "confetti" ? ["#f9a8d4", "#fde047", "#67e8f9", "#86efac"][i % 4] : style.color,
        x: Math.max(4, Math.min(WIDTH - 4, x)) + (Math.random() - .5) * 10,
        y: Math.max(4, y),
        dx: (Math.random() - .5) * (reduced ? 18 : snow ? 66 : 140),
        dy: snow ? (reduced ? 24 : 40) + Math.random() * 52 : -(reduced ? 10 : 26) - Math.random() * (reduced ? 18 : 73),
        gravity: snow ? 0 : 120,
        radius: 2.4 + Math.random() * 2.8,
        angle: Math.random() * Math.PI,
        spin: reduced ? 0 : (Math.random() - .5) * 3.5,
        life, maxLife: life,
      });
    }
    if (impactBits.length > 104) impactBits.splice(0, impactBits.length - 104);
  }

  function updateSkinImpacts(seconds) {
    for (let i = impactBits.length - 1; i >= 0; i--) {
      const bit = impactBits[i];
      bit.x += bit.dx * seconds;
      bit.y += bit.dy * seconds;
      bit.dy += bit.gravity * seconds;
      bit.angle += bit.spin * seconds;
      bit.life -= seconds;
      if (bit.life <= 0 || bit.y - bit.radius > HEIGHT) impactBits.splice(i, 1);
    }
  }

  // Update simulation
  function update(dtScale) {
    if (state === "playing" || state === "levelclear") {
      updateSkinImpacts(dtScale / 60);
      eventMotifClock = (eventMotifClock + dtScale / 60) % 360;
    }
    if (state !== "playing") return;

    // Paddle movement via keyboard
    if (keys.left) paddle.x -= paddle.speed * dtScale;
    if (keys.right) paddle.x += paddle.speed * dtScale;
    clampPaddle();

    // Sync the glow and rings to gameplay, so pausing also pauses the effects.
    const fxSeconds = dtScale / 60;
    flameClock = (flameClock + fxSeconds) % 240;
    if (paddleHit) {
      paddleHit.remaining -= fxSeconds;
      if (paddleHit.remaining <= 0) paddleHit = null;
    }
    if (catchGlow) {
      catchGlow.age += fxSeconds;
      if (catchGlow.age >= .48) catchGlow = null;
    }
    for (let i = catchRings.length - 1; i >= 0; i--) {
      catchRings[i].age += fxSeconds;
      if (catchRings[i].age >= .42) catchRings.splice(i, 1);
    }

    // Update visual effects
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.dx * dtScale;
      p.y += p.dy * dtScale;
      p.dy += 0.08 * dtScale;
      p.life -= p.decay * dtScale;
      if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i];
      pop.y -= 0.7 * dtScale;
      pop.life -= 0.02 * dtScale;
      if (pop.life <= 0) popups.splice(i, 1);
    }

    if (ballAttached) {
      ball.x = paddle.x + paddle.width / 2;
      ball.y = paddle.y - ball.radius - 1;
      return;
    }

    updateFallingPowerups(dtScale);
    const seconds = dtScale / 60;
    if (extraTime > 0) {
      extraTime = Math.max(0, extraTime - seconds);
      if (extraTime === 0) extraBall = null;
    }
    slowTime = Math.max(0, slowTime - seconds);
    turboTime = Math.max(0, turboTime - seconds);
    const motion = dtScale * (turboTime > 0 ? 1.40 : slowTime > 0 ? .74 : 1);
    const mainInPlay = advanceBall(ball, motion);
    if (extraBall && !advanceBall(extraBall, motion)) {
      extraBall = null;
      extraTime = 0;
    }
    stormBalls = stormBalls.filter(stormBall => advanceBall(stormBall, motion));
    if (!mainInPlay) {
      if (extraBall) {
        ball = extraBall;
        extraBall = null;
        extraTime = 0;
      } else if (stormBalls.length) {
        ball = stormBalls.shift();
      } else {
        loseLife();
        return;
      }
    }
    finishLevelIfCleared();
  }

  function advanceBall(ball, motion) {
    const steps = Math.max(1, Math.ceil(motion));
    for (let i = 0; i < steps; i++) {
      if (!stepBall(ball, motion / steps)) return false;
    }
    return true;
  }

  function stepBall(ball, dtScale) {
    // Store short motion trail
    ball.trail.push({ x: ball.x, y: ball.y });
    if (ball.trail.length > 8) ball.trail.shift();

    // Move ball
    ball.x += ball.dx * dtScale;
    ball.y += ball.dy * dtScale;

    // Wall collisions
    if (ball.x - ball.radius <= 0) {
      ball.x = ball.radius;
      ball.dx = Math.abs(ball.dx);
      emitSkinImpact(0, ball.y, 5);
      playCue("wall");
    } else if (ball.x + ball.radius >= WIDTH) {
      ball.x = WIDTH - ball.radius;
      ball.dx = -Math.abs(ball.dx);
      emitSkinImpact(WIDTH, ball.y, 5);
      playCue("wall");
    }

    if (ball.y - ball.radius <= 0) {
      ball.y = ball.radius;
      ball.dy = Math.abs(ball.dy);
      emitSkinImpact(ball.x, 0, 5);
      playCue("wall", 1.12);
    }

    if (ball.y - ball.radius > HEIGHT) return false;

    // Paddle collision
    if (
      ball.dy > 0 &&
      ball.y + ball.radius >= paddle.y &&
      ball.y - ball.radius <= paddle.y + paddle.height &&
      ball.x + ball.radius >= paddle.x &&
      ball.x - ball.radius <= paddle.x + paddle.width
    ) {
      ball.y = paddle.y - ball.radius;
      // Normalized hit position from -1 (left edge) to +1 (right edge)
      const hitPos = (ball.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2);
      const clampedHit = Math.max(-0.92, Math.min(0.92, hitPos));
      const bounceAngle = clampedHit * (Math.PI / 2.9); // max ~62° from vertical

      ball.dx = Math.sin(bounceAngle) * ball.speed;
      ball.dy = -Math.cos(bounceAngle) * ball.speed;
      combo = 0;
      paddleHit = {
        offset: Math.max(0, Math.min(1, (ball.x - paddle.x) / paddle.width)),
        remaining: PADDLE_GLOW_SECONDS,
      };
      emitSkinImpact(ball.x, paddle.y - 10, 7);
      emitSkinImpact(ball.x, paddle.y - 4, 5, equippedItem("paddle"));
      playCue("paddle");
    }

    // Brick collision (circle vs AABB, resolve one hit per frame cleanly)
    for (let i = 0; i < bricks.length; i++) {
      const b = bricks[i];
      if (b.hp <= 0) continue;

      const nearestX = Math.max(b.x, Math.min(ball.x, b.x + b.width));
      const nearestY = Math.max(b.y, Math.min(ball.y, b.y + b.height));
      const distX = ball.x - nearestX;
      const distY = ball.y - nearestY;

      if (distX * distX + distY * distY <= ball.radius * ball.radius) {
        const overlapLeft = ball.x + ball.radius - b.x;
        const overlapRight = b.x + b.width - (ball.x - ball.radius);
        const overlapTop = ball.y + ball.radius - b.y;
        const overlapBottom = b.y + b.height - (ball.y - ball.radius);
        const minOverlapX = Math.min(overlapLeft, overlapRight);
        const minOverlapY = Math.min(overlapTop, overlapBottom);

        if (minOverlapX < minOverlapY) {
          if (overlapLeft < overlapRight) {
            ball.x = b.x - ball.radius;
            ball.dx = -Math.abs(ball.dx);
          } else {
            ball.x = b.x + b.width + ball.radius;
            ball.dx = Math.abs(ball.dx);
          }
        } else {
          if (overlapTop < overlapBottom) {
            ball.y = b.y - ball.radius;
            ball.dy = -Math.abs(ball.dy);
          } else {
            ball.y = b.y + b.height + ball.radius;
            ball.dy = Math.abs(ball.dy);
          }
        }

        b.hp -= 1;
        emitSkinImpact(nearestX, nearestY, b.hp === 0 ? 10 : 6);
        increaseBallSpeed(ball, SPEED_STEP);
        shrinkPaddle(PADDLE_SHRINK_STEP);
        combo += 1;
        const points = b.hp === 0 ? 10 * Math.min(combo, 5) : 5;
        score += points;
        saveHighScore();

        const pitch = Math.min(900, 380 + combo * 45);
        playCue(b.hp === 0 ? "break" : "crack", pitch / 520);

        const cx = b.x + b.width / 2;
        const cy = b.y + b.height / 2;
        spawnBurst(cx, cy, b.color, b.hp === 0 ? 12 : 6);
        spawnPopup(cx, cy, `+${points}`, b.hp === 0 ? "#f8fafc" : "#cbd5e1");

        if (b.hp === 0) {
          if (!b.rebuilt) advanceTask("bricks");
          dropPowerup(b);
        }
        updateHUD();
        break;
      }
    }

    return true;
  }

  function loseLife() {
    fallingPowerups = [];
    catchRings = [];
    catchGlow = null;
    paddleHit = null;
    slowTime = 0;
    turboTime = 0;
    extraTime = 0;
    extraBall = null;
    stormBalls = [];
    lives -= 1;
    combo = 0;
    playCue("loss");
    saveHighScore();
    updateHUD();

    if (lives <= 0) {
      state = "gameover";
      const { rank, isNewBest } = recordScore(playerName, score, levelIndex + 1);
      const myBest = getPlayerBest(playerName);
      const bestTag = isNewBest && score > 0 ? " • 🎉 New Best!" : "";
      const rankLine = rank ? `<br />Leaderboard Rank: <strong>#${rank}</strong>${bestTag}` : "";
      showOverlay(
        "GAME OVER",
        "Oops! Try Again",
        `Player: <strong>${escapeHtml(playerName)}</strong><br />Score: <strong>${score}</strong> • Your Best: <strong>${myBest}</strong>${rankLine}`,
        "Play Again",
        { showNameInput: false }
      );
      updateHUD();
    } else {
      resetBallOnPaddle();
    }
  }

  function finishLevelIfCleared() {
    if (state !== "playing" || bricks.some(b => b.hp > 0)) return;
    awardCoins(LEVEL_COINS, "Level clear");
    advanceTask("levels");
    fallingPowerups = [];
    stormBalls = [];
    saveHighScore();
    playCue("clear");
    state = "levelclear";
    showOverlay(
      "LEVEL " + (levelIndex + 1) + " CLEAR",
      "Keep Going!",
      "Score: <strong>" + score + "</strong><br />+" + LEVEL_COINS + " coins for clearing the level<br />Next Level: <strong>" + (levelIndex + 2) + "</strong>",
      "Next Level"
    );
    updateHUD();
  }

  // Drawing helpers
  function drawRoundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawBackground() {
    const theme = currentEventTheme || EVENT_THEMES.winter;
    const base = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    base.addColorStop(0, theme.top);
    base.addColorStop(1, theme.bottom);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Subtle arcade dot grid
    ctx.fillStyle = "rgba(148, 163, 184, 0.07)";
    for (let x = 20; x < WIDTH; x += 40) {
      for (let y = 20; y < HEIGHT; y += 40) {
        ctx.fillRect(x, y, 2, 2);
      }
    }
  }

  function drawEventMotifs() {
    const theme = currentEventTheme;
    if (!theme) return;
    const time = reducedMotion?.matches ? 0 : eventMotifClock;
    ctx.save();
    for (let i = 0; i < 23; i++) {
      const x = (i * 173 + 23 + Math.sin(i + time * .9) * 8) % WIDTH;
      const y = (i * 97 + 22 + time * (4 + i % 3)) % HEIGHT;
      const r = 1.7 + (i % 4) * .8;
      const color = i % 2 ? theme.accent : theme.alt;
      ctx.globalAlpha = .15;
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.beginPath();
      if (theme.motif === "snow" || theme.motif === "spark") {
        ctx.lineWidth = .8;
        ctx.moveTo(x - r, y); ctx.lineTo(x + r, y);
        ctx.moveTo(x, y - r); ctx.lineTo(x, y + r);
        if (theme.motif === "snow") {
          ctx.moveTo(x - r * .65, y - r * .65); ctx.lineTo(x + r * .65, y + r * .65);
        }
        ctx.stroke();
      } else if (theme.motif === "lights") {
        ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      } else if (theme.motif === "confetti") {
        ctx.fillRect(x - r, y - r / 2, r * 2, r);
      } else {
        ctx.ellipse(x, y, r * 1.7, r * .68, i + time * .2, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawBricks() {
    for (const b of bricks) {
      if (b.hp <= 0) continue;

      ctx.save();
      drawRoundedRect(b.x, b.y, b.width, b.height, 6);

      // Slightly darker/stronger look for multi-hit bricks
      ctx.fillStyle = b.color;
      ctx.globalAlpha = b.hp === 1 ? 0.92 : 1;
      ctx.fill();

      // Glossy top highlight
      const shine = ctx.createLinearGradient(0, b.y, 0, b.y + b.height);
      shine.addColorStop(0, "rgba(255, 255, 255, 0.3)");
      shine.addColorStop(0.5, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = shine;
      ctx.fill();

      if (b.rebuilt) {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "#fbcfe8";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Border for tough bricks (hp >= 2)
      if (b.hp >= 2) {
        ctx.lineWidth = 2;
        ctx.strokeStyle = b.hp >= 3 ? "#ffffff" : "rgba(255, 255, 255, 0.65)";
        ctx.stroke();

        // Show crisp number for high-HP bricks (4+), dots for 2-3 HP
        if (b.hp >= 4) {
          ctx.font = "700 12px system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
          ctx.fillText(String(b.hp), b.x + b.width / 2, b.y + b.height / 2 + 0.5);
        } else {
          const totalWidth = (b.hp - 1) * 7;
          for (let d = 0; d < b.hp; d++) {
            ctx.beginPath();
            ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
            ctx.arc(b.x + b.width / 2 - totalWidth / 2 + d * 7, b.y + b.height / 2, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.restore();
    }
  }

  // Orientation is local: each flame extends along the positive X axis.
  function drawFlame(x, y, angle, length, width, phase, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    const heat = ctx.createLinearGradient(0, 0, length, 0);
    heat.addColorStop(0, "#fff8c0");
    heat.addColorStop(.24, "#ffbd39");
    heat.addColorStop(.62, "#f34e16");
    heat.addColorStop(1, "rgba(210, 31, 15, 0.28)");
    const bend = Math.sin(phase) * width * .54;
    ctx.fillStyle = heat;
    ctx.beginPath();
    ctx.moveTo(0, -width * .52);
    ctx.bezierCurveTo(length * .28, -width * .75, length * .65, -width * .37, length, bend);
    ctx.quadraticCurveTo(length * .7, width * .10, length * .49, width * .4);
    ctx.bezierCurveTo(length * .27, width * .82, length * .12, width * .65, 0, width * .46);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPaddleFire() {
    const t = 0; // Epic: themed coating, with no ambient flame animation.
    const count = Math.max(3, Math.min(9, Math.round(paddle.width / 13)));
    for (let i = 0; i < count; i++) {
      const phase = t * 19 + i * 2.09;
      const x = paddle.x + ((i + .5) / count) * paddle.width;
      drawFlame(x, paddle.y + 3, -Math.PI / 2 + Math.sin(phase * .6) * .23,
        12 + (Math.sin(phase) + 1) * 5.8, 11, phase, .88);
    }
  }

  // The outer tongues wrap the full rim; the inner layer curls across the face.
  function paintFireMantle(c, x, y, r, phase, opacity, front = false) {
    c.save();
    c.translate(x, y);
    c.globalAlpha *= opacity;
    const reduced = reducedMotion?.matches;
    const n = front ? (reduced ? 2 : 4) : (r > 30 ? 12 : 8);
    for (let i = 0; i < n; i++) {
      const slot = i * Math.PI * 2 / n;
      const flicker = Math.sin(phase + i * 2.31);
      const sway = Math.sin(phase * .66 + i * 1.64);
      const a = slot - Math.PI / 2 + (front ? .42 : 0) + sway * .22;
      const height = r * (front ? .78 : 1.15 + .43 * Math.max(0, -Math.sin(a))) * (1 + flicker * .24);
      const bend = r * (.27 + sway * .46);
      const base = r * (front ? .38 : .62);
      c.save();
      c.rotate(a);
      const fire = c.createLinearGradient(base, 0, base + height, 0);
      fire.addColorStop(0, front ? "rgba(255,219,103,.12)" : "#fff1a0");
      fire.addColorStop(.32, front ? "rgba(255,235,153,.70)" : "#ffb930");
      fire.addColorStop(.62, "#fb5821");
      fire.addColorStop(1, "rgba(229,50,10,.12)");
      c.fillStyle = fire;
      c.beginPath();
      c.moveTo(base - r * .26, -r * .28);
      c.bezierCurveTo(base + height * .60, -r * .58, base + height * .45, bend * .55, base + height, -bend);
      c.bezierCurveTo(base + height * .83, bend, base + height * .52, r * .52, base, r * .32);
      c.closePath();
      c.fill();
      c.restore();
    }
    c.restore();
  }

  function drawFireball(ball, opacity, detailed) {
    const t = reducedMotion?.matches ? 0 : flameClock;
    paintFireMantle(ctx, ball.x, ball.y, ball.radius, t * 11, opacity * .95);
    const direction = Math.hypot(ball.dx, ball.dy) > .01 ? Math.atan2(-ball.dy, -ball.dx) : -Math.PI * .76;
    const length = (detailed ? 28 : 20) + Math.sin(t * 24) * 3.5;
    drawFlame(ball.x, ball.y, direction, length, ball.radius * 1.75, t * 24, opacity);
    if (detailed && !reducedMotion?.matches) {
      drawFlame(ball.x, ball.y, direction + .34, length * .84, ball.radius * .93, t * 24 + 1.6, opacity * .74);
      drawFlame(ball.x, ball.y, direction - .37, length * .65, ball.radius, t * 22 + 3.1, opacity * .77);
      for (let i = Math.max(0, ball.trail.length - 6); i < ball.trail.length; i += 2) {
        const point = ball.trail[i];
        ctx.save();
        const strength = (i + 1) / ball.trail.length;
        ctx.globalAlpha = opacity * strength * .66;
        ctx.fillStyle = i % 3 === 0 ? "#ffcf58" : "#ff631f";
        ctx.beginPath();
        ctx.arc(point.x + Math.sin(t * 22 + i) * 4, point.y + Math.cos(i + t * 18) * 3, 1 + strength, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  function drawFrostCrystal(x, y, radius, phase, opacity, c = ctx) {
    c.save();
    c.translate(x, y);
    c.rotate(phase);
    c.globalAlpha *= opacity;
    c.lineWidth = radius > 4 ? 1.3 : .86;
    c.strokeStyle = "#ddfaff";
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      const dx = Math.cos(a) * radius, dy = Math.sin(a) * radius;
      c.moveTo(0, 0);
      c.lineTo(dx, dy);
      c.moveTo(dx * .72, dy * .72);
      c.lineTo(dx * .52 - dy * .20, dy * .52 + dx * .20);
      c.moveTo(dx * .72, dy * .72);
      c.lineTo(dx * .52 + dy * .20, dy * .52 - dx * .20);
    }
    c.stroke();
    c.restore();
  }

  // Stagger the flakes' ages so new ones form at the lower edge as older ones fade downwards.
  function fallingFrost(c, x, y, r, time, opacity, count, fallDistance) {
    for (let i = 0; i < count; i++) {
      const age = (time * (.63 + (i % 4) * .08) + i * .618) % 1;
      const spread = Math.sin(i * 2.399) * r * (.83 + age * .27);
      const drift = Math.sin(age * Math.PI * 2 + i) * r * .21 * age;
      const down = r * .57 + age * fallDistance;
      const fade = Math.min(1, age * 8, (1 - age) * 4);
      const size = r > 20 ? 3.1 + (i % 5) * 1.2 : 1.7 + (i % 3) * .57;
      drawFrostCrystal(x + spread + drift, y + down, size, i + age * 2.5, opacity * fade, c);
    }
  }

  function drawIceTrail(ball, opacity) {
    if (reducedMotion?.matches) return;
    for (let i = Math.max(0, ball.trail.length - 7); i < ball.trail.length; i += 2) {
      const point = ball.trail[i];
      const strength = (i + 1) / ball.trail.length;
      drawFrostCrystal(point.x + Math.sin(flameClock * 9 + i) * 3, point.y,
        2 + strength * 2, flameClock * .9 + i, strength * opacity * .8);
    }
  }

  function drawSkinMotes(ball, skin, opacity) {
    if (reducedMotion?.matches || ["Common", "Rare"].includes(cosmeticTier(skin))) return;
    const comet = skin.effect === "comet" || skin.spark === "star";
    if (!skin.event && !skin.pass && !comet && skin.effect !== "solar") return;
    ctx.save();
    ctx.strokeStyle = skin.glow;
    ctx.fillStyle = skin.color;
    ctx.lineWidth = 1;
    for (let i = Math.max(0, ball.trail.length - 6); i < ball.trail.length; i += 2) {
      const p = ball.trail[i], offset = Math.sin(flameClock * 12 + i * 2) * 4;
      ctx.globalAlpha = opacity * (i + 1) / ball.trail.length * .64;
      ctx.beginPath();
      if (comet) {
        ctx.moveTo(p.x - 3, p.y + offset);
        ctx.lineTo(p.x + 3, p.y + offset);
        ctx.moveTo(p.x, p.y + offset - 3);
        ctx.lineTo(p.x, p.y + offset + 3);
        ctx.stroke();
      } else {
        ctx.arc(p.x + offset, p.y, 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function paintLegendPaddle(c, skin, a, b, time, scale) {
    if (skin.effect !== "forge" && skin.effect !== "glacier") return;
    c.save();
    const slow = reducedMotion?.matches ? 0 : time;
    if (skin.effect === "forge") {
      c.strokeStyle = "#fff4aa";
      c.lineWidth = Math.max(1, scale * .20);
      c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
      for (let i = 1; i < 6; i++) {
        const q = (i + Math.sin(slow * 5 + i) * .22) / 6;
        const x = a.x + (b.x - a.x) * q, y = a.y + (b.y - a.y) * q;
        paintFireMantle(c, x, y, scale * (.58 + .15 * Math.sin(i)), slow * 9 + i, .77);
      }
    } else {
      for (let i = 1; i <= 7; i++) {
        const q = i / 8;
        const x = a.x + (b.x - a.x) * q, y = a.y + (b.y - a.y) * q;
        const size = scale * (i % 2 ? .92 : .64);
        c.fillStyle = i % 2 ? "#a6f4ff" : "#56b0ec";
        c.strokeStyle = "#e6fbff";
        c.lineWidth = 1;
        c.beginPath(); c.moveTo(x - size, y); c.lineTo(x - size * .32, y - size * 1.35);
        c.lineTo(x + size * .22, y - size * 1.58); c.lineTo(x + size, y); c.closePath(); c.fill(); c.stroke();
        if (i % 2) drawFrostCrystal(x + Math.sin(i + slow * 2) * size * .6, y - size * 2.15, size * .43, slow + i, .66, c);
      }
    }
    c.restore();
  }

  function drawPaddle() {
    const skin = equippedItem("paddle");
    if (skin.effect === "fire") drawPaddleFire();
    ctx.save();
    drawRoundedRect(paddle.x, paddle.y, paddle.width, paddle.height, 7);
    const grad = skin.effect === "fire" ? ctx.createLinearGradient(0, paddle.y, 0, paddle.y + paddle.height)
      : ctx.createLinearGradient(paddle.x, 0, paddle.x + paddle.width, 0);
    grad.addColorStop(0, skin.color);
    grad.addColorStop(0.5, skin.middle);
    grad.addColorStop(1, skin.edge);
    ctx.fillStyle = grad;
    const accent = catchGlow?.color || (turboTime > 0 ? "#fb923c" : slowTime > 0 ? "#a78bfa" : extraBall ? "#38bdf8" : null);
    ctx.shadowColor = accent || (skin.effect === "fire" ? "#fb501c" : skin.color);
    ctx.shadowBlur = reducedMotion?.matches ? 0 : catchGlow ? 26 : 14;
    ctx.fill();
    if (accent) {
      ctx.strokeStyle = accent;
      ctx.lineWidth = catchGlow?.hazard ? 3 : 2;
      ctx.stroke();
    }
    paintLegendPaddle(ctx, skin, {x:paddle.x + 5,y:paddle.y + 2}, {x:paddle.x + paddle.width - 5,y:paddle.y + 2}, flameClock, 5);
    if (paddleHit) {
      const strength = paddleHit.remaining / PADDLE_GLOW_SECONDS;
      const x = paddle.x + paddle.width * paddleHit.offset;
      ctx.shadowColor = "#67e8f9";
      ctx.shadowBlur = reducedMotion?.matches ? 0 : 14 + 16 * strength;
      ctx.globalAlpha = (reducedMotion?.matches ? .44 : .90) * strength;
      ctx.strokeStyle = "#cffafe";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(Math.max(paddle.x + 4, x - 23), paddle.y + 1.5);
      ctx.lineTo(Math.min(paddle.x + paddle.width - 4, x + 23), paddle.y + 1.5);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Branches are parametric paths on a sphere, so the electric veins turn with the 3D model.
  const THUNDER_VEINS = (() => {
    const paths = [];
    const jitter = (n) => Math.sin(n*91.71)*.58 + Math.sin(n*37.17)*.42;
    for (let k=0;k<10;k++) {
      const points=[];
      let lon=k*Math.PI*2/10;
      for(let j=0;j<=14;j++) {
        lon += jitter((k+1)*19+j)*.19 + Math.sin(j*.55+k)*.04;
        points.push([-1.36+j*.194,lon]);
      }
      paths.push({points,weight:k%3===0?1.55:.90,main:true});
      for(let tip=3;tip<12;tip+=3) {
        const [lat,base]=points[tip], sign=(tip+k)%2===0?1:-1;
        const twig=[[lat,base]];
        for(let t=1;t<=5;t++) twig.push([lat+t*.064*sign+jitter(t+k*9)*.022,base+sign*t*.135+jitter(t+tip*k)*.095]);
        paths.push({points:twig,weight:tip===6?.69:.46,main:false});
      }
    }
    return paths;
  })();

  function paintThunderSphere(c,x,y,radius,yaw,opacity,detail) {
    c.save();c.translate(x,y);c.globalAlpha=opacity;
    const base=c.createRadialGradient(-radius*.36,-radius*.54,0,0,radius*.05,radius);
    base.addColorStop(0,"#2d9df1");base.addColorStop(.42,"#105291");
    base.addColorStop(.71,"#071a45");base.addColorStop(.89,"#126ab9");
    base.addColorStop(.96,"#4eeaff");base.addColorStop(1,"#c9fdff");
    c.shadowColor="#39e5ff";c.shadowBlur=reducedMotion?.matches?0:radius*.31;
    c.fillStyle=base;c.strokeStyle="#8af7ff";c.lineWidth=Math.max(.65,radius*.023);
    c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.fill();c.stroke();
    c.shadowBlur=0;c.save();
    c.beginPath();c.arc(0,0,radius*.974,0,Math.PI*2);c.clip();
    const tilt=.19,cosTilt=Math.cos(tilt),sinTilt=Math.sin(tilt);
    let index=0;
    for(const path of THUNDER_VEINS) {
      index++;
      if(!detail && !path.main && index%4!==0)continue;
      const projected=path.points.map(([lat,lon])=>{
        const sine=Math.sin(lat), plane=Math.cos(lat), dx=plane*Math.sin(lon+yaw), z=plane*Math.cos(lon+yaw);
        return [dx*radius,(sine*cosTilt-z*sinTilt)*radius,(z*cosTilt+sine*sinTilt)];
      });
      let down=false;c.beginPath();
      for(const [px,py,z] of projected) {
        if(z<.012){down=false;continue;}
        if(down)c.lineTo(px,py);else c.moveTo(px,py);
        down=true;
      }
      c.globalAlpha=opacity*(path.main ? .91 : .58);
      c.lineWidth=Math.max(.34,radius*.018*path.weight);
      c.strokeStyle=path.main?"#d9ffff":"#68ceff";
      if(detail&&path.main){c.shadowColor="#61eaff";c.shadowBlur=4.5;}
      else c.shadowBlur=0;
      c.stroke();
    }
    c.restore();
    c.globalAlpha=opacity*.78;c.strokeStyle="#c6ffff";c.lineWidth=Math.max(.45,radius*.012);
    c.beginPath();c.arc(0,0,radius*.991,3.64,5.55);c.stroke();
    c.restore();
  }

  function drawThunderHalo(ball, opacity) {
    const c = ctx;
    const clock = reducedMotion?.matches ? 0 : flameClock;
    c.save();
    c.globalAlpha = opacity * .77;
    c.strokeStyle = "#87f5ff";
    c.fillStyle = "#ecffff";
    c.shadowColor = "#29ccff";
    c.shadowBlur = reducedMotion?.matches ? 0 : 7;
    c.lineWidth = 1.15;
    for (let i=0;i<5;i++) {
      const a = clock * 3 + i * Math.PI * .4;
      const r = ball.radius * (1.27 + .19 * Math.sin(clock * 7 + i));
      const x = ball.x + Math.cos(a) * r, y = ball.y + Math.sin(a) * r;
      const b = a + .56, reach = r + 4.4 + i % 2;
      const tx = ball.x + Math.cos(b) * reach, ty = ball.y + Math.sin(b) * reach;
      traceExhibitBolt(c,x,y,tx,ty,clock*6+i,2.0);
      c.beginPath();c.arc(tx,ty,i%2?1:1.5,0,Math.PI*2);c.fill();
    }
    c.restore();
  }

  function drawBall(ball, kind = "main", opacity = 1) {
    const skin = equippedItem("ball");
    const accent = turboTime > 0 ? "#fb923c" : slowTime > 0 ? "#a78bfa" : kind === "storm" ? "#2dd4bf" : kind === "bonus" ? "#22d3ee" : skin.glow;
    // Motion trail
    for (let i = 0; i < ball.trail.length; i++) {
      const t = ball.trail[i];
      const ratio = (i + 1) / (ball.trail.length + 1);
      ctx.beginPath();
      ctx.arc(t.x, t.y, ball.radius * ratio * 0.85, 0, Math.PI * 2);
      ctx.save();
      ctx.globalAlpha = opacity * ratio * .28;
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();
    }

    if (skin.effect === "fire") drawFireball(ball, opacity, kind === "main");
    else if (skin.effect === "ice") drawIceTrail(ball, opacity);
    else if (skin.effect === "thunder") {
      const tail = ball.trail[Math.max(0, ball.trail.length - 6)];
      if (tail) {
        ctx.save();
        ctx.globalAlpha = opacity * .8;
        ctx.strokeStyle = "#9dfaff";
        ctx.shadowColor = "#27c9ff";
        ctx.shadowBlur = reducedMotion?.matches ? 0 : 8;
        ctx.lineWidth = 1.5;
        traceExhibitBolt(ctx, ball.x, ball.y, tail.x, tail.y, reducedMotion?.matches ? 0 : flameClock * 6, 4.8);
        ctx.restore();
      }
    }
    else drawSkinMotes(ball, skin, opacity);

    if (skin.series) {
      const turn = reducedMotion?.matches ? .4 : flameClock * (skin.series === "sports" ? 3.2 : .93);
      paintCollectionBall(ctx,skin,ball.x,ball.y,ball.radius,turn,opacity,false);
      return;
    }
    if (skin.effect === "thunder") {
      paintThunderSphere(ctx,ball.x,ball.y,ball.radius,flameClock*.64,opacity,false);
      drawThunderHalo(ball,opacity);
      return;
    }

    // Ball body
    ctx.save();
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.globalAlpha = opacity;
    if (skin.effect === "fire") {
      const core = ctx.createRadialGradient(ball.x - ball.radius * .24, ball.y - ball.radius * .24, .2,
        ball.x, ball.y, ball.radius);
      core.addColorStop(0, "#fffdf0");
      core.addColorStop(.27, "#fff39a");
      core.addColorStop(.56, "#ffc331");
      core.addColorStop(.84, "#fb7419");
      core.addColorStop(1, "#d72c13");
      ctx.fillStyle = core;
    } else if (skin.effect === "ice") {
      const core = ctx.createRadialGradient(ball.x - ball.radius * .2, ball.y - ball.radius * .23, .2, ball.x, ball.y, ball.radius);
      core.addColorStop(0, "#ffffff");
      core.addColorStop(.47, "#baf7ff");
      core.addColorStop(.76, "#55ceff");
      core.addColorStop(1, "#1765bf");
      ctx.fillStyle = core;
    } else {
      ctx.fillStyle = kind === "storm" ? "#99f6e4" : kind === "bonus" ? "#a5f3fc" : skin.color;
    }
    ctx.shadowColor = accent;
    ctx.shadowBlur = reducedMotion?.matches ? 0 : 14;
    ctx.fill();
    ctx.restore();
    if (skin.effect === "fire") paintFireMantle(ctx, ball.x, ball.y, ball.radius, reducedMotion?.matches ? 0 : flameClock * 11, opacity * .76, true);
    if (skin.effect === "ice") {
      drawFrostCrystal(ball.x, ball.y, ball.radius * .62, 0, opacity * .92);
      if (!reducedMotion?.matches)
        fallingFrost(ctx, ball.x, ball.y, ball.radius, flameClock, opacity * .90, kind === "main" ? 7 : 3, 28);
    }
  }

  function drawFallingPowerups() {
    for (const drop of fallingPowerups) {
      ctx.save();
      const hazard = !!POWERUPS[drop.color].hazard;
      if (!reducedMotion?.matches) {
        const trail = ctx.createLinearGradient(0, drop.y - 31, 0, drop.y);
        trail.addColorStop(0, "transparent");
        trail.addColorStop(1, drop.color);
        ctx.globalAlpha = .45;
        ctx.fillStyle = trail;
        ctx.fillRect(drop.x - 4, drop.y - 31, 8, 31);
        ctx.globalAlpha = 1;
      }
      ctx.beginPath();
      ctx.arc(drop.x, drop.y, drop.radius, 0, Math.PI * 2);
      ctx.shadowColor = drop.color;
      ctx.shadowBlur = reducedMotion?.matches ? 0 : 15;
      ctx.fillStyle = drop.color;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = hazard ? "#7f1d1d" : "#f8fafc";
      ctx.lineWidth = hazard ? 2.5 : 1.5;
      ctx.stroke();
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 11px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(POWERUPS[drop.color].icon, drop.x, drop.y);
      ctx.restore();
    }
  }

  function drawSkinImpacts() {
    for (const bit of impactBits) {
      const opacity = Math.min(1, bit.life / bit.maxLife) * .9;
      if (bit.kind === "ice") {
        drawFrostCrystal(bit.x, bit.y, bit.radius, bit.angle, opacity);
        continue;
      }
      ctx.save();
      ctx.translate(bit.x, bit.y);
      ctx.rotate(bit.angle);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = bit.color;
      ctx.strokeStyle = bit.color;
      const r = bit.radius;
      ctx.beginPath();
      if (bit.kind === "ring") {
        ctx.lineWidth = 1;
        ctx.arc(0, 0, r * (1.3 - opacity * .48), 0, Math.PI * 2);
        ctx.stroke();
      } else if (bit.kind === "ray" || bit.kind === "streak") {
        ctx.lineWidth = bit.kind === "ray" ? 1.4 : 2;
        ctx.lineCap = "round";
        ctx.moveTo(-r, 0);
        ctx.lineTo(r, 0);
        ctx.stroke();
      } else if (bit.kind === "star") {
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4, radius = i % 2 ? r * .35 : r;
          if (i) ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
          else ctx.moveTo(radius, 0);
        }
        ctx.closePath();
        ctx.fill();
      } else if (bit.kind === "bolt") {
        ctx.lineWidth = 1.25;
        traceExhibitBolt(ctx, -r, 0, r, .2, bit.angle, r * .38);
      } else if (bit.kind === "confetti") {
        ctx.fillRect(-r * .65, -r * .35, r * 1.3, r * .7);
      } else if (bit.kind === "diamond") {
        ctx.moveTo(0, -r);
        ctx.lineTo(r * .72, 0);
        ctx.lineTo(0, r);
        ctx.lineTo(-r * .72, 0);
        ctx.closePath();
        ctx.fill();
      } else if (bit.kind === "flame" || bit.kind === "ember") {
        ctx.moveTo(0, -r * 1.25);
        ctx.quadraticCurveTo(r * 1.1, .2, 0, r * .72);
        ctx.quadraticCurveTo(-r, .1, 0, -r * 1.25);
        ctx.fill();
      } else {
        ctx.arc(0, 0, r * .53, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawCatchRings() {
    if (reducedMotion?.matches) return;
    for (const ring of catchRings) {
      const progress = ring.age / .42;
      const radius = 13 + 59 * progress;
      ctx.save();
      ctx.globalAlpha = (1 - progress) * .85;
      ctx.strokeStyle = ring.color;
      ctx.lineWidth = ring.hazard ? 3 : 2;
      if (ring.hazard) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.ellipse(ring.x, ring.y, radius, radius * .46, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawEffects() {
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.font = "700 13px system-ui, sans-serif";
    ctx.textAlign = "center";
    for (const pop of popups) {
      ctx.globalAlpha = Math.max(0, pop.life);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
    }
    ctx.restore();

    if (ballAttached && state === "playing") {
      ctx.save();
      ctx.font = "600 13px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(186, 230, 253, 0.85)";
      ctx.fillText("Click / Tap or press SPACE to launch", WIDTH / 2, HEIGHT - 66);
      ctx.restore();
    }
  }

  function draw() {
    drawBackground();
    drawEventMotifs();
    drawBricks();
    drawPaddle();
    drawBall(ball);
    if (extraBall) drawBall(extraBall, "bonus", Math.min(1, extraTime / BALL_FADE_SECONDS));
    for (const stormBall of stormBalls) {
      const fadeStart = paddle.y + paddle.height;
      const fadeEnd = HEIGHT + stormBall.radius;
      const opacity = stormBall.dy > 0
        ? Math.max(0, Math.min(1, (fadeEnd - stormBall.y) / (fadeEnd - fadeStart)))
        : 1;
      drawBall(stormBall, "storm", opacity);
    }
    drawSkinImpacts();
    drawFallingPowerups();
    drawCatchRings();
    drawEffects();
    if (state === "playing") {
      ctx.save();
      ctx.font = "600 14px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#cbd5e1";
      const active = [];
      if (stormBalls.length) active.push("Ball Storm: " + (1 + Number(!!extraBall) + stormBalls.length) + " balls");
      else if (extraBall) active.push("Multiball " + Math.ceil(extraTime) + "s");
      if (slowTime > 0) active.push("Slow motion " + Math.ceil(slowTime) + "s");
      if (turboTime > 0) active.push("Ball turbo " + Math.ceil(turboTime) + "s");
      ctx.fillText(active.length ? active.join("  |  ") :
        "Some bricks drop random effects. Catch rewards; dodge red-ringed hazards.", WIDTH / 2, 33);
      ctx.restore();
    }
  }

  // Main animation loop (normalized to 60fps)
  let lastTime = performance.now();
  function loop(now) {
    const dtMs = Math.min(now - lastTime, 34); // cap frame jump
    lastTime = now;
    const dtScale = dtMs / (1000 / 60);

    if (!gameScreen.hidden) {
      update(dtScale);
      draw();
    }
    requestAnimationFrame(loop);
  }

  // Controls
  function movePaddleToClientX(clientX) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    const scaledX = ((clientX - rect.left) / rect.width) * WIDTH;
    paddle.x = scaledX - paddle.width / 2;
    clampPaddle();
  }

  canvas.addEventListener("mousemove", (e) => {
    if (state === "playing") movePaddleToClientX(e.clientX);
  });

  canvas.addEventListener("click", () => {
    if (state === "playing" && ballAttached) {
      ensureAudio();
      launchBall();
    }
  });

  canvas.addEventListener(
    "touchstart",
    (e) => {
      if (state !== "playing") return;
      ensureAudio();
      movePaddleToClientX(e.touches[0].clientX);
      if (ballAttached) launchBall();
    },
    { passive: true }
  );

  canvas.addEventListener(
    "touchmove",
    (e) => {
      if (state !== "playing") return;
      movePaddleToClientX(e.touches[0].clientX);
      e.preventDefault();
    },
    { passive: false }
  );

  window.addEventListener("keydown", (e) => {
    if (launchActive) return;
    const activeTag = document.activeElement && document.activeElement.tagName;
    if ((activeTag === "INPUT" && document.activeElement.type !== "range") || activeTag === "TEXTAREA") return;
    if (e.key?.toLowerCase() === "m") {
      if (!e.repeat) toggleSound();
      return;
    }
    if (exhibitDialog.open || audioSettings.open || cloudAccount.open) return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      keys.left = true;
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      keys.right = true;
    } else if (e.code === "Space") {
      if (gameScreen.hidden && (activeTag === "BUTTON" || !["home","login"].includes(arcadePage))) return;
      e.preventDefault();
      if (state === "playing") {
        ensureAudio();
        launchBall();
      } else if (state === "login") {
        if (creatingPlayer) loginAsPlayer(playerNameInput.value, true);
      } else if (state === "menu") {
        playFromHome();
      } else if (state === "gameover") {
        startNewGame();
      } else if (state === "levelclear") {
        startNextLevel();
      } else if (state === "paused") {
        togglePause();
      }
    } else if (e.key === "p" || e.key === "P") {
      togglePause();
    } else if (e.key === "r" || e.key === "R") {
      if (!gameScreen.hidden) startNewGame();
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      keys.left = false;
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      keys.right = false;
    }
  });

  // UI Buttons
  overlayBtn.addEventListener("click", () => {
    if (state === "login") {
      if (creatingPlayer) loginAsPlayer(playerNameInput.value, true);
    } else if (state === "paused") {
      togglePause();
    } else if (state === "levelclear") {
      startNextLevel();
    } else if (state === "menu") {
      playFromHome();
    } else {
      startNewGame();
    }
  });

  guestEntry.addEventListener("click",()=>{if(state==="login"&&!cloudSession) showLoginOverlay(true);});
  guestBack.addEventListener("click",()=>{if(state==="login") showLoginOverlay();});
  profilePickerModeBtn.addEventListener("click", () => {
    if (state === "login" && guestMode) showLoginOverlay(true,!creatingPlayer);
  });

  homeBtn.addEventListener("click", backArcadePage);
  homeTasks.addEventListener("click", () => goToArcadePage("tasks"));
  for (const button of document.querySelectorAll("[data-arcade-back]")) {
    button.addEventListener("click", backArcadePage);
  }
  shopBtn.addEventListener("click", () => goToArcadePage("shop"));
  collectionBtn.addEventListener("click", () => goToArcadePage("collection"));
  passBtn.addEventListener("click", () => goToArcadePage("pass"));
  passToTasks.addEventListener("click", () => goToArcadePage("tasks"));
  arenaToTasks.addEventListener("click", () => goToArcadePage("tasks"));
  window.addEventListener("hashchange", () => {
    const route = window.location.hash.slice(1);
    if (Object.hasOwn(arcadePages, route)) goToArcadePage(route);
  });
  pauseBtn.addEventListener("click", togglePause);
  restartBtn.addEventListener("click", startNewGame);
  soundBtn.addEventListener("click", () => {
    toggleSound();
  });

  playerNameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && state === "login" && creatingPlayer) {
      e.preventDefault();
      loginAsPlayer(playerNameInput.value, true);
    }
  });

  playerNameInput.addEventListener("input", () => {
    setNameError("");
  });

  // Leaderboard buttons
  leaderboardBtn.addEventListener("click", () => {
    leaderboardSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Cosmetic preview state belongs to the showroom, never to a gameplay run.
  const exhibitDialog = document.getElementById("exhibitDialog");
  const exhibitCanvas = document.getElementById("exhibitCanvas");
  const exhibitCtx = exhibitCanvas.getContext("2d");
  const exhibitSlider = document.getElementById("exhibitAngle");
  const exhibitDegrees = document.getElementById("exhibitDegrees");
  const exhibitSpin = document.getElementById("exhibitSpin");
  const audioSettings = document.getElementById("audioSettings");
  const musicVolume = document.getElementById("musicVolume");
  const effectsVolume = document.getElementById("effectsVolume");
  const settingsLogout = document.getElementById("settingsLogout");
  const settingsCloudRecovery = document.getElementById("settingsCloudRecovery");
  const settingsAccountStatus = document.getElementById("settingsAccountStatus");
  const settingsAccountName = document.getElementById("settingsAccountName");
  const cardBuy = document.getElementById("cardBuy");
  const cardClaim = document.getElementById("cardClaim");
  const cardEventPanel = document.getElementById("cardEventPanel");
  const renameForm = document.getElementById("renameForm");
  const renameInput = document.getElementById("renameInput");
  const renameSubmit = document.getElementById("renameSubmit");
  const renameInventory = document.getElementById("renameInventory");
  let renameBusy = false;
  let settingsReturnFocus = null;
  cardBuy.addEventListener("click",()=>void acquireCard(false));
  cardClaim.addEventListener("click",()=>void acquireCard(true));
  renameForm.addEventListener("submit",useNameCard);
  function renderSettingsAccount() {
    const google = !!cloudSession || !!pendingGoogle;
    const local = !!playerName && state !== "login";
    settingsAccountName.textContent = cloudSession ? "Google profile: " + cloudSession.name :
      google ? "Google account connected" : local ? "Local profile: " + playerName : "Not signed in";
    renameInventory.hidden = !local;
    renameInventory.textContent = cardCount() ? "Name Change Card: 1 available" : "Name Change Card: none. Available in the Shop.";
    renameForm.hidden = !(local && cardCount() && state === "menu");
    renameInput.disabled = renameSubmit.disabled = renameBusy || cloudBusy;
    settingsLogout.hidden = !(google || local);
    settingsLogout.disabled = cloudBusy || renameBusy;
    settingsLogout.textContent = google ? "Sign out of Google" : "Sign out";
    settingsCloudRecovery.hidden = !cloudSession?.dirty && !cloudSession?.conflict;
    settingsCloudRecovery.disabled = cloudBusy;
  }

  function leaveForPlayerPicker() {
    // Never delete registered names, scores, skins, or settings; forget only the selected player.
    try { window.sessionStorage.removeItem(GUEST_RESUME); } catch (_) {}
    localStorage.removeItem(PLAYER_NAME_KEY);
    playerName = "";
    wallet = readWallet("");
    lastSavedKey = null;
    if (audioSettings.open) audioSettings.close();
    if (exhibitDialog.open) exhibitDialog.close();
    if (cloudAccount.open) cloudAccount.close();
    showLoginOverlay();
    renderTasks();
    renderLeaderboard();
  }

  async function signOutInSettings() {
    if (cloudBusy || renameBusy || settingsLogout.hidden) return;
    if ((["playing","paused","levelclear"].includes(state) || homeReturn) &&
        !window.confirm("Sign out and end the current run? Your saved high score and rewards will stay.")) return;
    if (state === "playing") togglePause();
    const isGoogle=!!cloudSession || !!pendingGoogle;
    try {
      if (isGoogle && !await signOutGoogle(true)) return;
      if (!isGoogle) leaveForPlayerPicker();
    } catch (_) {
      settingsAccountStatus.textContent = "Could not sign out. Please try again.";
    } finally { renderSettingsAccount(); }
  }

  settingsLogout.addEventListener("click",()=>{void signOutInSettings();});
  settingsCloudRecovery.addEventListener("click",()=>{if(cloudSession) void openCloudDialog();});
  function openAudioSettings(button) {
    if (audioSettings.open) return;
    settingsReturnFocus = button;
    settingsAccountStatus.textContent = "";
    renderSettingsAccount();
    audioSettings.showModal();
    soundBtn.focus();
  }

  function applyVolume(kind, input, label) {
    const value = audioLevels[kind] = boundedVolume(Number(input.value));
    label.textContent = value + "%";
    const bus = kind === "music" ? musicBus : effectBus;
    if (bus) bus.gain.setValueAtTime(value / 100, audioCtx.currentTime);
    if (kind === "effects") {
      for (const [channel, clip] of Object.entries(thunderPlayers)) clip.volume = thunderVolume(channel);
    }
    try { localStorage.setItem(AUDIO_VOLUME_KEY, JSON.stringify(audioLevels)); } catch (_) {}
  }

  for (const [kind, input, id] of [["music", musicVolume, "musicValue"], ["effects", effectsVolume, "effectsValue"]]) {
    const label = document.getElementById(id);
    input.value = String(audioLevels[kind]);
    label.textContent = input.value + "%";
    input.addEventListener("input", () => applyVolume(kind, input, label));
  }
  for (const id of ["openSettings", "exhibitSettings"]) {
    const button = document.getElementById(id);
    button.addEventListener("click", () => openAudioSettings(button));
  }
  document.getElementById("closeSettings").addEventListener("click", () => audioSettings.close());
  audioSettings.addEventListener("close", () => {
    settingsReturnFocus?.focus();
    settingsReturnFocus = null;
  });
  const exhibitClose = document.getElementById("exhibitClose");
  const exhibitAudioNote = document.getElementById("exhibitAudioNote");
  const exhibitTierBadge = document.getElementById("exhibitTier");
  const exhibitOrigin = document.getElementById("exhibitOrigin");
  const exhibitChapter = document.getElementById("exhibitChapter");
  const exhibitChapterText = document.getElementById("exhibitChapterText");
  const exhibitOriginBtn = document.getElementById("exhibitOriginBtn");
  const thunderAttribution = document.getElementById("thunderAttribution");
  const THUNDER_CLIP = "arcade-audio/thunder-clap.mp3";
  const thunderPlayers = {};
  let thunderLastGame = -Infinity;
  let exhibitClapPlayed = false;
  let nextExhibitSpark = 4.5;
  const ORIGIN_SECONDS = 5.25;
  const ORIGIN_TALES = {
    earth: ["The Young Earth", "The first light falls on a cooling world.", "First Oceans", "Blue seas gather beneath the clouds.", "The Blue Marble", "The oceans and continents come into view."],
    saturn: ["Ring Particles", "Dust and ice surround a golden planet.", "Orbits Settle", "Thousands of fragments settle into bands.", "Saturn", "The rings light up around the gas giant."],
    forge: ["The Solar Flare", "A filament escapes from the sun.", "Shape the Alloy", "Two rails catch the molten light.", "Solar Forge", "A living ribbon of fire seals the paddle."],
    glacier: ["The Frozen Lake", "A crack opens under the blue ice.", "The Crystal Edge", "Frozen shards line up into a rail.", "Glacier Blade", "The last shard locks the paddle together."],
    eclipse: ["The Long Night", "A feather drifts through the shadow.", "The Halo", "Moonlight returns as a thin silver ring.", "Eclipse Warden", "An owl opens its eyes inside the eclipse."],
    astral: ["The Comet Trail", "A pink spark takes a wrong turn.", "Starlight Wakes", "The spark gathers the light of a constellation.", "Astral Fox", "A fox steps out of the stars."],
    thunder: ["The Storm", "A dark stone waits beneath a charging storm.", "The Strike", "Lightning hits the stone and cracks its shell.", "Thunder Ball", "A blue current survives inside the orb."],
    fire: ["First Ember", "A lone ember rises from the furnace.", "Forge Heat", "The flames fold in around the core.", "Forged in Fire", "The heat takes shape."],
    ice: ["The First Frost", "Ice crystals gather in the cold.", "Crystal Bind", "The crystals meet and freeze into a core.", "Frozen Relic", "A new frost form remains."],
    solar: ["Before Sunrise", "A ring of light emerges from the dark.", "Solar Core", "Rays bend toward a glowing centre.", "Daybreak", "The arena lights up."],
    comet: ["Stardust", "Loose fragments drift into orbit.", "Orbit Lock", "The fragments align around the core.", "Meteor Reveal", "A new celestial relic is formed."],
    avatar: ["Signal Found", "A signal appears in the cabinet.", "Hologram Built", "Its outline resolves on the scanner.", "Avatar Ready", "The profile comes into view."],
    arcade: ["The Blueprint", "The arcade circuit wakes.", "Energy Draw", "The fragments align over the platform.", "Relic Revealed", "The final form locks in."],
  };
  let exhibitRarity = "Common", exhibitOriginTime = ORIGIN_SECONDS, exhibitStory = null, exhibitLastBeat = -1;
  const EXHIBIT_KIND = { ball: "BALL SKIN", paddle: "PADDLE SKIN", avatar: "PLAYER AVATAR" };
  const SHOWROOM_SCENES = {
    cricket: { bg: "#391527", light: "#fc897c", accent: "#ffe5c4" },
    football: { bg: "#10332f", light: "#b3efd7", accent: "#f1fafb" },
    luna: { bg: "#1c2443", light: "#c5d0ee", accent: "#f6f1ff" },
    earth: { title: "Blue Marble Orbit", bg: "#102d47", light: "#79eacf", accent: "#d4fbff", wave: "sine", pace: .225, notes: [60,67,72,79,64,69,76,81,65,72,77,84,67,71,79,86] },
    saturn: { title: "The Amber Rings", bg: "#36253e", light: "#ffc787", accent: "#fff0bf", wave: "triangle", pace: .236, notes: [57,64,69,76,60,67,72,79,65,69,77,84,62,69,74,81] },
    forge: { title: "Molten Rail", bg: "#431a14", light: "#ff914b", accent: "#fff0ac", wave: "triangle", pace: .15, notes: [43,55,62,67,48,60,64,67,46,58,65,70,45,57,64,69] },
    glacier: { title: "Blue Crevasse", bg: "#102755", light: "#8adfff", accent: "#edffff", wave: "sine", pace: .23, notes: [67,74,79,86,74,82,86,94,70,77,82,89,69,77,81,88] },
    eclipse: { title: "Behind the Moon", bg: "#22173c", light: "#b5a2fa", accent: "#eee6ff", wave: "sine", pace: .30, notes: [60,63,67,72,58,62,65,70,56,60,63,68,55,59,62,67] },
    astral: { title: "Pink Constellation", bg: "#301a47", light: "#f9a8d4", accent: "#ffe2a8", wave: "triangle", pace: .20, notes: [69,76,81,84,72,79,84,88,74,81,86,89,71,78,83,86] },
    fire: { title: "Ember Run", bg: "#3b1716", light: "#fb923c", accent: "#fff0a0", wave: "triangle", pace: .16, notes: [45,57,52,60,45,57,64,62,41,53,48,60,43,55,62,64] },
    ice: { title: "Crystal Drift", bg: "#102b45", light: "#67e8f9", accent: "#e0fbff", wave: "sine", pace: .27, notes: [72,79,84,81,76,79,86,84,74,81,88,86,77,81,84,79] },
    thunder: { title: "Voltage Rush", bg: "#0c2748", light: "#53ebff", accent: "#e5fdff", wave: "triangle", pace: .12,
      notes: [52,64,69,71,55,67,71,76,52,64,67,74,57,69,74,79] },
    solar: { title: "Solar Pulse", bg: "#352518", light: "#facc15", accent: "#fff7ad", wave: "triangle", pace: .30, notes: [60,64,67,72,69,67,64,62] },
    comet: { title: "After Midnight", bg: "#281941", light: "#e879f9", accent: "#ddd6fe", wave: "sine", pace: .33, notes: [57,64,69,76,72,69,64,67] },
    default: { title: "Arcade Lights", bg: "#142637", light: "#67e8f9", accent: "#d9fbff", wave: "triangle", pace: .34, notes: [60,67,72,74,65,69,72,77] },
  };
  const EXHIBIT_COPY = {
    "cricket-ball": ["Right on the seam.", "Red leather with two rows of cream stitching. Hits give a leather-on-wood knock and scatter warm streaks."],
    football: ["Take it top bins.", "White leather with dark pentagons. Hits make a short kick sound and a pale ripple."],
    "moon-ball": ["A little piece of moonlight.", "Silver-grey craters and a cool rim. Hits scatter lunar dust and make a soft thud."],
    "earth-ball": ["The blue marble, in play.", "Blue oceans, green continents and thin swirls of cloud. Hits leave green glints and a low orbit tone."],
    "saturn-ball": ["It comes with rings.", "Warm cloud bands and separate amber rings that wrap around the ball. Colored ripples and a resonant chime on hit."],
    "solar-forge": ["Forged in sunlight.", "A glowing paddle rail with dancing flame jets. Bounces throw golden rays and sound like a low fire burst."],
    "glacier-blade": ["Cool enough to crack glass.", "A jagged frost rail. Bounces send snowflakes down and ring with a sharp ice crack."],
    "eclipse-warden": ["The night has eyes.", "A moon-ringed owl badge for your player profile, with an eclipse reveal and a deep lunar chime in its showcase."],
    "astral-fox": ["Catch a comet by its tail.", "A fox badge for your player profile, with orbiting stars and a bright three-note shimmer in its showcase."],
    "classic-ball": ["Clean lines. Clean hits.", "A blue trail in motion and cyan sparks on contact."],
    "solar-ball": ["Bring a little sun to the arena.", "A warm glow with golden motes and rays on impact."],
    "comet-ball": ["A midnight sky behind every bounce.", "A purple starlight trail with star-shaped impact flashes."],
    fireball: ["Leave embers in your wake.", "Dancing flames wrap a molten core. Hits throw embers and trigger a short flame whoosh."],
    "ice-ball": ["Leave winter in your wake.", "A faceted orb that sheds snowflakes. Hits release extra flakes and a sharp crystal crack."],
    "thunder-ball": ["A whole storm, locked in one orb.", "A dark-blue core with branching lightning, a bright cyan rim and sparks all around. Electric arcs and a thunder crack on contact."],
    "classic-paddle": ["The original arcade bounce.", "A cool cyan bounce ring at the point where a ball lands."],
    "mint-paddle": ["Cool under pressure.", "A mint finish and emerald diamond sparks on every bounce."],
    "sunset-paddle": ["One last rally before dark.", "A sunset gradient and warm pink streaks when the ball bounces."],
    "fire-paddle": ["Keep the rally hot.", "Animated flames on the paddle and an ember burst when the ball bounces."],
  };
  const SPARK_NAMES = { spark: "neon sparks", ray: "golden rays", star: "starbursts", ember: "embers",
    ice: "falling snowflakes", ring: "glowing rings", diamond: "diamond glints", streak: "neon streaks",
    flame: "flame sparks", bolt: "electric arcs", confetti: "colour bursts" };
  let exhibitItem = null, exhibitScene = null, exhibitOpener = null, exhibitFrame = 0;
  let exhibitYaw = 35, exhibitAuto = false, exhibitLast = 0, exhibitElapsed = 0, exhibitDragX = null;
  const makeTrack = (title, wave, pace, bass, kick, notes) => ({ title, wave, pace, bass, kick, notes });
  const PAGE_TRACKS = {
    login: makeTrack("Player Gate","sine",.28,[45,48,41,43],0,[69,0,76,79,72,76,79,0,65,72,77,81,67,74,77,0]),
    game: makeTrack("Neon Rally","triangle",.179,[40,36,38,33],.12,[52,64,67,71,52,64,67,74,48,60,64,67,50,62,66,69,45,57,64,67,45,57,64,72,48,60,64,69,50,62,66,71]),
    shop: makeTrack("Neon Market Groove","triangle",.157,[45,43,41,40],.085,[57,64,0,67,69,67,64,0,55,62,65,67,53,60,64,52]),
    collection: makeTrack("Vault Glass","sine",.29,[45,41,48,43],0,[69,76,79,0,72,77,81,0,67,72,76,74,71,74,79,0]),
    pass: makeTrack("Reward Runway","triangle",.188,[48,45,41,43],.11,[60,67,72,76,69,72,76,81,65,69,72,77,67,71,74,79]),
    tasks: makeTrack("Focus Circuit","sine",.225,[40,43,45,47],.035,[64,0,67,71,67,74,71,0,69,72,76,0,71,74,78,76]),
  };
  const HOME_TRACKS = {
    winter: makeTrack("Aurora Bells","sine",.27,[45,41,48,43],0,[69,76,81,84,72,77,81,0,67,72,76,79,71,74,79,76]),
    spring: makeTrack("Petal Promenade","triangle",.234,[50,43,47,45],0,[66,69,74,78,67,71,74,79,66,71,74,78,64,69,73,76]),
    summer: makeTrack("Sunset Drive","triangle",.172,[45,41,48,43],.09,[69,67,64,60,65,69,72,69,67,72,76,72,67,71,74,71]),
    autumn: makeTrack("Amber Leaves","sine",.30,[45,43,41,40],0,[69,72,76,74,67,71,74,0,65,69,72,67,64,68,71,0]),
    christmas: makeTrack("Lantern Bells","sine",.242,[48,41,43,48],.022,[72,76,79,84,77,81,84,81,79,83,86,83,84,79,76,72]),
    newyear: makeTrack("Midnight Countdown","triangle",.142,[48,45,41,43],.14,[72,76,79,84,69,72,76,81,77,81,84,89,79,83,86,91]),
    halloween: makeTrack("Haunted Cabinet","triangle",.265,[45,44,41,40],.045,[69,0,70,76,68,74,0,71,65,72,77,73,64,70,71,0]),
    holi: makeTrack("Colour Parade","triangle",.153,[48,46,41,43],.12,[72,77,79,84,82,79,77,0,77,81,84,89,86,81,79,77]),
    diwali: makeTrack("Lamps at Dusk","sine",.207,[45,41,43,45],.070,[69,71,73,76,77,76,73,71,67,71,74,79,81,76,73,69]),
  };
  const HOME_DECOR = {
    winter: { hue: 8, glyphs: ["\u2744","\u2727","\u2745"] },
    spring: { hue: 277, glyphs: ["\u273F","\u2740","\u2727"] },
    summer: { hue: 161, glyphs: ["\u2600","\u2726","\u25C7"] },
    autumn: { hue: 200, glyphs: ["\u2767","\u25C7","\u2736"] },
    christmas: { hue: 292, glyphs: ["\u2735","\u2726","\u2737"] },
    newyear: { hue: 125, glyphs: ["\u2736","\u2727","\u2739"] },
    halloween: { hue: 62, glyphs: ["\u263E","\u2726","\u2734"] },
    holi: { hue: 80, glyphs: ["\u273A","\u2737","\u2739"] },
    diwali: { hue: 171, glyphs: ["\u2666","\u2726","\u2B25"] },
  };
  const pageBeats = new Map();
  let musicUnlocked = false, musicSession = null;
  let exhibitAudio = null, exhibitEffects = null;

  function pageSoundtrack() {
    const event = currentEventTheme?.id || "winter";
    if (arcadePage === "home") return { key: "page:home:" + event, scene: HOME_TRACKS[event] };
    return { key: "page:" + arcadePage, scene: PAGE_TRACKS[arcadePage] || PAGE_TRACKS.game };
  }

  function makeExhibitButton(item) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ghost-btn exhibit-preview-btn";
    button.textContent = "360° Preview";
    button.setAttribute("aria-label", "360 degree preview: " + item.name);
    button.addEventListener("click", () => openExhibit(item.id, button));
    return button;
  }

  function chooseExhibitScene(item) {
    if (SHOWROOM_SCENES[item.effect]) return SHOWROOM_SCENES[item.effect];
    if (item.pass && item.spark === "star") {
      const month = Number(item.pass.slice(5));
      const notes = SHOWROOM_SCENES.comet.notes.map((note, i) => note + ((month + i) % 5) - 2);
      return { ...SHOWROOM_SCENES.comet, light: item.color, accent: item.glow || item.color, title: item.name + " Suite", notes };
    }
    if (item.spark === "ice") return SHOWROOM_SCENES.ice;
    if (item.spark === "star") return SHOWROOM_SCENES.comet;
    if (["ember", "flame"].includes(item.spark)) return SHOWROOM_SCENES.fire;
    if (item.id === "sunset-paddle") return SHOWROOM_SCENES.solar;
    return { ...SHOWROOM_SCENES.default, light: item.color || SHOWROOM_SCENES.default.light };
  }

  function originForItem(item) {
    const mode = ORIGIN_TALES[item.effect] ? item.effect : item.kind === "avatar" ? "avatar"
      : item.spark === "ice" ? "ice" : ["ember","flame"].includes(item.spark) ? "fire"
      : item.spark === "star" ? "comet" : "arcade";
    const lines = ORIGIN_TALES[mode].slice();
    if (!item.effect) {
      lines[2] = item.name + " / assembly";
      lines[5] = item.name + " is ready to inspect.";
    }
    const seed = [...item.id].reduce((n,ch)=>((n * 33) ^ ch.charCodeAt(0)) >>> 0,5381);
    return { mode, lines, seed };
  }

  function showOriginBeat() {
    const running = exhibitOriginTime < ORIGIN_SECONDS;
    exhibitOrigin.hidden = !running;
    exhibitOriginBtn.textContent = running ? "Skip intro" : "Replay origin";
    if (!running || !exhibitStory) return;
    const beat = exhibitOriginTime < 1.6 ? 0 : exhibitOriginTime < 3.5 ? 1 : 2;
    if (beat === exhibitLastBeat) return;
    exhibitLastBeat = beat;
    exhibitChapter.textContent = "0" + (beat+1) + " / " + exhibitStory.lines[beat*2];
    exhibitChapterText.textContent = exhibitStory.lines[beat*2+1];
  }

  function skipExhibitOrigin() {
    if (exhibitOriginTime < ORIGIN_SECONDS) {
      exhibitOriginTime=ORIGIN_SECONDS;
      showOriginBeat();
    }
  }

  function replayExhibitOrigin() {
    if (exhibitRarity !== "Legendary" || !exhibitItem) return;
    if (exhibitAudio) stopArcadeMusic();
    exhibitOriginTime=0;exhibitElapsed=0;exhibitLastBeat=-1;exhibitYaw=26;exhibitClapPlayed=false;nextExhibitSpark=4.5;
    setExhibitAuto(!reducedMotion?.matches);showOriginBeat();
    syncArcadeMusic();
  }

  function traceExhibitBolt(target, x, y, x2, y2, phase, amplitude) {
    const dx = x2 - x, dy = y2 - y;
    const n = Math.hypot(dx, dy) || 1;
    target.beginPath();
    target.moveTo(x, y);
    for (let i = 1; i < 6; i++) {
      const f = i / 6, wobble = Math.sin(phase + i * 3.7) * amplitude;
      target.lineTo(x + dx * f - dy / n * wobble, y + dy * f + dx / n * wobble);
    }
    target.lineTo(x2, y2);
    target.stroke();
  }

  function setExhibitAngle(value) {
    exhibitYaw = (value % 360 + 360) % 360;
    exhibitSlider.value = String(Math.round(exhibitYaw));
    exhibitDegrees.textContent = Math.round(exhibitYaw) + "°";
  }

  function setExhibitAuto(value) {
    exhibitAuto = value;
    exhibitSpin.textContent = value ? "Pause rotation" : "Auto rotate";
    exhibitSpin.setAttribute("aria-pressed", String(value));
  }

  function stopRecordedThunder(channel) {
    const active = thunderPlayers[channel];
    if (!active) return;
    active.pause();
    delete thunderPlayers[channel];
  }

  function thunderVolume(channel) {
    return (channel === "game" ? .49 : .67) * audioLevels.effects / 100;
  }

  function playRecordedThunder(channel) {
    const game = channel === "game";
    if (!soundEnabled || (!game && !exhibitAudio)) return;
    if (game) {
      const now = performance.now();
      if (now - thunderLastGame < 550) return;
      thunderLastGame = now;
    }
    stopRecordedThunder(channel);
    let fellBack = false;
    const fallback = () => {
      if(fellBack)return;
      fellBack = true;
      if(game && soundEnabled) playCue("thunder");
      else if(!game && exhibitAudio && exhibitEffects) playPreviewKick(exhibitAudio,exhibitEffects,exhibitAudio.currentTime,.33);
    };
    const AudioType = window.Audio;
    if(!AudioType) { fallback(); return; }
    try {
      const sound = new AudioType(THUNDER_CLIP);
      sound.preload = "auto";
      sound.volume = thunderVolume(channel);
      thunderPlayers[channel] = sound;
      sound.addEventListener("timeupdate", () => {
        if (sound.currentTime >= 1.84 && thunderPlayers[channel] === sound) stopRecordedThunder(channel);
      });
      sound.addEventListener("error",fallback,{once:true});
      if(game) sound.currentTime=.20;
      const result=sound.play();if(result?.catch) result.catch(fallback);
    } catch(_) { fallback(); }
  }

  // Original synthesized collision/reveal sounds, separate from the musical scores.
  const SKIN_CUES = {
    cricket: { duration: .13, hz: 790, filter: "bandpass", gain: .52, cutoff: 400, tones: [294, 141], cooldown: 108 },
    football: { duration: .17, hz: 240, filter: "lowpass", gain: .49, cutoff: 610, tones: [75, 118], cooldown: 102 },
    luna: { duration: .19, hz: 465, filter: "lowpass", gain: .29, cutoff: 175, tones: [103, 188], cooldown: 132 },
    earth: { duration: .26, hz: 625, filter: "lowpass", gain: .23, cutoff: 320, tones: [262, 392], cooldown: 164 },
    saturn: { duration: .33, hz: 1800, filter: "bandpass", gain: .26, cutoff: 960, tones: [440, 660, 880], cooldown: 174 },
    fire: { duration: .34, hz: 650, filter: "lowpass", gain: .34, cutoff: 1180, tones: [111, 74], cooldown: 170 },
    ice: { duration: .38, hz: 3350, filter: "bandpass", gain: .29, cutoff: 5700, tones: [1479, 2039, 2813], cooldown: 140 },
    forge: { duration: .43, hz: 900, filter: "lowpass", gain: .32, cutoff: 2150, tones: [137, 204, 83], cooldown: 200 },
    glacier: { duration: .43, hz: 2850, filter: "bandpass", gain: .28, cutoff: 4900, tones: [988, 1760, 2637], cooldown: 200 },
    eclipse: { duration: .65, hz: 550, filter: "lowpass", gain: .13, cutoff: 350, tones: [131, 196, 311], cooldown: 0 },
    astral: { duration: .53, hz: 3400, filter: "bandpass", gain: .12, cutoff: 2700, tones: [659, 988, 1319], cooldown: 0 },
  };
  const skinCueCache = new WeakMap(), skinLastCue = new Map();

  function skinNoise(audio, key, spec) {
    let bank = skinCueCache.get(audio);
    if (!bank) { bank = new Map(); skinCueCache.set(audio, bank); }
    if (bank.has(key)) return bank.get(key);
    const length = Math.max(1, Math.round(audio.sampleRate * spec.duration));
    const buffer = audio.createBuffer(1, length, audio.sampleRate), data = buffer.getChannelData(0);
    const fire = key === "fire" || key === "forge";
    const ice = key === "ice" || key === "glacier";
    let smooth = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length, noise = Math.random() * 2 - 1;
      smooth = smooth * .91 + noise * .09;
      const decay = Math.pow(1-t, ice ? 4 : 2.7);
      const flutter = .56 + .44 * Math.sin(28*t + Math.sin(t*45));
      const crack = Math.exp(-Math.abs(t-.12)*57) + .72*Math.exp(-Math.abs(t-.25)*60) + .45*Math.exp(-Math.abs(t-.39)*64);
      data[i] = (fire ? (smooth * 2.1 + noise * .48) * flutter * Math.min(1,t*15) :
        ice ? noise * (.15 + crack) : (smooth*.5 + noise*.24) * Math.sin(t*Math.PI)) * decay;
    }
    bank.set(key,buffer);
    return buffer;
  }

  function playSkinCue(item, channel) {
    const key = item?.effect;
    if (!Object.hasOwn(SKIN_CUES, key) || !soundEnabled || document.hidden || audioLevels.effects <= 0) return;
    const spec = SKIN_CUES[key];
    const preview = channel === "preview";
    if (!preview) {
      const now = performance.now();
      if (now - (skinLastCue.get(key) ?? -Infinity) < spec.cooldown) return;
      skinLastCue.set(key, now);
    }
    const audio = preview ? exhibitAudio : ensureAudio();
    const target = preview ? exhibitEffects : effectBus;
    if (!audio || !target || !audio.createBufferSource) return;
    const start = audio.currentTime + .003;
    const source = audio.createBufferSource(), filter = audio.createBiquadFilter(), mix = audio.createGain();
    source.buffer = skinNoise(audio,key,spec);
    filter.type = spec.filter;
    filter.Q.value = spec.filter === "bandpass" ? .89 : .40;
    filter.frequency.setValueAtTime(spec.hz,start);
    filter.frequency.exponentialRampToValueAtTime(spec.cutoff, start + spec.duration * .56);
    mix.gain.value=spec.gain;
    source.connect(filter); filter.connect(mix); mix.connect(target);
    source.start(start);
    spec.tones.forEach((hz,i) => {
      const crisp = key === "ice" || key === "glacier";
      const offset = crisp ? .018 + i*.037 : i*.046;
      musicTone(audio,target,hz,crisp ? "triangle" : "sine",start+offset,
        spec.duration * (crisp ? .43 + i*.07 : .64), spec.gain * (i===0?.39:.22));
    });
  }

  function playPreviewCrackle(audio,master) {
    const sampleRate=audio.sampleRate;
    if(!Number.isFinite(sampleRate) || !audio.createBufferSource)return;
    const size=Math.round(sampleRate*.115);
    const buffer=audio.createBuffer(1,size,sampleRate);
    const samples=buffer.getChannelData(0);
    for(let i=0;i<size;i++){
      const t=i/size, burst=Math.sin(t*37)*.5+.5;
      samples[i]=(Math.random()*2-1)*Math.pow(1-t,2)*burst;
    }
    const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();
    source.buffer=buffer;filter.type="bandpass";filter.frequency.value=2300;filter.Q.value=.72;
    gain.gain.value=.22;source.connect(filter);filter.connect(gain);gain.connect(master);source.start();
  }

  function playPreviewKick(audio, master, start, volume=.22) {
    const kick=audio.createOscillator(),gain=audio.createGain();
    kick.type="sine";kick.frequency.setValueAtTime(118,start);
    kick.frequency.exponentialRampToValueAtTime(42,start+.105);
    gain.gain.setValueAtTime(.001,start);
    gain.gain.linearRampToValueAtTime(volume,start+.008);
    gain.gain.exponentialRampToValueAtTime(.001,start+.17);
    kick.connect(gain);gain.connect(master);kick.start(start);kick.stop(start+.18);
  }

  function openExhibit(id, opener) {
    const item = CATALOG.find(value => value.id === id);
    if (!item || exhibitDialog.open) return;
    exhibitItem = item;
    exhibitClapPlayed = false;
    nextExhibitSpark = 4.5;
    thunderAttribution.hidden = item.id !== "thunder-ball";
    exhibitScene = chooseExhibitScene(item);
    exhibitRarity = cosmeticTier(item);
    exhibitStory = originForItem(item);
    exhibitLastBeat = -1;
    exhibitOriginTime = exhibitRarity === "Legendary" && !reducedMotion?.matches ? 0 : ORIGIN_SECONDS;
    exhibitOriginBtn.hidden = exhibitSpin.hidden = exhibitRarity !== "Legendary";
    exhibitTierBadge.textContent = exhibitRarity;
    exhibitTierBadge.dataset.rarity = exhibitRarity;
    showOriginBeat();
    exhibitOpener = opener || document.activeElement;
    exhibitElapsed = 0;
    exhibitLast = 0;
    exhibitDragX = null;
    setExhibitAngle(35);
    setExhibitAuto(exhibitRarity === "Legendary" && !reducedMotion?.matches);
    const owned = !!playerName && readWallet(playerName).owned.includes(item.id);
    const copy = EXHIBIT_COPY[item.id] || (item.kind === "avatar"
      ? ["Make your score yours.", "Your equipped avatar appears next to your player name. It does not change the game."]
      : ["A signature look for your next run.", "Adds " + (SPARK_NAMES[item.spark] || "themed sparks") + " on " +
        (item.kind === "paddle" ? "paddle bounces." : "ball hits.")]);
    const passTier = item.pass && passEdition(item.pass)?.tiers.find(tier => passRewardId(passEdition(item.pass), tier.slot) === item.id);
    const unlock = owned ? "Already in your Collection. Equip it there whenever you like."
      : item.pass ? (passTier ? passTier.threshold + " tokens in the " : "Reward from the ") + item.passLabel + " Game Pass."
      : item.cost + " Arcade Coins in the Shop" + (item.event ? " during " + EVENT_THEMES[item.event].name : "") + ".";
    exhibitDialog.style.setProperty("--exhibit-glow", exhibitScene.light);
    exhibitDialog.style.setProperty("--exhibit-bg", exhibitScene.bg);
    document.getElementById("exhibitStatus").textContent = (owned ? "OWNED" : "LOCKED") + " / " + EXHIBIT_KIND[item.kind];
    document.getElementById("exhibitName").textContent = item.name;
    document.getElementById("exhibitTagline").textContent = copy[0];
    document.getElementById("exhibitEffect").textContent =
      exhibitRarity === "Common" ? "A different look with the standard gameplay effects."
      : exhibitRarity === "Rare" ? (item.kind === "avatar" ? "A new avatar shown next to your name." : "A custom finish with a subtle glow.")
      : copy[1];
    document.getElementById("exhibitUnlock").textContent = unlock;
    document.getElementById("exhibitTrack").textContent = exhibitRarity === "Legendary" ?
      exhibitScene.title + " (origin score)" : pageSoundtrack().scene.title + " (current page)";
    exhibitAudioNote.textContent = "";
    exhibitDialog.showModal();
    exhibitClose.focus();
    drawExhibit();
    exhibitFrame = requestAnimationFrame(stepExhibit);
    syncArcadeMusic(true);
  }

  function projectExhibit(x, y, z, angle) {
    const xx = x * Math.cos(angle) + z * Math.sin(angle);
    const zz = z * Math.cos(angle) - x * Math.sin(angle);
    const tilt = -.22;
    const yy = y * Math.cos(tilt) - zz * Math.sin(tilt);
    const depth = zz * Math.cos(tilt) + y * Math.sin(tilt);
    const zoom = 600 / (600 - depth);
    return { x: xx * zoom, y: yy * zoom, z: depth };
  }

  function exhibitPaddle(c, item, angle, time) {
    const vertices = [[-136,-18,-39],[136,-18,-39],[136,18,-39],[-136,18,-39],
      [-136,-18,39],[136,-18,39],[136,18,39],[-136,18,39]].map(v => projectExhibit(...v, angle));
    const faces = [[0,1,2,3],[4,5,6,7],[0,4,7,3],[1,5,6,2],[0,1,5,4],[3,2,6,7]];
    const colors = [item.edge,item.color,item.edge,item.color,item.middle,item.edge];
    faces.map((v,i) => ({ p:v.map(vx=>vertices[vx]), color:colors[i] || item.color, i }))
      .sort((a,b)=>a.p.reduce((s,v)=>s+v.z,0)-b.p.reduce((s,v)=>s+v.z,0))
      .forEach(face => {
        const grad = c.createLinearGradient(-120,-42,130,40);
        grad.addColorStop(0, face.color || "#a78bfa"); grad.addColorStop(1, "#1d244d");
        c.fillStyle = grad; c.strokeStyle = exhibitScene.light; c.lineWidth = 1.4;
        c.beginPath(); face.p.forEach((v,i)=>i?c.lineTo(v.x,v.y):c.moveTo(v.x,v.y));
        c.closePath();c.fill();c.stroke();
        if (face.i === 4) {
          c.strokeStyle = "#f7fbff"; c.lineWidth = 1.6;
          c.beginPath(); c.moveTo(face.p[0].x,face.p[0].y); c.lineTo(face.p[1].x,face.p[1].y); c.stroke();
          paintLegendPaddle(c, item, face.p[0], face.p[1], time, 10);
          if (item.effect === "fire") {
            const [a,b] = face.p;
            for (let i = 1; i < 6; i++) {
              const t = i / 6;
              paintFireMantle(c, a.x + (b.x-a.x)*t, a.y + (b.y-a.y)*t, 6 + (i%3)*2, i + angle, .72);
            }
          }
        }
      });
  }

  function exhibitElementalBall(c, item, angle, r, time = 0) {
    const fire = item.effect === "fire";
    const phase = angle * 2 + time * 11;
    c.save();
    if (fire) paintFireMantle(c, 0, 0, r, phase, 1);
    const core = c.createRadialGradient(-r * .28, -r * .30, r * .04, 0, 0, r);
    const palette = fire ? ["#fff8bb", "#ffab32", "#ba3617", "#35151a"] : ["#f4fdff", "#94ebff", "#277fbf", "#112c69"];
    palette.forEach((color, i) => core.addColorStop([0,.34,.73,1][i], color));
    c.fillStyle = core;
    c.strokeStyle = fire ? "#ff8a34" : "#b7f8ff";
    c.lineWidth = 2;
    c.shadowColor = item.glow;
    c.shadowBlur = reducedMotion?.matches ? 0 : 23;
    c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill(); c.stroke();
    c.shadowBlur = 0;

    c.save();
    c.beginPath(); c.arc(0, 0, r - 1, 0, Math.PI * 2); c.clip();
    const nodes = Array.from({length: 3}, (_, row) => Array.from({length: 12}, (_, i) => {
      const lon = i * Math.PI / 6 + row * .27;
      const lat = (row - 1) * .69 + Math.sin(i * 5.7 + row * 2) * .17;
      return projectExhibit(r * Math.cos(lat) * Math.cos(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.sin(lon), angle);
    }));
    for (let row = 0; row < 2; row++) for (let i = 0; i < 12; i++) {
      const next = (i + 1) % 12;
      for (const points of [[nodes[row][i], nodes[row][next], nodes[row + 1][i]],
                             [nodes[row][next], nodes[row + 1][next], nodes[row + 1][i]]]) {
        if (points.some(p => p.z < -5)) continue;
        c.beginPath();
        points.forEach((p, j) => j ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y));
        c.closePath();
        const bright = (i + row * 3) % 4 === 0;
        c.fillStyle = fire ? (bright ? "rgba(255,213,107,.23)" : "rgba(109,21,15,.19)") :
          (bright ? "rgba(220,255,255,.57)" : "rgba(28,99,197,.26)");
        c.strokeStyle = fire ? "rgba(255,220,132,.54)" : "rgba(204,252,255,.62)";
        c.lineWidth = fire ? 1.1 : 1.4;
        c.fill(); c.stroke();
      }
    }
    c.restore();
    if (fire) paintFireMantle(c, 0, 0, r, phase, .86, true);
    c.restore();
  }

  // Loosely drawn continents, projected as a texture instead of sliding across a flat icon.
  const EARTH_LAND = [
    [[-172,64],[-140,69],[-119,58],[-93,63],[-72,46],[-83,27],[-103,19],[-118,32],[-130,52]],
    [[-82,12],[-61,10],[-39,-9],[-53,-34],[-71,-55],[-76,-25],[-81,-5]],
    [[-52,58],[-25,67],[-28,80],[-55,83],[-67,71]],
    [[-12,35],[10,37],[31,30],[51,11],[42,-11],[29,-36],[13,-33],[1,-9],[-17,14]],
    [[-12,54],[13,62],[28,71],[62,67],[102,77],[151,65],[168,55],[138,41],[122,24],[101,10],
      [78,9],[68,26],[45,30],[28,43],[10,43],[-6,45]],
    [[112,-17],[129,-11],[149,-15],[155,-29],[143,-41],[116,-32]],
    [[96,7],[113,3],[131,-7],[145,-9],[140,-3],[116,6]],
    [[165,-36],[176,-39],[168,-48],[164,-44]],
  ];
  const MOON_CRATERS = [[0,0,.19],[29,23,.14],[-26,-20,.12],[-45,28,.10],[61,-21,.115],
    [99,15,.15],[130,-38,.15],[171,27,.16],[-162,-21,.14],[-127,21,.19],[-92,-28,.11],[-68,48,.12]];

  function collectionPoint(r, lon, lat, yaw) {
    return projectExhibit(r * Math.cos(lat) * Math.cos(lon), -r * Math.sin(lat),
      r * Math.cos(lat) * Math.sin(lon), yaw);
  }

  function paintFacingPoly(c, points, color) {
    const visible = [];
    for (let i = 0; i < points.length; i++) {
      const a = points[i], b = points[(i+1)%points.length];
      if (a.z >= 0) visible.push(a);
      if ((a.z >= 0) !== (b.z >= 0)) {
        const q = a.z / (a.z-b.z);
        visible.push({ x:a.x+(b.x-a.x)*q, y:a.y+(b.y-a.y)*q });
      }
    }
    if (visible.length < 3) return;
    c.beginPath();
    visible.forEach((v,i) => i ? c.lineTo(v.x,v.y) : c.moveTo(v.x,v.y));
    c.closePath();
    c.fillStyle = color;
    c.fill();
  }

  function planetRings(c, r, yaw, front) {
    const tilt = -.24 + Math.sin(yaw) * .16;
    for (const [size, stroke, weight] of [[1.25,"rgba(255,221,153,.74)",.115],
      [1.44,"rgba(191,133,83,.78)",.13],[1.66,"rgba(255,212,156,.77)",.07],[1.79,"rgba(244,233,205,.55)",.028]]) {
      c.strokeStyle = stroke;
      c.lineWidth = Math.max(.42,r*weight);
      c.beginPath();
      c.ellipse(0,0,r*size,r*(.20+size*.13),tilt,front?0:Math.PI,front?Math.PI:Math.PI*2);
      c.stroke();
    }
  }

  function paintCollectionBall(c, skin, x, y, r, turn, opacity, detailed) {
    const key = skin.effect, yaw = turn + 1.08;
    const palette = {
      cricket: ["#ffe2d4","#b92937","#4c0b23"],
      football: ["#ffffff","#e5edf2","#8494af"],
      luna: ["#f2f5fd","#a5b1ca","#45516c"],
      earth: ["#a2f8fd","#176fbd","#072968"],
      saturn: ["#fff0c2","#d9a575","#704241"],
    }[key];
    if (!palette) return;
    c.save();c.translate(x,y);c.globalAlpha *= opacity;
    if (key === "saturn") planetRings(c,r,turn,false);
    const fill = c.createRadialGradient(-r*.35,-r*.38,r*.06,0,0,r);
    palette.forEach((color,i)=>fill.addColorStop([0,.53,1][i],color));
    c.fillStyle=fill; c.beginPath(); c.arc(0,0,r,0,Math.PI*2); c.fill();
    c.save();
    c.beginPath(); c.arc(0,0,r,0,Math.PI*2); c.clip();
    const point = (lon,lat) => collectionPoint(r,lon,lat,yaw);
    if (key === "cricket") {
      const seam = lat => Math.PI*.57 + Math.sin(lat*2)*.22;
      const steps = detailed ? 32 : 17;
      for (const offset of [0,Math.PI]) for (const side of [-1,1]) {
        c.strokeStyle = "#ffefcd";c.lineWidth = Math.max(.62,r*.025);
        let drawing=false;c.beginPath();
        for (let i=0;i<=steps;i++) {
          const lat = i*Math.PI/steps-Math.PI/2, p = point(seam(lat)+offset+side*.078,lat);
          if (p.z<0) { drawing=false; continue; }
          if (drawing)c.lineTo(p.x,p.y);else c.moveTo(p.x,p.y);drawing=true;
        }
        c.stroke();
        if (detailed) for(let i=1;i<23;i++) {
          const lat=i*Math.PI/23-Math.PI/2;
          const a=point(seam(lat)+offset+side*.095,lat), b=point(seam(lat+.028)+offset+side*.18,lat+.028);
          if(a.z<0||b.z<0)continue;
          c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
        }
      }
    } else if (key === "football") {
      const panels=[];
      for(let row=-1;row<=1;row++) {
        const n=row===0?5:3;
        for(let i=0;i<n;i++) panels.push([i*Math.PI*2/n+row*.87,row*.88]);
      }
      for (const [lon,lat] of panels) {
        const vertices=Array.from({length:5},(_,i)=>{
          const a=i*Math.PI*2/5-Math.PI/2;
          return point(lon+.33*Math.cos(a)/Math.max(.60,Math.cos(lat)),lat+.32*Math.sin(a));
        });
        paintFacingPoly(c,vertices,"#142238");
        if(!detailed)continue;
        c.lineWidth=1.2;c.strokeStyle="#627185";
        for (let i=0;i<vertices.length;i++){
          const a=i*Math.PI*2/5-Math.PI/2, from=vertices[i];
          const to=point(lon+.59*Math.cos(a)/Math.max(.60,Math.cos(lat)),
            Math.max(-1.55,Math.min(1.55,lat+.54*Math.sin(a))));
          if(from.z<0||to.z<0)continue;
          c.beginPath();c.moveTo(from.x,from.y);c.lineTo(to.x,to.y);c.stroke();
        }
      }
    } else if (key === "luna") {
      for(const [lon,lat,size] of MOON_CRATERS) {
        const p=point(lon*Math.PI/180,lat*Math.PI/180);
        if(p.z<r*.07)continue;
        const crater=r*size*Math.max(.38,p.z/r);
        c.fillStyle="#65718f";c.strokeStyle="#d1d9ec";c.lineWidth=Math.max(.40,r*.015);
        c.beginPath();c.ellipse(p.x,p.y,crater,crater*.75,.22,0,Math.PI*2);c.fill();c.stroke();
      }
    } else if (key === "earth") {
      const colours=["#78c27f","#50ad78","#e4ece4","#b7c282","#9fc888","#adcf7e","#91c675"];
      for (const [i,land] of EARTH_LAND.entries()) {
        const shape=[];
        for(let j=0;j<land.length;j++) {
          const a=land[j], b=land[(j+1)%land.length];
          const n=detailed?4:2;
          for(let f=0;f<n;f++)shape.push(point((a[0]+(b[0]-a[0])*f/n)*Math.PI/180,(a[1]+(b[1]-a[1])*f/n)*Math.PI/180));
        }
        paintFacingPoly(c,shape,colours[i%colours.length]);
      }
      if (detailed) {
        c.strokeStyle="rgba(234,255,254,.53)";c.lineWidth=r*.025;
        for(let i=0;i<8;i++) {
          const lon=i*2.399, lat=(i%5-2)*.29;
          let on=false;c.beginPath();
          for(let j=0;j<15;j++){
            const p=point(lon+j*.044,lat+Math.sin(j*.4)*.05);
            if(p.z<0){on=false;continue;}
            if(on)c.lineTo(p.x,p.y);else c.moveTo(p.x,p.y);on=true;
          }
          c.stroke();
        }
      }
    } else {
      c.lineWidth=r*.105;
      for(let i=-4;i<=4;i++) {
        c.strokeStyle=i%2===0?"rgba(255,230,175,.48)":"rgba(135,75,61,.34)";
        c.beginPath();
        c.ellipse(0,r*i*.18,r*1.06,r*.065,.13+Math.sin(turn)*.04,0,Math.PI*2);
        c.stroke();
      }
    }
    const shade=c.createRadialGradient(-r*.38,-r*.34,r*.15,0,0,r);
    shade.addColorStop(0,"rgba(0,0,0,0)");shade.addColorStop(.68,"rgba(0,0,0,.03)");
    shade.addColorStop(1,"rgba(8,13,40,.34)");
    c.fillStyle=shade;c.fillRect(-r,-r,r*2,r*2);
    c.restore();
    if (key==="earth") {
      c.strokeStyle="#72ddfc";c.lineWidth=Math.max(.55,r*.025);
      c.beginPath();c.arc(0,0,r+.3,0,Math.PI*2);c.stroke();
    }
    if (key==="saturn")planetRings(c,r,turn,true);
    c.restore();
  }

  function exhibitBall(c, item, angle, time = 0) {
    const radius = 82;
    if (item.series) {
      paintCollectionBall(c,item,0,0,item.effect === "saturn" ? 70 : radius,angle,1,true);
      return;
    }
    if (item.effect === "fire" || item.effect === "ice") {
      exhibitElementalBall(c, item, angle, radius, time);
      return;
    }
    if(item.id==="thunder-ball"){
      paintThunderSphere(c,0,0,radius,angle,c.globalAlpha,true);
      return;
    }
    const orb = c.createRadialGradient(-24,-30,2,0,0,radius);
    orb.addColorStop(0,"#fcffff");orb.addColorStop(.33,item.color || exhibitScene.accent);
    orb.addColorStop(.80,item.glow || exhibitScene.light);orb.addColorStop(1,exhibitScene.bg);
    c.fillStyle = orb; c.strokeStyle = exhibitScene.light;
    c.shadowColor = exhibitScene.light; c.shadowBlur = 23;
    c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.fill();c.stroke();
    c.shadowBlur = 0;
    c.save();c.beginPath();c.arc(0,0,radius-1,0,Math.PI*2);c.clip();
    c.strokeStyle = "#effdff";c.globalAlpha = .42;c.lineWidth = 1;
    for (let line=0;line<11;line++) {
      let down=false;c.beginPath();
      for (let p=0;p<=36;p++) {
        const theta = p * Math.PI / 18;
        const lat = line < 7 ? theta : (line-8.5)*.36;
        const lon = line < 7 ? line * Math.PI / 7 : theta;
        const point = projectExhibit(radius*Math.cos(lat)*Math.cos(lon),radius*Math.sin(lat),radius*Math.cos(lat)*Math.sin(lon),angle);
        if (point.z < 0) { down=false; continue; }
        if (down) c.lineTo(point.x,point.y); else c.moveTo(point.x,point.y);
        down=true;
      }
      c.stroke();
    }
    c.restore();
  }

  function exhibitAvatar(c, item, angle, time) {
    const themed = item.effect === "eclipse" || item.effect === "astral";
    if (themed) {
      c.save();
      c.strokeStyle = exhibitScene.light; c.fillStyle = exhibitScene.accent;
      for (let i = 0; i < 3; i++) {
        c.globalAlpha = .64 - i * .11;
        c.lineWidth = 1 + (i === 0);
        c.beginPath(); c.ellipse(0,0,100 + 13*i,64+i*11,angle*.35+i*.68,0,Math.PI*2); c.stroke();
      }
      for (let i=0;i<9;i++) {
        const a=i*2.4+time*(i%2===0?.76:-.61);
        const x=Math.cos(a)*(104+i*4), y=Math.sin(a)*(77+i*2);
        c.globalAlpha=.60+(i%3)*.13;
        c.beginPath(); c.moveTo(x-4,y); c.lineTo(x,y-5); c.lineTo(x+4,y); c.lineTo(x,y+5); c.closePath(); c.fill();
      }
      c.restore();
    }
    const face = Math.max(.10,Math.abs(Math.cos(angle)));
    c.save();c.scale(face,1);
    c.lineWidth = 6;c.fillStyle = exhibitScene.bg;c.strokeStyle = exhibitScene.light;
    c.beginPath();c.arc(0,0,78,0,Math.PI*2);c.fill();c.stroke();
    c.lineWidth = 1;c.beginPath();c.arc(0,0,66,0,Math.PI*2);c.stroke();
    c.fillStyle = exhibitScene.accent;c.textAlign = "center";c.textBaseline = "middle";c.font = "76px system-ui";
    c.fillText(item.icon || "?",0,4);
    c.restore();
  }

  function drawExhibitParticles(c, item, time) {
    const type = IMPACT_STYLE[item.id]?.kind || item.spark || "star";
    c.save(); c.lineWidth=1.15; c.strokeStyle=exhibitScene.light;c.fillStyle=exhibitScene.accent;
    for(let i=0;i<25;i++){
      const orbit = i*2.399 + time*(.8+i%4*.12), depth = Math.sin(orbit);
      const x = Math.cos(orbit)*(110+(i%6)*12);
      const y = depth*43 + (i%7-3)*17 + Math.sin(time*1.8+i)*9;
      const r = 2.6+i%4*1.1;
      c.globalAlpha = .38 + (depth+1)*.19;
      if(type==="bolt") {
        if(i%4===0) traceExhibitBolt(c,x,y,x+Math.cos(orbit)*31,y+15,time*7+i,6);
      } else if(type==="ice"||type==="star") {
        c.beginPath();
        for(let axis=0;axis<(type==="ice"?3:2);axis++){
          const a=axis*Math.PI/(type==="ice"?3:2)+orbit*.18;
          const dx=Math.cos(a)*r,dy=Math.sin(a)*r;
          c.moveTo(x-dx,y-dy);c.lineTo(x+dx,y+dy);
        }
        c.stroke();
      } else if(type==="ember"||type==="flame") {
        c.fillStyle = i%2 ? exhibitScene.light : exhibitScene.accent;
        c.beginPath();c.ellipse(x,y,r*.52,r*1.6,orbit*.45,0,Math.PI*2);c.fill();
      } else {
        c.beginPath();c.arc(x,y,r*.5,0,Math.PI*2);c.fill();
      }
    }
    if(type==="bolt") {
      c.globalAlpha=.78;c.lineWidth=1.4;
      traceExhibitBolt(c,-108,-24,-42,7,time*9,12);
      traceExhibitBolt(c,56,12,117,-32,time*7,13);
    }
    c.restore();
  }

  function drawThunderStone(c,time) {
    const fracture=Math.max(0,Math.min(1,(time-3.47)/.72));
    c.save();
    c.globalAlpha=1-fracture;
    c.translate(0,6);
    const rock=[[-52,-39],[-22,-57],[23,-54],[51,-28],[62,12],[31,49],[-23,53],[-60,22]];
    const faces=[[0,1,2],[0,2,7],[2,3,4],[2,4,5],[2,5,6],[2,6,7],[5,6,7]];
    const colors=["#334964","#223858","#365779","#213958","#151f3b","#283b61","#101a30"];
    faces.forEach((face,i)=>{
      const a=i*.91,dx=Math.cos(a)*fracture*52,dy=Math.sin(a)*fracture*42;
      c.fillStyle=colors[i];c.strokeStyle=time>2.5?"#68daff":"#526888";c.lineWidth=1;
      c.beginPath();face.map(j=>rock[j]).forEach(([x,y],n)=>n?c.lineTo(x+dx,y+dy):c.moveTo(x+dx,y+dy));
      c.closePath();c.fill();c.stroke();
    });
    c.restore();
    if(time>1.53&&time<3.81){
      const progress=Math.max(0,Math.min(1,(time-1.53)/1.98));
      c.save();c.globalAlpha=.50+progress*.42;c.shadowColor="#48daff";c.shadowBlur=14;
      c.strokeStyle="#86edff";c.lineWidth=2.15+progress*2.0;
      traceExhibitBolt(c,79,-176,9,-108+68*progress,time*4,10+progress*4);
      c.shadowBlur=0;c.strokeStyle="#ecffff";c.lineWidth=1.15;
      traceExhibitBolt(c,79,-176,9,-108+68*progress,time*4,10+progress*4);
      c.restore();
    }
  }

  function drawExhibitOrigin(c, time) {
    const profile = exhibitStory;
    if (!profile) return;
    const amount = Math.max(0, Math.min(1, time / ORIGIN_SECONDS));
    const seed = (profile.seed % 1024) / 37;
    c.save();
    c.lineWidth=1.35;
    c.strokeStyle=exhibitScene.light;
    c.fillStyle=exhibitScene.accent;
    const converge = Math.max(0,Math.min(1,(time-1.15)/2.45));
    if (profile.mode === "thunder") {
      c.save();
      c.globalAlpha=.34+(1-converge)*.12;c.fillStyle="#2c6893";
      for(let i=0;i<6;i++){c.beginPath();c.ellipse(-204+i*78,-129+Math.sin(i+time)*9,72,17,0,0,Math.PI*2);c.fill();}
      c.restore();
      for(let i=0;i<7;i++) {
        const theta=i*Math.PI*2/7+seed+time*.24, reach=120+35*(i%3)-converge*24;
        c.globalAlpha=.36+converge*.44;
        const endX=(1-converge)*Math.cos(theta)*74, endY=(1-converge)*Math.sin(theta)*44;
        traceExhibitBolt(c,Math.cos(theta)*reach,Math.sin(theta)*reach*.64-23,endX,endY,time*3.8+i,13-converge*6);
      }
      c.globalAlpha=.65;c.beginPath();c.ellipse(0,9,16+converge*69,9+converge*56,0,0,Math.PI*2);c.stroke();
      c.globalAlpha=1;
      drawThunderStone(c,time);
    } else if (profile.mode === "earth" || profile.mode === "saturn") {
      const rings=profile.mode==="saturn";
      for(let i=0;i<24;i++) {
        const a=i*2.399+time*.62;
        const orbit=160+i*2.5-converge*(rings?49:120);
        c.globalAlpha=.30+(i%4)*.14;
        c.beginPath();c.arc(Math.cos(a)*orbit,Math.sin(a)*orbit*(rings?.32:.64),1.5+i%3,0,Math.PI*2);c.fill();
      }
      for(let i=0;i<4;i++) {
        c.globalAlpha=.21+i*.06;
        c.beginPath();c.ellipse(0,0,98+i*15,40+i*8,-.29,0,Math.PI*2);c.stroke();
      }
    } else if (profile.mode === "eclipse" || profile.mode === "astral") {
      const eclipse = profile.mode === "eclipse";
      c.globalAlpha = .72;
      const ring = 98 - converge * 29;
      c.lineWidth = 3;
      c.beginPath(); c.arc(0,0,ring,0,Math.PI*2); c.stroke();
      if (eclipse) {
        c.fillStyle = "#101027";
        c.beginPath(); c.arc((1-converge)*113-17,-11,ring*.97,0,Math.PI*2); c.fill();
      }
      for (let i = 0; i < 14; i++) {
        const a = i * 2.4 + time * .44;
        const start = 95 + i*7;
        const radius = start * (1-converge) + ring * converge;
        const x = Math.cos(a)*radius, y = Math.sin(a)*radius*.74;
        c.globalAlpha = .36 + i%4*.13;
        c.fillStyle = exhibitScene.accent;
        c.beginPath(); c.arc(x,y,i%3===0?3:1.8,0,Math.PI*2); c.fill();
      }
    } else if(profile.mode==="fire" || profile.mode==="forge") {
      for(let i=0;i<18;i++){
        const height=(i*19+time*69)%185;
        c.globalAlpha=.3+(i%4)*.12;
        c.fillStyle=i%2?"#fb923c":"#fed277";
        c.beginPath();c.ellipse((-1+i%3)*84*Math.max(.2,1-converge)+Math.sin(i+time*2)*30,126-height,3+i%5,9+i%7,-.3,0,Math.PI*2);c.fill();
      }
    } else if(profile.mode==="ice" || profile.mode==="glacier") {
      for(let i=0;i<23;i++) {
        const a=i*2.4+seed+time*.52,r=(31+i*6)*(1-converge*.78);
        c.globalAlpha=.40+(i%3)*.13;
        const x=Math.cos(a)*r,y=Math.sin(a)*r*.77;
        c.beginPath();
        for(let j=0;j<3;j++){
          const theta=j*Math.PI/3+a*.22,dx=Math.cos(theta)*6,dy=Math.sin(theta)*6;
          c.moveTo(x-dx,y-dy);c.lineTo(x+dx,y+dy);
        }
        c.stroke();
      }
    } else {
      for(let i=0;i<28;i++){
        const a=i*2.399+seed+time*(profile.mode==="comet"?1.45:.62),r=(48+i*5.2)*(1-converge*.69);
        c.globalAlpha=.35+(i%5)*.11;
        const x=Math.cos(a)*r,y=Math.sin(a)*r*.65;
        if(i%4===0){c.beginPath();c.moveTo(x,y);c.lineTo(x*.68,y*.68);c.stroke();}
        else c.fillRect(x-1.3,y-1.3,2.6,2.6);
      }
    }
    c.globalAlpha=.18+(1-amount)*.2;c.beginPath();c.ellipse(0,37,119-amount*31,60-amount*12,0,0,Math.PI*2);c.stroke();
    c.restore();
  }

  function drawElementalStage(c, w, h, effect) {
    const fire = effect === "fire";
    c.save();
    for (const side of [-1,1]) {
      for (let i = 0; i < 6; i++) {
        const x = w * .5 + side * w * (.34 + (i % 3) * .057);
        const y = h * (.96 - (i % 3) * .045);
        const rise = h * (.13 + (i * 7 % 6) * .046);
        const width = w * (.018 + i % 3 * .013);
        const shade = c.createLinearGradient(x, y, x, y - rise);
        shade.addColorStop(0, fire ? "#2b121b" : "#102b53");
        shade.addColorStop(1, fire ? (i % 2 ? "#742b25" : "#9c462b") : (i % 2 ? "#397eab" : "#67c6e4"));
        c.fillStyle = shade;
        c.strokeStyle = fire ? "rgba(255,122,39,.26)" : "rgba(150,239,255,.34)";
        c.beginPath(); c.moveTo(x - width, h); c.lineTo(x - width * .65, y - rise * .5);
        c.lineTo(x + side * width * .4, y - rise);
        c.lineTo(x + width, y - rise * .44); c.lineTo(x + width * 1.25, h);
        c.closePath(); c.fill(); c.stroke();
      }
    }
    c.restore();
  }

  function drawExhibit() {
    if (!exhibitItem || !exhibitCtx) return;
    const c=exhibitCtx, W=exhibitCanvas.width,H=exhibitCanvas.height;
    c.clearRect(0,0,W,H);
    const glow=c.createRadialGradient(W/2,H*.42,20,W/2,H*.46,W*.65);
    glow.addColorStop(0,exhibitScene.bg);
    if(exhibitItem.id==="thunder-ball")glow.addColorStop(.54,"#123054");
    glow.addColorStop(1,"#080912");
    c.fillStyle=glow;c.fillRect(0,0,W,H);
    if (exhibitItem.effect === "fire" || exhibitItem.effect === "ice") drawElementalStage(c, W, H, exhibitItem.effect);
    c.save();c.translate(W/2,H*.43);
    const time = reducedMotion?.matches ? 0 : exhibitElapsed;
    c.strokeStyle=exhibitScene.light;c.lineWidth=1;
    for(let i=0;i<5;i++){
      c.globalAlpha=.26-i*.032;c.beginPath();c.ellipse(0,121,92+i*29,20+i*6,0,0,Math.PI*2);c.stroke();
    }
    c.globalAlpha=1;
    const intro = exhibitOriginTime < ORIGIN_SECONDS;
    if (intro) drawExhibitOrigin(c,exhibitOriginTime);
    const thunderIntro = exhibitItem.id==="thunder-ball";
    const visibility = intro ? Math.max(0,Math.min(1,thunderIntro
      ? (exhibitOriginTime-3.48)/.72 : (exhibitOriginTime-1.5)/2.2)) : 1;
    if (visibility > 0) {
      c.save();
      c.globalAlpha = visibility;
      const scale=.72+.28*visibility;
      c.scale(scale,scale);
      const angle=exhibitYaw*Math.PI/180;
      if(exhibitItem.kind==="paddle") exhibitPaddle(c,exhibitItem,angle,time);
      else if(exhibitItem.kind==="avatar") exhibitAvatar(c,exhibitItem,angle,time);
      else exhibitBall(c,exhibitItem,angle,time);
      c.restore();
    }
    if(!intro && (exhibitRarity==="Legendary" || exhibitRarity==="Epic")) {
      if (exhibitItem.id === "ice-ball") {
        fallingFrost(c, 0, 0, 82, time, .94, reducedMotion?.matches ? 7 : 29, 170);
      } else drawExhibitParticles(c,exhibitItem,exhibitRarity==="Legendary"?time:0);
    }
    c.restore();
  }

  function stepExhibit(now) {
    if (!exhibitDialog.open) return;
    const dt = exhibitLast ? Math.min(.04,(now-exhibitLast)/1000) : 0;
    exhibitLast = now; exhibitElapsed += dt;
    if (exhibitOriginTime < ORIGIN_SECONDS) {
      exhibitOriginTime=Math.min(ORIGIN_SECONDS,exhibitOriginTime+dt);
      if (exhibitAudio && !exhibitClapPlayed && exhibitOriginTime >= 3.24) {
        exhibitClapPlayed = true;
        if (exhibitItem?.id === "thunder-ball") playRecordedThunder("preview");
        else playSkinCue(exhibitItem, "preview");
      }
      setExhibitAngle(exhibitYaw+dt*8);
      showOriginBeat();
    } else if (exhibitAuto) setExhibitAngle(exhibitYaw+dt*24);
    if (exhibitAudio && exhibitEffects && exhibitOriginTime >= 4.25 && exhibitElapsed >= nextExhibitSpark) {
      if (exhibitItem?.id === "thunder-ball") {
        playPreviewCrackle(exhibitAudio,exhibitEffects);
        nextExhibitSpark = exhibitElapsed + .55 + (Math.sin(exhibitElapsed*3)+1)*.19;
      } else if (["fireball","ice-ball","solar-forge","glacier-blade"].includes(exhibitItem?.id)) {
        playSkinCue(exhibitItem, "preview");
        nextExhibitSpark = Infinity;
      }
    }
    drawExhibit();
    exhibitFrame=requestAnimationFrame(stepExhibit);
  }

  function stopArcadeMusic() {
    const session = musicSession;
    musicSession = null;
    exhibitAudio = exhibitEffects = null;
    stopRecordedThunder("preview");
    if (!session) return;
    if (session.timer) window.clearTimeout(session.timer);
    if (session.key.startsWith("page:")) {
      // Restore the next beat that hasn't played, not a queued note past the transition.
      const pending = session.queued.find(beat => beat.time > session.audio.currentTime);
      pageBeats.set(session.key, pending ? pending.index : session.index);
    }
    session.master.disconnect();
    session.fx?.disconnect();
  }

  function musicTone(audio, target, hz, wave, start, duration, peak) {
    const osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = wave;
    osc.frequency.value = hz;
    gain.gain.setValueAtTime(.001, start);
    gain.gain.linearRampToValueAtTime(peak, start + .015);
    gain.gain.exponentialRampToValueAtTime(.001, start + duration);
    osc.connect(gain); gain.connect(target);
    osc.start(start); osc.stop(start + duration + .005);
  }

  function syncArcadeMusic(fromGesture = false) {
    if (fromGesture && !launchActive) musicUnlocked = true;
    const preview = exhibitDialog.open && exhibitRarity === "Legendary" && exhibitItem;
    const page = pageSoundtrack();
    const key = !launchActive && soundEnabled && musicUnlocked && !document.hidden ? (preview ? "preview:" + preview.id : page.key) : null;
    if (musicSession?.key === key) {
      if (fromGesture && musicSession.audio.state === "suspended") musicSession.audio.resume().catch(() => {});
      return;
    }
    stopArcadeMusic();
    if (!key) return;
    try {
      const audio = ensureAudio();
      if (!audio) return;
      const master = audio.createGain();
      master.gain.value = preview ? .65 : .54;
      master.connect(musicBus);
      const fx = preview ? audio.createGain() : null;
      if (fx) { fx.gain.value = .65; fx.connect(effectBus); }
      const scene = preview ? exhibitScene : page.scene;
      const session = { key, audio, master, fx, scene, index: preview ? 0 : (pageBeats.get(key) || 0), at: 0, timer: 0, queued: [] };
      musicSession = session;
      if (preview) { exhibitAudio = audio; exhibitEffects = fx; }
      const ready = () => {
        if (musicSession !== session || session.at) return;
        session.at = audio.currentTime + .028;
        schedule();
      };
      function schedule() {
        if (musicSession !== session) return;
        const now = audio.currentTime;
        if (session.at < now) session.at = now + .018;
        session.queued = session.queued.filter(beat => beat.time > now);
        while (session.at < now + .13) {
          const start = session.at, i = session.index % scene.notes.length;
          const origin = preview && exhibitOriginTime < ORIGIN_SECONDS;
          const lower = origin && i % 4 === 0 ? 12 : 0;
          const midi = scene.notes[i];
          if (midi) musicTone(audio, master, 440 * Math.pow(2, (midi - lower - 69) / 12),
            origin && i % 4 === 0 ? "sine" : scene.wave, start, scene.pace * .90, i % 4 === 0 ? .22 : .14);
          if (!preview && i % 4 === 0) {
            const root = scene.bass[(i / 4) % scene.bass.length];
            musicTone(audio, master, 440 * Math.pow(2, (root - 69) / 12), "sine", start, scene.pace * 2.5, .21);
            if (scene.kick) playPreviewKick(audio, master, start, scene.kick);
          } else if (i % 4 === 0 && ["thunder-ball", "fireball"].includes(preview?.id)) {
            playPreviewKick(audio, master, start, preview.id === "thunder-ball" ? .24 : .19);
          }
          session.queued.push({ index: session.index, time: start });
          session.index = (session.index + 1) % scene.notes.length;
          session.at += scene.pace;
        }
        session.timer = window.setTimeout(schedule, 42);
      }
      if (audio.state === "suspended" || audio.state === "interrupted") {
        audio.resume().then(ready).catch(() => { if (musicSession === session) stopArcadeMusic(); });
      } else ready();
    } catch (_) {
      stopArcadeMusic();
      if (preview) exhibitAudioNote.textContent = "Audio could not start. Toggle Sound to retry.";
    }
  }

  function finishExhibit() {
    cancelAnimationFrame(exhibitFrame);exhibitFrame=0;
    exhibitItem=null;exhibitDragX=null;
    syncArcadeMusic();
    if(exhibitOpener?.isConnected) exhibitOpener.focus();
    exhibitOpener=null;
  }

  exhibitClose.addEventListener("click",()=>exhibitDialog.close());
  exhibitDialog.addEventListener("close",finishExhibit);
  exhibitSpin.addEventListener("click",()=>{skipExhibitOrigin();setExhibitAuto(!exhibitAuto);});
  exhibitOriginBtn.addEventListener("click",()=>{if(exhibitOriginTime<ORIGIN_SECONDS)skipExhibitOrigin();else replayExhibitOrigin();});
  exhibitSlider.addEventListener("input",()=>{skipExhibitOrigin();setExhibitAuto(false);setExhibitAngle(Number(exhibitSlider.value));});
  exhibitCanvas.addEventListener("pointerdown",e=>{
    skipExhibitOrigin();exhibitDragX=e.clientX;setExhibitAuto(false);exhibitCanvas.setPointerCapture?.(e.pointerId);
  });
  exhibitCanvas.addEventListener("pointermove",e=>{
    if(exhibitDragX===null)return;
    setExhibitAngle(exhibitYaw+(e.clientX-exhibitDragX)*1.08);exhibitDragX=e.clientX;
  });
  for(const event of ["pointerup","pointercancel","lostpointercapture"]) exhibitCanvas.addEventListener(event,()=>{exhibitDragX=null;});
  exhibitCanvas.addEventListener("keydown",e=>{
    if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;
    e.preventDefault();e.stopPropagation();skipExhibitOrigin();setExhibitAuto(false);
    setExhibitAngle(exhibitYaw+(e.key==="ArrowLeft"?-10:10));
  });

  const cloudAccount = document.getElementById("cloudAccount");
  const cloudStatus = document.getElementById("cloudStatus");
  const googleLogin = document.getElementById("googleLogin");
  const cloudCreate = document.getElementById("cloudCreate");
  const cloudName = document.getElementById("cloudName");
  const cloudSync = document.getElementById("cloudSync");
  const cloudReload = document.getElementById("cloudReload");
  const cloudLogout = document.getElementById("cloudLogout");
  let googleConnection = null, pendingGoogle = null, cloudReturnFocus = null, cloudBusy = false;
  let cloudTimer = 0, cloudWrite = null;

  function profileKey(name) { return cloudSession ? "@google:" + cloudSession.uid : normalizeKey(name || ""); }
  function readProfileValue(key) {
    if (cloudSession) {
      const value = cloudSession.progress.values?.[key];
      return value === undefined ? null : JSON.parse(JSON.stringify(value));
    }
    return JSON.parse(localStorage.getItem(key) || "null");
  }
  function writeProfileValue(key,value) {
    if (cloudSession) {
      (cloudSession.progress.values ||= {})[key] = JSON.parse(JSON.stringify(value));
      markCloudDirty();
    } else try { localStorage.setItem(key,JSON.stringify(value)); } catch (_) {}
  }
  function cloudBest() {
    const best = cloudSession?.progress?.best;
    return Number.isSafeInteger(best) && best > 0 ? best : 0;
  }
  function renderActiveUid(node,show) {
    if (!show || !cloudSession) { renderUid(node,show ? playerName : ""); return; }
    node.textContent = "UID " + cloudSession.uid;
    node.hidden = false;
  }
  function setCloudStatus(message) {
    cloudStatus.textContent = message;
    if (audioSettings.open) renderSettingsAccount();
    cloudSync.hidden = !cloudSession || !!cloudSession.conflict;
    cloudReload.hidden = !cloudSession?.conflict;
    cloudLogout.hidden = !cloudSession && !pendingGoogle;
    googleLogin.hidden = !googleConnection || !!cloudSession || !!pendingGoogle;
    cloudCreate.hidden = !pendingGoogle || !!cloudSession;
    for (const button of [googleLogin,cloudSync,cloudReload,cloudLogout]) button.disabled = cloudBusy;
  }

  function watchGlobalBoard() {
    const session=cloudSession;
    if (!session || stopBoardWatch || !googleConnection?.watchLeaderboard) return;
    boardSource="connecting";
    stopBoardWatch=googleConnection.watchLeaderboard((rows,fromCache)=>{
      if (cloudSession!==session) return;
      // A fresh cache can be empty while the listener is establishing its network connection.
      if (!fromCache || rows.length) {
        const own=rows.find(row=>row.uid===session.uid);
        if (own) session.boardRank=Math.max(session.boardRank,own.score*1000000+own.level);
        globalBoard=validBoardRows(rows); saveBoardCache();
      }
      boardSource=fromCache?"offline":"live";
      renderLeaderboard();
    },()=>{
      if (cloudSession!==session) return;
      stopBoardWatch=null;
      boardSource="offline";
      renderLeaderboard();
    });
    renderLeaderboard();
  }

  function recordConfirmedBest(session,progress) {
    if (cloudSession!==session || !progress || !Number.isSafeInteger(progress.best) || progress.best<=0) return;
    const level=Number.isSafeInteger(progress.bestLevel) && progress.bestLevel>0 ? progress.bestLevel : 1;
    const previous=session.confirmedBest;
    if (!previous || progress.best>previous.score || (progress.best===previous.score && level>previous.level)) {
      session.confirmedBest={score:progress.best,level};
    }
  }

  async function publishConfirmedBest() {
    const session=cloudSession;
    if (!session || !googleConnection?.publishBest || !session.confirmedBest) return true;
    if (session.boardWrite) return session.boardWrite;
    const {score,level}=session.confirmedBest;
    const rank=score*1000000+level;
    if (rank<=session.boardRank) return true;
    let ok=false;
    session.boardWrite=(async()=>{
      try {
        const row=await googleConnection.publishBest(session.uid,session.name,score,level);
        if (!row) return false;
        if (cloudSession===session) {
          session.boardRank=Math.max(session.boardRank,row.score*1000000+row.level);
          globalBoard=validBoardRows([row,...globalBoard.filter(entry=>entry.uid!==row.uid)]);
          saveBoardCache();renderLeaderboard();
        }
        ok=true;
        return true;
      } catch (_) { return false; }
    })();
    try { return await session.boardWrite; }
    finally {
      session.boardWrite=null;
      const next=session.confirmedBest;
      if (ok && cloudSession===session && next && next.score*1000000+next.level>rank) void publishConfirmedBest();
    }
  }

  function markCloudDirty() {
    if (!cloudSession) return;
    cloudSession.dirty = true;
    cloudSession.edit++;
    if (cloudSession.conflict || cloudWrite || cloudTimer) return;
    setCloudStatus("Cloud save pending.");
    cloudTimer = window.setTimeout(()=>{ cloudTimer=0; void flushCloud(); },1100);
  }

  async function flushCloud() {
    if (cloudTimer) { window.clearTimeout(cloudTimer); cloudTimer=0; }
    if (cloudWrite) { await cloudWrite; return !cloudSession?.dirty; }
    const session = cloudSession;
    if (!session || !session.dirty) return true;
    if (session.conflict || !googleConnection) return false;
    const edit = session.edit;
    setCloudStatus("Saving progress...");
    const job=(async()=>{
      try {
        const snapshot=JSON.stringify(session.progress);
        session.rev=await googleConnection.save(session.uid,session.rev,snapshot);
        recordConfirmedBest(session,JSON.parse(snapshot));
        void publishConfirmedBest();
        if (session.edit===edit) session.dirty=false;
        setCloudStatus(session.dirty ? "Cloud save pending." : "Cloud save is up to date.");
        return true;
      } catch(error) {
        session.conflict=error?.code==="brick/conflict";
        setCloudStatus(session.conflict ? "A newer cloud save exists. This device has not overwritten it." : "Could not sync. Try Sync now before closing the game.");
        return false;
      }
    })();
    cloudWrite=job;
    const success=await job;
    if (cloudWrite===job) cloudWrite=null;
    if (success&&session===cloudSession&&session.dirty&&!cloudTimer) {
      cloudTimer=window.setTimeout(()=>{cloudTimer=0;void flushCloud();},1100);
    }
    return success && !session.dirty;
  }

  function startCloudProfile(profile) {
    const progress=JSON.parse(profile.progress);
    if (!progress || typeof progress!=="object" || Array.isArray(progress) ||
        (progress.values && (typeof progress.values!=="object" || Array.isArray(progress.values)))) {
      throw Error("This cloud profile has an invalid save format.");
    }
    stopBoardWatch?.();
    stopBoardWatch=null;
    cloudSession = { uid:profile.uid,name:profile.name,rev:profile.rev,progress,dirty:false,edit:0,conflict:false,
      boardRank:0,boardWrite:null,confirmedBest:null,renameCards:profile.renameCards || 0 };
    try {
      window.sessionStorage.removeItem(GUEST_RESUME);
      window.sessionStorage.setItem(CLOUD_RESUME,"1");
    } catch (_) {}
    pendingGoogle=null;
    lastSavedKey=null;
    homeReturn=null;
    playerName=profile.name;
    wallet=readWallet(playerName);
    showWelcomeOverlay();
    renderTasks();
    renderLeaderboard();
    setCloudStatus("Cloud save is up to date.");
    watchGlobalBoard();
    recordConfirmedBest(cloudSession,progress);
    void publishConfirmedBest();
  }

  function restoreLocalProfile() {
    stopBoardWatch?.();
    stopBoardWatch=null;
    boardSource="connecting";
    try { window.sessionStorage.removeItem(CLOUD_RESUME); } catch (_) {}
    cloudSession=null;
    pendingGoogle=null;
    lastSavedKey=null;
    playerName=loadCurrentPlayer();
    homeReturn=null;
    if(playerName) showWelcomeOverlay(); else showLoginOverlay();
    renderTasks();
    renderLeaderboard();
    setCloudStatus("Signed out. Your local profiles are unchanged.");
  }

  let connectingGoogle=null;
  async function connectionForGame() {
    if (googleConnection) return googleConnection;
    if (!connectingGoogle) connectingGoogle=(async()=>{
      const {connectGoogle}=await import("./cloud-account.mjs?v=3");
      return connectGoogle(window.BRICK_FIREBASE_CONFIG);
    })();
    try { googleConnection=await connectingGoogle; return googleConnection; }
    finally { connectingGoogle=null; }
  }

  async function resumeCloudAfterRefresh() {
    try {
      if (window.sessionStorage.getItem(CLOUD_RESUME)!=="1" ||
          !window.BRICK_FIREBASE_CONFIG?.projectId || !["http:","https:"].includes(window.location.protocol)) return;
      const before=playerName;
      const service=await connectionForGame();
      const user=service.current();
      if (!user) return;
      const profile=await service.read(user.uid);
      if (profile && !cloudBusy && !cloudSession && !guestMode && playerName===before && ["home","login"].includes(arcadePage) &&
          (state==="menu"||state==="login")) startCloudProfile(profile);
    } catch (_) {}
  }

  async function openCloudDialog() {
    if (!cloudAccount.open) {
      if (state === "playing") togglePause();
      cloudReturnFocus=document.activeElement;
      document.getElementById("cloudTitle").textContent=cloudSession ? "Cloud save" : "Sign in with Gmail";
      cloudAccount.showModal();
    }
    if (cloudSession) {
      setCloudStatus(cloudSession.conflict?"A newer cloud save exists.":cloudSession.dirty?"Cloud save pending.":"Cloud save is up to date.");
      return;
    }
    if (!window.BRICK_FIREBASE_CONFIG?.projectId) {
      setCloudStatus("Google login is not set up yet. Local play is available.");
      return;
    }
    if (!["http:","https:"].includes(window.location.protocol)) {
      setCloudStatus("Open the game over localhost or HTTPS to use Google login. Local play still works here.");
      return;
    }
    if (cloudBusy) return;
    cloudBusy=true;
    setCloudStatus("Connecting to Google sign-in...");
    try {
      await connectionForGame();
      googleLogin.textContent=googleConnection.current() ? "Resume Google profile" : "Continue with Google";
      cloudBusy=false;
      setCloudStatus(pendingGoogle?"Choose your permanent player name.":"Local profiles and Google saves stay separate.");
    } catch(_) {
      cloudBusy=false;
      setCloudStatus("Could not connect to Google login. Check the Firebase setup and connection.");
    }
  }

  gmailEntry.addEventListener("click",()=>{if(state==="login"&&!guestMode&&!cloudSession) void openCloudDialog();});
  document.getElementById("closeCloud").addEventListener("click",()=>cloudAccount.close());
  cloudAccount.addEventListener("close",()=>{
    if (audioSettings.open && cloudReturnFocus?.hidden) settingsLogout.focus();
    else if (cloudReturnFocus?.hidden && state==="menu") overlayBtn.focus();
    else cloudReturnFocus?.focus();
    cloudReturnFocus=null;
  });
  googleLogin.addEventListener("click",async()=>{
    if (!googleConnection || cloudBusy || cloudSession) return;
    cloudBusy=true;setCloudStatus("Waiting for Google...");
    try {
      const user=googleConnection.current() || await googleConnection.signIn();
      const profile=await googleConnection.read(user.uid);
      cloudBusy=false;
      if (profile) { startCloudProfile(profile); if (cloudAccount.open) cloudAccount.close(); }
      else {pendingGoogle=user;setCloudStatus("Choose your permanent player name.");cloudName.focus();}
    } catch(error) {
      cloudBusy=false;
      const message = error?.code==="auth/popup-blocked" ? "Allow this site's sign-in popup and try again." :
        error?.code==="auth/unauthorized-domain" ? "This address is not an authorized Firebase domain." :
        "Sign-in or loading the profile did not finish. Try again.";
      setCloudStatus(message);
    }
  });
  cloudCreate.addEventListener("submit",async event=>{
    event.preventDefault();
    const name=sanitizeName(cloudName.value);
    if (!pendingGoogle || !name || cloudBusy) return;
    cloudBusy=true;setCloudStatus("Creating your player...");
    try {
      const profile=await googleConnection.create(pendingGoogle.uid,name);
      cloudBusy=false;
      startCloudProfile(profile);
      if (cloudAccount.open) cloudAccount.close();
    } catch(_) {
      cloudBusy=false;
      setCloudStatus("Could not create your profile. Check the connection and Firestore rules.");
    }
  });
  cloudSync.addEventListener("click",async()=>{
    watchGlobalBoard();
    if (await flushCloud() && !await publishConfirmedBest()) setCloudStatus("Save is up to date. Global score could not sync; try again.");
  });
  cloudReload.addEventListener("click",async()=>{
    if (!cloudSession?.conflict || cloudBusy || !window.confirm("Load the newer cloud save and discard unsynced changes on this device?")) return;
    cloudBusy=true;
    try {
      const profile=await googleConnection.read(cloudSession.uid);
      if (!profile) throw Error("Profile not found.");
      cloudBusy=false;
      startCloudProfile(profile);
    } catch(_) { cloudBusy=false;setCloudStatus("Could not load the cloud save. No local changes were discarded."); }
  });
  async function signOutGoogle(fromSettings = false) {
    if (!googleConnection || cloudBusy) return false;
    const showStatus=message=>{
      if (fromSettings) settingsAccountStatus.textContent=message;
      setCloudStatus(message);
    };
    cloudBusy=true;
    renderSettingsAccount();
    showStatus("Saving progress before sign-out...");
    try {
      if (!await flushCloud()) {
        cloudBusy=false;
        showStatus("Progress was not synced. Try again before signing out.");
        return false;
      }
      await googleConnection.signOut();
      cloudBusy=false;
      if (fromSettings) {
        stopBoardWatch?.();
        stopBoardWatch=null;
        boardSource="connecting";
        try { window.sessionStorage.removeItem(CLOUD_RESUME); } catch (_) {}
        cloudSession=null;
        pendingGoogle=null;
        leaveForPlayerPicker();
      } else restoreLocalProfile();
      googleLogin.textContent="Continue with Google";
      setCloudStatus("Signed out. Your profiles are unchanged.");
      return true;
    } catch(_) {
      cloudBusy=false;
      showStatus("Could not sign out. Try again.");
      return false;
    } finally { renderSettingsAccount(); }
  }
  cloudLogout.addEventListener("click",()=>{void signOutGoogle();});
  window.addEventListener("beforeunload",event=>{
    if (!cloudSession?.dirty) return;
    event.preventDefault();
    event.returnValue="";
  });

  function startLaunch() {
    const intro = document.getElementById("launchScreen");
    const video = document.getElementById("launchVideo");
    const progress = document.getElementById("launchProgress");
    const status = document.getElementById("launchStatus");
    const duration = 4;
    let frame = 0, deadline = 0, started = false, fallbackActive = false;
    function finishLaunch() {
      if (!launchActive) return;
      launchActive = false;
      cancelAnimationFrame(frame);
      window.clearTimeout(deadline);
      video.pause?.();
      intro.hidden = true;
      document.body.classList.remove("launch-active");
      if (arcadePage === "login") focusLoginChoice();
      else if (arcadePage === "home") overlayBtn.focus({ preventScroll:true });
      else document.getElementById(arcadePage + "PageTitle")?.focus({ preventScroll:true });
      syncArcadeMusic();
      void resumeCloudAfterRefresh();
    }
    function staticLaunch() {
      if (!launchActive || started || fallbackActive) return;
      fallbackActive = true;
      intro.classList.add("is-static");
      window.clearTimeout(deadline);
      const start = performance.now();
      const advance = now => {
        if (!launchActive) return;
        const elapsed = now - start;
        progress.value = Math.min(1,elapsed / (duration*1000));
        if (elapsed >= duration*1000) finishLaunch();
        else frame = requestAnimationFrame(advance);
      };
      frame = requestAnimationFrame(advance);
      deadline = window.setTimeout(finishLaunch,duration*1000+130);
    }
    if (reducedMotion?.matches) { staticLaunch(); return; }
    video.muted = true;
    video.defaultMuted = true;
    video.addEventListener("playing", () => {
      if (started || !launchActive) return;
      started = true;
      status.textContent = "Starting game";
    });
    video.addEventListener("timeupdate", () => {
      const length = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : duration;
      progress.value = Math.min(1,video.currentTime / length);
    });
    video.addEventListener("ended", finishLaunch, { once:true });
    video.addEventListener("error", () => started ? finishLaunch() : staticLaunch(), { once:true });
    // Failsafe only: healthy launches always wait for the end of the video.
    deadline = window.setTimeout(finishLaunch,8000);
    const playback = video.play?.();
    playback?.catch(staticLaunch);
  }

  // Migrate existing names without changing player saves, wallets or scores.
  registeredPlayers.forEach(playerUid);
  // Initialize first view, then update for tabs left open at a UTC boundary.
  syncEventTheme();
  setInterval(syncEventTheme, 30000);
  syncSoundButtons();
  document.addEventListener("click", () => { if (!musicUnlocked) syncArcadeMusic(true); });
  document.addEventListener("keydown", event => {
    if (!musicUnlocked && !event.repeat && (event.key === "Enter" || event.code === "Space"))
      syncArcadeMusic(true);
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      syncEventTheme();
      if (cloudSession) { watchGlobalBoard(); void publishConfirmedBest(); }
    }
    else {
      stopRecordedThunder("game");
      if (cloudSession?.dirty) void flushCloud();
    }
    syncArcadeMusic();
  });
  renderLeaderboard();
  renderTasks();
  if (playerName) {
    showWelcomeOverlay();
  } else {
    showLoginOverlay();
  }
  if (playerName && ["shop", "collection", "pass", "tasks"].includes(initialPage)) goToArcadePage(initialPage);
  startLaunch();
  requestAnimationFrame(loop);
})();
