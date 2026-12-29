import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import {
  MetroFlowWorkspaceSVG,
  SkillSenseWorkspaceSVG,
  VisaDashboardSVG,
} from './ProjectVisuals';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNotice: (message: string) => void;
}

export default function ProjectDetailModal({
  project,
  onClose,
  onNotice,
}: ProjectDetailModalProps) {
  const [activeShot, setActiveShot] = useState(0);

  useEffect(() => {
    setActiveShot(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const handleLink = (url: string, label: string) => {
    if (!url) {
      onNotice(
        `${label} URL for "${project?.title}" is not configured yet. Add the verified link in src/data/portfolioData.ts.`
      );
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/55 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[1.8rem] border border-studio-line bg-studio-surface shadow-[0_32px_90px_-20px_rgba(17,19,24,0.35)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="sticky float-right right-4 top-4 z-10 mr-4 mt-4 flex h-10 w-10 items-center justify-center rounded-full border border-studio-line bg-studio-surface text-ink-950 shadow-sm transition-colors hover:border-electric-500 hover:text-electric-600"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="clear-both p-6 pt-2 sm:p-8 sm:pt-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${
                    project.accent === 'lavender'
                      ? 'bg-lavender-50 text-lavender-600 ring-1 ring-lavender-200'
                      : 'bg-electric-50 text-electric-700 ring-1 ring-electric-200'
                  }`}
                >
                  PROJECT {project.index}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500">
                  {project.category}
                </span>
              </div>

              <h3
                id="modal-project-title"
                className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-ink-950 sm:text-4xl"
              >
                {project.title}
              </h3>

              {/* Screenshot / SVG preview */}
              <div className="mt-6">
                <div className="overflow-hidden rounded-2xl border border-studio-line bg-studio-muted">
                  {project.screenshots.length > 0 ? (
                    <img
                      src={project.screenshots[activeShot]?.src}
                      alt={project.screenshots[activeShot]?.caption || project.title}
                      className="max-h-[420px] w-full bg-white object-contain"
                    />
                  ) : project.thumbnailType === 'skill-sense' ? (
                    <SkillSenseWorkspaceSVG />
                  ) : project.thumbnailType === 'visa' ? (
                    <VisaDashboardSVG />
                  ) : (
                    <MetroFlowWorkspaceSVG />
                  )}
                </div>

                {project.screenshots.length > 0 && (
                  <div className="mt-3 flex flex-col gap-3">
                    <p className="text-xs text-ink-600">
                      {project.screenshots[activeShot]?.caption}
                    </p>
                    {project.screenshots.length > 1 && (
                      <div className="flex flex-wrap gap-2">
                        {project.screenshots.map((shot, idx) => (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => setActiveShot(idx)}
                            className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-all ${
                              activeShot === idx
                                ? 'border-electric-500 bg-electric-50 text-electric-700'
                                : 'border-studio-line bg-studio-canvas text-ink-600 hover:border-ink-300 hover:text-ink-950'
                            }`}
                          >
                            {shot.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Structured Brief Grid */}
              <div className="mt-8 grid gap-5 border-t border-studio-line pt-6 md:grid-cols-2">
                <div className="rounded-2xl border border-studio-line bg-studio-canvas p-5">
                  <h4 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-500">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-800">{project.problem}</p>
                </div>
                <div className="rounded-2xl border border-studio-line bg-studio-canvas p-5">
                  <h4 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-500">
                    Objective
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-800">{project.objective}</p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-electric-200 bg-electric-50/50 p-5">
                <h4 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-electric-700">
                  System Architecture
                </h4>
                <p className="mt-2 font-mono text-xs leading-relaxed text-ink-800">
                  {project.architectureSummary}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-500">
                  Key Highlights
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-ink-800">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-500">
                  My Contribution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-800">
                  {project.contribution}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-500">
                  Technologies
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-studio-line bg-studio-muted px-3 py-1 font-mono text-xs font-medium text-ink-950"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.note && (
                <p className="mt-6 rounded-xl border border-studio-line bg-studio-canvas px-4 py-3 text-xs text-ink-600">
                  {project.note}
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-studio-line pt-6">
                <button
                  type="button"
                  onClick={() => handleLink(project.githubUrl, 'GitHub')}
                  className="inline-flex items-center gap-2 rounded-full border border-studio-lineStrong bg-studio-surface px-5 py-2.5 text-xs font-semibold text-ink-950 transition-colors hover:border-electric-500"
                >
                  <Github className="h-4 w-4" />
                  {project.githubUrl ? 'GitHub Repository' : 'GitHub Repository (Unset)'}
                </button>
                <button
                  type="button"
                  onClick={() => handleLink(project.liveUrl, 'Live Demo')}
                  className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-electric-600"
                >
                  <ExternalLink className="h-4 w-4" />
                  {project.liveUrl ? 'Open Live Demonstration' : 'Live Demo (Unset)'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
