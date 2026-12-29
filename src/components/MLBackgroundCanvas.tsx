import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface NeuralNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number; // 0.35 (far) -> 1 (near) for parallax
  activation: number; // 0 -> 1 pulse glow
  hue: 'signal' | 'amber' | 'chalk';
  phase: number;
}

interface SignalPulse {
  from: number;
  to: number;
  t: number; // 0 -> 1
  speed: number;
  color: 'signal' | 'amber';
  depth: number;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: 'signal' | 'amber';
}

interface MathToken {
  text: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
  baseAlpha: number;
  phase: number;
  size: number;
}

const ML_TOKENS = [
  '∇L(θ)',
  'σ(z)',
  'softmax(QKᵀ/√d)',
  'W·x + b',
  'ReLU(x)',
  '∂J/∂w',
  'argmax',
  'ŷ = f(x)',
  'cos(θ)',
  'λ‖w‖₂',
  'p(y|x)',
  'Δw = −η∇',
  'E[X]',
  'tanh(h)',
  'z ~ N(0,I)',
  'epoch',
];

const RGB = {
  signal: '255, 92, 53',   // #FF5C35 Signal Vermilion
  amber: '217, 185, 140',  // #D9B98C Warm Champagne Amber
  chalk: '244, 242, 238',  // #F4F2EE Warm Bone Chalk
};

/**
 * Full-viewport interactive Machine Learning background canvas.
 * Layers:
 *  1. Scroll-reactive latent-space contour waves (loss landscape slices)
 *  2. Drifting depth-parallax neural graph with attention vectors to the cursor
 *  3. Cascading forward-propagation signal pulses + node activation ripples
 *  4. Click-triggered gradient wave bursts
 *  5. Faint drifting mathematical annotations (∇L(θ), softmax, σ(z), etc.)
 */
export default function MLBackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let nodes: NeuralNode[] = [];
    let pulses: SignalPulse[] = [];
    let ripples: Ripple[] = [];
    let tokens: MathToken[] = [];

    const pointer = {
      x: width * 0.72,
      y: height * 0.28,
      active: false,
    };
    let smoothX = pointer.x;
    let smoothY = pointer.y;
    let scrollY = window.scrollY;
    let smoothScroll = scrollY;

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let isHidden = document.hidden;

    const getCounts = () => {
      const area = width * height;
      const nodeCount = Math.min(72, Math.max(26, Math.round(area / 22000)));
      const tokenCount = width < 640 ? 6 : Math.min(13, Math.round(area / 120000));
      const linkDist = width < 640 ? 128 : 168;
      return { nodeCount, tokenCount, linkDist };
    };

    const initScene = () => {
      const { nodeCount, tokenCount } = getCounts();

      nodes = Array.from({ length: nodeCount }, (_, i) => {
        const depth = 0.38 + Math.random() * 0.62;
        const roll = Math.random();
        const hue: NeuralNode['hue'] =
          roll < 0.34 ? 'signal' : roll < 0.62 ? 'amber' : 'chalk';
        const speedScale = 0.14 + depth * 0.2;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speedScale * (0.6 + Math.random() * 0.6),
          vy: Math.sin(angle) * speedScale * (0.6 + Math.random() * 0.6),
          radius: 1.4 + depth * 2.1 + (i % 7 === 0 ? 1.1 : 0),
          depth,
          activation: Math.random() * 0.25,
          hue,
          phase: Math.random() * Math.PI * 2,
        };
      });

      tokens = Array.from({ length: tokenCount }, (_, i) => ({
        text: ML_TOKENS[i % ML_TOKENS.length],
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -0.06 - Math.random() * 0.1,
        depth: 0.35 + Math.random() * 0.45,
        baseAlpha: 0.08 + Math.random() * 0.08,
        phase: Math.random() * Math.PI * 2,
        size: width < 640 ? 10 : 11 + Math.random() * 2,
      }));

      pulses = [];
      ripples = [];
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
      initScene();
    };

    const spawnPulseFrom = (sourceIndex: number, linkDist: number, forcedColor?: 'signal' | 'amber') => {
      if (pulses.length > 34) return;
      const src = nodes[sourceIndex];
      if (!src) return;

      const candidates: number[] = [];
      for (let i = 0; i < nodes.length; i += 1) {
        if (i === sourceIndex) continue;
        const dx = nodes[i].x - src.x;
        const dy = nodes[i].y - src.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < linkDist * linkDist && distSq > 400) {
          candidates.push(i);
        }
      }
      if (!candidates.length) return;
      const targetIndex = candidates[Math.floor(Math.random() * candidates.length)];
      const color = forcedColor ?? (Math.random() < 0.65 ? 'signal' : 'amber');
      pulses.push({
        from: sourceIndex,
        to: targetIndex,
        t: 0,
        speed: 0.42 + Math.random() * 0.48,
        color,
        depth: (src.depth + nodes[targetIndex].depth) * 0.5,
      });
    };

    const drawLatentContours = (time: number, scrollOffset: number) => {
      const waveCount = 5;
      const step = width < 640 ? 26 : 34;

      for (let w = 0; w < waveCount; w += 1) {
        const isWarm = w % 2 === 0;
        const baseY = height * (0.18 + w * 0.17);
        const freq = 0.0022 + w * 0.00055;
        const amp = 26 + w * 9;
        const scrollShift = scrollOffset * (0.00075 + w * 0.00022);
        const phase = time * (0.28 + w * 0.06) + w * 1.4 + scrollShift;

        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const y =
            baseY +
            Math.sin(x * freq + phase) * amp +
            Math.cos(x * freq * 1.8 - phase * 0.65) * (amp * 0.42);
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = isWarm
          ? `rgba(${RGB.signal}, ${0.045 + w * 0.004})`
          : `rgba(${RGB.amber}, ${0.04 + w * 0.003})`;
        ctx.lineWidth = w === 2 ? 1.2 : 0.9;
        ctx.stroke();
      }
    };

    const getParallaxY = (nodeY: number, depth: number, scrollOffset: number) => {
      const shift = (scrollOffset * depth * 0.24) % height;
      let y = nodeY - shift;
      if (y < -40) y += height + 80;
      if (y > height + 40) y -= height + 80;
      return y;
    };

    const drawFrame = (dt: number, animate: boolean) => {
      if (animate) {
        elapsed += dt;
      }

      smoothX += (pointer.x - smoothX) * Math.min(1, dt * 6);
      smoothY += (pointer.y - smoothY) * Math.min(1, dt * 6);
      smoothScroll += (scrollY - smoothScroll) * Math.min(1, dt * 5);

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle latent-space / loss-landscape contour waves
      drawLatentContours(elapsed, smoothScroll);

      const { linkDist } = getCounts();
      const cursorRange = width < 640 ? 150 : 225;
      const cursorRangeSq = cursorRange * cursorRange;

      // Update nodes & compute screen positions with scroll parallax
      const screenX: number[] = new Array(nodes.length);
      const screenY: number[] = new Array(nodes.length);

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (animate) {
          n.x += n.vx * dt * 52;
          n.y += n.vy * dt * 52;

          if (n.x < -30) n.x = width + 30;
          else if (n.x > width + 30) n.x = -30;
          if (n.y < -30) n.y = height + 30;
          else if (n.y > height + 30) n.y = -30;

          n.activation = Math.max(0, n.activation - dt * 0.65);
        }

        const parallaxX = (smoothX - width * 0.5) * (n.depth - 0.5) * -0.028;
        const sx = n.x + parallaxX;
        const sy = getParallaxY(n.y, n.depth, smoothScroll);
        screenX[i] = sx;
        screenY[i] = sy;

        // Subtle attraction + attention glow near cursor
        if (pointer.active && animate) {
          const dx = smoothX - sx;
          const dy = smoothY - sy;
          const dSq = dx * dx + dy * dy;
          if (dSq < cursorRangeSq) {
            const closeness = 1 - Math.sqrt(dSq) / cursorRange;
            n.activation = Math.max(n.activation, closeness * 0.55);
          }
        }
      }

      // 2. Drifting math tokens (very subtle editorial ML layer)
      ctx.textBaseline = 'middle';
      for (let i = 0; i < tokens.length; i += 1) {
        const tk = tokens[i];
        if (animate) {
          tk.x += tk.vx * dt * 48;
          tk.y += tk.vy * dt * 48;
          if (tk.y < -28) {
            tk.y = height + 28;
            tk.x = Math.random() * width;
          }
          if (tk.x < -80) tk.x = width + 80;
          if (tk.x > width + 80) tk.x = -80;
        }
        const sy = getParallaxY(tk.y, tk.depth * 0.75, smoothScroll);
        const breathe = 0.75 + 0.25 * Math.sin(elapsed * 0.9 + tk.phase);
        const alpha = tk.baseAlpha * breathe;
        ctx.font = `500 ${tk.size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillStyle =
          i % 3 === 0
            ? `rgba(${RGB.signal}, ${alpha * 1.15})`
            : `rgba(${RGB.chalk}, ${alpha})`;
        ctx.fillText(tk.text, tk.x, sy);
      }

      // 3. Weighted synapse connections between nearby nodes
      const maxDistSq = linkDist * linkDist;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        const ax = screenX[i];
        const ay = screenY[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const bx = screenX[j];
          const by = screenY[j];
          const dx = ax - bx;
          const dy = ay - by;
          const distSq = dx * dx + dy * dy;
          if (distSq > maxDistSq) continue;

          const b = nodes[j];
          const strength = 1 - Math.sqrt(distSq) / linkDist;
          const boost = Math.max(a.activation, b.activation);
          const alpha = (strength * 0.14 + strength * boost * 0.24) * ((a.depth + b.depth) * 0.55);

          if (boost > 0.25) {
            ctx.strokeStyle =
              a.hue === 'amber' && b.hue === 'amber'
                ? `rgba(${RGB.amber}, ${alpha})`
                : `rgba(${RGB.signal}, ${alpha})`;
          } else {
            ctx.strokeStyle = `rgba(${RGB.chalk}, ${alpha * 0.72})`;
          }

          ctx.lineWidth = boost > 0.35 ? 1.1 : 0.7;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }
      }

      // 4. Cursor "Query Token" attention vectors (dashed lines to nearby nodes)
      if (pointer.active) {
        ctx.save();
        ctx.setLineDash([3, 5]);
        for (let i = 0; i < nodes.length; i += 1) {
          const sx = screenX[i];
          const sy = screenY[i];
          const dx = smoothX - sx;
          const dy = smoothY - sy;
          const dSq = dx * dx + dy * dy;
          if (dSq > cursorRangeSq) continue;

          const closeness = 1 - Math.sqrt(dSq) / cursorRange;
          ctx.strokeStyle = `rgba(${RGB.signal}, ${closeness * 0.28})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(smoothX, smoothY);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 5. Random ambient forward-propagation pulses
      if (animate && Math.random() < dt * 3.4) {
        const idx = Math.floor(Math.random() * nodes.length);
        spawnPulseFrom(idx, linkDist);
      }

      // Draw & advance traveling signal pulses
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        if (animate) {
          p.t += p.speed * dt;
        }
        if (p.t >= 1) {
          const dest = nodes[p.to];
          if (dest) {
            dest.activation = 1;
            ripples.push({
              x: screenX[p.to],
              y: screenY[p.to],
              r: dest.radius + 1,
              maxR: 18 + dest.depth * 18,
              alpha: 0.45,
              color: p.color,
            });
            // Cascade probabilistically to simulate multi-layer propagation
            if (Math.random() < 0.36 && pulses.length < 28) {
              spawnPulseFrom(p.to, linkDist, p.color);
            }
          }
          pulses.splice(i, 1);
          continue;
        }

        const ax = screenX[p.from];
        const ay = screenY[p.from];
        const bx = screenX[p.to];
        const by = screenY[p.to];

        // Avoid stretching across wraparound edges
        const dx = bx - ax;
        const dy = by - ay;
        if (dx * dx + dy * dy > maxDistSq * 2.2) {
          pulses.splice(i, 1);
          continue;
        }

        const px = ax + dx * p.t;
        const py = ay + dy * p.t;
        const tailT = Math.max(0, p.t - 0.22);
        const tx = ax + dx * tailT;
        const ty = ay + dy * tailT;
        const rgb = RGB[p.color];

        const grad = ctx.createLinearGradient(tx, ty, px, py);
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(1, `rgba(${rgb}, ${0.78 * p.depth})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.65 * p.depth + 0.4;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = `rgba(${rgb}, ${0.95 * p.depth})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.9 * p.depth + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Activation ripples & click gradient waves
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        if (animate) {
          rp.r += (rp.maxR - rp.r) * Math.min(1, dt * 4.2) + dt * 12;
          rp.alpha -= dt * 0.62;
        }
        if (rp.alpha <= 0.01 || rp.r >= rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${RGB[rp.color]}, ${rp.alpha})`;
        ctx.lineWidth = rp.maxR > 80 ? 1.4 : 0.9;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 7. Neural nodes (with soft radial glow when activated)
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const sx = screenX[i];
        const sy = screenY[i];
        const breathe = 0.85 + 0.15 * Math.sin(elapsed * 1.4 + n.phase);
        const rgb = RGB[n.hue];
        const coreAlpha = (0.28 + n.depth * 0.34 + n.activation * 0.42) * breathe;

        if (n.activation > 0.08 || n.hue !== 'chalk') {
          const glowR = n.radius * (2.9 + n.activation * 3.4);
          const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
          glow.addColorStop(0, `rgba(${rgb}, ${(0.12 + n.activation * 0.32) * n.depth})`);
          glow.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.95, coreAlpha)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, n.radius * (1 + n.activation * 0.35), 0, Math.PI * 2);
        ctx.fill();

        // Crisp center spark for highly activated neurons
        if (n.activation > 0.45) {
          ctx.fillStyle = `rgba(255, 248, 242, ${(n.activation - 0.35) * 0.85})`;
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(0.8, n.radius * 0.45), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (now: number) => {
      if (isHidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      drawFrame(dt, true);
      rafId = window.requestAnimationFrame(tick);
    };

    const handleMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const handleClick = (e: MouseEvent) => {
      const { linkDist } = getCounts();
      const cx = e.clientX;
      const cy = e.clientY;

      // Expanding gradient wave ring
      ripples.push({
        x: cx,
        y: cy,
        r: 8,
        maxR: width < 640 ? 150 : 240,
        alpha: 0.42,
        color: 'signal',
      });

      // Fire pulses from nearby nodes outward
      let fired = 0;
      for (let i = 0; i < nodes.length && fired < 5; i += 1) {
        const sy = getParallaxY(nodes[i].y, nodes[i].depth, smoothScroll);
        const dx = nodes[i].x - cx;
        const dy = sy - cy;
        if (dx * dx + dy * dy < 260 * 260) {
          nodes[i].activation = 1;
          spawnPulseFrom(i, linkDist, fired % 2 === 0 ? 'signal' : 'amber');
          fired += 1;
        }
      }
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !reduced && !rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();

    if (reduced) {
      const handleReducedResize = () => {
        resize();
        drawFrame(0.016, false);
      };
      drawFrame(0.016, false);
      window.addEventListener('resize', handleReducedResize, { passive: true });
      return () => {
        window.removeEventListener('resize', handleReducedResize);
      };
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('click', handleClick);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
