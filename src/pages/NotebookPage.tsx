import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Cloud,
  Code,
  Copy,
  Database,
  Gauge,
  Languages,
  Library,
  Shield,
  Terminal,
  X,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { ARTICLES, BOOKSHELF, IMAGES, INDEXED_TAGS, SNIPPETS } from '../data/portfolioData';
import type { ArticleItem, SnippetItem } from '../types';

interface NotebookPageProps {
  onOpenArticle: (article: ArticleItem) => void;
}

type NotebookTab = 'all' | 'articles' | 'snippets';
type LangFilter = 'ALL' | 'EN' | 'ID';

function SnippetIcon({ icon }: { icon: SnippetItem['icon'] }) {
  switch (icon) {
    case 'shield':
      return <Shield className="w-4 h-4 text-primary shrink-0" />;
    case 'speed':
      return <Gauge className="w-4 h-4 text-primary shrink-0" />;
    case 'cloud':
      return <Cloud className="w-4 h-4 text-primary shrink-0" />;
    case 'database':
      return <Database className="w-4 h-4 text-primary shrink-0" />;
    case 'code':
      return <Code className="w-4 h-4 text-primary shrink-0" />;
    default:
      return <Terminal className="w-4 h-4 text-primary shrink-0" />;
  }
}

export function NotebookPage({ onOpenArticle }: NotebookPageProps) {
  const [activeTab, setActiveTab] = useState<NotebookTab>('all');
  const [langFilter, setLangFilter] = useState<LangFilter>('ALL');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleArticles = useMemo(() => {
    if (activeTab === 'snippets') return [];
    return ARTICLES.filter((a) => {
      const matchesLang = langFilter === 'ALL' || a.lang === langFilter;
      const matchesTag = !selectedTag || a.tags.includes(selectedTag);
      return matchesLang && matchesTag;
    });
  }, [activeTab, langFilter, selectedTag]);

  const visibleSnippets = useMemo(() => {
    if (activeTab === 'articles') return [];
    return SNIPPETS.filter((s) => !selectedTag || s.tags.includes(selectedTag));
  }, [activeTab, selectedTag]);

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
  };

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 md:px-8">
      {/* Top Editorial Header */}
      <section className="w-full pt-10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-wider text-secondary">
            02. Writings &amp; Code Notebook
          </div>
          <h1
            className="font-display text-4xl sm:text-5xl md:text-[3.5rem] text-on-surface tracking-tight leading-[1.05] font-extrabold"
            style={{ textWrap: 'balance' }}
          >
            Essays, Engineering Notes &amp; Handy Snippets.
          </h1>
          <p className="text-lg text-on-surface-variant pt-2 max-w-xl leading-relaxed">
            Reflections on cloud engineering, software craftsmanship, minimalist design systems, and
            modular backend code. Written between Klaten, Jawa Tengah and cloud consoles.
          </p>
        </div>

        <div className="flex flex-row md:flex-col items-start md:items-end gap-3 shrink-0">
          <div className="p-3.5 bg-surface-container-lowest border border-outline-variant rounded shadow-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-primary/10 flex items-center justify-center text-primary">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="font-mono text-[11px] text-on-surface-variant uppercase">
                Index Health
              </div>
              <div className="font-mono text-xs text-on-surface font-semibold tabular-nums">
                14 Archival Logs · 2 Languages
              </div>
            </div>
          </div>
          <div className="font-mono text-xs text-on-surface-variant hidden sm:block">
            Format: Markdown · Spec 2.4 · UTC+7
          </div>
        </div>
      </section>

      {/* Sticky Interactive Filter Bar */}
      <section className="w-full py-4 my-2 sticky top-16 z-30 bg-surface/95 backdrop-blur-sm border-y border-outline-variant">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex flex-wrap p-1 bg-surface-container border border-outline-variant rounded gap-1"
            role="tablist"
            aria-label="Notebook content filter"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded font-mono text-xs transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'all'
                  ? 'bg-secondary text-on-secondary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              All Notes ({ARTICLES.length + SNIPPETS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'articles'}
              onClick={() => setActiveTab('articles')}
              className={`px-3.5 py-1.5 rounded font-mono text-xs transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'articles'
                  ? 'bg-secondary text-on-secondary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Articles &amp; Essays ({ARTICLES.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'snippets'}
              onClick={() => setActiveTab('snippets')}
              className={`px-3.5 py-1.5 rounded font-mono text-xs transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'snippets'
                  ? 'bg-secondary text-on-secondary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Handy Snippets ({SNIPPETS.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {selectedTag && (
              <button
                type="button"
                onClick={() => setSelectedTag(null)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-primary text-on-primary rounded font-mono text-xs cursor-pointer"
              >
                <span>{selectedTag}</span>
                <X className="w-3 h-3" />
              </button>
            )}

            <div className="inline-flex items-center gap-1 p-1 bg-surface-container-lowest border border-outline-variant rounded font-mono text-xs">
              <Languages className="w-3.5 h-3.5 text-primary mx-1.5" />
              {(['ALL', 'EN', 'ID'] as LangFilter[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLangFilter(lang)}
                  className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                    langFilter === lang
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Editorial Grid */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 pb-16">
        {/* Left 8 Columns: Articles & Snippets */}
        <div className="lg:col-span-8 space-y-12">
          {visibleArticles.length === 0 && visibleSnippets.length === 0 && (
            <div className="p-10 text-center bg-surface-container-lowest border border-outline-variant rounded space-y-3">
              <p className="font-display text-lg font-bold text-on-surface">
                No entries match this tag and language combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('all');
                  setLangFilter('ALL');
                  setSelectedTag(null);
                }}
                className="px-4 py-2 bg-primary text-on-primary font-mono text-xs uppercase rounded cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Section A: Bilingual Articles */}
          {visibleArticles.length > 0 && (
            <section className="space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-outline-variant">
                <span className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold">
                  Section A · Dispatches &amp; Retrospectives
                </span>
                <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                  {visibleArticles.length} essays
                </span>
              </div>

              <div className="space-y-5">
                {visibleArticles.map((article) => (
                  <article
                    key={article.id}
                    className="group bg-surface-container-lowest border border-outline-variant p-6 md:p-8 rounded shadow-sm hover:border-primary transition-all space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <div className="flex items-center gap-2 text-secondary">
                        <span className="font-bold text-primary">{article.lang}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.category}</span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface-variant tabular-nums">
                        <span>{article.readTime}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={article.isoDate}>{article.date}</time>
                      </div>
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article)}
                        className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                      >
                        {article.title}
                      </button>
                    </h2>

                    <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="pt-2 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article)}
                        className="inline-flex items-center gap-1.5 text-primary font-mono text-xs font-semibold hover:underline cursor-pointer"
                      >
                        <span>{article.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <span className="font-mono text-xs text-on-surface-variant">
                        ref: {article.refId}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Section B: Handy Snippets */}
          {visibleSnippets.length > 0 && (
            <section className="space-y-6 pt-2">
              <div className="flex items-center justify-between pb-2 border-b border-outline-variant">
                <span className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold">
                  Section B · Re-usable Snippets from Daily Craft
                </span>
                <span className="font-mono text-xs text-on-surface-variant">
                  Copy-paste ready modules
                </span>
              </div>

              <div className="space-y-6">
                {visibleSnippets.map((snippet) => {
                  const isCopied = copiedId === snippet.id;
                  return (
                    <div
                      key={snippet.id}
                      className="bg-surface-container-lowest border border-outline-variant rounded shadow-sm overflow-hidden"
                    >
                      <div className="px-5 py-3 bg-surface-container border-b border-outline-variant flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 truncate">
                          <SnippetIcon icon={snippet.icon} />
                          <span className="font-mono text-xs font-semibold text-on-surface truncate">
                            {snippet.filename}
                          </span>
                          <span className="hidden sm:inline font-mono text-[11px] text-on-surface-variant">
                            · {snippet.category}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(snippet.id, snippet.code)}
                          className="shrink-0 px-2.5 py-1 bg-surface-container-lowest hover:bg-surface-dim border border-outline-variant text-on-surface font-mono text-[11px] rounded flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-primary" />
                              <span className="text-primary font-semibold">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Snippet</span>
                            </>
                          )}
                        </button>
                      </div>

                      <pre
                        className="p-5 overflow-x-auto text-[13px] leading-relaxed font-mono"
                        style={{
                          backgroundColor: 'var(--color-code-bg)',
                          color: 'var(--color-code-text)',
                        }}
                      >
                        <code>{snippet.code}</code>
                      </pre>

                      <div className="px-5 py-3 bg-surface-container-low border-t border-outline-variant flex items-center justify-between text-on-surface-variant text-xs gap-4">
                        <span>{snippet.description}</span>
                        <span className="font-mono text-[11px] shrink-0 text-secondary font-semibold">
                          {snippet.languageLabel}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Right 4 Columns: Bookshelf, Author Desk & Indexed Tags */}
        <aside className="lg:col-span-4 space-y-8">
          {/* Author's Desk Card */}
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-primary flex items-center justify-center text-on-primary font-display font-bold shadow-sm">
                IC
              </div>
              <div>
                <div className="font-display text-base font-bold text-on-surface leading-tight">
                  Irvan Cahya Nugraha
                </div>
                <div className="font-mono text-xs text-secondary">
                  Writing Desk · Cloud Craftsman
                </div>
              </div>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              This digital notebook is published intentionally without aggressive analytics or
              advertisement scripts. It operates like an archival binder: ideas are revised in
              public as knowledge deepens.
            </p>
            <div className="pt-1 font-mono text-xs text-on-surface-variant">
              Markdown Backed · Bilingual EN / ID
            </div>
          </div>

          {/* Curated Bookshelf */}
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Library className="w-4 h-4 text-primary" />
                <h3 className="font-display text-base font-bold text-on-surface">
                  Curated Bookshelf
                </h3>
              </div>
              <span className="font-mono text-[11px] text-on-surface-variant">Active Reading</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Volumes currently resting on the desk that actively inform architectural decisions,
              distributed systems trade-offs, and software design principles.
            </p>

            <div className="space-y-3">
              {BOOKSHELF.map((book) => (
                <div
                  key={book.title}
                  className="p-3.5 bg-surface-container-low border border-outline-variant rounded space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-[15px] text-on-surface font-bold leading-snug">
                      {book.title}
                    </h4>
                    <span className="font-mono text-[11px] text-primary shrink-0 font-semibold">
                      {book.status}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-secondary">{book.author}</div>
                  <p className="text-xs text-on-surface-variant pt-0.5 leading-relaxed">
                    {book.notes}
                  </p>
                  {typeof book.progress === 'number' && (
                    <>
                      <div className="w-full bg-surface-dim h-1 rounded-full overflow-hidden mt-2">
                        <div
                          className={
                            book.statusTone === 'primary'
                              ? 'bg-primary h-full'
                              : 'bg-secondary h-full'
                          }
                          style={{ width: `${book.progress}%` }}
                        />
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-mono text-on-surface-variant pt-0.5 tabular-nums">
                        <span>{book.progressLabel}</span>
                        <span>{book.progress}% read</span>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Desk Atmosphere Image Card */}
          <div className="bg-surface-container-lowest border border-outline-variant p-4 rounded shadow-sm space-y-3">
            <div className="relative w-full h-44 rounded overflow-hidden bg-surface-container">
              <ResilientImage
                src={IMAGES.sketchbook}
                alt="An editorial close-up photograph of an engineer's wooden desk with a ceramic cup of warm tea and an open archival notebook"
                fallbackLabel="Desk Archetype 04 · Klaten"
                className="w-full h-full object-cover grayscale contrast-125 opacity-90 hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-2 left-2 px-2.5 py-1 bg-[#1c1c11]/85 text-[#fcfae7] font-mono text-[11px] rounded">
                Desk Archetype 04 · Klaten
              </div>
            </div>
            <p className="text-xs font-mono text-on-surface-variant leading-relaxed">
              &ldquo;The fastest code is the line never written; the clearest architecture is the
              diagram you can explain with a single pen stroke.&rdquo;
            </p>
          </div>

          {/* Interactive Indexed Tags */}
          <div className="p-5 bg-surface-container border border-outline-variant rounded space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold">
                Indexed Tags
              </span>
              {selectedTag && (
                <button
                  type="button"
                  onClick={() => setSelectedTag(null)}
                  className="font-mono text-[11px] text-primary hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {INDEXED_TAGS.map((tag) => {
                const active = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag((curr) => (curr === tag ? null : tag))}
                    className={`px-2.5 py-1 font-mono text-xs rounded border transition-colors cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary border-primary font-semibold'
                        : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary hover:text-on-surface'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
