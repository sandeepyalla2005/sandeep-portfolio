import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Link2 } from 'lucide-react';
import {
  PROJECTS,
  ProjectItem,
  SKILL_CATEGORIES,
  SKILLS,
  SkillItem,
} from '../data/portfolioData';
import { RevealBlock, SectionTag } from '../animations/Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SkillsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

interface ConnectionLine {
  id: string;
  d: string;
}

export default function SkillsSection({ onSelectProject }: SkillsSectionProps) {
  const reduced = useReducedMotion();
  const [activeSkill, setActiveSkill] = useState<SkillItem>(
    SKILLS.find((s) => s.id === 'python') ?? SKILLS[0]
  );
  const gridRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [lines, setLines] = useState<ConnectionLine[]>([]);

  const projectMap = useMemo(() => {
    const map: Record<string, ProjectItem> = {};
    PROJECTS.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, []);

  const relatedProjects = activeSkill.projectIds
    .map((id) => projectMap[id])
    .filter((p): p is ProjectItem => Boolean(p));

  const relatedSkillIds = useMemo(() => {
    const ids = new Set<string>();
    if (activeSkill.projectIds.length === 0) return ids;
    SKILLS.forEach((skill) => {
      if (skill.id === activeSkill.id) return;
      if (skill.projectIds.some((pid) => activeSkill.projectIds.includes(pid))) {
        ids.add(skill.id);
      }
    });
    return ids;
  }, [activeSkill]);

  const recomputeLines = useCallback(() => {
    if (reduced || !gridRef.current || relatedSkillIds.size === 0) {
      setLines([]);
      return;
    }
    const containerRect = gridRef.current.getBoundingClientRect();
    const srcEl = pillRefs.current[activeSkill.id];
    if (!srcEl) {
      setLines([]);
      return;
    }
    const srcRect = srcEl.getBoundingClientRect();
    const x1 = srcRect.left - containerRect.left + srcRect.width / 2;
    const y1 = srcRect.top - containerRect.top + srcRect.height / 2;

    const nextLines: ConnectionLine[] = [];
    // Cap visible lines slightly for crisp legibility on dense clusters
    Array.from(relatedSkillIds)
      .slice(0, 8)
      .forEach((rid) => {
        const destEl = pillRefs.current[rid];
        if (!destEl) return;
        const destRect = destEl.getBoundingClientRect();
        const x2 = destRect.left - containerRect.left + destRect.width / 2;
        const y2 = destRect.top - containerRect.top + destRect.height / 2;
        const cx = (x1 + x2) / 2;
        const cy = (y1 + y2) / 2 - Math.min(28, Math.abs(x2 - x1) * 0.14);
        nextLines.push({
          id: `${activeSkill.id}-${rid}`,
          d: `M${x1.toFixed(1)},${y1.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`,
        });
      });

    setLines(nextLines);
  }, [activeSkill.id, reduced, relatedSkillIds]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(recomputeLines);
    window.addEventListener('resize', recomputeLines, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', recomputeLines);
    };
  }, [recomputeLines]);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="studio-rule mb-16" aria-hidden="true" />

        <RevealBlock className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionTag index="04" label="Skills" />
            <h2
              id="skills-heading"
              className="font-display text-3xl font-bold leading-[1.03] tracking-[-0.035em] text-ink-950 sm:text-5xl"
            >
              My engineering <span className="text-electric-600">toolkit.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-600">
            Hover or click any technology to animate live connections across related
            skills and trace the real projects where it is used.
          </p>
        </RevealBlock>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          {/* Interactive Technology Map with live animated SVG connectors */}
          <div ref={gridRef} className="relative grid gap-5 sm:grid-cols-2">
            {/* Dynamic SVG connection lines linking related skills */}
            {!reduced && lines.length > 0 && (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full overflow-visible sm:block"
                fill="none"
              >
                {lines.map((line) => (
                  <motion.path
                    key={line.id}
                    d={line.d}
                    stroke="#7C3AED"
                    strokeOpacity="0.34"
                    strokeWidth="1.3"
                    strokeDasharray="5 5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="animate-dash-flow"
                  />
                ))}
              </svg>
            )}

            {SKILL_CATEGORIES.map((category) => {
              const items = SKILLS.filter((s) => s.category === category.id);
              const dotClass =
                category.accent === 'electric'
                  ? 'bg-electric-600'
                  : category.accent === 'lavender'
                    ? 'bg-lavender-500'
                    : 'bg-ink-950';

              return (
                <div
                  key={category.id}
                  className="skill-cat-card relative rounded-2xl border border-studio-line bg-studio-surface p-5 shadow-studio"
                >
                  <div className="mb-3.5 flex items-center justify-between border-b border-studio-line pb-2.5">
                    <h3 className="flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-950">
                      <span className={`h-2 w-2 rounded-full ${dotClass}`} />
                      {category.label}
                    </h3>
                    <span className="font-mono text-[10px] text-ink-400">
                      {items.length}
                    </span>
                  </div>

                  <div className="relative z-20 flex flex-wrap gap-2">
                    {items.map((skill) => {
                      const isActive = activeSkill.id === skill.id;
                      const isRelated = relatedSkillIds.has(skill.id);
                      const linkedCount = skill.projectIds.length;
                      return (
                        <motion.button
                          key={skill.id}
                          ref={(el) => {
                            pillRefs.current[skill.id] = el;
                          }}
                          type="button"
                          onMouseEnter={() => setActiveSkill(skill)}
                          onFocus={() => setActiveSkill(skill)}
                          onClick={() => setActiveSkill(skill)}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.96 }}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                            isActive
                              ? 'border-electric-600 bg-ink-950 text-white shadow-[0_8px_22px_-10px_rgba(37,99,235,0.6)]'
                              : isRelated
                                ? 'border-lavender-300 bg-lavender-50 text-lavender-600 ring-1 ring-lavender-200'
                                : 'border-studio-line bg-studio-canvas text-ink-800 hover:border-electric-300 hover:bg-electric-50 hover:text-electric-700'
                          }`}
                        >
                          <span>{skill.name}</span>
                          {linkedCount > 0 && (
                            <span
                              className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] font-semibold ${
                                isActive
                                  ? 'bg-white/20 text-white'
                                  : isRelated
                                    ? 'bg-lavender-100 text-lavender-600'
                                    : 'bg-studio-muted text-ink-500'
                              }`}
                            >
                              {linkedCount}
                            </span>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Relationship Inspector */}
          <div className="lg:sticky lg:top-24">
            <div className="studio-panel rounded-[1.75rem] p-6">
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-electric-600">
                <Link2 className="h-3.5 w-3.5" />
                Project Relationship Map
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-400">
                    {SKILL_CATEGORIES.find((c) => c.id === activeSkill.category)?.label}
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-bold tracking-[-0.03em] text-ink-950">
                    {activeSkill.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                    {activeSkill.description}
                  </p>

                  <div className="mt-6 border-t border-studio-line pt-5">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-500">
                      Connected Products ({relatedProjects.length})
                      {relatedSkillIds.size > 0 && (
                        <span className="ml-2 text-lavender-600">
                          · {relatedSkillIds.size} linked skills
                        </span>
                      )}
                    </p>

                    {relatedProjects.length > 0 ? (
                      <div className="mt-3 space-y-2">
                        {relatedProjects.map((project) => (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="group flex w-full items-center justify-between rounded-xl border border-studio-line bg-studio-canvas px-4 py-3 text-left transition-colors hover:border-electric-400 hover:bg-electric-50"
                          >
                            <div className="min-w-0 pr-3">
                              <span className="font-mono text-[10px] font-semibold text-electric-700">
                                {project.index}
                              </span>
                              <p className="truncate font-display text-sm font-bold text-ink-950">
                                {project.shortTitle}
                              </p>
                            </div>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric-600" />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 rounded-xl border border-studio-line bg-studio-canvas px-4 py-3 text-xs leading-relaxed text-ink-600">
                        Core foundation skill applied in coursework and practice—not yet
                        tagged on one of the three featured resume projects.
                      </p>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* 3-Node Product Matrix */}
              <div className="mt-6 border-t border-studio-line pt-5">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-500">
                  Project Matrix
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {PROJECTS.map((p) => {
                    const lit = activeSkill.projectIds.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onSelectProject(p)}
                        title={p.title}
                        className={`flex flex-col items-center rounded-xl border py-2.5 font-mono text-[11px] font-bold transition-all ${
                          lit
                            ? 'border-electric-500 bg-electric-50 text-electric-700'
                            : 'border-studio-line bg-studio-canvas text-ink-400 hover:border-ink-300 hover:text-ink-800'
                        }`}
                      >
                        {p.index}
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 rounded-full ${
                            lit ? 'bg-electric-600' : 'bg-studio-lineStrong'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
