/* ═════════════════════════════════════════════════════════════════════════════
   AYAAN KHALIFA — CINEMATIC FX ENGINE
   60FPS Canvas Neon Ribbon Trail · Cyber Text Scramble · Scroll Velocity Skew
═════════════════════════════════════════════════════════════════════════════ */

(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  /* ── 1. 60FPS CANVAS NEON RIBBON POINTER TRAIL (DESKTOP FINE POINTER) ───── */
  const fxCanvas = document.getElementById('fxCanvas');
  if (fxCanvas && window.matchMedia('(pointer: fine)').matches) {
    const ctx = fxCanvas.getContext('2d');
    let W = 0;
    let H = 0;
    const points = [];
    const sparks = [];
    let lastX = -100;
    let lastY = -100;

    const resizeFx = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      fxCanvas.width = W * dpr;
      fxCanvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeFx();
    window.addEventListener('resize', resizeFx, { passive: true });

    window.addEventListener('mousemove', (e) => {
      if (document.body.classList.contains('no-cursor')) return;
      const x = e.clientX;
      const y = e.clientY;
      const dist = Math.hypot(x - lastX, y - lastY);
      lastX = x;
      lastY = y;

      points.push({ x, y, life: 1 });
      if (points.length > 20) points.shift();

      if (dist > 14 && sparks.length < 40) {
        sparks.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4,
          r: Math.random() * 2.2 + 0.8,
          life: 1,
          color: Math.random() > 0.5 ? '#00d4ff' : '#a855f7'
        });
      }
    }, { passive: true });

    const renderFx = () => {
      ctx.clearRect(0, 0, W, H);

      if (!document.body.classList.contains('no-cursor') && points.length > 2) {
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          const alpha = (i / points.length) * p1.life * 0.45;
          ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
          ctx.lineWidth = (i / points.length) * 3.2;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      for (let i = points.length - 1; i >= 0; i--) {
        points[i].life -= 0.055;
        if (points[i].life <= 0) points.splice(i, 1);
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.038;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.life * 0.75;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      requestAnimationFrame(renderFx);
    };
    renderFx();
  }

  /* ── 2. CYBER TEXT SCRAMBLE DECODE ON SECTION TAGS ──────────────────────── */
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-*';
  const scrambleElement = (el) => {
    if (!el || el.dataset.scrambling) return;
    const target = el.dataset.origText || el.textContent.trim();
    el.dataset.origText = target;
    el.dataset.scrambling = '1';
    let iter = 0;

    const iv = setInterval(() => {
      const out = target
        .split('')
        .map((ch, idx) => {
          if (ch === ' ' || ch === '·' || ch === '&') return ch;
          if (idx < iter) return target[idx];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');
      el.textContent = out;
      iter += 1.25;
      if (iter >= target.length) {
        clearInterval(iv);
        el.textContent = target;
        delete el.dataset.scrambling;
      }
    }, 26);
  };

  const tagObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      scrambleElement(entry.target);
      tagObs.unobserve(entry.target);
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.hero-eyebrow, .sec-hdr .sec-tag').forEach((tag) => {
    tagObs.observe(tag);
  });

  /* ── 3. SCROLL-VELOCITY MOMENTUM SKEW ON KINETIC BAND & MARQUEE ─────────── */
  let lastY = window.scrollY;
  let skewVal = 0;
  const kineticBand = document.querySelector('.kinetic-band');
  const mqSec = document.querySelector('.mq-sec');

  window.addEventListener('scroll', () => {
    const dy = window.scrollY - lastY;
    lastY = window.scrollY;
    skewVal = Math.max(-3.2, Math.min(3.2, dy * 0.08));
  }, { passive: true });

  const skewLoop = () => {
    skewVal *= 0.88;
    if (Math.abs(skewVal) > 0.02) {
      if (kineticBand) kineticBand.style.transform = `skewY(${skewVal.toFixed(2)}deg)`;
      if (mqSec) mqSec.style.transform = `skewY(${(-skewVal * 0.65).toFixed(2)}deg)`;
    } else {
      if (kineticBand) kineticBand.style.transform = '';
      if (mqSec) mqSec.style.transform = '';
    }
    requestAnimationFrame(skewLoop);
  };
  skewLoop();

  /* ── 4. HOLOGRAPHIC FOIL GLINT TRACKER ON CARDS ─────────────────────────── */
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.pc, .sc, .cred-card, .tele-card, .h-metric');
    if (!card) return;
    const r = card.getBoundingClientRect();
    const gx = ((e.clientX - r.left) / Math.max(1, r.width)) * 100;
    const gy = ((e.clientY - r.top) / Math.max(1, r.height)) * 100;
    card.style.setProperty('--gx', `${gx.toFixed(1)}%`);
    card.style.setProperty('--gy', `${gy.toFixed(1)}%`);
  }, { passive: true });
})();
