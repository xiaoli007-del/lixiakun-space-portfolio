import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { memo, useMemo, useRef } from 'react';
import type { Points as ThreePoints } from 'three';

function MovingStars() {
  const ref = useRef<ThreePoints>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(900 * 3);
    for (let i = 0; i < arr.length; i += 3) {
      arr[i] = (Math.random() - 0.5) * 16;
      arr[i + 1] = (Math.random() - 0.5) * 10;
      arr[i + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.025 + pointer.x * 0.04;
    ref.current.rotation.x = pointer.y * 0.03;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial color="#050505" size={0.014} sizeAttenuation transparent opacity={0.2} />
    </Points>
  );
}

function StarCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.8], fov: 58 }}
      dpr={[1, 1.45]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
    >
      <MovingStars />
    </Canvas>
  );
}

const MemoStarCanvas = memo(StarCanvas);

export default function StarfieldScene() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" data-depth="-0.08">
      <div className="absolute inset-0 bg-white" data-depth="-0.12" />
      <div className="absolute inset-0 scanline opacity-20" data-depth="-0.18" />
      <MemoStarCanvas />
    </div>
  );
}
