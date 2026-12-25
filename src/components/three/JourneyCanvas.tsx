import React, { useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { JourneyStaticFallback } from './Fallbacks';

class JourneyErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function PathwayPillars({ activeStage }: { activeStage: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Mesh>(null);
  const ringRefs = useRef<(THREE.Mesh | null)[]>([]);
  const { viewport } = useThree();

  // Center the 3D group horizontally and dynamically scale to fit any viewport
  const fitScale = Math.min(1, viewport.width / 5.2, viewport.height / 3.8);

  const pillars = [
    { x: -1.48, height: 1.05, z: -0.18 },
    { x: 0, height: 1.85, z: 0 },
    { x: 1.48, height: 2.65, z: 0.18 },
  ];

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const targetRotY = (activeStage - 1) * -0.18 + Math.sin(t * 0.35) * 0.05;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        delta * 3
      );
    }

    const active = pillars[activeStage] ?? pillars[0];
    if (beaconRef.current) {
      beaconRef.current.position.x = THREE.MathUtils.lerp(
        beaconRef.current.position.x,
        active.x,
        delta * 4.5
      );
      beaconRef.current.position.y = THREE.MathUtils.lerp(
        beaconRef.current.position.y,
        active.height - 1.25 + 0.52 + Math.sin(t * 2.2) * 0.07,
        delta * 4.5
      );
      beaconRef.current.position.z = THREE.MathUtils.lerp(
        beaconRef.current.position.z,
        active.z,
        delta * 4.5
      );
      beaconRef.current.rotation.y = t * 0.9;
    }

    ringRefs.current.forEach((ring, idx) => {
      if (!ring) return;
      const targetScale = idx === activeStage ? 1.12 : 0.84;
      ring.scale.x = THREE.MathUtils.lerp(ring.scale.x, targetScale, delta * 4);
      ring.scale.y = THREE.MathUtils.lerp(ring.scale.y, targetScale, delta * 4);
      ring.rotation.z = t * (idx === activeStage ? 0.55 : 0.15);
    });
  });

  return (
    <group ref={groupRef} position={[0, -0.15, 0]} scale={fitScale}>
      {/* Ground architectural slab — sized tightly so edges never clip */}
      <mesh position={[0, -1.32, 0]}>
        <boxGeometry args={[4.6, 0.14, 1.85]} />
        <meshStandardMaterial color="#0b2859" roughness={0.45} metalness={0.35} />
      </mesh>

      {/* Connecting rising golden rail */}
      <mesh position={[0, 0.42, 0]} rotation={[0, -0.12, 0.49]}>
        <boxGeometry args={[3.48, 0.04, 0.04]} />
        <meshStandardMaterial
          color="#fbdb31"
          metalness={0.85}
          roughness={0.22}
          emissive="#fbdb31"
          emissiveIntensity={0.32}
        />
      </mesh>

      {pillars.map((p, idx) => {
        const isActive = idx === activeStage;
        const isCompleted = idx < activeStage;
        return (
          <group key={idx} position={[p.x, p.height / 2 - 1.25, p.z]}>
            <RoundedBox args={[0.92, p.height, 0.92]} radius={0.05} smoothness={3}>
              <meshStandardMaterial
                color={isActive ? '#1754b5' : isCompleted ? '#0d3b85' : '#0a2550'}
                metalness={isActive ? 0.55 : 0.35}
                roughness={isActive ? 0.24 : 0.48}
                emissive={isActive ? '#1a56c4' : '#000000'}
                emissiveIntensity={isActive ? 0.28 : 0}
              />
            </RoundedBox>

            <mesh position={[0, p.height / 2 + 0.025, 0]}>
              <boxGeometry args={[0.96, 0.05, 0.96]} />
              <meshStandardMaterial
                color={isActive ? '#fbdb31' : isCompleted ? '#f0d75a' : '#5076b8'}
                metalness={0.86}
                roughness={0.2}
                emissive={isActive ? '#fbdb31' : '#000000'}
                emissiveIntensity={isActive ? 0.5 : 0}
              />
            </mesh>

            <mesh
              ref={(el) => {
                ringRefs.current[idx] = el;
              }}
              position={[0, p.height / 2 + 0.16, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <torusGeometry args={[0.52, 0.012, 12, 48]} />
              <meshStandardMaterial
                color={isActive ? '#fbdb31' : '#6c95dc'}
                transparent
                opacity={isActive ? 0.9 : 0.25}
              />
            </mesh>
          </group>
        );
      })}

      {/* Floating active stage beacon */}
      <mesh ref={beaconRef} position={[-1.48, 0.35, -0.18]} rotation={[0, Math.PI / 4, Math.PI / 4]}>
        <octahedronGeometry args={[0.19, 0]} />
        <meshStandardMaterial
          color="#fbdb31"
          metalness={0.9}
          roughness={0.14}
          emissive="#fbdb31"
          emissiveIntensity={0.65}
        />
      </mesh>
    </group>
  );
}

export default function JourneyCanvas({
  activeStage,
  isMobile = false,
}: {
  activeStage: number;
  isMobile?: boolean;
}) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) return <JourneyStaticFallback activeStage={activeStage} />;

  return (
    <JourneyErrorBoundary fallback={<JourneyStaticFallback activeStage={activeStage} />}>
      <div className="h-full w-full touch-pan-y" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 1.15, 7.1], fov: 38 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
          style={{ touchAction: 'pan-y' }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            canvas.addEventListener('webglcontextlost', handleLost, false);
          }}
        >
          <ambientLight intensity={0.78} color="#dbeafe" />
          <directionalLight position={[4, 6, 5]} intensity={1.6} color="#fff7e2" />
          <directionalLight position={[-4, 1, -2]} intensity={0.75} color="#4a80ec" />
          <pointLight position={[0, 3, 2]} intensity={1.1} color="#fbdb31" distance={8} />
          <PathwayPillars activeStage={activeStage} />
        </Canvas>
      </div>
    </JourneyErrorBoundary>
  );
}
