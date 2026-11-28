import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Coffee,
  Database,
  FileText,
  Laptop,
  MapPin,
  Palette,
  Terminal,
  Wrench,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { IMAGES } from '../data/portfolioData';
import type { RouteId } from '../types';

interface AboutPageProps {
  onNavigate: (route: RouteId) => void;
  onOpenResume: () => void;
}

interface HeatmapCell {
  index: number;
  level: 0 | 1 | 2 | 3;
  commits: number;
  week: number;
  dayName: string;
}

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];

const SKILL_GROUPS = [
  {
    icon: Cloud,
    kicker: 'Infrastructure',
    title: 'Cloud & Automation',
    items: [
      'Microsoft Azure (Container Apps, Functions)',
      'Docker Engine & Compose',
      'Bicep Infrastructure as Code',
      'Linux & Ubuntu Server',
      'GitHub Actions CI/CD Pipelines',
    ],
    footer: 'Azure Cloud Native',
  },
  {
    icon: Database,
    kicker: 'Persistence & Logic',
    title: 'Backend & Data',
    items: [
      'Go (Golang) Microservices',
      'TypeScript & Node.js / Express',
      'PostgreSQL (Neon Serverless)',
      'Prisma ORM & Drizzle',
      'Redis In-memory Caching',
    ],
    footer: 'Deterministic APIs',
  },
  {
    icon: Palette,
    kicker: 'Interfaces',
    title: 'Frontend & Creative',
    items: [
      'Next.js 15 (App Router & SSR)',
      'Tailwind CSS Architecture',
      'Framer Motion Choreography',
      'Unity 2D Engine (C# Scripting)',
      'Editorial Typography & Grid Systems',
    ],
    footer: 'Craft & Game Mechanics',
  },
  {
    icon: Wrench,
    kicker: 'Environment',
    title: 'Daily Dev Tools',
    items: [
      'Neovim (Custom Lua configs)',
      'VS Code (Minimal setup)',
      'Git & Semantic Commits',
      'Postman & HTTPie Profiling',
      'Obsidian (Zettelkasten archive)',
    ],
    footer: 'Keyboard Driven',
  },
];

export function AboutPage({ onNavigate, onOpenResume }: AboutPageProps) {
  const heatmapCells = useMemo<HeatmapCell[]>(() => {
    const total = 52 * 7;
    return Array.from({ length: total }, (_, i) => {
      const rand = Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1);
      let level: 0 | 1 | 2 | 3 = 0;
      if (rand > 0.72) level = 3;
      else if (rand > 0.45) level = 2;
      else if (rand > 0.22) level = 1;

      if (i > 180 && i < 240 && level < 3) {
        level = (level + 1) as 0 | 1 | 2 | 3;
      }

      const commits = level === 0 ? 0 : level * 3 + Math.floor(rand * 4);
      return {
        index: i,
        level,
        commits,
        week: Math.floor(i / 7) + 1,
        dayName: DAY_NAMES[i % 7],
      };
    });
  }, []);

  const [hoveredCell, setHoveredCell] = useState<HeatmapCell | null>(null);

  const levelBg = (level: 0 | 1 | 2 | 3) => {
    switch (level) {
      case 0:
        return 'bg-surface border border-outline-variant/40';
      case 1:
        return 'bg-[#99f6e4]';
      case 2:
        return 'bg-primary';
      case 3:
        return 'bg-[#004f51]';
    }
  };

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 md:px-8">
      {/* Page Header */}
      <section className="py-12 md:py-16">
        <div className="flex flex-col gap-5 max-w-4xl">
          <div className="font-mono text-xs uppercase tracking-wider text-secondary">
            03. Profile &amp; Backstory · Yogyakarta UTC+7
          </div>
          <h1
            className="font-display text-4xl sm:text-5xl md:text-[3.5rem] text-on-surface tracking-tight leading-[1.1] font-extrabold"
            style={{ textWrap: 'balance' }}
          >
            A student, builder, and quiet craftsman.
          </h1>
          <p className="text-lg text-on-surface-variant leading-relaxed max-w-3xl">
            Living in Yogyakarta, studying computer science, and spending evenings crafting backend
            services, tinkering with cloud infrastructure, and writing clean, resilient systems.
          </p>
        </div>
      </section>

      {/* Narrative Profile & Philosophy */}
      <section className="pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Portrait & Studio Card */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden p-3 shadow-sm">
              <div className="relative w-full h-[360px] rounded-lg overflow-hidden bg-surface-container">
                <ResilientImage
                  src={IMAGES.portrait}
                  alt="Editorial portrait of Irvan Cahya Nugraha in a warm studio with morning window light"
                  fallbackLabel="Irvan Cahya Nugraha · @Cahya815"
                  className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant px-3 py-2 rounded flex items-center justify-between">
                  <span className="font-mono text-xs text-on-surface font-medium">
                    Irvan Cahya Nugraha
                  </span>
                  <span className="font-mono text-xs text-primary font-medium">@Cahya815</span>
                </div>
              </div>
              <div className="p-3 bg-surface-container-low rounded-lg mt-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-secondary shrink-0" />
                  <span className="font-mono text-xs text-on-surface">
                    Yogyakarta, Special Region
                  </span>
                </div>
                <span className="font-mono text-xs text-on-surface-variant">UTDI CS &apos;26</span>
              </div>
            </div>

            <div className="bg-surface-container border border-outline-variant p-5 rounded-xl shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase font-semibold">
                <Coffee className="w-4 h-4" />
                <span>Studio Notes &amp; Rituals</span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                I believe that good software, like a well-brewed cup of V60 coffee, requires quiet
                patience, balanced temperature, and meticulous respect for subtle fundamentals.
              </p>
            </div>
          </div>

          {/* Extended Bio Text */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant p-6 sm:p-8 rounded-xl shadow-sm space-y-6">
              <div className="font-mono text-xs text-secondary uppercase tracking-widest font-semibold">
                Philosophy &amp; Focus
              </div>

              <div className="space-y-5 text-on-surface">
                <p className="text-lg leading-relaxed">
                  I started programming out of curiosity about how servers talk to each other across
                  invisible wires. What began as simple bash scripts and primitive socket
                  experiments turned into an abiding appreciation for system internals, deterministic
                  message queues, and high-throughput databases.
                </p>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  Currently in semester 5 pursuing a Bachelor of Computer Science at{' '}
                  <strong className="text-on-surface font-semibold">
                    Universitas Teknologi Digital Yogyakarta (UTDI)
                  </strong>
                  , my academic and independent work centers around distributed backends, API
                  resilience, and automating cloud topologies on Azure with Bicep and Docker
                  containers.
                </p>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  When I&apos;m not writing Go or TypeScript services, I unwind by prototyping 2D
                  physics puzzles inside Unity, maintaining my bespoke Neovim config, preparing
                  clean pour-over coffee, and sketching tactile, typographic ideas for experimental
                  web publications.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
                <div className="bg-surface-container-low border border-outline-variant p-4 rounded-lg">
                  <span className="font-mono text-[11px] text-secondary uppercase block mb-1">
                    Current GPA
                  </span>
                  <span className="font-display text-2xl text-on-surface font-bold tabular-nums">
                    3.82
                    <span className="font-mono text-xs text-on-surface-variant font-normal">
                      {' '}
                      / 4.0
                    </span>
                  </span>
                </div>
                <div className="bg-surface-container-low border border-outline-variant p-4 rounded-lg">
                  <span className="font-mono text-[11px] text-secondary uppercase block mb-1">
                    Academic Sem.
                  </span>
                  <span className="font-display text-2xl text-on-surface font-bold tabular-nums">
                    05
                    <span className="font-mono text-xs text-on-surface-variant font-normal">
                      {' '}
                      / 08
                    </span>
                  </span>
                </div>
                <div className="bg-surface-container-low border border-outline-variant p-4 rounded-lg col-span-2 sm:col-span-1">
                  <span className="font-mono text-[11px] text-secondary uppercase block mb-1">
                    Primary Stacks
                  </span>
                  <span className="font-mono text-sm text-primary font-semibold block mt-1.5">
                    Go · TS · Azure
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Activity Heatmap Section */}
      <section className="pb-16">
        <div className="bg-surface-container-lowest border border-outline-variant p-6 md:p-8 rounded-xl shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-primary" />
                <h2 className="font-display text-xl text-on-surface font-bold">
                  GitHub Commit Activity &amp; Cadence
                </h2>
              </div>
              <p className="text-sm text-on-surface-variant">
                Repository activity for handle{' '}
                <code className="bg-surface-container px-1.5 py-0.5 rounded font-mono text-xs text-secondary">
                  @Cahya815
                </code>{' '}
                across 2024 – 2025.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-on-surface-variant font-mono text-xs tabular-nums">
              <span>
                <strong className="text-on-surface">1,420+</strong> Contributions
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <strong className="text-on-surface">38</strong> Repositories
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <strong className="text-primary">99.4%</strong> Consistency Streak
              </span>
            </div>
          </div>

          <div className="bg-surface-container-low border border-outline-variant p-4 md:p-6 rounded-lg overflow-x-auto">
            <div className="min-w-[700px] flex flex-col gap-2">
              <div className="flex justify-between font-mono text-[11px] text-on-surface-variant mb-1 px-1">
                {MONTHS.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>

              <div className="grid grid-flow-col grid-rows-7 gap-1.5">
                {heatmapCells.map((cell) => (
                  <button
                    key={cell.index}
                    type="button"
                    aria-label={`Week ${cell.week}, ${cell.dayName}: ${cell.commits} commits`}
                    onMouseEnter={() => setHoveredCell(cell)}
                    onFocus={() => setHoveredCell(cell)}
                    onMouseLeave={() => setHoveredCell(null)}
                    className={`w-3 h-3 rounded-[2px] transition-transform hover:scale-125 cursor-pointer ${levelBg(
                      cell.level
                    )}`}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 font-mono text-xs text-on-surface-variant">
                <span className="tabular-nums">
                  {hoveredCell
                    ? `Week ${hoveredCell.week} (${hoveredCell.dayName}) · ${hoveredCell.commits} commits recorded`
                    : 'Hover any cell to inspect daily commit cadence'}
                </span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  <span className="w-3 h-3 rounded-[2px] bg-surface border border-outline-variant/50" />
                  <span className="w-3 h-3 rounded-[2px] bg-[#99f6e4]" />
                  <span className="w-3 h-3 rounded-[2px] bg-primary" />
                  <span className="w-3 h-3 rounded-[2px] bg-[#004f51]" />
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Craft Arsenal */}
      <section className="pb-16">
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                03.2 · Technical Stack
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-on-surface font-bold tracking-tight">
                Skills &amp; Craft Arsenal
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant max-w-md">
              A disciplined, production-vetted toolbox centered on clarity, operational simplicity,
              and low cognitive overhead.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] text-secondary uppercase font-semibold">
                        {group.kicker}
                      </span>
                      <h3 className="font-display text-lg text-on-surface font-bold">
                        {group.title}
                      </h3>
                    </div>
                    <ul className="space-y-2 text-sm text-on-surface-variant">
                      {group.items.map((item) => (
                        <li key={item} className="leading-snug">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-5 mt-5 border-t border-outline-variant font-mono text-xs text-primary font-medium">
                    {group.footer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience & Education Timeline */}
      <section className="pb-16">
        <div className="bg-surface-container-lowest border border-outline-variant p-6 md:p-10 rounded-xl shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                03.3 · Progression
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-on-surface font-bold tracking-tight">
                Experience &amp; Education
              </h2>
            </div>
            <span className="font-mono text-xs text-on-surface-variant">
              Continuous Record · 2022 to Present
            </span>
          </div>

          <div className="relative pl-6 sm:pl-8 space-y-10 before:content-[''] before:absolute before:left-2 sm:before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-surface-variant">
            <div className="relative space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="uppercase tracking-wider text-primary font-bold">
                  Current Academics
                </span>
                <span className="text-secondary font-medium tabular-nums">2022 — Present</span>
              </div>
              <h3 className="font-display text-xl text-on-surface font-bold">
                Universitas Teknologi Digital Yogyakarta (UTDI)
              </h3>
              <p className="text-base text-primary font-medium">
                Bachelor of Computer Science (Informatics) · GPA 3.82
              </p>
              <p className="text-sm text-on-surface-variant max-w-2xl leading-relaxed">
                Concentrating on distributed systems, data structures, network protocols, and
                software verification. Active lead in laboratory workshops and practical backend
                systems demonstrations.
              </p>
            </div>

            <div className="relative space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="uppercase tracking-wider text-secondary font-bold">
                  Industry Role
                </span>
                <span className="text-secondary font-medium tabular-nums">2024</span>
              </div>
              <h3 className="font-display text-xl text-on-surface font-bold">
                Backend Engineering Intern / Freelance Builder
              </h3>
              <p className="text-base text-secondary font-medium">
                Cloud Services &amp; Event-Driven Pipelines
              </p>
              <p className="text-sm text-on-surface-variant max-w-2xl leading-relaxed">
                Constructed modular webhook aggregators and resilient REST APIs with Dockerized
                deployments. Reduced asynchronous event ingestion latency and orchestrated
                continuous testing rigs using GitHub Actions.
              </p>
            </div>

            <div className="relative space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="uppercase tracking-wider text-tertiary font-bold">
                  Leadership &amp; Mentorship
                </span>
                <span className="text-secondary font-medium tabular-nums">2023 — 2024</span>
              </div>
              <h3 className="font-display text-xl text-on-surface font-bold">
                Campus Tech Club Core Member
              </h3>
              <p className="text-base text-tertiary font-medium">
                Mentorship Lead · Student Community
              </p>
              <p className="text-sm text-on-surface-variant max-w-2xl leading-relaxed">
                Organized weekly peer coding clinics. Mentored first- and second-year undergraduates
                on Git branching etiquette, Linux terminal proficiency, shell scripting, and
                idiomatic TypeScript patterns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Corner, Workspace & Contact */}
      <section className="pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Desk Environment */}
          <div className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant p-6 md:p-8 rounded-xl shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Laptop className="w-5 h-5 text-primary" />
                <span className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold">
                  Workspace Spec &amp; Hardware
                </span>
              </div>
              <h3 className="font-display text-2xl text-on-surface font-bold">The Daily Setup</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                A quiet sanctuary optimized for focus. Everything is stripped of excessive RGB
                lights or cluttered distractions:
              </p>
              <div className="space-y-2 pt-2">
                {[
                  ['Mechanical Keyboard', 'Keychron V1 · Gateron Yellow'],
                  ['Editor Typography', 'JetBrains Mono 11pt'],
                  ['Workstation OS', 'Arch Linux / Ubuntu WSL2'],
                  ['Daily Brew', 'Ethiopian Light Roast (Hario V60)'],
                ].map(([label, spec]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 py-2 px-3 bg-surface-container-low border border-outline-variant rounded"
                  >
                    <span className="text-sm text-on-surface font-medium">{label}</span>
                    <span className="font-mono text-xs text-secondary text-right">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-lg overflow-hidden h-44 bg-surface-container border border-outline-variant">
              <ResilientImage
                src={IMAGES.deskWorkspace}
                alt="Close-up photograph of a minimalist wooden workspace with mechanical keyboard and pour-over coffee"
                fallbackLabel="Minimalist Birch Desk · Yogyakarta"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Contact & Collaboration Callout */}
          <div className="lg:col-span-6 bg-[#4b352a] text-[#fcfae7] p-8 md:p-10 rounded-xl shadow-md flex flex-col justify-between">
            <div className="space-y-6">
              <span className="inline-block font-mono text-xs uppercase tracking-wide text-[#8df3f5]">
                Inquiries &amp; Synergies
              </span>
              <h3 className="font-display text-3xl text-[#fcfae7] font-bold tracking-tight">
                Let&apos;s build reliable software together.
              </h3>
              <p className="text-base text-[#e5e3d1] leading-relaxed">
                Open for backend engineering internships, cloud architecture dialogues,
                collaborative open-source builds, or friendly discussions about distributed systems
                and game mechanics.
              </p>
              <div className="p-4 bg-[#3b271d] border border-[#72594c] rounded-lg space-y-1.5">
                <div className="font-mono text-[11px] text-[#c7c5d0] uppercase">
                  Direct Dispatch
                </div>
                <div className="font-mono text-sm text-[#fcfae7] font-semibold tracking-wide">
                  irvancahya.dev@gmail.com
                </div>
              </div>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-3">
              <a
                href="mailto:irvancahya.dev@gmail.com"
                className="px-5 py-2.5 bg-primary text-on-primary rounded font-mono text-xs font-medium hover:bg-primary-container transition-colors inline-flex items-center gap-2 shadow-sm whitespace-nowrap"
              >
                <span>Get in Touch (Email)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="px-4 py-2.5 bg-[#594236] text-[#fcfae7] rounded font-mono text-xs font-medium hover:bg-[#72594c] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                <span>Download CV / Resume</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('guest-book')}
                className="px-3 py-2.5 text-[#e5e3d1] hover:text-[#fcfae7] underline underline-offset-4 font-mono text-xs font-medium transition-colors inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>View Guest Book</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
