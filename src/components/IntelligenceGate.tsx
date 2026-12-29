import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  User,
} from 'lucide-react';
import {
  SITE_META,
  SOCIAL_LINKS,
  SocialLink,
} from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from '../animations/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface IntelligenceGateProps {
  onNavigate: (selector: string) => void;
  onDownloadResume: () => void;
  onSocialClick: (link: SocialLink) => void;
}

interface GateParticle {
  angle: number;
  radius: number;
  depth: number;
  speed: number;
  size: number;
  isLavender: boolean;
}

const EXPLORATION_PATHS = [
  {
    id: 'explore-ai',
    index: '01',
    title: 'EXPLORE AI',
    description:
      'Machine Learning, Deep Learning, NLP, RAG, and LLMs mapped across real engineering workflows.',
    target: '#skills',
    accent: 'electric' as const,
    icon: Cpu,
    meta: 'Skills · Architecture',
  },
  {
    id: 'explore-builds',
    index: '02',
    title: 'EXPLORE BUILDS',
    description:
      'Skill Sense AI, AI-Based Visa Approval Prediction System, and MetroFlowNet OD forecasting.',
    target: '#projects',
    accent: 'lavender' as const,
    icon: Layers,
    meta: '3 Resume Projects',
  },
  {
    id: 'meet-sandeep',
    index: '03',
    title: 'MEET SANDEEP',
    description:
      'My background at Parul University, technical interests, certifications, and engineering journey.',
    target: '#about',
    accent: 'ink' as const,
    icon: User,
    meta: 'About · Journey',
  },
] as const;

const FIRST_NAME = 'SANDEEP';
const LAST_NAME = 'YALLA';

/**
 * THE INTELLIGENCE GATE — Opening Experience
 *
 * Phase 1: Signal Initialization (short ~0.95s non-blocking pulse, instant Skip button)
 * Phase 2: Identity Reveal (staggered typography + clip-path real portrait mask + 3D tilt)
 * Phase 3: Interactive Exploration (3 distinct portals wired to existing portfolio sections)
 * Phase 4: Camera-like ScrollTrigger depth transition into the rest of the portfolio
 */
export default function IntelligenceGate({
  onNavigate,
  onDownloadResume,
  onSocialClick,
}: IntelligenceGateProps) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<'signal' | 'revealed'>(reduced ? 'revealed' : 'signal');
  const rootRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  // Subtle 3D tilt on real portrait frame
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), {
    stiffness: 170,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 170,
    damping: 22,
  });
  const sheenX = useTransform(mx, [-0.5, 0.5], ['14%', '86%']);
  const sheenY = useTransform(my, [-0.5, 0.5], ['14%', '86%']);
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(260px circle at ${x} ${y}, rgba(37,99,235,0.2), rgba(124,58,237,0.08) 48%, transparent 74%)`
  );

  const skipIntro = useCallback(() => {
    setPhase('revealed');
  }, []);

  // Cinematic Phase 1 -> Phase 2 reveal (~3.2s so visitors can enjoy the neural gate, instant Skip available)
  useEffect(() => {
    if (reduced) {
      setPhase('revealed');
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setPhase('revealed');
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  // Phase 1 & 2+ radial perspective neural-gate canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let isHidden = document.hidden;
    let expansion = phase === 'revealed' ? 1 : 0.35;

    const pointer = { x: 0.5, y: 0.45 };

    const count = width < 640 ? 28 : 48;
    const particles: GateParticle[] = Array.from({ length: count }, (_, i) => ({
      angle: (i / count) * Math.PI * 2 + Math.random() * 0.4,
      radius: 0.14 + Math.random() * 0.42,
      depth: 0.4 + Math.random() * 0.7,
      speed: (i % 2 === 0 ? 1 : -1) * (0.04 + Math.random() * 0.08),
      size: 1.5 + Math.random() * 2,
      isLavender: i % 3 === 0,
    }));

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (dt: number, animate: boolean) => {
      if (animate) elapsed += dt;
      const targetExp = phase === 'revealed' ? 1 : 0.42;
      expansion += (targetExp - expansion) * Math.min(1, dt * 2.6);

      ctx.clearRect(0, 0, width, height);

      const cx = width * (0.5 + (pointer.x - 0.5) * 0.09);
      const cy = height * (0.46 + (pointer.y - 0.5) * 0.09);
      const baseScale = Math.min(width, height) * (0.65 + expansion * 0.45);

      // Subtle concentric perspective rings
      [0.22, 0.38, 0.56].forEach((factor, idx) => {
        const r = baseScale * factor * (0.94 + 0.06 * Math.sin(elapsed * 1.4 + idx));
        ctx.strokeStyle =
          idx === 1
            ? `rgba(124, 58, 237, ${phase === 'revealed' ? 0.09 : 0.18})`
            : `rgba(37, 99, 235, ${phase === 'revealed' ? 0.1 : 0.22})`;
        ctx.lineWidth = idx === 0 ? 1.2 : 0.9;
        ctx.setLineDash(idx === 2 ? [5, 7] : []);
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r * 0.72, Math.sin(elapsed * 0.15) * 0.06, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Central core pulse during Signal Initialization
      const pulseAlpha = phase === 'signal' ? 0.35 + 0.2 * Math.sin(elapsed * 6) : 0.12;
      const coreR = phase === 'signal' ? 26 + 10 * Math.sin(elapsed * 5) : 14;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 2.4);
      grad.addColorStop(0, `rgba(37, 99, 235, ${pulseAlpha})`);
      grad.addColorStop(1, 'rgba(37, 99, 235, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 2.4, 0, Math.PI * 2);
      ctx.fill();

      // Orbital connected nodes
      const pts = particles.map((p) => {
        if (animate) p.angle += p.speed * dt;
        const r = p.radius * baseScale;
        const x = cx + Math.cos(p.angle) * r;
        const y = cy + Math.sin(p.angle) * r * 0.72;
        return { x, y, ...p };
      });

      const linkDist = width < 640 ? 96 : 135;
      const linkDistSq = linkDist * linkDist;

      for (let i = 0; i < pts.length; i += 1) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j += 1) {
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq > linkDistSq) continue;
          const alpha =
            (1 - Math.sqrt(dSq) / linkDist) * (phase === 'signal' ? 0.24 : 0.12);
          ctx.strokeStyle = a.isLavender
            ? `rgba(124, 58, 237, ${alpha})`
            : `rgba(37, 99, 235, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      pts.forEach((p) => {
        ctx.fillStyle = p.isLavender
          ? `rgba(124, 58, 237, ${0.26 + p.depth * 0.28})`
          : `rgba(37, 99, 235, ${0.28 + p.depth * 0.28})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.depth, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const tick = (now: number) => {
      if (isHidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      draw(dt, true);
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX / window.innerWidth;
      pointer.y = e.clientY / window.innerHeight;
    };
    const onVis = () => {
      isHidden = document.hidden;
      if (!isHidden && !reduced && !rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    if (reduced) {
      draw(0.016, false);
      const onReducedResize = () => {
        resize();
        draw(0.016, false);
      };
      window.addEventListener('resize', onReducedResize, { passive: true });
      return () => window.removeEventListener('resize', onReducedResize);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [phase, reduced]);

  // Phase 2 & 3 GSAP staggered reveal + Phase 4 ScrollTrigger camera transition
  useEffect(() => {
    if (phase !== 'revealed' || reduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.gate-eyebrow', { y: 14, opacity: 0, duration: 0.42 })
        .from(
          '.gate-char',
          {
            y: 42,
            opacity: 0,
            rotateX: -48,
            transformOrigin: '0% 100%',
            stagger: 0.032,
            duration: 0.56,
          },
          '-=0.22'
        )
        .fromTo(
          '.gate-portrait-mask',
          { clipPath: 'inset(100% 0% 0% 0% round 1.75rem)', scale: 1.07, opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 1.75rem)',
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'power4.out',
          },
          '-=0.45'
        )
        .from('.gate-role', { y: 16, opacity: 0, duration: 0.42 }, '-=0.46')
        .from('.gate-intro', { y: 16, opacity: 0, duration: 0.45 }, '-=0.34')
        .from('.gate-actions', { y: 12, opacity: 0, duration: 0.4 }, '-=0.3')
        .from(
          '.gate-portal',
          { y: 20, opacity: 0, stagger: 0.09, duration: 0.48, ease: 'power3.out' },
          '-=0.24'
        );

      // Phase 4: subtle camera-like depth pull as visitor scrolls into portfolio
      if (innerRef.current) {
        gsap.to(innerRef.current, {
          scale: 0.968,
          y: 34,
          opacity: 0.86,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [phase, reduced]);

  const handleStageMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    mx.set(Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5)));
    my.set(Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5)));
  };

  const heroSocials = SOCIAL_LINKS.filter(
    (l) => l.id === 'linkedin' || l.id === 'github' || l.id === 'leetcode' || l.id === 'email'
  );

  const iconFor = (id: SocialLink['id']) => {
    if (id === 'github') return Github;
    if (id === 'linkedin') return Linkedin;
    if (id === 'leetcode') return Code2;
    return Mail;
  };

  return (
    <section
      ref={rootRef}
      id="home"
      aria-label="The Intelligence Gate — Sandeep Yalla Introduction"
      onMouseMove={handleStageMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip px-5 pb-14 pt-24 sm:px-8 lg:px-12 lg:pb-16 lg:pt-28"
    >
      {/* Atmospheric Perspective Neural Gate Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Phase 1 — Signal Initialization Overlay (3.2s cinematic hold, instant Skip available) */}
      <AnimatePresence>
        {phase === 'signal' && (
          <motion.div
            key="gate-signal"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center text-center"
          >
            <div className="relative mb-6 flex h-14 w-14 items-center justify-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-electric-500/25" />
              <span className="h-3.5 w-3.5 rounded-full bg-electric-600 shadow-[0_0_18px_rgba(37,99,235,0.65)]" />
            </div>

            <p className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-electric-700 sm:text-sm">
              INITIALIZING CREATIVE INTELLIGENCE...
            </p>
            <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-500">
              The Intelligence Gate · Sai Sandeep Yalla
            </p>

            <button
              type="button"
              onClick={skipIntro}
              className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-studio-lineStrong bg-studio-surface/90 px-4 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink-600 shadow-sm transition-colors hover:border-electric-500 hover:text-electric-700"
            >
              Skip intro
              <ArrowRight className="h-3 w-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phases 2, 3 & 4 — Identity Reveal + 3 Interactive Exploration Paths */}
      {phase === 'revealed' && (
        <div ref={innerRef} className="relative z-10 mx-auto w-full max-w-6xl will-change-transform">
          {/* Phase 2: Asymmetric Editorial Identity Grid */}
          <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
            {/* LEFT: Typography & Identity */}
            <div className="flex flex-col items-start">
              <div className="gate-eyebrow inline-flex items-center gap-2.5 rounded-full border border-electric-200 bg-studio-surface/95 px-4 py-1.5 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-electric-600" />
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-electric-700">
                  The Intelligence Gate · Sai Sandeep Yalla
                </span>
              </div>

              <h1
                aria-label="Sandeep Yalla"
                className="perspective-1200 mt-5 font-display text-[clamp(3.2rem,8vw,6.2rem)] font-bold leading-[0.88] tracking-[-0.045em] text-ink-950"
              >
                <span className="block overflow-hidden pb-1">
                  {FIRST_NAME.split('').map((ch, idx) => (
                    <span key={`gf-${idx}`} className="gate-char inline-block">
                      {ch}
                    </span>
                  ))}
                </span>
                <span className="block overflow-hidden pb-2 text-electric-600">
                  {LAST_NAME.split('').map((ch, idx) => (
                    <span key={`gl-${idx}`} className="gate-char inline-block">
                      {ch}
                    </span>
                  ))}
                </span>
              </h1>

              <p className="gate-role mt-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink-800 sm:text-sm">
                AI ENGINEER <span className="mx-1.5 text-lavender-600">×</span> FULL-STACK DEVELOPER
              </p>

              <p className="gate-intro mt-4 max-w-[50ch] text-[15px] leading-[1.75] text-ink-600 sm:text-base">
                {SITE_META.heroIntro}
              </p>

              <div className="gate-actions mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton
                  type="button"
                  onClick={() => onNavigate('#projects')}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink-950 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(37,99,235,0.5)] transition-colors hover:bg-electric-600"
                >
                  Enter Projects
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center gap-2 rounded-full border border-studio-lineStrong bg-studio-surface px-5 py-3 text-sm font-semibold text-ink-950 transition-colors hover:border-electric-500 hover:text-electric-700"
                >
                  <Download className="h-4 w-4 text-electric-600" />
                  Resume
                </button>

                <div className="ml-1 flex items-center gap-4 pt-1 sm:pt-0">
                  {heroSocials.map((link) => {
                    const Icon = iconFor(link.id);
                    return (
                      <motion.button
                        key={link.id}
                        type="button"
                        onClick={() => onSocialClick(link)}
                        aria-label={link.label}
                        title={link.label}
                        whileHover={{ y: -2, scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-studio-line bg-studio-surface text-ink-600 shadow-sm transition-colors hover:border-electric-400 hover:text-electric-600"
                      >
                        <Icon className="h-4 w-4" />
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT: Real Professional Portrait with Clip-Path Mask Reveal & 3D Tilt */}
            <div
              ref={portraitRef}
              className="perspective-1200 relative mx-auto w-full max-w-[360px] lg:max-w-[390px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.2rem] bg-gradient-to-tr from-electric-400/20 via-lavender-400/15 to-transparent blur-2xl"
              />
              <motion.div
                style={reduced ? undefined : { rotateX, rotateY }}
                className="preserve-3d relative"
              >
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2.5 -right-2.5 inset-x-2.5 top-2.5 rounded-[1.9rem] border border-electric-200/80 bg-gradient-to-br from-electric-50 to-lavender-50"
                />
                <div className="gate-portrait-mask relative overflow-hidden rounded-[1.85rem] border border-studio-line bg-studio-surface p-2.5 shadow-[0_28px_64px_-22px_rgba(37,99,235,0.22)]">
                  <div className="relative aspect-[4/4.35] overflow-hidden rounded-[1.4rem] bg-studio-muted">
                    <motion.div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10"
                      style={{ background: sheenBg }}
                    />
                    <img
                      src={SITE_META.profileImage}
                      alt="Sai Sandeep Yalla — AI Engineer and Full-Stack Developer"
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                  </div>
                  <div className="flex items-center justify-between px-2 pt-3 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-500">
                    <span>Parul University · 2027</span>
                    <span className="font-semibold text-electric-700">CGPA 7.13</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Phase 3: Three Distinct Interactive Exploration Paths */}
          <div className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-14">
            {EXPLORATION_PATHS.map((path) => {
              const Icon = path.icon;
              const isLavender = path.accent === 'lavender';
              const isInk = path.accent === 'ink';

              return (
                <button
                  key={path.id}
                  type="button"
                  onClick={() => onNavigate(path.target)}
                  className={`gate-portal group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-1 ${
                    isInk
                      ? 'border-ink-950 bg-ink-950 text-white hover:border-electric-500 hover:shadow-[0_22px_48px_-20px_rgba(37,99,235,0.45)]'
                      : isLavender
                        ? 'border-lavender-200 bg-studio-surface text-ink-950 shadow-studio hover:border-lavender-400 hover:shadow-[0_22px_48px_-20px_rgba(124,58,237,0.22)]'
                        : 'border-electric-200 bg-studio-surface text-ink-950 shadow-studio hover:border-electric-400 hover:shadow-[0_22px_48px_-20px_rgba(37,99,235,0.22)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] ${
                          isInk
                            ? 'text-electric-400'
                            : isLavender
                              ? 'text-lavender-600'
                              : 'text-electric-700'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {path.index}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isInk
                            ? 'text-white/60 group-hover:text-electric-400'
                            : isLavender
                              ? 'text-ink-400 group-hover:text-lavender-600'
                              : 'text-ink-400 group-hover:text-electric-600'
                        }`}
                      />
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.02em]">
                      {path.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        isInk ? 'text-white/70' : 'text-ink-600'
                      }`}
                    >
                      {path.description}
                    </p>
                  </div>

                  <p
                    className={`mt-4 border-t pt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                      isInk
                        ? 'border-white/15 text-white/55'
                        : 'border-studio-line text-ink-400'
                    }`}
                  >
                    {path.meta}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
