/* ═════════════════════════════════════════════════════════════════════════════
   AYAAN KHALIFA — INTERACTIVE LIVE LAB ENGINE
   Agentic AI Simulator · Glassmorphism Studio · Payroll/Fare Calc · SVG Flow
═════════════════════════════════════════════════════════════════════════════ */

(() => {
  const $ = (id) => document.getElementById(id);
  const $$ = (sel) => document.querySelectorAll(sel);

  /* ── 1. LIVE LAB TAB SWITCHING ──────────────────────────────────────────── */
  const labTabs = $$('#labTabs .lab-tab');
  const labPanels = $$('.lab-panel');

  labTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.lab;
      labTabs.forEach((t) => t.classList.toggle('on', t === tab));
      labPanels.forEach((p) => p.classList.toggle('on', p.id === `lab-${target}`));
    });
  });

  /* ── 2. AGENTIC AI REASONING SIMULATOR ──────────────────────────────────── */
  const aiInput = $('aiSimInput');
  const aiRunBtn = $('aiSimRun');
  const aiTrace = $('aiSimTrace');

  const SIM_ROUTES = [
    {
      match: /flight|dubai|surat|airways|seat|book/i,
      steps: [
        ['INTENT', 'Detected Habibi Airways Flight Search & Seat Reservation workflow'],
        ['TOOL_CALL', 'query_flights(origin="STV", dest="DXB", class="Flex+") -> 3 flights found'],
        ['FIREBASE', 'Locking seat 14A in Firestore transaction & generating jsPDF boarding pass'],
        ['OUTPUT', 'Flight HA-402 confirmed! Boarding pass PDF ready for download.']
      ]
    },
    {
      match: /qr|heyo|intro|token|scan/i,
      steps: [
        ['INTENT', 'Detected heyo. Privacy-First Ephemeral QR Intro flow'],
        ['CRYPTO', 'Generated 192-bit opaque token (zero PII embedded inside QR payload)'],
        ['SUPABASE', 'RPC create_qr_token(ttl=30s) -> active & revocable on demand'],
        ['OUTPUT', 'Shareable 30-second intro QR ready. Auto-expires after scan!']
      ]
    },
    {
      match: /hotel|room|royale|vista|guest/i,
      steps: [
        ['INTENT', 'Detected Royale Vista HMS Reservation & RBAC Availability check'],
        ['MYSQL_LOCK', 'Running overlap query on reservations table for Suite #204'],
        ['RBAC_AUTH', 'Verified Guest & Staff portal permissions cleanly'],
        ['OUTPUT', 'Suite #204 available! Instant reservation confirmed without double-booking.']
      ]
    }
  ];

  const runAiSim = (promptText) => {
    if (!aiTrace) return;
    const text = (promptText || aiInput?.value || '').trim();
    if (!text) return;

    const matched = SIM_ROUTES.find((r) => r.match.test(text)) || {
      steps: [
        ['INTENT', `EL AI Phonetic Parser normalized prompt: "${text}"`],
        ['PLANNER', 'Selected Python FastAPI + LLM tool chain for multi-step execution'],
        ['SANDBOX', 'Executed tool call & validated structured JSON output schema'],
        ['OUTPUT', 'Task completed cleanly in 180ms with full trace telemetry.']
      ]
    };

    aiTrace.innerHTML = '';
    matched.steps.forEach(([badge, msg], idx) => {
      setTimeout(() => {
        const row = document.createElement('div');
        row.className = 'ai-step';
        row.innerHTML = `<span class="ai-step-badge">${badge}</span><span>${msg}</span>`;
        aiTrace.appendChild(row);
      }, idx * 260);
    });
  };

  if (aiRunBtn) aiRunBtn.addEventListener('click', () => runAiSim());
  if (aiInput) {
    aiInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') runAiSim();
    });
  }
  $$('.ai-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (aiInput) aiInput.value = chip.dataset.prompt;
      runAiSim(chip.dataset.prompt);
    });
  });

  // Boot initial trace preview
  runAiSim('Book a flight Surat to Dubai');

  /* ── 3. LIVE GLASSMORPHISM STUDIO ───────────────────────────────────────── */
  const gBlur = $('gBlur');
  const gAlpha = $('gAlpha');
  const gHue = $('gHue');
  const gCard = $('glassPreviewCard');
  const gCode = $('glassCodeOut');
  const gCopyBtn = $('copyGlassCssBtn');

  const updateGlass = () => {
    if (!gBlur || !gAlpha || !gHue || !gCard || !gCode) return;
    const blur = gBlur.value;
    const alpha = (Number(gAlpha.value) / 100).toFixed(2);
    const hue = gHue.value;

    $('gBlurVal').textContent = `${blur}px`;
    $('gAlphaVal').textContent = alpha;
    $('gHueVal').textContent = `${hue}deg`;

    const bg = `hsla(${hue}, 65%, 22%, ${alpha})`;
    const border = `hsla(${hue}, 85%, 68%, 0.42)`;
    gCard.style.background = bg;
    gCard.style.backdropFilter = `blur(${blur}px)`;
    gCard.style.webkitBackdropFilter = `blur(${blur}px)`;
    gCard.style.border = `1px solid ${border}`;
    gCard.style.boxShadow = `0 20px 50px hsla(${hue}, 80%, 20%, 0.45)`;

    gCode.textContent = `background: ${bg};\nbackdrop-filter: blur(${blur}px);\nborder: 1px solid ${border};\nborder-radius: 20px;`;
  };

  [gBlur, gAlpha, gHue].forEach((inp) => inp && inp.addEventListener('input', updateGlass));
  updateGlass();

  if (gCopyBtn) {
    gCopyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(gCode.textContent);
      } catch {
        // ignore
      }
      gCopyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied CSS';
      setTimeout(() => {
        gCopyBtn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy CSS';
      }, 1600);
    });
  }

  /* ── 4. WORKFLOW PRO PAYROLL & FARE ESTIMATOR ───────────────────────────── */
  const calcHours = $('calcHours');
  const calcRate = $('calcRate');
  const calcBonus = $('calcBonus');
  const calcDeduct = $('calcDeduct');

  const updatePayroll = () => {
    if (!calcHours || !calcRate || !calcBonus || !calcDeduct) return;
    const hrs = Math.max(0, Number(calcHours.value) || 0);
    const rate = Math.max(0, Number(calcRate.value) || 0);
    const bonus = Math.max(0, Number(calcBonus.value) || 0);
    const deduct = Math.max(0, Number(calcDeduct.value) || 0);
    const gross = hrs * rate + bonus;
    const net = Math.max(0, gross - deduct);

    $('calcNetOut').textContent = `₹${net.toLocaleString('en-IN')}`;
    $('calcBreakOut').textContent = `Base: ₹${(hrs * rate).toLocaleString('en-IN')} · Bonus: +₹${bonus.toLocaleString('en-IN')} · Fines/Leave: -₹${deduct.toLocaleString('en-IN')}`;
  };

  [calcHours, calcRate, calcBonus, calcDeduct].forEach((el) => el && el.addEventListener('input', updatePayroll));
  updatePayroll();
})();
