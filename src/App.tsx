import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  ArticleReaderModal,
  CaseStudyModal,
  ResumeModal,
  UnitySandboxModal,
} from './components/Modals';
import { PageWipeCurtain } from './components/PageWipeCurtain';
import {
  ARCHIVAL_GUESTBOOK_ENTRIES,
  BASE_GUESTBOOK_EPOCH_TOTAL,
  INITIAL_GUESTBOOK_ENTRIES,
} from './data/portfolioData';
import { AboutPage } from './pages/AboutPage';
import { GuestBookPage } from './pages/GuestBookPage';
import { HomePage } from './pages/HomePage';
import { NotebookPage } from './pages/NotebookPage';
import { ProjectsPage } from './pages/ProjectsPage';
import type { ArticleItem, GuestBookEntry, ProjectItem, RouteId, ThemeId } from './types';

const ROUTE_STORAGE_KEY = 'irvan-id-theme';
const GUESTBOOK_STORAGE_KEY = 'irvan-id-guestbook-custom';

export default function App() {
  const [route, setRoute] = useState<RouteId>('home');
  const [theme, setTheme] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem(ROUTE_STORAGE_KEY) as ThemeId | null;
      if (saved && ['cream', 'white', 'zinc', 'black', 'mint'].includes(saved)) {
        return saved;
      }
    } catch {
      // ignore storage access issues
    }
    return 'cream';
  });

  const [wipePhase, setWipePhase] = useState<'in' | 'out'>('in');
  const [wipeLabel, setWipeLabel] = useState('entering workspace');

  const [customEntries, setCustomEntries] = useState<GuestBookEntry[]>(() => {
    try {
      const raw = localStorage.getItem(GUESTBOOK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });
  const [archivalLoaded, setArchivalLoaded] = useState(false);
  const [serverEntries, setServerEntries] = useState<GuestBookEntry[] | null>(null);
  const [storageMode, setStorageMode] = useState<'postgresql' | 'memory-preview' | 'local-demo'>(
    'local-demo'
  );
  const [authUser, setAuthUser] = useState<{ name: string; handle: string } | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Load live Azure Functions guestbook & SWA GitHub auth session when hosted on Azure / SWA CLI
  useEffect(() => {
    let cancelled = false;

    async function hydrateAzureState() {
      try {
        const res = await fetch('/api/guestbook', { cache: 'no-store' });
        if (res.ok) {
          const data = (await res.json()) as {
            entries?: GuestBookEntry[];
            storageMode?: 'postgresql' | 'memory-preview';
          };
          if (!cancelled && Array.isArray(data.entries)) {
            setServerEntries(data.entries);
            setStorageMode(data.storageMode || 'memory-preview');
          }
        }
      } catch {
        // Plain Vite dev without Functions API falls back smoothly to localStorage.
      }

      try {
        const authRes = await fetch('/.auth/me', { cache: 'no-store' });
        if (authRes.ok) {
          const payload = (await authRes.json()) as {
            clientPrincipal?: { userDetails?: string } | null;
          };
          const handle = payload.clientPrincipal?.userDetails?.replace(/^@/, '');
          if (!cancelled && handle) {
            setAuthUser({ name: handle, handle: `@${handle}` });
          }
        }
      } catch {
        // Auth endpoint is only present on Azure SWA / SWA CLI.
      } finally {
        if (!cancelled) setAuthChecked(true);
      }
    }

    hydrateAzureState();
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync theme attributes to document root
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'zinc' || theme === 'black') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(ROUTE_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Initial load wipe-out
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setWipePhase('out');
    }, 360);
    return () => window.clearTimeout(timer);
  }, []);

  const triggerWipe = useCallback((label: string, onPeak?: () => void) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onPeak?.();
      window.scrollTo({ top: 0 });
      return;
    }

    setWipeLabel(label);
    setWipePhase('in');

    window.setTimeout(() => {
      onPeak?.();
      window.scrollTo({ top: 0 });
      window.setTimeout(() => {
        setWipePhase('out');
      }, 280);
    }, 440);
  }, []);

  const handleNavigate = useCallback(
    (target: RouteId) => {
      if (target === route) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      triggerWipe(`route // ${target}`, () => {
        setRoute(target);
      });
    },
    [route, triggerWipe]
  );

  const handleReplayWipe = useCallback(() => {
    triggerWipe('replaying wipe transition');
  }, [triggerWipe]);

  const handleAddGuestBookEntry = async (payload: {
    name: string;
    handle: string;
    node: string;
    message: string;
  }) => {
    if (storageMode !== 'local-demo') {
      const res = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        entry?: GuestBookEntry;
        storageMode?: 'postgresql' | 'memory-preview';
        error?: string;
      };
      if (!res.ok || !data.entry) {
        throw new Error(data.error || 'Could not save your note.');
      }
      setServerEntries((prev) => [data.entry!, ...(prev || [])]);
      if (data.storageMode) setStorageMode(data.storageMode);
      return;
    }

    const initials = payload.name
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const shortSha = Math.random().toString(16).slice(2, 8);
    const newEntry: GuestBookEntry = {
      id: `gb-user-${Date.now()}`,
      initials: initials || 'VI',
      name: payload.name,
      handle: payload.handle,
      timeAgo: 'Just now',
      timestamp: Math.floor(Date.now() / 1000),
      message: payload.message,
      node: payload.node,
      sha: shortSha,
      avatarVariant: 'primary',
    };

    const next = [newEntry, ...customEntries];
    setCustomEntries(next);
    try {
      localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const liveEntries = serverEntries ?? customEntries;
  const allEntries = [
    ...liveEntries,
    ...INITIAL_GUESTBOOK_ENTRIES,
    ...(archivalLoaded ? ARCHIVAL_GUESTBOOK_ENTRIES : []),
  ];
  const totalGuestBookCount = BASE_GUESTBOOK_EPOCH_TOTAL + liveEntries.length;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-sans antialiased selection:bg-primary selection:text-on-primary transition-colors duration-200">
      <PageWipeCurtain phase={wipePhase} label={wipeLabel} />

      <Header
        currentRoute={route}
        onNavigate={handleNavigate}
        onReplayWipe={handleReplayWipe}
        theme={theme}
        onThemeChange={setTheme}
        guestBookCount={totalGuestBookCount}
      />

      <main className="w-full pt-16 bg-surface flex-1">
        <div className="w-[92%] max-w-[1180px] mx-auto border-x border-outline-variant min-h-[calc(100vh-4rem)] flex flex-col justify-between bg-surface">
          <div className="flex-1">
            {route === 'home' && (
              <HomePage
                onNavigate={handleNavigate}
                onOpenProject={setSelectedProject}
                onOpenArticle={setSelectedArticle}
                guestBookEntries={allEntries}
                guestBookTotalCount={totalGuestBookCount}
              />
            )}
            {route === 'projects' && (
              <ProjectsPage
                onNavigate={handleNavigate}
                onOpenProject={setSelectedProject}
                onOpenSandbox={() => setSandboxOpen(true)}
              />
            )}
            {route === 'notebook' && <NotebookPage onOpenArticle={setSelectedArticle} />}
            {route === 'about' && (
              <AboutPage onNavigate={handleNavigate} onOpenResume={() => setResumeOpen(true)} />
            )}
            {route === 'guest-book' && (
              <GuestBookPage
                entries={allEntries}
                totalCount={totalGuestBookCount}
                hasMoreArchival={!archivalLoaded}
                authUser={authUser}
                authChecked={authChecked}
                storageMode={storageMode}
                onAddEntry={handleAddGuestBookEntry}
                onLoadMore={() => setArchivalLoaded(true)}
              />
            )}
          </div>

          <Footer onNavigate={handleNavigate} />
        </div>
      </main>

      {/* Modals */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenSandbox={() => setSandboxOpen(true)}
      />
      <UnitySandboxModal open={sandboxOpen} onClose={() => setSandboxOpen(false)} />
      <ArticleReaderModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
