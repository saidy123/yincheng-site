/**
 * Lightweight Sakura Petal & Ice-Blue Sparkle Drift Canvas
 * Respects prefers-reduced-motion, visibilitychange, and user toggle state.
 */
(function initPetals() {
  const canvas = document.getElementById("petals-canvas");
  const toggleBtn = document.getElementById("petal-toggle-btn");
  if (!canvas) return;

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STORAGE_KEY = "yc_petals_enabled";
  let enabled = !prefersReduced;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "false") enabled = false;
    if (saved === "true" && !prefersReduced) enabled = true;
  } catch (_) {}

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;

  const COLORS = [
    "rgba(248, 173, 206, 0.58)",
    "rgba(255, 204, 224, 0.65)",
    "rgba(181, 217, 255, 0.52)"
  ];

  const COUNT = 18;
  const petals = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makePetal(randomY) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -18,
      r: 4.5 + Math.random() * 5,
      vx: -0.25 + Math.random() * 0.55,
      vy: 0.45 + Math.random() * 0.65,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      swayOffset: Math.random() * Math.PI * 2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)]
    };
  }

  function seed() {
    petals.length = 0;
    for (let i = 0; i < COUNT; i++) {
      petals.push(makePetal(true));
    }
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -p.r);
    ctx.bezierCurveTo(p.r * 0.9, -p.r * 0.5, p.r * 0.85, p.r * 0.75, 0, p.r);
    ctx.bezierCurveTo(-p.r * 0.85, p.r * 0.75, -p.r * 0.9, -p.r * 0.5, 0, -p.r);
    ctx.fill();
    ctx.restore();
  }

  function tick(time) {
    if (!enabled || document.hidden) {
      rafId = null;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.x += p.vx + Math.sin(time * 0.0008 + p.swayOffset) * 0.35;
      p.y += p.vy;
      p.angle += p.spin;
      if (p.y > height + 20 || p.x < -30 || p.x > width + 30) {
        petals[i] = makePetal(false);
      }
      drawPetal(p);
    }
    rafId = window.requestAnimationFrame(tick);
  }

  function syncUI() {
    document.body.classList.toggle("petals-off", !enabled);
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(enabled));
    }
    if (enabled && !rafId && !document.hidden) {
      rafId = window.requestAnimationFrame(tick);
    }
    if (!enabled && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
      ctx.clearRect(0, 0, width, height);
    }
  }

  resize();
  seed();
  syncUI();

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && enabled && !rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      enabled = !enabled;
      try {
        localStorage.setItem(STORAGE_KEY, String(enabled));
      } catch (_) {}
      syncUI();
    });
  }
})();
