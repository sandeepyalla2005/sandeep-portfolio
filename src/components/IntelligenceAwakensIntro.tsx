import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const FIRST_NAME = 'SAI SANDEEP';
const LAST_NAME = 'YALLA';

interface IntroParticle {
  originX: number; // 0..1 normalized along center signal line
  targetX: number; // 0..1 neural constellation X
  targetY: number; // 0..1 neural constellation Y
  x: number;
  y: number;
  size: number;
  depth: number;
  isLavender: boolean;
  edgeAngle: number;
  emergeAt: number; // 0..1 progress along line draw
}

interface IntelligenceAwakensIntroProps {
  onComplete: () => void;
}

/**
 * THE INTELLIGENCE AWAKENS — 4-Scene Cinematic Opening Sequence (~4.6s)
 *
 * Scene 1 — Signal: electric-blue hairline draws across warm-white canvas; particles emerge
 * Scene 2 — Neural Formation: particles connect into a pointer-reactive neural web
 * Scene 3 — Identity Reveal: blur-to-sharp kinetic "INITIALIZING INTELLIGENCE" -> "SANDEEP YALLA"
 * Scene 4 — Transition: particles scatter outward to edges; smooth radial fade reveals Hero
 *
 * Plays once per session, respects prefers-reduced-motion, supports Skip / Esc,
 * and cleans up reliably with zero scroll/layout traps.
 */
export default function IntelligenceAwakensIntro({
  onComplete,
}: IntelligenceAwakensIntroProps) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const finishedRef = useRef(false);
  const [exiting, setExiting] = useState(false);

  // Mutable animation state shared between GSAP timeline and Canvas 2D loop
  const animState = useRef({
    lineProgress: 0,     // 0 -> 1 horizontal signal draw
    lineAlpha: 1,        // fades after Scene 1
    formation: 0,        // 0 (on line) -> 1 (neural constellation)
    edgeScatter: 0,      // 0 (constellation) -> 1 (scatter to edges)
    connectionAlpha: 0,  // 0 -> 1 edge line opacity
  });

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    document.body.style.overflow = '';
    onComplete();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    setExiting(true);
    window.setTimeout(finish, 260);
  }, [finish]);

  // Immediate exit under reduced-motion
  useEffect(() => {
    if (reduced) {
      finish();
    }
  }, [reduced, finish]);

  // Escape key skip + temporary scroll lock during intro
  useEffect(() => {
    if (reduced) return undefined;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleSkip();
    };
    window.addEventListener('keydown', onKeyDown);

    // Hard safety timeout so intro can never hang indefinitely
    const safety = window.setTimeout(finish, 6000);

    return () => {
      window.clearTimeout(safety);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [reduced, handleSkip, finish]);

  // Canvas 2D neural particle engine (lightweight, pointer-reactive)
  useEffect(() => {
    if (reduced) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const pointer = { x: width * 0.5, y: height * 0.5, active: false };

    const count = width < 640 ? 28 : 54;
    const particles: IntroParticle[] = Array.from({ length: count }, (_, i) => {
      const originX = 0.08 + (i / (count - 1)) * 0.84;
      const spreadX = 0.08 + Math.random() * 0.84;
      const spreadY = 0.14 + Math.random() * 0.72;
      const angle = Math.atan2(spreadY - 0.5, spreadX - 0.5);
      return {
        originX,
        targetX: spreadX,
        targetY: spreadY,
        x: originX * width,
        y: height * 0.5,
        size: 1.5 + Math.random() * 2.1,
        depth: 0.45 + Math.random() * 0.65,
        isLavender: i % 4 === 0,
        edgeAngle: angle,
        emergeAt: originX,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (dt: number) => {
      elapsed += dt;
      ctx.clearRect(0, 0, width, height);

      const s = animState.current;
      const midY = height * 0.5;

      // Scene 1: Thin electric-blue signal line drawing across center
      if (s.lineAlpha > 0.01 && s.lineProgress > 0.005) {
        const startX = width * 0.5 - width * 0.5 * s.lineProgress;
        const endX = width * 0.5 + width * 0.5 * s.lineProgress;

        ctx.strokeStyle = `rgba(37, 99, 235, ${0.85 * s.lineAlpha})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(startX, midY);
        ctx.lineTo(endX, midY);
        ctx.stroke();

        // Subtle glowing tips sweeping left & right
        [startX, endX].forEach((tx) => {
          const glow = ctx.createRadialGradient(tx, midY, 0, tx, midY, 18);
          glow.addColorStop(0, `rgba(37, 99, 235, ${0.65 * s.lineAlpha})`);
          glow.addColorStop(1, 'rgba(37, 99, 235, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(tx, midY, 18, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Compute current particle positions
      const scatterDist = Math.max(width, height) * 0.72;
      const maxLink = width < 640 ? 115 : 162;
      const maxLinkSq = maxLink * maxLink;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const emerged = Math.min(1, Math.max(0, (s.lineProgress * 1.15 - Math.abs(p.originX - 0.5) * 1.9) * 3.2));
        const ox = p.originX * width;
        const oy = midY;
        const tx = p.targetX * width + Math.sin(elapsed * 0.8 + i) * 10 * p.depth;
        const ty = p.targetY * height + Math.cos(elapsed * 0.7 + i * 1.3) * 10 * p.depth;

        let x = ox + (tx - ox) * s.formation;
        let y = oy + (ty - oy) * s.formation;

        // Subtle mouse attraction in Scene 2 & 3
        if (pointer.active && s.formation > 0.25 && s.edgeScatter < 0.8) {
          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220 && dist > 12) {
            const pull = (1 - dist / 220) * 20 * p.depth * (1 - s.edgeScatter);
            x += (dx / dist) * pull;
            y += (dy / dist) * pull;
          }
        }

        // Scene 4: smoothly scatter outward toward viewport edges
        if (s.edgeScatter > 0.001) {
          const easeScatter = s.edgeScatter * s.edgeScatter;
          x += Math.cos(p.edgeAngle) * scatterDist * easeScatter * p.depth;
          y += Math.sin(p.edgeAngle) * scatterDist * easeScatter * p.depth;
        }

        p.x = x;
        p.y = y;

        // Draw dot only once emerged
        if (emerged > 0.02) {
          const alpha = emerged * (0.38 + p.depth * 0.36) * (1 - s.edgeScatter * 0.85);
          ctx.fillStyle = p.isLavender
            ? `rgba(124, 58, 237, ${alpha})`
            : `rgba(37, 99, 235, ${alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, p.size * p.depth, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Scene 2+: Neural connecting lines
      if (s.connectionAlpha > 0.01) {
        const lineOpacityScale = s.connectionAlpha * (1 - s.edgeScatter * 0.9);
        for (let i = 0; i < particles.length; i += 1) {
          const a = particles[i];
          for (let j = i + 1; j < particles.length; j += 1) {
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dSq = dx * dx + dy * dy;
            if (dSq > maxLinkSq) continue;
            const alpha = (1 - Math.sqrt(dSq) / maxLink) * 0.2 * lineOpacityScale;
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
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      draw(dt);
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [reduced]);

  // Master 4-scene GSAP choreography (~4.6s total)
  useEffect(() => {
    if (reduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const s = animState.current;
      const tl = gsap.timeline({ onComplete: finish });

      // Scene 1 — Signal (0.0s -> 1.05s)
      tl.to(s, {
        lineProgress: 1,
        duration: 0.95,
        ease: 'power3.inOut',
      })
        // Scene 2 — Neural Formation (0.85s -> 2.15s)
        .to(
          s,
          {
            formation: 1,
            connectionAlpha: 1,
            duration: 1.25,
            ease: 'power3.out',
          },
          '-=0.18'
        )
        .to(
          s,
          {
            lineAlpha: 0,
            duration: 0.55,
            ease: 'power2.out',
          },
          '<'
        )
        // Scene 3 — Identity Reveal (1.85s -> 3.65s)
        .fromTo(
          '.awakens-kicker',
          { opacity: 0, y: 12, filter: 'blur(6px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' },
          '-=0.32'
        )
        .fromTo(
          '.awakens-char',
          { opacity: 0, y: 28, filter: 'blur(10px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.65,
            stagger: 0.036,
            ease: 'power3.out',
          },
          '-=0.22'
        )
        .fromTo(
          '.awakens-sub',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
          '-=0.25'
        )
        // Brief confident editorial hold
        .to({}, { duration: 0.55 })
        // Scene 4 — Outward scatter + smooth fade transition into existing Hero
        .to(s, {
          edgeScatter: 1,
          duration: 0.85,
          ease: 'power3.in',
        })
        .to(
          '.awakens-text',
          {
            opacity: 0,
            scale: 1.04,
            filter: 'blur(6px)',
            duration: 0.52,
            ease: 'power2.in',
          },
          '<0.1'
        )
        .to(
          rootRef.current,
          {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.inOut',
          },
          '-=0.35'
        );
    }, rootRef);

    return () => ctx.revert();
  }, [reduced, finish]);

  if (reduced) return null;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label="Opening introduction animation"
      className={`fixed inset-0 z-[180] flex items-center justify-center overflow-hidden bg-studio-canvas transition-opacity duration-300 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle architectural hairline backdrop matching the editorial site */}
      <div className="studio-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

      {/* Neural Signal & Constellation Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Scene 3 — Kinetic Editorial Typography */}
      <div className="awakens-text pointer-events-none relative z-10 flex max-w-4xl flex-col items-center px-6 text-center">
        <p className="awakens-kicker font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-electric-600 opacity-0 sm:text-xs">
          Initializing Intelligence
        </p>

        <div
          aria-label="Sai Sandeep Yalla"
          className="mt-5 font-display text-[clamp(2.2rem,7.2vw,5.8rem)] font-bold leading-[0.96] tracking-[-0.045em] text-ink-950"
        >
          <span className="inline-block">
            {FIRST_NAME.split('').map((ch, i) => (
              <span key={`af-${i}`} className="awakens-char inline-block opacity-0">
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </span>
          <span className="inline-block w-3 sm:w-6" aria-hidden="true" />
          <span className="inline-block text-electric-600">
            {LAST_NAME.split('').map((ch, i) => (
              <span key={`al-${i}`} className="awakens-char inline-block opacity-0">
                {ch}
              </span>
            ))}
          </span>
        </div>

        <p className="awakens-sub mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-500 opacity-0">
          AI Engineer · Full-Stack Developer
        </p>
      </div>

      {/* Accessible Skip Intro control */}
      <button
        type="button"
        onClick={handleSkip}
        className="fixed bottom-8 right-8 z-20 inline-flex items-center gap-1.5 rounded-full border border-studio-lineStrong bg-studio-surface/95 px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-600 shadow-sm backdrop-blur-sm transition-colors hover:border-electric-500 hover:text-electric-700"
      >
        Skip intro
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/** Plays the cinematic intro on each page load unless reduced motion is enabled */
export function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
