/* ═════════════════════════════════════════════════════════════════════════════
   AYAAN KHALIFA — TELEMETRY, ARCHITECTURE, CODE PLAYGROUND, CREDENTIALS & STUDIO FX
═════════════════════════════════════════════════════════════════════════════ */

(() => {
  const $ = (id) => document.getElementById(id);
  const $$ = (sel) => document.querySelectorAll(sel);

  /* ── 1. LANGUAGE DNA MATRIX ─────────────────────────────────────────────── */
  const dnaContainer = $('dnaList');
  const dnaItems = window.PORTFOLIO_DNA || [];

  if (dnaContainer && dnaItems.length) {
    dnaContainer.innerHTML = dnaItems.map((d) => `
      <div class="dna-row">
        <div class="dna-meta">
          <strong><i class="${d.icon || 'fa-solid fa-code'}"></i> ${d.name}</strong>
          <span>${d.note} · ${d.pct}%</span>
        </div>
        <div class="dna-bar">
          <div class="dna-fill" data-w="${d.pct}" style="background:${d.color};"></div>
        </div>
      </div>
    `).join('');

    const dnaObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll('.dna-fill').forEach((bar) => {
          bar.style.width = `${bar.dataset.w}%`;
        });
        dnaObs.unobserve(entry.target);
      });
    }, { threshold: 0.2 });

    dnaObs.observe(dnaContainer);
  }

  /* ── 2. INTERACTIVE CONTRIBUTION HEATMAP ────────────────────────────────── */
  const hmGrid = $('heatmapGrid');
  const hmHoverLabel = $('hmHoverLabel');
  if (hmGrid) {
    const totalCells = 26 * 7;
    const cellsHtml = [];
    for (let i = 0; i < totalCells; i++) {
      // Deterministic realistic ship velocity pattern (higher toward recent weeks)
      const wave = Math.sin(i * 0.42) + Math.cos(i * 0.19) + (i / totalCells) * 1.3;
      const lvl = wave > 2.0 ? 4 : wave > 1.25 ? 3 : wave > 0.55 ? 2 : wave > 0.05 ? 1 : 0;
      const cls = lvl > 0 ? `hm-cell hm-l${lvl}` : 'hm-cell';
      const commits = lvl === 0 ? 0 : lvl * 2 + (i % 3);
      const wk = Math.floor(i / 7) + 1;
      cellsHtml.push(`<div class="${cls}" data-info="Week ${wk} · ${commits} contributions" title="Week ${wk}: ${commits} contributions"></div>`);
    }
    hmGrid.innerHTML = cellsHtml.join('');

    hmGrid.addEventListener('mouseover', (e) => {
      const cell = e.target.closest('.hm-cell');
      if (cell && hmHoverLabel) hmHoverLabel.textContent = cell.dataset.info;
    });
    hmGrid.addEventListener('mouseleave', () => {
      if (hmHoverLabel) hmHoverLabel.textContent = 'Hover any cell to inspect weekly velocity';
    });
  }

  /* ── 3. INTERACTIVE SYSTEM ARCHITECTURE BLUEPRINT ───────────────────────── */
  const archNodesEl = $('archNodes');
  const archInspectorEl = $('archInspectorText');
  const archNodes = window.PORTFOLIO_ARCH_NODES || [];

  if (archNodesEl && archNodes.length) {
    const selectArch = (idx) => {
      archNodesEl.querySelectorAll('.arch-node').forEach((n, i) => n.classList.toggle('active', i === idx));
      const item = archNodes[idx];
      if (archInspectorEl && item) {
        archInspectorEl.innerHTML = `<span>${item.step} (${item.title}):</span> ${item.detail}`;
      }
    };

    archNodesEl.innerHTML = archNodes.map((n, idx) => `
      <button type="button" class="arch-node ${idx === 0 ? 'active' : ''}" data-arch="${idx}">
        <div class="arch-node-step"><i class="${n.icon || 'fa-solid fa-layer-group'}"></i> ${n.step}</div>
        <h4>${n.title}</h4>
        <p>${n.short}</p>
      </button>
    `).join('');

    archNodesEl.querySelectorAll('.arch-node').forEach((btn) => {
      btn.addEventListener('click', () => selectArch(Number(btn.dataset.arch)));
    });
    selectArch(0);
  }

  /* ── 4. CODE CRAFT INTERACTIVE SNIPPET SHOWCASE ─────────────────────────── */
  const codeTabsEl = $('codeTabs');
  const codeBlockEl = $('codeSnippetPre');
  const codeLangEl = $('codeLangBadge');
  const copyCodeBtn = $('copyCodeBtn');
  const snippets = window.PORTFOLIO_CODE_SNIPPETS || {};

  if (codeTabsEl && codeBlockEl) {
    const keys = Object.keys(snippets);
    let currentKey = keys[0];

    const renderSnippet = (k) => {
      currentKey = k;
      const snip = snippets[k];
      if (!snip) return;
      codeTabsEl.querySelectorAll('.sk-tab').forEach((t) => t.classList.toggle('on', t.dataset.code === k));
      if (codeLangEl) codeLangEl.textContent = snip.lang;
      codeBlockEl.textContent = snip.code;
    };

    codeTabsEl.innerHTML = keys.map((k, idx) => `
      <button type="button" class="sk-tab ${idx === 0 ? 'on' : ''}" data-code="${k}">${snippets[k].label}</button>
    `).join('');

    codeTabsEl.querySelectorAll('.sk-tab').forEach((btn) => {
      btn.addEventListener('click', () => renderSnippet(btn.dataset.code));
    });
    renderSnippet(currentKey);

    if (copyCodeBtn) {
      copyCodeBtn.addEventListener('click', async () => {
        const text = snippets[currentKey]?.code || '';
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          // ignore
        }
        copyCodeBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
        setTimeout(() => {
          copyCodeBtn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy Code';
        }, 1800);
      });
    }
  }

  /* ── 5. CREDENTIALS & COURSEWORK GRID ───────────────────────────────────── */
  const credGrid = $('credGrid');
  const creds = window.PORTFOLIO_CREDENTIALS || [];
  if (credGrid && creds.length) {
    credGrid.innerHTML = creds.map((c) => `
      <article class="cred-card">
        <div class="cred-top">
          <div class="cred-ico"><i class="${c.icon}"></i></div>
          <span class="cred-yr">${c.year}</span>
        </div>
        <h3>${c.title}</h3>
        <div class="cred-org">${c.org}</div>
        <p>${c.desc}</p>
      </article>
    `).join('');
  }

  /* ── 6. RECRUITER FAQ ACCORDION ─────────────────────────────────────────── */
  const faqList = $('faqList');
  const faqs = window.PORTFOLIO_FAQ || [];
  if (faqList && faqs.length) {
    faqList.innerHTML = faqs.map((f, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="faq-q" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${f.q}</span>
          <i class="fa-solid fa-plus"></i>
        </button>
        <div class="faq-a">${f.a}</div>
      </div>
    `).join('');

    faqList.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  /* ── 7. FLOATING STUDIO FX CUSTOMIZER DRAWER ────────────────────────────── */
  const studioFab = $('studioFab');
  const studioPanel = $('studioPanel');
  const studioClose = $('studioClose');

  if (studioFab && studioPanel) {
    studioFab.addEventListener('click', () => studioPanel.classList.toggle('on'));
    if (studioClose) studioClose.addEventListener('click', () => studioPanel.classList.remove('on'));

    // Theme Selector Pills
    studioPanel.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.setTheme;
        if (window.setPortfolioTheme) window.setPortfolioTheme(theme);
        studioPanel.querySelectorAll('[data-set-theme]').forEach((b) => b.classList.toggle('on', b.dataset.setTheme === theme));
      });
    });

    // Motion Speed Pills
    studioPanel.querySelectorAll('[data-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sp = btn.dataset.speed;
        document.body.classList.remove('speed-hyper', 'speed-calm');
        if (sp === 'hyper') document.body.classList.add('speed-hyper');
        if (sp === 'calm') document.body.classList.add('speed-calm');
        studioPanel.querySelectorAll('[data-speed]').forEach((b) => b.classList.toggle('on', b.dataset.speed === sp));
      });
    });

    // Effect Toggles
    const bindToggle = (id, handler) => {
      const el = $(id);
      if (!el) return;
      el.addEventListener('click', () => {
        const off = el.classList.toggle('off');
        const badge = el.querySelector('span');
        if (badge) badge.textContent = off ? 'OFF' : 'ON';
        handler(!off);
      });
    };

    bindToggle('togVideo', (on) => {
      document.body.classList.toggle('no-video', !on);
      const v = $('heroBgVideo');
      if (v) {
        if (on) v.play().catch(() => {});
        else v.pause();
      }
    });
    bindToggle('togWebGL', (on) => {
      const c = $('heroWebGL');
      if (c) c.style.opacity = on ? '1' : '0';
    });
    bindToggle('togCursor', (on) => document.body.classList.toggle('no-cursor', !on));
    bindToggle('togGrain', (on) => document.body.classList.toggle('no-grain', !on));
  }

  /* ── 8. INTERACTIVE RESUME & BIO-DATA PREVIEW MODAL ─────────────────────── */
  window.openResumeModal = (initialTab = 'cv') => {
    const mbg = $('mbg');
    const mCnt = $('mCnt');
    if (!mbg || !mCnt) return;
    const isBio = initialTab === 'bio';

    mCnt.innerHTML = `
      <div class="sec-tag" style="margin-bottom:0.75rem;"><i class="fa-solid fa-id-card"></i> Interactive CV &amp; Bio-Data</div>
      <h2 id="modalTitle">Ayaan Khalifa — Resume &amp; Bio-Data</h2>
      <p>MCA Student at Gujarat Technological University (GTU) · BCA Graduate (VNSGU, 2026) · Full-Stack &amp; Agentic AI Engineer</p>

      <div class="modal-tabs">
        <button type="button" class="mtab ${!isBio ? 'on' : ''}" data-cvtab="cv"><i class="fa-solid fa-file-lines"></i> Resume Review</button>
        <button type="button" class="mtab ${isBio ? 'on' : ''}" data-cvtab="bio"><i class="fa-solid fa-address-card"></i> Bio-Data Review</button>
        <button type="button" class="mtab" data-cvtab="pdf-cv"><i class="fa-solid fa-file-pdf"></i> Resume PDF Frame</button>
        <button type="button" class="mtab" data-cvtab="pdf-bio"><i class="fa-solid fa-id-badge"></i> Biodata PDF Frame</button>
      </div>

      <div class="resume-sheet" id="cvtab-cv" style="display:${!isBio ? 'grid' : 'none'};">
        <div class="rs-block">
          <h4><i class="fa-solid fa-graduation-cap"></i> Education</h4>
          <ul>
            <li><strong>Master of Computer Applications (MCA)</strong> — Gujarat Technological University (GTU) · 2026 – Present</li>
            <li><strong>Bachelor of Computer Applications (BCA)</strong> — VNSGU, Surat · 2023 – 2026 (CGPA 6.88)</li>
          </ul>
        </div>
        <div class="rs-block">
          <h4><i class="fa-solid fa-laptop-code"></i> Experience &amp; Projects</h4>
          <ul>
            <li><strong>Web Development Intern</strong> — Thats End Technology (Oct – Nov 2025, 120 Hours · "Very Good" Rating)</li>
            <li><strong>Flagship Builds</strong> — EL AI Studio, heyo., EARTH 3D, Habibi Airways, WorkFlow Pro, Royale Vista HMS, Jarvis AI</li>
          </ul>
        </div>
        <div class="rs-block">
          <h4><i class="fa-solid fa-code"></i> Core Technical Stack</h4>
          <p>React.js, TypeScript, JavaScript (ES2024+), Three.js, GSAP, Tailwind CSS, Python (FastAPI), PHP, Node.js, Flutter/Dart, MySQL, Firebase, Supabase, MongoDB, Prompt Engineering &amp; Agentic AI.</p>
        </div>
      </div>

      <div class="resume-sheet" id="cvtab-bio" style="display:${isBio ? 'grid' : 'none'};">
        <div class="rs-block">
          <h4><i class="fa-solid fa-user"></i> Personal Details</h4>
          <ul>
            <li><strong>Full Name:</strong> Ayaan Khalifa</li>
            <li><strong>Date of Birth:</strong> 27 June 2006</li>
            <li><strong>Gender / Marital Status:</strong> Male · Single</li>
            <li><strong>Nationality:</strong> Indian</li>
            <li><strong>Address:</strong> Chikhli, Navsari, Gujarat 396521, India</li>
            <li><strong>Contact:</strong> +91 87990 97673 · ayaankhalifa4432@gmail.com</li>
          </ul>
        </div>
        <div class="rs-block">
          <h4><i class="fa-solid fa-language"></i> Languages Known</h4>
          <ul>
            <li><strong>English:</strong> Proficient &nbsp;|&nbsp; <strong>Hindi:</strong> Fluent</li>
            <li><strong>Gujarati:</strong> Native / Bilingual &nbsp;|&nbsp; <strong>Urdu:</strong> Conversational</li>
          </ul>
        </div>
        <div class="rs-block">
          <h4><i class="fa-solid fa-heart"></i> Interests</h4>
          <p>Music &amp; Cinema, Traveling &amp; Exploring, Continuous Learning</p>
        </div>
      </div>

      <div id="cvtab-pdf-cv" style="display:none;">
        <iframe src="resume.pdf" title="Ayaan Khalifa Resume PDF" style="width:100%;height:380px;border:1px solid var(--border);border-radius:14px;background:#0a0d1c;"></iframe>
      </div>

      <div id="cvtab-pdf-bio" style="display:none;">
        <iframe src="cv-biodata.pdf" title="Ayaan Khalifa CV and Biodata PDF" style="width:100%;height:380px;border:1px solid var(--border);border-radius:14px;background:#0a0d1c;"></iframe>
      </div>

      <div class="doc-action-grid">
        <div class="doc-action-box">
          <span class="doc-action-title"><i class="fa-solid fa-file-lines"></i> Resume (resume.pdf)</span>
          <div class="doc-action-btns">
            <a class="pact pact-gh" href="resume.pdf" target="_blank" rel="noopener"><i class="fa-solid fa-eye"></i> View</a>
            <a class="pact pact-live" href="resume.pdf" download="Ayaan_Khalifa_Resume.pdf"><i class="fa-solid fa-download"></i> Download</a>
          </div>
        </div>
        <div class="doc-action-box">
          <span class="doc-action-title"><i class="fa-solid fa-id-card"></i> CV &amp; Bio-Data (cv-biodata.pdf)</span>
          <div class="doc-action-btns">
            <a class="pact pact-gh" href="cv-biodata.pdf" target="_blank" rel="noopener"><i class="fa-solid fa-eye"></i> View</a>
            <a class="pact pact-live" href="cv-biodata.pdf" download="Ayaan_Khalifa_CV_Biodata.pdf"><i class="fa-solid fa-download"></i> Download</a>
          </div>
        </div>
      </div>
    `;

    const allTabs = ['cv', 'bio', 'pdf-cv', 'pdf-bio'];
    mCnt.querySelectorAll('[data-cvtab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        mCnt.querySelectorAll('[data-cvtab]').forEach((t) => t.classList.remove('on'));
        tab.classList.add('on');
        const active = tab.dataset.cvtab;
        allTabs.forEach((k) => {
          const panel = $(`cvtab-${k}`);
          if (panel) panel.style.display = k === active ? (k.startsWith('pdf') ? 'block' : 'grid') : 'none';
        });
      });
    });

    mbg.classList.add('on');
    if (window.lockScroll) window.lockScroll(true);
    else document.body.style.overflow = 'hidden';
  };

  $$('.open-resume-btn').forEach((btn) => btn.addEventListener('click', () => window.openResumeModal(btn.dataset.cvtab || 'cv')));
})();
