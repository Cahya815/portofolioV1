import type { RouteId } from '../types';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      className="w-full border-t border-outline-variant mt-auto transition-colors duration-200"
      style={{
        backgroundColor: 'var(--color-footer-bg)',
        color: 'var(--color-footer-text)',
      }}
    >
      <div className="px-6 sm:px-12 md:px-16 py-20 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 mb-14 md:mb-16">
          <div className="md:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="font-display text-xl font-bold tracking-tight block">
                Irvan Cahya Nugraha
              </span>
              <p
                className="text-sm max-w-sm leading-relaxed"
                style={{ color: 'var(--color-footer-muted)' }}
              >
                Editorial interface architect, engineer, and quiet craftsman based in Indonesia.
                Composing structured visual systems for screens.
              </p>
            </div>
            <div className="pt-2">
              <span
                className="inline-block font-mono text-[11px] uppercase tracking-wider px-3 py-1.5 border"
                style={{
                  backgroundColor: 'var(--color-footer-badge)',
                  borderColor: 'var(--color-footer-border)',
                  color: 'var(--color-footer-text)',
                }}
              >
                Open for Artifacts &amp; Writing · Klaten, Jawa Tengah UTC+7
              </span>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col space-y-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider mb-1">
              Network Index
            </span>
            <a
              href="https://github.com/Cahya815"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[13px] hover:text-primary-fixed transition-colors flex items-center justify-between pb-2 border-b"
              style={{
                color: 'var(--color-footer-muted)',
                borderColor: 'var(--color-footer-border)',
              }}
            >
              <span>GitHub</span>
              <span className="text-[11px] opacity-80">@Cahya815</span>
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[13px] hover:text-primary-fixed transition-colors flex items-center justify-between pb-2 border-b"
              style={{
                color: 'var(--color-footer-muted)',
                borderColor: 'var(--color-footer-border)',
              }}
            >
              <span>LinkedIn</span>
              <span className="text-[11px] opacity-80">in/irvan</span>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[13px] hover:text-primary-fixed transition-colors flex items-center justify-between pb-2 border-b"
              style={{
                color: 'var(--color-footer-muted)',
                borderColor: 'var(--color-footer-border)',
              }}
            >
              <span>Twitter/X</span>
              <span className="text-[11px] opacity-80">@irvan</span>
            </a>
            <a
              href="mailto:irvancahyanugraha@gmail.com"
              className="font-mono text-[13px] hover:text-primary-fixed transition-colors flex items-center justify-between pb-2 border-b"
              style={{
                color: 'var(--color-footer-muted)',
                borderColor: 'var(--color-footer-border)',
              }}
            >
              <span>Dispatch</span>
              <span className="text-[11px] opacity-80">Email</span>
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider block">
                Colophon
              </span>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--color-footer-muted)' }}
              >
                Typeset in Syne and Hanken Grotesk. Structural metadata punctuated with JetBrains
                Mono.
              </p>
            </div>
            <p className="font-mono text-[11px] italic opacity-90">
              &ldquo;Simplicity is the final achievement.&rdquo;
            </p>
          </div>
        </div>

        <div
          className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px]"
          style={{
            borderColor: 'var(--color-footer-border)',
            color: 'var(--color-footer-muted)',
          }}
        >
          <span>© 2025 Irvan Cahya Nugraha · Made with craft and tea</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('notebook')}
              className="underline underline-offset-4 hover:text-primary-fixed transition-colors cursor-pointer"
            >
              Notebook
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="underline underline-offset-4 hover:text-primary-fixed transition-colors cursor-pointer"
            >
              Curriculum Vitae
            </button>
            <button
              type="button"
              onClick={() => onNavigate('guest-book')}
              className="underline underline-offset-4 hover:text-primary-fixed transition-colors cursor-pointer"
            >
              Leave Note
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
