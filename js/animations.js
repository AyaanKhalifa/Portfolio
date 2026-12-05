/* ═════════════════════════════════════════════════════════════════════════════
   AYAAN KHALIFA — CINEMATIC MOTION ENGINE (SENIOR MOTION ARCHITECTURE)
   Preloader · Lenis + Modal Scroll Lock · Safe GSAP ScrollTrigger · Sparks · Tour
═════════════════════════════════════════════════════════════════════════════ */

(() => {
  const $ = (id) => document.getElementById(id);
  const $$ = (sel) => document.querySelectorAll(sel);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 1. CINEMATIC DUAL-CURTAIN PRELOADER (OPEN & REFRESH) ───────────────── */
  const preloader = $('preloader');
  const preArc = $('preArc');
  const preBar = $('preBar');
  const prePct = $('prePct');
  const preStatus = $('preStatus');
  const preSkip = $('preSkip');

  const statuses = [
    'BOOTING_WEBGL_SHADERS...',
    'COMPILING_3D_NEURAL_MESH...',
    'SYNCING_14_LIVE_PROJECTS...',
    'EXPERIENCE_READY'
  ];

  let closed = false;
  let rafIntro = null;

  const revealPortfolio = () => {
    document.documentElement.classList.remove('ak-booting');
    if (window.lenis) window.lenis.start();
    playHeroEntrance();
    if (window.ScrollTrigger) {
      setTimeout(() => window.ScrollTrigger.refresh(), 220);
    }
  };

  const finishPreloader = (instant = false) => {
    if (closed) return;
    closed = true;
    if (rafIntro) cancelAnimationFrame(rafIntro);

    if (preArc) preArc.style.strokeDashoffset = '0';
    if (preBar) preBar.style.width = '100%';
    if (prePct) prePct.textContent = '100%';
    if (preStatus) preStatus.textContent = statuses[statuses.length - 1];

    if (!preloader || instant) {
      if (preloader) {
        preloader.classList.add('done');
        preloader.style.display = 'none';
      }
      revealPortfolio();
      return;
    }

    preloader.classList.add('pre-splitting');
    setTimeout(() => {
      preloader.classList.add('done');
      revealPortfolio();
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 950);
    }, 170);
  };

  if (preSkip) preSkip.addEventListener('click', () => finishPreloader(true));

  if (preloader && !reducedMotion) {
    const startTime = performance.now();
    const introDuration = 920; // crisp ~0.92s showcase on open & refresh

    const stepIntro = (now) => {
      if (closed) return;
      const t = Math.min(1, (now - startTime) / introDuration);
      const eased = 1 - Math.pow(1 - t, 3);
      const progress = Math.min(100, eased * 100);

      if (preArc) preArc.style.strokeDashoffset = String(314 - (314 * progress) / 100);
      if (preBar) preBar.style.width = `${progress.toFixed(1)}%`;
      if (prePct) prePct.textContent = `${Math.floor(progress)}%`;
      if (preStatus) {
        const idx = Math.min(statuses.length - 1, Math.floor((progress / 100) * statuses.length));
        preStatus.textContent = statuses[idx];
      }

      if (t < 1) {
        rafIntro = requestAnimationFrame(stepIntro);
      } else {
        finishPreloader(false);
      }
    };

    rafIntro = requestAnimationFrame(stepIntro);
    // Hard safety guard so a slow tab never stays behind the curtain
    setTimeout(() => finishPreloader(false), 1650);
  } else {
    document.documentElement.classList.remove('ak-booting');
    if (preloader) preloader.style.display = 'none';
    setTimeout(() => playHeroEntrance(), 20);
  }

  /* ── 2. SPLIT-CHARACTER HERO KINETIC REVEAL ─────────────────────────────── */
  function playHeroEntrance() {
    const nameEl = $('heroNameSplit');
    if (nameEl && !nameEl.dataset.split) {
      nameEl.dataset.split = '1';
      nameEl.classList.add('is-split');
      const txt = nameEl.textContent.trim();
      nameEl.innerHTML = txt
        .split('')
        .map((ch) => (ch === ' ' ? '<span class="split-char">&nbsp;</span>' : `<span class="split-char">${ch}</span>`))
        .join('');
    }

    if (window.gsap && !reducedMotion) {
      window.gsap.fromTo('.hero-badges > *', { y: -16, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', clearProps: 'opacity,transform'
      });
      window.gsap.fromTo('.split-char', { y: 52, opacity: 0, rotateX: -70 }, {
        y: 0, opacity: 1, rotateX: 0, duration: 0.85, stagger: 0.028, ease: 'back.out(1.7)', delay: 0.05, clearProps: 'opacity,transform'
      });
      window.gsap.fromTo('.hero-subline, .hero-typed, .hero-p, .hero-btns > *, .hero-soc > *, .h-metric', { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.65, stagger: 0.03, ease: 'power3.out', delay: 0.22, clearProps: 'opacity,transform'
      });
    }
  }

  /* ── 3. LENIS SMOOTH SCROLL + MODAL SCROLL LOCK ─────────────────────────── */
  let lenis = null;
  if (window.Lenis && !reducedMotion) {
    lenis = new window.Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    window.lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  window.lockScroll = (locked) => {
    document.body.style.overflow = locked ? 'hidden' : '';
    if (window.lenis) {
      if (locked) window.lenis.stop();
      else window.lenis.start();
    }
  };

  /* ── 4. GSAP SCROLLTRIGGER CHOREOGRAPHY (ZERO-TRAP SAFE REVEALS) ────────── */
  if (window.gsap && window.ScrollTrigger && !reducedMotion) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    if (lenis) lenis.on('scroll', window.ScrollTrigger.update);

    // Subtle Hero Parallax Lift on Scroll
    window.gsap.to('.hero-cnt', {
      y: -30,
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.7 }
    });

    // Dual Opposing Scrubbed Kinetic Ribbons
    if ($('kineticTrack')) {
      window.gsap.to('#kineticTrack', {
        xPercent: -26,
        ease: 'none',
        scrollTrigger: { trigger: '.kinetic-band', start: 'top bottom', end: 'bottom top', scrub: 0.75 }
      });
    }
    if ($('kineticTrack2')) {
      window.gsap.fromTo('#kineticTrack2', { xPercent: -22 }, {
        xPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: '.kinetic-band', start: 'top bottom', end: 'bottom top', scrub: 0.75 }
      });
    }

    // Self-Drawing Laser Timeline Beam + Node Illumination
    if ($('tlBeam')) {
      window.gsap.to('#tlBeam', {
        height: '100%',
        ease: 'none',
        scrollTrigger: { trigger: '#experience .tl', start: 'top 72%', end: 'bottom 70%', scrub: 0.5 }
      });
    }

    $$('.tl-i').forEach((item, idx) => {
      const dot = item.querySelector('.tl-dot');
      window.gsap.fromTo(
        item,
        { x: idx % 2 === 0 ? -42 : 42, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: item,
            start: 'top 92%',
            once: true,
            onEnter: () => dot && dot.classList.add('lit')
          }
        }
      );
    });

    // Safe Section & Bento Reveals (excluding .sc so Services never double-tweens)
    $$('.gsap-up:not(.sc)').forEach((el) => {
      window.gsap.fromTo(
        el,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: el, start: 'top 93%', once: true }
        }
      );
    });

    // Staggered Skills Wave Cascade
    if ($('skGrid')) {
      window.gsap.fromTo(
        '#skGrid .sk-card',
        { y: 28, scale: 0.92, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.55,
          stagger: { amount: 0.45, from: 'start' },
          ease: 'back.out(1.4)',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: '#skGrid', start: 'top 92%', once: true }
        }
      );
    }

    // Staggered Services Cascade (Single clean tween for all 3 cards!)
    if (document.querySelector('.svc-grid')) {
      window.gsap.fromTo(
        '.svc-grid .sc',
        { y: 32, scale: 0.96, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: '.svc-grid', start: 'top 92%', once: true }
        }
      );
    }

    // Staggered Credentials Wave
    if ($('credGrid')) {
      window.gsap.fromTo(
        '#credGrid .cred-card',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: '#credGrid', start: 'top 92%', once: true }
        }
      );
    }

    // Refresh triggers after dynamic rendering
    setTimeout(() => window.ScrollTrigger.refresh(), 450);
  }

  /* ── 5. COUNTERS & SKILL RING ANIMATIONS ────────────────────────────────── */
  const statObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('[data-count]').forEach((num) => {
        if (num.dataset.done) return;
        num.dataset.done = '1';
        let cur = 0;
        const target = Number(num.dataset.count);
        const step = Math.max(1, Math.ceil(target / 45));
        const iv = setInterval(() => {
          cur = Math.min(cur + step, target);
          num.textContent = `${cur}+`;
          if (cur >= target) clearInterval(iv);
        }, 22);
      });
      entry.target.querySelectorAll('.ring-fill').forEach((ring) => {
        const pct = Number(ring.dataset.pct);
        const circ = 2 * Math.PI * 36;
        ring.style.strokeDasharray = circ;
        ring.style.strokeDashoffset = circ - (circ * pct) / 100;
      });
    });
  }, { threshold: 0.1 });

  $$('#about, #skills').forEach((sec) => statObs.observe(sec));

  /* ── 6. MAGNETIC CURSOR & AMBIENT MOUSE GLOW ────────────────────────────── */
  if (window.matchMedia('(pointer: fine)').matches) {
    const outer = $('curOuter');
    const inner = $('curInner');
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let ox = mx;
    let oy = my;

    document.body.classList.add('cur-on');

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      document.documentElement.style.setProperty('--mx', `${mx}px`);
      document.documentElement.style.setProperty('--my', `${my}px`);
      if (inner) {
        inner.style.left = `${mx}px`;
        inner.style.top = `${my}px`;
      }
    }, { passive: true });

    const cursorLoop = () => {
      ox += (mx - ox) * 0.18;
      oy += (my - oy) * 0.18;
      if (outer) {
        outer.style.left = `${ox}px`;
        outer.style.top = `${oy}px`;
      }
      requestAnimationFrame(cursorLoop);
    };
    cursorLoop();

    document.addEventListener('mouseover', (e) => {
      const hoverTarget = e.target.closest('a, button, .cthumb, .td2, .term-chip, .arch-node, .faq-q');
      const cardTarget = e.target.closest('.pc, .abt-card, .sc, .cred-card');
      document.body.classList.toggle('cur-hover', Boolean(hoverTarget));
      document.body.classList.toggle('cur-view', Boolean(cardTarget && !hoverTarget));
    });

    // Magnetic Button Pull
    if (!reducedMotion) {
      $$('.btn, .nav-cta, .nav-tour-btn, .spill, .fs-btn').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect();
          const dx = e.clientX - r.left - r.width / 2;
          const dy = e.clientY - r.top - r.height / 2;
          btn.style.transform = `translate(${dx * 0.2}px, ${dy * 0.2}px)`;
        });
        btn.addEventListener('mouseleave', () => {
          btn.style.transform = '';
        });
      });
    }
  }

  /* ── 7. RADIAL NEON CLICK SPARK BURSTS ──────────────────────────────────── */
  if (!reducedMotion) {
    const sparkColors = ['#7c3aed', '#a855f7', '#00d4ff', '#ff2d78', '#ffb700'];
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.btn, .nav-tour-btn, .nav-cta, .pact-live, .sk-tab, .fb, .lab-tab')) return;
      for (let i = 0; i < 8; i++) {
        const sp = document.createElement('span');
        sp.className = 'click-spark';
        const ang = (i / 8) * Math.PI * 2 + Math.random() * 0.35;
        const dist = 28 + Math.random() * 26;
        sp.style.left = `${e.clientX}px`;
        sp.style.top = `${e.clientY}px`;
        sp.style.background = sparkColors[i % sparkColors.length];
        sp.style.boxShadow = `0 0 10px ${sparkColors[i % sparkColors.length]}`;
        sp.style.setProperty('--tx', `${Math.cos(ang) * dist}px`);
        sp.style.setProperty('--ty', `${Math.sin(ang) * dist}px`);
        document.body.appendChild(sp);
        setTimeout(() => sp.remove(), 560);
      }
    });
  }

  /* ── 8. 3D CARD PERSPECTIVE TILT HELPER ─────────────────────────────────── */
  window.bind3DTilt = (el, max = 8) => {
    if (!el || el.dataset.tiltBound || reducedMotion) return;
    el.dataset.tiltBound = '1';
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateY(-6px)`;
      el.style.setProperty('--cx', `${e.clientX - r.left}px`);
      el.style.setProperty('--cy', `${e.clientY - r.top}px`);
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  };

  $$('.abt-card, .sc, .cred-card').forEach((el) => window.bind3DTilt(el, 7));

  /* ── 9. AUTO-PILOT "VIDEO SHOW" GUIDED TOUR ENGINE ──────────────────────── */
  const tourHud = $('tourHud');
  const tourActLabel = $('tourActLabel');
  const tourPauseBtn = $('tourPauseBtn');
  const tourNextBtn = $('tourNextBtn');
  const tourStopBtn = $('tourStopBtn');

  const TOUR_STOPS = [
    { id: 'hero', act: 'Act 01/07 · 3D Neural Hero', ms: 3200 },
    { id: 'about', act: 'Act 02/07 · Profile & Console', ms: 4000 },
    { id: 'skills', act: 'Act 03/07 · Tech Orbit & Stack', ms: 3800 },
    { id: 'experience', act: 'Act 04/07 · Journey Timeline', ms: 4000 },
    { id: 'projects', act: 'Act 05/07 · Cinema Showreel', ms: 5000 },
    { id: 'livelab', act: 'Act 06/07 · Live Sandbox Lab', ms: 4200 },
    { id: 'contact', act: 'Act 07/07 · Connect & Collaborate', ms: 3600 }
  ];

  let tourIndex = 0;
  let tourActive = false;
  let tourPaused = false;
  let tourTimer = null;

  const smoothScrollToId = (id) => {
    const el = $(id);
    if (!el) return;
    if (window.lenis) {
      window.lenis.start();
      window.lenis.scrollTo(el, { duration: 1.35 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };
  window.goTo = smoothScrollToId;

  const scheduleNextStop = () => {
    clearTimeout(tourTimer);
    if (!tourActive || tourPaused) return;
    const stop = TOUR_STOPS[tourIndex];
    if (tourActLabel) tourActLabel.textContent = stop.act;
    smoothScrollToId(stop.id);
    const sec = $(stop.id);
    if (sec) {
      sec.classList.remove('tour-focus-glow');
      void sec.offsetWidth;
      sec.classList.add('tour-focus-glow');
    }
    if (stop.id === 'projects' && $('cinemaNext')) {
      setTimeout(() => $('cinemaNext') && $('cinemaNext').click(), 1800);
    }
    if (window.playUiTone) window.playUiTone(520 + tourIndex * 45, 0.08);

    tourTimer = setTimeout(() => {
      if (tourIndex < TOUR_STOPS.length - 1) {
        tourIndex++;
        scheduleNextStop();
      } else {
        stopTour();
      }
    }, stop.ms);
  };

  const startTour = () => {
    tourActive = true;
    tourPaused = false;
    tourIndex = 0;
    if (tourHud) tourHud.classList.add('on');
    if (tourPauseBtn) tourPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
    scheduleNextStop();
  };

  const stopTour = () => {
    tourActive = false;
    tourPaused = false;
    clearTimeout(tourTimer);
    if (tourHud) tourHud.classList.remove('on');
  };

  window.portfolioTour = { start: startTour, stop: stopTour };

  if (tourPauseBtn) {
    tourPauseBtn.addEventListener('click', () => {
      tourPaused = !tourPaused;
      tourPauseBtn.innerHTML = tourPaused
        ? '<i class="fa-solid fa-play"></i> Resume'
        : '<i class="fa-solid fa-pause"></i> Pause';
      if (!tourPaused) scheduleNextStop();
      else clearTimeout(tourTimer);
    });
  }

  if (tourNextBtn) {
    tourNextBtn.addEventListener('click', () => {
      tourIndex = (tourIndex + 1) % TOUR_STOPS.length;
      tourPaused = false;
      if (tourPauseBtn) tourPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
      scheduleNextStop();
    });
  }

  if (tourStopBtn) tourStopBtn.addEventListener('click', stopTour);
  $$('.start-tour-btn').forEach((btn) => btn.addEventListener('click', startTour));
})();
