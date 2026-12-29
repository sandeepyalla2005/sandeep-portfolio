import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Camera, RotateCw } from 'lucide-react';
import { ABOUT_DATA, SITE_META } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Premium interactive Profile Card with subtle 3D tilt, specular border glow,
 * and smooth click-to-flip back specifications. Never fabricates a portrait.
 */
export default function IdentityCard3D() {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => {
      setFlipped((prev) => !prev);
    }, 3000);
    return () => window.clearInterval(id);
  }, [reduced, flipped]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [11, -11]), {
    stiffness: 185,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-11, 11]), {
    stiffness: 185,
    damping: 22,
  });
  const sheenX = useTransform(mouseX, [-0.5, 0.5], ['12%', '88%']);
  const sheenY = useTransform(mouseY, [-0.5, 0.5], ['12%', '88%']);
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(240px circle at ${x} ${y}, rgba(37, 99, 235, 0.14), rgba(124, 58, 237, 0.06) 44%, transparent 72%)`
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="group mx-auto flex w-full max-w-[360px] flex-col items-center">
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="perspective-1200 relative w-full cursor-pointer select-none"
      >
        {/* Subtle refined border glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 -z-10 rounded-[2.1rem] bg-gradient-to-tr from-electric-400/20 via-lavender-400/15 to-electric-200/20 opacity-60 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />

        <motion.div style={reduced ? undefined : { rotateX, rotateY }} className="preserve-3d relative w-full">
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setFlipped((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((prev) => !prev);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={flipped ? 'Flip profile card to front' : 'Flip profile card to back'}
            className="preserve-3d relative aspect-[3/3.8] w-full"
          >
            {/* FRONT FACE */}
            <div className="backface-hidden studio-panel absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-studio-line p-5 transition-all duration-300 group-hover:border-electric-300 group-hover:shadow-[0_26px_60px_-20px_rgba(37,99,235,0.22)]">
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: sheenBg }}
              />

              <div className="relative flex items-center justify-between border-b border-studio-line pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-electric-600 shadow-[0_0_8px_rgba(37,99,235,0.55)]" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-600">
                    STUDIO PROFILE
                  </span>
                </div>
                <span className="font-mono text-[10px] text-ink-400">SY · 026</span>
              </div>

              {/* Real Portrait Slot */}
              <div className="relative my-4 flex flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl border border-studio-line bg-studio-muted">
                {SITE_META.profileImage ? (
                  <img
                    src={SITE_META.profileImage}
                    alt={SITE_META.brandName}
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                ) : (
                  <div className="flex flex-col items-center px-6 text-center">
                    <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-electric-200 bg-electric-50 text-electric-600 shadow-sm">
                      <Camera className="h-6 w-6 stroke-[1.6]" />
                    </div>
                    <p className="font-display text-sm font-bold text-ink-950">
                      Real Photo Slot
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-ink-500">
                      Set <code className="rounded bg-white px-1 py-0.5 text-electric-700">profileImage</code> in{' '}
                      <code className="rounded bg-white px-1 py-0.5">portfolioData.ts</code>
                    </p>
                  </div>
                )}
              </div>

              <div className="relative flex items-end justify-between border-t border-studio-line pt-3">
                <div>
                  <p className="font-display text-base font-bold text-ink-950">
                    {SITE_META.brandName}
                  </p>
                  <p className="font-mono text-[10px] text-ink-500">
                    AI/ML Engineer · Parul Univ.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-electric-50 px-2.5 py-1 font-mono text-[9.5px] font-semibold text-electric-700 ring-1 ring-electric-200">
                  <RotateCw className="h-2.5 w-2.5" />
                  Flip
                </span>
              </div>
            </div>

            {/* BACK FACE */}
            <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-[1.75rem] border border-electric-400/35 bg-ink-950 p-6 text-white shadow-[0_28px_64px_-22px_rgba(37,99,235,0.3)]">
              <div>
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-electric-400">
                    BUILDER SPECS
                  </span>
                  <span className="font-mono text-[10px] text-white/50">2023–2027</span>
                </div>

                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                  Education
                </p>
                <p className="mt-1.5 font-display text-base font-bold leading-snug">
                  {ABOUT_DATA.educationSummary.degree}
                </p>
                <p className="mt-1 text-xs text-white/70">
                  {ABOUT_DATA.educationSummary.institution}
                </p>

                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                  Career Goal
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                  {ABOUT_DATA.careerGoals}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[10px] text-white/60">
                <span>{SITE_META.location}</span>
                <span className="inline-flex items-center gap-1 text-electric-400">
                  <RotateCw className="h-2.5 w-2.5" />
                  Front
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
      <p className="mt-3 font-mono text-[10px] text-ink-400">
        Auto-flips every 3s · Click to flip now
      </p>
    </div>
  );
}
