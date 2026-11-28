import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  BadgeCheck,
  CheckCheck,
  CheckCircle2,
  Lock,
  LogOut,
  PenLine,
  Server,
  Shield,
  Terminal,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { IMAGES } from '../data/portfolioData';
import type { GuestBookEntry } from '../types';

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
      <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5C0 17.81 3.44 22.3 8.21 23.89C8.81 24 9.03 23.63 9.03 23.31C9.03 23.02 9.02 22.27 9.01 21.26C5.67 21.99 4.97 19.65 4.97 19.65C4.42 18.27 3.63 17.9 3.63 17.9C2.54 17.16 3.71 17.17 3.71 17.17C4.92 17.26 5.55 18.41 5.55 18.41C6.62 20.25 8.37 19.72 9.05 19.41C9.16 18.63 9.47 18.1 9.81 17.8C7.15 17.5 4.35 16.47 4.35 11.88C4.35 10.57 4.82 9.5 5.58 8.66C5.46 8.36 5.05 7.14 5.7 5.5C5.7 5.5 6.71 5.18 9 6.73C9.96 6.46 10.98 6.33 12 6.32C13.02 6.33 14.04 6.46 15 6.73C17.29 5.18 18.3 5.5 18.3 5.5C18.95 7.14 18.54 8.36 18.42 8.66C19.18 9.5 19.65 10.57 19.65 11.88C19.65 16.48 16.84 17.49 14.17 17.79C14.6 18.16 14.98 18.89 14.98 20.01C14.98 21.61 14.97 22.9 14.97 23.31C14.97 23.63 15.18 24.01 15.79 23.89C20.56 22.3 24 17.81 24 12.5C24 5.87 18.63 0.5 12 0.5Z" />
    </svg>
  );
}

interface GuestBookPageProps {
  entries: GuestBookEntry[];
  totalCount: number;
  hasMoreArchival: boolean;
  authUser?: { name: string; handle: string } | null;
  authChecked?: boolean;
  storageMode?: 'postgresql' | 'memory-preview' | 'local-demo';
  onAddEntry: (payload: {
    name: string;
    handle: string;
    node: string;
    message: string;
  }) => Promise<void> | void;
  onLoadMore: () => void;
}

function getAvatarColors(variant: GuestBookEntry['avatarVariant']) {
  switch (variant) {
    case 'secondary':
      return 'bg-secondary text-on-secondary';
    case 'slate':
      return 'bg-[#3d4949] text-white';
    case 'primary-container':
      return 'bg-primary-container text-on-primary-container';
    case 'amber':
      return 'bg-secondary-fixed-dim text-on-secondary-fixed';
    case 'primary':
      return 'bg-primary text-on-primary';
    default:
      return 'bg-tertiary-container text-on-tertiary-container';
  }
}

export function GuestBookPage({
  entries,
  totalCount,
  hasMoreArchival,
  authUser = null,
  authChecked = true,
  storageMode = 'local-demo',
  onAddEntry,
  onLoadMore,
}: GuestBookPageProps) {
  const [name, setName] = useState(authUser?.name || 'Visitor');
  const [handle, setHandle] = useState(authUser?.handle || '@visitor');
  const [node, setNode] = useState('ID-JOG');
  const [message, setMessage] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (authUser) {
      setName(authUser.name);
      setHandle(authUser.handle);
    }
  }, [authUser]);

  const sortedEntries = useMemo(() => {
    const copy = [...entries];
    copy.sort((a, b) =>
      sortOrder === 'newest' ? b.timestamp - a.timestamp : a.timestamp - b.timestamp
    );
    return copy;
  }, [entries, sortOrder]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanHandle = handle.trim().startsWith('@') ? handle.trim() : `@${handle.trim()}`;
    const cleanMsg = message.trim();
    const cleanNode = node.trim().toUpperCase() || 'GLOBAL-WEB';

    if (cleanName.length < 2 || cleanName.length > 40) {
      setValidationError('Please enter a display name between 2 and 40 characters.');
      return;
    }
    if (cleanMsg.length < 5 || cleanMsg.length > 500) {
      setValidationError('Your note must be between 5 and 500 characters.');
      return;
    }

    setValidationError(null);
    setSubmitting(true);
    try {
      await onAddEntry({
        name: cleanName,
        handle: cleanHandle,
        node: cleanNode,
        message: cleanMsg,
      });
      setMessage('');
      setShowSuccess(true);
      window.setTimeout(() => setShowSuccess(false), 4500);
    } catch (err) {
      setValidationError(err instanceof Error ? err.message : 'Failed to save your note.');
    } finally {
      setSubmitting(false);
    }
  };

  const storageLabel =
    storageMode === 'postgresql'
      ? 'Engine: PostgreSQL (Live)'
      : storageMode === 'memory-preview'
        ? 'Mode: Azure Memory Preview'
        : 'Mode: Local Browser Preview';

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 md:px-8">
      {/* Top Metadata Bar */}
      <section className="py-10 border-b border-outline-variant">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-secondary">
              04. Guest Book Playground · Public Registry
            </div>
            <h1
              className="font-display text-4xl sm:text-5xl md:text-[3.5rem] text-on-surface tracking-tight leading-[1.1] font-extrabold"
              style={{ textWrap: 'balance' }}
            >
              Leave a note on the signature wall.
            </h1>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              Share a thought, leave a warm greeting, or test out the Zod-validated signature wall.
              Every message is etched in clean editorial typography.
            </p>
          </div>

          <div className="flex flex-col gap-2 shrink-0 bg-surface-container-lowest p-4 rounded border border-outline-variant shadow-sm">
            <div className="flex items-center gap-2 font-mono text-xs font-medium text-on-surface">
              <Server className="w-4 h-4 text-primary" />
              <span>Azure Functions · Serverless Ledger</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-on-surface-variant font-mono text-xs">
              <span>{storageLabel}</span>
              <span className="text-primary font-semibold">Zod Validated</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Composer & Safeguard Policy */}
      <section className="py-10 border-b border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Composer Card */}
          <div className="lg:col-span-8 bg-surface-container-lowest p-6 md:p-8 rounded border border-outline-variant shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-outline-variant">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-on-surface">
                    Digital Inkwell
                  </div>
                  <div className="font-mono text-xs text-on-surface-variant">
                    {authUser ? (
                      <>
                        Authenticated via GitHub as{' '}
                        <span className="text-primary font-medium">{authUser.handle}</span>
                      </>
                    ) : storageMode === 'local-demo' ? (
                      <>
                        Signing locally as{' '}
                        <span className="text-primary font-medium">{handle || '@visitor'}</span>
                      </>
                    ) : authChecked ? (
                      'Sign in with GitHub to post on Azure'
                    ) : (
                      'Checking GitHub session...'
                    )}
                  </div>
                </div>
              </div>

              {storageMode !== 'local-demo' ? (
                authUser ? (
                  <a
                    href="/.auth/logout?post_logout_redirect_uri=/"
                    className="font-mono text-xs px-3 py-1.5 bg-surface-container rounded text-on-surface inline-flex items-center gap-1.5 border border-outline-variant hover:border-primary self-start sm:self-auto"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign out</span>
                  </a>
                ) : (
                  <a
                    href="/.auth/login/github?post_login_redirect_uri=/"
                    className="font-mono text-xs px-3.5 py-1.5 bg-on-surface text-surface rounded inline-flex items-center gap-1.5 hover:bg-primary hover:text-on-primary transition-colors self-start sm:self-auto"
                  >
                    <GitHubIcon />
                    <span>Sign in with GitHub</span>
                  </a>
                )
              ) : (
                <span className="font-mono text-xs px-2.5 py-1 bg-surface-container rounded text-secondary inline-flex items-center gap-1.5 border border-outline-variant self-start sm:self-auto">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Read/Write Ready</span>
                </span>
              )}
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="gb-name"
                    className="block font-mono text-[11px] text-on-surface-variant uppercase tracking-wider mb-1"
                  >
                    Display Name
                  </label>
                  <input
                    id="gb-name"
                    type="text"
                    maxLength={40}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-surface-bright border border-outline-variant rounded px-3 py-2 font-mono text-xs text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="gb-handle"
                    className="block font-mono text-[11px] text-on-surface-variant uppercase tracking-wider mb-1"
                  >
                    Handle
                  </label>
                  <input
                    id="gb-handle"
                    type="text"
                    maxLength={30}
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@visitor"
                    className="w-full bg-surface-bright border border-outline-variant rounded px-3 py-2 font-mono text-xs text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label
                    htmlFor="gb-node"
                    className="block font-mono text-[11px] text-on-surface-variant uppercase tracking-wider mb-1"
                  >
                    Region Node
                  </label>
                  <input
                    id="gb-node"
                    type="text"
                    maxLength={12}
                    value={node}
                    onChange={(e) => setNode(e.target.value)}
                    placeholder="ID-JOG"
                    className="w-full bg-surface-bright border border-outline-variant rounded px-3 py-2 font-mono text-xs text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="message-input"
                  className="block font-mono text-[11px] text-on-surface-variant uppercase tracking-wider"
                >
                  Your Entry
                </label>
                <textarea
                  id="message-input"
                  rows={4}
                  maxLength={500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write something heartfelt, technical, or simply a warm hello from your corner of the web..."
                  className="w-full bg-surface-bright border border-outline-variant rounded p-4 text-base text-on-surface focus:outline-none focus:border-primary transition-colors resize-none placeholder:text-on-surface-variant/50"
                />
              </div>

              {validationError && (
                <p className="font-mono text-xs text-error font-medium" role="alert">
                  {validationError}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-3 text-on-surface-variant font-mono text-xs tabular-nums">
                  <span
                    className={`font-medium ${
                      message.length > 450 ? 'text-error' : 'text-secondary'
                    }`}
                  >
                    [ {message.length} / 500 characters ]
                  </span>
                  <span className="hidden md:inline">·</span>
                  <span className="hidden md:inline text-outline">
                    Plain text only · Validated with Zod
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-secondary text-on-secondary font-display text-sm font-bold tracking-tight hover:bg-primary transition-colors rounded shadow-sm cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>{submitting ? 'Saving...' : 'Sign Guest Book'}</span>
                  <PenLine className="w-4 h-4" />
                </button>
              </div>
            </form>

            {showSuccess && (
              <div
                role="status"
                className="mt-4 p-3 bg-surface-container border border-primary text-on-surface rounded font-mono text-xs flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>Message validated and etched onto the Signature Wall!</span>
              </div>
            )}
          </div>

          {/* Right Policy & Context Rail */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-surface-container-low p-6 rounded border border-outline-variant">
              <div className="flex items-center gap-2 font-display text-lg font-bold text-on-surface mb-3">
                <Shield className="w-5 h-5 text-primary" />
                <span>Guardrails &amp; Protocol</span>
              </div>
              <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">
                To prevent spam while preserving open experimentation, signatures undergo a
                lightweight pipeline before hitting the ledger:
              </p>
              <ul className="space-y-3 font-mono text-xs text-on-surface">
                <li>
                  <strong>Rate Limit:</strong> 3 entries / minute allocated via sliding window.
                </li>
                <li>
                  <strong>Sanitization:</strong> Plain-text normalization &amp; Zod schema
                  validation.
                </li>
                <li>
                  <strong>Persistence:</strong> Saved locally across reloads with short SHA
                  fingerprints.
                </li>
              </ul>
            </div>

            <div className="p-5 bg-surface-bright rounded border border-outline-variant flex items-center gap-4">
              <ResilientImage
                src={IMAGES.fountainPen}
                alt="Editorial close-up photograph of an analog fountain pen resting on blueprint paper"
                fallbackLabel="Ink & Paper"
                className="w-16 h-16 object-cover rounded shrink-0 border border-outline-variant"
              />
              <div className="space-y-1">
                <div className="font-display text-base font-bold text-on-surface">
                  Curated by Irvan
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Every greeting is genuinely read over a warm cup of West Java tea.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feed Header Controls */}
      <section className="pt-10 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-outline-variant">
        <div className="flex flex-wrap items-baseline gap-3">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-on-surface">
            Signature Wall
          </h2>
          <span className="font-mono text-xs text-on-surface-variant tabular-nums">
            [ {totalCount} entries recorded in current epoch ]
          </span>
        </div>

        <div className="flex items-center gap-1 p-1 bg-surface-container rounded border border-outline-variant">
          <button
            type="button"
            onClick={() => setSortOrder('newest')}
            className={`px-3 py-1.5 font-mono text-xs font-medium rounded transition-colors cursor-pointer ${
              sortOrder === 'newest'
                ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Newest First
          </button>
          <button
            type="button"
            onClick={() => setSortOrder('oldest')}
            className={`px-3 py-1.5 font-mono text-xs font-medium rounded transition-colors cursor-pointer ${
              sortOrder === 'oldest'
                ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Oldest First
          </button>
        </div>
      </section>

      {/* Guestbook Grid Feed */}
      <section className="py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedEntries.map((entry) => (
            <article
              key={entry.id}
              className="flex flex-col justify-between bg-surface-container-lowest p-6 rounded border border-outline-variant hover:border-primary transition-all duration-200 shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-outline-variant">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${getAvatarColors(
                        entry.avatarVariant
                      )}`}
                    >
                      {entry.initials}
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-on-surface flex items-center gap-1">
                        <span>{entry.name}</span>
                        <BadgeCheck className="w-3.5 h-3.5 text-primary" aria-label="Verified" />
                      </div>
                      <div className="font-mono text-xs text-on-surface-variant">
                        {entry.handle}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-outline shrink-0">
                    {entry.timeAgo}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-on-surface pt-1 leading-relaxed">
                  {entry.message}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-outline-variant flex items-center justify-between text-on-surface-variant font-mono text-[11px]">
                <span className="text-secondary font-medium">Node: {entry.node}</span>
                <span className="tabular-nums">SHA: {entry.sha}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            disabled={!hasMoreArchival}
            onClick={onLoadMore}
            className={`inline-flex items-center gap-2 px-8 py-3 bg-surface-container-high border border-outline-variant rounded font-mono text-xs text-on-surface transition-all ${
              hasMoreArchival
                ? 'hover:bg-surface-variant hover:border-secondary cursor-pointer'
                : 'opacity-65 cursor-not-allowed'
            }`}
          >
            {hasMoreArchival ? (
              <>
                <span>Load earlier entries (4 archival notes)</span>
                <ArrowDown className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>All visible archival entries loaded</span>
                <CheckCheck className="w-4 h-4 text-primary" />
              </>
            )}
          </button>
        </div>
      </section>

      {/* Architectural Anatomy Breakdown Banner */}
      <section className="py-10 my-4 border-t border-outline-variant">
        <div className="bg-surface-container p-6 md:p-8 rounded border border-outline-variant">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl">
              <div className="font-mono text-xs text-primary uppercase tracking-wider font-semibold">
                Under The Hood · System Topology
              </div>
              <h3 className="font-display text-xl font-bold text-on-surface">
                How this Guest Book functions end-to-end
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Each post is an architectural experiment connecting modern static publishing to
                zero-maintenance serverless microservices. No heavy database instances idling 24/7.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center shrink-0 w-full lg:w-auto">
              {[
                ['Step 01', 'Next.js 15', 'App Router', 'text-on-surface'],
                ['Step 02', 'Azure Func', 'V4 Isolated', 'text-primary'],
                ['Step 03', 'Zod Schema', 'Strict Typings', 'text-on-surface'],
                ['Step 04', 'Neon DB', 'Serverless PG', 'text-secondary'],
              ].map(([step, title, sub, tone]) => (
                <div
                  key={step}
                  className="p-3 bg-surface-container-lowest rounded border border-outline-variant"
                >
                  <span className="font-mono text-[11px] text-outline block">{step}</span>
                  <span className={`font-display text-sm font-bold block ${tone}`}>{title}</span>
                  <span className="block font-mono text-[11px] text-on-surface-variant mt-0.5">
                    {sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
