
/* PRVN CINEMATIC INTRO — v1.0 */

(() => {
  "use strict";

  const intro = document.getElementById("prvn-intro");

  if (!intro || intro.dataset.initialized) return;

  intro.dataset.initialized = "true";

  const skip = intro.querySelector(".prvn-skip");
  const duration = 5500;

  let finished = false;

  function closeIntro() {
    if (finished) return;

    finished = true;
    intro.classList.add("is-hidden");

    document.body.classList.remove("prvn-intro-active");

    setTimeout(() => {
      intro.remove();
    }, 1000);
  }

  skip.addEventListener("click", closeIntro);

  document.body.classList.add("prvn-intro-active");

  const particleCount = 35;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("span");

    particle.className = "prvn-particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 4 + "s";
    particle.style.animationDuration =
      (3 + Math.random() * 4) + "s";

    intro.appendChild(particle);
  }

  setTimeout(closeIntro, duration);

})();
