
(() => {
  const audio = new Audio("/assets/music/corporate.mp3");
  const STORAGE_KEY = "prvnMusicEnabled";

  audio.loop = true;
  audio.volume = 0.2;
  audio.preload = "auto";

  // MUSIC PLAYER DESIGN
  const style = document.createElement("style");

  style.textContent = `
    #prvn-music {
      position: fixed;
      left: 22px;
      bottom: 22px;
      z-index: 9999;
      width: 170px;
      padding: 14px;
      border: 1px solid rgba(183,239,69,.3);
      border-radius: 18px;
      background: rgba(19,23,20,.94);
      color: #f5f5f5;
      box-shadow: 0 10px 35px rgba(0,0,0,.25);
      backdrop-filter: blur(14px);
      font-family: inherit;
      transition: .25s ease;
    }

    #prvn-music .music-top {
      display: flex;
      align-items: center;
      gap: 11px;
    }

    #prvn-music .music-icon {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      display: grid;
      place-items: center;
      background: rgba(183,239,69,.13);
      color: #b7ef45;
      font-size: 21px;
    }

    #prvn-music .music-name {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: .7px;
    }

    #prvn-music .music-sub {
      color: #a5aaa3;
      font-size: 10px;
      margin-top: 4px;
    }

    #prvn-music .music-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 13px;
    }

    #prvn-music button {
      border: 0;
      cursor: pointer;
      font: inherit;
    }

    #prvn-music .play-button {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: #b7ef45;
      color: #17200d;
      font-size: 17px;
      font-weight: 800;
    }

    #prvn-music .volume {
      width: 75px;
      accent-color: #b7ef45;
      cursor: pointer;
    }

    #prvn-music .music-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 10px;
      color: #a5aaa3;
      font-size: 10px;
    }

    #prvn-music .waves {
      display: flex;
      gap: 3px;
      align-items: center;
      height: 18px;
    }

    #prvn-music .waves span {
      width: 3px;
      height: 5px;
      border-radius: 5px;
      background: #b7ef45;
    }

    #prvn-music.playing .waves span {
      animation: prvn-wave .65s ease-in-out infinite alternate;
    }

    #prvn-music.playing .waves span:nth-child(2) {
      animation-delay: .15s;
    }

    #prvn-music.playing .waves span:nth-child(3) {
      animation-delay: .3s;
    }

    #prvn-music.playing .waves span:nth-child(4) {
      animation-delay: .1s;
    }

    @keyframes prvn-wave {
      from { height: 4px; }
      to { height: 17px; }
    }

    #prvn-music .close-music {
      position: absolute;
      top: 7px;
      right: 9px;
      background: transparent;
      color: #a5aaa3;
      font-size: 17px;
      cursor: pointer;
    }

    #prvn-music .close-music:hover {
      color: #b7ef45;
    }

    @media(max-width:480px) {
      #prvn-music {
        left: 12px;
        bottom: 12px;
        width: 170px;
        padding: 11px;
      }
    }
  `;

  document.head.appendChild(style);

  // PLAYER HTML
  const player = document.createElement("div");
  player.id = "prvn-music";

  player.innerHTML = `
    <div class="music-top">
      <div class="music-icon">♫</div>

      <div style="flex:1">
        <div class="music-name">FOCUS MODE</div>
        <div class="music-sub">Corporate Instrumental</div>
      </div>

      <div class="waves" aria-label="Music visualizer">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <button class="close-music" aria-label="Close music player">×</button>
    </div>

    <div class="music-controls">
      <button class="play-button" aria-label="Play music">▶</button>

      <label style="font-size:11px;color:#a5aaa3">VOL</label>

      <input
        class="volume"
        type="range"
        min="0"
        max="100"
        value="20"
        aria-label="Volume"
      >
    </div>

    <div class="music-bottom">
      <span class="status">READY TO PLAY</span>
      <span>♫ PRVN</span>
    </div>
  `;

  document.body.appendChild(player);

  // PLAYER CONTROLS
  const playButton = player.querySelector(".play-button");
  const volume = player.querySelector(".volume");
  const status = player.querySelector(".status");

  function update() {
    const playing = !audio.paused;

    player.classList.toggle("playing", playing);

    playButton.textContent = playing ? "Ⅱ" : "▶";

    playButton.setAttribute(
      "aria-label",
      playing ? "Pause music" : "Play music"
    );

    status.textContent = playing ? "NOW PLAYING" : "READY TO PLAY";
  }

  // PLAY / PAUSE
  playButton.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();

        try {
          localStorage.setItem(STORAGE_KEY, "true");
        } catch (e) {}

      } catch (error) {
        status.textContent = "CHECK MUSIC FILE";
        console.error("Music playback failed:", error);
      }

    } else {
      audio.pause();

      try {
        localStorage.setItem(STORAGE_KEY, "false");
      } catch (e) {}
    }

    update();
  });

  // VOLUME CONTROL
  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value) / 100;
  });

  // CLOSE PLAYER
  player.querySelector(".close-music").addEventListener("click", () => {
    audio.pause();
    player.remove();
  });

  // AUDIO EVENTS
  audio.addEventListener("play", update);
  audio.addEventListener("pause", update);
  audio.addEventListener("ended", update);

  update();

})();
