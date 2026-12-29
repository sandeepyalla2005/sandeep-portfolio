import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface NeuralNode {
  homeX: number;
  homeY: number;
  layerCol: number; // 0..4 column for structured neural layout mid-scroll
  layerRow: number; // 0..1 normalized row
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  isLavender: boolean;
  activation: number;
}

interface SynapsePulse {
  from: number;
  to: number;
  t: number;
  speed: number;
  isLavender: boolean;
}

/**
 * Light warm-white editorial drafting canvas with an interactive,
 * scroll-morphing neural network:
 *  - Top of page: open floating constellation responding naturally to mouse
 *  - Mid-page: gradually organizes toward layered neural columns while scrolling
 *  - Bottom of page: relaxes horizontally with smooth drift
 *  - Traveling electric-blue & lavender signal pulses glide along active edges
 */
export default function SpotlightBackground() {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [spot, setSpot] = useState({ x: 74, y: 24 });

  useEffect(() => {
    if (reduced) return undefined;
    const onMove = (e: MouseEvent) => {
      setSpot({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduced]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let nodes: NeuralNode[] = [];
    let pulses: SynapsePulse[] = [];
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let smoothProgress = 0;
    let isHidden = document.hidden;

    const pointer = { x: width * 0.65, y: height * 0.35, active: false };

    const getScrollProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const init = () => {
      const isMobile = width < 640;
      const count = isMobile ? 20 : Math.min(42, Math.max(26, Math.round((width * height) / 36000)));
      const cols = isMobile ? 3 : 5;

      nodes = Array.from({ length: count }, (_, i) => {
        const homeX = Math.random() * width;
        const homeY = Math.random() * height;
        const layerCol = i % cols;
        const rowInCol = Math.floor(i / cols);
        const rowsInCol = Math.max(1, Math.ceil(count / cols) - 1);
        const layerRow = Math.min(1, rowInCol / rowsInCol);
        return {
          homeX,
          homeY,
          layerCol,
          layerRow,
          x: homeX,
          y: homeY,
          vx: (Math.random() - 0.5) * 16,
          vy: (Math.random() - 0.5) * 14,
          r: 1.8 + (i % 4 === 0 ? 1.4 : 0.6),
          phase: Math.random() * Math.PI * 2,
          isLavender: i % 3 === 0,
          activation: 0,
        };
      });
      pulses = [];
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    };

    const spawnPulse = (maxDistSq: number) => {
      if (pulses.length > 14 || nodes.length < 2) return;
      const from = Math.floor(Math.random() * nodes.length);
      const a = nodes[from];
      const candidates: number[] = [];
      for (let i = 0; i < nodes.length; i += 1) {
        if (i === from) continue;
        const dx = nodes[i].x - a.x;
        const dy = nodes[i].y - a.y;
        const dSq = dx * dx + dy * dy;
        if (dSq > 900 && dSq < maxDistSq) candidates.push(i);
      }
      if (!candidates.length) return;
      const to = candidates[Math.floor(Math.random() * candidates.length)];
      pulses.push({
        from,
        to,
        t: 0,
        speed: 0.48 + Math.random() * 0.45,
        isLavender: a.isLavender,
      });
    };

    const draw = (dt: number, animate: boolean) => {
      if (animate) elapsed += dt;

      const targetProgress = getScrollProgress();
      smoothProgress += (targetProgress - smoothProgress) * Math.min(1, dt * 4.5);

      // Peak "structured neural network" morph happens smoothly mid-page (0.28 -> 0.72)
      const structureStrength = Math.sin(smoothProgress * Math.PI) * 0.46;

      const isMobile = width < 640;
      const cols = isMobile ? 3 : 5;
      const maxDist = isMobile ? 120 : 164;
      const maxDistSq = maxDist * maxDist;

      ctx.clearRect(0, 0, width, height);

      // Update nodes with organic drift + scroll morph + soft pointer pull
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (animate) {
          n.homeX += n.vx * dt;
          n.homeY += n.vy * dt;
          if (n.homeX < -20) n.homeX = width + 20;
          if (n.homeX > width + 20) n.homeX = -20;
          if (n.homeY < -20) n.homeY = height + 20;
          if (n.homeY > height + 20) n.homeY = -20;
          n.activation = Math.max(0, n.activation - dt * 0.85);
        }

        // Structured layer anchor when scrolling through middle sections
        const colX = ((n.layerCol + 0.5) / cols) * width;
        const colY = height * 0.14 + n.layerRow * height * 0.72;
        const waveShift = Math.sin(elapsed * 0.7 + n.phase + smoothProgress * 5) * 14;

        let targetX = n.homeX * (1 - structureStrength) + colX * structureStrength;
        let targetY =
          n.homeY * (1 - structureStrength) + (colY + waveShift) * structureStrength;

        // Gentle pointer interaction (soft pull toward cursor with inner cushion)
        if (pointer.active && animate) {
          const dx = pointer.x - targetX;
          const dy = pointer.y - targetY;
          const distSq = dx * dx + dy * dy;
          if (distSq < 210 * 210 && distSq > 400) {
            const dist = Math.sqrt(distSq);
            const influence = (1 - dist / 210) * 18;
            targetX += (dx / dist) * influence;
            targetY += (dy / dist) * influence;
            n.activation = Math.max(n.activation, (1 - dist / 210) * 0.65);
          }
        }

        n.x += (targetX - n.x) * Math.min(1, dt * 6);
        n.y += (targetY - n.y) * Math.min(1, dt * 6);
      }

      // Draw weighted edges
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq > maxDistSq) continue;

          const closeness = 1 - Math.sqrt(dSq) / maxDist;
          const boost = Math.max(a.activation, b.activation);
          const alpha = closeness * (0.11 + boost * 0.22);

          ctx.strokeStyle =
            a.isLavender && b.isLavender
              ? `rgba(124, 58, 237, ${alpha})`
              : `rgba(37, 99, 235, ${alpha})`;
          ctx.lineWidth = boost > 0.2 ? 1.15 : 0.78;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        // Subtle dashed query tether to pointer
        if (pointer.active) {
          const dx = pointer.x - a.x;
          const dy = pointer.y - a.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < 190 * 190) {
            const closeness = 1 - Math.sqrt(dSq) / 190;
            ctx.strokeStyle = `rgba(37, 99, 235, ${closeness * 0.22})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(a.x, a.y);
            ctx.stroke();
          }
        }
      }

      // Occasional signal pulses gliding through edges
      if (animate && Math.random() < dt * 2.2) {
        spawnPulse(maxDistSq);
      }
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        if (animate) p.t += p.speed * dt;
        if (p.t >= 1) {
          if (nodes[p.to]) nodes[p.to].activation = 0.9;
          pulses.splice(i, 1);
          continue;
        }
        const a = nodes[p.from];
        const b = nodes[p.to];
        const px = a.x + (b.x - a.x) * p.t;
        const py = a.y + (b.y - a.y) * p.t;
        ctx.fillStyle = p.isLavender
          ? 'rgba(124, 58, 237, 0.75)'
          : 'rgba(37, 99, 235, 0.78)';
        ctx.beginPath();
        ctx.arc(px, py, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw crisp neural nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const rgb = n.isLavender ? '124, 58, 237' : '37, 99, 235';
        const alpha = 0.26 + n.activation * 0.45;
        if (n.activation > 0.12) {
          ctx.fillStyle = `rgba(${rgb}, ${n.activation * 0.16})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * (1 + n.activation * 0.25), 0, Math.PI * 2);
        ctx.fill();
      }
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
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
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
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVis);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="studio-grid absolute inset-0 opacity-60" />
      <div className="absolute -right-28 -top-24 h-[480px] w-[480px] rounded-full bg-electric-100/55 blur-[110px]" />
      <div className="absolute -left-36 bottom-[12%] h-[420px] w-[420px] rounded-full bg-lavender-100/50 blur-[110px]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(540px circle at ${spot.x}% ${spot.y}%, rgba(37, 99, 235, 0.055), transparent 62%)`,
        }}
      />
    </div>
  );
}
