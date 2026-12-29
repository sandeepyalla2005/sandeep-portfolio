import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Dual-ring trailing cursor spotlight (no solid center dot/fullstop).
 * Inner crisp ring tracks closely; outer soft ring trails smoothly behind.
 * Automatically disabled on touch devices and when reduced motion is enabled.
 */
export default function CustomCursor() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const innerX = useSpring(-100, { stiffness: 360, damping: 32, mass: 0.35 });
  const innerY = useSpring(-100, { stiffness: 360, damping: 32, mass: 0.35 });
  const trailX = useSpring(-100, { stiffness: 115, damping: 22, mass: 0.7 });
  const trailY = useSpring(-100, { stiffness: 115, damping: 22, mass: 0.7 });

  useEffect(() => {
    if (reduced) return undefined;
    const isCoarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (isCoarse) return undefined;

    const onMove = (e: MouseEvent) => {
      innerX.set(e.clientX);
      innerY.set(e.clientY);
      trailX.set(e.clientX);
      trailY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest('a, button, input, textarea, [role="button"]')));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [innerX, innerY, trailX, trailY, reduced, visible]);

  if (reduced) return null;

  return (
    <div
      className="custom-cursor-layer pointer-events-none fixed inset-0 z-[150] hidden lg:block"
      aria-hidden="true"
    >
      {/* Trailing soft outer halo ring */}
      <motion.div
        style={{ x: trailX, y: trailY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible ? (hovering ? 0.5 : 0.35) : 0,
          scale: hovering ? 1.45 : 1,
          borderColor: hovering ? 'rgba(124, 58, 237, 0.45)' : 'rgba(37, 99, 235, 0.25)',
        }}
        transition={{ duration: 0.22 }}
        className="fixed left-0 top-0 h-12 w-12 rounded-full border"
      />
      {/* Responsive inner hollow ring */}
      <motion.div
        style={{ x: innerX, y: innerY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible ? 0.85 : 0,
          scale: hovering ? 1.5 : 1,
          borderColor: hovering ? 'rgba(37, 99, 235, 0.82)' : 'rgba(17, 19, 24, 0.28)',
          backgroundColor: hovering ? 'rgba(37, 99, 235, 0.06)' : 'transparent',
        }}
        transition={{ duration: 0.16 }}
        className="fixed left-0 top-0 h-7 w-7 rounded-full border"
      />
    </div>
  );
}
