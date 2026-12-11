```javascript
(() => {
  "use strict";

  function startPRVNIntro() {
    const intro = document.getElementById("prvn-intro");

    if (!intro) {
      document.documentElement.classList.remove("prvn-loading");
      document.body.classList.remove("prvn-intro-active");
      return;
    }

    function closeIntro() {
      if (intro.classList.contains("prvn-intro-hidden")) return;

      intro.classList.add("prvn-intro-hidden");
      document.body.classList.remove("prvn-intro-active");
      document.documentElement.classList.remove("prvn-loading");

      setTimeout(() => {
        intro.remove();
      }, 900);
    }

    document.body.classList.add("prvn-intro-active");

    const skip = intro.querySelector(".prvn-skip");

    if (skip) {
      skip.addEventListener("click", closeIntro);
    }

    setTimeout(closeIntro, 5500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startPRVNIntro);
  } else {
    startPRVNIntro();
  }
})();
```
