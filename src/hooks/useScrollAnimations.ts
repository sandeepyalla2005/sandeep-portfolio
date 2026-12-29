import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide GSAP ScrollTrigger motion layer (zero redesign or layout changes):
 *  - Draws horizontal .studio-rule accent dividers left -> right
 *  - Subtle independent parallax drift on major headings & descriptions
 *  - Staggered entrance for skill category cards & tech tag groups
 *  - Smooth ambient scrub parallax on the About card & Hero neural arcs
 * Disabled cleanly when prefers-reduced-motion is active.
 */
export function useScrollAnimations() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      // 1. Horizontal editorial rules expand smoothly left -> right
      gsap.utils.toArray<HTMLElement>('.studio-rule').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: '0% 50%' },
          {
            scaleX: 1,
            duration: 0.92,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: rule,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      // 2. Subtle independent parallax float on major section headings (h2)
      gsap.utils.toArray<HTMLElement>('main section h2').forEach((heading) => {
        gsap.fromTo(
          heading,
          { y: 18 },
          {
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: heading,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
      });

      // 3. Staggered entrance for skill category panels
      const skillCards = gsap.utils.toArray<HTMLElement>('.skill-cat-card');
      if (skillCards.length > 0) {
        gsap.from(skillCards, {
          y: 26,
          opacity: 0,
          duration: 0.62,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#skills',
            start: 'top 74%',
            once: true,
          },
        });
      }

      // 4. Subtle parallax drift on hero background neural arcs while leaving hero
      const heroArcs = document.querySelector<SVGSVGElement>('.hero-neural-arcs');
      if (heroArcs) {
        gsap.to(heroArcs, {
          y: 72,
          opacity: 0.16,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      // 5. Gentle vertical parallax counter-drift on About profile card container
      const aboutCard = document.querySelector<HTMLElement>('#about .perspective-1200');
      if (aboutCard) {
        gsap.fromTo(
          aboutCard,
          { y: 24 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: '#about',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        );
      }

      // 6. Subtle staggered entrance on Education & Certification cards
      const eduCards = gsap.utils.toArray<HTMLElement>('#education article');
      if (eduCards.length > 0) {
        gsap.from(eduCards, {
          y: 20,
          opacity: 0,
          duration: 0.56,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#education',
            start: 'top 76%',
            once: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [reduced]);
}
