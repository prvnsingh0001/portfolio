
(() => {
  "use strict";

  // PRVN MINI MUSIC PLAYER
  if (window.__PRVN_MINI_MUSIC__) return;
  window.__PRVN_MINI_MUSIC__ = true;

  const AUDIO_URL = "/assets/music/corporate.mp3";

  const audio = new Audio(AUDIO_URL);
  audio.loop = true;
  audio.preload = "none";
  audio.volume = 0.20;

  // Remove previous player if present
  document.getElementById("prvn-mini-style")?.remove();
  document.getElementById("prvn-mini-widget")?.remove();

  const style = document.createElement("style");
  style.id = "prvn-mini-style";

  style.textContent = `
    #prvn-mini-widget,
    #prvn-mini-widget * {
      box-sizing: border-box;
    }

    #prvn-mini-widget {
      position: fixed;
      left: 15px;
      bottom: 15px;
      z-index: 999999;
      font-family: Arial, sans-serif;
    }

    /* TINY FLOATING BUTTON */

    #prvn-mini-toggle {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 1px solid rgba(183,239,69,.65);
      background: #142119;
      color: #b7ef45;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 0 15px rgba(183,239,69,.25);
      transition: transform .3s, box-shadow .3s;
      position: relative;
    }

    #prvn-mini-toggle:hover {
      transform: scale(1.12);
      box-shadow: 0 0 23px rgba(183,239,69,.55);
    }

    #prvn-mini-toggle::before {
      content: "";
      position: absolute;
      inset: -4px;
      border: 1px solid rgba(183,239,69,.45);
      border-radius: 50%;
      animation: prvn-ring 2.5s infinite;
    }

    @keyframes prvn-ring {
      0% { transform: scale(.85); opacity: .8; }
      100% { transform: scale(1.55); opacity: 0; }
    }

    .prvn-mini-bars {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 2px;
      height: 17px;
    }

    .prvn-mini-bars span {
      display: block;
      width: 2px;
      height: 5px;
      border-radius: 4px;
      background: #b7ef45;
    }

    #prvn-mini-widget.is-playing .prvn-mini-bars span {
      animation: prvn-equalize .65s ease-in-out infinite alternate;
    }

    .prvn-mini-bars span:nth-child(2) { animation-delay: .2s; }
    .prvn-mini-bars span:nth-child(3) { animation-delay: .4s; }
    .prvn-mini-bars span:nth-child(4) { animation-delay: .15s; }
    .prvn-mini-bars span:nth-child(5) { animation-delay: .3s; }

    @keyframes prvn-equalize {
      from { height: 3px; }
      to { height: 16px; }
    }

    /* SMALL CONTROL PANEL */

    #prvn-mini-panel {
      position: absolute;
      left: 0;
      bottom: 50px;
      width: 215px;
      padding: 13px;
      border-radius: 15px;
      color: white;
      background: rgba(12,20,17,.97);
      border: 1px solid rgba(183,239,69,.35);
      box-shadow: 0 12px 40px rgba(0,0,0,.4);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);

      opacity: 0;
      visibility: hidden;
      transform: translateY(10px) scale(.95);
      transform-origin: bottom left;
      transition: .25s ease;
    }

    #prvn-mini-widget.panel-open #prvn-mini-panel {
      opacity: 1;
      visibility: visible;
      transform: translateY(0) scale(1);
    }

    .prvn-mini-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }

    .prvn-mini-title {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.5px;
      color: #b7ef45;
    }

    #prvn-mini-close {
      border: 0;
      background: transparent;
      color: #aab5a9;
      font-size: 19px;
      cursor: pointer;
    }

    .prvn-mini-track {
      font-size: 11px;
      font-weight: 700;
      margin-bottom: 4px;
    }

    .prvn-mini-sub {
      font-size: 9px;
      color: #94a394;
      margin-bottom: 13px;
    }

    .prvn-mini-controls {
      display: flex;
      align-items: center;
      gap: 11px;
    }

    #prvn-mini-play {
      width: 35px;
      height: 35px;
      flex-shrink: 0;
      border: 0;
      border-radius: 50%;
      background: linear-gradient(135deg,#e3ff9d,#a5e33b);
      color: #17210e;
      font-size: 15px;
      font-weight: bold;
      cursor: pointer;
      box-shadow: 0 0 13px rgba(183,239,69,.25);
    }

    .prvn-mini-volume {
      flex: 1;
      min-width: 0;
    }

    .prvn-mini-volume-label {
      display: flex;
      justify-content: space-between;
      font-size: 9px;
      color: #aab5a9;
      margin-bottom: 7px;
    }

    #prvn-mini-volume {
      width: 100%;
      height: 4px;
      margin: 0;
      accent-color: #b7ef45;
      cursor: pointer;
    }

    #prvn-mini-status {
      font-size: 9px;
      color: #9ba99a;
      margin-top: 12px;
    }

    #prvn-mini-widget.is-playing #prvn-mini-status {
      color: #b7ef45;
    }

    @media(max-width:480px) {
      #prvn-mini-widget {
        left: 12px;
        bottom: 12px;
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #prvn-mini-widget *,
      #prvn-mini-widget *::before {
        animation: none !important;
        transition: none !important;
      }
    }
  `;

  document.head.appendChild(style);

  // CREATE PLAYER

  const widget = document.createElement("div");
  widget.id = "prvn-mini-widget";

  widget.innerHTML = `
    <div id="prvn-mini-panel">
      <div class="prvn-mini-header">
        <span class="prvn-mini-title">PRVN AUDIO</span>
        <button id="prvn-mini-close" aria-label="Close">×</button>
      </div>

      <div class="prvn-mini-track">CORPORATE FOCUS</div>
      <div class="prvn-mini-sub">Instrumental • Premium Audio</div>

      <div class="prvn-mini-controls">
        <button id="prvn-mini-play" aria-label="Play music">▶</button>

        <div class="prvn-mini-volume">
          <div class="prvn-mini-volume-label">
            <span>VOLUME</span>
            <span id="prvn-mini-volume-value">20%</span>
          </div>
          <input id="prvn-mini-volume"
                 type="range"
                 min="0"
                 max="100"
                 value="20"
                 aria-label="Volume">
        </div>
      </div>

      <div id="prvn-mini-status">● READY TO PLAY</div>
    </div>

    <button id="prvn-mini-toggle" aria-label="Open music player">
      <span class="prvn-mini-bars">
        <span></span><span></span><span></span>
        <span></span><span></span>
      </span>
    </button>
  `;

  document.body.appendChild(widget);

  const toggle = widget.querySelector("#prvn-mini-toggle");
  const close = widget.querySelector("#prvn-mini-close");
  const play = widget.querySelector("#prvn-mini-play");
  const volume = widget.querySelector("#prvn-mini-volume");
  const volumeValue = widget.querySelector("#prvn-mini-volume-value");
  const status = widget.querySelector("#prvn-mini-status");

  // OPEN / CLOSE PANEL

  toggle.addEventListener("click", () => {
    widget.classList.toggle("panel-open");
  });

  close.addEventListener("click", () => {
    widget.classList.remove("panel-open");
  });

  // PLAY / PAUSE

  play.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        status.textContent = "● AUDIO FILE ERROR";
        console.error("PRVN audio error:", error);
      }
    } else {
      audio.pause();
    }
  });

  function updatePlayer() {
    const playing = !audio.paused;

    widget.classList.toggle("is-playing", playing);
    play.textContent = playing ? "Ⅱ" : "▶";
    play.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    status.textContent = playing ? "● MUSIC PLAYING" : "● READY TO PLAY";
  }

  audio.addEventListener("play", updatePlayer);
  audio.addEventListener("pause", updatePlayer);
  audio.addEventListener("ended", updatePlayer);

  audio.addEventListener("error", () => {
    status.textContent = "● AUDIO FILE UNAVAILABLE";
  });

  // VOLUME

  volume.addEventListener("input", () => {
    const value = Number(volume.value);
    audio.volume = value / 100;
    volumeValue.textContent = value + "%";
  });

  // INITIAL STATE

  updatePlayer();

  console.log("PRVN MINI MUSIC PLAYER loaded.");
})();
