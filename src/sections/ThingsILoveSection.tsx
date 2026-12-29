import { motion } from 'framer-motion';
import { THINGS_I_LOVE } from '../data/portfolioData';
import { RevealBlock, SectionTag } from '../animations/Reveal';

function LoveVisual({ id }: { id: string }) {
  if (id === 'designing') {
    return (
      <svg viewBox="0 0 180 110" className="h-24 w-full" fill="none" aria-hidden="true">
        <rect x="14" y="14" width="152" height="82" rx="12" fill="#FAF9F7" stroke="#E2E0D8" strokeWidth="1.2" />
        <rect x="28" y="28" width="52" height="54" rx="8" fill="#EFF4FF" stroke="#BFDBFE" />
        <rect x="92" y="28" width="60" height="22" rx="6" fill="#FFFFFF" stroke="#E2E0D8" />
        <rect x="92" y="58" width="60" height="24" rx="6" fill="#F5F3FF" stroke="#DDD6FE" />
        <circle cx="54" cy="55" r="11" fill="#2563EB" fillOpacity="0.85" />
      </svg>
    );
  }
  if (id === 'developing') {
    return (
      <svg viewBox="0 0 180 110" className="h-24 w-full" fill="none" aria-hidden="true">
        <rect x="14" y="14" width="152" height="82" rx="12" fill="#111318" />
        <circle cx="32" cy="30" r="3" fill="#60A5FA" />
        <circle cx="44" cy="30" r="3" fill="#A78BFA" />
        <line x1="28" y1="48" x2="96" y2="48" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
        <line x1="40" y1="62" x2="128" y2="62" stroke="#E2E0D8" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
        <line x1="40" y1="76" x2="108" y2="76" stroke="#A78BFA" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 110" className="h-24 w-full" fill="none" aria-hidden="true">
      <circle cx="44" cy="32" r="8" fill="#EFF4FF" stroke="#2563EB" strokeWidth="1.5" />
      <circle cx="44" cy="78" r="8" fill="#EFF4FF" stroke="#2563EB" strokeWidth="1.5" />
      <circle cx="92" cy="55" r="12" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.8" />
      <circle cx="140" cy="34" r="8" fill="#111318" />
      <circle cx="140" cy="76" r="8" fill="#2563EB" />
      <g stroke="#94A3B8" strokeWidth="1.3">
        <line x1="52" y1="32" x2="80" y2="52" />
        <line x1="52" y1="78" x2="80" y2="58" />
        <line x1="104" y1="52" x2="132" y2="36" />
        <line x1="104" y1="58" x2="132" y2="74" />
      </g>
    </svg>
  );
}

export default function ThingsILoveSection() {
  return (
    <section
      id="love"
      aria-labelledby="love-heading"
      className="relative bg-studio-muted/70 px-5 py-24 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <RevealBlock className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionTag index="02" label="Things I Love" accent="lavender" />
            <h2
              id="love-heading"
              className="font-display text-3xl font-bold leading-[1.03] tracking-[-0.035em] text-ink-950 sm:text-5xl"
            >
              Craft, systems &amp; <span className="text-electric-600">intelligence.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-600">
            The three disciplines I keep returning to every time I start a new build.
          </p>
        </RevealBlock>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {THINGS_I_LOVE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="studio-panel studio-panel-hover flex flex-col justify-between rounded-[1.75rem] p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                      item.accent === 'lavender'
                        ? 'bg-lavender-50 text-lavender-600 ring-1 ring-lavender-200'
                        : 'bg-electric-50 text-electric-700 ring-1 ring-electric-200'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">
                    {item.subtitle}
                  </span>
                </div>

                <div className="mb-5 overflow-hidden rounded-2xl border border-studio-line bg-white p-2">
                  <LoveVisual id={item.id} />
                </div>

                <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-ink-950">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
