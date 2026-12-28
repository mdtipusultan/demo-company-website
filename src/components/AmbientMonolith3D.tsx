"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function MonolithMesh() {
  const coreRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28;
      coreRef.current.position.y = Math.sin(t * 0.9) * 0.1;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.22;
      ringARef.current.rotation.x = 0.85 + Math.sin(t * 0.4) * 0.1;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.18;
      ringBRef.current.rotation.y = 0.55 + Math.cos(t * 0.35) * 0.12;
    }
  });

  return (
    <group>
      <group ref={coreRef}>
        {/* Inner architectural octahedron */}
        <mesh>
          <octahedronGeometry args={[1.15, 0]} />
          <meshStandardMaterial
            color="#0b4b34"
            metalness={0.78}
            roughness={0.22}
          />
        </mesh>
        {/* Brass wireframe cage */}
        <mesh scale={1.04}>
          <octahedronGeometry args={[1.15, 0]} />
          <meshStandardMaterial
            color="#c8a15a"
            wireframe
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        {/* Center glowing emblem core */}
        <mesh>
          <icosahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#f2d99e"
            emissive="#c8a15a"
            emissiveIntensity={1.2}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* Orbital classical brass rings */}
      <mesh ref={ringARef}>
        <torusGeometry args={[1.75, 0.024, 16, 80]} />
        <meshStandardMaterial color="#d8b56c" metalness={0.92} roughness={0.2} />
      </mesh>
      <mesh ref={ringBRef}>
        <torusGeometry args={[2.05, 0.015, 12, 80]} />
        <meshStandardMaterial
          color="#c8a15a"
          metalness={0.9}
          roughness={0.25}
          transparent
          opacity={0.65}
        />
      </mesh>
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
      <div className="h-[320px] w-full rounded-sm border border-[#C8A15A]/30 bg-[#052319]" />
    );
  }

  return (
    <div className="relative h-[340px] w-full overflow-hidden rounded-sm border border-[#C8A15A]/35 bg-[#052319] shadow-2xl">
      <div className="pointer-events-none absolute inset-3 border border-[#C8A15A]/20" />
      <Canvas camera={{ position: [0, 0.2, 5.2], fov: 42 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.65} color="#d9eee5" />
        <directionalLight position={[4, 5, 4]} intensity={2.0} color="#f5dfab" />
        <directionalLight position={[-4, -2, -2]} intensity={0.8} color="#2cb57d" />
        <MonolithMesh />
      </Canvas>
      <div className="pointer-events-none absolute bottom-4 inset-x-0 text-center">
        <span className="inline-block border border-[#C8A15A]/40 bg-[#052319]/85 px-4 py-1 text-[10px] tracking-[0.26em] text-[#E2C890] uppercase backdrop-blur-sm">
          ECHOPOWERGY • DOHA
        </span>
      </div>
    </div>
  );
}
