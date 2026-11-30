interface PageWipeCurtainProps {
  phase: 'in' | 'out';
  label: string;
}

export function PageWipeCurtain({ phase, label }: PageWipeCurtainProps) {
  return (
    <div
      id="page-wipe-curtain"
      aria-hidden="true"
      className={`fixed inset-0 z-[1000] pointer-events-none overflow-hidden ${
        phase === 'in' ? 'curtain-wipe-in' : 'curtain-wipe-out'
      }`}
    >
      <div className="curtain-layer curtain-layer-primary" />
      <div className="curtain-layer curtain-layer-secondary" />
      <div className="curtain-layer curtain-layer-surface border-b-2 border-primary flex flex-col items-center justify-center">
        <div className="flex flex-col items-center gap-3 px-6 text-center">
          <div className="flex items-center gap-2.5 font-mono text-[13px] text-secondary tracking-widest uppercase">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-ping" />
            <span className="font-bold text-on-surface">irvan.id</span>
            <span className="text-primary font-mono">//</span>
            <span className="text-on-surface-variant">{label}</span>
          </div>
          <div className="w-36 h-0.5 bg-surface-container-high rounded overflow-hidden">
            <div className="w-full h-full bg-primary animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
