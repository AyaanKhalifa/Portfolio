/* ═════════════════════════════════════════════════════════════════════════════
   AYAAN KHALIFA — PORTFOLIO DATA REPOSITORY
   14 GitHub Projects · Architecture Flows · Coursework · Language DNA · FAQ
═════════════════════════════════════════════════════════════════════════════ */

window.PORTFOLIO_PROJECTS = [
  {
    id: 'el',
    title: 'EL AI Studio',
    category: 'ai3d',
    categoryLabel: 'AI & 3D Studio',
    featured: true,
    image: 'assets/projects/el.jpg',
    icon: 'fa-solid fa-wand-magic-sparkles',
    accent: '#ff2d78',
    accentSoft: 'rgba(255, 45, 120, 0.34)',
    year: '2026',
    role: 'AI & 3D Architect',
    impact: 'Autonomous Voice/Text Agent',
    summary: 'Cyberpunk 3D emotive neural assistant & autonomous coding studio with phonetic NLP comprehension and WhatsApp/desktop automation.',
    tech: ['React', 'Three.js', 'FastAPI', 'Agentic AI'],
    live: 'https://elai-sepia.vercel.app',
    github: 'https://github.com/AyaanKhalifa/El',
    highlights: [
      'Interactive Three.js cyberpunk 3D companion interface',
      'Broken English & phonetic intent comprehension engine',
      'Automated WhatsApp messaging & call routing workflows',
      'FastAPI backend orchestrating autonomous coding tasks'
    ],
    architecture: [
      { stage: '01 · Perception', detail: 'React + Three.js 3D avatar listens to natural/phonetic commands.' },
      { stage: '02 · Intent Router', detail: 'FastAPI NLP pipeline normalizes broken English into structured intents.' },
      { stage: '03 · Agentic Tools', detail: 'Dispatches WhatsApp deep-links, system commands, and code generation.' },
      { stage: '04 · Live Feedback', detail: 'Streams real-time status & emotive avatar animation back to UI.' }
    ]
  },
  {
    id: 'heyo',
    title: 'heyo. — Privacy-First Intro',
    category: 'fullstack',
    categoryLabel: 'Full-Stack App',
    featured: true,
    image: 'assets/projects/heyo.jpg',
    icon: 'fa-solid fa-qrcode',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.32)',
    year: '2026',
    role: 'Full-Stack Lead',
    impact: 'Zero-PII Ephemeral QR Auth',
    summary: 'Calm, consensual real-life social introduction platform using temporary, revocable 192-bit QR codes with zero PII inside the QR.',
    tech: ['React', 'Supabase', 'Framer Motion', 'QRCode'],
    live: 'https://heyo-sandy.vercel.app',
    github: 'https://github.com/AyaanKhalifa/heyo',
    highlights: [
      'Cryptographically random 192-bit QR intro tokens',
      'Configurable auto-expiry windows (10s, 30s, 60s, 120s)',
      'Instant token revocation and server-side validation via Supabase',
      'Privacy-first design: no public feeds, no follower counts, no GPS tracking'
    ],
    architecture: [
      { stage: '01 · Token Mint', detail: 'Generates 192-bit random opaque token client-side without PII.' },
      { stage: '02 · Ephemeral TTL', detail: 'Stores hashed token with 10s–120s expiry timestamp in Supabase.' },
      { stage: '03 · RPC Verify', detail: 'resolve_qr_token RPC validates expiry and revocation atomically.' },
      { stage: '04 · Consent Exchange', detail: 'Shares only approved intro card after mutual confirmation.' }
    ]
  },
  {
    id: 'earth',
    title: 'EARTH — Ten Cities, One Planet',
    category: 'ai3d',
    categoryLabel: '3D WebGL Experience',
    featured: true,
    image: 'assets/projects/earth.jpg',
    icon: 'fa-solid fa-earth-americas',
    accent: '#00d4ff',
    accentSoft: 'rgba(0, 212, 255, 0.32)',
    year: '2026',
    role: 'Creative 3D Engineer',
    impact: '60FPS Orbital Globe Tour',
    summary: 'Immersive interactive 3D globe where the camera smoothly orbits a realistic Earth as you scroll through 10 iconic world cities.',
    tech: ['Three.js', 'React Three Fiber', 'GSAP', 'Framer Motion'],
    live: 'https://ayaankhalifa.github.io/earth/',
    github: 'https://github.com/AyaanKhalifa/earth',
    highlights: [
      'Smooth scroll-choreographed 3D orbital camera transitions',
      'Built with React Three Fiber, Drei, GSAP, and Three.js',
      'Zero-build standalone edition alongside Vite React build',
      'Fluid transitions across 10 curated global city stops'
    ],
    architecture: [
      { stage: '01 · Globe Mesh', detail: 'Three.js sphere with high-res Earth textures and atmospheric rim.' },
      { stage: '02 · Scroll Mapping', detail: 'GSAP ScrollTrigger maps scroll progress to lat/lon coordinates.' },
      { stage: '03 · Camera Rig', detail: 'Spherical interpolation orbits smoothly between 10 global cities.' },
      { stage: '04 · City HUD', detail: 'Framer Motion animates city telemetry overlays in sync.' }
    ]
  },
  {
    id: 'ha',
    title: 'Habibi Airways — Airline Platform',
    category: 'fullstack',
    categoryLabel: 'Full-Stack App',
    featured: true,
    image: 'habibi_airways.png',
    icon: 'fa-solid fa-plane-departure',
    accent: '#a855f7',
    accentSoft: 'rgba(168, 85, 247, 0.32)',
    year: '2026',
    role: 'Full-Stack Developer',
    impact: 'End-to-End Flight & PDF Pass',
    summary: 'Full-stack airline booking platform featuring real-time seat selection, fare matrix comparison, PDF boarding passes, and Firebase auth.',
    tech: ['React', 'Firebase', 'jsPDF', 'Anime.js'],
    live: 'https://ha-jade.vercel.app/',
    github: 'https://github.com/AyaanKhalifa/ha',
    highlights: [
      'Emirates-inspired multi-tier fare comparison matrix',
      'Interactive real-time seat map and passenger manifest',
      'Automated PDF boarding pass generation and digital check-in',
      'Admin operations dashboard with Firebase Firestore & Auth'
    ],
    architecture: [
      { stage: '01 · Flight Search', detail: 'React filter engine queries schedules and cabin fare tiers.' },
      { stage: '02 · Seat Matrix', detail: 'Interactive cabin seat map locks availability in Firestore.' },
      { stage: '03 · Auth & Bookings', detail: 'Firebase Auth secures user manifests and reservation history.' },
      { stage: '04 · PDF Boarding', detail: 'jsPDF renders downloadable digital boarding passes on checkout.' }
    ]
  },
  {
    id: 'jobsal',
    title: 'WorkFlow Pro — Payroll & Tracking',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & Android',
    featured: true,
    image: 'assets/projects/jobsal.jpg',
    icon: 'fa-solid fa-clock',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.32)',
    year: '2026',
    role: 'Product Engineer',
    impact: 'Web + Android Payroll Suite',
    summary: 'Complete hourly work-tracking and payroll platform with live timer, auto salary calculation, analytics, and Excel/PDF exports.',
    tech: ['React', 'Firebase', 'Recharts', 'Capacitor'],
    live: 'https://job-sal.vercel.app',
    github: 'https://github.com/AyaanKhalifa/JobSal',
    highlights: [
      'Live shift timer, work reports, leave, fines, and expense tracking',
      'Automated hourly salary calculation with Recharts visual analytics',
      'Downloadable CSV, XLSX (Excel), and PDF payroll statements',
      'Packaged for Android via Capacitor with dedicated admin controls'
    ],
    architecture: [
      { stage: '01 · Shift Timer', detail: 'Persistent React timer logs billable hours and break logs.' },
      { stage: '02 · Payroll Engine', detail: 'Computes net salary from hourly rate, fines, leave, and expenses.' },
      { stage: '03 · Analytics & Export', detail: 'Recharts graphs plus SheetJS XLSX/CSV/PDF report generation.' },
      { stage: '04 · Mobile Wrapper', detail: 'Capacitor bundles the React app natively for Android devices.' }
    ]
  },
  {
    id: 'hotel',
    title: 'Royale Vista — Hotel Management',
    category: 'fullstack',
    categoryLabel: 'Full-Stack App',
    featured: true,
    image: 'hotel_management.png',
    icon: 'fa-solid fa-hotel',
    accent: '#ffb700',
    accentSoft: 'rgba(255, 183, 0, 0.28)',
    year: '2026',
    role: 'Full-Stack Architect',
    impact: 'RBAC & Zero Double-Booking',
    summary: 'Hospitality & reservation platform featuring automated room booking, RBAC portals for Guests/Staff/Admin, and MySQL review engine.',
    tech: ['PHP', 'MySQL', 'React', 'JavaScript'],
    live: 'https://royalevista.infinityfree.me/',
    github: 'https://github.com/AyaanKhalifa/hotel',
    highlights: [
      'Double-booking prevention algorithm and real-time room status',
      'Role-Based Access Control (RBAC) for Guests, Staff, and Admins',
      'Customer review and rating module backed by MySQL schemas',
      'Occupancy analytics and automated booking management'
    ],
    architecture: [
      { stage: '01 · Guest Booking', detail: 'Date-range availability check prevents overlapping reservations.' },
      { stage: '02 · RBAC Guard', detail: 'PHP session middleware enforces Guest, Staff, and Admin portals.' },
      { stage: '03 · Relational DB', detail: 'Normalized MySQL tables track rooms, payments, and reviews.' },
      { stage: '04 · Admin Console', detail: 'Real-time occupancy dashboard and room status automation.' }
    ]
  },
  {
    id: 'spend',
    title: 'SpendTracker Pro',
    category: 'fullstack',
    categoryLabel: 'FinTech Web App',
    featured: false,
    image: 'assets/projects/spend.jpg',
    icon: 'fa-solid fa-wallet',
    accent: '#10b981',
    accentSoft: 'rgba(16, 185, 129, 0.28)',
    year: '2026',
    role: 'Frontend & Cloud Dev',
    impact: 'Real-Time Expense Insights',
    summary: 'Personal expense and budget analytics dashboard with interactive Recharts breakdowns and real-time Firebase persistence.',
    tech: ['React', 'Recharts', 'Firebase', 'Vite'],
    live: 'https://spend-tau.vercel.app',
    github: 'https://github.com/AyaanKhalifa/spend',
    highlights: [
      'Real-time expense categorization and budget insights',
      'Interactive category charts powered by Recharts',
      'Cloud sync and user authentication via Firebase'
    ],
    architecture: [
      { stage: '01 · Transaction Entry', detail: 'Quick category tagging and monthly budget threshold checks.' },
      { stage: '02 · Cloud Sync', detail: 'Firebase Firestore syncs entries instantly across sessions.' },
      { stage: '03 · Data Viz', detail: 'Recharts aggregates spending trends by category and date.' }
    ]
  },
  {
    id: 'jarvis',
    title: 'Jarvis AI Assistant',
    category: 'ai3d',
    categoryLabel: 'Agentic AI',
    featured: true,
    image: 'jarvis_ai.png',
    icon: 'fa-solid fa-brain',
    accent: '#00d4ff',
    accentSoft: 'rgba(0, 212, 255, 0.3)',
    year: '2026',
    role: 'Prompt & AI Engineer',
    impact: 'Multi-Tool Personal Agent',
    summary: 'Intelligent Python personal assistant focused on NLP, prompt engineering, task automation, and external API integrations.',
    tech: ['Python', 'FastAPI', 'LLMs', 'Prompt Eng.'],
    live: 'https://jarvis-assistant-302.preview.emergentagent.com/',
    github: 'https://github.com/AyaanKhalifa/jarvis',
    highlights: [
      'Natural language command parsing and task execution',
      'Advanced prompt chaining for reliable agentic reasoning',
      'External web service & schedule management integrations'
    ],
    architecture: [
      { stage: '01 · Prompt Chain', detail: 'Structured system prompts classify task intent and constraints.' },
      { stage: '02 · Tool Router', detail: 'Python orchestrator invokes calendar, web search, and API tools.' },
      { stage: '03 · Response Synth', detail: 'Formats concise, actionable assistant responses via FastAPI.' }
    ]
  },
  {
    id: 'moviehub',
    title: 'MovieHub — Streaming Explorer',
    category: 'frontend',
    categoryLabel: 'Frontend App',
    featured: false,
    image: 'assets/projects/moviehub.jpg',
    icon: 'fa-solid fa-film',
    accent: '#ff2d78',
    accentSoft: 'rgba(255, 45, 120, 0.28)',
    year: '2026',
    role: 'React Developer',
    impact: 'Media Discovery & Watchlist',
    summary: 'Movies, web series, and anime discovery explorer with fast API search, routing, and Firebase watchlist integration.',
    tech: ['React', 'Axios', 'Firebase', 'React Router'],
    live: 'https://moviehub-peach.vercel.app',
    github: 'https://github.com/AyaanKhalifa/moviehub',
    highlights: [
      'Browse trending movies, series, and anime catalog',
      'Fast client-side routing and Axios data fetching',
      'User watchlist and account support powered by Firebase'
    ],
    architecture: [
      { stage: '01 · API Fetcher', detail: 'Axios fetches paginated catalog metadata and search results.' },
      { stage: '02 · Dynamic Routes', detail: 'React Router handles genre, detail, and media view transitions.' },
      { stage: '03 · Watchlist Sync', detail: 'Firebase persists personal favorites and saved titles.' }
    ]
  },
  {
    id: 'manhar',
    title: 'Manhar Shoes — E-Commerce UI',
    category: 'frontend',
    categoryLabel: 'Client Storefront',
    featured: false,
    image: 'assets/projects/manhar.jpg',
    icon: 'fa-solid fa-shoe-prints',
    accent: '#ffb700',
    accentSoft: 'rgba(255, 183, 0, 0.28)',
    year: '2026',
    role: 'UI & Frontend Engineer',
    impact: 'GSAP Retail Brand Showcase',
    summary: 'Modern footwear storefront for a Chikhli retail brand engineered with TypeScript, Tailwind CSS, and GSAP motion.',
    tech: ['React', 'TypeScript', 'GSAP', 'Tailwind CSS'],
    live: 'https://manhar-tau.vercel.app',
    github: 'https://github.com/AyaanKhalifa/manhar',
    highlights: [
      'Type-safe React + TypeScript storefront architecture',
      'Smooth GSAP entrance and product showcase animations',
      'Mobile-first responsive catalog built with Tailwind CSS'
    ],
    architecture: [
      { stage: '01 · Typed Catalog', detail: 'TypeScript interfaces enforce strict product & size variants.' },
      { stage: '02 · GSAP Motion', detail: 'Scroll-triggered sneaker reveals and hero showcase transitions.' },
      { stage: '03 · Tailwind Grid', detail: 'Responsive storefront optimized for mobile shoppers.' }
    ]
  },
  {
    id: 'webcraft',
    title: 'WebCraft Digital Agency',
    category: 'frontend',
    categoryLabel: 'Agency Platform',
    featured: false,
    image: 'assets/projects/webcraft.jpg',
    icon: 'fa-solid fa-compass-drafting',
    accent: '#a855f7',
    accentSoft: 'rgba(168, 85, 247, 0.28)',
    year: '2026',
    role: 'Founder & Lead Dev',
    impact: 'Agency Site + Android APK',
    summary: 'Production digital agency web application built with React 18 & Vite, complete with brand system and Android APK distribution.',
    tech: ['React 18', 'Vite', 'Lucide', 'Responsive UI'],
    live: '',
    github: 'https://github.com/AyaanKhalifa/webcraft4u',
    highlights: [
      'Clean agency showcase with custom brand identity and preloader',
      'Optimized React 18 + Vite static bundle',
      'Includes direct Android browser APK distribution support'
    ],
    architecture: [
      { stage: '01 · Brand System', detail: 'Unified preloader, master logo assets, and custom typography.' },
      { stage: '02 · Vite Bundle', detail: 'Fast React 18 build with modular service & portfolio sections.' },
      { stage: '03 · Mobile APK', detail: 'Direct browser-installable Android app package support.' }
    ]
  },
  {
    id: 'taskflow',
    title: 'TaskFlow Pro (Flutter)',
    category: 'mobile',
    categoryLabel: 'Cross-Platform App',
    featured: false,
    image: 'assets/projects/taskflow.jpg',
    icon: 'fa-solid fa-mobile-screen-button',
    accent: '#22d3ee',
    accentSoft: 'rgba(34, 211, 238, 0.28)',
    year: '2026',
    role: 'Flutter Developer',
    impact: 'Offline Android/Web/Desktop',
    summary: 'Offline-first productivity and task analytics app built with Flutter & Hive for Android, Web, and Windows Desktop.',
    tech: ['Flutter', 'Dart', 'Hive DB', 'Material 3'],
    live: '',
    github: 'https://github.com/AyaanKhalifa/Todo',
    highlights: [
      '100% offline local storage using Hive from a single Dart codebase',
      'Recurring tasks, subtasks, reminders, and streak heatmaps',
      'Material 3 glassmorphism UI with productivity score charts'
    ],
    architecture: [
      { stage: '01 · Dart UI', detail: 'Material 3 cards, dark glass surfaces, and custom charts.' },
      { stage: '02 · Hive Engine', detail: 'Zero-latency NoSQL local box storage with offline persistence.' },
      { stage: '03 · Multi-Target', detail: 'Compiles cleanly for Android APK, Web, and Windows Desktop.' }
    ]
  },
  {
    id: 'kcg',
    title: 'Kirti Chasma Ghar',
    category: 'frontend',
    categoryLabel: 'Client Website',
    featured: false,
    image: 'assets/projects/kcg.jpg',
    icon: 'fa-solid fa-glasses',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.26)',
    year: '2026',
    role: 'Web Designer & Dev',
    impact: 'Local Retail Digital Presence',
    summary: 'Dedicated optical retail website for Kirti Chasma Ghar in Chikhli showcasing eyewear collections and store inquiries.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    live: 'https://ayaankhalifa.github.io/kcg/',
    github: 'https://github.com/AyaanKhalifa/kcg',
    highlights: [
      'Tailored optical brand presentation and product showcase',
      'Fast, lightweight static deployment on GitHub Pages',
      'Mobile-friendly navigation and store contact integration'
    ],
    architecture: [
      { stage: '01 · Showcase UI', detail: 'Category browsing for frames, sunglasses, and optical lenses.' },
      { stage: '02 · Static Host', detail: 'Zero-latency static hosting via GitHub Pages.' }
    ]
  },
  {
    id: 'mama2',
    title: 'Student Result Generator',
    category: 'mobile',
    categoryLabel: 'Academic Utility',
    featured: false,
    image: 'assets/projects/mama2.jpg',
    icon: 'fa-solid fa-file-invoice',
    accent: '#c084fc',
    accentSoft: 'rgba(192, 132, 252, 0.28)',
    year: '2026',
    role: 'Developer',
    impact: 'Instant Marksheet Automation',
    summary: 'Automated student marksheet, grade computation, and printable result generator built for fast academic workflows.',
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    live: 'https://ayaankhalifa.github.io/MAMA2/',
    github: 'https://github.com/AyaanKhalifa/MAMA2',
    highlights: [
      'Instant grade, percentage, and pass/fail status calculation',
      'Clean printable marksheet layout directly in the browser',
      'Zero backend required — instant static execution'
    ],
    architecture: [
      { stage: '01 · Score Engine', detail: 'Validates subject marks and computes totals, percentage, and grades.' },
      { stage: '02 · Print Layout', detail: 'CSS print rules output clean academic result sheets.' }
    ]
  }
];

window.PORTFOLIO_DNA = [
  { name: 'JavaScript / React', icon: 'devicon-react-original colored', pct: 95, color: '#f7df1e', note: '12+ Web Apps' },
  { name: 'TypeScript', icon: 'devicon-typescript-plain colored', pct: 86, color: '#38bdf8', note: 'Typed Frontends' },
  { name: 'Python & FastAPI', icon: 'devicon-python-plain colored', pct: 90, color: '#00d4ff', note: 'AI & Automation' },
  { name: 'PHP & MySQL', icon: 'devicon-php-plain colored', pct: 88, color: '#a855f7', note: 'RBAC & Hospitality' },
  { name: 'Three.js / WebGL', icon: 'devicon-threejs-original', pct: 84, color: '#c084fc', note: '3D Interactive' },
  { name: 'Dart / Flutter', icon: 'devicon-flutter-plain colored', pct: 80, color: '#22d3ee', note: 'Cross-Platform' }
];

window.PORTFOLIO_ARCH_NODES = [
  {
    step: '01 · PRESENTATION',
    icon: 'devicon-react-original colored',
    title: 'React · Three.js · GSAP',
    short: '60FPS interfaces, 3D WebGL scenes, and responsive design systems.',
    detail: 'Frontend Layer: React 18, TypeScript, Tailwind CSS, Three.js / React Three Fiber, GSAP ScrollTrigger & Lenis for cinematic, accessible UI.'
  },
  {
    step: '02 · API & LOGIC',
    icon: 'devicon-fastapi-plain colored',
    title: 'FastAPI · PHP · Node.js',
    short: 'REST APIs, RBAC session security, and business rule validation.',
    detail: 'Application Layer: FastAPI Python microservices for AI pipelines, PHP 8 RBAC portals for enterprise workflows, and Node.js REST endpoints.'
  },
  {
    step: '03 · AGENTIC AI',
    icon: 'fa-solid fa-brain',
    title: 'LLMs · Prompt Chains · Tools',
    short: 'Intent parsing, tool routing, and multi-step workflow automation.',
    detail: 'Intelligence Layer: Structured prompt engineering, phonetic intent comprehension, RAG retrieval, and automated desktop/web tool execution.'
  },
  {
    step: '04 · DATA LAYER',
    icon: 'devicon-supabase-plain colored',
    title: 'Supabase · Firebase · MySQL',
    short: 'Relational schemas, real-time NoSQL sync, and encrypted tokens.',
    detail: 'Persistence Layer: Normalized MySQL schemas, Firebase Firestore real-time listeners & Auth, Supabase Postgres RPCs, and offline Hive DB.'
  }
];

window.PORTFOLIO_CREDENTIALS = [
  {
    icon: 'fa-solid fa-graduation-cap',
    year: '2026 — Present',
    title: 'Master of Computer Applications (MCA)',
    org: 'Gujarat Technological University (GTU)',
    desc: 'Currently pursuing MCA with a focus on software architecture, distributed computing, algorithms, and applied Artificial Intelligence.'
  },
  {
    icon: 'fa-solid fa-award',
    year: '2023 — 2026',
    title: 'Bachelor of Computer Applications (BCA)',
    org: 'Veer Narmad South Gujarat University (VNSGU)',
    desc: 'Graduated in 2026 (CGPA 6.88). Specialized in Full-Stack Architecture, PHP, ASP.NET, MySQL DBMS, Linux OS, and Software Engineering.'
  },
  {
    icon: 'fa-solid fa-laptop-code',
    year: 'Oct — Nov 2025',
    title: 'Web Development Internship (120 Hours)',
    org: 'Thats End Technology · Chikhli, Gujarat',
    desc: 'Completed intensive 120-hour React JS training with a "Very Good" rating—building reusable props-driven UI components and responsive layouts.'
  },
  {
    icon: 'fa-solid fa-brain',
    year: '2026',
    title: 'Python Programming & Agentic AI Research',
    org: 'Self-Directed R&D · EL & Jarvis',
    desc: 'Engineered personal AI assistants (Jarvis & EL AI Studio) integrating LLMs, phonetic intent routing, and automated tool workflows.'
  },
  {
    icon: 'fa-solid fa-layer-group',
    year: '2025',
    title: 'Advanced Web Development (PHP & React)',
    org: 'CASPS · Full-Stack Architecture',
    desc: 'Architected multi-portal web ecosystems combining React frontends with secure PHP backends for airline and hospitality systems.'
  },
  {
    icon: 'fa-solid fa-database',
    year: '2024',
    title: 'Database Management Systems (DBMS)',
    org: 'CASPS, VNSGU · Relational Design',
    desc: 'Designed normalized MySQL schemas managing passenger manifests, room availability conflict checks, and role-based access control.'
  }
];

window.PORTFOLIO_FAQ = [
  {
    q: 'Are you available for internships, full-time roles, or freelance projects?',
    a: 'Yes! While currently pursuing my MCA at Gujarat Technological University (GTU), I am actively open to remote full-stack / AI engineering roles, internships, and freelance web or mobile app projects.'
  },
  {
    q: 'What is your strongest core tech stack?',
    a: 'On the frontend, I specialize in React, TypeScript, Tailwind CSS, GSAP, and Three.js. On the backend and data side, I build with Python (FastAPI), PHP, Node.js, MySQL, Firebase, and Supabase—plus Flutter/Dart for cross-platform apps.'
  },
  {
    q: 'Do your projects have live hosted links and source code?',
    a: 'Yes! 12 of the 14 featured projects have live hosted deployments on Vercel, GitHub Pages, or cloud hosting, and every single project links directly to its GitHub repository at github.com/AyaanKhalifa.'
  },
  {
    q: 'Can you build AI-powered tools or 3D interactive websites for clients?',
    a: 'Absolutely. Projects like EL AI Studio, Jarvis AI, and EARTH 3D showcase my experience combining LLM prompt pipelines and Python automation with Three.js and GSAP interactive interfaces.'
  }
];

window.PORTFOLIO_CODE_SNIPPETS = {
  heyo: {
    label: 'heyo. — 192-bit QR Token',
    lang: 'JavaScript + Supabase RPC',
    code: `// Privacy-first ephemeral QR token generation (zero PII stored inside QR)
export async function mintIntroToken(supabase, ttlSeconds = 60) {
  const bytes = crypto.getRandomValues(new Uint8Array(24)); // 192-bit entropy
  const token = btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');

  const expiresAt = new Date(Date.now() + ttlSeconds * 1000).toISOString();
  const { data, error } = await supabase.rpc('create_qr_token', {
    p_token: token,
    p_expires_at: expiresAt
  });
  if (error) throw error;
  return { token, expiresAt, url: \`https://heyo-sandy.vercel.app/i/\${token}\` };
}`
  },
  el: {
    label: 'EL AI — Phonetic Intent Router',
    lang: 'Python + FastAPI',
    code: `# Phonetic & broken-English intent normalizer for desktop/WhatsApp automation
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="EL Neural Router")

class PromptInput(BaseModel):
    utterance: str

@app.post("/api/intent")
async def route_intent(payload: PromptInput):
    text = payload.utterance.lower().strip()
    if any(k in text for k in ("wp", "whatsapp", "msg", "bhejo")):
        return {"agent": "whatsapp_automation", "confidence": 0.96}
    if any(k in text for k in ("writ cod", "code", "refactor", "build")):
        return {"agent": "autonomous_coder", "confidence": 0.94}
    return {"agent": "general_companion", "confidence": 0.89}`
  },
  hotel: {
    label: 'Royale Vista — Double-Book Guard',
    lang: 'PHP 8 + MySQL',
    code: `<?php
// Atomic availability check preventing overlapping hotel room bookings
function isRoomAvailable(PDO $db, int $roomId, string $checkIn, string $checkOut): bool {
    $sql = "SELECT COUNT(*) FROM reservations
            WHERE room_id = :room_id
              AND status IN ('confirmed', 'checked_in')
              AND check_in < :check_out
              AND check_out > :check_in";
    $stmt = $db->prepare($sql);
    $stmt->execute([
        ':room_id'   => $roomId,
        ':check_in'  => $checkIn,
        ':check_out' => $checkOut,
    ]);
    return (int) $stmt->fetchColumn() === 0;
}`
  },
  earth: {
    label: 'EARTH — 3D Orbital Camera Rig',
    lang: 'Three.js + GSAP',
    code: `// Spherical lat/lon -> 3D Vector3 camera fly-to across 10 world cities
export function latLonToVector3(lat, lon, radius = 3.2) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}`
  }
};
