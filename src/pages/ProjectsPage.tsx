import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Code2,
  Folder,
  Mail,
  PlayCircle,
  Search,
  Star,
  Terminal,
} from 'lucide-react';
import { OPEN_SOURCE_REPOS, PROJECTS } from '../data/portfolioData';
import type { ProjectItem, RouteId } from '../types';

interface ProjectsPageProps {
  onNavigate: (route: RouteId) => void;
  onOpenProject: (project: ProjectItem) => void;
  onOpenSandbox: () => void;
}

type FilterKey = 'all' | 'cloud' | 'backend' | 'fullstack' | 'games';

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'All (12)' },
  { key: 'cloud', label: 'Cloud & DevOps (4)' },
  { key: 'backend', label: 'Backend APIs (5)' },
  { key: 'fullstack', label: 'Full-Stack (3)' },
  { key: 'games', label: 'Game & Tinkering (2)' },
];

export function ProjectsPage({
  onNavigate,
  onOpenProject,
  onOpenSandbox,
}: ProjectsPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesTag = activeFilter === 'all' || project.tags.includes(activeFilter);
      const matchesQuery =
        q === '' ||
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q)) ||
        project.category.toLowerCase().includes(q);
      return matchesTag && matchesQuery;
    });
  }, [activeFilter, query]);

  const flagship = filteredProjects.find((p) => p.isFlagship);
  const secondaryCards = filteredProjects.filter((p) => !p.isFlagship);

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return OPEN_SOURCE_REPOS;
    return OPEN_SOURCE_REPOS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.language.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 md:px-8">
      {/* Top Header */}
      <div className="py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <div className="font-mono text-xs text-secondary uppercase tracking-widest">
              01. Archive &amp; Proofs of Work
            </div>
            <h1
              className="font-display text-4xl sm:text-5xl md:text-[3.5rem] text-on-surface tracking-tight leading-[1.1] font-extrabold"
              style={{ textWrap: 'balance' }}
            >
              Selected Projects &amp;{' '}
              <span className="text-primary italic font-semibold">Case Studies.</span>
            </h1>
            <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              A curated index of backend microservices, full-stack applications, cloud
              infrastructure blueprints, and creative engineering experiments crafted by Irvan Cahya
              Nugraha.
            </p>
          </div>

          <div className="flex items-center gap-6 p-4 bg-surface-container rounded-lg border border-outline-variant shrink-0">
            <div className="space-y-1">
              <div className="font-mono text-[11px] text-on-surface-variant uppercase">
                Index Nodes
              </div>
              <div className="font-display text-lg font-bold text-on-surface tabular-nums">
                12 Artifacts
              </div>
            </div>
            <div className="w-px h-8 bg-outline-variant" />
            <div className="space-y-1">
              <div className="font-mono text-[11px] text-on-surface-variant uppercase">
                Affiliation
              </div>
              <div className="font-display text-lg font-bold text-secondary">UTDI Yogya</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-surface-container-lowest p-5 sm:p-6 rounded-xl border border-outline-variant shadow-sm mb-8">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Project categories">
            {FILTERS.map((f) => {
              const active = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(f.key)}
                  className={`px-4 py-2 rounded-lg font-mono text-xs transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-secondary text-on-secondary shadow-sm font-semibold'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="relative min-w-[260px] md:min-w-[330px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by stack: Next.js, Go, Docker, Azure..."
              aria-label="Filter projects by technology or keyword"
              className="w-full pl-10 pr-14 py-2 bg-surface-container-low border border-outline-variant text-on-surface font-mono text-xs rounded-lg outline-none focus:border-primary transition-colors placeholder:text-on-surface-variant/60"
            />
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 font-mono text-[11px] text-on-surface-variant px-1.5 py-0.5 bg-surface-container rounded border border-outline-variant">
              ⌘K
            </span>
          </div>
        </div>
      </div>

      {/* Case Studies */}
      {filteredProjects.length === 0 ? (
        <div className="py-16 px-6 text-center bg-surface-container-lowest border border-outline-variant rounded-xl space-y-4 mb-10">
          <p className="font-display text-xl font-bold text-on-surface">
            No matching case studies found
          </p>
          <p className="text-sm text-on-surface-variant">
            Try clearing your search query or switching to another engineering category.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter('all');
              setQuery('');
            }}
            className="px-5 py-2.5 bg-primary text-on-primary font-mono text-xs uppercase tracking-wider rounded-lg cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="py-4 space-y-10">
          {/* Flagship Heroic Card */}
          {flagship && (
            <article className="rounded-xl bg-surface-container-lowest border border-outline-variant shadow-sm overflow-hidden transition-all duration-200 hover:border-secondary">
              <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-bold text-primary uppercase">{flagship.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-on-surface-variant">{flagship.nodeId}</span>
                </div>
                <div className="flex items-center gap-2 text-secondary">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="tabular-nums">{flagship.timeframe}</span>
                </div>
              </div>

              <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-3">
                    <div className="font-mono text-xs text-primary font-medium tracking-wide">
                      {flagship.caseNumber}
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-on-surface tracking-tight leading-snug">
                      {flagship.title}
                    </h2>
                    <p className="text-base text-on-surface-variant leading-relaxed">
                      {flagship.summary}
                    </p>
                  </div>

                  {flagship.highlights && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {flagship.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="p-4 bg-surface-container border border-outline-variant rounded-lg space-y-1"
                        >
                          <div className="font-mono text-[11px] text-secondary font-semibold uppercase">
                            {item.label}
                          </div>
                          <div className="font-display text-lg text-on-surface font-bold tabular-nums">
                            {item.value}
                          </div>
                          <p className="text-xs text-on-surface-variant leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-on-surface-variant pt-1">
                    {flagship.techStack.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <span>{tech}</span>
                        {idx < flagship.techStack.length - 1 && <span aria-hidden="true">·</span>}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenProject(flagship)}
                      className="px-5 py-2.5 bg-secondary text-on-secondary rounded-lg font-mono text-xs font-medium hover:bg-primary transition-colors inline-flex items-center gap-2 group shadow-sm cursor-pointer"
                    >
                      <span>Read Architecture Case Note</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <a
                      href={flagship.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 bg-surface-container border border-outline-variant text-on-surface rounded-lg font-mono text-xs font-medium hover:bg-surface-variant transition-colors inline-flex items-center gap-2"
                    >
                      <Code2 className="w-4 h-4" />
                      <span>View GitHub Repo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Right Blueprint Code Console */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <div
                    className="p-5 rounded-xl border border-outline-variant shadow-md font-mono text-xs space-y-4"
                    style={{
                      backgroundColor: 'var(--color-code-bg)',
                      color: 'var(--color-code-text)',
                    }}
                  >
                    <div className="flex items-center justify-between border-b border-white/15 pb-3">
                      <span className="opacity-85">azure-swa.workflow.yml</span>
                      <span className="text-[10px] uppercase tracking-wider opacity-75">
                        GitHub Actions
                      </span>
                    </div>
                    <pre className="overflow-x-auto leading-relaxed text-[11.5px]">
                      <code>{`jobs:
  build_and_deploy_job:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build SWA Client & API
        uses: Azure/static-web-apps-deploy@v1
        with:
          app_location: "/"
          api_location: "api"
          output_location: ".next"
        env:
          DATABASE_URL: \${{ secrets.NEON_DATABASE_URL }}`}</code>
                    </pre>
                    <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[11px] opacity-80">
                      <span>SWA Edge Route Active</span>
                      <span className="tabular-nums">Neon Pool: 4/10 OK</span>
                    </div>
                  </div>

                  <div className="bg-surface-container border border-outline-variant p-4 rounded-xl space-y-2">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-semibold text-secondary uppercase">
                        Zod Request Guard
                      </span>
                      <span className="text-primary font-semibold">Schema Validated</span>
                    </div>
                    <div className="p-3 bg-surface-container-lowest border border-outline-variant rounded font-mono text-[11px] text-on-surface space-y-1">
                      <div className="text-primary">GuestbookEntrySchema.parse(payload);</div>
                      <div className="text-on-surface-variant">
                        Sanitized string length: [2, 280]
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Cards Grid */}
          {secondaryCards.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {secondaryCards.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-xl bg-surface-container-lowest border border-outline-variant shadow-sm p-6 md:p-8 transition-all duration-200 hover:border-secondary"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-secondary uppercase font-semibold">
                        {project.category}
                      </span>
                      <span className="text-on-surface-variant tabular-nums">
                        {project.timeframe}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-on-surface hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    {/* Specific Architectural Visuals matching the Stitch design */}
                    {project.id === 'go-nodejs-microservices' && (
                      <div className="p-4 bg-surface-container border border-outline-variant rounded-lg">
                        <div className="flex items-center justify-between text-on-surface-variant font-mono text-[11px] mb-3">
                          <span>PIPELINE ARCHITECTURE</span>
                          <span className="text-primary font-semibold tabular-nums">
                            1,850 req/sec
                          </span>
                        </div>
                        <svg
                          className="w-full h-16 text-primary"
                          fill="none"
                          viewBox="0 0 340 60"
                          aria-label="Gateway to Gin Core to Redis to Postgres pipeline diagram"
                        >
                          <rect
                            className="fill-surface-container-lowest stroke-current"
                            height="30"
                            rx="4"
                            strokeWidth="1.5"
                            width="60"
                            x="2"
                            y="15"
                          />
                          <text
                            className="fill-current font-mono"
                            fontSize="9"
                            textAnchor="middle"
                            x="32"
                            y="34"
                          >
                            Gateway
                          </text>
                          <path d="M64 30H100" stroke="currentColor" strokeDasharray="3 3" />
                          <rect
                            className="fill-surface-container-lowest stroke-current"
                            height="30"
                            rx="4"
                            strokeWidth="1.5"
                            width="64"
                            x="102"
                            y="15"
                          />
                          <text
                            className="fill-current font-mono"
                            fontSize="9"
                            textAnchor="middle"
                            x="134"
                            y="34"
                          >
                            Gin Core
                          </text>
                          <path d="M168 30H204" stroke="currentColor" strokeWidth="1.5" />
                          <rect
                            className="fill-surface-container-lowest stroke-current"
                            height="30"
                            rx="4"
                            strokeWidth="1.5"
                            width="56"
                            x="206"
                            y="15"
                          />
                          <text
                            className="fill-current font-mono"
                            fontSize="9"
                            textAnchor="middle"
                            x="234"
                            y="34"
                          >
                            Redis
                          </text>
                          <path d="M264 30H300" stroke="currentColor" strokeWidth="1.5" />
                          <circle
                            className="fill-surface-container-lowest stroke-current"
                            cx="316"
                            cy="30"
                            r="16"
                            strokeWidth="1.5"
                          />
                          <text
                            className="fill-current font-mono"
                            fontSize="8"
                            textAnchor="middle"
                            x="316"
                            y="33"
                          >
                            PG
                          </text>
                        </svg>
                      </div>
                    )}

                    {project.id === 'unity-2d-indie-sandbox' && (
                      <div className="h-28 rounded-lg overflow-hidden relative bg-gradient-to-r from-[#4b352a] to-[#006768] flex items-center justify-center p-4">
                        <div className="relative text-center text-[#fcfae7] space-y-1">
                          <span className="font-mono text-[10px] uppercase tracking-widest opacity-85 block">
                            HLSL Lighting Shader
                          </span>
                          <div className="font-display text-lg font-bold">
                            Dynamic 2D Normal Map Pass
                          </div>
                        </div>
                      </div>
                    )}

                    {project.id === 'azure-bicep-iac-blueprint' && (
                      <div className="bg-surface-container border border-outline-variant p-4 rounded-lg font-mono text-xs text-on-surface space-y-1 overflow-x-auto">
                        <div className="text-secondary font-semibold">
                          resource swa &apos;Microsoft.Web/staticSites@2022-09-01&apos; = &#123;
                        </div>
                        <div className="pl-4 text-on-surface-variant">
                          name: &apos;stapp-$&#123;environmentName&#125;-001&apos;
                        </div>
                        <div className="pl-4 text-on-surface-variant">location: location</div>
                        <div className="pl-4 text-primary">
                          sku: &#123; name: &apos;Free&apos;, tier: &apos;Free&apos; &#125;
                        </div>
                        <div className="text-secondary">&#125;</div>
                      </div>
                    )}

                    {project.id === 'event-driven-webhook-gateway' && (
                      <div className="p-4 bg-surface-container border border-outline-variant rounded-lg space-y-2">
                        <div className="flex items-center justify-between font-mono text-xs">
                          <span className="text-secondary uppercase font-semibold">
                            Delivery Reliability
                          </span>
                          <span className="text-primary font-bold tabular-nums">99.98%</span>
                        </div>
                        <div className="w-full bg-surface-dim h-1.5 rounded-full overflow-hidden">
                          <div className="bg-primary h-full w-[99.98%]" />
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-on-surface-variant">
                      {project.techStack.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-1.5">
                          <span>{tech}</span>
                          {idx < project.techStack.length - 1 && <span aria-hidden="true">·</span>}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-6 border-t border-outline-variant">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="font-mono text-xs text-primary font-semibold hover:underline underline-offset-4 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{project.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {project.isPlayableDemo ? (
                      <button
                        type="button"
                        onClick={onOpenSandbox}
                        className="font-mono text-xs text-secondary hover:text-primary inline-flex items-center gap-1.5 font-semibold cursor-pointer"
                      >
                        <span>Play in Browser</span>
                        <PlayCircle className="w-4 h-4" />
                      </button>
                    ) : (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-xs text-secondary hover:text-on-surface inline-flex items-center gap-1"
                      >
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Open Source & Research Repositories Table */}
      <section className="py-12 md:py-16">
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs text-secondary uppercase tracking-widest mb-1">
                Sub-System Registry
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
                Open Source &amp; Research Repositories
              </h2>
            </div>
            <p className="text-sm text-on-surface-variant max-w-md">
              Granular tooling, micro-libraries, CLI helpers, and university coursework projects
              hosted publicly on GitHub.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant font-mono text-[11px] text-on-surface-variant uppercase tracking-wider">
                    <th className="py-3.5 px-6">Repository</th>
                    <th className="py-3.5 px-4">Language</th>
                    <th className="py-3.5 px-4">Stars</th>
                    <th className="py-3.5 px-6">Description</th>
                    <th className="py-3.5 px-6 text-right">Access</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant text-sm">
                  {filteredRepos.map((repo) => (
                    <tr
                      key={repo.name}
                      className="hover:bg-surface-container-low transition-colors group"
                    >
                      <td className="py-4 px-6 font-mono text-xs font-medium text-on-surface group-hover:text-primary">
                        <div className="flex items-center gap-2 whitespace-nowrap">
                          <Folder className="w-4 h-4 text-secondary shrink-0" />
                          <span>{repo.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-on-surface-variant whitespace-nowrap">
                        {repo.language}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-on-surface-variant tabular-nums whitespace-nowrap">
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-secondary" />
                          <span>{repo.stars}</span>
                        </span>
                      </td>
                      <td className="py-4 px-6 text-on-surface-variant">{repo.description}</td>
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-xs text-primary hover:underline underline-offset-4 inline-flex items-center gap-1"
                        >
                          <span>Code</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Collaboration Callout */}
      <section className="mb-12 p-8 md:p-12 rounded-2xl bg-surface-container-high border border-outline-variant shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-secondary uppercase font-semibold">
              <Terminal className="w-4 h-4 text-primary" />
              <span>System Dialogue · UTDI Sem 5</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
              Have an architectural question or want to build a backend project together?
            </h3>
            <p className="text-base text-on-surface-variant leading-relaxed">
              I am actively collaborating on distributed backend services, cloud migration
              prototypes, and playful interactive applications.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href="mailto:irvancahyanugraha@gmail.com"
              className="px-6 py-3 bg-secondary text-on-secondary rounded-lg font-mono text-xs font-medium hover:bg-primary transition-all shadow-sm flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Mail className="w-4 h-4" />
              <span>Email Irvan</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('notebook')}
              className="px-6 py-3 bg-surface-container-lowest border border-outline-variant text-on-surface rounded-lg font-mono text-xs font-medium hover:bg-surface-variant transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Explore Notebook</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
