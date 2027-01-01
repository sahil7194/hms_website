'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

/** Brand colours (globals.css tokens) for the WebGL scene. */
const LOGO_NAVY = '#022f50';
const LOGO_TEAL = '#02a799';
const TEAL = '#087f8c';
const BRAND_LIGHT = '#19a99a';
const SUN = '#f4b942';
const MINT = '#d9f2ed';

/**
 * Logo mark coordinates (LOGO_MARK in components/logo.tsx) recentred on the A, y pointing up,
 * scaled so the mark keeps the size the scene was tuned for.
 */
const K = 1.06;
const P = (x: number, y: number) => new THREE.Vector2((x - 316.5) * K, (370 - y) * K);

function useLogoGeometry() {
  return useMemo(() => {
    // The "A" body: same outline as LOGO_MARK.body.
    const s = new THREE.Shape();
    const pts: [number, number][] = [[258, 172], [375, 172], [528.5, 567.5], [402, 567.5], [316.5, 353], [231, 567.5], [104.5, 567.5]];
    pts.forEach(([x, y], i) => (i ? s.lineTo(P(x, y).x, P(x, y).y) : s.moveTo(P(x, y).x, P(x, y).y)));
    s.closePath();
    const body = new THREE.ExtrudeGeometry(s, {
      depth: 70,
      bevelEnabled: true,
      bevelThickness: 12,
      bevelSize: 7,
      bevelSegments: 5,
    });
    body.translate(0, 0, -35);

    // The arc (LOGO_MARK.arc) as a tube that bows out in front of the legs, like a ring around the A.
    const v3 = (x: number, y: number, z: number) => new THREE.Vector3(P(x, y).x, P(x, y).y, z);
    const curve = new THREE.CubicBezierCurve3(v3(90, 482, 20), v3(165, 358, 118), v3(468, 358, 118), v3(543, 482, 20));
    const swoosh = new THREE.TubeGeometry(curve, 96, (43 / 2) * K, 20, false);
    return { body, swoosh, cross: P(316.5, 292) };
  }, []);
}

/** Pointer position in -1..1, read from the window so the canvas can stay pointer-events: none. */
function usePointer() {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  return pointer;
}

function LogoMark({ still }: { still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pointer = usePointer();
  const { body, swoosh, cross } = useLogoGeometry();
  // Keep the mark in the strip right of the product demo, whatever the canvas width.
  const right = useThree((s) => s.viewport.width / 2) - 0.8;

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = still ? 0 : state.clock.elapsedTime;
    const targetY = -0.25 + Math.sin(t * 0.35) * 0.18 + pointer.current.x * 0.25;
    const targetX = 0.12 + Math.cos(t * 0.3) * 0.06 - pointer.current.y * 0.15;
    const k = 1 - Math.exp(-delta * 3);
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += (targetX - g.rotation.x) * k;
  });

  return (
    <group ref={group} position={[right, 0.05, 0]} rotation={[0.12, -0.25, 0.04]} scale={0.0024}>
      <mesh geometry={body} castShadow>
        <meshPhysicalMaterial color={LOGO_NAVY} roughness={0.32} metalness={0.15} clearcoat={1} clearcoatRoughness={0.18} />
      </mesh>
      {/* The cross, standing proud of the front face. */}
      <group position={[cross.x, cross.y, 52]}>
        <RoundedBox args={[36 * K, 131 * K, 22]} radius={10} smoothness={4}>
          <meshStandardMaterial color="#ffffff" roughness={0.25} />
        </RoundedBox>
        <RoundedBox args={[131 * K, 36 * K, 22]} radius={10} smoothness={4}>
          <meshStandardMaterial color="#ffffff" roughness={0.25} />
        </RoundedBox>
      </group>
      <mesh geometry={swoosh}>
        <meshPhysicalMaterial color={LOGO_TEAL} roughness={0.22} clearcoat={1} emissive={BRAND_LIGHT} emissiveIntensity={0.12} />
      </mesh>
    </group>
  );
}

/** A two-tone capsule, like a tablet. */
function Pill({ color }: { color: string }) {
  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <mesh position={[0, 0.14, 0]}>
        <capsuleGeometry args={[0.16, 0.28, 8, 24]} />
        <meshPhysicalMaterial color={color} roughness={0.25} clearcoat={0.8} />
      </mesh>
      <mesh position={[0, -0.14, 0]}>
        <capsuleGeometry args={[0.16, 0.28, 8, 24]} />
        <meshPhysicalMaterial color="#ffffff" roughness={0.3} clearcoat={0.8} />
      </mesh>
    </group>
  );
}

function Cross({ color, size = 0.42 }: { color: string; size?: number }) {
  const w = size * 0.32;
  return (
    <group rotation={[0.3, 0.4, 0.2]}>
      <RoundedBox args={[w, size, w]} radius={w * 0.35} smoothness={4}>
        <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.6} />
      </RoundedBox>
      <RoundedBox args={[size, w, w]} radius={w * 0.35} smoothness={4}>
        <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.6} />
      </RoundedBox>
    </group>
  );
}

const FLOATERS: { pos: [number, number, number]; speed: number; node: React.ReactNode }[] = [
  { pos: [-2.1, 1.95, -0.6], speed: 1.6, node: <Pill color={TEAL} /> },
  { pos: [3.05, 1.35, 0.2], speed: 1.2, node: <Cross color={SUN} size={0.4} /> },
  { pos: [-2.6, -2.15, -0.2], speed: 1.4, node: <Cross color={BRAND_LIGHT} size={0.34} /> },
  { pos: [0.4, -2.45, 0.4], speed: 1.8, node: <Pill color={SUN} /> },
  {
    pos: [-2.75, 0.1, -0.6],
    speed: 1.1,
    node: (
      <mesh>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshPhysicalMaterial color={MINT} roughness={0.15} clearcoat={1} />
      </mesh>
    ),
  },
];

export default function HeroScene({ active, still, onReady }: { active: boolean; still: boolean; onReady: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={!active ? 'never' : still ? 'demand' : 'always'}
      onCreated={() => onReady()}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 6]} intensity={1.7} />
      <directionalLight position={[-6, -2, 3]} intensity={0.5} color={MINT} />
      {/* Studio reflections from in-scene light panels: no HDR download. */}
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.4} position={[0, 4, 4]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} color={MINT} position={[-5, 0, 2]} scale={[2, 6, 1]} />
        <Lightformer form="circle" intensity={1.5} position={[5, -2, 3]} scale={2} />
      </Environment>

      <LogoMark still={still} />
      {FLOATERS.map((f, i) => (
        <Float key={i} position={f.pos} speed={still ? 0 : f.speed} rotationIntensity={still ? 0 : 0.8} floatIntensity={still ? 0 : 0.9}>
          {f.node}
        </Float>
      ))}
    </Canvas>
  );
}
