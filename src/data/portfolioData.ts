import type {
  ArticleItem,
  BookItem,
  GuestBookEntry,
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
  'Azure Functions',
  'Cloudflare Workers',
  'TypeScript',
  'Express + Prisma',
  'PostgreSQL',
  'Laravel (PHP)',
  'Unity (C#)',
  'Docker',
  'Tailwind CSS',
  'GitHub Actions',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'irvan-azure-portfolio',
    nodeId: 'AZ-SWA-2026',
    caseNumber: 'PROJECT #001 · LIVE',
    category: 'Full-Stack & Serverless',
    timeframe: 'NOV 2026',
    title: 'portofolioV1 — Editorial Portfolio & Serverless Guestbook',
    summary:
      'Personal digital home deployed on Azure Static Web Apps with a React + Vite + TypeScript frontend and an Azure Functions v4 TypeScript API. Includes GitHub OAuth sign-in, Zod validation, rate limiting, and portable PostgreSQL storage (Supabase / Azure Postgres ready).',
    tags: ['fullstack', 'cloud', 'backend'],
    techStack: [
      'React 19',
      'TypeScript',
      'Azure SWA',
      'Azure Functions v4',
      'PostgreSQL (pg)',
      'Zod Guard',
    ],
    ctaLabel: 'Read Architecture Case Note',
    githubUrl: 'https://github.com/Cahya815/portofolioV1',
    isFlagship: true,
    highlights: [
      {
        label: 'Hosting Topology',
        value: 'Azure SWA + Functions',
        description:
          'Static CDN delivery paired with serverless HTTP handlers and built-in GitHub Auth.',
      },
      {
        label: 'Input & DB Guard',
        value: 'Zod + PostgreSQL',
        description:
          'Strict payload validation, sliding-window rate limits, and clean memory-preview fallback.',
      },
    ],
    architectureDetails: {
      overview:
        'Built to host a warm editorial portfolio without running idle VMs 24/7. Frontend assets deploy via GitHub Actions to Azure SWA while `/api/health` and `/api/guestbook` execute on Node 22 Azure Functions.',
      decisions: [
        'Used standard `pg` connection pooling compatible with both Supabase Session Pooler and Azure Database for PostgreSQL.',
        'Validated and stripped control characters on Guest Book inputs with Zod before database writes.',
        'Integrated Azure Static Web Apps `/.auth/login/github` identity headers (`x-ms-client-principal`) to keep spam out.',
      ],
      metrics: [
        { label: 'Hosting Tier', value: 'Azure Free Plan' },
        { label: 'Rate Limit', value: '3 writes / min' },
        { label: 'Build Time', value: '< 1s Vite Bundle' },
      ],
    },
  },
  {
    id: 'mini-pos-inventory-api',
    nodeId: 'API-POS-2026',
    caseNumber: 'PROJECT #002',
    category: 'Backend API',
    timeframe: 'SEP 2026',
    title: 'Mini-POS-Inventory-API (StockFlow Mini ERP)',
    summary:
      'Inventory and point-of-sale REST API (`stockflow-api`) built with Express 4, Prisma ORM, and Zod validation. Secured with JWT authentication, Bcrypt password hashing, Helmet, Swagger UI documentation, Jest tests, and Docker Compose.',
    tags: ['backend', 'fullstack', 'cloud'],
    techStack: ['Express 4', 'Prisma ORM', 'Zod', 'JWT + Swagger', 'Jest', 'Docker'],
    ctaLabel: 'Read Architecture Log',
    githubUrl: 'https://github.com/Cahya815/Mini-POS-Inventory-API',
    architectureDetails: {
      overview:
        'Structured inventory management backend documented with `PRD.md`, `architecture.md`, and OpenAPI specs served via Swagger UI.',
      decisions: [
        'Modeled database schemas and migrations cleanly through Prisma ORM (`prisma/schema.prisma`).',
        'Protected endpoints with JWT bearer tokens, `helmet`, CORS, and `express-validator` / `zod` checks.',
        'Packaged reproducible local setup with `Dockerfile`, `docker-compose.yml`, and Jest integration testing.',
      ],
      metrics: [
        { label: 'API Docs', value: 'Swagger UI' },
        { label: 'Validation', value: 'Zod + Validator' },
        { label: 'Container', value: 'Docker Compose' },
      ],
    },
  },
  {
    id: 'cf-workers-guestbook',
    nodeId: 'CF-WRK-2026',
    caseNumber: 'PROJECT #003 · LIVE',
    category: 'Edge Serverless',
    timeframe: 'NOV 2026',
    title: 'cf-workers-guestbook — Cloudflare Workers & KV',
    summary:
      'Lightweight serverless visitor guestbook built with TypeScript and Wrangler v4, serving edge static assets alongside API routes backed by Cloudflare Workers KV (`NOTES_KV`) on global Cloudflare edges.',
    tags: ['cloud', 'backend', 'fullstack'],
    techStack: ['Cloudflare Workers', 'TypeScript', 'Workers KV', 'Wrangler v4'],
    ctaLabel: 'View Edge Case Note',
    githubUrl: 'https://github.com/Cahya815/cf-workers-guestbook',
    architectureDetails: {
      overview:
        'Explores zero-cold-start edge compute on Cloudflare Workers, bundling static UI assets and persistent KV storage inside one minimal Worker.',
      decisions: [
        'Configured Wrangler v4 automatic KV provisioning (`NOTES_KV`) and static asset bindings (`ASSETS`).',
        'Kept handler logic minimal in TypeScript (`src/index.ts`) with strict typechecking (`@cloudflare/workers-types`).',
      ],
      metrics: [
        { label: 'Runtime', value: 'V8 Isolates' },
        { label: 'Storage', value: 'Workers KV' },
        { label: 'CLI', value: 'Wrangler v4' },
      ],
    },
  },
  {
    id: 'gamedev-unity-project',
    nodeId: 'UNI-CS-2026',
    caseNumber: 'PROJECT #004',
    category: 'Game Dev & Backend',
    timeframe: 'APR — DEC 2026',
    title: 'GameDevUnityProject — Unity & Telemetry REST API',
    summary:
      'Unity C# game project paired with a cloud-native Node.js / Express 4 telemetry, mission save, and leaderboard REST API backed by PostgreSQL (Supabase) and documented in `SYSTEM_DESIGN.md` with multi-stage Docker.',
    tags: ['games', 'backend'],
    techStack: ['Unity (C#)', 'Express 4', 'PostgreSQL (Supabase)', 'Multi-Stage Docker'],
    ctaLabel: 'View Architecture Note',
    githubUrl: 'https://github.com/Cahya815/GameDevUnityProject',
    architectureDetails: {
      overview:
        'Combines interactive gameplay mechanics in Unity (`C#`) with a dedicated backend service for persisting mission progress, telemetry events, and player leaderboards.',
      decisions: [
        'Documented full client-server data contracts and persistence models inside `SYSTEM_DESIGN.md`.',
        'Decoupled leaderboard & save persistence through an Express 4 REST API connected to PostgreSQL.',
        'Included multi-stage Docker build configuration for consistent API deployment.',
      ],
      metrics: [
        { label: 'Game Engine', value: 'Unity (C#)' },
        { label: 'Backend API', value: 'Express 4' },
        { label: 'Database', value: 'Supabase PG' },
      ],
    },
  },
  {
    id: 'portal-utdi',
    nodeId: 'UTDI-LRV-2026',
    caseNumber: 'PROJECT #005',
    category: 'Campus Web Portal',
    timeframe: 'NOV — DEC 2026',
    title: 'PORTAL-UTDI — Portal Layanan Mahasiswa UTDI',
    summary:
      'Centralized student service portal for Universitas Teknologi Digital Indonesia (UTDI) built with Laravel, Blade, Tailwind CSS v4, and Vite 8. Features quick shortcuts, instant search, category filtering, FAQs, and admin dashboard.',
    tags: ['fullstack', 'backend'],
    techStack: ['Laravel (PHP)', 'Blade', 'Tailwind CSS v4', 'Vite 8', 'Docker'],
    ctaLabel: 'Read Project Note',
    githubUrl: 'https://github.com/WkwkOfficial/PORTAL-UTDI',
    architectureDetails: {
      overview:
        'Built collaboratively to gather scattered campus academic, admin, and helpdesk links into one searchable portal for UTDI students.',
      decisions: [
        'Built server-rendered views with Laravel Blade and Tailwind CSS v4 bundled via `laravel-vite-plugin`.',
        'Included Docker & `docker-compose.yml` alongside PHPUnit test configuration for team development.',
      ],
      metrics: [
        { label: 'Framework', value: 'Laravel PHP' },
        { label: 'Frontend', value: 'Blade + TW v4' },
        { label: 'Container', value: 'Docker Ready' },
      ],
    },
  },
  {
    id: 'azzamsnack-web',
    nodeId: 'WEB-ASN-2024',
    caseNumber: 'PROJECT #006',
    category: 'Web Catalog',
    timeframe: 'NOV 2024 — SEP 2026',
    title: 'AZZAMSNACK — Static Product & Snack Box Catalog',
    summary:
      'Multi-page culinary product showcase built with semantic HTML, CSS, and vanilla JavaScript reading structured JSON catalogs (`produk.json`, `terlaris.json`, `snackbox.json`) for product details and snack box packages.',
    tags: ['fullstack'],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'JSON Data'],
    ctaLabel: 'Read Build Note',
    githubUrl: 'https://github.com/Cahya815/AZZAMSNACK',
    architectureDetails: {
      overview:
        'Early web storefront catalog structuring snack menu items, bestseller lists, and snack box bundles cleanly in JSON files loaded dynamically by vanilla JavaScript.',
      decisions: [
        'Separated product data into maintainable JSON feeds (`produk.json`, `terlaris.json`, `snackbox.json`, `gurih.json`).',
        'Organized dedicated catalog and detail templates (`index.html`, `detail.html`, `snackBox.html`).',
      ],
      metrics: [
        { label: 'Stack', value: 'Vanilla JS' },
        { label: 'Data Layer', value: 'JSON Feeds' },
        { label: 'Pages', value: 'Multi-Page Web' },
      ],
    },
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
      'Di proyek Guest Book irvan.id, setiap request divalidasi di batas edge sebelum menyentuh database Neon PostgreSQL. Pendekatan ini menjaga antarmuka tetap responsif di bawah 140ms sembari mempertahankan integritas data.',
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
      'Memasuki semester 5 di Universitas Teknologi Digital Indonesia (UTDI), jadwal kuliah mulai padat dengan sistem terdistribusi dan jaringan komputer. Dari meja belajar di Klaten, Jawa Tengah, saya mulai bereksperimen menyusun arsitektur layanan kecil yang bisa dijalankan lokal lewat Docker Compose lalu dideploy ke Azure.',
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
  name: 'stapp-\${environmentName}-irvan-001'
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
    id: 'gb-irvan-1',
    initials: 'IR',
    name: 'Irvan',
    handle: '@Cahya815',
    timeAgo: 'Pinned',
    timestamp: Math.floor(Date.UTC(2026, 10, 28, 10, 0, 0) / 1000),
    message: 'Welcome to my digital corner! Sign in with GitHub to leave a message on the wall.',
    node: 'ID-KLT',
    sha: 'irvan01',
    avatarVariant: 'primary',
  },
];

export const ARCHIVAL_GUESTBOOK_ENTRIES: GuestBookEntry[] = [];

export const INDEXED_TAGS = [
  '#AzureCloud',
  '#TypeScript',
  '#Architecture',
  '#Cloudflare',
  '#TailwindCSS',
  '#IndonesianTech',
  '#Docker',
];

export const BASE_GUESTBOOK_EPOCH_TOTAL = 0;
