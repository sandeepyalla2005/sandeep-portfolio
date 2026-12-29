import { motion } from 'framer-motion';
import { INTRO_STATEMENT } from '../data/portfolioData';
import { RevealBlock, SectionTag } from '../animations/Reveal';

export default function IntroSection() {
  return (
    <section
      id="intro"
      aria-labelledby="intro-heading"
      className="relative bg-studio-surface px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="studio-rule mb-16" aria-hidden="true" />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <RevealBlock>
            <SectionTag index="01" label={INTRO_STATEMENT.eyebrow} />
            <h2
              id="intro-heading"
              className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.035em] text-ink-950 sm:text-5xl lg:text-[3.4rem]"
            >
              {INTRO_STATEMENT.lead}
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.08}>
            <p className="text-[15.5px] leading-[1.8] text-ink-600 sm:text-base">
              {INTRO_STATEMENT.body}
            </p>
          </RevealBlock>
        </div>

        <div className="mt-14 grid gap-5 border-t border-studio-line pt-10 md:grid-cols-3">
          {INTRO_STATEMENT.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex flex-col gap-2 pr-4"
            >
              <span className="font-mono text-xs font-semibold text-electric-600">
                {pillar.index}
              </span>
              <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-ink-950">
                {pillar.label}
              </h3>
              <p className="text-sm leading-relaxed text-ink-600">{pillar.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
