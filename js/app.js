/* ═════════════════════════════════════════════════════════════════════════════
   AYAAN KHALIFA — INTERACTIVE APPLICATION CONTROLLER
   Cinema Showreel · Terminal · Audio FX · 14-Project Grid · Command Palette
═════════════════════════════════════════════════════════════════════════════ */

(() => {
  const $ = (id) => document.getElementById(id);
  const $$ = (sel) => document.querySelectorAll(sel);
  const PROJECTS = window.PORTFOLIO_PROJECTS || [];

  /* ── 1. WEB AUDIO API SCI-FI SOUND FX ENGINE ────────────────────────────── */
  let audioEnabled = false;
  let audioCtx = null;

  window.playUiTone = (freq = 540, duration = 0.045, gainVal = 0.03) => {
    if (!audioEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, audioCtx.currentTime + duration);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Ignore audio errors if blocked by browser policy
    }
  };

  const audioBtn = $('audioBtn');
  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      audioEnabled = !audioEnabled;
      audioBtn.classList.toggle('audio-on', audioEnabled);
      if (audioEnabled) window.playUiTone(680, 0.09, 0.045);
      showToast(audioEnabled ? 'UI Sound FX enabled 🔊' : 'UI Sound FX muted 🔇', 'ok');
    });
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('button, a.btn, a.pact, .nav-lnk')) {
      window.playUiTone(620, 0.04, 0.025);
    }
  });

  /* ── 2. TOAST & COPY EMAIL ──────────────────────────────────────────────── */
  let toastTimer;
  function showToast(msg, type = 'ok') {
    const t = $('toast');
    if (!t) return;
    $('tIcon').textContent = type === 'ok' ? '✅' : type === 'in' ? '⚡' : '❌';
    $('tMsg').textContent = msg;
    t.className = `toast ${type} on`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('on'), 3800);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${text}`, 'ok');
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = text;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
      showToast(`Copied ${text}`, 'ok');
    }
  }

  $$('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.email));
  });

  /* ── 3. LIVE IST CLOCK IN NAVBAR ────────────────────────────────────────── */
  const clockEl = $('liveClock');
  const updateClock = () => {
    if (!clockEl) return;
    try {
      const now = new Date();
      const ist = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      clockEl.textContent = `SURAT, IN · ${ist} IST`;
    } catch {
      clockEl.textContent = 'SURAT, IN · LIVE';
    }
  };
  updateClock();
  setInterval(updateClock, 1000);

  /* ── 4. SCROLL PROGRESS & ACTIVE SECTION SYNC ───────────────────────────── */
  const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'architecture', 'livelab', 'credentials', 'services', 'faq', 'contact'];
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    $('spb').style.width = `${(scrollTop / maxScroll) * 100}%`;
    $('btt').classList.toggle('on', scrollTop > 420);
    $('nav').classList.toggle('stuck', scrollTop > 50);

    const mid = window.innerHeight * 0.45;
    let activeId = 'hero';
    sections.forEach((id) => {
      const sec = $(id);
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) activeId = id;
    });

    $$('.nav-lnk').forEach((l) => l.classList.toggle('on', l.getAttribute('href') === `#${activeId}`));
    $$('.pdot').forEach((d) => d.classList.toggle('on', d.dataset.sec === activeId));
  }, { passive: true });

  $('btt').addEventListener('click', () => window.goTo('hero'));

  /* ── 5. MOBILE DRAWER ───────────────────────────────────────────────────── */
  const ham = $('hamBtn');
  const mob = $('mobNav');
  const ov = $('mobOv');
  const mobCloseBtn = $('mobCloseBtn');
  const closeMenu = () => {
    ham.classList.remove('on');
    mob.classList.remove('on');
    ov.classList.remove('on');
    ham.setAttribute('aria-expanded', 'false');
    if (window.lockScroll) window.lockScroll(false);
    else document.body.style.overflow = '';
  };
  ham.addEventListener('click', () => {
    const open = mob.classList.toggle('on');
    ov.classList.toggle('on', open);
    ham.classList.toggle('on', open);
    ham.setAttribute('aria-expanded', String(open));
    if (window.lockScroll) window.lockScroll(open);
    else document.body.style.overflow = open ? 'hidden' : '';
  });
  ov.addEventListener('click', closeMenu);
  if (mobCloseBtn) mobCloseBtn.addEventListener('click', closeMenu);
  $$('.mob-nav .nav-lnk, .mob-nav .mob-pill-btn').forEach((l) => l.addEventListener('click', closeMenu));

  /* ── 6. HERO TYPING ROTATOR ─────────────────────────────────────────────── */
  (() => {
    const phrases = [
      'Building Agentic AI & Automation 🤖',
      'Architecting Three.js 3D Web Experiences 🌐',
      'Crafting React & TypeScript Applications ⚛️',
      'Shipping Full-Stack PHP & Python Systems 🚀'
    ];
    let pi = 0;
    let ci = 0;
    let del = false;
    const tel = $('typedEl');
    const tick = () => {
      if (!tel) return;
      const cur = phrases[pi];
      if (!del && ci <= cur.length) {
        tel.textContent = cur.slice(0, ci++);
        setTimeout(tick, ci === cur.length + 1 ? 1500 : 56);
      } else if (!del) {
        del = true;
        setTimeout(tick, 420);
      } else if (del && ci > 0) {
        tel.textContent = cur.slice(0, --ci);
        setTimeout(tick, 24);
      } else {
        del = false;
        pi = (pi + 1) % phrases.length;
        setTimeout(tick, 220);
      }
    };
    tick();
  })();

  /* ── 7. INTERACTIVE DEVELOPER TERMINAL ──────────────────────────────────── */
  const termBody = $('termBody');
  const termInput = $('termInput');

  const appendTerm = (html) => {
    if (!termBody) return;
    const div = document.createElement('div');
    div.className = 'term-line';
    div.innerHTML = html;
    termBody.appendChild(div);
    termBody.scrollTop = termBody.scrollHeight;
  };

  const TERM_HANDLERS = {
    help: () => `<span class="term-ok">Available commands:</span> whoami, mca, skills, projects, tour, contact, neofetch, clear`,
    whoami: () => `<span class="term-v">Ayaan Khalifa</span> — Full-Stack &amp; Agentic AI Engineer · MCA Student (GTU) · BCA Graduate (VNSGU 2026)`,
    mca: () => `<span class="term-ok">Master of Computer Applications (MCA)</span> @ Gujarat Technological University (GTU) — 2026 to Present.`,
    skills: () => `<span class="term-v">Frontend/3D:</span> React, TypeScript, Tailwind, GSAP, Three.js\n<span class="term-v">Backend/DB:</span> Python, FastAPI, PHP, Node.js, MySQL, Firebase, Supabase, Flutter`,
    projects: () => `<span class="term-ok">${PROJECTS.length} GitHub Projects Indexed:</span> EL AI Studio, heyo., EARTH 3D, Habibi Airways, WorkFlow Pro, Royale Vista HMS, SpendTracker Pro, Jarvis AI &amp; more.`,
    contact: () => `<span class="term-ok">Email:</span> ayaankhalifa4432@gmail.com | <span class="term-ok">GitHub:</span> github.com/AyaanKhalifa | <span class="term-ok">WhatsApp:</span> +91 87990 97673`,
    neofetch: () => `<span class="term-cmd">OS:</span> AyaanOS v4.0 (Developer Edition)\n<span class="term-cmd">Stack:</span> React · Three.js · Python · PHP · Flutter\n<span class="term-cmd">Status:</span> Open to Full-Time, Internships &amp; Freelance`,
    tour: () => {
      if (window.portfolioTour) window.portfolioTour.start();
      return `<span class="term-ok">▶ Launching Cinematic Auto-Pilot Showreel Tour...</span>`;
    }
  };

  const runTermCmd = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    appendTerm(`<span class="term-cmd">ayaan@dev:~$</span> ${cmd}`);
    if (cmd === 'clear') {
      termBody.innerHTML = '';
      return;
    }
    const handler = TERM_HANDLERS[cmd];
    if (handler) appendTerm(handler());
    else appendTerm(`Command not found: <span class="term-v">${cmd}</span>. Type <span class="term-cmd">help</span>.`);
  };

  if (termInput) {
    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        runTermCmd(termInput.value);
        termInput.value = '';
      }
    });
  }

  $$('.term-chip').forEach((chip) => {
    chip.addEventListener('click', () => runTermCmd(chip.dataset.cmd));
  });

  /* ── 8. SKILLS FILTER TABS ──────────────────────────────────────────────── */
  $$('.sk-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.sk-tab').forEach((t) => t.classList.remove('on'));
      tab.classList.add('on');
      const f = tab.dataset.f;
      $$('.sk-card').forEach((c) => {
        const show = f === 'all' || c.dataset.cat === f;
        c.style.display = show ? 'flex' : 'none';
      });
    });
  });

  /* ── 9. CINEMA SHOWREEL STAGE (VIDEO-LIKE PROJECT REEL) ─────────────────── */
  const featuredList = PROJECTS.filter((p) => p.featured);
  let reelIdx = 0;
  let reelPlaying = true;
  let reelProgress = 0;

  const cinemaScreen = $('cinemaScreen');
  const cinemaMeta = $('cinemaMeta');
  const cinemaThumbs = $('cinemaThumbs');
  const cinemaProgress = $('cinemaProgress');
  const cinemaPlayBtn = $('cinemaPlayBtn');

  const renderCinemaSlide = () => {
    if (!featuredList.length || !cinemaScreen || !cinemaMeta) return;
    const p = featuredList[reelIdx];
    const repoSlug = p.github.replace('https://github.com/', '');

    cinemaScreen.innerHTML = p.image
      ? `<img src="${p.image}" alt="${p.title}">
         <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(3,4,11,0.85) 0%,transparent 55%);pointer-events:none;"></div>
         <span class="pi-badge-float">${p.live ? '● Live Deployed' : '◆ GitHub Source'}</span>`
      : `<div class="cinema-anim-stage">
           <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:1;">
             <span style="font-family:var(--mono);font-size:0.72rem;color:#38bdf8;">${repoSlug}</span>
             <span style="font-family:var(--mono);font-size:0.68rem;padding:0.2rem 0.6rem;border-radius:99px;background:rgba(16,185,129,0.18);color:#34d399;">● LIVE REEL</span>
           </div>
           <div style="display:flex;align-items:center;gap:1rem;position:relative;z-index:1;">
             <div style="width:66px;height:66px;border-radius:18px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:1.85rem;color:${p.accent};">
               <i class="${p.icon}"></i>
             </div>
             <div>
               <div style="font-family:var(--display);font-size:1.45rem;font-weight:700;">${p.title}</div>
               <div style="font-family:var(--mono);font-size:0.74rem;color:#94a3b8;">${p.tech.join(' · ')}</div>
             </div>
           </div>
           <div class="cinema-waves">
             <span style="animation-delay:0s"></span><span style="animation-delay:0.2s"></span>
             <span style="animation-delay:0.4s"></span><span style="animation-delay:0.1s"></span>
             <span style="animation-delay:0.35s"></span><span style="animation-delay:0.15s"></span>
             <span style="animation-delay:0.45s"></span><span style="animation-delay:0.25s"></span>
           </div>
         </div>`;

    cinemaMeta.innerHTML = `
      <div class="sec-tag">${p.categoryLabel} · Reel 0${reelIdx + 1}/0${featuredList.length}</div>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <ul class="cinema-bullets">
        ${p.highlights.slice(0, 3).map((h) => `<li><i class="fa-solid fa-bolt"></i><span>${h}</span></li>`).join('')}
      </ul>
      <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
        ${p.live ? `<a class="btn btn-p" style="padding:0.68rem 1.3rem;font-size:0.84rem;" href="${p.live}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Launch Live</a>` : ''}
        <a class="btn btn-o" style="padding:0.68rem 1.3rem;font-size:0.84rem;" href="${p.github}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> GitHub</a>
        <button type="button" class="btn btn-c" style="padding:0.68rem 1.3rem;font-size:0.84rem;" onclick="openProjectModal('${p.id}')">Case Study</button>
      </div>
    `;

    if (cinemaThumbs) {
      cinemaThumbs.innerHTML = featuredList.map((item, i) => `
        <button type="button" class="cthumb ${i === reelIdx ? 'on' : ''}" data-reel="${i}">
          0${i + 1} · ${item.title.split(' — ')[0]}
        </button>
      `).join('');
      cinemaThumbs.querySelectorAll('.cthumb').forEach((btn) => {
        btn.addEventListener('click', () => {
          reelIdx = Number(btn.dataset.reel);
          reelProgress = 0;
          renderCinemaSlide();
        });
      });
    }

    if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.gsap.fromTo(cinemaScreen, { opacity: 0.25, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' });
      window.gsap.fromTo(cinemaMeta.children, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: 'power3.out' });
    }
  };

  renderCinemaSlide();

  setInterval(() => {
    if (!reelPlaying || !featuredList.length) return;
    reelProgress += 2;
    if (cinemaProgress) cinemaProgress.style.width = `${reelProgress}%`;
    if (reelProgress >= 100) {
      reelProgress = 0;
      reelIdx = (reelIdx + 1) % featuredList.length;
      renderCinemaSlide();
    }
  }, 100);

  if (cinemaPlayBtn) {
    cinemaPlayBtn.addEventListener('click', () => {
      reelPlaying = !reelPlaying;
      cinemaPlayBtn.innerHTML = reelPlaying ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
    });
  }
  if ($('cinemaPrev')) {
    $('cinemaPrev').addEventListener('click', () => {
      reelIdx = (reelIdx - 1 + featuredList.length) % featuredList.length;
      reelProgress = 0;
      renderCinemaSlide();
    });
  }
  if ($('cinemaNext')) {
    $('cinemaNext').addEventListener('click', () => {
      reelIdx = (reelIdx + 1) % featuredList.length;
      reelProgress = 0;
      renderCinemaSlide();
    });
  }

  /* ── 10. 14-PROJECT FILTERABLE GRID WITH REAL TECH ICONS ───────────────── */
  const TECH_ICON_MAP = {
    'React': 'devicon-react-original colored',
    'React 18': 'devicon-react-original colored',
    'React Three Fiber': 'devicon-react-original colored',
    'React Router': 'devicon-reactrouter-plain colored',
    'Three.js': 'devicon-threejs-original',
    'FastAPI': 'devicon-fastapi-plain colored',
    'Agentic AI': 'fa-solid fa-brain',
    'Supabase': 'devicon-supabase-plain colored',
    'Framer Motion': 'fa-solid fa-wand-magic-sparkles',
    'QRCode': 'fa-solid fa-qrcode',
    'GSAP': 'fa-solid fa-bolt',
    'Firebase': 'devicon-firebase-plain colored',
    'jsPDF': 'fa-solid fa-file-pdf',
    'Anime.js': 'fa-solid fa-clapperboard',
    'Recharts': 'fa-solid fa-chart-column',
    'Capacitor': 'fa-solid fa-mobile-screen-button',
    'PHP': 'devicon-php-plain colored',
    'MySQL': 'devicon-mysql-plain colored',
    'JavaScript': 'devicon-javascript-plain colored',
    'TypeScript': 'devicon-typescript-plain colored',
    'Tailwind CSS': 'devicon-tailwindcss-plain colored',
    'Python': 'devicon-python-plain colored',
    'LLMs': 'fa-solid fa-microchip',
    'Prompt Eng.': 'fa-solid fa-robot',
    'Axios': 'fa-solid fa-arrows-rotate',
    'Vite': 'devicon-vitejs-plain colored',
    'Lucide': 'fa-solid fa-icons',
    'Responsive UI': 'fa-solid fa-display',
    'Flutter': 'devicon-flutter-plain colored',
    'Dart': 'devicon-dart-plain colored',
    'Hive DB': 'fa-solid fa-database',
    'Material 3': 'devicon-materialui-plain colored',
    'HTML5': 'devicon-html5-plain colored',
    'CSS3': 'devicon-css3-plain colored'
  };

  const renderTechChip = (t) => {
    const ico = TECH_ICON_MAP[t] || 'fa-solid fa-code';
    return `<span class="tch"><i class="${ico}"></i> ${t}</span>`;
  };

  let activeFilter = 'all';
  let searchQuery = '';
  let showAll = false;

  const updateCounts = () => {
    $('cnt-all').textContent = PROJECTS.length;
    ['fullstack', 'ai3d', 'frontend', 'mobile'].forEach((cat) => {
      const el = $(`cnt-${cat}`);
      if (el) el.textContent = PROJECTS.filter((p) => p.category === cat).length;
    });
  };

  const renderProjects = () => {
    const grid = $('projGrid');
    const empty = $('projEmpty');
    const toggleBtn = $('toggleAllProj');

    const q = searchQuery.trim().toLowerCase();
    const matched = PROJECTS.filter((p) => {
      const catOk = activeFilter === 'all' || p.category === activeFilter;
      const textOk = !q || `${p.title} ${p.summary} ${p.categoryLabel} ${p.tech.join(' ')}`.toLowerCase().includes(q);
      return catOk && textOk;
    });

    const isFiltered = activeFilter !== 'all' || q.length > 0;
    const visible = isFiltered || showAll ? matched : matched.slice(0, 6);

    grid.innerHTML = visible.map((p) => {
      const repoPath = p.github.replace('https://github.com/', '');
      const mediaHtml = p.image
        ? `<img src="${p.image}" alt="${p.title}" loading="lazy"><span class="pi-badge-float ${p.live ? '' : 'repo-only'}">${p.live ? '● Live App' : '◆ GitHub Repo'}</span>`
        : `<div class="pi-cover" style="--accent:${p.accent};--accent-soft:${p.accentSoft};">
             <div class="pi-top">
               <div class="pi-dots"><span></span><span></span><span></span></div>
               <span class="pi-status ${p.live ? '' : 'repo-only'}">${p.live ? '● LIVE DEPLOYED' : '◆ GITHUB SOURCE'}</span>
             </div>
             <div class="pi-center">
               <div class="pi-glyph"><i class="${p.icon}"></i></div>
               <div class="pi-mono"><strong>${p.title.split(' — ')[0]}</strong>${repoPath}</div>
             </div>
           </div>`;

      const liveBtn = p.live
        ? `<a class="pact pact-live" href="${p.live}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>`
        : '';

      return `
        <article class="pc">
          <div class="pi">${mediaHtml}</div>
          <div class="pif">
            <div class="pcat">${p.categoryLabel}</div>
            <h3 class="ptit">${p.title}</h3>
            <p class="pde">${p.summary}</p>
            <div class="pt">${p.tech.map(renderTechChip).join('')}</div>
            <div class="p-acts">
              ${liveBtn}
              <a class="pact pact-gh" href="${p.github}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> GitHub</a>
              <button type="button" class="pact pact-info" onclick="openProjectModal('${p.id}')"><i class="fa-solid fa-circle-info"></i> Details</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.pc').forEach((card) => {
      if (window.bind3DTilt) window.bind3DTilt(card, 7);
    });

    if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.gsap.fromTo(
        grid.querySelectorAll('.pc'),
        { y: 28, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45, stagger: 0.05, ease: 'power3.out', clearProps: 'transform' }
      );
    }

    empty.style.display = visible.length === 0 ? 'block' : 'none';
    if (isFiltered || matched.length <= 6) {
      toggleBtn.style.display = 'none';
    } else {
      toggleBtn.style.display = 'inline-flex';
      toggleBtn.innerHTML = showAll
        ? 'Show Featured (6) <span class="arr">↑</span>'
        : `Show All ${matched.length} Projects <span class="arr">↓</span>`;
    }
  };

  $$('#projFilters .fb').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#projFilters .fb').forEach((b) => b.classList.remove('on'));
      btn.classList.add('on');
      activeFilter = btn.dataset.f;
      renderProjects();
    });
  });

  $('projSearch').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProjects();
  });

  $('toggleAllProj').addEventListener('click', () => {
    showAll = !showAll;
    renderProjects();
  });

  updateCounts();
  renderProjects();

  /* ── 11. PROJECT CASE STUDY MODAL ───────────────────────────────────────── */
  const mbg = $('mbg');
  const mCnt = $('mCnt');

  window.openProjectModal = (id) => {
    const p = PROJECTS.find((item) => item.id === id);
    if (!p) return;
    const archHtml = (p.architecture || []).map((a, idx) => `
      <div class="ma-step">
        <div class="ma-num">0${idx + 1}</div>
        <div>
          <strong style="display:block;font-family:var(--display);font-size:0.95rem;">${a.stage}</strong>
          <span style="font-size:0.84rem;color:var(--muted);">${a.detail}</span>
        </div>
      </div>
    `).join('');

    mCnt.innerHTML = `
      <div class="sec-tag" style="margin-bottom:0.75rem;">${p.categoryLabel} · ${p.year || '2026'}</div>
      <h2 id="modalTitle">${p.title}</h2>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem;font-family:var(--mono);font-size:0.72rem;color:var(--c1);">
        <span>Role: ${p.role || 'Full-Stack'}</span> · <span>Impact: ${p.impact || 'Production Build'}</span>
      </div>
      <div class="modal-tabs">
        <button type="button" class="mtab on" data-mtab="overview"><i class="fa-solid fa-layer-group"></i> Overview &amp; Highlights</button>
        <button type="button" class="mtab" data-mtab="arch"><i class="fa-solid fa-diagram-project"></i> System Architecture</button>
      </div>
      <div id="mtab-overview">
        <p>${p.summary}</p>
        <h3><i class="fa-solid fa-sparkles" style="color:var(--c1)"></i> Key Engineering Highlights</h3>
        <ul>${p.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
        <h3><i class="fa-solid fa-microchip" style="color:var(--v2)"></i> Tech Stack</h3>
        <div class="pt" style="margin-top:0.5rem;">${p.tech.map(renderTechChip).join('')}</div>
      </div>
      <div id="mtab-arch" style="display:none;">
        <h3>End-to-End Architecture Flow</h3>
        <div class="modal-arch-flow">${archHtml}</div>
      </div>
      <div class="modal-acts">
        ${p.live ? `<a class="btn btn-p" href="${p.live}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Launch Live App</a>` : ''}
        <a class="btn btn-o" href="${p.github}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> View GitHub Repo</a>
      </div>
    `;

    mCnt.querySelectorAll('.mtab').forEach((tab) => {
      tab.addEventListener('click', () => {
        mCnt.querySelectorAll('.mtab').forEach((t) => t.classList.remove('on'));
        tab.classList.add('on');
        const target = tab.dataset.mtab;
        $('mtab-overview').style.display = target === 'overview' ? 'block' : 'none';
        $('mtab-arch').style.display = target === 'arch' ? 'block' : 'none';
      });
    });

    mbg.classList.add('on');
    if (window.lockScroll) window.lockScroll(true);
    else document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    mbg.classList.remove('on');
    if (window.lockScroll) window.lockScroll(false);
    else document.body.style.overflow = '';
  };

  $('mc').addEventListener('click', closeModal);
  mbg.addEventListener('click', (e) => { if (e.target === mbg) closeModal(); });

  /* ── 12. COMMAND PALETTE (CTRL+K) ───────────────────────────────────────── */
  const cmdBg = $('cmdBg');
  const cmdInput = $('cmdInput');
  const cmdList = $('cmdList');
  let cmdIndex = 0;

  const COMMANDS = [
    { label: '▶ Start Cinematic Auto-Showreel Tour', tag: 'Video Mode', icon: 'fa-solid fa-play', action: () => window.portfolioTour && window.portfolioTour.start() },
    { label: 'Go to About & Interactive Terminal', tag: 'Section', icon: 'fa-solid fa-terminal', action: () => window.goTo('about') },
    { label: 'Go to Tech Orbit & Skills', tag: 'Section', icon: 'fa-solid fa-code', action: () => window.goTo('skills') },
    { label: 'Go to MCA (GTU) Journey Timeline', tag: 'Section', icon: 'fa-solid fa-graduation-cap', action: () => window.goTo('experience') },
    { label: 'Go to Cinema Reel & Projects', tag: 'Section', icon: 'fa-solid fa-film', action: () => window.goTo('projects') },
    { label: 'Go to Contact', tag: 'Section', icon: 'fa-solid fa-envelope', action: () => window.goTo('contact') },
    { label: 'Copy Email (ayaankhalifa4432@gmail.com)', tag: 'Action', icon: 'fa-solid fa-copy', action: () => copyText('ayaankhalifa4432@gmail.com') },
    { label: 'Cycle Theme (Cyber Neon / Obsidian Gold / Frost Light)', tag: 'Theme', icon: 'fa-solid fa-palette', action: () => $('themeBtn').click() },
    { label: 'Toggle UI Sound FX', tag: 'Audio', icon: 'fa-solid fa-volume-high', action: () => audioBtn && audioBtn.click() },
    { label: 'Open GitHub Profile (AyaanKhalifa)', tag: 'External', icon: 'fa-brands fa-github', action: () => window.open('https://github.com/AyaanKhalifa', '_blank', 'noopener') },
    { label: 'Review Resume (Overview & PDF)', tag: 'Modal', icon: 'fa-solid fa-file-lines', action: () => window.openResumeModal && window.openResumeModal('cv') },
    { label: 'Review Bio-Data (Overview & PDF)', tag: 'Modal', icon: 'fa-solid fa-address-card', action: () => window.openResumeModal && window.openResumeModal('bio') },
    { label: 'View Resume PDF (New Tab)', tag: 'View', icon: 'fa-solid fa-eye', action: () => window.open('resume.pdf', '_blank') },
    { label: 'Download Resume PDF', tag: 'File', icon: 'fa-solid fa-file-arrow-down', action: () => { const a = document.createElement('a'); a.href = 'resume.pdf'; a.download = 'Ayaan_Khalifa_Resume.pdf'; a.click(); } },
    { label: 'View CV & Biodata PDF (New Tab)', tag: 'View', icon: 'fa-solid fa-eye', action: () => window.open('cv-biodata.pdf', '_blank') },
    { label: 'Download CV & Biodata PDF', tag: 'File', icon: 'fa-solid fa-id-card', action: () => { const a = document.createElement('a'); a.href = 'cv-biodata.pdf'; a.download = 'Ayaan_Khalifa_CV_Biodata.pdf'; a.click(); } },
    ...PROJECTS.map((p) => ({
      label: `Project: ${p.title}`,
      tag: p.live ? 'Live + Repo' : 'GitHub',
      icon: p.icon,
      action: () => {
        window.goTo('projects');
        window.openProjectModal(p.id);
      }
    }))
  ];

  let filteredCmds = COMMANDS;

  const renderCommands = () => {
    const q = cmdInput.value.trim().toLowerCase();
    filteredCmds = COMMANDS.filter((c) => `${c.label} ${c.tag}`.toLowerCase().includes(q));
    if (cmdIndex >= filteredCmds.length) cmdIndex = 0;

    cmdList.innerHTML = filteredCmds.length
      ? filteredCmds.map((c, idx) => `
          <button type="button" class="cmd-item ${idx === cmdIndex ? 'active' : ''}" data-idx="${idx}">
            <span class="cmd-item-l"><i class="${c.icon}"></i><span>${c.label}</span></span>
            <span class="cmd-item-r">${c.tag}</span>
          </button>
        `).join('')
      : '<div style="padding:1.25rem;text-align:center;color:var(--dim);font-size:0.88rem;">No matching command.</div>';

    cmdList.querySelectorAll('.cmd-item').forEach((item) => {
      item.addEventListener('click', () => {
        const c = filteredCmds[Number(item.dataset.idx)];
        closeCmd();
        if (c) c.action();
      });
    });
  };

  const openCmd = () => {
    cmdInput.value = '';
    cmdIndex = 0;
    renderCommands();
    cmdBg.classList.add('on');
    if (window.lockScroll) window.lockScroll(true);
    else document.body.style.overflow = 'hidden';
    setTimeout(() => cmdInput.focus(), 40);
  };

  const closeCmd = () => {
    cmdBg.classList.remove('on');
    if (window.lockScroll) window.lockScroll(false);
    else document.body.style.overflow = '';
  };

  $('cmdBtn').addEventListener('click', openCmd);
  cmdBg.addEventListener('click', (e) => { if (e.target === cmdBg) closeCmd(); });
  cmdInput.addEventListener('input', () => { cmdIndex = 0; renderCommands(); });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdBg.classList.contains('on') ? closeCmd() : openCmd();
      return;
    }
    if (e.key === 'Escape') {
      closeModal();
      closeCmd();
      closeMenu();
      return;
    }
    if (cmdBg.classList.contains('on')) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdIndex = (cmdIndex + 1) % Math.max(1, filteredCmds.length);
        renderCommands();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdIndex = (cmdIndex - 1 + Math.max(1, filteredCmds.length)) % Math.max(1, filteredCmds.length);
        renderCommands();
      } else if (e.key === 'Enter' && filteredCmds[cmdIndex]) {
        e.preventDefault();
        const target = filteredCmds[cmdIndex];
        closeCmd();
        target.action();
      }
    }
  });

  /* ── 13. TESTIMONIALS SLIDER ────────────────────────────────────────────── */
  (() => {
    let ti = 0;
    const tr = $('tesTr');
    const dots = $$('.td2');
    const goT = (i) => {
      ti = i;
      tr.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach((d, j) => d.classList.toggle('on', j === i));
    };
    $('tPrev').addEventListener('click', () => goT((ti - 1 + dots.length) % dots.length));
    $('tNext').addEventListener('click', () => goT((ti + 1) % dots.length));
    dots.forEach((d, i) => d.addEventListener('click', () => goT(i)));
    setInterval(() => goT((ti + 1) % dots.length), 6000);
  })();

  /* ── 14. CONTACT FORM (MULTI-RELAY + INSTANT PRE-FILLED FALLBACK) ──────── */
  (() => {
    const form = $('conForm');
    const sub = $('subBtn');
    const fallbackBox = $('conFallback');
    const fbWa = $('fbWhatsapp');
    const fbGm = $('fbGmail');
    const fbMail = $('fbMailto');
    const fbCopy = $('fbCopy');

    // Free Tier Relay Options (pick either 100% free option below):
    // 1. Web3Forms Free Key (250 emails/mo free at https://web3forms.com/#start — no card needed)
    // 2. Google Apps Script Web App URL (100% free forever via your own Gmail)
    const WEB3FORMS_KEY = '';
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwdAorfXNJCHR4Y2swq-3hiDQlhUFBeKX5DRTwjNgH3gqsU2dtV4x4Yexb8kwHltdEAlA/exec';
    const TARGET_EMAIL = 'ayaankhalifa4432@gmail.com';
    const TARGET_WA = '918799097673';

    const fields = [
      { id: 'nm', err: 'nmE', fn: (v) => v.length >= 2, msg: 'Please enter at least 2 characters.' },
      { id: 'em', err: 'emE', fn: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email address.' },
      { id: 'sb', err: 'sbE', fn: (v) => v.length >= 3, msg: 'Please enter a subject (min 3 chars).' },
      { id: 'ms', err: 'msE', fn: (v) => v.length >= 10, msg: 'Please enter at least 10 characters.' }
    ];

    const validate = ({ id, err, fn, msg }, force = false) => {
      const el = $(id);
      const errEl = $(err);
      const v = el.value.trim();
      const ok = fn(v);
      const showErr = !ok && (v.length > 0 || force);
      el.classList.toggle('err', showErr);
      errEl.textContent = showErr ? msg : '';
      return ok;
    };

    const getFormattedPayload = () => {
      const name = $('nm').value.trim();
      const email = $('em').value.trim();
      const subject = $('sb').value.trim();
      const message = $('ms').value.trim();
      const body = `Hi Ayaan,\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`;
      return { name, email, subject, message, body };
    };

    const updateFallbackLinks = () => {
      const { name, email, subject, message, body } = getFormattedPayload();
      if (fbWa) {
        const waText = `Hi Ayaan! *Portfolio Contact*%0A*Name:* ${encodeURIComponent(name)}%0A*Email:* ${encodeURIComponent(email)}%0A*Subject:* ${encodeURIComponent(subject)}%0A*Message:* ${encodeURIComponent(message)}`;
        fbWa.href = `https://wa.me/${TARGET_WA}?text=${waText}`;
      }
      if (fbGm) {
        fbGm.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(TARGET_EMAIL)}&su=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(body)}`;
      }
      if (fbMail) {
        fbMail.href = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(body)}`;
      }
    };

    if (fbCopy) {
      fbCopy.addEventListener('click', () => {
        const { body } = getFormattedPayload();
        navigator.clipboard?.writeText(`To: ${TARGET_EMAIL}\n\n${body}`);
        showToast('Formatted message & email copied!', 'ok');
      });
    }

    fields.forEach((f) => $(f.id).addEventListener('input', () => validate(f)));

    const postWithTimeout = async (url, options, timeoutMs = 5500) => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      try {
        const res = await fetch(url, { ...options, signal: ctrl.signal });
        let data = {};
        try { data = await res.json(); } catch {}
        if (!res.ok || data.success === false || data.success === 'false') {
          throw new Error(data.message || `HTTP ${res.status}`);
        }
        return data;
      } finally {
        clearTimeout(timer);
      }
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!fields.map((f) => validate(f, true)).every(Boolean)) {
        showToast('Please check the highlighted fields.', 'er');
        return;
      }

      if (fallbackBox) fallbackBox.hidden = true;
      sub.disabled = true;
      sub.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>&nbsp; Sending...';

      const { name, email, subject, message } = getFormattedPayload();
      let sent = false;

      // Primary 1: Google Apps Script (100% free, unlimited personal Gmail relay)
      if (!sent && GOOGLE_SCRIPT_URL) {
        try {
          await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ name, email, subject, message })
          });
          sent = true;
        } catch {}
      }

      // Primary 2: Web3Forms Free Tier (if configured)
      if (!sent && WEB3FORMS_KEY) {
        try {
          await postWithTimeout('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ access_key: WEB3FORMS_KEY, name, email, subject, message })
          });
          sent = true;
        } catch {}
      }

      // Primary 3: FormSubmit AJAX relay (strict HTTP + JSON status check)
      if (!sent) {
        try {
          await postWithTimeout(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, subject, message, _captcha: false })
          });
          sent = true;
        } catch {}
      }

      if (sent) {
        showToast("Message sent! I'll reply soon 🚀", 'ok');
        form.reset();
        fields.forEach((f) => {
          $(f.id).classList.remove('err');
          $(f.err).textContent = '';
        });
      } else {
        updateFallbackLinks();
        if (fallbackBox) {
          fallbackBox.hidden = false;
          fallbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        showToast('Direct mail relay offline — choose WhatsApp or Gmail below!', 'in');
      }

      sub.disabled = false;
      sub.innerHTML = '<i class="fa-solid fa-paper-plane"></i>&nbsp; Send Message';
    });
  })();

  /* ── 15. 4-THEME CYCLER (CYBER -> GOLD -> EMERALD -> FROST LIGHT) ──────── */
  (() => {
    const THEMES = ['cyber', 'gold', 'emerald', 'light'];
    const ICONS = {
      cyber: '<i class="fa-solid fa-bolt" style="color:#a855f7"></i>',
      gold: '<i class="fa-solid fa-crown" style="color:#fbbf24"></i>',
      emerald: '<i class="fa-solid fa-leaf" style="color:#10b981"></i>',
      light: '<i class="fa-solid fa-sun" style="color:#f59e0b"></i>'
    };
    const NAMES = { cyber: 'Cyber Neon', gold: 'Obsidian Gold', emerald: 'Emerald Matrix', light: 'Frost Light' };

    const applyTheme = (theme) => {
      const valid = THEMES.includes(theme) ? theme : 'cyber';
      document.documentElement.setAttribute('data-theme', valid);
      $('themeBtn').innerHTML = ICONS[valid];
      $('themeBtn').title = `Theme: ${NAMES[valid]} (click to switch)`;
      localStorage.setItem('ak-theme-v3', valid);
      $$('[data-set-theme]').forEach((b) => b.classList.toggle('on', b.dataset.setTheme === valid));
    };

    window.setPortfolioTheme = (theme) => {
      applyTheme(theme);
      showToast(`Theme: ${NAMES[theme] || theme}`, 'ok');
    };

    const saved = localStorage.getItem('ak-theme-v3') || 'cyber';
    applyTheme(saved);

    $('themeBtn').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'cyber';
      const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
      window.setPortfolioTheme(next);
    });
  })();

  /* ── 16. WHATSAPP ASSISTANT CHATBOT ─────────────────────────────────────── */
  (() => {
    const waFab = $('waFab');
    const waBox = $('waBox');
    const waClose = $('waClose');
    const waMsgs = $('waMsgs');
    const waInput = $('waInput');
    const waSendBot = $('waSendBot');
    const waDirectLink = $('waDirectLink');
    const waChips = $('waChips');
    if (!waFab || !waBox || !waMsgs) return;

    const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

    const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const scrollBottom = () => { waMsgs.scrollTop = waMsgs.scrollHeight; };

    const appendMsg = (html, role = 'bot') => {
      const div = document.createElement('div');
      div.className = `wa-msg ${role}`;
      div.innerHTML = `<p>${html}</p><span class="wa-time">${nowTime()}</span>`;
      waMsgs.appendChild(div);
      scrollBottom();
      return div;
    };

    const WA_REPLIES = {
      hire: `I'm available for <strong>Full-Stack / AI roles, internships &amp; freelance builds</strong>! <br><a href="https://wa.me/918799097673?text=Hi%20Ayaan!%20I%20would%20like%20to%20discuss%20a%20project%20or%20role." target="_blank" rel="noopener" style="color:#4ade80;text-decoration:underline;">Message me directly on WhatsApp ↗</a>`,
      projects: `I've shipped <strong>14+ projects</strong> including <em>EL AI Studio</em>, <em>heyo.</em>, <em>EARTH 3D</em>, <em>Habibi Airways</em>, <em>WorkFlow Pro</em>, and <em>Royale Vista HMS</em>. <button type="button" onclick="goTo('projects')" style="color:var(--c1);text-decoration:underline;margin-left:2px;">Jump to Cinema Reel ↓</button>`,
      stack: `My core stack: <strong>React, TypeScript, Three.js, GSAP</strong> on frontend; <strong>Python (FastAPI), PHP, Node.js, Flutter</strong> on backend/mobile; plus <strong>MySQL, Firebase, Supabase &amp; Agentic AI</strong>.`,
      resume: `Review or download both documents separately:<br>
        <strong>Resume:</strong> <button type="button" onclick="window.openResumeModal && window.openResumeModal('cv')" style="color:var(--c1);text-decoration:underline;">Review</button> · <a href="resume.pdf" target="_blank" rel="noopener" style="color:var(--v3);text-decoration:underline;">View</a> · <a href="resume.pdf" download="Ayaan_Khalifa_Resume.pdf" style="color:#4ade80;text-decoration:underline;">Download ↓</a><br>
        <strong>Bio-Data:</strong> <button type="button" onclick="window.openResumeModal && window.openResumeModal('bio')" style="color:var(--c1);text-decoration:underline;">Review</button> · <a href="cv-biodata.pdf" target="_blank" rel="noopener" style="color:var(--v3);text-decoration:underline;">View</a> · <a href="cv-biodata.pdf" download="Ayaan_Khalifa_CV_Biodata.pdf" style="color:#4ade80;text-decoration:underline;">Download ↓</a>`,
      edu: `I completed my <strong>BCA at VNSGU (2026)</strong> with a 120h React internship at Thats End Technology, and I'm currently pursuing my <strong>MCA at GTU</strong>.`
    };

    const getBotReply = (text) => {
      const t = text.toLowerCase();
      if (/hire|freelance|job|intern|work|price|cost|quote|collaborate/.test(t)) return WA_REPLIES.hire;
      if (/project|demo|github|earth|habibi|heyo|el|jarvis|hotel/.test(t)) return WA_REPLIES.projects;
      if (/stack|skill|react|python|php|flutter|three|ai|tech|lang/.test(t)) return WA_REPLIES.stack;
      if (/resume|cv|pdf/.test(t)) return WA_REPLIES.resume;
      if (/edu|mca|gtu|bca|vnsgu|college|study/.test(t)) return WA_REPLIES.edu;
      if (/hi|hello|hey|salam|namaste/.test(t)) {
        return `Hey! 👋 Great to meet you. Tap a chip below or click the green WhatsApp icon to message me directly at <strong>+91 87990 97673</strong>.`;
      }
      const enc = encodeURIComponent(`Hi Ayaan! ${text}`);
      return `Got it! Click below to send this directly to my WhatsApp and I'll reply ASAP:<br><a href="https://wa.me/918799097673?text=${enc}" target="_blank" rel="noopener" style="color:#4ade80;text-decoration:underline;">Send "${escapeHtml(text)}" on WhatsApp ↗</a>`;
    };

    const replyWithTyping = (userText, replyKey = null) => {
      appendMsg(escapeHtml(userText), 'user');
      const typing = document.createElement('div');
      typing.className = 'wa-msg bot';
      typing.innerHTML = '<div class="wa-typing"><span></span><span></span><span></span></div>';
      waMsgs.appendChild(typing);
      scrollBottom();

      setTimeout(() => {
        typing.remove();
        const ans = replyKey ? WA_REPLIES[replyKey] : getBotReply(userText);
        appendMsg(ans, 'bot');
        if (window.playUiTone) window.playUiTone(680, 0.05, 0.025);
      }, 520);
    };

    waFab.addEventListener('click', () => {
      const open = waBox.classList.toggle('on');
      if (open && waInput) setTimeout(() => waInput.focus(), 80);
    });

    if (waClose) waClose.addEventListener('click', () => waBox.classList.remove('on'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') waBox.classList.remove('on');
    });

    if (waChips) {
      waChips.querySelectorAll('.wa-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          const k = chip.dataset.q;
          replyWithTyping(chip.textContent.trim(), k);
        });
      });
    }

    const sendUserInput = () => {
      const val = (waInput?.value || '').trim();
      if (!val) return;
      waInput.value = '';
      replyWithTyping(val);
    };

    if (waSendBot) waSendBot.addEventListener('click', sendUserInput);
    if (waInput) {
      waInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendUserInput();
      });
      waInput.addEventListener('input', () => {
        const msg = waInput.value.trim() || "Hi Ayaan! I saw your portfolio and would love to connect.";
        if (waDirectLink) waDirectLink.href = `https://wa.me/918799097673?text=${encodeURIComponent(msg)}`;
      });
    }
  })();

  $('yr').textContent = new Date().getFullYear();
})();
