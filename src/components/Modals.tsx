import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Lightbulb,
  Printer,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import type { ArticleItem, ProjectItem } from '../types';

/* 1. CASE STUDY MODAL */
interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenSandbox?: () => void;
}

export function CaseStudyModal({ project, onClose, onOpenSandbox }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-surface border border-outline-variant rounded-xl shadow-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-outline-variant">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-secondary uppercase tracking-wider">
              <span className="text-primary font-bold">{project.caseNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.timeframe}</span>
            </div>
            <h2
              id="case-study-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-on-surface tracking-tight"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="w-9 h-9 rounded border border-outline-variant bg-surface-container flex items-center justify-center text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-base text-on-surface-variant leading-relaxed">{project.summary}</p>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {project.architectureDetails.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-4 bg-surface-container-low border border-outline-variant rounded-lg space-y-1"
            >
              <div className="font-mono text-[11px] text-secondary uppercase tracking-wider">
                {metric.label}
              </div>
              <div className="font-display text-lg font-bold text-on-surface tabular-nums">
                {metric.value}
              </div>
            </div>
          ))}
        </div>

        {/* Architectural Overview & Decisions */}
        <div className="space-y-4">
          <h3 className="font-display text-lg font-bold text-on-surface">Architectural Notes</h3>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {project.architectureDetails.overview}
          </p>
          <ul className="space-y-2.5">
            {project.architectureDetails.decisions.map((decision, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm text-on-surface bg-surface-container-lowest border border-outline-variant p-3.5 rounded-lg"
              >
                <span className="font-mono text-xs text-primary font-bold pt-0.5 shrink-0">
                  0{idx + 1}.
                </span>
                <span className="leading-relaxed">{decision}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Text */}
        <div className="pt-2 flex flex-wrap items-center gap-2 font-mono text-xs text-on-surface-variant">
          <span className="text-secondary font-semibold">Stack:</span>
          {project.techStack.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center gap-2">
              <span>{tech}</span>
              {idx < project.techStack.length - 1 && <span aria-hidden="true">·</span>}
            </span>
          ))}
        </div>

        <div className="pt-5 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary text-on-secondary rounded-lg font-mono text-xs uppercase tracking-wider hover:bg-primary transition-colors"
            >
              <span>View GitHub Repo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            {project.isPlayableDemo && onOpenSandbox && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSandbox();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-lg font-mono text-xs uppercase tracking-wider hover:bg-primary-container transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Launch Interactive 2D Demo</span>
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 font-mono text-xs text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* 2. UNITY 2D INDIE SANDBOX PLAYABLE CANVAS MODAL */
interface BoxEntity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  hue: string;
}

interface UnitySandboxModalProps {
  open: boolean;
  onClose: () => void;
}

export function UnitySandboxModal({ open, onClose }: UnitySandboxModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 260, y: 140 });
  const [normalShading, setNormalShading] = useState(true);
  const [boxCount, setBoxCount] = useState(5);
  const boxesRef = useRef<BoxEntity[]>([]);

  const initBoxes = () => {
    const palette = ['#008284', '#d4a38b', '#70d6d8', '#e1c0b0', '#006768'];
    boxesRef.current = Array.from({ length: 5 }, (_, idx) => ({
      x: 90 + idx * 85,
      y: 60 + (idx % 3) * 35,
      vx: (idx % 2 === 0 ? 1 : -1) * (1.2 + idx * 0.25),
      vy: 0.4 * idx,
      size: 28 + (idx % 2) * 8,
      hue: palette[idx % palette.length],
    }));
    setBoxCount(boxesRef.current.length);
  };

  useEffect(() => {
    if (!open) return;
    initBoxes();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const w = canvas.width;
    const h = canvas.height;
    const gravity = 0.26;
    const bounce = 0.78;

    const tick = () => {
      ctx.fillStyle = '#181411';
      ctx.fillRect(0, 0, w, h);

      // Draw pixel tile grid
      const tileSize = 32;
      for (let gx = 0; gx < w; gx += tileSize) {
        for (let gy = 0; gy < h; gy += tileSize) {
          const dx = gx + tileSize / 2 - pointerRef.current.x;
          const dy = gy + tileSize / 2 - pointerRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const lum = normalShading ? Math.max(0.08, 1 - dist / 260) : 0.35;

          ctx.fillStyle = `rgba(0, 103, 104, ${lum * 0.22})`;
          ctx.fillRect(gx + 1, gy + 1, tileSize - 2, tileSize - 2);
        }
      }

      // Draw warm lantern glow around cursor
      if (normalShading) {
        const grad = ctx.createRadialGradient(
          pointerRef.current.x,
          pointerRef.current.y,
          6,
          pointerRef.current.x,
          pointerRef.current.y,
          210
        );
        grad.addColorStop(0, 'rgba(141, 243, 245, 0.35)');
        grad.addColorStop(0.45, 'rgba(251, 217, 201, 0.14)');
        grad.addColorStop(1, 'rgba(24, 20, 17, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Update & render kinematic boxes with simulated normal-map rim highlights
      for (const box of boxesRef.current) {
        box.vy += gravity;
        box.x += box.vx;
        box.y += box.vy;

        if (box.y + box.size >= h - 16) {
          box.y = h - 16 - box.size;
          box.vy *= -bounce;
          box.vx *= 0.992;
        }
        if (box.x <= 12) {
          box.x = 12;
          box.vx = Math.abs(box.vx);
        } else if (box.x + box.size >= w - 12) {
          box.x = w - 12 - box.size;
          box.vx = -Math.abs(box.vx);
        }

        const cx = box.x + box.size / 2;
        const cy = box.y + box.size / 2;
        const lx = pointerRef.current.x - cx;
        const ly = pointerRef.current.y - cy;

        ctx.fillStyle = box.hue;
        ctx.fillRect(box.x, box.y, box.size, box.size);

        if (normalShading) {
          // Rim light facing the lantern
          ctx.strokeStyle = 'rgba(252, 250, 231, 0.78)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          if (lx > 0) {
            ctx.moveTo(box.x + box.size, box.y);
            ctx.lineTo(box.x + box.size, box.y + box.size);
          } else {
            ctx.moveTo(box.x, box.y);
            ctx.lineTo(box.x, box.y + box.size);
          }
          if (ly > 0) {
            ctx.moveTo(box.x, box.y + box.size);
            ctx.lineTo(box.x + box.size, box.y + box.size);
          } else {
            ctx.moveTo(box.x, box.y);
            ctx.lineTo(box.x + box.size, box.y);
          }
          ctx.stroke();
        }
      }

      // Ground floor rail
      ctx.fillStyle = '#4b352a';
      ctx.fillRect(0, h - 16, w, 16);

      // Lantern orb
      ctx.beginPath();
      ctx.arc(pointerRef.current.x, pointerRef.current.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#8df3f5';
      ctx.fill();

      animId = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(animId);
  }, [open, normalShading]);

  if (!open) return null;

  const spawnBox = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;
    const palette = ['#008284', '#d4a38b', '#70d6d8', '#e1c0b0'];
    boxesRef.current.push({
      x: Math.max(16, Math.min(canvas.width - 48, x - 16)),
      y: Math.max(16, Math.min(canvas.height - 64, y - 16)),
      vx: (Math.random() - 0.5) * 5,
      vy: -3.5,
      size: 28,
      hue: palette[boxesRef.current.length % palette.length],
    });
    if (boxesRef.current.length > 18) boxesRef.current.shift();
    setBoxCount(boxesRef.current.length);
  };

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unity-sandbox-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-surface border border-outline-variant rounded-xl shadow-2xl p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
              Interactive WebGL / 2D Kinematics Demo
            </span>
            <h2
              id="unity-sandbox-title"
              className="font-display text-xl font-bold text-on-surface"
            >
              2D Normal-Map Lighting &amp; Physics Sandbox
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo"
            className="w-9 h-9 rounded border border-outline-variant bg-surface-container flex items-center justify-center text-on-surface hover:border-primary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <canvas
          ref={canvasRef}
          width={640}
          height={320}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            pointerRef.current = {
              x: ((e.clientX - rect.left) / rect.width) * e.currentTarget.width,
              y: ((e.clientY - rect.top) / rect.height) * e.currentTarget.height,
            };
          }}
          onClick={(e) => spawnBox(e.clientX, e.clientY)}
          className="w-full h-auto rounded-lg border border-outline-variant cursor-crosshair block"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <span className="text-on-surface-variant">
            Move cursor to aim lantern · Click canvas to drop block ({boxCount} active)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setNormalShading((s) => !s)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border transition-colors cursor-pointer ${
                normalShading
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface-container text-on-surface border-outline-variant'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{normalShading ? 'Normal Lighting: On' : 'Normal Lighting: Off'}</span>
            </button>
            <button
              type="button"
              onClick={initBoxes}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline-variant bg-surface-container text-on-surface hover:border-secondary cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. ARTICLE READER MODAL */
interface ArticleReaderModalProps {
  article: ArticleItem | null;
  onClose: () => void;
}

export function ArticleReaderModal({ article, onClose }: ArticleReaderModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  const copyRef = () => {
    navigator.clipboard?.writeText(`${window.location.href.split('#')[0]}#${article.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <article
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-surface border border-outline-variant rounded-xl shadow-2xl p-6 sm:p-10 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-outline-variant">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-secondary">
              <span className="font-bold text-primary">{article.lang}</span>
              <span aria-hidden="true">·</span>
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <h2
              id="article-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-on-surface leading-tight"
            >
              {article.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="w-9 h-9 rounded border border-outline-variant bg-surface-container flex items-center justify-center text-on-surface hover:border-primary cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 text-base text-on-surface leading-relaxed">
          {article.paragraphs.map((p, idx) => (
            <p key={idx} className={idx === 0 ? 'text-lg text-on-surface' : 'text-on-surface-variant'}>
              {p}
            </p>
          ))}
        </div>

        <div className="p-5 bg-surface-container-low border border-outline-variant rounded-lg space-y-3">
          <div className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold">
            Key Takeaways
          </div>
          <ul className="space-y-2 text-sm text-on-surface">
            {article.keyTakeaways.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono text-primary font-bold">0{idx + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-on-surface-variant">ref: {article.refId}</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={copyRef}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface-container border border-outline-variant rounded font-mono text-xs text-on-surface hover:border-primary cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link Copied' : 'Copy Reference'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-primary text-on-primary rounded font-mono text-xs uppercase tracking-wider hover:bg-primary-container cursor-pointer"
            >
              Done Reading
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

/* 4. CV / RESUME MODAL */
interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const downloadPlainCv = () => {
    const cvText = `IRVAN CAHYA NUGRAHA (@Cahya815)
Klaten, Jawa Tengah, Indonesia | irvancahya.dev@gmail.com | https://github.com/Cahya815

EDUCATION
Universitas Teknologi Digital Yogyakarta (UTDI) — B.Sc. Computer Science (2022 - Present)
Semester 5 | GPA: 3.82 / 4.00
Focus: Distributed Systems, Network Protocols, Cloud Architecture

EXPERIENCE
Backend Engineering Intern / Freelance Builder (2024)
- Built modular webhook aggregators and resilient REST APIs in Go & TypeScript with Dockerized deployments.
- Reduced event ingestion latency and automated CI/CD workflows with GitHub Actions & Azure SWA.

Campus Tech Club Core Member — Mentorship Lead (2023 - 2024)
- Led weekly peer coding clinics on Git workflows, Linux terminals, and idiomatic TypeScript.

TECHNICAL STACK
Cloud & Infra: Microsoft Azure (Container Apps, Functions, SWA), Bicep IaC, Docker, Linux, GitHub Actions
Backend & Data: Go (Golang), TypeScript, Node.js, PostgreSQL (Neon), Prisma, Redis
Frontend & Creative: Next.js 15, React, Tailwind CSS, Unity 2D (C# / HLSL)
`;
    const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Irvan_Cahya_Nugraha_CV.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-surface border border-outline-variant rounded-xl shadow-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
              Curriculum Vitae · Summary Sheet
            </span>
            <h2 id="cv-modal-title" className="font-display text-2xl font-bold text-on-surface">
              Irvan Cahya Nugraha
            </h2>
            <p className="font-mono text-xs text-on-surface-variant mt-1">
              Klaten, Jawa Tengah · irvancahya.dev@gmail.com · @Cahya815
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume"
            className="w-9 h-9 rounded border border-outline-variant bg-surface-container flex items-center justify-center text-on-surface hover:border-primary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-5 text-sm">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-secondary font-bold mb-2">
              Education
            </h3>
            <div className="p-4 bg-surface-container-low border border-outline-variant rounded-lg">
              <div className="flex flex-wrap justify-between gap-2 font-semibold text-on-surface">
                <span>Universitas Teknologi Digital Yogyakarta (UTDI)</span>
                <span className="font-mono text-xs text-primary">2022 — Present</span>
              </div>
              <p className="text-on-surface-variant mt-1">
                Bachelor of Computer Science (Informatics) · Semester 5 · GPA 3.82 / 4.0
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-secondary font-bold mb-2">
              Selected Experience
            </h3>
            <div className="space-y-3">
              <div className="p-4 bg-surface-container-low border border-outline-variant rounded-lg">
                <div className="flex flex-wrap justify-between gap-2 font-semibold text-on-surface">
                  <span>Backend Engineering Intern / Freelance Builder</span>
                  <span className="font-mono text-xs text-secondary">2024</span>
                </div>
                <p className="text-on-surface-variant mt-1 leading-relaxed">
                  Built modular webhook aggregators, resilient REST APIs in Go &amp; Node.js,
                  Dockerized services, and automated GitHub Actions CI/CD pipelines.
                </p>
              </div>
              <div className="p-4 bg-surface-container-low border border-outline-variant rounded-lg">
                <div className="flex flex-wrap justify-between gap-2 font-semibold text-on-surface">
                  <span>Campus Tech Club Core Member — Mentorship Lead</span>
                  <span className="font-mono text-xs text-secondary">2023 — 2024</span>
                </div>
                <p className="text-on-surface-variant mt-1 leading-relaxed">
                  Organized weekly peer coding clinics on Git branching, Linux shell proficiency,
                  and strict TypeScript patterns.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-secondary font-bold mb-2">
              Core Engineering Stack
            </h3>
            <p className="text-on-surface-variant leading-relaxed">
              Azure Cloud (SWA, Functions, Container Apps) · Bicep IaC · Go (Golang) · TypeScript ·
              Next.js 15 · PostgreSQL (Neon) · Prisma ORM · Redis · Docker · Unity 2D (C# / HLSL)
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
          <a
            href="https://github.com/Cahya815"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:underline"
          >
            <span>GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-surface-container border border-outline-variant rounded font-mono text-xs text-on-surface hover:border-primary cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={downloadPlainCv}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-on-primary rounded font-mono text-xs uppercase tracking-wider hover:bg-primary-container cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV (.txt)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
