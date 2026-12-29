"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import * as THREE from "three";

function ArchitecturalPavilion() {
  const outerRing = useRef<THREE.Mesh>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (core.current) {
      core.current.rotation.y += delta * 0.35;
      core.current.position.y = Math.sin(t * 1.1) * 0.12;
    }
    if (outerRing.current) {
      outerRing.current.rotation.z += delta * 0.25;
      outerRing.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.1;
    }
    if (innerRing.current) {
      innerRing.current.rotation.z -= delta * 0.3;
      innerRing.current.rotation.y = Math.cos(t * 0.35) * 0.2;
    }
  });

  const sectorNodes = [0, 1, 2, 3, 4].map((i) => {
    const a = (i / 5) * Math.PI * 2;
    return [Math.cos(a) * 2.15, 0, Math.sin(a) * 2.15] as [number, number, number];
  });

  return (
    <group>
      {/* Core emerald & gold jewel monument */}
      <group ref={core}>
        <mesh>
          <dodecahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color="#0f5e42"
            metalness={0.85}
            roughness={0.16}
            emissive="#1a7d58"
            emissiveIntensity={0.28}
          />
        </mesh>
        <mesh scale={1.06}>
          <dodecahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color="#f0ce84"
            wireframe
            metalness={0.95}
            roughness={0.12}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial
            color="#fff0c4"
            emissive="#e0b254"
            emissiveIntensity={1.8}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* Orbital brass meridians */}
      <mesh ref={outerRing}>
        <torusGeometry args={[1.85, 0.032, 16, 100]} />
        <meshStandardMaterial
          color="#f0ce84"
          emissive="#c8a15a"
          emissiveIntensity={0.55}
          metalness={0.95}
          roughness={0.15}
        />
      </mesh>
      <mesh ref={innerRing}>
        <torusGeometry args={[2.25, 0.02, 12, 100]} />
        <meshStandardMaterial
          color="#70dbad"
          emissive="#2fb57c"
          emissiveIntensity={0.6}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* 5 Orbiting sector beacons */}
      {sectorNodes.map((pos, idx) => (
        <Float key={idx} speed={2.2} floatIntensity={0.35}>
          <mesh position={pos}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial
              color="#ffe9b5"
              emissive="#e6b655"
              emissiveIntensity={1.8}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function AmbientMonolith3D() {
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
      <div className="h-[380px] w-full rounded-sm border border-[#C8A15A]/40 bg-[#052319]" />
    );
  }

  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-sm border-2 border-[#C8A15A]/45 bg-[#052319] shadow-[0_28px_65px_-20px_rgba(5,35,25,0.6)] cursor-grab active:cursor-grabbing">
      <div className="pointer-events-none absolute inset-3 border border-[#C8A15A]/25" />
      <Canvas camera={{ position: [0, 0.8, 5.4], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.7} color="#e2f2ea" />
        <directionalLight position={[5, 6, 5]} intensity={2.4} color="#ffe7b3" />
        <directionalLight position={[-5, -2, -3]} intensity={1.1} color="#34b383" />
        <ArchitecturalPavilion />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-4 inset-x-0 flex justify-center">
        <span className="border border-[#C8A15A]/55 bg-[#052319]/90 px-4 py-1 text-[10px] font-medium tracking-[0.22em] text-[#F0CE84] uppercase backdrop-blur-sm">
          3D • Drag to Rotate • 5 Sectors
        </span>
      </div>
    </div>
  );
}
