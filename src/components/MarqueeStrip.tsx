const ITEMS = [
  'Skill Sense AI',
  'MetroFlowNet',
  'Visa Approval AI',
  'Adaptive Feature Fusion',
  'RAG & LLMs',
  'Applied Machine Learning',
  'Data Pipelines',
  'Deep Learning',
];

export default function MarqueeStrip() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-obsidian-900/80 py-4 backdrop-blur-sm"
    >
      <div className="flex w-max animate-marquee items-center gap-12">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-12">
            <span
              className={
                idx % 2 === 0
                  ? 'font-display text-sm font-medium uppercase tracking-[0.2em] text-chalk-200'
                  : 'serif-italic text-2xl text-signal-400/90'
              }
            >
              {label}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
          </div>
        ))}
      </div>
    </div>
  );
}
