import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { RevealBlock, SectionTag } from '../animations/Reveal';
import {
  MetroFlowWorkspaceSVG,
  SkillSenseWorkspaceSVG,
  VisaDashboardSVG,
} from '../components/ProjectVisuals';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onNotice: (message: string) => void;
}

function ProjectTiltFrame({
  children,
  onClick,
  className = '',
}: {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      initial={reduced ? undefined : { opacity: 0, clipPath: 'inset(8% 0% 0% 0% round 1rem)' }}
      whileInView={reduced ? undefined : { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 1rem)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={reduced ? undefined : { perspective: 1000, rotateX, rotateY }}
      className={`cursor-pointer ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function ProjectsSection({
  onSelectProject,
  onNotice,
}: ProjectsSectionProps) {
  const handleExternal = (
    e: React.MouseEvent,
    url: string,
    project: ProjectItem,
    label: string
  ) => {
    e.stopPropagation();
    if (!url) {
      onNotice(
        `${label} URL for "${project.title}" is not set yet. Add your verified link in src/data/portfolioData.ts.`
      );
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="studio-rule mb-16" aria-hidden="true" />

        <RevealBlock className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionTag index="02" label="Work" />
            <h2
              id="projects-heading"
              className="font-display text-3xl font-bold leading-[1.03] tracking-[-0.035em] text-ink-950 sm:text-5xl"
            >
              Applied AI &amp; <span className="text-electric-600">ML builds.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-600">
            Three end-to-end projects directly from my resume covering skill analysis,
            visa approval prediction, and adaptive metro passenger flow forecasting.
          </p>
        </RevealBlock>

        <div className="mt-14 space-y-10 lg:space-y-14">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                className="group studio-panel studio-panel-hover relative overflow-hidden rounded-[1.85rem] p-5 sm:p-8 lg:p-10"
              >
                {/* Top Meta Row */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-studio-line pb-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`inline-flex h-6 items-center rounded-full px-2.5 font-mono text-[10.5px] font-semibold ${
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
                  <span className="font-mono text-[10.5px] text-ink-400">
                    Click preview for architecture brief
                  </span>
                </div>

                <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
                  <ProjectTiltFrame
                    onClick={() => onSelectProject(project)}
                    className={isReversed ? 'lg:order-2' : 'lg:order-1'}
                  >
                    <div className="overflow-hidden rounded-2xl border border-studio-line bg-white">
                      {project.thumbnailType === 'skill-sense' ? (
                        <SkillSenseWorkspaceSVG />
                      ) : project.thumbnailType === 'visa' ? (
                        <VisaDashboardSVG />
                      ) : (
                        <MetroFlowWorkspaceSVG />
                      )}
                    </div>
                  </ProjectTiltFrame>

                  <div className={isReversed ? 'lg:order-1' : 'lg:order-2'}>
                    <motion.h3
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-ink-950 sm:text-3xl"
                    >
                      {project.title}
                    </motion.h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
                      {project.shortIntro}
                    </p>

                    {/* Verified Resume Metric Callouts */}
                    {project.metrics.length > 0 && (
                      <div className="mt-5 grid grid-cols-3 gap-2.5">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-studio-line bg-studio-canvas px-3 py-2.5"
                          >
                            <p
                              className={`font-display text-lg font-bold tracking-tight sm:text-xl ${
                                project.accent === 'lavender'
                                  ? 'text-lavender-600'
                                  : 'text-electric-600'
                              }`}
                            >
                              {metric.value}
                            </p>
                            <p className="mt-0.5 truncate font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-500">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="mt-4 space-y-2.5 rounded-2xl border border-studio-line bg-studio-canvas p-4">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-ink-800"
                        >
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                              project.accent === 'lavender'
                                ? 'bg-lavender-500'
                                : 'bg-electric-600'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, tIdx) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, y: 8, scale: 0.94 }}
                          whileInView={{ opacity: 1, y: 0, scale: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.32, delay: tIdx * 0.045 }}
                          className="rounded-full border border-studio-line bg-studio-muted px-3 py-1 font-mono text-[11px] font-medium text-ink-800"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink-950 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-electric-600"
                      >
                        View Full Brief
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleExternal(e, project.githubUrl, project, 'GitHub')}
                        className="inline-flex items-center gap-1.5 rounded-full border border-studio-lineStrong bg-studio-surface px-4 py-2.5 text-xs font-semibold text-ink-950 transition-colors hover:border-electric-500"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleExternal(e, project.liveUrl, project, 'Live Demo')}
                        className="inline-flex items-center gap-1.5 rounded-full border border-studio-lineStrong bg-studio-surface px-4 py-2.5 text-xs font-semibold text-ink-950 transition-colors hover:border-electric-500"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
