"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function createWindowTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Deep emerald architectural glass base
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#104c36");
  grad.addColorStop(0.5, "#0a3324");
  grad.addColorStop(1, "#041c13");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  // Fine architectural mullions
  ctx.strokeStyle = "rgba(218, 180, 102, 0.28)";
  ctx.lineWidth = 1.5;
  for (let x = 0; x <= 256; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += 18) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }

  // Warm illuminated interior office windows (deterministic pattern)
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let y = 8; y < 500; y += 18) {
    for (let x = 4; x < 248; x += 24) {
      const r = rand();
      if (r > 0.56) {
        const bright = r > 0.86;
        ctx.fillStyle = bright
          ? "rgba(255, 224, 150, 0.92)"
          : "rgba(220, 178, 92, 0.52)";
        ctx.fillRect(x, y, 16, 10);
      } else if (r < 0.14) {
        ctx.fillStyle = "rgba(72, 185, 138, 0.35)";
        ctx.fillRect(x, y, 16, 10);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface TowerSpec {
  pos: [number, number, number];
  size: [number, number, number];
  style: "spire" | "burj" | "tiered" | "obelisk" | "slab";
  hasCrown?: boolean;
}

const DOHA_CLUSTER: TowerSpec[] = [
  // Hero centerpiece Burj Doha inspired lattice tower
  { pos: [0.0, 0, 0.0], size: [0.95, 5.2, 0.95], style: "burj", hasCrown: true },
  // Flanking sculptural towers
  { pos: [-1.45, 0, -0.55], size: [0.92, 4.15, 0.82], style: "obelisk", hasCrown: true },
  { pos: [1.52, 0, -0.35], size: [1.05, 3.85, 0.88], style: "tiered", hasCrown: true },
  // Twin mid-ground slabs
  { pos: [-2.55, 0, 0.45], size: [0.78, 2.95, 0.72], style: "slab", hasCrown: true },
  { pos: [2.45, 0, 0.65], size: [0.82, 3.25, 0.76], style: "spire", hasCrown: true },
  // Depth horizon towers
  { pos: [-0.9, 0, -1.65], size: [0.85, 3.3, 0.85], style: "tiered" },
  { pos: [0.95, 0, -1.85], size: [0.88, 2.9, 0.82], style: "slab" },
  { pos: [-2.15, 0, -1.95], size: [0.9, 2.2, 0.8], style: "burj" },
  { pos: [2.25, 0, -1.7], size: [0.95, 2.45, 0.85], style: "obelisk" },
  // Foreground podium accents
  { pos: [-1.25, 0, 1.35], size: [0.68, 1.65, 0.68], style: "slab" },
  { pos: [1.22, 0, 1.4], size: [0.7, 1.85, 0.68], style: "tiered" },
  { pos: [0.0, 0, 1.85], size: [0.62, 1.25, 0.62], style: "obelisk" },
];

function ArchitecturalTower({
  spec,
  windowTex,
}: {
  spec: TowerSpec;
  windowTex: THREE.CanvasTexture | null;
}) {
  const [w, h, d] = spec.size;
  const [x, , z] = spec.pos;

  const geometry = useMemo(() => {
    switch (spec.style) {
      case "burj":
        return new THREE.CylinderGeometry(w * 0.36, w * 0.54, h, 24, 1);
      case "spire":
        return new THREE.CylinderGeometry(w * 0.14, w * 0.55, h, 6, 1);
      case "obelisk":
        return new THREE.CylinderGeometry(w * 0.32, w * 0.64, h, 4, 1);
      default:
        return new THREE.BoxGeometry(w, h, d);
    }
  }, [spec.style, w, h, d]);

  const edges = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      edges.dispose();
    };
  }, [geometry, edges]);

  return (
    <group position={[x, h / 2 - 2.15, z]}>
      {/* Main lit glass tower */}
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          map={windowTex ?? undefined}
          emissiveMap={windowTex ?? undefined}
          emissive="#e0b662"
          emissiveIntensity={0.75}
          color="#13593f"
          metalness={0.82}
          roughness={0.2}
        />
      </mesh>

      {/* Crisp gleaming champagne-brass edge outline */}
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#f0d08a" transparent opacity={0.85} />
      </lineSegments>

      {/* Architectural brass lattice sleeve on Burj Doha hero tower */}
      {spec.style === "burj" && (
        <mesh scale={[1.05, 1.0, 1.05]}>
          <cylinderGeometry args={[w * 0.36, w * 0.54, h * 0.96, 12, 8, true]} />
          <meshStandardMaterial
            color="#e6c47a"
            wireframe
            metalness={0.95}
            roughness={0.18}
            transparent
            opacity={0.42}
          />
        </mesh>
      )}

      {/* Tiered architectural setback */}
      {spec.style === "tiered" && (
        <group position={[0, h / 2 + 0.36, 0]}>
          <mesh castShadow>
            <boxGeometry args={[w * 0.64, 0.72, d * 0.64]} />
            <meshStandardMaterial
              color="#145c42"
              metalness={0.88}
              roughness={0.18}
              emissive="#c8a15a"
              emissiveIntensity={0.18}
            />
          </mesh>
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[w * 0.7, 0.08, d * 0.7]} />
            <meshStandardMaterial
              color="#f2d590"
              emissive="#d9a84e"
              emissiveIntensity={0.9}
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>
        </group>
      )}

      {/* Illuminated golden spire crown & beacon */}
      {spec.hasCrown && (
        <group position={[0, h / 2 + (spec.style === "tiered" ? 0.85 : 0.06), 0]}>
          <mesh position={[0, 0.32, 0]}>
            <cylinderGeometry args={[0.015, 0.06, 0.64, 12]} />
            <meshStandardMaterial
              color="#f7e2ad"
              emissive="#d9a84e"
              emissiveIntensity={1.6}
              metalness={1}
              roughness={0.1}
            />
          </mesh>
          <mesh position={[0, 0.68, 0]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial
              color="#fff2cb"
              emissive="#f0bd5e"
              emissiveIntensity={2.8}
            />
          </mesh>
        </group>
      )}

      {/* Warm brass base collar */}
      <mesh position={[0, -h / 2 + 0.06, 0]}>
        <cylinderGeometry
          args={[
            spec.style === "slab" || spec.style === "tiered" ? w * 0.78 : w * 0.62,
            spec.style === "slab" || spec.style === "tiered" ? w * 0.82 : w * 0.65,
            0.12,
            spec.style === "obelisk" ? 4 : 24,
          ]}
        />
        <meshStandardMaterial
          color="#d9b266"
          metalness={0.92}
          roughness={0.22}
        />
      </mesh>
    </group>
  );
}

function CelestialRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) {
      ring1.current.rotation.z += delta * 0.14;
      ring1.current.rotation.x = 0.25 + Math.sin(t * 0.3) * 0.08;
    }
    if (ring2.current) {
      ring2.current.rotation.y -= delta * 0.18;
      ring2.current.rotation.z = 0.4 + Math.cos(t * 0.25) * 0.1;
    }
    if (ring3.current) {
      ring3.current.rotation.x += delta * 0.1;
      ring3.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group position={[0, 1.0, 0]}>
      <mesh ref={ring1}>
        <torusGeometry args={[3.9, 0.032, 16, 120]} />
        <meshStandardMaterial
          color="#f0ce84"
          metalness={0.95}
          roughness={0.14}
          emissive="#c8a15a"
          emissiveIntensity={0.65}
        />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[3.35, 0.02, 12, 100]} />
        <meshStandardMaterial
          color="#e2b969"
          metalness={0.92}
          roughness={0.18}
          emissive="#b88a3d"
          emissiveIntensity={0.4}
          transparent
          opacity={0.78}
        />
      </mesh>
      <mesh ref={ring3}>
        <torusGeometry args={[4.45, 0.014, 10, 120]} />
        <meshStandardMaterial
          color="#7ce0b4"
          emissive="#32b882"
          emissiveIntensity={0.55}
          transparent
          opacity={0.42}
        />
      </mesh>
    </group>
  );
}

function OrbitingBeacons() {
  const grp = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (grp.current) grp.current.rotation.y += delta * 0.22;
  });

  const nodes = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (i / 6) * Math.PI * 2;
    return [Math.cos(a) * 3.85, Math.sin(i * 1.4) * 0.7 + 0.85, Math.sin(a) * 3.85] as [
      number,
      number,
      number,
    ];
  });

  return (
    <group ref={grp}>
      {nodes.map((pos, i) => (
        <Float key={i} speed={2} floatIntensity={0.5} rotationIntensity={0.4}>
          <mesh position={pos}>
            <octahedronGeometry args={[0.11, 0]} />
            <meshStandardMaterial
              color="#f9e4b4"
              emissive="#e0b254"
              emissiveIntensity={1.6}
              metalness={0.9}
              roughness={0.15}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function GoldenParticles({ count = 160 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r1 = Math.sin(i * 12.9898) * 43758.5453;
      const r2 = Math.sin(i * 78.233) * 43758.5453;
      const r3 = Math.sin(i * 45.164) * 43758.5453;
      arr[i * 3] = (r1 - Math.floor(r1) - 0.5) * 14;
      arr[i * 3 + 1] = (r2 - Math.floor(r2)) * 7.5 - 2.0;
      arr[i * 3 + 2] = (r3 - Math.floor(r3) - 0.5) * 10;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.025;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#f5dc9f" size={0.055} transparent opacity={0.78} sizeAttenuation />
    </points>
  );
}

function SkylineDiorama() {
  const windowTex = useMemo(() => createWindowTexture(), []);

  useEffect(() => {
    return () => {
      if (windowTex) windowTex.dispose();
    };
  }, [windowTex]);

  return (
    <>
      <color attach="background" args={["#06281c"]} />
      <fog attach="fog" args={["#06281c", 11, 24]} />

      {/* Dramatic studio lighting for unmistakable 3D depth */}
      <ambientLight intensity={0.72} color="#e2f2ea" />
      <directionalLight position={[7, 11, 8]} intensity={2.8} color="#ffe7b3" castShadow />
      <directionalLight position={[-8, 5, -4]} intensity={1.6} color="#45cf98" />
      <pointLight position={[0, 4.5, 2.8]} intensity={3.2} color="#f0c875" distance={14} />
      <pointLight position={[0, -1.2, 4]} intensity={1.8} color="#34b383" distance={10} />

      <group position={[0, -0.3, 0]}>
        {/* Sculpted circular marble & brass architectural podium */}
        <mesh position={[0, -2.28, 0]} receiveShadow>
          <cylinderGeometry args={[4.15, 4.55, 0.28, 64]} />
          <meshStandardMaterial color="#083022" metalness={0.85} roughness={0.22} />
        </mesh>
        {/* Outer illuminated brass podium trim */}
        <mesh position={[0, -2.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[4.16, 0.04, 16, 100]} />
          <meshStandardMaterial
            color="#f0ce84"
            emissive="#c8a15a"
            emissiveIntensity={0.85}
            metalness={0.95}
            roughness={0.15}
          />
        </mesh>
        {/* Inner glowing emerald ring */}
        <mesh position={[0, -2.13, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.2, 0.025, 12, 80]} />
          <meshStandardMaterial
            color="#58d6a0"
            emissive="#2fb57c"
            emissiveIntensity={0.9}
          />
        </mesh>

        {/* All Doha Towers */}
        {DOHA_CLUSTER.map((spec, i) => (
          <ArchitecturalTower key={i} spec={spec} windowTex={windowTex} />
        ))}

        <CelestialRings />
        <OrbitingBeacons />
        <ContactShadows position={[0, -2.13, 0]} opacity={0.55} scale={10} blur={2} far={6} />
      </group>

      <GoldenParticles count={160} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.85}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2.15}
      />
    </>
  );
}

export default function DohaSkyline3D() {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setSupported(false);
    } catch {
      setSupported(false);
    }
  }, []);

  if (!supported) {
    return (
      <div className="h-full w-full rounded-sm border border-[#C8A15A]/30 bg-gradient-to-br from-[#06281c] via-[#0b4b34] to-[#052319]" />
    );
  }

  return (
    <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        camera={{ position: [5.4, 2.5, 7.6], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <SkylineDiorama />
      </Canvas>
    </div>
  );
}
