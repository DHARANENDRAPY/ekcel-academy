import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { HeroStaticFallback } from './Fallbacks';

class WebGLErrorBoundary extends React.Component<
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

/**
 * Loads /assets/logo-ekcel.jpg into an offscreen canvas, detects the exact
 * bounding box of the signature yellow upward-arrow 'e' mark in the upper region,
 * and redraws it mathematically DEAD-CENTER inside a 512x512 white disc texture.
 */
function useCenteredLogoTexture(url: string) {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    let active = true;
    let createdTex: THREE.CanvasTexture | null = null;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = url;

    img.onload = () => {
      if (!active) return;

      // Step 1: Draw source image to inspect pixels
      const probe = document.createElement('canvas');
      probe.width = img.naturalWidth || img.width;
      probe.height = img.naturalHeight || img.height;
      const pCtx = probe.getContext('2d', { willReadFrequently: true });
      if (!pCtx) return;
      pCtx.drawImage(img, 0, 0);

      // Scan upper 62% of image to isolate only the signature 'e'-arrow mark (above text)
      const w = probe.width;
      const h = Math.floor(probe.height * 0.62);
      const data = pCtx.getImageData(0, 0, w, h).data;

      let minX = w;
      let minY = h;
      let maxX = 0;
      let maxY = 0;
      let found = false;

      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const i = (y * w + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // Detect any non-white pixel (black outline or yellow fill)
          if (r < 238 || g < 238 || b < 230) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
            found = true;
          }
        }
      }

      // Step 2: Redraw tightly cropped mark EXACTLY centered on a 512x512 white canvas
      const size = 512;
      const out = document.createElement('canvas');
      out.width = size;
      out.height = size;
      const oCtx = out.getContext('2d');
      if (!oCtx) return;

      oCtx.fillStyle = '#ffffff';
      oCtx.fillRect(0, 0, size, size);

      if (found && maxX > minX && maxY > minY) {
        const bw = maxX - minX;
        const bh = maxY - minY;
        const maxSide = Math.max(bw, bh);
        // Occupy ~74% of the white disc diameter for crisp, unmistakable branding
        const target = size * 0.74;
        const scale = target / maxSide;
        const drawW = bw * scale;
        const drawH = bh * scale;
        const dx = (size - drawW) / 2;
        const dy = (size - drawH) / 2;

        oCtx.imageSmoothingEnabled = true;
        oCtx.imageSmoothingQuality = 'high';
        oCtx.drawImage(probe, minX, minY, bw, bh, dx, dy, drawW, drawH);
      } else {
        oCtx.drawImage(img, 0, 0, size, size);
      }

      createdTex = new THREE.CanvasTexture(out);
      createdTex.colorSpace = THREE.SRGBColorSpace;
      createdTex.anisotropy = 4;
      createdTex.needsUpdate = true;
      setTexture(createdTex);
    };

    return () => {
      active = false;
      if (createdTex) createdTex.dispose();
    };
  }, [url]);

  return texture;
}

function EkcelLogoCrest() {
  const logoTexture = useCenteredLogoTexture('assets/logo-ekcel.jpg');

  return (
    <group position={[0, 0.56, 0.22]}>
      {/* Outer beveled gold rim bezel */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.26, 1.3, 0.18, 64]} />
        <meshStandardMaterial
          color="#fbdb31"
          metalness={0.86}
          roughness={0.18}
          emissive="#fbdb31"
          emissiveIntensity={0.22}
        />
      </mesh>

      {/* Deep royal blue recessed collar */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.015]}>
        <cylinderGeometry args={[1.17, 1.17, 0.17, 64]} />
        <meshStandardMaterial color="#0b2859" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Front white medallion disc with mathematically centered Ekcel mark */}
      <mesh position={[0, 0, 0.11]}>
        <circleGeometry args={[1.12, 64]} />
        {logoTexture ? (
          <meshBasicMaterial key="logo-front-ready" map={logoTexture} toneMapped={false} />
        ) : (
          <meshBasicMaterial key="logo-front-loading" color="#ffffff" />
        )}
      </mesh>

      {/* Back disc so the crest reads cleanly from both sides */}
      <mesh position={[0, 0, -0.11]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[1.12, 64]} />
        {logoTexture ? (
          <meshBasicMaterial key="logo-back-ready" map={logoTexture} toneMapped={false} />
        ) : (
          <meshBasicMaterial key="logo-back-loading" color="#ffffff" />
        )}
      </mesh>

      {/* Subtle orbiting gold halo ring around perimeter (never cuts across logo face) */}
      <mesh rotation={[0.14, 0.08, 0]}>
        <torusGeometry args={[1.45, 0.016, 16, 96]} />
        <meshStandardMaterial
          color="#fbdb31"
          metalness={0.9}
          roughness={0.16}
          emissive="#fbdb31"
          emissiveIntensity={0.34}
        />
      </mesh>
    </group>
  );
}

function SculptedUpwardArrow() {
  const arrowGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.55, -0.35);
    shape.lineTo(0.18, 0.25);
    shape.lineTo(0.02, 0.42);
    shape.lineTo(0.58, 0.45);
    shape.lineTo(0.45, -0.08);
    shape.lineTo(0.3, 0.08);
    shape.lineTo(-0.42, -0.5);
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
    });
  }, []);

  useEffect(() => () => arrowGeo.dispose(), [arrowGeo]);

  return (
    <mesh
      geometry={arrowGeo}
      position={[1.38, 1.3, -0.32]}
      scale={0.54}
      rotation={[0.1, -0.25, 0.05]}
    >
      <meshStandardMaterial
        color="#fbdb31"
        metalness={0.88}
        roughness={0.18}
        emissive="#fbdb31"
        emissiveIntensity={0.35}
      />
    </mesh>
  );
}

function EkcelSignatureSculpture({
  scrollProgress,
  isMobile,
}: {
  scrollProgress: React.MutableRefObject<number>;
  isMobile: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const pointerSmooth = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  // Auto-fit sculpture cleanly inside narrow phone viewports
  const fitScale = Math.min(1, viewport.width / 5.4);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const sp = scrollProgress.current;

    pointerSmooth.current.x = THREE.MathUtils.lerp(
      pointerSmooth.current.x,
      state.pointer.x,
      delta * 3.5
    );
    pointerSmooth.current.y = THREE.MathUtils.lerp(
      pointerSmooth.current.y,
      state.pointer.y,
      delta * 3.5
    );

    if (rootRef.current) {
      const autoYaw = isMobile ? Math.sin(t * 0.65) * 0.28 : Math.sin(t * 0.4) * 0.16;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointerSmooth.current.x * 0.35 + autoYaw + sp * 0.85,
        delta * 3
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -pointerSmooth.current.y * 0.15 + sp * 0.18,
        delta * 3
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        -sp * 0.45,
        delta * 3
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.18;
      ringRef.current.rotation.x = Math.PI * 0.38 + Math.sin(t * 0.35) * 0.06;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = -t * 0.1;
      outerRingRef.current.rotation.y = Math.cos(t * 0.25) * 0.14;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.05, 0]} scale={fitScale}>
      <mesh ref={ringRef} scale={2.25}>
        <torusGeometry args={[1, 0.01, 16, 128]} />
        <meshStandardMaterial
          color="#fbdb31"
          metalness={0.82}
          roughness={0.22}
          emissive="#fbdb31"
          emissiveIntensity={0.26}
        />
      </mesh>
      <mesh ref={outerRingRef} scale={2.72} rotation={[Math.PI * 0.58, 0.35, 0]}>
        <torusGeometry args={[1, 0.005, 12, 128]} />
        <meshStandardMaterial
          color="#7da6f7"
          metalness={0.6}
          roughness={0.35}
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Three ascending architectural plinths */}
      <group position={[0, -1.25, -0.25]}>
        {[
          { x: -1.06, h: 0.52, color: '#1b4fa3', accent: false },
          { x: 0, h: 0.84, color: '#0f3e8c', accent: false },
          { x: 1.06, h: 1.18, color: '#0a2d6e', accent: true },
        ].map((step, idx) => (
          <group key={idx} position={[step.x, step.h / 2 - 0.3, idx * 0.1]}>
            <mesh>
              <boxGeometry args={[0.64, step.h, 0.64]} />
              <meshStandardMaterial color={step.color} metalness={0.45} roughness={0.32} />
            </mesh>
            <mesh position={[0, step.h / 2 + 0.015, 0]}>
              <boxGeometry args={[0.66, 0.032, 0.66]} />
              <meshStandardMaterial
                color={step.accent ? '#fbdb31' : '#93b7fb'}
                metalness={0.85}
                roughness={0.2}
                emissive={step.accent ? '#fbdb31' : '#3b82f6'}
                emissiveIntensity={step.accent ? 0.42 : 0.14}
              />
            </mesh>
          </group>
        ))}
      </group>

      <Float speed={1.65} rotationIntensity={0.12} floatIntensity={0.28}>
        <EkcelLogoCrest />
      </Float>

      <Float speed={2.1} rotationIntensity={0.16} floatIntensity={0.2}>
        <SculptedUpwardArrow />
      </Float>

      <Sparkles
        count={isMobile ? 12 : 24}
        scale={5.0}
        size={isMobile ? 1.8 : 1.6}
        speed={0.25}
        opacity={0.45}
        color="#fbdb31"
      />
    </group>
  );
}

export default function HeroScene({ isMobile = false }: { isMobile?: boolean }) {
  const scrollProgress = useRef(0);
  const [ready, setReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setReady(true);
    const onScroll = () => {
      const max = Math.max(window.innerHeight, 600);
      scrollProgress.current = Math.min(window.scrollY / max, 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!ready || contextLost) return <HeroStaticFallback />;

  return (
    <WebGLErrorBoundary fallback={<HeroStaticFallback />}>
      <div className="h-full w-full touch-pan-y" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0.2, 6.2], fov: 42 }}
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
          <ambientLight intensity={0.85} color="#e6efff" />
          <directionalLight position={[5, 6, 7]} intensity={1.65} color="#fff9eb" />
          <directionalLight position={[-5, -2, -3]} intensity={0.75} color="#4a80ec" />
          <pointLight position={[0, 2.5, 3]} intensity={1.2} color="#fbdb31" distance={8} />
          <EkcelSignatureSculpture scrollProgress={scrollProgress} isMobile={isMobile} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
