import { useEffect, useState } from 'react';
import { Menu, PlayCircle, User, X } from 'lucide-react';
import type { RouteId, ThemeId } from '../types';

interface HeaderProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  onReplayWipe: () => void;
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
  guestBookCount: number;
}

const NAV_ITEMS: Array<{ id: RouteId; label: string }> = [
  { id: 'home', label: '00 Home' },
  { id: 'projects', label: '01 Projects' },
  { id: 'notebook', label: '02 Notebook' },
  { id: 'about', label: '03 About' },
  { id: 'guest-book', label: '04 Guest Book' },
];

const THEMES: Array<{ id: ThemeId; label: string; swatchClass: string }> = [
  { id: 'cream', label: 'Theme Cream', swatchClass: 'bg-[#f8f6e3]' },
  { id: 'white', label: 'Theme White', swatchClass: 'bg-[#ffffff]' },
  { id: 'zinc', label: 'Theme Zinc', swatchClass: 'bg-[#18181b]' },
  { id: 'black', label: 'Theme Black', swatchClass: 'bg-[#000000]' },
  { id: 'mint', label: 'Theme Mint', swatchClass: 'bg-[#ccfbf1]' },
];

export function Header({
  currentRoute,
  onNavigate,
  onReplayWipe,
  theme,
  onThemeChange,
  guestBookCount,
}: HeaderProps) {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop || 0;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const pct = height > 0 ? Math.min(100, Math.max(0, (top / height) * 100)) : 0;
      setScrollPercent(pct);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [currentRoute]);

  const handleNavClick = (route: RouteId) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/95 backdrop-blur-md border-b border-outline-variant transition-colors duration-200">
      {/* 4px Scroll Progress Bar */}
      <div className="h-1 w-full bg-surface-container-high relative overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-150 ease-out"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      <div className="h-16 w-[92%] max-w-[1180px] mx-auto border-x border-outline-variant px-4 md:px-6 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex flex-col items-start text-left group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
        >
          <span className="font-mono text-[10px] uppercase tracking-wider text-secondary leading-none mb-0.5">
            Personal Edition
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-on-surface group-hover:text-primary transition-colors">
            irvan<span className="text-primary">.id</span>
          </span>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 p-1 bg-surface-container border border-outline-variant rounded-full"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1 rounded-full font-mono text-[13px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                  active
                    ? 'bg-primary text-on-primary font-bold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Interactive Actions & Theme Switcher */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onReplayWipe}
            title="Replay Page Wipe Transition"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider bg-surface-container hover:bg-surface-container-high border border-outline-variant text-on-surface transition-colors rounded cursor-pointer whitespace-nowrap shrink-0"
          >
            <PlayCircle className="w-3.5 h-3.5 text-primary" />
            <span>Replay Wipe</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('guest-book')}
            title="Open Guest Book"
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-surface-container-lowest border border-outline-variant rounded font-mono text-[11px] text-secondary hover:border-primary hover:text-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="font-semibold">GB: {guestBookCount}</span>
          </button>

          {/* 5 Theme Swatches */}
          <div
            role="group"
            aria-label="Color theme switcher"
            className="hidden sm:flex items-center gap-1.5 px-2 py-1.5 bg-surface-container-low border border-outline-variant rounded"
          >
            {THEMES.map((t) => {
              const selected = theme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-label={t.label}
                  aria-pressed={selected}
                  title={t.label}
                  onClick={() => onThemeChange(t.id)}
                  className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                    t.swatchClass
                  } ${
                    selected
                      ? 'ring-2 ring-primary ring-offset-1 ring-offset-surface scale-110 border-primary'
                      : 'border-outline hover:scale-110'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('about')}
            aria-label="Go to About Irvan Cahya Nugraha"
            title="About Irvan"
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 hover:bg-primary-container transition-colors cursor-pointer"
          >
            <User className="w-4 h-4 text-on-primary" />
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-9 h-9 rounded border border-outline-variant bg-surface-container flex items-center justify-center text-on-surface hover:border-primary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-surface px-4 py-4 space-y-3 shadow-md">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded font-mono text-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary font-bold'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={t.label}
                  onClick={() => onThemeChange(t.id)}
                  className={`w-5 h-5 rounded-full border ${t.swatchClass} ${
                    theme === t.id ? 'ring-2 ring-primary border-primary' : 'border-outline'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onReplayWipe();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs uppercase bg-surface-container border border-outline-variant rounded text-on-surface"
            >
              <PlayCircle className="w-3.5 h-3.5 text-primary" />
              <span>Replay Wipe</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
