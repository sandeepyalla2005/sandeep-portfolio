import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Sliders, X } from 'lucide-react';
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

const SKILL_SANDBOX_OPTIONS = [
  { id: 'python', label: 'Python', rec: 'Feature Engineering & Scikit-learn Pipelines' },
  { id: 'ml', label: 'Machine Learning', rec: 'Cross-Validation & Hyperparameter Tuning' },
  { id: 'sql', label: 'SQL', rec: 'Relational Data Cleaning & Query Optimization' },
  { id: 'react', label: 'React', rec: 'Interactive ML Dashboards & REST Integration' },
  { id: 'docker', label: 'Docker', rec: 'Containerized Model Inference & CI/CD' },
] as const;

const VISA_STAGES = [
  { id: 'docs', label: 'Automated Document Verification', detail: 'Schema & attachment check passed' },
  { id: 'valid', label: 'Streamlined Data Validation', detail: '+30% data accuracy consistency rule' },
  { id: 'track', label: 'Real-Time Status Tracking', detail: '50–60% faster processing pipeline' },
] as const;

const METRO_ROUTES = [
  { id: 'r1', route: 'Central Station → Tech Park', temporal: '08:30 AM Peak', spatial: 'Interchange Hub', flow: 'High Demand' },
  { id: 'r2', route: 'Airport Terminal → City Junction', temporal: '02:15 PM Midday', spatial: 'Express Corridor', flow: 'Steady Flow' },
  { id: 'r3', route: 'University Campus → Downtown', temporal: '06:00 PM Evening', spatial: 'Multi-Line Node', flow: 'Surge Window' },
] as const;

function ProjectInteractiveSandbox({ projectId }: { projectId: ProjectItem['id'] }) {
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['python', 'ml']);
  const [activeVisaIds, setActiveVisaIds] = useState<string[]>(['docs', 'valid', 'track']);
  const [routeId, setRouteId] = useState<string>('r1');

  if (projectId === 'skill-sense-ai') {
    const toggleSkill = (id: string) => {
      setSelectedSkills((prev) =>
        prev.includes(id) ? (prev.length > 1 ? prev.filter((s) => s !== id) : prev) : [...prev, id]
      );
    };
    const activeRecs = SKILL_SANDBOX_OPTIONS.filter((o) => selectedSkills.includes(o.id));

    return (
      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-electric-700">
            Interactive UI Preview · Skill Sense AI
          </p>
          <span className="rounded-full bg-electric-50 px-2.5 py-0.5 font-mono text-[9.5px] text-electric-700">
            Client-side simulation
          </span>
        </div>
        <p className="text-xs text-ink-600">
          Select skills below to preview how the structured pipeline maps inputs to recommendations:
        </p>
        <div className="flex flex-wrap gap-2">
          {SKILL_SANDBOX_OPTIONS.map((opt) => {
            const on = selectedSkills.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggleSkill(opt.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  on
                    ? 'border-electric-600 bg-ink-950 text-white'
                    : 'border-studio-line bg-studio-surface text-ink-700 hover:border-electric-400'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        <div className="space-y-2 rounded-xl border border-studio-line bg-studio-surface p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-500">
            Recommended Next Focus ({activeRecs.length} matched)
          </p>
          {activeRecs.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2.5 text-xs font-medium text-ink-950"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-electric-600" />
              <span>{item.rec}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === 'visa-ai') {
    const toggleStage = (id: string) => {
      setActiveVisaIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    };

    return (
      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-lavender-600">
            Interactive Workflow Preview · Visa Automation
          </p>
          <span className="rounded-full bg-lavender-50 px-2.5 py-0.5 font-mono text-[9.5px] text-lavender-600">
            {activeVisaIds.length} / {VISA_STAGES.length} checks active
          </span>
        </div>
        <div className="space-y-2.5">
          {VISA_STAGES.map((stage) => {
            const on = activeVisaIds.includes(stage.id);
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => toggleStage(stage.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                  on
                    ? 'border-electric-300 bg-electric-50/70 text-ink-950'
                    : 'border-studio-line bg-studio-surface text-ink-500'
                }`}
              >
                <div>
                  <p className="text-xs font-bold">{stage.label}</p>
                  <p className="mt-0.5 font-mono text-[10px]">{stage.detail}</p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-semibold ${
                    on ? 'bg-electric-600 text-white' : 'bg-studio-muted text-ink-500'
                  }`}
                >
                  {on ? 'ACTIVE' : 'OFF'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const activeRoute = METRO_ROUTES.find((r) => r.id === routeId) ?? METRO_ROUTES[0];
  return (
    <div className="space-y-4 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-electric-700">
          Interactive OD Pair Preview · MetroFlowNet
        </p>
        <span className="rounded-full bg-electric-50 px-2.5 py-0.5 font-mono text-[9.5px] text-electric-700">
          Adaptive Feature Fusion
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {METRO_ROUTES.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRouteId(r.id)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
              r.id === routeId
                ? 'border-electric-600 bg-ink-950 text-white'
                : 'border-studio-line bg-studio-surface text-ink-700 hover:border-electric-400'
            }`}
          >
            {r.route}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-studio-line bg-studio-surface p-3.5">
          <p className="font-mono text-[9.5px] uppercase text-ink-400">Temporal Feature</p>
          <p className="mt-1 text-xs font-bold text-ink-950">{activeRoute.temporal}</p>
        </div>
        <div className="rounded-xl border border-studio-line bg-studio-surface p-3.5">
          <p className="font-mono text-[9.5px] uppercase text-ink-400">Spatial Feature</p>
          <p className="mt-1 text-xs font-bold text-ink-950">{activeRoute.spatial}</p>
        </div>
        <div className="rounded-xl border border-electric-200 bg-electric-50/70 p-3.5">
          <p className="font-mono text-[9.5px] uppercase text-electric-700">Fused OD Signal</p>
          <p className="mt-1 text-xs font-bold text-electric-700">{activeRoute.flow}</p>
        </div>
      </div>
    </div>
  );
}

export default function ProjectDetailModal({
  project,
  onClose,
  onNotice,
}: ProjectDetailModalProps) {
  const [activeShot, setActiveShot] = useState(0);
  const [mode, setMode] = useState<'diagram' | 'sandbox'>('diagram');

  useEffect(() => {
    setActiveShot(0);
    setMode('diagram');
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
              <div className="flex flex-wrap items-center justify-between gap-3">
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

                {/* Visual / Interactive Sandbox toggle */}
                <div className="inline-flex rounded-full border border-studio-line bg-studio-muted p-0.5">
                  <button
                    type="button"
                    onClick={() => setMode('diagram')}
                    className={`rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold transition-colors ${
                      mode === 'diagram'
                        ? 'bg-studio-surface text-electric-700 shadow-sm'
                        : 'text-ink-600 hover:text-ink-950'
                    }`}
                  >
                    Visual Diagram
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('sandbox')}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold transition-colors ${
                      mode === 'sandbox'
                        ? 'bg-studio-surface text-electric-700 shadow-sm'
                        : 'text-ink-600 hover:text-ink-950'
                    }`}
                  >
                    <Sliders className="h-3 w-3" />
                    Interactive Preview
                  </button>
                </div>
              </div>

              <h3
                id="modal-project-title"
                className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-ink-950 sm:text-4xl"
              >
                {project.title}
              </h3>

              {/* Screenshot / SVG preview OR Interactive Sandbox */}
              <div className="mt-6">
                <div className="overflow-hidden rounded-2xl border border-studio-line bg-studio-muted">
                  {mode === 'sandbox' ? (
                    <ProjectInteractiveSandbox projectId={project.id} />
                  ) : project.screenshots.length > 0 ? (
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

                {mode === 'diagram' && project.screenshots.length > 0 && (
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
