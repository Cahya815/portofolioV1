import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, PenLine, Shield, Terminal } from 'lucide-react';
import { HeroParticles } from '../components/HeroParticles';
import { ARTICLES, MARQUEE_SKILLS, PROJECTS, SNIPPETS } from '../data/portfolioData';
import type { ArticleItem, GuestBookEntry, ProjectItem, RouteId } from '../types';

interface HomePageProps {
  onNavigate: (route: RouteId) => void;
  onOpenProject: (project: ProjectItem) => void;
  onOpenArticle: (article: ArticleItem) => void;
  guestBookEntries: GuestBookEntry[];
  guestBookTotalCount: number;
}

const TYPEWRITER_WORDS = [
  'CS Student & Builder',
  'Cloud & Backend Tinkerer',
  'Next.js & Azure Explorer',
  'Unity 2D Indie Enthusiast',
];

export function HomePage({
  onNavigate,
  onOpenProject,
  onOpenArticle,
  guestBookEntries,
  guestBookTotalCount,
}: HomePageProps) {
  const [typedText, setTypedText] = useState(TYPEWRITER_WORDS[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedText(TYPEWRITER_WORDS[0]);
      return;
    }

    let wordIndex = 0;
    let charIndex = TYPEWRITER_WORDS[0].length;
    let isDeleting = true;
    let timerId = 0;

    const cycle = () => {
      const current = TYPEWRITER_WORDS[wordIndex];
      if (isDeleting) {
        charIndex--;
      } else {
        charIndex++;
      }
      setTypedText(current.substring(0, Math.max(0, charIndex)));

      let delay = isDeleting ? 35 : 65;
      if (!isDeleting && charIndex >= current.length) {
        delay = 2200;
        isDeleting = true;
      } else if (isDeleting && charIndex <= 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % TYPEWRITER_WORDS.length;
        delay = 400;
      }

      timerId = window.setTimeout(cycle, delay);
    };

    timerId = window.setTimeout(cycle, 1800);
    return () => window.clearTimeout(timerId);
  }, []);

  const handleCopySnippet = (id: string, code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
  };

  const featuredProjects = PROJECTS.slice(0, 3);
  const recentArticles = ARTICLES.slice(0, 3);
  const featuredSnippets = SNIPPETS.slice(0, 2);
  const previewGuestNotes = guestBookEntries.slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      {/* SECTION 00: HERO BANNER */}
      <section className="relative w-full border-b border-outline-variant px-6 sm:px-12 md:px-16 py-20 sm:py-24 md:py-28 bg-surface overflow-hidden">
        <HeroParticles />
        <div className="relative z-10 max-w-3xl flex flex-col items-start">
          <div className="inline-flex flex-wrap items-center gap-3 mb-6">
            <span className="font-display text-lg italic text-primary font-normal tracking-wide">
              Hello, you found me! ✦
            </span>
            <span className="font-mono text-[11px] text-secondary uppercase tracking-wider">
              · Klaten, Jawa Tengah
            </span>
          </div>

          <h1
            className="font-display text-4xl sm:text-5xl md:text-[3.5rem] text-on-surface font-extrabold tracking-tight mb-6 leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            I&apos;m Irvan. Welcome to my digital home.
          </h1>

          <div className="min-h-[2.5rem] flex flex-wrap items-center gap-2 mb-8">
            <span className="font-mono text-[13px] text-secondary tracking-wide uppercase font-semibold mr-1">
              Current Focus:
            </span>
            <span className="font-mono text-[13px] text-primary font-bold tracking-normal bg-surface-container px-3 py-1 border border-outline-variant rounded">
              {typedText}
              <span className="typewriter-cursor font-mono text-primary font-bold">|</span>
            </span>
          </div>

          <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed mb-10">
            CS Student (Sem 5 at Universitas Teknologi Digital Indonesia, based in Klaten, Jawa
            Tengah), builder of web apps and backend APIs, tinkerer with Unity, and cloud
            explorer. This is where I share what I&apos;m writing, what I&apos;ve built, and a
            cozy Guest Book for visitors.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center justify-center px-6 py-3 bg-secondary text-on-secondary font-mono text-[13px] uppercase tracking-wider rounded transition-colors duration-200 hover:bg-primary shadow-sm cursor-pointer whitespace-nowrap"
            >
              Browse Projects
            </button>
            <button
              type="button"
              onClick={() => onNavigate('guest-book')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-surface-container-lowest text-secondary border border-outline-variant font-mono text-[13px] uppercase tracking-wider rounded transition-all duration-200 hover:border-secondary hover:text-on-surface shadow-sm cursor-pointer whitespace-nowrap"
            >
              <PenLine className="w-4 h-4 text-primary" />
              <span>Sign Guest Book</span>
            </button>
            <span className="hidden sm:inline-block ml-2 text-secondary font-mono text-xs">
              Open for collaborative builds
            </span>
          </div>
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <div
        aria-label="Core Technologies and Tooling"
        className="w-full border-b border-outline-variant bg-surface-container-low overflow-hidden py-3.5 relative select-none"
      >
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8 font-mono text-[11px] uppercase tracking-wider text-secondary">
          {[0, 1].map((loop) => (
            <div key={loop} aria-hidden={loop === 1} className="flex items-center gap-8">
              {MARQUEE_SKILLS.map((skill) => (
                <span key={`${loop}-${skill}`} className="flex items-center gap-2.5">
                  <span className="text-primary font-bold">✦</span>
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 01: FEATURED PROJECTS */}
      <section className="w-full border-b border-outline-variant bg-surface py-16 sm:py-20 md:py-24">
        <div className="w-full px-6 sm:px-10 md:px-12 py-5 border-y border-outline-variant bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-10 md:mb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-primary">01.</span>
            <h2 className="font-display text-xl font-bold text-on-surface uppercase tracking-tight">
              Selected Projects
            </h2>
          </div>
          <span className="font-mono text-xs text-on-surface-variant">
            Things built with intention, TypeScript, &amp; curiosity
          </span>
        </div>

        <div className="px-6 sm:px-10 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="p-8 bg-surface-container-lowest border border-outline-variant rounded flex flex-col justify-between group transition-all duration-200 hover:bg-surface-container-low hover:border-secondary"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5 font-mono text-xs">
                    <span className="text-secondary uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="text-primary font-bold tabular-nums">{project.timeframe.split(' ')[0]}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 mb-8 font-mono text-[11px] text-tertiary">
                    {project.techStack.slice(0, 3).map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-1.5">
                        <span>{tech}</span>
                        {idx < 2 && <span aria-hidden="true">·</span>}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className="inline-flex items-center gap-1.5 font-mono text-[13px] text-primary font-bold hover:underline pt-2 cursor-pointer text-left"
                >
                  <span>{project.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </article>
            ))}
          </div>
        </div>

        <div className="px-6 sm:px-10 md:px-12 mt-10 md:mt-12">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="w-full px-6 py-4 text-center sm:text-right font-mono text-xs uppercase tracking-wider text-secondary bg-surface-container border border-outline-variant rounded hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
          >
            View all {PROJECTS.length} repositories in the curated index →
          </button>
        </div>
      </section>

      {/* SECTION 02: RECENT NOTEBOOK & ARTICLES */}
      <section className="w-full border-b border-outline-variant bg-surface py-16 sm:py-20 md:py-24">
        <div className="w-full px-6 sm:px-10 md:px-12 py-5 border-y border-outline-variant bg-surface-container-low flex items-center justify-between mb-8 sm:mb-10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-primary">02.</span>
            <h2 className="font-display text-xl font-bold text-on-surface uppercase tracking-tight">
              Writings &amp; Notes
            </h2>
          </div>
          <span className="font-mono text-xs text-secondary uppercase">Bilingual (EN / ID)</span>
        </div>

        <div className="px-6 sm:px-10 md:px-12">
          <div className="divide-y divide-outline-variant border-y border-outline-variant">
            {recentArticles.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => onOpenArticle(article)}
                className="w-full text-left block py-6 sm:py-7 px-4 sm:px-6 bg-surface hover:bg-surface-container-lowest transition-colors group cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                    <span className="font-mono text-xs text-secondary shrink-0 tabular-nums">
                      {article.date}
                    </span>
                    <span className="font-mono text-xs text-primary font-bold shrink-0">
                      {article.lang}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-on-surface group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-4 text-secondary font-mono text-xs shrink-0">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('notebook')}
              className="font-mono text-xs text-primary font-bold hover:underline cursor-pointer"
            >
              Open full Notebook &amp; Snippets archive →
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 03: CODE SNIPPETS & MICRO-LABS */}
      <section className="w-full border-b border-outline-variant bg-surface py-16 sm:py-20 md:py-24">
        <div className="w-full px-6 sm:px-10 md:px-12 py-5 border-y border-outline-variant bg-surface-container-low flex items-center justify-between mb-10 md:mb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-primary">03.</span>
            <h2 className="font-display text-xl font-bold text-on-surface uppercase tracking-tight">
              Handy Snippets
            </h2>
          </div>
          <span className="font-mono text-xs text-on-surface-variant">
            Re-usable modules from daily craft
          </span>
        </div>

        <div className="px-6 sm:px-10 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
            {featuredSnippets.map((snippet) => {
              const isCopied = copiedId === snippet.id;
              return (
                <div
                  key={snippet.id}
                  className="p-8 bg-surface-container-lowest border border-outline-variant rounded flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5 pb-3 border-b border-outline-variant">
                      <span className="font-mono text-xs font-bold text-on-surface flex items-center gap-2 truncate">
                        {snippet.icon === 'shield' ? (
                          <Shield className="w-4 h-4 text-primary shrink-0" />
                        ) : (
                          <Terminal className="w-4 h-4 text-primary shrink-0" />
                        )}
                        <span className="truncate">{snippet.filename}</span>
                      </span>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono text-[11px] text-secondary hidden sm:inline">
                          {snippet.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopySnippet(snippet.id, snippet.code)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container border border-outline-variant rounded font-mono text-[11px] text-on-surface hover:border-primary cursor-pointer"
                        >
                          {isCopied ? (
                            <Check className="w-3 h-3 text-primary" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{isCopied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>

                    <pre
                      className="p-5 rounded font-mono text-xs leading-relaxed overflow-x-auto border border-outline-variant"
                      style={{
                        backgroundColor: 'var(--color-code-bg)',
                        color: 'var(--color-code-text)',
                      }}
                    >
                      <code>{snippet.code}</code>
                    </pre>
                  </div>

                  <p className="text-sm text-on-surface-variant mt-5 leading-relaxed">
                    {snippet.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04: GUEST BOOK PLAYGROUND PREVIEW */}
      <section className="w-full bg-surface py-16 sm:py-20 md:py-24">
        <div className="w-full px-6 sm:px-10 md:px-12 py-5 border-y border-outline-variant bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-10 md:mb-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-primary">04.</span>
            <h2 className="font-display text-xl font-bold text-on-surface uppercase tracking-tight">
              Guest Book Playground
            </h2>
          </div>
          <span className="font-mono text-xs text-on-surface-variant">
            A public registry of kind wanderers
          </span>
        </div>

        <div className="px-6 sm:px-10 md:px-12">
          <div className="max-w-4xl mx-auto bg-surface-container-lowest border border-outline-variant p-8 sm:p-10 md:p-12 rounded mb-10 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-outline-variant mb-8">
              <div>
                <h3 className="font-display text-xl font-bold text-on-surface mb-2">
                  Leave a warm note or test out the signature wall.
                </h3>
                <p className="text-sm text-on-surface-variant max-w-lg leading-relaxed">
                  Every message is validated with Zod and rendered in clean editorial typography.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('guest-book')}
                className="inline-flex items-center justify-center gap-2 shrink-0 px-6 py-3 bg-primary text-on-primary font-mono text-[13px] uppercase tracking-wider rounded transition-colors hover:bg-secondary shadow-sm cursor-pointer whitespace-nowrap"
              >
                <PenLine className="w-4 h-4" />
                <span>Write on Wall</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {previewGuestNotes.map((entry) => (
                <div
                  key={entry.id}
                  className="p-6 bg-surface-container-low border border-outline-variant rounded flex flex-col justify-between"
                >
                  <p className="text-sm text-on-surface italic mb-6 leading-relaxed">
                    &ldquo;{entry.message}&rdquo;
                  </p>
                  <div className="pt-3 border-t border-outline-variant flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-primary">{entry.name}</span>
                    <span className="text-secondary">{entry.handle}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-on-surface-variant font-mono text-xs px-2">
            <span className="tabular-nums">
              {guestBookTotalCount} {guestBookTotalCount === 1 ? 'entry' : 'entries'} recorded in
              current epoch
            </span>
            <button
              type="button"
              onClick={() => onNavigate('guest-book')}
              className="text-primary hover:underline font-bold cursor-pointer"
            >
              Explore complete guestbook entries →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
