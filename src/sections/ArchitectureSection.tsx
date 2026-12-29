import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cpu, Info } from 'lucide-react';
import { ARCHITECTURE_PROJECTS, ArchStageId } from '../data/portfolioData';
import { RevealBlock, SectionTag } from '../animations/Reveal';

const STAGE_POSITIONS: Record<ArchStageId, { x: number; y: number }> = {
  input: { x: 24, y: 24 },
  frontend: { x: 256, y: 24 },
  backend: { x: 488, y: 24 },
  ai: { x: 488, y: 170 },
  database: { x: 256, y: 170 },
  output: { x: 24, y: 170 },
};

const NODE_W = 196;
const NODE_H = 92;

export default function ArchitectureSection() {
  const [activeProjIdx, setActiveProjIdx] = useState(0);
  const [activeStage, setActiveStage] = useState<ArchStageId>('ai');

  const currentProject = ARCHITECTURE_PROJECTS[activeProjIdx];
  const selectedLayer =
    currentProject.layers.find((l) => l.stageId === activeStage) ??
    currentProject.layers[0];

  const handleProjectSwitch = (idx: number) => {
    setActiveProjIdx(idx);
    setActiveStage('ai');
  };

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="relative bg-studio-muted/70 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="studio-rule mb-16" aria-hidden="true" />

        <RevealBlock className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionTag index="07" label="Technical Architecture" accent="lavender" />
            <h2
              id="architecture-heading"
              className="font-display text-3xl font-bold leading-[1.03] tracking-[-0.035em] text-ink-950 sm:text-5xl"
            >
              Behind the <span className="text-electric-600">intelligence.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-600">
            Select a product and hover or click any system layer to inspect how user
            inputs travel through interfaces, APIs, models, storage, and outputs.
          </p>
        </RevealBlock>

        {/* Project Switcher Tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {ARCHITECTURE_PROJECTS.map((proj, idx) => {
            const active = idx === activeProjIdx;
            return (
              <button
                key={proj.projectId}
                type="button"
                onClick={() => handleProjectSwitch(idx)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-electric-600 bg-ink-950 text-white shadow-sm'
                    : 'border-studio-line bg-studio-surface text-ink-600 hover:border-electric-300 hover:text-ink-950'
                }`}
              >
                0{idx + 1}. {proj.projectName}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          {/* Interactive SVG Architecture Flow */}
          <div className="studio-panel rounded-[1.75rem] p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-studio-line pb-3">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-500">
                System Data Flow · {currentProject.projectName}
              </p>
              <span className="font-mono text-[10px] text-electric-600">
                Hover / click nodes
              </span>
            </div>

            <div className="overflow-x-auto">
              <svg
                viewBox="0 0 708 286"
                className="w-full min-w-[600px]"
                fill="none"
                role="img"
                aria-label={`Technical architecture diagram for ${currentProject.projectName}`}
              >
                <defs>
                  <marker
                    id="arrow-blue"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M0 1 L10 5 L0 9 z" fill="#2563EB" />
                  </marker>
                  <marker
                    id="arrow-lavender"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M0 1 L10 5 L0 9 z" fill="#7C3AED" />
                  </marker>
                </defs>

                {/* Flow Connectors (snake loop: input -> frontend -> backend -> ai -> database -> output) */}
                <line x1="220" y1="70" x2="252" y2="70" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrow-blue)" />
                <line x1="452" y1="70" x2="484" y2="70" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrow-blue)" />
                <line x1="586" y1="116" x2="586" y2="165" stroke="#7C3AED" strokeWidth="2" markerEnd="url(#arrow-lavender)" />
                <line x1="488" y1="216" x2="456" y2="216" stroke="#7C3AED" strokeWidth="2" markerEnd="url(#arrow-lavender)" />
                <line x1="256" y1="216" x2="224" y2="216" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrow-blue)" />

                {/* Subtle directional label */}
                <text x="238" y="61" textAnchor="middle" fill="#646B7D" fontFamily="JetBrains Mono, monospace" fontSize="8">
                  1→2
                </text>
                <text x="470" y="61" textAnchor="middle" fill="#646B7D" fontFamily="JetBrains Mono, monospace" fontSize="8">
                  2→3
                </text>
                <text x="606" y="144" fill="#646B7D" fontFamily="JetBrains Mono, monospace" fontSize="8">
                  3→4
                </text>
                <text x="470" y="207" textAnchor="middle" fill="#646B7D" fontFamily="JetBrains Mono, monospace" fontSize="8">
                  4→5
                </text>
                <text x="238" y="207" textAnchor="middle" fill="#646B7D" fontFamily="JetBrains Mono, monospace" fontSize="8">
                  5→6
                </text>

                {currentProject.layers.map((layer) => {
                  const pos = STAGE_POSITIONS[layer.stageId];
                  const isActive = activeStage === layer.stageId;
                  const isAI = layer.stageId === 'ai';

                  const stroke = isActive
                    ? isAI
                      ? '#7C3AED'
                      : '#2563EB'
                    : '#E2E0D8';
                  const fill = isActive
                    ? isAI
                      ? '#F5F3FF'
                      : '#EFF4FF'
                    : '#FFFFFF';

                  return (
                    <g
                      key={layer.stageId}
                      transform={`translate(${pos.x}, ${pos.y})`}
                      onMouseEnter={() => setActiveStage(layer.stageId)}
                      onClick={() => setActiveStage(layer.stageId)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveStage(layer.stageId);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      <rect
                        width={NODE_W}
                        height={NODE_H}
                        rx="14"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isActive ? '2' : '1.2'}
                      />
                      <circle
                        cx="18"
                        cy="22"
                        r="4"
                        fill={isAI ? '#7C3AED' : '#2563EB'}
                      />
                      <text
                        x="28"
                        y="25.5"
                        fill={isAI ? '#7C3AED' : '#1D4ED8'}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="8.5"
                        fontWeight="700"
                        letterSpacing="0.06em"
                      >
                        {layer.stageLabel}
                      </text>
                      <text
                        x="14"
                        y="50"
                        fill="#111318"
                        fontFamily="Space Grotesk, sans-serif"
                        fontSize="12"
                        fontWeight="700"
                      >
                        {layer.componentName.length > 25
                          ? `${layer.componentName.slice(0, 24)}…`
                          : layer.componentName}
                      </text>
                      <text
                        x="14"
                        y="72"
                        fill="#646B7D"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="9"
                      >
                        {layer.technology}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <p className="mt-4 border-t border-studio-line pt-3 text-xs leading-relaxed text-ink-600">
              {currentProject.summary}
            </p>
          </div>

          {/* Live Layer Inspector Panel */}
          <div className="studio-panel rounded-[1.75rem] p-6">
            <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-electric-600">
              <Cpu className="h-3.5 w-3.5" />
              Component Inspector
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentProject.projectId}-${selectedLayer.stageId}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-4"
              >
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                    selectedLayer.stageId === 'ai'
                      ? 'bg-lavender-50 text-lavender-600 ring-1 ring-lavender-200'
                      : 'bg-electric-50 text-electric-700 ring-1 ring-electric-200'
                  }`}
                >
                  {selectedLayer.stageLabel}
                </span>

                <h3 className="mt-3 font-display text-xl font-bold leading-snug text-ink-950">
                  {selectedLayer.componentName}
                </h3>

                <dl className="mt-5 space-y-4 border-t border-studio-line pt-4 text-sm">
                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-400">
                      Purpose
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ink-800">
                      {selectedLayer.purpose}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-400">
                      Technology
                    </dt>
                    <dd className="mt-1 inline-flex rounded-lg border border-studio-line bg-studio-canvas px-2.5 py-1 font-mono text-xs font-medium text-ink-950">
                      {selectedLayer.technology}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-400">
                      Related Project
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-electric-700">
                      {currentProject.projectName}
                    </dd>
                  </div>
                  <div className="flex items-start gap-2 rounded-xl border border-studio-line bg-studio-canvas p-3 text-xs leading-relaxed text-ink-600">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-electric-600" />
                    <span>{selectedLayer.detail}</span>
                  </div>
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
