

(() => {
  const MUSIC_FILE = "/assets/music/corporate.mp3";
  const STORAGE_KEY = "prvnMusicEnabled";

  const audio = new Audio(MUSIC_FILE);
  audio.loop = true;
  audio.volume = 0.2;
  audio.preload = "auto";

  const player = document.createElement("button");
  player.type = "button";
  player.textContent = "♫ Play Music";

  Object.assign(player.style, {
    position: "fixed",
    left: "22px",
    bottom: "22px",
    zIndex: "9999",
    padding: "12px 18px",
    borderRadius: "30px",
    border: "1px solid #b7ef45",
    background: "#151515",
    color: "#b7ef45",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
  });

  document.body.appendChild(player);

  function updateButton() {
    player.textContent = audio.paused ? "♫ Play Music" : "Ⅱ Pause Music";
  }

  player.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        localStorage.setItem(STORAGE_KEY, "true");
      } catch (error) {
        player.textContent = "Music unavailable";
        console.error("Music playback failed:", error);
      }
    } else {
      audio.pause();
      try {
        localStorage.setItem(STORAGE_KEY, "false");
      } catch (error) {}
    }

    updateButton();
  });

  audio.addEventListener("play", updateButton);
  audio.addEventListener("pause", updateButton);
})();
