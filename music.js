
(() => {
  "use strict";

  // ==========================================
  // PRVN ULTRA MUSIC PLAYER
  // Complete replacement version
  // ==========================================

  if (window.__PRVN_ULTRA_MUSIC__) return;
  window.__PRVN_ULTRA_MUSIC__ = true;

  const CONFIG = {
    audio: "/assets/music/corporate.mp3",
    enabledKey: "prvnMusicEnabled",
    volumeKey: "prvnMusicVolume",
    defaultVolume: 20,
    equalizerBars: 32
  };

  // ==========================================
  // STORAGE
  // ==========================================

  function getSaved(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch {
      return fallback;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch {}
  }

  const savedVolume = Number(
    getSaved(CONFIG.volumeKey, CONFIG.defaultVolume)
  );

  // ==========================================
  // AUDIO
  // ==========================================

  const audio = new Audio(CONFIG.audio);
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = Math.max(
    0,
    Math.min(
      100,
      Number.isFinite(savedVolume)
        ? savedVolume
        : CONFIG.defaultVolume
    )
  ) / 100;

  // ==========================================
  // REMOVE OLD PLAYER
  // ==========================================

  document.getElementById("prvn-music")?.remove();
  document.getElementById("prvn-music-launcher")?.remove();
  document.getElementById("prvn-ultra-style")?.remove();

  // ==========================================
  // PREMIUM CSS
  // ==========================================

  const style = document.createElement("style");
  style.id = "prvn-ultra-style";

  style.textContent = `
    #prvn-music,
    #prvn-music *,
    #prvn-music-launcher {
      box-sizing: border-box;
    }

    #prvn-music {
      --lime: #b7ef45;
      --lime-light: #e1ff9d;

      position: fixed;
      left: 22px;
      bottom: 22px;
      z-index: 999999;

      width: 190px;
      max-width: calc(100vw - 24px);
      padding: 17px;

      overflow: hidden;
      isolation: isolate;

      color: #fff;
      font-family: inherit;

      background:
        radial-gradient(
          circle at 10% 0%,
          rgba(183,239,69,.17),
          transparent 45%
        ),
        radial-gradient(
          circle at 100% 100%,
          rgba(39,150,98,.15),
          transparent 45%
        ),
        rgba(12,20,17,.97);

      border: 1px solid rgba(183,239,69,.4);
      border-radius: 23px;

      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);

      box-shadow:
        0 0 15px rgba(183,239,69,.15),
        0 0 40px rgba(183,239,69,.12),
        0 20px 65px rgba(0,0,0,.5);

      animation: prvn-enter .7s cubic-bezier(.2,.8,.2,1);
      transition: opacity .3s, transform .3s;
    }

    #prvn-music::before {
      content: "";
      position: absolute;
      inset: -100%;
      z-index: -1;
      pointer-events: none;
      background: linear-gradient(
        120deg,
        transparent 40%,
        rgba(183,239,69,.12),
        transparent 60%
      );
      animation: prvn-shine 7s linear infinite;
    }

    @keyframes prvn-enter {
      from {
        opacity: 0;
        transform: translate(-35px,35px) scale(.85);
      }
      to {
        opacity: 1;
        transform: translate(0) scale(1);
      }
    }

    @keyframes prvn-shine {
      from { transform: translateX(-30%); }
      to { transform: translateX(30%); }
    }

    @keyframes prvn-glow {
      0%,100% {
        box-shadow:
          0 0 15px rgba(183,239,69,.15),
          0 20px 65px rgba(0,0,0,.5);
      }
      50% {
        box-shadow:
          0 0 32px rgba(183,239,69,.35),
          0 20px 65px rgba(0,0,0,.5);
      }
    }

    @keyframes prvn-float {
      0%,100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }

    @keyframes prvn-spin {
      to { transform: rotate(360deg); }
    }

    @keyframes prvn-ripple {
      from { transform: scale(.7); opacity: .9; }
      to { transform: scale(2.5); opacity: 0; }
    }

    @keyframes prvn-bars {
      from { height: 3px; }
      to { height: var(--bar-height); }
    }

    @keyframes prvn-particle {
      0% {
        transform: translateY(0) scale(.5);
        opacity: 0;
      }
      20% { opacity: .9; }
      100% {
        transform: translateY(-75px) scale(1.2);
        opacity: 0;
      }
    }

    @keyframes prvn-pulse {
      0%,100% {
        opacity: .5;
        transform: scale(.9);
      }
      50% {
        opacity: 1;
        transform: scale(1.2);
      }
    }

    #prvn-music.playing {
      animation: prvn-glow 3s ease-in-out infinite;
    }

    #prvn-music button {
      font: inherit;
      border: 0;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    #prvn-music button:focus-visible,
    #prvn-music-launcher:focus-visible {
      outline: 2px solid var(--lime);
      outline-offset: 4px;
    }

    #prvn-music .top {
      display: flex;
      align-items: center;
      gap: 10px;
      position: relative;
      z-index: 2;
    }

    #prvn-music .brand-icon {
      width: 20px;
      height: 20px;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      font-size: 23px;
      color: var(--lime);
      background: rgba(183,239,69,.13);
      border: 1px solid rgba(183,239,69,.3);
      border-radius: 14px;
      animation: prvn-float 3s ease-in-out infinite;
    }

    #prvn-music .brand-info {
      flex: 1;
      min-width: 0;
    }

    #prvn-music .brand-name {
      font-size: 13px;
      font-weight: 900;
      letter-spacing: 1.5px;
    }

    #prvn-music .brand-sub {
      color: #a5b0a4;
      font-size: 10px;
      margin-top: 4px;
    }

    #prvn-music .icon-button {
      background: transparent;
      color: #9aa798;
      font-size: 20px;
      width: 25px;
      height: 28px;
      border-radius: 8px;
    }

    #prvn-music .icon-button:hover {
      color: var(--lime);
      background: rgba(183,239,69,.1);
    }

    #prvn-music .visual {
      height: 40px;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 15px 0 12px;
      border-radius: 18px;
      border: 1px solid rgba(255,255,255,.06);
      background: rgba(255,255,255,.025);
    }

    #prvn-music .visual::before {
      content: "";
      position: absolute;
      width: 40px;
      height: 40px;
      background: rgba(183,239,69,.12);
      filter: blur(40px);
      border-radius: 50%;
    }

    #prvn-music .vinyl {
      width: 33px;
      height: 33px;
      position: absolute;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: repeating-radial-gradient(
        circle,
        #202c22 0,
        #111a14 3px,
        #344432 5px
      );
      border: 3px solid #43533c;
      box-shadow: 0 0 22px rgba(183,239,69,.2);
    }

    #prvn-music .vinyl::before {
      content: "";
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: linear-gradient(135deg,#e5ff9d,#80b82c);
      border: 3px solid #182219;
    }

    #prvn-music.playing .vinyl {
      animation: prvn-spin 5s linear infinite;
    }

    #prvn-music .visualizer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }

    #prvn-music .equalizer {
      position: absolute;
      bottom: 12px;
      display: flex;
      align-items: center;
      gap: 3px;
      height: 28px;
      z-index: 2;
    }

    #prvn-music .equalizer span {
      width: 3px;
      height: 3px;
      border-radius: 5px;
      background: var(--lime);
      box-shadow: 0 0 7px rgba(183,239,69,.5);
    }

    #prvn-music.playing .equalizer span {
      animation: prvn-bars .55s ease-in-out infinite alternate;
    }

    #prvn-music .equalizer span:nth-child(3n) {
      animation-delay: -.2s;
    }

    #prvn-music .equalizer span:nth-child(3n + 1) {
      animation-delay: -.4s;
    }

    #prvn-music .equalizer span:nth-child(3n + 2) {
      animation-delay: -.1s;
    }

    #prvn-music .particles {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    #prvn-music .particles span {
      position: absolute;
      bottom: 0;
      color: var(--lime);
      opacity: 0;
    }

    #prvn-music.playing .particles span {
      animation: prvn-particle 4s linear infinite;
    }

    #prvn-music .particles span:nth-child(1) {
      left: 12%;
      animation-delay: 0s;
    }

    #prvn-music .particles span:nth-child(2) {
      left: 32%;
      animation-delay: 1s;
    }

    #prvn-music .particles span:nth-child(3) {
      left: 68%;
      animation-delay: 2s;
    }

    #prvn-music .particles span:nth-child(4) {
      left: 87%;
      animation-delay: .5s;
    }

    #prvn-music .now-playing {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin: 12px 0;
    }

    #prvn-music .track-name {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: .8px;
    }

    #prvn-music .track-sub {
      font-size: 9px;
      color: #9ca89b;
      margin-top: 4px;
    }

    #prvn-music .status {
      font-size: 8px;
      color: #a7b49e;
      letter-spacing: .5px;
      white-space: nowrap;
    }

    #prvn-music .status-dot {
      display: inline-block;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #788574;
      margin-right: 4px;
    }

    #prvn-music.playing .status-dot {
      background: var(--lime);
      box-shadow: 0 0 8px var(--lime);
      animation: prvn-pulse 1s infinite;
    }

    #prvn-music .controls {
      display: flex;
      align-items: center;
      gap: 13px;
    }

    #prvn-music .play-button {
      width: 49px;
      height: 49px;
      flex-shrink: 0;
      position: relative;
      display: grid;
      place-items: center;
      border-radius: 50%;
      color: #15200d;
      font-size: 20px;
      font-weight: 900;
      background: linear-gradient(145deg,#e2ff9b,#a5e33b);
      box-shadow: 0 0 20px rgba(183,239,69,.35);
      transition: transform .25s,box-shadow .25s;
    }

    #prvn-music .play-button:hover {
      transform: scale(1.1);
      box-shadow: 0 0 32px rgba(183,239,69,.6);
    }

    #prvn-music .play-button:active {
      transform: scale(.92);
    }

    #prvn-music .ripple {
      position: absolute;
      inset: 0;
      border: 2px solid var(--lime);
      border-radius: 50%;
      animation: prvn-ripple .7s forwards;
      pointer-events: none;
    }

    #prvn-music .volume-area {
      flex: 1;
      min-width: 0;
    }

    #prvn-music .volume-heading {
      display: flex;
      justify-content: space-between;
      font-size: 9px;
      letter-spacing: .8px;
      color: #a6b0a5;
      margin-bottom: 9px;
    }

    #prvn-music .volume-value {
      color: var(--lime);
      font-weight: 800;
    }

    #prvn-music input[type=range] {
      display: block;
      width: 100%;
      height: 5px;
      margin: 0;
      accent-color: var(--lime);
      cursor: pointer;
    }

    #prvn-music .error-message {
      display: none;
      color: #ff9e92;
      font-size: 10px;
      margin-top: 10px;
      line-height: 1.5;
    }

    #prvn-music.error .error-message {
      display: block;
    }

    #prvn-music .extra-panel {
      display: none;
      margin-top: 14px;
      padding-top: 13px;
      border-top: 1px solid rgba(255,255,255,.09);
    }

    #prvn-music.expanded .extra-panel {
      display: block;
      animation: prvn-enter .35s ease;
    }

    #prvn-music .extra-title {
      font-size: 9px;
      color: #aab6a8;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }

    #prvn-music .extra-info {
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: #d4e1d1;
    }

    #prvn-music .footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid rgba(255,255,255,.08);
      padding-top: 12px;
      margin-top: 14px;
      font-size: 9px;
      color: #8f9b8e;
      letter-spacing: .6px;
    }

    #prvn-music .footer-brand {
      color: var(--lime);
      font-weight: 900;
    }

    #prvn-music-launcher {
      position: fixed;
      left: 22px;
      bottom: 22px;
      z-index: 999998;
      display: none;
      place-items: center;
      width: 54px;
      height: 54px;
      border-radius: 50%;
      color: #b7ef45;
      background: #17251b;
      border: 1px solid rgba(183,239,69,.55);
      box-shadow: 0 0 25px rgba(183,239,69,.3);
      font-size: 24px;
      cursor: pointer;
      animation: prvn-glow 3s infinite;
    }

    #prvn-music-launcher.visible {
      display: grid;
      animation: prvn-enter .4s ease;
    }
/* SMALL FLOATING MUSIC MODE */
#prvn-music {
  display: none;
}

#prvn-music-launcher {
  display: grid;
  width: 42px;
  height: 42px;
  left: 16px;
  bottom: 16px;
  font-size: 19px;
}

#prvn-music-launcher.visible {
  display: grid;
}
    @media(max-width:480px) {
      #prvn-music {
        left: 12px;
        bottom: 12px;
        width: min(190px,calc(100vw - 24px));
        padding: 14px;
      }

      #prvn-music-launcher {
        left: 14px;
        bottom: 14px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #prvn-music,
      #prvn-music *,
      #prvn-music-launcher {
        animation: none !important;
        transition: none !important;
      }
    }
  `;

  document.head.appendChild(style);

  // ==========================================
  // PLAYER HTML
  // ==========================================

  const player = document.createElement("div");
  player.id = "prvn-music";

  const bars = Array.from(
    { length: CONFIG.equalizerBars },
    (_, i) =>
      `<span style="--bar-height:${7 + (i * 7) % 20}px"></span>`
  ).join("");

  player.innerHTML = `
    <div class="top">
      <div class="brand-icon">♫</div>

      <div class="brand-info">
        <div class="brand-name">PRVN AUDIO</div>
        <div class="brand-sub">Premium Focus Experience</div>
      </div>

      <button class="icon-button expand"
        type="button"
        aria-label="Expand player">⌃</button>

      <button class="icon-button minimize"
        type="button"
        aria-label="Minimize player">×</button>
    </div>

    <div class="visual">
      <canvas class="visualizer"></canvas>
      <div class="vinyl"></div>

      <div class="particles">
        <span>♫</span>
        <span>✦</span>
        <span>♪</span>
        <span>✧</span>
      </div>

      <div class="equalizer">${bars}</div>
    </div>

    <div class="now-playing">
      <div>
        <div class="track-name">CORPORATE FOCUS</div>
        <div class="track-sub">Instrumental • PRVN</div>
      </div>

      <div class="status">
        <span class="status-dot"></span>
        <span class="status-text">READY</span>
      </div>
    </div>

    <div class="controls">
      <button class="play-button"
        type="button"
        aria-label="Play music">▶</button>

      <div class="volume-area">
        <div class="volume-heading">
          <span>VOLUME</span>
          <span class="volume-value">20%</span>
        </div>

        <input class="volume"
          type="range"
          min="0"
          max="100"
          value="${Math.round(audio.volume * 100)}"
          aria-label="Music volume">
      </div>
    </div>

    <div class="error-message"></div>

    <div class="extra-panel">
      <div class="extra-title">AUDIO EXPERIENCE</div>
      <div class="extra-info">
        <span>Audio Visualizer</span>
        <span>PRVN ULTRA</span>
      </div>
    </div>

    <div class="footer">
      <span class="footer-status">READY TO PLAY</span>
      <span class="footer-brand">✦ PRVN</span>
    </div>
  `;

  const launcher = document.createElement("button");
  launcher.id = "prvn-music-launcher";
  launcher.type = "button";
  launcher.textContent = "♫";
  launcher.setAttribute("aria-label", "Open music player");

  document.body.appendChild(player);
  document.body.appendChild(launcher);

  // ==========================================
  // ELEMENT REFERENCES
  // ==========================================

  const $ = selector => player.querySelector(selector);

  const playButton = $(".play-button");
  const volume = $(".volume");
  const volumeValue = $(".volume-value");
  const status = $(".status-text");
  const footer = $(".footer-status");
  const canvas = $(".visualizer");

  const ctx = canvas.getContext
    ? canvas.getContext("2d")
    : null;

  // ==========================================
  // AUDIO VISUALIZER
  // ==========================================

  let audioContext = null;
  let analyser = null;
  let source = null;
  let frequencyData = null;
  let animationFrame = null;
  let visualizerReady = false;

  function setupVisualizer() {
    if (visualizerReady) return;

    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    try {
      audioContext = new AudioContextClass();

      analyser = audioContext.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.82;

      source = audioContext.createMediaElementSource(audio);

      source.connect(analyser);
      analyser.connect(audioContext.destination);

      frequencyData = new Uint8Array(
        analyser.frequencyBinCount
      );

      visualizerReady = true;

    } catch (error) {
      console.warn(
        "PRVN visualizer unavailable:",
        error
      );
    }
  }

  function drawVisualizer() {
    if (!analyser || !frequencyData || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    if (
      canvas.width !== Math.round(rect.width * dpr) ||
      canvas.height !== Math.round(rect.height * dpr)
    ) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const width = rect.width;
    const height = rect.height;

    analyser.getByteFrequencyData(frequencyData);
    ctx.clearRect(0, 0, width, height);

    const count = 22;
    const barWidth = 3;
    const gap = 4;
    const total = count * (barWidth + gap);
    const start = (width - total) / 2;

    for (let i = 0; i < count; i++) {
      const value = frequencyData[i] / 255;
      const barHeight = Math.max(2, value * 35);

      const x = start + i * (barWidth + gap);
      const y = height - 4 - barHeight;

      const gradient = ctx.createLinearGradient(
        0, y, 0, height
      );

      gradient.addColorStop(0, "#e1ff9d");
      gradient.addColorStop(1, "#81bd32");

      ctx.fillStyle = gradient;
      ctx.shadowBlur = 9;
      ctx.shadowColor = "rgba(183,239,69,.5)";

      ctx.beginPath();

      if (ctx.roundRect) {
        ctx.roundRect(
          x, y, barWidth, barHeight, 4
        );
      } else {
        ctx.rect(
          x, y, barWidth, barHeight
        );
      }

      ctx.fill();
    }

    ctx.shadowBlur = 0;

    animationFrame = requestAnimationFrame(
      drawVisualizer
    );
  }

  function stopVisualizer() {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }

    if (ctx) {
      ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );
    }
  }

  // ==========================================
  // UPDATE PLAYER
  // ==========================================

  function update() {
    const playing = !audio.paused;

    player.classList.toggle("playing", playing);

    playButton.textContent = playing ? "Ⅱ" : "▶";

    playButton.setAttribute(
      "aria-label",
      playing ? "Pause music" : "Play music"
    );

    status.textContent = playing
      ? "NOW PLAYING"
      : "READY";

    footer.textContent = playing
      ? "MUSIC ACTIVE"
      : "READY TO PLAY";

    if (playing && analyser && !animationFrame) {
      drawVisualizer();
    }

    if (!playing) {
      stopVisualizer();
    }
  }

  function showError(message) {
    player.classList.add("error");
    $(".error-message").textContent = message;
    status.textContent = "AUDIO ERROR";
    footer.textContent = "CHECK AUDIO FILE";
  }

  // ==========================================
  // PLAY / PAUSE
  // ==========================================

  async function toggleMusic() {
    player.classList.remove("error");
    $(".error-message").textContent = "";

    if (!audio.paused) {
      audio.pause();
      save(CONFIG.enabledKey, "false");
      update();
      return;
    }

    try {
      setupVisualizer();

      if (
        audioContext &&
        audioContext.state === "suspended"
      ) {
        await audioContext.resume();
      }

      await audio.play();

      save(CONFIG.enabledKey, "true");

    } catch (error) {
      console.error(
        "PRVN music playback error:",
        error
      );

      showError(
        "Unable to play. Check corporate.mp3 and try again."
      );
    }

    update();
  }

  playButton.addEventListener("click", () => {
    const ripple = document.createElement("span");
    ripple.className = "ripple";

    playButton.appendChild(ripple);

    setTimeout(() => ripple.remove(), 750);

    toggleMusic();
  });

  // ==========================================
  // VOLUME CONTROL
  // ==========================================

  volume.addEventListener("input", () => {
    const value = Number(volume.value);

    audio.volume = value / 100;

    volumeValue.textContent = value + "%";

    save(CONFIG.volumeKey, value);
  });

  // ==========================================
  // EXPAND / COLLAPSE
  // ==========================================

  const expandButton = $(".expand");

  expandButton.addEventListener("click", () => {
    const expanded =
      player.classList.toggle("expanded");

    expandButton.textContent =
      expanded ? "⌄" : "⌃";

    expandButton.setAttribute(
      "aria-label",
      expanded ? "Collapse player" : "Expand player"
    );
  });

  // ==========================================
  // MINIMIZE / RESTORE
  // ==========================================

  $(".minimize").addEventListener("click", () => {
    player.style.display = "none";
    launcher.classList.add("visible");
  });

  launcher.addEventListener("click", () => {
    player.style.display = "block";
    launcher.classList.remove("visible");
  });

  // ==========================================
  // AUDIO EVENTS
  // ==========================================

  audio.addEventListener("play", update);
  audio.addEventListener("pause", update);
  audio.addEventListener("ended", update);

  audio.addEventListener("error", () => {
    showError(
      "Audio file unavailable. Check /assets/music/corporate.mp3"
    );
    update();
  });

  audio.addEventListener("canplay", () => {
    player.classList.remove("error");
  });

  // ==========================================
  // INITIAL SETTINGS
  // ==========================================

  volumeValue.textContent =
    Math.round(audio.volume * 100) + "%";

  volume.value =
    Math.round(audio.volume * 100);
  update();

  // Start with compact floating music button
  player.style.display = "none";
  launcher.classList.add("visible");

  // No automatic playback.
  // Visitors must click Play.

  console.log(
    "PRVN ULTRA MUSIC PLAYER initialized successfully."
  );
})();
