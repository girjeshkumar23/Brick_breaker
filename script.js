(() => {
  "use strict";

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const scoreEl = document.getElementById("score");
  const highScoreEl = document.getElementById("highScore");
  const levelEl = document.getElementById("level");
  const livesEl = document.getElementById("lives");

  const soundBtn = document.getElementById("soundBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  const restartBtn = document.getElementById("restartBtn");

  const overlay = document.getElementById("overlay");
  const overlayBadge = document.getElementById("overlayBadge");
  const overlayTitle = document.getElementById("overlayTitle");
  const overlayText = document.getElementById("overlayText");
  const overlayBtn = document.getElementById("overlayBtn");

  // Logical game size (CSS scales the canvas smoothly)
  const WIDTH = 800;
  const HEIGHT = 540;
  const HIGH_SCORE_KEY = "brick_breaker_high_score_v1";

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

  // 3 simple handcrafted levels (numbers = brick HP, 0 = empty)
  const LEVELS = [
    {
      name: "Warm Up",
      ballSpeed: 5.1,
      paddleWidth: 118,
      grid: [
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 0, 1, 1, 1, 1, 0, 1, 1],
      ],
    },
    {
      name: "Diamond Run",
      ballSpeed: 5.7,
      paddleWidth: 108,
      grid: [
        [0, 0, 0, 0, 2, 2, 0, 0, 0, 0],
        [0, 0, 0, 2, 1, 1, 2, 0, 0, 0],
        [0, 0, 2, 1, 1, 1, 1, 2, 0, 0],
        [0, 1, 1, 1, 2, 2, 1, 1, 1, 0],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      ],
    },
    {
      name: "Fortress",
      ballSpeed: 6.2,
      paddleWidth: 100,
      grid: [
        [2, 2, 2, 2, 3, 3, 2, 2, 2, 2],
        [2, 1, 1, 2, 2, 2, 2, 1, 1, 2],
        [2, 1, 2, 1, 1, 1, 1, 2, 1, 2],
        [1, 1, 1, 1, 2, 2, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1, 1, 0, 1],
      ],
    },
  ];

  // Game state
  let state = "menu"; // "menu" | "playing" | "paused" | "levelclear" | "gameover" | "victory"
  let score = 0;
  let highScore = Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
  let lives = 3;
  let levelIndex = 0;
  let combo = 0;
  let soundEnabled = true;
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

  const ball = {
    x: WIDTH / 2,
    y: paddle.y - 10,
    radius: 8,
    dx: 0,
    dy: 0,
    speed: 5.1,
    trail: [],
  };

  let bricks = [];
  let particles = [];
  let popups = [];

  // Lightweight Web Audio sound effects (no external files)
  let audioCtx = null;

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.08, type = "sine", volume = 0.09, slideTo = null) {
    const ctxAudio = ensureAudio();
    if (!ctxAudio) return;

    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  function playWinFanfare() {
    [523, 659, 784, 1046].forEach((note, i) => {
      setTimeout(() => playTone(note, 0.14, "triangle", 0.08), i * 85);
    });
  }

  // Build brick grid for current level
  function buildLevel(index) {
    const level = LEVELS[index];
    paddle.width = level.paddleWidth;
    paddle.x = Math.min(Math.max(paddle.x, 0), WIDTH - paddle.width);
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

    particles = [];
    popups = [];
    resetBallOnPaddle();
    updateHUD();
  }

  function resetBallOnPaddle() {
    ballAttached = true;
    ball.x = paddle.x + paddle.width / 2;
    ball.y = paddle.y - ball.radius - 1;
    ball.dx = 0;
    ball.dy = 0;
    ball.trail = [];
    combo = 0;
  }

  function launchBall() {
    if (!ballAttached || state !== "playing") return;
    ballAttached = false;
    // Slight random angle so every launch feels lively
    const angle = (-Math.PI / 2) + (Math.random() - 0.5) * 0.55;
    ball.dx = Math.cos(angle) * ball.speed;
    ball.dy = Math.sin(angle) * ball.speed;
    playTone(320, 0.08, "triangle", 0.07, 480);
  }

  function saveHighScore() {
    if (score > highScore) {
      highScore = score;
      localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
    }
  }

  function updateHUD() {
    scoreEl.textContent = String(score);
    highScoreEl.textContent = String(highScore);
    levelEl.textContent = `${levelIndex + 1} / ${LEVELS.length}`;
    livesEl.textContent = lives > 0 ? "❤️".repeat(lives) : "—";
    pauseBtn.disabled = state !== "playing" && state !== "paused";
    pauseBtn.textContent = state === "paused" ? "▶" : "⏸";
  }

  function showOverlay(badge, title, htmlText, buttonText) {
    overlayBadge.textContent = badge;
    overlayTitle.textContent = title;
    overlayText.innerHTML = htmlText;
    overlayBtn.textContent = buttonText;
    overlay.classList.add("visible");
  }

  function hideOverlay() {
    overlay.classList.remove("visible");
  }

  function startNewGame() {
    ensureAudio();
    score = 0;
    lives = 3;
    levelIndex = 0;
    paddle.x = WIDTH / 2 - LEVELS[0].paddleWidth / 2;
    state = "playing";
    buildLevel(levelIndex);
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

  // Update simulation
  function update(dtScale) {
    if (state !== "playing") return;

    // Paddle movement via keyboard
    if (keys.left) paddle.x -= paddle.speed * dtScale;
    if (keys.right) paddle.x += paddle.speed * dtScale;
    clampPaddle();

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
      playTone(240, 0.045, "sine", 0.05);
    } else if (ball.x + ball.radius >= WIDTH) {
      ball.x = WIDTH - ball.radius;
      ball.dx = -Math.abs(ball.dx);
      playTone(240, 0.045, "sine", 0.05);
    }

    if (ball.y - ball.radius <= 0) {
      ball.y = ball.radius;
      ball.dy = Math.abs(ball.dy);
      playTone(260, 0.045, "sine", 0.05);
    }

    // Bottom edge -> lose a life
    if (ball.y - ball.radius > HEIGHT) {
      lives -= 1;
      combo = 0;
      playTone(190, 0.25, "sawtooth", 0.07, 90);
      saveHighScore();
      updateHUD();

      if (lives <= 0) {
        state = "gameover";
        showOverlay(
          "GAME OVER",
          "Oops! Try Again",
          `Aapka Score: <strong>${score}</strong><br />Best Score: <strong>${highScore}</strong>`,
          "Play Again"
        );
        updateHUD();
      } else {
        resetBallOnPaddle();
      }
      return;
    }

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
      playTone(300, 0.06, "triangle", 0.07, 360);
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
        combo += 1;
        const points = b.hp === 0 ? 10 * Math.min(combo, 5) : 5;
        score += points;
        saveHighScore();

        const pitch = Math.min(900, 380 + combo * 45);
        playTone(pitch, 0.075, b.hp === 0 ? "triangle" : "square", 0.065);

        const cx = b.x + b.width / 2;
        const cy = b.y + b.height / 2;
        spawnBurst(cx, cy, b.color, b.hp === 0 ? 12 : 6);
        spawnPopup(cx, cy, `+${points}`, b.hp === 0 ? "#f8fafc" : "#cbd5e1");

        updateHUD();
        break;
      }
    }

    // Check if all bricks in current level are cleared
    const remaining = bricks.some((b) => b.hp > 0);
    if (!remaining) {
      saveHighScore();
      playWinFanfare();
      if (levelIndex < LEVELS.length - 1) {
        state = "levelclear";
        showOverlay(
          `LEVEL ${levelIndex + 1} CLEAR`,
          "Awesome! 🎉",
          `Score: <strong>${score}</strong><br />Next Level: <strong>${LEVELS[levelIndex + 1].name}</strong>`,
          "Next Level"
        );
      } else {
        state = "victory";
        showOverlay(
          "YOU WIN",
          "Champion! 🏆",
          `Saare ${LEVELS.length} levels clear ho gaye!<br />Final Score: <strong>${score}</strong> • Best: <strong>${highScore}</strong>`,
          "Play Again"
        );
      }
      updateHUD();
    }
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
    ctx.fillStyle = "#080d1a";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Subtle arcade dot grid
    ctx.fillStyle = "rgba(148, 163, 184, 0.07)";
    for (let x = 20; x < WIDTH; x += 40) {
      for (let y = 20; y < HEIGHT; y += 40) {
        ctx.fillRect(x, y, 2, 2);
      }
    }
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

      // Border for tough bricks (hp >= 2)
      if (b.hp >= 2) {
        ctx.lineWidth = 2;
        ctx.strokeStyle = b.hp >= 3 ? "#ffffff" : "rgba(255, 255, 255, 0.65)";
        ctx.stroke();

        // Small durability dots
        const totalWidth = (b.hp - 1) * 7;
        for (let d = 0; d < b.hp; d++) {
          ctx.beginPath();
          ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
          ctx.arc(b.x + b.width / 2 - totalWidth / 2 + d * 7, b.y + b.height / 2, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    }
  }

  function drawPaddle() {
    ctx.save();
    drawRoundedRect(paddle.x, paddle.y, paddle.width, paddle.height, 7);
    const grad = ctx.createLinearGradient(paddle.x, 0, paddle.x + paddle.width, 0);
    grad.addColorStop(0, "#38bdf8");
    grad.addColorStop(0.5, "#e0f2fe");
    grad.addColorStop(1, "#818cf8");
    ctx.fillStyle = grad;
    ctx.shadowColor = "rgba(56, 189, 248, 0.5)";
    ctx.shadowBlur = 14;
    ctx.fill();
    ctx.restore();
  }

  function drawBall() {
    // Motion trail
    for (let i = 0; i < ball.trail.length; i++) {
      const t = ball.trail[i];
      const ratio = (i + 1) / (ball.trail.length + 1);
      ctx.beginPath();
      ctx.arc(t.x, t.y, ball.radius * ratio * 0.85, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56, 189, 248, ${ratio * 0.28})`;
      ctx.fill();
    }

    // Ball body
    ctx.save();
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#f8fafc";
    ctx.shadowColor = "#38bdf8";
    ctx.shadowBlur = 14;
    ctx.fill();
    ctx.restore();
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
    drawBricks();
    drawPaddle();
    drawBall();
    drawEffects();
  }

  // Main animation loop (normalized to 60fps)
  let lastTime = performance.now();
  function loop(now) {
    const dtMs = Math.min(now - lastTime, 34); // cap frame jump
    lastTime = now;
    const dtScale = dtMs / (1000 / 60);

    update(dtScale);
    draw();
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
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      keys.left = true;
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      keys.right = true;
    } else if (e.code === "Space") {
      e.preventDefault();
      if (state === "playing") {
        ensureAudio();
        launchBall();
      } else if (state === "menu" || state === "gameover" || state === "victory") {
        startNewGame();
      } else if (state === "levelclear") {
        startNextLevel();
      } else if (state === "paused") {
        togglePause();
      }
    } else if (e.key === "p" || e.key === "P") {
      togglePause();
    } else if (e.key === "r" || e.key === "R") {
      startNewGame();
    } else if (e.key === "m" || e.key === "M") {
      soundEnabled = !soundEnabled;
      soundBtn.textContent = soundEnabled ? "🔊" : "🔇";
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
    if (state === "paused") {
      togglePause();
    } else if (state === "levelclear") {
      startNextLevel();
    } else {
      startNewGame();
    }
  });

  pauseBtn.addEventListener("click", togglePause);
  restartBtn.addEventListener("click", startNewGame);
  soundBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? "🔊" : "🔇";
  });

  // Initialize first view
  buildLevel(0);
  updateHUD();
  requestAnimationFrame(loop);
})();
