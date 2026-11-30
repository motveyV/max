// =========================================================================
// МАКСИМ СИВОЛАП С СОРТИРОВКИ ★ WINDOWS XP + K-POP 2000s ENGINE
// =========================================================================

(() => {
  const CFG = window.SITE_CONFIG;
  let xpLagEnabled = true;
  let heartRainInterval = null;
  let sparklesInterval = null;
  let lagFreezeTimer = null;
  let lastScrollTick = 0;

  // ---------- 1. РЕНДЕР КАРТОЧЕК С ГОРЯЩИМИ СЕРДЕЧКАМИ ----------
  const rightTrack = document.getElementById("rightTrack");
  const HEART_PATH =
    "M160,272 C160,272 24,186 24,94 C24,44 64,14 110,14 C135,14 152,27 160,44 C168,27 185,14 210,14 C256,14 296,44 296,94 C296,186 160,272 160,272 Z";

  const COMPLIMENTS = [
    "최애 막심 시볼랍!! 💖",
    "АУРА +999999!! 🔥",
    "사랑해 오빠!! 🌸",
    "ЛЕГЕНДА СОРТИРОВКИ!! 👑",
    "심쿵!! НЕ МОГУ ПОДОЙТИ!! 😭",
    "100% КАВАЙ!! ✨",
    "САМЫЙ ПРЕКРАСНЫЙ!! 💘"
  ];

  let photoCounter = 0;

  function createHeartPhotoCard(item) {
    const idx = photoCounter++;
    const clipId = `heartClip_${idx}`;
    const gradId = `heartFireGrad_${idx}`;
    const card = document.createElement("article");
    card.className = "xp-window heart-photo-card";

    card.innerHTML = `
      <div class="xp-titlebar">
        <div class="xp-title-left">
          <span>❤️‍🔥</span>
          <span>MAXIM_PHOTO_${String(idx + 1).padStart(2, "0")}.jpg [♥]</span>
        </div>
        <div class="xp-win-btns">
          <button type="button" class="xp-btn-close" data-spawn-error="1">✕</button>
        </div>
      </div>
      <div class="xp-window-body heart-card-body">
        <span class="photo-badge">${item.badge}</span>
        <div class="heart-stage modem-loading" title="Кликни по горящему сердечку!">
          <span class="heart-orbit-tag t1">🔥</span>
          <span class="heart-orbit-tag t2">💖</span>
          <span class="heart-orbit-tag t3">✨</span>
          <span class="heart-orbit-tag t4">♥</span>
          <svg class="heart-svg" viewBox="0 0 320 290" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <clipPath id="${clipId}">
                <path d="${HEART_PATH}" />
              </clipPath>
              <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffff00" />
                <stop offset="45%" stop-color="#ff1493" />
                <stop offset="100%" stop-color="#ff4500" />
              </linearGradient>
            </defs>
            <!-- Подложка если фото ещё грузится -->
            <path d="${HEART_PATH}" fill="#ff99dd" />
            <!-- Фотка Максима внутри сердца -->
            <image
              class="heart-photo-img"
              href="${item.src}"
              x="0"
              y="0"
              width="320"
              height="290"
              preserveAspectRatio="${item.crop || "xMidYMid slice"}"
              clip-path="url(#${clipId})"
            />
            <!-- Горящий контур сердца -->
            <path d="${HEART_PATH}" fill="none" stroke="url(#${gradId})" stroke-width="10" />
            <path d="${HEART_PATH}" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="10 6" opacity="0.9" />
          </svg>
          <div class="heart-holo-overlay"></div>
        </div>
        <h3 class="photo-title">${item.title}</h3>
        <div class="photo-ko">${item.korean}</div>
        <p class="photo-desc">${item.desc}</p>
        <div class="card-bottom-actions">
          <button type="button" class="xp-classic-btn kawaii-pink-btn js-kiss-btn">💋 Отправить сердечко</button>
          <label class="xp-classic-btn" title="Заменить эту фотографию файлом с компьютера">
            📷 Заменить фото
            <input type="file" accept="image/*" class="js-replace-photo" hidden />
          </label>
        </div>
      </div>
    `;

    const stage = card.querySelector(".heart-stage");
    const imgEl = card.querySelector(".heart-photo-img");
    const kissBtn = card.querySelector(".js-kiss-btn");
    const replaceInput = card.querySelector(".js-replace-photo");

    function burstAt(x, y) {
      const el = document.createElement("div");
      el.className = "burst-compliment";
      el.textContent = COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)];
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1250);
      spawnParticles(6, ["💖", "🔥", "✨", "♥", "사랑해"]);
    }

    stage.addEventListener("click", (e) => burstAt(e.clientX, e.clientY));
    kissBtn.addEventListener("click", (e) => {
      const r = e.target.getBoundingClientRect();
      burstAt(r.left + r.width / 2, r.top);
    });

    replaceInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        imgEl.setAttribute("href", reader.result);
        stage.classList.remove("modem-loading");
        void stage.offsetWidth;
        stage.classList.add("modem-loading");
      };
      reader.readAsDataURL(file);
    });

    return card;
  }

  CFG.photos.forEach((p) => rightTrack.appendChild(createHeartPhotoCard(p)));

  // Добавление новой фотки прямо в галерею
  const addPhotoInput = document.getElementById("addPhotoInput");
  addPhotoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const newCard = createHeartPhotoCard({
        src: reader.result,
        crop: "xMidYMid slice",
        badge: `CUSTOM!! #0${photoCounter + 1} ★ NEW`,
        title: "Новое легендарное фото Максима ♡",
        korean: "새로운 사진 대박!! 사랑해 ♥",
        desc: "Только что прикреплено с устройства — аура зашкаливает!! 🔥💖"
      });
      rightTrack.appendChild(newCard);
      updateHorizontalScroll(true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });

  // ---------- 2. ЭФФЕКТЫ НА ФОТКИ (ГОРЕНИЕ, СЕРДЦА, БЛЁСТКИ, ГОЛОГРАММА) ----------
  const fxLayer = document.getElementById("fxLayer");
  const btnBurnBoost = document.getElementById("btnBurnBoost");
  const btnHeartRain = document.getElementById("btnHeartRain");
  const btnSparkles = document.getElementById("btnSparkles");
  const btnHoloGlitch = document.getElementById("btnHoloGlitch");

  // Сияние включено сразу по умолчанию, чтобы сердечки ярко горели!
  document.body.classList.add("fx-burn-boost");

  function spawnParticles(count, pool) {
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "fx-particle";
      p.textContent = pool[Math.floor(Math.random() * pool.length)];
      p.style.left = `${Math.random() * 98}vw`;
      p.style.top = "-24px";
      p.style.fontSize = `${14 + Math.random() * 16}px`;
      p.style.animationDuration = `${2.0 + Math.random() * 1.8}s`;
      fxLayer.appendChild(p);
      setTimeout(() => p.remove(), 3900);
    }
  }

  btnBurnBoost.addEventListener("click", () => {
    document.body.classList.toggle("fx-burn-boost");
    btnBurnBoost.classList.toggle("active-fx");
  });

  btnHeartRain.addEventListener("click", () => {
    btnHeartRain.classList.toggle("active-fx");
    if (heartRainInterval) {
      clearInterval(heartRainInterval);
      heartRainInterval = null;
    } else {
      spawnParticles(12, ["💖", "💘", "❤️‍🔥", "💕", "♥"]);
      heartRainInterval = setInterval(() => spawnParticles(3, ["💖", "💘", "❤️‍🔥", "💕", "♥"]), 450);
    }
  });

  btnSparkles.addEventListener("click", () => {
    btnSparkles.classList.toggle("active-fx");
    if (sparklesInterval) {
      clearInterval(sparklesInterval);
      sparklesInterval = null;
    } else {
      spawnParticles(12, ["✨", "⭐", "🌟", "🌸", "사랑해"]);
      sparklesInterval = setInterval(() => spawnParticles(3, ["✨", "⭐", "🌟", "🌸", "최애"]), 450);
    }
  });

  btnHoloGlitch.addEventListener("click", () => {
    document.body.classList.toggle("fx-holo");
    btnHoloGlitch.classList.toggle("active-fx");
  });

  // ---------- 3. РАЗНОНАПРАВЛЕННАЯ ПРОКРУТКА (ВНИЗ → ВПРАВО → ВЛЕВО → ВНИЗ) ----------
  const secRight = document.getElementById("sec-right");
  const secLeft = document.getElementById("sec-left");
  const leftTrack = document.getElementById("leftTrack");
  const rightProgress = document.getElementById("rightProgress");
  const leftProgress = document.getElementById("leftProgress");

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function updateHorizontalScroll(force = false) {
    const now = performance.now();
    // Когда включены лаги XP — ограничиваем FPS прокрутки для аутентичного эффекта!
    if (!force && xpLagEnabled && now - lastScrollTick < 68) return;
    lastScrollTick = now;

    const vh = window.innerHeight;
    const vw = window.innerWidth;

    // Секция 2: скролл вниз -> движемся ВПРАВО (трек едет влево от 0 до -maxShift)
    const rRect = secRight.getBoundingClientRect();
    const rTotal = Math.max(1, secRight.offsetHeight - vh);
    const rProg = clamp(-rRect.top / rTotal, 0, 1);
    const rMaxShift = Math.max(0, rightTrack.scrollWidth - vw + 40);
    rightTrack.style.transform = `translate3d(${-rProg * rMaxShift}px, 0, 0)`;
    rightProgress.style.width = `${rProg * 100}%`;

    // Секция 3: скролл вниз -> движемся ВЛЕВО (трек едет вправо от -maxShift к 0)
    const lRect = secLeft.getBoundingClientRect();
    const lTotal = Math.max(1, secLeft.offsetHeight - vh);
    const lProg = clamp(-lRect.top / lTotal, 0, 1);
    const lMaxShift = Math.max(0, leftTrack.scrollWidth - vw + 40);
    leftTrack.style.transform = `translate3d(${-(1 - lProg) * lMaxShift}px, 0, 0)`;
    leftProgress.style.width = `${lProg * 100}%`;
  }

  window.addEventListener("scroll", () => updateHorizontalScroll(false), { passive: true });
  window.addEventListener("resize", () => updateHorizontalScroll(true));
  updateHorizontalScroll(true);

  // ---------- 4. РАДАР АУРЫ (1 МЕТР) + МИНИ-ИГРА ----------
  const radarScreen = document.getElementById("radarScreen");
  const radarAltushka = document.getElementById("radarAltushka");
  const radarDist = document.getElementById("radarDist");
  const radarWarn = document.getElementById("radarWarn");

  radarScreen.addEventListener("mousemove", (e) => {
    const rect = radarScreen.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    let dx = e.clientX - rect.left - cx;
    let dy = e.clientY - rect.top - cy;
    let distPx = Math.hypot(dx, dy);

    // Жёсткий барьер 1 метра (радиус 48px) — отталкивает альтушку!
    const minRadius = 48;
    if (distPx < minRadius) {
      const angle = Math.atan2(dy, dx);
      dx = Math.cos(angle) * minRadius;
      dy = Math.sin(angle) * minRadius;
      distPx = minRadius;
      radarWarn.textContent = "🚨 БАРЬЕР 1.00м!! АУРА ОТТАЛКИВАЕТ!! (아우라 경보!!)";
    } else {
      radarWarn.textContent = "💓 Подкрадываюсь по коридору колледжа...";
    }

    const meters = (1.0 + ((distPx - minRadius) / (cx - minRadius)) * 1.5).toFixed(2);
    radarDist.textContent = `${meters} м`;
    radarAltushka.style.left = `${cx + dx - 10}px`;
    radarAltushka.style.top = `${cy + dy - 10}px`;
  });

  // Мини-игра «Сломай барьер ауры»
  let auraHp = 100;
  let gameWon = false;
  const auraBarFill = document.getElementById("auraBarFill");
  const auraHpText = document.getElementById("auraHpText");
  const gameDistText = document.getElementById("gameDistText");
  const breakAuraBtn = document.getElementById("breakAuraBtn");
  const gameResultMsg = document.getElementById("gameResultMsg");

  function renderGame() {
    auraBarFill.style.width = `${auraHp}%`;
    auraHpText.textContent = `${Math.round(auraHp)}%`;
    gameDistText.textContent = `${(0.1 + (auraHp / 100) * 0.9).toFixed(2)} м`;
  }

  breakAuraBtn.addEventListener("click", () => {
    if (gameWon) {
      auraHp = 100;
      gameWon = false;
      gameResultMsg.textContent = "";
      breakAuraBtn.textContent = "💓 ШАГНУТЬ К МАКСИМУ!! (클릭!!)";
      renderGame();
      return;
    }
    auraHp = Math.max(0, auraHp - 9);
    renderGame();
    spawnParticles(3, ["💥", "💖", "⚡"]);
    if (auraHp <= 0) {
      gameWon = true;
      gameResultMsg.textContent = "🎉 БАРЬЕР ПРОБИТ!! Ты подошла к Максиму Сиволапу и сказала «Привет»!! 대박!! 💖";
      breakAuraBtn.textContent = "↺ Сыграть ещё раз";
      spawnParticles(22, ["💖", "🔥", "🎉", "사랑해", "✨"]);
    }
  });

  setInterval(() => {
    if (!gameWon && auraHp < 100 && auraHp > 0) {
      auraHp = Math.min(100, auraHp + 2.5);
      renderGame();
    }
  }, 450);

  // ---------- 5. «НАПИСАТЬ ФАНАТКАМ МАКСИМА» (ПО ОДНОМУ НИКУ + СТРЕЛКА ВПРАВО) ----------
  let fanIndex = 0;
  const fans = CFG.fans;
  const fanCounter = document.getElementById("fanCounter");
  const fanKoBadge = document.getElementById("fanKoBadge");
  const fanAvatar = document.getElementById("fanAvatar");
  const fanHandle = document.getElementById("fanHandle");
  const fanQuote = document.getElementById("fanQuote");
  const fanTgWebLink = document.getElementById("fanTgWebLink");
  const fanTgAppLink = document.getElementById("fanTgAppLink");
  const fanCopyBtn = document.getElementById("fanCopyBtn");
  const fanPrevBtn = document.getElementById("fanPrevBtn");
  const fanNextBtn = document.getElementById("fanNextBtn");
  const fanRemainingText = document.getElementById("fanRemainingText");

  function renderCurrentFan() {
    const f = fans[fanIndex];
    const clean = f.username.replace(/^@/, "");
    const leftCount = fans.length - 1 - fanIndex;

    fanCounter.textContent = `Фанатка ${fanIndex + 1} / ${fans.length}`;
    fanKoBadge.textContent = f.ko;
    fanAvatar.textContent = f.avatar;
    fanHandle.textContent = `@${clean}`;
    fanQuote.textContent = f.quote;

    fanTgWebLink.href = `https://t.me/${clean}`;
    fanTgAppLink.href = `tg://resolve?domain=${clean}`;
    fanCopyBtn.textContent = "📋 Скопировать ник";

    if (leftCount > 0) {
      const word =
        leftCount === 1 ? "фанатка" : leftCount >= 2 && leftCount <= 4 ? "фанатки" : "фанаток";
      fanRemainingText.textContent = `Ещё ${leftCount} ${word}`;
    } else {
      fanRemainingText.textContent = "Ещё 0 (Начать сначала ↺)";
    }
  }

  fanNextBtn.addEventListener("click", () => {
    fanIndex = (fanIndex + 1) % fans.length;
    renderCurrentFan();
    spawnParticles(4, ["💌", "💖", "✨"]);
  });

  fanPrevBtn.addEventListener("click", () => {
    fanIndex = (fanIndex - 1 + fans.length) % fans.length;
    renderCurrentFan();
  });

  fanCopyBtn.addEventListener("click", () => {
    const handle = `@${fans[fanIndex].username.replace(/^@/, "")}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(handle).catch(() => {});
    }
    fanCopyBtn.textContent = "✅ Скопировано!";
    setTimeout(() => (fanCopyBtn.textContent = "📋 Скопировать ник"), 1400);
  });

  renderCurrentFan();

  // ---------- 6. WINAMP XP + ТРЕК «ДИНАСТИЯ» НА ВСЮ ГРОМКОСТЬ + БАСС БУСТ ----------
  const audio = document.getElementById("dinastiyaAudio");
  const winampWindow = document.getElementById("winampWindow");
  const winampStatus = document.getElementById("winampStatus");
  const winampTime = document.getElementById("winampTime");
  const winampTrackTitle = document.getElementById("winampTrackTitle");
  const waPlayBtn = document.getElementById("waPlayBtn");
  const waPauseBtn = document.getElementById("waPauseBtn");
  const waStopBtn = document.getElementById("waStopBtn");
  const waBassBoostBtn = document.getElementById("waBassBoostBtn");
  const waSeek = document.getElementById("waSeek");
  const waVol = document.getElementById("waVol");
  const waVolLabel = document.getElementById("waVolLabel");
  const uploadMp3Input = document.getElementById("uploadMp3Input");
  const waFileStatus = document.getElementById("waFileStatus");
  const autoplayPrompt = document.getElementById("autoplayPrompt");
  const unlockAudioBtn = document.getElementById("unlockAudioBtn");
  const eqCanvas = document.getElementById("winampEqCanvas");
  const eqCtx = eqCanvas.getContext("2d");

  audio.src = CFG.track.src;
  audio.volume = 1.0; // Полная громкость!

  let audioCtx = null;
  let gainNode = null;
  let bassFilter = null;
  let analyser = null;
  let freqData = null;
  let bassBoostOn = false;
  let hasAutoStarted = false;

  function initWebAudio() {
    if (audioCtx) {
      if (audioCtx.state === "suspended") audioCtx.resume();
      return;
    }
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
      const source = audioCtx.createMediaElementSource(audio);
      bassFilter = audioCtx.createBiquadFilter();
      bassFilter.type = "lowshelf";
      bassFilter.frequency.value = 115;
      bassFilter.gain.value = 0;

      gainNode = audioCtx.createGain();
      gainNode.gain.value = 1.0;

      const compressor = audioCtx.createDynamicsCompressor();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      freqData = new Uint8Array(analyser.frequencyBinCount);

      source.connect(bassFilter);
      bassFilter.connect(gainNode);
      gainNode.connect(compressor);
      compressor.connect(analyser);
      analyser.connect(audioCtx.destination);
    } catch (err) {
      // Фоллбэк: если файл открыт через file:// и CORS ограничивает Web Audio, обычный <audio> всё равно играет!
      audioCtx = null;
    }
  }

  async function startDinastiya(enableBoost = false) {
    initWebAudio();
    audio.volume = parseFloat(waVol.value || "1");
    if (enableBoost && !bassBoostOn) toggleBassBoost();
    try {
      await audio.play();
      winampStatus.textContent = "PLAY";
      autoplayPrompt.classList.add("hidden");
      winampWindow.classList.add("shaking");
    } catch (e) {
      autoplayPrompt.classList.remove("hidden");
    }
  }

  function toggleBassBoost() {
    initWebAudio();
    bassBoostOn = !bassBoostOn;
    waBassBoostBtn.classList.toggle("boost-on", bassBoostOn);
    if (bassFilter && gainNode) {
      bassFilter.gain.value = bassBoostOn ? 14 : 0;
      gainNode.gain.value = bassBoostOn ? 2.0 : 1.0;
    }
    waVolLabel.textContent = bassBoostOn
      ? "🔥 200% BASS BOOST!!"
      : `${Math.round(audio.volume * 100)}%`;
  }

  waPlayBtn.addEventListener("click", () => startDinastiya(false));
  unlockAudioBtn.addEventListener("click", () => startDinastiya(true));
  waPauseBtn.addEventListener("click", () => {
    audio.pause();
    winampStatus.textContent = "PAUSE";
    winampWindow.classList.remove("shaking");
  });
  waStopBtn.addEventListener("click", () => {
    audio.pause();
    audio.currentTime = 0;
    winampStatus.textContent = "STOP";
    winampWindow.classList.remove("shaking");
  });
  waBassBoostBtn.addEventListener("click", () => {
    toggleBassBoost();
    if (audio.paused) startDinastiya(false);
  });

  waVol.addEventListener("input", () => {
    audio.volume = parseFloat(waVol.value);
    if (!bassBoostOn) {
      waVolLabel.textContent = `${Math.round(audio.volume * 100)}%${audio.volume >= 0.99 ? " MAX!" : ""}`;
    }
  });

  waSeek.addEventListener("input", () => {
    if (audio.duration) {
      audio.currentTime = (parseFloat(waSeek.value) / 100) * audio.duration;
    }
  });

  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      waSeek.value = (audio.currentTime / audio.duration) * 100;
    }
    const m = String(Math.floor(audio.currentTime / 60)).padStart(2, "0");
    const s = String(Math.floor(audio.currentTime % 60)).padStart(2, "0");
    winampTime.textContent = `${m}:${s}`;
  });

  // Загрузка своего MP3 прямо в Winamp
  uploadMp3Input.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    audio.src = url;
    winampTrackTitle.textContent = `*** ${file.name} — CUSTOM TRACK [100% MAX VOLUME] ***`;
    waFileStatus.textContent = `Прикреплён: ${file.name} ✅`;
    startDinastiya(false);
  });

  // Автозапуск «ДИНАСТИИ» когда доскроллили до финала
  const finaleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAutoStarted) {
          hasAutoStarted = true;
          startDinastiya(false);
        }
      });
    },
    { threshold: 0.25 }
  );
  finaleObserver.observe(winampWindow);

  // Кнопки быстрого перехода к музыке
  document.getElementById("jumpMusicBtn").addEventListener("click", () => {
    winampWindow.scrollIntoView({ behavior: "smooth" });
    startDinastiya(true);
  });
  document.getElementById("startPlayDinastiya").addEventListener("click", () => {
    document.getElementById("xpStartMenu").classList.remove("open");
    winampWindow.scrollIntoView({ behavior: "smooth" });
    startDinastiya(true);
  });

  // Пиксельный эквалайзер Winamp
  function drawEq() {
    requestAnimationFrame(drawEq);
    eqCtx.fillStyle = "#020a04";
    eqCtx.fillRect(0, 0, eqCanvas.width, eqCanvas.height);

    const bars = 24;
    const barW = Math.floor(eqCanvas.width / bars) - 2;
    let avgBass = 0;

    for (let i = 0; i < bars; i++) {
      let val = 0;
      if (analyser && !audio.paused) {
        analyser.getByteFrequencyData(freqData);
        val = freqData[i % freqData.length] / 255;
      } else if (!audio.paused) {
        val = 0.25 + Math.abs(Math.sin(performance.now() * 0.008 + i * 0.7)) * 0.7;
      } else {
        val = 0.06;
      }
      if (i < 5) avgBass += val;

      const blocks = Math.max(1, Math.round(val * 12));
      for (let b = 0; b < blocks; b++) {
        const y = eqCanvas.height - (b + 1) * 6;
        eqCtx.fillStyle = b > 9 ? "#ff1744" : b > 6 ? "#ffee00" : "#00ff66";
        eqCtx.fillRect(i * (barW + 2) + 2, y, barW, 4);
      }
    }

    if (!audio.paused && avgBass / 5 > 0.65) {
      winampWindow.classList.add("shaking");
    } else if (audio.paused) {
      winampWindow.classList.remove("shaking");
    }
  }
  drawEq();

  // ---------- 7. СИМУЛЯЦИЯ ЛАГОВ WINDOWS XP, ОШИБОК И ШЛЕЙФА КУРСОРА ----------
  const cursorTrailLayer = document.getElementById("cursorTrailLayer");
  const xpPopupsLayer = document.getElementById("xpPopupsLayer");
  const xpFreezeOverlay = document.getElementById("xpFreezeOverlay");
  const mainTitleText = document.getElementById("mainTitleText");
  const toggleLagBtn = document.getElementById("toggleLagBtn");

  const TRAIL_SYMBOLS = ["💖", "사랑해", "⏳", "★", "최애", "♥"];
  let lastTrailTime = 0;

  window.addEventListener("mousemove", (e) => {
    const now = performance.now();
    if (now - lastTrailTime < (xpLagEnabled ? 75 : 130)) return;
    lastTrailTime = now;

    const dot = document.createElement("span");
    dot.className = "trail-dot";
    dot.textContent = TRAIL_SYMBOLS[Math.floor(Math.random() * TRAIL_SYMBOLS.length)];
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    cursorTrailLayer.appendChild(dot);
    setTimeout(() => dot.remove(), 750);
  });

  const XP_ERRORS = [
    {
      title: "AuraOverflow.exe — Критическая ошибка",
      text: "Максим Сиволап с сортировки излучает слишком мощную ауру!! (아우라 초과)\nНевозможно приблизиться ближе 1.00 метра!"
    },
    {
      title: "Heart.dll не найден",
      text: "Файл «Сердце_альтушки_ЕКБ.dll» был украден Максимом Сиволапом.\nОтправить отчёт об ошибке в Сеул (서울)?"
    },
    {
      title: "Windows XP — Предупреждение (경고)",
      text: "Нельзя закрыть этот сайт!! Слишком много кавая и любви (사랑해 999%)!!"
    }
  ];

  let popupOffset = 0;

  function spawnXpError() {
    const err = XP_ERRORS[Math.floor(Math.random() * XP_ERRORS.length)];
    const box = document.createElement("div");
    box.className = "xp-error-popup";
    const x = Math.min(window.innerWidth - 340, Math.max(16, 80 + (popupOffset * 28) % 240));
    const y = Math.min(window.innerHeight - 200, Math.max(85, 110 + (popupOffset * 24) % 180));
    popupOffset++;

    box.style.left = `${x}px`;
    box.style.top = `${y}px`;
    box.innerHTML = `
      <div class="xp-titlebar">
        <div class="xp-title-left"><span>⚠️</span><span>${err.title}</span></div>
        <div class="xp-win-btns"><button type="button" class="xp-btn-close js-close-err">✕</button></div>
      </div>
      <div class="xp-error-body">
        <div class="xp-error-icon">❌</div>
        <div>${err.text.replace(/\n/g, "<br/>")}</div>
      </div>
      <div class="xp-error-footer">
        <button type="button" class="xp-classic-btn js-close-err">ОК (확인)</button>
        <button type="button" class="xp-classic-btn js-more-err">Подойти ближе</button>
      </div>
    `;
    box.querySelectorAll(".js-close-err").forEach((b) => b.addEventListener("click", () => box.remove()));
    box.querySelector(".js-more-err").addEventListener("click", () => spawnXpError());
    xpPopupsLayer.appendChild(box);
  }

  document.getElementById("spawnErrorTopBtn").addEventListener("click", spawnXpError);
  document.getElementById("fakeCloseBtn").addEventListener("click", spawnXpError);
  document.getElementById("startSpawnErr").addEventListener("click", () => {
    document.getElementById("xpStartMenu").classList.remove("open");
    spawnXpError();
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-spawn-error]")) spawnXpError();
  });

  // Периодический микро-фриз Windows XP (Не отвечает)
  function scheduleXpFreeze() {
    clearTimeout(lagFreezeTimer);
    if (!xpLagEnabled) return;
    lagFreezeTimer = setTimeout(() => {
      if (!xpLagEnabled) return;
      const orig = mainTitleText.textContent;
      mainTitleText.textContent = orig + " (Не отвечает / 응답 없음)";
      xpFreezeOverlay.classList.add("active");
      setTimeout(() => {
        xpFreezeOverlay.classList.remove("active");
        mainTitleText.textContent = orig;
        scheduleXpFreeze();
      }, 750);
    }, 18000 + Math.random() * 10000);
  }
  scheduleXpFreeze();

  toggleLagBtn.addEventListener("click", () => {
    xpLagEnabled = !xpLagEnabled;
    document.body.classList.toggle("xp-lag-on", xpLagEnabled);
    toggleLagBtn.classList.toggle("lag-active", xpLagEnabled);
    toggleLagBtn.textContent = xpLagEnabled ? "🐌 Лаги XP: ВКЛ" : "⚡ Лаги XP: ВЫКЛ";
    if (xpLagEnabled) scheduleXpFreeze();
    else {
      clearTimeout(lagFreezeTimer);
      xpFreezeOverlay.classList.remove("active");
    }
  });

  // Меню «Пуск» и часики XP + счётчик
  const xpStartBtn = document.getElementById("xpStartBtn");
  const xpStartMenu = document.getElementById("xpStartMenu");
  xpStartBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    xpStartMenu.classList.toggle("open");
  });
  document.addEventListener("click", () => xpStartMenu.classList.remove("open"));

  function updateClock() {
    const d = new Date();
    document.getElementById("xpClock").textContent =
      `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
  updateClock();
  setInterval(updateClock, 15000);

  let hits = 1337;
  setInterval(() => {
    hits += Math.floor(Math.random() * 3);
    document.getElementById("hitCounter").textContent = String(hits).padStart(6, "0");
  }, 4500);

  // ---------- 8. СИНХРОНИЗАЦИЯ С СЕРВЕРОМ (FastAPI + SQLite cache.db) ----------
  async function syncWithBackend() {
    try {
      const hitRes = await fetch("/api/hit", { method: "POST" });
      if (hitRes.ok) {
        const hitData = await hitRes.json();
        if (typeof hitData.hits === "number") {
          hits = hitData.hits;
          document.getElementById("hitCounter").textContent = String(hits).padStart(6, "0");
        }
      }
      const stateRes = await fetch("/api/state");
      if (!stateRes.ok) return;
      const state = await stateRes.json();

      // Подгружаем ранее загруженные через сайт фото Максима из cache.db
      if (Array.isArray(state.custom_photos) && state.custom_photos.length > 0) {
        state.custom_photos.forEach((p) => {
          const card = createHeartPhotoCard({
            src: p.url,
            crop: "xMidYMid slice",
            badge: p.badge || "UPLOADED!! ★ NEW",
            title: p.title || "Загруженное фото Максима ♡",
            korean: "업로드된 사진 대박!! 사랑해 ♥",
            desc: p.desc || "Сохранено на сервере в cache.db — аура зашкаливает!! 🔥💖"
          });
          rightTrack.appendChild(card);
        });
        updateHorizontalScroll(true);
      }

      // Подгружаем ранее загруженный кастомный трек из cache.db
      if (state.custom_track && state.custom_track.url) {
        audio.src = state.custom_track.url;
        winampTrackTitle.textContent = `*** ${state.custom_track.title} [100% MAX VOLUME] ***`;
        waFileStatus.textContent = `На сервере: ${state.custom_track.title} ✅`;
      }
    } catch (_) {
      // Если открыто без бэкенда — работает локально в браузере
    }
  }

  // Сохранение прикреплённого фото на сервер (FastAPI -> static/uploads + cache.db)
  addPhotoInput.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const fd = new FormData();
      fd.append("file", file);
      await fetch("/api/upload/photo", { method: "POST", body: fd });
    } catch (_) {}
  }, true);

  // Сохранение прикреплённого MP3 трека на сервер (FastAPI -> static/uploads + cache.db)
  uploadMp3Input.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload/track", { method: "POST", body: fd });
      if (res.ok) {
        const data = await res.json();
        waFileStatus.textContent = `Сохранено на сервере: ${data.title} ✅`;
      }
    } catch (_) {}
  }, true);

  syncWithBackend();

})();
