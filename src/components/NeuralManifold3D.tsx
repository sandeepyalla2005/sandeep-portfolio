import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Custom WebGL particle manifold — 3,600 luminous points distributed across
 * a sculpted twisted torus-knot / neural attractor unique to Sandeep Yalla.
 * Reacts subtly to pointer tilt with organic breathing drift.
 */
function ParticleManifold({ reduced }: { reduced: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const count = 3600;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count);

    // Restrained palette: crisp ice-white core, electric cyan/blue, soft violet rim
    const cIce = new THREE.Color('#E0F2FE');
    const cBlue = new THREE.Color('#3B82F6');
    const cCyan = new THREE.Color('#22D3EE');
    const cViolet = new THREE.Color('#8B5CF6');

    let rng = 13379001;
    const rand = () => {
      rng = (rng * 1664525 + 1013904223) >>> 0;
      return rng / 4294967296;
    };

    // Twisted (2,3) torus knot volume with feathered neural scatter
    const p = 2;
    const q = 3;

    for (let i = 0; i < count; i++) {
      const u = rand() * Math.PI * 2;
      const v = rand() * Math.PI * 2;

      const knotR = 1.28 + 0.56 * Math.cos(q * u);
      const cx = knotR * Math.cos(p * u);
      const cy = knotR * Math.sin(p * u);
      const cz = 0.62 * Math.sin(q * u);

      // Tube radius with soft cloud falloff (denser core, glowing halo)
      const radialSpread = Math.pow(rand(), 1.65) * 0.48 + 0.04;
      const nx = Math.cos(p * u) * Math.cos(v);
      const ny = Math.sin(p * u) * Math.cos(v);
      const nz = Math.sin(v);

      const x = cx + nx * radialSpread + (rand() - 0.5) * 0.14;
      const y = cy + ny * radialSpread + (rand() - 0.5) * 0.14;
      const z = cz + nz * radialSpread + (rand() - 0.5) * 0.14;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Color blend along knot phase + radial brightness
      const phase = (Math.sin(q * u) + 1) * 0.5;
      const col = new THREE.Color().copy(cBlue).lerp(cViolet, phase);
      if (radialSpread < 0.14 && rand() > 0.35) {
        col.lerp(cIce, 0.72);
      } else if (rand() > 0.68) {
        col.lerp(cCyan, 0.58);
      }

      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      sizes[i] = radialSpread < 0.16 ? 1.8 + rand() * 2.4 : 0.9 + rand() * 1.9;
      seeds[i] = rand() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: `
        attribute float aSize;
        attribute float aSeed;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vColor = color;
          float pulse = 0.75 + 0.25 * sin(uTime * 1.8 + aSeed);
          vAlpha = pulse;
          vec3 pos = position;
          pos += normalize(position) * (0.032 * sin(uTime * 0.9 + aSeed * 1.7));
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * pulse * uPixelRatio * (16.0 / -mv.z), 1.4, 14.0);
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c);
          if (d > 0.5) discard;
          float halo = smoothstep(0.5, 0.0, d);
          float core = smoothstep(0.24, 0.0, d);
          vec3 col = mix(vColor, vec3(1.0), core * 0.65);
          gl_FragColor = vec4(col, halo * vAlpha * 0.88);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    });

    return { geometry: geo, material: mat };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    if (!reduced) {
      material.uniforms.uTime.value = state.clock.elapsedTime;
    }

    if (pointsRef.current) {
      const px = state.pointer.x || 0;
      const py = state.pointer.y || 0;
      if (!reduced) {
        pointsRef.current.rotation.y += d * 0.14;
      }
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        0.38 - py * 0.28,
        0.045
      );
      pointsRef.current.rotation.z = THREE.MathUtils.lerp(
        pointsRef.current.rotation.z,
        -0.25 + px * 0.22,
        0.045
      );
    }
  });

  return <points ref={pointsRef} geometry={geometry} material={material} scale={0.96} />;
}

export default function NeuralManifold3D({ reduced }: { reduced: boolean }) {
  return (
    <div
      className="relative h-full w-full"
      aria-label="Interactive 3D neural particle manifold"
      role="img"
    >
      <Canvas
        camera={{ position: [0, 0, 5.1], fov: 44 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
        style={{ background: 'transparent' }}
      >
        <ParticleManifold reduced={reduced} />
      </Canvas>
    </div>
  );
}
