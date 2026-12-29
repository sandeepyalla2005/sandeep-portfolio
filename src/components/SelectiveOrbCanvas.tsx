import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Interactive dark-mode Three.js neural sculpture flanking the hero centerpiece.
 * Delicate wireframe geodesic shell + luminous cobalt/violet orbital particles.
 */
function NeuralSculpture({ reduced }: { reduced: boolean }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const cloudGeo = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));

    const c1 = new THREE.Color('#3B82F6');
    const c2 = new THREE.Color('#8B5CF6');
    const c3 = new THREE.Color('#22D3EE');

    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const y = 1 - 2 * t;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const radius = 2.08 + (i % 5) * 0.14;

      positions[i * 3] = Math.cos(theta) * r * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = Math.sin(theta) * r * radius;

      const mix = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
      colors[i * 3] = mix.r;
      colors[i * 3 + 1] = mix.g;
      colors[i * 3 + 2] = mix.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      cloudGeo.dispose();
    };
  }, [cloudGeo]);

  useFrame((state, delta) => {
    if (reduced) return;
    const d = Math.min(delta, 0.05);
    const px = state.pointer.x || 0;
    const py = state.pointer.y || 0;

    if (outerRef.current) {
      outerRef.current.rotation.y += d * 0.11;
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        -py * 0.35 + Math.sin(state.clock.elapsedTime * 0.25) * 0.12,
        0.04
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= d * 0.16;
      innerRef.current.rotation.z += d * 0.08;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += d * 0.06;
      pointsRef.current.rotation.z = THREE.MathUtils.lerp(
        pointsRef.current.rotation.z,
        px * 0.25,
        0.04
      );
    }
  });

  return (
    <group>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.95, 1]} />
        <meshBasicMaterial color="#3B82F6" wireframe transparent opacity={0.18} />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.38, 1]} />
        <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.22} />
      </mesh>
      <points ref={pointsRef} geometry={cloudGeo}>
        <pointsMaterial
          vertexColors
          size={0.048}
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function SelectiveOrbCanvas({ reduced }: { reduced: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.4], fov: 44 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
        style={{ background: 'transparent' }}
      >
        <NeuralSculpture reduced={reduced} />
      </Canvas>
    </div>
  );
}
