"use client";

import React, { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface TowerSpec {
  pos: [number, number, number];
  size: [number, number, number];
  style: "box" | "taper" | "cylinder" | "tiered";
  beacon?: boolean;
}

const DOHA_TOWERS: TowerSpec[] = [
  // Center iconic tapered spire (inspired by Burj Doha / West Bay)
  { pos: [0.0, 0, -0.4], size: [0.75, 4.9, 0.75], style: "cylinder", beacon: true },
  // Flanking grand towers
  { pos: [-1.45, 0, -0.9], size: [0.95, 3.8, 0.75], style: "taper", beacon: true },
  { pos: [1.5, 0, -0.8], size: [1.0, 3.5, 0.85], style: "tiered", beacon: true },
  // Mid-ground architectural massing
  { pos: [-2.85, 0, -1.6], size: [0.85, 2.9, 0.8], style: "box" },
  { pos: [2.95, 0, -1.4], size: [0.9, 3.1, 0.85], style: "taper", beacon: true },
  { pos: [-0.85, 0, -1.8], size: [0.7, 2.6, 0.7], style: "box" },
  { pos: [0.9, 0, -1.9], size: [0.68, 2.4, 0.68], style: "box" },
  // Far depth horizon silhouettes
  { pos: [-4.2, 0, -2.5], size: [1.1, 2.2, 0.9], style: "tiered" },
  { pos: [4.25, 0, -2.3], size: [1.05, 2.35, 0.85], style: "box" },
  { pos: [-2.1, 0, -2.8], size: [0.9, 1.9, 0.8], style: "cylinder" },
  { pos: [2.25, 0, -2.9], size: [0.95, 1.75, 0.85], style: "taper" },
  // Foreground plinths
  { pos: [-3.4, 0, -0.4], size: [0.75, 1.45, 0.7], style: "box" },
  { pos: [3.65, 0, -0.2], size: [0.7, 1.3, 0.65], style: "tiered" },
  { pos: [-0.65, 0, 0.6], size: [0.55, 1.1, 0.55], style: "box" },
  { pos: [0.75, 0, 0.55], size: [0.58, 1.25, 0.55], style: "box" },
];

function TowerMesh({ spec }: { spec: TowerSpec }) {
  const [w, h, d] = spec.size;
  const [x, , z] = spec.pos;

  const geometry = useMemo(() => {
    if (spec.style === "cylinder") {
      return new THREE.CylinderGeometry(w * 0.34, w * 0.56, h, 20, 1);
    }
    if (spec.style === "taper") {
      return new THREE.CylinderGeometry(w * 0.38, w * 0.72, h, 4, 1);
    }
    return new THREE.BoxGeometry(w, h, d);
  }, [spec.style, w, h, d]);

  const edges = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      edges.dispose();
    };
  }, [geometry, edges]);

  return (
    <group position={[x, h / 2 - 1.9, z]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#0a3a29"
          metalness={0.72}
          roughness={0.28}
          transparent
          opacity={0.88}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#c8a15a" transparent opacity={0.55} />
      </lineSegments>

      {spec.style === "tiered" && (
        <group position={[0, h / 2 + 0.32, 0]}>
          <mesh>
            <boxGeometry args={[w * 0.65, 0.64, d * 0.65]} />
            <meshStandardMaterial color="#0d4a34" metalness={0.78} roughness={0.24} />
          </mesh>
          <mesh position={[0, 0.52, 0]}>
            <cylinderGeometry args={[0.02, 0.06, 0.55, 8]} />
            <meshStandardMaterial color="#e2c890" emissive="#c8a15a" emissiveIntensity={0.9} />
          </mesh>
        </group>
      )}

      {spec.beacon && (
        <mesh position={[0, h / 2 + (spec.style === "tiered" ? 0.96 : 0.14), 0]}>
          <sphereGeometry args={[0.065, 12, 12]} />
          <meshStandardMaterial
            color="#f3dfae"
            emissive="#c8a15a"
            emissiveIntensity={2.0}
          />
        </mesh>
      )}
    </group>
  );
}

function BrassAstrolabe() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.z += delta * 0.08;
      outerRef.current.rotation.x = Math.sin(t * 0.25) * 0.16 + 0.2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.14;
      innerRef.current.rotation.x = Math.cos(t * 0.22) * 0.22 - 0.18;
    }
  });

  return (
    <group position={[0, 1.3, -2.1]}>
      <mesh ref={outerRef}>
        <torusGeometry args={[3.55, 0.022, 16, 96]} />
        <meshStandardMaterial
          color="#d9b772"
          metalness={0.9}
          roughness={0.2}
          emissive="#c8a15a"
          emissiveIntensity={0.22}
          transparent
          opacity={0.62}
        />
      </mesh>
      <mesh ref={innerRef}>
        <torusGeometry args={[2.75, 0.015, 12, 80]} />
        <meshStandardMaterial
          color="#c8a15a"
          metalness={0.9}
          roughness={0.25}
          transparent
          opacity={0.38}
        />
      </mesh>
    </group>
  );
}

function GoldenDust({ count = 110 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spread for smooth SSR/hydration
      const r1 = Math.sin(i * 12.9898) * 43758.5453;
      const r2 = Math.sin(i * 78.233) * 43758.5453;
      const r3 = Math.sin(i * 45.164) * 43758.5453;
      const fx = r1 - Math.floor(r1);
      const fy = r2 - Math.floor(r2);
      const fz = r3 - Math.floor(r3);
      arr[i * 3] = (fx - 0.5) * 14;
      arr[i * 3 + 1] = fy * 6.5 - 1.5;
      arr[i * 3 + 2] = (fz - 0.5) * 8 - 1;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.018;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.14;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#e6cc93"
        size={0.045}
        transparent
        opacity={0.65}
        sizeAttenuation
      />
    </points>
  );
}

function SkylineScene() {
  const groupRef = useRef<THREE.Group>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    pointerTarget.current.x = THREE.MathUtils.lerp(
      pointerTarget.current.x,
      state.pointer.x * 0.35,
      0.04
    );
    pointerTarget.current.y = THREE.MathUtils.lerp(
      pointerTarget.current.y,
      state.pointer.y * 0.12,
      0.04
    );
    groupRef.current.rotation.y = Math.sin(t * 0.14) * 0.16 + pointerTarget.current.x;
    groupRef.current.rotation.x = pointerTarget.current.y * 0.5;
  });

  return (
    <>
      <color attach="background" args={["#052319"]} />
      <fog attach="fog" args={["#052319", 6, 17]} />

      <ambientLight intensity={0.5} color="#dbeee6" />
      <directionalLight position={[5, 8, 6]} intensity={1.8} color="#f5dfab" />
      <directionalLight position={[-6, 3, -3]} intensity={0.9} color="#34b383" />
      <pointLight position={[0, 3.8, 1.5]} intensity={1.6} color="#c8a15a" distance={10} />

      <group ref={groupRef} position={[1.35, -0.35, 0]} scale={0.92}>
        {/* Ground architectural plinth */}
        <mesh position={[0, -1.92, -1]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[16, 10, 22, 14]} />
          <meshStandardMaterial
            color="#072c1f"
            metalness={0.5}
            roughness={0.6}
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        {/* Reflective base horizon plate */}
        <mesh position={[0, -1.95, -1]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[20, 14]} />
          <meshStandardMaterial color="#041c14" metalness={0.85} roughness={0.22} />
        </mesh>

        {DOHA_TOWERS.map((spec, i) => (
          <TowerMesh key={i} spec={spec} />
        ))}

        <BrassAstrolabe />
      </group>

      <GoldenDust count={120} />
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
      <div className="absolute inset-0 bg-gradient-to-br from-[#052319] via-[#093827] to-[#041a12]" />
    );
  }

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0.7, 7.6], fov: 44 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <SkylineScene />
      </Canvas>
      {/* Classical readability gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 45%, rgba(200,161,90,0.08) 0%, rgba(5,35,25,0.45) 45%, rgba(5,35,25,0.92) 88%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
        style={{
          background: "linear-gradient(to top, #052319 0%, transparent 100%)",
        }}
      />
    </div>
  );
}
