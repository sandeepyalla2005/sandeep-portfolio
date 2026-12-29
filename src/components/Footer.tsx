import { ArrowUp, RotateCcw } from 'lucide-react';
import { SITE_META } from '../data/portfolioData';

export default function Footer({
  onNavigate,
  onReplayIntro,
}: {
  onNavigate: (selector: string) => void;
  onReplayIntro?: () => void;
}) {
  return (
    <footer className="border-t border-studio-line bg-studio-surface px-5 py-9 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950 font-display text-xs font-bold text-white">
            {SITE_META.monogram}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">
            {SITE_META.studioName}
          </span>
        </div>

        <p className="text-xs text-ink-500">
          {SITE_META.copyright} Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.
        </p>

        <div className="flex items-center gap-2.5">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              aria-label="Replay opening introduction"
              className="group inline-flex items-center gap-1.5 rounded-full border border-studio-line bg-studio-canvas px-3.5 py-2 text-xs font-medium text-ink-600 transition-colors hover:border-electric-400 hover:text-electric-700"
            >
              <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
              Replay Intro
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('#home')}
            aria-label="Back to top"
            className="group inline-flex items-center gap-1.5 rounded-full border border-studio-lineStrong bg-studio-canvas px-4 py-2 text-xs font-semibold text-ink-950 transition-all hover:-translate-y-0.5 hover:border-electric-500 hover:text-electric-700 hover:shadow-sm"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
