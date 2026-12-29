import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { JOURNEY_NODES } from '../data/portfolioData';
import { RevealBlock, SectionTag } from '../animations/Reveal';

export default function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 40%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      aria-labelledby="journey-heading"
      className="relative bg-studio-muted/70 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <div className="studio-rule mb-16" aria-hidden="true" />

        <RevealBlock className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionTag index="03" label="Experience" accent="lavender" />
            <h2
              id="journey-heading"
              className="font-display text-3xl font-bold leading-[1.03] tracking-[-0.035em] text-ink-950 sm:text-5xl"
            >
              Every builder has <span className="text-electric-600">a story.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-600">
            Academic foundations, product prototypes, and verified milestones—with an
            open slot ready for future roles.
          </p>
        </RevealBlock>

        <div ref={containerRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Base timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-studio-lineStrong/70 sm:left-4"
          />
          {/* Animated scroll-driven electric blue line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top center' }}
            className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-gradient-to-b from-electric-600 to-lavender-500 sm:left-4"
          />

          <div className="space-y-6">
            {JOURNEY_NODES.map((node, idx) => (
              <motion.article
                key={node.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
                className="relative"
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 bg-studio-surface sm:-left-[37px] ${
                    node.isEditablePlaceholder
                      ? 'border-lavender-500'
                      : 'border-electric-600'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      node.isEditablePlaceholder ? 'bg-lavender-500' : 'bg-electric-600'
                    }`}
                  />
                </span>

                <div
                  className={`rounded-2xl p-6 ${
                    node.isEditablePlaceholder
                      ? 'border border-dashed border-lavender-300 bg-lavender-50/40'
                      : 'studio-panel studio-panel-hover'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-electric-700">
                        {node.step}
                      </span>
                      <span className="rounded-full bg-studio-muted px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-600">
                        {node.period}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-400">
                      {node.type}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-ink-950">
                    {node.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-electric-700">
                    {node.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">
                    {node.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {node.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-studio-line bg-studio-canvas px-2.5 py-0.5 font-mono text-[10.5px] text-ink-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
