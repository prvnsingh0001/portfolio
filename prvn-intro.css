
/* =========================================
   PRVN CINEMATIC INTRO
   ========================================= */

#prvn-intro {
  position: fixed;
  inset: 0;
  z-index: 999999;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 45%,
      #142d50 0%, #09172b 42%, #030812 100%);
  color: #fff;
  font-family: Arial, sans-serif;
  opacity: 1;
  visibility: visible;
  transition:
    opacity 0.9s ease,
    visibility 0.9s ease;
}

#prvn-intro.is-hidden {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

#prvn-intro * {
  box-sizing: border-box;
}

.prvn-intro-glow {
  position: absolute;
  width: 350px;
  height: 350px;
  border-radius: 50%;
  background: #168cff;
  filter: blur(110px);
  opacity: .17;
  animation: prvnGlow 3s ease-in-out infinite alternate;
}

.prvn-intro-grid {
  position: absolute;
  inset: -50%;
  background-image:
    linear-gradient(#5daaff12 1px, transparent 1px),
    linear-gradient(90deg, #5daaff12 1px, transparent 1px);
  background-size: 55px 55px;
  transform: perspective(500px) rotateX(55deg);
  animation: prvnGrid 8s linear infinite;
  mask-image: linear-gradient(transparent, black, transparent);
}

.prvn-orbit {
  position: absolute;
  width: 290px;
  height: 290px;
  border: 1px solid #65b5ff25;
  border-radius: 50%;
  animation: prvnRotate 12s linear infinite;
}

.prvn-orbit::before,
.prvn-orbit::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  border: 1px solid #65b5ff35;
}

.prvn-orbit::before {
  inset: 22px;
}

.prvn-orbit::after {
  inset: 48px;
}

.prvn-orbit-two {
  width: 350px;
  height: 180px;
  transform: rotate(-35deg);
  animation-direction: reverse;
}

.prvn-intro-content {
  position: relative;
  z-index: 2;
  width: 90%;
  max-width: 600px;
  text-align: center;
  animation: prvnAppear 1.2s ease both;
}

.prvn-logo {
  font-size: clamp(65px, 15vw, 115px);
  font-weight: 900;
  letter-spacing: 12px;
  line-height: 1.2;
  background: linear-gradient(
    120deg, #fff 10%, #77bdff 45%, #fff 75%
  );
  background-size: 200% auto;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 25px #168cff65);
  animation: prvnShine 3s linear infinite;
}

.prvn-line {
  width: 0;
  height: 2px;
  margin: 15px auto 22px;
  background: linear-gradient(90deg, transparent, #58b5ff, transparent);
  animation: prvnLine 1.2s ease .7s forwards;
}

.prvn-tagline {
  color: #d5e9ff;
  font-size: clamp(10px, 2.5vw, 14px);
  letter-spacing: 4px;
  text-transform: uppercase;
  opacity: 0;
  animation: prvnText 1s ease 1.3s forwards;
}

.prvn-caption {
  margin-top: 45px;
  color: #8caacb;
  font-size: 10px;
  letter-spacing: 4px;
}

.prvn-progress {
  width: min(270px, 75%);
  height: 3px;
  margin: 15px auto 0;
  overflow: hidden;
  background: #ffffff20;
  border-radius: 10px;
}

.prvn-progress span {
  display: block;
  width: 0;
  height: 100%;
  background: linear-gradient(90deg, #287cff, #8be1ff);
  box-shadow: 0 0 15px #43aaff;
  animation: prvnLoading 5.5s linear forwards;
}

.prvn-skip {
  position: absolute;
  z-index: 5;
  bottom: 35px;
  right: 35px;
  padding: 11px 20px;
  border: 1px solid #8ac5ff55;
  border-radius: 30px;
  color: #d7ebff;
  background: #ffffff0b;
  font-size: 11px;
  letter-spacing: 2px;
  cursor: pointer;
  transition: .3s;
}

.prvn-skip:hover {
  background: #258aff35;
  border-color: #8ac5ff;
  transform: translateY(-3px);
}

.prvn-particle {
  position: absolute;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #8bd0ff;
  box-shadow: 0 0 10px #48aaff;
  animation: prvnFloat 5s ease-in-out infinite alternate;
}

@keyframes prvnGlow {
  to { transform: scale(1.5); opacity: .3; }
}

@keyframes prvnGrid {
  to { transform: perspective(500px) rotateX(55deg) translateY(55px); }
}

@keyframes prvnRotate {
  to { transform: rotate(360deg); }
}

@keyframes prvnAppear {
  from { opacity: 0; transform: translateY(25px) scale(.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes prvnShine {
  to { background-position: 200% center; }
}

@keyframes prvnLine {
  to { width: 180px; }
}

@keyframes prvnText {
  to { opacity: 1; transform: translateY(0); }
}

@keyframes prvnLoading {
  to { width: 100%; }
}

@keyframes prvnFloat {
  from { transform: translate(0, 0); opacity: .2; }
  to { transform: translate(35px, -55px); opacity: 1; }
}

@media(max-width:600px) {
  .prvn-orbit { width: 230px; height: 230px; }
  .prvn-orbit-two { width: 270px; height: 140px; }
  .prvn-skip { right: 20px; bottom: 22px; }
  .prvn-tagline { letter-spacing: 2px; }
}

@media(prefers-reduced-motion:reduce) {
  #prvn-intro *, #prvn-intro *::before,
  #prvn-intro *::after {
    animation-duration: .01ms !important;
  }
}
