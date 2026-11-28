import type {
  ArticleItem,
  BookItem,
  GuestBookEntry,
  OpenSourceRepo,
  ProjectItem,
  SnippetItem,
} from '../types';

export const IMAGES = {
  portrait:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAJLXNFwuhY5AdHPYxKIdH8QslWWsMOJbKv4mFRlIcEhpB0d97lv5eVSHwj6Z4QnJtJ1dbhFlNciKg4TjXxGa_qqsaYqLgjnBhcxR7ilB0NCaBrphIWLjIXflN1upJw6O_IvkJTfLFC2OwfD568yycA-N_6WOVcId1VAGIBhnk85Dl-B2vSJYM-uZorRTiApLXWFfoZP7f469SR1VnRsrusUU8tpX4kIPKCZ_Ul9g',
  deskWorkspace:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDjCe9oCfvWvArNv2f9Z_DDinzyLN6ep8yWmIvCVurS1Pe1v2qzG8WUIqTVWGok1zAkiUkBPPGV-dI0Qt1Ck2aoXpDGhMnXdzAGpnTcBsyQWa3Jwb1UDjqYQoEPDR_adPav7RsU5Db62vrB7H8I0cg32FemyoP2BUT7gdVXXLwjENfMHUuz83-z6Lh8dZ6FozYnw6zWbAJl5-r2_pTC7Vc6o125el8yyPWyDoXxWw',
  sketchbook:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCGUGUCtlBA_1cK8s7xMNLqs2wksjT92u5AVvNvSFsNWGA4pS8R-AL9LALNBXlhEPvxROcVBEHtRJdra4-NLd6SHZ4B_KILqOtsLlv3Hv3WSurDmlM7bzfa5Lks1B82Ehz3XRyTXaHHd8swCGQVpZHUy5qAEuM4UlKGSEK9GMibPtVyjDZ7Y1lQVNsTrs6MHU2dGb8EonvEFVE5SkZY_GtuKSRGuSqq_91b0AC7xQ',
  fountainPen:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA1plNfdVeX98bvgxSHbP3Ihc4-cWsLqMW-QJGCyDRke7nBEt21XMFe8OWnRsu_EGC6XVzJEsTLC-Mi1CgC2nLJ2yaoA0pZbDF8Tl9SxoL-7es8JerNCyfhxCmUxnFVUPwr5kypQTc5wQO_gdEThSXn66zG9c5t6JDX84f1GXcdGq6y_PJxhmTAYYI0kuje1jMaVhVAlT_1ZcBAUJnr-ML8ph_c2p4XPr8JkPvq3g',
};

export const MARQUEE_SKILLS = [
  'Azure Cloud',
  'Go (Golang)',
  'Next.js 15',
  'Docker Engine',
  'Neon Postgres',
  'Prisma ORM',
  'Unity 3D',
  'TypeScript',
  'Bicep IaC',
  'Linux Systems',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'azure-serverless-guestbook',
    nodeId: 'AZ-GBK-2025',
    caseNumber: 'CASE STUDY #001',
    category: 'Flagship Architecture',
    timeframe: 'OCT 2024 — JAN 2025',
    title: 'Azure Serverless Guestbook & Verification Pipeline',
    summary:
      'A decoupled, resilient digital registry designed to eliminate cold-start lag and prevent spam flooding. Implemented with Next.js 15 App Router on Azure Static Web Apps, backed by Neon Serverless PostgreSQL with Prisma ORM, and throttled via Azure Functions Event-Grid triggers with strict runtime schema validations.',
    tags: ['fullstack', 'cloud', 'backend'],
    techStack: [
      'Next.js 15',
      'Prisma ORM',
      'Neon PostgreSQL',
      'Azure Functions',
      'TypeScript',
      'Zod Guard',
    ],
    ctaLabel: 'Read Architecture Case Note',
    githubUrl: 'https://github.com/Cahya815',
    isFlagship: true,
    highlights: [
      {
        label: 'Performance Target',
        value: '< 140ms p95 Latency',
        description:
          'Global edge distribution via Azure SWA CDN routing with zero-cache SSR bypass.',
      },
      {
        label: 'Verification Guard',
        value: 'Zod + HMAC-SHA256',
        description:
          'Strict structural envelope verification preventing payload spoofing before DB write.',
      },
    ],
    architectureDetails: {
      overview:
        'Built to prove that personal websites can behave like resilient distributed systems without burning cloud budgets. Static editorial views are served from Azure Edge POPs while write mutations pass through an isolated Azure Functions v4 handler.',
      decisions: [
        'Paired Neon Serverless PostgreSQL with Prisma connection pooling to prevent socket exhaustion during burst traffic.',
        'Applied strict Zod sanitization and character-range boundaries before touching the persistence layer.',
        'Signed every persisted note with a short SHA-256 fingerprint for verifiable auditability in the signature wall.',
      ],
      metrics: [
        { label: 'p95 Write Latency', value: '132 ms' },
        { label: 'Cold Start Mitigation', value: 'Edge + Warm Ping' },
        { label: 'Idle Monthly Cost', value: '$0.00 (Free Tier)' },
      ],
    },
  },
  {
    id: 'go-nodejs-microservices',
    nodeId: 'GO-MS-2024',
    caseNumber: 'CASE STUDY #002',
    category: 'Backend Infrastructure',
    timeframe: '2024 · Go Engine',
    title: 'Go & Node.js Distributed Microservices Engine',
    summary:
      'High-throughput event-driven order processing engine. Implemented Clean Architecture in Golang with Redis Pub/Sub decoupling message queues, distributed Redis caching, and JWT bearer rotation with sub-10ms query handling.',
    tags: ['backend', 'cloud'],
    techStack: ['Go (Golang)', 'Docker', 'Redis Pub/Sub', 'Gin Gonic', 'PostgreSQL'],
    ctaLabel: 'Read Architecture Log',
    githubUrl: 'https://github.com/Cahya815',
    architectureDetails: {
      overview:
        'An educational yet production-patterned order ingestion pipeline separating HTTP gateway concerns from domain workers. Designed to explore backpressure, idempotency keys, and graceful container shutdowns.',
      decisions: [
        'Structured Go packages around Clean Architecture boundaries (delivery -> usecase -> repository) with Wire DI.',
        'Used Redis Streams & Pub/Sub to decouple synchronous order acknowledgments from downstream inventory updates.',
        'Containerized all nodes via multi-stage Dockerfiles under 22MB per binary image.',
      ],
      metrics: [
        { label: 'Sustained Throughput', value: '1,850 req/sec' },
        { label: 'Cache Hit Latency', value: '3.4 ms' },
        { label: 'Container Image Size', value: '21.8 MB' },
      ],
    },
  },
  {
    id: 'unity-2d-indie-sandbox',
    nodeId: 'UNI-2D-2024',
    caseNumber: 'CASE STUDY #003',
    category: 'Interactive Sandbox',
    timeframe: '2024 · Game Engine',
    title: 'Unity 2D Indie Sandbox & HLSL Pixel Shaders',
    summary:
      'Experimental physics simulation and retro procedural lighting playground in C#. Features custom pixel lighting shaders written in HLSL, tilemap collision matrices, inertia damping, and custom delta-time character state machines.',
    tags: ['games'],
    techStack: ['Unity 2D', 'C#', 'HLSL Shaders', 'Custom Kinematics'],
    ctaLabel: 'View Demo Note',
    githubUrl: 'https://github.com/Cahya815',
    isPlayableDemo: true,
    architectureDetails: {
      overview:
        'A tactile 2D game mechanics laboratory exploring how hand-authored normal maps and custom 2D ray-marched shadows can give crisp pixel sprites atmospheric warmth.',
      decisions: [
        'Wrote custom URP 2D HLSL fragment shaders sampling tangent-space normal maps against dynamic point light buffers.',
        'Replaced default Unity Rigidbody2D friction with an explicit fixed-timestep kinematic solver for predictable platforming feel.',
        'Built an in-editor state inspector to scrub physics frames during collision debugging.',
      ],
      metrics: [
        { label: 'Frame Budget', value: '120 FPS Locked' },
        { label: 'Shader Pass Count', value: '2 Passes (Diffuse + Normal)' },
        { label: 'Physics Step', value: 'Fixed 120Hz' },
      ],
    },
  },
  {
    id: 'azure-bicep-iac-blueprint',
    nodeId: 'AZ-BCP-2024',
    caseNumber: 'CASE STUDY #004',
    category: 'Cloud Infrastructure',
    timeframe: '2024 · IaC Blueprint',
    title: 'Azure SWA & Bicep Infrastructure Blueprint',
    summary:
      'Declarative enterprise-grade cloud provisioning blueprint using Azure Bicep modules. Sets up multi-stage deployment environments (preview vs. production), RBAC roles, automated secret injection via Azure Key Vault, and cost-cap alerts on GitHub Actions workflows.',
    tags: ['cloud'],
    techStack: ['Bicep IaC', 'Azure CLI', 'GitHub Actions CI/CD', 'Cloud Governance'],
    ctaLabel: 'Inspect Bicep Template',
    githubUrl: 'https://github.com/Cahya815',
    architectureDetails: {
      overview:
        'Replaces brittle click-ops cloud configuration with versioned, modular Bicep templates that spin up identical staging and production topologies in under four minutes.',
      decisions: [
        'Isolated Key Vault access policies using Managed Identities so zero raw secrets live in workflow variables.',
        'Parameterized SKUs by environment (`Free` for PR previews, `Standard` for production custom domains).',
        'Integrated automated budget alert rules triggering webhook notifications at 50% and 80% threshold usage.',
      ],
      metrics: [
        { label: 'Provisioning Time', value: '3m 42s' },
        { label: 'Drift Incidents', value: '0 (Declarative)' },
        { label: 'Modules Reused', value: '6 Core Templates' },
      ],
    },
  },
  {
    id: 'event-driven-webhook-gateway',
    nodeId: 'WHK-GW-2023',
    caseNumber: 'CASE STUDY #005',
    category: 'Reliability Engine',
    timeframe: '2023 · Resilience',
    title: 'Event-Driven Webhook Gateway',
    summary:
      'Multi-tenant webhook reception gateway handling bursts of external notifications. Features BullMQ job distribution, exponential backoff retries, and dead-letter queue auditing.',
    tags: ['backend', 'fullstack'],
    techStack: ['TypeScript', 'Node.js', 'BullMQ', 'Redis Streams'],
    ctaLabel: 'Read Resilience Notes',
    githubUrl: 'https://github.com/Cahya815',
    architectureDetails: {
      overview:
        'Designed to absorb sudden webhook spikes from payment and repository providers without dropping payloads when downstream consumer endpoints wobble.',
      decisions: [
        'Verified incoming HMAC signatures in constant time before enqueueing raw event envelopes into BullMQ.',
        'Configured 6-tier exponential backoff with jitter and automatic dead-letter replay endpoints.',
        'Exposed structured audit trails tracking delivery attempts, response codes, and payload diffs.',
      ],
      metrics: [
        { label: 'Delivery Reliability', value: '99.98%' },
        { label: 'Burst Absorption', value: '5,000 events/min' },
        { label: 'Mean Recovery', value: '< 45s Backoff' },
      ],
    },
  },
  {
    id: 'utdi-academic-portal-api',
    nodeId: 'UTDI-API-2024',
    caseNumber: 'CASE STUDY #006',
    category: 'Full-Stack & Campus Tooling',
    timeframe: '2024 · Full-Stack',
    title: 'UTDI Study Group Scheduler & Resource Hub',
    summary:
      'Collaborative lab workshop scheduler and study resource archive built for Computer Science peers at Universitas Teknologi Digital Yogyakarta, featuring role-scoped access and markdown notes.',
    tags: ['fullstack', 'backend'],
    techStack: ['Next.js 15', 'TypeScript', 'Prisma ORM', 'Tailwind CSS'],
    ctaLabel: 'Read Case Note',
    githubUrl: 'https://github.com/Cahya815',
    architectureDetails: {
      overview:
        'Created to replace scattered chat threads with a calm, chronological workshop schedule and shared lab code repository for semester 3–5 informatics cohorts.',
      decisions: [
        'Implemented optimistic calendar slot reservations with conflict detection at the PostgreSQL transaction level.',
        'Built lightweight Markdown + syntax highlighting rendering on the server to keep client bundles minimal.',
        'Added iCal export feeds so students can subscribe directly from mobile calendars.',
      ],
      metrics: [
        { label: 'Active Students', value: '140+ Peers' },
        { label: 'Workshops Indexed', value: '28 Sessions' },
        { label: 'First Load JS', value: '86 kB' },
      ],
    },
  },
];

export const OPEN_SOURCE_REPOS: OpenSourceRepo[] = [
  {
    name: 'go-clean-template',
    language: 'Go (Golang)',
    stars: 18,
    description:
      'Boilerplate for production REST services with domain-driven design and wire dependency injection.',
    url: 'https://github.com/Cahya815',
  },
  {
    name: 'bicep-azure-foundations',
    language: 'Bicep',
    stars: 14,
    description:
      'Modular Azure infrastructure baseline templates tailored for university research environments.',
    url: 'https://github.com/Cahya815',
  },
  {
    name: 'next15-tailwind-portfolio',
    language: 'TypeScript',
    stars: 29,
    description:
      'The editorial design system source powering this portfolio artifact with fluid responsive layouts.',
    url: 'https://github.com/Cahya815',
  },
  {
    name: 'utdi-distributed-systems',
    language: 'C# & Java',
    stars: 8,
    description:
      'Academic coursework algorithms: Raft consensus simulator and distributed clock synchronization.',
    url: 'https://github.com/Cahya815',
  },
  {
    name: 'neovim-craft-lua',
    language: 'Lua',
    stars: 11,
    description:
      'Minimalist Neovim configuration tuned for Go, TypeScript, and distraction-free Markdown writing.',
    url: 'https://github.com/Cahya815',
  },
  {
    name: 'hlsl-2d-lighting-lab',
    language: 'HLSL / C#',
    stars: 16,
    description:
      'Collection of URP 2D normal-map lighting shaders and pixel-art post-processing passes for Unity.',
    url: 'https://github.com/Cahya815',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'backend-tanpa-mengorbankan-ui',
    refId: 'art-2025-01',
    lang: 'ID',
    category: 'Systems · UI Philosophy',
    readTime: '6 min read',
    date: '2025.01.14',
    isoDate: '2025-01-14',
    title: 'Membangun Backend Tanpa Mengorbankan Kehangatan UI',
    excerpt:
      'Seringkali developer backend memperlakukan antarmuka pengguna sebagai renungan belaka. Catatan tentang bagaimana merancang API yang mindful terhadap kebutuhan pengalaman visual yang humanis, menangani latency mikro dengan deterministik, dan menolak status error generik.',
    tags: ['#Architecture', '#IndonesianTech', '#TypeScript'],
    ctaLabel: 'Baca Catatan Lengkap',
    paragraphs: [
      'Banyak engineer backend menganggap pekerjaan selesai begitu endpoint mengembalikan HTTP 200 OK dengan payload JSON yang valid. Padahal, cara kita merancang struktur respons API sangat menentukan seberapa tenang, jujur, dan hangat pengalaman pengguna di layar.',
      'Ketika latency melonjak atau validasi gagal, pesan error seperti "Internal Server Error" memaksa UI menampilkan keadaan yang dingin dan membingungkan. Dengan mendefinisikan error envelope yang konsisten menggunakan skema Zod dan kode konteks yang manusiawi, frontend dapat merespons dengan mikro-interaksi yang membantu.',
      'Di proyek Guest Book cahya.id, setiap request divalidasi di batas edge sebelum menyentuh database Neon PostgreSQL. Pendekatan ini menjaga antarmuka tetap responsif di bawah 140ms sembari mempertahankan integritas data.',
    ],
    keyTakeaways: [
      'Desain kontrak API dengan empati terhadap state loading, empty, dan error di frontend.',
      'Gunakan validasi skema deterministik (Zod) agar pesan kesalahan mudah diterjemahkan menjadi feedback UI yang ramah.',
      'Optimasi latency p95 berdampak langsung pada rasa taktil sebuah halaman editorial.',
    ],
  },
  {
    id: 'cloud-engineering-under-the-hood',
    refId: 'art-2024-09',
    lang: 'EN',
    category: 'DevOps · Cloud Architecture',
    readTime: '5 min read',
    date: '2024.12.02',
    isoDate: '2024-12-02',
    title: 'Why Cloud Engineering Lives Under the Hood, Not on the Front Page',
    excerpt:
      'Resisting the urge to plaster terminal dumps and latency counters on personal portfolio heroes. Let your uptime, clean Bicep templates, zero-downtime workflows, and rock-solid state management speak for themselves without theatrical technical noise.',
    tags: ['#AzureCloud', '#Architecture', '#Docker'],
    ctaLabel: 'Read Essay',
    paragraphs: [
      'A personal site is a quiet home, not an operations war room. Early iterations of my developer portfolio were filled with synthetic status tickers, artificial CPU meters, and faux terminal headers that distracted visitors from the actual writing and projects.',
      'Real cloud engineering reveals itself in reliability: fast initial loads, deterministic CI/CD pipelines via GitHub Actions, declarative Bicep templates that can recreate an environment from scratch, and zero unexpected downtime.',
      'When infrastructure is thoughtfully designed under the hood, the surface can afford to breathe—warm cream paper, generous editorial margins, and typography that invites reading.',
    ],
    keyTakeaways: [
      'Let real resilience and clean deployments prove engineering skill rather than decorative telemetry.',
      'Keep Infrastructure as Code declarative and reproducible with Azure Bicep.',
      'Separate visual calm on the surface from rigorous automation underneath.',
    ],
  },
  {
    id: 'migrating-nextjs-strict-ts',
    refId: 'art-2024-06',
    lang: 'EN',
    category: 'Full-Stack · React',
    readTime: '4 min read',
    date: '2024.10.18',
    isoDate: '2024-10-18',
    title: 'Migrating to Next.js 15 App Router with Strict TypeScript',
    excerpt:
      'Practical lessons learned while restructuring a modular portfolio with server actions, Zod form pipelines, and Framer Motion route wipes. Tackling edge runtime quirks and keeping memory allocations disciplined.',
    tags: ['#TypeScript', '#TailwindCSS', '#Architecture'],
    ctaLabel: 'Read Essay',
    paragraphs: [
      'Moving a multi-route personal cabinet to the App Router with strict TypeScript flags enabled (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) surfaced subtle edge cases in form handling and dynamic route params.',
      'Instead of sprinkling type assertions across components, centralizing validation schemas at the boundary allowed both client forms and server actions to share a single source of truth.',
      'Pairing clean component boundaries with deliberate route-transition choreography created an editorial experience that feels cohesive without sacrificing bundle efficiency.',
    ],
    keyTakeaways: [
      'Share Zod schemas between form UI and server mutation handlers.',
      'Enable strict TypeScript compiler checks early to catch undefined array/record accesses.',
      'Keep interactive client islands small while letting static editorial content render immediately.',
    ],
  },
  {
    id: 'perjalanan-semester-5-azure-docker',
    refId: 'art-2024-03',
    lang: 'ID',
    category: 'Career · Learning',
    readTime: '7 min read',
    date: '2024.08.30',
    isoDate: '2024-08-30',
    title: 'Perjalanan Semester 5: Menyelami Ekosistem Azure dan Docker dari Kamar Kos',
    excerpt:
      'Eksplorasi sertifikasi cloud, mengelola cluster sederhana, dan membiasakan diri menulis Infrastructure as Code sejak bangku kuliah. Menjawab rasa penasaran mengapa konfigurasi deklaratif jauh lebih menenangkan pikiran daripada manual dashboard clicking.',
    tags: ['#AzureCloud', '#Docker', '#IndonesianTech'],
    ctaLabel: 'Baca Catatan Lengkap',
    paragraphs: [
      'Memasuki semester 5 di Universitas Teknologi Digital Yogyakarta (UTDI), jadwal kuliah mulai padat dengan sistem terdistribusi dan jaringan komputer. Dari kamar kos sederhana di Yogyakarta, saya mulai bereksperimen menyusun arsitektur layanan kecil yang bisa dijalankan lokal lewat Docker Compose lalu dideploy ke Azure.',
      'Pelajaran terbesar yang saya petik adalah betapa rapuhnya konfigurasi manual lewat portal web. Satu klik yang terlupa bisa membuat environment staging dan produksi berbeda perilaku. Beralih ke Bicep dan GitHub Actions mengubah proses deploy menjadi ritual yang tenang dan dapat diulang.',
      'Bagi teman-teman mahasiswa yang baru belajar cloud: mulailah dari satu layanan kecil yang benar-benar Anda pahami alurnya dari HTTP request hingga query database.',
    ],
    keyTakeaways: [
      'Docker Compose membantu menyamakan perilaku layanan lokal dan cloud sejak hari pertama.',
      'Konfigurasi deklaratif (IaC) mengurangi kecemasan saat merombak atau memulihkan server.',
      'Dokumentasikan eksperimen kampus dalam catatan ringkas agar mudah dipelajari ulang.',
    ],
  },
  {
    id: 'go-clean-architecture-notes',
    refId: 'art-2024-02',
    lang: 'EN',
    category: 'Backend · Golang',
    readTime: '5 min read',
    date: '2024.07.11',
    isoDate: '2024-07-11',
    title: 'Pragmatic Clean Architecture in Go Without Over-Abstraction',
    excerpt:
      'Finding the sweet spot between rigid enterprise folder trees and testable domain services in Go. Practical guidelines on interface placement and dependency wiring.',
    tags: ['#GoLang', '#Architecture'],
    ctaLabel: 'Read Essay',
    paragraphs: [
      'Developers coming to Go from heavier object-oriented frameworks often over-engineer interfaces prematurely. In idiomatic Go, interfaces belong on the consumer side—not next to the concrete struct implementation.',
      'By keeping usecases focused on pure business rules and passing small, single-method interfaces for repositories or message publishers, unit tests become fast and free of heavy mocking frameworks.',
    ],
    keyTakeaways: [
      'Define interfaces where they are consumed, keeping them small (1–3 methods).',
      'Prefer explicit constructor injection over global singletons.',
    ],
  },
  {
    id: 'desain-tipografi-editorial-web',
    refId: 'art-2024-01',
    lang: 'ID',
    category: 'Design · Typography',
    readTime: '4 min read',
    date: '2024.05.22',
    isoDate: '2024-05-22',
    title: 'Meracik Ritme Tipografi Editorial dengan Syne dan Hanken Grotesk',
    excerpt:
      'Mengapa kontras antara display sans yang ekspresif, body text yang hangat, dan label monospace menciptakan hierarki baca yang nyaman di web.',
    tags: ['#TailwindCSS', '#IndonesianTech'],
    ctaLabel: 'Baca Catatan Lengkap',
    paragraphs: [
      'Pemilihan huruf menentukan nada suara sebuah situs sebelum satu kalimat pun selesai dibaca. Syne membawa karakter arsitektural untuk judul besar, sementara Hanken Grotesk menjaga paragraf panjang tetap ringan dan nyaman.',
      'Dipadukan dengan JetBrains Mono untuk metadata tanggal dan indeks kode, pembaca dapat langsung membedakan mana narasi utama dan mana penanda struktural.',
    ],
    keyTakeaways: [
      'Batasi keluarga font maksimal 2–3 peran jelas: Display, Body, dan Monospace.',
      'Beri ruang napas vertikal dan lebar baris 60–72 karakter agar mata tidak cepat lelah.',
    ],
  },
  {
    id: 'hlsl-2d-normal-lighting',
    refId: 'art-2023-11',
    lang: 'EN',
    category: 'Games · Graphics',
    readTime: '6 min read',
    date: '2024.03.19',
    isoDate: '2024-03-19',
    title: 'Warm Atmospheric 2D Lighting with Custom HLSL Normal Maps',
    excerpt:
      'How adding a lightweight normal-map pass inside Unity 2D transforms flat pixel-art tiles into tactile scenes lit by cozy lantern glow.',
    tags: ['#Architecture'],
    ctaLabel: 'Read Essay',
    paragraphs: [
      'Pixel art feels alive when light interacts with surface ridges rather than acting as a flat radial overlay. Sampling a per-sprite normal texture in HLSL lets a single warm point light reveal depth across brick walls and wooden floors.',
      'Keeping the math strictly in screen/tangent space guarantees smooth 120fps performance even on modest integrated laptop GPUs.',
    ],
    keyTakeaways: [
      'Use dot(normal, lightDir) clamped to [0,1] with a warm ambient floor so shadows stay readable.',
      'Quantize light falloff steps slightly to harmonize lighting with crisp pixel grids.',
    ],
  },
  {
    id: 'redis-sliding-window-notes',
    refId: 'art-2023-09',
    lang: 'EN',
    category: 'Backend · Reliability',
    readTime: '5 min read',
    date: '2024.01.28',
    isoDate: '2024-01-28',
    title: 'Atomic Sliding Window Rate Limiting with Redis Sorted Sets',
    excerpt:
      'Avoiding fixed-window boundary bursts on public APIs by using Redis ZSET pipelines with deterministic TTL cleanup.',
    tags: ['#GoLang', '#Architecture'],
    ctaLabel: 'Read Essay',
    paragraphs: [
      'Simple fixed-window counters allow clients to send twice the intended request rate right across a minute boundary. Redis sorted sets keyed by microsecond timestamps solve this cleanly inside a single pipeline transaction.',
      'By trimming expired timestamps with ZREMRANGEBYSCORE and checking ZCARD atomically, public endpoints like guestbook submissions stay protected with under 2ms overhead.',
    ],
    keyTakeaways: [
      'Use Redis pipelines or Lua scripts so prune + count + insert execute atomically.',
      'Always set key expiration slightly above the window duration to prevent memory leaks.',
    ],
  },
];

export const SNIPPETS: SnippetItem[] = [
  {
    id: 'snippet-code-1',
    filename: 'azure-static-web-apps.yml',
    category: 'GitHub Action · CI/CD',
    languageLabel: 'YAML',
    description:
      'Lightweight zero-cold-start deployment configuration for personal static artifacts with serverless API hooks.',
    tags: ['#AzureCloud', '#Architecture'],
    icon: 'terminal',
    code: `name: Azure SWA Deploy
on:
  push:
    branches: [ main ]
jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build And Deploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: \${{ secrets.AZURE_SWA_TOKEN }}
          app_location: "/"
          api_location: "api"
          output_location: "out"`,
  },
  {
    id: 'snippet-code-2',
    filename: 'zod-guestbook-guard.ts',
    category: 'TypeScript · Validation',
    languageLabel: 'TS',
    description:
      'Deterministic validation layer stripping dirty payloads before committing records to the PostgreSQL ledger.',
    tags: ['#TypeScript', '#Architecture'],
    icon: 'shield',
    code: `import { z } from "zod";

export const GuestNoteSchema = z.object({
  name: z.string().min(2).max(40).trim(),
  handle: z.string().startsWith("@").max(30),
  message: z.string().min(5).max(300).trim(),
  city: z.string().optional(),
});

export type GuestNote = z.infer<typeof GuestNoteSchema>;`,
  },
  {
    id: 'snippet-code-3',
    filename: 'rate-limiter-redis.go',
    category: 'Golang · Middleware',
    languageLabel: 'GO',
    description:
      'Atomic sliding window rate limiting for public endpoints to prevent abusive scraping cycles.',
    tags: ['#GoLang', '#Architecture'],
    icon: 'speed',
    code: `func SlidingWindowLimiter(rdb *redis.Client, limit int64) gin.HandlerFunc {
    return func(c *gin.Context) {
        ip := c.ClientIP()
        now := time.Now().UnixNano()
        windowStart := now - int64(time.Minute)
        pipe := rdb.TxPipeline()
        pipe.ZRemRangeByScore(c, ip, "0", fmt.Sprint(windowStart))
        count := pipe.ZCard(c, ip)
        pipe.ZAdd(c, ip, redis.Z{Score: float64(now), Member: now})
        pipe.Expire(c, ip, time.Minute)
        _, _ = pipe.Exec(c)
        if count.Val() >= limit {
            c.AbortWithStatus(http.StatusTooManyRequests)
            return
        }
        c.Next()
    }
}`,
  },
  {
    id: 'snippet-code-4',
    filename: 'swa-foundation.bicep',
    category: 'Azure Bicep · IaC',
    languageLabel: 'BICEP',
    description:
      'Minimal declarative Static Web App provisioning module with SKU parameterization.',
    tags: ['#AzureCloud'],
    icon: 'cloud',
    code: `param environmentName string = 'prod'
param location string = 'eastasia'

resource swa 'Microsoft.Web/staticSites@2022-09-01' = {
  name: 'stapp-\${environmentName}-cahya-001'
  location: location
  sku: {
    name: environmentName == 'prod' ? 'Standard' : 'Free'
    tier: environmentName == 'prod' ? 'Standard' : 'Free'
  }
  properties: {}
}`,
  },
  {
    id: 'snippet-code-5',
    filename: 'docker-go-multistage.Dockerfile',
    category: 'Docker · Container',
    languageLabel: 'DOCKER',
    description:
      'Distroless multi-stage build reducing compiled Go microservice containers under 22MB.',
    tags: ['#Docker', '#GoLang'],
    icon: 'database',
    code: `FROM golang:1.23-alpine AS builder
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o server ./cmd/api

FROM gcr.io/distroless/static-debian12
COPY --from=builder /app/server /server
EXPOSE 8080
ENTRYPOINT ["/server"]`,
  },
  {
    id: 'snippet-code-6',
    filename: 'use-scroll-progress.ts',
    category: 'React · Hook',
    languageLabel: 'TS',
    description:
      'Passive scroll listener calculating normalized document reading progress for top editorial rail.',
    tags: ['#TypeScript', '#TailwindCSS'],
    icon: 'code',
    code: `import { useEffect, useState } from "react";

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return progress;
}`,
  },
];

export const BOOKSHELF: BookItem[] = [
  {
    title: 'Designing Data-Intensive Applications',
    author: "Martin Kleppmann · O'Reilly Media",
    status: 'In Progress',
    statusTone: 'primary',
    notes: 'Revisiting replication logs, consensus protocols, and partition tolerance models.',
    progress: 68,
    progressLabel: 'Chapter 9: Consistency',
  },
  {
    title: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    status: 'Annual Re-read',
    statusTone: 'secondary',
    notes: 'Timeless heuristics on orthogonal architecture, tracer bullets, and pragmatic craftsmanship.',
    progress: 100,
    progressLabel: 'Finished 20th Anniv. Edition',
  },
  {
    title: 'Clean Architecture',
    author: 'Robert C. Martin',
    status: 'Reference Shelf',
    statusTone: 'neutral',
    notes: 'Boundary separation rules, component cohesion principles, and inversion of dependencies.',
  },
];

export const INITIAL_GUESTBOOK_ENTRIES: GuestBookEntry[] = [
  {
    id: 'gb-1',
    initials: 'RF',
    name: 'Rian F.',
    handle: '@rian_dev',
    timeAgo: '2 hours ago',
    timestamp: 1738340000,
    message:
      'Loved the cozy aesthetic here! Warm greeting from Bandung. The sleeping cats sketch brought an immediate smile.',
    node: 'ID-BDG',
    sha: '4f8a12',
    avatarVariant: 'secondary',
  },
  {
    id: 'gb-2',
    initials: 'NS',
    name: 'Nadia S.',
    handle: '@nadia_s',
    timeAgo: '1 day ago',
    timestamp: 1738250000,
    message:
      'Fellow UTDI student passing by. Super clean architecture notes, looking forward to your next backend breakdown!',
    node: 'ID-JOG',
    sha: 'e93d8b',
    avatarVariant: 'slate',
  },
  {
    id: 'gb-3',
    initials: 'MV',
    name: 'Marcus V.',
    handle: '@m_vogel',
    timeAgo: '3 days ago',
    timestamp: 1738080000,
    message:
      "Bookmarked your Azure SWA configuration. It's rare to see developer portfolios with this level of visual tenderness.",
    node: 'DE-BER',
    sha: '7c2a41',
    avatarVariant: 'primary-container',
  },
  {
    id: 'gb-4',
    initials: 'DK',
    name: 'Devina K.',
    handle: '@devina_k',
    timeAgo: '5 days ago',
    timestamp: 1737900000,
    message:
      'The Syne typography with the cream background feels so relaxing compared to typical SaaS dark modes. Great work Irvan!',
    node: 'ID-JKT',
    sha: '1b9e07',
    avatarVariant: 'amber',
  },
  {
    id: 'gb-5',
    initials: 'AC',
    name: 'Alex Chen',
    handle: '@alexc_tech',
    timeAgo: '1 week ago',
    timestamp: 1737700000,
    message:
      'Tested your webhook gateway logic from the projects tab, very clean handling of retries. Cheers from Singapore.',
    node: 'SG-SIN',
    sha: 'dd42f3',
    avatarVariant: 'primary',
  },
  {
    id: 'gb-6',
    initials: 'BW',
    name: 'Budi Wicaksono',
    handle: '@budi_w',
    timeAgo: '2 weeks ago',
    timestamp: 1737100000,
    message:
      'Semangat semester 5! Cloud architecture notes-nya sangat ngebantu buat bahan diskusi tugas akhir.',
    node: 'ID-SBY',
    sha: '33aa82',
    avatarVariant: 'tertiary',
  },
];

export const ARCHIVAL_GUESTBOOK_ENTRIES: GuestBookEntry[] = [
  {
    id: 'gb-arch-1',
    initials: 'RP',
    name: 'Reza Pratama',
    handle: '@rezapratama',
    timeAgo: '3 weeks ago',
    timestamp: 1736500000,
    message: 'Inspiratif mas Irvan! Desain grid rails-nya sangat rapi dan enak dibaca.',
    node: 'ID-MLG',
    sha: 'a88c21',
    avatarVariant: 'secondary',
  },
  {
    id: 'gb-arch-2',
    initials: 'FG',
    name: 'Fiona Gallagher',
    handle: '@fiona_g',
    timeAgo: '1 month ago',
    timestamp: 1735900000,
    message:
      'Hello from Melbourne! Stumbled across your blog post on distributed logs. Very insightful.',
    node: 'AU-MEL',
    sha: '99ef41',
    avatarVariant: 'primary',
  },
  {
    id: 'gb-arch-3',
    initials: 'TH',
    name: 'Tariq Hakim',
    handle: '@tariq_h',
    timeAgo: '1 month ago',
    timestamp: 1735200000,
    message:
      'Your Go sliding window snippet saved me an afternoon of debugging rate limits. Terima kasih!',
    node: 'MY-KUL',
    sha: '61bc09',
    avatarVariant: 'slate',
  },
  {
    id: 'gb-arch-4',
    initials: 'SL',
    name: 'Sora Lindqvist',
    handle: '@sora_ui',
    timeAgo: '2 months ago',
    timestamp: 1734400000,
    message:
      'Love the multi-theme swatches in the header and the tactile page wipe transition. Warm greetings from Stockholm!',
    node: 'SE-STO',
    sha: 'c42d17',
    avatarVariant: 'amber',
  },
];

export const INDEXED_TAGS = [
  '#AzureCloud',
  '#GoLang',
  '#Architecture',
  '#TypeScript',
  '#TailwindCSS',
  '#IndonesianTech',
  '#Docker',
];

export const BASE_GUESTBOOK_EPOCH_TOTAL = 48;
