```css
/* =========================================
   PRVN CINEMATIC WEBSITE INTRO
   Full replacement CSS
========================================= */

*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  min-height: 100%;
  overflow-x: hidden;
}

/* Prevent scrolling while intro is active */
html.prvn-loading,
body.prvn-intro-active {
  overflow: hidden !important;
}

/* Main intro screen */
#prvn-intro {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  margin: 0;
  padding: 0;
  border: none;
  outline: none;
  z-index: 999999;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(circle at 50% 45%, #172b49 0%, #091426 45%, #030711 100%);
  color: #ffffff;
  opacity: 1;
  visibility: visible;
  transition: opacity 0.8s ease, visibility 0.8s ease;
}

/* Hide intro after animation */
#prvn-intro.prvn-intro-hidden {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

/* Background glow */
.prvn-intro-glow {
  position: absolute;
  width: 650px;
  height: 650px;
  max-width: 90vw;
  max-height: 90vw;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(66, 153, 225, 0.24),
    rgba(66, 153, 225, 0.04) 45%,
    transparent 70%
  );
  filter: blur(15px);
  animation: prvnGlow 4s ease-in-out infinite alternate;
}

/* Background grid */
.prvn-intro-grid {
  position: absolute;
  inset: 0;
  opacity: 0.13;
  background-image:
    linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px);
  background-size: 55px 55px;
  mask-image: radial-gradient(ellipse at center, black, transparent 75%);
  animation: prvnGrid 20s linear infinite;
}

/* Orbit circles */
.prvn-orbit {
  position: absolute;
  width: 390px;
  height: 390px;
  max-width: 80vw;
  max-height: 80vw;
  border: 1px solid rgba(125, 190, 255, 0.22);
  border-radius: 50%;
  animation: prvnOrbit 12s linear infinite;
}

.prvn-orbit::before,
.prvn-orbit::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(125, 190, 255, 0.15);
}

.prvn-orbit::before {
  inset: 25px;
}

.prvn-orbit::after {
  inset: 55px;
}

.prvn-orbit-two {
  width: 490px;
  height: 490px;
  border-style: dashed;
  opacity: 0.55;
  animation-direction: reverse;
  animation-duration: 22s;
}

/* Intro content */
.prvn-intro-content {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 25px;
  text-align: center;
  animation: prvnContentIn 1.2s ease both;
}

/* PRVN logo */
.prvn-logo {
  font-family: Arial, Helvetica, sans-serif;
  font-size: clamp(65px, 13vw, 130px);
  font-weight: 900;
  letter-spacing: 0.18em;
  padding-left: 0.18em;
  line-height: 1;
  color: #ffffff;
  text-shadow:
    0 0 15px rgba(255,255,255,.3),
    0 0 45px rgba(70,150,255,.45);
  animation: prvnLogo 2.5s ease-in-out infinite alternate;
}

/* Accent line */
.prvn-line {
  width: 0;
  height: 2px;
  margin: 27px auto 22px;
  background: linear-gradient(90deg, transparent, #66c5ff, #ffffff, #66c5ff, transparent);
  box-shadow: 0 0 18px rgba(102,197,255,.8);
  animation: prvnLine 1.5s ease 0.4s forwards;
}

/* Tagline */
.prvn-tagline {
  font-family: Arial, Helvetica, sans-serif;
  font-size: clamp(10px, 2vw, 14px);
  letter-spacing: 0.28em;
  color: #c5d9f1;
  animation: prvnTextIn 1s ease 0.7s both;
}

/* Loading caption */
.prvn-caption {
  margin-top: 48px;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 10px;
  letter-spacing: 0.3em;
  color: #8fa9c8;
  animation: prvnPulse 1.5s ease-in-out infinite;
}

/* Progress bar */
.prvn-progress {
  width: min(240px, 65vw);
  height: 2px;
  margin: 17px auto 0;
  background: rgba(255,255,255,.15);
  overflow: hidden;
  border-radius: 10px;
}

.prvn-progress span {
  display: block;
  width: 0;
  height: 100%;
  background: #75caff;
  box-shadow: 0 0 12px #75caff;
  animation: prvnProgress 5.5s linear forwards;
}

/* Skip button */
.prvn-skip {
  position: absolute;
  z-index: 5;
  right: 28px;
  bottom: 26px;
  padding: 12px 17px;
  border: 1px solid rgba(255,255,255,.3);
  border-radius: 30px;
  background: rgba(255,255,255,.07);
  color: #ffffff;
  font-size: 10px;
  letter-spacing: 0.15em;
  cursor: pointer;
  transition: background .3s ease, border-color .3s ease;
}

.prvn-skip:hover {
  background: rgba(255,255,255,.17);
  border-color: rgba(255,255,255,.7);
}

/* Animations */
@keyframes prvnGlow {
  from { transform: scale(.85); opacity: .65; }
  to { transform: scale(1.15); opacity: 1; }
}

@keyframes prvnGrid {
  from { transform: translateY(0); }
  to { transform: translateY(55px); }
}

@keyframes prvnOrbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes prvnContentIn {
  from { opacity: 0; transform: translateY(25px) scale(.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes prvnLogo {
  from { transform: scale(.98); }
  to { transform: scale(1.03); }
}

@keyframes prvnLine {
  from { width: 0; }
  to { width: min(260px, 65vw); }
}

@keyframes prvnTextIn {
  from { opacity: 0; letter-spacing: .5em; }
  to { opacity: 1; letter-spacing: .28em; }
}

@keyframes prvnPulse {
  0%, 100% { opacity: .45; }
  50% { opacity: 1; }
}

@keyframes prvnProgress {
  from { width: 0; }
  to { width: 100%; }
}

/* Mobile adjustments */
@media (max-width: 600px) {
  .prvn-orbit {
    width: 290px;
    height: 290px;
  }

  .prvn-orbit-two {
    width: 350px;
    height: 350px;
  }

  .prvn-skip {
    right: 18px;
    bottom: 18px;
  }
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  .prvn-intro-grid,
  .prvn-intro-glow,
  .prvn-orbit,
  .prvn-logo,
  .prvn-caption {
    animation: none;
  }
}
```
