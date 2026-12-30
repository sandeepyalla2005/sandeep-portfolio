import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Code2, Download, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_META, SOCIAL_LINKS, SocialLink } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from '../animations/MagneticButton';

interface HeroSectionProps {
  onViewProjects: () => void;
  onContact: () => void;
  onSocialClick: (link: SocialLink) => void;
  introReady?: boolean;
}

const FIRST_NAME = 'SAI SANDEEP';
const LAST_NAME = 'YALLA';
const ROLES = ['AI/ML Engineer', 'Data Science & Deep Learning', 'Software Developer'];

const FLOATING_SYMBOLS = [
  { text: '</>', top: '8%', left: '-12%', accent: 'electric' },
  { text: '∇L(θ)', top: '16%', right: '-10%', accent: 'lavender' },
  { text: 'Py', bottom: '28%', left: '-14%', accent: 'electric' },
  { text: 'AI', bottom: '10%', right: '-8%', accent: 'lavender' },
  { text: 'σ(z)', top: '48%', right: '-15%', accent: 'electric' },
] as const;

export default function HeroSection({
  onViewProjects,
  onSocialClick,
  introReady = true,
}: HeroSectionProps) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-11, 11]), {
    stiffness: 170,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 170,
    damping: 20,
  });
  const sheenX = useTransform(mouseX, [-0.5, 0.5], ['15%', '85%']);
  const sheenY = useTransform(mouseY, [-0.5, 0.5], ['15%', '85%']);
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(280px circle at ${x} ${y}, rgba(37,99,235,0.22), rgba(124,58,237,0.08) 45%, transparent 72%)`
  );
  const symX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, 18]), {
    stiffness: 120,
    damping: 22,
  });
  const symY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-14, 14]), {
    stiffness: 120,
    damping: 22,
  });

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [reduced]);

  useEffect(() => {
    if (reduced || !introReady || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-greeting', { y: 16, opacity: 0, duration: 0.42 })
        .from(
          '.hero-char',
          {
            y: 44,
            opacity: 0,
            rotateX: -48,
            transformOrigin: '0% 100%',
            stagger: 0.028,
            duration: 0.56,
          },
          '-=0.22'
        )
        .fromTo(
          '.hero-portrait-clip',
          { clipPath: 'inset(100% 0% 0% 0% round 2rem)', scale: 1.06, opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 2rem)',
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'power4.out',
          },
          '-=0.45'
        )
        .from('.hero-role-row', { y: 18, opacity: 0, duration: 0.44 }, '-=0.44')
        .from('.hero-secondary', { y: 18, opacity: 0, duration: 0.46 }, '-=0.34')
        .from('.hero-actions', { y: 14, opacity: 0, duration: 0.4 }, '-=0.3')
        .from(
          '.hero-symbol',
          {
            scale: 0.6,
            opacity: 0,
            stagger: 0.07,
            duration: 0.44,
            ease: 'back.out(1.7)',
          },
          '-=0.32'
        );

      gsap.to('.hero-symbol-float', {
        y: (i: number) => (i % 2 === 0 ? -10 : 10),
        rotation: (i: number) => (i % 2 === 0 ? 3 : -3),
        duration: 3.6,
        stagger: 0.35,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-frame-float', {
        y: -8,
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduced, introReady]);

  const handleStageMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mouseX.set(Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5)));
    mouseY.set(Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5)));
  };

  const handleDownloadResume = () => {
    const a = document.createElement('a');
    a.href = SITE_META.resumeUrl;
    a.download = SITE_META.resumeFileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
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
      aria-label="Personal Introduction Hero"
      onMouseMove={handleStageMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      className="relative flex min-h-[100svh] items-center overflow-x-clip px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pb-20 lg:pt-28"
    >
      {/* Subtle animated SVG neural network backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        className="hero-neural-arcs pointer-events-none absolute inset-0 h-full w-full opacity-45"
        fill="none"
      >
        <g stroke="#2563EB" strokeOpacity="0.14" strokeWidth="1.2">
          <path d="M100 580 C320 510, 420 340, 680 310 S1020 180, 1180 120" strokeDasharray="6 8" className="animate-dash-flow" />
          <path d="M60 220 C280 260, 460 120, 740 240 S1040 460, 1190 420" stroke="#7C3AED" strokeOpacity="0.16" strokeDasharray="5 9" className="animate-dash-flow" />
        </g>
        <circle cx="680" cy="310" r="3.5" fill="#2563EB" fillOpacity="0.32" />
        <circle cx="740" cy="240" r="3" fill="#7C3AED" fillOpacity="0.34" />
        <circle cx="320" cy="495" r="2.5" fill="#2563EB" fillOpacity="0.28" />
        <circle cx="1020" cy="180" r="3" fill="#2563EB" fillOpacity="0.25" />
      </svg>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        {/* LEFT SIDE: Restored Original Display Name + Role + Intro */}
        <div className="flex flex-col items-start">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="hero-greeting inline-flex items-center gap-2.5 rounded-full border border-electric-200 bg-studio-surface/90 px-4 py-1.5 shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-electric-600 shadow-[0_0_8px_rgba(37,99,235,0.65)]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-electric-700">
                {SITE_META.heroGreeting}
              </span>
            </div>
            <span className="hero-greeting inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              Open to AI/ML Roles
            </span>
          </div>

          <h1
            aria-label="Sai Sandeep Yalla"
            className="perspective-1200 mt-6 font-display text-[clamp(2.7rem,6.6vw,5.4rem)] font-bold leading-[0.9] tracking-[-0.045em] text-ink-950"
          >
            <span className="block overflow-hidden pb-1">
              {FIRST_NAME.split('').map((ch, idx) => (
                <span key={`f-${idx}`} className="hero-char inline-block">
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </span>
            <span className="block overflow-hidden pb-2 text-electric-600">
              {LAST_NAME.split('').map((ch, idx) => (
                <span key={`l-${idx}`} className="hero-char inline-block">
                  {ch}
                </span>
              ))}
            </span>
          </h1>

          <div className="hero-role-row mt-5 flex flex-wrap items-center gap-3">
            <span className="h-[2px] w-8 rounded-full bg-electric-600" aria-hidden="true" />
            <div className="relative h-7 overflow-hidden">
              <motion.span
                key={roleIdx}
                initial={{ y: 22, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -22, opacity: 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="block font-mono text-sm font-semibold uppercase tracking-[0.16em] text-ink-800 sm:text-[15px]"
              >
                {ROLES[roleIdx]}
              </motion.span>
            </div>
            <span className="hidden rounded-full bg-lavender-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-lavender-600 ring-1 ring-lavender-200 sm:inline-flex">
              Parul University · 2027
            </span>
          </div>

          <div className="hero-secondary mt-5 space-y-3">
            <p className="font-display text-lg font-bold tracking-[-0.015em] text-ink-950 sm:text-xl">
              {SITE_META.heroSubline}
            </p>
            <p className="max-w-[48ch] text-[15px] leading-[1.75] text-ink-600 sm:text-base">
              {SITE_META.heroIntro}
            </p>
          </div>

          <div className="hero-actions mt-8 w-full space-y-6">
            <div className="flex flex-wrap items-center gap-3.5">
              <MagneticButton
                type="button"
                onClick={onViewProjects}
                className="group inline-flex items-center gap-2 rounded-full bg-ink-950 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(37,99,235,0.55)] transition-colors hover:bg-electric-600"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
              <button
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2 rounded-full border border-studio-lineStrong bg-studio-surface px-6 py-3.5 text-sm font-semibold text-ink-950 transition-all hover:border-electric-500 hover:text-electric-700"
              >
                <Download className="h-4 w-4 text-electric-600" />
                Download Resume
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              {heroSocials.map((link) => {
                const Icon = iconFor(link.id);
                return (
                  <motion.button
                    key={link.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onSocialClick(link)}
                    className="studio-link-underline inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink-600 transition-colors hover:text-ink-950"
                  >
                    <Icon className="h-4 w-4 text-electric-600" />
                    {link.label}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: 3D Floating Real Portrait Frame + Orbiting Symbols */}
        <div
          ref={frameRef}
          className="relative mx-auto flex w-full max-w-[400px] items-center justify-center py-6 lg:max-w-[430px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-electric-400/25 via-lavender-400/20 to-electric-200/20 blur-3xl"
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 420 460"
            className="pointer-events-none absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] opacity-75"
            fill="none"
          >
            <ellipse
              cx="210"
              cy="230"
              rx="192"
              ry="208"
              stroke="#2563EB"
              strokeOpacity="0.18"
              strokeWidth="1.2"
              strokeDasharray="6 8"
              className="animate-dash-flow"
            />
            <ellipse
              cx="210"
              cy="230"
              rx="168"
              ry="184"
              stroke="#7C3AED"
              strokeOpacity="0.15"
              strokeWidth="1"
              transform="rotate(-14 210 230)"
            />
          </svg>

          {FLOATING_SYMBOLS.map((sym, idx) => (
            <motion.div
              key={sym.text}
              style={
                reduced
                  ? undefined
                  : {
                      x: symX,
                      y: symY,
                      top: 'top' in sym ? sym.top : undefined,
                      bottom: 'bottom' in sym ? sym.bottom : undefined,
                      left: 'left' in sym ? sym.left : undefined,
                      right: 'right' in sym ? sym.right : undefined,
                    }
              }
              aria-hidden="true"
              className="hero-symbol pointer-events-none absolute z-20 hidden sm:block"
            >
              <div
                className={`hero-symbol-float rounded-2xl border px-3 py-1.5 font-mono text-xs font-semibold shadow-studio backdrop-blur-sm ${
                  sym.accent === 'lavender'
                    ? 'border-lavender-200 bg-studio-surface/95 text-lavender-600'
                    : 'border-electric-200 bg-studio-surface/95 text-electric-700'
                }`}
                style={{ animationDelay: `${idx * 0.25}s` }}
              >
                {sym.text}
              </div>
            </motion.div>
          ))}

          <div className="hero-frame-float perspective-1200 relative z-10 w-full">
            <motion.div
              style={reduced ? undefined : { rotateX, rotateY }}
              className="preserve-3d relative aspect-[4/4.8] w-full"
            >
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 inset-x-3 top-3 rounded-[2rem] border border-electric-200/80 bg-gradient-to-br from-electric-50 to-lavender-50"
              />
              <div className="hero-portrait-clip relative h-full w-full overflow-hidden rounded-[2rem] border border-studio-line bg-studio-surface p-3 shadow-[0_32px_70px_-24px_rgba(37,99,235,0.24)]">
                <div className="relative flex h-full w-full overflow-hidden rounded-[1.5rem] bg-studio-muted">
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{ background: sheenBg }}
                  />
                  <img
                    src={SITE_META.profileImage}
                    alt="Sai Sandeep Yalla — AI/ML Engineer"
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-400 md:flex"
      >
        <span>Scroll to explore</span>
        <ArrowDownRight className="h-3.5 w-3.5 text-electric-600" />
      </div>
    </section>
  );
}
