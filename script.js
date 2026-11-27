document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. HAPPY BIRTHDAY MUSIC SYSTEM
  // ==========================================

  let audioCtx = null;
  let musicPlaying = false;
  let musicTimeout = null;

  const musicBtn = document.getElementById("music-toggle");
  const musicIcon = musicBtn.querySelector(".music-icon");

  const melody = [
    [262, 0.75],
    [262, 0.25],
    [294, 1],
    [262, 1],
    [349, 1],
    [330, 2],
    [262, 0.75],
    [262, 0.25],
    [294, 1],
    [262, 1],
    [392, 1],
    [349, 2],
    [262, 0.75],
    [262, 0.25],
    [523, 1],
    [440, 1],
    [349, 1],
    [330, 1],
    [294, 2],
    [466, 0.75],
    [466, 0.25],
    [440, 1],
    [349, 1],
    [392, 1],
    [349, 2],
  ];

  const BPM = 120;
  const beatDuration = 60 / BPM;

  function playNote(freq, startTime, duration) {
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    const vibrato = audioCtx.createOscillator();
    const vibratoGain = audioCtx.createGain();

    vibrato.frequency.setValueAtTime(5, startTime);
    vibratoGain.gain.setValueAtTime(2, startTime);

    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);

    vibrato.start(startTime);
    vibrato.stop(startTime + duration);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2000, startTime);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.15, startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.1, startTime + duration * 0.3);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration - 0.02);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  function playMelody() {
    if (!audioCtx || !musicPlaying) return;

    let currentTime = audioCtx.currentTime + 0.1;

    melody.forEach(([freq, beats]) => {
      const duration = beats * beatDuration;
      playNote(freq, currentTime, duration * 0.9);
      currentTime += duration;
    });

    const totalDuration =
      melody.reduce((sum, [, beats]) => sum + beats, 0) * beatDuration;

    musicTimeout = setTimeout(
      () => {
        if (musicPlaying) playMelody();
      },
      (totalDuration + 1.5) * 1000,
    );
  }

  function startMusic() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    if (musicPlaying) return;

    musicPlaying = true;
    musicBtn.classList.add("playing");
    musicIcon.textContent = "🎵";

    playMelody();
  }

  function stopMusic() {
    musicPlaying = false;
    musicBtn.classList.remove("playing");
    musicIcon.textContent = "🔇";

    clearTimeout(musicTimeout);
  }

  musicBtn.addEventListener("click", () => {
    musicPlaying ? stopMusic() : startMusic();
  });

  function autoStartMusic() {
    if (!musicPlaying) startMusic();

    ["click", "touchstart", "keydown"].forEach((event) => {
      document.removeEventListener(event, autoStartMusic);
    });
  }

  ["click", "touchstart", "keydown"].forEach((event) => {
    document.addEventListener(event, autoStartMusic);
  });

  // ==========================================
  // 2. NORTHERN LIGHTS AND STARS BACKGROUND
  // ==========================================

  const skyCanvas = document.getElementById("skyCanvas");
  const ctx = skyCanvas.getContext("2d");

  let width, height;
  let stars = [];
  let auroraWaves = [];

  function resizeCanvas() {
    width = skyCanvas.width = window.innerWidth;
    height = skyCanvas.height = window.innerHeight;
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  for (let i = 0; i < 120; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random(),
      speed: Math.random() * 0.02 + 0.005,
    });
  }

  for (let i = 0; i < 3; i++) {
    auroraWaves.push({
      yOffset: height * 0.3 + i * 120,
      amplitude: 40 + i * 20,
      frequency: 0.002 + i * 0.001,
      speed: 0.005 + i * 0.002,
      color: ["rgba(78,205,196,", "rgba(168,230,207,", "rgba(255,183,178,"][i],
    });
  }

  let time = 0;

  function animateSky() {
    ctx.clearRect(0, 0, width, height);

    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, "#0b0d19");
    bgGrad.addColorStop(0.5, "#151934");
    bgGrad.addColorStop(1, "#251e3e");

    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    stars.forEach((star) => {
      star.alpha += star.speed;

      if (star.alpha > 1 || star.alpha < 0.2) {
        star.speed = -star.speed;
      }

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${Math.abs(star.alpha)})`;
      ctx.fill();
    });

    time++;

    auroraWaves.forEach((wave, index) => {
      ctx.beginPath();
      ctx.moveTo(0, height);

      for (let x = 0; x <= width; x += 10) {
        const y =
          wave.yOffset +
          Math.sin(x * wave.frequency + time * wave.speed + index) *
            wave.amplitude +
          Math.cos(x * 0.001 - time * 0.003) * 30;

        ctx.lineTo(x, y);
      }

      ctx.lineTo(width, height);
      ctx.closePath();

      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, wave.color + "0.12)");
      gradient.addColorStop(1, wave.color + "0)");

      ctx.fillStyle = gradient;
      ctx.fill();
    });

    requestAnimationFrame(animateSky);
  }

  animateSky();

  // ==========================================
  // 3. SCREEN NAVIGATION
  // ==========================================

  const screens = document.querySelectorAll(".screen");

  function goToScreen(screenNumber) {
    screens.forEach((screen, index) => {
      screen.classList.toggle("active", index + 1 === screenNumber);
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  document.getElementById("intro-btn").addEventListener("click", () => {
    goToScreen(2);
  });

  document.getElementById("start-btn").addEventListener("click", () => {
    goToScreen(3);
  });

  // ==========================================
  // 4. GIFT ACCEPTANCE LOGIC
  // ==========================================

  const noBtn = document.getElementById("no-btn");
  const yesBtn = document.getElementById("yes-btn");
  const giftPromptText = document.getElementById("gift-prompt-text");

  let noClickCount = 0;

  const noMessages = [
    "Are you sure? 🥺",
    "Pretty please with cherry on top? 🍒",
    "You can't say no to this cuteness! 🥹",
    "Okay fine, yes! 💖",
  ];

  function openMemoryGallery() {
    goToScreen(4);
    initPetalRain();
  }

  yesBtn.addEventListener("click", openMemoryGallery);

  noBtn.addEventListener("click", () => {
    noClickCount++;

    if (noClickCount < noMessages.length) {
      noBtn.textContent = noMessages[noClickCount - 1];
      yesBtn.style.transform = `scale(${1 + noClickCount * 0.1})`;
    } else {
      noBtn.textContent = "Okay fine, yes! 💖";
      noBtn.style.background = "var(--sunset-berry)";
      noBtn.style.color = "var(--white)";

      noBtn.replaceWith(noBtn.cloneNode(true));

      document
        .getElementById("no-btn")
        .addEventListener("click", openMemoryGallery);
    }
  });

  // ==========================================
  // 5. CONFETTI SYSTEM
  // ==========================================

  function initConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    const cCtx = canvas.getContext("2d");

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    const colors = [
      "#FFDAB9",
      "#FF8B77",
      "#FFB7B2",
      "#E29578",
      "#88304E",
      "#4ECDC4",
      "#A8E6CF",
      "#FFD93D",
    ];

    const confetti = [];

    for (let i = 0; i < 60; i++) {
      confetti.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        width: Math.random() * 8 + 4,
        height: Math.random() * 6 + 3,
        speedY: Math.random() * 2 + 0.5,
        speedX: Math.random() * 1.5 - 0.75,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 4 - 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    function animateConfetti() {
      cCtx.clearRect(0, 0, canvas.width, canvas.height);

      confetti.forEach((c) => {
        c.y += c.speedY;
        c.x += Math.sin(c.y * 0.01) * 0.8 + c.speedX;
        c.rotation += c.rotationSpeed;

        if (c.y > canvas.height + 20) {
          c.y = -20;
          c.x = Math.random() * canvas.width;
        }

        cCtx.save();
        cCtx.translate(c.x, c.y);
        cCtx.rotate((c.rotation * Math.PI) / 180);
        cCtx.fillStyle = c.color;
        cCtx.globalAlpha = 0.8;
        cCtx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
        cCtx.restore();
      });

      requestAnimationFrame(animateConfetti);
    }

    animateConfetti();
  }

  initConfetti();

  // ==========================================
  // 6. FLOWER PETAL RAIN FOR MEMORY GALLERY
  // ==========================================

  let petalAnimationStarted = false;

  function initPetalRain() {
    if (petalAnimationStarted) return;

    const canvas = document.getElementById("petalCanvas");

    if (!canvas) return;

    const pCtx = canvas.getContext("2d");

    function resize() {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    const petals = [];
    const colors = ["#FFDAB9", "#FF8B77", "#FFB7B2", "#E29578"];

    for (let i = 0; i < 40; i++) {
      petals.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        radius: Math.random() * 8 + 4,
        speedY: Math.random() * 1.5 + 0.8,
        speedX: Math.random() * 1 - 0.5,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 2 - 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    petalAnimationStarted = true;

    function animatePetals() {
      pCtx.clearRect(0, 0, canvas.width, canvas.height);

      petals.forEach((p) => {
        p.y += p.speedY;
        p.x += Math.sin(p.y * 0.02) + p.speedX;
        p.rotation += p.rotationSpeed;

        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }

        pCtx.save();
        pCtx.translate(p.x, p.y);
        pCtx.rotate((p.rotation * Math.PI) / 180);
        pCtx.fillStyle = p.color;

        pCtx.beginPath();
        pCtx.ellipse(0, 0, p.radius, p.radius * 0.6, 0, 0, Math.PI * 2);
        pCtx.fill();

        pCtx.restore();
      });

      requestAnimationFrame(animatePetals);
    }

    animatePetals();
  }

  // ==========================================
  // 7. PLAY AGAIN
  // ==========================================

  document.getElementById("play-again-btn").addEventListener("click", () => {
    window.location.reload();
  });
});
