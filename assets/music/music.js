

const music = document.getElementById("backgroundMusic");
const button = document.getElementById("musicToggle");

music.volume = 0.2;

let musicEnabled =
  localStorage.getItem("portfolioMusic") !== "off";

function updateButton() {
  const playing = !music.paused;

  button.textContent = playing
    ? "♫ Music: ON"
    : "♫ Music: OFF";

  button.setAttribute("aria-pressed", playing);
}

async function playMusic() {
  try {
    await music.play();
    updateButton();
  } catch (error) {
    button.textContent = "♫ Tap to Play";
    button.setAttribute("aria-pressed", "false");
  }
}

// Attempt autoplay when website opens
if (musicEnabled) {
  playMusic();
} else {
  music.pause();
  updateButton();
}

// ON / OFF button
button.addEventListener("click", async () => {
  if (music.paused) {
    musicEnabled = true;
    localStorage.setItem("portfolioMusic", "on");
    await playMusic();
  } else {
    musicEnabled = false;
    localStorage.setItem("portfolioMusic", "off");
    music.pause();
    updateButton();
  }
});

music.addEventListener("play", updateButton);
music.addEventListener("pause", updateButton);
