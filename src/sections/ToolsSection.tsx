import { motion } from 'framer-motion';
import { BookOpen, Code2, GitBranch, Github, Send } from 'lucide-react';
import { TOOLS } from '../data/portfolioData';
import { RevealBlock, SectionTag } from '../animations/Reveal';

function ToolIcon({ id }: { id: string }) {
  const cls = 'h-6 w-6 stroke-[1.7]';
  switch (id) {
    case 'git':
      return <GitBranch className={`${cls} text-electric-600`} />;
    case 'github':
      return <Github className={`${cls} text-ink-950`} />;
    case 'vscode':
      return <Code2 className={`${cls} text-electric-600`} />;
    case 'postman':
      return <Send className={`${cls} text-lavender-600`} />;
    case 'notebook':
      return <BookOpen className={`${cls} text-electric-600`} />;
    default:
      return <Code2 className={`${cls} text-ink-950`} />;
  }
}

export default function ToolsSection() {
  return (
    <section
      aria-labelledby="tools-heading"
      className="relative bg-studio-surface px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <RevealBlock className="flex flex-col justify-between gap-4 border-t border-studio-line pt-12 md:flex-row md:items-end">
          <div>
            <SectionTag index="05" label="Tools & Technologies" />
            <h2
              id="tools-heading"
              className="font-display text-3xl font-bold tracking-[-0.03em] text-ink-950 sm:text-4xl"
            >
              Daily <span className="text-electric-600">workspace.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-600">
            Core software dock for coding, ML experimentation, UI planning, and API testing.
          </p>
        </RevealBlock>

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {TOOLS.map((tool, idx) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="studio-panel studio-panel-hover flex flex-col items-center rounded-2xl px-4 py-6 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-studio-line bg-studio-canvas">
                <ToolIcon id={tool.id} />
              </div>
              <p className="mt-3 font-display text-sm font-bold text-ink-950">{tool.name}</p>
              <p className="mt-0.5 font-mono text-[10px] text-ink-500">{tool.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
